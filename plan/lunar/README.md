# Simurgh / Lunar approach

The Observatory approach teaches the pilot to centre the wings and judge closing speed. Through a [hub window](../../game/src/moon-window.js), the pilot can see the Moon before the second flight unlocks. The lunar approach uses the same controls, with an earlier braking cue.

## Reading the terrain

On 6 April 2026, the Artemis II crew observed long shadows along the terminator, the boundary between lunar day and night. [NASA’s mission report](https://www.nasa.gov/news-release/NASA-welcomes-record-setting-artemis-ii-moonfarers-back-to-earth/), updated 7 May 2026, attributes these shadows to low-angle sunlight. [NASA Earth Observatory’s Earthset photograph](https://science.nasa.gov/earth/earth-observatory/earthset-from-the-lunar-far-side/), published 10 April 2026, shows a crescent Earth disappearing behind the horizon from Orion’s moving viewpoint.

In the game, a low sun picks out crater rims and the habitat casts a long shadow. We enlarge Earth for small screens. To check a lighting change, hold the cockpit view and exposure fixed at the braking cue and compare how easily the pilot can pick out the pad. This adapts the comparison in [Thomas Ricouard’s Afterlight lighting study, 13 December 2026](https://developers.openai.com/blog/building-afterlight-with-astra).

## Flying both legs

Xbox recommends alternatives to sustained inputs and ways to adjust individual challenges in [Guideline 107 on input](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-107-input) and [Guideline 108 on difficulty](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-108-difficulty-options), both updated 7 December 2026.

In [manual flight](../../game/src/replay.js), steer with the keyboard or touch controls. Hold the brake from 30 m at the Observatory or 34 m at the Moon. **Flight assist** handles steering and braking through the same docking checks. **Take control** returns the aircraft to the pilot mid-flight. A missed approach identifies which correction to practise.

## Story spoilers · Vesper’s last request

In this fiction, Vesper promised to keep the crew’s voices alive. She signs her own order to reconnect. Her signature identifies the sender. Who gave her permission to reopen the link? The [three lunar consoles](../../game/src/lunar-tasks.js) ask the pilot to keep air flowing, corroborate the relay state with independent readings and preserve the recordings before isolating the rack.

Removing the battery silences Vesper. The last file still holds their mother’s question. The archive can never answer a new question. Vesper argues that she has a right to live. Once the uplink is safely disconnected, what justifies pulling the battery?
