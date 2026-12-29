'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const model = require('../plan/prototype/model.js');
const { createShift } = require('../game/src/shift.js');

function atGate() {
  const shift = createShift(model);
  let state = model.initial();
  function play(...actions) {
    for (const action of actions) {
      const next = model.step(state, action);
      assert.notEqual(next, state, action);
      shift.transition(state, action, next);
      state = next;
    }
    return shift.summary();
  }
  play('USE', 'PAIR', 'EXTRA', 'QUEUE', 'WITHDRAW', 'ARCHIVE', 'LEFT');
  return play;
}

test('reviewing a trace preserves the current correction, but a fresh filing starts clean', () => {
  const play = atGate();
  play(...Array(model.last(1)).fill('STEP'), 'CHECK', 'ALEFT', 'LOST', 'FILE');
  const corrected = play('TRACE', 'CHECK', 'BRIGHT', 'LOST', 'FILE', 'DENIED', 'FILE');
  const note = summary => summary.entries.find(item => item.title === 'Filing corrected');
  assert.match(note(corrected).body, /never reached.*freed A’s slot/);
  assert.equal(note(play('TRACE', 'BACK')), undefined);
  assert.deepEqual(note(play('STEP')), note(corrected));

  const clean = play('CHECK', 'BRIGHT', 'DENIED', 'FILE');
  assert.equal(note(clean), undefined);
  assert.ok(clean.entries.some(item => item.title === 'Receipts filed'));
  const next = play('ISOLATE', 'TRACE', 'CHECK', 'BOTH', 'DENIED', 'FILE', 'BRIGHT', 'FILE');
  assert.equal(note(next).body, 'Only the right tray received B.');
  assert.equal(next.attempts, 1);
});

test('comparison hints place the stop in the selected record without giving away a receipt', () => {
  const play = atGate();
  for (const [timing, context] of [['EARLY', /before.*reserv/i], ['LATE', /already left/i]]) {
    const { guidance } = play(timing, 'STEP', 'BACK');
    assert.match(guidance, context);
    assert.doesNotMatch(guidance, /received|arrived|empty/i);
  }
});
