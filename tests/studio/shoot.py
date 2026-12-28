"""Render the station at fixed poses and report whole-frame submission counts.

python tests/studio/shoot.py --out ../qa/before arrival main gate:middle1
python tests/studio/shoot.py --out ../qa/crop --custom '{"name":"iris","state":"middle1","eye":[-0.7,2.5,0.3],"look":[-0.73,2.51,-1.6],"fov":30}'

Use a new output directory or pass --overwrite to refresh existing captures.
"""

import argparse
import base64
import fcntl
import json
import os
import secrets
import stat
import subprocess
import sys
import tempfile
import time
import unicodedata
from contextlib import ExitStack, contextmanager
from pathlib import Path
from typing import BinaryIO, Iterator

from playwright.sync_api import Error as PlaywrightError
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
STUDIO = Path(__file__).resolve().parent
STATIONS = ["main", "gate", "archive", "rail", "recorder", "orrery", "plane", "rover", "fuel"]
PAGE = """<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#000}canvas{display:block}</style>
<canvas></canvas><script src="%s"></script><script src="stage.js"></script>"""


def parse(name: str) -> dict:
    station, _, state = name.partition(":")
    shot = {"name": name.replace(":", "-"), "state": state or "deck"}
    if station in STATIONS:
        shot["station"] = station
    elif station != "arrival":
        raise ValueError(f"Unknown pose {station!r}")
    return shot


def collect(poses: list[str], custom: list[str]) -> list[dict]:
    shots = [parse(name) for name in poses] + [json.loads(text) for text in custom]
    if not shots:
        raise ValueError("Specify a pose, --custom or --all")
    seen = set()
    for shot in shots:
        name = shot.get("name") if isinstance(shot, dict) else None
        if (not isinstance(name, str) or not name.strip() or name in (".", "..")
                or not name.isprintable() or any(ch in name for ch in "/\\:")):
            raise ValueError("Each shot needs a printable filename without path separators")
        # Match normalisation and case collisions on typical Mac volumes.
        key = unicodedata.normalize("NFC", name).casefold()
        if key in seen:
            raise ValueError(f"Duplicate shot name {name!r}")
        seen.add(key)
    return shots


@contextmanager
def output_folder(path: Path) -> Iterator[int]:
    # Pin each directory before creating its children. On macOS, /tmp and
    # /var are system aliases; use their canonical roots for absolute paths.
    parts = path.parts
    if sys.platform == "darwin" and parts[:2] in (("/", "tmp"), ("/", "var")):
        parts = ("/private", *parts[1:])
    flags = os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW
    with ExitStack() as stack:
        folder = os.open(parts[0] if path.is_absolute() else ".", flags)
        stack.callback(os.close, folder)
        for part in parts[int(path.is_absolute()):]:
            try:
                os.mkdir(part, dir_fd=folder)
            except FileExistsError:
                pass
            folder = os.open(part, flags, dir_fd=folder)
            stack.callback(os.close, folder)
        yield folder


def check_target(folder: int, name: str, overwrite: bool) -> None:
    if Path(name).name != name or name in ("", ".", ".."):
        raise ValueError("Expected a single output filename")
    try:
        info = os.stat(name, dir_fd=folder, follow_symlinks=False)
    except FileNotFoundError:
        return
    if not stat.S_ISREG(info.st_mode):
        raise ValueError(f"Refusing non-regular output {name!r}")
    if not overwrite:
        raise ValueError(f"{name!r} already exists. Choose a new --out or use --overwrite")


def save(folder: int, name: str, data: bytes, overwrite: bool) -> None:
    check_target(folder, name, overwrite)
    # Publish completed files inside the pinned directory. Linking fails if
    # another capture claimed the name after preflight. Replace never opens
    # the previous target, so even a late symlink cannot redirect the write.
    temp = f".studio-{secrets.token_hex(12)}.tmp"
    fd = os.open(temp, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o644, dir_fd=folder)
    try:
        with os.fdopen(fd, "wb") as stream:
            stream.write(data)
        if overwrite:
            os.replace(temp, name, src_dir_fd=folder, dst_dir_fd=folder)
        else:
            os.link(temp, name, src_dir_fd=folder, dst_dir_fd=folder, follow_symlinks=False)
    finally:
        try:
            os.unlink(temp, dir_fd=folder)
        except FileNotFoundError:
            pass


def lock_file(name: str) -> BinaryIO:
    path = Path(tempfile.gettempdir()) / name
    fd = os.open(path, os.O_RDWR | os.O_CREAT | os.O_NOFOLLOW | os.O_NONBLOCK, 0o600)
    if not stat.S_ISREG(os.fstat(fd).st_mode):
        os.close(fd)
        raise ValueError(f"Expected a regular lock file for {name}")
    return os.fdopen(fd, "r+b")


