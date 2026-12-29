'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { Vector3 } = require('three');
const { keyBezel } = require('../game/src/key-bezel.js');

test('the repeated brass sectors meet at every seam and clear the star and diffuser', () => {
  const geometry = keyBezel(1);
  try {
    const { position, normal } = geometry.attributes;
    const { array } = geometry.index;
    const edges = new Map(), points = [];
    // A hard edge splits normals. Positions must still match bit for bit.
    for (let i = 0; i < position.count; i++) {
      const point = new Vector3().fromBufferAttribute(position, i);
      assert.ok(Math.abs(new Vector3().fromBufferAttribute(normal, i).length() - 1) < 1e-5);
      assert.ok(point.z >= .01499 && point.z <= .03401);
      const radius = Math.hypot(point.x, point.y);
      assert.ok(radius > .053 && radius < .077);
      points.push(point.toArray().join(','));
    }
    for (let i = 0; i < array.length; i += 3) {
      for (let j = 0; j < 3; j++) {
        const a = points[array[i + j]], b = points[array[i + (j + 1) % 3]];
        assert.notEqual(a, b);
        const edge = a + '/' + b;
        assert.ok(!edges.has(edge), 'duplicate edge ' + edge);
        edges.set(edge, b + '/' + a);
      }
    }
    assert.equal(array.length, 12 * 90 * 3);
    for (const reverse of edges.values()) assert.ok(edges.has(reverse), 'open seam at ' + reverse);
  } finally {
    geometry.dispose();
  }
});

test('the enamel compass clears every raised point and closes at the hub', t => {
  const { Mesh, Raycaster } = require('three');
  const { compassSeat } = require('../game/src/key-bezel.js');
  const mesh = new Mesh(compassSeat());
  t.after(() => { mesh.geometry.dispose(); mesh.material.dispose(); });
  const { position, normal } = mesh.geometry.attributes;
  const edges = new Map(), ring = [];
  for (let i = 0; i < position.count; i++) {
    const p = new Vector3().fromBufferAttribute(position, i);
    assert.ok(Math.hypot(p.x, p.y) <= 28.601);
    assert.ok(p.z >= 8 && p.z <= 12.36);
    assert.ok(Math.abs(new Vector3().fromBufferAttribute(normal, i).length() - 1) < 1e-5);
    ring.push(p.toArray().join(','));
  }
  const order = mesh.geometry.index.array;
  for (let i = 0; i < order.length; i += 3) {
    for (let j = 0; j < 3; j++) {
      const a = ring[order[i + j]], b = ring[order[i + (j + 1) % 3]];
      assert.notEqual(a, b);
      assert.ok(!edges.has(a + '/' + b));
      edges.set(a + '/' + b, b + '/' + a);
    }
  }
  for (const reverse of edges.values()) assert.ok(edges.has(reverse));
  // At the brass facets the front of the enamel must always be recessed.
  const ray = new Raycaster(new Vector3(), new Vector3(0, 0, -1));
  for (let n = 0; n < 8; n++) {
    const a = n * Math.PI / 4, r = n % 2 ? 15.5 : 25;
    for (const side of [-1, 1]) {
      const b = a + side * Math.PI / 8;
      for (let i = 0; i <= 16; i++) {
        const u = i / 16, v = 1 - u;
        const x = u * r * Math.cos(a) + v * 6.25 * Math.cos(b);
        const y = u * r * Math.sin(a) + v * 6.25 * Math.sin(b);
        ray.ray.origin.set(x, y, 10.65);
        const [contact] = ray.intersectObject(mesh);
        assert.ok(contact && contact.distance > .25, 'clearance at ' + [n, side, i]);
      }
    }
  }
});
