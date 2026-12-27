# Can a pilot finish without a mouse?

> **Historical baseline.** Line numbers, tests and file sizes refer to the earlier player and original film soundtrack, before the Sound edition. Links open the public files. See [audit updates](./README.md).

**Yes, in the local storyboard. The pilot can still miss the clue that explains a mistake.** Preserve the focused control and bring that clue into view before adding movement or screen effects.

Reviewed [commands 01–42](../GAME.md), [HUD targets](../HUD-REFERENCES.md), [movement](../PLAY-DESIGN.md), [build plan](../BUILD-PLAN.md) and the [current interface](../prototype/index.html). The proposed first-person controls and table are design requirements. The current game uses fixed views and HTML buttons.

## Keyboard evidence

In isolated offline Chromium, with reduced motion requested, I used Tab, Enter, E, L and Esc to skip the film, withdraw A, predict Unsure, advance the middle case, open and close Log, file **Left A** with **Receipt lost**, correct both answers and isolate the courier. All three runs reached the victory heading. Tab counts below refer to pressing Tab before Enter from the heading.

| CSS viewport | Next Step after the first advance | Log on opening | Hint after the wrong filing |
|---|---|---|---|
| 320 × 640 | Five tabs. Scroll resets from 114 px to zero. Controls begin at y707. | Scrolled down 198 px. Heading at y−143. | y678–711, entirely below the screen |
| 640 × 360 | Five tabs. Controls begin at y443. | Scrolled down 271 px. Heading at y−226. | y414–447, entirely below the screen |
| 1440 × 900 | Five tabs. Controls visible. | Top and heading visible | y762–797, visible |

The 640 × 360 run approximates the layout space of 1280 × 720 at 200% zoom. Actual browser zoom, physical touch, assistive technology and 3D performance still require testing. The [team's viewport log](checks/viewports.json) and [small full-page capture](checks/tiny.png) include content below the initial viewport.

## Fix order

| Priority | Observed behaviour | Change and acceptance test |
|---|---|---|
| P0 · Evidence placement | The [portrait tablet](checks/tablet.png) places B 168 px below its intended socket. [Wide](checks/wide.png) aligns. [Short landscape](checks/small.png) hides the stamp and keeps the lane text. See [CSS lines 96–105](../prototype/deck.css). | Share the image's fitted rectangle with its stamps. In 3D project the socket position to the overlay each time the camera or viewport changes. Keep the text authoritative. Resize through both breakpoints during rewind and verify that no mark implies a receipt before the final record. |
| P0 · Wrong answer | [Rendering and proof, lines 139–155 and 213–216](../prototype/desk.js) rebuild the controls, focus the same heading and scroll to zero. A plain feedback paragraph can stay out of sight. | Retain the active choice or filing button during updates. Show the hint next to the failing group, bring it into view and announce it once via a persistent status region. Preserve both answers until the player changes them. Test the two small cases above. |
| P1 · Review controls | Repeated Step loses focus. The heading stays the same while both event records change. The slot badge precedes its policy in reading order. | Keep Step focused across advances, then move to **Check receivers** when it replaces Step. Name each lane and group the three timing choices and each proof question separately. Speak the station, row and changed events in one concise announcement. Never treat a repeat as a filing. |
| P1 · Menus and keys | [Log and Pause, lines 255–288](../prototype/desk.js) initially focus the bottom Resume button. Log links measured 23.2–24.6 px high against the project's 44 px target. E, L and P are document-wide shortcuts in their respective modes. | Focus a readable dialog heading at the top. Keep Resume easy to reach and return focus to the opener on close. Pad source links to at least 44 × 44 px. Support disabling or remapping single-letter shortcuts. Scope game input to the active play surface and suspend it inside controls or dialogs. |
| P1 · Motion and sound | [CSS line 86](../prototype/deck.css) suppresses transitions. Begin flight still starts the moving, unmuted film with reduced motion enabled. After muting, skipping and restarting, Hear briefing played with the radio unmuted. Pausing it erased the visible line. | Under reduced motion make direct entry the primary route, retain the written brief and make film playback an explicit option. Provide audio opt-in before playback. Share mute state across film, radio and future effects. Preserve the paused caption until resume or exit. |
| P1 · Reading in flight | The reticle disappears and caption and skip buttons remain available. Subtitle styling is fixed by viewport size. The log links a [transcript with spoilers](../intro/STORY.md). | Offer a spoiler-free, in-app reading view before takeoff and after skip. Pair each of the seven sky phrases with the corresponding radio text and meaningful sounds. Add caption size and backing controls. Label landing commands **Autopilot**. Keep the controls, lettering and captions in separate bands. |

## First-person acceptance run

1. **Start silently.** Use keyboard alone, then a real touch device. Test standard and reduced motion, actual 200% zoom, 320 px width, landscape and sunrise glare. Check ordinary text contrast of at least 4.5 to 1 at the brightest frame, visible focus and 44 px targets. Have the player read all seven sky phrases at the largest subtitle setting. Record obscured words and accidental actions.
2. **Turn away at the rail.** Ask a new player to find Main, Gate, Receiver and **Return to Main**. Use a static direction and distance, a walkable floor route and an instant station list. Keep the reticle clear until the console is usable. Test the two-metre limit from inside, outside and behind an obstruction. The station list remains usable without walking. Compare [the floor plan](HUB-AND-ASSETS.md).
3. **Interrupt movement.** Decline pointer capture, use drag or arrows, then opt in. Pause, lose focus and release capture while moving. Clear held inputs. Esc should perform one visible exit per press. On return the pilot is stationary with the pointer free. Touch controls must leave the action and captions clear.
4. **Switch views at cancellation.** Try the table, the window rail, reduced motion and loss of the 3D context at row 1 event 4. Keep both receipts Pending. Check the left slot still holds A at 6 while the right receives B only at 9. Rewind to 4. Confirm no stale B in text, sound, announcement or geometry. Treat an unavailable receiver as Unknown. Suppress filing when evidence is missing.
5. **Prove and recover.** Use a screen reader to identify source, policy, sequence, slot, host decision and receiver. File the wrong answer, hear one clue, correct it and try each ending. Ask the player which decision first differed and why B survived. Record each lost focus, missed clue, wrong turn, misread and any assistance separately. Do not count winning alone as comprehension.
