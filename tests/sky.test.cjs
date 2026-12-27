const test = require('node:test');
const assert = require('node:assert/strict');
const load = () => import('../game/src/sky.js');

// The limb lies where a direction makes this cosine with straight down.
const down = [0, -.90166, -.43244], limb = .33909;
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

test('an interrupted sky bake releases its resources, restores the caller and can retry', async () => {
  const { Scene } = require('three');
  // This module reads Image at import time. Give only this copy decoded maps.
  const original = globalThis.Image;
  let createSky;
  try {
    globalThis.Image = class { complete = true; naturalWidth = 1600; };
    ({ createSky } = await import('../game/src/sky.js?bake'));
  } finally {
    if (original === undefined) delete globalThis.Image;
    else globalThis.Image = original;
  }

  for (const failAt of [1, 10]) { // First surface draw and last cloud strip.
    const scene = new Scene(), caller = {}, live = new Set();
    createSky(scene);
    const sky = scene.getObjectByName('Orbital sunrise');
    let draws = 0, binding = [caller, 3, 2];
    function watch(resource) {
      if (live.has(resource)) return;
      live.add(resource);
      resource.addEventListener('dispose', () => live.delete(resource));
    }
    const renderer = {
      shadowMap: { autoUpdate: true },
      getDrawingBufferSize: v => v.set(1000, 500),
      getRenderTarget: () => binding[0],
      getActiveCubeFace: () => binding[1],
      getActiveMipmapLevel: () => binding[2],
      setRenderTarget(...args) { binding = args; },
      getContext: () => ({ flush() {} }),
      render({ children: [quad] }) {
        watch(binding[0]);
        watch(quad.geometry);
        watch(quad.material);
        for (const { value } of Object.values(quad.material.uniforms)) {
          if (value?.isTexture && !value.isRenderTargetTexture) watch(value);
        }
        if (++draws === failAt) throw new Error('interrupted bake');
      },
    };
    assert.throws(() => sky.onBeforeRender(renderer), /interrupted bake/);
    assert.ok(binding[0] === caller && binding[1] === 3 && binding[2] === 2, 'restore target, face and level');
    assert.equal(renderer.shadowMap.autoUpdate, true);
    assert.equal(live.size, 0);
    sky.onBeforeRender(renderer);
    assert.equal(draws, failAt + 10);
    assert.equal(live.size, 2, 'keep the finished surface and clouds');
    sky.material.dispose();
    assert.equal(live.size, 0);
  }
});
