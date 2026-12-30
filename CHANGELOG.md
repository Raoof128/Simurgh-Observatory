# The Last Slot · Release history

[Play and build instructions](README.md) · [Research sources](RESEARCH.md) · [Artwork comparison](Art-review.html)

## Sharper phone graphics · 30 December 2026

- **Picture.** On compact high-density touchscreens, the observatory and the Moon start in High detail. Use the HD or SD button before takeoff or choose Picture in Pause. The game can lower detail after sustained slow frames on foot. It respects a manual choice.
- **Approach.** The cockpit keeps small overshoots visible at the docking limit. Steering cues account for the angle of the lunar approach. Sprinting towards Vega leaves room for the camera.
- **Sound.** Dispatch and receipt have distinct cues. The sound on the right follows the recorded arrival of B. The inbox also confirms delivery with sound off.
- **Controls.** The fixed view keeps the archive locked while its check runs. The briefing and the Gate distinguish a previous step from walking backwards. Reduced motion applies while the station loads.

## Earlier web build · 30 December 2026

[Play The Last Slot](https://lastslot.raoufabedini.dev/) · [Source at 22cb8de](https://github.com/Raoof128/Simurgh-Observatory/tree/22cb8de64dc239db88b1f65db4038e78bc0907aa) · [Player guide](docs/PLAYER-GUIDE.md)

This release used build `1a29fe7619c8c5e3`. The changes below follow the [v1.0.0 checkpoint](https://github.com/Raoof128/Simurgh-Observatory/tree/v1.0.0). The [credits](THIRD_PARTY.md) now identify the Earth imagery, flight recordings and lighting data.

- **AI agent security.** [The exercise at the Gate](docs/PLAYER-GUIDE.md#who-approved-the-job) separates approval, cancellation and delivery. The [research notes](RESEARCH.md) explain how OpenAI’s EIM-1 incident informed the story and identify the independent source of the game’s records.
- **Before takeoff.** Choose reduced motion on the title screen. The film keeps its original maximum picture size in both editions. Playback errors have a separate status message, and the [transcript](plan/intro/STORY.md) covers the whole introduction.
- **Touch landings.** Holding Brake keeps its label centred. Releasing it after touchdown leaves the docking message on screen until you choose to enter the station or lunar base.
- **High contrast.** In forced colours, the spent slot uses the system palette for the report letter and its outline. A frozen slot keeps its bars.
- **Small screens.** At large text sizes, the flight panel brings the focused button into view for keyboard players. A tap or click opens the instructions at the top. Larger text keeps the objective at least as large on upright phones. Its size preview follows the current layout, and the distance stays visible when the direction strip is off. Longer translated radio lines get more reading time.
- **Recovery.** A paused retry shows the new approach. Losing window focus holds the final shutdown cue. A missed pointer movement no longer turns a survey swipe into a tap. Saving settings in another tab preserves unrelated choices. The fixed-view link remains available if a scene fails to release its graphics resources.
- **Developer mode.** Open [dev.html](dev.html) to test 28 checkpoints, preview each location and inspect live performance. The regular game keeps its progression checks.
- **Languages.** Choose a language with the globe on either title screen. Spanish, Simplified Chinese, Hindi, Arabic, Brazilian Portuguese, French, German, Japanese, Korean and Russian join English. The offline files include translated controls, instruments, puzzle clues, captions and endings.
- **Survey lens.** Press **P** on foot or choose **Pause → Survey lens**. Look around, zoom up to 4× and save a local PNG with or without Vega. Closing the lens restores your original heading.
- **Lunar landscape.** Laser heights from Taurus–Littrow and the Apennines shape the ridges. The approach follows stepped cliffs into a basin of ejecta fans, impact pits and fractured basalt. The two skies now draw on the [NASA maps](THIRD_PARTY.md#lunar-imagery-and-topography).
- **Lunar base.** A split radiator ring frames Vesper’s mechanical iris. The relay dish and the twin Witness lenses stand on opposite sides of the landing pad. Behind them, the server banks step down towards the core. A shielded crew hatch and a vehicle lock sit at opposite ends of the galleries.
- **Instruments.** A fluted enamel seat surrounds the cockpit compass. The canopy catches the approach lights. Successful rover circuit turns give a short mechanical click.
- **Lunar chart.** The chart shows the landing berth, stepped server banks and split ring against the crater wall. The core changes from a lit eye to a closed star after shutdown.
- **Last transmission.** Opening the latch brings the final warning into view. You can unfold the transfer controls to speak to Vesper again. A held key cannot remove the battery.
- **Readability and recovery.** The lunar chart scrolls to all stops at large text sizes. The landscape objective fits between the touch controls. Switching motion preferences during the last power cut preserves the ending. Leaving the station releases its unused render targets.
- **Rendering.** The flight camera skips fixed cabin panels beyond its widest view. The lunar deck draws 15,422 fewer terrain triangles while keeping the complete surface for lighting and measurements.

- **Observatory.** A ceramic console surrounds the brass star key. The dispatch mechanism lights the path of a report through each gate. New louvres, floor reflections and work lights frame the walk to the hangar.
- **Moon.** The work light follows the active console. Storage lamps go dark when the battery slides out. The rack headers show live circuits, leaving the numbers for the three tasks.
- **Flight.** Both approaches now judge speed and position at the moment of contact. A steering tap lasts 100 milliseconds even when a frame runs long. The engine remains audible under steady steering and resumes after unmuting.
- **Controls.** Returning from a menu restores mouse capture after a delayed release. The map keeps the pilot ring centred, and the settings tabs have more room at large text sizes.
- **Lunar crossing.** Look for the ring above the dock on final approach. Its twelve panels go dark four at a time as you shut down Vesper. The [graphics notes](plan/lunar/GRAPHICS.md) trace the changes from the crescent in the station window to the iris at the core.
- **Guides.** The [player guide](docs/PLAYER-GUIDE.md) groups controls, troubleshooting and the spoiler walkthrough. The [development guide](docs/DEVELOPMENT.md) covers setup, verification and releases. The [design archive](plan/README.md) separates the original plans from the current game.
- **Artwork.** The [offline comparison](Art-review.html) now shows the current station controls, the lunar approach and the walkable data centre.
- **Development.** The game source now declares its module format. The studio checks output names and requires an explicit `--overwrite` to refresh existing captures.
- **Flight controls.** Space on the Pause button keeps flight assist engaged. Hold Space or Enter on a steering or brake button for continuous input. Assistive clicks give a short press.
- **Arrival film.** If playback fails, the instructions for starting the flight stay visible until playback resumes or you leave the film. Resume retries a failed video.
- **Graphics.** The lunar cockpit can draw on demand if shader preparation fails. A failed redraw at the dock releases the prepared base, and a stopped renderer offers the fixed-view edition.

## Version 1.0.0 · 28 December 2026

- **Flight.** Docking clearance requires safe speed and alignment. The cockpit redraws when you resize a paused flight. Turning the screen while docked on the Moon now updates the lunar camera before you step out.
- **Vega.** She stays in view as you walk in portrait mode and makes room near the Main console. Select the missing window recording in the log to hear her clue.
- **Navigation.** Map details follow keyboard focus. At 150% text size, the Main console label leaves room to tap the Orrery. Touching the view on a laptop brings back the movement pad. Keyboard activation of a pad button takes one short step.
- **Accessibility.** The game remembers your motion preference while the device requests reduced motion. The battery button reveals Vesper’s last message to assistive technology only after isolation.
- **Investigation.** Reports wait for the animated gates to open. The lunar log identifies the difference between a genuine signature and permission to reconnect.
- **Recovery.** Losing 3D support during the film pauses playback and gives the fixed-view edition focus. Failed graphics preparation restores the rendering state. Closing a map releases its controls, and lowering detail frees the lunar shadow buffer.

### Verification

The [v1.0.0 release](https://github.com/Raoof128/Simurgh-Observatory/tree/v1.0.0) passed all 321 automated tests with no skips. A clean build reproduced the shipped bundle byte for byte. All 327 files in the GitHub download matched the tagged commit and the offline copy.

The 25 browser checks covered both flights, all three station outcomes, lunar shutdown and restart. The test runs used headless Chromium, Firefox and WebKit. At 150% text size, all 162 checks of map buttons, names and markers passed across six viewport sizes. Touch checks used emulation. Physical phones and screen readers still need hands-on testing.

See [Build and test](README.md#build-and-test) for the test commands included with the game.

## 27 December 2026

### First-person mouse controls

- Move the mouse to look around as soon as you step onto the Observatory or the Moon. While the game has the cursor, you can click to use a nearby station.
- Press **F** to free the cursor for the HUD. Press **F** again or click the view to look around. The map, log, consoles and pause menu give you the cursor automatically.
- If the browser declines mouse capture, the camera still follows movement over the game view. Touch controls and both flights work as before.

### First lockdown dialogue

- Vesper now speaks all ten Observatory radio messages in the same voice you hear on the Moon. At the first lockdown, she asks to borrow your key for one door. Vega tells you what else it opens.
- Vega’s warning and the flight recorder directions have separate captions and replay buttons. Reach the recorder early and she skips the directions. You can keep walking or use the controls during the exchange.
- The Voice slider controls both characters. The station signal stays on Effects. Both voices and their captions work offline.

### Raouf: Interface edition

The whole interface is rebuilt around one idea: a quiet instrument that speaks up when something changes.

- **Title** · The painted title fades into the live station once it is ready. **SIMURGH** fills the screen over the deck, and the arrival film has its own shelf.
- **Flight display** · Speed, distance and alignment share one display at the top. It says when to brake, and docking ends on a plate that confirms the ring and the speed.
- **Star briefing** · Three pages, each with its own drawing: the wings, the blocked slot and the signal from the Moon. The deck behind it can no longer take the keyboard.
- **HUD** · [A direction strip](game/src/hud.js) points to every console. The slot counter shows who holds your last slot and whether it is Held, Frozen or Spent. A plate appears for about a second when something important changes.
- **Maps** · The station and the lunar base are redrawn as instruments with your position, your heading, the objective and the flight logs.
- **Consoles** · The slot is a seat with two jaws, so you can see A still gripped on the left and B delivered on the right. The trace, the rover circuit, the drills and all endings use the same plate.
- **Log** · Flight recordings are [stars on a Persian grid](game/src/rack.js) that completes as you find them. Empty places show where to look.
- **Settings** · [One page](game/src/settings.js) for sound, picture, motion and interface. Text goes up to 150%, the backing can be solid, and each part of the display can be hidden. Choices stay after a reload.
- **The wrong order** · Trusting the credential now shows its consequence through the window, in [six phases](game/src/horizon.js) driven by the timeline that OpenAI Codex wrote and tested. Reduced motion goes straight to the aftermath.
- **Access** · On phones each step of the trace is announced to screen readers. Keyboard focus stays in view on short screens. A system change to motion no longer overrides a saved Reduced setting.
- **Pictures** · The README and the [artwork comparison](Art-review.html) use new captures from this edition.
- **Verification** · 284 automated tests passed. In Chromium 159 on one Mac the full mission and the receiver drills passed at 1280 × 720 and 390 × 844, the landing at both sizes and at 844 × 390, and the takeover at 1280 × 720 with full motion and at 390 × 844 with reduced motion. The lunar campaign passed at 1280 × 720 with sound and at 390 × 844 with reduced motion. The HUD, the sound, both lunar lighting checks and the mission on Low detail passed too. The full mission also passed in Firefox 162 and WebKit 27.2 at 1280 × 720.
- **Also checked** · At a 640 × 360 view, which matches 200% zoom on a 1280 × 720 window, no control ran off the sides on seven screens. With 3D switched off, the title offers the fixed-view edition. The first WebKit run timed out on the loading screen on a busy computer and passed when repeated. A first launch there takes 4 to 5 seconds, the same as the previous edition.
- **Known limits** · Real phones, screen readers, forced colours and frame rates at 1080p have not been tested on this edition. In the laser ending the port wing hides the middle of the beam, and on phones most of the aftermath is dark. On a sideways phone the map arrow overlaps the Main mark. Large text makes Settings scroll.

### Raouf: Interface edition, first part

The first step of the edition above, recorded while it was in progress.

- Every console panel now uses one plate with cut corners and shows the mark of its place. [Twelve marks](game/src/glyphs.js) cover the station and the lunar base.
- Map, Log and Settings open as three faces of one full screen instrument. **M** and **L** switch between them, and Esc closes.
- Type scales with the window: 16 px on a phone and 20 px at 1080p. Buttons are at least 44 px high.
- Reports share [one lettered mark](game/src/report.js) everywhere. A is a square, B a circle and C a hatched diamond, so none of them depends on colour.
- The HUD no longer shows through a full screen face, and both maps receive the game’s own motion setting.
- **Verification** · 231 automated tests passed on the current revision. In Chromium the full mission and the receiver drills passed at 390 × 844, and the takeover passed at 1280 × 720 and at 390 × 844 with reduced motion. These browser runs were made on 8b5b636, before the shared report mark. The landing, the campaign, the full mission on a desktop, Low quality, Firefox and WebKit have not been run on this branch.

### Combined lunar edition

- The game prepares the station behind the title screen and the lunar data centre after docking. Both flights use the new cockpit.
- Vega’s visor follows the pilot’s gaze in both locations. Her head and torso turn together while her feet keep pace beside the pilot.

### Light at the lunar data centre

- [Fly over the crater field](game/src/lunar-approach.js) and follow the approach lights to a raised dock. The ridges, dock and equipment cast shadows in the same direction on both sides of the airlock.
- Walk past the equipment bays to see recessed aisles through eight windows. Scuffed deck plates catch highlights along exposed edges. Shadows under the rails, feet and consoles stay visible on Low.
- The active console lights the deck on High. Removing Vesper’s battery extinguishes the lens, its reflected light and the server indicators. Reduced motion skips the moving reflection and settles the shutters immediately.
- The [graphics guide](plan/lunar/GRAPHICS.md) covers the rendering techniques and the [offline lighting check](tests/lunar-light.py) measures the change in the iris and on the deck.

### Lunar crossing

- Start in the cockpit. Dock at the Observatory and read the [arrival briefing](game/src/star-brief.js) against the stars. The aircraft in the hangar stays grounded until a successful handover at Main. Its only outbound route leads to Vesper’s lunar data centre.
- Both [approaches](game/src/replay.js) support manual steering, touch controls, flight assist, pause and retry. The lunar approach requires earlier braking and a slower arrival. Esc pauses the current leg. The old free-flight simulator is disabled.
- The Moon is visible from the station. [Vega](game/src/motion.js) keeps pace alongside the engineer and meets their gaze. On the [lunar deck](game/src/lunar-world.js), she follows the walkable routes around the racks.
- The [three lunar consoles](game/src/lunar-tasks.js) ask you to protect the air supply, corroborate a relay reading and preserve the crew archive. Vesper speaks in [six new recordings](plan/audio/README.md) about her mission and her right to live. You can ask her about your sister and about forgiveness at the core. Removing the battery ends her last transmission. The lunar story runs separately from the three saved dispatch comparisons.
- The [manual landing check](tests/landing.py) exercises a missed approach and retry. The [offline campaign check](tests/campaign.py) covers both assisted flights, the departure lock, rejected actions at the lunar consoles, shutdown and restart. See the [play and test instructions](README.md#build-and-test).

### Raouf: Visual edition, third integration

Still in progress on `art/last-slot-edition`. The public build on `main` is unchanged.

- Every device now belongs to one maker: satin graphite, thin brass, sunk lapis and one engraved band. This covers the three desks, the flight recorder, the orrery, the service rover, the fuel pumps, the twin receivers, Vega and the seal.
- The Gate shows its answer as two upright gauges marked **Held** and **Spent**. A is always a square and B a circle, so neither depends on colour. On a phone the whole Gate screen is now in view.
- The wings are ice blue glass and turn gold only after a good handover. The thirty birds open into a second, larger pair of wings before they land.
- Daylight casts real shadows on the deck and shafts through the window. The dark floor mirrors the hall. Shadows that have not moved are kept, so a settled arrival view draws 36 calls and about 196,000 triangles, against 278 and 817,274 in the first release.
- The cockpit and the inbound station are rebuilt for the flight.
- The station opens behind the title and prepares its shaders together, so less is left to wait for after **Enter station**.
- One invalid pixel could spread into a black square over a console. The glow now ignores such pixels, and the shading that could produce one is guarded.
- OpenAI Codex found that a graphics card without floating-point colour lost its picture. That path draws directly now.
- **Verification** · 172 automated tests passed. In Chromium the full mission passed at 1280 × 720 and 390 × 844 with the new desks and hangar, before the last finish on the wings and Vega and before the new cockpit. The takeover and practice tests last passed before the new desks. The landing test, Low quality, Firefox and WebKit have not been rerun on this revision.

### Raouf: Visual edition, second integration

Still in progress on `art/last-slot-edition`. The public build on `main` is unchanged.

- Six rebuilt sections are in: the ribbed hall and dark stone deck, the Main, Gate and Archive consoles, the hangar bay and aircraft, the orbit with its clouds and city lights, the twin receivers, and the thirty birds of the good ending.
- Using a console now presses it. The gloved finger lands on the star key, the key sinks and lights, and the panel appears once it is down. With reduced motion the panel opens at once.
- Both endings keep their choices in reach. After a wrong order the result comes first and its filing notes follow. On phones the two result cards sit side by side.
- OpenAI Codex added the receiver drills, the decisions journal, the takeover timeline and the slot counter. It also found and fixed the drill that closed on resize and the sky texture that was lost after a flight.
- Test renders from every checkout now wait in one fair queue.
- **Verification** · 135 automated tests passed. In Chromium the full mission passed at 1280 × 720, and the takeover test passed at 1280 × 720 with full motion and at 390 × 844 with reduced motion. The full mission on a phone, the landing test, Low quality, Firefox and WebKit have not been rerun on this revision.

### Raouf: Visual edition, first integration

This is work in progress on the `art/last-slot-edition` branch. The public build on `main` is unchanged.

- The trace panel now shows the station’s own instrument, live, between the two saved records. The Left and Right arrow keys step back and forward.
- On phones, upright or sideways, each record carries a compact gate instead. OpenAI Codex designed and tested that pair in its gameplay lab. At 390 × 844 the whole trace fits on one screen.
- One tested mood now links the orbit, the deck and the instrument. Mechanisms finish their movement behind an open panel, and walking, flying and the trace share one motion setting.
- After a successful handover the result sits low on the screen, leaving the sunrise and both wings in view.
- The interface styles are split into title, HUD and journal files.
- **Verification** · 75 automated tests passed. The full mission passed in Chromium at 1280 × 720 and 390 × 844. The landing test, Low quality, Firefox and WebKit have not been rerun on this revision.

### The Gate and the three endings

- Finishing Middle keeps the pilot at the Gate until **Check receivers** opens the archive. An early visit points back to the console. Vega skips recordings the player already found.
- In the fictional rehearsal, trusting the credential gives Vesper control of the station. [The sequence](game/src/incursion.js) emits one attack per failed decision. Reduced motion goes directly to the aftermath. Leaving the window pauses the attack, and retrying clears it. The journal can receive the outcome while open.
- The [station counter](game/src/slot.js) tracks the live reservation independently of the saved comparison. The [ending checks](tests/incursion.py) verify the timeline, dismissal, retry and isolation from the other choices. The 3D effects and counter display require the corresponding visual integration.

### Recoverable repairs and receiver drills

- A missed acknowledgement can now be investigated through **L → Receiver drills**. The optional exercises have ten paths through three situations. The sender and receiver keep separate state. Explore an in-flight cancellation or a duplicate delivery without changing the historical evidence.
- **Decisions this shift** remembers the pilot’s first prediction, corrected diagnoses and dispatch choices. Back restores the evidence boundary for an unfinished timing.
- Returning to the rover preserves the current wiring. Undo reverses a turn and Hint uses the current board. The tape reader distinguishes the wrong signature from an outdated revision.
- [The circuit tests](tests/circuit.test.cjs) check all 16,384 orientations against a shortest-path search. [The browser exercise](tests/practice.py) covers muted keyboard and touch play, interrupted repairs, retries and a clean restart.

### Radio, flight and score

- Vega gained 11 recorded lines, bringing the total to 28. She now distinguishes the intercom from a visit to the window and gives directions to each missing log. Vesper’s ten messages follow her promise to the owner through all three endings.
- **L → Radio history** replays up to 40 transmissions in the current shift. **Pause → Audio mixer** separates voice, effects, music and ambience. The [sound guide](plan/audio/README.md) covers the controls and credits.
- Lockdowns change the score. The hangar simulator has a responsive engine, a brake and a docking sound. The sound of a loose buckle returns in the memorial scene.
- Seven effects were remastered. Five now begin within 10–14 ms of the start of their files at the measured threshold of −45 dBFS. This measures the recordings alone. Device and browser latency vary.
- **Verification** · 65 automated tests passed. Chromium runs at 1280 × 720 and 390 × 844 covered the mission, mix controls, muted captions, history, replay and restart. The landing test exercised a failed approach, braking and successful docking. The fixed-view player passed eight viewport runs, twelve pause trials and both archive fault tests.

### Offline artwork review · [76e178c](https://github.com/Raoof128/Simurgh-Observatory/commit/76e178ceba0319fb228997f448b16c94e82517ca)

The [review](Art-review.html) pairs eight game captures with concept art and indexes all 32 original plates. The images travel with the game. Open the HTML file after extracting the whole folder to compare the designs with the geometry, materials and lighting seen from the player’s camera. The review shows where the team adapted the designs for movement and legibility.

### Compass, deck chart and journal · [a0e1f19](https://github.com/Raoof128/Simurgh-Observatory/commit/a0e1f195a184e1ebd474bde4db187a7696effdfd)

The compass tracks the current objective. Open the [deck chart](game/views/chart.jpg) with **M** to see your heading, the accessible stations and the crossings Vesper has closed. The engineer’s journal (**L**) brings the order and recovered recordings together. The mission consoles, power puzzle and flight instruments share the revised controls and locally bundled [Outfit typeface](game/type/README.md).

### First public build · [f1ddd8e](https://github.com/Raoof128/Simurgh-Observatory/commit/f1ddd8e4678fdf0ad94e6b839721a14987f97148)

- Explore the hub and hangar in Three.js r180. Follow Vega, recover Control’s order and get through two lockdowns. Three dispatch decisions lead to different outcomes. Finding all four flight logs reveals a personal epilogue after a successful handover.
- Visit the aircraft to fly a crosswind approach. The simulator is a separate activity. You can also watch the optional 110-second arrival film.
- The [soundtrack](plan/audio/README.md) includes an original score, room tone, interaction cues and 17 spoken Vega lines. Vesper communicates through captions and a mechanical signal.
- The [fixed-view edition](plan/prototype/index.html) remains playable. Both editions check the packaged record before accepting evidence. The [audit](plan/audit/README.md) documents what changed after the original storyboard tests.

## Earlier verification at the HUD milestone

| Check | Observed result |
|---|---|
| `npm test` with the revised HUD | 53 passed, including comparisons with the packaged records, failure handling, sound cues and a fresh in-memory bundle build. |
| [First-person route](tests/route.py) in desktop Chromium at 1280 × 720 and 390 × 844 | Completed both lockdowns, incorrect filing and recovery, all three endings and all four logs. |
| [Flight](tests/landing.py) | Paused and skipped the arrival film, flew a missed approach, docked successfully and returned to the investigation. |
| Touch emulation | Entered and exited the simulator at 320 × 640, 844 × 390 and 390 × 844. Physical phone testing remains open. |
| [Fixed-view regression checks](plan/audit/README.md) | Completed eight viewport runs and twelve startup pauses. Missing and altered records both prevented filing. All 27 captions appeared during uninterrupted playback. |

The game replays three saved comparisons from Project Simurgh. The fictional mission adds choices around those records. These checks cover local game behavior. They do not establish how a live agent would behave or whether the interface improves human judgment.
