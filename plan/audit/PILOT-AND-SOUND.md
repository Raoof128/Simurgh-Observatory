# The Last Slot · Pilot, machines and sound

> **Historical baseline.** Line numbers, tests and file sizes refer to the earlier player and original film soundtrack, before the Sound edition. Links open the public files. See [audit updates](./README.md).

**Keep the six sound cues as timing anchors. Animate the mechanism that earns each sound.** The most important cut to replace is the rover latch. The strongest local impact is already in the soundtrack while two positions of the jaws remain visible. The lights immediately imply that everything is ready, several seconds before Control releases the door.

This is a review of the [110-second cut](../intro/Flight.mp4), [performance specification](../PILOT.md), [transcript](../intro/STORY.md) and [proposed deck](../PLAY-DESIGN.md). The film demonstrates timing through recorded poses. Its frames cannot establish physical clearance, hand pressure or foot stability. All proposed changes below concern the fictional stage machinery.

## Six contacts measured against the cut

Times are seconds from ignition, with frame zero at 0 s. Audio times are local sample peaks in the decoded mix. A clean pose is the first frame matching the destination picture after a cut or dissolve. A positive offset means the clean picture appears after the audio peak. A held pose may start before a deliberate click. These offsets measure staging, not sound-device latency.

| Contact | Audio peak | First clean pose at 24 fps | What the player sees and the change to make |
|---|---:|---:|---|
| Right ignition | 0.744 | 15 · 0.625, −119 ms | The finger is already in place. Show the last 3 mm of cap travel to the detent, then spring return. Hold the left wrist on the yoke. Keep the turbine rising at 0.800. |
| Right grip | 2.266 | 55 · 2.292, +26 ms | Frame 54 still has the hand open. Land the palm, curl fingers around the upright and close the thumb. Identify the second sound as a grip catch or soften it to glove leather. A second switch press would confuse the action. |
| Left brake | 66.627 | 1600 · 66.667, +39 ms | Frame 1599 blends the hand on the yoke with a finger on the panel. Start the reach as Control calls for braking. Pin the right grip. Tie the left cap detent to wheel load, followed by harness compression and return. |
| Rover latch | 76.109 | 1828 · 76.167, +58 ms | Frames 1826 and 1827 blend open and closed jaws. Sync one solid jaw stop with the impact. Show the retaining pin seat before the lock confirmation. |
| Door catch | 82.210 | 1967 · 81.958, −252 ms | Thumb and handle are already in the release pose. Use the lead for thumb preload, then rotate the catch at the click. The moving hinge and growing gap should motivate the hiss. |
| Right wake key | 106.218 | 2551 · 106.292, +74 ms | At frame 2549 both the distant desk and close glove are visible. Keep the console fixed. Lean, reach, seat the finger at the click, depress the key, then lift. Leave time for the view to settle. |

**How this was checked.** I inspected representative frames and decoded all 2,640 frames to 320 × 180 grayscale for transition measurements. For each dissolve, projecting its luminance change onto the difference between stable pictures estimates how far the blend has progressed. The latch was about 33% and 67% across frames 1826–1827. The wake key progressed about 21%, 55% and 88% across 2548–2550. These percentages describe picture mixtures only. The baseline edit timings agree with those observations.

## One continuous pilot performance

