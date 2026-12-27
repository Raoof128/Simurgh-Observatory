'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { Box3, Matrix4, PCFShadowMap, PCFSoftShadowMap, Raycaster, Texture, Vector3 } = require('three');
const { createLunarWorld } = require('../game/src/lunar-world.js');
const { lunarStops, nearOnMoon } = require('../game/src/lunar-motion.js');

function deck(t, width, height) {
  const environment = new Texture();
  const renderer = {
    shadowMap: { enabled: false, type: PCFSoftShadowMap },
    setDrawingBufferSize() {},
    render(scene, camera) {
      // Keep the real view and projection matrices without opening a GPU context.
      scene.updateMatrixWorld(true);
      this.scene = scene;
      this.camera = camera;
    },
  };
  const previous = globalThis.window;
  globalThis.window = { innerWidth: width, innerHeight: height, devicePixelRatio: 1 };
  try {
    const world = createLunarWorld(renderer, environment, width < 900);
    t.after(() => world.dispose());
    return { world, renderer, environment };
  } finally {
    if (previous === undefined) delete globalThis.window;
    else globalThis.window = previous;
  }
}

function inFrame(world, object) {
  // The drawer tips as it slides out. Its centre alone can stay on screen
  // while the handle slips below the frame.
  const { min, max } = new Box3().setFromObject(object);
  const point = new Vector3();
  for (const x of [min.x, max.x]) {
    for (const y of [min.y, max.y]) {
      for (const z of [min.z, max.z]) {
        const visible = world.project(x, y, z, point);
        assert.ok(visible, object.name + ' clipped at ' + point.toArray());
      }
    }
  }
}

for (const [width, height] of [[1280, 720], [390, 844]]) {
  test('battery extraction frames the iris and pack then restores the pilot at ' + width + '×' + height, t => {
    const { world, renderer } = deck(t, width, height);
    const player = Object.freeze({ x: .94, z: lunarStops.core.z });
    const yaw = .47, pitch = -.62;
    assert.equal(nearOnMoon(player, yaw), 'core');
    world.resetVega(player, yaw);
    world.render(0, .05, player, yaw, pitch, 2, 'core', false);
    const { scene, camera } = renderer;
    const view = camera.matrixWorld.clone();
    const iris = scene.getObjectByName('Vesper lens');
    const pack = scene.getObjectByName('Vesper removable battery');
    const vega = scene.getObjectByName('Vega');
    const hands = scene.getObjectByName('Pilot gloves');
    const seated = pack.position.clone();
    assert.ok(vega.visible && hands.visible);
    for (const time of [.05, .38, .77, 1.55]) {
      world.render(time, .05, player, yaw, pitch, 0, 'secure', false, true);
      inFrame(world, iris);
      inFrame(world, pack);
      assert.equal(vega.visible, false);
      assert.equal(hands.visible, false);
    }
    assert.ok(pack.position.z > seated.z && pack.position.y < seated.y);
    world.render(2, .05, player, yaw, pitch, 2, 'secure', false);
    assert.ok(camera.matrixWorld.equals(view));
    assert.ok(vega.visible && hands.visible);
  });
}

test('all eight mast feet and four antenna legs reach the actual crater surface', t => {
  const { world, renderer } = deck(t, 1280, 720);
  world.render(0, 0, lunarStops.relay, 0, 0, 0, 'relay', true);
  const { scene } = renderer;
  const ground = scene.getObjectByName('Ejecta plain and crater rim');
  const habitat = scene.getObjectByName('Lunar data centre');
  const feet = new Map();
  const matrix = new Matrix4();
  const ray = new Raycaster();
  ray.ray.direction.set(0, -1, 0);
  const key = (x, z) => Math.round(100 * x) + ',' + Math.round(100 * z);
  for (const mesh of habitat.children) {
    if (!mesh.isInstancedMesh || mesh.geometry.type !== 'CylinderGeometry') continue;
    for (let i = 0; i < mesh.count; i++) {
      mesh.getMatrixAt(i, matrix);
      const foot = new Vector3(0, -.5, 0).applyMatrix4(matrix).applyMatrix4(mesh.matrixWorld);
      const id = key(foot.x, foot.z);
      if (!feet.has(id) || feet.get(id).y > foot.y) feet.set(id, foot);
    }
  }
  function check(x, z) {
    const foot = feet.get(key(x, z));
    assert.ok(foot, 'Missing support at ' + key(x, z));
    ray.ray.origin.set(x, 22, z);
    const [hit] = ray.intersectObject(ground, false);
    assert.ok(hit && foot.y <= hit.point.y, 'Floating support at ' + key(x, z));
  }
  for (const side of [-1, 1]) {
    for (const [x, z] of [[-12, -23], [-14, -24], [21, -18], [8, 24]]) check(x + side * .6, z);
    check(6 * side, -20);
    check(2.7 * side, -20);
  }
});

test('restarting releases lunar resources once and leaves the station environment intact', t => {
  const { world, renderer, environment } = deck(t, 1280, 720);
  world.render(0, 0, lunarStops.core, 0, 0, 0, 'core', false);
  const { scene } = renderer;
  const iris = scene.getObjectByName('Vesper lens');
  const shutters = scene.getObjectByName('Vesper aperture');
  const skin = scene.getObjectByName('Dust-scored service deck').material.map;
  const atlas = scene.getObjectByName('Earth over the lunar horizon').material.uniforms.atlas.value;
  assert.equal(scene.environment, environment);
  assert.equal(renderer.shadowMap.enabled, true);
  assert.equal(renderer.shadowMap.type, PCFShadowMap);
  const owned = [iris.geometry, iris.material, shutters, skin, atlas];
  const releases = new Map();
  for (const item of [...owned, environment]) {
    releases.set(item, 0);
    item.addEventListener('dispose', () => releases.set(item, releases.get(item) + 1));
  }
  world.dispose();
  world.dispose();
  for (const item of owned) assert.equal(releases.get(item), 1, item.name || item.type);
  assert.equal(releases.get(environment), 0);
  assert.equal(renderer.shadowMap.enabled, false);
  assert.equal(renderer.shadowMap.type, PCFSoftShadowMap);
  assert.equal(scene.environment, null);
  assert.equal(scene.children.length, 0);
});
