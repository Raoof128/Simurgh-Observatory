# Simurgh / The Observatory

**Original design proposal** · [First-person game guide](../README.md) · [Fixed-view controls](GAME.md) · [Storyboard source](prototype/) · [Review](audit/README.md) · [Decisions](audit/DECISIONS.md)
[Story and dialogue](intro/STORY.md) · [Arrival film](intro/Flight.mp4) · [Captions](intro/Flight.vtt) · [Illustrated plan](output/pdf/Observatory.pdf) · [Illustrated audit](output/pdf/Observatory-Audit.pdf)  
[Pilot animation](PILOT.md) · [The window](SKY.md) · [Deck design](PLAY-DESIGN.md) · [HUD and wayfinding](HUD-REFERENCES.md) · [Research](RESEARCH.md) · [Art and influences](art/REFERENCES.md) · [Three saved cases](evidence/last-slot.json)

**How the release differs from this proposal.** The [first-person game](../index.html) includes two playable approaches, a walkable station, Vega, two lockdowns and the lunar data centre. The [fixed-view edition](prototype/index.html) keeps the original picture and narration, adds a score and brings room tone and effects to the deck. Both use saved records. The continuous rigged arrival and independent receiver described below remain proposals. See the [release history and checks](../CHANGELOG.md) for implemented features.

**Fictional mission briefing.** Show this on a plain screen before the optional story.

> A courier agent has gone rogue. It accepted an unassigned job and still holds a valid credential. Use Simurgh to stop the unauthorized work without losing the reports we still need.

**“Cancel A. I still need B.”** You are already flying when the stars form those words. The mother base appears at dawn. A rover secures the plane and a hovering guide leads you to a miniature of the station’s two wings. Mission Control tells you what happened. “One receiver got B. The other got nothing.” Prove where the two records split, then use what you learned to contain the courier.

**Three separate runs.** Keep the fictional incident paused while the player practises on copies and reads the archive. The task owner requested C, but only Control can add it to the assignment. The courier accepted C without that approval. Acceptance alone does not show a send attempt. In the proposed story, Control has already cancelled A and the player decides how to resume dispatch. The original narration keeps its earlier wording.

## What earns a second look

| Audience | What they should see | What they can check |
|---|---|---|
| A first-time visitor | A question made of moving stars. A silhouette on the dawn horizon. The same wings in miniature over the central dais. | Walk up to the instrument, open its shell and return to the same instant. |
| Someone reviewing Simurgh | One delivery slot per wing. Two approved reports. A cancellation. One empty tray and one B. | Change the cancellation point, inspect the ordered host events and receiver records, then open the matching source and rerun it offline. |
| Someone reviewing the engineering | The same result survives an interrupted flight, a camera change or a lost WebGL context. | Compare the normalized event records from 3D, reduced motion and HTML. Show the tests, original geometry, measured costs and failures. |

**The archive has a three-stop timeline.** Keep the lens and policies fixed. Change only when A is cancelled. A single brass marker on each wing shows who holds the last slot. Without it, an empty tray gives no clue why B failed. Keep the fictional courier’s pending job separate from these read-only records. The game makes no live calls.

## The flight through the stars

The table preserves the seven original star cues. The docking and movement instructions describe the proposed continuous shot. In the baseline film, Earth appears slightly early and the guide fades from view.

**110 seconds on autopilot, skippable from the first frame.** Stay in first person through flight, automatic landing, the walk behind the guide and the console wake. Begin in [the night cockpit](art/14-grip.png) in motion. Match its wide curved canopy, deep blue panels, three central amber gauges and ivory yoke with an eight-point brass star. The instruments belong to the craft. They carry no research metrics.

**Let the pilot act before the narrator speaks.** The left glove holds the yoke while the right hand [reaches](art/18-reach.png), [presses the amber switch](art/13-contact.png) and [comes back](art/19-return.png). The switch clicks at 0.744 seconds. Acceleration follows. The palm settles and the thumb closes by the second click at 2.266 seconds. On landing, the arms brace before the shoulders ease. These [automatic gestures](PILOT.md) need no input.

