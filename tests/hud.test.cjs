'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const v8 = require('node:v8');
const vm = require('node:vm');
const model = require('../plan/prototype/model.js');
const { stations, objective, available } = require('../game/src/stations.js');
const { lunarStops } = require('../game/src/lunar-motion.js');
const { slotStatus } = require('../game/src/slot.js');
const { places } = require('../game/src/glyphs.js');
const {
  VIEW, wrap, heading, bearing, offset, slotView, eventView, stepView, steps, layout, createEvents, createScale, createHud,
} = require('../game/src/hud.js');

const close = (a, b, message) => assert.ok(Math.abs(a - b) < 1e-6, message ?? `${a} is not ${b}`);

test('turning until a place is ahead brings its mark to the middle of the scale', () => {
  for (const spots of [stations, lunarStops]) {
    for (const [id, { fx, fz }] of Object.entries(spots)) {
      for (const [x, z] of [[0, 3.35], [-5, -1], [4, 9]]) {
        // The same turn that Vega gives the pilot.
        const yaw = Math.atan2(x - fx, z - fz);
        close(wrap(bearing(fx - x, fz - z) - heading(yaw)), 0, id);
        // A target to the pilot's right is right of the middle.
        assert.ok(wrap(bearing(fx - x, fz - z) - heading(yaw + .3)) > 0, id);
      }
    }
  }
  close(heading(0), 0);
  close(heading(-Math.PI / 2), 90);
  // Yaw keeps its sign over whole turns, so both ends of the range must agree.
  close(wrap(heading(5) - heading(5 - 2 * Math.PI)), 0);
  for (const angle of [-540, -180, 180, 540]) assert.equal(wrap(angle), -180);
});

test('an objective outside the window waits at the nearer end and keeps its side behind the pilot', () => {
  assert.equal(offset(12, 54), 12);
  assert.equal(offset(-90, 54), -54);
  assert.equal(offset(90, 54), 54);
  assert.equal(offset(-178, 54, 1), 54);
  assert.equal(offset(178, 54, -1), -54);
  assert.equal(offset(-160, 54, 1), -54);
});

test('every scene shows the slot in words and never a free seat or a C', () => {
  const todo = [model.initial()], seen = new Set(), words = new Set();
  const actions = ['USE', 'PAIR', 'EXTRA', 'QUEUE', 'WITHDRAW', 'RELEASE', 'RETRY', 'ARCHIVE', 'LEFT', 'RIGHT',
    'EARLY', 'MIDDLE', 'LATE', 'STEP', 'BACK', 'CHECK', 'BRIGHT', 'DENIED', 'FILE', 'TRACE', 'SHUTDOWN',
    'IGNORE', 'ISOLATE', 'AGAIN'];
  while (todo.length) {
    const state = todo.pop(), key = JSON.stringify(state);
    if (seen.has(key)) continue;
    seen.add(key);
    const view = slotView(slotStatus(state));
    words.add(state.scene + ' ' + view.holder + ' ' + view.word);
    assert.equal(view.word.toLowerCase(), view.status);
    assert.match(view.label, /^Your last slot, (held by A|frozen with A|spent on [AB])$/);
    for (const action of actions) todo.push(model.step(state, action));
  }
  const scenes = ['deck', 'approved', 'pair', 'extra', 'queue', 'comparison', 'gate', 'trace', 'proof', 'contain'];
  assert.deepEqual([...words].sort(), [...scenes.map(scene => scene + ' A Held'),
    'outcome A Frozen', 'outcome A Spent', 'solved B Spent'].sort());
});

test('stepping through a saved trace never moves the pilot\'s own slot', () => {
  let state = model.initial();
  for (const action of ['USE', 'PAIR', 'EXTRA', 'QUEUE', 'WITHDRAW', 'ARCHIVE', 'RIGHT']) state = model.step(state, action);
  assert.equal(state.scene, 'trace');
  const own = JSON.stringify(slotView(slotStatus(state)));
  const seen = new Set();
  for (const trial of ['EARLY', 'MIDDLE', 'LATE', 'MIDDLE']) {
    state = model.step(state, trial);
    for (const action of [...Array(12).fill('STEP'), ...Array(12).fill('BACK')]) {
      state = model.step(state, action);
      seen.add(state.row + ' ' + state.index);
      assert.equal(JSON.stringify(slotView(slotStatus(state))), own);
    }
  }
  // The walk really did visit all three records and more than their ends.
  assert.equal(new Set([...seen].map(key => key[0])).size, 3);
  assert.ok(seen.size > 9);
});

