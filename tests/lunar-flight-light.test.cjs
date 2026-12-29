'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const THREE = require('three');
const { createReplay } = require('../game/src/replay.js');
const { lunarSunDirection } = require('../game/src/lunar-light.js');

// Exercise the real flight scene and its lifecycle without a WebGL context.
function flight(t, low, enabled = true) {
  const pen = new Proxy(() => {}, { get: () => pen, apply: () => pen });
  class Element extends EventTarget {
    dataset = {};
    style = { setProperty() {} };
    classList = { add() {}, remove() {}, toggle() {} };
    getContext() { return pen; }
    append() {}
    replaceChildren() {}
    focus() {}
    setAttribute() {}
  }
  const root = new Element();
  const buttons = [];
  const globals = {
    window: Object.assign(new EventTarget(), { innerWidth: 1280, innerHeight: 720 }),
    document: Object.assign(new EventTarget(), {
      getElementById: () => root,
      createElement(tag) {
        const node = new Element();
        if (tag === 'button') buttons.push(node);
        return node;
      },
    }),
    matchMedia: () => ({ matches: false }),
  };
  for (const [name, value] of Object.entries(globals)) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, { value, configurable: true });
    t.after(() => {
      if (previous) Object.defineProperty(globalThis, name, previous);
      else delete globalThis[name];
    });
  }
  const renderer = {
    info: { programs: [] },
    shadowMap: { enabled, type: THREE.PCFSoftShadowMap },
    compile(scene) { this.scene = scene; this.compileFilter = this.shadowMap.type; },
    render() { this.renderFilter = this.shadowMap.type; },
  };
  const environment = new THREE.Texture();
  const audio = { mode() {}, stop() {}, flight() {}, cue() {} };
  const replay = createReplay(renderer, environment, audio, () => {}, () => false, 'moon', low);
  t.after(() => replay.dispose());
  const click = name => buttons.find(b => b.dataset.flight === name).dispatchEvent(new Event('click'));
  return { replay, renderer, environment, root, click };
}

for (const [detail, low, enabled] of [
  ['High', false, true], ['Low', true, true], ['High without renderer shadows', false, false],
]) {
  test('lunar approach casts and releases only its own shadows on ' + detail, async t => {
    const { replay, renderer, environment, root, click } = flight(t, low, enabled);
    const casts = !low && enabled;
    const previous = { ...renderer.shadowMap };
    const filter = casts ? THREE.PCFShadowMap : previous.type;
    await replay.ready();
    assert.equal(renderer.compileFilter, filter);
    assert.deepEqual(renderer.shadowMap, previous);
    const { scene } = renderer;
    const sun = scene.getObjectByProperty('isDirectionalLight', true);
    const ground = scene.getObjectByName('Crater field and massif');
    const vault = scene.getObjectByName('Vault cladding and conduits');
    assert.equal(scene.environment, environment);
    assert.equal(sun.castShadow, casts);
    assert.equal(ground.receiveShadow, casts);
    assert.equal(ground.castShadow, false);
    // Neither the pilot nor the illuminated guidance strips belong in the sun pass.
    const solids = new Set([vault, scene.getObjectByName('Impact ejecta'),
      scene.getObjectByName('Capture collar'), scene.getObjectByName('Pressure vessels')]);
    assert.ok(!solids.has(undefined));
    scene.traverse(object => {
      if (!object.isMesh || object === ground) return;
      assert.equal(object.castShadow, casts && solids.has(object), object.name);
      assert.equal(object.receiveShadow, casts && solids.has(object), object.name);
    });

    const owned = [ground.geometry, ground.material.map, vault, vault.material, vault.material.normalMap];
    const { shadow } = sun;
    if (casts) {
      assert.equal(shadow.autoUpdate, false);
      assert.equal(shadow.needsUpdate, true);
      const direction = sun.position.clone().sub(sun.target.position).normalize();
      assert.ok(direction.distanceTo(lunarSunDirection) < 1e-6);
      scene.updateMatrixWorld(true);
      shadow.updateMatrices(sun);
      for (const point of [[0, 0, 0], [0, -6.4, 40], [0, 11, -13]]) {
        assert.ok(shadow.getFrustum().containsPoint(new THREE.Vector3(...point)), point.join(','));
      }
      // Simulate Three allocating and consuming the cached map on its first draw.
      shadow.map = new THREE.WebGLRenderTarget(shadow.mapSize.x, shadow.mapSize.y);
      shadow.needsUpdate = false;
      owned.push(shadow.map);
    }
    const releases = new Map();
    for (const item of [...owned, environment]) {
      releases.set(item, 0);
      item.addEventListener('dispose', () => releases.set(item, releases.get(item) + 1));
    }
    replay.start();
    click('assist');
    replay.frame(.1, .1);
    assert.equal(root.dataset.phase, 'flying');
    assert.equal(renderer.renderFilter, filter);
    assert.deepEqual(renderer.shadowMap, previous);
    click('pause');
    replay.resize();
    renderer.renderFilter = undefined;
    replay.frame(.2, .1);
    assert.equal(root.dataset.phase, 'paused');
    assert.equal(renderer.renderFilter, filter);
    assert.deepEqual(renderer.shadowMap, previous);
    assert.equal(shadow.needsUpdate, false);
    if (!casts) assert.equal(shadow.map, null);
    replay.dispose();
    replay.dispose();
    for (const item of owned) assert.equal(releases.get(item), 1, item.name || item.type);
    assert.equal(releases.get(environment), 0);
    assert.equal(scene.environment, null);
    assert.equal(scene.children.length, 0);
    assert.deepEqual(renderer.shadowMap, previous);
  });
}

test('lunar flight restores the current station filter even if compilation or drawing fails', async t => {
  const { replay, renderer } = flight(t, false);
  const { compile } = renderer;
  renderer.compile = function (scene) {
    compile.call(this, scene);
    throw new Error('compile interrupted');
  };
  await assert.rejects(replay.ready(), /compile interrupted/);
  assert.equal(renderer.compileFilter, THREE.PCFShadowMap);
  assert.equal(renderer.shadowMap.type, THREE.PCFSoftShadowMap);
  renderer.compile = compile;
  await replay.ready();
  replay.start();
  // Other scenes can change the renderer between preparation and the first frame.
  renderer.shadowMap.type = THREE.BasicShadowMap;
  renderer.render = function () {
    this.renderFilter = this.shadowMap.type;
    throw new Error('draw interrupted');
  };
  assert.throws(() => replay.frame(0, 0), /draw interrupted/);
  assert.equal(renderer.renderFilter, THREE.PCFShadowMap);
  assert.deepEqual(renderer.shadowMap, { enabled: true, type: THREE.BasicShadowMap });
});
