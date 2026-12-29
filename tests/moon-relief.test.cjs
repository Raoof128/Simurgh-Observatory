'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const THREE = require('three');
const { moonRelief, moonBeacon } = require('../game/src/moon-window.js');
const { size, surface } = require('../game/src/near-side.js');

test('the near side preserves the dark northern seas and a sunlit western limb', t => {
  const map = moonRelief();
  t.after(() => map.dispose());
  const { width, height, data } = map.image;
  assert.equal(width, size);
  assert.equal(width, height);
  assert.equal(data.length, size * size * 4);
  assert.equal(map.minFilter, THREE.LinearMipmapLinearFilter);
  assert.ok(map.generateMipmaps);
  // The padded disc is packed south to north. Catch a flipped grid or a
  // corrupt row without pinning the artistic contrast to a checksum.
  const pairs = Buffer.from(surface, 'base64');
  let filled = 0;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i]) filled++;
  }
  assert.equal(filled * 2, pairs.length);
  function site(latitude, longitude) {
    const phi = THREE.MathUtils.degToRad(latitude);
    const lambda = THREE.MathUtils.degToRad(longitude);
    const x = Math.floor(width * .5 * (1 + Math.cos(phi) * Math.sin(lambda)));
    const y = Math.floor(height * .5 * (1 + Math.sin(phi)));
    return data.subarray((y * width + x) * 4, (y * width + x + 1) * 4);
  }
  const highlands = site(-40, 12)[0];
  assert.ok(highlands > site(28, -15)[0] + 35); // Mare Imbrium
  assert.ok(highlands > site(8, 31)[0] + 35); // Mare Tranquillitatis
  assert.ok(site(9, -20)[0] > site(28, -15)[0] + 35); // Copernicus
  assert.ok(site(0, -50)[3] > 60);
  assert.equal(site(0, 50)[3], 0);
});

test('flight and station release their own views and can rebuild the disc after leaving', () => {
  const a = moonRelief(), b = moonRelief();
  assert.notEqual(a, b);
  assert.equal(a.source, b.source);
  a.dispose();
  a.dispose();
  const c = moonRelief();
  assert.equal(c.source, b.source);
  b.dispose();
  c.dispose();
  const d = moonRelief();
  assert.notEqual(d.source, a.source);
  d.dispose();
  assert.equal(moonBeacon(Infinity), 1);
  assert.equal(moonBeacon(4, true), 1);
  assert.ok(moonBeacon(2) < moonBeacon(0));
});
