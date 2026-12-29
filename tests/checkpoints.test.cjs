'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const model = require('../plan/prototype/model.js');
const { checkpoints, prepareCheckpoint } = require('../game/src/checkpoints.js');
const { createShift } = require('../game/src/shift.js');
const { createCircuit } = require('../game/src/circuit.js');
const { createIncursion } = require('../game/src/incursion.js');
const { stations, available, objective } = require('../game/src/stations.js');
const { clear, setLock } = require('../game/src/motion.js');
const { lunarStops, nearOnMoon } = require('../game/src/lunar-motion.js');
const { initialLunarTask, stepLunarTask } = require('../game/src/lunar-tasks.js');
const { logs } = require('../game/src/logs.js');

function fresh() {
  return { model, shift: createShift(model), circuit: createCircuit() };
}

const ids = [
  'title', 'film', 'station-flight', 'briefing', 'station', 'main', 'pair', 'queue',
  'recorder', 'rover', 'gate', 'trace', 'proof', 'rail', 'dispatch', 'ignore', 'halt',
  'solved', 'drills', 'logs', 'plane', 'moon-flight', 'moon', 'relay', 'witness', 'core',
  'battery', 'ending',
];

test('the selector lists each destination once and rejects unknown IDs before resetting', () => {
  assert.deepEqual(checkpoints.map(point => point.id), ids);
  assert(checkpoints.every(point => point.name && point.group && point.hint));
  const session = fresh();
  prepareCheckpoint('dispatch', session);
  const journal = session.shift.summary(), board = session.circuit.snapshot();
  for (const id of ['', 'CORE', 'main ', '__proto__', 'constructor', 'toString',
    undefined, null, 0, true, ['ending'], { toString() { throw new Error('Coercion'); } }]) {
    assert.throws(() => prepareCheckpoint(id, session), RangeError);
  }
  assert.deepEqual(session.shift.summary(), journal);
  assert.deepEqual(session.circuit.snapshot(), board);
});

test('each station panel opens in reach on the accessible side of the bulkhead', t => {
  const lock = value => {
    setLock('port', value);
    setLock('starboard', value);
  };
  t.after(() => lock(false));
  const session = fresh();
  for (const id of ids.slice(0, ids.indexOf('moon'))) {
    const { state, spot, open, moon, breach, crossed, lunarActions } = prepareCheckpoint(id, session);
    assert.equal(moon, false, id);
    assert.deepEqual(lunarActions, [], id);
    assert.equal(breach, ['recorder', 'rover', 'rail'].includes(id) ? id : '', id);
    assert.equal(crossed, ids.indexOf(id) >= ids.indexOf('dispatch'), id);
    const active = ids.indexOf(id) >= ids.indexOf('main');
    assert.equal(open, active && !['drills', 'logs'].includes(id), id);
    if (!active) {
      assert.equal(spot, null, id);
      assert.deepEqual(state, model.initial(), id);
      continue;
    }
    lock(!!breach);
    assert(available(spot, breach), id);
    assert(clear(stations[spot], stations[spot]), id);
    const next = state.scene === 'solved'
      ? ({ drills: 'archive', logs: 'main' }[id] ?? 'plane')
      : objective(state.scene, breach, new Set())[0];
    assert.equal(spot, next, id);
  }
});

