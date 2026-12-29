'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createControls } = require('../game/src/controls.js');

function setup(t) {
  const win = new EventTarget();
  const surface = walk => Object.assign(new EventTarget(), {
    dataset: { walk }, focus() {}, setPointerCapture() {},
  });
  const canvas = surface(), forward = surface('KeyW'), left = surface('KeyA');
  const doc = Object.assign(new EventTarget(), {
    hasFocus: () => true, querySelectorAll: () => [forward, left],
  });
  for (const [name, value] of Object.entries({ window: win, document: doc, matchMedia: () => ({ matches: false }) })) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, { value, configurable: true });
    t.after(() => {
      if (previous) Object.defineProperty(globalThis, name, previous);
      else delete globalThis[name];
    });
  }
  const turns = [];
  const controls = createControls(canvas, {
    active: () => true,
    look: (x, y) => turns.push([x, y]),
  });
  function pointer(target, type, pointerId, time, clientX, clientY) {
    const event = Object.assign(new Event(type), { pointerId, pointerType: 'touch', button: 0, clientX, clientY });
    Object.defineProperty(event, 'timeStamp', { value: time });
    if (type === 'pointerdown') win.dispatchEvent(event);
    target.dispatchEvent(event);
  }
  const press = (target, id) => pointer(target, 'pointerdown', id, 100, 30, 20);
  const send = (type, id, time, x, y) => pointer(win, type, id, time, x, y);
  return { win, canvas, forward, left, controls, press, send, turns };
}

test('a quick swipe includes its last displacement exactly once and ignores cancelled contacts', t => {
  const { canvas, press, send, turns } = setup(t);
  press(canvas, 1);
  send('pointerup', 1, 120, 40, 15);
  send('lostpointercapture', 1, 120, 0, 0);
  press(canvas, 2);
  send('pointermove', 2, 130, 35, 20);
  send('pointerup', 2, 140, 40, 20);
  press(canvas, 3);
  send('pointercancel', 3, 120, 90, 90);
  press(canvas, 4);
  send('pointermove', 4, 120, NaN, 25);
  send('pointerup', 4, 130, 30, 20);
  assert.deepEqual(turns, [[-.06, .03], [-.03, 0], [-.03, 0]]);
});

test('direction taps between frames retain their duration without extending a sampled hold', t => {
  const { controls, forward, left, press, send } = setup(t);
  press(forward, 1);
  press(left, 2);
  send('pointerup', 1, 130);
  send('lostpointercapture', 1, 130);
  const first = controls.update(.02, 0);
  assert.ok(first.dx < 0 && first.dz < 0);
  send('pointerup', 2, 160);
  const second = controls.update(.08, 0);
  assert.ok(second.dx === 0 && Math.abs(second.dz + .01 * 2.8) < 1e-9);
  assert.deepEqual(controls.update(.08, 0), { dx: 0, dz: 0 });
});

test('cancel, lost capture, reset and duplicate fingers cannot create extra steps', t => {
  const { controls, forward, press, send } = setup(t);
  for (const reason of ['pointercancel', 'lostpointercapture', 'pointerup']) {
    press(forward, 1);
    send(reason, 1, 120);
    if (reason === 'pointerup') controls.reset();
    assert.deepEqual(controls.update(.08, 0), { dx: 0, dz: 0 });
  }
  press(forward, 1);
  press(forward, 2);
  controls.update(.02, 0);
  send('pointerup', 1, 130);
  send('pointerup', 2, 140);
  assert.deepEqual(controls.update(.08, 0), { dx: 0, dz: 0 });
});

test('a long frame cannot queue unlimited movement or repeat a held hardware key', t => {
  const { win, controls, forward, press, send } = setup(t);
  press(forward, 1);
  send('pointerup', 1, 2100);
  const stride = controls.update(.1, 0).dz;
  assert.equal(stride, -.1 * 2.8);
  assert.deepEqual(controls.update(.1, 0), { dx: 0, dz: 0 });
  win.dispatchEvent(Object.assign(new Event('keydown'), { code: 'KeyW' }));
  press(forward, 2);
  assert.equal(controls.update(.1, 0).dz, stride);
  send('pointerup', 2, 220);
  win.dispatchEvent(Object.assign(new Event('keyup'), { code: 'KeyW' }));
  assert.deepEqual(controls.update(.1, 0), { dx: 0, dz: 0 });
});
