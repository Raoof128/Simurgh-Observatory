# The pilot’s hands

**Proposed first-person performance · 110 seconds**  
[Flight script](BUILD-PLAN.md#the-flight-through-the-stars) · [Timed captions](intro/Flight.vtt) · [Walking controls](PLAY-DESIGN.md)

These are timing targets for the rig. In the [baseline review](audit/README.md), the clean clamp and wake poses followed the sound peaks by 58 and 74 ms. The sound edition retains the original picture and narration with an added instrumental score.

The pilot acts automatically until the console wakes. Keep a continuous first-person view and all seven lines clear. The [reach](art/18-reach.png), [contact](art/13-contact.png), [return](art/19-return.png) and [grip](art/14-grip.png) boards guide the proposed 3D animation.

## Performance beats

| Time | Body and control |
|---|---|
| 0–0.62 s | The left palm holds the left upright. The right shoulder reaches forward. Open the elbow and extend the index finger toward the rightmost amber button on the right panel. |
| 0.62–0.95 s | Press the cap about 3 mm. Feel the detent at the **0.744 s** ignition click. Let the sprung cap follow the retreating fingertip. |
| 0.95–2.266 s | Clear the bezel, arc inward and land the palm. Close the fingers in succession, thumb opposite. Both hands grip by **2.266 s**. |
| 2.266–53 s | Exhale. Tighten the left thumb at “Cancel A.” Keep flying as the last question disperses. Keep the base hidden. |
| 53–60 s | Once the last word clears, first light reveals the mother base. Lean forward slightly. |
| 60–66 s | Turn the yoke a few degrees to align the runway and ease it back to center. Let the forearms follow the grips. |
| 66–70 s | Right hand holds the yoke. At the 66.627 s brake cue, the left index finger presses the inner amber brake button on the left panel. Shoulders carry forward into the restraint. |
| 70–76.109 s | Stabilize at rest. A squat ivory service rover lights the undercarriage with amber lamps and closes its split clamp arms. The physical latch seats at **76.109 s**, changing only the clamp indicator. |
| 76.109–81.94 s | Seal the bay. Confirm equal pressure at 78.010 s and wait for clearance. The glare shield stays closed. |
| 81.94–86 s | Enable the door after clearance. Release its catch at 82.210 s with the right thumb, open the door and raise the canopy. Extend and lock the stairs. |
| 86–91 s | Brace the left glove on the sill, transfer weight and descend once the stairs lock. A small hovering ivory guide robot turns its single cyan optic toward the pilot and opens two slim swept fins. |
| 91–98 s | With the pilot clear and the clamp locked, follow the guide. The shield retracts across the vast [Earth window](art/21-solar-window.png). Sunlight reaches the pilot’s left cuff. |
| 98–105 s | The guide folds its fins beside the dais. Compare two archived paths in a labelled preview. |
| 105–110 s | Clear the preview at 105 s. Press the brass wake key at 106.218 s with the right index finger. Lower both hands. Stand one step from the console. Hand over an idle instrument with both trays empty. |

## Rig and verification

Rig spine, shoulders, twisting forearms, articulated gloves and legs in Blender. Key weight shifts. Blend inverse kinematics onto contact targets on grips, switches, handle, sill, stairs and key. Bake skeleton and moving parts together to glTF.

Sample motion, captions and enabled audio from one pausable clock. Check contacts at 30 and 60 fps within one frame. Reject slipping feet, buried fingertips, blocked captions or early shield movement. Skip during each beat. Require the same free pointer, standing pose, empty trays and zero mission events.

During play, **Look out** rests the left glove on the [brass rail](art/22-at-the-glass.png) within reach. Release on movement. Reduced motion keeps the view without the gesture.
