'use strict';

const { after, test } = require('node:test');
const assert = require('node:assert/strict');
const THREE = require('three');
const { createLunarHabitat } = require('../game/src/lunar-habitat.js');
const { createLunarContact } = require('../game/src/lunar-contact.js');
const { releaseScene } = require('../game/src/world.js');

const scene = new THREE.Scene();
createLunarHabitat(scene);
const root = scene.getObjectByName('Lunar data centre');
const deck = root.getObjectByName('Dust-scored service deck');
const { material } = deck;
const field = material.contactMap;
after(() => {
  let releases = 0;
  field.addEventListener('dispose', () => releases++);
  releaseScene(scene);
  assert.equal(releases, 1);
});

function visibility(x, z) {
  const { data, width, height } = field.image;
  const col = Math.floor((.5 + x / 28.4) * width);
  const row = Math.floor((.5 - (z - 1.5) / 29.4) * height);
  return data[row * width + col];
}

test('service plinths and feet produce local, soft occlusion with open routes between them', () => {
  for (const [x, z] of [[-8, 2], [8, 2], [0, -9]]) {
    const [near, mid, far, clear] = [.04, .16, .45, 1.25].map(d => visibility(x, z + 1.06 + d));
    assert.ok(near < mid && mid < far && far < clear);
    assert.equal(clear, 255);
    for (const side of [-1, 1]) {
      const edge = x + side * 1.7;
      assert.ok(visibility(edge, z - .58) < visibility(edge, z + .58));
    }
  }
  for (const z of [-6, 0, 2, 10]) assert.equal(visibility(0, z), 255);
  assert.ok(field.image.data.every(value => value >= 96));
});

test('rail posts shade the curb locally on all four sides', () => {
  for (const x of [-13.99, 13.99]) {
    assert.ok(visibility(x, 1.5) < visibility(x, 2.5));
    assert.ok(visibility(x, 2.5) < 255);
    assert.equal(visibility(x * .95, 2.5), 255);
  }
  for (const z of [-12.98, 15.98]) {
    assert.ok(visibility(0, z) < visibility(1, z));
    assert.ok(visibility(1, z) < 255);
  }
});

test('one untiled scalar field modulates only indirect light after the packed deck AO', () => {
  assert.ok(createLunarContact(root) === field);
  assert.equal(field.format, THREE.RedFormat);
  assert.equal(field.colorSpace, THREE.NoColorSpace);
  assert.equal(field.image.data.byteLength, 512 * 512);
  assert.ok(field.generateMipmaps);
  assert.equal(field.minFilter, THREE.LinearMipmapLinearFilter);
  assert.deepEqual(field.repeat.toArray(), [1, 1]);
  assert.ok(material.aoMap && material.aoMap === material.roughnessMap);
  assert.ok('USE_UV' in material.defines);
  const shader = { fragmentShader: THREE.ShaderLib.standard.fragmentShader, uniforms: {} };
  material.onBeforeCompile(shader);
  assert.ok(shader.uniforms.lunarContactMap.value === field);
  assert.match(shader.fragmentShader, /#include <aomap_fragment>\s+float lunarVisibility = texture2D\( lunarContactMap, vUv \)\.r;/);
  assert.match(shader.fragmentShader, /reflectedLight\.indirectDiffuse \*= lunarVisibility;/);
  assert.match(shader.fragmentShader, /reflectedLight\.indirectSpecular \*= lunarVisibility;/);
  assert.doesNotMatch(shader.fragmentShader, /reflectedLight\.direct\w+ \*= lunarVisibility/);
});
