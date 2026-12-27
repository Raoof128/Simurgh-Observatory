'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const { buildSync } = require('esbuild');
const { captions } = require('../game/src/captions.js');
const { lines } = require('../game/src/lines.js');
const { vesperLines } = require('../game/src/vesper.js');
const { createAudio } = require('../game/src/audio.js');
const { logs } = require('../game/src/logs.js');
const { stations, objective, available } = require('../game/src/stations.js');
const { clear, setLock } = require('../game/src/motion.js');

const root = path.resolve(__dirname, '..');
const bundle = 'game/dist/game.js';

// Test exact spelling on case-insensitive systems too. Reject links outside
// the checkout before opening any release asset referenced by HTML or CSS.
function local(ref) {
  assert.match(ref, /^[\w-]+(?:\/[\w-]+)*(?:\.[\w-]+)+$/);
  let file = root;
  try {
    for (const name of ref.split('/')) {
      assert.ok(fs.readdirSync(file).includes(name), 'Missing or miscapitalized ' + ref);
      file = path.join(file, name);
      assert.ok(!fs.lstatSync(file).isSymbolicLink(), 'Symlink in ' + ref);
    }
    const stat = fs.statSync(file);
    assert.ok(stat.isFile() && stat.size > 0, 'Empty asset ' + ref);
    return file;
  } catch (cause) {
    throw new Error('Cannot verify release asset ' + ref, { cause });
  }
}

const read = ref => fs.readFileSync(local(ref), 'utf8').replaceAll('\r\n', '\n');

