const test = require('node:test');
const assert = require('node:assert/strict');
const THREE = require('three');
const model = require('../plan/prototype/model.js');
const evidence = require('../plan/evidence/last-slot.json');
const load = () => Promise.all([import('../game/src/hands.js'), import('../game/src/terminals.js'), import('../game/src/stations.js')]);

const policies = ['phase20', 'phase21'];
const reach = actions => actions.reduce(model.step, model.initial());
const toTrace = ['USE', 'PAIR', 'EXTRA', 'QUEUE', 'WITHDRAW', 'ARCHIVE', 'UNSURE'];
const toProof = [...toTrace, 'STEP', 'STEP', 'STEP', 'STEP', 'STEP', 'CHECK'];
const solved = reach([...toProof, 'BRIGHT', 'DENIED', 'FILE', 'ISOLATE']);
const every = visit => {
  for (const row of [0, 1, 2]) {
    for (let index = 0; index <= model.last(row); index++) {
      const state = { ...reach(toTrace), row, index };
      model.lanes(state).forEach((lane, side) => visit(state, lane, side, evidence.cases[row][policies[side]]));
    }
  }
};

// The desks print to a canvas. Nothing here looks at the pixels.
async function build() {
  const [hands, terminals, { stations }] = await load();
  const pen = new Proxy({}, { get: (_, key) => key === 'createLinearGradient' ? () => ({ addColorStop() {} }) : () => {}, set: () => true });
  const saved = globalThis.document;
  globalThis.document = { createElement: () => ({ getContext: () => pen }) };
  try {
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera();
    const desks = terminals.createTerminals(scene), rig = hands.createHands(camera);
    scene.add(camera);
    return { ...hands, stations, scene, camera, desks, hands: rig, gloves: camera.getObjectByName('Pilot gloves') };
  } finally {
    if (saved === undefined) delete globalThis.document;
    else globalThis.document = saved;
  }
}
function stand({ camera }, x, z, yaw = 0, pitch = 0) {
  camera.position.set(x, 1.6, z);
  camera.rotation.set(pitch, yaw, 0, 'YXZ');
  camera.updateMatrixWorld(true);
}
// Signed distance of the nearest fingertip skin from the key face, and how far
// off the key's axis that skin lies. Millimetres, measured in the world.
function touch({ scene, desks, gloves, strokeAt }, id, clock) {
  scene.updateMatrixWorld(true);
  const { point, normal, travel } = desks.anchors[id];
  const face = point.clone().addScaledVector(normal, -travel * strokeAt(clock));
  let fingers;
  gloves.children[1].traverse(mesh => { if (mesh.morphTargetInfluences) fingers = mesh; });
  const skin = new THREE.Vector3();
  let gap = Infinity, miss = 0;
  for (let i = 0; i < 17 * 41; i++) {
    fingers.getVertexPosition(i, skin).applyMatrix4(fingers.matrixWorld).sub(face);
    const height = skin.dot(normal);
    if (height < gap) { gap = height; miss = Math.sqrt(Math.max(0, skin.lengthSq() - height ** 2)); }
  }
  return { gap: gap * 1000, miss: miss * 1000 };
}

// Height of the enamel beside the key, below the key face.
function panel({ scene, desks }, id) {
  const { point, normal } = desks.anchors[id];
  const body = scene.getObjectByName('Console • ' + id).children.find(mesh => mesh.material.ware);
  const from = point.clone().add(new THREE.Vector3(.2, 0, 0)).addScaledVector(normal, .05);
  scene.updateMatrixWorld(true);
  const [hit] = new THREE.Raycaster(from, normal.clone().negate(), 0, .3).intersectObject(body);
  return hit.distance - .05;
}
// How far the whole right hand sinks through that enamel, in metres.
function sunk({ desks, gloves }, id, depth) {
  const { point, normal } = desks.anchors[id], at = new THREE.Vector3();
  let most = 0;
  gloves.children[1].traverse(mesh => {
    for (let i = 0; i < (mesh.geometry?.attributes.position.count ?? 0); i++) {
      mesh.getVertexPosition(i, at).applyMatrix4(mesh.matrixWorld).sub(point);
      const height = at.dot(normal);
      if (at.lengthSq() - height ** 2 < .3 ** 2) most = Math.max(most, -depth - height);
    }
  });
  return most;
}

