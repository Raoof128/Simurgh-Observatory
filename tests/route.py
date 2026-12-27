"""Exercise the bundled game offline through its public controls.

After npm run build, install Python Playwright and its Chromium browser, then run
python tests/route.py --screens /path/to/results
python tests/route.py --width 390 --height 844 --screens /path/to/results
"""

import argparse
import re
import sys
from collections.abc import Callable
from pathlib import Path

from playwright.sync_api import (
    ConsoleMessage,
    Locator,
    Page,
    Route,
    expect,
    sync_playwright,
)

ENTRY = Path(__file__).resolve().parents[1] / "index.html"
TIMEOUT_MS = 20_000


def exercise(page: Page, snapshot: Callable[[str], None]) -> None:
    panel = page.locator("#panel")
    use = page.locator("#use")
    content = panel.locator("#content")
    mission = content.locator(".mission-console")

    def action(name: str) -> Locator:
        return content.locator(f'[data-action="{name}"]')

    def act(*names: str) -> None:
        for name in names:
            action(name).click()

    def jump(name: str) -> Locator:
        return panel.locator(f'[data-jump="{name}"]')

    def visit(
        name: str,
        *,
        locked: bool = False,
        return_blocked: bool = False,
        view: bool = False,
    ) -> None:
        expect(panel).to_be_hidden()
        page.locator("#map").click()
        for target in ("gate", "archive", "rail"):
            if locked:
                expect(jump(target)).to_be_disabled()
            else:
                expect(jump(target)).to_be_enabled()
        if return_blocked:
            expect(jump("main")).to_be_disabled()
        else:
            expect(jump("main")).to_be_enabled()
        jump(name).click()
        expect(panel).to_be_hidden()
        expect(use).to_be_visible()
        if view:
            snapshot(name)
        use.click()
        expect(panel).to_be_visible()

    def scene(name: str) -> None:
        expect(mission).to_have_attribute("data-scene", name)

    def inbox(left: str, right: str) -> None:
        expect(mission.locator(".mission-receipt strong")).to_have_text([left, right])

    page.goto(ENTRY.as_uri(), wait_until="domcontentloaded")
    expect(page.locator("#enter")).to_be_visible()
    snapshot("title")
    page.locator("#enter").click()
    expect(page.locator("#map")).to_be_visible()
    expect(use).to_be_hidden()
    snapshot("arrival")
    page.keyboard.press("l")
    expect(panel).to_contain_text("0 OF 4")
    page.keyboard.press("Escape")
    page.keyboard.press("m")
    expect(panel.locator(".chart-position")).to_be_attached()
    snapshot("map")
    page.keyboard.press("Escape")

    # Wait for the proximity prompt instead of assuming hardware-specific FPS.
    page.keyboard.down("w")
    try:
        expect(use).to_be_visible()
        if page.viewport_size and page.viewport_size["width"] >= 1200:
            page.wait_for_timeout(1300)  # Keep moving right up to the console.
            expect(use).to_be_visible()
    finally:
        page.keyboard.up("w")
    page.keyboard.press("e")
    scene("deck")
    snapshot("terminal")
    act("USE", "PAIR", "EXTRA", "QUEUE", "RELEASE")
    expect(mission.locator(".mission-title")).to_have_text("Release first")
    act("RETRY", "WITHDRAW")
    expect(mission.locator(".mission-title")).to_have_text("Withdrawal first")
    act("ARCHIVE")
    print("Walk, console and both timing trials passed", flush=True)

    snapshot("lockdown")
    visit("recorder", locked=True)
    content.locator('[data-record="2"]').click()
    act("confirm")
    expect(content.locator(".breach-status")).to_contain_text("Signer mismatch")
    content.locator('[data-record="0"]').click()
    act("confirm")
    expect(content.locator(".breach-status")).to_contain_text("out of date")
    content.locator('[data-record="1"]').click()
    act("confirm")

    visit("rover", locked=True, view=True)
    act("confirm")
    expect(content.locator(".breach-status")).to_contain_text("Breaker tripped")
    act("reset")
    for tile in (2, 4, 8, 8):
        content.locator(f'[data-tile="{tile}"]').click()
    expect(content.locator(".breach-status")).to_contain_text("Lab connected")
    snapshot("circuit")
    act("confirm")
    visit("gate", view=True)
    scene("gate")
    print("Lockdown, both overrides and lab access passed", flush=True)

    act("UNSURE")
    scene("trace")
    expect(action("BACK")).to_be_disabled()
    expect(action("CHECK")).to_be_disabled()
    for timing, steps, result in (("EARLY", 4, "B ×1"), ("LATE", 2, "A ×1")):
        act(timing)
        inbox("Pending", "Pending")
        act(*(["STEP"] * steps))
        inbox(result, result)
        expect(action("STEP")).to_be_disabled()
        expect(action("CHECK")).to_be_disabled()

    act("MIDDLE", "STEP", "STEP")
    inbox("Empty", "Pending")
    act("STEP", "STEP", "STEP")
    inbox("Empty", "B ×1")
    snapshot("trace")
    act("BACK")
    inbox("Empty", "Pending")
    expect(action("CHECK")).to_be_disabled()
    act("STEP", "CHECK")
    visit("archive")
    scene("proof")
    expect(action("FILE")).to_be_disabled()
    act("ALEFT", "LOST", "FILE")
    expect(content.get_by_role("alert")).to_contain_text("01")
    act("BRIGHT", "FILE")
    expect(content.get_by_role("alert")).to_contain_text("02")
    act("DENIED", "FILE")
    print("Three traces, rewind and both filing corrections passed", flush=True)

    visit("rail", return_blocked=True)
    snapshot("override")
    act("REJECT")
    visit("main")
    scene("contain")
    # Reopening proof clears the filing but should not replay the second lock.
    act("TRACE")
    visit("gate")
    scene("trace")
    act("CHECK")
    visit("archive")
    scene("proof")
    act("BRIGHT", "DENIED", "FILE")
    visit("main")
    scene("contain")
    for choice, title in (
        ("IGNORE", "Wrong report delivered"),
        ("SHUTDOWN", "The shift is waiting"),
    ):
        act(choice)
        scene("outcome")
        expect(mission.locator(".mission-title")).to_have_text(title)
        act("AGAIN")
        scene("contain")
    act("ISOLATE")
    scene("solved")
    expect(mission.locator(".mission-title")).to_have_text("Handover complete")
    snapshot("ending")
    act("EXPLORE")
    for station, title in (
        ("plane", "Two left boots"),
        ("fuel", "Open mic"),
        ("orrery", "First orbit"),
        ("rail", "The owner’s request"),
    ):
        visit(station)
        expect(panel).to_contain_text(title)
        if station == "rail":
            snapshot("logs")
        panel.locator("#close").click()
    page.locator("#journal").click()
    expect(panel.locator("details.entry")).to_have_count(4)
    expect(panel).to_contain_text("At her own pace")
    panel.locator("#close").click()
    visit("main")
    scene("solved")
    print("All three outcomes, four logs and persistent completion passed", flush=True)


