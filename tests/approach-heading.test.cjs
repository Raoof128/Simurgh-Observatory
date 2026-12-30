'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { approachHeading } = require('../game/src/approach-heading.js');
const { clear, move, setLock } = require('../game/src/motion.js');
const { stations } = require('../game/src/stations.js');
const { lunarStops, moveOnMoon, nearOnMoon } = require('../game/src/lunar-motion.js');

const landing = { x: 0, z: 12 };

// Repeat V while holding forward. Apply the range, lockdown and sight tests
// from updatePrompt so reaching the far side of a cabinet cannot count.
function walk(start, spot, speed, interval) {
  const player = { x: start.x, z: start.z };
  let yaw;
  for (let frame = 0; frame < 60 * 10; frame++) {
    if (frame % interval === 0) yaw = approachHeading(player, spot);
    const distance = Math.hypot(player.x - spot.x, player.z - spot.z);
    const dx = spot.fx - player.x, dz = spot.fz - player.z;
    const alignment = (-Math.sin(yaw) * dx - Math.cos(yaw) * dz) / Math.max(.1, Math.hypot(dx, dz));
    if (distance <= 1.52 && (!spot.lab || player.z <= -4.02) && clear(player, spot) &&
        (alignment >= .23 || distance <= .74)) return;
    move(player, -Math.sin(yaw) * speed / 60, -Math.cos(yaw) * speed / 60);
  }
  assert.fail(JSON.stringify({ start, player, target: spot.name, speed, interval }));
}

test('guidance rounds the dais and clears the Gate and receiver cabinet', () => {
  for (const [start, target] of [
    [stations.rail, stations.main],
    [{ x: 0, z: -3.520001 }, stations.main],
    [{ x: -1.3, z: -6 }, stations.main],
    [stations.gate, stations.archive],
    [{ x: -5.4, z: -4.7 }, stations.archive],
    [{ x: 2.779999, z: -5.22 }, stations.archive],
  ]) {
    for (const speed of [2.8, 4.6]) {
      for (const interval of [15, 30, 60]) walk(start, target, speed, interval);
    }
  }
});

test('lunar guidance reaches every working face from landing and all map stops', () => {
  for (const start of [landing, ...Object.values(lunarStops), { x: -6.03, z: 3.15 }, { x: 6.03, z: 3.15 }]) {
    for (const [id, spot] of Object.entries(lunarStops)) {
      for (const hz of [30, 60, 120]) for (const speed of [2.8, 4.6]) {
        for (const interval of [Math.round(hz / 4), hz / 2, hz]) {
          const player = { x: start.x, z: start.z };
          let yaw;
          for (let frame = 0; frame < 12 * hz; frame++) {
            if (frame % interval === 0) yaw = approachHeading(player, spot);
            if (nearOnMoon(player, yaw) === id) break;
            moveOnMoon(player, -Math.sin(yaw) * speed / hz, -Math.cos(yaw) * speed / hz);
          }
          assert.equal(nearOnMoon(player, yaw), id, JSON.stringify({ start, player, id, hz, speed, interval }));
        }
      }
    }
  }
});

test('guidance respects closed bulkheads and still faces displays at the stop', () => {
  const start = stations.rail;
  const direct = (p, spot) => Math.atan2(p.x - spot.fx, p.z - spot.fz);
  try {
    setLock('port', true);
    setLock('starboard', true);
    assert.equal(approachHeading(start, stations.main), direct(start, stations.main));
  } finally {
    setLock('port', false);
    setLock('starboard', false);
  }
  assert.notEqual(approachHeading(start, stations.main), direct(start, stations.main));
  for (const spot of Object.values(stations)) {
    assert.equal(approachHeading(spot, spot), direct(spot, spot));
    if (spot !== stations.main && spot !== stations.archive) {
      assert.equal(approachHeading(start, spot), direct(start, spot));
    }
  }
  for (const spot of Object.values(lunarStops)) {
    const beside = { x: spot.x + .94, z: spot.fz + .32 };
    for (const player of [landing, spot, beside]) {
      assert.equal(approachHeading(player, spot), direct(player, spot));
    }
  }
});
