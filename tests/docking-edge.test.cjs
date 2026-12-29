'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { initialFlight, advanceFlight, flightFix } = require('../game/src/replay.js');

for (const [destination, limit, radius, deceleration] of [
  ['station', 3.5, 1.2, 2.2],
  ['moon', 3, 1.05, 2.05],
]) {
  test(destination + ' judges a quarter-second correction consistently at contact', () => {
    const speed = destination === 'station' ? 3 : 2.55;
    const height = destination === 'station' ? .78 : .72;
    for (const [axis, edge, target] of [['x', radius, 2.75], ['y', height, 1.8]]) {
      for (const margin of [-.002, .002]) {
        for (const hz of [10, 30, 60, 90, 120, 144, 165, 240]) {
          const f = { ...initialFlight(destination), x: 0, y: 0, speed, range: speed * .25 };
          f[axis] = edge + margin - target * (.25 - (1 - Math.exp(-1.5)) / 6);
          for (let i = 0; i < hz && f.range; i++) {
            advanceFlight(f, 1 / hz, Number(axis === 'x'), Number(axis === 'y'), true);
          }
          assert.equal(f.range, 0);
          assert.ok(Math.abs(f[axis] - edge - margin) < 1e-12, axis + ' at ' + hz + ' Hz');
          assert.equal(flightFix(f).docked, margin < 0);
        }
      }
    }
  });

  test(destination + ' judges speed at contact even when braking or accelerating through the limit', () => {
    for (const hz of [10, 60, 90, 144, 240]) {
      for (const braking of [true, false]) {
        const speed = limit + (braking ? .01 : -.004);
        const range = .001;
        const f = { ...initialFlight(destination), x: 0, y: 0, speed, range };
        advanceFlight(f, 1 / hz, 0, 0, braking);
        const expected = Math.sqrt(speed ** 2 + 2 * (braking ? -deceleration : .85) * range);
        assert.equal(f.range, 0);
        assert.ok(Math.abs(f.speed - expected) < 1e-10, `${hz} Hz, speed ${f.speed} at contact`);
        assert.equal(flightFix(f).docked, !braking);
      }
    }
  });

  test(destination + ' steering after contact cannot change a narrow hit or miss', () => {
    for (const hz of [10, 60, 90, 144, 240]) {
      for (const direction of [-1, 1]) {
        const f = { ...initialFlight(destination), x: radius - direction * .005,
          y: 0, vx: direction, speed: limit - .1, range: .001 };
        advanceFlight(f, 1 / hz, direction);
        assert.equal(f.range, 0);
        assert.equal(flightFix(f).docked, direction === 1, `${hz} Hz, x ${f.x} at contact`);
        const result = { ...f };
        advanceFlight(f, .1, -direction, 1, true);
        assert.deepEqual(f, result);
      }
    }
  });
}