test('an unknown or impossible slot shows nothing at all', () => {
  for (const slot of [undefined, null, {}, slotStatus({}), slotStatus({ scene: 'solved', policy: 'IGNORE' }),
    { holder: 'C', status: 'held' }, { holder: 'A', status: 'free' }, { holder: '', status: 'spent' },
    { holder: 'A', status: 'toString' }]) assert.equal(slotView(slot), null);
});

test('every station event has a plate with the same words and a mark that exists', () => {
  const words = ['Lab sealed', 'Order recovered', 'Lab powered', 'Return sealed', 'Crossing open',
    'Slot spent · A', 'Slot spent · B', 'Slot frozen · A', 'Log recovered'];
  const source = require('node:fs').readFileSync(require.resolve('../game/src/slot.js'), 'utf8');
  for (const [, text] of source.matchAll(/return '([A-Z][a-z]+ [a-z]+)/g)) {
    assert.ok(words.some(word => word.startsWith(text)), 'No plate for ' + text);
  }
  for (const word of words) {
    const event = eventView(word, 'fuel');
    assert.equal(event.words, word);
    assert.equal(event.text + (event.token && ' · ' + event.token), word);
    if (event.token) assert.equal(event.tone, 'slot');
    else assert.ok(places.includes(event.mark), word);
    assert.equal(event.tone === 'sealed', word.endsWith('sealed'));
  }
  for (const word of ['', undefined, 'Slot spent · C', 'Slot freed · A', 'toString']) assert.equal(eventView(word), null);
});

test('the step counts the mission and never looks like the number of a place', () => {
  assert.deepEqual(stepView('04   /   Gate overlook', 8), { step: 'Step 4 of 8', place: 'Gate overlook' });
  // No fixed count, so no number.
  assert.deepEqual(stepView('Lunar data centre', 3), { step: '', place: 'Lunar data centre' });
  assert.deepEqual(stepView('Log 02   /   Fuel pumps', 8), { step: '', place: 'Fuel pumps' });
  assert.deepEqual(stepView('Shift complete', 8), { step: '', place: 'Shift complete' });
});

// Follows every order that the consoles accept. The two barriers come down in
// the same way as in dispatch() and unlock() in main.js.
test('step N of 8 is true on every path through the station, including each retry', context => {
  const { briefing } = require('../game/src/brief.js');
  // The page loads the model as a global, and the briefing reads it there.
  const outside = globalThis.SimGame;
  globalThis.SimGame = model;
  context.after(() => { globalThis.SimGame = outside; });
  const actions = ['USE', 'PAIR', 'EXTRA', 'QUEUE', 'WITHDRAW', 'RELEASE', 'RETRY', 'ARCHIVE', 'LEFT', 'RIGHT',
    'EARLY', 'MIDDLE', 'LATE', 'STEP', 'BACK', 'CHECK', 'BRIGHT', 'DENIED', 'FILE', 'TRACE', 'SHUTDOWN',
    'IGNORE', 'ISOLATE', 'AGAIN'];
  const number = ({ state, breach }) => {
    if (state.scene === 'solved' && !breach) return 8;
    const [id] = objective(state.scene, breach, new Set());
    const { step, place } = stepView(briefing(state, breach, id, new Set())[0], steps.station);
    assert.equal(place, stations[id].name);
    return Number(/^Step (\d) of 8$/.exec(step)[1]);
  };
  const first = { state: model.initial(), breach: '', crossed: false };
  const todo = [[first, [1]]], seen = new Set(), full = [], reached = new Set();
  while (todo.length) {
    const [now, path] = todo.pop(), key = JSON.stringify(now);
    if (seen.has(key)) continue;
    seen.add(key);
    reached.add(path.at(-1));
    const next = [];
    if (now.breach === 'recorder') next.push({ ...now, breach: 'rover' });
    else if (now.breach) next.push({ ...now, breach: '', crossed: now.breach === 'rail' });
    else for (const action of actions) {
      const state = model.step(now.state, action);
      if (state === now.state) continue;
      const rail = action === 'FILE' && state.scene === 'contain' && !now.crossed;
      next.push({ ...now, state, breach: action === 'ARCHIVE' ? 'recorder' : rail ? 'rail' : '' });
    }
    for (const step of next) {
      const at = number(step), last = path.at(-1);
      // Forward by one, or back to a place that this pilot has already been.
      assert.ok(at === last || at === last + 1 || path.includes(at) || path.includes(at - 1), path + ' then ' + at);
      const trail = at === last ? path : [...path, at];
      if (at === 8) full.push(trail);
      todo.push([step, trail]);
    }
  }
  assert.deepEqual([...reached].sort(), [1, 2, 3, 4, 5, 6, 7, 8]);
  // Nobody reaches the aircraft without all seven steps before it.
  assert.ok(full.length);
  for (const trail of full) assert.equal(new Set(trail).size, 8);
});

test('both totals match the stages that the game really has', () => {
  const read = name => require('node:fs').readFileSync(require.resolve('../game/src/' + name), 'utf8');
  const main = read('main.js'), orders = main.slice(main.indexOf('const orders = {'));
  const numbers = text => new Set([...text.matchAll(/'(\d\d)(?:'|   \/)/g)].map(match => Number(match[1])));
  const moon = numbers(orders.slice(0, orders.indexOf('};')));
  assert.deepEqual([...moon], Array.from({ length: steps.moon }, (_, i) => i + 1));
  assert.equal(moon.size, Object.keys(lunarStops).length);
  assert.match(main, /'08 {3}\/ {3}Aircraft'/);
  assert.equal(Math.max(...numbers(read('brief.js'))) + 1, steps.station);
});

