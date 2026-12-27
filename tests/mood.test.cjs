const test = require('node:test');
const assert = require('node:assert/strict');
const load = () => import('../game/src/mood.js');

test('sunrise belongs to the successful handover alone', async () => {
  const { moodFor } = await load();
  const scenes = ['deck', 'approved', 'pair', 'extra', 'queue', 'comparison', 'gate', 'trace', 'proof', 'contain', 'outcome'];
  for (const scene of scenes) assert.ok(moodFor(scene).dawn < moodFor('solved').dawn, scene);
  assert.deepEqual(moodFor('gate', true), { dawn: 0, alert: 1 });
  assert.equal(moodFor('solved').alert, 0);
});

test('mood settles without overshoot and stops changing', async () => {
  const { createMood } = await load();
  const mood = createMood();
  mood.update(0, 'deck', false);
  let last = .5;
  for (let i = 0; i < 1500; i++) {
    const { dawn, alert } = mood.update(1 / 60, 'gate', true);
    assert.ok(dawn <= last && dawn >= 0 && alert >= 0 && alert <= 1);
    last = dawn;
  }
  assert.ok(mood.settled('gate', true));
});

test('reduced motion reaches the same resting state at once', async () => {
  const { createMood, HOMECOMING } = await load();
  const still = createMood();
  assert.deepEqual({ ...still.update(1 / 60, 'solved', false, true) }, { dawn: 1, alert: 0, homing: HOMECOMING });
  assert.ok(still.settled('solved', false));
  assert.equal(still.update(1 / 60, 'trace', false, true).homing, 0);
});

test('a long frame, a paused clock and a bad step stay inside the range', async () => {
  const { createMood, HOMECOMING } = await load();
  const mood = createMood();
  mood.update(0, 'contain', false);
  for (const step of [0, NaN, -4, 1e6]) {
    const { dawn, homing } = mood.update(step, 'solved', false);
    assert.ok(dawn >= 0 && dawn <= 1 && homing >= 0 && homing <= HOMECOMING);
  }
});
