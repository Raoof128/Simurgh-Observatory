"""Miss the opening approach, dock manually and verify the departure lock."""

import argparse
import re
import sys
import time
from pathlib import Path

from playwright.sync_api import Page, Route, expect, sync_playwright

from docking import DOCK_TIMEOUT_MS, enter_hub
from route import ENTRY, TIMEOUT_MS, free_cursor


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
    flight_ui = page.locator("#replay")
    title = flight_ui.locator("h2")
    start = flight_ui.locator('[data-flight="start"]')
    expect(flight_ui).to_be_visible()
    expect(flight_ui).to_have_attribute("data-destination", "station")
    expect(flight_ui).to_have_attribute("data-phase", "ready")
    expect(title).to_have_text("Observatory approach")
    expect(page.locator("#map")).to_be_hidden()
    capture("ready")
    start.click()
    expect(flight_ui).to_have_attribute("data-phase", "flying")
    page.wait_for_timeout(1200)
    capture("approach")
    expect(title).to_have_text("Approach waved off", timeout=DOCK_TIMEOUT_MS)
    expect(flight_ui).to_have_attribute("data-phase", "missed")
    expect(flight_ui.locator('[data-flight="continue"]')).to_have_count(0)
    page.keyboard.press("Escape")
    expect(flight_ui).to_have_attribute("data-phase", "missed")
    expect(page.locator("#map")).to_be_hidden()
    expect(start).to_have_text("Retry approach")
    capture("wave-off")
    start.click()
    expect(flight_ui).to_have_attribute("data-phase", "flying")

    # Read the same instruments as a player. Correct only the larger error
    # rather than reading or modifying simulation state through a debug hook.
    pressed: set[str] = set()
    took_picture = False
    deadline = time.monotonic() + DOCK_TIMEOUT_MS / 1000
    try:
        while time.monotonic() < deadline:
            # Docking hides both gauges. Sample the phase and the visible
            # readings together so the last frame cannot split the check.
            readings = flight_ui.evaluate("""flight => {
                if (flight.dataset.phase !== 'flying') return null;
                return [
                    flight.querySelector('.flight-course').innerText,
                    flight.querySelector('.flight-range strong b').innerText
                ];
            }""")
            if readings is None:
                break
            course, distance = readings
            meters = int(distance)
            inputs = set()
            if meters <= 30:
                inputs.add("Space")
            if course.lower().startswith("steer "):
                inputs.add("Arrow" + course.split()[1].title())
            for key in pressed - inputs:
                page.keyboard.up(key)
            for key in inputs - pressed:
                page.keyboard.down(key)
            pressed = inputs
            if screens and 32 <= meters <= 40 and not took_picture:
                capture("short-final")
                took_picture = True
            page.wait_for_timeout(100)
        else:
            raise AssertionError("Manual approach did not reach a docking decision")
    finally:
        for key in pressed:
            page.keyboard.up(key)
    expect(title).to_have_text("Docking complete")
    capture("landed")
    page.keyboard.press("Escape")
    expect(flight_ui).to_have_attribute("data-phase", "docked")
    enter_hub(page)
    expect(page.locator("#hud")).to_be_visible()
    free_cursor(page)
    page.locator("#map").click()
    page.locator('[data-jump="plane"]').click()
    expect(page.locator("#use")).to_contain_text("Aircraft")
    capture("aircraft")
    page.locator("#use").click()
    content = page.locator("#content")
    expect(content.locator("#fly")).to_have_count(0)
    expect(content).to_contain_text(re.compile(r"\blocked\b", re.IGNORECASE))
    page.keyboard.press("Escape")
    page.locator("#map").click()
    expect(page.locator("#heading")).to_contain_text("1 of 4")
    print("Film handoff, missed approach, manual docking, briefing and departure lock passed")


def run() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--browser", type=Path)
    parser.add_argument("--screens", type=Path)
    parser.add_argument("--width", type=int, default=1280)
    parser.add_argument("--height", type=int, default=720)
    args = parser.parse_args()
    if min(args.width, args.height) < 1:
        parser.error("Width and height must be positive")
    expect.set_options(timeout=TIMEOUT_MS)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            headless=True,
            executable_path=args.browser,
            args=["--enable-gpu", "--use-angle=metal"] if sys.platform == "darwin"
            else ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
        )
        try:
            errors = []
            page = browser.new_page(
                viewport={"width": args.width, "height": args.height},
                service_workers="block",
            )
            page.set_default_timeout(TIMEOUT_MS)

            def deny(route: Route) -> None:
                errors.append("Unexpected network request")
                route.abort()

            page.route(re.compile(r"^https?://"), deny)
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
            flight(page, args.screens)
            assert not errors, errors
        finally:
            browser.close()


if __name__ == "__main__":
    run()
