'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const { compile } = require('../tools/build-languages.mjs');
const { languages, choose, dictionary } = require('../game/src/language-menu.js');
const { tr } = require('../game/src/locale.js');
const { captions } = require('../game/src/captions.js');
const { lines } = require('../game/src/lines.js');
const { vesperLines } = require('../game/src/vesper.js');
const { splitReports } = require('../game/src/report.js');

const codes = ['en', 'es', 'zh-Hans', 'hi', 'ar', 'pt-BR', 'fr', 'de', 'ja', 'ko', 'ru'];
const read = path => readFileSync(resolve(__dirname, '..', path), 'utf8').replaceAll('\r\n', '\n');
const catalog = code => JSON.parse(read('game/locales/' + code + '.json'));
const keys = catalog('en');

test('language selection accepts only supported tags and survives blocked file storage', () => {
  const blocked = () => { throw new Error('storage unavailable'); };
  const stored = value => () => ({ getItem: key => key === 'simurgh.last-slot.language' ? value : null });
  assert.deepEqual(Object.keys(languages), codes);
  for (const code of codes) {
    assert.equal(choose(code, blocked), code);
    assert.equal(choose(null, stored(code)), code);
    assert.equal(choose(code, stored('de')), code);
  }
  for (const invalid of [null, 'toString', '__proto__', '../de', 'fr/../', '%00', '', 'de-DE', 5, ['fr']]) {
    assert.equal(choose(invalid, blocked), 'en');
    assert.equal(choose(invalid, stored(invalid)), 'en');
    assert.equal(choose(invalid, stored('ja')), 'ja');
  }
});

test('both offline editions load the same reproducible translations before any game scripts', () => {
  assert.equal(read('plan/prototype/languages.js') === compile(), true, 'Rebuild the languages with npm run build');
  for (const page of ['index.html', 'plan/prototype/index.html']) {
    const html = read(page);
    const scripts = [...html.matchAll(/<script\b[^>]+>/gi)].map(match => match[0]);
    assert.match(scripts[0], /languages\.js/);
    assert.match(scripts[0], /\bdefer\b/);
    assert.equal(scripts.filter(script => script.includes('languages.js')).length, 1);
    assert.match(html, /<select id="language" aria-label="Game language">/);
  }
});

test('messages preserve keycaps, placeholders, outer whitespace and literal punctuation', t => {
  const text = dictionary(['Go to {0}', '{0} of {1}', 'Open the log'], ['{0}へ', '{1} 件のうち {0}', 'ログを開く'], 'ja');
  const before = globalThis.SimurghLanguage;
  t.after(() => {
    if (before) globalThis.SimurghLanguage = before;
    else delete globalThis.SimurghLanguage;
  });
  globalThis.SimurghLanguage = { text };
  assert.equal(tr('  Open   the log  '), '  ログを開く  ');
  assert.equal(tr('Go to {0}', '$&{1}'), '$&{1}へ');
  assert.equal(tr('{0} of {1}', 0, 2), '2 件のうち 0');
  assert.equal(tr('Vega'), 'Vega');
  assert.equal(tr('constructor'), 'constructor');
  assert.equal(tr(null), null);
  assert.deepEqual(splitReports('AはBを待つ。C'), ['A', 'は', 'B', 'を待つ。', 'C']);
  assert.deepEqual(splitReports('ÀBC, CAB, B1, A_B, ÇA'), ['ÀBC, CAB, B1, A_B, ÇA']);
});

test('Arabic keeps the event number and receipt count together', () => {
  const text = dictionary(['proof'], ['الدليل #6–9 و ×1'], 'ar');
  assert.equal(text('proof'), 'الدليل \u2066#6–9\u2069 و \u2066×1\u2069');
});

for (const code of codes.slice(1)) {
  test('complete offline story, controls, film and voice captions in ' + code, () => {
    const map = catalog(code);
    assert.deepEqual(Object.keys(map).sort(), [...keys].sort());
    const text = dictionary(keys, keys.map(key => map[key]), code);
    const messages = [
      'The Last Slot', 'Game language', 'Fly to the Observatory', 'Fixed-view edition',
      'Sound on', 'Survey lens', 'Save PNG', 'Resume', 'Your last slot', 'Uplink relay',
      'Witness recorders', 'Return to title', 'Start another shift', 'UNSURE', 'The question she kept',
      ...captions.map(cue => cue[2]), ...Object.values(lines), ...Object.values(vesperLines),
    ];
    for (const key of messages) {
      assert.equal(typeof key, 'string');
      assert.notEqual(text(key), key, code + ' needs ' + key);
    }
  });
}