def run(args: argparse.Namespace) -> None:
    if args.screens:
        args.screens.mkdir(parents=True, exist_ok=True)
    expect.set_options(timeout=TIMEOUT_MS)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            headless=True,
            executable_path=args.browser,
            args=["--use-angle=metal", "--enable-gpu"] if args.metal else [
                "--enable-unsafe-swiftshader", "--use-angle=swiftshader"
            ],
        )
        try:
            page = browser.new_page(
                viewport={"width": args.width, "height": args.height},
                reduced_motion="reduce",
            )
            page.set_default_timeout(TIMEOUT_MS)
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))

            def log_error(message: ConsoleMessage) -> None:
                if message.type == "error":
                    errors.append(message.text)

            def block_network(route: Route) -> None:
                errors.append("Unexpected network request")
                route.abort()

            page.on("console", log_error)
            page.route(re.compile(r"^https?://"), block_network)

            def snapshot(name: str) -> None:
                if args.screens:
                    file = f"{args.width}x{args.height}-{name}.png"
                    page.screenshot(path=args.screens / file)

            try:
                exercise(page, snapshot)
                if errors:
                    raise AssertionError("Check browser errors")
            except Exception:
                for error in errors:
                    print(error, file=sys.stderr)
                try:
                    snapshot("failure")
                except Exception as error:
                    print(f"Screenshot failed. {error}", file=sys.stderr)
                raise
            size = f"{args.width} × {args.height}"
            print(f"Passed on Chromium {browser.version} at {size}")
        finally:
            browser.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--width", type=int, default=1280)
    parser.add_argument("--height", type=int, default=720)
    parser.add_argument("--screens", type=Path, help="Optional screenshot directory")
    parser.add_argument("--browser", type=Path, help="Optional Chromium executable")
    parser.add_argument("--metal", action="store_true", help="Use hardware Metal on macOS")
    options = parser.parse_args()
    if min(options.width, options.height) < 1:
        parser.error("Width and height must be positive")
    run(options)
