'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { clean, cover, createPreferences, dress, initialLowDetail, keep, parts, recall, scales } = require('../game/src/settings.js');

function page() {
  const style = new Map();
  return { style: { setProperty: (key, value) => style.set(key, value), get: key => style.get(key) }, dataset: {} };
}
function disk(text = null) {
  const kept = new Map(text === null ? [] : [['simurgh.last-slot.settings', text]]);
  return { kept, open: () => ({ getItem: key => kept.get(key) ?? null, setItem: (key, value) => kept.set(key, value) }) };
}

test('saved settings are read back only when every value is one the game offers', () => {
  const good = { scale: 1.3, backing: 'strong', hide: ['keys', 'bearing'], detail: 'low', motion: 'reduced', sound: false,
    levels: { voice: .5, music: 0 } };
  assert.deepEqual(clean(good), { ...good, hide: ['bearing', 'keys'] });
  for (const junk of [null, undefined, 7, 'text', [], [good], true]) assert.deepEqual(clean(junk), {});
  assert.deepEqual(clean({
    scale: 40, backing: 'none', hide: 'keys', detail: 'ultra', motion: 1, sound: 'on',
    levels: { voice: 2, music: -1, effects: NaN, ambience: '1', master: 1, toString: 1 },
  }), {});
  assert.deepEqual(clean({ hide: ['goal', 'keys', 'keys', '__proto__', null] }).hide, ['keys']);
  assert.equal(clean(JSON.parse('{"__proto__":{"scale":1.5}}')).scale, undefined);
});

test('automatic detail uses the shorter side of the current touch viewport in either orientation', () => {
  for (const [width, height, low] of [
    [430, 932, true], [375, 659, true], [1024, 1366, false],
    [1366, 630, true], [899, 1200, true], [900, 1200, false],
  ]) {
    assert.equal(initialLowDetail(undefined, true, width, height), low);
    assert.equal(initialLowDetail(undefined, true, height, width), low);
    assert.equal(initialLowDetail(undefined, false, width, height), false);
  }
  // A missing or temporarily collapsed touch viewport cannot justify High.
  for (const height of [0, NaN, Infinity, undefined, '920']) {
    assert.equal(initialLowDetail(undefined, true, 1024, height), true);
  }
});

test('only explicit detail choices persist and they override the automatic choice', () => {
  const { open } = disk();
  const load = () => createPreferences({ root: page(), storage: open, contrast: false });
  const prefs = load();
  assert.equal(initialLowDetail(prefs.detail, true, 932, 430), true);
  prefs.set({ sound: false });
  assert.deepEqual(recall(open), { sound: false });
  prefs.set({ detail: 'high' });
  assert.equal(initialLowDetail(load().detail, true, 932, 430), false);
  prefs.set({ detail: 'low' });
  assert.equal(initialLowDetail(load().detail, false, 1920, 1080), true);
  assert.equal(initialLowDetail('unrecognised', true, 932, 430), true);
});

test('nothing about the shift can reach storage', () => {
  const { kept, open } = disk();
  keep(open, { scale: 1.15, found: ['plane'], scene: 'solved', breach: 'rail', name: 'pilot' });
  assert.deepEqual([...kept.values()].map(JSON.parse), [{ scale: 1.15 }]);
});

test('blocked, damaged or oversized storage falls back without an error', () => {
  const blocked = () => { throw new Error('SecurityError'); };
  assert.deepEqual(recall(blocked), {});
  assert.deepEqual(recall(() => undefined), {});
  assert.doesNotThrow(() => keep(blocked, { scale: 1.5 }));
  for (const text of ['{', 'null', '[]', '"x"', JSON.stringify({ scale: 1.5, pad: 'x'.repeat(4000) })]) {
    assert.deepEqual(recall(disk(text).open), {}, text.slice(0, 20));
  }
  const root = page();
  const prefs = createPreferences({ root, storage: blocked, contrast: false });
  prefs.set({ scale: 1.5, backing: 'strong' });
  assert.equal(root.style.get('--scale'), '1.5');
  assert.equal(prefs.get('backing'), 'strong');
});

test('each choice reaches the page at once and survives a reload', () => {
  const { open } = disk(), root = page();
  const prefs = createPreferences({ root, storage: open, contrast: false });
  // The defaults leave no attribute, which is how the display reads them.
  assert.deepEqual([root.style.get('--scale'), root.dataset], ['1', {}]);
  for (const scale of scales) {
    prefs.set({ scale });
    assert.equal(root.style.get('--scale'), String(scale));
  }
  prefs.set({ hide: ['keys', 'bearing'] });
  prefs.set({ backing: 'strong' });
  assert.deepEqual(root.dataset, { backing: 'strong', hide: 'bearing keys' });
  const after = page(), next = createPreferences({ root: after, storage: open, contrast: false });
  assert.deepEqual(after.dataset, root.dataset);
  assert.equal(next.scale, 1.5);
  next.set({ hide: [], backing: 'soft' });
  assert.deepEqual(after.dataset, {});
  prefs.set({ scale: 9 });
  assert.equal(prefs.get('scale'), 1.5);
});

