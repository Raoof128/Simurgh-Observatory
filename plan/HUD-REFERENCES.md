# Simurgh / First-person HUD and wayfinding

**In the released game** you can press **V** for Vega’s guidance, **M** for the deck chart and **L** for the engineer’s journal. Compare the [HUD with its concept art](../Art-review.html#hud), inspect the [chart](../game/views/chart.jpg) or read the [verification results](../CHANGELOG.md). The exercises below still need participant testing.

**Proposed playtests** for [The last slot](PLAY-DESIGN.md). Keep the centre of the view clear for the story, then use the room itself to explain where to go. Offer the same route through a keyboard-accessible station list.

## Read the flight

[Xbox’s Halo Infinite overview](https://news.xbox.com/en-us/2021/10/01/xbox-announces-accessibility-updates/) describes adjustable reticle opacity, subtitle size and background opacity. Hide the aiming dot during flight. Keep **Pause**, **Captions** and **Skip to deck** at the edge. Reserve a separate caption area below the star lettering.

**Test muted.** Following [WCAG 1.2.2](https://www.w3.org/TR/WCAG22/#captions-prerecorded) and [Xbox guideline 104](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/104), synchronise dialogue, identify changing speakers and caption meaningful sounds such as the docking clamps. At maximum subtitle size on a phone, check that all seven story lines remain unobscured. Provide a transcript after skipping.

## Find all three stops

[God of War Ragnarök](https://www.playstation.com/en-us/games/god-of-war-ragnarok/accessibility/) offers a command that turns the camera toward an objective. For Simurgh, offer **Show route** on demand. Trace the walkable floor from the **Main console** to the **Gate overlook**, then the **Receiver archive**. At each stop, replace the direction cue with one action when the player is within two metres and has clear sight.

**Test facing away.** Start at the window. Ask a first-time visitor to reach all three stops without audio. Repeat using only the station list. Under [reduced motion](https://www.w3.org/TR/WCAG22/#animation-from-interactions), show static directions and instant travel. Check that the camera never swings automatically and the selected event survives.

## Read the evidence board

[Dino Ignacio’s GDC session on Dead Space](https://www.gdcvault.com/play/1018819/) describes embedding the interface in the game world. Put policy names on the wings and receipt states beside the trays. Mirror both in selectable HTML.

**Test at sunrise.** Measure [ordinary text contrast](https://www.w3.org/TR/WCAG22/#contrast-minimum) at 4.5 to 1 or higher. At [200% zoom](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html), keep both policies readable. Use 44 × 44 CSS pixel touch controls, above the [24 × 24 minimum with exceptions](https://www.w3.org/TR/WCAG22/#target-size-minimum). In the middle case, step back from B’s receipt to cancellation. Both trays must say **Pending** in every view.
