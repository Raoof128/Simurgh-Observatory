'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { initialFlight, advanceFlight, flightFix, createReplay } = require('../game/src/replay.js');
const { warmApproach } = require('../game/src/warm.js');

const legs = [
  { destination: 'station', capture: 30, limit: 3.5, radius: 1.2 },
  { destination: 'moon', capture: 34, limit: 3, radius: 1.05 },
];

// Run actual replay events and readouts. Only the browser and drawing surfaces are stubbed.
function flightDisplay(t, destination, compile = () => {}, start = true) {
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
    focus() { document.activeElement = this; }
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
      draws.push({ aspect: camera.aspect, position: camera.position.toArray(), yaw: camera.rotation.y });
    },
  };
  const audio = { flight() {}, mode() {}, stop() {}, cue() {} };
  const replay = createReplay(renderer, null, audio, () => {}, () => false, destination);
  t.after(() => replay.dispose());
  if (start) replay.start();
  const click = name => nodes.find(n => n.dataset.flight === name).dispatchEvent(new Event('click'));
  const speed = nodes.find(n => n.className === 'flight-gauge flight-speed');
  const call = speed.children.find(n => n.className === 'flight-call');
  const course = nodes.find(n => n.className === 'flight-course');
  const pad = name => nodes.find(n => n.dataset.fly === name);
  const body = nodes.find(n => n.id === 'flight-instructions');
  const brake = nodes.find(n => n.className === 'flight-gauge flight-range')
    .children.find(n => n.className === 'flight-call');
  const assist = nodes.find(n => n.dataset.flight === 'assist');
  return { root, draws, replay, click, call, course, pad, body, brake, assist, renderer };
}

function keydown(code, options = {}, target = window) {
  return target.dispatchEvent(Object.assign(new Event('keydown', { cancelable: true }), { code }, options));
}

test('lunar approach can still draw if shader preparation fails', async t => {
  const { replay, draws, root } = flightDisplay(t, 'moon', () => { throw new Error('compile failed'); });
  await new Promise(resolve => setImmediate(resolve));
  replay.frame(0, 0);
  assert.equal(root.dataset.phase, 'ready');
  assert.equal(draws.length, 1);
});

test('station can draw after failed preloading and still surfaces a fatal render error', async t => {
  const compile = () => { throw new Error('compile interrupted'); };
  const { replay, renderer, root, draws } = flightDisplay(t, 'station', compile, false);
  renderer.getContext = () => ({ isContextLost: () => false });
  await warmApproach(replay, renderer);
  replay.start();
  await new Promise(resolve => setImmediate(resolve));
  replay.frame(0, 0);
  assert.equal(root.dataset.phase, 'ready');
  assert.equal(draws.length, 1);
  renderer.render = () => { throw new Error('draw interrupted'); };
  assert.throws(() => replay.frame(.1, .1), /draw interrupted/);
});

test('station warm-up keeps context loss fatal, including loss during preparation', async () => {
  const error = new Error('compile interrupted');
  const failed = { ready: async () => { throw error; } };
  const renderer = { getContext: () => ({ isContextLost: () => true }) };
  await assert.rejects(warmApproach(failed, renderer), e => e === error);
  await assert.rejects(warmApproach(failed, { getContext: () => null }), e => e === error);
});

for (const { destination } of legs) {
  test(destination + ' cancels synthesized taps from a flight control hidden on contact', t => {
    const { root, replay, click, pad } = flightDisplay(t, destination);
    click('start');
    const brake = pad('brake');
    timedInput(brake, 'pointerdown', 0, { button: 0, pointerId: 18, pointerType: 'touch' });
    for (let i = 1; i <= 600 && root.dataset.phase === 'flying'; i++) replay.frame(i / 10, .1);
    assert.equal(root.dataset.phase, 'missed');
    timedInput(window, 'pointerup', 61000, { pointerId: 18, pointerType: 'touch' });
    const end = new Event('touchend', { cancelable: true });
    brake.dispatchEvent(end);
    assert.equal(end.defaultPrevented, true);
    assert.equal(root.dataset.phase, 'missed');
    click('start');
    assert.equal(root.dataset.phase, 'flying');
    replay.dispose();
    // Session-specific listeners must not survive a return to the deck.
    assert.equal(brake.dispatchEvent(new Event('touchend', { cancelable: true })), true);
  });
}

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

