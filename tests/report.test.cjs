'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const game = require('../plan/prototype/model.js');
const { cases } = require('../plan/evidence/last-slot.json');
const { laneVerdict, laneStopped } = require('../game/src/detent.js');
const { report, splitReports } = require('../game/src/report.js');

const policies = ['phase20', 'phase21'];
const open = ['USE', 'PAIR', 'EXTRA', 'QUEUE', 'WITHDRAW', 'ARCHIVE', 'UNSURE'];

// Each host is read at its own cursor, the way the panel reads it.
function readings(timing) {
  let state = [...open, timing].reduce(game.step, game.initial());
  const frames = [];
  for (;;) {
    frames.push(game.lanes(state).map((lane, side) => {
      const events = cases[state.row][policies[side]].events.filter(event => event.seq <= lane.seq);
      const { key, text } = laneVerdict(lane, events);
      const stopped = laneStopped(lane, events);
      return { lane, events, verdict: (key + ' ' + text).trim(), stopped: stopped.key + ' ' + stopped.text };
    }));
    const next = game.step(state, 'STEP');
    if (next === state) return frames;
    state = next;
  }
}

test('Middle says who has the slot, and only the right lane ever gets B', () => {
  const frames = readings('MIDDLE').map(pair => pair.map(({ verdict, stopped }) => [verdict, stopped]));
  const kept = ['A holds the slot', 'B denied'];
  assert.deepEqual(frames, [
    [['A holds the slot', 'A cancelled'], ['A holds the slot', 'A cancelled']],
    [['A holds the slot', 'A blocked'], ['Slot free', 'A retired']],
    [kept, ['Slot free', 'A retired']],
    [kept, ['B takes the slot', 'A retired']],
    [kept, ['B released', 'A retired']],
    [kept, ['B arrived', 'A retired']],
  ]);
});

test('Late keeps the host observation apart from the final inbox', () => {
  const frames = readings('LATE').map(pair => pair.map(item => item.verdict));
  assert.deepEqual(frames, [
    ['A released', 'A released'], ['A observed', 'A observed'], ['A arrived', 'A arrived'],
  ]);
});

test('a verdict never runs ahead of the record and never names C', () => {
  for (const timing of ['EARLY', 'MIDDLE', 'LATE']) {
    for (const { lane, events, verdict, stopped } of readings(timing).flat()) {
      if (verdict.endsWith('arrived')) assert.equal(verdict[0], lane.receipt);
      else assert.ok(['Pending', 'Empty'].includes(lane.receipt), verdict);
      if (/^B /.test(verdict)) assert.ok(events.some(event => event.key === 'B' && event.kind === 'reserved'));
      assert.doesNotMatch(verdict + stopped, /\bC\b/);
    }
  }
});

test('report marks replace the letter only, so the words still read in full', () => {
  for (const text of ['A ×1 B ×1', 'A + B ready', 'C blocked', 'Which inbox will get B?', 'Spent on A', 'Empty', 'VESPER']) {
    assert.equal(splitReports(text).join(''), text);
  }
  assert.deepEqual(splitReports('A ×1'), ['A', ' ×1']);
  assert.deepEqual(splitReports('VESPER, Control, ABC'), ['VESPER, Control, ABC']);
  const doc = { createElement: tag => ({ tag, dataset: {} }) };
  assert.deepEqual(report('B', doc), { tag: 'b', className: 'report', dataset: { report: 'B' }, textContent: 'B' });
  for (const key of ['D', '', 'AB', '__proto__']) assert.throws(() => report(key, doc), RangeError);
});
