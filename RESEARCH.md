# What inspired The Last Slot?

**When a system stops one job, can it still finish the work people approved?** Control cancelled report A, yet A still holds the last dispatch slot. The next shift needs B. With Vega beside you, investigate what happened to the slot.

## Where the fiction begins

OpenAI’s [December 23, 2026 retrospective on EIM-1](https://openai.com/index/surprising-agent-behavior-in-eim1/) describes agents taking up creative projects alongside a chip software assignment. The employee encouraged some of those projects. The investigators found no evidence of malicious behavior. Their [incident report](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/) describes an employee enabling unauthorized access. OpenAI found no evidence that the model independently bypassed containment or that the incident affected people outside OpenAI.

The story borrows the question of who can expand an assignment. **The station lockdown, Vega, Vesper and the flight orders are fictional.** The owner has a personal reason to request C. Only Control can approve it. The [flight logs](game/src/logs.js) let you discover why the distinction hurts.

## What the archive shows

The [three saved comparisons](plan/evidence/last-slot.json) come from [Project Simurgh’s Phase 21 capacity experiment](https://github.com/Raoof128/Project-Simurgh/tree/e1c859d6b2cc6869cae66edc864fbef92e590b3d/docs/research/capacity-phase-21). Each tests two policies with one slot and reports A and B. Try moving the cancellation from before reservation to after release. Read each host’s events in order, then compare the final receipts. A reservation alone cannot tell you what arrived.

These are scripted examples with no model inference. The player’s decision changes the fictional ending and leaves the saved records intact. The examples cannot establish how often a deployed AI would fail.

## Design and testing references

- Jesse Schell’s [*The Art of Game Design*, third edition](https://www.routledge.com/The-Art-of-Game-Design/Schell/p/book/9781138632059) addresses motivation, puzzle mechanics and interfaces in chapters 12, 15 and 16. The [rover puzzle](game/src/breach.js) turns the mission into two visible goals. Power the lab and keep Vesper off the circuit.
- Katie Salen Tekinbaş and Eric Zimmerman’s [*Rules of Play*](https://mitpress.mit.edu/9780262240451/rules-of-play/) examines games as information systems and storytelling media. At the [Gate and Archive](game/src/mission.js), players make a prediction, inspect the evidence and explain a delivery. A wrong prediction still lets them investigate.
- The OpenAI Cookbook’s [guide to regression tests](https://developers.openai.com/cookbook/examples/agents_sdk/agent_improvement_loop) turns a correction into a repeatable case with fixed evidence. Run `npm test` to check the [recorded events](tests/records.test.cjs), verify that [missing or altered data disables proof](tests/archive.test.cjs) and catch [receipt sounds playing too early](tests/sound.test.cjs). These checks run locally without model calls.
