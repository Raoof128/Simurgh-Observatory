const test = require('node:test');
const assert = require('node:assert/strict');

// Every pose of one takeover, from the clock that the station itself uses.
async function takeover(reduced = false, step = 1 / 60) {
  const { createIncursion } = await import('../game/src/incursion.js');
  const poses = [], clock = createIncursion(pose => poses.push(pose), () => {});
  const idle = clock.snapshot();
  clock.transition({ scene: 'contain' }, 'IGNORE', { scene: 'outcome', policy: 'IGNORE' }, reduced);
  while (clock.snapshot().phase !== 'aftermath') clock.advance(step, false);
  return { idle, poses };
}
async function stage() {
  const { createSky } = await import('../game/src/sky.js');
  const { createHorizon } = await import('../game/src/horizon.js');
  const { Scene } = require('three');
  const scene = new Scene(), held = [];
  const sky = createSky(scene);
  const horizon = createHorizon(scene, { sky, instrument: { hold: wings => held.push(wings) } });
  return { scene, horizon, held };
}
const visible = scene => scene.children.filter(child => child.visible).map(child => child.name).sort();
// Hidden parts keep old values. Only what is drawn can change the picture.
const values = scene => scene.children.filter(child => child.visible).flatMap(child => Object.entries(child.material?.uniforms ?? {})
  .filter(([, { value }]) => !value?.isTexture)
  .map(([name, { value }]) => `${child.name}.${name}=${JSON.stringify(value)}`));

test('the port wing falls first, starboard follows and neither lets go', async () => {
  const { wingsFor } = await import('../game/src/horizon.js');
  const { idle, poses } = await takeover();
  const none = { claim: 0, port: 0, starboard: 0 };
  assert.deepEqual(wingsFor(idle), none);
  assert.deepEqual(wingsFor(undefined), none);
  let last = none;
  for (const pose of poses) {
    const wings = wingsFor(pose);
    for (const key of Object.keys(none)) {
      assert.ok(wings[key] >= last[key] && wings[key] <= 1, `${key} at ${pose.elapsed}`);
      assert.ok(wings[key] - last[key] < .05, `${key} jumps at ${pose.elapsed}`);
    }
    assert.ok(wings.port >= wings.starboard);
    last = wings;
  }
  assert.deepEqual(last, { claim: 1, port: 1, starboard: 1 });
  const early = poses.find(pose => pose.elapsed >= .75);
  assert.ok(wingsFor(early).port > .9 && wingsFor(early).starboard < .1, 'one wing must read before the other');
  const calm = (await takeover(true)).poses;
  assert.equal(calm.length, 1);
  assert.deepEqual(wingsFor(calm[0]), last);
});

test('the damage waits for the beam and never heals', async () => {
  const { damageFor } = await import('../game/src/horizon.js');
  const { idle, poses } = await takeover();
  assert.equal(damageFor(idle), 0);
  let last = 0;
  for (const pose of poses) {
    const damage = damageFor(pose);
    if (pose.phase === 'seized' || pose.phase === 'approach') assert.equal(damage, 0);
    assert.ok(damage >= last && damage - last < .02, `at ${pose.elapsed}`);
    last = damage;
  }
  assert.equal(last, 1);
});

test('each fissure continues past its forks without joining a child ribbon', async () => {
  const { scene } = await stage();
  const { index, attributes: { strand } } = scene.getObjectByName('Fissures').geometry;
  const next = new Map();
  for (let i = 0; i < index.count; i += 6) {
    const from = index.getX(i), to = index.getX(i + 2);
    assert.ok(strand.getX(to) > strand.getX(from), `stalled at vertex ${from}`);
    assert.ok(!next.has(from));
    next.set(from, to);
  }
  // A child starts at its parent's distance and occupies the next vertex pair.
  let forks = 0;
  for (let i = 0; i + 2 < strand.count; i += 2) {
    if (strand.getX(i) !== strand.getX(i + 2)) continue;
    assert.ok(next.get(i) > i + 2 && next.has(i + 2), `broken fork at vertex ${i}`);
    forks++;
  }
  assert.equal(forks, 3);
  assert.equal(next.size, 93);
});

test('a pose means one picture, whatever came before it', async () => {
  const { scene, horizon } = await stage();
  const { idle, poses } = await takeover(false, 1 / 15);
  const mood = { dawn: .3, alert: .3 }, children = [...scene.children];
  const resources = children.map(child => [child.geometry, child.material]);
  const picture = pose => {
    horizon.set(pose);
    horizon.update(5, 1 / 60, mood, false);
    return [...visible(scene), ...values(scene)];
  };
  const first = poses.map(picture);
  assert.deepEqual([...poses].reverse().map(picture).reverse(), first);
  assert.deepEqual(picture(poses.at(-1)), picture(poses.at(-1)));
  assert.deepEqual((await takeover(true)).poses.map(picture)[0], first.at(-1), 'reduced motion shows the same aftermath');
  assert.deepEqual(scene.children, children, 'nothing may be built during the takeover');
  scene.children.forEach((child, i) => assert.deepEqual([child.geometry, child.material], resources[i]));
  picture(idle);
  assert.deepEqual(visible(scene), ['Orbital sunrise']);
});

test('the beam lands in open glass however long the station has been in orbit', async () => {
  const { landingAt } = await import('../game/src/sky.js');
  let last = landingAt(-.2);
  for (let turn = -.2; turn <= .2; turn += .001) {
    const point = landingAt(turn), bearing = Math.atan2(point.x, point.y) + turn;
    // The spine hides the middle, and a tall screen ends at .43.
    assert.ok(bearing < -.24 && bearing > -.4, `bearing ${bearing} at ${turn}`);
    assert.ok(point.length() >= 27.9 && point.length() <= 36.1);
    assert.ok(point.distanceTo(last) < .2, `jump at ${turn}`);
    last = point;
  }
});

test('each part is drawn only in its own phases', async () => {
  const { scene, horizon, held } = await stage();
  const { idle, poses } = await takeover();
  const at = phase => {
    const run = poses.filter(pose => pose.phase === phase);
    horizon.set(run[Math.floor(run.length / 2)]);
    return visible(scene);
  };
  assert.deepEqual(visible(scene), ['Orbital sunrise']);
  assert.equal(horizon.settled(), true);
  assert.deepEqual(at('seized'), ['Orbital sunrise']);
  assert.equal(horizon.settled(), false);
  assert.deepEqual(at('approach'), ['Second limb', 'Two horizons']);
  assert.deepEqual(at('beam'), ['Fissures', 'Second limb', 'Station laser', 'Two horizons']);
  assert.deepEqual(at('fracture'), ['Broken crust', 'Fissures', 'Second limb', 'Two horizons']);
  assert.deepEqual(at('aftermath'), ['Broken crust', 'Second limb', 'Two horizons'], 'the fault has gone cold');
  assert.equal(horizon.settled(), true);
  horizon.set(idle);
  assert.deepEqual(visible(scene), ['Orbital sunrise']);
  assert.deepEqual(held.at(-1), { claim: 0, port: 0, starboard: 0 });
});
