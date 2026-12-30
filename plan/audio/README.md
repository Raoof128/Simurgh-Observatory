# Sound credits

The team used OpenAI Sound in Codex to generate the original instrumental score, station ambience, effects and synthetic voices for Vega and Vesper. The game plays local files and needs no audio service or API key.

OpenAI Sound also supplied the five original recordings for the [arrival film](../intro/Flight.mp4). We edited the opening narration and return transmission to fit the shots, layered in the cabin, boost and landing sounds, then mixed the score underneath.

OpenAI announced the feature in its [December 23, 2026 release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes). Its [Sound guide](https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex) covers instrumental music, effects, ambience and synthetic speech.

## What to listen for

- **Rover circuit.** Each successful turn makes a [short mechanical click](../../game/assets/detent.mp3). The [switch recipe](../../tools/atelier/rover-switch.mjs) uses six original noise and resonance layers rendered offline with [PlinkFX 0.3.0](https://github.com/maximilianfeix/plinkfx). The cap seats at 8.38 ms and the spring settles within 61 ms. PlinkFX publishes its engine under MIT and its sound library under CC0. Only the 48 kHz mono MP3 enters the game. The effects slider and the automatic dip under speech both apply.

- **Vega.** Her [29 recordings](vega/) have [matching captions](../../game/src/lines.js). The [mixer](../../game/src/audio.js) lowers the score, room tone and effects during speech.
- **Vesper at the Observatory.** All ten [station messages](../../game/src/vesper.js) continue her lunar voice. A [mechanical signal](../../game/assets/vesper.mp3) identifies the channel. At Main, choose **Connect to lab** to hear Vesper [ask for the key](../../game/assets/station-lock.mp3) over the [lockdown score](../../game/assets/tension.mp3). Vega [challenges the bargain](vega/one-door.mp3), then [directs you to the recorder](vega/blocked.mp3) if you still need directions. Use the recorder to hear [Vesper explain her signature](../../game/assets/station-recorder.mp3).
- **Vesper on the Moon.** Inside the data centre, Vesper speaks directly to you. The six recordings cover [her mission](../../game/assets/lunar-intro.mp3), [the two witnesses](../../game/assets/lunar-witness.mp3), [the right to live](../../game/assets/lunar-core.mp3), [her promise to your sister](../../game/assets/lunar-promise.mp3), [her plea for forgiveness](../../game/assets/lunar-right.mp3) and [your mother’s question](../../game/assets/lunar-final.mp3). Each is a local 48 kHz mono MP3 with a [matching caption](../../game/src/vesper.js). Pulling the battery cuts off her voice, even in the middle of a sentence.
- **The aircraft.** Steering and speed change the [engine loop](../../game/assets/motor.mp3). The braking cue sounds at 30 metres on approach to the Observatory and 34 metres on approach to the Moon. Listen for the [brake](../../game/assets/brake.mp3) as it engages and the [clamps](../../game/assets/dock.mp3) on a safe landing.
- **The window.** The [buckle and bell](../../game/assets/buckle.mp3) connect the fuel pump log to a [piano and cello ending](../../game/assets/remembrance.mp3). Complete a successful handover and collect four logs to hear it. **Play the window recording** repeats it from the journal.
- **Both editions.** The first-person game and [fixed-view storyboard](../prototype/index.html) share two loops and twelve short cues. Listen for the difference between dispatch and delivery. The [event rules](../prototype/sound.js) play `send` when a release occurs and `receive` when the receiver confirms arrival. If both wings report the same event together, you hear it once. Dispatch is centred. In the 3D game, the Middle trial has a [right-side confirmation](../../game/assets/receive-right.mp3) when only the right receiver accepts the message. Stepping back or switching trials stops the previous event sound.

## Adjust and review the mix

In the first-person game choose **Pause → Audio mixer**. The **Voice** slider sets the level for both Vega and Vesper. **Effects** covers machinery, steps, flight sounds and Vesper’s station signal. **Ambience** controls the station room tone. **Music** controls the station, lockdown and ending scores. **Reset** restores the four channel levels. The master sound switch also covers the premixed film. The fixed-view edition has its own sound switch.

You can play muted. The [flight captions](../intro/Flight.vtt), speaker labels and visible receiver records carry the information you need. Open **L → Radio history** to replay a message. Starting a new shift clears the list.

Run `node --test tests/mixer.test.cjs tests/lunar-audio.test.cjs` from the repository root to check speaker timing, early arrival, muted captions and battery cutoff.

For the [browser check](../../tests/audio.py), run `python3 tests/audio.py` from the repository root after the [Playwright setup](../../docs/DEVELOPMENT.md#browser-tests). The test observes local media playback, checks independent settings, compares muted captions with the journal and confirms that a restart clears prior messages. The [2026 references](../../RESEARCH.md#sound-and-dialogue--2026-references) explain the listening and timing checks.
