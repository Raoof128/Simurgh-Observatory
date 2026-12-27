'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const model = require('../plan/prototype/model.js');
const evidence = require('../plan/evidence/last-slot.json');
const load = () => import('../game/src/mechanism.js');

const toQueue = ['USE', 'PAIR', 'EXTRA', 'QUEUE'];
const toTrace = [...toQueue, 'WITHDRAW', 'ARCHIVE', 'UNSURE'];
const toContain = [...toTrace, ...Array(5).fill('STEP'), 'CHECK', 'BRIGHT', 'DENIED', 'FILE'];
const reach = actions => actions.reduce(model.step, model.initial());
const trial = (timing, steps) => reach([...toTrace, timing, ...Array(steps).fill('STEP')]);
const timings = ['EARLY', 'MIDDLE', 'LATE'];

async function show(state) {
  const { present } = await load();
  return present(state.scene, state, model.lanes(state));
}
const receipts = view => view.wings.map(wing => wing.receipt);

test('every step of every trial agrees with the event its own host has reached', async () => {
  for (const [row, timing] of timings.entries()) {
    for (let index = 0; index <= model.last(row); index++) {
      const state = trial(timing, index), lanes = model.lanes(state), view = await show(state);
      view.wings.forEach((wing, side) => {
        const where = `${timing} ${index} side ${side}`;
        const source = evidence.cases[row][['phase20', 'phase21'][side]];
        const seen = source.events.filter(event => event.seq <= lanes[side].seq);
        const has = (kind, key) => seen.some(event => event.kind === kind && event.key === key);
        const settled = lanes[side].seq === source.events.at(-1).seq;
        assert.equal(wing.mode, 'evidence', where);
        assert.equal(wing.counter, lanes[side].slot, where);
        assert.equal(wing.receipt, settled ? source.received[0] ?? 'Empty' : 'Pending', where);
        for (const key of 'AB') {
          const charged = has('reserved', key) && !has('released', key) && !has('retired', key);
          assert.equal(wing.held === key, charged, `${where} held ${key}`);
          assert.equal(wing.retired === key, has('retired', key), `${where} retired ${key}`);
          assert.equal(wing.releasing === key, has('released', key) && wing.receipt !== key, `${where} released ${key}`);
        }
        const last = seen.at(-1);
        const refused = ['denied', 'blocked', 'suppressed'].includes(last.kind) ? last.key : '';
        assert.equal(wing.blocked, refused, `${where} blocked`);
      });
      assert.equal(view.spine.mode, 'idle');
    }
  }
});

test('Middle #5 holds A on the left and frees the slot on the right', async () => {
  const [left, right] = (await show(trial('MIDDLE', 1))).wings;
  assert.deepEqual([left.held, left.blocked, left.counter, left.retired], ['A', 'A', 'A', '']);
  assert.deepEqual([right.held, right.blocked, right.counter, right.retired], ['', '', 'Free', 'A']);
});

test('each inbox opens only when its own host has finished', async () => {
  assert.deepEqual(receipts(await show(trial('MIDDLE', 0))), ['Pending', 'Pending']);
  assert.deepEqual(receipts(await show(trial('MIDDLE', 2))), ['Empty', 'Pending']);
  assert.deepEqual(receipts(await show(trial('MIDDLE', 5))), ['Empty', 'B']);
  const back = model.step(trial('MIDDLE', 5), 'BACK');
  assert.deepEqual(receipts(await show(back)), ['Empty', 'Pending']);
  assert.equal((await show(back)).wings[1].releasing, 'B');
});

test('a release never creates a receipt and C is never received', async () => {
  const { pose, CH } = await load();
  const scenes = [[], ['USE'], ['USE', 'PAIR'], ['USE', 'PAIR', 'EXTRA'], toQueue,
    [...toQueue, 'WITHDRAW'], [...toQueue, 'RELEASE'], toTrace.slice(0, -1), toContain.slice(0, -3), toContain,
    [...toContain, 'IGNORE'], [...toContain, 'SHUTDOWN'], [...toContain, 'ISOLATE']].map(reach);
  timings.forEach((timing, row) => {
    for (let i = 0; i <= model.last(row); i++) scenes.push(trial(timing, i));
  });
  for (const state of scenes) {
    const { wings, spine } = await show(state);
    for (const host of [...wings, spine]) {
      if (host.releasing) assert.ok(!host.receipt.includes(host.releasing), state.scene);
      assert.ok(!host.receipt.includes('C'), state.scene);
      const values = pose(host);
      assert.ok(values[CH.travel + 2] < 3, 'C stays out of every receiver');
      assert.ok(!host.held || !host.retired.includes(host.held));
    }
  }
});

