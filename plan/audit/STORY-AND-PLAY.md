# The Last Slot · Story and play audit

> **Historical baseline.** Line numbers, tests and file sizes refer to the earlier player and original film soundtrack, before the Sound edition. Links open the public files. See [audit updates](./README.md).

**Keep the investigation. Clarify which run the pilot can change.** The pilot can release A, see it arrive on both wings, and later find A waiting to be stopped. That reads as a recall. The fix belongs at the transition back from the archive.

This review covers the [42 commands](../GAME.md), [script](../intro/STORY.md), [flight choreography](../PILOT.md), [play design](../PLAY-DESIGN.md), media and local storyboard. References below use D for [desk.js](../prototype/desk.js) and M for [model.js](../prototype/model.js). P0 affects the central claim, P1 affects comprehension or access, P2 improves presentation. Dialogue below is proposed copy.

## Three corrections before production

1. **P0 · Give the incident its own clock.** Control knows the outcomes of two archived runs. The pilot needs to diagnose the difference and choose a rule for a separate, paused dispatch. Establish why the pilot comes to the dais and who needs B. Try “I’ve paused dispatch. The next shift needs B. You have the release controls at the console.” On both routes back from training say “Training complete. Resume the paused case. C was never assigned. A was cancelled before release and still holds the slot. B is approved.” [Build plan, lines 84–91](../BUILD-PLAN.md) calls for withdrawal again. Honour the existing cancellation once. Keep every previous receipt attached to its run.
2. **P0 · Separate suspicion from evidence.** The courier took C outside its assignment. Its motive is unknown. The [extract](../evidence/last-slot.json) covers scripted cancellation of A and delivery of B. It supplies neither a rogue agent nor two monitor reports. At 38–45 seconds replace “Both monitors reported a stop. Then the second report went missing” with “In two saved runs, both gates stopped A. Only one receiver got B.” At 47–51 seconds try “Find what held B back.” This preserves the mystery without implying loss in transit. Match the new recording, captions and transcript if adopted.
3. **P1 · Let the pilot answer Control’s actual question.** “Where the two runs split” points to event 5. Filing asks for the consequence at left 6 and a receiver record. After filing, replay both event 5 decisions together. “Left blocked A but kept its slot. Right retired the reservation. That let B through.” Ask the player to explain this distinction unaided before treating the exercise as evidence of understanding.

## Flight and radio

Listened through all three decoded tracks and checked duration, integrated loudness and true peak with FFmpeg. All are stereo at 48 kHz. The voice stays consistent and A and B are distinguishable. The optional calls match the transcript and D 46–59.

| Asset | Duration | LUFS / dBTP | Check |
|---|---:|---:|---|
| [Briefing](../intro/Briefing.mp3) | 15.000 s | −25.3 / −6.1 | Five cue starts. Say what happens to C again on deck for silent play. |
| [Flight](../intro/Flight.mp4) | 110.000 s | −25.7 / −4.5 | 2,640 frames at 24 fps. All 27 embedded subtitle cues match [VTT](../intro/Flight.vtt) and D 8 to the millisecond. |
| [Coda](../intro/Coda.mp3) | 16.400 s | −25.3 / −6.5 | Seven cue starts. Label the left/right recap “Archived comparison” beside the current incident’s result. |

| Film clock | What works and what to verify |
|---|---|
| 0–21 s | The three sky beats introduce Simurgh, two reports and cancellation. Switch peaks at 0.744 and 2.266 s. “Control to pilot” accompanies the written title. Check speech over the turbine at 9 s on small speakers. |
| 21–53 s | Four beats cover monitoring, receipt, empty inbox and the question. Star text differs deliberately from radio. At 37–45 s two captions compete with a third sentence in the sky. Put all seven phrases beside the spoken text in a spoiler-free reading view. |
| 53–86 s | Brake, clamp and catch peaks at 66.627, 76.109 and 82.210 s match the cuts. The rover secures the craft. Mark this sequence as automatic so “Brake now” never sounds like a timed input. |
| 86–110 s | The guide leads and parks. Give it no authority to approve work. The planned labelled preview remains to be built. The wake click at 106.218 s falls under the last line. Caption the action in the reading view. On entry show “Console ready. You have control.” |

