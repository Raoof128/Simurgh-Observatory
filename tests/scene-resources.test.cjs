'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { Scene } = require('three');
const { createExhibits } = require('../game/src/exhibits.js');
const { createInstrument } = require('../game/src/instrument.js');
const { createLock } = require('../game/src/lock.js');
const { createVega } = require('../game/src/vega.js');
const { releaseScene } = require('../game/src/world.js');

// Only the canvas texture's lifetime matters here.
globalThis.document ??= {
  createElement: () => ({ getContext: () => new Proxy({}, { get: () => () => {} }) }),
};

function disposalCount(resource) {
  let count = 0;
  resource.addEventListener('dispose', () => count++);
  return () => count;
}

test('the instrument releases its batch geometry and textures once', () => {
  const scene = new Scene();
  createInstrument(scene);
  const batch = scene.getObjectByProperty('isBatchedMesh', true);
  const geometry = disposalCount(batch.geometry);
  const matrices = disposalCount(batch._matricesTexture);
  const indices = disposalCount(batch._indirectTexture);
  releaseScene(scene);
  releaseScene(scene);
  assert.equal(geometry(), 1);
  assert.equal(matrices(), 1);
  assert.equal(indices(), 1);
});

test('scene teardown releases the custom depth material on each exhibit once', () => {
  const scene = new Scene();
  createExhibits(scene);
  const counts = [];
  scene.traverse(mesh => {
    if (mesh.customDepthMaterial) counts.push(disposalCount(mesh.customDepthMaterial));
  });
  releaseScene(scene);
  assert.deepEqual(counts.map(count => count()), [1, 1]);
});

function finishUniforms(root) {
  const mesh = root.getObjectByProperty('isSkinnedMesh', true);
  const shader = { uniforms: {}, vertexShader: '', fragmentShader: '' };
  mesh.material.onBeforeCompile(shader);
  return shader.uniforms;
}

test('the visor shares the lighting controls without owning the relief map', t => {
  const scene = new Scene(), { root } = createVega(scene);
  t.after(() => releaseScene(scene));
  const visor = root.getObjectByName('Visor').material.uniforms;
  const finish = finishUniforms(root);
  for (const name of ['limb', 'house', 'lamp']) assert.equal(visor[name], finish[name]);
  assert.ok(!('relief' in visor));
});

test('the relief map stays alive until both decks and the lock release it', () => {
  const station = new Scene(), moon = new Scene();
  const vega = createVega(station), lunarVega = createVega(moon);
  createLock(station);
  const tile = finishUniforms(vega.root).relief.value;
  assert.equal(finishUniforms(lunarVega.root).relief.value, tile);
  const count = disposalCount(tile);
  releaseScene(moon);
  const whileStationOpen = count();
  releaseScene(station);
  assert.equal(whileStationOpen, 0);
  assert.equal(count(), 1);
});
