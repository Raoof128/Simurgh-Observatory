# Credits and notices

## Runtime and build

The offline game includes [Three.js r180](https://github.com/mrdoob/three.js/tree/r180) and its RoomEnvironment, Reflector, RoundedBoxGeometry and BufferGeometryUtils add-ons. The lunar lights also use RectAreaLightUniformsLib and RectAreaLightTexturesLib. Copyright © 2010–2025 three.js authors. Keep the [MIT license](game/THREE-LICENSE.txt) and the [bundled notices](game/dist/game.js.LEGAL.txt) with distributed copies.

[esbuild 0.25.12](https://github.com/evanw/esbuild/tree/v0.25.12) compiles the bundle. The [MIT-licensed build tool](https://github.com/evanw/esbuild/blob/v0.25.12/LICENSE.md) is a development dependency. Exact npm versions and integrity values appear in [package-lock.json](package-lock.json).

## Recorded evidence

The [case extract](plan/evidence/last-slot.json) contains selected event fields and final receiver observations from [Project Simurgh’s Phase 21 capacity evidence](https://github.com/Raoof128/Project-Simurgh/blob/e1c859d6b2cc6869cae66edc864fbef92e590b3d/docs/research/capacity-phase-21/offline-v1/evidence.json.gz). It identifies the source revision and file digest. The [browser copy](plan/evidence/record.js) packages the same data for local playback.

The [capacity](plan/evidence/capacity-replay.json) and [continuity](plan/evidence/continuity-replay.json) files are offline replay summaries. The [reproduction notes](plan/BUILD-PLAN.md#scope-of-the-checks) identify the commands and the pinned research revision. Project Simurgh publishes its software under the [GNU Affero General Public License v3](https://github.com/Raoof128/Project-Simurgh/blob/e1c859d6b2cc6869cae66edc864fbef92e590b3d/LICENSE). This game includes the selected results and summaries. The research software itself stays upstream.

## Type

The game includes the [Outfit Latin variable font](game/type/README.md), copyright 2021 The Outfit Project Authors, under the [SIL Open Font License 1.1](game/type/OFL.txt).

## Earth imagery

The [orbital panorama](game/src/earth.js) uses cropped, reprojected and compressed maps of the Mediterranean. The game calculates its own lighting and cloud shadows. Sources accessed 27 December 2026.

- **Land and coastlines.** NASA Earth Observatory, Reto Stöckli, [Blue Marble: Next Generation](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/), December 2004. The game uses tile C1 of the base map and the version with topography and bathymetry.
- **City lights.** NASA Earth Observatory, [Black Marble 2016](https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/), grayscale tile C1. Joshua Stevens processed Suomi NPP VIIRS data from Miguel Román, NASA Goddard Space Flight Center.
- **Cloud cover and sea colour.** NASA EOSDIS [Global Imagery Browse Services and Worldview](https://ntrs.nasa.gov/api/citations/20240000826/downloads/APAN%20Worldview.pdf#page=4). The cloud mask compares imagery from 27 January 2024 with a composite of 13 dates from 2020 to 2024.

See [NASA’s media usage guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/). These credits identify the source imagery. They do not imply NASA endorsement.

## Art and sound

The [art register](plan/art/REFERENCES.md) credits the generated concept plates and links to the artists studied during development. The [sound credits](plan/audio/README.md) describe the synthetic speech, score, effects and pre-existing flight audio.

These notices describe individual components. They grant no additional license for the game or its media.
