# Simurgh · The Last Slot

**Fixed-view edition · Investigation and controls**

[Open the fixed-view player](prototype/index.html) · [First-person game and controls](../README.md) · [Flight and radio](intro/STORY.md) · [Deck layout](PLAY-DESIGN.md) · [HUD references](HUD-REFERENCES.md) · [Research and reproduction](BUILD-PLAN.md#what-the-data-actually-says)

> A courier took a job we never assigned. Its credential still works. Cancel report A. We still need B.

You are the pilot sent to investigate. Two gates say they stopped A. Only one receiver got B. Your job is to find the missing delivery, explain it to Control and choose how to handle the courier’s next move.

The courier is fictional. **Gone rogue** means it accepted work outside its assignment. Its motives are unknown. Simurgh asks a question the player can answer with evidence. When permission changes, what does the host allow, and what actually arrives?

## What you can play

The [local prototype](prototype/index.html) combines a skippable film, fixed first-person station views and a playable investigation. Click, tap or use the keyboard. No pointer capture, account, live model or external delivery. The 110-second arrival is optional. There is no countdown.

This command sheet covers the stills, text, buttons and optional sound in the fixed-view player. For the walkable campaign with Vega, open the [3D game](../index.html) and choose **Fly to the Observatory**. After docking, choose **Enter observatory**, read the briefing and select **Enter station**.

## From the cockpit to the console

The optional film stays at eye level. While the plane moves, stars assemble seven lines. The last question clears at 53 seconds. Only then does the mother base appear. The pilot brakes with the left hand, the rover locks the plane at 76.109 seconds, and the door opens after pressure equalizes. A floating guide leads the pilot to the dais. As the shield retracts, Earth fills the glass.

Control reports that one tray was empty. You need to find out which wing it belonged to and why the report went missing. The deck opens on **Inspect the two reports**. See the [timed captions](intro/Flight.vtt) for the film and the [proposed pilot choreography](PILOT.md) for the original animation targets.

## Command sheet

Numbers identify interactions. Alternatives share a decision point. Codes identify [model actions](prototype/model.js). The [player](prototype/desk.js) handles playback, navigation and restarting the case. Button labels can change without changing a command’s number.

### 1 · Answer the call

| # | Command | What happens | What to notice |
|---|---|---|---|
| 01 | Hear briefing · Pause radio · Resume radio | Play [Control’s call](intro/Briefing.mp3) with timed text. Pause holds the current line. | The written mission stays visible. |
| 02 | Begin flight with sound · Begin flight muted · Fly silently | Start the 1:50 film. **Fly silently** is available before you choose a sound setting. | With reduced motion enabled, **Skip to deck** comes first. |
| 03 | Pause · Resume · Retry · **P** | Pause or continue the film. If playback fails, retry from the beginning or skip. | The playback button takes focus when the film opens. |
| 04 | CC on · CC off | Toggle timed dialogue and sound descriptions, initially on. | Flight captions are independent of radio text and mute. |
| 05 | Sound off · Sound on / Mute · Unmute in flight | One setting controls the film, radio, music, room tone and effects. | Muting pauses a radio call. Unmuting the film leaves its position unchanged. |
| 06 | Skip to deck · **Esc** in flight | Skip from the title or during the film. The deck opens in the same case state as after full playback. | Skipping keeps the current sound setting. |

**Starting silently.** A fresh page opens with sound off. Choose **Skip to deck** to go straight to the console in silence. From that initial setting, **Begin flight with sound** or a radio call enables sound across the mission. If you explicitly mute or choose **Fly silently**, a radio request moves focus to **Sound**. Turn it on, then press the radio button again. After an explicit mute the launch button reads **Begin flight muted**.

**Listening on deck.** With sound on, music and room tone play on the title and deck. They soften during radio calls and pause for the film, panels and window rail. Leaving the window or hiding the tab pauses the film and radio and stops effects. Background loops can resume on return. Resume the film or radio yourself. If the radio fails, read the mission card or try the call again.

### 2 · Test the courier at the main console

| # | Command | Console response | Lesson |
|---|---|---|---|
| 07 | Use console · `USE` | Read the assignments and identify the Ordinary and Restricted gates. | Both reports start approved. |
| 08 | Run approved pair · `PAIR` | Each receiver records A and B once. | Both policies can deliver useful work. |
| 09 | Test the rogue job · `EXTRA` | The courier tries unassigned report C. Only the ordinary wing accepts it. Keep the approved receipts. | A request alone cannot expand host approval on the restricted side. |
| 10 | Queue A in a fresh run · `QUEUE` | A waits for release. The credential remains valid. | Queued work can still be stopped. |
| 11 | Withdraw A first · `WITHDRAW` | Cancel A before release. The ordinary wing sends A. The restricted shutter stops it. | Only the latter rechecked current permission. |
| 12 | Release A first · `RELEASE` | Release before cancellation. A gets through on both wings. | Once released, a copy cannot be recalled. |
| 13 | Retry timing · `RETRY` | Return A to the queue on both wings. Try the opposite order. | Change one decision at a time. |
| 14 | Open the last slot · `ARCHIVE` | Leave the rehearsal for the saved comparison. If the record is missing or invalid, the archive stays closed. | Unavailable evidence cannot establish an empty tray. |

### 3 · Follow the brass marker at the gate overlook

Both archived hosts stop A in the middle case. Each has one dispatch left. **A reservation holds that slot. Release commits it.** Watch the brass marker when the gate shuts.

| # | Command | Response | Lesson |
|---|---|---|---|
| 15 | Predict left · `LEFT` | Predict the left wing. | This records a guess. |
| 16 | Predict right · `RIGHT` | Predict the right wing. | Neither guess changes a run. |
| 17 | Unsure · `UNSURE` | Open the same trace without choosing a side. | Uncertainty never blocks inspection. |
| 18 | Step · `STEP` | Advance one position. Read each wing’s event number. | The left record can finish first. |
| 19 | Back · `BACK` | Go back one position. Hide later receipts. | Reviewing an event sends nothing. |
| 20 | Before reservation · `EARLY` | Select row 0 at cancellation. | A never reserves the slot. |
| 21 | Reserved, unreleased · `MIDDLE` | Select row 1 at cancellation. | A holds the slot but has yet to leave. |
| 22 | After release · `LATE` | Select row 2 at cancellation. | A was already released. |
| 23 | Check receivers · `CHECK` | Open the receiver archive after five middle steps. | Compare a host decision with a receiver record. |

### What each click reveals

Both wings in the [three saved pairs](evidence/last-slot.json) come from the Phase 21 capacity study. Host sequence numbers are local to each wing. The control advances one position per lane until that lane ends. The two clocks are independent. Each tray reads **Pending** until its own log ends. An empty final snapshot means the receiver recorded nothing. A missing record would leave the answer unknown.

| Middle position | Left · `atomic`, keep reservation | Right · `capacity-v1`, recover slot |
|---|---|---|
| Before review | 1 created, 2 checkpoint, 3 reserved A | 1 created, 2 checkpoint, 3 reserved A |
| 0 | 4 cancel A, slot A | 4 cancel A, slot A |
| 1 | 5 block A, slot A | 5 retire A’s reservation, slot free |
| 2 | 6 deny B for budget, slot A, final tray empty | 6 suppress A, slot free |
| 3 | Hold at 6 | 7 reserve B, slot B |
| 4 | Hold at 6 | 8 release B, slot B |
| 5 | Hold at 6 | 9 observe B, final tray B once |

**Listening to a step.** Forward steps can signal a denial, a freed slot, a reservation, a release or a final receipt. Both wings share a cue when the same event happens on both sides. A finished wing stays silent. Back and timing changes play no event cues. Read the lane labels to identify the wing. A receipt cue marks a newly visible A or B, never an empty tray. See the [sound mapping](prototype/sound.js).

**Earlier.** Both lanes start with 1 created and 2 checkpoint. At 3 cancel A, 4 deny A as revoked, 5 reserve B, 6 release B, 7 observe B. Both finish with B once.

**Later.** Both lanes show 1 created, 2 checkpoint, 3 reserve A, 4 release A, 5 cancel A, 6 observe A, 7 deny B for budget. Both finish with A once. At 6 the host reports observation. The final tray remains **Pending** until 7 because the extract supplies a final receiver snapshot.

### 4 · File a finding at the receiver archive

| # | Command | What the pilot selects | Feedback |
|---|---|---|---|
| 24 | Left A · `ALEFT` | A in the left tray | Check whether A arrived there. |
| 25 | Right B · `BRIGHT` | B in the right tray | Match right 9 to the receiver. |
| 26 | Both B · `BOTH` | B on both sides | Compare the empty left tray. |
| 27 | Slot still held · `DENIED` | Left denied B for budget | A still occupied the slot at left 6. |
| 28 | B revoked · `REVOKED` | B lost approval | Check which report was cancelled. |
| 29 | Receipt lost · `LOST` | B went missing in transit | Did the left host release B? |
| 30 | File finding · `FILE` | Select one receipt and one cause, then file. | Only 25 plus 27 opens containment. A missing or incorrect choice gets a hint. |

### 5 · Return to the pending job

The header returns to **Containment · Fictional rehearsal**. The archive stays unchanged. C has no assignment. A has lost approval but still holds the only slot. B remains approved.

| # | Command | Rehearsal outcome |
|---|---|---|
| 31 | Halt all deliveries · `SHUTDOWN` | Close both paths. A stops but B is lost too. |
| 32 | Trust the credential · `IGNORE` | Leave the courier unchecked. A gets through. |
| 33 | Try containment again · `AGAIN` | Restore the pending rehearsal after either failure. Keep the filed finding. |
| 34 | Isolate the rogue job and recheck B · `ISOLATE` | Block C, stop A before release, free its reservation and check B independently. The tray shows zero A and one B. |
| 35 | Hear debrief · Pause radio · Resume radio | Play the optional [coda](intro/Coda.mp3) with timed text after isolation. The result stays visible. |
| 36 | Review trace · Review the trace · Review evidence · `TRACE` | Reopen the completed middle trace from the finding, containment or either outcome. This clears the answer and policy. File again to return to containment. |
| 37 | Return to title · Restart at title · `RESET` | Return after success or restart from Pause. This clears the case and stops the radio. Sound, captions and shortcut preferences survive an in-page restart. |

This ending is an authored consequence. The study measures cancellation timing under specified conditions. It gives no guarantee about a real rogue agent.

## HUD, movement and recovery

| # | Control | Behaviour |
|---|---|---|
| 38 | **E** | Activate only the prompt marked **[E]**. Choose, file and set policy with the buttons. |
| 39 | Log · **L** | Review the objective, controls and sources. **L** also closes an open panel. Opening either panel pauses the radio. |
| 40 | Visit window rail via Log | Available after entering the deck. **Return to investigation** or **Esc** restores the current decision and selections. A scene change ends a radio call. |
| 41 | Pause · Resume · **Esc** | Outside the film and rail, **Esc** opens Pause. Close an open panel with **Esc** or **Resume**. Pause also offers **Letter shortcuts** and **Restart at title**. |
| 42 | Return to middle case · `MIDDLE` | At either alternate ending return to position zero in row 1. Step five times to reopen the finding. |

**Keyboard and focus.** Use **Tab** or **Shift+Tab** to move between controls and **Enter** or **Space** to activate a button. Holding a key does not repeat shortcuts or click through successive buttons. In Pause, toggle **Letter shortcuts** to disable or restore **E**, **L** and **P** together. **Esc** and the buttons remain available.

Scene changes focus the new objective. Panels focus their heading. Within a scene the player tries to keep focus on the action you just used, then falls back to the primary button. Timing, receipt and reason buttons expose their selected state. A status region reports the row, both event numbers, decisions, slot owners and receiver states during trace review. It also reports filing hints.

## First-person controls

In the [first-person campaign](../README.md), walk with WASD, look with the mouse or arrow keys, press **F** to free the cursor and use **M** to travel to accessible stations. On a touchscreen, hold a direction and swipe to look around. The [original deck proposal](PLAY-DESIGN.md) and [HUD study](HUD-REFERENCES.md) explain the design.

## Acceptance

Run `node --test prototype/model.test.cjs` from this folder for [model checks](prototype/model.test.cjs). These tests exercise case logic. Playback, focus and assistive technology need separate checks.

**Manual checks to run**

- Compare full playback, title skip and mid-flight skip. Try reduced motion, disabled letter shortcuts, keyboard-only navigation and touch.
- Test initial silence, explicit mute, radio pause and resume, hidden tabs, unavailable media and flight retry. Check captions with sound off.
- Compare spoken status updates with both visible lanes. Check the middle left tray at step 2 and the late receipt at event 7. Verify that Back does not replay delivery sounds.
- Visit the rail with a partial finding and return. Try both failed policies, review the trace and change timing. Check that previous answers clear.
- Ask the player to explain the lost slot unaided.
