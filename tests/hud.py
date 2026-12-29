"""Check the display in the running game, from the first order to the last slot.

After npm run build, run python3 tests/hud.py with Playwright installed.
Repeat with --width 390 --height 844 and --width 844 --height 390 for touch.
Use --moon to fly on to the lunar base, --metal on supported Macs, --screens DIR
to keep pictures and --browser PATH for a local Chromium.
"""

import argparse
import re
from pathlib import Path

from playwright.sync_api import ConsoleMessage, Page, Route, expect, sync_playwright

from docking import DOCK_TIMEOUT_MS, dock_at_observatory
from route import ENTRY, TIMEOUT_MS

# Travel and use the console in one task. No frame runs in between, so a prompt
# that waits for the next one cannot pass.
JUMP = """name => {
  const byId = id => document.getElementById(id);
  byId('map').click();
  const place = document.querySelector(`[data-jump="${name}"]`);
  if (!place || place.disabled) return 'No way there';
  place.click();
  if (byId('panel').open) return 'The map stayed open';
  if (byId('use').hidden) return 'No prompt';
  byId('world').focus();
  byId('world').dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyE', key: 'e', bubbles: true }));
  return byId('panel').open ? byId('heading').textContent : 'The console did not open';
}"""

STATIONS = {
    "main": "Main console", "recorder": "Flight recorder", "rover": "Service rover",
    "gate": "Gate overlook", "archive": "Receiver archive", "rail": "Window rail",
    "orrery": "Orrery", "fuel": "Fuel pumps", "plane": "Aircraft",
}

WATCH = """() => {
  window.writes = 0;
  new MutationObserver(list => { writes += list.length; }).observe(document.getElementById('hud'),
    { attributes: true, childList: true, characterData: true, subtree: true });
}"""


def check_slot_contrast(page: Page) -> None:
    """The letter is the only visible record of which report spent the slot."""
    try:
        for scheme in ("light", "dark"):
            page.emulate_media(forced_colors="active", color_scheme=scheme)
            result = page.locator("#slot .report").evaluate("""badge => {
              const face = getComputedStyle(badge, '::before');
              const text = getComputedStyle(document.querySelector('#slot strong')).color;
              return {
                forced: matchMedia('(forced-colors: active)').matches,
                letter: getComputedStyle(badge).color,
                outline: face.borderTopColor,
                width: parseFloat(face.borderTopWidth),
                surface: face.backgroundColor,
                text
              };
            }""")
            assert result["forced"], scheme
            assert result["letter"] == result["outline"] == result["text"], (scheme, result)
            assert result["width"] >= 1 and result["surface"] != result["text"], (scheme, result)
    finally:
        page.emulate_media(forced_colors="none", color_scheme="light")


