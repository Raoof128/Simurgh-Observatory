'use strict';

const { after, test } = require('node:test');
const assert = require('node:assert/strict');
const THREE = require('three');
const { createLunarApproach } = require('../game/src/lunar-approach.js');
const { releaseScene } = require('../game/src/world.js');

const scene = new THREE.Scene();
const approach = createLunarApproach(scene);
const terrain = scene.getObjectByName('Crater field and massif');
const structure = scene.getObjectByName('Vault cladding and conduits');
const cues = scene.getObjectByName('Lunar approach centreline cues');
after(() => releaseScene(scene));

test('approach geometry stays finite, instanced and free of local lights or fog', () => {
  let draws = 0;
  assert.equal(scene.fog, null);
  scene.traverse(object => {
    assert.ok(!object.isLight);
    if (!object.isMesh) return;
    draws++;
    for (const attr of Object.values(object.geometry.attributes)) {
      assert.ok(attr.array.every(Number.isFinite), object.name);
    }
    if (!object.isInstancedMesh) return;
    assert.ok(object.instanceMatrix.array.every(Number.isFinite), object.name);
    assert.ok(object.instanceColor.array.every(Number.isFinite), object.name);
  });
  assert.ok(draws <= 8);
  assert.ok(structure.count > 1000);
});

test('the raised runway rests on graded ground and shadows fall east of the deck', () => {
  const { position, color } = terrain.geometry.attributes;
  let east = 0, west = 0, samples = 0, apron = 0;
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), z = position.getZ(i);
    if (Math.abs(x) < 7 && z >= 3 && z <= 43) {
      assert.ok(Math.abs(position.getY(i) + 6.4) < .051);
      apron++;
    }
    if (Math.abs(Math.abs(x) - 8) < 1 && z > 30 && z < 40) {
      if (x > 0) east += color.getX(i);
      else west += color.getX(i);
      samples++;
    }
  }
  assert.ok(apron > 100 && samples > 10);
  assert.ok(east > 0 && west > east * 2);
  const pose = new THREE.Matrix4();
  const piers = [0, 0];
  for (let i = 0; i < structure.count; i++) {
    structure.getMatrixAt(i, pose);
    const e = pose.elements;
    // Exclude the low plinths and collars at the same X coordinates.
    if (Math.abs(Math.abs(e[12]) - 5.52) > .01 || e[5] < 1) continue;
    assert.ok(e[13] - e[5] / 2 <= -6.45);
    assert.ok(e[13] + e[5] / 2 >= -4.61);
    piers[Number(e[12] > 0)]++;
  }
  assert.deepEqual(piers, [6, 6]);
});

test('vault metal shares linear relief and exposes polished metal where paint is worn', () => {
  const { normalMap, roughnessMap, metalnessMap } = structure.material;
  assert.equal(roughnessMap, metalnessMap);
  assert.equal(scene.getObjectByName('Capture collar').material, structure.material);
  for (const texture of [normalMap, roughnessMap]) {
    assert.equal(texture.colorSpace, THREE.NoColorSpace);
    assert.equal(texture.minFilter, THREE.LinearMipmapLinearFilter);
    assert.ok(texture.generateMipmaps);
  }
  const n = normalMap.image.data, m = roughnessMap.image.data;
  assert.equal(n.length, m.length);
  let polished = 0, painted = 0, slopes = 0;
  for (let i = 0; i < n.length; i += 4) {
    const length = Math.hypot(n[i] - 128, n[i + 1] - 128, n[i + 2] - 128) / 127;
    assert.ok(Math.abs(length - 1) < .02);
    if (Math.abs(n[i + 1] - 128) > 20) slopes++;
    if (m[i + 1] < 90 && m[i + 2] > 210) polished++;
    if (m[i + 1] > 140 && m[i + 2] < 125) painted++;
  }
  assert.ok(polished > 0 && painted > polished && slopes > 0);
});

test('paired cues preserve braking feedback and stop pulsing in reduced motion', () => {
  assert.equal(cues.count, 40);
  const idle = cues.instanceColor.array.slice();
  const version = cues.instanceColor.version;
  assert.ok(idle[2] > idle[0]);
  approach.update(2, { braking: false }, true);
  assert.equal(cues.instanceColor.version, version);
  approach.update(3, { braking: true }, true);
  const braking = cues.instanceColor.array.slice();
  assert.ok(braking[0] > braking[2]);
  approach.update(.26, { braking: true }, false);
  const sweep = cues.instanceColor.array;
  assert.notDeepEqual(sweep, braking);
  for (let i = 0; i < sweep.length; i += 6) {
    assert.deepEqual(sweep.subarray(i, i + 3), sweep.subarray(i + 3, i + 6));
  }
  approach.update(NaN, { braking: true }, true);
  assert.deepEqual(cues.instanceColor.array, braking);
  approach.update(4, null, true);
  assert.deepEqual(cues.instanceColor.array, idle);
});
