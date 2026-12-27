"""Fly the bundled simulator twice and verify that the investigation survives."""

import argparse
import sys
from pathlib import Path

from playwright.sync_api import Page, expect, sync_playwright

ENTRY = Path(__file__).resolve().parents[1] / "index.html"


def flight(page: Page, screens: Path | None) -> None:
    def capture(label: str) -> None:
        if screens:
            screens.mkdir(exist_ok=True, parents=True)
            page.screenshot(path=screens / f"{label}.png")

    page.goto(ENTRY.as_uri())
    page.locator("#watch").click()
    page.locator("#hold").click()
    expect(page.locator("#cinema")).to_be_visible()
    page.locator("#skip").click()
    page.locator("#map").click()
    page.locator('[data-jump="plane"]').click()
    expect(page.locator("#use")).to_contain_text("Aircraft")
    capture("aircraft")
    page.locator("#use").click()
    page.locator("#fly").click()
    title = page.locator("#replay h2")
    expect(title).to_have_text("Final approach")
    capture("ready")
    action = page.locator("#replay .flight-panel button")
    action.click()
    page.wait_for_timeout(1200)
    capture("approach")
    expect(title).to_have_text("Approach waved off", timeout=65000)
    capture("wave-off")
    action.click()

    # Read the same instruments as a player. Correct only the larger error
    # rather than reading or modifying simulation state through a debug hook.
    pressed = set()
    took_picture = False
    for _ in range(500):
        if title.is_visible():
            break
        course = page.locator(".flight-course").text_content()
        meters = int(page.locator(".flight-data strong").first.text_content().split()[0])
        inputs = set()
        if meters <= 30:
            inputs.add("Space")
        if course and course.startswith("Steer"):
            inputs.add("Arrow" + course.split()[1].title())
        for key in pressed - inputs:
            page.keyboard.up(key)
        for key in inputs - pressed:
            page.keyboard.down(key)
        pressed = inputs
        if 32 <= meters <= 40 and not took_picture:
            capture("short-final")
            took_picture = True
        page.wait_for_timeout(110)
    for key in pressed:
        page.keyboard.up(key)
    expect(title).to_have_text("Docking complete")
    capture("landed")
    page.keyboard.press("Escape")
    expect(page.locator("#hud")).to_be_visible()
    expect(page.locator("#use")).to_contain_text("Aircraft")
    page.locator("#map").click()
    expect(page.locator("#heading")).to_contain_text("1 of 4")
    print("Film handoff, aircraft log, missed approach, landing and return passed")


def run() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--browser", type=Path)
    parser.add_argument("--screens", type=Path)
    parser.add_argument("--width", type=int, default=1280)
    parser.add_argument("--height", type=int, default=720)
    args = parser.parse_args()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            headless=True,
            executable_path=args.browser,
            args=["--enable-gpu", "--use-angle=metal"] if sys.platform == "darwin"
            else ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
        )
        try:
            errors = []
            page = browser.new_page(viewport={"width": args.width, "height": args.height})
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
            flight(page, args.screens)
            assert not errors, errors
        finally:
            browser.close()


if __name__ == "__main__":
    run()
