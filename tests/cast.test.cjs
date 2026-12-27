const test = require('node:test');
const assert = require('node:assert/strict');
const THREE = require('three');
const vegaModule = () => import('../game/src/vega.js');
const lockModule = () => import('../game/src/lock.js');

// The notice is drawn on a canvas. Nothing here reads its pixels.
globalThis.document ??= { createElement: () => ({ getContext: () => new Proxy({}, { get: () => () => {}, set: () => true }) }) };

const joints = (root, name) => {
  const found = [];
  root.traverse(item => { if (item.name === name) found.push(item); });
  return found;
};
const finite = root => {
  let sound = true;
  root.traverse(item => { if (!item.matrixWorld.elements.every(Number.isFinite)) sound = false; });
  return sound;
};
const triangles = root => {
  let count = 0;
  root.traverse(({ geometry }) => { if (geometry) count += (geometry.index ?? geometry.attributes.position).count / 3; });
  return count;
};

// A path with a start, a turn, a run and a stop.
function* walk(rate = 60) {
  let x = 0, z = 0, yaw = 0, speed = 0;
  for (let i = 0; i < 9 * rate; i++) {
    const t = i / rate, want = t < 1 ? 0 : t < 4 ? 1.4 : t < 6 ? 4.4 : 0;
    speed += Math.max(-9 / rate, Math.min(9 / rate, want - speed));
    if (t > 2 && t < 3.5) yaw += .9 / rate;
    x += Math.sin(yaw) * speed / rate;
    z += Math.cos(yaw) * speed / rate;
    yield { t, dt: 1 / rate, x, z, yaw, speed };
  }
}

test('a planted boot never moves until it is lifted', async () => {
  const { createStepper } = await vegaModule();
  for (const rate of [30, 60, 120]) {
    const stepper = createStepper(), held = [null, null];
    for (const { dt, x, z, yaw } of walk(rate)) {
      stepper.update(x, z, yaw, dt).feet.forEach((foot, i) => {
        const now = foot.swing < 0 ? [foot.x, foot.z, foot.yaw] : null;
        if (now && held[i]) assert.deepEqual(now, held[i]);
        held[i] = now;
        assert.ok(foot.lift >= 0);
      });
    }
  }
});

test('she steps with both feet, never outruns them and settles beneath her hips', async () => {
  const { createStepper } = await vegaModule();
  const stepper = createStepper(), steps = [0, 0], up = [false, false];
  let last;
  for (const at of walk()) {
    last = at;
    stepper.update(at.x, at.z, at.yaw, at.dt).feet.forEach((foot, i) => {
      if (foot.swing >= 0 && !up[i]) steps[i]++;
      up[i] = foot.swing >= 0;
      assert.ok(Math.hypot(foot.x - at.x, foot.z - at.z) < .75, `foot ${i} left behind at ${at.t}`);
    });
  }
  assert.ok(steps[0] > 6 && Math.abs(steps[0] - steps[1]) <= 2, `steps ${steps}`);
  assert.equal(stepper.gait.stepping, false);
  for (const foot of stepper.gait.feet) assert.ok(Math.hypot(foot.x - last.x, foot.z - last.z) < .16);
});

test('a teleport replants both feet at once', async () => {
  const { createStepper } = await vegaModule();
  const stepper = createStepper();
  stepper.update(0, 0, 0, 1 / 60);
  const { feet, speed } = stepper.update(8, -3, 1, 1 / 60);
  assert.equal(speed, 0);
  for (const foot of feet) assert.ok(foot.swing < 0 && Math.hypot(foot.x - 8, foot.z + 3) < .11);
});

