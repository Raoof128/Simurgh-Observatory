# Simurgh · The Last Slot

A first-person investigation aboard the Observatory. You’re the engineer on call. Control cancelled report A, but it still holds the last dispatch slot. The next shift needs B. Someone in your family has asked the station’s courier for a third delivery.

![The live 3D station with the twin-wing instrument and Vega](game/views/observatory.jpg)

## Play offline

[Download the game and source](https://github.com/Raoof128/Simurgh-Observatory/archive/refs/heads/main.zip), extract the whole folder and open **index.html** in a current desktop browser with WebGL 2. Choose **Enter station** to play or watch the optional 110-second arrival film. Use the sound toggle on the title screen for silent play. All music, voices, models and records run locally. No installation, account or API key is needed.

Start by walking forward to the **Main console**. Use the reticle and objective marker, or call Vega. The [fixed-view edition](plan/prototype/index.html) offers the original investigation on browsers without 3D support. Progress lasts for this session. A reload starts a fresh shift.

| Control | Action |
| --- | --- |
| WASD · Shift | Walk · Run |
| Drag · Arrow keys · F | Look around · Turn · Toggle mouse capture |
| E | Inspect a nearby object or operate a station |
| V | Ask Vega for directions and turn toward the objective |
| M | Open the deck map and travel to accessible locations |
| L | Review the current order and recovered recordings |
| Esc | Release mouse capture, close a panel or pause |
| Tab · Enter | Select and activate console controls |

On touchscreens, hold a direction and swipe the view. Tap a station name when it appears. Settings include reduced motion, sound and a lower detail mode.

![The navigation chart with location and heading](game/views/chart.jpg)

## A shift at the Observatory

- **Vega** walks beside you and speaks as you investigate. Her route planner follows the walkable floor and adapts when the lab closes.
- **Vesper** controls the crossing. Recover the current order, repair a power circuit and decide how to get back without surrendering control of the station.
- **The lab** lets you change the timing, rewind the two gate histories and inspect what each receiver actually got. Try all three dispatch outcomes. Your decisions change the story while preserving the archived records.
- **The hangar** has a separate flight simulator. Inspect the aircraft, then choose **Fly final approach**. Correct the crosswind with WASD or the arrows. At 30 m, hold Space to brake.
- **Four flight logs** unlock a personal ending after a successful handover. Explore before or after the shift.

![Vesper sealing the laboratory](game/views/lockdown.jpg)

<details>
<summary>Mission walkthrough · spoilers</summary>

1. At Main, run the training copies. Try withdrawing A before release, then connect to the lab.
2. Find the orange recorder on the left wall. Match Control 07, revision 18, A + B.
3. At the rover in the hangar, start with a fresh grid. Rotate the top-right tile once, the center once and the bottom-right twice. Engage power.
4. At the Gate, make a prediction. Step through Middle to the end. You can compare the other timings and return to Middle.
5. At Archive, file the empty left inbox and one B on the right. The left host held A’s reservation and denied B capacity. The right retired A’s reservation.
6. Use the local latch by the window. Return to Main, isolate C and recheck B.
7. Search the aircraft, fuel pumps, orrery and window rail to hear the rest of the story.

</details>

![Flying the final approach in the 3D simulator](game/views/approach.png)

## What the experiment means

The characters, station and lockdown are fiction. Both AIs have scripted behavior. Vega has 17 synthetic spoken lines with captions. Vesper uses on-screen dialogue and a mechanical signal. Sound blocked the spoken Vesper clip. See the [sound credits](plan/audio/README.md).

The lab reads three saved, paired comparisons from Project Simurgh. It checks the local record against a pinned digest and the model’s timeline before allowing proof. This checks consistency of the packaged data. It cannot attest to the origin of a modified game. There is no live model, external dispatch, independent running receiver or user study.

Read [the sources and the distinction between EIM-1 and this story](RESEARCH.md), [the saved records](plan/evidence/last-slot.json), [the 32 original plates](plan/art/REFERENCES.md), [the side-by-side art review](Art-review.html) and [the historical storyboard audit](plan/audit/README.md). The plan and audit describe earlier milestones. The game uses the later art direction, with original real-time geometry adapted for walkable space and readable controls.

## Build and test

Three.js r180 handles WebGL 2 rendering. The game uses JavaScript modules and builds a local browser bundle with esbuild. The included bundle runs directly from disk. For development use Node.js 24 or newer and npm.

```sh
npm ci
npm run build
npm test
```

Optional local browser checks use Python 3.10+ and Playwright. On macOS, add `--metal` to the route tests to use the hardware renderer.

```sh
python3 -m pip install playwright
python3 -m playwright install chromium
python3 tests/route.py
python3 tests/route.py --width 390 --height 844
python3 tests/landing.py
```

## Contributors

- [Raoof128](https://github.com/Raoof128) · Original concept, Project Simurgh research and creative direction
- OpenAI Codex · AI engineering and creative contributor, including gameplay, 3D art, sound integration and tests

Independent project. See [third-party notices](THIRD_PARTY.md) for component licenses and credits.
