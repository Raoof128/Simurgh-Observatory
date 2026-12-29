'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { Group } = require('three');
const { clearOnMoon, createLunarEscort, lunarStops } = require('../game/src/lunar-motion.js');

const wide = 844 / 390, narrow = 390 / 844;

test('Vega walks back into frame when a stationary pilot rotates a phone', () => {
  for (const player of [{ x: 0, z: 12 }, ...Object.values(lunarStops)]) {
    const root = new Group(), escort = createLunarEscort(root);
    escort.reset(player, 0, wide);
    const start = root.position.clone();
    for (const aspect of [narrow, wide]) {
      const previous = root.position.clone();
      for (let frame = 0; frame < 30; frame++) {
        const speed = escort(1 / 60, player, 0, aspect);
        assert.ok(speed <= 5.4 + 1e-8);
        assert.ok(Math.abs(previous.distanceTo(root.position) * 60 - speed) < 1e-8);
        assert.ok(clearOnMoon(previous, root.position));
        previous.copy(root.position);
      }
      assert.equal(escort(1 / 60, player, 0, aspect), 0);
      const fov = Math.max(61, Math.min(90, 61 + (1.6 - aspect) * 25));
      const span = (player.z - root.position.z) * aspect * Math.tan(fov * Math.PI / 360);
      assert.ok(root.position.x > player.x && root.position.x < player.x + span);
    }
    assert.deepEqual(root.position, start);
  }
});

test('a resize waits for the pilot to finish looking at Vega before she moves', () => {
  const player = { x: 0, z: 12 }, root = new Group(), escort = createLunarEscort(root);
  escort.reset(player, 0, wide);
  const start = root.position.clone();
  const yaw = Math.atan2(player.x - start.x, player.z - start.z);
  for (let frame = 0; frame < 30; frame++) {
    assert.equal(escort(1 / 60, player, yaw, narrow), 0);
    assert.equal(root.userData.pilot.looking, true);
  }
  assert.deepEqual(root.position, start);
  assert.ok(escort(1 / 60, player, 0, narrow) > 0);
});
