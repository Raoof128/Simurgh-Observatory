'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

// The cabin is plain geometry; only the dial artwork needs a canvas.
const pen = new Proxy(function () {}, {
  get: (_, key) => String(key).endsWith('Gradient') ? () => ({ addColorStop() {} }) : pen,
  apply: () => pen, set: () => true,
});
async function cockpit() {
  global.document = { createElement: () => ({ getContext: () => pen }) };
  try {
    const { Object3D } = await import('three');
    const { createCockpit } = await import('../game/src/cockpit.js');
    const camera = new Object3D(), { update } = createCockpit(camera);
    const part = name => camera.getObjectByName(name);
    return { camera, update, body: part('Cabin, wheel and pilot'), dials: part('Dials and lamps') };
  } finally {
    delete global.document;
  }
}
const built = cockpit();

test('the static cabin cut stays outside the flight lens through rotation and resize', async () => {
  const { flightFov } = await import('../game/src/cockpit.js');
  // At wide ratios the vertical edge bounds the view. On narrower screens
  // the horizontal limit falls even as we open the vertical field of view.
  for (let i = 1; i <= 8192; i++) {
    const aspect = i / 1024;
    const top = Math.tan(flightFov(aspect) * Math.PI / 360);
    assert.ok(top < 1.10);
    assert.ok(top < .63 || aspect * top < .76);
  }
  const { body } = await built;
  assert.ok(body.geometry.index.count / 3 < 60000);
});

// Where each drawn corner falls on the 941-high plate, with the wheel turned.
const EYE = 753, GLOVE = 5;
function* corners({ geometry }, turn) {
  const { position: p, rig, finish } = geometry.attributes;
  for (const i of new Set(geometry.index.array)) {
    const angle = turn * rig.getW(i), x = p.getX(i) - rig.getX(i), y = p.getY(i) - rig.getY(i), z = p.getZ(i);
    const px = rig.getX(i) + x * Math.cos(angle) - y * Math.sin(angle), py = rig.getY(i) + x * Math.sin(angle) + y * Math.cos(angle);
    const k = EYE / (EYE - z);
    yield { x: px * k, y: py * k, z, kind: finish.getZ(i), wheel: rig.getW(i) };
  }
}
const between = (table, at) => {
  const i = Math.max(1, table.findIndex(([x]) => x >= at)), [a, b] = [table[i - 1], table[i]];
  return a[1] + (b[1] - a[1]) * (at - a[0]) / (b[0] - a[0]);
};

test('cabin, wheel and gloves never enter the view of the runway', async () => {
  const { body } = await built;
  // The window as first released: sill height by distance from the centre
  // line, and post distance from the centre line by height.
  const sill = [[0,-99],[180,-104],[352,-116],[500,-139]];
  const post = [[-60,694],[78,745],[294,809],[558,876]];
  const strays = [];
  for (const turn of [-.245, 0, .245]) {
    for (const { x, y } of corners(body, turn)) {
      const across = Math.abs(x);
      const clear = across < 500 ? y <= between(sill, across) : y <= -60 || y >= 558 || across >= between(post, y);
      if (!clear) strays.push([turn, Math.round(x), Math.round(y)]);
    }
  }
  assert.deepEqual(strays, []);
});

test('gloves are held to the wheel and touch it all round the grip', async () => {
  const { body } = await built;
  const glove = [], grip = [];
  for (const point of corners(body, 0)) {
    if (point.kind === GLOVE) glove.push(point);
    else if (point.wheel === 1 && point.x > 170 && point.x < 330 && point.y > -400 && point.y < -262) grip.push(point);
  }
  assert.ok(glove.length > 2000 && grip.length > 200);
  assert.ok(glove.every(point => point.wheel === 1), 'a glove would slide as the wheel turns');
  const near = (list, { x, y, z }) => list.some(p => Math.hypot(p.x - x, p.y - y, p.z - z) < 5);
  const thumb = glove.filter(p => p.x > 215 && p.x < 300 && p.y > -325 && p.y < -285);
  const fingers = glove.filter(p => p.x > 215 && p.x < 285 && p.y < -325);
  assert.ok(grip.some(p => near(thumb, p)), 'thumb floats');
  assert.ok(grip.some(p => near(fingers, p)), 'fingers float');
});

test('dials follow the flight and stand still with the clock', async () => {
  const { update, dials } = await built;
  const [, wheel, card, brake, load] = [0, 1, 2, 3, 4], turns = dials.material.uniforms.turns.value;
  const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-5, `${a} is not ${b}`);
  update(0, 1, false);
  close(turns[wheel], -.245);
  close(turns[card], .38);
  close(turns[load], 2.09 - .78);
  close(turns[brake], Math.PI * 2 * 25 / 60);
  update(0, -1, true);
  close(turns[wheel], .245);
  close(turns[brake], -Math.PI * 2 * 25 / 60);
  // With a running clock the needle sweeps, and it still arrives.
  update(10, 0, true);
  update(10.016, 0, false);
  assert.ok(Math.abs(turns[brake]) < Math.PI * 2 * 25 / 60);
  for (let i = 1; i < 90; i++) update(10.016 + i / 60, 0, false);
  assert.ok(Math.abs(turns[brake] - Math.PI * 2 * 25 / 60) < 1e-3);
});