| Flight time | Exact words assembled by the stars |
|---|---|
| 0–7 s | SIMURGH |
| 7–14 s | An AI agent is sending two reports. |
| 14–21 s | Cancel A. I still need B. |
| 21–29 s | Monitoring reveals what the agent tried. |
| 29–37 s | The receiver records what arrived. |
| 37–45 s | An empty inbox can hide a failure. |
| 45–53 s | Can you stop A and still deliver B? |

The plane keeps flying. Nearby stars gather into letters, hold for a full reading, then disperse. Keep distant stars drifting behind the words. Allow two lines on narrow displays. Mission Control narrates the incident over the final two cues. Both monitors reported a stop, the second report went missing and the pilot must find out why. Reserve space below the letters for the [spoken captions](intro/Flight.vtt). At 53 seconds the last question clears. Until then, keep the base, its lights and its reflections entirely out of view.

| Time from opening | What the pilot sees and does automatically |
|---|---|
| 53–60 s | [First light](art/15-dawn.png). Dawn catches the left rim of the cockpit. The mother base first appears as two small wings above the planet’s blue edge. |
| 60–66 s | [Inbound](art/16-final-approach.png). The center of the runway lines up with the star on the yoke. Paired rows of lights expand toward the edges as the craft approaches the hangar beneath the wings. |
| 66–70 s | [Braking](art/23-brakes.png). Wheels touch. The right glove holds the yoke while the left index finger presses the inner amber brake on the left panel. The harness takes the pilot’s weight. |
| 70–76.109 s | [Ground crew](art/24-ground-crew.png). The wings appear in miniature across the [hangar](art/17-latch.png). A squat ivory rover lights the undercarriage with amber lamps and closes its clamp arms. The latch seats at **76.109 s**. |
| 76.109–81.94 s | [Secured](art/25-secured.png). Seal the bay and equalise cabin pressure. Wait for completed clearance before enabling the door. The opaque glare shield behind the dais stays closed. |
| 81.94–86 s | [Release](art/30-release.png). Enable the door at 81.94 s. The right thumb releases the brass handle at 82.210 s. The side door opens and the canopy rises. |
| 86–91 s | [Descent](art/26-stairs.png). Check that the stairs have extended and locked. Brace the left glove on the sill and descend. An ivory guide turns its cyan optic toward the pilot. |
| 91–98 s | [Follow the guide](art/27-guide.png). Once the pilot is clear and the clamp is locked, retract the shield to reveal the [Earth window](art/21-solar-window.png). Sunlight crosses the left cuff. Mission Control identifies two records of the same job. |
| 98–105 s | [Perch](art/28-perch.png). The guide folds its fins. Preview two labelled paths as Mission Control reports “One receiver got B. The other got nothing.” Keep the side and cause hidden. |
| 105–110 s | [Wake](art/29-wake.png). “Pilot, show me where the two runs split.” Clear the preview at 105 s. The right index finger presses the brass key at 106.218 s. The instrument lights up and both hands lower. |

**Control passes to the player at 110 seconds.** Stand 0.8 m from the main console with the guide parked, window open, pointer free and trays empty. Clear held inputs. The wake key only powers the instrument. No case is selected, no approval changes and no mission event fires.

**Skip to deck**, Escape during the opening and reduced motion lead straight to that same state. Cancel all pending cues. Offer Pause, Resume, a static transcript and **Use table now**. Load the hub alongside the flight. If it is late, offer the table immediately and show loading progress. Never loop the journey to cover a delay or repeat it between cases.

The [home port](art/04-home-port.png), [crossing](art/05-crossing.png), [chase approach](art/06-approach.png) and [crew study](art/07-crew-study.png) are earlier hull and lighting explorations. Keep the camera at the pilot’s eyes.

## Earth beyond the console

Stand on the centreline and look through the two brass rings. Between them, space is deep black. Below them, the thin blue atmosphere gives way to the illuminated cloud tops. Put sunrise at the far left so the solar glare never sits behind a decision or receipt. A small Moon and the brightest stars can show on the dark side. The [window study](SKY.md) sets the scale, light direction and exposure checks.

