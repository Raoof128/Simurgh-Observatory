'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { createPreferences } = require('../game/src/settings.js');

test('muting the game leaves text backing under device control until the pilot chooses it', () => {
  const saved = new Map();
  const storage = () => ({ getItem: key => saved.get(key), setItem: (key, value) => saved.set(key, value) });
  const load = contrast => createPreferences({ root: { style: { setProperty() {} }, dataset: {} }, storage, contrast });

  load(false).set({ sound: false });
  const quiet = load(true);
  assert.equal(quiet.sound, false);
  assert.equal(quiet.backing, 'strong');
  quiet.set({ scale: 1.3, backing: 'invalid' });
  assert.equal(load(false).backing, 'soft');

  quiet.set({ backing: 'soft' });
  quiet.set({ hide: ['keys'] });
  const next = load(true);
  assert.equal(next.backing, 'soft');
  assert.equal(next.scale, 1.3);
  assert.equal(next.sound, false);
  assert.deepEqual(next.hide, ['keys']);
});
