'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const game = require('../plan/prototype/model.js');
const { cases } = require('../plan/evidence/last-slot.json');
const { detentPose, detentMotion } = require('../game/src/detent.js');

// Keep the oracle independent of UI wording. The two sequences start at
// cancellation and stop independently, including on the last step backwards.
const scenarios = {
  EARLY: [
    [3, 'free', '', 'Pending', 'none'],
    [4, 'free', '', 'Pending', 'none'],
    [5, 'held', '', 'Pending', 'reserve'],
    [6, 'spent', '', 'Pending', 'release'],
    [7, 'observed', 'B', 'B', 'seat'],
  ],
  LATE: [
    [5, 'spent', '', 'Pending', 'none'],
    [6, 'observed', 'A', 'Pending', 'seat'],
    [7, 'observed', 'A', 'A', 'none'],
  ],
};
const keep = [
  [4, 'held', '', 'Pending', 'none'],
  [5, 'held', '', 'Pending', 'hold'],
  [6, 'held', '', 'Empty', 'none'],
];
const retire = [
  [4, 'held', '', 'Pending', 'none'],
  [5, 'free', '', 'Pending', 'retract'],
  [6, 'free', '', 'Pending', 'none'],
  [7, 'held', '', 'Pending', 'reserve'],
  [8, 'spent', '', 'Pending', 'release'],
  [9, 'observed', 'B', 'B', 'seat'],
];

function trace(timing) {
  return ['USE', 'PAIR', 'EXTRA', 'QUEUE', 'WITHDRAW', 'ARCHIVE', 'UNSURE', timing]
    .reduce(game.step, game.initial());
}

function check(state, before, expected) {
  const prior = game.lanes(before);
  return game.lanes(state).map((lane, side) => {
    const path = expected[side];
    const [seq, position, observed, receipt, motion] = path[Math.min(state.index, path.length - 1)];
    const policy = side === 0 ? 'phase20' : 'phase21';
    const events = cases[state.row][policy].events.filter(event => event.seq <= lane.seq);
    const pose = detentPose(lane, events);
    const forward = lane.seq === prior[side].seq + 1;
    assert.deepEqual([lane.seq, pose.state, pose.observed, lane.receipt], [seq, position, observed, receipt]);
    assert.deepEqual(pose.event, events.at(-1));
    assert.equal(detentMotion(pose, false), 'none');
    assert.equal(detentMotion(pose, forward), forward ? motion : 'none');
    return [pose, lane.receipt];
  });
}

for (const [name, left, right] of [
  ['EARLY', scenarios.EARLY, scenarios.EARLY],
  ['MIDDLE', keep, retire],
  ['LATE', scenarios.LATE, scenarios.LATE],
]) {
  test(name + ' · local cursors, observed deliveries and reversible poses', () => {
    let state = trace(name);
    assert.equal(state.scene, 'trace');
    const expected = [left, right];
    const frames = [check(state, state, expected)];
    for (let i = 1; i < Math.max(left.length, right.length); i++) {
      const prior = state;
      state = game.step(prior, 'STEP');
      assert.equal(state.index, i);
      frames.push(check(state, prior, expected));
    }
    assert.equal(game.step(state, 'STEP'), state);
    assert.deepEqual(check(state, state, expected), frames.at(-1));
    for (let i = frames.length - 2; i >= 0; i--) {
      const prior = state;
      state = game.step(state, 'BACK');
      assert.equal(state.index, i);
      assert.deepEqual(check(state, prior, expected), frames[i]);
    }
    assert.equal(game.step(state, 'BACK'), state);
  });
}
