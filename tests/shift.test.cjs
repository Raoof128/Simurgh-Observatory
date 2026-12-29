'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const model = require('../plan/prototype/model.js');
const { createShift } = require('../game/src/shift.js');
const { briefing, readyToCheck } = require('../game/src/brief.js');

const toGate = ['USE', 'PAIR', 'EXTRA', 'QUEUE', 'WITHDRAW', 'ARCHIVE'];
const middle = ['UNSURE', 'STEP', 'STEP', 'STEP', 'STEP', 'STEP', 'CHECK'];
const file = ['BRIGHT', 'DENIED', 'FILE'];

function run(...start) {
  const journal = createShift(model);
  let state = model.initial();
  function play(...actions) {
    for (const action of actions) {
      const next = model.step(state, action);
      journal.transition(state, action, next);
      state = next;
    }
    return journal.summary();
  }
  play(...start);
  const entry = title => play().entries.find(item => item.title === title)?.body;
  return { ...journal, play, entry };
}

test('either completed timing choice points to the lab until the pilot retries', () => {
  const goal = state => briefing(state, '', 'main', new Set())[1];
  const queue = toGate.slice(0, 4).reduce(model.step, model.initial());
  assert.equal(goal(queue), 'Check the timing');
  for (const action of ['RELEASE', 'WITHDRAW']) {
    const result = model.step(queue, action);
    assert.equal(goal(result), 'Connect to lab');
    assert.equal(model.step(result, 'ARCHIVE').scene, 'gate');
    assert.equal(goal(model.step(result, 'RETRY')), 'Check the timing');
  }
});

test('prediction survives timing switches, but unfinished rows never disclose the result', () => {
  const shift = run(...toGate, 'LEFT', 'STEP');
  const prediction = shift.entry('First prediction');
  assert.match(prediction, /left wing/);
  assert.match(shift.summary().guidance, /owns each slot/);
  shift.play('EARLY', 'STEP', 'STEP', 'STEP', 'LATE', 'STEP');
  assert.deepEqual(shift.summary().entries.map(note => note.title), ['First prediction']);
  shift.play('STEP');
  assert.match(shift.entry('Late · checked'), /received A/);
  shift.play('EARLY', 'STEP', 'STEP', 'STEP', 'STEP');
  assert.match(shift.entry('Early · checked'), /received B/);
  shift.play('MIDDLE', 'STEP', 'STEP', 'STEP', 'STEP');
  assert.equal(shift.entry('First prediction'), prediction);
  assert.equal(shift.entry('Middle · checked'), undefined);
  assert.doesNotMatch(JSON.stringify(shift.summary()), /received|arrived|empty/i);
  shift.play('STEP');
  assert.match(shift.entry('Middle · checked'), /B arrived once/);
  shift.play('BACK');
  assert.match(shift.entry('Middle · checked'), /earlier pass/);
  assert.doesNotMatch(JSON.stringify(shift.summary()), /received|arrived|empty/i);
  for (let i = 0; i < 100; i++) shift.play('STEP', 'BACK');
  assert.equal(shift.play('STEP').entries.length, 4);
  assert.equal(shift.entry('First prediction'), prediction);
});

test('the Gate stays active through the last Step and hands off only on Check', () => {
  const shift = run(...toGate, ...middle.slice(0, -2));
  assert.doesNotMatch(shift.summary().guidance, /Check receivers/);
  assert.match(shift.play('STEP').guidance, /At the Gate, choose Check receivers/);
  assert.doesNotMatch(shift.play('BACK').guidance, /Check receivers/);
  assert.match(shift.play('STEP', 'CHECK').guidance, /^At the archive/);
  assert.match(shift.play('TRACE').guidance, /At the Gate/);
  for (const row of [0, 1, 2]) {
    for (let index = 0; index <= model.last(row); index++) {
      const state = { ...model.initial(), scene: 'trace', row, index, prediction: 'UNSURE' };
      assert.equal(readyToCheck(state, model), model.step(state, 'CHECK').scene === 'proof');
      assert.equal(readyToCheck({ ...state, scene: 'proof' }, model), false);
    }
  }
});

