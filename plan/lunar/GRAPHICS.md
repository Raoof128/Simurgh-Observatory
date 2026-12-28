# Reading the lunar data centre

On final approach, follow the bright runway across the crater field. The low sun leaves one side of each ridge in shadow. After landing, walk sideways along the rails. Behind the windows, the ends of the server racks come into view at different angles. At the core, the red light on the floor goes out with Vesper.

The two spoken graphics references contain 22 mentions. The list below groups the two descriptions of bloom together and counts planar reflection and volumetric fog once each. The times are approximate. Golden hour and sundown describe the lighting in the first example.

## What made it into the game

| Technique | First clip | Second clip | Where to look |
| --- | --- | --- | --- |
| Displacement | 0:05 | | [Crater rims and ejecta](../../game/src/lunar-terrain.js) change the silhouette. The landing and walking surfaces stay clear. |
| Procedural textures | 0:08 | | Dust, wear and brush marks repeat in the same places on each visit. |
| Instancing | 0:15 | | [Basalt blocks](../../game/src/lunar-terrain.js), [rack hardware](../../game/src/lunar-habitat.js) and window frames share geometry in batches. |
| Shadows | 0:20 | | The [approach](../../game/src/lunar-approach.js) and the surface use one sun direction. A height scan shades the ridges. High adds a shadow map for the habitat and Vega. |
| Planar reflection | 0:25 | 0:23 | Retained on the [polished Observatory deck](../../game/src/optics.js). Dust on the Moon scatters the reflection. |
| Animated normals | 0:28 | | A changing surface normal shifts the reflection on [Vesper’s cover glass](../../game/src/lunar-lens.js). It stops when unpowered or in reduced motion. |
| Bloom and HDR bloom | 0:34 | 0:30 | [Highlight filtering](../../game/src/lunar-optics.js) spreads light around bright filaments before tone mapping. The HUD stays sharp. |
| Normal mapping | | 0:08 | Scratches and seams on the [deck](../../game/src/lunar-deck.js) and dock change the angle of reflections. |
| Metalness and roughness | | 0:10 | Exposed steel, paint and dust reflect different amounts of light at different angles. |
| Interior mapping | | 0:12 | [Eight glazed bays](../../game/src/lunar-interiors.js) show recessed racks, ceiling lamps and floor rails. The view changes with the pilot’s position. These are sealed rooms. |
| Ambient occlusion | | 0:15 | A [contact map](../../game/src/lunar-contact.js) darkens indirect light under 73 supports. Smaller seams use the deck material’s own occlusion map. |
| Procedural sky | | 0:17 | The approach and the walk share the existing lunar sky, including the Earth disc and the sun that sets the shadow direction. |
| Emissive materials | | 0:19 | Active circuits, cabinet lamps and the lens respond to puzzle progress and power loss. |
| Area lights | | 0:21 | On High, [two rectangular sources](../../game/src/lunar-light.js) illuminate nearby surfaces from the active console and the lens. |
| Filmic tone mapping | | 0:32 | The Moon shares the station’s existing AgX response. High combines highlights in linear light before the final display conversion. |

## Four effects left out

| Technique | First clip | Second clip | Reason |
| --- | --- | --- | --- |
| Alpha-cut foliage | 0:12 | | No plants grow on the exposed landing site. |
| Subsurface scattering | 0:22 | | The dominant surfaces here are opaque steel, coated panels and rock. The lens uses glass refraction. |
| Volumetric fog | 0:31 | 0:25 | The base exterior is in vacuum. Ridges and shadows give the pilot depth cues. |
| Screen-space rain | | 0:27 | The airless approach stays clear so a pilot can judge the braking distance. |

## Rendering and checks

The game generates the surfaces locally. One height field drives the deck’s seams and tangent-space normals. Colour uses sRGB. Occlusion, roughness and metalness occupy the red, green and blue channels of one data texture. The separate contact texture covers the full deck once, so each foot casts a contact shadow only where it stands.

High uses a half-float scene target and two buffers at one quarter of each screen dimension for the glow. The main target uses multisampling when the device advertises a compatible sample count. Low switches to a point light and releases the extra buffers. A device without floating-point colour targets draws directly at either setting.

Run `npm test` from the repository root. For the [browser setup](../../docs/DEVELOPMENT.md#browser-tests), run `python3 tests/lunar-light.py` and repeat with `--fallback` to force the direct path. Both runs project the same patch of the iris and a separate metal plate before and after battery removal. The check reads pixel values in memory. It saves no images or recordings.

## Sources

- [OpenAI Developers, Afterlight, 13 December 2026](https://developers.openai.com/blog/building-afterlight-with-astra) describes how a surface’s finish and orientation change the reflection as the viewer moves. Here, paint wear and surface relief share one pattern.
- [NASA’s Artemis II mission report](https://www.nasa.gov/news-release/NASA-welcomes-record-setting-artemis-ii-moonfarers-back-to-earth/) describes the long shadows near the lunar terminator. The game uses an invented landing site.
- [Physically Based Rendering, fourth edition, §12.4](https://pbr-book.org/4ed/Light_Sources/Area_Lights) explains how emitter shape and direction affect light. The runtime uses [Three.js rectangular lights](https://threejs.org/docs/pages/RectAreaLight.html) with [standard materials](https://threejs.org/docs/pages/MeshStandardMaterial.html) and follows its [colour management guidance](https://threejs.org/manual/pages/color-management.html).
- [Joost van Dongen, Interior Mapping, 2008](https://www.proun-game.com/Oogst3D/CODING/InteriorMapping/InteriorMapping.pdf) describes tracing a viewing ray to virtual walls behind a window. The aisle patterns and window geometry here are original.
