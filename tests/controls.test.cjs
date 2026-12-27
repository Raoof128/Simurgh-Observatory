'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createControls } = require('../game/src/controls.js');

function send(target, type, data = {}) {
  target.dispatchEvent(Object.assign(new Event(type, { cancelable: true }), data));
}

function setup(t, fine = true) {
  const win = new EventTarget();
  const canvas = Object.assign(new EventTarget(), { focus() {}, setPointerCapture() {} });
  const forward = Object.assign(new EventTarget(), { dataset: { walk: 'KeyW' }, setPointerCapture() {} });
  const state = { active: true, focused: true, attempts: 0, pauses: 0, uses: 0, turns: [], hints: [] };
  const doc = Object.assign(new EventTarget(), {
    hidden: false,
    hasFocus: () => state.focused,
    querySelectorAll: () => [forward],
    pointerLockElement: null,
    exitPointerLock: () => changeLock(null),
  });
  function changeLock(element) {
    doc.pointerLockElement = element;
    send(doc, 'pointerlockchange');
  }
  canvas.requestPointerLock = () => { state.attempts++; };
  for (const [name, value] of Object.entries({ document: doc, window: win, matchMedia: () => ({ matches: fine }) })) {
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
    look: (x, y) => state.turns.push([x, y]),
    interact: () => state.uses++,
    mouseHint: enabled => state.hints.push(enabled),
  });
  const key = code => send(win, 'keydown', { code });
  const move = (x, y) => send(canvas, 'pointermove', { pointerType: 'mouse', clientX: x, clientY: y });
  const relative = (x, y) => send(doc, 'mousemove', { movementX: x, movementY: y });
  function press(target, pointerType = 'mouse', pointerId = 1) {
    const event = { pointerType, pointerId, clientX: 10, clientY: 10, button: 0 };
    send(win, 'pointerdown', event);
    send(target, 'pointerdown', event);
  }
  return { win, doc, canvas, forward, state, controls, changeLock, move, relative, key, press };
}

test('entering a deck captures once and uses only relative mouse motion until a panel opens', t => {
  const { canvas, controls, state, changeLock, move, relative, press } = setup(t);
  controls.resume();
  controls.resume();
  assert.equal(state.attempts, 1);
  changeLock(canvas);
  move(130, 150);
  move(200, 50);
  relative(100, -50);
  relative(Infinity, 0);
  assert.deepEqual(state.turns, [[-100 * .0023, 50 * .0023]]);
  press(canvas);
  assert.equal(state.uses, 1);
  controls.reset();
  state.active = false;
  relative(40, 20);
  move(200, 150);
  controls.resume();
  assert.equal(state.pauses, 0);
  assert.equal(state.attempts, 1);
  assert.equal(state.turns.length, 1);
  state.active = true;
  controls.resume();
  assert.equal(state.attempts, 2);
  changeLock(canvas);
  changeLock(null);
  assert.equal(state.pauses, 1);
});

test('F keeps the cursor free across panels, and a click recaptures without operating the station', t => {
  const { controls, canvas, state, changeLock, key, press, move } = setup(t);
  controls.resume();
  changeLock(canvas);
  key('KeyF');
  controls.reset();
  controls.resume();
  move(20, 20);
  move(40, 40);
  assert.equal(state.attempts, 1);
  assert.equal(state.turns.length, 0);
  assert.equal(state.pauses, 0);
  press(canvas);
  assert.equal(state.attempts, 2);
  assert.equal(state.uses, 0);
  assert.deepEqual(state.hints, [false, true]);
});

test('denied capture still gives button-free look without jumps or repeated prompts', async t => {
  const { canvas, state, controls, move, press, win, doc } = setup(t);
  canvas.requestPointerLock = () => { state.attempts++; return Promise.reject(new Error('Unavailable')); };
  controls.resume();
  await Promise.resolve();
  move(5, 10);
  move(15, 20);
  send(canvas, 'pointerleave');
  move(900, 600);
  assert.deepEqual(state.turns, [[-10 * .0023, -10 * .0023]]);
  state.focused = false;
  send(win, 'blur');
  move(20, 40);
  state.focused = true;
  move(900, 20);
  controls.reset();
  controls.resume();
  move(30, 50);
  assert.equal(state.turns.length, 1);
  assert.equal(state.attempts, 1);
  press(canvas);
  assert.equal(state.attempts, 2);
  doc.hidden = true;
  send(doc, 'visibilitychange');
  move(30, 35);
  assert.equal(state.turns.length, 1);
});

test('legacy lock errors allow looking, and F can retry after freeing the cursor', t => {
  const { controls, doc, canvas, state, key, move, changeLock, relative } = setup(t);
  controls.resume();
  send(doc, 'pointerlockerror');
  controls.reset();
  controls.resume();
  move(100, 90);
  move(120, 80);
  assert.equal(state.attempts, 1);
  assert.equal(state.turns.length, 1);
  key('KeyF');
  move(200, 120);
  assert.equal(state.turns.length, 1);
  key('KeyF');
  assert.equal(state.attempts, 2);
  changeLock(canvas);
  relative(10, 20);
  assert.equal(state.turns.length, 2);
  assert.deepEqual(state.hints, [false, true]);
});

