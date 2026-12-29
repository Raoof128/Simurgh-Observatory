'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const { developerPage, compileGame } = require('../tools/build-game.mjs');
const { checkpoints } = require('../game/src/checkpoints.js');
const { previewFor } = require('../game/src/developer.js');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8').replaceAll('\r\n', '\n');

test('developer entry shares the current player markup and local-only policy', () => {
  const dev = read('dev.html'), normal = read('index.html');
  assert.equal(dev, developerPage());
  assert.match(dev, /<body data-developer>/);
  assert.doesNotMatch(dev, /game\/dist\/game\.js/);
  assert.doesNotMatch(normal, /data-developer|developer\.css|game\/dist\/dev\.js/);
  const policy = /<meta http-equiv="Content-Security-Policy"[^>]*>/;
  assert.equal(dev.match(policy)[0], normal.match(policy)[0]);
  assert.match(read('game/developer.css'), /#developer/);
  assert.doesNotMatch(read('game/dist/game.js'), /data-checkpoint|Developer mode|dev-start/);
});

test('developer bundle and notices reproduce offline without lazy network imports', () => {
  const build = compileGame(true);
  const js = build.metafile.outputs['game/dist/dev.js'];
  assert.deepEqual(js.imports, []);
  for (const file of ['main', 'checkpoints', 'developer']) {
    assert.ok(js.inputs['game/src/' + file + '.js'].bytesInOutput > 0);
  }
  assert.equal(build.outputFiles.length, 2);
  for (const out of build.outputFiles) {
    const ref = path.relative(root, out.path);
    assert.ok(read(ref) === out.text.replaceAll('\r\n', '\n'), 'Stale ' + ref + '. Run npm run build.');
  }
});

test('all level previews point to a packaged local JPEG', () => {
  const files = new Set();
  for (const item of checkpoints) {
    const file = previewFor(item) + '.jpg';
    assert.match(file, /^[a-z-]+\.jpg$/);
    const bytes = fs.readFileSync(path.join(root, 'game/views/developer', file));
    assert.equal(bytes.readUInt16BE(0), 0xffd8);
    files.add(file);
  }
  assert.deepEqual(files, new Set(fs.readdirSync(path.join(root, 'game/views/developer'))
    .filter(file => file.endsWith('.jpg'))));
});
