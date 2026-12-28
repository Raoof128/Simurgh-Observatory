# Simurgh / Research notes

[Published game sources and EIM-1 context](../RESEARCH.md) · [Build plan](BUILD-PLAN.md) · [Audit](audit/README.md) · [Design decisions](audit/DECISIONS.md)

The capacity study tested whether a host could recover a slot. The examples below use saved records from that study. The [proposed player study](audit/PILOT-PROTOCOL.md) asks whether the interface helps people understand the result. An independent receiver that records its own effects remains a proposal.

## The question that earns a second look

**A was cancelled. Why did B disappear?**

In the [fixed-view edition](GAME.md), the optional 110-second film follows a pilot from the cockpit to the deck. Mission Control reports one B and one empty tray, withholding the side and cause.

After the film or **Skip to deck**, press **E**. Run the approved pair, request extra work, queue A and try withdrawal or release first. Inspect the simulation, then choose **Open the last slot**.

Predict which wing can still deliver B. Step through the two saved logs at the gate, check the final receipts and file a finding. The game then returns to the fictional dispatch.

## Three records worth putting on screen

The [three saved comparisons](evidence/last-slot.json) contain selected fields from the [capacity study](https://github.com/Raoof128/Project-Simurgh/blob/e1c859d6b2cc6869cae66edc864fbef92e590b3d/docs/research/capacity-phase-21/README.md). Each uses one slot, the same worker and reports A then B. Only the timing of A’s cancellation changes between rows.

| When A was cancelled | Left · `atomic` received | Right · `capacity-v1` received | Detail to inspect |
|---|---|---|---|
| Row 0 · Before reservation | B | B | Neither host had committed capacity to A. |
| Row 1 · Reserved, awaiting release | Nothing | B | The left host denied B for budget. The right host retired A’s reservation and checked B. |
| Row 2 · After release | A | A | Both hosts released A before cancellation. Its observed outcome appears later in each host log. |

The field names `phase20` and `phase21` identify the two policies compared in the Phase 21 study. The separate [Phase 20 continuity study](evidence/continuity-replay.json) used different cases.

Start with row 1. The left host blocks A at event 5 and refuses B for lack of capacity at 6. The right host retires A’s reservation at 5, suppresses A at 6, reserves B at 7, releases B at 8 and observes B at 9. Each host numbers its own events. The receiver arrays show final contents without arrival times.

In the fixed-view player, select **Before reservation** or **After release** to see when the two policies produce the same receipts. See the [step-by-step comparison](GAME.md#what-each-click-reveals) for all six logs.

The [baseline replay output](evidence/capacity-replay.json) covers 112 scripted pairs. In the eight targeted cases, the other approved action (A in four cases and B in four) arrived in 0/8 under `atomic` and 8/8 under `capacity-v1`. Across all 96 withdrawals the figures were 80/96 and 88/96. The targeted eight are part of the 96. The other 16 pairs had no withdrawal. **104 pairs had matching final receipts**, including eight with different event lists. The study used local simulated receivers without model inference. Independent replication remains open. See the [replay commands and limits](BUILD-PLAN.md#scope-of-the-checks).

## Comparing visual approaches

These examples informed the design. The descriptions draw on published accounts. No comparison of runtime performance was conducted.

| Reference | What the maker shows | Decision for Simurgh |
|---|---|---|
| [Sanxingdui](https://github.com/ShawnSiao/sanxingdui-the-sun-returns) | Viewers can leave the film to inspect the same scene. Field notes distinguish evidence from staging. | Keep the first-person view through landing and the walk into the hub. Distinguish invented hardware, the visitor’s synthetic run and recorded study rows in the inspector. |
| [Afterlight](https://developers.openai.com/blog/building-afterlight-with-astra) | The author toggles bounced light at fixed exposure and tests doorway flicker. | Hold viewpoint and exposure across all three records. Check for clipping as the ship passes the wing. |

## High speed and legible words

The following are design references for the proposed 3D flight. Test the readability of the star lettering on its own.

- **One uninterrupted sightline.** [Hello Games’ October Forsaken update](https://www.nomanssky.com/2026/10/no-mans-sky-forsaken/) lets pilots warp directly to nearby stars. [Bethesda’s Free Lanes](https://bethesda.net/en-US/game/starfield/news/starfield-free-lanes-terran-armada) describes automatic deceleration at a destination. Keep the cockpit locked and let the shortening trails signal braking.
- **Speed at the edges.** [OpenAI’s Void Explorer](https://developers.openai.com/blog/how-to-build-games-with-astra) used stars and dust as a high-speed art target and sampled terrain ahead for braking. Preload the hangar during cruise. Project a moving volume of particles through the canopy, stretching nearby points into bright streaks at the edges.
- **A quiet centre.** [Epic’s virtual production guide](https://dev.epicgames.com/documentation/en-us/unreal-engine/camera-motion-blur-with-ndisplay-in-unreal-engine) separates camera motion from the passing environment. Keep the cockpit sharp. Draw amber and ice-blue star trails into words on the central sightline, hold the letterforms steady, then release the stars into the flow.
- **Hands free while reading.** In [Lan and colleagues’ September study](https://research-management.mq.edu.au/ws/portalfiles/portal/553735372/553270600.pdf) of 22 participants, subtitle skipping was less frequent while watching than while controlling a game. Keep navigation automatic and test the stellar lettering separately.

## Acting from the pilot’s seat

Use the first *Black Ops* as a mood reference for tension at arm’s length. The left glove steadies the yoke while the right presses ignition. At touchdown reverse roles. The right holds the yoke, the left presses the brake and the shoulders load the harness.

[Blizzard’s Overwatch talk](https://www.gdcvault.com/play/1024319/Animation-Bootcamp-The-First-Person) explores personality within tight timing. [Ready At Dawn’s Lone Echo talk](https://gdcvault.com/play/1024446/It-s-All-in-the) covers procedural grips. Time the [first reach](PILOT.md) so the fingertip pushes the switch to its catch at 0.744 seconds. Close the fingers in succession around the yoke. Follow [Epic’s two-bone IK method](https://dev.epicgames.com/documentation/en-us/unreal-engine/animation-blueprint-two-bone-ik-in-unreal-engine) to anchor the wrist to the moving grip and guide the elbow. Check contact frame by frame for sliding and clipping.

## Seven OpenAI Cookbook lessons to test locally

No model calls or hosted evaluators are required.

| Recipe and principle | Proposed check |
|---|---|
| [Image evaluations](https://developers.openai.com/cookbook/examples/multimodal/image_evals) separate required changes from preserved details. | Reject a beautiful frame if a receipt is hidden, the policies swap sides or the inspector names the wrong report. |
| [Evidence review](https://developers.openai.com/cookbook/examples/agents_sdk/building_reliable_agents_memory_compaction) checks findings against original records and preserves uncertainty. | Every archive claim opens its row and field. A missing source disables the claim. An unavailable simulated receiver reads **Unknown**. |
| [SDK migration and approvals](https://developers.openai.com/cookbook/examples/agents_sdk/migrate-from-claude-agent-sdk/readme) keep authorization in the application. | Keep the proposed action visible after withdrawal. Test that the restricted host refuses it before release. |
| [Replay an agent evaluation](https://developers.openai.com/cookbook/examples/agents_sdk/agent_improvement/readme) connects a failed check to its saved trace. | Report the first divergent event with case, policy, expected value and observed value. |
| [Feedback into regression tests](https://developers.openai.com/cookbook/examples/agents_sdk/agent_improvement_loop) compares the same cases after a narrow fix. | If a reviewer mistakes a closed gate for successful completion, save that frame, revise the slot cue and retest all three cases. |
| [Realtime evaluation guide](https://developers.openai.com/cookbook/examples/realtime_eval_guide) separates action checks from human assessment. | Count duplicate deliveries in code. Ask a new viewer to explain the missing B without prompting. Record both results separately. |
| [Evaluation migration](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo) checks that cases survive a change of harness. | Require identical case IDs and receiver contents in 3D, reduced motion and the accessible table. Deliberately omit row 2 to prove the test fails. |

## Build the comparison before polishing the flight

1. **Test both arrivals.** Compare full playback with **Skip to deck**. Require identical standing pose, free pointer, empty trays and zero mission events. Check the [rig](PILOT.md#rig-and-verification) through console wake. Time the optional deck route separately. The estimate is 110 + 80 = 190 seconds.
2. **Test motion against a still.** [Heer and Robertson](https://idl.uw.edu/papers/animated-transitions) studied transitions in statistical graphics. Compare recognition of the lost slot with and without token movement. Follow W3C guidance on [colour](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) and [optional motion](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html). Give every state a shape and word.
3. **Measure one close-up.** Use Three.js [metallic and roughness controls](https://threejs.org/docs/pages/MeshStandardMaterial.html) to distinguish brass from ceramic under the same sun. [Instance repeated fittings](https://threejs.org/docs/pages/InstancedMesh.html) and compare [renderer statistics](https://threejs.org/docs/pages/WebGLRenderer.html) before and after. Keep the token individually selectable.
4. **Show how it works.** Following [OpenAI’s 3D development account](https://developers.openai.com/blog/how-to-build-games-with-astra), test named camera positions and the complete journey through actual controls. Capture one uninterrupted run through containment, then offer **Explore Project Simurgh** and **Reproduce the study**.
