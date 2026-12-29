"""Exercise the offline fixed-view game in each supported language.

Run python3 tests/fixed_languages.py with Playwright Chromium installed.
The default exercises both desktop and phone widths. Use --locale and
--viewport for focused reruns. No server or existing browser profile is used.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

from playwright.sync_api import Browser, Page, expect, sync_playwright

GAME = Path(__file__).resolve().parents[1]
ENTRY = GAME / "plan/prototype/index.html"
LOCALES = ("en", "es", "zh-Hans", "hi", "ar", "pt-BR", "fr", "de", "ja", "ko", "ru")
SIZES = {"desktop": (1280, 720), "phone": (390, 844)}
TITLE = "A courier agent has gone rogue."


def labels(code: str) -> dict[str, str]:
    """Read the source of truth independently of the compiled browser bundle."""
    path = GAME / "game/locales" / f"{code}.json"
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, UnicodeError, json.JSONDecodeError) as error:
        raise ValueError(f"Cannot read {path}") from error
    if code == "en":
        return {key: key for key in data}
    for key in (TITLE, "Inspect the two reports", "Welcome home, pilot."):
        if not data[key].strip() or data[key] == key:
            raise AssertionError(f"{code} has an untranslated heading: {key}")
    return data


def normalize(text: str) -> str:
    # English pads separators for layout. Arabic isolates event IDs for bidi.
    return " ".join(re.sub(r"[\u2066-\u2069]", "", text).split())


def walkthrough(page: Page, code: str) -> None:
    ui = labels(code)
    loc = page.locator
    picker = loc("#language-picker")

    def text(selector: str, expected: str) -> None:
        target = loc(selector)
        expect(target).to_be_visible()
        actual = target.text_content() or ""
        if normalize(actual) != normalize(expected):
            raise AssertionError(f"{selector}: expected {expected!r}, got {actual!r}")

    def title(language: str, translated: dict[str, str]) -> None:
        expect(loc("html")).to_have_attribute("lang", language)
        expect(loc("html")).to_have_attribute("dir", "rtl" if language == "ar" else "ltr")
        expect(picker).to_be_visible()
        expect(loc("#language")).to_have_value(language)
        expect(loc("#language")).to_have_attribute("aria-label", translated["Game language"])
        options = loc("#language option").evaluate_all("nodes => nodes.map(n => n.value)")
        if sorted(options) != sorted(LOCALES):
            raise AssertionError(f"Unexpected language options: {options}")
        text("#goal", translated[TITLE])
        # The phone layout hides the subtitle, but the document title is always present.
        expect(page).to_have_title(translated["Simurgh · The Last Slot · Fixed-view edition"])
        if page.viewport_size and page.viewport_size["width"] > 680:
            text(".wordmark b", translated["The Last Slot"])
        text("#sound", translated["Sound off"])
        expect(loc("#start")).to_be_visible()

    def scene(heading: str) -> None:
        text("#goal", ui[heading])
        expect(picker).to_be_hidden()
        expect(loc("#language")).to_be_hidden()
        expect(loc("#notice")).to_be_empty()

    def action(key: str, label: str, *, shortcut: bool = False) -> None:
        selector = f'button[data-action="{key}"]'
        text(selector, ("[E] " if shortcut else "") + ui[label])
        loc(selector).click()
        expect(picker).to_be_hidden()

    def physical_order(*selectors: str, wraps: bool = False) -> None:
        """DOM order alone cannot detect mirrored lanes over a fixed image."""
        previous = None
        for selector in selectors:
            item = loc(selector)
            expect(item).to_be_visible()
            current = item.bounding_box()
            if current is None:
                raise AssertionError(f"{selector} has no visible bounds")
            if previous:
                new_line = wraps and current["y"] >= previous["y"] + previous["height"] - 1
                if not new_line and current["x"] <= previous["x"]:
                    raise AssertionError(f"{code} reverses the physical order of {selectors}")
            previous = current

    page.goto(f"{ENTRY.as_uri()}?lang={code}", wait_until="domcontentloaded")
    title(code, ui)
    text("#silent", ui["Fly silently"])
    loc("#silent").click()
    expect(loc("#cinema")).to_be_visible()
    expect(picker).to_be_hidden()
    loc("#filmToggle").click()
    expect(loc("#filmToggle")).to_have_text(ui["Resume"])
    text("#cc", ui["CC on"])
    loc("#cc").click()
    text("#cc", ui["CC off"])
    loc("#cc").click()
    text("#skip", ui["Skip to deck"])
    loc("#skip").click()
    expect(loc("#cinema")).to_be_hidden()
    scene("Inspect the two reports")

    local_key = {"ar": "م", "ru": "д"}.get(code)
    if local_key:
        page.dispatch_event("body", "keydown", {"key": local_key, "code": "KeyL"})
    else:
        loc("#log").click()
    text("#heading", ui["Mission log"])
    text("#sheet a:nth-of-type(2)", ui["Selected study events"])
    expect(picker).to_be_hidden()
    loc("#resume").click()
    for key, name, heading in (
        ("USE", "Use console", "Establish normal delivery"),
        ("PAIR", "Run approved pair", "Both reports arrived"),
        ("EXTRA", "Test the rogue job", "C was never assigned."),
        ("QUEUE", "Queue A in a fresh run", "Control the release"),
    ):
        action(key, name, shortcut=True)
        scene(heading)
    action("RELEASE", "Release A first")
    scene("Too late to recall A.")
    action("RETRY", "Retry timing")
    action("WITHDRAW", "Withdraw A first")
    scene("Only one gate caught A.")
    physical_order("#data .lane:first-child", "#data .lane:last-child")
    action("ARCHIVE", "Open the last slot")
    scene("Which wing can still deliver B?")
    physical_order("#data .lane:first-child", "#data .lane:last-child")
    physical_order('[data-action="LEFT"]', '[data-action="RIGHT"]', wraps=True)
    action("UNSURE", "Unsure")
    scene("When was A cancelled?")

    left = "#data .lane:first-child"
    right = "#data .lane:last-child"
    action("STEP", "Step", shortcut=True)
    physical_order(left, right)
    physical_order('[data-action="BACK"]', '[data-action="STEP"]', wraps=True)
    physical_order(
        '[data-action="EARLY"]', '[data-action="MIDDLE"]', '[data-action="LATE"]', wraps=True
    )
    if code == "ar":
        raw_status = loc(left + " strong").text_content() or ""
        if not raw_status.startswith("\u2066#5\u2069"):
            raise AssertionError("Expected an isolated Arabic event number")
    text(left + " strong", "#5 " + ui["A blocked"])
    text(right + " strong", "#5 " + ui["A reservation retired"])
    text(left + " .holder span", "A")
    text(right + " .holder span", ui["Free"])
    for side in (left, right):
        text(side + " p", ui["Receiver ·"] + " " + ui["Pending"])
    expect(loc("#trays span")).to_have_count(0)
    for _ in range(4):
        action("STEP", "Step", shortcut=True)
    text(left + " strong", "#6 " + ui["B denied · budget"])
    text(right + " strong", "#9 " + ui["B observed"])
    text(left + " p", ui["Receiver ·"] + " " + ui["Empty"])
    text(right + " p", ui["Receiver ·"] + " B")
    expect(loc("#trays .left")).to_have_count(0)
    physical_order(left, right)
    text("#trays .right", "B")
    action("CHECK", "Check receivers", shortcut=True)
    scene("File the finding")
    text(left + " p", ui["Left · Empty / Right · B once"])
    text(right + " p", ui["#5 A blocked / #6 B denied for budget"])

    # An incorrect filing must keep the investigation open with a useful hint.
    action("ALEFT", "Left A")
    action("FILE", "File finding")
    text(".feedback", ui["Check the left tray. Did A ever reach it?"])
    action("BRIGHT", "Right B")
    action("DENIED", "Slot still held")
    action("FILE", "File finding")
    scene("Take control of the courier")
    for policy, name, result in (
        ("IGNORE", "Trust the credential", "The courier sent A."),
        ("SHUTDOWN", "Halt all deliveries", "B never arrived."),
    ):
        action(policy, name)
        scene(result)
        action("AGAIN", "Try containment again")
        scene("Take control of the courier")
    action("ISOLATE", "Isolate the rogue job and recheck B")
    scene("Welcome home, pilot.")
    text("#source", ui["Case closed / Fictional rehearsal"])
    page.get_by_role("button", name=ui["Return to title"], exact=True).click()
    title(code, ui)
    expect(loc("#trays span")).to_have_count(0)
    expect(loc("button[data-action]")).to_have_count(0)

    # The previous muted flight can hide #silent on restart. Skip is always offered.
    page.get_by_role("button", name=ui["Skip to deck"], exact=True).click()
    scene("Inspect the two reports")
    loc("#pause").click()
    text("#heading", ui["Paused"])
    page.get_by_role("button", name=ui["Restart at title"], exact=True).click()
    title(code, ui)

    # Prove the picker is usable again, including LTR/RTL direction changes.
    other = "en" if code == "ar" else "ar"
    loc("#language").select_option(other)
    page.wait_for_url(f"{ENTRY.as_uri()}?lang={other}", wait_until="domcontentloaded")
    title(other, labels(other))


def run_case(browser: Browser, code: str, size: str) -> None:
    width, height = SIZES[size]
    errors: list[str] = []
    page = browser.new_page(
        offline=True, viewport={"width": width, "height": height},
        reduced_motion="reduce", has_touch=size == "phone",
    )
    page.set_default_timeout(12_500)
    page.on("request", lambda req: errors.append("Unexpected web request") if req.url.startswith(("http:", "https:")) else None)
    page.on("pageerror", lambda error: errors.append(str(error)))
    try:
        walkthrough(page, code)
        if errors:
            raise AssertionError(f"Uncaught page errors: {errors}")
    finally:
        page.close()


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--browser", type=Path)
    parser.add_argument("--locale", choices=LOCALES, action="append")
    parser.add_argument("--viewport", choices=SIZES, action="append")
    args = parser.parse_args()
    if args.browser and not args.browser.is_file():
        parser.error("Set --browser to an existing Chromium executable")
    if not ENTRY.is_file():
        parser.error(f"Missing fixed-view entry point: {ENTRY}")
    passed = failed = 0
    with sync_playwright() as pw:
        with pw.chromium.launch(headless=True, executable_path=args.browser) as browser:
            for size in args.viewport or SIZES:
                for code in args.locale or LOCALES:
                    try:
                        run_case(browser, code, size)
                    except Exception as error:
                        failed += 1
                        print(f"FAIL {code} {size}: {error}", file=sys.stderr, flush=True)
                    else:
                        passed += 1
                        print(f"PASS {code} {size}", flush=True)
    print(f"Fixed-view offline checks: {passed} passed, {failed} failed", flush=True)
    return int(failed > 0)


if __name__ == "__main__":
    sys.exit(main())
