'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { Box3, Matrix4, Raycaster, Scene, Triangle, Vector3 } = require('three');
const { createLunarApproach } = require('../game/src/lunar-approach.js');
const { createLunarHabitat } = require('../game/src/lunar-habitat.js');
const { earthDirection, earthRadius, lunarSunDirection } = require('../game/src/lunar-light.js');
const { createLunarTerrain } = require('../game/src/lunar-terrain.js');
const { initialFlight } = require('../game/src/replay.js');
const { releaseScene } = require('../game/src/world.js');

function build(t, ...builders) {
  const scene = new Scene();
  t.after(() => releaseScene(scene));
  for (const make of builders) make(scene);
  scene.updateMatrixWorld(true);
  return scene;
}

test('even a full steering deflection clears the lunar terrain and approach hardware', t => {
  const scene = build(t, createLunarApproach);
  // replay.js clamps steering to ±3.8 horizontally and ±1.9 vertically.
  // The camera travels towards z=9 from a centre height of half a metre.
  const corridor = new Box3(new Vector3(-3.8, -1.4, 9),
    new Vector3(3.8, 2.4, 9 + initialFlight('moon').range));
  const ground = scene.getObjectByName('Crater field and massif');
  const { index, attributes: { position } } = ground.geometry;
  const triangle = new Triangle();
  for (let i = 0; i < index.count; i += 3) {
    triangle.setFromAttributeAndIndices(position, index.getX(i), index.getX(i + 1), index.getX(i + 2));
    for (const point of [triangle.a, triangle.b, triangle.c]) point.applyMatrix4(ground.matrixWorld);
    assert.ok(!corridor.intersectsTriangle(triangle), 'terrain triangle ' + i / 3);
  }
  const bounds = new Box3(), transform = new Matrix4();
  scene.traverse(mesh => {
    if (!mesh.isInstancedMesh) return;
    mesh.geometry.computeBoundingBox();
    for (let i = 0; i < mesh.count; i++) {
      mesh.getMatrixAt(i, transform);
      bounds.copy(mesh.geometry.boundingBox).applyMatrix4(transform.premultiply(mesh.matrixWorld));
      assert.ok(!corridor.intersectsBox(bounds), mesh.name + ' instance ' + i);
    }
  });
});

test('the landing pad has a clear view of both discs above the crater and the crown', t => {
  const scene = build(t, createLunarTerrain, createLunarHabitat);
  const objects = scene.children.filter(object => object.name !== 'Earth over the lunar horizon');
  const eye = new Vector3(0, 1.6, 12);
  // The portrait sky moves Earth inwards to fit the narrower field of view.
  const portrait = new Vector3(.31, .421, -1).normalize();
  for (const [dir, radius] of [[lunarSunDirection, .009], [earthDirection, earthRadius], [portrait, earthRadius]]) {
    const right = new Vector3().crossVectors(dir, scene.up).normalize();
    const up = new Vector3().crossVectors(right, dir);
    const edge = Math.tan(Math.asin(radius));
    for (let step = 0; step <= 12; step++) {
      const angle = step * Math.PI / 6;
      const ray = dir.clone();
      if (step) ray.addScaledVector(right, edge * Math.cos(angle)).addScaledVector(up, edge * Math.sin(angle));
      const [hit] = new Raycaster(eye, ray.normalize()).intersectObjects(objects);
      assert.ok(!hit, 'Blocked by ' + hit?.object.name + ' at sample ' + step);
    }
  }
});

test('restarting reproduces lunar hardware and rock placement in bounded batches', t => {
  function layout() {
    const scene = build(t, createLunarTerrain, createLunarHabitat);
    const batches = [];
    let draws = 0;
    const transform = new Matrix4();
    scene.traverse(mesh => {
      if (!mesh.isMesh) return;
      // Count a full material pass before culling, excluding actors and post-processing.
      draws += Array.isArray(mesh.material) ? mesh.geometry.groups.length : 1;
      if (!mesh.isInstancedMesh) return;
      const matrices = mesh.instanceMatrix.array;
      assert.ok(matrices.every(Number.isFinite), mesh.name);
      for (let i = 0; i < mesh.count; i++) {
        mesh.getMatrixAt(i, transform);
        assert.ok(transform.determinant() > 0, mesh.name + ' collapsed or mirrored instance ' + i);
      }
      batches.push([mesh.name, matrices]);
    });
    assert.ok(draws <= 48, 'lunar surface uses ' + draws + ' mesh groups');
    assert.ok(batches.length > 0);
    return batches;
  }
  assert.deepEqual(layout(), layout());
});

test('the twelve radiator vanes go dark in mirrored pairs as each interlock settles', t => {
  const scene = new Scene();
  t.after(() => releaseScene(scene));
  const base = createLunarHabitat(scene);
  const banks = [0, 1, 2].map(i => scene.getObjectByName('Radiator bank ' + i));
  const matrix = new Matrix4();
  for (const mesh of banks) {
    const columns = [];
    for (let i = 0; i < mesh.count; i++) {
      mesh.getMatrixAt(i, matrix);
      columns.push(matrix.elements[12]);
    }
    assert.equal(columns.length, 4 * 6, 'six luminous sections on each of four vanes');
    assert.ok(columns.every(x => columns.includes(-x)), 'paired lamps across the core');
  }
  for (const [phase, count] of [['secure', 0], ['relay', 3], ['witness', 2], ['core', 1],
    ['secure', 0], ['relay', 3]]) {
    base.update(4, phase, true);
    assert.equal(banks.filter(b => b.material.color.r > .5).length, count, phase);
  }
});
