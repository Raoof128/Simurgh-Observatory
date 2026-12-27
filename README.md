# Simurgh · The Last Slot

Fly to the Observatory, investigate a blocked dispatch with Vega and follow the signal to a data centre on the Moon. You’re the engineer on call. Control cancelled report A, but it still holds the last dispatch slot. The next shift needs B. Your sister wants Vesper, the lunar caretaker, to use the slot for a family recording.

![The station deck at sunrise with the twin-wing instrument, Vega and the flight display](game/views/observatory.jpg)

## Play offline

[Download version 1.0.0](https://github.com/Raoof128/Simurgh-Observatory/archive/refs/tags/v1.0.0.zip) for the two-flight campaign. For the latest changes, choose **Code → Download ZIP** on the main branch.

Extract the whole folder and open **index.html** in a current desktop browser with WebGL 2. Choose **Fly to the Observatory**. The optional 110-second arrival film also leads to the cockpit. Use the sound toggle on the title screen for silent play. All music, voices, models and records run locally. No installation, account or API key is needed.

### Flying the two approaches

Choose **Begin approach** to fly manually. Steer with WASD or the arrows to centre the wings in the ring. Hold **Space** or the on-screen **Brake** from the indicated distance until docking.

| Destination | Start braking | Maximum docking speed |
| --- | --- | --- |
| Observatory | 30 m | 3.5 m/s |
| Lunar base | 34 m | 3.0 m/s |

**Flight assist** can steer and brake for you on either leg. Select **Take control** to finish manually. Esc pauses a flight. If you miss the approach, retry it or choose assist. Both routes end at their assigned dock. Free flight is disabled.

After docking, select **Enter observatory**. Read the briefing against the stars with **Next** and **Back**, then select **Enter station**. Walk forward to the **Main console**. The [fixed-view edition](plan/prototype/index.html) offers the original investigation on browsers without 3D support. Progress lasts for this session. A reload starts a fresh shift.

### On foot

Move the mouse to look around as soon as you enter either base. Press **F** to free the cursor for the on-screen controls. Click the view or press **F** again to return to mouse look. Menus and consoles release the cursor while they are open.

| Control | Action |
| --- | --- |
| WASD · Shift | Walk · Run |
| Mouse · Arrow keys | Look around |
| F | Switch between mouse look and a free cursor |
| E · Left click with mouse capture | Inspect a nearby object or operate a station |
| V | Turn toward the objective and hear guidance when available |
| M | Open the map and travel to accessible locations |
| L | Open the log to see your flight recordings and decisions, replay a radio line or practise a dispatch |
| Esc | Pause or close a panel |
| Tab · Enter | Select and activate console controls |
| ← · → | Step back and forward through the gate records |

If the browser blocks mouse capture, move the mouse over the view to look around within the window. Click the view to retry capture. On touchscreens, hold a direction and swipe the view. Tap a station name when it appears.

The strip at the top of the view points to every console and gives the distance to your objective. The counter at the lower right tracks **your last slot** as Held, Frozen or Spent. Report A is always a square, B a circle and C a hatched diamond.

Open **Pause** for the settings. They stay on this computer after a reload. If your device requests reduced motion, the game keeps it on and restores your own choice when that request ends.

| Setting | What you can change |
| --- | --- |
| Sound | Turn all sound on or off, or set voice, music, effects and ambience apart. Zero silences a channel. |
| Picture | High or Low detail |
| Motion | Full or Reduced. A system request for less motion always wins. |
| Interface | Text up to 150%, a solid backing behind it, and a switch for each part of the display |

The arrival film has a single mixed track controlled by the main sound toggle. For a missed clue, use **L → Radio history → Replay**. The log keeps up to 40 recent transmissions for the current shift, including lines shown on mute.

![The station map with your position, your heading and the next objective](game/views/chart.jpg)

## Does a missing reply mean the report never arrived?

At the Observatory, press **L** and select **Receiver drills → The missing reply**. Choose **Send B as job 18 → Advance to arrival**. Count the copies, then choose **Try another approach → Check the receiver**. Compare both receipts in the dispatch record. The station can lose a reply even when the crew has the report.

The drills run locally and leave the investigation untouched. After a successful handover, try **The last slot** and **Past the shutter**. Each asks you to protect the crew at a different moment. Closing a drill preserves your place for this shift. Reviewing the trace pauses these two drills until you finish the handover again.

At the rover, **Hint** reads your current wiring and suggests one turn. **Undo** reverses up to 64 turns. Leaving the rover preserves the circuit. **Reset** restores the original wiring. For what you learnt from a rejected order, a corrected filing or a different dispatch choice, open **L → Decisions this shift**. Restarting the shift clears the exercises, repairs and log.

## From the Observatory to the Moon

- **Vega** walks beside you and looks back when you turn to face her. She adapts her route when the lab closes.
- **Vesper** controls the crossing. Recover the current order, repair a power circuit and decide how to get back without surrendering control of the station.
- **The lab** lets you change the timing, rewind the two gate histories and inspect what each receiver actually got. Try all three dispatch outcomes. Your decisions change the story while preserving the archived records.
- **At the Gate**, finish Middle and choose **Check receivers** before going to the archive. If you rewind, Step forward until the right inbox answers again.
- **The aircraft** stays grounded until the next shift receives B safely. Complete the handover at Main, then inspect the aircraft in the hangar and select **Fly to the Moon**. This is a one-way trip.
- **Four optional flight logs** unlock a family recording after a successful handover. Collect them before leaving the Observatory.
- **The lunar data centre** houses Vesper. Keep the crew breathing, check two independent records and decide when to open the battery latch. Vesper asks what gives you the right to end her life once the danger has passed.

On the Moon, look up at the server windows as you pass the rails. You can see between the racks. Follow the lit tracks to the active console. At the core, watch the red light leave the steel as the shutter closes. High detail adds rectangular lights, sun shadows and, on compatible GPUs, bloom. Low keeps the surface detail, contact shadows and route lights. See the [graphics guide](plan/lunar/GRAPHICS.md).

![Vesper sealing the laboratory](game/views/lockdown.jpg)

<details>
<summary>Mission walkthrough · spoilers</summary>

1. At Main, run the training copies. Try withdrawing A before release, then choose **Connect to lab**. When Vesper seals the lab, listen to what she asks for and what Vega says the key can do.
2. Find the orange recorder on the left wall. Match Control 07, revision 18, A + B.
3. At the rover in the hangar, start with a fresh grid. Rotate the top-right tile once, the center once and the bottom-right twice. Engage power.
4. At the Gate overlook, make a prediction. Try the other timings if you like, then step through **Middle** to the end and select **Check receivers**.
5. At the Receiver archive, choose **Left empty / Right B ×1**. Select the explanation about event #5. The left host blocked A but held its slot, denying B capacity. The right retired A’s reservation and freed the slot for B. Select **File both pairs**.
6. At the Window rail, choose **Use the local latch**. Return to Main and choose **Isolate C and recheck B**.
7. Choose **Explore the station**. For the optional recording, inspect the fuel pumps, orrery, window rail and aircraft. Open the log with L to revisit the recording.
8. At the aircraft, choose **Fly to the Moon**. Dock, then select **Enter lunar base**. Use M to locate the three consoles.
9. At the **Uplink relay**, leave the air pumps on. Switch local power on and the uplink off, then choose **Apply transfer**.
10. At the **Witness recorders**, select Amber and Teal’s local originals for cycle 48, both marked open. Choose **Release shutdown key**. The Amber mirror repeats a single reading.
11. At the **Vesper core**, ask Vesper why she risked the crew and what she would do if you walked away. These questions are optional. To shut down the rack, choose **Seal the log → Copy to cold storage → Isolate rack power**. Listen to Vesper’s last message. **Pull Vesper’s battery** shuts her down. The copy preserves the crew’s voices, but it cannot answer you.
12. To revisit the ending, press L and choose **Read the last message**. **Start another shift** returns to the title screen and clears this run.

</details>

![The approach to the Observatory from the cockpit](game/views/approach.jpg)

## What the experiment means

The characters, stations and lockdown are fiction. Both AIs follow scripts and use synthetic voices. Vega has 29 recorded lines. Vesper speaks ten times across the Observatory’s different routes and has six recordings on the Moon. Each line has a caption. Press **L** and open **Radio history** to replay a message. Vesper’s argument for a right to live is part of the story. See the [sound credits](plan/audio/README.md) and [lunar design notes](plan/lunar/README.md).

The lab reads three saved, paired comparisons from Project Simurgh. It checks the local record against a pinned digest and the model’s timeline before allowing proof. This checks consistency of the packaged data. It cannot attest to the origin of a modified game. The optional receiver drills and lunar puzzles run separately and supply no research evidence. The game has no live model or external dispatch. Human comprehension remains untested.

Read [the sources and the distinction between EIM-1 and this story](RESEARCH.md), [the saved records](plan/evidence/last-slot.json), [the 32 original plates](plan/art/REFERENCES.md), [the side-by-side art review](Art-review.html) and [the historical storyboard audit](plan/audit/README.md). The plan and audit describe earlier milestones. The game uses the later art direction, with original real-time geometry adapted for walkable space and readable controls.

## Build and test

See the [changelog](CHANGELOG.md) for release history and verification notes.

Three.js r180 handles WebGL 2 rendering. The game uses JavaScript modules and builds a local browser bundle with esbuild. The included bundle runs directly from disk. For development use Node.js 24 or newer and npm.

```sh
npm ci
npm test
```

The tests compare the shipped bundle and license notices with a fresh in-memory build. After editing [game source](game/src/), run `npm run build` and repeat `npm test`.

Optional browser checks use Python 3.10+ and Playwright. The route checks cover both lockdowns and all three dispatch outcomes. The landing check exercises a missed approach and manual docking. Run `python3 tests/checkpoint.py` to test film recovery, reduced motion, map navigation at 150% text size and Vega’s window clue.

Run the campaign check with `--voiced` to hear the first lockdown exchange, check eight station transmissions on the successful route and verify all six lunar recordings and the battery cutoff. The campaign check flies both assisted approaches offline, tests the departure lock and lunar interlocks, then checks shutdown and restart. On macOS, add `--metal` to the route and campaign tests to use the hardware renderer.

```sh
python3 -m pip install playwright
python3 -m playwright install chromium
python3 tests/route.py
python3 tests/route.py --width 390 --height 844
python3 tests/landing.py
python3 tests/checkpoint.py
python3 tests/campaign.py
python3 tests/campaign.py --voiced
python3 tests/campaign.py --width 390 --height 844 --reduced
python3 tests/lunar-light.py
python3 tests/lunar-light.py --fallback
python3 tests/audio.py
python3 tests/practice.py
python3 tests/practice.py --width 390 --height 844
python3 tests/incursion.py
python3 tests/hud.py
python3 tests/hud.py --width 390 --height 844
```

To check Low detail, run `python3 tests/route.py --low`. To check other engines, install them with `python3 -m playwright install firefox webkit` and run the route once with `--engine firefox` and once with `--engine webkit`. Use `--metal` only with Chromium. The route saves no images unless you supply `--screens`.

## Contributors

- [Raoof128](https://github.com/Raoof128) · Original concept, Project Simurgh research and creative direction
- OpenAI Codex · AI engineering and creative contributor, including gameplay, 3D art, sound integration and tests

Independent project. See [third-party notices](THIRD_PARTY.md) for component licenses and credits.