| Time | Continuity issue | Proposed blocking and acceptance |
|---|---|---|
| 0–53 | The opening changes arm poses only at frames 6, 10, 15, 25, 37 and 55. The long grip thereafter has no thumb response to “Cancel A.” | Keep one body rig from seat to deck. Register wrist, elbow and hand against moving grip targets. At cancellation tighten the left thumb once. Show breath through sleeve tension without shaking the star text. |
| 53–70 | The approach dissolves forward. The fixed grip gives little sensation of correcting course or carrying weight through touchdown. | Make a small correction, then centre the yoke before left-hand release. Show expanding runway lights and declining forward motion before the rover enters. Establish that the bay provides artificial gravity for wheel loading, the suspended guide and a walking pilot. Use a simple deck-gravity indicator as a fictional cue. |
| 70–81 | The pilot suddenly looks sideways with one hand on the handle. The three amber lamps in [24](../art/24-ground-crew.png) become cyan together in [25](../art/25-secured.png). Pressure and door clearance have no later visible confirmation. | Start the glance with the head, follow with the torso, transfer the left hand to a fixed brace. Keep the rover on a fixed hull pin clear of the opening. Give clamp, pressure and door independent labelled states. Make the order legible with audio off. |
| 81–86 | The cut goes through black at 86 s. [30](../art/30-release.png) and [26](../art/26-stairs.png) bracket an unseen seat release, stand, door opening and stair deployment. | Design one linked side hatch and lifting canopy or define both pivots. Release the harness before rising. Keep the left hand planted until weight transfers to the sill. Show the hatch clear and the stair lock before a boot takes weight. If five seconds is too short, borrow from the stationary pre-wake hold. |
| 86–91 | One boot stays at the top of the stairs while impacts continue. The earlier camera sees the rover at the side where the pilot now needs to exit. | Draw a swept volume for the fixed hull pin, rover arms, hatch, rails, boots and guide. Offset the door from the pin along the hull. Keep the guide beyond the bottom landing. Plant each sole on its own tread and sound only that contact. |
| 91–105 | The guide disappears during the wide view and later appears parked. The intended light crossing the cuff has no continuously visible sleeve. | Keep the guide in view or visibly send it toward its perch before looking up. Keep the left cuff at the bottom of frame during the shield opening. Fold both fins after the landing feet settle. Keep the preview neutral until the wake key clears it. |
| 105–110 | The standing mark is 0.8 m from the console. A stretched arm from that mark may fall short. A fade starts at 109.5. | Use a half-step or lean into reach, then recover to the mark at a standing eye height of 1.6 m. Cut on the same living room view, with hands lowered and the guide parked. Wake powers the screen only. |

## Interlocks the player can verify

**P0 for the continuous sequence.** Make one clock drive the pose, machinery, lights and sound. The following is an animation dependency order. The rover and guide have no authority over A, B or C.

1. **Approach → wheels loaded → stopped.** Show the brake applied and wheel motion settling. The rover enters only at rest. If motion continues, keep it waiting outside the wheel path.
2. **Pin aligned → jaws seated → clamp locked.** At 76.109 s change only the clamp indicator. Control confirms at about 76.55. A missed alignment keeps the other indicators pending. Leave the window shield closed.
3. **Bay sealed → pressure matched → exit authorised.** Establish the sealed receiving bay before equalisation. Pair the pressure indication with the 78.01 s radio beat. Keep the door locked until Control finishes clearance, around 81.62 s in the original mix. Delay thumb action until then.
4. **Catch released → hatch clear → steps locked → descent.** A blocked hinge prevents step motion, an unlocked stair prevents footfall, and a guide in the path waits clear. Show the stop reason on the relevant instrument. Keep pause and skip available.
5. **Pilot clear → shield opens at 91–98 s → guide parks → wake → player control.** A clamp enables the later reveal. The shield stays down through the exit. A delayed guide cannot hold the user hostage. Skip establishes the complete resting pose once, suppresses intervening effects and preserves an idle mission.

## Sound reconstruction and remaining tests

I rebuilt the original mix from its five WAV inputs. Both the graph and decoded MP4 yielded 5,280,000 frames of stereo PCM at 48 kHz. Sample correlation across the interleaved channels was 0.99984. The shared timing is reproducible. This measurement does not establish intelligibility or perceived sync on a particular device.

- **Preserve the latch source.** The 76.109 s hit comes from the cabin track at 68.109 s, remapped by the 66.3 s trim and 74.3 s delay. The 44 s landing bed begins at 66 s. Using it alone loses the clamp impact. Separate gear, tire roll, jaw, vent, steps, guide, shield and key layers before attaching them to the rig. Avoid doubling the baked sounds.
- **Keep the final line clear.** The wake transient overlaps Control’s 105.23–108.57 s radio edit. Compare headphones, laptop, phone and mono. Reduce the key or duck the bed if the word at contact is obscured. Add a visual key response and a caption for the action. Verify the ending muted.
- **Give player controls distinct meanings.** A detent confirms a local press. An aperture stop marks denial. A slot-return click marks release of a reservation. A receiver tone occurs only with a new observed arrival in forward playback. Scrubbing, pausing, restarting and changing camera must stay silent for past effects.
- **Proposed acceptance.** At 30 and 60 fps, compare each actual detent or foot plant with its sound marker within one frame, respectively 33.3 and 16.7 ms. Inspect near and side views for glove penetration, jaw overlap and sliding boots. Pause immediately before and after every contact and resume once. Repeat on skip, hidden tab, reduced motion and silent paths. No delayed voice, double click, leftover grip or new report may survive handoff. The current 24 fps cut and local audio analysis cannot certify those future rig and device checks.

See also the [story and command review](STORY-AND-PLAY.md) and [hub and equipment register](HUB-AND-ASSETS.md).
