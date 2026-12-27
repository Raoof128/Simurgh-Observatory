'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { Raycaster, Scene, Vector3 } = require('three');
const { createVesperLens } = require('../game/src/lunar-lens.js');
const { createLunarHabitat } = require('../game/src/lunar-habitat.js');

test('battery fade controls light independently of reduced glass motion', t => {
  const { material, update } = createVesperLens();
  t.after(() => material.dispose());
  const { power, flex } = material.uniforms;
  const slope = flex.value;
  update(1.5, 1, false);
  const full = slope.clone();
  assert.ok(full.length() > 0 && full.length() < .006);
  update(13.5, .5, false);
  assert.equal(power.value, .5);
  assert.equal(flex.value, slope);
  assert.ok(slope.equals(full.multiplyScalar(.5)));
  update(2, .7, true);
  assert.equal(power.value, .7);
  assert.equal(slope.length(), 0);
  update(3, 0, false);
  assert.equal(power.value, 0);
  assert.equal(slope.length(), 0);
  update(Infinity, 2, false);
  assert.equal(power.value, 1);
  assert.equal(slope.length(), 0);
  update(4, NaN, false);
  assert.equal(power.value, 0);
  assert.equal(slope.length(), 0);
});

test('the battery shot sees the filament through the leaves until they shut', () => {
  const scene = new Scene();
  const habitat = createLunarHabitat(scene);
  const lens = scene.getObjectByName('Vesper lens');
  const optics = [lens, ...['pupil', 'bezel', 'aperture'].map(name =>
    scene.getObjectByName('Vesper ' + name))];
  const pilot = new Vector3(0, 1.6, -4.2);
  const sight = new Raycaster();
  const point = new Vector3();

  function visibleSamples(time, phase) {
    habitat.update(time, phase, false);
    scene.updateMatrixWorld();
    let visible = 0;
    for (let i = 0; i < 64; i++) {
      const a = Math.PI * i / 32;
      point.set(.415 * Math.cos(a), .415 * Math.sin(a), 0);
      lens.localToWorld(point);
      sight.set(pilot, point.sub(pilot).normalize());
      if (sight.intersectObjects(optics, false)[0]?.object === lens) visible++;
    }
    return visible;
  }

  assert.equal(visibleSamples(0, 'core'), 64);
  assert.equal(lens.material.uniforms.power.value, 1);
  assert.equal(visibleSamples(.1, 'secure'), 64);
  const fading = habitat.update(.9, 'secure', false);
  assert.ok(fading.power > 0 && fading.power < 1);
  assert.equal(lens.material.uniforms.power.value, fading.power);
  assert.equal(visibleSamples(1.55, 'secure'), 0);
  assert.equal(lens.material.uniforms.power.value, 0);
  assert.equal(lens.material.uniforms.flex.value.length(), 0);
});
