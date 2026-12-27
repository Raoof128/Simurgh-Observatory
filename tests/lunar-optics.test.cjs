'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const THREE = require('three');
const { createLunarLight, lunarSun } = require('../game/src/lunar-light.js');
const { createLunarOptics } = require('../game/src/lunar-optics.js');

function device(floating = true) {
  // Start inside a borrowed target. A failed draw must not strand the
  // station's next frame inside a lunar texture.
  const borrowed = {};
  return {
    extensions: { has: name => floating && name === 'EXT_color_buffer_float' },
    getContext: () => ({ getInternalformatParameter: () => new Int32Array([8, 4, 2]) }),
    borrowed, target: borrowed, calls: [], width: 1280, height: 720,
    getDrawingBufferSize(out) { return out.set(this.width, this.height); },
    getRenderTarget() { return this.target; },
    setRenderTarget(target) { this.target = target; },
    render() { this.calls.push(this.target); },
  };
}

test('Low and unsupported HDR render directly into the original target', () => {
  for (const low of [true, false]) {
    const renderer = device(low);
    const optics = createLunarOptics(renderer);
    optics.quality(low);
    optics.draw({}, {});
    assert.deepEqual(renderer.calls, [renderer.borrowed]);
    optics.dispose();
  }
});

test('HDR reuses three targets, resizes for portrait and releases once on Low', () => {
  const renderer = device();
  const optics = createLunarOptics(renderer);
  optics.quality(false);
  optics.draw({}, {});
  const [main, bright, blurred] = renderer.calls;
  const sequence = [main, bright, blurred, bright, renderer.borrowed];
  assert.deepEqual(renderer.calls, sequence);
  assert.equal(main.texture.type, THREE.HalfFloatType);
  assert.equal(main.samples, 2);
  assert.ok(main.depthBuffer && !bright.depthBuffer && !blurred.depthBuffer);
  assert.equal(bright.width, 320);
  assert.equal(blurred.height, 180);
  renderer.width = 391;
  renderer.height = 845;
  renderer.calls.length = 0;
  optics.quality(false);
  optics.draw({}, {});
  sequence.forEach((target, i) => assert.equal(renderer.calls[i], target));
  assert.deepEqual([main.width, main.height], [391, 845]);
  const freed = [];
  for (const t of [bright, blurred]) assert.deepEqual([t.width, t.height], [98, 212]);
  for (const t of [main, bright, blurred]) t.addEventListener('dispose', () => freed.push(t));
  optics.quality(true);
  optics.dispose();
  assert.deepEqual(freed, [main, bright, blurred]);
});

test('a failed bloom pass returns the renderer to the caller', () => {
  const renderer = device();
  const optics = createLunarOptics(renderer);
  optics.quality(false);
  renderer.render = () => { throw new Error('Interrupted draw'); };
  assert.throws(() => optics.draw({}, {}), /Interrupted draw/);
  assert.equal(renderer.target, renderer.borrowed);
  optics.dispose();
});

test('incompatible colour and depth sample counts fall back to single-sample HDR', () => {
  const renderer = device();
  renderer.getContext = () => ({
    RGBA16F: 1, DEPTH_COMPONENT24: 2,
    getInternalformatParameter: (_, format) => new Int32Array([format === 1 ? 2 : 4]),
  });
  const optics = createLunarOptics(renderer);
  optics.quality(false);
  optics.draw({}, {});
  assert.equal(renderer.calls[0].samples, 0);
  assert.equal(renderer.calls.length, 5);
  optics.dispose();
});

test('Low frees the lunar shadow target once and High can allocate it again', () => {
  const scene = new THREE.Scene();
  const lighting = createLunarLight(scene);
  const sun = scene.children.find(node => node.isDirectionalLight);
  const { shadow } = sun;
  const released = [];
  // WebGLShadowMap allocates a fresh target on the first High draw with a null map.
  function highDraw() {
    lighting.quality(false);
    assert.ok(sun.castShadow);
    assert.equal(shadow.map, null);
    const target = new THREE.WebGLRenderTarget(shadow.mapSize.x, shadow.mapSize.y);
    target.addEventListener('dispose', () => released.push(target));
    shadow.map = target;
    return target;
  }
  const first = highDraw();
  lighting.quality(false);
  assert.equal(shadow.map, first);
  assert.equal(released.length, 0);
  lighting.quality(true);
  assert.equal(released.length, 1);
  assert.equal(shadow.map, null);
  lighting.quality(true);
  assert.equal(released.length, 1);
  const second = highDraw();
  shadow.dispose();
  assert.deepEqual(released, [first, second]);
});

test('the active strip follows the route and both detail levels lose power at shutdown', () => {
  const scene = new THREE.Scene();
  const lighting = createLunarLight(scene);
  const sun = scene.children.find(node => node.isDirectionalLight);
  const point = scene.children.find(node => node.isPointLight);
  const spill = scene.getObjectByName('Vesper optical spill');
  const strip = scene.getObjectByName('Active console strip');
  assert.ok(sun.position.equals(lunarSun().position));
  for (const low of [false, true]) {
    lighting.quality(low);
    assert.equal(sun.castShadow, !low);
    assert.equal(point.visible, low);
    assert.equal(spill.visible, !low);
    assert.equal(strip.visible, !low);
    for (const [phase, x] of [['relay', -8], ['witness', 8], ['core', 0]]) {
      lighting.update(phase, 1, 1);
      assert.equal(strip.position.x, x);
      assert.ok(spill.intensity > 0 && strip.intensity > 0 && point.intensity > 0);
    }
    const initial = spill.intensity;
    lighting.update('secure', .5, 1);
    assert.equal(spill.intensity, initial / 2);
    assert.equal(strip.intensity, 0);
    lighting.update('secure', 0, 1);
    assert.equal(spill.intensity + point.intensity, 0);
  }
});
