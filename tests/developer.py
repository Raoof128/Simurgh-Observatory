"""Exercise the local developer menu and public entry point offline.

Run python3 tests/developer.py --metal on macOS after building the game.
Add --lang ar --width 390 --height 844 to exercise the touch layout in Arabic.
"""

import argparse
import re
from pathlib import Path

from playwright.sync_api import Browser, Locator, Page, Route, expect, sync_playwright

from audio import LISTEN
from campaign import LANGUAGES, campaign_text
from route import ENTRY, TIMEOUT_MS, free_cursor


def exercise(page: Page, touch: bool, lang: str) -> None:
    text = campaign_text(lang)
    menu = page.locator("#developer")
    panel = page.locator("#panel")
    content = panel.locator("#content")
    mission = content.locator(".mission-console")
    flight = page.locator("#replay")
    ending = content.locator("[data-lunar-end]")
    enter = page.locator("#enter")

    def activate(button: Locator) -> None:
        if touch:
            button.tap()
        else:
            button.click()

    def load(point: str) -> None:
        print(f"Loading {point}", flush=True)
        if not menu.is_visible():
            page.keyboard.press("F2")
        expect(menu).to_be_visible()
        activate(menu.locator(f'button[data-checkpoint="{point}"]'))
        activate(menu.locator("#dev-start"))
        expect(menu).to_be_hidden()
        expect(page.locator("html")).to_have_attribute("lang", lang)

    def cockpit(destination: str) -> None:
        load(f"{destination}-flight")
        expect(flight).to_be_visible()
        expect(flight).to_have_attribute("data-destination", destination)
        expect(flight).to_have_attribute("data-phase", "ready")
        expect(flight.locator('[data-flight="start"]')).to_be_enabled()
        expect(panel).to_be_hidden()

    def deck(point: str, goal: str) -> None:
        load(point)
        expect(page.locator("#map")).to_be_visible()
        expect(page.locator("#goal")).to_have_text(text[goal])
        expect(flight).to_be_hidden()
        expect(panel).to_be_hidden()

    def console(point: str, scene: str, action: str) -> None:
        load(point)
        expect(mission).to_be_visible()
        expect(mission).to_have_attribute("data-scene", scene)
        expect(mission.locator(f'[data-action="{action}"]')).to_be_enabled()

    def lunar(point: str, task: str, action: str) -> Locator:
        load(point)
        control = content.locator(f'[data-lunar-task="{task}"] [data-action="{action}"]')
        expect(control).to_be_visible()
        return control

    def last_message() -> None:
        expect(ending).to_be_visible()
        expect(ending.locator("h3")).to_have_text(text["The question she kept"])
        expect(ending.locator("#lunar-restart")).to_be_enabled()
        if page.evaluate(
            # A release directory may also start with "lunar-". Match the audio filename.
            "Array.from(mediaProbe.active).some(clip => "
            "new URL(clip.currentSrc).pathname.split('/').pop().startsWith('lunar-'))"
        ):
            raise AssertionError("Vesper was still speaking after shutdown")

    page.add_init_script(LISTEN)
    page.goto(f"{ENTRY.as_uri()}?level=ending&lang={lang}", wait_until="domcontentloaded")
    expect(enter).to_be_visible()
    page.keyboard.press("F2")
    controls = page.locator("[data-developer], #developer, #dev-start, [data-checkpoint]")
    expect(controls).to_have_count(0)
    expect(ending).to_be_hidden()
    expect(enter).to_be_enabled()

    # Keep one tab and context throughout. Only the two entry points use goto.
    dev = ENTRY.with_name("dev.html")
    page.goto(f"{dev.as_uri()}?lang={lang}", wait_until="domcontentloaded")
    expect(menu).to_be_visible()
    expect(menu.locator("[data-checkpoint]")).to_have_count(28)
    search = menu.locator('input[type="search"]')
    search.fill("no such destination")
    expect(menu.locator("#dev-start")).to_be_disabled()
    search.fill("Uplink relay")
    expect(menu.locator('[data-checkpoint="relay"]')).to_have_attribute("aria-pressed", "true")
    search.fill("")
    activate(menu.locator(".dev-next"))
    expect(menu.locator('[data-checkpoint="witness"]')).to_have_attribute("aria-pressed", "true")
    load("film")
    expect(page.locator("#cinema #skip")).to_be_visible()
    cockpit("station")
    load("briefing")
    expect(page.locator("#briefing #brief-finish")).to_be_visible()
    deck("station", "Inspect the two reports")
    console("main", "deck", "USE")
    # Without a keyboard a modal console must still have an active way back.
    activate(panel.locator("#dev-toggle"))
    expect(menu).to_be_visible()
    activate(menu.locator(".dev-resume"))
    expect(mission).to_have_attribute("data-scene", "deck")
    console("pair", "pair", "EXTRA")
    console("queue", "queue", "WITHDRAW")
    load("recorder")
    expect(content.locator('[data-record="1"]')).to_be_visible()
    load("rover")
    expect(content.locator('[data-tile="8"]')).to_be_visible()
    console("gate", "gate", "UNSURE")
    console("trace", "trace", "STEP")
    expect(mission).to_have_attribute("data-index", "0")
    console("proof", "proof", "BRIGHT")
    expect(content.locator('[data-action="FILE"]')).to_be_disabled()
    load("rail")
    expect(content.locator('[data-action="REJECT"]')).to_be_visible()
    console("dispatch", "contain", "ISOLATE")
    for point, title in (("ignore", "Wrong report delivered"), ("halt", "The shift is waiting")):
        console(point, "outcome", "AGAIN")
        expect(mission.locator(".mission-title")).to_have_text(text[title])
    console("solved", "solved", "EXPLORE")
    load("drills")
    expect(content.locator("[data-practice] [data-drill]")).to_have_count(3)
    load("logs")
    expect(content.locator(".rack details.entry")).to_have_count(4)
    expect(content.locator(".memory")).to_be_visible()
    load("plane")
    expect(content.locator("#fly")).to_be_visible()
    cockpit("moon")
    deck("moon", "Cut Vesper’s uplink")
    page.keyboard.press("F3")
    expect(page.locator(".dev-meter")).to_contain_text("fps")
    page.keyboard.press("F3")
    expect(page.locator(".dev-meter")).to_be_hidden()
    page.keyboard.press("F2")
    activate(menu.locator('[data-checkpoint="witness"]'))
    activate(menu.locator("#dev-nearby"))
    activate(menu.locator("#dev-start"))
    expect(panel).to_be_hidden()
    expect(page.locator("#use")).to_be_visible()
    if not touch:
        # The nearby checkpoint enters mouse look. Free the pointer before
        # clicking the HUD, just as a pilot does on either deck.
        free_cursor(page)
    activate(page.locator("#use"))
    expect(content.locator('[data-lunar-task="witness"]')).to_be_visible()
    expect(lunar("relay", "relay", "L_LOCAL")).to_have_attribute("aria-pressed", "false")
    expect(lunar("witness", "witness", "L_AMBER")).to_have_attribute("aria-pressed", "false")
    expect(lunar("core", "core", "L_STOP")).to_be_disabled()
    stop = lunar("battery", "core", "L_STOP")
    expect(stop).to_be_enabled()
    expect(content.locator("#lunar-warning")).to_be_visible()
    activate(stop)
    # The tab stays visible while focus is elsewhere. Wait beyond even the
    # full-motion cutoff to prove the final cue and message wait together.
    page.evaluate("window.dispatchEvent(new Event('blur'))")
    page.wait_for_timeout(2700)
    expect(ending).to_be_hidden()
    page.evaluate("window.dispatchEvent(new Event('focus'))")
    last_message()
    # Dismiss the real ending so it cannot satisfy the direct ending check.
    page.keyboard.press("Escape")
    expect(ending).to_be_hidden()
    load("ending")
    last_message()
    console("main", "deck", "USE")
    expect(ending).to_be_hidden()
    load("title")
    expect(enter).to_be_visible()
    expect(enter).to_be_enabled()
    expect(panel).to_be_hidden()
    expect(page.locator("#language")).to_have_value(lang)


