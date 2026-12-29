# Development and verification

[Game overview](../README.md) · [Player guide](PLAYER-GUIDE.md) · [Browser tests](#browser-tests) · [Release checklist](#release-checklist)

## Local setup

Run commands from the repository root. Playing the game only requires the extracted files. For development, use Node.js 24 or newer with npm. Install FFmpeg to make `ffprobe` available on your path. Without it, the film stream and duration check reports a skip.

```sh
node --version
ffprobe -version
npm ci
npm test
```

Test before rebuilding. The suite compares the checked-in bundle and its licence notices against an in-memory build. Rebuilding first can hide an out-of-date download. For a source change, run `npm run build`, repeat `npm test` and include both the source and any changed output.

## Where to work

| Area | Entry point |
| --- | --- |
| Offline launch and user interface | [index.html](../index.html) loads the local scripts and styles. [main.js](../game/src/main.js) coordinates the title, film, decks and shift reset. |
| Flight | [replay.js](../game/src/replay.js) handles approaches, controls and docking. [cockpit.js](../game/src/cockpit.js) builds the pilot’s view. |
| Observatory | [world.js](../game/src/world.js) builds the station. [controls.js](../game/src/controls.js) and [motion.js](../game/src/motion.js) handle input and movement. |
| Investigation | The [shared model](../plan/prototype/model.js) advances the case. [mission.js](../game/src/mission.js) presents the two gates. [archive.js](../plan/prototype/archive.js) verifies the [browser copy](../plan/evidence/record.js). The [archive tests](../tests/archive.test.cjs) compare it with the [readable JSON](../plan/evidence/last-slot.json). |
| Lunar data centre | [lunar-world.js](../game/src/lunar-world.js) draws the deck. [lunar-tasks.js](../game/src/lunar-tasks.js) manages the three consoles. |
| Sound and settings | [Audio](../game/src/audio.js), [mixer](../game/src/mixer.js), [preferences](../game/src/settings.js) and [voice credits](../plan/audio/README.md) |
| Generated files | [esbuild command](../package.json), [game bundle](../game/dist/game.js) and [notices](../game/dist/game.js.LEGAL.txt) |
| Design history | [Archive guide](../plan/README.md), [art comparison](../Art-review.html) and [research notes](../RESEARCH.md) |

The game source uses ES modules. The fixed-view model also supports CommonJS tests and loads as a classic script in the browser. Keep the module declaration scoped to `game/src`. Both editions depend on files in `plan`. Keep the directory intact when distributing the game.

## Editing a translation

Both editions load the same [offline language pack](../plan/prototype/languages.js). Edit the [catalogs](../game/locales/) and rebuild with `npm run build`. The [compiler](../tools/build-languages.mjs) matches the English messages in `en.json` against the keys of each translation. It rejects missing or extra entries and checks the placeholders.

Use complete messages. For dynamic text, call `tr('Step {0} of {1}', step, total)` when displaying the value. Translations can reorder the numbered fields. Keep stable identifiers in game state and preserve recorded evidence verbatim. Insert translated text with text nodes or canvas drawing commands. The [language menu](../game/src/language-menu.js) translates static labels before either controller starts.

Open either entry point with `?lang=ar` for Arabic or `?lang=pt-BR` for Brazilian Portuguese. The URL takes priority over the saved setting. A fresh profile falls back to English. Test both the title and the cockpit after changing a label. Some labels are drawn on 3D surfaces when the scene loads.

## Rebuilding the star key

The standard build uses the checked-in [sector mesh](../game/src/detent-mesh.js). To change its geometry, install Marmor 0.8.0 and edit the [bezel profile](../tools/atelier/detent.marmor). Run these commands from the repository root.

```sh
npm ci --prefix tools/atelier --ignore-scripts
npm --prefix tools/atelier run bake
node --test tests/key-bezel.test.cjs
npm run build
npm test
```

The export validates two local GLBs. [The key assembly](../game/src/key-bezel.js) repeats a 30° sector twelve times, using the same angular samples at each seam. A second [45° sector](../game/src/compass-mesh.js) forms the eight flutes under the cockpit compass. Both consoles add the brass to their existing geometry batches. The game reads no external models.

## Rebuilding the lunar surfaces

The normal build uses the checked-in data. To change the source grids, put the four linked files from [Credits](../THIRD_PARTY.md#earth-imagery) together in a local directory. Keep the original filenames. The Earth files are the 1280 × 640 preview JPEGs. The Moon uses the 2048 × 1024 colour JPEG and 5760 × 2880 unsigned TIFF. Both tools check the file digests before decoding. Use ImageMagick 7 with `magick` on the path.

```sh
node tools/moon/bake.mjs /path/to/grids
node tools/moon/home.mjs /path/to/grids
```

Regenerate the [lunar lighting](../game/src/lunar-bake.js) after editing the static hardware, terrain or sun direction. This only needs the two npm installations. The tool traces 32 rays per corner of each box face. If the order or transforms change, the renderer skips the affected batch of corner shading until the next bake.

The same command projects sunlight and contact under the fixed hardware. The game combines these masks with the shadows of individual stones. If a layout changes or a run of pixels is incomplete, it projects the hardware again at load time. The test compares every channel against a fresh projection, including the deck normals.

The map uses the [outpost dimensions](../game/src/lunar-site.js) and an elevation trace from the landing rose. The bake samples 113 directions across the north wall. The test casts rays on both sides of each recorded height to check the drawing against the terrain.

The [visibility calculation](../tools/atelier/visibility.mjs) also checks the entire area a pilot can reach on foot. It skips triangles buried under the deck, facing away from every possible eye position or hidden behind a ridge. It tests a three-metre ceiling so it has room above the eye and the survey lens. The renderer keeps all the original triangles for ray queries and cameras beyond the deck. Rebuild the bake if you change the terrain grid, deck or lighting direction.

```sh
npm ci --prefix tools/atelier --ignore-scripts
npm --prefix tools/atelier run shade
node --test tests/lunar-bake.test.cjs tests/moon-relief.test.cjs tests/survey.test.cjs
npm run build
npm test
```

## Reproducing the rover switch

With the atelier dependencies installed, run the [click generator](../tools/atelier/rover-switch.mjs) without arguments to check its 2,908 samples in memory. The following commands also create two listening copies in a fresh directory. The generator and encoder refuse to overwrite an existing output. The original MP3 was encoded with FFmpeg 9.1.

```sh
out=$(mktemp -d)
node tools/atelier/rover-switch.mjs "$out/rover.wav"
ffmpeg -nostdin -n -threads 1 -i "$out/rover.wav" -map_metadata -1 -c:a libmp3lame -b:a 128k -ar 48000 -ac 1 -threads 1 "$out/rover.mp3"
cmp "$out/rover.mp3" game/assets/detent.mp3
```

## Browser tests

Use Python 3.10 or newer in an isolated environment. The examples below use a POSIX shell. On Windows, create the environment with `py -m venv .venv` and activate it in Command Prompt with `.venv\Scripts\activate.bat`. Browser installation is a development step. Gameplay and the campaign checks use local files.

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install playwright
python -m playwright install chromium
python tests/route.py
python tests/landing.py
python tests/checkpoint.py
python tests/campaign.py
python tests/campaign.py --voiced
python tests/campaign.py --width 390 --height 844 --reduced
python tests/campaign.py --lang ar --width 390 --height 844 --reduced
python tests/fixed_languages.py
```

- **Route** exercises both lockdowns, the evidence filing, all three station outcomes and four recordings. Try `--low` or `--width 390 --height 844` separately.
- **Landing** deliberately misses the first approach, retries with manual steering and verifies the aircraft is locked.
- **Checkpoint** covers film recovery, system motion preferences, Vega’s clue and the map at 150% text size.
- **Campaign** flies both assisted approaches, checks the lunar interlocks and restarts after shutdown. The voiced run checks playback events and speaker order. The narrow run emulates touch.
- **Fixed languages** plays all three fixed-view outcomes at desktop and phone widths in every language. Use `--locale ja --viewport phone` to repeat one case.

On macOS, add `--metal` to the Chromium route and campaign commands to request hardware rendering. The landing test selects Metal automatically on macOS. To repeat the station route in other engines, omit `--metal` and run the following commands.

```sh
python -m playwright install firefox webkit
python tests/route.py --engine firefox
python tests/route.py --engine webkit
```

### Focused checks

```sh
python tests/audio.py
python tests/audio.py --width 390 --height 844
python tests/practice.py
python tests/practice.py --width 390 --height 844
python tests/incursion.py
python tests/hud.py --moon
python tests/hud.py --width 390 --height 844
python tests/lunar-light.py
python tests/lunar-light.py --fallback
```

### Studio captures

The optional [studio](../tests/studio/shoot.py) uses POSIX file locks and Playwright. Run it on macOS or Linux after installing the npm dependencies and Chromium. Add `--software` for a software renderer on Linux.

```sh
python -m unittest discover -s tests/studio -p 'test_*.py'
python tests/studio/shoot.py --out ../station-captures arrival main gate:middle1
```

Choose a new directory for each review. To refresh the named captures and report in an existing directory, add `--overwrite`. The studio rejects duplicate names, path separators and symbolic links.

## Release checklist

1. Check a clean checkout with `npm ci` and `npm test`. Inspect failures and skips. The [GitHub workflow](../.github/workflows/checks.yml) covers Node tests and bundle reproduction. Browser and studio checks run separately.
2. Run `npm run build` and `git diff --exit-code -- game/dist plan/prototype/languages.js`. Investigate any difference before distributing the bundle.
3. Run the browser tests from the extracted candidate. Check the title, both editions, manual docking, keyboard controls, muted and voiced campaigns, all station outcomes and restart.
4. Verify the ZIP contains the full folder, assets, recorded evidence and notices. Exclude development dependencies, local environments and test output.
5. Check release notes and download links against the intended tag. Record which browser engines and physical devices were tested. Touch emulation, audio events and automated focus checks alone cannot establish the experience on a phone, with headphones or with a screen reader.

When reporting a problem, include the game version, browser, device, control method, actions taken and expected result. Remove personal information from recordings and logs before sharing them.
