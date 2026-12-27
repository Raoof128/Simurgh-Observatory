'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { Group, Vector3 } = require('three');
const {
  lunarStops, clearOnMoon, moveOnMoon, nearOnMoon, createLunarEscort,
} = require('../game/src/lunar-motion.js');

const point = (x, z) => new Vector3(x, 1.6, z);
const separation = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

test('each lunar console can be used from its marked approach, never through the rack', () => {
  assert.deepEqual(Object.keys(lunarStops), ['relay', 'witness', 'core']);
  for (const [id, stop] of Object.entries(lunarStops)) {
    assert.ok(Object.isFrozen(stop));
    assert.equal(nearOnMoon(stop, stop.yaw), id);
    assert.equal(nearOnMoon(stop, Math.PI), null);
    assert.equal(nearOnMoon(point(stop.x, stop.z - 4.9), Math.PI), null);
    assert.equal(nearOnMoon(point(stop.x, stop.z + 2), 0), null);
    const p = point(stop.x, stop.z);
    moveOnMoon(p, 0, -100);
    assert.ok(Math.abs(p.z - stop.fz - .32) < .00001);
    assert.ok(clearOnMoon(stop, p));
    assert.equal(nearOnMoon(p, 0), id);
    moveOnMoon(p, 4, -1);
    assert.ok(p.x > stop.x + 3.99 && p.z >= stop.fz + .32);
    assert.equal(p.y, 1.6);
  }
  // Each console is accessible on foot, including the turn around Witness.
  assert.ok(clearOnMoon(point(0, 12), lunarStops.relay));
  assert.ok(clearOnMoon(lunarStops.relay, lunarStops.witness));
  assert.ok(clearOnMoon(lunarStops.witness, point(0, 4.45)));
  assert.ok(clearOnMoon(point(0, 4.45), lunarStops.core));
});

test('fast inputs cannot strand the pilot or place Vega outside the deck on reset', () => {
  let seed = 32;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32;
  const root = new Group(), escort = createLunarEscort(root);
  const p = point(0, 12);
  for (let i = 0; i < 4096; i++) {
    moveOnMoon(p, (random() - .5) * 44, (random() - .5) * 44);
    assert.ok(clearOnMoon(p, p));
    escort.reset(p, 2 * Math.PI * random(), i % 2 ? 390 / 844 : 16 / 9);
    assert.ok(clearOnMoon(p, root.position));
    assert.ok(separation(p, root.position) >= .64);
  }
});

test('deck edges, rounded corners, tangencies and malformed movement inputs', () => {
  for (const [dx, dz, x, z] of [
    [40, 0, 13.68, 12], [-40, 0, -13.68, 12], [0, 30, 0, 15.68],
    [40, 30, 13.68, 15.68], [-40, 30, -13.68, 15.68],
  ]) {
    const p = point(0, 12);
    moveOnMoon(p, dx, dz);
    assert.ok(separation(p, { x, z }) < .00001);
    assert.ok(clearOnMoon(p, p));
  }
  const p = point(3, 12);
  moveOnMoon(p, 0, -40);
  assert.ok(Math.abs(p.z + 12.68) < .00001);
  for (const x of [6.03, 9.97, -6.03, -9.97]) {
    assert.ok(clearOnMoon(point(x, 5), point(x, -1)));
  }
  // The rack's front-right corner is at (9.65, 3.15).
  assert.ok(clearOnMoon(point(10, 3.5), point(9.9, 3.4)));
  assert.equal(clearOnMoon(point(10, 3.5), point(9.85, 3.35)), false);
  assert.equal(clearOnMoon(point(-10, 2), point(10, 2)), false);
  const valid = p.clone();
  for (const bad of [NaN, Infinity, -Infinity, undefined, '1']) {
    moveOnMoon(p, bad, 1);
    moveOnMoon(p, -1, bad);
    assert.deepEqual(p, valid);
    assert.equal(nearOnMoon(lunarStops.core, bad), null);
    assert.equal(clearOnMoon(p, { x: bad, z: 0 }), false);
  }
});

test('Vega stays in frame beside a walking or sprinting pilot at common frame rates', () => {
  for (const hz of [30, 60, 120]) for (const aspect of [390 / 844, 16 / 9]) {
    const player = point(0, 12), root = new Group();
    const update = createLunarEscort(root);
    update.reset(player, 0, aspect);
    const fov = Math.max(61, Math.min(90, 61 + (1.6 - aspect) * 25));
    const slope = Math.tan(fov * Math.PI / 360) * aspect;
    for (const speed of [2.8, 4.6]) {
      for (let i = 0; i < hz; i++) {
        moveOnMoon(player, 0, -speed / hz);
        const gait = update(1 / hz, player, 0, aspect);
        const forward = player.z - root.position.z;
        assert.ok(Math.abs(gait - speed) < 1e-8);
        assert.ok(root.position.x > .4 && root.position.x < slope * forward);
        assert.ok(separation(root.position, player) < 1.7);
      }
    }
  }
});

test('turning to look at Vega holds her position and draws her gaze, including on a walk', () => {
  const player = point(0, 12), root = new Group(), update = createLunarEscort(root);
  update.reset(player, 0);
  const start = root.position.clone(), pilot = root.userData.pilot;
  const yaw = Math.atan2(player.x - start.x, player.z - start.z);
  for (let i = 0; i < 60; i++) assert.equal(update(1 / 60, player, yaw * i / 59), 0);
  assert.deepEqual(root.position, start);
  assert.equal(pilot.looking, true);
  for (let i = 0; i < 60; i++) {
    moveOnMoon(player, 0, -.04);
    update(1 / 60, player, yaw);
    assert.equal(pilot.looking, true);
    assert.ok(Math.abs(root.position.x - start.x) < 1e-6);
  }
  assert.equal(pilot.y, 1.6);
  assert.equal(pilot.z, player.z);
  const face = new Vector3(Math.sin(root.rotation.y), 0, Math.cos(root.rotation.y));
  assert.ok(face.dot(player.clone().sub(root.position).setY(0).normalize()) > .999);
  update(1 / 60, player, Math.PI);
  assert.equal(pilot.looking, false);
});

test('Vega clears all rack corners and rejoins after a blocked path or map jump', () => {
  const root = new Group(), escort = createLunarEscort(root);
  const p = root.position;
  escort.reset(point(0, 12), 0);
  for (const target of [lunarStops.relay, point(-8, -1), lunarStops.witness,
    point(8, -2), lunarStops.core, point(0, -12), point(13.67, 15.67)]) {
    for (let i = 0; i < 400; i++) {
      const old = p.clone(), gait = escort(1 / 30, target, 0);
      assert.ok(gait >= 0 && gait <= 5.4 + 1e-8);
      assert.ok(Math.abs(gait - p.distanceTo(old) * 30) < 1e-8);
      assert.ok(clearOnMoon(old, p));
    }
    assert.equal(escort(1 / 30, target, 0), 0);
    assert.ok(clearOnMoon(p, target));
    assert.ok(separation(p, target) >= .64 && separation(p, target) < 1.8);
  }
  for (const target of Object.values(lunarStops)) {
    escort.reset(target, target.yaw, 390 / 844);
    assert.ok(clearOnMoon(p, target) && p.z < target.z);
    assert.ok(separation(p, target) > .64);
    assert.equal(escort(1 / 60, target, target.yaw), 0);
  }
});
