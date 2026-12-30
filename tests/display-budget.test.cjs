'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { drawingRatio, detailMonitor } = require('../game/src/detail.js');
const { initialLowDetail } = require('../game/src/settings.js');

test('high-density compact touch displays start sharp in either orientation unless the pilot chose otherwise', () => {
  for (const [w, h] of [[375, 659], [390, 844], [440, 956], [932, 430]]) {
    for (const [x, y] of [[w, h], [h, w]]) {
      assert.equal(initialLowDetail(undefined, true, x, y, 3), false);
      assert.equal(initialLowDetail('low', true, x, y, 3), true);
      assert.equal(initialLowDetail('high', true, x, y, 1), false);
      assert.equal(initialLowDetail(undefined, true, x, y, 1), true);
    }
  }
  for (const dpr of [undefined, NaN, Infinity, -3, 0, '3']) {
    assert.equal(initialLowDetail(undefined, true, 375, 659, dpr), true);
  }
  assert.equal(initialLowDetail(undefined, true, 0, 600, 3), true);
  assert.equal(initialLowDetail(undefined, true, 820, 1180, 2), true);
});

test('compact high detail quadruples phone pixels while keeping the desktop and low budgets', () => {
  assert.equal(drawingRatio(375, 659, 3, false, true), 2);
  assert.equal(drawingRatio(375, 659, 3, true, true), 1);
  assert.equal(drawingRatio(800, 536, 2, false, false), 1.65);
  for (const [w, h] of [[320, 568], [430, 932], [440, 956], [1366, 768], [3840, 2160]]) {
    for (const dpr of [0, NaN, Infinity, 1, 1.5, 2, 3, 4]) {
      for (const low of [true, false]) {
        const r = drawingRatio(w, h, dpr, low, true);
        assert.equal(r, drawingRatio(h, w, dpr, low, true));
        assert.ok(Number.isFinite(r) && r > 0 && r <= (low ? 1 : 2));
        assert.ok(Math.floor(w * r) * Math.floor(h * r) <= (low ? 640000 : 2160000));
      }
    }
  }
});

test('temporary hitches and interrupted windows do not reduce the picture', () => {
  const monitor = detailMonitor();
  let at = 0;
  for (let frame = 1; frame <= 840; frame++) {
    at += frame % 64 === 0 ? 220 : 1000 / 30;
    assert.equal(monitor(at), false);
  }
  monitor(null); // Return from a menu before each short burst.
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 75; j++) assert.equal(monitor(at += 60), false);
    monitor(null);
  }
});

test('sustained slow deck frames after warmup ask once for a less expensive view', () => {
  const monitor = detailMonitor();
  const hits = [];
  for (let at = 0; at <= 18000; at += 50) if (monitor(at)) hits.push(at);
  assert.equal(hits.length, 1);
  assert.ok(hits[0] >= 6000 && hits[0] <= 6200);
});

test('steady 24 and 30 fps keep High while consistently uneven delivery requests Low once', () => {
  for (const [pattern, expected] of [
    [[1000 / 24], 0], [[1000 / 30], 0],
    [[1000 / 30, 50], 1], [[1000 / 60, 50, 1000 / 30], 1],
  ]) {
    const monitor = detailMonitor();
    let elapsed = 0, changes = 0;
    for (let i = 0; elapsed < 16000; i++) {
      if (monitor(elapsed)) changes++;
      elapsed += pattern[i % pattern.length];
    }
    assert.equal(changes, expected, String(pattern));
  }
});
