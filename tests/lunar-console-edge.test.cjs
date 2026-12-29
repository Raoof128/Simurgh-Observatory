'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { lunarStops, nearOnMoon } = require('../game/src/lunar-motion.js');
const { initialLunarTask, stepLunarTask } = require('../game/src/lunar-tasks.js');

test('the guide can aim across a nearby panel without offering a console outside the view', () => {
  for (const [id, { fx, fz }] of Object.entries(lunarStops)) {
    for (const side of [-1, 1]) {
      const near = { x: fx + side * .94, z: fz + .32 };
      const yaw = Math.atan2(near.x - fx, near.z - fz);
      assert.equal(nearOnMoon(near, yaw + 2 * Math.PI), id);
      assert.equal(nearOnMoon(near, yaw + Math.PI), null);
      const edge = { x: fx + side * 1.1, z: fz + 1.93 };
      assert.equal(nearOnMoon(edge, -side * 65 * Math.PI / 180), null);
      const limit = { x: fx + side * 2.5, z: fz + Math.sqrt(2.2 ** 2 - 1.4 ** 2) };
      const guide = Math.atan2(limit.x - fx, limit.z - fz);
      assert.equal(nearOnMoon(limit, guide), id);
      limit.z += 1e-6;
      assert.equal(nearOnMoon(limit, guide), null);
    }
  }
});

test('lunar feedback follows the remaining supply, active selections and next latch', () => {
  let state = initialLunarTask();
  function press(...actions) {
    state = actions.reduce(stepLunarTask, state);
    return state.feedback;
  }
  assert.match(press('L_FANS', 'L_HINT'), /pumps back on/);
  assert.match(press('L_FANS', 'L_LOCAL', 'L_UPLINK', 'L_LOCAL'), /Keep local power on/);
  assert.equal(state.local, true);
  assert.equal(state.uplink, false);
  assert.match(press('L_HINT'), /Apply the transfer/);
  assert.match(press('L_RELAY', 'L_AMBER', 'L_AMBER'), /No records selected/);
  assert.match(press('L_OLD', 'L_AMBER', 'L_RELEASE'), /Cycle 47.*physical relay reads 48/);
  press('L_RESET');
  assert.match(press('L_AMBER', 'L_COPY', 'L_TEAL'), /3 selected/);
  assert.match(press('L_COPY'), /2 of 2 selected/);
  assert.match(press('L_RELEASE', 'L_SEAL', 'L_HINT'), /Copy it/);
  assert.match(press('L_VAULT', 'L_HINT'), /Isolate rack power/);
  assert.match(press('L_TRIP', 'L_HINT'), /latch is open/);
  assert.equal(state.phase, 'core');
  assert.equal(state.step, 3);
});
