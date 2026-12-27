"""Render the station at fixed poses and report whole-frame submission counts.

python tests/studio/shoot.py --out ../qa/before arrival main gate:middle1
python tests/studio/shoot.py --out ../qa/crop --custom '{"name":"iris","state":"middle1","eye":[-0.7,2.5,0.3],"look":[-0.73,2.51,-1.6],"fov":30}'
"""

import argparse
import base64
import fcntl
import json
import subprocess
import sys
import tempfile
import time
from pathlib import Path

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
        raise SystemExit(f"Unknown pose {station}")
    return shot


def reserve(exclusive: bool) -> list:
    """Share two renderer slots across every checkout, first come, first served.

    Everyone lines up on one queue lock. Only the job at the front looks for a
    free slot, then lets the next one through. The system drops the locks of a
    job that ends early, so nothing is left to clean up.
    """
    folder = Path(tempfile.gettempdir())
    slots = [open(folder / name, "w") for name in ("observatory-studio.lock", "observatory-studio-2.lock")]
    with open(folder / "observatory-studio-queue.lock", "w") as queue:
        fcntl.flock(queue, fcntl.LOCK_EX)
        if exclusive:
            for slot in slots:
                fcntl.flock(slot, fcntl.LOCK_EX)
            return slots
        while True:
            for slot in slots:
                try:
                    fcntl.flock(slot, fcntl.LOCK_EX | fcntl.LOCK_NB)
                    return [slot]
                except BlockingIOError:
                    continue
            time.sleep(.05)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("poses", nargs="*")
    parser.add_argument("--all", action="store_true", help="Arrival and all nine stations")
    parser.add_argument("--custom", action="append", default=[], help="A JSON shot description")
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("--width", type=int, default=1280)
    parser.add_argument("--height", type=int, default=720)
    parser.add_argument("--dpr", type=float, default=1)
    parser.add_argument("--quality", choices=["high", "low"], default="high")
    parser.add_argument("--reduced", action="store_true")
    parser.add_argument("--pace", type=float, default=0, help="Also time each pose for N seconds")
    parser.add_argument("--browser", type=Path)
    parser.add_argument("--software", action="store_true")
    args = parser.parse_args()
    shots = [parse(name) for name in (["arrival", *STATIONS] if args.all else []) + args.poses]
    shots += [json.loads(text) for text in args.custom]
    args.out.mkdir(parents=True, exist_ok=True)
    held = reserve(exclusive=bool(args.pace))
    failed = False
    with tempfile.TemporaryDirectory() as folder, sync_playwright() as playwright:
        subprocess.run([ROOT / "node_modules/.bin/esbuild", STUDIO / "entry.js", "--bundle", "--format=iife",
                        "--target=es2020", "--log-level=error", f"--outfile={folder}/stage.js"], check=True, cwd=ROOT)
        page_file = Path(folder) / "stage.html"
        page_file.write_text(PAGE % (ROOT / "plan/prototype/model.js").as_uri())
        browser = playwright.chromium.launch(headless=True, executable_path=args.browser, args=(
            ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"] if args.software
            else ["--use-angle=metal", "--enable-gpu"]))
        page = browser.new_page(viewport={"width": args.width, "height": args.height}, device_scale_factor=args.dpr)
        page.on("console", lambda m: print(f"[{m.type}] {m.text[:1500]}", file=sys.stderr)
                if m.type in ("error", "warning") and "GPU stall" not in m.text else None)
        page.on("pageerror", lambda e: print(f"[page] {e}", file=sys.stderr))
        page.goto(page_file.as_uri())
        report = []
        for shot in shots:
            options = {"quality": args.quality, "reduced": args.reduced, **shot}
            begun = time.time()
            try:
                result = page.evaluate("options => studio.shoot(options)", options)
            except Exception as error:  # Keep the remaining poses useful.
                failed = True
                print(f"{shot['name']} failed: {str(error)[:900]}", file=sys.stderr)
                continue
            image = result.pop("image")
            (args.out / f"{shot['name']}.png").write_bytes(base64.b64decode(image.split(",")[1]))
            if args.pace:
                result["pace"] = page.evaluate("([o, s]) => studio.pace(o, s)", [options, args.pace])
            report.append({"name": shot["name"], **result})
            print(f"{shot['name']:<18}{result['calls']:>5} calls {result['triangles']:>9,} tris  "
                  f"{result['buffer'][0]}x{result['buffer'][1]}  {time.time() - begun:.1f}s"
                  + (f"  p50 {result['pace']['p50']} p95 {result['pace']['p95']} ms" if args.pace else ""), flush=True)
        (args.out / "report.json").write_text(json.dumps(report, indent=1) + "\n")
        browser.close()
    for slot in held:
        slot.close()
    if failed:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