test('boots stay on the deck through every gait', async () => {
  const { createVega } = await vegaModule();
  const vega = createVega(new THREE.Scene()), ankles = joints(vega.root, 'Ankle');
  assert.equal(ankles.length, 2);
  const heel = new THREE.Vector3(), toe = new THREE.Vector3();
  for (const { t, dt, x, z, yaw, speed } of walk()) {
    vega.root.position.set(x, 0, z);
    vega.root.rotation.y = yaw;
    vega.animate(t, dt, speed, t > 7);
    vega.root.updateMatrixWorld(true);
    for (const ankle of ankles) {
      ankle.localToWorld(heel.set(0, -.09, -.088));
      ankle.localToWorld(toe.set(0, -.09, .13));
      assert.ok(Math.min(heel.y, toe.y) > -.004, `sole at ${Math.min(heel.y, toe.y)} after ${t}s`);
    }
  }
  assert.ok(finite(vega.root));
});

test('a frozen clock, long frames and missing mood leave a sound pose', async () => {
  const { createVega } = await vegaModule();
  const vega = createVega(new THREE.Scene());
  const visor = joints(vega.root, 'Visor')[0];
  const eyes = () => visor.material.uniforms.lids.value;
  for (const dt of [0, 1 / 60, .1, 1]) vega.animate(0, dt, 0, false);
  assert.ok(eyes().x > .9 && eyes().z === 0);
  for (let i = 0; i < 120; i++) vega.animate(0, 1 / 60, 0, true, { dawn: 0, alert: 1, homing: 0 }, new THREE.Vector3(0, 1.6, 2));
  assert.ok(eyes().x > .7 && eyes().z > .9, 'worry reads with the clock stopped');
  assert.ok(Math.abs(joints(vega.root, 'Gimbal')[0].rotation.x) < .4, 'and she still faces the pilot');
  for (let i = 0; i < 240; i++) vega.animate(0, 1 / 60, 0, false, { dawn: 1, alert: 0, homing: 16 });
  assert.ok(eyes().z < .1 && eyes().w > .2, 'delight reads with the clock stopped');
  vega.root.updateMatrixWorld(true);
  assert.ok(finite(vega.root));
});

test('the neck turns first, the trunk helps and nothing whips when the pilot passes behind', async () => {
  const { turnToward, NECK } = await vegaModule();
  assert.ok(NECK < 1.25);
  let last = { ...turnToward(-Math.PI) };
  for (let bearing = -Math.PI; bearing <= Math.PI; bearing += .01) {
    const now = { ...turnToward(bearing) };
    for (const key of ['look', 'trunk', 'hips']) assert.ok(Math.abs(now[key] - last[key]) < .04, `${key} jumps at ${bearing}`);
    assert.ok(Math.abs(now.look - now.trunk - now.hips) <= NECK + 1e-9);
    last = now;
  }
  const near = turnToward(.4), beside = turnToward(Math.PI / 2, {});
  assert.ok(near.look === .4 && near.trunk === 0 && near.hips === 0, 'a small turn is the head alone');
  assert.ok(Math.abs(beside.look - Math.PI / 2) < .1 && beside.trunk > .3 && beside.hips > .1);
  assert.ok(Math.abs(turnToward(Math.PI).look) < 1e-6);
});

test('she keeps her face on a pilot who walks beside her, at any pace', async () => {
  const { createVega, NECK } = await vegaModule();
  for (const [pace, side] of [[0, 0], [1.4, 1], [1.4, -1], [4.4, 1]]) {
    const vega = createVega(new THREE.Scene()), head = joints(vega.root, 'Gimbal')[0], torso = joints(vega.root, 'Torso')[0];
    const pilot = new THREE.Vector3(), face = new THREE.Vector3(), seat = new THREE.Vector3(), twist = new THREE.Vector3();
    for (let i = 0; i < 240; i++) {
      const z = pace * i / 60;
      vega.root.position.set(0, 0, z);
      pilot.set(1.04 * side, 1.6, z + (side ? .12 : 1.5));
      vega.animate(i / 60, 1 / 60, pace, false, undefined, pilot);
      if (i < 90) continue;
      vega.root.updateMatrixWorld(true);
      head.getWorldDirection(face);
      torso.getWorldDirection(twist);
      seat.setFromMatrixPosition(head.matrixWorld);
      const off = face.angleTo(pilot.clone().sub(seat).normalize());
      assert.ok(off < .3, `${off} off at ${pace} m/s`);
      const neck = Math.atan2(face.x, face.z) - Math.atan2(twist.x, twist.z);
      assert.ok(Math.abs(neck) < NECK + .15, `neck at ${neck}`);
    }
  }
});