test('the arrangement follows the window, the pointer and the interface scale alike', () => {
  // Width and height in pixels, the root size and the pointer.
  const fit = (w, h, rem, touch = false) => layout(w / rem, h / rem, touch).split(' ');
  assert.deepEqual(fit(1920, 1080, 20), ['desk']);
  assert.deepEqual(fit(1280, 720, 16), ['desk']);
  assert.deepEqual(fit(390, 844, 16, true), ['tall', 'pad', 'mid']);
  assert.deepEqual(fit(844, 390, 16, true), ['low', 'pad', 'mid']);
  // A larger scale and a smaller window are the same thing to the display.
  assert.deepEqual(fit(1280, 720, 24), fit(853, 480, 16));
  assert.ok(fit(844, 390, 24, true).includes('tiny'));
  assert.ok(fit(390, 844, 24, true).includes('tiny'));
  for (const [w, h] of [[320, 568], [390, 844], [844, 390], [768, 1024], [1024, 768], [1920, 1080]]) {
    for (const rem of [16, 18.4, 20.8, 24]) {
      const names = fit(w, h, rem, true);
      assert.ok(names.includes('pad'), 'Touch always has the movement pad');
      assert.equal(names.filter(name => ['desk', 'tall', 'low'].includes(name)).length, 1);
    }
  }
});

function cockpit(t) {
  const node = () => Object.assign(new EventTarget(), {
    dataset: {}, style: { setProperty() {} }, classList: { toggle() {} },
    firstChild: { data: '' }, children: [], clientWidth: 1280, clientHeight: 720,
    setAttribute() {}, append(...children) { this.children.push(...children); },
    replaceChildren(...children) { this.children = children; },
  });
  const nodes = new Map();
  function get(id) {
    if (!nodes.has(id)) nodes.set(id, node());
    return nodes.get(id);
  }
  get('waypoint').firstElementChild = node();
  get('waypoint').lastElementChild = node();
  get('tape').parentElement = node();
  const primary = Object.assign(new EventTarget(), { matches: false });
  const doc = Object.assign(new EventTarget(), {
    getElementById: get, createElement: node, createElementNS: node, createTextNode: data => ({ data }),
    defaultView: { matchMedia: () => primary },
  });
  let resize;
  const globals = {
    getComputedStyle: () => ({ fontSize: '16px' }),
    MutationObserver: class { observe() {} },
    ResizeObserver: class { constructor(run) { resize = run; } observe() {} },
  };
  for (const [name, value] of Object.entries(globals)) {
    const prior = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, { value, configurable: true });
    t.after(() => prior ? Object.defineProperty(globalThis, name, prior) : delete globalThis[name]);
  }
  const hud = createHud({ panel: get('panel'), reduced: () => true }, doc);
  resize();
  return { hud, get, resize, primary, doc };
}

test('the completed lunar objective drops the previous distance even with the direction strip hidden', t => {
  const { hud, get } = cockpit(t);
  const { x, z } = lunarStops.core;
  const distance = () => get('stage').children.find(el => el.className === 'range')?.firstChild.data ?? '';
  hud.moon('core', '03   /   Vesper core');
  hud.sight(x, z, 0, 0);
  assert.equal(distance(), ', 2 m');
  hud.moon(null, 'Lunar data centre');
  hud.sight(x, z + 10, 0, 0);
  assert.equal(distance(), '');
  hud.moon('core', '03   /   Vesper core');
  hud.sight(x, z, 0, 0);
  assert.equal(distance(), ', 2 m');
});

