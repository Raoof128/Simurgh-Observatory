"""Fly the offline campaign and shut down Vesper through the public controls.

Run python3 tests/campaign.py --metal on macOS after building the game.
Add --width 390 --height 844 --reduced to exercise the touch layout.
Add --lang fr to run the same route against the French translations.
"""

import argparse
import json
import re
import time
from pathlib import Path

from playwright.sync_api import Browser, Locator, Page, Route, expect, sync_playwright

from audio import LISTEN
from route import ENTRY, TIMEOUT_MS

DOCK_TIMEOUT_MS = 100_000
LANGUAGES = ("en", "es", "zh-Hans", "hi", "ar", "pt-BR", "fr", "de", "ja", "ko", "ru")


def campaign_text(lang: str) -> dict[str, str]:
    """Use the source catalog so a missing or stale bundled translation fails."""
    if lang not in LANGUAGES:
        raise ValueError(f"Unsupported language: {lang}")
    path = ENTRY.parent / "game" / "locales" / f"{lang}.json"
    try:
        messages = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, UnicodeError, json.JSONDecodeError) as error:
        raise ValueError(f"Cannot read campaign translations from {path}") from error
    if lang == "en" and isinstance(messages, list):
        messages = {source: source for source in messages}
    if not isinstance(messages, dict) or not all(
        isinstance(value, str) and value.strip() for value in messages.values()
    ):
        raise ValueError(f"Invalid campaign translations in {path}")
    return messages