def exercise(page: Page, touch: bool, moon: bool, screens: Path | None) -> None:
    panel, content = page.locator("#panel"), page.locator("#content")
    slot, slab, stage = page.locator("#slot"), page.locator("#slab"), page.locator("#stage")

    def shot(name: str) -> None:
        if screens:
            page.wait_for_timeout(450)
            page.screenshot(path=screens / f"{name}.png")

    def close() -> None:
        page.keyboard.press("Escape")
        expect(panel).to_be_hidden()

    def visit(name: str) -> None:
        heading = page.evaluate(JUMP, name)
        assert heading.startswith(STATIONS.get(name, "")) and panel.is_visible(), (name, heading)

    def act(*actions: str) -> None:
        for action in actions:
            content.locator(f'[data-action="{action}"]').click()

    def step(number: int, place: str) -> None:
        expect(stage).to_contain_text(f"Step {number} of 8, {place}")

    def open_map() -> None:
        if touch:
            page.locator("#map").tap()
        else:
            page.keyboard.press("m")
        expect(panel).to_have_attribute("data-view", "map")

    def everywhere(*sealed: str) -> None:
        open_map()
        names = page.locator("[data-jump]").evaluate_all(
            "all => all.filter(el => !el.disabled).map(el => el.dataset.jump)"
        )
        close()
        assert names and not set(names) & set(sealed), names
        for name in names:
            # The second trip starts where it ends, so the pilot does not move.
            for _ in range(2):
                visit(name)
                close()
        print(f"Consoles answer at once after a jump: {', '.join(names)}", flush=True)

    page.goto(ENTRY.as_uri(), wait_until="domcontentloaded")
    dock_at_observatory(page, touch=touch)
    step(1, "Main console")
    expect(slot).to_have_attribute("aria-label", "Your last slot, held by A")
    shot("arrival")
    everywhere()

    visit("main")
    act("USE", "PAIR", "EXTRA", "QUEUE", "WITHDRAW", "ARCHIVE")
    expect(slab).to_contain_text("Lab sealed")
    step(2, "Flight recorder")
    shot("sealed")
    everywhere("gate", "archive", "rail")
    visit("recorder")
    content.locator('[data-record="1"]').click()
    act("confirm")
    step(3, "Service rover")
    visit("rover")
    for tile in (2, 4, 8, 8):
        content.locator(f'[data-tile="{tile}"]').click()
    act("confirm")
    step(4, "Gate overlook")

    # The saved record moves between the trials. The pilot's own slot does not.
    visit("gate")
    act("RIGHT")
    views = set()
    for trial in ("EARLY", "LATE", "MIDDLE"):
        choice = content.locator(f'[data-action="{trial}"]')
        if choice.is_enabled():
            choice.click()
        forward = content.locator('[data-action="STEP"]')
        while forward.is_visible() and forward.is_enabled():
            forward.click()
            views.add((trial, content.inner_text()))
            label = slot.get_attribute("aria-label")
            assert label == "Your last slot, held by A", (trial, label)
    assert len({trial for trial, _ in views}) == 3 and len(views) > 9, len(views)
    close()
    page.evaluate("() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))")
    shot("gate-record")
    visit("gate")
    act("CHECK")
    step(5, "Receiver archive")
    print("Trace stepping leaves the slot alone", flush=True)
    visit("archive")
    act("BRIGHT", "DENIED")
    close()
    shot("archive-record")
    visit("archive")
    act("FILE")
    step(6, "Window rail")
    visit("rail")
    act("REJECT")
    step(7, "Main console")

    # News that a full screen view cuts short, and news held back by a console.
    visit("main")
    for policy, words, label, key in (
        ("IGNORE", "Slot spent", "spent on A", "map"),
        ("SHUTDOWN", "Slot frozen", "frozen with A", "journal"),
        ("ISOLATE", "Slot spent", "spent on B", "pause"),
    ):
        act(policy)
        expect(slab).to_be_hidden()
        expect(slot).to_have_attribute("aria-label", f"Your last slot, {label}")
        # Open the view in the moment that the plate appears.
        page.evaluate("""key => new Promise(done => {
          const slab = document.getElementById('slab');
          const watch = new MutationObserver(() => {
            if (slab.hidden) return;
            watch.disconnect();
            document.getElementById(key).click();
            done();
          });
          watch.observe(slab, { attributes: true, attributeFilter: ['hidden'] });
          document.getElementById('close').click();
        })""", key)
        expect(panel).to_have_attribute("data-view", {"map": "map", "journal": "log", "pause": "settings"}[key])
        expect(page.locator("#hud")).to_have_css("visibility", "hidden")
        page.wait_for_timeout(1200)
        close()
        expect(slab).to_be_visible()
        expect(slab).to_contain_text(words)
        expect(page.locator("#hud")).to_have_css("visibility", "visible")
        shot(policy.lower())
        expect(slab).to_be_hidden()
        if policy in ("IGNORE", "ISOLATE"):
            check_slot_contrast(page)
        if policy != "ISOLATE":
            page.wait_for_timeout(1500)
            expect(slab).to_be_hidden()
            visit("main")
            act("AGAIN")
            expect(slot).to_have_attribute("aria-label", "Your last slot, held by A")
            step(7, "Main console")
    # The deck is safe again. The step names the ship, or the log still to find.
    expect(stage).to_contain_text(re.compile(r"^(Step 8 of 8, Aircraft|(?!Step))"))
    print("News waits for the map, the log and the settings", flush=True)
    everywhere()
    visit("rail")
    close()
    shot("sunrise")

    page.evaluate(WATCH)
    page.wait_for_timeout(400)
    page.evaluate("() => { writes = 0; }")
    page.wait_for_timeout(2000)
    writes = page.evaluate("writes")
    assert writes == 0, f"{writes} page writes while the pilot stood still"
    print("Standing still writes nothing to the page", flush=True)

    if not moon:
        return
    visit("plane")
    page.locator("#fly").click()
    flight = page.locator("#replay")
    flight.locator('[data-flight="assist"]').click()
    leave = flight.locator('[data-flight="continue"]')
    expect(leave).to_be_visible(timeout=2 * DOCK_TIMEOUT_MS)
    leave.click()
    expect(flight).to_be_hidden()
    page.wait_for_timeout(2500)
    if panel.is_visible():
        close()
    expect(stage).to_contain_text("Step 1 of 3, ")
    expect(slot).to_be_hidden()
    shot("moon")
    open_map()
    names = page.locator("[data-jump]").evaluate_all("all => all.map(el => el.dataset.jump)")
    close()
    for name in names:
        for _ in range(2):
            page.evaluate(JUMP, name)
            expect(panel).to_be_visible()
            close()
    print(f"The lunar consoles answer at once: {', '.join(names)}", flush=True)


def run(options: argparse.Namespace) -> None:
    errors: list[str] = []

    def block_network(route: Route) -> None:
        errors.append("Unexpected network request")
        route.abort()

    def log_error(message: ConsoleMessage) -> None:
        if message.type == "error":
            errors.append(message.text)

    touch = min(options.width, options.height) < 500
    if options.screens:
        options.screens.mkdir(parents=True, exist_ok=True)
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
                is_mobile=touch,
                service_workers="block",
            )
            page.set_default_timeout(TIMEOUT_MS)
            page.on("pageerror", lambda err: errors.append(str(err)))
            page.on("console", log_error)
            page.route(re.compile(r"^https?://"), block_network)
            exercise(page, touch, options.moon, options.screens)
            assert not errors, errors
            print(f"The display passed on Chromium {browser.version} "
                  f"at {options.width} × {options.height}, touch={touch}")
        finally:
            browser.close()


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--width", type=int, default=1280)
    cli.add_argument("--height", type=int, default=720)
    cli.add_argument("--browser", type=Path)
    cli.add_argument("--screens", type=Path)
    cli.add_argument("--metal", action="store_true")
    cli.add_argument("--moon", action="store_true")
    args = cli.parse_args()
    if min(args.width, args.height) < 1:
        cli.error("Width and height must be positive")
    run(args)