test('a steering tap expires at 100 ms while a held key stays active', t => {
  const { replay, draws, click, pad } = flightDisplay(t, 'moon');
  const expected = initialFlight('moon');
  const tap = () => pad('right').dispatchEvent(Object.assign(new Event('click'), { detail: 0 }));
  click('start');
  window.dispatchEvent(Object.assign(new Event('keydown'), { code: 'ArrowLeft' }));
  tap();
  replay.frame(.08, .08);
  replay.frame(.16, .08);
  // The opposing inputs cancel for 100 ms, then only Left remains.
  advanceFlight(expected, .08);
  advanceFlight(expected, .02);
  advanceFlight(expected, .06, -1);
  assert.ok(Math.abs(draws.at(-1).position[0] - expected.x) < 1e-10);

  tap();
  for (let i = 1; i <= 4; i++) {
    replay.frame(.16 + i / 30, 1 / 30);
    advanceFlight(expected, 1 / 30, i <= 3 ? 0 : -1);
  }
  assert.ok(Math.abs(draws.at(-1).position[0] - expected.x) < 1e-10);
});

function timedInput(target, type, time, fields) {
  const event = Object.assign(new Event(type, { cancelable: true }), fields);
  Object.defineProperty(event, 'timeStamp', { value: time });
  target.dispatchEvent(event);
}

for (const { destination } of legs) {
  test(destination + ' recovers a short touch exactly once, even across a zero step', t => {
    const { replay, click, pad, draws } = flightDisplay(t, destination);
    const expected = initialFlight(destination);
    click('start');
    timedInput(pad('right'), 'pointerdown', 20, { button: 0, pointerId: 1, pointerType: 'touch' });
    replay.frame(0, 0);
    timedInput(window, 'pointerup', 80, { pointerId: 1 });
    timedInput(window, 'lostpointercapture', 81, { pointerId: 1 });
    timedInput(pad('right'), 'click', 82, { detail: 1 });
    replay.frame(.1, .1);
    advanceFlight(expected, .06, 1);
    advanceFlight(expected, .04);
    assert.ok(Math.abs(draws.at(-1).position[0] - expected.x) < 1e-10);
    replay.frame(.2, .1);
    advanceFlight(expected, .1);
    assert.ok(Math.abs(draws.at(-1).position[0] - expected.x) < 1e-10);
  });

  test(destination + ' applies a brief keyboard correction that takes over from assist', t => {
    const { replay, click, draws } = flightDisplay(t, destination);
    const expected = initialFlight(destination);
    click('assist');
    timedInput(window, 'keydown', 10, { code: 'KeyA' });
    timedInput(window, 'keyup', 45, { code: 'KeyA' });
    replay.frame(.1, .1);
    advanceFlight(expected, .035, -1);
    advanceFlight(expected, .065);
    assert.ok(Math.abs(draws.at(-1).position[0] - expected.x) < 1e-10);
  });
}

test('overlapping inputs expire independently while assistive commands stay active', t => {
  const { replay, click, pad, draws } = flightDisplay(t, 'moon');
  const expected = initialFlight('moon');
  click('start');
  timedInput(pad('up'), 'click', 5, { detail: 0 });
  timedInput(pad('right'), 'click', 6, { detail: 0 });
  timedInput(window, 'keydown', 10, { code: 'KeyA' });
  timedInput(pad('down'), 'pointerdown', 10, { button: 0, pointerId: 1 });
  timedInput(window, 'keyup', 40, { code: 'KeyA' });
  timedInput(window, 'pointerup', 70, { pointerId: 1 });
  replay.frame(.1, .1);
  advanceFlight(expected, .03);
  advanceFlight(expected, .03, 1);
  advanceFlight(expected, .04, 1, 1);
  for (const [i, value] of [expected.x, .5 + expected.y].entries()) {
    assert.ok(Math.abs(draws.at(-1).position[i] - value) < 1e-10);
  }
});

