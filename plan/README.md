# The Last Slot · Design, evidence and production

[Game overview](../README.md) · [Release history](../CHANGELOG.md) · [Research background](../RESEARCH.md)

Keep this folder with the game. Both editions load the arrival film, sound, mission logic and recorded evidence from here.

## Choose an edition

- **[First-person campaign](../index.html)**. Open the top-level `index.html` and select **Fly to the Observatory**. Both flights, the walkable station and the lunar data centre require WebGL 2.
- **[Fixed-view investigation](prototype/index.html)**. Open `plan/prototype/index.html` to play the original investigation with still scenes. Choose **Skip to deck** during the optional film. The [command sheet](GAME.md) covers the controls and choices.

## Explore the production

- [Artwork comparison](../Art-review.html) pairs original illustrations with views from the game. The [art notes](art/REFERENCES.md) explain how the pilot’s hands, ship and station evolved.
- [Flight and radio script](intro/STORY.md) accompanies the [arrival film](intro/Flight.mp4) and [timed captions](intro/Flight.vtt). The [sound credits](audio/README.md) identify the voices and effects.
- [Lunar approach](lunar/README.md) and [graphics guide](lunar/GRAPHICS.md) cover terrain, shadows, lighting and the Low detail setting.

## Inspect the evidence

The [three saved comparisons](evidence/last-slot.json) show what reached each receiver when Control cancelled A at different points. The [research notes](RESEARCH.md) explain how these examples fit into the larger study. The fictional story and the player’s decisions leave those records unchanged.

The game loads [record.js](evidence/record.js) and checks it against the [shared mission model](prototype/model.js). The [archive checks](audit/README.md#how-the-archive-check-works) explain how to verify that the offline copy matches the readable JSON.

## Trace the design history

The [original proposal](BUILD-PLAN.md) and [illustrated plan](output/pdf/Observatory.pdf) describe early ideas for the [walkable deck](PLAY-DESIGN.md), [cockpit](PILOT.md), [orbital sunrise](SKY.md) and [heads-up display](HUD-REFERENCES.md). Some of those ideas changed during development.

The [storyboard audit](audit/README.md) separates the original findings from later fixes. Its [illustrated report](output/pdf/Observatory-Audit.pdf) and [decision record](audit/DECISIONS.md) reveal the solution. The [proposed player study](audit/PILOT-PROTOCOL.md) has no participant results.
