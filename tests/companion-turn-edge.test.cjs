const { test } = require('node:test');
const assert = require('node:assert/strict');
const { Group, Vector3 } = require('three');
const { clear, move } = require('../game/src/motion.js');
const { createDeckFollower, framing } = require('../game/src/world.js');

test('Vega rounds the pilot on a turn at spawn and beside either console', () => {
  const start = new Vector3(), path = new Vector3(), offset = new Vector3();
  for (const hz of [30, 60, 120]) for (const aspect of [.46, 1.78]) {
    const frame = framing(aspect, aspect < 1 ? 89 : 61);
    for (const side of [-1, 1]) for (const consoleTurn of [false, true]) {
      const pilot = new Vector3(consoleTurn ? -5.75 * side : 0, 0, consoleTurn ? -1 : 3.35);
      const yaw = Math.PI - (consoleTurn ? side * Math.PI / 4 : 0);
      const root = new Group(), p = root.position;
      p.set(pilot.x + side * frame.offset, 0, pilot.z - frame.lead);
      const follow = createDeckFollower(root);
      for (let i = 0; i < hz * 5; i++) {
        start.copy(p);
        const speed = follow(1 / hz, pilot, i < hz ? 0 : yaw, false, frame);
        assert.ok(clear(start, p));
        path.subVectors(p, start);
        assert.ok(speed <= 4.6 && Math.abs(path.length() * hz - speed) < 1e-8);
        // Check the closest point of each stride, including between frames.
        offset.subVectors(start, pilot);
        const t = -offset.dot(path) / (path.lengthSq() || 1);
        offset.addScaledVector(path, Math.max(0, Math.min(t, 1)));
        assert.ok(offset.length() >= .64 - 1e-9, JSON.stringify({ hz, aspect, side, yaw, i }));
      }
      assert.equal(follow(1 / hz, pilot, yaw, false, frame), 0);
      assert.ok(clear(p, pilot));
      assert.ok((pilot.x - p.x) * Math.sin(yaw) + (pilot.z - p.z) * Math.cos(yaw) > .6);
    }
  }
});

test('Vega yields to a sprint across her path after a quick turn', () => {
  const start = new Vector3(), offset = new Vector3(), path = new Vector3();
  for (const hz of [30, 60, 120]) for (const aspect of [.46, 1.78]) {
    const frame = framing(aspect, aspect < 1 ? 89.5 : 61);
    for (const side of [-1, 1]) for (const strafe of [false, true]) {
      const pilot = new Vector3(0, 0, 3.35);
      const root = new Group(), p = root.position;
      p.set(side * frame.offset, 0, pilot.z - frame.lead);
      const follow = createDeckFollower(root);
      // Run towards the side aisle, or turn away and strafe into Main.
      const yaw = (strafe ? side : -side) * Math.PI / 2;
      for (let i = -hz; i < 3 * hz; i++) {
        start.copy(p);
        offset.subVectors(start, pilot);
        if (i >= 0 && i < hz) move(pilot, strafe ? 0 : side * 4.6 / hz, strafe ? -4.6 / hz : 0);
        const turn = Math.max(0, Math.min(1, 1 + 5 * i / hz));
        const speed = follow(1 / hz, pilot, yaw * turn, false, frame);
        assert.ok(clear(start, p));
        assert.ok(speed <= 4.6 && Math.abs(p.distanceTo(start) * hz - speed) < 1e-8);
        // Both characters move during the frame. Sweep their relative stride.
        path.subVectors(p, pilot).sub(offset);
        const t = -offset.dot(path) / (path.lengthSq() || 1);
        offset.addScaledVector(path, Math.max(0, Math.min(t, 1)));
        assert.ok(offset.length() >= .64 - 1e-9, JSON.stringify({ hz, aspect, side, strafe, i }));
      }
      assert.ok(clear(p, pilot));
      assert.equal(follow(1 / hz, pilot, yaw, false, frame), 0);
    }
  }
});
