const test = require('node:test');
const assert = require('node:assert/strict');
const { Scene, Vector3, Matrix4, Quaternion, CustomBlending, OneFactor, ZeroFactor } = require('three');

const STEP = 1 / 60;
async function load() {
  const [{ createFlight, createFlock }, { createInstrument }, { HOMECOMING }] = await Promise.all([
    import('../game/src/flock.js'), import('../game/src/instrument.js'), import('../game/src/mood.js'),
  ]);
  const { perches } = createInstrument(new Scene());
  return { createFlight, createFlock, HOMECOMING, perches };
}
const eachBird = (flight, visit) => {
  for (let i = 0; i < flight.count; i++) visit(i);
};

test('thirty birds end on thirty separate perches', async () => {
  const { createFlight, HOMECOMING, perches } = await load();
  const flight = createFlight(perches), at = new Vector3();
  assert.equal(flight.count, 30);
  assert.equal(new Set(flight.order).size, 30);
  eachBird(flight, i => {
    flight.place(i, HOMECOMING, at);
    assert.ok(at.distanceTo(perches[flight.order[i]]) < 1e-9);
    assert.ok(flight.touch[i] > 9 && flight.touch[i] < 14, 'the last breath belongs to birds at rest');
    assert.ok(flight.leave[i] < flight.touch[i]);
  });
});

test('landings run from the lowest feather outward and up', async () => {
  const { createFlight, perches } = await load();
  const flight = createFlight(perches);
  for (let i = 1; i < flight.count; i++) {
    const before = perches[flight.order[i - 1]], here = perches[flight.order[i]];
    assert.ok(flight.touch[i] > flight.touch[i - 1]);
    assert.ok(here.feather <= before.feather);
    if (here.feather === before.feather) assert.ok(here.t >= before.t);
  }
});

test('every path is finite, continuous and flown at a believable speed', async () => {
  const { createFlight, HOMECOMING, perches } = await load();
  const flight = createFlight(perches), here = new Vector3(), last = new Vector3();
  eachBird(flight, i => {
    flight.place(i, 0, last);
    for (let t = STEP; t <= HOMECOMING + STEP; t += STEP) {
      flight.place(i, t, here);
      assert.ok(Number.isFinite(here.x + here.y + here.z), `bird ${i} at ${t}`);
      const speed = here.distanceTo(last) / STEP;
      assert.ok(speed < (here.z > -7.4 ? 9 : 18), `bird ${i} at ${t.toFixed(2)} s flies ${speed.toFixed(1)} m/s`);
      last.copy(here);
    }
  });
});

test('nobody is flown into, and the flock stays above the deck and console', async () => {
  const { createFlight, HOMECOMING, perches } = await load();
  const flight = createFlight(perches), at = new Vector3(), eye = new Vector3(0, 1.6, 1.45);
  eachBird(flight, i => {
    for (let t = 0; t <= HOMECOMING; t += STEP) {
      flight.place(i, t, at);
      assert.ok(at.distanceTo(eye) > 1.6, `bird ${i} at ${t.toFixed(2)}`);
      if (at.z > -8.2) assert.ok(at.y > 1.3 && at.y < 5.4 && Math.abs(at.x) < 6, `bird ${i} at ${t.toFixed(2)}`);
    }
  });
});

test('all thirty hold two mirrored wings, wider than the instrument, before any lands', async () => {
  const { createFlight, perches } = await load();
  const flight = createFlight(perches), at = new Vector3();
  const full = Math.max(...flight.arrive), first = Math.min(...flight.part);
  assert.ok(first - full > .3, 'the whole outline is seen at once');
  assert.ok(first < Math.min(...flight.touch));
  // From the Main console, compare directions so depth cannot hide a crossing.
  const eye = new Vector3(0, 1.6, 1.45);
  const seen = ({ x, y, z }) => [Math.abs(x) / (eye.z - z), (y - eye.y) / (eye.z - z)];
  const glass = Math.max(...perches.map(perch => seen(perch)[0]));
  const spots = [];
  eachBird(flight, i => {
    flight.place(i, (full + first) / 2, at);
    assert.equal(Math.sign(at.x), perches[flight.order[i]].sign, 'each bird waits on its own side');
    spots.push({ x: at.x, y: at.y, seen: seen(at) });
  });
  const reach = Math.max(...spots.map(spot => spot.seen[0]));
  assert.ok(reach > glass * 1.05, `the birds reach ${reach.toFixed(2)}, the glass ${glass.toFixed(2)}`);
  for (const side of [-1, 1]) {
    const wing = spots.filter(spot => spot.x * side > 0).sort((a, b) => Math.abs(a.x) - Math.abs(b.x));
    assert.equal(wing.length, 15);
    for (let i = 1; i < wing.length; i++) {
      const gap = Math.hypot(wing[i].x - wing[i - 1].x, wing[i].y - wing[i - 1].y);
      assert.ok(gap > .15 && gap < .5, 'one unbroken edge without collisions');
    }
  }
});

