# The Last Slot · Flight continuity decision

> **Historical baseline.** Line numbers, tests and file sizes refer to the earlier player and original film soundtrack, before the Sound edition. Links open the public files. See [audit updates](./README.md).

**Review complete. Hold recording and animation sign-off.** Keep the 110-second clock, seven star intervals and six contact sounds. Replace the attribution of cancellation, separate the docking permissions and carry one lit room through the transfer. The decisions below apply to the next edit. The media and player remain unchanged.

## What matches today

I probed [Flight.mp4](../intro/Flight.mp4) and both radio MP3s locally. The film has 2,640 H.264 frames at 24 fps, 1600 × 900, and 110 seconds each of picture and AAC audio. Briefing and Coda report 15.000 and 16.400 seconds on their own clocks. I extracted the embedded mov_text track as WebVTT and compared ordered start, end and text including line breaks with [Flight.vtt](../intro/Flight.vtt) and the [player array](../prototype/desk.js#L8). **All 27 cues match to the millisecond**, ending at 109.360. This checks the original words only. The [transcript](../intro/STORY.md) describes several intended movements that the cut elides.

I sampled the film at 71, 82, 88, 93 and 99 seconds for screen direction. The table below also uses the picture edit, audio edit, [recorded frame observations](SCENES-AND-SKY.md) and [prior mix and pose measurements](PILOT-AND-SOUND.md). A clean pose means the dissolve has finished. It cannot establish where a fingertip or jaw met a surface.

## Authority and recording sheet

Adopt the [shift steward story](CONTINUITY-PASS.md) with the changes below. In this proposal the task owner requested C. The baseline leaves its creator unknown. Only Control can add it to the assignment. The courier accepted it without approval. Acceptance alone supplies no evidence of a send attempt. Control paused dispatch and cancelled A before release. A still holds the slot and the next shift needs B. The pilot chooses a resumption rule at the dais after filing. The arrival, door clearance, key and **Use console** cannot release work. Keep these facts on persistent mission and deck cards for anyone skipping either recording. Practice runs use copies. The archive stays read-only.

Use the [proposed replacement sheet](CONTINUITY-PASS.md#replacement-cues) for the optional brief and success coda. In the film use these pickups. Times in the middle column come from delay plus trim duration in the existing graph. They include any recorded silence and fades. The outer caption windows leave little room to extend some readings.

| Film caption window | Current audio slot and meaning | Next radio and matching caption |
|---|---|---|
| 9–12.8 | 9.230–12.330 · agent sending now | “The courier had two reports to send.” |
| 16–19.5 | 16.230–19.100 · “You cancel A” | “Control cancelled A. We still need B.” |
| 23–27.4 | 23.230–26.580 · monitoring | “Check the gate log for each attempt.” |
| 38.15–41.1 | 38.280–40.857 · two monitors | “Two saved runs. Both stopped A.” |
| 41.15–44.35 | 41.230–43.789 · missing second report | “Only one receiver got B.” |
| 47.35–50.9 | 47.530–49.970 · investigate | “Find what held B back.” |
| 94.38–98.35 | 94.480–98.151 · wings hold records | “At the dais, you choose how to resume.” |
| 98.98–100.96 | 99.000–100.777 · one got B | “Two archived runs.” |
| 101.02–103.65 | 101.080–102.790 · other got nothing | “One empty tray.” |
| 105.1–109.36 | 105.230–108.568 · runs split | “Show me where the gates first differed.” |

The first two pickups replace lines retained by the previous pass. Keep the golden text as a replay of the original order, with **Earlier order · Dispatch now paused** visible from 7–21. Keep “Control to pilot”, the receiver line at 31 and the approach dialogue. At 94 avoid suggesting that arrival grants immediate release authority. At 98–105 the **Archive preview** may describe the puzzle in aggregate. Hide the losing side, contents, stamps and policy traces. Clear the preview at 105 before reaching. Wake lights the idle console at contact. This chooses one clear point over the conflicting instruction to clear paths again at 106.218.

**Fit check.** Counting whitespace-separated words and visible characters including spaces and punctuation, the 17 prior replacement rows span 68–122 words/min and 5.7–12.0 characters/s over caption windows. The proposed six words at 38.15 need about 140 words/min inside the existing 2.577-second edit. The new seven words at 16 need 146 inside 2.870 seconds. Read aloud with distinct letter names and keep breaths clear of adjacent clips. Recut the source trims around new takes. The earlier 122 estimate cannot certify a recorded fit. Keep the credential line at brief 6–8.85. In the success coda keep **Archived comparison** through “Right freed the slot”, breathe before 10.35, switch to **Your dispatch** at 10.35 and retain the fictional result through “Welcome home” at 14.35–16.4. Keep the coda optional and exclusive to successful isolation. Failure and archive playback get no victory call.

**Reading time.** The star renderer brings even the latest particles fully together by start + 2.53 and keeps them together until at least end − 1.98, using the worst case particle parameter 1. That leaves 2.49 seconds on each seven-second cue and 3.49 on each eight-second cue before frame rounding. For example, the 35 characters of the two-report sentence get about 14.1 characters/s of fully assembled time. Readability during assembly is uncertain. Hold that line through 12.8 in the next animation. Test all seven intervals (0, 7, 14, 21, 29, 37, 45, 53) alongside the captions, especially the different wording at 21–45. Keep text away from hands and offer the full order in the transcript.

The current sunrise cue asks for 30 characters in 1.53 seconds (19.6/s). Use “[Base at sunrise]” in the same window. Replace the plural switch cue at 0.2–2.6 with “[Click. Turbine rises.]” and make the second sound a glove catch. The [caption selector](../prototype/desk.js#L423) selects the first matching cue. A separate overlapping wake cue would disappear. Render one dialogue line with a reserved effects line, adding “[Wake key clicks]” only at 106.218–108.218. For single-cue exports split at those two boundaries and repeat the full dialogue without moving it. Avoid announcing the repeated speech three times. Listen for masking at 106.218 in mono and on a phone. Soften the click if needed. Regenerate MP3 timing arrays, film mix, subtitles, player data and transcript from the approved takes and rerun the parity check.

## One camera and one docking sequence

| Seconds | Current evidence | Next staging and condition |
|---|---|---|
| 0–53 | Right ignition pose at 0.625, grip at 2.292. Poses then hold. | Left wrist stays planted. Right index depresses the rightmost amber cap 3 mm to the 0.744 detent, releases and curls onto the upright by 2.266. Tighten the left thumb once at cancellation. Keep the station hidden through frame 1271. |
| 53–70 | Dawn fade starts at 53. Runway and wall overlap at 66. Left brake pose at 66.667. | Show the exterior dawn on the left cuff, correct the bank, centre the yoke, then reach left at 65.2 while the right hand holds. Load wheels before the inner left detent at 66.627. Show restraint compression, return, slowing lights and full stop before rover entry. |
| 70–76.47 | At 71 the iris is left, the pin right and the left glove already on the handle. The jaw blend runs 76.04–76.164. Clean pose 76.167. | Turn head then torso to port. Plant the left hand on a fixed brace. Align the rover on a fixed pin forward of the hatch. Seat jaws and retaining pin at 76.109. Change only **Clamp locked**. Preserve the cabin track’s impact at source time 68.109. Keep the shield shut. |
| 76.47–81.94 | Lamps change together. VTT confirmations start 76.47, 77.96, 79.84. Actual radio slots are 76.550–77.838, 78.010–79.568, 79.880–81.735. | Show **Bay sealed** before **Pressure equal** at 78.010. Gate exit on clamp, seal, pressure and completed clearance. Use 81.94 for **Door enabled**, allowing the whole caption to finish. The earlier estimate of 81.62 precedes the end of the edit. |
| 81.94–86 | Release pose at 81.958, click at 82.210. The handle changes length. Fade through black at 85.59–86.41. | Pre-position the right hand without depressing the catch. Allow 270 ms from enable to right-thumb detent. Show hinge travel and hiss as the gap opens. Aim for head clearance by 84.5, then extend and lock steps by 86. Release harness before standing. Transfer left glove from brace to sill. Test the timing with the rig. |
| 86–91 | At 88 one boot hangs above deployed stairs, iris right, guide right. | Only load locked steps. Plant each sole and sync each impact. Keep guide beyond the landing. Show the turn back toward the nose and settle at walking height. Hold for a blocked path. |
| 91–98 | Transition begins 90.75. Earth visible by 90.833 and fully exposed by 91.292. The guide at 93 fades out over 94.2–94.8. | Require pilot clear and clamp locked. Start shield travel no earlier than 91 and finish by 98. Keep the guide leading on the right, one optic visible. Sweep direct sunlight over the left sleeve as the opening reaches it. |
| 98–105 | Perch dissolve at 97.7–98.3. At 99 the guide is folded and key bright. | Land on the right perch, settle feet, then fold fins. Keep the key dim and reachable. Show identical preview wings. Clear at 105. |
| 105–110 | Wake dissolve starts 106.14, clean pose 106.292, return starts 107.92. Fade begins 109.50. | Lean or half-step without changing lens. Right index travels to the 106.218 detent and lifts. Recover by 109.5, lower hands and hold the same lit view through 110. Remove the fade. |

Follow the dependency order if timing slips. Hold a failed interlock with a visible reason, pause dependent sound and movement, and leave Skip available. For an overlong exit in rehearsal, take time from the 98–105 hold and retime the guide call, reveal, preview and captions together before locking the edit. Never advance a permission to save frames.

**Screen direction.** Port exit is a proposed layout. Looking left, forward projects screen right, consistent with the pin. Keep that pin and rover forward of the stair sweep. Keep the same circular passage screen left during descent by reblocking the stair view. Then turn right toward the nose until the gate iris reads left and the archive cradles right. Check this path from above with the canopy, jaws, boots, guide and rails extended. The cut does not establish the passage identity or clearances. Keep both policies available at both desks, atomic left and capacity-v1 right in the comparison.

**Window.** Test the [18° deck inclination](CAMERA-AND-ROUTE.md#can-the-pilot-see-earth) with the 1.6 m eye at (X,Z) = (0,0.8). The predicted central limb crosses the rail at 1.28 m and glass at 1.25 m. Check obstructions through both wings. Lock exposure and share the left Sun, limb, stars and occlusion across views. Turn toward the coast at the rail. Reserve enlarged planets for the labelled model.

## Acceptance before sign-off

1. Step through the six contacts at 30 and 60 fps with sound and muted. Require ≤1 frame error at each actual detent, grip or jaw seat. Verify every foot plant, syllable, caption wrap and indicator separately. Test small portrait captions and 200% zoom. No recorded pickup, human reading test, rig or sightline test was performed here.
2. Compare natural end, direct deck, skip around every contact, failed playback and reduced motion. Require the same standing mark, aim, open shield, parked guide, idle lit console, lowered hands, free pointer, visible **Use console**, paused dispatch and zero mission actions. Empty props carry no verified receiver result. Keep the guide parked after Use. The [fixed-view player](../prototype/desk.js#L288-L296) switches 28 → 27 → 21 and brings back a flying guide.
3. Pause and hide the tab on each side of a cue. Resume once without replaying past effects. The [28 skip samples](checks/skips.json) cover HUD agreement only. The [startup pause trials](checks/pause.json) recorded eight unintended skips in twelve. Distinguish intentional interruption from playback failure before declaring the transfer reliable.
4. On filing, show both local event 5 decisions together. Left blocked A and retained the slot, so B failed at 6. Right retired the reservation at 5, suppressed A at 6, reserved B at 7, released it at 8 and observed it at 9. The final receiver confirms B once. Give the fictional choice its own source label before the coda. The proposal supplies authored consequences and no independent receiver test.