test('filing corrections follow the question the archive actually challenged', () => {
  const shift = run(...toGate, ...middle);
  assert.match(shift.entry('First prediction'), /both wings/);
  shift.play('ALEFT', 'LOST', 'FILE');
  assert.match(shift.entry('Archive review'), /left tray/);
  shift.play('BRIGHT', 'FILE');
  assert.match(shift.entry('Archive review'), /right slot from event 5/);
  shift.play('DENIED', 'FILE');
  assert.equal(shift.entry('Archive review'), undefined);
  assert.match(shift.entry('Filing corrected'), /never reached.*freed A’s slot/);
  const other = run(...toGate, ...middle, 'BOTH', 'REVOKED', 'FILE', ...file);
  assert.match(other.entry('Filing corrected'), /Only the right/);
  assert.doesNotMatch(other.entry('Filing corrected'), /approval/);
  const revoked = run(...toGate, ...middle, 'BRIGHT', 'REVOKED', 'FILE');
  assert.equal(revoked.entry('Archive review'), 'A was cancelled. Read the decision for B on the left.');
  revoked.play('DENIED', 'FILE');
  assert.match(revoked.entry('Filing corrected'), /B still had approval/);
});

test('attempts count distinct rehearsals, held results stay private on replay', () => {
  const shift = run(...toGate, ...middle, ...file);
  assert.ok(shift.entry('Receipts filed'));
  assert.equal(shift.summary().attempts, 0);
  for (let i = 0; i < 20; i++) shift.play('IGNORE', 'AGAIN');
  assert.equal(shift.summary().attempts, 1);
  const solved = shift.play('SHUTDOWN', 'AGAIN', 'ISOLATE');
  assert.equal(solved.attempts, 3);
  assert.equal(solved.entries.filter(e => e.title.startsWith('Rehearsal')).length, 3);
  assert.equal(solved.guidance, '');
  const pending = shift.play('TRACE', 'BACK');
  assert.doesNotMatch(JSON.stringify(pending), /rehearsal|filed|received|arrived/i);
  assert.deepEqual(shift.play('STEP').entries, solved.entries);
  assert.equal(shift.play('CHECK', ...file, 'ISOLATE').attempts, 3);
});

test('recovery, repeated hints and the blocked credential offer stay local to one shift', () => {
  const shift = run();
  const empty = { guidance: '', entries: [], attempts: 0 };
  assert.deepEqual(shift.summary(), empty);
  for (const bad of ['__proto__', {}, 'a secret', null]) shift.notice(bad);
  assert.deepEqual(shift.summary(), empty);
  for (const name of ['SIGNER', 'RECORDER_HINT', 'STALE', 'RECOVER',
    'ROVER_HINT', 'OPEN', 'BREAKER', 'POWER', 'OFFER', 'OFFER']) shift.notice(name);
  assert.match(shift.entry('Credential withheld'), /stayed with you/);
  shift.notice('LATCH');
  assert.match(shift.entry('Local latch'), /Vega stopped/);
  assert.match(shift.entry('Backup power'), /keeping Vesper off/);
  assert.match(shift.entry('Backup power'), /breaker tripped/);
  assert.match(shift.entry('Order recovered'), /Control/);
  assert.match(shift.entry('Order recovered'), /older copy/);
  const copy = shift.summary();
  assert.equal(copy.entries.length, 3);
  copy.entries[0].body = 'overwrite';
  copy.entries.pop();
  assert.equal(shift.summary().entries.length, 3);
  assert.notEqual(shift.summary().entries[0].body, 'overwrite');
  assert.deepEqual(run().summary(), empty);
  shift.reset();
  assert.deepEqual(shift.summary(), empty);
  const direct = run(...toGate, 'RIGHT');
  assert.match(direct.entry('First prediction'), /right wing/);
  direct.notice('LATCH');
  direct.notice('LATCH');
  assert.doesNotMatch(direct.entry('Local latch'), /Vega stopped/);
  assert.deepEqual(direct.play('RESET'), empty);
});