test('scrubbing in any order gives the same pose as playing through', async () => {
  const { createFlock, HOMECOMING, perches } = await load();
  const played = createFlock(new Scene(), perches), scrubbed = new Scene();
  const other = createFlock(scrubbed, perches);
  const scene = new Scene(), flock = createFlock(scene, perches);
  const root = scene.children[0], birds = root.children[0], lights = root.children[1];
  const copy = scrubbed.children[0];
  assert.equal(root.visible, false);
  for (let t = 0; t <= 9.5; t += STEP) flock.update(t, STEP, { homing: t }, false);
  flock.update(0, STEP, { homing: 9.5 }, false);
  for (const homing of [15, 2, HOMECOMING, 0, 9.5]) other.update(99, 0, { homing }, false);
  assert.ok(played.settled());
  assert.deepEqual(copy.children[0].instanceMatrix.array, birds.instanceMatrix.array);
  assert.deepEqual(copy.children[0].geometry.attributes.pose.array, birds.geometry.attributes.pose.array);
  for (const name of ['position', 'along', 'power']) {
    const { array } = lights.geometry.attributes[name];
    assert.ok(array.every(Number.isFinite), name);
    assert.deepEqual(copy.children[1].geometry.attributes[name].array, array);
  }
});

test('the birds are hidden before B is home and after a rewind', async () => {
  const { createFlock, HOMECOMING, perches } = await load();
  const scene = new Scene(), flock = createFlock(scene, perches), [root] = scene.children;
  for (const homing of [0, undefined, NaN, -3]) {
    flock.update(1, STEP, { homing }, false);
    assert.equal(root.visible, false);
    assert.ok(flock.settled());
  }
  flock.update(1, STEP, { homing: 6 }, false);
  assert.ok(root.visible && !flock.settled());
  flock.update(1, STEP, { homing: 0 }, false);
  assert.ok(!root.visible && flock.settled());
  flock.update(1, STEP, { homing: HOMECOMING }, false);
  assert.ok(root.visible && flock.settled());
});

test('no bird shows at the first instant and all thirty show at rest', async () => {
  const { createFlock, HOMECOMING, perches } = await load();
  const scene = new Scene(), flock = createFlock(scene, perches);
  const birds = scene.children[0].children[0];
  const matrix = new Matrix4(), at = new Vector3(), turn = new Quaternion(), size = new Vector3();
  const spans = homing => {
    flock.update(0, STEP, { homing }, false);
    return Array.from({ length: birds.count }, (_, i) => {
      birds.getMatrixAt(i, matrix);
      matrix.decompose(at, turn, size);
      return size.x;
    });
  };
  assert.ok(spans(1e-6).every(span => span < 1e-6));
  assert.ok(spans(HOMECOMING).every(span => span > .14 && span < .27));
});

test('reduced motion shows the settled birds at once and redraws nothing after', async () => {
  const { createFlock, HOMECOMING, perches } = await load();
  const scene = new Scene(), flock = createFlock(scene, perches), still = new Scene();
  createFlock(still, perches).update(0, STEP, { homing: .1 }, true);
  flock.update(0, STEP, { homing: HOMECOMING }, false);
  const a = scene.children[0].children[0].instanceMatrix, b = still.children[0].children[0].instanceMatrix;
  assert.deepEqual(a.array, b.array);
  const { version } = a;
  for (let i = 0; i < 9; i++) flock.update(i, STEP, { homing: HOMECOMING }, false);
  assert.equal(a.version, version);
});

test('an instrument without perches needs no flock', async () => {
  const { createFlock, HOMECOMING } = await load();
  const scene = new Scene(), flock = createFlock(scene, []);
  flock.update(0, STEP, { homing: HOMECOMING }, false);
  assert.equal(scene.children[0]?.visible ?? false, false);
});

