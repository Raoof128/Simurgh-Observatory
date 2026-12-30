const test = require('node:test');
const assert = require('node:assert/strict');
const THREE = require('three');
const { createOptics } = require('../game/src/optics.js');
const { createStationPreparation, releaseScene } = require('../game/src/world.js');

// Hold the first shader poll so the title can change detail before it resumes.
// Real station optics own the targets. The graphics driver and shadows are stubs.
function fixture(t, lowQuality = false) {
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera();
  scene.add(camera, new THREE.Mesh(new THREE.PlaneGeometry()));
  const compiled = [], drawn = [], viewport = new THREE.Vector4(0, 0, 640, 360);
  let pending = true, disposed = false, target = null;
  const renderer = {
    extensions: { has: () => true },
    info: { programs: [{ usedTimes: 1, isReady: () => !pending }] },
    getDrawingBufferSize: out => out.set(640, 360),
    getRenderTarget: () => target,
    setRenderTarget(value) { target = value; },
    getViewport: out => out.copy(viewport),
    setViewport(x, y, w, h) {
      if (x.isVector4) viewport.copy(x);
      else viewport.set(x, y, w, h);
    },
    compile(object) { if (object === scene) compiled.push(target); },
    render() { drawn.push(target); },
  };
  const optics = createOptics(renderer, scene);
  const preparation = createStationPreparation({
    renderer, scene, camera, optics, lowQuality, disposed: () => disposed,
    shadows: { compile() {}, free() {} }, advance() {},
  });
  function dispose() {
    if (disposed) return;
    disposed = true;
    optics.dispose();
    releaseScene(scene);
  }
  t.after(dispose);
  return {
    ...preparation, compiled, drawn, renderer, dispose,
    finishShaders() { pending = false; },
  };
}

test('Low to High keeps the original ready promise pending through the new rehearsal', async t => {
  const world = fixture(t, true);
  const warming = world.ready();
  assert.deepEqual(world.compiled, [null]);
  world.resize(false);
  assert.equal(world.ready(), warming);
  world.finishShaders();
  await warming;
  assert.equal(world.compiled.length, 2);
  assert.ok(world.compiled[1].isWebGLRenderTarget);
  assert.deepEqual(world.drawn, [world.compiled[1]]);
  await world.ready();
  assert.equal(world.compiled.length, 2);
});

test('High to Low to High between shader polls replaces the released HDR target', async t => {
  const world = fixture(t);
  const warming = world.ready();
  const original = world.compiled[0];
  let releases = 0;
  original.addEventListener('dispose', () => releases++);
  world.resize(true);
  world.resize(false);
  world.finishShaders();
  await warming;
  assert.equal(releases, 1);
  assert.equal(world.compiled.length, 2);
  assert.notEqual(world.compiled[1], original);
  assert.deepEqual(world.drawn, [world.compiled[1]]);
  assert.equal(world.renderer.getRenderTarget(), null);
});

test('a change after compilation drops the old mesh batch and warms Low', async t => {
  const world = fixture(t);
  world.finishShaders();
  const warming = world.ready();
  await Promise.resolve(); // The first mesh batch is waiting on its timer.
  world.resize(true);
  await warming;
  assert.equal(world.compiled.length, 2);
  assert.equal(world.compiled[1], null);
  assert.deepEqual(world.drawn, [null]);
});

test('same-detail resizes preserve an in-flight rehearsal', async t => {
  const world = fixture(t);
  const warming = world.ready();
  world.resize(false);
  world.finishShaders();
  await warming;
  assert.equal(world.compiled.length, 1);
  assert.deepEqual(world.drawn, world.compiled);
});

for (const stop of ['cancelPreparation', 'dispose']) {
  test(`${stop} prevents a pending quality change from starting a new rehearsal`, async t => {
    const world = fixture(t);
    const warming = world.ready();
    world.resize(true);
    world[stop]();
    world.finishShaders();
    await warming;
    assert.equal(world.compiled.length, 1);
    assert.deepEqual(world.drawn, []);
  });
}

test('a flight defers a quality retry and deck entry cancels it', async t => {
  const world = fixture(t, true);
  const gate = Promise.withResolvers();
  const warming = world.ready(() => {
    gate.resolve();
    return false;
  });
  world.resize(false);
  world.finishShaders();
  await gate.promise;
  world.cancelPreparation();
  await warming;
  assert.deepEqual(world.compiled, [null]);
  assert.deepEqual(world.drawn, []);
});

test('a real compile error on retry propagates and a later ready can recover', async t => {
  const world = fixture(t, true);
  const warming = world.ready();
  const compile = world.renderer.compile;
  world.renderer.compile = () => { throw new Error('compilation failed'); };
  world.resize(false);
  world.finishShaders();
  await assert.rejects(warming, /compilation failed/);
  assert.equal(world.renderer.getRenderTarget(), null);
  world.renderer.compile = compile;
  await world.ready();
  assert.equal(world.drawn.length, 1);
  assert.ok(world.drawn[0].isWebGLRenderTarget);
});
