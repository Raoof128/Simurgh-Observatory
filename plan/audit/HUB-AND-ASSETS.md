# The Observatory · Hub, computers and machinery

> **Historical baseline.** Line numbers, tests and file sizes refer to the earlier player and original film soundtrack, before the Sound edition. Links open the public files. See [audit updates](./README.md).

**27 December 2026 · Local design audit**  
[Asset register and image crosswalk](ASSET-REGISTER.csv) · [Game commands](../GAME.md) · [Walkable deck](../PLAY-DESIGN.md) · [Storyboard](../prototype/index.html)

**Build the two side workstations and their evidence displays first.** The art establishes the silhouette, materials and arrival. It gives the main console a handle and wake key. It leaves the gate computer and receiver computer without usable faces, controls or a clear place to stand. A beautiful view from the entrance cannot tell a player where to file a finding.

## What exists

I visually checked all 32 [concept PNGs](../art/REFERENCES.md) and inspected the local project files, edit lists, prototype and saved cases. The register has **32 image rows** keyed IMG01–IMG32 and **46 work items**. Filter P0 for 29 items to resolve while blocking out the space, P1 for 14 integration and finish items, P2 for three optional additions, and REF for the full visual crosswalk. Priorities are recommendations. Scope distinguishes 42 core items, one proposed role display to reconcile and three optional items.

| Verified in the project | What this supports |
|---|---|
| Thirty 1672 × 941 PNGs and two 1671 × 941 PNGs, 26 and 28. The set totals 71.37 MB. | Art direction and timing. |
| [Storyboard code](../prototype/desk.js) references eight PNGs totalling 19.53 MB and a separate title JPEG. [CSS](../prototype/deck.css) draws the slot indicators and receipt tags. | Working HTML decisions and overlays on fixed views. File sizes are disk totals, independent of which screens load. |
| [Flight](../intro/Flight.mp4) is a 110 s, 1600 × 900, 24 fps film with stereo 48 kHz audio. | Offline particle render and edited poses. The film alone is 62.88 MB, above the proposed 20 MB full game budget. Keep it in the study package. |
| [Model](../prototype/model.js), [tests](../prototype/model.test.cjs) and [selected records](../evidence/last-slot.json) | Local decisions and two archived lanes for each of three timings. No 3D scene, editable mesh, rig, collider, PBR texture set or spatial audio implementation was found in the inspected tree. |

This review used file inspection, image contact sheets and media metadata. It did not launch the game, benchmark rendering or measure physical reach. The [engineering report](ENGINEERING.md) covers the storyboard. All dimensions below beyond the documented deck and instrument constraints are **trial values** for a model, with acceptance checks still to run.

## Resolve before adding detail

1. **Separate storage from capacity.** [21](../art/21-solar-window.png) shows three large cradles on the room’s right. [32](../art/32-unloaded.png) shows one empty terminal per wing. Build two banks of three display positions for the training cases, one per policy, repeated at miniature scale from one state. In the archive each wing has **one dispatch slot**, represented by one brass marker. Three display sockets do not grant three releases. Keep the right wall cradles as housings or replace them with the two labelled banks.
2. **Retire conflicting backdrops when a state changes.** At inspection, pressing Use changes a parked guide in [28](../art/28-perch.png) to the hovering guide in [27](../art/27-guide.png). Queue reuses [29](../art/29-wake.png), the power key. Both failed policies use a closed [02](../art/02-gate.png), including the branch where A escapes. Use a stable neutral plate plus live labels until parts can move independently. [01](../art/01-twin-wings.png) and [03](../art/03-cutaway.png) depict a left receipt and a right stop, the opposite of the middle archive’s receipt. Limit that arrangement to the synthetic withdrawal example.
3. **Anchor receipts to the tray.** In the CSS inspected, the desktop trace image is top-aligned and the stamp rectangle is centred vertically. At 768 × 1024 the two top offsets differ by about 168 px, from `(768 − 432) / 2`. The [viewport check](checks/viewports.json) confirmed a 167.99 CSS px error in the [tablet capture](checks/tablet.png). Place both in one fitted rectangle. Pin labels to projected sockets in 3D. Test portrait, resize, zoom and short landscape, keeping text available when stamps are hidden.
4. **Choose one aircraft and prove the exit.** The scout in [05](../art/05-crossing.png) and long cabin in [07](../art/07-crew-study.png) compete. The final cockpit, landing gear, side pin and usable exit govern the choice. [24](../art/24-ground-crew.png) and [25](../art/25-secured.png) show a side contact. Resolve the description of undercarriage lighting by keeping the jaws on a fixed hull pin, clear of the moving door and stairs.