// Half the width of the view one metre ahead of the eye, on a 390 by 844 phone.
const PHONE = Math.tan(89.4 * Math.PI / 360) * 390 / 844;

test('an upright phone sees both great wings whole, flown as safely as the wide ones', async () => {
  const { createFlight, HOMECOMING, perches } = await load();
  const flight = createFlight(perches, PHONE), here = new Vector3(), last = new Vector3();
  const eye = new Vector3(0, 1.6, 1.45);
  assert.ok(Math.min(...flight.part) - Math.max(...flight.arrive) > .3);
  const middle = (Math.min(...flight.part) + Math.max(...flight.arrive)) / 2;
  eachBird(flight, i => {
    flight.place(i, middle, here);
    assert.ok(Math.abs(here.x) / (eye.z - here.z) < PHONE * .97, `bird ${i} is out of frame`);
    assert.equal(Math.sign(here.x), perches[flight.order[i]].sign);
    flight.place(i, 0, last);
    for (let t = STEP; t <= HOMECOMING; t += STEP) {
      flight.place(i, t, here);
      const speed = here.distanceTo(last) / STEP;
      assert.ok(speed < (here.z > -7.4 ? 9 : 18), `bird ${i} at ${t.toFixed(2)} s flies ${speed.toFixed(1)} m/s`);
      assert.ok(here.distanceTo(eye) > 1.6, `bird ${i} at ${t.toFixed(2)}`);
      if (here.z > -8.2) assert.ok(here.y > 1.3 && here.y < 5.4, `bird ${i} at ${t.toFixed(2)}`);
      last.copy(here);
    }
    assert.ok(here.distanceTo(perches[flight.order[i]]) < 1e-9, 'the same thirty perches');
  });
  assert.ok(perches.filter(({ x, z }) => Math.abs(x) / (eye.z - z) < PHONE).length >= 10);
});

test('a resize during the finale redraws the birds for the new view, and only then', async () => {
  const { createFlock, HOMECOMING, perches } = await load();
  const scene = new Scene(), flock = createFlock(scene, perches), fresh = new Scene();
  const { instanceMatrix } = scene.children[0].children[0];
  flock.update(0, STEP, { homing: 10 }, false, 1.05);
  const { version } = instanceMatrix;
  flock.update(0, STEP, { homing: 10 }, false, 1.9);
  assert.equal(instanceMatrix.version, version, 'every wide view shares one composition');
  flock.update(0, STEP, { homing: 10 }, false, PHONE);
  createFlock(fresh, perches).update(0, STEP, { homing: 10 }, false, PHONE);
  assert.deepEqual(instanceMatrix.array, fresh.children[0].children[0].instanceMatrix.array);
  flock.update(0, STEP, { homing: HOMECOMING }, false, PHONE);
  assert.ok(flock.settled());
});

test('priming draws both materials once without showing anything', async () => {
  const { createFlock, perches } = await load();
  const scene = new Scene(), flock = createFlock(scene, perches), [root] = scene.children;
  const [birds, lights] = root.children, matrix = new Matrix4(), size = new Vector3();
  flock.prime(true);
  // The first frame after Enter also brings the shape of the view.
  flock.update(0, STEP, { homing: 0 }, false, PHONE);
  assert.ok(root.visible && birds.visible && lights.visible && flock.settled());
  assert.equal(birds.count, 30);
  assert.ok(lights.geometry.drawRange.count > 0);
  for (let i = 0; i < birds.count; i++) {
    birds.getMatrixAt(i, matrix);
    assert.equal(size.setFromMatrixScale(matrix).length(), 0);
  }
  const { power } = lights.geometry.attributes;
  for (let i = 0; i < power.count; i++) assert.equal(power.getX(i), 0);
  flock.prime(false);
  assert.equal(root.visible, false);
  flock.update(0, STEP, { homing: 5 }, false, PHONE);
  flock.prime(true);
  flock.prime(false);
  assert.ok(root.visible, 'priming never hides birds in flight');
});

test('the lights add colour and never close the open sky that the window shafts read', async () => {
  const { createFlock, perches } = await load();
  const scene = new Scene();
  createFlock(scene, perches);
  const { material } = scene.children[0].children[1];
  assert.equal(material.blending, CustomBlending);
  assert.equal(material.blendDst, OneFactor);
  assert.equal(material.blendSrcAlpha, ZeroFactor);
  assert.equal(material.blendDstAlpha, OneFactor);
});
