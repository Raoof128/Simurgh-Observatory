'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { initialFlight, advanceFlight, flightFix, createReplay } = require('../game/src/replay.js');

const legs = [
  { destination: 'station', capture: 30, limit: 3.5, radius: 1.2 },
  { destination: 'moon', capture: 34, limit: 3, radius: 1.05 },
];

// Run actual replay events and readouts. Only the browser and drawing surfaces are stubbed.
function flightDisplay(t, destination, compile = () => {}) {
  const pen = new Proxy(() => {}, { get: () => pen, apply: () => pen });
  const nodes = [];
  class Element extends EventTarget {
    dataset = {};
    style = { setProperty() {} };
    classList = { add() {}, remove() {}, toggle() {} };
    children = [];
    append(child) { this.children.push(child); }
    getContext() { return pen; }
    replaceChildren() { this.children = []; }
    focus() {}
    setAttribute() {}
  }
  const root = new Element();
  global.window = Object.assign(new EventTarget(), { innerWidth: 1280, innerHeight: 720 });
  global.document = Object.assign(new EventTarget(), {
    getElementById: () => root,
    createElement() {
      const node = new Element();
      nodes.push(node);
      return node;
    },
  });
  global.matchMedia = () => ({ matches: false });
  t.after(() => {
    delete global.window;
    delete global.document;
    delete global.matchMedia;
  });
  const draws = [];
  const renderer = {
    info: { programs: [] }, compile,
    render(scene, camera) {
      draws.push({ aspect: camera.aspect, position: camera.position.toArray() });
    },
  };
  const audio = { flight() {}, mode() {}, stop() {}, cue() {} };
  const replay = createReplay(renderer, null, audio, () => {}, () => false, destination);
  t.after(() => replay.dispose());
  replay.start();
  const click = name => nodes.find(n => n.dataset.flight === name).dispatchEvent(new Event('click'));
  const speed = nodes.find(n => n.className === 'flight-gauge flight-speed');
  const call = speed.children.find(n => n.className === 'flight-call');
  const course = nodes.find(n => n.className === 'flight-course');
  const pad = name => nodes.find(n => n.dataset.fly === name);
  return { root, draws, replay, click, call, course, pad };
}

test('lunar approach can still draw if shader preparation fails', async t => {
  const { replay, draws, root } = flightDisplay(t, 'moon', () => { throw new Error('compile failed'); });
  await new Promise(resolve => setImmediate(resolve));
  replay.frame(0, 0);
  assert.equal(root.dataset.phase, 'ready');
  assert.equal(draws.length, 1);
});

test('non-pointer steering gives a short input without repeating a physical press', t => {
  const { replay, draws, click, pad } = flightDisplay(t, 'moon');
  click('start');
  const press = detail => pad('right').dispatchEvent(Object.assign(new Event('click'), { detail }));
  press(1);
  replay.frame(.1, .1);
  const first = draws.at(-1).position[0];
  assert.ok(first < 2.1, 'pointer release must not trigger a second steer');
  press(0);
  replay.frame(.2, .1);
  assert.ok(draws.at(-1).position[0] > first);
  for (let i = 3; i <= 14; i++) replay.frame(i / 10, .1);
  assert.ok(draws.at(-1).position[0] < first, 'steering must release');
});