def check(browser: Browser, args: argparse.Namespace) -> None:
    errors: list[str] = []
    touch = args.width < 900
    context = browser.new_context(
        viewport={"width": args.width, "height": args.height},
        has_touch=touch,
        service_workers="block",
    )

    def block_network(route: Route) -> None:
        errors.append("Unexpected network request during offline checkpoint test")
        route.abort()

    try:
        context.route(re.compile(r"^https?://"), block_network)
        context.set_offline(True)
        page = context.new_page()
        page.set_default_timeout(TIMEOUT_MS)
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("websocket", lambda _: errors.append("Unexpected WebSocket"))
        page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
        exercise(page, touch, args.lang)
        if errors:
            raise AssertionError(errors)
        print(
            f"Passed offline on Chromium {browser.version} at {args.width} × {args.height} "
            f"({args.lang})"
        )
    finally:
        context.close()


def main() -> None:
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--browser", type=Path)
    cli.add_argument("--metal", action="store_true")
    cli.add_argument("--width", type=int, default=1280)
    cli.add_argument("--height", type=int, default=720)
    cli.add_argument("--lang", choices=LANGUAGES, default="en")
    args = cli.parse_args()
    if min(args.width, args.height) < 1:
        cli.error("Width and height must be positive")
    expect.set_options(timeout=TIMEOUT_MS)
    flags = (
        ["--enable-gpu", "--use-angle=metal"] if args.metal
        else ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"]
    )
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=args.browser, headless=True, args=flags)
        try:
            check(browser, args)
        finally:
            browser.close()


if __name__ == "__main__":
    main()