## Command trace and acceptance

| Commands | Evidence and next check |
|---|---|
| 01–06 · Radio, start, pause, CC, mute, skip | D 30–65, 221–254. **P1** Pausing radio erases its caption. Hold the line until resume or exit. A rejected play request can send the pilot to deck even during an intentional pause. Test immediate P, backgrounding, corrupt media and skip at each cut. Preserve paused state and offer recovery on late errors. |
| 07–10 · Use, pair, C, queue | D 165–179. Four scripted steps precede the first consequential choice, roughly 126–136 s from ignition on the [sample route](../BUILD-PLAN.md). Keep Skip prominent. Replace “outlast permission” for C with “The credential works. C was never assigned.” Show A and B once per wing, C on ordinary only. |
| 11–14 · Withdraw, release, retry, archive | D 180–191, M 141–149. Withdrawing first allows A on ordinary only. Releasing first allows both. Retry starts a fresh trial. Verify both paths explicitly retire the training labels and receipts before loading the archive. |
| 15–17 · Left, right, unsure | D 98–120, 188–192, M 150–156. **P2** Keep and Recover hint at the answer. The guess is stored but never discussed. Teach “Reserving holds the slot. Releasing spends it.” Compare the guess with the outcome or acknowledge uncertainty. |
| 18–23, 42 · Step, back, timing, check, return | M 14–40, 153–162. Early takes four steps to B/B, middle five to empty/B, late two to A/A. Left ends first in the middle. Explain “Pending” as final snapshot withheld. Late observation at 6 precedes exposure at 7. Back hides later records. Return resets middle to position zero. |
| 24–30 · Three receipts, three causes, file | D 139–150, M 108–115, 163–171. Only Right B plus Slot still held passes among 16 combinations including omissions. The evidence immediately above the choices makes this guided matching. Keep corrective hints and connect the answer to event 5. |
| 31–34 · Halt, trust, retry, isolate | D 194–208, M 172–184. **P0** The model selects authored endings. Trust reports A sent and leaves C and B unresolved. Show each job’s disposition and slot owner on every branch. Label unobserved effects unknown. Halt loses B. Retry preserves proof. Only isolation should block C, stop A, recover capacity and deliver B once. |
| 35–37 · Debrief, review, restart | D 204–224, M 170–181. Keep the result visible at the rail during the optional call. Review clears answer and policy at completed middle. Restart clears the attempt. Test both while the call plays. No coda should continue into a new case. |
| 38–41 · E, log, rail, Escape | D 152–155, 213–216, 255–291. E advances a sole prompt. Verify Tab and Enter for every deliberate choice. Leave mid-proof, visit the rail and return with both picks intact. Separate the readable transcript from the current spoiler link. |

## Access and verification limits

**P1** Rebuilding controls and moving focus to the heading on every step can lose place. Retain focus and scroll within each station. Announce changed evidence and failed filings once. Test with a screen reader, keyboard, touch, muted audio and 200% zoom. [CSS lines 86–107](../prototype/deck.css) remove transitions for reduced motion. Offer the planned direct deck and table paths. The [team’s viewport measurements](checks/viewports.json) place B 168 px too low on a 768 × 1024 tablet. Align stamps to the displayed image and keep the written receipt visible.

Re-ran [seven model tests](../prototype/model.test.cjs). All passed. Enumerating the 30 model commands from deck reached 353 distinct states. Every state had a path to success without reset. The shortest path took 17 actions. This checks the decision model only. Browser playback, assistive technology, physical devices and the future walkable scene require separate acceptance.
