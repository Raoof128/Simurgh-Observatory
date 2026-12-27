# The hub window at orbital sunrise

**Proposed 3D scene.** The [baseline review](audit/README.md) found Earth visible by 90.833 s. The following targets describe the revised staging.

Freeze one plausible orbital instant. The foreground instrument stays visible against an opaque glare shield behind it. At **76.109 s** the rover clamps engage. Wait until the pilot clears the stairs before enabling retraction. Keep the shield closed through pressure equalisation, canopy lift and descent. At **91–98 s** the pilot follows the guide and the shield opens onto [Earth](art/21-solar-window.png). Sunlight reaches the left cuff. At **110 s** the player takes control one step from the lit console. **Skip to deck** and reduced motion start here with the guide parked, window open and trays empty.

Let the Sun graze Earth’s left edge. Pick out the highest clouds in amber below a thin blue arc. Leave the far right nearly black, with only a few faint stars surviving the glare. Use [NASA’s September 2026 Pacific sunrise](https://www.nasa.gov/blogs/spacestation/2026/09/03/station-crew-works-earth-human-research-and-preps-for-cargo-missions/) as the colour reference.

## Build the view in Three.js

- **Scale.** Start at an authored altitude of 420 km. With [Earth’s mean radius](https://ssd.jpl.nasa.gov/planets/phys_par.html) rounded to 6,371 km, its angular diameter is `2 × asin(6371 / 6791) ≈ 139.5°`. Aim across the horizon so the lower window contains a sweeping arc. Keep Earth’s centre well below the frame.
- **Depth.** Render the distant scene first in kilometres. Intersect view rays with Earth and its atmosphere. Sample fixed star directions using camera rotation alone. Clear depth and draw the room in metres with a matching field of view. A sidestep shifts clamps, glass reflections and window ribs against the distant horizon.
- **Light.** One Sun direction sets the visible disc, day–night boundary, cloud shadows, ocean glint and [directional light](https://threejs.org/docs/pages/DirectionalLight.html) through the opening. Mask direct sunlight wherever the shield blocks it. Use rough ceramic, brushed metal and weak grazing glass reflections. Lock exposure, keep light calculations linear and apply tone mapping and display conversion once through [OutputPass](https://threejs.org/docs/pages/OutputPass.html).
- **Scale beyond Earth.** Include the [Moon](https://science.nasa.gov/moon/facts/) only when visible, roughly 0.52° across at mean distance. Derive its [phase](https://science.nasa.gov/moon/moon-phases/) from the same Sun. Optional planets use [fixed orbital positions](https://ssd.jpl.nasa.gov/planets/approx_pos.html) and true angular sizes, usually unresolved points. Offer a separate keyboard-accessible miniature solar system with enlarged bodies and compressed distances clearly labelled.

## Two rendering budgets

**High** — Use [precomputed atmospheric scattering](https://ebruneton.github.io/precomputed_atmospheric_scattering/), a detailed regional surface tile, separate cloud shell and filtered shadows. **Low** — Bake the same distant view to a directional panorama. Preserve window geometry, shield occlusion and matching light direction. Disable bloom first.

Consider a [Blue Marble monthly composite](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-map/) for terrain colour. Check each file’s credits and [NASA usage terms](https://www.nasa.gov/nasa-brand-center/images-and-media/), document attribution and derivatives, and exclude uncleared third-party work and logos. Bundle approved assets locally.

## Review the actual build

Capture both tiers before clamping, on the steps, halfway through retraction and as the player takes control. Reject early light leaks, stars through Earth, a second Sun, abrupt brightness shifts or unreadable controls. Walk two metres sideways and try [Look out](art/22-at-the-glass.png) at the rail. Check foreground parallax, a stable horizon and no seams. Compare skipped and full arrivals at the same pose.
