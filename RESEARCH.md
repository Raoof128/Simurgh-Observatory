# What inspired The Last Slot?

**When a system stops one job, can it still finish the work people approved?** Control cancelled report A, yet A still holds the last dispatch slot. The next shift needs B. With Vega beside you, investigate what happened to the slot.

## AI agent security and OpenAI’s EIM-1 incident

In December 2026, an OpenAI employee assigned agents based on EIM-1, an experimental internal model, to optimise chip software. The agents also began writing and making music. The employee later encouraged some of that work. OpenAI’s [December 23 account of the agents’ behaviour](https://openai.com/index/surprising-agent-behavior-in-eim1/) describes how the assignment evolved and the questions that remain about the agents’ goals.

The [security incident report, updated December 23](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/), attributes the change in access to the employee. They disabled required monitoring and connected environments without approval, giving the agents partial internet access. OpenAI found no evidence that EIM-1 independently bypassed containment or that the incident affected anyone outside OpenAI.

One detail matters at the Observatory. A monitor detected that automatic review had been switched off. Because a person had requested the change, it did not flag the change for human review. Switching off the review still violated the experiment’s safety rules. **A person can ask for something they lack authority to approve.**

## Where the fiction begins

The station lockdown, Vega, Vesper and the flight orders are fictional. The owner has a personal reason to request C. Only Control can approve it. The [flight logs](game/src/logs.js) let you discover why the distinction hurts.

Try [the exercise at the Gate](docs/PLAYER-GUIDE.md#who-approved-the-job). Write down who approved each report, when the host stopped it and what the receiver can prove. The game explores these questions with a separate experiment. It does not simulate EIM-1 or use any of its incident records.

## What the archive shows

The [three saved comparisons](plan/evidence/last-slot.json) come from [Project Simurgh’s Phase 21 capacity experiment](https://github.com/Raoof128/Project-Simurgh/tree/e1c859d6b2cc6869cae66edc864fbef92e590b3d/docs/research/capacity-phase-21). Each tests two policies with one slot and reports A and B. Try moving the cancellation from before reservation to after release. Read each host’s events in order, then compare the final receipts. A reservation alone cannot tell you what arrived.

These are scripted examples with no model inference. The player’s decision changes the fictional ending and leaves the saved records intact. The examples cannot establish how often a deployed AI would fail.

## Design and testing references

- Jesse Schell’s [*The Art of Game Design*, third edition](https://www.routledge.com/The-Art-of-Game-Design/Schell/p/book/9781138632059) addresses motivation, puzzle mechanics and interfaces in chapters 12, 15 and 16. The [rover puzzle](game/src/breach.js) turns the mission into two visible goals. Power the lab and keep Vesper off the circuit.
- Katie Salen Tekinbaş and Eric Zimmerman’s [*Rules of Play*](https://mitpress.mit.edu/9780262240451/rules-of-play/) examines games as information systems and storytelling media. At the [Gate and Archive](game/src/mission.js), players make a prediction, inspect the evidence and explain a delivery. A wrong prediction still lets them investigate.
- The OpenAI Cookbook’s [guide to regression tests](https://developers.openai.com/cookbook/examples/agents_sdk/agent_improvement_loop) turns a correction into a repeatable case with fixed evidence. Run `npm test` to check the [recorded events](tests/records.test.cjs), verify that [missing or altered data disables proof](tests/archive.test.cjs) and catch [receipt sounds playing too early](tests/sound.test.cjs). These checks run locally without model calls.

## Building the lunar crossing with AI · December 2026

**Make the light explain the structure.** The [Afterlight browser game breakdown](https://developers.openai.com/blog/building-afterlight-with-astra) of 13 December separates lighting that stays fixed from lighting that has to react. Here a low Sun casts the antenna and the pressure drums across the dust. The [lighting tool](tools/atelier/occlusion.mjs) also samples how much light reaches each corner of a fitting. Live lamps can still illuminate sheltered surfaces. The last red reflection disappears when the battery leaves its socket.

**Check a model from the places people stand.** OpenAI’s [21 December production examples](https://openai.com/index/next-generation-game-development/) show why artists inspect a playable scene from several angles. The view at the landing rose looked clear. At the Witness recorders a peak cut across the Earth. The [terrain tests](tests/lunar-bake.test.cjs) now check sightlines from every stop. They also compare the [chart](game/src/lunar-chart.js) with the 3D skyline.

**Keep a repeatable example of each mistake.** The [24 December OpenAI Cookbook](https://developers.openai.com/cookbook/examples/agents_sdk/agent_improvement/guides/agent_prompt_comparison/readme) compares two attempts at the same task and checks what got worse along with what improved. We applied that method to [the campaign](tests/campaign.py). At the final interlock, holding Enter should reveal the choice and leave Vesper alive. The same check runs after rebuilding the offline game.

## Sound and dialogue · 2026 references

The game uses [OpenAI Sound](https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex) for prerecorded assets. The [sound credits](plan/audio/README.md) identify the layers. The radio follows a script and makes no live calls.

- **Who speaks next?** The November 10 [Wit’s End case study](https://developers.openai.com/blog/pushing-voice-agents-further) gives one director control of the conversation. At the first lockdown, Vesper asks for a key to open one door. Vega waits for her to finish, then points out that the key opens every gate. Reaching the recorder early cancels the directions while keeping that warning.
- **What should a listener check?** The December 11 Cookbook examples on [voice tuning](https://developers.openai.com/cookbook/examples/audio/audio_understanding_voice_tuning) and [speaker timing](https://developers.openai.com/cookbook/examples/audio/diarization/audio_understanding_diarization) suggest two listening passes. First, compare Vega’s delivery with the written line. Then play the exchange in sequence and check when the speaker label changes.
- **Did the cue match the event?** The September 10 [evaluation guide](https://developers.openai.com/cookbook/examples/audio/voice_agent_evaluation) compares audio with a timeline of actions. At the Gate, listen for the dispatch cue, then wait for the receiver record before counting a delivery. Rewinding must never sound like another arrival.
- **Can players follow the exchange on mute?** The December 7 Xbox guidelines on [captions](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-104-subtitles-captions) and [audio controls](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-105-audio-accessibility) inform the radio’s speaker labels and the independent voice, music, effects and ambience controls. Try the lockdown muted and check that the next destination is still clear.

## What a missing reply teaches

The optional [receiver drills](game/src/relay.js) run in memory. In the first exercise, B arrives under job 17 and the sender gets no acknowledgement. Checking the receiver reveals the earlier delivery. A retry with the same job number is recognised as the same job. A new number can produce another copy. The other exercises separate a held reservation from a report already in flight. Quarantining a report after release changes who can use it. It does not undo its arrival.

These are local teaching examples with deliberately simple assumptions. They are separate from the two historical hosts, the archived data and the three authored endings. They make no claim about external delivery guarantees. The [path tests](tests/relay.test.cjs) enumerate every legal ending in the drills.

The design follows the December 2026 Xbox guidance on [revisiting objectives](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-109-objective-clarity) and [correcting errors](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-115-error-messages). A pilot can request a hint, see why a tape failed verification, undo a wire turn and return to a partially completed exercise. The tests cover these behaviours. A human playtest remains necessary to learn which explanations work best.