test('a large hybrid display follows the last pointer while retaining narrow-screen controls', t => {
  const { get, resize, primary, doc } = cockpit(t);
  const fit = () => get('hud').dataset.fit;
  const press = pointerType => doc.dispatchEvent(Object.assign(new Event('pointerdown'), { pointerType }));
  assert.equal(fit(), 'desk');
  press('touch');
  assert.match(fit(), /\bpad\b/);
  resize();
  doc.dispatchEvent(new Event('keydown'));
  assert.match(fit(), /\bpad\b/);
  press('mouse');
  assert.equal(fit(), 'desk');
  primary.matches = true;
  primary.dispatchEvent(new Event('change'));
  assert.match(fit(), /\bpad\b/);
  get('hud').clientWidth = 390;
  resize();
  press('mouse');
  assert.match(fit(), /\btall pad\b/);
});

function clock() {
  let time = 0, id = 0;
  const jobs = new Map(), log = [];
  return {
    log,
    options: {
      hold: 900, rest: 200, read: 450, now: () => time,
      later: (run, ms) => { jobs.set(++id, [time + ms, run]); return id; },
      cancel: key => jobs.delete(key),
    },
    show: event => log.push([time, event.words]),
    hide: () => log.push([time, '']),
    pass(ms) {
      const end = time + ms;
      for (;;) {
        const [key, job] = [...jobs].sort((a, b) => a[1][0] - b[1][0])[0] ?? [];
        if (!job || job[0] > end) break;
        jobs.delete(key);
        time = job[0];
        job[1]();
      }
      time = end;
    },
  };
}
const plate = words => eventView(words, 'rail');

test('one plate shows at a time, for less than a second', () => {
  const t = clock(), events = createEvents(t.show, t.hide, t.options);
  events.block(false);
  events.push(plate('Lab sealed'));
  events.push(plate('Order recovered'));
  t.pass(5000);
  assert.deepEqual(t.log, [[0, 'Lab sealed'], [900, ''], [1100, 'Order recovered'], [2000, '']]);
  events.push(null);
  t.pass(5000);
  assert.equal(t.log.length, 4);
});

test('a panel holds the news until it closes, and only the latest word on a subject', () => {
  const t = clock(), events = createEvents(t.show, t.hide, t.options);
  events.push(plate('Slot frozen · A'));
  events.push(plate('Log recovered'));
  events.push(plate('Slot spent · B'));
  t.pass(9000);
  assert.deepEqual(t.log, []);
  events.block(false);
  t.pass(5000);
  assert.deepEqual(t.log.map(([, words]) => words), ['Log recovered', '', 'Slot spent · B', '']);
});

test('a plate that a panel cuts short comes back once, but not one already read', () => {
  const t = clock(), events = createEvents(t.show, t.hide, t.options);
  const words = () => t.log.map(([, text]) => text).filter(Boolean);
  const cut = ms => { t.pass(ms); events.block(true); t.pass(3000); events.block(false); };
  events.block(false);
  events.push(plate('Lab powered'));
  cut(100);
  cut(300);
  t.pass(3000);
  assert.deepEqual(words(), ['Lab powered', 'Lab powered']);
  events.push(plate('Return sealed'));
  cut(500);
  t.pass(3000);
  assert.deepEqual(words().slice(2), ['Return sealed']);
});

test('old news never queues up behind a pilot who keeps opening panels', () => {
  const t = clock(), events = createEvents(t.show, t.hide, t.options);
  events.block(false);
  for (const words of ['Lab sealed', 'Order recovered', 'Lab powered', 'Return sealed']) {
    events.push(plate(words));
    t.pass(100);
    events.block(true);
    t.pass(2000);
    events.push(plate('Slot frozen · A'));
    events.retract('Slot');
    events.block(false);
    t.pass(1);
  }
  events.push(plate('Slot spent · B'));
  t.pass(3000);
  const words = t.log.map(([, text]) => text).filter(Boolean);
  assert.equal(words.at(-1), 'Slot spent · B');
  assert.equal(new Set(words).size, words.length);
});

