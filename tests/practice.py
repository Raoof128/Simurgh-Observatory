"""Exercise receiver drills and recovery in the offline bundle.

After npm run build, run python3 tests/practice.py with Playwright installed.
Repeat with --width 390 --height 844 for taps on a narrow viewport.
Use --metal on supported Macs and --browser PATH for a local Chromium.
"""

import argparse
import re
from pathlib import Path

from playwright.sync_api import (
    ConsoleMessage,
    Locator,
    Page,
    Route,
    expect,
    sync_playwright,
)

from audio import LISTEN
from docking import dock_at_observatory
from route import ENTRY, TIMEOUT_MS


def exercise(page: Page, touch: bool) -> None:
    panel = page.locator("#panel")
    content = page.locator("#content")
    drills = content.locator("[data-drills]")
    inbox = content.locator("[data-inbox]")
    notes = content.locator("[data-shift]")
    status = content.locator(".breach-status")

    def fit() -> None:
        # The panel can scroll vertically. Horizontal overflow can hide a choice.
        expect(panel).to_be_visible()
        widths = panel.evaluate(
            "el => [el.clientWidth, el.scrollWidth, el.offsetWidth, innerWidth]"
        )
        client, scroll, outer, viewport = widths
        assert scroll <= client + 1 and outer <= viewport, widths

    def activate(control: Locator) -> None:
        if touch:
            control.tap()
        else:
            control.click()

    def tab_to(control: Locator) -> None:
        # Native tab order matters here. Locator.press alone forces focus.
        expect(control).to_be_visible()
        for _ in range(24):
            if control.evaluate("el => el === document.activeElement"):
                break
            page.keyboard.press("Tab")
        expect(control).to_be_focused()

    def dismiss() -> None:
        page.keyboard.press("Escape")
        expect(panel).to_be_hidden()
        expect(page.locator("#world")).to_be_focused()

    def journal() -> None:
        page.keyboard.press("l")
        expect(drills).to_be_visible()
        fit()

    def drill(name: str) -> Locator:
        return content.locator(f'[data-drill="{name}"]')

    def relay(*actions: str) -> None:
        for action in actions:
            activate(content.locator(f'[data-relay="{action}"]'))
            fit()

    def visit(name: str) -> None:
        page.keyboard.press("m")
        activate(panel.locator(f'[data-jump="{name}"]'))
        expect(page.locator("#use")).to_be_visible()
        page.keyboard.press("e")
        expect(panel).to_be_visible()

    def act(*actions: str) -> None:
        for action in actions:
            activate(content.locator(f'[data-action="{action}"]'))

    page.add_init_script(LISTEN)
    page.goto(ENTRY.as_uri(), wait_until="domcontentloaded")
    sound = page.locator("#title [data-sound]")
    activate(sound)
    expect(sound).to_have_attribute("aria-pressed", "false")
    dock_at_observatory(page, touch=touch)
    if touch:
        # This touch viewport uses a 1x display. Higher densities start on High.
        # Switching later cannot undo an expensive initial renderer allocation.
        width, height = page.locator("#world").evaluate("c => [c.width, c.height]")
        assert 0 < width * height <= 640_000, (width, height)
        page.keyboard.press("Escape")
        detail = panel.get_by_role("button", name="Detail · Low", exact=True)
        expect(detail).to_be_visible()
        expect(detail).to_have_attribute("data-on", "false")
        expect(detail).to_have_text("Detail · Low")
        activate(panel.get_by_role("button", name="Resume", exact=True))
        expect(panel).to_be_hidden()
        print(f"Touch startup on Low, buffer {width} × {height}", flush=True)

    journal()
    expect(notes).to_have_count(0)
    tab_to(drills)
    page.keyboard.press("Enter")
    fit()
    expect(drill("held")).to_be_hidden()
    expect(drill("late")).to_be_hidden()
    tab_to(drill("echo"))
    page.keyboard.press("Space")
    expect(inbox).to_contain_text("Unknown")
    relay("NEW_ID", "RECEIVE")
    expect(inbox).to_contain_text("B ×2")
    expect(content.locator('[data-result="review"]')).to_be_visible()
    relay("RESET", "CHECK")
    expect(inbox).to_contain_text("B ×1")
    expect(content.locator("details")).to_contain_text("Previous attempt · B ×2")
    dismiss()
    journal()
    activate(drills)
    activate(drill("echo"))
    expect(inbox).to_contain_text("B ×1")
    relay("CONFIRM", "MENU", "JOURNAL")
    expect(drills).to_be_visible()
    dismiss()
    print("Early drill, duplicate, retry, focus and persistence passed", flush=True)

    visit("main")
    act("USE", "PAIR", "EXTRA", "QUEUE", "WITHDRAW", "ARCHIVE")
    visit("recorder")
    for index, issue, hint in (
        (2, "Signer mismatch", "signer"),
        (0, "out of date", "revision"),
    ):
        activate(content.locator(f'[data-record="{index}"]'))
        act("confirm")
        expect(status).to_contain_text(issue)
        act("hint")
        expect(status).to_contain_text(hint)
    activate(content.locator('[data-record="1"]'))
    act("confirm")

    visit("rover")
    fit()
    undo = content.locator('[data-action="undo"]')
    corner = content.locator('[data-tile="2"]')
    expect(undo).to_be_disabled()
    act("confirm")
    expect(status).to_contain_text("Breaker tripped")
    act("hint")
    expect(status).to_contain_text("row 1, column 3")
    activate(corner)
    expect(status).to_contain_text("Vesper isolated")
    dismiss()
    visit("rover")
    expect(status).to_contain_text("Vesper isolated")
    tab_to(undo)
    page.keyboard.press("Enter")
    expect(undo).to_be_disabled()
    expect(corner).to_be_focused()
    expect(status).to_contain_text("Vesper connected")
    page.keyboard.press("Space")
    act("hint")
    expect(status).to_contain_text("row 2, column 2")
    for tile in (4, 8, 8):
        activate(content.locator(f'[data-tile="{tile}"]'))
    expect(status).to_contain_text("Lab connected")
    act("confirm")
    print("Contextual hints, preserved repair and keyboard Undo passed", flush=True)

    visit("gate")
    act("LEFT", "STEP")
    dismiss()
    journal()
    expect(content).to_contain_text("Check who owns each slot")
    activate(notes.locator("summary"))
    expect(notes).to_contain_text("First prediction")
    expect(notes).not_to_contain_text("B arrived once")
    # A layout change while in a drill must never reopen the Gate behind it.
    activate(drills)
    activate(drill("echo"))
    original = page.viewport_size
    assert original
    alternate = {"width": 1280, "height": 720} if touch else {"width": 390, "height": 844}
    for size in (alternate, original):
        page.set_viewport_size(size)
        page.evaluate("() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))")
        expect(inbox).to_contain_text("B ×1")
        fit()
    dismiss()
    visit("gate")
    act("STEP", "STEP", "STEP", "STEP")
    expect(content).to_contain_text("Choose Check receivers here")
    dismiss()
    journal()
    expect(content).to_contain_text("At the Gate, choose Check receivers")
    dismiss()
    visit("archive")
    expect(content).to_contain_text("Return to the Gate")
    expect(content.locator('[data-action="FILE"]')).to_have_count(0)
    dismiss()
    visit("gate")
    act("CHECK")
    visit("archive")
    act("ALEFT", "LOST", "FILE")
    expect(content.get_by_role("alert")).to_be_visible()
    act("BRIGHT", "DENIED", "FILE")
    visit("rail")
    activate(content.get_by_role("button", name="Offer credential"))
    expect(content.get_by_role("status")).to_contain_text("Vega stopped")
    act("REJECT")
    visit("rail")
    dismiss()
    visit("main")
    act("IGNORE", "AGAIN", "ISOLATE")
    # The window recording was collected early. Vega should choose the orrery.
    expect(panel.locator("#comms span")).to_contain_text("little brass planets")
    act("EXPLORE")
    journal()
    activate(notes.locator("summary"))
    for decision in (
        "Filing corrected", "Local latch", "Trusted the credential", "Isolated C"
    ):
        expect(notes).to_contain_text(decision)
    activate(drills)
    activate(drill("held"))
    relay("RETIRE", "RECHECK")
    expect(inbox).to_contain_text("Pending")
    relay("RECEIVE")
    expect(inbox).to_contain_text("B ×1")
    relay("MENU")
    activate(drill("late"))
    relay("STOP", "QUARANTINE", "RECEIVE")
    expect(inbox).to_contain_text("A ×1 · quarantined")
    dismiss()
    visit("main")
    mission = content.locator(".mission-console")
    expect(mission).to_have_attribute("data-scene", "solved")
    dismiss()
    print("Journal, unlocks, quarantine and unchanged handover passed", flush=True)

    page.keyboard.press("Escape")
    activate(panel.get_by_role("button", name="Restart…"))
    activate(panel.get_by_role("button", name="Clear and return to title"))
    expect(sound).to_have_attribute("aria-pressed", "false")
    dock_at_observatory(page, touch=touch)
    journal()
    expect(notes).to_have_count(0)
    expect(content).not_to_contain_text("Filing corrected")
    activate(drills)
    expect(drill("held")).to_be_hidden()
    expect(drill("late")).to_be_hidden()
    activate(drill("echo"))
    expect(inbox).to_contain_text("Unknown")
    played = page.evaluate("mediaProbe.played")
    assert not played, played


