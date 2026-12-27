# Three computers and two receivers

> **Historical baseline.** Line numbers, tests and file sizes refer to the earlier player and original film soundtrack, before the Sound edition. Links open the public files. See [audit updates](./README.md).

**Design proposal for the walkable deck.** The [commands](../GAME.md), [state model](../prototype/model.js) and [six saved lanes](../evidence/last-slot.json) define the outcomes. The faces, interlocks and recovery prompts below are proposed additions to the [hub audit](HUB-AND-ASSETS.md). The [register](ASSET-REGISTER.csv) tracks fabrication.

Keep the same reading order at all three desks. Put the source and experiment above two equal columns, then the current decision, then the available controls. Keep left and right fixed even when viewed from behind the dais. Use a blank plate with live text for every missing pose. Never reuse a painted outcome behind a changed label.

## 01 · Main console

**Face** · Work order above the paired switches. Show assignment separately from current approval and credential validity. The guide stays parked and the wake key stays lit. Label the simulation wings **Ordinary** and **Restricted**. Park the archive markers out of sight.

| Input | Hardware and screen after the press | Next enabled input |
|---|---|---|
| Full arrival or skip | Powered, no case, both bays clear. No work issued | 07 Use |
| 07 Use | Raise the work order. A and B approved, C unassigned | 08 Run pair |
| 08 Run pair | Return the switch to centre. Seat A and B once per bank | 09 Test C |
| 09 Test C | Left passes C, right stops C upstream. Keep both A and B pairs | 10 Queue |
| 10 Queue or 13 Retry | Clear both banks and prior decisions. Stage A before each iris. Credential valid, B approved | 11 Withdraw or 12 Release |
| 11 Withdraw first | Pull the approval tab. Left delivers A once, right blocks A with no receipt | 13 Retry or 14 Open archive |
| 12 Release first | Move both carriers through, then withdraw approval. Both show A once | 13 Retry or 14 Open archive |
| 14 Open archive | Cover the rehearsal controls. Replace source, policy names, markers and trays in one update. Point to 02 | 15–17 at 02 |

**Gap** · The [storyboard](../prototype/desk.js) describes C passing the left gate without a separate arrival record. Show **C passed** on the host strip. Leave the third socket unstamped unless the rehearsal explicitly authors an observation. Keep 11 and 12 mutually exclusive until Retry.

## 02 · Gate overlook

**Face** · Put **Recorded research** and the row over two policy plates. Left is Phase 20, keep reservation. Right is Phase 21, recover slot. Each plate shows local event number, action, reason when supplied, brass marker and receiver status. Distinguish reserved from committed with lettering even when the marker stays on the same report.

Start at middle cancellation with both markers on A. Ask which wing can deliver B. Enable only 15 Left, 16 Right and 17 Unsure. Each unlocks the wheel without moving it. Never grade the prediction as a finding.

| Selector | Detents from cancellation through each lane’s end | Receiver reveal |
|---|---|---|
| 20 Before reservation | Both cancel at 3 with free slots, deny A at 4, reserve B at 5, commit B at 6 | Both B once at 7 |
| 21 Reserved, unreleased | Left cancels at 4, blocks A at 5, denies B at 6 while still holding A. Right cancels at 4, frees at 5, suppresses A at 6, reserves B at 7, commits B at 8 | Left Empty at 6 and held there. Right B once at 9 |
| 22 After release | Both cancel at 5 with A already committed. At 6 print **Host observed A** while both trays still read **Pending** | Both A once at 7 when B is denied |

18 Step moves each unfinished lane one event. A held lane emits no new cue. 19 Back recomputes both lanes from the shared wheel position, clamping each to its own end. Remove a stamp or Empty label when its lane leaves the end. Lock Back at cancellation and Step at the last detent. Selecting any timing resets to its cancellation and clears predictions and answers. Label a repeated selection **Restart timing**.

Enable 23 Check only at the complete middle pair after five steps. Otherwise show steps remaining or offer 42 Return to middle at either alternate end. That returns to cancellation, with five steps still required. Check opens the finding at 03 without advancing a lane.

## 03 · Receiver archive

**Face** · Align each physical bank with its own receiver column. Under each, place the host event and a source drawer. At middle completion compare left 6, budget denied, with right 9, B observed. Show the [extract](../evidence/last-slot.json) row, phase and field. Match events by `seq`. The supplied `received` and `arrivals` arrays have no receipt IDs.

| Receiver state | Bank, display and interlock |
|---|---|
| Idle | Bare sockets, **No run**. Hide all archive answers |
| Saved lane unfinished | Cover sockets, **Pending**. Suppress final fields in the drawer, accessible text, miniature and sounds |
| Complete with valid empty arrays | Uncover bare sockets, **Empty · 0 received**. No arrival sound |
| Complete with matching insertion | Seat the named report once, show its count. Only a forward reveal may sound |
| Missing, truncated or conflicting evidence | Cover affected bank, **Unknown**. Name the unavailable field, allow retry of the same source and retain valid evidence. Lock Check and File until verified |

**Gap** · The model uses a fixed projection. Validate the expected lane ends above and the paired arrays before enabling evidence actions. A short log cannot establish a new end. An invalid position must never silently display the model’s default middle pair as verified evidence.

Use two independent selector strips, 24–26 for delivery and 27–29 for cause. Keep the seal raised until both have a selection. Name the missing choice beside it. On 30 File, only **Right B** plus **Slot still held** latches the seal. Otherwise keep both selections, point to the relevant tray or left event 6 and clear the clue on edit. A successful filing freezes the archive and directs the player to 01.

## Return to 01 · Containment · Simulation

**Gap** · The storyboard calls this 04 and shares a closed-gate image across failures. Reuse 01 with one clearly labelled rehearsal path. Leave the two saved receivers at 03 unchanged. Cover the second rehearsal column and keep the result separate from the research comparison.

| Input | Response |
|---|---|
| Filed or 33 Again after failure | Restore C unassigned, A cancelled but holding the slot, B approved. Retain the finding. Enable 31, 32 and 34 |
| 31 Halt | Close the path. A stopped, B undelivered. Offer Again or Review |
| 32 Trust | Show A passing the iris. Mark B **Outcome unspecified** until authored. Offer Again or Review |
| 34 Isolate | Block C, stop A, free the marker, recheck B and show the simulated result **A 0 · B 1**. Lock policy controls and offer 35 at the window |
| 35 Debrief | Play or pause the coda with the result visible. Keep silent review and restart available |
| 36 Review | From the finding, pending rehearsal or either ending, clear answers, feedback and policy. Return to completed middle review at 02. Require Check and filing again |
| 37 Reset | Stop cues, clear the attempt and return to title. Next arrival starts idle |

## Shared interlocks

For every unavailable input, leave hardware still and show the next prerequisite and station. An early visit never unlocks a desk. 38 Use requires a marked action within 2 m and clear sight. Offer explicit choices and the equivalent [station list](../PLAY-DESIGN.md) without aim. Route one press through one transition. Ignore held repeats and stale animation callbacks.

39 Log, 40 Rail and 41 Pause preserve selections and wheel position. Restore focus on return. Changing timing after filing requires **Review** first. If a mesh, sound or WebGL fails, keep the same state in the HTML table. Verify by rewinding middle 9 to 8, switching views at late 6 and retrying both failures. No later receipt may survive rewind, and no rehearsal may alter the saved pair.
