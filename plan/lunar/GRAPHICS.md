# Reading the lunar data centre

On final approach, follow the bright runway across the crater field. The low sun leaves one side of each ridge in shadow. After landing, walk sideways along the rails. Behind the windows, the ends of the server racks come into view at different angles. At the core, the red light on the floor goes out with Vesper.

## From the station window to the core

From the Observatory, look for the [crescent Moon](../../game/src/moon-window.js) above the right wing. A broken line of crater rims catches the sunlight along the boundary between night and day. From the cockpit, look for the [split radiator ring](../../game/src/lunar-crown.js) above the dock. The gap at the top lines up with Vesper’s iris on the deck.

The Observatory uses nine place marks. Three more guide the pilot on the Moon. Follow the [map](../../game/src/lunar-chart.js) from the [receiving dish to the twin optical barrels](../../game/src/lunar-instruments.js), then turn towards the [battery](../../game/src/lunar-vesper.js). The ring carries twelve radiator panels. Four go dark with each [completed task](../../game/src/lunar-tasks.js). When the last bank goes out, the closed iris reveals an eight-pointed star. The crew’s air supply stays on local power.

## Lighting the landing site

The Sun sits about 15° above the horizon, to the pilot’s left and slightly behind at landing. Light grazes the cabinet fins and casts long shadows across the service lane. Earth appears about 1.9° across and shifts inward in portrait mode. The sky uses a daylight exposure. The landing site, solar direction and weather over Earth are invented.

Two 41 × 41 [lunar elevation samples](../../game/src/lunar-relief.js) supply the broken shoulders of the basin. The approach compresses the terraces along the runway. On foot the same profiles rise behind the dish and the pressure shelters. Angled texture projections keep the dust grains from stretching into vertical lines on steep faces. The nearest basalt blocks have their own silhouettes and contact shadows.

Press **P** on foot to inspect the result. Look for the folded shields over the [crew entrance](../../game/src/lunar-outpost.js). Across the base, two tracks lead up to the vehicle lock. Turn towards Vesper to see the cooling fins and the exposed return pipes beside the [server trays](../../game/src/lunar-servers.js). The [survey camera](../../game/src/survey.js) rotates at the pilot’s eye and leaves the scene clock alone.

The approach and deck each generate a [reflection map](../../game/src/lunar-environment.js) once on supported hardware. Brushed panels spread the reflection of the gallery lights across a broad band. Polished edges pick out a thin line. The map omits the task lamps and Vesper’s eye so their reflections can disappear when the power goes. The direct rendering path reuses the station environment when floating-point colour targets are unavailable.

## What made it into the game

The two spoken graphics references contain 22 mentions. The list below groups the two descriptions of bloom together and counts planar reflection and volumetric fog once each. The times are approximate. Golden hour and sundown describe the lighting in the first example.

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
| Ambient occlusion | | 0:15 | A [contact map](../../game/src/lunar-contact.js) darkens indirect light under the supports. Ray samples on the [metal fittings](../../game/src/lunar-shade.js) shelter corners and recesses. |
| Procedural sky | | 0:17 | Earth’s cloud bands, night lights and blue limb appear in the same sky on approach and on foot. The sun sets the shadow direction. |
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

