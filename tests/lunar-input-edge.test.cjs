'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createControls } = require('../game/src/controls.js');
const { lunarStops, moveOnMoon, nearOnMoon } = require('../game/src/lunar-motion.js');

function pilot(t) {
  const win = new EventTarget();
  const doc = Object.assign(new EventTarget(), { hasFocus: () => true, querySelectorAll: () => [] });
  for (const [name, value] of Object.entries({ document: doc, window: win, matchMedia: () => ({ matches: false }) })) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, { value, configurable: true });
    t.after(() => {
      if (previous) Object.defineProperty(globalThis, name, previous);
      else delete globalThis[name];
    });
  }
  const player = { x: 0, z: 12, yaw: 0, pitch: 0 };
  const controls = createControls(new EventTarget(), {
    active: () => true,
    look(dx, dy) { player.yaw += dx; player.pitch += dy; },
    use() { player.used = nearOnMoon(player, player.yaw); },
    map() { controls.reset(); },
  });
  function key(type, code, time, data) {
    const event = Object.assign(new Event(type), { code }, data);
    Object.defineProperty(event, 'timeStamp', { value: time });
    win.dispatchEvent(event);
  }
  function step(dt) {
    const { dx, dz } = controls.update(dt, player.yaw);
    moveOnMoon(player, dx, dz);
  }
  return { key, step, player };
}

test('a short step or turn between frames can bring each lunar console into reach', t => {
  const { key, step, player } = pilot(t);
  for (const [id, stop] of Object.entries(lunarStops)) for (const code of ['KeyW', 'ArrowRight']) {
    player.x = stop.x;
    player.z = code === 'KeyW' ? stop.fz + 2.23 : stop.z;
    // At a map stop the recessed panel falls just out of reach at 51.5°.
    player.yaw = code === 'KeyW' ? 0 : 51.5 * Math.PI / 180;
    player.used = null;
    assert.equal(nearOnMoon(player, player.yaw), null);
    key('keydown', code, 100);
    key('keyup', code, 125);
    step(.08);
    key('keydown', 'KeyE', 185);
    assert.equal(player.used, id);
    const atConsole = { ...player };
    step(.08);
    assert.deepEqual(player, atConsole);
  }
});

test('quick key movement uses elapsed time and never persists across the lunar map', t => {
  const { key, step, player } = pilot(t);
  key('keydown', 'ArrowUp', 100);
  key('keyup', 'ArrowUp', 140);
  step(.01);
  step(.08);
  assert.ok(Math.abs(player.pitch - .04 * 1.5) < 1e-9);
  const entry = { ...player };
  key('keydown', 'ArrowUp', 200);
  key('keyup', 'ArrowUp', 240);
  key('keydown', 'KeyW', 245);
  key('keydown', 'KeyM', 248);
  key('keyup', 'KeyW', 250);
  key('keydown', 'KeyW', 270, { repeat: true });
  key('keyup', 'KeyW', 280);
  step(.08);
  assert.deepEqual(player, entry);
});
