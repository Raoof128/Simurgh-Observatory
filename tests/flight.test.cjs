'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { initialFlight, advanceFlight, flightFix } = require('../game/src/replay.js');

const legs = [
  { destination: 'station', capture: 30, limit: 3.5, radius: 1.2 },
  { destination: 'moon', capture: 34, limit: 3, radius: 1.05 },
];

for (const { destination, capture, limit, radius } of legs) {
  test(destination + ' assist flies the entire approach at different frame rates', () => {
    const times = [];
    for (const hz of [10, 24, 30, 60, 120, 144]) {
      const f = initialFlight(destination, true);
      let elapsed = 0, crossings = 0;
      assert.equal(f.range, 139);
      assert.equal(flightFix(f).docked, false);
      for (let i = 0; i < 26 * hz && f.range; i++) {
        const before = { ...f };
        advanceFlight(f, 1 / hz);
        elapsed += 1 / hz;
        assert.ok(before.range > f.range && f.range >= 0);
        assert.ok(Math.abs(f.x - before.x) <= 3.8 / hz);
        assert.ok(Math.abs(f.y - before.y) <= 2.5 / hz);
        if (f.range > capture) assert.equal(f.braking, false);
        if (f.braking && !before.braking) crossings++;
        if (f.range) assert.equal(flightFix(f).docked, false);
      }
      assert.equal(crossings, 1);
      assert.equal(flightFix(f).docked, true);
      assert.ok(f.speed <= limit);
      assert.ok(elapsed >= 18 && elapsed <= 25);
      assert.ok(Math.hypot(f.x, f.y) < .01);
      times.push(elapsed);
      const landed = { ...f };
      advanceFlight(f, 1, -1, 1);
      assert.deepEqual(f, landed);
    }
    assert.ok(Math.max(...times) - Math.min(...times) <= .12);
  });

  test(destination + ' is landable by following only the displayed steering and range', () => {
    for (const hz of [10, 24, 30, 60, 144]) {
      const f = initialFlight(destination);
      let side = 0, lift = 0, brake = false;
      const seen = new Set();
      for (let i = 0; i < 26 * hz && f.range; i++) {
        if (i % Math.max(1, Math.round(hz * .15)) === 0) {
          const { course } = flightFix(f);
          seen.add(course);
          side = Number(course === 'Steer right') - Number(course === 'Steer left');
          lift = Number(course === 'Steer up') - Number(course === 'Steer down');
          brake = Math.ceil(f.range) <= capture;
        }
        advanceFlight(f, 1 / hz, side, lift, brake);
      }
      assert.ok(seen.size >= 3);
      assert.equal(flightFix(f).docked, true, JSON.stringify({ hz, f }));
    }
  });

  test(destination + ' rejects overspeed, a missed alignment and an unfinished approach', () => {
    // Holding brake from launch must not be a substitute for steering.
    const idle = initialFlight(destination);
    for (let i = 0; i < 300 && idle.range; i++) advanceFlight(idle, .1, 0, 0, true);
    assert.equal(idle.range, 0);
    assert.equal(flightFix(idle).safe, true);
    assert.equal(flightFix(idle).aligned, false);
    assert.equal(flightFix(idle).docked, false);
    const f = initialFlight(destination);
    for (let i = 0; i < 300 && f.range; i++) advanceFlight(f, .1, 0, 0, false);
    assert.equal(f.range, 0);
    assert.equal(flightFix(f).docked, false);
    f.x = 0;
    f.y = 0;
    assert.equal(flightFix(f).docked, false);
    f.speed = limit;
    f.x = radius;
    assert.equal(flightFix(f).docked, true);
    f.x += .0001;
    assert.equal(flightFix(f).docked, false);
    f.x = 0;
    f.range = .0001;
    assert.equal(flightFix(f).docked, false);
  });
}

test('no hidden destination, unstable timestep or invalid actuator changes the campaign', () => {
  for (const name of ['deck', 'sandbox', 'constructor', '__proto__', '', {}, ['moon']]) {
    assert.throws(() => initialFlight(name), RangeError);
  }
  const baseline = initialFlight('station');
  const f = { ...baseline };
  for (const dt of [NaN, Infinity, 0, -1]) advanceFlight(f, dt, 1, 1, true);
  assert.deepEqual(f, baseline);
  advanceFlight(f, 3600, NaN, Infinity, true);
  advanceFlight(baseline, .1);
  assert.deepEqual(f, baseline);
});
