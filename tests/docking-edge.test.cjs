'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { initialFlight, advanceFlight, flightFix } = require('../game/src/replay.js');

// Include cadences with high cumulative distance error for each leg.
const rates = [10, 24, 30, 60, 90, 98, 120, 144, 165, 227, 240, 437, 466, 480];

for (const [destination, limit, radius, deceleration, brakeAt] of [
  ['station', 3.5, 1.2, 2.2, 30],
  ['moon', 3, 1.05, 2.05, 34],
]) {
  test(destination + ' opens the brake zone exactly at the displayed cue', () => {
    for (const hz of rates) {
      for (const margin of [-1e-9, 0, 1e-9]) {
        const f = initialFlight(destination);
        const duration = (f.range - brakeAt - margin) / f.speed;
        const frames = Math.floor(duration * hz);
        for (let i = 0; i < frames; i++) advanceFlight(f, 1 / hz);
        advanceFlight(f, duration - frames / hz);
        assert.equal(Math.ceil(f.range), brakeAt + Number(margin > 0), hz + ' Hz');
        assert.equal(f.range === brakeAt, margin === 0);
        if (margin === 0) {
          advanceFlight(f, .001, 0, 0, true);
          assert.equal(f.braking, true);
        }
      }
    }
  });

  test(destination + ' agrees on the exact braking distance, speed gauge and verdict', () => {
    const cruise = initialFlight(destination).speed;
    const distance = (cruise ** 2 - limit ** 2) / (2 * deceleration);
    for (const hz of rates) {
      for (const margin of [-.001, -1e-9, 0, 1e-9, .001]) {
        const f = { ...initialFlight(destination), x: 0, y: 0, range: distance + margin };
        for (let i = 0; i < 4 * hz && f.range; i++) advanceFlight(f, 1 / hz, 0, 0, true);
        const fix = flightFix(f);
        assert.equal(f.range, 0);
        assert.equal(fix.docked, margin >= 0, hz + ' Hz, margin ' + margin);
        assert.equal(fix.speedTenths, limit * 10 + Number(margin < 0));
      }
    }
  });

  test(destination + ' stops on the contact frame without clearing an unfinished approach', () => {
    const speed = destination === 'station' ? 3 : 2.55;
    for (const hz of rates) {
      for (const margin of [-1e-9, 0, 1e-9]) {
        const f = { ...initialFlight(destination), x: 0, y: 0, speed, range: speed + margin };
        for (let i = 0; i < hz; i++) advanceFlight(f, 1 / hz, 0, 0, true);
        assert.equal(f.range === 0, margin <= 0, hz + ' Hz');
        assert.equal(flightFix(f).docked, margin <= 0);
      }
    }
  });

  test(destination + ' judges a quarter-second correction consistently at contact', () => {
    const speed = destination === 'station' ? 3 : 2.55;
    const height = destination === 'station' ? .78 : .72;
    for (const [axis, edge, target] of [['x', radius, 2.75], ['y', height, 1.8]]) {
      for (const margin of [-.002, -1e-9, 0, 1e-9, .002]) {
        for (const hz of rates) {
          const f = { ...initialFlight(destination), x: 0, y: 0, speed, range: speed * .25 };
          f[axis] = edge + margin - target * (.25 - (1 - Math.exp(-1.5)) / 6);
          for (let i = 0; i < hz && f.range; i++) {
            advanceFlight(f, 1 / hz, Number(axis === 'x'), Number(axis === 'y'), true);
          }
          assert.equal(f.range, 0);
          assert.ok(Math.abs(f[axis] - edge - margin) < 1e-12, axis + ' at ' + hz + ' Hz');
          assert.equal(flightFix(f).docked, margin <= 0);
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
