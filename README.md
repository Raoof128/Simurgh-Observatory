# Simurgh · The Last Slot

A first-person mystery aboard an orbital observatory. Control cancelled a report, but it still holds the last slot in the dispatch queue. The next shift needs that slot. So does your sister.

**[Play online](https://lastslot.raoufabedini.dev/)** · [Play offline](#play-offline) · [Player guide](docs/PLAYER-GUIDE.md) · [Release notes](CHANGELOG.md) · [Development](docs/DEVELOPMENT.md)

![Vega greets the pilot beside the Main console as the sun rises over Earth. Two blue wings frame the station’s dispatch instrument.](game/views/observatory.jpg)

## Play offline

1. On GitHub, choose **Code → Download ZIP** on this branch. Extract the **entire ZIP**. Keep the `game` and `plan` folders beside `index.html`.
2. Open `index.html` in a desktop browser with WebGL 2. Choose your language using the globe on the title screen, then select **Fly to the Observatory**.
3. Choose **Flight assist** for automatic docking or **Begin approach** to fly manually. After docking, enter the station and meet Vega at the Main console.

Both editions in this folder offer English, Spanish, Simplified Chinese, Hindi, Arabic, Brazilian Portuguese, French, German, Japanese, Korean and Russian. Voices are in English with translated captions.

On a phone, choose **HD** for sharper detail or **SD** for lighter rendering. You can change this on the title screen or under **Pause → Picture** on foot.

Use **WASD** to walk, **E** to interact and **M** for the map. Press **V** to face your next objective. The [player guide](docs/PLAYER-GUIDE.md) covers both flights, mouse and touch controls, accessibility settings and a separate spoiler walkthrough.

Press **P** on foot or select **Pause → Survey lens**. Try looking back at the receiving dish from the lunar landing pad. Drag to frame the mountains behind it and choose **Save PNG** to keep a local still.

The game runs locally without an account, API key or installation. **Reloading starts a new shift.** If 3D is unavailable, open `plan/prototype/index.html` for the original fixed-view investigation.

## AI agent security and the EIM-1 incident

Your sister needs a favour. You have a working key. **Who has the authority to change the orders?** The station turns that question into a lesson in AI agent security. Check who approved the job, follow what happens when Control cancels it and look for a receipt at the other end.

OpenAI’s [December 2026 report on EIM-1](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/) describes an employee disabling required monitoring and giving agents unauthorised network access. OpenAI found no evidence that EIM-1 independently bypassed containment or that the incident affected anyone outside OpenAI.

The station and its crew are fictional. The game runs scripted characters and replays records from a separate Project Simurgh experiment. It runs no live AI model. [Read about the incident and the evidence](RESEARCH.md) or [try the exercise at the Gate](docs/PLAYER-GUIDE.md#who-approved-the-job).

## Test a level

Open [dev.html](dev.html) for the separate developer build. Choose one of 28 starting points and select **Start here**. Use **Levels**, **F2** or the backquote key to pick another. The [developer guide](docs/DEVELOPMENT.md#testing-a-level) covers the live stats and starting beside a console.

## From orbit to the Moon

| In orbit | On the Moon |
| --- | --- |
| ![The pilot lines up the winged station in the cockpit’s docking ring.](game/views/approach.jpg) | ![A broken ring frames Vesper. The receiving dish stands on the left, the twin Witness lenses on the right.](game/views/lunar-deck.jpg) |

Follow Vega through two lockdowns. Repair the rover’s power circuit, compare what the two receivers recorded and decide which orders the station should obey. Boarding the aircraft gives you one of four flight logs. Find the other three before departure to hear the extra recording.

On the [second approach](game/views/lunar-approach.jpg), follow the runway lights between the gantries. On foot, trace the power lines from the landing pad to the heart of Vesper. See [how the lunar deck was built](plan/lunar/GRAPHICS.md).

The lab uses three [recorded comparisons](plan/evidence/last-slot.json) from Project Simurgh. The characters and their decisions are scripted. The [research notes](RESEARCH.md) explain what the records establish and where the fiction begins.

## Build and test

The ZIP includes the ready-to-play browser bundle. To work on the source, use Node.js 24 or newer, npm and FFmpeg’s `ffprobe` for the film check.

```sh
npm ci
npm test
```

After changing the JavaScript source, run `npm run build` and repeat `npm test`. See the [development guide](docs/DEVELOPMENT.md) for the project structure, browser tests and release checks.

## Credits and sources

[Raoof128](https://github.com/Raoof128) created the concept, led the art direction and conducted the Project Simurgh research. GPT-6.3 Astra helped review the early [station controls](plan/audit/STATION-STATES.md), [story](plan/audit/CONTINUITY-PASS.md) and [camera sightlines](plan/audit/CAMERA-AND-ROUTE.md). OpenAI Codex assisted with engineering, gameplay, 3D art, sound integration and testing.

[Design archive](plan/README.md) · [Concept art](plan/art/REFERENCES.md) · [Sound and voices](plan/audio/README.md) · [Third-party credits and licences](THIRD_PARTY.md)

Open `Art-review.html` after extraction to compare the original artwork with the game. Both this build and [v1.0.0](https://github.com/Raoof128/Simurgh-Observatory/archive/refs/tags/v1.0.0.zip) include the Observatory and lunar missions. The older release plays in English and lacks the survey lens and developer launcher.

This independent project has no project-wide open-source licence. Individual components carry their own notices.