test('each investigation starts at the next playable choice with only prior evidence', () => {
  const session = fresh();
  for (const [id, scene, next] of [
    ['main', 'deck', 'USE'], ['pair', 'pair', 'EXTRA'], ['queue', 'queue', 'WITHDRAW'],
    ['recorder', 'gate'], ['rover', 'gate'], ['gate', 'gate', 'RIGHT'],
    ['trace', 'trace', 'STEP'], ['proof', 'proof', 'BRIGHT'], ['rail', 'contain'],
    ['dispatch', 'contain', 'ISOLATE'],
  ]) {
    const { state } = prepareCheckpoint(id, session);
    assert.equal(state.scene, scene, id);
    if (next) assert.notEqual(model.step(state, next), state, id);
    const notes = session.shift.summary().entries.map(note => note.title);
    const reached = stage => ids.indexOf(id) >= ids.indexOf(stage);
    assert.equal(notes.includes('Order recovered'), reached('rover'), id);
    assert.equal(notes.includes('Backup power'), reached('gate'), id);
    assert.equal(notes.includes('Middle · checked'), reached('proof'), id);
    assert.equal(notes.includes('Receipts filed'), reached('rail'), id);
    assert.equal(notes.includes('Local latch'), reached('dispatch'), id);
    const board = session.circuit.snapshot();
    assert.equal(board.online, reached('gate'), id);
    assert.equal(board.rogue, !reached('gate'), id);
    if (id === 'trace') assert.equal(state.index, 0);
    if (id === 'proof') {
      assert.equal(state.index, model.last(1));
      assert.deepEqual(model.lanes(state).map(lane => lane.receipt), ['Empty', 'B']);
      assert.equal(state.pick + state.reason, '');
    }
  }
});

test('outcomes defer one live dispatch so only the lost station starts the attack', () => {
  const session = fresh();
  for (const [id, policy] of [['ignore', 'IGNORE'], ['halt', 'SHUTDOWN'], ['solved', 'ISOLATE']]) {
    const { state, action } = prepareCheckpoint(id, session);
    assert.equal(state.scene, 'contain');
    assert.equal(action, policy);
    assert.equal(session.shift.summary().attempts, 0);
    const after = model.step(state, action);
    session.shift.transition(state, action, after);
    assert.equal(after.policy, policy);
    assert.equal(after.scene, id === 'solved' ? 'solved' : 'outcome');
    assert.equal(session.shift.summary().attempts, 1);
    const attack = createIncursion(() => {}, () => {});
    attack.transition(state, action, after, false);
    assert.equal(attack.snapshot().phase, id === 'ignore' ? 'seized' : 'idle');
    if (id !== 'solved') assert.equal(model.step(after, 'AGAIN').scene, 'contain');
  }
});

test('departure and lunar checkpoints replay valid actions and keep logs separate', () => {
  const session = fresh();
  const phases = { moon: 'relay', relay: 'relay', witness: 'witness', core: 'core', battery: 'core', ending: 'secure' };
  for (const id of ids.slice(ids.indexOf('drills'))) {
    const start = prepareCheckpoint(id, session);
    assert.equal(start.state.scene, 'solved', id);
    assert.equal(start.state.policy, 'ISOLATE', id);
    assert.equal(start.action, null, id);
    assert.equal(start.moon, Object.hasOwn(phases, id), id);
    assert.deepEqual(start.logs.slice().sort(), id === 'logs' ? Object.keys(logs).sort() : start.moon ? ['plane'] : [], id);
    if (!start.moon) continue;
    let task = initialLunarTask();
    for (const action of start.lunarActions) {
      const next = stepLunarTask(task, action);
      assert.notEqual(next, task, action);
      task = next;
    }
    assert.equal(task.phase, phases[id], id);
    assert.equal(start.open, id !== 'moon' && id !== 'ending', id);
    if (id === 'moon') {
      assert.equal(start.spot, null);
      continue;
    }
    const stop = lunarStops[start.spot];
    assert.equal(nearOnMoon(stop, stop.yaw), id === 'ending' ? 'core' : task.phase, id);
    if (id === 'core') assert.equal(task.step, 0);
    if (id === 'battery') assert.equal(stepLunarTask(task, 'L_STOP').phase, 'secure');
  }
});

test('repeated selection clears previous repairs, attempts and returned arrays', () => {
  const session = fresh();
  const end = prepareCheckpoint('ending', session);
  end.lunarActions.length = 0;
  end.logs.push('rail');
  const start = prepareCheckpoint('station', session);
  assert.deepEqual(start.state, model.initial());
  assert.deepEqual(session.shift.summary(), fresh().shift.summary());
  assert.deepEqual(session.circuit.snapshot(), fresh().circuit.snapshot());
  assert.deepEqual(prepareCheckpoint('ending', session), prepareCheckpoint('ending', fresh()));
});
