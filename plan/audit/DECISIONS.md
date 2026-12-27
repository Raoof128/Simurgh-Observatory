# The Last Slot · Design decisions

**Edition comparison · spoilers.** See the [play guide](../../README.md) for controls and the [release history](../../CHANGELOG.md) for changes through `76e178c`. The table distinguishes the two playable editions from the original storyboard and the proposed study.

| Edition | What a player can verify |
|---|---|
| Original audited storyboard | The courier accepted C without assignment. Its requester was unspecified. The proof screen supplied the answer. The original player let a reviewer file even if the archive was missing. |
| [Fixed-view Sound edition](../prototype/index.html) | The [player](../prototype/desk.js) now requires [archive verification](README.md#how-the-archive-check-works) before archive access, receiver checks and filing. The proof screen still shows the worked answer and accepts **Right B** plus **Slot still held**. A sound cue adds no receiver observation. |
| [First-person mission](../../game/src/mission.js) | The owner requested C and Vesper accepted it without Control’s approval. Vega guides the player through the investigation. The [lockdown puzzles](../../game/src/breach.js) and the [station logs](../../game/src/logs.js) are fiction. The archive asks for one paired answer about the receipts and one about both #5 decisions. The three authored interventions show separate outcomes. |
| Proposed research fixture | Run the two policies against independently checked receivers. Collect a response for each side and award credit only for complete pairs in a matched display study. No participant results are available. |

Both interfaces use the same [model](../prototype/model.js). The first-person options label the same two internal answers, `BRIGHT` and `DENIED`, with both sides of each comparison. Selecting one complete pair per question differs from entering four independent judgments in the proposed study. The saved records concern A and B only. Neither Vesper nor C appears in the experiment.

## Original audit decisions and proposals

The following design notes retain the original station names and planned interactions. The first-person game uses the engineer’s journal and deck chart introduced in `a0e1f19`. Its two lockdowns interrupt access to the lab and the return to Main. Neither changes a saved receiver record.

### One cancellation and three separate contexts

**Fictional incident.** The courier has a valid credential. A and B were assigned. The task owner requested C. Only Control can change scope and it never approved C. The courier accepted C onto its list without attempting to send it. This is the breach. Its intent is unknown.

A reserved the only slot. Control paused dispatch and cancelled A **once, before release**. The reservation remains charged to A. B stays approved. Freeze that instant through the flight, practice, archive and filing. The pilot is the incoming shift steward who chooses how to resume at the dais after filing. The door, key and console grant no permissions. Show the same order on entry and skip. Treat “Cancel A” in the stars as an earlier order. Follow [flight continuity](AV-CONTINUITY.md) for film pickups and [the continuity pass](CONTINUITY-PASS.md) for the brief and coda.

**Who receives the reports?** In the fiction, station telemetry supplies report data. The task owner requests work, the courier carries it and each simulation lane has its own archive inbox. The next shift uses B from that inbox for handover. Keep origin, requester, authority, receiver and reader distinct. In the pinned capacity pack the report destination is `inbox`. The [selected fields](../evidence/last-slot.json) omit destination and story roles. They establish neither a telemetry source nor a person reading B.

**Training copies.** Ordinary and Restricted have separate receivers. Both begin with A and B approved. Today the storyboard says both arrived once per bank. Testing C shows a pass on Ordinary and a block on Restricted. There is no C receiver observation. Keep that socket unstamped. In the next fixture, explicitly attempt C on these copies. Require a complete valid receiver check on each side before showing Ordinary **A, B, C once each** and Restricted **A, B once each**. This exercise has its own capacity, independent of the one-slot incident.

Queue A in a fresh timing trial. Withdraw first and Ordinary delivers A once while Restricted denies A before release. Release first and both deliver A once in the authored trial. Each route closes the choice until Retry starts another copy. Neither route advances the incident.

### Saved evidence and the filing test

Replace training labels, markers and trays together. Both wings belong to the **Phase 21 capacity experiment**. In teaching, left is `phase20.policy = atomic` and right is `phase21.policy = capacity-v1`. The [extract](../evidence/last-slot.json) contains scripted A/B cases only. Row numbers start at zero. Each host numbers its own events. One Step advances each unfinished lane by one event. These positions imply no synchronized clock.

| Row 1 position | Left host and final tray when available | Right host and final tray when available |
|---|---|---|
| Start | #4 cancel A, A reserved, Pending | #4 cancel A, A reserved, Pending |
| 1 | #5 `blocked` A, A still charged | #5 `retired` A, reason `cancel_before_release`, free |
| 2 | #6 `denied` B for `budget`, A still charged, Empty | #6 `suppressed` A, free |
| 3 | Hold #6 and Empty | #7 `reserved` B |
| 4 | Hold #6 and Empty | #8 `released` B, spent, Pending |
| 5 | Hold #6 and Empty | #9 `outcome` B, status `observed`, B once, still spent |

Derive the charge from ordered events. A reservation holds capacity, retirement frees it and host release spends it irreversibly. Receiver application and host observation are distinct. The final arrays give no separate application time. The historical list of reservations cannot show the current charge by itself.

Row 0 starts at #3 before reservation and ends with B once on both sides at #7. Row 2 starts at #5 after release. Both hosts observe A at #6 while the trays remain Pending. Both deny B at #7 and reveal A once. These alternatives never unlock filing.

**Before filing.** Any prediction unlocks stepping without earning credit. At the complete, validated middle pair, Check opens the two receiver records and both host logs. Keep both raw #5 decisions inspectable beside #6 and the final arrays, including local sequence, key, kind and any supplied reason. For the proposed fixture, keep the fields blank and withhold explanatory highlights, worked answers and cause labels. Ask for two independently graded pairs.

| Item | Full answer for teaching row 1 | Credit |
|---|---|---|
| Final trays | Left Empty and right B once only | One point for both trays together |
| First different decisions | Left #5 blocks A and keeps the slot, denying B capacity. Right #5 retires A’s reservation and frees the slot for B. | One point for both decisions and their effects together |

Require a left and right choice for each item before File. Offer plausible alternatives for each side. A correct side alone earns no partial point. Require **2/2** to file. A failed attempt keeps selections and directs the player to the incomplete or incorrect item. Editing clears stale feedback. Only after successful filing pin both #5 highlights, explain left #6 and right #6–9, and retain both final records alongside the decision. Freeze the archive and return to console 01.

### Evidence and repeat actions

- **Pending** covers a validated lane whose end is still hidden. Hide future data in text, accessible labels, drawers, sound and miniatures. **Empty** requires a valid final record with both `received` and `arrivals` empty. A named arrival requires matching key, count and insertion status.
- **Unknown** covers an unavailable check or missing, truncated, mismatched or conflicting evidence. Identify the affected source, keep independently valid evidence visible and block Check and File until verified. Validate row, policy, expected events and ends before revealing records. Never substitute a default row. Retry checks the same source without resending.
- Back recomputes both lanes and hides a final record only when its lane leaves its end. From right #9 to #8 remove B and retain left Empty. A held lane emits no repeated event or sound. Clamp at both bounds. Restarting even the same timing clears prediction, answers and feedback and returns to cancellation. Returning to middle requires all five steps again.
- One intentional press causes one transition. Ignore held repeats, stale callbacks and repeated submissions after success. A repeated delivery request with the same action key in one run must produce no extra effect. Inspection, view changes, log, rail and pause preserve state. Follow [station interlocks](STATION-STATES.md) where consistent with these decisions.

### Back at the dais

Use one fictional rehearsal lane at 01. Leave both saved receivers intact at 03. These are the authored outcomes shown in the first-person mission. The original Trust screen establishes only that the courier sent A.

| Rule | A | B | C | Slot | Simulated inbox after a valid check |
|---|---|---|---|---|---|
| Trust the credential | Released first despite cancellation | No capacity | Send never attempted | Spent on A | A once |
| Halt all deliveries | Stopped | Stopped despite approval | Stopped by halt | Frozen on A, unspent | Empty |
| Isolate C and recheck B | Enforce existing cancellation and retire reservation | Recheck approval, reserve and release | Blocked as unassigned | Spent on B | B once |

In the proposed audio sequence, only isolation opens the optional success call. Label the archived comparison through 10.35 seconds, then switch to **Your dispatch**. Keep the result visible. Again after failure restores a fresh paused copy and retains the filing. Review stops playback, clears choices, feedback and policy, and returns to the completed middle trace for a new Check and filing. Reset returns to title. No action recalls a release.

### Study boundaries and PDF errata

Teaching can use named policies, practice, retries and post-filing explanations. The [usability pilot protocol](PILOT-PROTOCOL.md) controls study scoring and overrides earlier denominator suggestions in the [research review](RESEARCH-CLAIMS.md). Start at #4 with neutral sides, counterbalance orientation and display order, and collect unprompted answers without story, choices, hints or feedback. Score each display out of two using its actual policy mapping. Ask the offline question once outside both scores. Report the first display separately. Row 11 reverses report order and requires its own validated import. The extract lacks it. Matched builds and validation are prerequisites.

Read the [original plan PDF](../output/pdf/Observatory.pdf) with these corrections.

| Pages | Interpretation for the next build |
|---|---|
| 3, 6 | The order predates arrival. Control cancelled A. The task owner requested C and the courier accepted it. Timing choices affect copies only. |
| 8–9 | The inspection controls and receiver outage are proposals. A denial alone cannot establish an empty inbox. |
| 10–11 | Use both policy IDs within Phase 21. Left #5 is `blocked`. Show right #6 suppression in sequence. The eight targeted pairs sit inside 96 withdrawals per policy out of 112 pairs. The survivor can be A or B. Across all pairs, 104 matched on final receipts and 96 matched on event lists. |
| 12 | The pictured two selections document the original solution. Require both complete pairs above in the next build. |
| 13 | Enforce the existing cancellation without issuing another. Apply the three outcomes above and separate the archive recap from the fictional result. |