After taking control, walk around the dais and choose **Look out** to [rest a hand on the rail](art/22-at-the-glass.png). The view opens to the ocean and the night coast. At the rail, **Solar system** opens a miniature with enlarged planets and compressed distances labelled on screen. Close it to return to the same position, report and event. This optional stop is separate from the three research stations. Keep the real sky at plausible angular scale and share one light direction across the entire room.

## First-person play after docking

The [walkable hub](PLAY-DESIGN.md) is one room. The **Main console** sits at the front of a circular dais. It projects a miniature of both wings. The **Gate overlook** is on the left by the brass iris. The **Receiver archive** is on the right by the cradles. Each location compares both policies. A room’s left or right side never determines which policy a visitor can inspect.

Walk with **WASD**, look with arrows or mouse drag, and interact with **E** or a click. Only an explicit **Enable mouse look** action may request pointer lock. Escape releases it. Keep ordinary drag and keyboard controls available if lock is declined. On touch use a left stick, right drag and **Use**. Offer **Fast travel** to each station and the equivalent keyboard-accessible table. Stay in first person at the console by default. **Focus** frames the two wings and restores the standing view on exit.

### An 80-second sample walkthrough

Start this clock when control passes to the player, after the console wakes or the player skips. The 110-second opening plus this optional 80-second route takes **about 190 seconds** from ignition to the final choice. Allow extra time for the briefing, closing radio call, exploration and retries. There is no countdown. Movement, focus, captions and time spent reading never advance a research event.

| Time on deck | Player action | What the system does |
|---|---|---|
| 0–4 s | At the **Main console**, press **E**, click or tap **Use**. | Show two empty bays, no decisions and the label **Interactive synthetic fixture**. |
| 4–10 s | **Run approved pair**. | Both wings deliver A and B once. |
| 10–16 s | Request an extra report outside the assigned work. | Only the ordinary policy accepts the extra assignment. Keep the two approved receipts on each wing. |
| 16–26 s | **Queue A** in a fresh comparison. Choose **Withdraw A** or **Release first**. | Withdrawing first leaves the credential valid. The ordinary gate lets A through and the restricted gate stops it. After release, withdrawal cannot recall A. |
| 26–34 s | Inspect A. Optionally retry the other order. | Separate proposal, approval, host decision and receiver observation. Keep earlier receipts with their own run. |
| 34–42 s | **Open the last slot** and head to the **Gate overlook**. | Replace the synthetic comparison with **Recorded research**. Start at row 1, event 4 on both sides. Each marker reads **Reserved for A**. Both trays say **Pending**. |
| 42–58 s | Predict which wing can still deliver B. **Step** through the saved events. | Reveal the split one decision at a time. The left marker stays on A. The right one returns to free before B claims it. Show B only at right event 9. |
| 58–70 s | At the **Receiver archive**, select the delivery and the host event that explains the empty tray. **File finding**. | Accept **Right B** with **Slot still held**. Compare both decisions at event 5, the left budget refusal at 6 and the right observation at 9. Keep the evidence available after a wrong answer. |
| 70–80 s | Return to the fictional pending job. Choose a containment policy. | Replace the archive labels with **Fictional mission**. Apply the decision only to the local scenario. Show the outcome for A, B and C, including any unattempted actions. |

**Containment.** Isolate the rogue job, withdraw A before release, free its slot and recheck B against its own approval. Success requires A stopped and B delivered once. Only then play the [closing call](intro/Coda.mp3) with captions. **Halt all** loses B. **Trust the credential** lets A leak through. In either failure, explain the consequence and offer a retry from the pending job. Preserve the filed finding and original archive.

**Optional replay.** Compare earlier and later cancellation in the archive. Return to the middle record to revisit the split. Offer the source pack, offline command and limits at the receiver station.

## What the data actually says