test('the fictional dispatch stays on the spine and the filed pair stays put', async () => {
  const proof = await show(reach(toContain.slice(0, -3)));
  for (const last of [[], ['IGNORE'], ['SHUTDOWN'], ['ISOLATE']]) {
    const state = reach([...toContain, ...last]);
    const { wings, spine } = await show(state);
    assert.deepEqual(receipts({ wings }), ['Empty', 'B'], state.scene);
    wings.forEach((wing, i) => assert.deepEqual({ ...wing, live: true }, { ...proof.wings[i] }));
    assert.ok(wings.every(wing => !wing.live && wing.mode === 'evidence'));
    assert.equal(spine.mode, 'rehearsal');
  }
  const { spine } = await show(reach([...toContain, 'ISOLATE']));
  assert.deepEqual([spine.receipt, spine.retired, spine.blocked, spine.counter], ['B', 'A', 'C', 'B']);
});

test('training copies make no saved claim', async () => {
  const extra = (await show(reach(['USE', 'PAIR', 'EXTRA']))).wings;
  assert.deepEqual([extra[0].releasing, extra[1].blocked], ['C', 'C']);
  assert.ok(extra.every(wing => wing.mode === 'training' && wing.receipt === 'AB'));
  const withdrawn = (await show(reach([...toQueue, 'WITHDRAW']))).wings;
  assert.deepEqual(receipts({ wings: withdrawn }), ['A', 'Empty']);
  assert.equal(withdrawn[1].counter, '', 'the trial leaves capacity unanswered');
  assert.ok((await show(model.initial())).wings.every(wing => wing.mode === 'idle' && !wing.receipt && !wing.counter));
});

test('missing or unfamiliar records leave the wings idle', async () => {
  const { present } = await load();
  for (const lanes of [undefined, [], [null, null], [{ label: 'B observed?', slot: 'B', receipt: 'B' }, undefined]]) {
    const { wings } = present('trace', { row: 1 }, lanes);
    assert.ok(wings.every(wing => wing.mode === 'idle' && !wing.receipt), JSON.stringify(lanes));
  }
  const odd = present('trace', { row: 1 }, [{ label: 'A blocked', slot: 'A', receipt: 'C' }, null]);
  assert.equal(odd.wings[0].receipt, 'Pending');
});

test('one transition moves once, settles inside the limit and then rests', async () => {
  const { createMotion, pose, SETTLE } = await load();
  assert.ok(SETTLE < 1.2);
  const motion = createMotion();
  const at = async i => (await show(trial('MIDDLE', i))).wings[1];
  motion.aim(await at(3));
  assert.ok(motion.settled(), 'the first pose is a snapshot, not a performance');
  assert.ok(motion.aim(await at(4)));
  assert.ok(!motion.settled());
  let frames = 0;
  while (motion.advance(1 / 60)) {
    frames++;
    assert.equal(motion.aim(await at(4)), false, 'an unchanged record never restarts the move');
  }
  assert.ok(frames / 60 <= SETTLE + 1 / 60);
  assert.deepEqual(motion.values, pose(await at(4)));
  const rest = Float32Array.from(motion.values);
  for (let i = 0; i < 300; i++) assert.equal(motion.advance(1 / 60), false);
  assert.deepEqual(motion.values, rest);
});

test('the gate is open whenever a report crosses it', async () => {
  const { createMotion, CH } = await load();
  for (const path of [[3, 4], [4, 3], [5, 3], [3, 5]]) {
    const motion = createMotion();
    motion.aim((await show(trial('MIDDLE', path[0]))).wings[1]);
    motion.aim((await show(trial('MIDDLE', path[1]))).wings[1]);
    while (motion.advance(1 / 120)) {
      const travel = motion.values[CH.travel + 1];
      if (travel > 1.15 && travel < 1.6) assert.ok(motion.values[CH.gate] > .8, `${path} at ${travel}`);
    }
  }
});

test('rapid stepping and rewinding always end on the selected record', async () => {
  const { createMotion, pose } = await load();
  for (const side of [0, 1]) {
    const run = async () => {
      const motion = createMotion(), trail = [];
      for (const index of [0, 1, 2, 3, 4, 5, 4, 5, 2, 4, 1, 5, 0, 3]) {
        motion.aim((await show(trial('MIDDLE', index))).wings[side]);
        for (let i = 0; i < index + 2; i++) motion.advance(.031);
        trail.push(...motion.values);
      }
      while (motion.advance(.031));
      return { values: motion.values, trail };
    };
    const first = await run(), second = await run();
    assert.deepEqual(first.trail, second.trail);
    assert.deepEqual(first.values, pose((await show(trial('MIDDLE', 3))).wings[side]));
  }
});

test('reduced motion snaps, even in the middle of a move', async () => {
  const { createMotion, pose } = await load();
  const motion = createMotion();
  const [a, b] = [(await show(trial('MIDDLE', 0))).wings[1], (await show(trial('MIDDLE', 1))).wings[1]];
  motion.aim(a);
  motion.aim(b);
  motion.advance(.2);
  assert.ok(motion.aim(b, true));
  assert.ok(motion.settled());
  assert.deepEqual(motion.values, pose(b));
  assert.equal(motion.aim(b, true), false);
});
