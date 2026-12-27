'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const model = require('../plan/prototype/model.js');
const { createIncursion } = require('../game/src/incursion.js');
const { createShift } = require('../game/src/shift.js');

function shift() {
  const frames = [], events = [];
  const journal = createShift(model);
  const clock = createIncursion(frame => frames.push(frame), event => {
    events.push(event);
    if (event.phase === 'aftermath') journal.notice('AFTERMATH');
  });
  let state = model.initial();
  function act(action, reduced = false) {
    const before = state;
    state = model.step(before, action);
    journal.transition(before, action, state);
    clock.transition(before, action, state, reduced);
  }
  for (const action of ['USE', 'PAIR', 'EXTRA', 'QUEUE', 'WITHDRAW', 'ARCHIVE',
    'LEFT', 'STEP', 'STEP', 'STEP', 'STEP', 'STEP', 'CHECK', 'BRIGHT', 'DENIED', 'FILE']) act(action);
  assert.equal(state.scene, 'contain');
  return { act, frames, events, clock, journal, lanes: () => model.lanes(state) };
}

test('only trusting the credential starts one run without changing the case', () => {
  const { clock, events, act, lanes } = shift();
  const saved = lanes();
  act('SHUTDOWN');
  act('IGNORE');
  act('AGAIN');
  assert.deepEqual(events, []);
  act('IGNORE');
  act('IGNORE');
  assert.equal(clock.snapshot().authority, 'vesper');
  assert.deepEqual(events.map(e => e.phase), ['seized']);
  act('AGAIN');
  act('ISOLATE');
  clock.advance(.08);
  assert.deepEqual(events.map(e => e.phase), ['seized', 'idle']);
  assert.equal(clock.snapshot().authority, 'crew');
  assert.deepEqual(lanes(), saved);
});

test('a single bounded beam finishes in a stable pose on fast and slow clocks', () => {
  for (const dt of [.08, .016, 1 / 60, 1 / 120, .047]) {
    const { clock, events, frames, act, journal } = shift();
    act('IGNORE');
    for (const invalid of [0, -1, NaN, Infinity, null, '0.08']) clock.advance(invalid);
    assert.equal(frames.length, 1);
    for (let i = 0; i < 1000; i++) clock.advance(dt);
    assert.deepEqual(events.map(e => e.phase), ['seized', 'approach', 'beam', 'fracture', 'aftermath']);
    assert.ok(frames.some(f => f.beam === 1));
    assert.ok(frames.every(f => f.phase === 'beam' || f.beam === 0));
    assert.equal(frames.filter((f, i) => f.beam > 0 && frames[i - 1].beam === 0).length, 1);
    for (const [i, frame] of frames.entries()) {
      assert.equal(frame.run, 1);
      assert.ok(Object.isFrozen(frame));
      for (const field of ['beam', 'approach', 'fracture', 'progress']) {
        assert.ok(frame[field] >= 0 && frame[field] <= 1);
      }
      if (i) {
        assert.ok(frame.approach >= frames[i - 1].approach);
        assert.ok(frame.fracture >= frames[i - 1].fracture);
      }
    }
    const end = clock.snapshot();
    assert.equal(end.elapsed, 7.6);
    assert.equal(end.fracture, 1);
    assert.equal(end.beam, 0);
    clock.advance(.02);
    assert.equal(clock.snapshot(), end);
    assert.match(JSON.stringify(journal.summary()), /laser/);
    act('TRACE');
    act('BACK');
    assert.equal(clock.snapshot().phase, 'idle');
    assert.doesNotMatch(JSON.stringify(journal.summary()), /laser/);
  }
});

test('rollback cancels at any point, repeated runs have independent identities', () => {
  const { clock, act, events } = shift();
  for (const ticks of [0, 19, 49, 65, 99]) {
    act('IGNORE');
    const run = clock.snapshot().run;
    clock.advance(3600);
    assert.equal(clock.snapshot().elapsed, .08);
    for (let i = 0; i < ticks; i++) clock.advance(.08);
    act('AGAIN');
    clock.clear();
    clock.advance(10);
    assert.equal(clock.snapshot().run, run);
    assert.equal(clock.snapshot().phase, 'idle');
    assert.equal(clock.snapshot().beam, 0);
    assert.equal(clock.snapshot().fracture, 0);
  }
  assert.deepEqual(events.filter(e => e.phase === 'idle').map(e => e.run), [1, 2, 3, 4, 5]);
});

test('reduced motion skips the beam and a mid-run switch never restarts it', () => {
  const { clock, act, events, frames } = shift();
  act('IGNORE', true);
  assert.deepEqual(events.map(e => e.phase), ['aftermath']);
  act('AGAIN');
  act('IGNORE');
  clock.advance(.08, true);
  clock.advance(.08, false);
  assert.deepEqual(events.map(e => e.phase), ['aftermath', 'idle', 'seized', 'aftermath']);
  assert.ok(frames.every(f => f.beam === 0));
  act('RESET');
  assert.equal(clock.snapshot().phase, 'idle');
});
