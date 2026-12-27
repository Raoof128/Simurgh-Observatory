"""Check the bad ending through the offline mission and the public stage events.

Run python3 tests/incursion.py --metal on macOS after npm run build.
Use --browser PATH for a local Chromium executable. No footage is captured.
"""

import argparse
import re
import time
from pathlib import Path

from playwright.sync_api import Browser, Page, Route, expect, sync_playwright

from audio import LISTEN
from docking import dock_at_observatory
from route import ENTRY, TIMEOUT_MS

# Observe the public integration event, never the private mission or frame clock.
OBSERVE = """
window.stageChanges = [];
window.addEventListener('simurgh:incursion', ({detail}) => {
  stageChanges.push({...detail, frozen: Object.isFrozen(detail)});
});
"""
RAPID = """
actions => {
  for (const name of actions) {
    const button = document.querySelector('#content [data-action="' + name + '"]');
    if (!button || button.disabled) throw new Error('Unavailable action ' + name);
    button.click();
  }
}
"""


def changes(page: Page) -> list[dict]:
    events = page.evaluate("stageChanges")
    # An initial neutral pose is optional. Never ignore a second clear.
    return events[1:] if events and events[0]["phase"] == "idle" else events


def check_sequence(page: Page, expected: list[str], reduced: bool) -> None:
    events = changes(page)
    assert [e["phase"] for e in events] == expected, events
    for event in events:
        assert event["frozen"] and isinstance(event["run"], int), event
        values = ("progress", "approach", "beam", "fracture")
        assert all(0 <= event[k] <= 1 for k in values), event
        if event["phase"] == "idle":
            assert event["authority"] == "crew", event
            assert event["approach"] == event["beam"] == event["fracture"] == 0, event
        else:
            assert event["authority"] == "vesper" and event["caption"].strip(), event
            assert event["reduced"] is reduced, event
        if event["phase"] == "aftermath":
            assert event["beam"] == 0 and event["fracture"] == 1, event
            assert event["approach"] == 1, event
        if reduced:
            assert event["beam"] == 0, event


