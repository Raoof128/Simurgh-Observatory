# Sound credits

The team used OpenAI Sound in Codex to generate the original instrumental score, station ambience, effects and Vega’s synthetic voice. The [arrival film](../intro/Flight.mp4) keeps the existing flight narration and effects, with the new score mixed underneath. The game plays local files and needs no audio service or API key.

OpenAI announced the feature in its [December 23, 2026 release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes). Its [Sound guide](https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex) covers instrumental music, effects, ambience and synthetic speech.

## What to listen for

- **First-person game.** [Vega’s 17 lines](vega/) have [matching captions](../../game/src/lines.js). The [mixer](../../game/src/audio.js) lowers music and ambience while she speaks. Footsteps alternate as you walk. The barrier has separate lockdown and unlock sounds in [game assets](../../game/assets/).
- **Vesper.** A mechanical signal accompanies [on-screen dialogue](../../game/src/vesper.js). Sound blocked the spoken clip, so Vesper has no spoken track.
- **Both editions.** The first-person game and [fixed-view storyboard](../prototype/index.html) share two loops and twelve short cues. Listen for the difference between dispatch and delivery. The [event rules](../prototype/sound.js) play `send` when a release occurs and `receive` when the receiver confirms arrival. If both wings report the same event together, you hear it once.

You can play muted. The [flight captions](../intro/Flight.vtt), dialogue and visible receiver records carry the information you need.
