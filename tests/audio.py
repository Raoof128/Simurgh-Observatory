"""Exercise the offline mix, muted captions and shift history in Chromium.

Run python3 tests/audio.py after rebuilding the game. Use --metal on macOS.
"""

import argparse
import re
import time
from pathlib import Path

from playwright.sync_api import (
    ConsoleMessage,
    Locator,
    Page,
    Route,
    expect,
    sync_playwright,
)

from docking import dock_at_observatory

ENTRY = Path(__file__).resolve().parents[1] / "index.html"
TIMEOUT_MS = 20_000

# The game creates detached media elements. Their events never reach document,
# so attach observers at construction and leave native playback untouched.
LISTEN = """
const played = [];
const active = new Set();
window.mediaProbe = {played, active};
window.Audio = new Proxy(window.Audio, {
  construct(target, args, newTarget) {
    const clip = Reflect.construct(target, args, newTarget);
    clip.addEventListener('playing', () => {
      active.add(clip);
      played.push(new URL(clip.currentSrc).pathname.split('/').pop());
    });
    for (const event of ['ended', 'pause']) {
      clip.addEventListener(event, () => active.delete(clip));
    }
    return clip;
  }
});
"""


def exercise(page: Page, screens: Path | None) -> None:
    panel = page.locator("#panel")
    mixer = panel.locator("details.audio-mixer")
    history = panel.locator("#transmissions")
    master = panel.locator("[data-sound]")
    sliders = {
        key: mixer.locator(f'input[name="{key}"]')
        for key in ("voice", "music", "effects", "ambience")
    }

    def capture(name: str) -> None:
        if screens:
            screens.mkdir(exist_ok=True, parents=True)
            size = page.viewport_size
            assert size
            file = f"{size['width']}x{size['height']}-{name}.png"
            page.screenshot(path=screens / file)

    def expand(details: Locator) -> None:
        if details.get_attribute("open") is None:
            details.locator("summary").click()

    def wait_for_media(condition: str, value: int = 0) -> None:
        # Playwright's wait_for_function uses eval, disabled by the offline CSP.
        deadline = time.monotonic() + TIMEOUT_MS / 1000
        while not page.evaluate(condition, value):
            if time.monotonic() >= deadline:
                raise AssertionError(f"Media event timeout. Observed {plays()}")
            page.wait_for_timeout(50)

    def pause() -> None:
        page.keyboard.press("Escape")
        expect(panel.locator("#heading")).to_have_text("Shift paused")
        wait_for_media("() => mediaProbe.active.size === 0")
        expand(mixer)

    def resume() -> None:
        panel.get_by_role("button", name="Resume", exact=True).click()
        expect(panel).to_be_hidden()

    def dismiss() -> None:
        page.keyboard.press("Escape")
        expect(panel).to_be_hidden()

    def plays() -> list[str]:
        return page.evaluate("mediaProbe.played")

    page.add_init_script(LISTEN)
    page.goto(ENTRY.as_uri(), wait_until="domcontentloaded")
    dock_at_observatory(page)
    wait_for_media("() => mediaProbe.played.includes('welcome.mp3')")
    expect(page.locator("#radio b")).to_have_text("Vega")
    welcome = page.locator("#radio span").inner_text()
    pause()

    # A distinct setting per channel catches sliders wired to the wrong bus.
    for i, slider in enumerate(sliders.values()):
        expect(slider).to_have_value("100")
        slider.press("Home")
        for _ in range(i):
            slider.press("PageUp")
    levels = [slider.input_value() for slider in sliders.values()]
    assert levels[0] == "0" and len(set(levels)) == 4, levels
    capture("mixer")
    before = plays()
    resume()
    page.keyboard.press("v")
    expect(page.locator("#radio b")).to_have_text("Vega")
    expect(page.locator("#radio span")).to_have_text(welcome)
    expect(page.locator("#radio")).to_be_hidden()
    resumed = plays()[len(before):]
    assert {"music.mp3", "room.mp3"} <= set(resumed), resumed
    assert "welcome.mp3" not in resumed, resumed

    pause()
    for slider, value in zip(sliders.values(), levels):
        expect(slider).to_have_value(value)
    mixer.get_by_role("button", name="Reset audio levels").click()
    for slider in sliders.values():
        expect(slider).to_have_value("100")
    master.click()
    expect(master).to_have_attribute("aria-pressed", "false")
    silent = plays()
    resume()
    page.keyboard.press("m")
    panel.locator('[data-jump="main"]').click()
    expect(page.locator("#use")).to_be_visible()
    page.keyboard.press("e")
    expect(panel.locator("#comms b")).to_have_text("Vesper")
    bargain = panel.locator("#comms span").inner_text()
    dismiss()
    page.keyboard.press("l")
    expand(history)
    expect(history).to_contain_text(welcome)
    expect(history).to_contain_text(bargain)
    expect(history.locator('button[data-speaker="Vesper"]')).to_have_count(1)
    capture("transmissions")
    assert plays() == silent, "Master mute allowed new playback"
    dismiss()

    pause()
    master.click()
    expect(master).to_have_attribute("aria-pressed", "true")
    resume()
    page.keyboard.press("l")
    expand(history)
    # A muted transmission should speak only when explicitly replayed. Let it
    # finish so a stray follow-up cannot hide behind the next replay.
    entries = history.locator("button[data-speaker]")
    original_count = entries.count()
    offset = len(plays())
    assert "station-bargain.mp3" not in plays()
    history.locator('button[data-speaker="Vesper"]').click()
    wait_for_media(
        "n => ['station-bargain.mp3', 'vesper.mp3'].every("
        "file => mediaProbe.played.slice(n).includes(file))",
        offset,
    )
    expect(panel.locator("#comms b")).to_have_text("Vesper")
    expect(panel.locator("#comms span")).to_have_text(bargain)
    expect(panel.locator("#comms")).to_have_js_property("hidden", True)
    replayed = plays()[offset:]
    assert not {"hint.mp3", "one-door.mp3", "blocked.mp3", "welcome.mp3"}.intersection(replayed), replayed
    expect(entries).to_have_count(original_count)

    count = plays().count("welcome.mp3")
    replays = history.locator('button[data-speaker="Vega"]').filter(has_text="Replay")
    replays.first.click()
    wait_for_media(
        "n => mediaProbe.played.filter(s => s === 'welcome.mp3').length > n", count
    )
    expect(panel.locator("#comms")).to_contain_text(welcome)
    expect(entries).to_have_count(original_count)
    dismiss()
    pause()
    panel.get_by_role("button", name="Restart…").click()
    panel.get_by_role("button", name="Clear and return to title").click()
    dock_at_observatory(page)
    expect(page.locator("#radio b")).to_have_text("Vega")
    page.keyboard.press("l")
    expand(history)
    expect(history).to_contain_text(welcome)
    expect(history).not_to_contain_text(bargain)
    expect(history.locator("button[data-speaker]")).to_have_count(1)


def run() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--browser", type=Path)
    parser.add_argument("--screens", type=Path)
    parser.add_argument("--width", type=int, default=1280)
    parser.add_argument("--height", type=int, default=720)
    parser.add_argument("--metal", action="store_true")
    args = parser.parse_args()
    if min(args.width, args.height) < 1:
        parser.error("Width and height must be positive")

    errors = []

    def block_network(route: Route) -> None:
        errors.append("Unexpected network request")
        route.abort()

    def log_error(message: ConsoleMessage) -> None:
        if message.type == "error":
            errors.append(message.text)

    expect.set_options(timeout=TIMEOUT_MS)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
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
            page.route(re.compile(r"^https?://"), block_network)
            page.on("pageerror", lambda error: errors.append(str(error)))
            page.on("console", log_error)
            exercise(page, args.screens)
            assert not errors, errors
            size = f"{args.width} × {args.height}"
            print(f"Mixer, captions, replay and restart passed at {size}")
        finally:
            browser.close()


if __name__ == "__main__":
    run()