for (const { destination, capture, limit, radius } of legs) {
  test(destination + ' holds a focused brake until keyup and releases it on pause', t => {
    const { root, click, pad, replay, call } = flightDisplay(t, destination);
    const brake = pad('brake');
    function hold(code) {
      const event = Object.assign(new Event('keydown', { cancelable: true }), { code });
      brake.dispatchEvent(event);
      assert.ok(event.defaultPrevented);
    }
    click('start');
    hold('Enter');
    click('pause');
    click('resume');
    hold('Space');
    window.dispatchEvent(Object.assign(new Event('keyup'), { code: 'Space' }));
    for (let i = 0; i < 400 && root.dataset.phase === 'flying'; i++) replay.frame(i / 15, 1 / 15);
    assert.equal(root.dataset.phase, 'missed');
    assert.notEqual(call.textContent, 'Speed safe');
    click('start');
    hold('Space');
    for (let i = 0; i < 400 && root.dataset.phase === 'flying'; i++) replay.frame(i / 15, 1 / 15);
    assert.equal(call.textContent, 'Speed safe');
  });

  test(destination + ' distinguishes safe speed from docking clearance and redraws a paused resize', t => {
    const { root, draws, replay, click, call, course } = flightDisplay(t, destination);
    click('start');
    window.dispatchEvent(Object.assign(new Event('keydown'), { code: 'Space' }));
    let safeButOffCourse = false;
    for (let i = 0; i < 450 && root.dataset.phase === 'flying'; i++) {
      replay.frame(i / 15, 1 / 15);
      if (root.dataset.phase !== 'flying' || course.textContent === 'Aligned') continue;
      assert.notEqual(call.textContent, 'Safe to dock');
      if (!safeButOffCourse && call.textContent === 'Speed safe') {
        safeButOffCourse = true;
        click('pause');
        const count = draws.length;
        window.innerWidth = 390;
        window.innerHeight = 844;
        replay.resize();
        replay.frame(i / 15 + .01, .01);
        replay.frame(i / 15 + .02, .01);
        assert.equal(root.dataset.phase, 'paused');
        assert.equal(draws.length, count + 1);
        assert.equal(draws.at(-1).aspect, 390 / 844);
        assert.deepEqual(draws.at(-1).position, draws.at(-2).position);
        click('resume');
        window.dispatchEvent(Object.assign(new Event('keydown'), { code: 'Space' }));
      }
    }
    assert.ok(safeButOffCourse);
    assert.equal(root.dataset.phase, 'missed');
    click('assist');
    let clearance = false;
    for (let i = 0; i < 450 && root.dataset.phase === 'flying'; i++) {
      replay.frame(30 + i / 15, 1 / 15);
      if (root.dataset.phase === 'flying' && call.textContent === 'Safe to dock') {
        assert.equal(course.textContent, 'Aligned');
        clearance = true;
      }
    }
    assert.ok(clearance);
    assert.equal(root.dataset.phase, 'docked');
  });

  test(destination + ' assist flies the entire approach at different frame rates', () => {
    const times = [];
    for (const hz of [10, 24, 30, 60, 120, 144]) {
      const f = initialFlight(destination, true);
      let elapsed = 0, crossings = 0;
      assert.equal(f.range, 139);
      assert.equal(flightFix(f).docked, false);
      for (let i = 0; i < 26 * hz && f.range; i++) {
        const before = { ...f };
        advanceFlight(f, 1 / hz);
        elapsed += 1 / hz;
        assert.ok(before.range > f.range && f.range >= 0);
        assert.ok(Math.abs(f.x - before.x) <= 3.8 / hz);
        assert.ok(Math.abs(f.y - before.y) <= 2.5 / hz);
        if (f.range > capture) assert.equal(f.braking, false);
        if (f.braking && !before.braking) crossings++;
        if (f.range) assert.equal(flightFix(f).docked, false);
      }
      assert.equal(crossings, 1);
      assert.equal(flightFix(f).docked, true);
      assert.ok(f.speed <= limit);
      assert.ok(elapsed >= 18 && elapsed <= 25);
      assert.ok(Math.hypot(f.x, f.y) < .01);
      times.push(elapsed);
      const landed = { ...f };
      advanceFlight(f, 1, -1, 1);
      assert.deepEqual(f, landed);
    }
    assert.ok(Math.max(...times) - Math.min(...times) <= .12);
  });

  test(destination + ' is landable by following only the displayed steering and range', () => {
    for (const hz of [10, 24, 30, 60, 144]) {
      const f = initialFlight(destination);
      let side = 0, lift = 0, brake = false;
      const seen = new Set();
      for (let i = 0; i < 26 * hz && f.range; i++) {
        if (i % Math.max(1, Math.round(hz * .15)) === 0) {
          const { course } = flightFix(f);
          seen.add(course);
          side = Number(course === 'Steer right') - Number(course === 'Steer left');
          lift = Number(course === 'Steer up') - Number(course === 'Steer down');
          brake = Math.ceil(f.range) <= capture;
        }
        advanceFlight(f, 1 / hz, side, lift, brake);
      }
      assert.ok(seen.size >= 3);
      assert.equal(flightFix(f).docked, true, JSON.stringify({ hz, f }));
    }
  });

  test(destination + ' rejects overspeed, a missed alignment and an unfinished approach', () => {
    // Holding brake from launch must not be a substitute for steering.
    const idle = initialFlight(destination);
    for (let i = 0; i < 300 && idle.range; i++) advanceFlight(idle, .1, 0, 0, true);
    assert.equal(idle.range, 0);
    assert.equal(flightFix(idle).safe, true);
    assert.equal(flightFix(idle).aligned, false);
    assert.equal(flightFix(idle).docked, false);
    const f = initialFlight(destination);
    for (let i = 0; i < 300 && f.range; i++) advanceFlight(f, .1, 0, 0, false);
    assert.equal(f.range, 0);
    assert.equal(flightFix(f).docked, false);
    f.x = 0;
    f.y = 0;
    assert.equal(flightFix(f).docked, false);
    f.speed = limit;
    f.x = radius;
    assert.equal(flightFix(f).docked, true);
    f.x += .0001;
    assert.equal(flightFix(f).docked, false);
    f.x = 0;
    f.range = .0001;
    assert.equal(flightFix(f).docked, false);
  });
}

test('no hidden destination, unstable timestep or invalid actuator changes the campaign', () => {
  for (const name of ['deck', 'sandbox', 'constructor', '__proto__', '', {}, ['moon']]) {
    assert.throws(() => initialFlight(name), RangeError);
  }
  const baseline = initialFlight('station');
  const f = { ...baseline };
  for (const dt of [NaN, Infinity, 0, -1]) advanceFlight(f, dt, 1, 1, true);
  assert.deepEqual(f, baseline);
  advanceFlight(f, 3600, NaN, Infinity, true);
  advanceFlight(baseline, .1);
  assert.deepEqual(f, baseline);
});
