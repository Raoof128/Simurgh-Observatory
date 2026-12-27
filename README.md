# Simurgh · The Last Slot

A first-person investigation aboard the Observatory. You’re the engineer on call. Control cancelled report A, but it still holds the last dispatch slot. The next shift needs B. Someone in your family has asked the station’s courier for a third delivery.

![The live 3D station with the twin-wing instrument and Vega](game/views/observatory.jpg)

## Play offline

For the receiver drills, choose **Code → Download ZIP** on this branch. You can also [download the stable edition from main](https://github.com/Raoof128/Simurgh-Observatory/archive/refs/heads/main.zip).

Extract the whole folder and open **index.html** in a current desktop browser with WebGL 2. Choose **Enter station** to play or watch the optional 110-second arrival film. Use the sound toggle on the title screen for silent play. All music, voices, models and records run locally. No installation, account or API key is needed.

Start by walking forward to the **Main console**. Use the reticle and objective marker, or call Vega. The [fixed-view edition](plan/prototype/index.html) offers the original investigation on browsers without 3D support. Progress lasts for this session. A reload starts a fresh shift.

| Control | Action |
| --- | --- |
| WASD · Shift | Walk · Run |
| Drag · Arrow keys · F | Look around · Turn · Toggle mouse capture |
| E | Inspect a nearby object or operate a station |
| V | Ask Vega for directions and turn toward the objective |
| M | Open the deck map and travel to accessible locations |
| L | Review decisions, practise a dispatch or replay a radio exchange |
| Esc | Release mouse capture, close a panel or pause |
| Tab · Enter | Select and activate console controls |

On touchscreens, hold a direction and swipe the view. Tap a station name when it appears. Open **Pause** to reduce motion, toggle sound or lower the detail level.

Open **Pause → Audio mixer** to set voice, music, effects and ambience independently. Zero silences a channel. The arrival film has a single mixed track controlled by the main sound toggle. For a missed clue, use **L → Radio history → Replay**. The journal keeps up to 40 recent transmissions for the current shift, including lines shown on mute.

![The navigation chart with location and heading](game/views/chart.jpg)

## Does a missing reply mean the report never arrived?

Choose **Enter station**, press **L** and select **Receiver drills → The missing reply**. Choose **Send B as job 18 → Advance to arrival**. Count the copies, then choose **Try another approach → Check the receiver**. Compare both receipts in the dispatch record. The station can lose a reply even when the crew has the report.

The drills run locally and leave the investigation untouched. After a successful handover, try **The last slot** and **Past the shutter**. Each asks you to protect the crew at a different moment. Closing a drill preserves your place for this shift. Reviewing the trace pauses these two drills until you finish the handover again.

At the rover, **Hint** reads your current wiring and suggests one turn. **Undo** reverses up to 64 turns. Leaving the rover preserves the circuit. **Reset** restores the original wiring. For what you learnt from a rejected order, a corrected filing or a different dispatch choice, open **L → Decisions this shift**. Restarting the shift clears the exercises, repairs and journal.

## A shift at the Observatory

- **Vega** walks beside you and speaks as you investigate. Her route planner follows the walkable floor and adapts when the lab closes.
- **Vesper** controls the crossing. Recover the current order, repair a power circuit and decide how to get back without surrendering control of the station.
- **The lab** lets you change the timing, rewind the two gate histories and inspect what each receiver actually got. Try all three dispatch outcomes. Your decisions change the story while preserving the archived records.
- **At the Gate**, finish Middle and choose **Check receivers** before going to the archive. If you rewind, Step forward until the right inbox answers again.
- **The hangar** has a separate flight simulator. Inspect the aircraft, then choose **Fly final approach**. Steer with WASD or the arrows to keep the wing marker inside the ring. At 30 m, hold Space or **Brake** to dock at 3.5 m/s or less. Press Esc to return to the deck without losing progress.
- **Four flight logs** unlock a personal ending after a successful handover. Explore before or after the shift.

![Vesper sealing the laboratory](game/views/lockdown.jpg)

<details>
<summary>Mission walkthrough · spoilers</summary>

1. At Main, run the training copies. Try withdrawing A before release, then connect to the lab.
2. Find the orange recorder on the left wall. Match Control 07, revision 18, A + B.
3. At the rover in the hangar, start with a fresh grid. Rotate the top-right tile once, the center once and the bottom-right twice. Engage power.
4. At the Gate overlook, make a prediction. Try the other timings if you like, then step through **Middle** to the end and select **Check receivers**.
5. At the Receiver archive, choose **Left empty / Right B ×1**. Select the explanation about event #5. The left host blocked A but held its slot, denying B capacity. The right retired A’s reservation and freed the slot for B. Select **File both pairs**.
6. At the Window rail, choose **Use the local latch**. Return to Main and choose **Isolate C and recheck B**.
7. Inspect the aircraft, fuel pumps, orrery and window rail. Open the engineer’s log with L to read the epilogue.

</details>

![Flying the final approach in the 3D simulator](game/views/approach.png)

## What the experiment means

The characters, station and lockdown are fiction. Both AIs have scripted behavior. Vega has 28 synthetic spoken lines with captions. Vesper uses ten written radio messages and a mechanical signal. Sound blocked the spoken Vesper clip. See the [sound credits](plan/audio/README.md).

The lab reads three saved, paired comparisons from Project Simurgh. It checks the local record against a pinned digest and the model’s timeline before allowing proof. This checks consistency of the packaged data. It cannot attest to the origin of a modified game. The optional drills use a separate in-memory receiver simulation. They supply no research evidence. The game has no live model or external dispatch. Human comprehension remains untested.

Read [the sources and the distinction between EIM-1 and this story](RESEARCH.md), [the saved records](plan/evidence/last-slot.json), [the 32 original plates](plan/art/REFERENCES.md), [the side-by-side art review](Art-review.html) and [the historical storyboard audit](plan/audit/README.md). The plan and audit describe earlier milestones. The game uses the later art direction, with original real-time geometry adapted for walkable space and readable controls.

## Build and test

See the [changelog](CHANGELOG.md) for release history and verification notes.

Three.js r180 handles WebGL 2 rendering. The game uses JavaScript modules and builds a local browser bundle with esbuild. The included bundle runs directly from disk. For development use Node.js 24 or newer and npm.

```sh
npm ci
npm test
```

The tests compare the shipped bundle and license notices with a fresh in-memory build. After editing [game source](game/src/), run `npm run build` and repeat `npm test`.

Optional browser checks use Python 3.10+ and Playwright. The route checks cover both lockdowns and all three endings. The landing check flies a missed approach and a successful docking. On macOS, add `--metal` to the route tests to use the hardware renderer.

```sh
python3 -m pip install playwright
python3 -m playwright install chromium
python3 tests/route.py
python3 tests/route.py --width 390 --height 844
python3 tests/landing.py
python3 tests/audio.py
python3 tests/practice.py
python3 tests/practice.py --width 390 --height 844
python3 tests/incursion.py
```

To check Low detail, run `python3 tests/route.py --low`. To check other engines, install them with `python3 -m playwright install firefox webkit` and run the route once with `--engine firefox` and once with `--engine webkit`. Use `--metal` only with Chromium. The route saves no images unless you supply `--screens`.

## Contributors

- [Raoof128](https://github.com/Raoof128) · Original concept, Project Simurgh research and creative direction
- OpenAI Codex · AI engineering and creative contributor, including gameplay, 3D art, sound integration and tests

Independent project. See [third-party notices](THIRD_PARTY.md) for component licenses and credits.
