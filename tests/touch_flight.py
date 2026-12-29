"""Use Chromium touch input to take over both flights and hold Brake through contact."""

import argparse
import sys
import time
from pathlib import Path

from playwright.sync_api import Page, expect, sync_playwright

from docking import DOCK_TIMEOUT_MS
from route import ENTRY, TIMEOUT_MS


def approach(page: Page, destination: str, brake_at: int) -> None:
    """Fly from the visible instruments without accessing the simulation."""
    page.goto(ENTRY.with_name("dev.html").as_uri() + f"?level={destination}-flight&lang=en")
    page.locator("#dev-start").tap()
    cockpit = page.locator("#replay")
    expect(cockpit).to_have_attribute("data-destination", destination)
    cockpit.locator('[data-flight="assist"]').tap()
    cockpit.locator('[data-flight="manual"]').tap()
    brake = cockpit.locator('[data-fly="brake"]')
    expect(brake).to_be_visible()

    # Playwright's tap releases immediately. Chromium's touch API lets us
    # steer with one finger while keeping the other on the brake.
    driver = page.context.new_cdp_session(page)
    points = {}
    for index, name in enumerate(("left", "up", "down", "right", "brake")):
        button = cockpit.locator(f'[data-fly="{name}"]')
        box = button.bounding_box()
        assert box and min(box["width"], box["height"]) >= 44, (name, box)
        points[name] = {
            "id": index + 1,
            "x": box["x"] + box["width"] / 2,
            "y": box["y"] + box["height"] / 2,
        }
        assert button.evaluate(
            "(e, point) => e.contains(document.elementFromPoint(point.x, point.y))",
            points[name],
        ), name

    def touch(kind: str, names: tuple[str, ...] = ()) -> None:
        driver.send(
            "Input.dispatchTouchEvent",
            {"type": kind, "touchPoints": [points[key] for key in names]},
        )

    touch("touchStart", ("right",))
    page.wait_for_timeout(160)
    touch("touchCancel")
    cockpit.locator('[data-flight="pause"]').tap()
    expect(cockpit).to_have_attribute("data-phase", "paused")
    cockpit.locator('[data-flight="resume"]').tap()
    expect(cockpit.locator('[data-flight="manual"]')).to_be_hidden()

    held: tuple[str, ...] = ()
    checked_label = False
    deadline = time.monotonic() + DOCK_TIMEOUT_MS / 1000
    try:
        while time.monotonic() < deadline:
            reading = cockpit.evaluate("""flight => {
                if (flight.dataset.phase !== 'flying') return null;
                return [flight.querySelector('.flight-course').innerText,
                        Number(flight.querySelector('.flight-range strong b').innerText)];
            }""")
            if reading is None:
                break
            course, distance = reading
            inputs = ["brake"] if distance <= brake_at else []
            if course.startswith("Steer "):
                inputs.append(course.split()[1].lower())
            if tuple(inputs) != held:
                if held:
                    touch("touchEnd")
                held = tuple(inputs)
                if held:
                    touch("touchStart", held)
            if "brake" in held and not checked_label:
                # A journal grid class once moved the button and cut off the B.
                expect(brake).to_have_class("flight-held")
                assert brake.evaluate("""button => {
                    const range = document.createRange();
                    range.selectNodeContents(button);
                    const text = range.getBoundingClientRect();
                    const box = button.getBoundingClientRect();
                    return text.width > 0 && text.left >= box.left && text.right <= box.right;
                }""")
                checked_label = True
            page.wait_for_timeout(40)
        assert checked_label and "brake" in held
        expect(cockpit).to_have_attribute("data-phase", "docked")
    finally:
        if held:
            touch("touchEnd")
        driver.detach()

    # A compatibility click can arrive after touchend and land on Continue.
    page.wait_for_timeout(400)
    expect(cockpit).to_have_attribute("data-phase", "docked")
    cockpit.locator('[data-flight="continue"]').tap()
    expect(cockpit).to_be_hidden()
    print(f"{destination} touch takeover, brake and deliberate arrival passed", flush=True)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--browser", type=Path)
    args = parser.parse_args()
    flags = (
        ["--enable-gpu", "--use-angle=metal"]
        if sys.platform == "darwin"
        else ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"]
    )
    expect.set_options(timeout=TIMEOUT_MS)
    with sync_playwright() as pw, pw.chromium.launch(
        executable_path=args.browser, headless=True, args=flags
    ) as browser:
        for leg, width, height, brake in (("station", 390, 844, 30), ("moon", 844, 390, 34)):
            with browser.new_context(
                has_touch=True, offline=True, service_workers="block",
                viewport={"width": width, "height": height},
            ) as context:
                errors: list[str] = []
                page = context.new_page()
                page.on("pageerror", lambda error: errors.append(str(error)))
                approach(page, leg, brake)
                assert not errors, errors


if __name__ == "__main__":
    main()
