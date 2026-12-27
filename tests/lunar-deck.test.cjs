'use strict';

const { after, test } = require('node:test');
const assert = require('node:assert/strict');
const THREE = require('three');
const { createDeckMaterial } = require('../game/src/lunar-deck.js');

const material = createDeckMaterial();
const { map, normalMap, aoMap } = material;
const maps = m => [m.map, m.normalMap, m.aoMap];
function release(m) {
  for (const texture of maps(m)) texture.dispose();
  m.dispose();
}
after(() => release(material));

function texel(texture, x, y) {
  const { data, width } = texture.image;
  const i = (x + y * width) * 4;
  return [...data.subarray(i, i + 3)];
}

test('lunar deck packs aligned UV0 surface data and recreates it on a fresh shift', t => {
  const next = createDeckMaterial();
  t.after(() => release(next));
  assert.ok(material.isMeshStandardMaterial);
  assert.equal(map.colorSpace, THREE.SRGBColorSpace);
  assert.equal(aoMap.colorSpace, THREE.NoColorSpace);
  assert.equal(normalMap.colorSpace, THREE.NoColorSpace);
  assert.equal(material.normalMapType, THREE.TangentSpaceNormalMap);
  assert.equal(aoMap, material.roughnessMap);
  assert.equal(aoMap, material.metalnessMap);
  assert.equal(material.roughness, 1);
  assert.equal(material.metalness, 1);
  for (const [i, texture] of maps(material).entries()) {
    assert.equal(texture.image.width, 512);
    assert.equal(texture.image.height, 512);
    assert.equal(texture.channel, 0);
    assert.deepEqual(texture.repeat.toArray(), [7, 7]);
    assert.equal(texture.wrapS, THREE.RepeatWrapping);
    assert.equal(texture.wrapT, THREE.RepeatWrapping);
    assert.equal(texture.flipY, false);
    assert.equal(texture.generateMipmaps, true);
    assert.equal(texture.minFilter, THREE.LinearMipmapLinearFilter);
    assert.equal(texture.magFilter, THREE.LinearFilter);
    assert.notEqual(texture, maps(next)[i]);
    assert.deepEqual(texture.image.data, maps(next)[i].image.data);
  }
});

test('normal slopes face into the joints at both wrap edges and at internal seams', () => {
  for (const [start, end] of [[0, 511], [256, 255]]) {
    for (const texture of maps(material)) {
      assert.deepEqual(texel(texture, start, 70), texel(texture, end, 70));
      assert.deepEqual(texel(texture, 70, start), texel(texture, 70, end));
    }
    assert.ok(texel(normalMap, start + 2, 70)[0] < 80);
    assert.ok(texel(normalMap, end - 2, 70)[0] > 175);
    assert.ok(texel(normalMap, 70, start + 2)[1] < 80);
    assert.ok(texel(normalMap, 70, end - 2)[1] > 175);
  }
});

test('a chipped lip, slotted bolt and vent each expose satin metal beside an occluded recess', () => {
  const [open, matte, metal] = texel(aoMap, 72, 72);
  assert.equal(open, 255);
  assert.ok(matte > 135 && matte < 230);
  assert.equal(metal, 0);
  for (const [rim, recess] of [
    [[2, 70], [0, 70]],
    [[13, 15], [15, 15]],
    [[288, 71], [288, 67]],
  ]) {
    const [lit, smooth, bare] = texel(aoMap, ...rim);
    const [dark, rough, coated] = texel(aoMap, ...recess);
    assert.ok(lit > 210 && dark < 110);
    assert.ok(smooth < matte && rough > smooth);
    assert.equal(bare, 255);
    assert.equal(coated, 0);
    assert.ok(texel(map, ...rim)[0] > texel(map, ...recess)[0] + 90);
  }
});
