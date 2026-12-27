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

test('closed and waiting gates open for crossings, then return to the selected pose', async () => {
  const { createMotion, CH, pose, REPORTS } = await load();
  const late = trial('LATE', 2), extra = reach(toQueue.slice(0, -1)), contain = reach(toContain);
  for (const [state, action, side, report] of [
    [late, 'MIDDLE', 0, 'A'], [late, 'MIDDLE', 1, 'A'],
    [extra, 'QUEUE', 1, 'A'], [extra, 'QUEUE', 1, 'B'],
    [contain, 'IGNORE', 2, 'A'], [contain, 'ISOLATE', 2, 'B'],
  ]) {
    const host = ({ wings, spine }) => side === 2 ? spine : wings[side];
    const motion = createMotion(), target = host(await show(model.step(state, action)));
    motion.aim(host(await show(state)));
    motion.aim(target);
    const where = `${action} host ${side} report ${report}`;
    let crossed = false;
    while (motion.advance(1 / 120)) {
      const travel = motion.values[CH.travel + REPORTS.indexOf(report)];
      if (travel <= 1.15 || travel >= 1.6) continue;
      crossed = true;
      assert.ok(motion.values[CH.gate] > .8, `${where} at ${travel}`);
    }
    assert.ok(crossed, where);
    assert.deepEqual(motion.values, pose(target), where);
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

// The four promises below are checked on the instrument that is drawn, not only
// on the numbers that feed it. The draw loop sleeps once settled() is true.
async function build(state) {
  const { Scene } = await import('three');
  const { createInstrument } = await import('../game/src/instrument.js');
  const scene = new Scene(), instrument = createInstrument(scene), meshes = [];
  scene.traverse(item => { if (item.isMesh) meshes.push(item); });
  const batch = meshes.find(mesh => mesh.isBatchedMesh);
  const { level, runner } = meshes.find(mesh => mesh.material.uniforms?.level).material.uniforms;
  const shader = { uniforms: {}, vertexShader: '', fragmentShader: '' };
  meshes[0].material.onBeforeCompile(shader);
  const { aperture } = shader.uniforms;
  let clock = 0, record, lanes;
  const choose = next => { record = next; lanes = model.lanes(next); };
  const frame = (still, dt = 1 / 60) => instrument.update(clock += dt, record, lanes, { dawn: .3, alert: 0, homing: 0 }, still);
  // Everything the mechanisms can change: every visible part, both shutters and
  // the rail lights. side -1 is the port wing alone.
  function drawn(side = 0) {
    const matrix = meshes[0].matrix.clone(), parts = [];
    for (let id = 0; id < batch.instanceCount; id++) {
      batch.getMatrixAt(id, matrix);
      if (side && Math.sign(matrix.elements[12]) !== side) continue;
      parts.push(batch.getVisibleAt(id) ? matrix.elements.map(n => +n.toFixed(5)).join() : 'hidden');
    }
    const lit = side ? [2, 3] : [0, 1, 2, 3, 4, 5];
    return JSON.stringify([parts, side ? aperture.value.x : aperture.value.toArray(),
      lit.map(i => [...level.value[i].toArray(), ...runner.value[i].toArray()])]);
  }
  choose(state);
  frame(true);
  return { instrument, choose, frame, drawn, aperture };
}
const middle = [0, 1, 2, 3, 4, 5].map(steps => trial('MIDDLE', steps));

test('reduced motion draws the final pose on the first frame after any change', async () => {
  const { choose, frame, drawn, instrument } = await build(middle[0]);
  for (const step of [1, 2, 3, 4, 5, 4, 1, 5, 0]) {
    choose(middle[step]);
    frame(true);
    const first = drawn();
    assert.ok(instrument.settled(), `step ${step} rests at once`);
    for (const dt of [0, .001, 1 / 60, .1, 3]) for (let i = 0; i < 12; i++) frame(true, dt);
    assert.equal(drawn(), first, `step ${step} ignores later frames`);
    assert.equal((await build(middle[step])).drawn(), first, `step ${step} does not depend on the path taken`);
  }
});

test('a wing whose own cursor rests never moves while the other steps on', async () => {
  for (const still of [true, false]) {
    const { choose, frame, drawn, aperture } = await build(middle[2]);
    const port = drawn(-1);
    assert.equal(aperture.value.x, 0, 'the port gate is fully shut at #6');
    for (const step of [3, 4, 5, 4, 3, 2]) {
      choose(middle[step]);
      for (let i = 0; i < 90; i++) {
        frame(still);
        assert.equal(drawn(-1), port, `step ${step} frame ${i}`);
      }
    }
  }
});

test('holding a release gives one sweep, and stepping back and on repeats the same poses', async () => {
  const { createMotion, CH } = await load();
  const motion = createMotion(), wing = async i => (await show(middle[i])).wings[1];
  motion.aim(await wing(3));
  motion.aim(await wing(4));
  let last = motion.values[CH.travel + 1], arrivals = 0;
  for (let i = 0; i < 120; i++) {
    motion.advance(1 / 60);
    const now = motion.values[CH.travel + 1];
    assert.ok(now >= last, 'the report never jumps back for a second pass');
    if (last < 2 && now === 2) arrivals++;
    last = now;
  }
  assert.equal(arrivals, 1);

  for (const still of [true, false]) {
    const { choose, frame, drawn, instrument } = await build(middle[3]);
    const go = step => {
      const poses = [];
      choose(middle[step]);
      for (let i = 0; i < 120; i++) { frame(still); poses.push(drawn()); }
      assert.ok(instrument.settled());
      assert.equal(new Set(poses.slice(70)).size, 1, 'nothing moves for the rest of the two seconds');
      return poses;
    };
    const released = go(4), observed = go(5), back = go(4), again = go(5);
    assert.equal(back.at(-1), released.at(-1));
    assert.deepEqual(again, observed);
  }
});

test('settled() is false until the motion ends and true from then on', async () => {
  const { SETTLE } = await load();
  const { choose, frame, instrument } = await build(middle[0]);
  assert.ok(instrument.settled());
  for (const step of [1, 2, 3, 4, 5, 0]) {
    choose(middle[step]);
    let seconds = 0;
    frame(false);
    assert.ok(!instrument.settled(), `step ${step} is under way after one frame`);
    while (!instrument.settled()) { frame(false); seconds += 1 / 60; }
    assert.ok(seconds > .9 && seconds <= SETTLE + 1 / 60, `step ${step} took ${seconds}`);
    for (let i = 0; i < 60; i++) { frame(false); assert.ok(instrument.settled()); }
  }
  // With reduced motion there is nothing to wait for, even part way through.
  choose(middle[4]);
  frame(false);
  frame(false);
  assert.ok(!instrument.settled());
  frame(true);
  assert.ok(instrument.settled());
});

test('at Middle #5 the withdrawn report, the vacant slot and the inbox are three separate places', async () => {
  const { pose, CH } = await load();
  const [left, right] = (await show(middle[1])).wings.map(wing => pose(wing));
  assert.deepEqual([left[CH.clear], right[CH.clear]], [0, 1], 'only the right report leaves the rail');
  assert.deepEqual([left[CH.latch], right[CH.latch]], [1, 0]);
  assert.deepEqual([left[CH.gate], right[CH.gate]], [0, 1]);
  for (const wing of [left, right]) {
    // A never went through, so no report is past the gate and no plate is down.
    for (let i = 0; i < 3; i++) assert.ok(wing[CH.travel + i] <= 1, 'nothing has crossed');
    assert.deepEqual([wing[CH.stamps], wing[CH.stamps + 1]], [0, 0]);
    assert.deepEqual([...wing.slice(CH.lids, CH.lids + 3)], [0, 0, 0], 'the result is still pending');
  }
});