test('a late grant after reset is released and an old rejection cannot disable the next request', async t => {
  const { controls, canvas, doc, changeLock, state, relative } = setup(t);
  controls.resume();
  controls.reset();
  changeLock(canvas);
  assert.equal(doc.pointerLockElement, null);
  let reject;
  canvas.requestPointerLock = () => new Promise((_, fail) => { reject = fail; });
  controls.resume();
  const first = reject;
  controls.reset();
  controls.resume();
  first(new Error('Cancelled'));
  await Promise.resolve();
  changeLock(canvas);
  relative(30, 4);
  assert.equal(state.turns.length, 1);
  assert.equal(state.pauses, 0);
});

test('touch entry never captures, and swiping works alongside the movement pad', t => {
  const { controls, win, state, canvas, forward, press, move } = setup(t);
  press(new EventTarget(), 'touch', 3);
  controls.resume();
  move(12, 10);
  move(18, 10);
  assert.equal(state.attempts, 0);
  assert.equal(state.turns.length, 0);
  press(forward, 'touch', 4);
  press(canvas, 'touch', 5);
  send(win, 'pointermove', { pointerId: 5, pointerType: 'touch', clientX: 20, clientY: 5 });
  assert.deepEqual(state.turns, [[-.06, .03]]);
  send(win, 'pointerup', { pointerId: 5 });
  assert.ok(controls.update(.1, 0).dz < 0);
  send(win, 'pointercancel', { pointerId: 4 });
  assert.equal(controls.update(.1, 0).dz, 0);
});

test('a swipe can begin while the mouse lock is still being released', t => {
  const { controls, doc, canvas, state, win, changeLock, press, relative } = setup(t);
  controls.resume();
  changeLock(canvas);
  let exits = 0;
  doc.exitPointerLock = () => { exits++; };
  press(canvas, 'touch', 3);
  assert.equal(exits, 1);
  relative(70, 20);
  const swipe = x => send(win, 'pointermove', { pointerId: 3, pointerType: 'touch', clientX: x, clientY: 10 });
  swipe(15);
  assert.equal(state.turns.length, 0);
  changeLock(null);
  swipe(20);
  assert.deepEqual(state.turns, [[-.06, 0]]);
  assert.equal(state.pauses, 0);
  send(win, 'pointerup', { pointerId: 3 });
  swipe(30);
  assert.equal(state.turns.length, 1);
});

test('cancelling a swipe before lock release leaves no drag behind', t => {
  const { controls, doc, canvas, state, win, changeLock, press } = setup(t);
  controls.resume();
  changeLock(canvas);
  doc.exitPointerLock = () => {};
  press(canvas, 'touch', 3);
  send(win, 'pointercancel', { pointerId: 3 });
  changeLock(null);
  send(win, 'pointermove', { pointerId: 3, pointerType: 'touch', clientX: 25, clientY: 5 });
  assert.deepEqual(state.turns, []);
});

test('keyboard and assistive pad clicks take one bounded step, independent of frame rate', t => {
  const { controls, forward, state, win, press } = setup(t, false);
  const click = () => send(forward, 'click', { detail: 0 });
  click();
  const first = controls.update(.1, 0).dz;
  assert.ok(first < 0);
  assert.equal(controls.update(.1, 0).dz, 0);
  click();
  const steps = Array.from({ length: 5 }, () => controls.update(.03, 0).dz);
  assert.ok(Math.abs(steps.reduce((sum, dz) => sum + dz, 0) - first) < 1e-9);
  assert.equal(steps[4], 0);
  press(forward, 'touch', 7);
  assert.equal(controls.update(.1, 0).dz, first);
  send(win, 'pointerup', { pointerId: 7 });
  send(forward, 'click', { detail: 1 });
  assert.equal(controls.update(.1, 0).dz, 0);
  click();
  controls.reset();
  assert.equal(controls.update(.1, 0).dz, 0);
  state.active = false;
  click();
  state.active = true;
  assert.equal(controls.update(.1, 0).dz, 0);
});

test('a cancelled event-only request drains its error before the next capture', t => {
  const { controls, doc, canvas, state, changeLock, relative } = setup(t);
  controls.resume();
  controls.reset();
  controls.resume();
  controls.resume();
  assert.equal(state.attempts, 1);
  send(doc, 'pointerlockerror');
  assert.equal(state.attempts, 2);
  changeLock(canvas);
  relative(5, 10);
  assert.equal(state.turns.length, 1);
  assert.equal(doc.pointerLockElement, canvas);
});

test('an event-only grant can serve a resumed deck, but a later reset drops a queued retry', t => {
  const { controls, doc, canvas, state, changeLock, relative } = setup(t);
  controls.resume();
  controls.reset();
  controls.resume();
  changeLock(canvas);
  relative(5, 10);
  assert.equal(state.turns.length, 1);
  assert.equal(state.attempts, 1);
  controls.reset();
  controls.resume();
  controls.reset();
  controls.resume();
  controls.reset();
  send(doc, 'pointerlockerror');
  assert.equal(state.attempts, 2);
  controls.resume();
  assert.equal(state.attempts, 3);
});