test('without a viewer she looks where she is going', async () => {
  const { createVega } = await vegaModule();
  const vega = createVega(new THREE.Scene()), head = joints(vega.root, 'Gimbal')[0], face = new THREE.Vector3();
  vega.root.rotation.y = 1;
  for (let i = 0; i < 120; i++) vega.animate(i / 60, 1 / 60, 1.4, false);
  vega.root.updateMatrixWorld(true);
  head.getWorldDirection(face);
  assert.ok(Math.abs(Math.atan2(face.x, face.z) - 1) < .15);
});

test('every index is in range and solid parts rest where their joints are', async () => {
  const [{ createVega }, { createLock }] = await Promise.all([vegaModule(), lockModule()]);
  for (const create of [createVega, createLock]) {
    const scene = new THREE.Scene();
    create(scene);
    const root = scene.children[0], point = new THREE.Vector3(), rest = new THREE.Vector3();
    root.traverse(mesh => {
      if (!mesh.isMesh) return;
      const { index, attributes: { position, normal } } = mesh.geometry;
      for (const at of index?.array ?? []) assert.ok(Number.isInteger(at) && at < position.count);
      for (const list of [position, normal]) assert.ok(!list || list.array.every(Number.isFinite));
      if (!mesh.isSkinnedMesh) return;
      // Geometry is written in the root's space, so the bind pose must return it there.
      // Three leaves the outermost joints in world space, so bring those back to the root.
      mesh.skeleton.pose();
      for (const bone of mesh.skeleton.bones) if (!bone.parent.isBone) root.worldToLocal(bone.position);
      root.updateMatrixWorld(true);
      for (let i = 0; i < position.count; i += 97) {
        mesh.localToWorld(mesh.applyBoneTransform(i, point.fromBufferAttribute(position, i)));
        root.localToWorld(rest.fromBufferAttribute(position, i));
        assert.ok(point.distanceTo(rest) < 1e-4);
      }
    });
  }
});

test('both beams of the seal are closed the right way out', async () => {
  const { createLock } = await lockModule();
  const scene = new THREE.Scene();
  createLock(scene);
  const { index, attributes: { position } } = scene.children[0].children.find(item => item.isSkinnedMesh).geometry;
  const corners = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()], volume = { rail: 0, lintel: 0 };
  for (let i = 0; i < index.count; i += 3) {
    corners.forEach((corner, j) => corner.fromBufferAttribute(position, index.getX(i + j)));
    const [a, b, c] = corners, xs = corners.map(({ x }) => x), wide = Math.max(...xs) - Math.min(...xs);
    if (wide < .9 || wide > 1) continue;
    const middle = (a.y + b.y + c.y) / 3, part = middle > 5.9 ? 'lintel' : middle < .4 ? 'rail' : null;
    if (!part) continue;
    for (const corner of corners) corner.y -= part === 'rail' ? .13 : 6.12;
    volume[part] += a.dot(b.clone().cross(c)) / 6;
  }
  assert.ok(volume.rail > .1 && volume.lintel > .1, JSON.stringify(volume));
});

test('the cast stays inside its drawing budget', async () => {
  const [{ createVega }, { createLock }] = await Promise.all([vegaModule(), lockModule()]);
  for (const [create, meshes, limit] of [[createVega, 3, 36000], [createLock, 4, 17000]]) {
    const scene = new THREE.Scene();
    create(scene);
    let count = 0;
    scene.traverse(item => { if (item.isMesh) count++; });
    assert.ok(count <= meshes, `${count} meshes`);
    assert.ok(triangles(scene) < limit, `${triangles(scene)} triangles`);
  }
});