@contextmanager
def reserve(exclusive: bool) -> Iterator[None]:
    """Release the queue before rendering, keeping acquired slots until exit."""
    with ExitStack() as stack:
        slots = [stack.enter_context(lock_file(name)) for name in (
            "observatory-studio.lock", "observatory-studio-2.lock",
        )]
        with lock_file("observatory-studio-queue.lock") as queue:
            fcntl.flock(queue, fcntl.LOCK_EX)
            if exclusive:
                for slot in slots:
                    fcntl.flock(slot, fcntl.LOCK_EX)
            else:
                while True:
                    for slot in slots:
                        try:
                            fcntl.flock(slot, fcntl.LOCK_EX | fcntl.LOCK_NB)
                            break
                        except BlockingIOError:
                            continue
                    else:
                        time.sleep(.05)
                        continue
                    break
        yield


def render(args: argparse.Namespace, shots: list[dict], output: int) -> None:
    failed = False
    with tempfile.TemporaryDirectory() as folder, sync_playwright() as playwright:
        subprocess.run(
            [ROOT / "node_modules/.bin/esbuild", STUDIO / "entry.js", "--bundle",
             "--format=iife", "--target=es2020", "--log-level=error", f"--outfile={folder}/stage.js"],
            check=True, cwd=ROOT, timeout=60,
        )
        page_file = Path(folder) / "stage.html"
        page_file.write_text(PAGE % (ROOT / "plan/prototype/model.js").as_uri(), encoding="utf8")
        flags = (["--enable-unsafe-swiftshader", "--use-angle=swiftshader"] if args.software
                 else ["--use-angle=metal", "--enable-gpu"])
        browser = playwright.chromium.launch(headless=True, executable_path=args.browser, args=flags)
        try:
            page = browser.new_page(
                viewport={"width": args.width, "height": args.height}, device_scale_factor=args.dpr,
            )
            page.on("console", lambda m: print(f"[{m.type}] {m.text[:1500]}", file=sys.stderr)
                    if m.type in ("error", "warning") and "GPU stall" not in m.text else None)
            page.on("pageerror", lambda e: print(f"[page] {e}", file=sys.stderr))
            page.goto(page_file.as_uri())
            report = []
            for shot in shots:
                options = {"quality": args.quality, "reduced": args.reduced, **shot}
                begun = time.monotonic()
                try:
                    result = page.evaluate("options => studio.shoot(options)", options)
                    image = result.pop("image")
                    if image is not None:
                        data = base64.b64decode(image.partition(",")[2], validate=True)
                        save(output, f"{shot['name']}.png", data, args.overwrite)
                    if args.pace:
                        result["pace"] = page.evaluate(
                            "([o, s]) => studio.pace(o, s)", [options, args.pace],
                        )
                except (OSError, ValueError, PlaywrightError) as error:
                    failed = True
                    print(f"{shot['name']} failed: {str(error)[:900]}", file=sys.stderr)
                    continue
                report.append({"name": shot["name"], **result})
                pacing = (f"  p50 {result['pace']['p50']} p95 {result['pace']['p95']} ms"
                          if args.pace else "")
                print(f"{shot['name']:<18}{result['calls']:>5} calls {result['triangles']:>9,} tris  "
                      f"{result['buffer'][0]}x{result['buffer'][1]}  "
                      f"{time.monotonic() - begun:.1f}s{pacing}", flush=True)
            save(output, "report.json", (json.dumps(report, indent=1) + "\n").encode(), args.overwrite)
        finally:
            browser.close()
    if failed:
        raise SystemExit(1)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("poses", nargs="*")
    parser.add_argument("--all", action="store_true", help="Arrival and all nine stations")
    parser.add_argument("--custom", action="append", default=[], help="A JSON shot description")
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("--overwrite", action="store_true", help="Replace existing regular captures and report")
    parser.add_argument("--width", type=int, default=1280)
    parser.add_argument("--height", type=int, default=720)
    parser.add_argument("--dpr", type=float, default=1)
    parser.add_argument("--quality", choices=["high", "low"], default="high")
    parser.add_argument("--reduced", action="store_true")
    parser.add_argument("--pace", type=float, default=0, help="Also time each pose for N seconds")
    parser.add_argument("--browser", type=Path)
    parser.add_argument("--software", action="store_true")
    args = parser.parse_args()
    try:
        shots = collect((["arrival", *STATIONS] if args.all else []) + args.poses, args.custom)
        with output_folder(args.out) as folder:
            check_target(folder, "report.json", args.overwrite)
            for shot in shots:
                if shot.get("image") is not False:
                    check_target(folder, f"{shot['name']}.png", args.overwrite)
            with reserve(exclusive=bool(args.pace)):
                render(args, shots, folder)
    except (OSError, ValueError, PlaywrightError, subprocess.SubprocessError) as error:
        parser.error(str(error)[:900])


if __name__ == "__main__":
    main()
