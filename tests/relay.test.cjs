'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { createRelay } = require('../game/src/relay.js');

// Expected terminal states in the fictional drills, independent of the archive.
const endings = {
  held: {
    'KEEP RECHECK': [false, 'Empty', 'Held by A'],
    'RETIRE RECHECK RECEIVE': [true, 'B ×1', 'Spent'],
    'RETIRE SEND_C RECEIVE': [false, 'C ×1', 'Spent'],
    'TRUST RECEIVE': [false, 'A ×1', 'Spent'],
  },
  late: {
    'STOP ALL_CLEAR RECEIVE': [false, 'A ×1', 'Spent'],
    'STOP QUARANTINE RECEIVE': [true, 'A ×1 · quarantined', 'Spent'],
    'QUARANTINE RECEIVE': [true, 'A ×1 · quarantined', 'Spent'],
  },
  echo: {
    'CHECK CONFIRM': [true, 'B ×1', 'Free'],
    'RETRY RECEIVE': [true, 'B ×1', 'Spent'],
    'NEW_ID RECEIVE': [false, 'B ×2', 'Spent'],
  },
};

const actions = [...new Set(Object.values(endings).flatMap(paths =>
  Object.keys(paths).flatMap(path => path.split(' '))))];

for (const [id, expected] of Object.entries(endings)) {
  test(id + ' exhausts every legal route and rejects actions outside the current options', () => {
    const run = createRelay(id);
    const initial = run.snapshot();
    const results = {};
    function visit(path) {
      assert.ok(path.length <= 5, 'Unbounded drill path');
      assert.deepEqual(run.reset(), initial);
      let state = initial;
      for (const action of path) state = run.act(action);
      assert.deepEqual(state, run.snapshot());
      assert.equal(state.id, id);
      for (const field of ['title', 'brief', 'slot', 'inbox', 'transit']) {
        assert.ok(typeof state[field] === 'string' && state[field].length > 0);
      }
      assert.ok(state.entries.length <= 6 && state.entries.every(entry => typeof entry === 'string' && entry));
      const options = state.options.map(option => option.action);
      assert.equal(options.length, new Set(options).size);
      assert.ok(state.options.every(option => option.label && actions.includes(option.action)));
      for (const action of actions) {
        if (!options.includes(action)) assert.deepEqual(run.act(action), state);
      }
      if (state.finished) {
        assert.deepEqual(options, []);
        assert.ok(state.lesson.length > 0);
        results[path.join(' ')] = [state.success, state.inbox, state.slot];
        return;
      }
      assert.equal(state.lesson, '');
      assert.equal(state.success, false);
      assert.ok(options.length > 0, 'Every unfinished step must offer an action');
      for (const action of options) visit([...path, action]);
    }
    visit([]);
    assert.deepEqual(results, expected);
    assert.deepEqual(run.reset(), initial);
  });
}

test('approval, slot availability and arrival are separate checks', () => {
  const run = createRelay('held');
  assert.equal(run.snapshot().slot, 'Held by A');
  assert.equal(run.act('RETIRE').slot, 'Free');
  const release = run.act('RECHECK');
  assert.equal(release.transit, 'B in flight');
  assert.equal(release.inbox, 'Pending');
  assert.deepEqual(run.snapshot(), release);
  assert.equal(run.act('RECEIVE').inbox, 'B ×1');
  run.reset();
  assert.equal(run.act('KEEP').slot, 'Held by A');
  assert.equal(run.act('RECHECK').transit, 'Idle');
});

test('a shutter cannot recall A, and quarantine cannot erase arrival', () => {
  const run = createRelay('late');
  const original = run.snapshot();
  assert.equal(original.transit, 'A in flight');
  assert.equal(run.act('STOP').transit, original.transit);
  assert.equal(run.act('QUARANTINE').inbox, 'Pending');
  assert.equal(run.act('RECEIVE').inbox, 'A ×1 · quarantined');
  run.reset();
  run.act('STOP');
  run.act('ALL_CLEAR');
  assert.equal(run.act('RECEIVE').inbox, 'A ×1');
});

test('a missing reply keeps the receipt unknown until inspection or a retry arrives', () => {
  const retry = createRelay('echo');
  const duplicate = createRelay('echo');
  const read = createRelay('echo');
  assert.equal(read.snapshot().inbox, 'Unknown');
  assert.equal(read.act('CHECK').inbox, 'B ×1');
  assert.equal(retry.act('RETRY').inbox, 'Unknown');
  assert.equal(duplicate.act('NEW_ID').inbox, 'Unknown');
  const once = retry.act('RECEIVE');
  assert.equal(once.inbox, 'B ×1');
  assert.match(once.entries.at(-1), /already recorded/);
  assert.equal(duplicate.act('RECEIVE').inbox, 'B ×2');
  assert.equal(read.act('CONFIRM').slot, 'Free');
  assert.deepEqual(retry.act('RECEIVE'), once);
});

test('unknown input and edits to a displayed snapshot cannot change receiver state', () => {
  const invalid = [null, undefined, true, 1, '__proto__', 'constructor', 'RESET',
    Symbol('RETIRE'), { toString() { throw new Error('unexpected coercion'); } }];
  const run = createRelay('held');
  const expected = run.snapshot();
  for (const value of invalid) {
    assert.throws(() => createRelay(value), RangeError);
    assert.deepEqual(run.act(value), expected);
  }
  const copy = run.snapshot();
  copy.options[0].action = 'RECEIVE';
  copy.options.pop();
  copy.entries.push('Fake receipt');
  copy.finished = true;
  assert.deepEqual(run.act('RECEIVE'), expected);
  assert.deepEqual(run.reset(), expected);
});