test('one press answers early, bottoms once and rests before the render window closes', async () => {
  const [{ CONTACT, DONE, strokeAt, glowAt, awayAt }] = await load();
  assert.ok(CONTACT < .25 && DONE < .95);
  assert.ok(glowAt(1 / 60) > 0, 'the gasket answers in the first frame');
  let peak = 0, rising = true, before = 0;
  for (let t = -.1; t < 1.2; t += 1 / 240) {
    const depth = strokeAt(t), glow = glowAt(t), away = awayAt(t);
    for (const value of [depth, glow, away]) assert.ok(value >= 0 && value <= 1, `${t}: ${value}`);
    if (depth > 0) assert.equal(away, 0, 'the key only moves under the finger');
    if (depth < before - 1e-9) rising = false;
    else if (!rising) assert.ok(depth <= before + 1e-9, 'the key never dips twice');
    before = depth;
    peak = Math.max(peak, depth);
  }
  assert.ok(peak > .999);
  assert.ok(glowAt(CONTACT + .06) > glowAt(CONTACT - .05) + .5, 'the ring brightens on contact');
  for (const t of [DONE, 5, Infinity, NaN]) assert.deepEqual([strokeAt(t), glowAt(t), awayAt(t)], [0, 0, 1]);
});

test('the fingertip meets every star key from the normal walk-up', async () => {
  const rig = await build();
  const enamel = panel(rig, 'main');
  assert.ok(enamel > .02 && enamel < .05, `${enamel}`);
  const spots = [['gate', -4, -4.22], ['archive', 4, -4.22]];
  for (const dx of [-.6, -.3, 0, .3, .6]) for (const dz of [0, .3, .6]) spots.push(['main', dx, 1.45 + dz]);
  // Walking on until the console stops the pilot.
  for (const dx of [-.3, 0, .3]) for (const z of [.33, .7, 1.1]) spots.push(['main', dx, z]);
  for (const [id, x, z] of spots) {
    const anchor = rig.desks.anchors[id];
    // Facing straight ahead, and with the head turned to the key.
    for (const yaw of [0, Math.atan2(x - anchor.point.x, z - anchor.point.z)]) {
      stand(rig, x, z, yaw, rig.stations[id].pitch);
      const where = `${id} from ${x}, ${z}, yaw ${yaw.toFixed(2)}`;
      assert.equal(rig.hands.use(anchor), true, where);
      assert.equal(rig.hands.use(anchor), false, 'a second press neither queues nor restarts');
      let clock = 0;
      while (clock + 1 / 60 < rig.DONE - 1e-6) {
        rig.hands.update(clock, 1 / 60, 0, true);
        clock += 1 / 60;
        const { gap, miss } = touch(rig, id, clock);
        assert.equal(rig.gloves.visible, true, `${where} at ${clock.toFixed(3)}: the hand gave up`);
        if (rig.awayAt(clock) === 0) assert.ok(Math.abs(gap) < 1 && miss < 5, `${where} at ${clock.toFixed(3)}: ${gap}, ${miss}`);
        if (id === 'main' && rig.awayAt(clock) < .3) assert.ok(sunk(rig, id, enamel) < .001, `${where} at ${clock.toFixed(3)}: a knuckle sinks into the panel`);
        const { x: sx, y: sy, z: sz } = rig.gloves.children[1].scale;
        assert.ok(sx === sy && sy === sz, 'the limb is never stretched');
      }
      for (let i = 0; i < 4; i++) rig.hands.update(1, 1 / 60, 0, true);
      assert.equal(rig.gloves.visible, false, 'the hand leaves the view');
    }
  }
});