test('the seal deploys in order and holds still at both ends', async () => {
  const { sealPose, SEAL } = await lockModule();
  const open = sealPose(0), shut = sealPose(SEAL);
  for (const key of ['clamp', 'power', 'lids', 'iris', 'gaze', 'notice', 'bolts', 'slack']) assert.equal(open[key], 0, key);
  for (const key of ['clamp', 'power', 'lids', 'iris', 'gaze', 'notice', 'bolts']) assert.equal(shut[key], 1, key);
  assert.ok(open.rail > 5.9 && shut.rail < .2 && shut.slack < 1e-6);
  const when = key => { for (let t = 0; t <= SEAL; t += .005) if (sealPose(t)[key] > .5) return t; };
  let landed = 0;
  while (sealPose(landed).rail > shut.rail + .001) landed += .005;
  assert.ok(when('clamp') < landed && landed < when('bolts') && when('bolts') < when('lids') && when('lids') < when('gaze'));
  // Light only ever rises on the way in, so it cannot flash.
  for (const key of ['power', 'iris', 'notice']) {
    for (let t = 0, last = 0; t <= SEAL; t += .01) {
      assert.ok(sealPose(t)[key] >= last, key);
      last = sealPose(t)[key];
    }
  }
});

test('reduced motion lands on the sealed and the open state in one step', async () => {
  const { createLock } = await lockModule();
  const scene = new THREE.Scene(), lock = createLock(scene), root = scene.children[0];
  assert.equal(root.visible, false);
  lock.update(0, 1, true);
  const rail = joints(root, 'Rail')[0].position.y;
  lock.update(0, 1, true);
  assert.ok(root.visible && rail < .2);
  assert.equal(joints(root, 'Rail')[0].position.y, rail);
  lock.update(0, 1, false);
  assert.equal(root.visible, false);
});

test('nothing of the seal hangs below its rail while it falls', async () => {
  const { createLock } = await lockModule();
  const scene = new THREE.Scene(), lock = createLock(scene), root = scene.children[0], rail = joints(root, 'Rail')[0];
  const body = root.children.find(item => item.isSkinnedMesh), { position } = body.geometry.attributes, point = new THREE.Vector3();
  for (let i = 0; i < 90; i++) {
    lock.update(i / 60, 1 / 60, true);
    if (i % 6) continue;
    root.updateMatrixWorld(true);
    for (let j = 0; j < position.count; j += 3) {
      body.applyBoneTransform(j, point.fromBufferAttribute(position, j));
      assert.ok(point.y > rail.position.y - .75 && point.y > -.02, `vertex ${j} at ${point.y} with the rail at ${rail.position.y}`);
    }
  }
});

test('the seal takes about a second and a half and turns to face either side', async () => {
  const { createLock } = await lockModule();
  const scene = new THREE.Scene(), lock = createLock(scene), root = scene.children[0], eye = joints(root, 'Vesper')[0];
  const seconds = locked => {
    let t = 0;
    const settled = () => locked ? joints(root, 'Lid 0')[0].scale.x > .92 : !root.visible;
    do { t += 1 / 60; lock.update(t, 1 / 60, locked); } while (!settled() && t < 5);
    return t;
  };
  const shut = seconds(true), open = seconds(false);
  assert.ok(shut > .8 && shut < 1.7, `${shut}`);
  assert.ok(open > .6 && open < 1.5, `${open}`);
  const front = inside => {
    lock.faceLab(inside);
    lock.update(0, 1, true);
    root.updateMatrixWorld(true);
    return Math.sign(eye.localToWorld(new THREE.Vector3(0, 0, 1)).z - eye.getWorldPosition(new THREE.Vector3()).z);
  };
  assert.equal(front(false), 1);
  assert.equal(front(true), -1);
});