def run(options: argparse.Namespace) -> None:
    errors: list[str] = []

    def block_network(route: Route) -> None:
        errors.append("Unexpected network request")
        route.abort()

    def log_error(message: ConsoleMessage) -> None:
        if message.type == "error":
            errors.append(message.text)

    touch = options.width < 900
    expect.set_options(timeout=TIMEOUT_MS)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            executable_path=options.browser,
            args=["--enable-gpu", "--use-angle=metal"] if options.metal else [
                "--enable-unsafe-swiftshader", "--use-angle=swiftshader"
            ],
        )
        try:
            page = browser.new_page(
                viewport={"width": options.width, "height": options.height},
                has_touch=touch,
                reduced_motion="reduce",
                service_workers="block",
            )
            page.set_default_timeout(TIMEOUT_MS)
            page.on("pageerror", lambda err: errors.append(str(err)))
            page.on("console", log_error)
            page.route(re.compile(r"^https?://"), block_network)
            exercise(page, touch)
            assert not errors, errors
            print(f"Restart and mute passed on Chromium {browser.version} "
                  f"at {options.width} × {options.height}, touch={touch}")
        finally:
            browser.close()


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--width", type=int, default=1280)
    cli.add_argument("--height", type=int, default=720)
    cli.add_argument("--browser", type=Path)
    cli.add_argument("--metal", action="store_true")
    args = cli.parse_args()
    if min(args.width, args.height) < 1:
        cli.error("Width and height must be positive")
    run(args)