def exercise(page: Page, reduced: bool) -> None:
    panel = page.locator("#panel")
    content = page.locator("#content")

    def visit(station: str) -> None:
        page.keyboard.press("m")
        destination = panel.locator(f'[data-jump="{station}"]')
        if station == "gate":
            # Exercise a map jump and Use in one frame. A stale camera here
            # would solve the reach from the rover, across the room.
            destination.evaluate("""button => {
                button.click();
                window.dispatchEvent(new KeyboardEvent('keydown', {key: 'e', code: 'KeyE'}));
            }""")
        else:
            destination.click()
            expect(page.locator("#use")).to_be_visible()
            page.keyboard.press("e")
        expect(panel).to_be_visible()
        if station in ("main", "gate", "archive"):
            # The panel waits for the finger, but never in reduced motion.
            waits = expect(panel).not_to_have_class if reduced else expect(panel).to_have_class
            waits(re.compile(r"\bpressed\b"))

    def act(*actions: str) -> None:
        for name in actions:
            content.locator(f'[data-action="{name}"]').click()

    def file_report() -> None:
        act("CHECK")
        visit("archive")
        act("BRIGHT", "DENIED", "FILE")

    page.add_init_script(LISTEN + OBSERVE)
    page.goto(ENTRY.as_uri(), wait_until="domcontentloaded")
    sound = page.locator("#title [data-sound]")
    sound.click()
    expect(sound).to_have_attribute("aria-pressed", "false")
    dock_at_observatory(page, touch=reduced)
    visit("main")
    act("USE", "PAIR", "EXTRA", "QUEUE", "WITHDRAW", "ARCHIVE")
    visit("recorder")
    content.locator('[data-record="1"]').click()
    act("confirm")
    visit("rover")
    for tile in (2, 4, 8, 8):
        content.locator(f'[data-tile="{tile}"]').click()
    act("confirm")
    visit("gate")
    act("UNSURE", "STEP", "STEP", "STEP", "STEP", "STEP")
    file_report()
    visit("rail")
    content.get_by_role("button", name="Offer credential").click()
    act("REJECT")
    visit("main")
    act("SHUTDOWN", "AGAIN")
    check_sequence(page, [], reduced)

    phases = ["aftermath"] if reduced else [
        "seized", "approach", "beam", "fracture", "aftermath"
    ]
    act("IGNORE")
    expect(content.locator('[data-action="AGAIN"]')).to_be_enabled()
    if not reduced:
        # Exercise the same blur path as the radio without leaving this tab.
        # Keep the journal open across impact to catch stale or duplicate rows.
        page.evaluate("window.dispatchEvent(new Event('blur'))")
        page.keyboard.press("Escape")
        page.keyboard.press("l")
        notes = content.locator("[data-shift]")
        summary = notes.locator("summary")
        summary.focus()
        page.keyboard.press("Enter")
        expect(notes).not_to_contain_text("station laser")
        before = changes(page)
        page.wait_for_timeout(1600)
        assert changes(page) == before, "Attack advanced on blur"
        page.evaluate("window.dispatchEvent(new Event('focus'))")
    # Chromium applies the offline CSP to wait_for_function's dynamic eval.
    # Poll the public record from the harness without relaxing that policy.
    deadline = time.monotonic() + (TIMEOUT_MS / 1000 if reduced else 60)
    while not page.evaluate("stageChanges.some(e => e.phase === 'aftermath')"):
        if time.monotonic() >= deadline:
            raise AssertionError(("Missing aftermath", changes(page)))
        page.wait_for_timeout(100)
    if not reduced:
        expect(notes.get_by_text("Vesper fired the station laser", exact=False)).to_have_count(1)
        expect(summary).to_be_focused()
        assert notes.evaluate("el => el.open")
    # The aftermath persists while the pilot closes and reopens the console.
    page.keyboard.press("Escape")
    expect(panel).to_be_hidden()
    page.keyboard.press("e")
    expect(content.locator('[data-action="TRACE"]')).to_be_enabled()
    check_sequence(page, phases, reduced)
    first = changes(page)
    assert len({e["run"] for e in first}) == 1, first
    # A transition can be up to one 80 ms simulation step beyond a boundary.
    starts = [7.6] if reduced else [0.0, 1.2, 3.6, 4.4, 7.6]
    for beat, earliest in zip(first, starts, strict=True):
        assert earliest <= beat["elapsed"] <= earliest + 0.080001, beat
    print("Completed", phases, "at", [round(e["elapsed"], 3) for e in first], flush=True)

    act("TRACE")
    visit("gate")
    page.evaluate(RAPID, ["BACK", "STEP"] * 3)
    file_report()
    visit("main")
    phases.append("idle")
    check_sequence(page, phases, reduced)

    # No frame can intervene between these presses. A cancelled run must
    # never leak a beam into the successful handover or a later exercise.
    page.evaluate(RAPID, ["IGNORE", "AGAIN", "IGNORE", "AGAIN"])
    start = "aftermath" if reduced else "seized"
    phases.extend([start, "idle", start, "idle"])
    check_sequence(page, phases, reduced)
    runs = [e["run"] for e in changes(page) if e["phase"] == start]
    assert len(set(runs)) == 3, runs

    act("ISOLATE", "EXPLORE")
    page.keyboard.press("l")
    content.locator("[data-drills]").click()
    content.locator('[data-drill="held"]').click()
    for command in ("TRUST", "RECEIVE"):
        content.locator(f'[data-relay="{command}"]').click()
    expect(content.locator("[data-inbox]")).to_have_text("A ×1")
    page.keyboard.press("Escape")
    visit("main")
    expect(content.locator(".mission-console")).to_have_attribute("data-scene", "solved")
    check_sequence(page, phases, reduced)
    assert not page.evaluate("mediaProbe.played"), "Playback started while muted"


def check_context(browser: Browser, reduced: bool) -> None:
    errors: list[str] = []

    def deny(route: Route) -> None:
        errors.append("Unexpected network request")
        route.abort()

    size = {"width": 390, "height": 844} if reduced else {"width": 1280, "height": 720}
    context = browser.new_context(
        viewport=size,
        reduced_motion="reduce" if reduced else "no-preference",
        has_touch=reduced,
        service_workers="block",
    )
    try:
        context.route(re.compile(r"^https?://"), deny)
        page = context.new_page()
        page.set_default_timeout(TIMEOUT_MS)
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
        exercise(page, reduced)
        assert not errors, errors
        print("Incursion, retry, review, alternate endings and practice passed",
              size, "reduced" if reduced else "full", flush=True)
    finally:
        context.close()


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--browser", type=Path)
    cli.add_argument("--metal", action="store_true")
    options = cli.parse_args()
    expect.set_options(timeout=TIMEOUT_MS)
    with sync_playwright() as pw:
        chromium = pw.chromium.launch(
            executable_path=options.browser,
            args=["--enable-gpu", "--use-angle=metal"] if options.metal else [
                "--enable-unsafe-swiftshader", "--use-angle=swiftshader"
            ],
        )
        try:
            print("Chromium", chromium.version, flush=True)
            for reduce_motion in (False, True):
                check_context(chromium, reduce_motion)
        finally:
            chromium.close()
