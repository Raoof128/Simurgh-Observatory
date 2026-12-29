'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { createIncursion } = require('../game/src/incursion.js');

function start(clock, reduced) {
  clock.transition({ scene: 'contain' }, 'IGNORE', { scene: 'outcome', policy: 'IGNORE' }, reduced);
}

test('switching to reduced motion during beam delivery leaves the aftermath as the last event', () => {
  const events = [];
  const clock = createIncursion(pose => {
    if (pose.beam > 0) clock.advance(0, true);
  }, pose => events.push(pose));
  start(clock, false);
  // Cross the boundary with the beam already lit, then keep ticking in full motion.
  for (let i = 0; i < 180; i++) clock.advance(.047, false);
  assert.deepEqual(events.map(pose => pose.phase), ['seized', 'approach', 'aftermath']);
  assert.equal(events.at(-1), clock.snapshot());
  assert.equal(clock.snapshot().reduced, true);
  assert.equal(clock.snapshot().beam, 0);
});

test('retrying during aftermath delivery cannot log the previous run against the new one', () => {
  const events = [];
  const clock = createIncursion(pose => {
    if (pose.run === 1 && pose.phase === 'aftermath') {
      clock.clear();
      start(clock, true);
    }
  }, pose => events.push([pose.run, pose.phase]));
  start(clock, true);
  assert.deepEqual(events, [[1, 'idle'], [2, 'aftermath']]);
});
