"""Check the film fallback, motion, flight focus, scaled HUD, map and Vega hint offline."""

import argparse
from pathlib import Path

from playwright.sync_api import Page, expect, sync_playwright

from docking import dock_at_observatory
from route import ENTRY, TIMEOUT_MS, free_cursor


def recovery(page: Page) -> None:
    page.goto(ENTRY.as_uri(), wait_until="domcontentloaded")
    world = page.locator("#world")
    expect(world).to_have_js_property("inert", True)
    motion = page.locator("#title-motion")
    expect(motion).to_be_disabled()
    expect(motion).to_have_attribute("aria-pressed", "false")
    page.emulate_media(reduced_motion="no-preference")
    expect(motion).to_be_enabled()
    expect(motion).to_have_attribute("aria-pressed", "true")
    motion.click()
    page.reload(wait_until="domcontentloaded")
    expect(motion).to_be_enabled()
    expect(motion).to_have_attribute("aria-pressed", "false")
    expect(motion).to_contain_text("Reduced")
    motion.click()
    page.emulate_media(reduced_motion="reduce")
    expect(motion).to_be_disabled()
    page.set_viewport_size({"width": 320, "height": 568})
    sound = page.locator("#title-sound")
    expect(sound).to_have_accessible_name("Sound on")
    sound.click()
    expect(sound).to_have_accessible_name("Sound off")
    page.reload(wait_until="domcontentloaded")
    expect(sound).to_have_attribute("aria-pressed", "false")
    expect(sound).to_have_accessible_name("Sound off")
    sound.click()
    expect(sound).to_have_accessible_name("Sound on")
    page.set_viewport_size({"width": 1280, "height": 720})
    print("Pre-flight motion choice, reload and system override passed", flush=True)
    page.locator("#watch").click()
    movie = page.locator("#movie")
    expect(movie).to_have_css("object-fit", "scale-down")
    expect(movie).to_have_js_property("paused", False)
    # Delay one play rejection until the pilot has already resumed a second time.
    movie.evaluate("""video => {
        const play = video.play.bind(video);
        video.play = () => {
            video.play = play;
            return new Promise((resolve, reject) => {
                video.rejectPrevious = () => reject(new DOMException('Old play', 'AbortError'));
            });
        };
    }""")
    page.locator("#hold").click()
    expect(movie).to_have_js_property("paused", True)
    page.locator("#hold").click()
    page.locator("#hold").click()
    expect(movie).to_have_js_property("paused", False)
    movie.evaluate("video => video.rejectPrevious()")
    expect(movie).to_have_js_property("paused", False)
    expect(page.locator("#cc")).not_to_contain_text("Playback unavailable")
    hold = page.locator("#hold")
    # Media events can arrive out of order while the decoder winds down.
    movie.dispatch_event("error")
    expect(movie).to_have_js_property("paused", True)
    expect(hold).to_have_text("Resume")
    movie.dispatch_event("timeupdate")
    caption = page.locator("#cc")
    expect(caption).to_contain_text("Choose Begin approach", timeout=2000)
    status = caption.get_by_role("status")
    expect(status).to_contain_text("Playback unavailable")
    expect(page.locator("#film-line")).to_be_empty()
    expect(page.locator("#skip")).to_be_enabled()
    hold.click()
    expect(movie).to_have_js_property("paused", False)
    expect(caption).not_to_contain_text("Choose Begin approach")
    expect(status).to_be_empty()
    print("Film failure survives a late time update and clears on playback", flush=True)
    page.keyboard.press("Shift+Tab")
    expect(world).not_to_be_focused()
    # Simulate the event rather than destroying the shared GPU context.
    world.dispatch_event("webglcontextlost")
    expect(page.locator("#cinema")).to_be_hidden()
    expect(movie).to_have_js_property("paused", True)
    expect(page.locator("#fixed")).to_be_focused()
    expect(page.locator("#fixed")).to_be_visible()
    movie.dispatch_event("ended")
    expect(page.locator("#title")).to_have_attribute("data-state", "unavailable")
    expect(page.locator("#enter")).to_be_disabled()
    print("Film context loss and delayed end event passed", flush=True)