test('a stale tab saves only its edits and leaves other choices in place', () => {
  const { open } = disk();
  const load = () => createPreferences({ root: page(), storage: open, contrast: true });
  const first = load(), second = load();
  first.set({ scale: 1.5, sound: false, motion: 'reduced', hide: ['keys'], levels: { voice: .35 } });
  second.set({ detail: 'low', scale: 9, backing: 'invalid' });
  assert.deepEqual(recall(open), {
    scale: 1.5, sound: false, motion: 'reduced', hide: ['keys'], levels: { voice: .35 }, detail: 'low',
  });
  // Changes in another tab must not resize a running game or pin its device defaults.
  assert.equal(second.get('scale'), 1);
  second.set({ scale: 1.15 });
  first.set({ sound: true });
  const next = load();
  assert.deepEqual([next.scale, next.sound, next.detail], [1.15, true, 'low']);
  assert.equal(first.get('scale'), 1.5);
});

test('unavailable storage retains local edits and retries them without overwriting another tab', () => {
  const { open } = disk();
  const root = page();
  let failure = 'write';
  const storage = () => ({
    getItem(key) {
      if (failure === 'read') throw new Error('SecurityError');
      return open().getItem(key);
    },
    setItem(key, value) {
      if (failure === 'write') throw new Error('QuotaExceededError');
      open().setItem(key, value);
    },
  });
  const prefs = createPreferences({ root, storage, contrast: true });
  prefs.set({ scale: 1.5, sound: false });
  assert.equal(root.style.get('--scale'), '1.5');
  assert.deepEqual(recall(open), {});
  keep(open, { backing: 'soft', motion: 'reduced' });
  failure = 'read';
  prefs.set({ detail: 'low' });
  assert.equal(prefs.get('detail'), 'low');
  assert.deepEqual(recall(open), { backing: 'soft', motion: 'reduced' });
  failure = null;
  prefs.set({ hide: ['slab'] });
  assert.deepEqual(recall(open), {
    backing: 'soft', motion: 'reduced', scale: 1.5, sound: false, detail: 'low', hide: ['slab'],
  });
});

test('retrying a failed save respects a newer choice in another tab', () => {
  const { open } = disk();
  let blocked = true;
  const storage = () => ({
    getItem: key => open().getItem(key),
    setItem(key, value) {
      if (blocked) throw new Error('QuotaExceededError');
      open().setItem(key, value);
    },
  });
  const here = createPreferences({ root: page(), storage, contrast: false });
  here.set({ detail: 'low', scale: 1.3, hide: ['keys'] });
  keep(open, { detail: 'high', hide: ['slab'] });
  here.set({ backing: 'strong' });
  blocked = false;
  here.set({ sound: false });
  assert.deepEqual(recall(open), {
    detail: 'high', scale: 1.3, hide: ['slab'], backing: 'strong', sound: false,
  });
  assert.equal(here.get('detail'), 'low'); // Never resize a running shift behind the pilot's back.
  here.set({ detail: 'low' });
  assert.equal(recall(open).detail, 'low');
});

test('a system that asks for more contrast starts with the solid plate, and a saved choice wins', () => {
  assert.equal(createPreferences({ root: page(), storage: disk().open, contrast: true }).backing, 'strong');
  assert.equal(createPreferences({ root: page(), storage: disk('{"backing":"soft"}').open, contrast: true }).backing, 'soft');
});

test('no switch can take away the goal, the reticle, the prompt or the radio', () => {
  assert.deepEqual(parts, {
    bearing: 'Direction strip', slot: 'Slot counter', slab: 'Event plates', detail: 'Objective detail', keys: 'Key hints',
  });
  const root = page();
  dress(root, { hide: Object.keys(parts) });
  assert.equal(root.dataset.hide, 'bearing slot slab detail keys');
});

test('the sample window fills itself from the middle of any view', () => {
  for (const [w, h] of [[1510, 849], [390, 844], [844, 390], [720, 405]]) {
    const plate = { width: 720, height: 405 };
    const [x, y, cw, ch] = cover({ width: w, height: h }, plate);
    assert.ok(x >= -1e-9 && y >= -1e-9 && x + cw <= w + 1e-9 && y + ch <= h + 1e-9);
    assert.ok(Math.abs(cw / ch - plate.width / plate.height) < 1e-9);
    assert.ok(Math.abs(x * 2 + cw - w) < 1e-9 && Math.abs(y * 2 + ch - h) < 1e-9);
  }
});
