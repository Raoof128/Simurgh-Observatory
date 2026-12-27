'use strict';

const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { Matrix4, NoColorSpace, RGFormat, Scene } = require('three');
const { createLunarTerrain } = require('../game/src/lunar-terrain.js');
const { releaseScene } = require('../game/src/world.js');

const scene = new Scene();
createLunarTerrain(scene);
after(() => releaseScene(scene));
const ground = scene.getObjectByName('Ejecta plain and crater rim');
const rocks = scene.getObjectByName('Fractured basalt');
const { position, normal, exposureData } = ground.geometry.attributes;
const { sunlight, grains, shadows, span } = ground.material.uniforms;

test('the crater lip rises above the basin and its ejecta fan receives more skylight', () => {
  // Compare bands of the large impact behind the pad, allowing variation
  // within each band from overlapping impacts and fractured terrain.
  function sample(from, to) {
    let height = 0, reflectance = 0, sky = 0, count = 0;
    for (let i = 0; i < position.count; i++) {
      const radius = Math.hypot(position.getX(i) + 12, position.getZ(i) + 30) / 9;
      if (radius < from || radius > to) continue;
      height += position.getY(i);
      reflectance += exposureData.getY(i);
      sky += exposureData.getZ(i);
      count++;
    }
    assert.ok(count > 20);
    return { height: height / count, reflectance: reflectance / count, sky: sky / count };
  }
  const basin = sample(0, .36), lip = sample(.9, 1.05), fan = sample(1.16, 1.51);
  assert.ok(lip.height - basin.height > 2 && lip.height > fan.height);
  assert.ok(lip.reflectance > fan.reflectance && fan.reflectance > basin.reflectance);
  assert.ok(lip.sky > fan.sky && fan.sky > basin.sky);
});

test('the exposed surface retains geometric normals and stays beneath the playable deck', () => {
  assert.ok(position.count < 26000);
  assert.equal(ground.parent.children.length, 2);
  assert.equal(rocks.isInstancedMesh, true);
  for (let i = 0; i < position.count; i++) {
    assert.ok(normal.getY(i) > 0);
    assert.ok(exposureData.getX(i) >= 0 && exposureData.getX(i) <= 1);
    assert.ok(exposureData.getZ(i) > 0 && exposureData.getZ(i) <= 1);
    const x = position.getX(i), z = position.getZ(i);
    if (Math.abs(x) < 15 && z > -14 && z < 17) assert.ok(position.getY(i) < -.1);
  }
  assert.equal(grains.value.colorSpace, NoColorSpace);
  assert.equal(grains.value.generateMipmaps, true);
  const values = grains.value.image.data;
  for (let channel = 0; channel < 2; channel++) {
    let min = 255, max = 0, average = 0;
    for (let i = channel; i < values.length; i += 4) {
      min = Math.min(min, values[i]);
      max = Math.max(max, values[i]);
      average += values[i];
    }
    assert.ok(min < 100 && max > 156);
    assert.ok(Math.abs(average / (values.length / 4) - 128) < 1);
  }
});

test('large stones sit in contact darkness and cast long shadows away from the visible sun', () => {
  assert.ok(sunlight.value.equals(scene.getObjectByName('Earth over the lunar horizon')
    .material.uniforms.sunlight.value));
  assert.equal(shadows.value.format, RGFormat);
  const { data, width, height } = shadows.value.image;
  function sample(x, z, channel) {
    const u = Math.floor((x / span.value + .5) * width);
    const v = Math.floor((z / span.value + .5) * height);
    return data[2 * (u + v * width) + channel];
  }
  const m = new Matrix4();
  let large = 0, cast = 0;
  for (let i = 0; i < rocks.count; i++) {
    rocks.getMatrixAt(i, m);
    const x = m.elements[12], z = m.elements[14];
    const radius = Math.hypot(m.elements[0], m.elements[1], m.elements[2]);
    if (radius < .3) continue;
    large++;
    assert.ok(sample(x, z, 1) < 128);
    const dx = 1.5 * radius * sunlight.value.x, dz = 1.5 * radius * sunlight.value.z;
    if (sample(x - dx, z - dz, 0) < sample(x + dx, z + dz, 0)) cast++;
  }
  // Overlapping rocks can shade both sides of another stone.
  assert.ok(large >= 20 && cast > large * .9);
});

test('a new shift regenerates identical relief and releases both local maps on exit', () => {
  const next = new Scene();
  createLunarTerrain(next);
  const copy = next.getObjectByName(ground.name);
  const maps = copy.material.uniforms;
  assert.deepEqual(copy.geometry.attributes.position.array, position.array);
  assert.deepEqual(maps.shadows.value.image.data, shadows.value.image.data);
  assert.deepEqual(maps.grains.value.image.data, grains.value.image.data);
  let disposed = 0;
  for (const key of ['grains', 'shadows']) {
    assert.notEqual(maps[key].value, ground.material.uniforms[key].value);
    maps[key].value.addEventListener('dispose', () => disposed++);
  }
  releaseScene(next);
  assert.equal(disposed, 2);
});