test('a withdrawn result and a new shift leave nothing behind', () => {
  const t = clock(), events = createEvents(t.show, t.hide, t.options);
  events.push(plate('Slot frozen · A'));
  events.retract('Slot');
  events.push(plate('Return sealed'));
  events.clear();
  events.block(false);
  t.pass(3000);
  assert.deepEqual(t.log, []);
  events.push(plate('Slot spent · A'));
  t.pass(300);
  events.retract('Slot');
  t.pass(3000);
  assert.deepEqual(t.log.map(([, words]) => words), ['Slot spent · A', '']);
});

// Counts everything that would reach the page.
function page(spots) {
  let writes = 0;
  const node = () => ({
    folded: false,
    style: { set transform(value) { writes++; this.x = Number(/\((-?[\d.]+)px/.exec(value)[1]); } },
    classList: { toggle(name, on) { writes++; this[name] = on; } },
    dataset: new Proxy({}, { set(data, key, value) { writes++; data[key] = value; return true; } }),
  });
  const parts = {
    tape: node(), waypoint: node(),
    distance: { set data(value) { writes++; this.text = value; } },
  };
  const marks = Object.entries(spots).map(([id, { fx: x, fz: z }]) => ({ id, x, z, node: node() }));
  const scale = createScale(parts);
  scale.set(marks);
  scale.fit(5.6, 31, 55);
  return { ...parts, marks, scale, count: () => writes };
}

test('the marks sit at their true bearings and the objective carries its distance', () => {
  const { scale, tape, waypoint, distance, marks } = page(stations);
  scale.aim(marks.findIndex(({ id }) => id === 'recorder'));
  for (let yaw = -7; yaw < 7; yaw += .37) {
    scale.update(0, 3.35, yaw);
    for (const { x, z, node } of marks) {
      const turn = wrap(bearing(x, z - 3.35) - heading(yaw));
      assert.ok(Math.abs(tape.style.x + node.style.x - turn * 5.6) <= .5, `${turn} at ${yaw}`);
    }
    assert.ok(Math.abs(waypoint.style.x) <= VIEW / 2 * 5.6);
  }
  scale.update(0, 3.35, 0);
  assert.equal(distance.text, '8 m');
  assert.equal(waypoint.dataset.side, 'left');
  scale.update(0, 3.35, .9);
  assert.equal(waypoint.dataset.side, '');
});

test('two marks never overlap and the objective is never folded away', () => {
  const { scale, marks } = page(stations);
  marks.forEach((goal, index) => {
    scale.aim(index);
    for (let x = -6; x <= 6; x += 1.5) for (let z = -6; z <= 11; z += 1.7) {
      scale.update(x, z, 0);
      const open = marks.filter(({ node }) => !node.classList.folded);
      assert.ok(open.includes(goal));
      const angles = open.map(mark => bearing(mark.x - x, mark.z - z));
      angles.forEach((a, i) => angles.slice(i + 1).forEach(b => assert.ok(Math.abs(wrap(a - b)) * 5.6 >= 31)));
    }
  });
});

test('a pilot who stands still costs no write and no memory', () => {
  const { scale, count } = page(stations);
  scale.aim(4);
  assert.equal(scale.update(1.2, 3.35, .4), true);
  const before = count();
  // Less than half a pixel is not worth a write either.
  scale.update(1.2, 3.35, .4 + 1e-5);
  assert.equal(count(), before);
  v8.setFlagsFromString('--expose-gc');
  const collect = vm.runInNewContext('gc');
  const idle = frames => { for (let i = 0; i < frames; i++) if (scale.update(1.2, 3.35, .4)) throw new Error('moved'); };
  scale.update(1.2, 3.35, .4);
  idle(2e5);
  // The other tests in this file still tidy up in the background, so one round
  // can carry their memory. A frame that allocates does so in every round, and
  // a round this short ends before the collector can hide it.
  let grown = Infinity;
  for (let round = 0; round < 12; round++) {
    collect();
    const start = process.memoryUsage().heapUsed;
    idle(2e4);
    grown = Math.min(grown, process.memoryUsage().heapUsed - start);
  }
  assert.ok(grown < 2e4, `${grown} bytes over 20,000 frames`);
  assert.equal(count(), before);
});

test('a sealed place is exactly one that the pilot cannot visit', () => {
  for (const breach of ['', 'recorder', 'rover', 'rail']) {
    const sealed = Object.keys(stations).filter(id => !available(id, breach));
    assert.deepEqual(sealed, !breach ? [] : breach === 'rail'
      ? ['recorder', 'main', 'orrery', 'fuel', 'plane', 'rover'] : ['gate', 'rail', 'archive']);
  }
});
