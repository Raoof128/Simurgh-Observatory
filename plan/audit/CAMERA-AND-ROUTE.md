# Camera and route review

> **Historical baseline.** Line numbers, tests and file sizes refer to the earlier player and original film soundtrack, before the Sound edition. Links open the public files. See [audit updates](./README.md).

**Keep the detour, try 35° in phone Focus and check the floor against the horizon before locking the window.** These are geometric estimates from the [trial layout](HUB-AND-ASSETS.md#a-floor-plan-to-test), [walking rules](../PLAY-DESIGN.md) and [scene review](SCENES-AND-SKY.md). No running scene, rig or device was measured.

## Walking the case

Use floor coordinates (X, Z) in metres. Centre the 1.4 × 0.55 m desks at X = ±4 with faces at Z = −5 and backs at −5.55. Treat the dais at (0, −1.6) as solid. Add the player's 0.32 m radius to the 1.6 m dais radius. For each segment, project the centre onto the line and clamp the result to the segment endpoints.

| Path from handoff (0, 0.8) | Minimum distance to dais centre | Space left after allowing 1.92 m |
|---|---:|---:|
| Direct to gate (−4, −4.2) | 9.6 / √41 = 1.50 m | **−0.42 m, blocked** |
| Sideways to (−2.4, 0.8) | 2.40 m | 0.48 m |
| From there to gate | 15.84 / √27.56 = 3.02 m | 1.10 m |
| Across to archive (4, −4.2) | 2.60 m | 0.68 m |

Return via (2.4, 0.8). Each outside leg is 2.4 + √27.56 = 7.65 m. Crossing adds 8 m. **23.30 m takes 12.94 s** at 1.8 m/s without turning or stopping. In the [80 s example](../BUILD-PLAN.md), the 34–42, 58–70 and 70–80 s windows leave only **3.75, 7.56 and 5.75 s** respectively for everything besides translation if each walk begins at the window start. Time reading and turning separately.

**Optional rail detour.** The direct line from either standing mark to (0, −6.65) clips the near desk corner by 3.4 mm after the 0.32 m capsule allowance. Walk from the gate to (−3.5, −4.2), then to the rail mark, then to (+3.5, −4.2) and on to the archive. This replaces the 8 m crossing with 1 + 2√(3.5² + 2.45²) = **9.545 m** and leaves **0.221 m** net desk clearance. A thin rail at Z = −7.3 leaves 0.33 m at the stop.

The nearest desk corner leaves √(3.3² + 3.4²) − 1.6 = **3.14 m** from the dais rim, enough for the specified 2 m circulation band. The crossing leaves **0.48 m** to either desk after capsule allowance. Keep the main console within the dais footprint or recheck the band and first sideways step. A straight face tangent to a circle protrudes at its ends. Sweep the final console, inset ramp, guide perch, rail thickness and dock barrier. Check fast travel and the route in reverse. A 2 m Use test cannot prove glove reach or clear sight. The stairs, extended canopy, rover and landing point still need a shared model.

## Focus on a phone

Use the [comparison camera](../BUILD-PLAN.md#how-the-dashboard-should-feel) at (0, 20, 25) looking at (0, 1.5, 0) in instrument units. For a 390 × 290 CSS pixel scene, a hypothetical fin tip at (12, 1, 0) has forward depth 31.398. Its horizontal offset is `145 × 12 / (31.398 × tan(vertical field / 2))`.

| Vertical field | Tip offset | Edge space per side | Gate to tray centre separation on one side |
|---|---:|---:|---:|
| 30° | 206.8 px | −11.8 px | 58.5 across, 32.2 up |
| 35° | 175.8 px | 19.2 px | 49.7 across, 27.4 up |

Allowing 16 px per edge gives a minimum field of 34.41° rounded up. **Start at 35°** for this viewport. Keep paired text below. For each actual layout, subtract panels first, project every moving part’s bounding corners across all states and include the rendered label rectangles. Widen until both axes fit with padding, then freeze that fit across cases. Refit on resize or zoom. Check selection at 200% and restore the original standing pose on exit. Fin depth, label sizes and shutter sweeps remain open.

## Can the pilot see Earth?

The [sky model](../SKY.md) gives a limb depression of acos(6371 / 6791) = **20.26°** below local horizontal. With a level deck, the centreline tangent ray from eye height 1.6 m reaches the glass 8.8 m away at **−1.65 m** relative to the floor. The floor blocks it. Pitching the camera alone cannot fix that.

Try orienting the deck’s forward axis **18° below orbital horizontal** with the pilot upright relative to the room. The central limb then falls 2.26° below deck level, crossing the rail at **1.28 m** and the glass at **1.25 m** above the floor. Check the sill, guard, console and projection against that ray and adjacent rays through both rings. Leave room below the limb for visible clouds. Verify the low left Sun reaches the cuff only as the shield opens at 91–98 s. Match pose and exposure at 110 s and on skip. A 2 m step changes even the nearest ground direction by at most 0.000273°. Reveal the coast by turning at the rail while keeping the same sky in both quality tiers.
