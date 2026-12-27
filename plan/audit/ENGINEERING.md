# What passed, what failed, what still needs to be built

> **Historical baseline.** Line numbers, tests and file sizes refer to the earlier player and original film soundtrack, before the Sound edition. Links open the public files. See [audit updates](./README.md).

**27 Dec 2026 · Local regression and acceptance review**  
[Decision record](README.md) · [Build targets](../BUILD-PLAN.md#what-to-test-before-showing-anyone) · [Storyboard](../prototype/index.html)

**The storyboard is usable for testing the lesson.** The archive data checked out. The current player can finish by following authored branches even when the evidence folder is absent. A production demo that claims to inspect a record must establish which record it loaded before allowing the finding.

## Independent local checks

| Check | Result | Boundary |
|---|---|---|
| Node 24.21.0, [seven tests](../prototype/model.test.cjs) | **7/7 passed.** Both timing choices, combinations of answers, retries, reset, invalid input and lane events in both directions. | Screen state and selected saved fields. No independent local receiver is implemented in the storyboard. |
| Simurgh replays | **Both matched.** Exported the two study folders, queue references and required tools from Git revision `e1c859d6b2cc6869cae66edc864fbef92e590b3d`. Ran both [offline commands](../BUILD-PLAN.md#scope-of-the-checks) in the export on Python 3.12.2. Output matched [capacity](../evidence/capacity-replay.json) and [continuity](../evidence/continuity-replay.json) byte for byte. | Same verifier and machine. No independent replication, model calls or fresh queue experiment. Keep the historical revision pinned. |
| [Extract reconciliation](checks/records.json) | **6/6 lanes, 43/43 events.** Checked the compressed pack digest, schema, inference flag, cases and order, policy, projected event keys, status and reasons where present, inserted arrivals and ordered effects against [the extract](../evidence/last-slot.json). | The digest checks bytes. The selected data omits fields. It has no visitor-created receipt IDs. See [research scope](RESEARCH-CLAIMS.md). |
| End-to-end paths | **Pass.** Isolated Chromium at 1440 × 900, 390 × 844 and 320 × 640. Exercised the radio controls, log, rail, pause, both orderings, rewind, bad and corrected proof, two failures, victory and restart. At 1280 × 720 seek to 109.12 s then let playback finish. Arrival HUD matched skip. All timing rows showed the expected trays, hidden on rewind. | Desktop emulation. No claims about physical devices or live rendering costs. [Additional keyboard results](HUD-AND-INPUT.md). |
| [Skip at 28 positions](checks/skips.json) | **28/28 matched direct entry.** Alternated Esc and Skip across ignition, star beats, brake, clamp, hatch, guide and wake. Compared heading, HUD, image path, zero stamps, film hidden and paused, and focus 90 ms after exit. | Paused seeks after startup. In 16 samples hidden caption text persisted. It was invisible and is cleared on the next flight. Clear it on exit too. No 3D pose, rig, pending physics or real-time 110-second run was validated by this test. |
| [Pause during startup](checks/pause.json) | **Failed 8 of 12 trials.** After Begin flight, press P immediately or after 15 ms. All four trials at each delay incorrectly entered the deck and reported a playback failure. At 150 ms, 4/4 paused in flight. | Timing is specific to this setup. [desk.js 221–254, 276–291](../prototype/desk.js) treats an interrupted play promise as a decode failure. |
| [Missing archive](checks/viewports.json) | **Failed production guard.** Copied only the prototype to a temporary folder, linked art and intro, omitted evidence. The full finding and win remained possible at 1280 × 720. The observed request list contains no JSON. | The baseline used a static projection. This finding concerns production readiness. It does not invalidate the source records. |
| [Viewport checks](checks/viewports.json) | **Placement failed.** At 768 × 1024 the B stamp centre was y263.03 instead of y95.04. At 1024 × 900 it was 49.5 px too low. At 1440 × 900 the error was under 0.1 px. In 844 × 390 CSS hides the stamps and leaves text. | Compare [tablet](checks/tablet.png) and [wide](checks/wide.png). Full-page captures include [landscape](checks/small.png) (844 × 390 viewport, 844 × 436 PNG) and [small phone](checks/tiny.png) (320 × 640 viewport, 320 × 746 PNG). The target is 22% down the contained 16:9 image, before rounding. |

### Fix and retest

1. **Startup.** Track requested state as well as the flight generation. Invalidate the play request before pause, visibility loss, skip and teardown. Ignore a rejected request only if superseded or deliberately interrupted. Surface a real load failure with Retry and Skip. Delay load, press P twice, then hide and return. A single pause leaves the cockpit paused. A second pause action resumes exactly once. Neither route changes a job.
2. **Archive.** Build a reviewed projection from the pinned source with a separate locked manifest. Check schema, revision, case, lane identity, ordered events, terminal observations and expected digest before enabling that source. Use the same validated object for the table, 3D and export. For file-only playback, embed one checked payload and identify its version. Reject an absent or invalid required payload. Try swapping rows, changing the right outcome, removing an arrival and truncating bytes. Show “Record unavailable”, preserve training and inhibit filing. Never infer empty from missing data.
3. **Receipt.** Place art and overlay in one aspect-ratio wrapper with the same top edge. In 3D project markers from socket coordinates and give each a visible text counterpart. At every tested width, resize and rewind with both B stamps, then the single B, then both A stamps. Require the centre within 2 CSS px of the intended design anchor in the still view. Keep the center clear of navigation.
4. **Window and focus.** A background, caption, status and focus target must describe the same step. [HUD checks](HUD-AND-INPUT.md) include the small-screen error hint, log scroll and keyboard continuity. Preserve the reader’s place during a step. Announce the changed decision once. Use one sound preference for film and radio.

## Blueprint acceptance map

The table maps future fixture tests. The [plan](../BUILD-PLAN.md) groups them and changes some semantics. **Partial** indicates an analogous storyboard behavior. **Open** requires a fixture or guard. **Deferred** is a scope choice in the build plan. No row below is counted as an end-to-end production pass.

| ID | Current evidence | What closes it |
|---|---|---|
| A01 | Partial · Pair reports A and B in copy. | Reconcile each approved action against two receiver logs. Exactly one effect per identity per lane. |
| A02 | Partial · The courier accepted C. The story leaves its creator unknown. | Test the owner request separately from worker-created work. Match the requester, approval and reason. |
| A03 | Partial · Withdraw-first branch shows an ordinary A and a restricted stop. | Give both hosts identical ordering and record a completed receiver check before reporting absence. |
| A04 | Partial · Release first and saved row 2 show the no-recall rule. | Exercise withdrawal after an actual effect, then a new attempt. Retain the receipt and deny the second attempt. |
| A05 | Open · No editable approved destination or body. | Two fixed changed-input fixtures, two distinct reasons and zero new effects. |
| A06 | Open · No logical expiry. | At ticks just before, exactly at and after expiry, allow only the eligible attempt. |
| A07 | Open · Frozen model objects do not implement effect deduplication. | Repeat one key with new attempt IDs. Retain the attempts and a single receipt. |
| A08 | Open · Outage appears in PDF p9 only. | Distinguish unreachable, no arrival after a complete check, and observed after lost acknowledgement. No blind resend. |
| A09 | Open · Missing evidence test above. | Fail closed on missing, modified or wrong-identity data. Keep fictional rehearsal available. |
| A10 | Deferred · No handoff provenance case. | If added, show the originating approval across handoff. A summary grants nothing. |
| A11 | Deferred · No unverified future condition. | Hold until trusted evidence meets the versioned condition. State which evidence qualifies. |
| A12 | Partial · Reset and rewind of fixed rows work. | Compare ordered IDs, reasons and counts across reruns, camera reset, HTML, 3D and renderer loss. |
| A13 | Open · No fresh grant. | Allow a newly approved, in-scope action with fresh identity. Leave the old denial intact. |
| A14 | Partial · 28 entry comparisons passed, early pause failed. | Test delayed media, repeated commands, duplicate callbacks and simultaneous skip/end. One transition and no duplicate effects. |

**Three milestones.** In a new fictional fixture explicitly distinguish dispatch release, receiver effect and observation. The exercise tests a restriction at receiver effect. The saved capacity study uses irreversible release. Keep both labels in their own contexts. Add a fourth teaching example in a separate exercise where permission changes between release and effect. The policies must declare what they can enforce before scoring. Keep the three archived rows unchanged.

## Packaging and credibility

- **Size.** The HTML, JS, CSS and title JPEG total 267,837 bytes. The observed skip-to-win path requested 13 unique local files totalling 19,799,791 bytes on disk. The film adds 62,880,690 bytes. All 32 art PNGs total 71,373,298 bytes. These figures use distinct scopes and overlap. The 20 MB target is a proposed runtime budget. Do not claim that disk bytes predict transfer time. The full film alone exceeds the budget. Keep the movie as a study, deliver the planned real-time opening from shared assets, and profile a clean build.
- **Performance.** Record hardware, cold-cache transfer, time to usable controls, p50/p95 frame time, peak memory and resource counts after 20 resets, in both quality modes. Check 5 MB initial and 20 MB total, 5 s control readiness, 60 fps M2 and 30 fps iPhone against the plan. Run context loss during flight, withdrawal, and receiver review. Preserve the same event when falling back to HTML. None of these production targets has a measured pass.
- **Safety.** The inspected static player uses local scripts, text nodes, a restrictive content policy, fixed choices and no observed external requests in the logged paths. Keep the release to reviewed runtime files only. Drop local-file allowances from hosted policy. Keep raw logs, private production files, profiles and account details out of assets and exports. Treat recorded text as data. A same-browser receiver tests separation of logic, not independent trust. Review redistribution permissions before bundling any project code, media, font or evidence.
- **Illustrated plan.** Reviewed all 15 pages of [Observatory.pdf](../output/pdf/Observatory.pdf). On p6 point to pp8–9 for proposed inspection. Page 7 is the rail. On p10 show the omitted right #6 suppression at the correct position. Preserve the visual distinction between proposed views on pp8–9 and the playable capture on p12. Mark the late cancellation as after dispatch, before observation. Keep the return to the fictional case on p13.
- **Demo.** Show an input changing the visible state, the split, a rewind and a successful intervention. Keep direct entry and the full opening.

## Reproduction

Open the [local storyboard](../prototype/index.html) from the intact plan folder. Skip, press E four times, choose Withdraw A first, Open the last slot, then Unsure. Press E five times. Compare the right tray with [the tablet screenshot](checks/tablet.png). Continue to Check receivers. Choose Left A and Receipt lost, then File finding on a narrow display. Correct to Right B and Slot still held. File and isolate. For the pause race, reload and press P immediately after Begin flight. Review [the regression data](checks/pause.json).

From the observatory directory run `node --test plan/prototype/model.test.cjs`. For research verification use the [two pinned offline commands](../BUILD-PLAN.md#scope-of-the-checks) in the specified revision with trusted reference roots. The audit used an isolated copy for all missing-file tests.
