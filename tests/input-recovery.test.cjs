'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createControls } = require('../game/src/controls.js');

function setup(t) {
  const win = new EventTarget();
  const state = { active: true, focused: true, requests: 0, exits: 0, uses: 0, pauses: 0 };
  const canvas = Object.assign(new EventTarget(), {
    focus() {},
    requestPointerLock() { state.requests++; },
  });
  const pad = Object.assign(new EventTarget(), { dataset: { walk: 'KeyD' }, setPointerCapture() {} });
  const doc = Object.assign(new EventTarget(), {
    hasFocus: () => state.focused,
    querySelectorAll: () => [pad],
    // The browser can keep reporting the old lock until a later task.
    exitPointerLock() { state.exits++; },
    pointerLockElement: null,
  });
  for (const [name, value] of Object.entries({ window: win, document: doc, matchMedia: () => ({ matches: true }) })) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, { value, configurable: true });
    t.after(() => {
      if (previous) Object.defineProperty(globalThis, name, previous);
      else delete globalThis[name];
    });
  }
  const controls = createControls(canvas, {
    active: () => state.active,
    pause() { state.pauses++; state.active = false; controls.reset(); },
    interact() { state.uses++; },
    mouseHint() {},
  });
  function lock(element) {
    doc.pointerLockElement = element;
    doc.dispatchEvent(new Event('pointerlockchange'));
  }
  function key(code, data = {}) {
    return win.dispatchEvent(Object.assign(new Event('keydown', { cancelable: true }), { code }, data));
  }
  function press(target, pointerType) {
    const data = { pointerId: 1, button: 0, pointerType };
    win.dispatchEvent(Object.assign(new Event('pointerdown'), data));
    target.dispatchEvent(Object.assign(new Event('pointerdown'), data));
  }
  return { state, controls, lock, key, win, press, canvas, pad };
}

test('resuming before the old mouse lock exits recaptures once without pausing again', t => {
  const { controls, canvas, state, key, lock, press } = setup(t);
  controls.resume();
  lock(canvas);
  key('Escape');
  assert.equal(state.exits, 1);
  state.active = true;
  controls.resume();
  controls.resume();
  assert.equal(state.requests, 1);
  lock(null);
  assert.equal(state.requests, 2);
  lock(canvas);
  press(canvas, 'mouse');
  assert.equal(state.uses, 1);
  assert.equal(state.pauses, 1);
  lock(null);
  assert.equal(state.pauses, 2);
  assert.equal(state.requests, 2);
});

test('a click to restore mouse look during release cannot use a station or outlive blur', t => {
  const { controls, canvas, state, key, lock, press, win } = setup(t);
  controls.resume();
  lock(canvas);
  key('KeyF');
  press(canvas, 'mouse');
  assert.equal(state.uses, 0);
  lock(null);
  assert.equal(state.requests, 2);
  lock(canvas);
  key('KeyF');
  key('KeyF');
  state.focused = false;
  win.dispatchEvent(new Event('blur'));
  state.focused = true;
  lock(null);
  assert.equal(state.requests, 2);
  assert.equal(state.pauses, 0);
});

test('a system shortcut can swallow keyup without leaving movement stuck or cancelling touch', t => {
  const { controls, key, press, pad, win } = setup(t);
  press(pad, 'touch');
  key('KeyW');
  const moving = controls.update(.05, 0);
  assert.ok(moving.dx > 0 && moving.dz < 0);
  assert.equal(key('MetaLeft', { metaKey: true }), true);
  win.dispatchEvent(Object.assign(new Event('keyup'), { code: 'MetaLeft' }));
  const after = controls.update(.05, 0);
  assert.ok(after.dx > 0 && after.dz === 0);
  win.dispatchEvent(Object.assign(new Event('pointercancel'), { pointerId: 1 }));
  assert.deepEqual(controls.update(.05, 0), { dx: 0, dz: 0 });
  key('KeyW');
  assert.ok(controls.update(.05, 0).dz < 0);
});

test('blur clears mixed movement and ignores late keys until focus returns', t => {
  const { controls, key, press, pad, win, state } = setup(t);
  press(pad, 'touch');
  key('KeyW');
  state.focused = false;
  win.dispatchEvent(new Event('blur'));
  assert.equal(key('KeyA'), true);
  assert.equal(key('Escape'), true);
  press(pad, 'touch');
  assert.deepEqual(controls.update(.05, 0), { dx: 0, dz: 0 });
  state.focused = true;
  key('KeyW', { repeat: true });
  assert.deepEqual(controls.update(.05, 0), { dx: 0, dz: 0 });
  assert.equal(state.pauses, 0);
  key('KeyA');
  assert.ok(controls.update(.05, 0).dx < 0);
});
