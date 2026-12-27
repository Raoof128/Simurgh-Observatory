const test = require('node:test');
const assert = require('node:assert/strict');
const load = () => import('../game/src/sky.js');

// The limb lies where a direction makes this cosine with straight down.
const down = [0, -.970143, -.242536], limb = .1743;
const above = sun => limb - (sun.x * down[0] + sun.y * down[1] + sun.z * down[2]);

test('the Sun rests on the limb for the opening shot and climbs on one bearing', async () => {
  const { sunAt } = await load();
  assert.ok(Math.abs(above(sunAt(.5))) < .011, 'the disc must straddle the limb');
  assert.ok(above(sunAt(0)) < -.08 && above(sunAt(1)) > .08);
  let last = -Infinity;
  for (let i = 0; i <= 100; i++) {
    const sun = sunAt(i / 100);
    assert.ok(Math.abs(sun.length() - 1) < 1e-9);
    assert.ok(Math.abs(sun.x / sun.z - .555) < 1e-9);
    assert.ok(above(sun) > last);
    last = above(sun);
  }
});

test('lightning swells slowly, rests between cells and stays dark on a stopped clock', async () => {
  const { lightning } = await load();
  assert.equal(lightning(0).z, 0);
  const step = 1 / 60;
  let last = 0, swells = 0;
  for (let time = 0; time < 120; time += step) {
    const { z } = lightning(time);
    assert.ok(z >= 0 && z <= 1);
    assert.ok(Math.abs(z - last) <= 1.3 * step, `jump at ${time.toFixed(2)} s`);
    if (last === 0 && z > 0) swells++;
    last = z;
  }
  assert.ok(swells <= 120 / 9);
});

test('the sky accepts a missing mood and keeps one live Sun for the station', async () => {
  const { createSky, sunAt } = await load();
  const { Scene } = require('three');
  const { update, sun } = createSky(new Scene());
  update(4);
  assert.ok(sun.distanceTo(sunAt(.5)) < 1e-9);
  update(4, { dawn: 1, alert: 0, homing: 3 });
  assert.ok(sun.distanceTo(sunAt(1)) < 1e-9);
  update(NaN, { dawn: NaN });
  assert.ok(sun.distanceTo(sunAt(.5)) < 1e-9);
});
