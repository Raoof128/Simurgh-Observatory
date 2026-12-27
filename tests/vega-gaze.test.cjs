const { test } = require('node:test');
const assert = require('node:assert/strict');
const { Group, Vector3 } = require('three');
const { createVega } = require('../game/src/vega.js');

const up = new Vector3(0, 1, 0);

function companion(yaw) {
  const { root, animate } = createVega(new Group());
  root.position.set(-2.3, 0, 1.7);
  root.rotation.y = yaw;
  const head = root.getObjectByName('Gimbal');
  const viewer = new Vector3();

  function step(frame, fps, side, speed, talking, looking, explicit = false) {
    root.position.x += Math.sin(yaw) * speed / fps;
    root.position.z += Math.cos(yaw) * speed / fps;
    viewer.set(side, 1.6, -.03).applyAxisAngle(up, yaw).add(root.position);
    const target = { x: viewer.x, y: viewer.y, z: viewer.z, looking };
    if (!explicit) root.userData.pilot = target;
    animate(frame / fps, 1 / fps, speed, talking, undefined, explicit ? target : undefined);
    assert.equal(root.rotation.y, yaw, 'only the follower should steer the feet');
    // Aim from the eyes, not the lower neck pivot. Both visor rigs face +Z.
    const eyes = head.localToWorld(new Vector3(0, .166, .215));
    return head.getWorldDirection(new Vector3()).dot(viewer.sub(eyes).normalize());
  }

  return { root, head, animate, step };
}

test('Vega meets a glance on either side while standing, walking and speaking on the run', () => {
  for (const fps of [30, 60]) {
    const { step } = companion(2.9);
    for (const speed of [0, 1.8, 4.6]) {
      for (const side of [-1.12, 1.12]) {
        for (let i = 0; i < 2 * fps; i++) {
          const alignment = step(i, fps, side, speed, speed > 0, true);
          if (i >= fps * .75) assert.ok(alignment > .98, { fps, speed, side, alignment });
        }
      }
    }
  }
});

test('attention turns smoothly at both frame rates and releases when the pilot looks away', () => {
  const sample = fps => {
    const { head, step } = companion(-1.7);
    let lead;
    for (let i = 0; i < 2 * fps; i++) {
      const before = head.rotation.y;
      const alignment = step(i, fps, .92, 0, false, i < fps);
      assert.ok(Math.abs(head.rotation.y - before) <= 5.51 / fps);
      if (i + 1 === fps / 5) lead = alignment;
      if (i + 1 === fps) assert.ok(alignment > .99);
      if (i + 1 === 2 * fps) assert.ok(alignment < .25);
    }
    return lead;
  };
  assert.ok(Math.abs(sample(30) - sample(60)) < .035);
});

test('a direct viewer can drive the visor without follower state, and bad coordinates are ignored', () => {
  const { root, head, animate, step } = companion(-2.5);
  let alignment;
  for (let i = 0; i < 60; i++) alignment = step(i, 60, -.9, 0, true, true, true);
  assert.ok(alignment > .99);
  for (const pilot of [null, {}, { looking: true, x: NaN, y: 1.6, z: Infinity }]) {
    root.userData.pilot = pilot;
    animate(1, 1 / 60, 0, true);
    assert.ok(head.getWorldDirection(new Vector3()).toArray().every(Number.isFinite));
  }
});
