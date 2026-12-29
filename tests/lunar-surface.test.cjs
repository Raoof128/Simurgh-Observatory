'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const THREE = require('three');
const { createLunarHabitat } = require('../game/src/lunar-habitat.js');
const { createLunarTerrain } = require('../game/src/lunar-terrain.js');
const { addRegolith } = require('../game/src/lunar-regolith.js');
const { makeSoilTexture, makeAlloyTexture } = require('../game/src/lunar-sample.js');
const { lunarStops } = require('../game/src/lunar-motion.js');
const { releaseScene } = require('../game/src/world.js');
const { outpostShade } = require('../game/src/lunar-machine-bake.js');
const { layoutId } = require('../game/src/lunar-shade.js');

test('packed lunar maps retain tangent slopes and two independent finish channels', () => {
  for (const make of [makeSoilTexture, makeAlloyTexture]) {
    const a = make(), b = make();
    try {
      const { width, height, data } = a.image;
      assert.notEqual(a.image.data.buffer, b.image.data.buffer);
      assert.deepEqual(data, b.image.data);
      assert.equal(data.length, width * height * 4);
      assert.equal(a.colorSpace, THREE.NoColorSpace);
      assert.equal(a.wrapS, THREE.RepeatWrapping);
      assert.equal(a.wrapT, THREE.RepeatWrapping);
      const values = Array.from({ length: 4 }, () => new Set());
      for (let i = 0; i < data.length; i++) values[i % 4].add(data[i]);
      for (const channel of values) assert.ok(channel.size >= 4);
      for (const axis of values.slice(0, 2)) {
        assert.ok(Math.min(...axis) < 128 && Math.max(...axis) > 128);
      }
    } finally {
      a.dispose();
      b.dispose();
    }
  }
});

for (const low of [false, true]) {
  test('walking height follows the visible soil and leaves console access clear on ' + (low ? 'Low' : 'High'), t => {
    const scene = new THREE.Scene();
    t.after(() => releaseScene(scene));
    const surface = addRegolith(scene, low);
    const soil = scene.getObjectByName('Service deck regolith');
    const rocks = scene.getObjectByName('Regolith fragments');
    const down = new THREE.Raycaster(new THREE.Vector3(), new THREE.Vector3(0, -1, 0));
    let deep = 0, bare = 0;
    // A regular sweep gives equal weight to the apron and the footpaths.
    for (let x = -12.8; x < 13; x += 2) for (let z = -11.91; z < 16; z += 2) {
      down.ray.origin.set(x, 1, z);
      const expected = Math.max(0, down.intersectObject(soil, false)[0]?.point.y ?? 0);
      assert.ok(Math.abs(surface(x, z) - expected) < 1e-6, 'surface at ' + [x, z]);
      if (expected > .08) deep++;
      if (expected === 0) bare++;
    }
    assert.ok(deep > 15 && bare > 10);
    assert.equal(surface(0, 12), 0);
    for (const { x, z } of Object.values(lunarStops)) assert.equal(surface(x, z), 0);
    assert.ok(rocks.count > 150);
    const pose = new THREE.Matrix4();
    for (let i = 0; i < rocks.count; i++) {
      rocks.getMatrixAt(i, pose);
      const { x, y, z } = new THREE.Vector3().setFromMatrixPosition(pose);
      assert.ok(y < surface(x, z) && y > surface(x, z) - .025, 'fragment seated in soil ' + i);
    }
    const faces = mesh => (mesh.geometry.index ?? mesh.geometry.attributes.position).count / 3;
    assert.ok(faces(soil) + faces(rocks) * rocks.count < 17000);
  });
}

test('both airlocks retain the baked recesses and share the instrument finish', t => {
  const scene = new THREE.Scene();
  t.after(() => releaseScene(scene));
  createLunarHabitat(scene);
  const finish = scene.getObjectByName('Relay transceiver').material.normalMap;
  assert.ok(finish?.isTexture);
  for (const name of ['Outpost ceramic and seals', 'Outpost fittings and pressure glass']) {
    const mesh = scene.getObjectByName(name);
    const { position, shelter } = mesh.geometry.attributes;
    assert.equal(mesh.material.normalMap, finish);
    assert.equal(outpostShade[name].layout, layoutId(position.array), name);
    assert.equal(shelter.count, position.count);
    assert.ok(shelter.normalized);
    // A missing or outdated bake silently falls back to fully exposed vertices.
    assert.ok(shelter.array.some(value => value > 0), name);
    assert.ok(shelter.array.some(value => value === 0), name);
  }
});

test('the fittings and soil share the scene budget and release shared maps exactly once', () => {
  const scene = new THREE.Scene();
  const released = new Map();
  try {
    createLunarTerrain(scene);
    createLunarHabitat(scene);
    addRegolith(scene);
    const ground = scene.getObjectByName('Ejecta plain and crater rim');
    const soil = scene.getObjectByName('Service deck regolith').material;
    const shell = scene.getObjectByName('Outpost ceramic and seals');
    const trims = scene.getObjectByName('Outpost fittings and pressure glass');
    assert.equal(shell.material.lightMap, trims.material.lightMap);
    assert.equal(ground.material.uniforms.fines.value, soil.normalMap);
    const kit = scene.getObjectByName('Lunar data centre');
    let batches = 0;
    scene.traverse(mesh => {
      if (mesh.isMesh) batches += Array.isArray(mesh.material) ? mesh.geometry.groups.length : 1;
    });
    // Leave two groups for the translated plaques attached to the frame and pack.
    assert.ok(batches <= 46, 'surface groups ' + batches);
    for (const mesh of [shell, trims]) {
      assert.equal(mesh.parent, kit);
      assert.ok(mesh.castShadow && mesh.receiveShadow);
      const { uv1, position } = mesh.geometry.attributes;
      assert.equal(uv1.count, position.count);
      assert.ok(uv1.array.every(Number.isFinite));
    }
    for (const texture of [soil.normalMap, soil.fragmentShadows, soil.deckSun, shell.material.lightMap,
      shell.material.normalMap]) {
      released.set(texture, 0);
      texture.addEventListener('dispose', () => released.set(texture, released.get(texture) + 1));
    }
  } finally {
    releaseScene(scene);
  }
  for (const times of released.values()) assert.equal(times, 1);
});
