'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const model = require('../plan/prototype/model.js');
const { slotStatus, stationEvent } = require('../game/src/slot.js');

const toGate = ['USE', 'PAIR', 'EXTRA', 'QUEUE', 'WITHDRAW', 'ARCHIVE'];
const toDispatch = [...toGate, 'RIGHT', 'STEP', 'STEP', 'STEP', 'STEP', 'STEP',
  'CHECK', 'BRIGHT', 'DENIED', 'FILE'];
const play = (...actions) => actions.reduce(model.step, model.initial());
const held = { holder: 'A', status: 'held' };

test('every reachable campaign scene reports the live slot, independent of saved history', () => {
  const todo = [model.initial()];
  const states = new Set(), scenes = new Set();
  const actions = [...new Set([...toDispatch, 'RELEASE', 'RETRY', 'LEFT', 'UNSURE',
    'EARLY', 'MIDDLE', 'LATE', 'BACK', 'ALEFT', 'BOTH', 'LOST', 'REVOKED',
    'TRACE', 'SHUTDOWN', 'IGNORE', 'ISOLATE', 'AGAIN', 'RESET'])];
  while (todo.length) {
    const state = todo.pop(), key = JSON.stringify(state);
    if (states.has(key)) continue;
    states.add(key);
    scenes.add(state.scene);
    const expected = state.scene === 'solved' ? { holder: 'B', status: 'spent' } :
      state.scene === 'outcome' ? { holder: 'A', status: state.policy === 'IGNORE' ? 'spent' : 'frozen' } : held;
    const slot = slotStatus(state);
    assert.deepEqual(slot, expected);
    assert.ok(Object.isFrozen(slot));
    assert.equal(slotStatus(state, ''), slot);
    for (const action of actions) {
      const next = model.step(state, action);
      if (next !== state && !states.has(JSON.stringify(next))) todo.push(next);
    }
  }
  assert.deepEqual(scenes, new Set(['deck', 'approved', 'pair', 'extra', 'queue', 'comparison',
    'gate', 'trace', 'proof', 'contain', 'outcome', 'solved']));
  assert.ok(states.size > 100);
});

test('locks and training cannot consume a slot, and invalid states cannot claim a delivery', () => {
  const gate = play(...toGate);
  for (const lock of ['recorder', 'rover']) assert.deepEqual(slotStatus(gate, lock), held);
  assert.deepEqual(slotStatus(play(...toDispatch), 'rail'), held);
  assert.deepEqual(slotStatus(play('USE', 'PAIR', 'EXTRA')), held);
  for (const state of [undefined, {}, { scene: 'solved', policy: 'IGNORE' },
    { scene: 'outcome', policy: 'ISOLATE' }, { scene: 'outcome', policy: 'C' }]) {
    assert.deepEqual(slotStatus(state), { holder: '', status: 'unknown' });
  }
  assert.equal(slotStatus(gate, 'invalid').status, 'unknown');
});

test('a slab reports only a new station event, never a trace step or a replay', () => {
  const gate = play(...toGate), dispatch = play(...toDispatch);
  const start = { state: model.initial(), breach: '', found: 0 };
  const tape = { state: gate, breach: 'recorder', found: 0 };
  const power = { ...tape, breach: 'rover' };
  const ready = { ...tape, breach: '' };
  const latch = { state: dispatch, breach: 'rail', found: 0 };
  const open = { ...latch, breach: '' };
  assert.equal(stationEvent(null, start), '');
  assert.equal(stationEvent(start, { ...start, found: 1 }), 'Log recovered');
  assert.equal(stationEvent({ state: play(...toGate.slice(0, -1)) }, tape), 'Lab sealed');
  assert.equal(stationEvent(tape, power), 'Order recovered');
  assert.equal(stationEvent(power, ready), 'Lab powered');
  const proof = { state: play(...toDispatch.slice(0, -1)) };
  assert.equal(stationEvent(proof, latch), 'Return sealed');
  assert.equal(stationEvent(latch, open), 'Crossing open');
  for (const [choice, expected] of [['IGNORE', 'Slot spent · A'], ['ISOLATE', 'Slot spent · B'],
    ['SHUTDOWN', 'Slot frozen · A']]) {
    const result = { state: model.step(dispatch, choice) };
    assert.equal(stationEvent(open, result), expected);
    assert.equal(stationEvent(result, result), '');
    assert.equal(stationEvent(result, start), '');
    assert.equal(stationEvent(result, open), '');
  }
  let last = ready;
  for (const action of ['RIGHT', 'STEP', 'STEP', 'STEP', 'STEP', 'STEP', 'BACK', 'STEP', 'CHECK']) {
    const next = { ...last, state: model.step(last.state, action) };
    assert.equal(stationEvent(last, next), '');
    last = next;
  }
});
