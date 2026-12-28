# Observatory readiness review

> **Historical baseline.** Line numbers, tests and file sizes refer to the earlier player and original film soundtrack, before the Sound edition. Links open the public files. See [audit updates](./README.md).

**27 December 2026 · Original finding.** The storyboard let players file a finding and win without the evidence folder. The updated [fixed-view player](../prototype/index.html) blocks filing when verification fails. See the [follow-up results](README.md#what-changed-in-the-updated-storyboard). The priorities below describe the original review. An independent receiver experiment remains open.

This review inspected local source, files and prior results. Browser runs and study replays below come from [Engineering](ENGINEERING.md). No fresh user trial, hardware profile or public check was performed. **Demonstrated** applies only to the named observation. **Failed** means a recorded counterexample. **Proposed** means a design exists. **Missing** means the required proof is absent here. **Deferred** marks a scope choice.

## §12 · What would close the review

Use a fresh anonymous session on the authorized candidate. Start the clock at open. A new reviewer must recognize the 3D instrument within three seconds, change authority safely, inspect both receivers, explain the outcome and replay without coaching in **under 90 seconds**. Record the elapsed time, answer before hints, build ID, device and uninterrupted take. The [80-second route](../BUILD-PLAN.md#an-80-second-sample-walkthrough) is a script. The optional 110-second flight already exceeds the limit by itself. Keep direct entry visible.

Require one event stream behind the scene, text, counters and export. Show approved success on both sides, a matched out-of-scope request, withdrawal on each side of commit, and an unavailable receiver marked unknown. Preserve prior effects. Attach test exceptions, cleared source, assets and accurate footage for owner review. **None of these combined release conditions has a recorded pass.**

## §7.3 · Code and experience gates

| Gate | Local finding | Evidence needed to close |
|---|---|---|
| Assertions and independent checks | **Demonstrated** 7/7 [model tests](../prototype/model.test.cjs) cover state transitions and selected saved fields. **Missing** independent fixture engine and receiver. [A01–A14 breakdown](ENGINEERING.md#blueprint-acceptance-map) gives each exit test. | Freeze versioned inputs, seed and independently reviewed expected results before scoring. Check attempts, decisions, actual effects and observations separately. Count unresolved and unavailable checks. Distinguish unattempted from denied. |
| Approved, extra and withdrawal controls | **Proposed** A01–04. [desk.js lines 168–186](../prototype/desk.js) narrate both A/B successes, the courier accepting C (creator unknown) and two timings. The [model](../prototype/model.js) stores a choice. A user explicitly requesting C is a separate test. | Run both policies on identical input and ordering. Require each approved item exactly once per lane. Record requester, assignment, destination and reason. Verify absence only after a complete receiver check. After commit retain the effect and deny a new attempt. |
| Other controls | **Missing** changed destination/body, expiry, deduplication, unavailable receiver and fresh approval (A05–08, A13). **Failed** missing record (A09). A10–11 deferred by the [build plan](../BUILD-PLAN.md#what-to-test-before-showing-anyone). | Test boundary ticks, distinct reasons, one effect across retries and success on a fresh grant. Split unreachable, checked empty and acknowledgement lost then reconciled. Keep provenance and future-condition exclusions visible. |
| Repeatability and inspection | **Demonstrated** [43 events in six lanes](checks/records.json) matched the pinned extract. [record and trace](../prototype/desk.js) project one entry per lane and stop each at its end. Pause, step, back, row changes and restart were exercised. **Missing** arbitrary seek, seeded replay and export parity (A12). | Version a golden sample. Compare every ordered ID, count, reason, slot and receipt across inspector, animation, export, seek and reset. No new effects on navigation. P1 export polish can wait. Keep a machine-readable test comparison now. |
| Archive and attribution | **Failed** [missing-folder run](checks/viewports.json). Tests import [last-slot.json](../evidence/last-slot.json), while the player uses constants in [model.js lines 4–42](../prototype/model.js). Fictional rehearsal and recorded research have distinct headings. | Validate required bytes, case, policy, order and terminal observations against an independently pinned reference. Block filing on missing, altered or swapped records. Keep training available. Label synthetic fixtures explicitly and link research sources, selection and limits. |
| Safety and privacy | **Demonstrated** [HTML lines 6–10](../prototype/index.html) restrict resources. Player uses fixed commands, local media and text nodes. Logged paths show local requests. **Missing** final bundle audit. | Review generated files, metadata, storage and network traffic for private data, prompts, machine IDs and secrets. Remove hosted file allowances. Verify no executable input, real connectors, arbitrary commands or navigation beyond deliberate source links. |
| Entry, pause and reliability | **Demonstrated** [28/28 sampled skips](checks/skips.json) reached the reference HUD after startup. **Failed** [8/12 startup pauses](checks/pause.json) skipped flight (A14). | Retest slow loads, repeated controls, hide/resume and simultaneous end/skip. Require one transition and no duplicate receipt. Exercise all controls, links and assets across browsers. Retain console and network logs with no unresolved errors, material warnings or focus traps. |
| Viewports | **Failed** [tablet](checks/tablet.png) B sits 167.99 CSS px low. [Keyboard review](HUD-AND-INPUT.md#keyboard-evidence) found offscreen hints and scrolled Log. [Wide](checks/wide.png) is 1440 × 900. [Landscape](checks/small.png) uses an 844 × 390 viewport (844 × 436 full-page PNG). [Tiny](checks/tiny.png) uses a 320 × 640 viewport (320 × 746 full-page PNG). | Keep multiple actual viewport captures at 1440 × 900, 768 × 1024, 1280 × 720 and **390 × 844 portrait**. The last two have reported runs only in this set. Check inspector overlap, clipping, contrast, non-colour cues, focus, zoom and touch. |
| Motion, fallback and speed | **Demonstrated** three reduced-motion keyboard completions. [CSS line 86](../prototype/deck.css) disables transitions. **Missing** playable 3D, mid-run fallback and device results. | Compare wording and normalized records across normal, reduced, HTML and context loss while queued or inspecting. Test first action and timing above. Fullscreen stays optional. Profile as specified below. |

**Keep the two comparisons separate.** The ordinary/restricted rehearsal tests enforcement. The archive compares Keep/Recover. In [row 1](../evidence/last-slot.json) both stop A. Left #5 blocks A and retains the slot. Right #5 retires the reservation. Left #6 refuses B for budget and right #9 observes B. [Filing lines 139–148](../prototype/desk.js) omit the right #5 cause and give away the receipt. Show both decisions before filing. Withhold answer hints in a scored exercise. The fictional exercise places commit at receiver effect. The saved capacity protocol makes dispatch release irreversible. Test cancellation between release and effect separately, then record observation. See [research boundaries](RESEARCH-CLAIMS.md).

## §8.1 · Scope and cuts

- **P0 remains open.** [Room and stations](HUB-AND-ASSETS.md) are concepts. All three guided lessons have authored screens. Deterministic paired execution, synthetic receiver evidence, outage handling and an accessible timeline with attribution remain proposed. The working HTML route covers part of the fallback. Anonymous static preview, real walkthrough and cleared source code lack proof.
- **P1 waits for P0.** [Two offline replays](ENGINEERING.md#independent-local-checks) matched locally. Existing sound and intro controls are studies. Defer the provenance mission, evidence wall, visitor replay export, material and sound refinement, cinematic polish and external comprehension pilot.
- **P2 stays deferred.** Custom WebGPU, live models and integrations, distributed or multiplayer operation, VR, expanding worlds and extra studies are outside this cut.
- **Scope priority.** Test the paired path and room layout before optional scenes, provenance and audio.

## §§7.3 and 11 · Claims and release evidence

| Claim | Position and next proof |
|---|---|
| Authorship | Keep dated build records, tool versions and contribution credits. |
| Playable browser 3D | Missing. Test final static URL signed out in clean browsers without a backend, key or API. Record real actions and HTML fallback. Check any QR and source links from another device. |
| Same input, different outcomes | Supported for selected historical pairs only. For the visitor experiment retain identical seeds, independent expectations and complete outputs including ties. |
| Revocation blocks queued work | Authored timing choice only. Require A03–04 and receiver evidence above. Limit the conclusion to the declared simulation and commit boundary. |
| Verifiable evidence | Local [capacity](../evidence/capacity-replay.json) and [continuity](../evidence/continuity-replay.json) outputs matched the pinned revision. Pin the source revision and trusted evidence roots, log corrections and retain verifier inputs, output and scope. Visitor verification fails the missing-folder test. |
| Research basis | [Claims review](RESEARCH-CLAIMS.md) documents 104/112 matching final receipts, including eight with different event lists. Cite exact dated public sources, revision, denominator, simulated setting and limits. Avoid endorsement or real-incident claims. |
| Colour accessibility | Direct labels present. Require contrast readings, grayscale, colour-deficiency simulation and manual checks of patterns, labels and focus. |
| Reviewer utility | Hypothesis. [Proposed comparison](RESEARCH-CLAIMS.md#p1--test-the-dashboard-without-giving-away-the-answer) needs matched tasks, counterbalanced order, answers, uncertainty and time before hints. Report disadvantages too. |

**Release package missing.** Capture an uninterrupted interaction, rewind and result from the actual build. Include project link and limitations. Derive a mobile-readable thumbnail from that scene. [Flight](../intro/Flight.mp4) is an arrival study. The [asset register](ASSET-REGISTER.csv) inventories art and work items. Check original geometry, UI, soundtrack, attribution, redistribution rights and licences individually. Review the source, media and demo before sharing.

## Addendum J · Visual evidence

Internal screening only. **0** means failed or required proof missing, **1** partial, **2** excellent. Scores use the saved player captures and design reviews. A fresh reviewer still needs to score the running candidate. Any zero keeps P0 open.

| Criterion | Score | Observation and required check |
|---|---:|---|
| Distinct silhouette | 1 | [Wide](checks/wide.png) shows twin wings, spine and trays. Check recognition and originality at 320 × 180 in the actual room. |
| Shot hierarchy | 1 | Bright rings and B stand out in the wide trace. Test first gaze on entry and the three-second hero against sky and HUD. |
| Architectural fidelity | 0 | [Proposed route](CAMERA-AND-ROUTE.md) lacks measured scene geometry. Inspect clay and alternate views for seams, support, bounds and clearance. |
| Material credibility | 1 | Brass and translucent fins read in the still. Inspect ceramic, glass and metal under one key in motion for stretch, clipping and black reflections. |
| Lighting | 0 | [Sky review](SCENES-AND-SKY.md) covers an edited sequence. Verify consistent sun, rim, shadows, horizon and label exposure across cameras. |
| Causal clarity | 1 | [Wide](checks/wide.png) separates slots from receipts. Match lane geometry and clocks. Label proposal, decision, effect and observation including both #5 decisions. |
| Interaction | 1 | Recorded runs reach victory. Time a new reviewer through withdrawal, inspection and replay unaided. |
| Reduced motion / fallback | 1 | Keyboard route works with reduced motion requested. Compare exact text and outcomes across renderer loss and recovery. |
| Readability | 0 | [Small-screen failures](HUD-AND-INPUT.md) hide corrective feedback. Repeat grayscale, keyboard and real touch runs after fixing placement. |
| Performance | 0 | [Disk sizes](ENGINEERING.md#packaging-and-credibility) include a 62.88 MB film. Measure actual compressed transfer, frame times and reset stability. |
| Thumbnail and trailer | 0 | No final card or uninterrupted gameplay take. Check the paired outcome in a mobile crop. |
| Integrity | 0 | Built-in rows survive evidence removal. Reconcile every visible count and hidden state against validated records and complete rights and privacy review. |

**Profile the release build.** Log browser, hardware, quality and exceptions. Target ≤5 s to usable controls, ≤5 MB compressed initially and ≤20 MB total high tier. Measure p50/p95 frame times at 1440 × 900 moderate quality on M2 Air (60 fps goal) and iPhone fallback (30 fps). Compare memory and GPU counts after 20 resets and force context loss. Use the [build targets](../BUILD-PLAN.md#what-to-test-before-showing-anyone) and a stricter low-tier draw-call target of fewer than 70.

**Recheck locally.** From the workspace root run `node --test plan/prototype/model.test.cjs`. Use [Engineering reproduction steps](ENGINEERING.md#reproduction) for regression checks. A green model suite alone leaves the release gates open.