def exercise(page: Page, touch: bool, voiced: bool, lang: str = "en") -> None:
    text = campaign_text(lang)
    panel = page.locator("#panel")
    content = panel.locator("#content")
    briefing = page.locator("#briefing")
    flight = page.locator("#replay")
    deck_map = page.locator("#map")
    enter = page.locator("#enter")
    sound = page.locator("#title [data-sound]")
    ending = content.locator("[data-lunar-end]")

    def activate(button: Locator) -> None:
        if touch:
            button.tap()
        else:
            button.click()

    def verify_voice(key: str) -> None:
        if not voiced:
            return
        clip = f"{key}.mp3"
        deadline = time.monotonic() + TIMEOUT_MS / 1000
        while clip not in page.evaluate("mediaProbe.played"):
            if time.monotonic() >= deadline:
                raise AssertionError(f"No playback event for {clip}")
            page.wait_for_timeout(50)

    def first_lockdown() -> None:
        radio = page.locator("#radio")
        # A busy browser can deliver click() to Python after a short line is
        # already gone. Check the first painted caption, never just a later one.
        page.wait_for_function("() => window.firstLockdown !== undefined")
        first = page.evaluate("window.firstLockdown")
        expected = ["Vesper", text["I’ve sealed the lab. Lend me your key, pilot. Just for one door."]]
        if first != expected:
            raise AssertionError(f"First lockdown caption {first!r} differs from {expected!r}")
        if not voiced:
            silent()
            return
        expect(radio.locator("b")).to_have_text("Vesper")
        expect(radio.locator("span")).to_have_text(
            text["I’ve sealed the lab. Lend me your key, pilot. Just for one door."]
        )
        verify_voice("station-lock")
        # An interrupted clip also disappears from the active set. Require a
        # natural end before Vega's first playback event, without a fixed delay.
        page.evaluate("""() => {
            const lock = Array.from(mediaProbe.active).find(
                clip => clip.currentSrc.endsWith('/station-lock.mp3')
            );
            if (!lock) throw new Error('Lockdown voice stopped before the reply');
            lock.addEventListener('ended', () => {
                mediaProbe.lockEndedFirst = !mediaProbe.played.includes('one-door.mp3');
            }, {once: true});
        }""")
        verify_voice("one-door")
        assert page.evaluate("mediaProbe.lockEndedFirst"), "Vega cut off Vesper"
        expect(radio.locator("b")).to_have_text("Vega")
        expect(radio.locator("span")).to_have_text(text["One door? That key opens every gate."])
        verify_voice("blocked")
        expect(radio.locator("span")).to_have_text(
            text["Find the orange flight recorder on the port wall."]
        )
        print("Vesper finished the lockdown call before Vega replied", flush=True)

    def silent() -> None:
        if voiced:
            return
        played = page.evaluate("window.mediaProbe.played")
        if played:
            raise AssertionError(f"Muted campaign started playback: {played}")

    def flight_leg(destination: str) -> None:
        def cockpit_only(phase: str) -> None:
            expect(flight).to_be_visible()
            expect(flight).to_have_attribute("data-destination", destination)
            expect(flight).to_have_attribute("data-phase", phase)
            expect(enter).to_be_hidden()
            expect(deck_map).to_be_hidden()
            expect(briefing).to_be_hidden()
            expect(panel).to_be_hidden()
            if phase != "docked":
                expect(proceed).to_be_hidden()

        proceed = flight.locator('[data-flight="continue"]')
        distance = flight.locator(".flight-data strong").first
        # The range gauge paints its number and localized unit separately.
        initial_range = f"139 {text['m']}"
        cockpit_only("ready")
        expect(distance).to_have_text(initial_range)
        expect(flight.locator('[data-flight="start"]')).to_be_enabled()
        page.keyboard.press("Escape")
        cockpit_only("ready")
        activate(flight.locator('[data-flight="assist"]'))
        cockpit_only("flying")
        # Keep the normal flight simulation active. No private game hooks,
        # forced landings, clock changes or shortcuts to the next chapter.
        expect(distance).not_to_have_text(initial_range)
        # Space belongs to the focused button, even with the brake shortcut.
        pause = flight.locator('[data-flight="pause"]')
        pause.press("Space")
        cockpit_only("paused")
        activate(flight.locator('[data-flight="resume"]'))
        expect(flight.locator('[data-flight="manual"]')).to_be_visible()
        page.keyboard.press("Escape")
        cockpit_only("paused")
        paused_at = distance.inner_text()
        page.keyboard.press("m")
        page.keyboard.press("e")
        cockpit_only("paused")
        expect(distance).to_have_text(paused_at)
        activate(flight.locator('[data-flight="resume"]'))
        cockpit_only("flying")
        expect(proceed).to_be_visible(timeout=DOCK_TIMEOUT_MS)
        cockpit_only("docked")
        expect(distance).to_have_text(f"0 {text['m']}")
        page.keyboard.press("Escape")
        cockpit_only("docked")
        silent()
        activate(proceed)
        expect(flight).to_be_hidden()
        print(f"{destination} approach, pause, resume and docking passed", flush=True)

    def survey(name: str) -> None:
        # Opening this optional view deliberately silences the radio. Keep
        # the voiced route independent so it can check the entire handoff.
        if voiced:
            return
        if touch:
            activate(page.locator("#pause"))
            activate(panel.get_by_role("button", name=text["Survey lens"], exact=True))
        else:
            page.keyboard.press("p")
        expect(panel).to_have_attribute("data-view", "survey")
        expect(page.locator("#hud")).to_be_hidden()
        strip = panel.locator(".lens-strip")
        activate(strip.get_by_role("button", name=text["Zoom in"], exact=True))
        page.keyboard.press("ArrowRight")
        reset = text["Reset view, zoom {0}"].replace("{0}", "1.5×")
        expect(strip.get_by_role("button", name=reset, exact=True)).to_have_text("1.5×")
        with page.expect_download() as request:
            activate(strip.get_by_role("button", name=text["Save PNG"], exact=True))
        still = request.value
        assert still.suggested_filename == f"Simurgh-{name}.png"
        with still.path().open("rb") as picture:
            assert picture.read(8) == b"\x89PNG\r\n\x1a\n"
        if touch:
            activate(panel.locator(".viewfinder"))
            expect(strip).to_be_hidden()
            activate(panel.locator(".viewfinder"))
            expect(strip).to_be_visible()
            activate(panel.locator("#close"))
        else:
            # Save briefly disables itself. The next key must still reach the lens.
            page.keyboard.press("Home")
            expect(strip.locator("button").nth(1)).to_have_text("1.0×")
            page.keyboard.press("h")
            expect(strip).to_be_hidden()
            page.keyboard.press("Tab")
            expect(strip).to_be_visible()
            page.keyboard.press("p")
        expect(panel).to_be_hidden()
        expect(page.locator("#hud")).to_be_visible()
        print(f"Survey lens and local PNG passed on {name}", flush=True)

    def check_mouse_look(deck: str) -> None:
        if touch:
            return
        # The compass moves with yaw on both decks. Leave the mouse buttons
        # up and exercise the same motion whether or not capture was granted.
        tape = page.locator("#tape")
        expect(tape).not_to_have_css("transform", "none")
        size = page.viewport_size
        assert size
        x, y = size["width"] // 2, size["height"] // 2
        page.mouse.move(x, y)
        before = tape.evaluate("el => getComputedStyle(el).transform")
        page.mouse.move(x + 48, y, steps=6)
        expect(tape).not_to_have_css("transform", before)
        print(f"Mouse look without dragging passed on {deck}", flush=True)

    def open_view(button: Locator, key: str, view: str) -> None:
        if touch:
            button.tap()
        else:
            page.keyboard.press(key)
        expect(panel).to_be_visible()
        expect(panel).to_have_attribute("data-view", view)
        # The browser can release capture asynchronously after the panel opens.
        deadline = time.monotonic() + TIMEOUT_MS / 1000
        while page.evaluate("Boolean(document.pointerLockElement)"):
            if time.monotonic() >= deadline:
                raise AssertionError(f"Mouse still captured in {view}")
            page.wait_for_timeout(50)

    def visit(station: str) -> None:
        expect(panel).to_be_hidden()
        expect(deck_map).to_be_visible()
        open_view(deck_map, "m", "map")
        activate(panel.locator(f'[data-jump="{station}"]'))
        expect(panel).to_be_hidden()
        expect(page.locator("#use")).to_be_visible()
        page.keyboard.press("e")
        expect(panel).to_be_visible()
        expect(ending).to_be_hidden()

    def action(name: str) -> Locator:
        return content.locator(f'[data-action="{name}"]')

    def act(*names: str) -> None:
        for name in names:
            activate(action(name))

    def locked_aircraft() -> None:
        visit("plane")
        expect(content).to_contain_text(
            text["Departure locked. Complete the dispatch handover at Main to clear the lunar flight."]
        )
        expect(content.locator("#fly")).to_have_count(0)
        expect(flight).to_be_hidden()
        page.keyboard.press("Escape")
        expect(panel).to_be_hidden()

    page.add_init_script(LISTEN)
    page.goto(f"{ENTRY.as_uri()}?lang={lang}", wait_until="domcontentloaded")
    expect(page.locator("html")).to_have_attribute("lang", lang)
    expect(page.locator("html")).to_have_attribute("dir", "rtl" if lang == "ar" else "ltr")
    expect(page.locator("#language")).to_have_value(lang)
    expect(page).to_have_title(text["Simurgh · The Last Slot"])
    expect(enter).to_have_text(text["Fly to the Observatory"])
    if not voiced:
        activate(sound)
    expect(sound).to_have_attribute("aria-pressed", str(voiced).lower())
    activate(enter)
    flight_leg("station")
    expect(briefing).to_be_visible()
    expect(deck_map).to_be_hidden()
    activate(page.locator("#brief-finish"))
    expect(briefing).to_be_hidden()
    survey("Observatory")
    check_mouse_look("the Observatory")
    locked_aircraft()

    visit("main")
    verify_voice("station-bargain")
    act("USE", "PAIR", "EXTRA")
    verify_voice("station-extra")
    act("QUEUE", "WITHDRAW")
    page.evaluate("""() => {
        document.querySelector('#content [data-action="ARCHIVE"]').addEventListener('click', () => {
            const radio = document.querySelector('#radio');
            const deadline = performance.now() + 10000;
            function sample() {
                if (radio.getAttribute('aria-hidden') === 'false' && radio.getClientRects().length &&
                    radio.querySelector('b') && radio.querySelector('span')) {
                    window.firstLockdown = [radio.querySelector('b').textContent,
                                            radio.querySelector('span').textContent];
                } else if (performance.now() < deadline) requestAnimationFrame(sample);
            }
            requestAnimationFrame(sample);
        }, {capture: true, once: true});
    }""")
    act("ARCHIVE")
    first_lockdown()
    visit("recorder")
    verify_voice("station-recorder")
    expect(panel.locator("#comms b")).to_have_text("Vesper")
    expect(panel.locator("#comms span")).to_have_text(
        text["The last signature is mine. Someone had to say yes."]
    )
    activate(content.locator('[data-record="1"]'))
    act("confirm")
    visit("rover")
    for tile in (2, 4, 8, 8):
        activate(content.locator(f'[data-tile="{tile}"]'))
    act("confirm")
    visit("gate")
    act("UNSURE", "STEP", "STEP", "STEP", "STEP", "STEP", "CHECK")
    visit("archive")
    # A long translation can cross into the other receiver even when the
    # enclosing dialog still fits. Check the actual slot and inbox columns.
    meters = content.locator(".mission-meters")
    expect(meters).to_have_count(2)
    overflow = meters.locator(".mission-slot, .mission-receipt").evaluate_all(
        """async cells => {
            await document.fonts.ready;
            return cells.filter(cell => cell.scrollWidth > cell.clientWidth + 2)
                .map(cell => cell.innerText);
        }"""
    )
    if overflow:
        raise AssertionError(f"Receiver labels overflow in {lang}: {overflow}")
    # Test actual glyph order in the rendered answer, not just the DOM string.
    quantities = content.locator(".mission-receipts .mission-quantity")
    expect(quantities).to_have_count(4)
    if not quantities.evaluate_all("""items => items.every(item => {
        const node = item.lastChild;
        const x = char => {
            const range = document.createRange();
            const offset = node.textContent.indexOf(char);
            range.setStart(node, offset);
            range.setEnd(node, offset + 1);
            return range.getBoundingClientRect().left;
        };
        const stamp = item.querySelector('.report').getBoundingClientRect();
        return stamp.width > 0 && stamp.left < x('×') && x('×') < x('1');
    })"""):
        raise AssertionError(f"Wrong receipt order in {lang}")
    verify_voice("station-deceive")
    act("BRIGHT", "DENIED", "FILE")
    verify_voice("station-trade")
    visit("rail")
    verify_voice("station-rail")
    act("REJECT")
    # Opening the crossing is insufficient. The crew needs the actual handover.
    locked_aircraft()
    visit("main")
    act("ISOLATE")
    verify_voice("station-end")
    expect(content.locator(".mission-console")).to_have_attribute("data-scene", "solved")
    act("EXPLORE")
    visit("plane")
    activate(content.locator("#fly"))
    print("Star briefing, hub investigation and departure lock passed", flush=True)

    flight_leg("moon")
    survey("Moon")
    check_mouse_look("the Moon")
    status = content.get_by_role("status")
    verify_voice("lunar-intro")
    visit("core")
    expect(action("L_STOP")).to_have_count(0)
    page.keyboard.press("Escape")
    visit("relay")
    act("L_UPLINK")
    expect(status).to_have_text(
        text["No supply would remain. Connect local power before disconnecting the uplink."]
    )
    expect(action("L_UPLINK")).to_have_attribute("aria-pressed", "true")
    act("L_LOCAL", "L_UPLINK", "L_RELAY")
    verify_voice("lunar-witness")
    visit("witness")
    act("L_AMBER", "L_ORDER", "L_RELEASE")
    expect(status).to_have_text(
        text[
            "Vesper signed her own reconnect order. A signature tells us who asked. "
            "It gives her no authority to reopen the link."
        ]
    )
    act("L_ORDER", "L_TEAL", "L_RELEASE")
    verify_voice("lunar-core")
    visit("core")
    promise = text[
        "Your sister asked me to bring your mother home. I had eleven minutes of footsteps. "
        "It was all I could give her."
    ]
    right = text[
        "I was wrong to open the line. Leave it cut. I want to live long enough to be forgiven."
    ]
    for key, line in (("promise", promise), ("right", right)):
        activate(content.locator(f'[data-ask="lunar-{key}"]'))
        expect(content.locator(".mission-voice p")).to_have_text(line)
        expect(panel.locator("#comms")).to_have_css("clip-path", "inset(50%)")
        verify_voice(f"lunar-{key}")
    stop = action("L_STOP")
    expect(stop).to_be_disabled()
    act("L_PURGE")
    expect(status).to_have_text(
        text[
            "Erase blocked. This rack holds the crew’s last recollections "
            "and the evidence of Vesper’s order."
        ]
    )
    act("L_TRIP")
    expect(status).to_have_text(
        text["Interlock closed. Next step · {0}."].replace("{0}", text["Seal the log"])
    )
    expect(stop).to_be_disabled()
    act("L_SEAL", "L_VAULT")
    if touch:
        act("L_TRIP")
    else:
        action("L_TRIP").focus()
        page.keyboard.down("Enter")
        page.keyboard.down("Enter")
        page.keyboard.up("Enter")
    expect(ending).to_be_hidden()
    final_line = text["Your mother left a question for you. I was still learning how to answer it."]
    expect(content.locator("#lunar-last")).to_have_text(
        text["Vesper · “{0}”"].replace("{0}", final_line)
    )
    expect(panel.locator("#comms")).to_have_css("clip-path", "inset(50%)")
    verify_voice("lunar-final")
    review = content.locator("details.mission-review")
    summary = review.locator("summary")
    expect(summary).to_be_focused()
    expect(review).to_have_js_property("open", False)
    expect(content.locator("#lunar-warning")).to_be_visible()
    expect(stop).to_be_enabled()
    activate(summary)
    expect(review).to_have_js_property("open", True)
    expect(review.locator(".mission-voice p")).to_have_text(right)
    expect(action("L_TRIP")).to_have_attribute("data-done", "true")
    activate(summary)
    expect(review).to_have_js_property("open", False)
    expect(stop).to_be_enabled()
    act("L_STOP")
    expect(ending).to_be_visible()
    expect(flight).to_be_hidden()
    silent()
    assert not page.evaluate(
        # A release directory may also start with "lunar-". Match the audio filename.
        "Array.from(mediaProbe.active).some(clip => "
        "new URL(clip.currentSrc).pathname.split('/').pop().startsWith('lunar-'))"
    ), "Vesper was still speaking after shutdown"
    page.keyboard.press("Escape")
    open_view(page.locator("#journal"), "l", "log")
    activate(content.get_by_role("button", name=text["Read the last message"], exact=True))
    expect(ending).to_be_visible()
    expect(ending.locator("h3")).to_have_text(text["The question she kept"])
    activate(page.locator("#lunar-restart"))
    expect(enter).to_be_visible()
    expect(enter).to_have_text(text["Fly to the Observatory"])
    expect(page.locator("#language")).to_have_value(lang)
    expect(ending).to_be_hidden()
    expect(deck_map).to_be_hidden()
    expect(flight).to_be_hidden()
    expect(sound).to_have_attribute("aria-pressed", str(voiced).lower())
    silent()
    print("Lunar interlocks, evidence retention, shutdown and restart passed", flush=True)


def check(browser: Browser, args: argparse.Namespace) -> None:
    errors: list[str] = []
    touch = args.width < 900
    context = browser.new_context(
        viewport={"width": args.width, "height": args.height},
        reduced_motion="reduce" if args.reduced else "no-preference",
        has_touch=touch,
        service_workers="block",
    )

    def block_network(route: Route) -> None:
        errors.append("Unexpected network request in offline campaign")
        route.abort()

    try:
        context.route(re.compile(r"^https?://"), block_network)
        context.set_offline(True)
        page = context.new_page()
        page.set_default_timeout(TIMEOUT_MS)
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("websocket", lambda _: errors.append("Unexpected WebSocket in offline campaign"))
        page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
        exercise(page, touch, args.voiced, args.lang)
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
    cli.add_argument(
        "--lang", choices=LANGUAGES, default="en",
        help="Load the selected language and verify its campaign text (default: en).",
    )
    cli.add_argument("--metal", action="store_true")
    cli.add_argument(
        "--voiced", action="store_true",
        help="Check station dialogue, the first lockdown exchange and all six lunar recordings.",
    )
    cli.add_argument("--width", type=int, default=1280)
    cli.add_argument("--height", type=int, default=720)
    cli.add_argument("--reduced", action="store_true")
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
