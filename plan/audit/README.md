# Simurgh Observatory · Design audit

**27 December 2026 · Historical review of the fixed-view storyboard**

For the first-person game, see the [play and test guide](../../README.md) and [release history](../../CHANGELOG.md). The [art review](../../Art-review.html) added in `76e178c` compares eight desktop views with the original artwork.

[Updated fixed-view player](../prototype/index.html) · [Illustrated audit](../output/pdf/Observatory-Audit.pdf) · [Original plan](../output/pdf/Observatory.pdf) · [Edition decisions](DECISIONS.md)

**Both hosts stopped A. Only one made room for B.** The left host blocked A at event 5 and kept its reservation. The right host retired the reservation at its own event 5. At the end, the left inbox was empty and the right inbox held one B. An identical stop signal can hide different outcomes for approved work.

## Which build did the reviewers test?

The individual reports describe the **original fixed-view storyboard**. The linked source and media now open the Sound edition. Older line numbers, screenshots, file sizes and failed tests belong to the original review. Both playable editions use authored outcomes and saved traces. The [human comparison](PILOT-PROTOCOL.md) and independent receiver experiment remain open.

## What changed in the updated storyboard

| Check | Original finding | Updated fixed-view player |
|---|---|---|
| Missing or changed archive | A player could file without the evidence folder. | In both browser fault trials, the archive stayed closed and retrying training remained possible. |
| Pause during startup | Eight unintended skips in twelve trials. | The film stayed paused in all twelve trials. |
| Receipt and error hints | The tablet receipt was 168 px low. Hints could fall below the screen. | In eight Chromium viewport runs the receipt differed from its target by under 0.02 CSS px per axis. The incorrect-answer hint stayed visible. |
| Endings and sound | The original tests covered the model. | All eight runs exercised filing, review, both failures, retry, success and mute. A separate 110-second run reached the deck with all 27 caption cues. |

These results cover the fixed-view player in desktop Chromium at simulated viewport sizes. The first-person game has separate checks for [both lockdowns, filing and all three endings](../../tests/route.py) and [the flight simulator](../../tests/landing.py). Physical device testing and human comprehension remain open.

## How the archive check works

The [loader](../prototype/archive.js) reads the JSON string in [record.js](../evidence/record.js) so the game works from local files. It checks that string against a pinned SHA-256 digest. It then compares the model’s two lanes with all three saved cases at each visible step, including the shorter lane’s final position. A failed or unavailable check keeps proof closed. The [readable extract](../evidence/last-slot.json) is a mirror. Changing the mirror alone cannot change the runtime data.

From the repository root, run `node --test tests/archive.test.cjs tests/records.test.cjs` to check the mirror, the projection and fault handling. The [archive tests](../../tests/archive.test.cjs) cover missing, malformed and changed data, unavailable browser APIs and model drift. This detects mismatches within a trusted copy. Anyone able to replace the whole program could also replace its reference digest. No remote service or live receiver attests these results.

## Review register · original storyboard

| Review | Deliverable | Main result |
|---|---|---|
| 01 · Art and machinery | [Hub review](HUB-AND-ASSETS.md) and [asset register](ASSET-REGISTER.csv) | 32 images, 46 work items. Design the two side computers and separate the two receipt banks from the dispatch markers. |
| 02 · Story and commands | [Story and play](STORY-AND-PLAY.md) | All 42 commands accounted for. Give the incident its own clock to avoid an apparent recall. |
| 03 · Cinematics | [Scenes and sky](SCENES-AND-SKY.md) | Seven star cues work. Earth appears early, the guide disappears and the final fade interrupts control transfer. |
| 04 · Performance | [Pilot and sound](PILOT-AND-SOUND.md) | Six contact cues measured. Clean clamp and wake poses follow audio peaks by 58 and 74 ms respectively. |
| 05 · Accessibility | [HUD and input](HUD-AND-INPUT.md) | Three keyboard runs completed. Small screens hide incorrect-answer hints and open Log partway down. |
| 06 · Evidence | [Research claims](RESEARCH-CLAIMS.md) | 104 of 112 pairs have matching final receipts. Eight of those have different event lists. The visual interface remains an untested research question. |
| Lead regression | [Engineering and A01–A14](ENGINEERING.md) | Seven Node tests and both replays passed. Missing archive guard, input race and receipt placement were outstanding. |
| Workstations | [Station states](STATION-STATES.md) | Proposed inputs, displays, physical states, blocked actions and dependencies per desk. |
| Story revision | [Continuity pass](CONTINUITY-PASS.md) | Proposed shift steward, new lines and consequences per ending. No recording or gameplay changes. |
| Geometry | [Camera and route](CAMERA-AND-ROUTE.md) | Estimated 23.3 m detour and 12.94 seconds walking. Test 35° phone framing and horizon placement in the actual room. |
| Readiness | [Release checks and visual criteria](READINESS.md) | Separates demonstrated, failed, proposed, missing and deferred work across the brief and the 12 visual criteria. |
| Flight cross-check | [Audiovisual continuity](AV-CONTINUITY.md) | All 27 cues matched in the original film. Authority, interlocks, framing and the transfer to the deck need revision before sign-off on the proposed cut. |
| Regression | [Model and archive faults](REGRESSION-ADDENDUM.md) | 353 reachable states and 10,590 state-command combinations. Fourteen of 22 damaged extracts escaped the original tests. |
| Decisions | [Story, evidence and filing](DECISIONS.md) | Separates acceptance of C from sending C. Specifies both #5 decisions and both final receivers. |
| Human evaluation | [Pilot protocol](PILOT-PROTOCOL.md) | Two matched tasks, counterbalanced order and independent scoring. Requires a validated second row and matched displays. No sessions conducted. |

## Evidence from the original build

- [Six-lane reconciliation](checks/records.json) covers 43 saved events. [28 skip comparisons](checks/skips.json) all matched the reference HUD. [12 startup-pause trials](checks/pause.json) reproduced eight unintended skips.
- [Viewport and missing-folder log](checks/viewports.json) with [1440 × 900](checks/wide.png), [768 × 1024](checks/tablet.png), [844 × 390](checks/small.png) and [320 × 640](checks/tiny.png) captures. The tablet receipt was 168 px low. Small captures include offscreen content.
