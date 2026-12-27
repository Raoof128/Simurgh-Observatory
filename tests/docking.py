"""Reach the Observatory through the same controls as a pilot."""

from playwright.sync_api import Locator, Page, expect

DOCK_TIMEOUT_MS = 150_000


def _activate(button: Locator, touch: bool) -> None:
    if touch:
        button.tap()
    else:
        button.click()


def enter_hub(page: Page, *, touch: bool = False) -> None:
    """Disembark after a real docking, then finish the star briefing."""
    flight = page.locator("#replay")
    expect(flight).to_have_attribute("data-destination", "station")
    expect(flight).to_have_attribute("data-phase", "docked")
    expect(page.locator("#map")).to_be_hidden()
    _activate(flight.locator('[data-flight="continue"]'), touch)
    expect(flight).to_be_hidden()
    briefing = page.locator("#briefing")
    expect(briefing).to_be_visible()
    expect(page.locator("#map")).to_be_hidden()
    # The deck waits behind the story, so Tab must never reach it.
    for _ in range(6):
        page.keyboard.press("Tab")
        expect(page.locator("#world")).not_to_be_focused()
    _activate(briefing.locator("#brief-finish"), touch)
    expect(briefing).to_be_hidden()
    expect(page.locator("#world")).to_be_focused()
    expect(page.locator("#map")).to_be_visible()


def dock_at_observatory(page: Page, *, touch: bool = False) -> None:
    """Use flight assist for the complete arrival leg, including on a restart."""
    _activate(page.locator("#enter"), touch)
    flight = page.locator("#replay")
    expect(flight).to_be_visible()
    expect(flight).to_have_attribute("data-destination", "station")
    expect(flight).to_have_attribute("data-phase", "ready")
    expect(page.locator("#map")).to_be_hidden()
    _activate(flight.locator('[data-flight="assist"]'), touch)
    expect(flight).to_have_attribute("data-phase", "flying")
    expect(flight.locator('[data-flight="continue"]')).to_be_visible(timeout=DOCK_TIMEOUT_MS)
    enter_hub(page, touch=touch)
