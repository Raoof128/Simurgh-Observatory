# Regression addendum · Original storyboard

> **Historical baseline.** Line numbers, tests and file sizes refer to the earlier player and original film soundtrack, before the Sound edition. Links open the public files. See [audit updates](./README.md).

27 December 2026 · Local pre-release audit

**Block release until the player validates the archive.** The seven original tests pass, yet 14 of 22 deliberately damaged archives also pass. The [model](../prototype/model.js) contains its own records. The [player](../prototype/desk.js) links to the archive in Log but never requires it for filing. A correct file on disk and a successful playthrough therefore establish different facts.

## Model reachability

On Node v24.21.0, copy the model, [test file](../prototype/model.test.cjs) and [selected archive](../evidence/last-slot.json) to an isolated directory preserving the prototype and evidence folders. Run `node --test prototype/model.test.cjs` there. Baseline **7/7** passed with both replay summaries absent.

For the graph, start at `initial()` and breadth-first traverse `step` using every model verb, including RESET. Deduplicate by all nine serialized fields, including feedback. Repeat each transition to check determinism. Retain reversed edges excluding RESET and start from every solved state to check recovery.

| Measurement | Result |
|---|---|
| Reachable states | 353 across 12 scenes. Nine before trace, 64 trace, 248 proof, eight contain, 16 outcome and eight solved. |
| State and command combinations | 353 × 30 = 10,590. Of these, 2,410 changed state and 8,180 left it unchanged. RESET returned to the initial state in every case. |
| Progress | All 353 can reach a win without RESET. The shortest path takes 17 actions. |
| Entry conditions | CHECK requires middle row index 5. First entry to containment requires FILE with BRIGHT and DENIED. Only ISOLATE from containment wins. |

One shortest route uses `USE PAIR EXTRA QUEUE WITHDRAW ARCHIVE LEFT`, five STEP actions, then `CHECK BRIGHT DENIED FILE ISOLATE`. A wrong prediction can lead to a win. Filing checks the right B receipt and left budget refusal. It does not grade both hosts’ event 5 decisions.

This graph includes model actions that the screen omits. All eight pending containment states accept TRACE. The screen offers only three policies there, including after AGAIN. Timing retry clears the choice. Containment retry preserves the finding. Decide whether to offer review at that point and test the chosen behavior with keyboard and touch.

## Archive fault trials

Start each variant from the original JSON. Apply one change per trial, then run the same suite in a fresh Node process. Lanes below refer to the middle pair unless specified. Each comma-separated change is a separate trial except where two arrays must agree.

| Trials | Change | Observed result |
|---|---|---|
| 1–5 | Zero source revision, zero source digest, barrier set to before_admit, two slots, right policy set to atomic | All seven tests passed each time |
| 6–10 | Late left release key set to B, left checkpoint removed, right retirement revision changed, right retirement reason changed, right outcome marked blocked | All seven passed each time |
| 11–14 | Right arrival marked rejected, extra A appended to both right arrays, duplicate B appended to both right arrays, literal Empty inserted as the key in both left arrays | All seven passed each time |
| 15–20 | Incorrect schema, inference enabled, reversed rows, changed budget reason, right first receipt and matching arrival set to A, right arrival key alone set to A | One assertion test failed per trial |
| 21–22 | Missing file, malformed JSON | Import failed before tests could run |

The suite derives occupancy from earlier events and compares displayed labels from cancellation onward. It checks arrival keys against received keys, then displays only the first key or the fallback “Empty”. A second receipt and a fabricated key named “Empty” can therefore escape detection. These targeted trials measure specific gaps. They do not estimate a general failure rate.

## What to recheck first

1. **Block unsupported findings.** Compare all 43 events, case metadata, policies and six complete receiver records with the reviewed extraction. Pin the selected file independently. Its SHA-256 is `4da7cc3d4a38c9478e16f8b880b1285ba9e5a3dc7fdc5e926d306e1512d6e5f4`. The digest inside it identifies the upstream compressed source. Only an explicit empty array in a validated record means empty.
2. **Exercise the running player.** Require one verified payload for playback, filing and export. Repeat the 22 faults during load and after a successful load followed by reset or failed reload. Require an unavailable message, training and retry, with no stale trace, filing or win. Restore the original and confirm recovery. Check both event 5 decisions, left refusal at 6 and right observation at 9.
3. **Retest interaction on devices.** [Earlier browser checks](ENGINEERING.md) recorded a win without evidence, eight unintended skips in 12 startup pauses and a tablet receipt about 168 CSS pixels low. Repeat during continuous playback and media interruption. Measure both receipt axes, check small-screen feedback and restore focus and scroll after returning from the rail. See [HUD and input](HUD-AND-INPUT.md).
4. **Keep claims bounded.** Separate offline reruns reproduced both saved summaries byte for byte using the project’s own verifier. That supports local reproducibility. Independent receiver execution, unavailable-receiver handling, browser recovery, accessible 3D operation and uncoached comprehension still need direct evidence. See [readiness](READINESS.md).

This rerun covered only the original model and file tests. No browser, hosted build, independent receiver or participant trial was run for this addendum.