The game builds the surfaces offline. The [soil and metal maps](../../THIRD_PARTY.md#surface-materials) provide fine detail. The regolith between the service paths shares the surrounding basin’s texture. An extra contact map anchors small stones. The pilot and Vega sample the triangles underfoot, and reduced motion holds the pilot’s eye level steady.

One height field drives the deck’s seams and tangent-space normals. Colour uses sRGB. Occlusion, roughness and metalness occupy the red, green and blue channels of one data texture. The separate contact texture covers the full deck once, so each foot casts a contact shadow only where it stands.

On High, the cockpit samples a 2048 × 1024 sunlight map for the fixed approach. On foot, a 3072 × 3072 map follows moving hardware and Vega. At both settings, [projected silhouettes](../../game/src/lunar-footprint.js) shade the dust. The game unpacks the fixed projections from the lighting bake. It can also rebuild them after an edit. On Low, the deck reads sunlight from the alpha channel of its normal texture. A local lamp can still light the shaded side of a cabinet.

Look over the rail behind the receiving dish. The two rock projections share a tilted bedding plane. Their blend follows the slope, so horizontal strata wrap around the spurs and continue down the shaded side. A continuous surface normal keeps the grid diagonals out of the sunlight. Where the slopes steepen, the cuts expose a cooler layer under the pale dust.

The [visibility pass](../../tools/atelier/visibility.mjs) checks the space above the entire deck. From there the renderer draws 35,778 of the 51,200 ground triangles. The complete surface remains available for lighting, the chart, support measurements and cameras off the deck.

The [offline shading step](../../tools/atelier/occlusion.mjs) traces 32 rays from each of the 24 face corners of a box. It stores the result in twelve bytes per instance. For the six instrument assemblies and two batches of outpost fittings, it traces 32 rays at each vertex and stores two samples per byte. The material applies this factor to indirect light, so sunlit edges can still shine. The [development guide](../../docs/DEVELOPMENT.md#rebuilding-the-lunar-surfaces) covers reproduction.

High uses a half-float scene target and two buffers at one quarter of each screen dimension for the glow. The main target uses multisampling when the device advertises a compatible sample count. Low switches to a point light and releases the extra buffers. A device without floating-point colour targets draws directly at either setting.

Run `npm test` from the repository root. For the [browser setup](../../docs/DEVELOPMENT.md#browser-tests), run `python3 tests/lunar-light.py` and repeat with `--fallback` to force the direct path. Both runs project the same patch of the iris and a separate metal plate before and after battery removal. The check reads pixel values in memory. It saves no images or recordings.

## Sources

- [NASA’s CGI Moon Kit](https://science.nasa.gov/svs/cgi-moon-kit/) supplies the camera and laser products. The [source register](../../THIRD_PARTY.md#lunar-imagery-and-topography) identifies the exact inputs and credits. [NASA’s surface habitat study](https://ntrs.nasa.gov/citations/20210020015) informed the separation of pressure volumes, thermal equipment and the vehicle lock.
- The [OpenAI Cookbook’s feedback and regression guide](https://developers.openai.com/cookbook/examples/agents_sdk/agent_prompt_comparison) informed the checks for the sky, supports and moving parts. These tests repeat the same views and inputs that exposed the defects.

- [OpenAI Developers, Afterlight, 13 December 2026](https://developers.openai.com/blog/building-afterlight-with-astra) describes combining precomputed lighting with moving shadows and view-dependent highlights. Here the terrain scan runs at scene creation. The pilot, lamps and shadows update during play.
- [NASA Ames on lighting in craters](https://www.nasa.gov/centers-and-facilities/ames/the-dark-side-of-the-crater-how-light-looks-different-on-the-moon-and-what-nasa-is-doing-about-it/) and [NASA’s Moon maps](https://science.nasa.gov/moon/observe-the-moon-night/moon-map/) informed the sharp contrast between the crater walls, the dark basalt plains and the sunlit ridges.
- [The Met’s Iranian planispheric astrolabe](https://www.metmuseum.org/art/collection/search/451699) informed the pierced metalwork, graduated circles and engraved brass around Vesper. All geometry is original.
- [Three.js PMREMGenerator](https://threejs.org/docs/pages/PMREMGenerator.html) filters the panorama for the different surface roughness values.
- [NASA’s Artemis II mission report](https://www.nasa.gov/news-release/NASA-welcomes-record-setting-artemis-ii-moonfarers-back-to-earth/) describes the long shadows near the lunar terminator. The game uses an invented landing site.
- [Physically Based Rendering, fourth edition, §12.4](https://pbr-book.org/4ed/Light_Sources/Area_Lights) explains how emitter shape and direction affect light. The runtime uses [Three.js rectangular lights](https://threejs.org/docs/pages/RectAreaLight.html) with [standard materials](https://threejs.org/docs/pages/MeshStandardMaterial.html) and follows its [colour management guidance](https://threejs.org/manual/pages/color-management.html).
- [Joost van Dongen, Interior Mapping, 2008](https://www.proun-game.com/Oogst3D/CODING/InteriorMapping/InteriorMapping.pdf) describes tracing a viewing ray to virtual walls behind a window. The aisle patterns and window geometry here are original.