test('offline page loads deferred dependencies in order and restricts network access', () => {
  const html = read('index.html');
  const csp = html.match(/http-equiv="Content-Security-Policy"\s+content="([^"]+)"/i)?.[1];
  assert.ok(csp, 'Missing content security policy');
  const directives = csp.split(';').map(rule => rule.trim().split(/\s+/)).filter(([name]) => name);
  const rules = new Map(directives.map(([name, ...tokens]) => [name, tokens]));
  assert.equal(rules.size, directives.length);
  for (const name of ['default-src', 'base-uri', 'form-action']) {
    assert.deepEqual(rules.get(name), ["'none'"]);
  }
  for (const [name, sources] of rules) {
    const allowed = ["'none'", "'self'", 'file:'];
    if (name === 'img-src') allowed.push('data:');
    assert.ok(sources.every(source => allowed.includes(source)), 'Review CSP directive ' + name);
  }
  for (const name of ['script-src', 'style-src', 'img-src', 'media-src', 'font-src']) {
    assert.ok(rules.get(name)?.includes("'self'"), 'Missing local ' + name);
  }
  const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
  assert.deepEqual(scripts.map(([, attrs, body]) => {
    assert.match(attrs, /\bdefer\b/);
    assert.doesNotMatch(attrs, /\b(?:async|module)\b/);
    assert.equal(body.trim(), '');
    return attrs.match(/\bsrc="([^"]+)"/)?.[1];
  }), ['plan/prototype/model.js', 'plan/evidence/record.js', 'plan/prototype/archive.js',
    'plan/prototype/sound.js', bundle]);
  const refs = [...html.matchAll(/\b(?:src|href|poster)=["']([^"']+)["']/gi)].map(m => m[1]);
  for (const name of ['game/style.css', 'game/mixer.css', 'game/breach.css', 'game/mission.css', 'game/chart.css', 'game/replay.css',
    'plan/intro/Flight.mp4', 'plan/intro/Title.jpg', 'plan/prototype/index.html']) assert.ok(refs.includes(name), name);
  assert.equal(refs.filter(ref => ref === '#rose').length, 2);
  assert.match(html, /<symbol id="rose"/);
  for (const ref of refs) {
    // Both compass emblems reference this document's inline SVG definition.
    if (ref === '#rose') continue;
    local(ref);
    if (!ref.endsWith('.css')) continue;
    const css = read(ref);
    assert.doesNotMatch(css, /@import\b/i);
    for (const [, url] of css.matchAll(/url\(\s*["']?([^"')\s]+)/gi)) {
      local(path.posix.join(path.posix.dirname(ref), url));
    }
  }
});

test('the HUD uses the packaged typeface with its distribution license', () => {
  assert.match(read('game/style.css'), /url\('type\/Outfit\.woff2'\)/);
  assert.equal(fs.readFileSync(local('game/type/Outfit.woff2')).subarray(0,4).toString(), 'wOF2');
  assert.match(read('game/type/OFL.txt'), /SIL OPEN FONT LICENSE/i);
});

test('shipped game and linked notices match a clean in-memory build with no external imports', () => {
  const build = buildSync({
    absWorkingDir: root, entryPoints: ['game/src/main.js'], bundle: true,
    format: 'iife', target: 'es2020', minify: true, legalComments: 'linked',
    outfile: bundle, write: false, metafile: true,
  });
  assert.equal(build.metafile.outputs[bundle].entryPoint, 'game/src/main.js');
  assert.deepEqual(build.metafile.outputs[bundle].imports, []);
  assert.ok(build.metafile.inputs['plan/evidence/last-slot.json']);
  const files = build.outputFiles.map(file => {
    const ref = path.relative(root, file.path).split(path.sep).join('/');
    // A checkout may use CRLF. Avoid printing a 600 KiB diff on failure.
    assert.ok(read(ref) === file.text.replaceAll('\r\n', '\n'), 'Stale ' + ref + '. Run npm run build.');
    return ref;
  });
  assert.deepEqual(files.sort(), [bundle, bundle + '.LEGAL.txt']);
});

test('embedded arrival captions preserve every WebVTT timestamp and line break', () => {
  const [header, ...blocks] = read('plan/intro/Flight.vtt').trimEnd().split('\n\n');
  assert.equal(header, 'WEBVTT');
  assert.equal(blocks.length, 27);
  const seconds = value => {
    const [h, m, s] = value.split(':').map(Number);
    return h * 3600 + m * 60 + s;
  };
  assert.deepEqual(captions, blocks.map(block => {
    const [times, ...text] = block.split('\n');
    return [...times.split(' --> ').map(seconds), text.join('\n')];
  }));
});

test('mixer plays packaged voice, ambient and effect assets and captions each character', t => {
  const played = [];
  let speech;
  class Player {
    constructor(src) { this.src = src; this.paused = true; }
    play() { played.push(this.src); this.paused = false; }
    pause() { this.paused = true; }
  }
  const events = { addEventListener() {} };
  const originals = new Map();
  let audio;
  t.after(() => {
    try {
      audio?.stop();
    } finally {
      for (const [key, descriptor] of originals) {
        if (descriptor) Object.defineProperty(globalThis, key, descriptor);
        else delete globalThis[key];
      }
    }
  });
  for (const [key, value] of Object.entries({ Audio: Player, window: events, document: events })) {
    originals.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
    Object.defineProperty(globalThis, key, { value, configurable: true });
  }
  audio = createAudio({}, (speaker, text) => { speech = [speaker, text]; });
  audio.enable(true);
  audio.mode('play');
  assert.deepEqual(played, ['plan/audio/music.mp3', 'plan/audio/room.mp3']);
  const effects = {
    'game/assets': ['foot1', 'foot2', 'lockdown', 'unlock', 'vesper', 'brake', 'dock', 'buckle'],
    'plan/audio': ['press', 'step', 'deny', 'free', 'reserve', 'send', 'receive', 'seal',
      'error', 'success', 'guide', 'shutter'],
  };
  for (const [dir, names] of Object.entries(effects)) {
    for (const name of names) {
      audio.cue(name);
      assert.equal(played.at(-1), dir + '/' + name + '.mp3');
    }
  }
  assert.equal(Object.keys(lines).length, 29);
  for (const [name, text] of Object.entries(lines)) {
    audio.say(name);
    assert.deepEqual(speech, ['Vega', text]);
    assert.equal(played.at(-1), 'plan/audio/vega/' + name + '.mp3');
  }
  for (const [name, text] of Object.entries(vesperLines)) {
    const start = played.length;
    audio.say(name, true);
    assert.deepEqual(speech, ['Vesper', text]);
    const clips = name.startsWith('lunar-') ? [name] : ['vesper', 'station-' + name];
    assert.deepEqual(played.slice(start), clips.map(clip => 'game/assets/' + clip + '.mp3'));
  }
  const count = played.length;
  audio.say('../outside');
  audio.cue('__proto__');
  assert.equal(played.length, count);
  for (const ref of new Set(played)) {
    const data = fs.readFileSync(local(ref));
    assert.ok(data.length > 512, 'Truncated media in ' + ref);
    assert.match(data.subarray(0, 3).toString('hex'), /^(494433|ff[ef])/, ref);
  }
});

test('both physical and map routes respect the two opposite lockdowns, even with prior logs', t => {
  const lab = ['gate', 'rail', 'archive'];
  const deck = ['main', 'recorder', 'orrery', 'fuel', 'plane', 'rover'];
  const collectibles = Object.keys(logs);
  assert.deepEqual(collectibles.sort(), ['fuel', 'orrery', 'plane', 'rail']);
  assert.deepEqual(Object.keys(stations).sort(), [...lab, ...deck].sort());
  const lock = on => { setLock('port', on); setLock('starboard', on); };
  t.after(() => lock(false));
  for (const breach of ['', 'recorder', 'rover', 'rail']) {
    lock(Boolean(breach));
    const allowed = !breach ? [...deck, ...lab] : breach === 'rail' ? lab : deck;
    for (const [id, position] of Object.entries(stations)) {
      assert.equal(available(id, breach), allowed.includes(id), breach + ' / ' + id);
      assert.ok(clear(position, position), 'Invalid approach ' + id);
    }
    for (const sign of [-1, 1]) {
      const aisle = { x: sign * 2.6, z: -4.22 };
      assert.equal(clear({ x: aisle.x, z: .8 }, aisle), !breach);
      assert.ok(clear(aisle, stations.rail));
      assert.ok(clear(aisle, sign < 0 ? stations.gate : stations.archive));
    }
    // Any subset of the four logs can have been collected before dispatch.
    for (let mask = 0; mask < 16; mask++) {
      const found = new Set(collectibles.filter((_, i) => mask & (1 << i)));
      const routes = { deck: 'main', gate: 'gate', trace: 'gate', proof: 'archive',
        contain: 'main', outcome: 'main', solved: ['rail', 'orrery', 'plane', 'fuel'].find(id => !found.has(id)) ?? null };
      for (const [scene, normal] of Object.entries(routes)) {
        const [id, , , key] = objective(scene, breach, found);
        assert.equal(id, breach || normal);
        if (id) assert.ok(allowed.includes(id));
        assert.ok(Object.hasOwn(lines, key), 'Missing guide cue ' + key);
      }
    }
  }
});

test('the radio catalog and score files are complete and directions name the current objective', () => {
  const voices = fs.readdirSync(path.join(root, 'plan/audio/vega')).filter(f => f.endsWith('.mp3'));
  assert.deepEqual(voices.sort(), Object.keys(lines).map(key => key + '.mp3').sort());
  for (const clip of ['remembrance', 'tension', 'motor']) {
    const file = local('game/assets/' + clip + '.mp3');
    assert.ok(fs.statSync(file).size > 512);
  }
  assert.equal(Object.keys(vesperLines).length, 16);
  assert.equal(objective('contain', 'rail', new Set())[3], 'intercom');
  const recovered = new Set();
  for (const key of ['rail', 'orrery', 'plane', 'fuel']) {
    assert.equal(objective('solved', '', recovered)[3], key);
    recovered.add(key);
  }
  assert.equal(objective('solved', '', recovered)[3], 'complete');
});