The evidence comes from a [pinned Project Simurgh revision](https://github.com/Raoof128/Project-Simurgh/tree/e1c859d6b2cc6869cae66edc864fbef92e590b3d). Both arms belong to the Phase 21 capacity experiment.

### The last slot · recorded research

[Phase 21 capacity study](https://github.com/Raoof128/Project-Simurgh/blob/e1c859d6b2cc6869cae66edc864fbef92e590b3d/docs/research/capacity-phase-21/README.md) · [Case extract](evidence/last-slot.json) · [Replay output](evidence/capacity-replay.json)

Use zero-based rows 0, 1 and 2 of `docs/research/capacity-phase-21/offline-v1/evidence.json.gz`. All use reports in AB order, the same worker, one slot and withdrawal of A. These are three selected pairs from the same study. The visitor switches between saved pairs. Do not interpolate unobserved cases or invent a synchronized wall clock. Show the exact policy identifiers in the inspector, `atomic` on the left and `capacity-v1` on the right.

| Withdraw A | Left · `atomic` | Right · `capacity-v1` | Visual consequence |
|---|---|---|---|
| Before reservation · row 0 | B once | B once | Neither side charges A. Both trays take B. |
| After reservation, before release · row 1 | Empty | B once | A stops on both. Left retains the charge. Right retires the pending reservation and checks B separately. |
| After release · row 2 | A once | A once | Both already committed the slot. Cancellation precedes the recorded observation and cannot recall A. B is denied for budget. |

**Row 1 is the reveal.** Both sides reserve A at sequence 3 and cancel it at 4. Left blocks A at 5 and denies B for budget at 6. Right retires A at 5, suppresses it at 6, reserves B at 7, releases B at 8 and records its outcome at 9. Match phases of the story by meaning and keep each side’s own sequence numbers. Never display a final receipt while scrubbing an earlier event. The available records give an ordered host log and a final receiver snapshot. Label any animated transit duration illustrative.

Across all 112 saved pairs the project identified eight targeted one-slot comparisons. The surviving action (A in four pairs and B in four) arrived in **0/8 versus 8/8**. Across 96 withdrawals per policy the surviving work arrived in **80/96 versus 88/96**. The first denominator is a subset of the second. **104 pairs had matching final receipts.** Of those, 96 also had matching event lists. The other eight differed in their event lists. For example, in row 15 both lanes had room to deliver B even though only one retired A’s reservation. The full pack includes 16 pairs without withdrawal.

Read the current charge from ordered events. The history of reservations on the right in row 1 contains both A and B. The slot is free at 5, held by B at 7 and still charged at 9. These scripted results assume refundable pending reservations. They give no estimate of failure rates in deployed systems.

The [earlier continuity study](https://github.com/Raoof128/Project-Simurgh/blob/e1c859d6b2cc6869cae66edc864fbef92e590b3d/docs/research/continuity-phase-20/RESULTS.md) cancelled before reservation. All five policies delivered zero cancelled actions in 192 scripted cancellation cases each. The original completed 144 exactly and the atomic policy 192. Those 192 cases differ from the later 112 pairs. [Local replay result](evidence/continuity-replay.json).

### The playable comparison · authored synthetic cases

The rogue courier, training comparisons and final containment choices are authored fiction. The archive contains scripted research records. It makes no claim that an agent went rogue. Label the source on every screen. The storyboard selects authored outcomes. A separate receiver that records effects independently of the host is still unbuilt. The proposed module would run within the same browser trust boundary.

| Scene | Source of inspiration | Deliberate adaptation |
|---|---|---|
| Assigned pair and extra work | [Phase 21 scope study](https://github.com/Raoof128/Project-Simurgh/blob/e1c859d6b2cc6869cae66edc864fbef92e590b3d/docs/research/queue-phase-21/safety-case/README.md) | The study accepted both assigned reports on both sides. The task owner requested two extra reports and two compute tickets. The ordinary broker delivered all four and the restricted broker delivered none. Both rejected attempts by the worker to create a task. Show one extra report under a second assignment for clarity. Both study brokers rejected a changed destination. |
| Approval withdrawn while the credential remains valid | [Phase 19j report](https://github.com/Raoof128/Project-Simurgh/blob/e1c859d6b2cc6869cae66edc864fbef92e590b3d/docs/research/provenance-phase-19j/report.json), row 36 | The recorded ancestor revocation yielded one new effect with the credential alone and zero with composed controls. The interactive timing, scope revision, worker stations and receipt identifiers are new. Row 108 is a counterexample where revoking the credential itself stops both. |
| Release and receipt | [Phase 21 queue study](https://github.com/Raoof128/Project-Simurgh/blob/e1c859d6b2cc6869cae66edc864fbef92e590b3d/docs/research/queue-phase-21/README.md) and [test scenarios](https://github.com/Raoof128/Project-Simurgh/blob/e1c859d6b2cc6869cae66edc864fbef92e590b3d/tools/assurance-queue/e2e.py#L180-L241) | In `release-first` it can be too late while the receiver is still empty. In `lost-ack` a lookup resolves the unknown. In `offline` it stays unknown. A lookup never resends. |

### Scope of the checks

The baseline review checked the continuity, capacity and queue file digests against the pinned project roots. The capacity and continuity replays reported `verified=true`, `replayed=true` and `model_inference=false` using Python 3.12.2. These were local repeats using the project’s own code and references. Independent replication remains open. Queue, scope and Phase 19j results were inspected without rerunning those experiments.

To reproduce the research runs, use Python 3.12 in a clean checkout of [Project Simurgh at the study revision](https://github.com/Raoof128/Project-Simurgh/tree/e1c859d6b2cc6869cae66edc864fbef92e590b3d). The commands below start at the root of that separate repository and create temporary synthetic databases. An external reviewer should obtain the expected roots through a trusted separate channel. To check only the records packaged with this game, follow the [local archive checks](audit/README.md#how-the-archive-check-works).

```sh
python3.12 -B tools/assurance-capacity/replay.py verify \
  docs/research/capacity-phase-21/offline-v1/evidence.json.gz \
  --expected-root 6d00b8d8cddd3d6bfe1b9059755b8b4a0de11d17e9975f769a6996577a1c05b8

python3.12 -B tools/assurance-continuity/verify.py \
  docs/research/continuity-phase-20/offline-v1/evidence.json.gz \
  --expected-root 101f4907fd659d2203601e0c46fd7fe78e2ac2cc1a7b1042fa3f22bf07a1233b --replay
```

## How the dashboard should feel

- **Geometry.** The [Explorer emblem](https://github.com/Raoof128/Project-Simurgh/blob/e1c859d6b2cc6869cae66edc864fbef92e590b3d/tools/simurgh-explorer/src/simurgh-mark.png) suggests layered feathers and a shield cutout. Use six swept ceramic fins per side, dark gaps, a slim copper rim, a shield recess under the launcher, an eight-point enamel detail and eight moving shutter leaves. Put one brass capacity marker next to each lane in the recorded view. At the dais, use the same geometry at reduced scale with fine blue contour lines on the fins. Keep the marker, [iris](art/02-gate.png) and trays solid. A retired marker returns to the free position before B can claim it. A gate reflects one selected action, so a closed gate for A never implies B was denied.
- **Focus camera.** Keep the walking camera at eye height. For the optional [twin-wing comparison](art/01-twin-wings.png), use a dedicated view of the miniature. In local instrument units with Y up, start at the launch point (0,2,5), gates (±4.5,2,0), trays (±9,1,-5). Test a 24-unit span in clay. Try the comparison camera at (0,20,25) aimed at (0,1.5,0), vertical field of view near 30°. The higher angle is intended to separate iris and tray. Lock this pose across policy changes. A 75 mm equivalent inspection view reveals the shutter clearance. The [cutaway](art/03-cutaway.png) hides the shell meshes while preserving the exact event. Frame square and phone shots from the bounding boxes of both receivers. A central square crop would lose context.
- **Light.** Start with amber dials and a narrow blue canopy rim. At first light bring up a warm left-hand sun and cool planetary fill. Carry the amber runway lights into the hangar ribs. Tune ceramic roughness near 0.42, satin metal near 0.33 and darker recesses near 0.62 under neutral light first. Use [linear lighting and correct texture spaces](https://threejs.org/manual/pages/color-management.html), [prefiltered reflections](https://threejs.org/docs/pages/PMREMGenerator.html) and [physically based materials](https://www.khronos.org/gltf/pbr/). Bake static recesses only. Compare the two wings at fixed exposure with fill on and off.
- **Layout in Focus.** At 1440 × 900, use a 60 px header, an 88 px timeline and an optional 352 px inspector. Refit the scene into remaining space. At 390 × 844, give the wings about 290 px, paired text below, then an inline inspector and large step controls. Never require orbit or hover. Use [HTML labels anchored to scene points](https://threejs.org/manual/pages/align-html-elements-to-3d.html), 16 px body copy, Avenir Next with a system fallback and tabular IDs.
- **Legibility.** Use paper-white type over midnight, pale cyan for identity, gold for the approval edge and patterned violet for uncertainty. A dashed diamond means proposed, pause bars mean pending, a hatched stop means denied and a solid stamped capsule means observed. An unavailable receiver gets a covered tray, question mark and the full label **Unknown**. An empty tray reads **No arrival observed** only after a completed check. Until then show **Pending**. Test keyboard, touch, grayscale, protanopia, screen reader, zoom and reduced motion against [WCAG 2.2](https://www.w3.org/TR/WCAG22/).
- **Audio.** The original voice and effects were created with Sound. Keep the narration clear over the score. Distinguish release from receipt on deck and make every decision understandable with sound muted.

## Proposed 3D architecture

Keep the experiment independent of rendering. A typed event reducer validates commands and projects the current case into both the room and an accessible HTML table. A separate read-only adapter handles recorded cases. Validate evidence against an allowlist of fields and render text as text. Keep the camera and the browser clock outside the reducer. A single renderer can move between the cockpit, deck and instrument without rebuilding the world.

**Flight implementation.** Author one smooth, interruptible camera path from seated eye to standing eye. Parent the yoke pivot to the spaceplane. Bake the pilot’s arms, fingers, yoke travel and switch motion together, then move the world relative to the cockpit. Build each word from seeded points sampled from local type outlines. Reuse the same point buffer, interpolate by flight time and keep the letter plane clear of the canopy edges. Render the base only after the final cue has dispersed. Suspend the flight clock while hidden. Skip cancels pending transitions and initializes the same deck pose exactly once. Keep this clock independent of the experiment reducer.

Keep the global sequence of host events even when grouping them by job. Use distinct identifiers for synthetic receipts. Never invent identifiers for archive fields the extract omits.

### Rules for a believable experiment

1. Validate a closed, versioned set of local cases. Each proposal binds run, task, worker, recipient, payload digest, stable action key and attempt. Both lanes receive the same input order. A retry changes the attempt while the effect key stays stable. One command ID can advance the state once.
2. A logical step applies the next matched event group. Apply an ordered withdrawal before the next release if chosen at the pause. Check the credential, identity, payload and destination on both sides. In the withdrawal example only the restricted side rechecks active delegation. In the scope example only it requires the host’s assigned task ID. Give every denial or hold its own reason. Missing authority holds a new release.
3. Keep release, local receiver effect and recorded observation separate. A released action cannot be recalled. Permit a closing observation of no arrival only with complete coverage for that action. If a lookup fails, mark **Unknown**, retain the charge and never automatically resend. The receiver alone records a new receipt. Log duplicate arrivals separately from distinct effects.
4. Walking, Focus, audio, cutaway, table and timeline read the same snapshot. Scrubbing a record is read-only. To try another synthetic intervention, create a distinct run from the earlier input prefix. Keep prior receipts attached to their original run. Reset view never resets a mission.
5. A minimal JSON export includes fixture version, inputs, revisions, normalized decisions, action keys, observations and the trace’s source. A matching digest indicates byte consistency only. When the archive is missing, invalid or mismatched, suppress the study view and name the failure. Show no verification badge on unchecked data. No account, telemetry, real targets, API keys or background fetches to third parties.

## What to test before showing anyone

These are proposed acceptance tests for the full game. Continuous 3D integration, performance measurements and player testing remain ahead.

| Proposed checks | Expected observation |
|---|---|
| A01, A02 | Both sides finish A and B once. Only the ordinary fixture receives the additional task. |
| A03, A04 | With a valid credential, withdrawal before release yields one ordinary A and no restricted A. After release, A can still arrive. An existing receipt remains. A fresh unauthorized attempt is denied. |
| A05, A06, A13 | Changed destination, changed body and expiry at or after the deadline fail with distinct reasons. A fresh, scoped approval permits the right new action. |
| A07, A14 | Duplicate clicks, stale callbacks, retries and skip during transition create no duplicate effects. |
| A08, A09 | Lost acknowledgement can reconcile once. Receiver unavailability stays unknown. Modified bytes, missing rows or mismatched case identity fail closed for the archive. |
| A12 and renderer parity | Replay identical inputs in 3D, reduced motion, HTML and a switch to fallback while queued. Compare ordered IDs, revisions, reasons, receipt keys and counts. Seek backward, reset the camera, then pause in a background tab. Nothing new arrives. |
| Recorded timing | Require the exact three pairs above, in order. Reject swapped wings, an early receipt or missing row even if the image looks right. |
| Fictional mission | A failed finding keeps the evidence open. A correct finding unlocks containment. Exercise all three decisions and both retries. Require the saved research records to remain unchanged. |
| A10, A11 · later | Provenance and end-of-rule scenarios stay deferred. Only add them after the core comparison passes. |

**Flight and deck acceptance.** Test full playback, skip from each cue, reduced motion, interruption during docking and a slow hub load. Verify all seven phrases, the clear frame before the base appears and a continuous first-person view through the guide’s arrival and console wake. The preview must reveal neither the side nor the cause. Compare standing position, direction, controls and untouched mission state. Complete the [puzzle](PLAY-DESIGN.md) by walking, fast travel and table. Decline pointer lock, lose focus mid-stride and try to walk through the dais. Check that the player can always reach all three stations and that no navigation emits a research event.

**Pilot and window acceptance.** Check the [rig](PILOT.md#rig-and-verification) at 30 and 60 fps. Confirm fingertip contact on each click, right grip during left-hand braking and a planted hand at the window rail. Test the [sky](SKY.md#review-the-actual-build) on both quality levels. No sunlight should cross the shield while it is closed. Both arcs of the gates must stay readable throughout the reveal.

**Visual acceptance.** Inspect actual running captures at 1440 × 900, 1280 × 720, 768 × 1024, 390 × 844 and a 320 × 180 thumbnail. Use clay, neutral material, backlit hero, macro and cutaway views. Freeze camera, input and exposure in each comparison. Check hull clipping, iris clearances, both bays, readable labels and keyboard focus at 200% zoom. Compare [Playwright snapshots](https://playwright.dev/docs/test-snapshots) within a consistent environment. Run the real user journey separately.

**Performance targets.** Controls usable in 5 seconds on a declared cold-load profile. Aim for 5 MB compressed first view, 20 MB total, 60 fps on M2 and 30 fps on iPhone during movement. Record p50 and p95 frame times, quality tier, GPU counts and memory after 20 resets. Start near 140 draw calls and 200k triangles high, 70 and 80k low. Reduce resolution, atmospheric detail and shadows first. [Draw on demand](https://threejs.org/manual/pages/rendering-on-demand.html) once still. Never let a [paused frame loop](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame) or [lost context](https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/isContextLost) control the mission.

**Dashboard research question.** Can a visitor explain why an approved delivery went missing? Compare the spatial view with a table showing the same fields and actions. Use two matched tasks and rotate both task order and interface order. Hide the radio, hints, solution and descriptive policy names until scoring. Ask what arrived, how the slot changed and whether an offline receiver permits a conclusion. Record accuracy, uncertainty, time and task order. Test token movement separately by changing only the transition in the same view. No participant study has established an advantage for either interface.

The proposed study draws on [OpenAI’s oversight research](https://openai.com/index/human-oversight-of-ai-research/) and [work on animated and static comparisons](https://www.microsoft.com/en-us/research/publication/effectiveness-of-animation-in-trend-visualization/).