## A floor plan to test

Use metres, Y up and negative Z toward the glass. The [deck plan](../PLAY-DESIGN.md#one-walkable-room) gives a 16 × 12 m floor, 1.6 m eye height, 0.32 m collision radius, 2 m interaction limit with clear sight and 1.8 m/s walking. Set the main control face as the horizontal origin. The following placement keeps flight infrastructure beyond the accessible floor.

| Element | Trial X, Z in metres | Envelope or use |
|---|---|---|
| Room | X −8 to +8, Z −8 to +4 | Window at far edge. Dock apron beyond +4 with a protected threshold after entry. |
| Dais | 0, −1.6 | Radius 1.6 m. Inset the low ramp on the right. Preserve 2 m clear around the outer footprint. Keep the perch off the walking surface. |
| Main console and handoff | 0, 0 and 0, +0.8 | Face the glass. Lean in for wake, then settle back. The interaction radius exceeds real arm reach. |
| Gate overlook | −4, −5 | Stand at −4, −4.2. Set desk depth behind the control face. Keep the decorative tunnel separate from the two operational irises. |
| Receiver archive | +4, −5 | Stand at +4, −4.2. Keep an unobstructed cross aisle between desks. |
| Window rail | 0, −7.3 | Stand near 0, −6.65. Give the rail a reachable glove target, guard collider and instant exit. |

**Check the route.** The direct path from handoff to the left standing mark passes just 1.50 m from the dais centre. The effective collision radius is 1.92 m. Route around it via (−2.4, +0.8), cross between standing marks, then return via (+2.4, +0.8). That is approximately 23.3 m or 13 seconds of walking alone. Include it in the proposed 80-second deck trial. Sweep against actual desks, ramp edges, walls, rails, stairs and dock barrier. Test turns, sliding, losing focus mid-stride and fast travel onto clear floor. No movement advances a research event.

**Three scales.** Keep the exterior station, room and dais projection on separate transforms. Start the miniature at 0.12 m per local unit for a 2.88 m span. Retain the [planned](../BUILD-PLAN.md#how-the-dashboard-should-feel) source, gate and receiver coordinates in local units. The 24-unit instrument would exceed the room at one-to-one scale. Test both trays at eye level, from each side, in Focus and at a 160 px thumbnail height.

## Computers and controls

Use a common cobalt and brass chassis with different physical controls. Try 1.4 × 0.55 m side desks, controls at 0.95–1.05 m and display centres around 1.25 m. Test with a rigged glove from both sides. Prefer a shallow angled face with a high-contrast, selectable HTML equivalent. Reserve labels for state, destination, evidence and actions.

| Station and command numbers | Hardware to build | Information and input |
|---|---|---|
| Main · 07–14 | Separate wake key, work-order display, paired run switch, C selector, queue key, approval tab and release lever. | A and B assigned, C unassigned. Compare proposal, current approval, host decision and observed result. Show both policy names. Change timing on a fresh run. |
| Gate · 15–23, 42 | Twin status plates, two independently indexed slot indicators, three-position timing selector, Back and Step detents. | Identify the saved row and each local event. Allow left, right or unsure. A finished lane holds its last event. Keep both policies visible at the left desk. |
| Archive · 24–30, 36 | Two labelled tray banks, receiver screen beside host record, two selectors and a filing seal. | Choose the received report and the event explaining the empty tray. Preserve evidence after mistakes. Expose the actual record path and field. |
| Main again · 31–37 | Reuse the dais display and replace the research header with a clear fictional rehearsal banner. | Trust, halt or isolate. Show the consequence for A and B. Retry preserves the finding. Review evidence explicitly clears the answers. |

A separate proposal includes planner, worker and reviewer housings. If retained, use a compact three-role strip on the main console. Only expose authored roles in simulation. The archive provides no live staff, worker telemetry or actual AI motive. A maintenance monitor, cable covers and miniature solar system are optional.

**Accessible equivalent.** Provide the same station list, source switch, choices, clues, finding and result in HTML. Each lane row should include source, case, policy, local sequence, action, approval revision when supplied, host reason, slot owner and receiver status. Show receipt IDs only when present. Preserve selection across world, table and reduced motion. Support keyboard, tap and E within clear sight. Give alternatives their own buttons. Follow the [HUD checks](../HUD-REFERENCES.md) for captions, 44 px targets, contrast, 200% zoom and route cues. Number physical places 01, 02, 03. Use “Return to 01” for containment to avoid suggesting a fourth room.

## Machine and sound acceptance

- **Instrument.** Mirror six fins, eight leaves per gate and matched routes. Keep rejected carriers before the aperture. A gate reflects one action. A receiver reflects observation. Use the [six saved lanes](../GAME.md#what-each-click-reveals) as the oracle. Row 1 starts at cancel 4. Left stays charged and ends empty at 6. Right frees at 5, reserves B at 7, releases at 8 and shows B at 9. Row 2 observes A at 6 but the final receiver snapshot appears at 7. Rewind removes later stamps. Missing data leaves the question unresolved.
- **Arrival.** Follow the [pilot clock](../PILOT.md). Verify right ignition, left brake, wheel contact, jaw closure at 76.109 s, equalisation, interlock, thumb release, canopy clearance, locked stairs and boot contacts. The guide leads, folds and parks. Open the glare shield only during 91–98 s. Both full arrival and skip end on the same idle pose, with no simulated deliveries.
- **Lighting.** Use the [sky study](../SKY.md). Check ivory ceramic, titanium, brass, cobalt, dark composite and inspection glass under neutral light first. Carry the low left Sun across the room with blue fill and amber practicals. Test shield occlusion, a two-metre sidestep, readable markers with bloom disabled and identical exposure across policies. Record rights for any new texture.
- **Sound.** The film mix places the 44 s landing layer at 66 s. Briefing and coda are separate 15 s and 16.4 s files. Build independent on-deck sounds for switches, gates, slot return and observed arrival. Never play a receipt at release. Suppress stale cues on skip, rewind and reset. Confirm the whole case works muted.
- **Delivery.** Start with untextured moving parts and real HTML. Test both quality tiers against [build targets](../BUILD-PLAN.md#what-to-test-before-showing-anyone), including a queued transition to fallback and 20 resets. Record the measured cost before adding trim.

## Register key

PNG numbers resolve under [art](../art/REFERENCES.md). Other register references use [GAME](../GAME.md), [PLAY](../PLAY-DESIGN.md), [PILOT](../PILOT.md), [HUD](../HUD-REFERENCES.md), [SKY](../SKY.md), [STORY](../intro/STORY.md), [BUILD](../BUILD-PLAN.md), [HUB](HUB-AND-ASSETS.md), [FILM](PILOT-AND-SOUND.md), [DESK](../prototype/desk.js), [CSS](../prototype/deck.css), [MODEL](../prototype/model.js) and [DATA](../evidence/last-slot.json). Asset IDs group the hub, workstations, instrument, flight and access checks. The image rows identify what each PNG can support and where it would mislead.