def compact_objective(page: Page) -> None:
    """The preview, live objective and distance must agree across fitting changes."""
    page.goto(ENTRY.with_name("dev.html").as_uri() + "?level=station")
    page.locator("#dev-start").click()
    page.locator("#pause").click()
    page.locator('[data-setting="bearing"]').click()
    page.keyboard.press("Escape")
    for width, height in [(320, 568), (360, 800), (390, 844), (414, 896), (568, 320)]:
        page.set_viewport_size({"width": width, "height": height})
        previous = 0
        for size in (100, 115, 130, 150):
            page.locator("#pause").click()
            page.locator(".sizes label").filter(has_text=f"{size}%").click()
            preview = page.locator(".preview strong").evaluate(
                "e => parseFloat(getComputedStyle(e).fontSize)"
            )
            page.keyboard.press("Escape")
            expect(page.locator("#stage .range")).to_be_visible()
            expect(page.locator("#stage .range")).to_have_text("3 m")
            actual = page.locator("#goal").evaluate(
                "e => parseFloat(getComputedStyle(e).fontSize)"
            )
            assert actual >= previous and abs(actual - preview) < 0.01, (
                width, height, size, previous, actual, preview
            )
            previous = actual
    print("Objective size, preview and distance passed at 20 viewport/scale pairs", flush=True)


def scaled_map(page: Page) -> None:
    """The marker, its caption and the centre must reach the same station."""
    page.keyboard.press("Escape")
    page.keyboard.press("Escape")
    page.locator(".sizes label").filter(has_text="150%").click()
    page.keyboard.press("m")
    stops = page.locator(".deck-chart [data-jump]")
    expect(stops).to_have_count(9)
    for width, height in (
        (1280, 720), (844, 390), (640, 360), (390, 844), (375, 667), (320, 568),
    ):
        page.set_viewport_size({"width": width, "height": height})
        # Give ResizeObserver a layout pass before measuring the projected pins.
        missed = stops.evaluate_all("""async buttons => {
            await new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)));
            const panel = document.querySelector('#panel');
            const failures = [];
            if (panel.scrollWidth > panel.clientWidth + 1) failures.push('horizontal overflow');
            for (const button of buttons) {
                button.scrollIntoView({block:'center', inline:'nearest', behavior:'instant'});
                const label = button.querySelector('.chart-name');
                const stage = button.closest('.chart-stage').getBoundingClientRect();
                const box = label.getBoundingClientRect();
                if (box.left < stage.left - 1 || box.right > stage.right + 1 ||
                    box.top < stage.top - 1 || box.bottom > stage.bottom + 1) {
                    failures.push(button.dataset.jump + ' clipped label');
                }
                for (const part of [button, label, button.querySelector('.chart-mark')]) {
                    const r = part.getBoundingClientRect();
                    const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
                    if (hit?.closest('button') !== button) failures.push(button.dataset.jump);
                }
            }
            panel.scrollTo(0, 0);
            return failures;
        }""")
        assert not missed, (width, height, missed)
    print("Nine map destinations at six sizes and 150% scale passed", flush=True)


