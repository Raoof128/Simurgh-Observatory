'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { Group } = require('three');
const { createLunarEscort, clearOnMoon, lunarStops, moveOnMoon } = require('../game/src/lunar-motion.js');

function sprint(hz, aspect) {
  const player = { x: 0, z: 12 }, root = new Group();
  const escort = createLunarEscort(root), vega = root.position;
  escort.reset(player, 0, aspect);

  function advance(yaw, dx = 0, dz = 0) {
    const old = vega.clone();
    const x = old.x - player.x, z = old.z - player.z;
    moveOnMoon(player, dx, dz);
    const gait = escort(1 / hz, player, yaw, aspect);
    assert.ok(clearOnMoon(old, vega));
    assert.ok(gait <= 5.4 + 1e-8 && Math.abs(old.distanceTo(vega) * hz - gait) < 1e-8);
    // Check closest approach during the stride, including a crossing
    // that could be missed by checking just the two end positions.
    const u = vega.x - player.x - x, v = vega.z - player.z - z;
    const t = Math.min(1, Math.max(0, -(x * u + z * v) / (u * u + v * v || 1)));
    assert.ok(Math.hypot(x + t * u, z + t * v) >= .62 - 1e-7);
  }
  return { player, advance };
}

test('Vega clears the sprinting pilot at each turn between lunar consoles', () => {
  for (const aspect of [390 / 844, 16 / 9]) for (const hz of [15, 30, 60]) {
    const { player, advance } = sprint(hz, aspect);
    for (const stop of [lunarStops.relay, lunarStops.witness, { x: 0, z: 4.45 }, lunarStops.core]) {
      const x = stop.x - player.x, z = stop.z - player.z;
      const yaw = Math.atan2(-x, -z), frames = Math.hypot(x, z) * hz / 4.6;
      for (let i = 0; i < frames; i++) {
        const fraction = Math.min(1, frames - i) / frames;
        advance(yaw, x * fraction, z * fraction);
      }
      assert.ok(Math.hypot(stop.x - player.x, stop.z - player.z) < 1e-7);
      for (let i = 0; i < hz; i++) advance(0);
    }
  }
});

test('a quick turn and diagonal sprint keep Vega out of the camera', () => {
  for (const aspect of [390 / 844, 16 / 9]) for (const hz of [15, 30, 60]) {
    const { advance } = sprint(hz, aspect);
    const yaw = -3 * Math.PI / 4, direction = yaw + Math.PI / 4;
    for (let i = 0; i < .8 * hz; i++) {
      advance(yaw, -4.6 * Math.sin(direction) / hz, -4.6 * Math.cos(direction) / hz);
    }
    for (let i = 0; i < hz; i++) advance(yaw);
  }
});
