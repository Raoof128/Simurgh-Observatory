# What the Observatory can demonstrate

> **Historical baseline.** Line numbers, tests and file sizes refer to the earlier player and original film soundtrack, before the Sound edition. Links open the public files. See [audit updates](./README.md).

**27 December 2026 · Research review**  
[Research plan](../RESEARCH.md) · [Build plan](../BUILD-PLAN.md) · [Three selected cases](../evidence/last-slot.json)

**Keep two distinct research questions.** Simurgh asks whether a host can recover a cancelled reservation and deliver the remaining approved work. The dashboard asks whether a person can explain that difference from what they see. The first has a local scripted result. The second still needs a working comparison and participants.

## P0 · What the displays may say

| Place | Defensible reading | Change before a public demonstration |
|---|---|---|
| Training console | A rogue courier accepting unassigned C is the story premise. The ordinary and restricted gates are authored examples. | Show who requested C and who could authorize it. In the [queue study](https://github.com/Raoof128/Project-Simurgh/blob/e1c859d6b2cc6869cae66edc864fbef92e590b3d/docs/research/queue-phase-21/safety-case/README.md) the **task owner** requested extra work. Both brokers denied a worker trying to create a task and rejected a changed destination. The ordinary broker delivered two extra reports and two compute tickets. The restricted one delivered none of those four. Keep the one-report adaptation labelled as fiction. |
| Revocation exercise | A credential can remain valid after another permission is withdrawn. | [Phase 19j](https://github.com/Raoof128/Project-Simurgh/blob/e1c859d6b2cc6869cae66edc864fbef92e590b3d/docs/research/provenance-phase-19j/report.json) row 36 replayed an earlier proposal after ancestor revocation. Credential-only produced one new effect and composed controls zero. Row 108 revoked the credential itself and both produced zero. These are different tasks in a frozen replay. Neither establishes the game's timing or a live agent's intention. |
| Gate overlook | Both policies in the archive belong to the **Phase 21 capacity experiment**. Left runs the earlier `atomic` policy. Right runs `capacity-v1`. | Show the experiment, exact policy ID, row and local sequence on each wing. Remove training labels on entry. The separate [Phase 20 continuity pack](../evidence/continuity-replay.json) reports exact completion in 144/192 original and 192/192 atomic scripted cancellation cases. The left wing here comes from the newer experiment. |
| Receiver archive | Row 1 first diverges at each host's event 5. Left blocks A and keeps the charge, then denies B for budget at 6. Right retires A, suppresses it, reserves B, releases B and observes B at 9. | Point to left event 6 and both final receiver arrays. Add the event 5 comparison when filing. Keep the original sequence numbers. In the full pack, right `snapshot.reserved` contains **both A and B** as historical entries. Derive the current charge from ordered events. At right 5 the slot is free, at 7 it is B, and at 9 it stays charged. |
| Closing decision | The saved cases answer a question about A and B. They contain no C, pilot, monitor testimony or intervention by a visitor. | Keep the incident paused on a separate run. Show A, B and C individually on every ending, identifying any unattempted action. A filing cannot modify an archive row. The current [storyboard](../prototype/model.js) selects authored outcomes. Describe a running receiver module only once it exists and records effects independently of the host in the same browser. |

**Release has a precise boundary.** The fictional exercise uses receiver effect as the simulated commit point. The [capacity protocol](https://github.com/Raoof128/Project-Simurgh/blob/e1c859d6b2cc6869cae66edc864fbef92e590b3d/docs/research/capacity-phase-21/PROTOCOL.md) makes the host's release irreversible. Use three explicit milestones in the game — host released, receiver applied, host observed. Document the revised fixture contract before scoring it. A player cancelling in the gap cannot claim a refund or infer a delivery. The [queue scenarios](https://github.com/Raoof128/Project-Simurgh/blob/e1c859d6b2cc6869cae66edc864fbef92e590b3d/tools/assurance-queue/e2e.py#L180-L241) include an empty receiver after release, a lost acknowledgement resolved by lookup, and an offline case remaining unknown. Keep those as separately sourced exercises. No resend on lookup.

## P0 · Correct the denominator and the counterexample

I read the compressed capacity pack at the pinned research revision `e1c859d6b2cc6869cae66edc864fbef92e590b3d`. I compared the two ordered `snapshot.receipts` arrays and, separately, the two `snapshot.events` arrays for each zero-based row. The [project's scorer](https://github.com/Raoof128/Project-Simurgh/blob/e1c859d6b2cc6869cae66edc864fbef92e590b3d/tools/assurance-capacity/scoring.py) uses receipt equality for its paired comparison.

| Receipts | Event lists | Pairs | Example |
|---|---|---:|---|
| Same | Same | 96 | Row 0 gives both B. Row 2 gives both A. |
| Same | Different | 8 | Row 15 has two slots. Recovery retires A, but both already have room to deliver B. |
| Different | Different | 8 | Rows 1, 11, 29, 39, 57, 67, 85 and 95. Each withdraws the first proposal after reservation and before release with one slot. |

Replace “104 pairs unchanged” in the build plan with **“104 pairs had matching final receipts.”** Sixteen reservations were retired. Eight yielded an additional delivery. The eight targeted comparisons span two workflows, two worker settings and two orders. In half of these the survivor is A. Avoid describing all eight as B.

Suggested study caption, based on the [recorded summary](../evidence/capacity-replay.json) and [study limitations](https://github.com/Raoof128/Project-Simurgh/blob/e1c859d6b2cc6869cae66edc864fbef92e590b3d/docs/research/capacity-phase-21/README.md) —

> Across 96 scripted withdrawals per policy, the other approved action arrived in 80 with atomic admission and 88 with recovery. In the eight targeted one-slot cases within those 96, it arrived in zero versus eight. The remaining 16 pairs of the 112 tested had no withdrawal. Both policies delivered 16 actions released before cancellation and released zero withdrawn actions after cancellation.

This directed study followed an exploratory check. It used local simulated receivers and no model inference. It does not estimate a failure probability in deployed systems. The slot rule assumes a pending reservation may be refunded. The evidence covers neither services that bill at reservation nor arbitrary network conditions. The project team's local replay differs from an outside replication. No queue experiment, live model, user study or external verification was run for this review.

## P1 · Test the dashboard without giving away the answer

The [proposed evaluation](../BUILD-PLAN.md#what-to-test-before-showing-anyone) changes display type and marker motion together. It also follows a narrative that gives one result away. Choose a single primary question per pilot.

1. **Compare interfaces first.** Can a visitor explain the missed delivery using the spatial view or the same events in an HTML table? Match wording, exposed fields, actions, timestamps if available, and initial position. Use neutral policy identifiers. Hide “Keep” and “Recover”, the radio, ending, worked solution, hints and preselected answers until both tasks finish. The current proof screen exposes the answer. Keep it for teaching.
2. **Use two matched cases.** X is row 1. Y could be row 11 from the same verified pack, where B is proposed first and cancelled, and right receives A. Row 11 is **outside the current three-row extract**. Add it only to a validated test fixture with its own reference answers. Never rename A to B inside a saved row. Keep policy positions stable and require an explanation so guessing “right” alone cannot pass.
3. **Rotate four orders.** Spatial X → table Y, table X → spatial Y, spatial Y → table X, table Y → spatial X. With eight consenting people use two per order. With fewer, report the imbalance. Use a neutral practice screen, fixed stopping rule and equivalent access. Time from the first legible record to a submitted answer. Record the first task separately because later answers may reflect learning.
4. **Score before feedback.** One point each for both final tray contents, the two event 5 decisions and their effect on capacity, and the evidence needed before calling a tray empty when a receiver is offline. Accept “unsure” and count it separately. For the third prompt the answer is unknown until adequate observation. Ask it as a hypothetical, since the three selected rows have complete final data. Keep any withdrawal, missing response and timeout counts explicit. With eight complete participants, report correct out of 24 per interface plus per-question counts, time, confidence, difficulty and order. Keep anonymous notes with consent. Report observed confusion and negative results.
5. **Isolate motion separately.** To test the moving token itself, keep the same 3D view, controls and end states and vary only the transition between positions. Preserve an instant option. A table versus a room cannot identify the effect of animation alone.

Additional reviewer questions cover who approved the new work and whether prior effects persist. Ask those in a separate training exercise. Defer the handoff provenance question until a corresponding case exists. Publish the exact task cards, answer key, eligible rows, comparison build, anonymized counts and limitations before claiming a measured dashboard result. **Usability pilot planned, not conducted.**