test('an implausible reach is refused and leaves the view empty', async () => {
  const rig = await build();
  const { main } = rig.desks.anchors;
  for (const [why, x, z, yaw] of [['too far', 0, 3.35, 0], ['behind', 0, 1.45, Math.PI], ['beside', 0, 1.45, 1.4], ['far side', 0, -2.4, Math.PI]]) {
    stand(rig, x, z, yaw);
    assert.equal(rig.hands.use(main), false, why);
    rig.hands.update(0, 1 / 60, 0, true);
    assert.equal(rig.gloves.visible, false, why);
  }
  assert.equal(rig.hands.use(), false);
  rig.hands.update(0, 1 / 60, 0, true);
  assert.equal(rig.gloves.visible, true, 'the plain reach still works without a key');
});

test('a console key answers alone, once, and stays put for reduced motion', async () => {
  const { desks, scene, CONTACT, DONE } = await build();
  const ware = id => scene.getObjectByName('Console • ' + id).children.find(mesh => mesh.material.ware).material.ware;
  const dip = id => ware(id).shift.value[1].length(), rest = ware('main').lamp.value.x;
  assert.equal(desks.press('window'), false);
  assert.equal(desks.press('toString'), false);
  assert.equal(desks.press('main'), true);
  assert.equal(desks.press('main'), false);
  desks.tick(.09);
  assert.ok(Math.abs(dip('main') - desks.anchors.main.travel) < 1e-6);
  assert.equal(dip('gate'), 0);
  desks.tick(DONE - CONTACT);
  assert.equal(dip('main'), 0);
  assert.equal(desks.press('main', false, true), true);
  assert.ok(ware('main').lamp.value.x > rest);
  for (let i = 0; i < 60; i++) { desks.tick(1 / 60); assert.equal(dip('main'), 0); }
  assert.equal(ware('main').lamp.value.x, rest);
});

test('map travel releases unfinished key strokes before the next visit', async () => {
  const { desks } = await build();
  for (const id of ['gate', 'archive', 'main']) {
    assert.equal(desks.press(id, true), true);
    assert.equal(desks.press(id, true), false);
  }
  desks.resetPresses();
  for (const id of ['main', 'gate', 'archive']) assert.equal(desks.press(id, true), true);
});

test('gate counters agree with the saved events at every cursor', async () => {
  const [, { slotState }] = await load();
  every((state, lane, side, record) => {
    const seen = record.events.filter(event => event.seq <= lane.seq);
    const spent = seen.some(event => event.kind === 'released');
    const expected = lane.slot === 'Free' ? 'free' : spent ? 'spent' : 'held';
    assert.equal(slotState(lane, state.row), expected, `row ${state.row}, side ${side}, #${lane.seq}`);
  });
  assert.equal(slotState(undefined, 1), 'free');
});

test('displays never run ahead of the cursor and name the kind of evidence', async () => {
  const [, { readout }] = await load();
  every((state, lane, side) => {
    const desk = id => readout(id, state, model.lanes(state), true);
    const { value, label } = desk('archive').lanes[side];
    assert.equal(value === 'PENDING', lane.receipt === 'Pending');
    assert.ok(label.endsWith('#' + lane.seq));
    for (const id of ['gate', 'archive']) assert.equal(desk(id).tag, 'SAVED RECORD');
    assert.equal(desk('main').tag, 'REHEARSAL');
  });
  const early = reach(toTrace.slice(0, 6));
  for (const id of ['gate', 'archive']) {
    const view = readout(id, early, model.lanes(early), false);
    assert.equal(view.lanes, undefined);
    assert.equal(view.tag, 'NO RECORD OPEN');
  }
  assert.equal(solved.scene, 'solved');
  const at = id => readout(id, solved, model.lanes(solved), false);
  assert.deepEqual([at('main').line, at('main').note], ['Handover complete', 'B ×1 in your inbox']);
  assert.deepEqual(at('gate').lanes.map(lane => lane.value), ['A HELD', 'B SPENT']);
  assert.deepEqual(at('archive').lanes.map(lane => lane.value), ['EMPTY', 'B ×1']);
});

