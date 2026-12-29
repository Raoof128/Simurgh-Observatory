// Both entry points use the same markup, game loop and offline restrictions.
// The compile-time switch keeps the level selector out of the player bundle.
import { buildSync } from 'esbuild';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));

export function compileGame(developer) {
  return buildSync({
    absWorkingDir: root, entryPoints: ['game/src/main.js'], bundle: true,
    define: { __SIMURGH_DEV__: String(developer) },
    format: 'iife', target: 'es2020', minify: true, legalComments: 'linked',
    outfile: developer ? 'game/dist/dev.js' : 'game/dist/game.js',
    write: false, metafile: true,
  });
}

export function developerPage() {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8').replaceAll('\r\n', '\n');
  const script = '<script defer src="game/dist/game.js"></script>';
  if (!html.includes(script) || !html.includes('</head>')) throw new Error('Check the game entry point');
  return html.replace(script, '<script defer src="game/dist/dev.js"></script>')
    .replace('</head>', '  <link rel="stylesheet" href="game/developer.css">\n</head>')
    .replace('<body>', '<body data-developer>')
    .replace('<!doctype html>', '<!doctype html>\n<!-- Generated from index.html by tools/build-game.mjs. -->');
}

// Node 24.0 and 24.1 predate import.meta.main. Keep imports side-effect free.
if (import.meta.main ?? (process.argv[1] === import.meta.filename)) {
  try {
    const page = developerPage();
    const outputs = [compileGame(false), compileGame(true)];
    for (const build of outputs) {
      for (const file of build.outputFiles) writeFileSync(file.path, file.contents);
    }
    writeFileSync(new URL('../dev.html', import.meta.url), page);
  } catch (error) {
    console.error('Game build failed.', error.message);
    process.exitCode = 1;
  }
}
