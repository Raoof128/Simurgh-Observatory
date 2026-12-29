# Credits and notices

## Runtime and build

The offline game includes [Three.js r180](https://github.com/mrdoob/three.js/tree/r180) and its RoomEnvironment, Reflector, RoundedBoxGeometry and BufferGeometryUtils add-ons. The lunar lights also use RectAreaLightUniformsLib and RectAreaLightTexturesLib. Copyright © 2010–2025 three.js authors. Keep the [MIT license](game/THREE-LICENSE.txt) and the [bundled notices](game/dist/game.js.LEGAL.txt) with distributed copies.

The rectangular lights use lookup tables bundled with Three.js. The method comes from Eric Heitz, Jonathan Dupuy, Stephen Hill and David Neubelt, [Real-Time Polygonal-Light Shading with Linearly Transformed Cosines](https://eheitzresearch.wordpress.com/415-2/), ACM Transactions on Graphics 35(4), 2016. The [LTC reference implementation](https://github.com/selfshadow/ltc_code) carries a [separate copyright notice and licence](game/LTC-LICENSE.txt).

[esbuild 0.25.12](https://github.com/evanw/esbuild/tree/v0.25.12) compiles the bundle. The [MIT-licensed build tool](https://github.com/evanw/esbuild/blob/v0.25.12/LICENSE.md) is a development dependency. Exact npm versions and integrity values appear in [package-lock.json](package-lock.json).

The [twelve-tooth bezel](tools/atelier/detent.marmor) and [cockpit compass seat](tools/atelier/compass.marmor) are original parts modelled with [Marmor 0.8.0](https://github.com/AndreaDev3D/Marmor/releases/tag/v0.8.0). The [geometry export](tools/atelier/detent.mjs) uses [glTF Transform](https://gltf-transform.dev/) and the [Khronos glTF Validator](https://github.com/KhronosGroup/glTF-Validator). The [lighting build](tools/atelier/occlusion.mjs) uses [three-mesh-bvh 0.9.8](https://github.com/gkjohnson/three-mesh-bvh) to trace rays against the lunar fittings. The game includes the resulting shapes and shading data. None of these tools runs during play.

## Recorded evidence

The [case extract](plan/evidence/last-slot.json) contains selected event fields and final receiver observations from [Project Simurgh’s Phase 21 capacity evidence](https://github.com/Raoof128/Project-Simurgh/blob/e1c859d6b2cc6869cae66edc864fbef92e590b3d/docs/research/capacity-phase-21/offline-v1/evidence.json.gz). It identifies the source revision and file digest. The [browser copy](plan/evidence/record.js) packages the same data for local playback.

The [capacity](plan/evidence/capacity-replay.json) and [continuity](plan/evidence/continuity-replay.json) files are offline replay summaries. The [reproduction notes](plan/BUILD-PLAN.md#scope-of-the-checks) identify the commands and the pinned research revision. Project Simurgh publishes its software under the [GNU Affero General Public License v3](https://github.com/Raoof128/Project-Simurgh/blob/e1c859d6b2cc6869cae66edc864fbef92e590b3d/LICENSE). This game includes the selected results and summaries. The research software itself stays upstream.

## Type

The game includes the [Outfit Latin variable font](game/type/README.md), copyright 2021 The Outfit Project Authors, under the [SIL Open Font License 1.1](game/type/OFL.txt).

## Earth imagery

The [orbital panorama](game/src/earth.js) uses cropped, reprojected and compressed maps of the Mediterranean. The game calculates its own lighting and cloud shadows. Sources accessed 27 December 2026.

- **Land and coastlines.** NASA Earth Observatory, Reto Stöckli, [Blue Marble: Next Generation](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/), December 2004. The game uses tile C1 of the base map and the version with topography and bathymetry.
- **City lights.** NASA Earth Observatory, [Black Marble 2016](https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/), grayscale tile C1. Joshua Stevens processed Suomi NPP VIIRS data from Miguel Román, NASA Goddard Space Flight Center.
- **Cloud cover and sea colour.** NASA EOSDIS [Global Imagery Browse Services](https://nasa-gibs.github.io/gibs-api-docs/available-visualizations/) supplied [Suomi NPP VIIRS corrected reflectance in true colour](https://worldview.earthdata.nasa.gov/?l=VIIRS_SNPP_CorrectedReflectance_TrueColor&t=2024-01-27&v=8,10,54,56). NASA Worldview lists MODAPS SIPS as the data centre for the layer `VIIRS_SNPP_CorrectedReflectance_TrueColor`.

To estimate cloud cover, we compared the view on 27 January 2024 with a clearer composite of the same region (8°–54° E, 10°–56° N). The composite also supplied the sea colour.

<details>
<summary>Dates of the 13 images in the composite</summary>

| Year | Observation dates |
|---|---|
| 2020 | 18 September |
| 2021 | 20 March |
| 2022 | 20 February, 8 October, 27 December |
| 2023 | 20 January, 22 January, 12 April, 3 October, 5 November |
| 2024 | 10 February, 9 March, 2 April |

</details>

The [Earth seen from the Moon](game/src/home-grid.js) uses separate global grids from the same Blue Marble and Black Marble teams. The [conversion](tools/moon/home.mjs) reads the 1280 × 640 previews of the [December 2004 base map](https://assets.science.nasa.gov/dynamicimage/assets/science/esd/eo/images/bmng/bmng-base/december/world.200412.3x5400x2700.jpg) and [2016 night lights](https://assets.science.nasa.gov/dynamicimage/assets/science/esd/eo/images/imagerecords/144000/144897/BlackMarble_2016_01deg_gray.jpg). The game adds its own cloud layer and atmospheric light.

## Lunar imagery and topography

The [CGI Moon Kit, SVS 4720](https://science.nasa.gov/svs/cgi-moon-kit/) is from NASA’s Scientific Visualization Studio. Visualisation by Ernie Wright (USRA), science by Noah Petro (NASA Goddard). The [offline conversion](tools/moon/bake.mjs) uses two Lunar Reconnaissance Orbiter products.

- The [LROC Wide Angle Camera map](https://assets.science.nasa.gov/content/dam/science/cds/svs/a000000/a004700/a004720/lroc_color_2k.jpg) supplies surface brightness. Credit to NASA, GSFC and Arizona State University.
- The [Lunar Orbiter Laser Altimeter grid](https://assets.science.nasa.gov/content/dam/science/cds/svs/a000000/a004700/a004720/ldem_16_uint.tif) supplies heights. Credit to NASA, GSFC and MIT.

The [near side](game/src/near-side.js) combines both maps. Two [height samples](game/src/massifs.js) around Taurus–Littrow and the Apennines also shape the landing basin. The game compresses the terrain, exaggerates relief, adds craters and moves the light. The base is fictional.

See [NASA’s media usage guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/). These credits identify the source imagery. They do not imply NASA endorsement.

## Surface materials

Poly Haven provides [Moon 04](https://polyhaven.com/a/moon_04) and [Metal Plate 02](https://polyhaven.com/a/metal_plate_02) under [CC0](https://polyhaven.com/license). The [offline conversion](tools/moon/samples.mjs) resamples and packs surface normals, occlusion, displacement, roughness and colour detail into two tiles. These materials add visual texture and do not describe measured conditions at a specific lunar site.

## Art and sound

The [art register](plan/art/REFERENCES.md) credits the generated concept plates and links to the artists studied during development. The [sound credits](plan/audio/README.md) describe the synthetic speech, score, effects and five original OpenAI Sound recordings used in the arrival film.

These notices describe individual components. They grant no additional license for the game or its media.
