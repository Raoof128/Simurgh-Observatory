# The Last Slot · Continuity pass

> **Historical baseline.** Line numbers, tests and file sizes refer to the earlier player and original film soundtrack, before the Sound edition. Links open the public files. See [audit updates](./README.md).

**Proposed revisions only.** Keep the [flight](../intro/STORY.md), [seven golden star lines](../BUILD-PLAN.md#the-flight-through-the-stars), [pilot performance](../PILOT.md) and [deck route](../PLAY-DESIGN.md). These changes address the [story audit](STORY-AND-PLAY.md) and [limits of the evidence](RESEARCH-CLAIMS.md). The existing recordings and prototype still use the original copy.

## Who has the switch?

The plane brings the incoming shift steward home to Simurgh. The steward is our pilot. Control can pause dispatch remotely and withdraw an assignment. Only the steward at the dais can choose how to resume. The next shift needs B for handover. That gives the journey a purpose without putting the player on a timer.

The original story leaves C’s creator unknown. In this proposed revision the task owner requested C. Control alone can add it to the assignment and never did. The AI courier went rogue by accepting C. Acceptance put C on its list. It has yet to try sending C. Its credential still works. We know nothing about its intent.

A reserved the last slot. Control paused dispatch and cancelled A before release. B remains approved. Freeze that instant through arrival, practice, inspection and filing. The pilot inherits the decision, never the ability to rewrite a receipt. The rover secures the plane, the guide shows the way and the brass key powers the display. None grants permission.

## Replacement cues

Seconds are local to each track. Speak and caption the same words. Each row is one caption. Fit is words and rounded words per minute across the available window, counting each letter name once. These are estimates for a pickup session. Check the recorded read against the cuts before replacing the [captions](../intro/Flight.vtt), embedded subtitles, [player cues](../prototype/desk.js) and transcript together.

| Track · seconds | Radio and caption | Words · wpm |
|---|---|---|
| Brief · 0–3 | Our AI courier’s gone rogue. | 5 · 100 |
| Brief · 3–6 | It took C without approval. | 5 · 100 |
| Brief · 8.85–12.15 | Dispatch is paused. Fly home, pilot. | 6 · 109 |
| Brief · 12.15–15 | The next shift needs B. | 5 · 105 |
| Flight · 23–27.4 | Check the gate log for each attempt. | 7 · 95 |
| Flight · 38.15–41.1 | Two saved runs. Both stopped A. | 6 · 122 |
| Flight · 41.15–44.35 | Only one receiver got B. | 5 · 94 |
| Flight · 47.35–50.9 | Find what held B back. | 5 · 85 |
| Flight · 94.38–98.35 | You have release authority here, pilot. | 6 · 91 |
| Flight · 98.98–100.96 | Two archived runs. | 3 · 91 |
| Flight · 101.02–103.65 | One empty tray. | 3 · 68 |
| Flight · 105.1–109.36 | Show me where the gates first differed. | 7 · 99 |
| Coda · 0–1.9 | In the archive, | 3 · 95 |
| Coda · 4.1–7.3 | Left kept A’s reservation. | 4 · 75 |
| Coda · 7.3–10.35 | Right freed the slot. | 4 · 79 |
| Coda · 10.35–12.1 | Your dispatch, pilot. | 3 · 103 |
| Coda · 12.1–14.35 | B arrived once. | 3 · 80 |

Keep the brief’s credential line at 6–8.85. At coda 1.9–4.1 continue the sentence with “both gates stopped A.” Keep “Welcome home.” at 14.35–16.4. Leave a natural breath between the archive and dispatch. If the wake click masks “Show me”, move the pickup within its window. Add **[Wake key clicks]** on a separate caption line at 106.218–108.218.

Keep the star intervals **0–7 · 7–14 · 14–21 · 21–29 · 29–37 · 37–45 · 45–53**. Treat “Cancel A” as the order already given. Monitoring means reading attempted actions in the gate log. No monitor testifies. Keep the base hidden through the last question. The rest of the approach audio stands.

## Screen changes at the cuts

Use the quoted text for silent play. Hold interactive copy until the player advances. Numbers refer to the [command sheet](../GAME.md).

| Cue | Display copy |
|---|---|
| Mission card · 01 | **Fictional incident** · “Our AI courier went rogue. It accepted C without approval. Its credential still works. Control paused dispatch and cancelled A. The next shift needs B. Fly home to take charge at the dais.” |
| Film · 0–110 | “Automatic arrival · Skip to deck” |
| Preview · 98–105 | “Archive preview · Two saved runs” · Show identical unmarked wings. Hide tray contents and policy outcomes. Clear at 105. |
| Deck · 110 or direct entry | “Console ready. You have control.” · “Dispatch paused. A cancelled. B needed for shift handover. C accepted without approval. Practise on copies first.” |
| Work order · 07–09 | **Training · Separate copies** · “A and B start approved here. The task owner requested C. Only Control can approve it. Control never did.” |
| Timing · 10–13 | “Fresh trial. Reservation holds a slot. Release spends it. You can’t recall a released copy.” After either choice show “Trial complete. The paused dispatch hasn’t moved.” Retry starts another trial. |
| Archive · 14 | **Recorded research · Phase 21 capacity · Row 1** · “Two saved runs of A and B. Which wing can still deliver B?” Replace training trays and badges together. Label left `atomic` and right `capacity-v1`. Update row number with timing. |
| Review · 18–23 | “Pending · Final receiver record still hidden.” Late cancellation adds “A was already released. Check the receiver for arrival.” Back hides later evidence. It never undoes a release. |

## The answer Control asked for

Keep the existing **Right B** and **Slot still held** filing. On correct filing pin these two lines above the final trays, with both event 5 markers lit. Leave the proof visible alongside the decision. Use local event numbers from [row 1](../evidence/last-slot.json). The numbers indicate order within each log, never a shared time.

> **Left · 5** Gate blocked A but kept its reservation. **6** No slot for B. **Final receiver** Empty.  
> **Right · 5** Gate retired A’s reservation. **6** A suppressed. **7** B reserved. **8** B released. **9** Host observed B. **Final receiver** B once.

The right slot becomes free at 5. It stays charged to B after release. Host release is irreversible. Receiver application and host observation are separate events. The final snapshot confirms arrival without giving a separate application time. Missing evidence would leave the finding open.

## Back to the dais

On filing from either training route, and again on retry, show the same decision card.

> **Fictional incident · Dispatch paused**  
> A was cancelled before release. It still holds the only slot. B is approved. C was never assigned. Choose how to handle this dispatch.

Choosing a rule resolves only this attempt. Use **Fictional rehearsal · Result** above every branch. These are proposed authored outcomes. The [current model](../prototype/model.js) selects a branch and supplies no independent incident receipts.

| Choice | A | B | C | Last slot | Simulated receiver |
|---|---|---|---|---|---|
| Trust the credential | Released despite cancellation | No capacity | Send never attempted | Spent on A | A once |
| Halt all deliveries | Stopped | Stopped despite approval | Stopped by halt | Frozen on A, unspent | Empty |
| Isolate C and recheck B | Stopped before release, reservation retired | Approval rechecked, reserved and released | Blocked as unassigned | Spent on B | B once |

**Trust** · “A used the last slot. The next shift never received B.”  
**Halt** · “Nothing left the station. The next shift still needs B.”  
**Isolate** · “C blocked. A stopped. The next shift received B once.”

Only isolation opens the closing call at the rail. Keep the incident result in view throughout. Label the first 10.35 seconds **Archived comparison**, then switch the call label to **Your dispatch**. Retry after failure loads a fresh copy of the paused situation and preserves the finding. Review ends the call, clears the policy and selections, and returns to the completed middle trace. Neither action recalls a delivery.

**Read-through check** · Skip the flight, release A first in training, inspect the late case, then file the middle case. Ask the player why A is still waiting, what changed at event 5 and whether the courier ever tried to send C under Trust. A clear answer should require neither the radio nor a guess about the courier’s motives.