def on_foot(page: Page) -> None:
    page.reload(wait_until="domcontentloaded")
    page.locator("#title [data-sound]").click()
    dock_at_observatory(page)
    free_cursor(page)
    page.keyboard.press("Escape")
    expect(page.locator('#views [data-face="settings"]')).to_be_focused()
    control = page.locator("[data-motion] .lever")
    notice = page.locator(".system-motion")
    expect(notice).to_be_visible()
    expect(control).to_be_hidden()
    page.emulate_media(reduced_motion="no-preference")
    expect(control).to_contain_text("Full")
    control.click()
    expect(control).to_contain_text("Reduced")
    page.emulate_media(reduced_motion="reduce")
    expect(control).to_be_hidden()
    page.emulate_media(reduced_motion="no-preference")
    expect(control).to_be_visible()
    expect(control).to_contain_text("Reduced")
    hints = page.locator('[data-setting="keys"]')
    expect(hints).to_be_visible()
    page.set_viewport_size({"width": 1000, "height": 700})
    page.locator(".sizes label").filter(has_text="150%").click()
    expect(hints).to_be_hidden()
    page.locator(".sizes label").filter(has_text="100%").click()
    page.set_viewport_size({"width": 1280, "height": 720})
    expect(hints).to_be_visible()
    page.keyboard.press("Escape")
    print("Live motion preference and interface scaling passed", flush=True)

    page.keyboard.press("m")
    expect(page.locator('#views [data-face="map"]')).to_be_focused()
    page.locator('[data-jump="fuel"]').hover()
    detail = page.locator(".chart-detail")
    expect(detail).to_contain_text("Fuel pumps")
    for stop in ("Main console", "Window rail"):
        page.keyboard.press("ArrowUp")
        expect(detail).to_contain_text(stop)
    expect(page.locator('[data-jump="rail"]')).to_be_focused()
    page.keyboard.press("Escape")
    page.keyboard.press("l")
    page.get_by_role("button", name="Window rail. Not found yet", exact=False).click()
    expect(page.locator('[data-jump="rail"]')).to_be_focused()
    expect(page.locator("#comms")).to_contain_text("I found something by the window rail")
    page.keyboard.press("Escape")
    page.keyboard.press("l")
    expect(page.locator("#transmissions")).to_contain_text("I found something by the window rail")
    print("Mixed keyboard and pointer navigation and Vega's log hint passed", flush=True)
    scaled_map(page)


def scaled_flight_focus(page: Page) -> None:
    """Long instructions should not hide the keyboard pilot's first action."""
    page.set_viewport_size({"width": 320, "height": 568})
    page.add_init_script(
        "localStorage.setItem('simurgh.last-slot.settings', JSON.stringify({scale: 1.5}))"
    )
    page.goto(ENTRY.as_uri() + "?lang=fr", wait_until="domcontentloaded")
    enter = page.locator("#enter")
    expect(enter).to_be_enabled()
    enter.press("Enter")
    panel = page.locator(".flight-panel")
    start = panel.locator('[data-flight="start"]')
    assist = panel.locator('[data-flight="assist"]')
    expect(start).to_be_focused()
    assert panel.evaluate("el => el.scrollHeight > el.clientHeight")
    expect(start).to_be_in_viewport(ratio=0.99)
    page.keyboard.press("Tab")
    expect(assist).to_be_focused()
    expect(assist).to_be_in_viewport(ratio=0.99)
    page.keyboard.press("Shift+Tab")
    expect(start).to_be_focused()
    expect(start).to_be_in_viewport(ratio=0.99)

    # A pointer launch should leave the beginning of the instructions in view.
    page.reload(wait_until="domcontentloaded")
    enter.click()
    expect(panel).to_be_visible()
    expect(panel).to_have_js_property("scrollTop", 0)
    expect(panel.locator("h2")).to_be_in_viewport(ratio=0.99)
    print("Keyboard and pointer flight launch at 150% scale passed", flush=True)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--browser", type=Path)
    parser.add_argument("--metal", action="store_true")
    args = parser.parse_args()
    flags = (["--enable-gpu", "--use-angle=metal"] if args.metal
             else ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"])
    expect.set_options(timeout=TIMEOUT_MS)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True, executable_path=args.browser, args=flags)
        try:
            errors = []
            page = browser.new_page(
                viewport={"width": 1280, "height": 720},
                offline=True, reduced_motion="reduce", service_workers="block",
            )
            page.set_default_timeout(TIMEOUT_MS)
            page.on("pageerror", lambda error: errors.append(str(error)))
            recovery(page)
            on_foot(page)
            compact_objective(page)
            scaled_flight_focus(page)
            assert not errors, errors
        finally:
            browser.close()


if __name__ == "__main__":
    main()