test('cancel, capture loss, shortcuts and pause never add a steering tap', t => {
  const { replay, click, pad, draws } = flightDisplay(t, 'station');
  const expected = initialFlight('station');
  const down = () => timedInput(pad('up'), 'pointerdown', 10, { button: 0, pointerId: 1 });
  click('start');
  down();
  timedInput(window, 'pointerup', 50, { pointerId: 1 });
  click('pause');
  click('resume');
  for (const type of ['pointercancel', 'lostpointercapture']) {
    down();
    timedInput(window, type, 50, { pointerId: 1 });
    timedInput(window, 'pointerup', 51, { pointerId: 1 });
  }
  timedInput(window, 'keydown', 60, { code: 'KeyD' });
  timedInput(window, 'keyup', 80, { code: 'KeyD', ctrlKey: true });
  timedInput(window, 'keydown', 90, { code: 'KeyD' });
  timedInput(window, 'keyup', 110, { code: 'KeyD' });
  keydown('MetaLeft', { metaKey: true });
  replay.frame(.1, .1);
  advanceFlight(expected, .1);
  assert.deepEqual(draws.at(-1).position, [expected.x, .5 + expected.y, 9 + expected.range]);
});

test('touch steering survives Command and pause clears all steering without changing yaw', t => {
  const { root, draws, replay, click, pad } = flightDisplay(t, 'moon');
  const expected = initialFlight('moon');
  const touch = (name, pointerId) => pad(name).dispatchEvent(Object.assign(
    new Event('pointerdown'), { button: 0, pointerId, pointerType: 'touch' }));
  function step(side, lift) {
    replay.frame((draws.length + 1) / 10, .1);
    advanceFlight(expected, .1, side, lift);
    const { position, yaw } = draws.at(-1);
    assert.deepEqual(position, [expected.x, .5 + expected.y, 9 + expected.range]);
    assert.equal(yaw, 0);
  }
  click('start');
  touch('left', 1);
  touch('up', 2);
  keydown('KeyD');
  step(0, 1);
  // macOS may omit the KeyD release while Command is held.
  assert.equal(keydown('MetaLeft', { metaKey: true }), true);
  step(-1, 1);
  window.dispatchEvent(Object.assign(new Event('pointercancel'), { pointerId: 2 }));
  step(-1, 0);
  window.dispatchEvent(Object.assign(new Event('lostpointercapture'), { pointerId: 1 }));
  step(0, 0);
  touch('down', 3);
  keydown('ArrowRight');
  step(1, -1);
  window.dispatchEvent(Object.assign(new Event('pointerup'), { pointerId: 3 }));
  step(1, 0);
  touch('down', 4);
  keydown('Escape');
  keydown('Escape', { repeat: true });
  assert.equal(root.dataset.phase, 'paused');
  assert.equal(keydown('NumpadEnter', { repeat: true }), false);
  keydown('Escape');
  keydown('ArrowRight', { repeat: true });
  step(0, 0);
  window.dispatchEvent(new Event('blur'));
  assert.equal(root.dataset.phase, 'paused');
  click('resume');
  document.hidden = true;
  document.dispatchEvent(new Event('visibilitychange'));
  keydown('Escape');
  assert.equal(root.dataset.phase, 'paused');
  document.hidden = false;
  click('resume');
  step(0, 0);
});

