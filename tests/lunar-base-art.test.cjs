'use strict';

const { after, test } = require('node:test');
const assert = require('node:assert/strict');
const { Matrix4, PerspectiveCamera, Raycaster, Scene, Vector3 } = require('three');
const { createLunarHabitat } = require('../game/src/lunar-habitat.js');
const { lunarStops } = require('../game/src/lunar-motion.js');
const { releaseScene } = require('../game/src/world.js');

const scene = new Scene();
const base = createLunarHabitat(scene);
const root = scene.getObjectByName('Lunar data centre');
scene.updateMatrixWorld(true);
after(() => releaseScene(scene));

test('the room roofs leave every radiator lamp clear at landing and extraction', () => {
  const obstacles = ['Cold aisle pressure hulls', 'Cold aisle observation glass']
    .map(name => root.getObjectByName(name));
  const ray = new Raycaster(), pose = new Matrix4(), lamp = new Vector3();
  for (const z of [12, -3.55]) {
    ray.ray.origin.set(0, 1.6, z);
    for (let i = 0; i < 3; i++) {
      const bank = root.getObjectByName('Radiator bank ' + i);
      assert.equal(bank.count, 24);
      for (let j = 0; j < bank.count; j++) {
        bank.getMatrixAt(j, pose);
        lamp.set(0, 0, .5).applyMatrix4(pose).applyMatrix4(bank.matrixWorld);
        ray.ray.direction.subVectors(lamp, ray.ray.origin).normalize();
        ray.far = lamp.distanceTo(ray.ray.origin);
        assert.equal(ray.intersectObjects(obstacles, false).length, 0, bank.name + ' lamp ' + j);
      }
    }
  }
});

test('both ends of each die-cut heading fit the 390 px portrait view', () => {
  const camera = new PerspectiveCamera(89, 390 / 844, .035, 300);
  const pose = new Matrix4(), point = new Vector3();
  for (const stop of Object.values(lunarStops)) {
    camera.position.set(stop.x, 1.6, stop.z);
    camera.rotation.set(stop.pitch, stop.yaw, 0, 'YXZ');
    camera.updateMatrixWorld();
    let strokes = 0;
    for (const mesh of root.children) {
      if (!mesh.isInstancedMesh || mesh.geometry.type !== 'BoxGeometry') continue;
      for (let i = 0; i < mesh.count; i++) {
        mesh.getMatrixAt(i, pose);
        const m = pose.elements;
        // Isolate the nine-millimetre stencil, excluding the header and bolts.
        if (Math.abs(m[12] - stop.fx) > 1.4 || Math.abs(m[13] - 2.055) > .18 ||
            Math.abs(m[14] - (stop.fz - 1.15 + .702)) > .001 || Math.abs(m[10] - .009) > .0001) continue;
        strokes++;
        for (const x of [-.5, .5]) for (const y of [-.5, .5]) {
          point.set(x, y, .5).applyMatrix4(pose).applyMatrix4(mesh.matrixWorld).project(camera);
          assert.ok(Math.abs(point.x) < .95 && Math.abs(point.y) < 1, stop.name);
        }
      }
    }
    assert.ok(strokes > 20, stop.name + ' heading missing');
  }
});

test('the two relay levers and recorder seals change once per commit and reset exactly', () => {
  const batches = root.children.filter(m => m.isInstancedMesh &&
    (m.name === 'Lunar hardware' || m.name === 'relay service lights'));
  const snapshot = () => batches.map(m => m.instanceMatrix.array.slice());
  const initial = snapshot();
  function commit(phase, x) {
    const before = snapshot();
    base.update(1, phase, true);
    const versions = batches.map(m => m.instanceMatrix.version);
    base.update(2, phase, false);
    assert.deepEqual(batches.map(m => m.instanceMatrix.version), versions);
    let parts = 0;
    for (const [index, mesh] of batches.entries()) {
      const prev = before[index], now = mesh.instanceMatrix.array;
      for (let i = 0; i < now.length; i += 16) {
        if (now.subarray(i, i + 16).every((v, j) => v === prev[i + j])) continue;
        assert.ok(Math.abs(now[i + 12] - x) < .7, 'another cabinet moved');
        if (phase === 'core') assert.ok(now[i + 14] < prev[i + 14], 'seal did not retract');
        else assert.ok(now[i + 6] * prev[i + 6] < 0, 'lever did not toggle');
        parts++;
      }
    }
    assert.equal(parts, 4, 'two mechanical parts with their paired indicators');
  }
  commit('witness', lunarStops.relay.fx);
  commit('core', lunarStops.witness.fx);
  base.update(3, 'secure', true);
  base.update(0, 'relay', true);
  assert.deepEqual(snapshot(), initial);
});
