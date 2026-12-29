'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { Box3, Group, Matrix4, Ray, Raycaster, Scene, Vector3 } = require('three');
const { earthDirection, lunarSunDirection } = require('../game/src/lunar-light.js');
const { createLunarHabitat } = require('../game/src/lunar-habitat.js');
const { createLunarInteriors } = require('../game/src/lunar-interiors.js');
const { releaseScene } = require('../game/src/world.js');

function makeGalleries() {
  const root = new Group();
  const controls = createLunarInteriors(root);
  root.updateMatrixWorld(true);
  const panes = root.getObjectByName('Cold aisle observation glass');
  const hull = root.getObjectByName('Cold aisle pressure hulls');
  return { root, controls, panes, hull, uniforms: panes.material.uniforms };
}

test('eight observation bays face the deck and leave the sun and Earth unobstructed', () => {
  const { root, panes, hull } = makeGalleries();
  assert.equal(root.children.length, 2);
  assert.ok(hull.castShadow && hull.receiveShadow);
  assert.equal(panes.count, 8);
  assert.equal(panes.geometry.attributes.bay.count, panes.count);
  const pose = new Matrix4();
  for (let i = 0; i < panes.count; i++) {
    panes.getMatrixAt(i, pose);
    const centre = new Vector3().setFromMatrixPosition(pose);
    const normal = new Vector3(0, 0, 1).transformDirection(pose);
    assert.ok(centre.y > 5.5);
    assert.ok(Math.abs(centre.x) > 14 || centre.z < -13);
    assert.ok(centre.dot(normal) < 0, 'pane faces in toward the pilot');
    const eye = centre.clone().addScaledVector(normal, 5);
    const hits = new Raycaster(eye, normal.negate()).intersectObjects(root.children);
    assert.equal(hits[0].object, panes, 'glass is in front of its pressure vessel');
    assert.equal(hits[0].instanceId, i);
  }
  const start = new Vector3(0, 1.6, 12);
  for (const dir of [lunarSunDirection.clone(), earthDirection.clone(), new Vector3(.31, .421, -1)]) {
    const view = new Raycaster(start, dir.normalize());
    assert.equal(view.intersectObjects(root.children).length, 0);
  }
});

test('rigid bay transforms preserve parallax and finite wall hits at oblique angles', () => {
  const { panes, uniforms } = makeGalleries();
  const bounds = uniforms.limits.value;
  // Move the near wall behind the pane. A ray originating on a Box3 boundary
  // otherwise reports the entry point at t=0 instead of the visible exit.
  const room = new Box3(new Vector3(-bounds.x, -bounds.y, -.01), bounds);
  const pose = new Matrix4();
  for (let i = 0; i < panes.count; i++) {
    panes.getMatrixAt(i, pose);
    const pane = new Vector3().setFromMatrixPosition(pose);
    // Project rays passing through the same point on the glass, with the
    // observer displaced sideways or below it. Compare with Three's slab hit.
    for (const eye of [[0, 0, 5], [1, 0, 5], [7, 0, 2], [0, -6, 2]]) {
      const camera = new Vector3(...eye).applyMatrix4(pose);
      const dir = pane.clone().sub(camera).transformDirection(pose.clone().transpose());
      dir.z = -dir.z;
      const hit = new Ray(new Vector3(), dir).intersectBox(room, new Vector3());
      assert.ok(hit && hit.z > 0);
      const t = Math.min(...bounds.toArray().map((limit, j) =>
        limit / Math.max(Math.abs(dir.getComponent(j)), .00001)));
      assert.ok(hit.distanceTo(dir.multiplyScalar(t)) < 1e-5);
      if (eye[0] === 1) assert.ok(Math.abs(hit.x + .2 * bounds.z) < 1e-5);
      if (eye[0] === 7) assert.ok(Math.abs(hit.x + bounds.x) < 1e-5);
      if (eye[1] < 0) assert.ok(Math.abs(hit.y - bounds.y) < 1e-5);
    }
  }
});

test('data lights fade with the battery and reduced motion cannot revive a dead circuit', () => {
  const { controls, uniforms } = makeGalleries();
  controls.update(9, 'core', true);
  assert.equal(uniforms.clockTime.value, 0);
  assert.equal(uniforms.power.value, 1);
  controls.update(10, 'secure');
  assert.equal(uniforms.power.value, 1);
  controls.update(10.75, 'secure');
  assert.ok(uniforms.power.value > 0 && uniforms.power.value < 1);
  controls.update(11.5, 'secure');
  assert.equal(uniforms.power.value, 0);
  controls.update(0, 'relay');
  assert.equal(uniforms.power.value, 1);
  controls.update(1, 'secure', true);
  controls.update(1.01, 'secure', false);
  assert.equal(uniforms.power.value, 0);
});

test('observation bays start dark on re-entry and fade only on a live shutdown', t => {
  const scene = new Scene();
  t.after(() => releaseScene(scene));
  const habitat = createLunarHabitat(scene);
  const { power } = scene.getObjectByName('Cold aisle observation glass').material.uniforms;
  function sample(time, phase) {
    const emission = habitat.update(time, phase, false);
    assert.equal(power.value, emission.power);
    return power.value;
  }

  assert.equal(sample(2, 'secure'), 0);
  assert.equal(sample(2.7, 'secure'), 0);
  assert.equal(sample(3, 'core'), 1);
  assert.equal(sample(4, 'secure'), 1);
  const fading = sample(4.7, 'secure');
  assert.ok(fading > 0 && fading < 1);
  assert.equal(sample(5.5, 'secure'), 0);
});