for (const { destination, capture, limit, radius } of legs) {
  test(destination + ' redraws a retry once when blurred before its first frame', async t => {
    const { replay, root, draws, brake, click } = flightDisplay(t, destination);
    await new Promise(resolve => setImmediate(resolve));
    replay.frame(0, 0);
    const start = draws.at(-1);
    click('start');
    for (let i = 1; i <= 300 && root.dataset.phase === 'flying'; i++) replay.frame(i / 10, .1);
    assert.equal(root.dataset.phase, 'missed');
    assert.equal(draws.at(-1).position[2], 9);

    const count = draws.length;
    click('start');
    window.dispatchEvent(new Event('blur'));
    replay.frame(31, .1);
    assert.equal(root.dataset.phase, 'paused');
    assert.equal(brake.textContent, 'Brake at ' + capture + ' m');
    assert.deepEqual(draws.at(-1), start);
    replay.frame(32, .1);
    assert.equal(draws.length, count + 1);

    click('resume');
    replay.frame(32.1, .1);
    const expected = initialFlight(destination);
    advanceFlight(expected, .1);
    assert.deepEqual(draws.at(-1).position, [expected.x, .5 + expected.y, 9 + expected.range]);
    assert.equal(draws.length, count + 2);
  });

  test(destination + ' refreshes manual guidance and preserves an immediate pause', t => {
    const { replay, root, body, brake, draws, click, assist } = flightDisplay(t, destination);
    const initial = initialFlight(destination);
    global.matchMedia = query => ({ matches: query.includes('760px') && window.innerWidth <= 760 });
    assert.match(body.textContent, /hold Space/);
    window.innerWidth = 640;
    replay.resize();
    assert.match(body.textContent, /hold Brake/);
    assert.match(body.textContent, /Flight assist/);
    assert.equal(assist.hidden, false);
    click('start');
    window.dispatchEvent(new Event('blur'));
    assert.equal(assist.hidden, true);
    assert.match(body.textContent, /Hold Brake/);
    assert.doesNotMatch(body.textContent, /Flight assist/);
    assert.ok(body.textContent.includes(capture + ' m'));
    assert.ok(body.textContent.includes(limit + ' m/s'));
    window.innerWidth = 1280;
    replay.resize();
    replay.frame(0, .01);
    assert.match(body.textContent, /WASD or arrows/);
    assert.match(body.textContent, /Hold Space/);
    assert.doesNotMatch(body.textContent, /Flight assist/);
    assert.deepEqual(draws.at(-1).position, [initial.x, .5 + initial.y, 9 + initial.range]);
    click('resume');
    for (let i = 1; i <= 300 && root.dataset.phase === 'flying'; i++) replay.frame(i / 10, .1);
    assert.equal(root.dataset.phase, 'missed');
    assert.equal(assist.hidden, false);
    click('assist');
    click('pause');
    const hold = body.textContent;
    assert.match(hold, /Flight assist is holding your course/);
    window.innerWidth = 640;
    replay.resize();
    replay.frame(30, .01);
    assert.equal(body.textContent, hold);
    assert.deepEqual(draws.at(-1).position, [initial.x, .5 + initial.y, 9 + initial.range]);
    click('resume');
    let braking = false;
    for (let i = 1; i <= 2800 && root.dataset.phase === 'flying'; i++) {
      replay.frame(30 + i / 120, 1 / 120);
      assert.doesNotMatch(brake.textContent, /^(Hold brake|Keep braking)$/);
      if (brake.textContent === 'Braking') braking = true;
    }
    assert.ok(braking);
    assert.equal(root.dataset.phase, 'docked');
  });

  test(destination + ' requires a fresh press to retry or continue after holding keypad brake', t => {
    const { root, replay, click, pad, call } = flightDisplay(t, destination);
    function brakeToContact(action) {
      const brake = pad('brake');
      brake.focus();
      assert.equal(keydown('NumpadEnter', {}, brake), false);
      for (let i = 0; i < 300 && root.dataset.phase === 'flying'; i++) replay.frame(i / 10, .1);
      assert.equal(document.activeElement.dataset.flight, action);
      for (const code of ['Space', 'Enter', 'NumpadEnter']) {
        assert.equal(keydown(code, { repeat: true }), false, code + ' repeated onto ' + action);
      }
      window.dispatchEvent(Object.assign(new Event('keyup'), { code: 'NumpadEnter' }));
    }
    click('start');
    brakeToContact('start');
    assert.equal(root.dataset.phase, 'missed');
    assert.equal(call.textContent, 'Speed safe');
    click('assist');
    for (let i = 0; i < 300 && call.textContent !== 'Safe to dock'; i++) replay.frame(i / 10, .1);
    click('manual');
    brakeToContact('continue');
    assert.equal(root.dataset.phase, 'docked');
    assert.equal(keydown('NumpadEnter'), true);
    click('continue');
    assert.equal(root.dataset.phase, 'off');
  });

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