// What a pilot looking straight at a station meets first, by part number. The
// moving parts are offset on the GPU, so apply the same offsets here.
function sight({ scene }, id) {
  const group = scene.getObjectByName('Console • ' + id);
  const { geometry, material } = group.children.find(mesh => mesh.material.ware);
  const { position, ware } = geometry.attributes, moved = position.clone(), at = new THREE.Vector3();
  for (let i = 0; i < position.count; i++) {
    at.fromBufferAttribute(position, i).add(material.ware.shift.value[ware.getW(i)]);
    moved.setXYZ(i, ...at);
  }
  const solid = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', moved).setIndex(geometry.index));
  const ray = new THREE.Raycaster();
  return (origin, pitch, yaw, u, v) => {
    const frame = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(pitch, yaw, 0, 'YXZ')).setPosition(...origin);
    ray.set(new THREE.Vector3(u, v, .5).applyMatrix4(frame), new THREE.Vector3(0, 0, -1).transformDirection(frame));
    const [hit] = ray.intersectObject(solid);
    return hit ? ware.getW(hit.face.a) : null;
  };
}

test('the gauges, windows, selector and flag show the saved record at every cursor', async () => {
  const rig = await build(), letters = ['A', 'B'];
  const { shift } = rig.scene.getObjectByName('Console • gate').children.find(mesh => mesh.material.ware).material.ware;
  const upper = (see, side) => see([side ? .17 : -.17, 1.505, -.075], -.1, 0, .0265, .068);
  const lower = (see, side) => see([side ? .17 : -.17, 1.505, -.075], -.1, 0, .0265, -.114);
  const window = (see, side) => see([side ? .012 : -.012, 1.452, -.15], -.32, side ? -.2 : .2, side ? .21 : -.21, .01);

  rig.desks.update(reach([]), [], 'main');
  const idle = sight(rig, 'gate'), shut = sight(rig, 'archive');
  for (const side of [0, 1]) {
    assert.deepEqual([upper(idle, side), lower(idle, side)], [0, 0], 'no record open claims no slot state');
    assert.equal(window(shut, side), side ? 7 : 4, 'the louvres stay shut');
  }
  assert.ok(shift.value[2].length() > .03 && shift.value[3].length() === 0, 'no trial selected, no record saved');

  const { slotState } = (await load())[1];
  for (const row of [0, 1, 2]) for (let index = 0; index <= model.last(row); index++) {
    const state = { ...reach(toTrace), row, index }, lanes = model.lanes(state);
    rig.desks.update(state, lanes, 'gate');
    const gate = sight(rig, 'gate'), archive = sight(rig, 'archive');
    lanes.forEach((lane, side) => {
      const where = `row ${row}, cursor ${index}, side ${side}`;
      const first = side ? 10 : 4, counter = first + 3 + letters.indexOf(lane.slot);
      const expected = { held: [counter, 0], spent: [first + 2, counter], free: [first + 5, 0] }[slotState(lane, row)];
      assert.deepEqual([upper(gate, side), lower(gate, side)], expected, where);
      const leaf = side ? 7 : 4, sheet = letters.indexOf(lane.receipt);
      assert.equal(window(archive, side), lane.receipt === 'Pending' ? leaf : sheet < 0 ? 0 : leaf + 1 + sheet, where);
    });
    assert.ok(Math.abs(shift.value[2].x - (row - 1) * .086) < 1e-6 && Math.abs(shift.value[2].z) < 1e-6, 'the selector names the trial');
    assert.ok(shift.value[3].x > .09, 'the flag shows a saved record');
  }
});
