const test = require('node:test');
const assert = require('node:assert/strict');
const { getEventListeners } = require('node:events');

const deck = () => import('../game/src/chart.js');
const moon = () => import('../game/src/lunar-chart.js');
// The room left for the plan on a desk, a large desk, a tablet, a phone and a phone on its side.
const faces = [['wide', 1280, 612, 16], ['wide', 1920, 945, 20], ['wide', 1024, 660, 16], ['tall', 390, 535, 16], ['short', 844, 328, 16]];

// Model the panel's replaceChildren calls without firing resize or key events
// between touch visits. The actual chart still builds and steers its buttons.
function chartPanel(t) {
  class Element extends EventTarget {
    children = [];
    dataset = {};
    style = {};
    classList = { toggle: () => {} };
    clientWidth = 1280;
    clientHeight = 612;
    offsetWidth = 100;
    isConnected = true;
    append(...items) { this.children.push(...items); }
    replaceChildren(...items) {
      for (const child of this.children) if (typeof child === 'object') child.isConnected = false;
      this.children = items;
      this.changed?.();
    }
    setAttribute() {}
    set innerHTML(markup) { this.markup = markup; this.replaceChildren(new Element()); }
    get firstElementChild() { return this.children[0]; }
    get lastElementChild() { return this.children.at(-1); }
    getBoundingClientRect() { return { left: 0, top: 0, width: this.clientWidth, height: this.clientHeight }; }
    closest() { return null; }
    focus() {
      document.activeElement?.dispatchEvent(new Event('blur'));
      document.activeElement = this;
      this.dispatchEvent(new Event('focus'));
    }
  }
  const doc = Object.assign(new EventTarget(), {
    createElement: () => new Element(), createElementNS: () => new Element(),
  });
  const globals = {
    document: doc,
    getComputedStyle: () => ({ fontSize: '16px' }),
    ResizeObserver: class { observe() {} disconnect() {} },
    MutationObserver: class {
      constructor(run) { this.run = run; }
      observe(node) { this.node = node; node.changed = this.run; }
      disconnect() { delete this.node.changed; }
    },
  };
  for (const [name, value] of Object.entries(globals)) {
    const prior = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, { value, configurable: true });
    t.after(() => prior ? Object.defineProperty(globalThis, name, prior) : delete globalThis[name]);
  }
  return new Element();
}

test('arrow navigation replaces a stationary pointer preview and travels to the described place', async t => {
  const { renderChart, deckView } = await deck(), content = chartPanel(t);
  let chosen;
  renderChart(content, { player: { x: 0, z: 3.35 }, yaw: 0, target: 'main', found: new Set(), reduced: true,
    jump: id => { chosen = id; } });
  const [stage, detail] = content.firstElementChild.children;
  const { x, y } = deckView(1280, 612).places.find(place => place.id === 'fuel');
  stage.dispatchEvent(Object.assign(new Event('pointermove'), { clientX: x, clientY: y, pointerType: 'mouse' }));
  const description = () => detail.children[1].textContent;
  assert.equal(description(), 'Fuel pumps');
  for (const place of ['Main console', 'Window rail']) {
    document.dispatchEvent(Object.assign(new Event('keydown'), { key: 'ArrowUp' }));
    assert.equal(description(), place);
  }
  document.activeElement.dispatchEvent(new Event('click'));
  assert.equal(chosen, 'rail');
});

test('the engraved lunar site keeps six banks, three destinations and the correct iris state', async t => {
  const { renderLunarChart } = await moon(), content = chartPanel(t);
  for (const target of ['relay', 'witness', 'core', null]) {
    renderLunarChart(content, {
      player: { x: 0, z: 12 }, yaw: 0, target, near: null, reduced: true, jump() {},
    });
    const [sky, ground, plan] = content.firstElementChild.firstElementChild.children;
    const [drawing, buttons] = plan.children;
    assert.deepEqual(buttons.children.map(el => el.dataset.jump), ['relay', 'witness', 'core']);
    assert.equal(ground.markup.match(/url\(#luna-fin\)/g)?.length, 6);
    assert.equal(drawing.markup.includes('class="iris"'), Boolean(target), 'battery powers the lens');
    assert.equal(drawing.markup.includes('class="shutter"'), !target, 'the star closes after cutoff');
    assert.doesNotMatch(sky.markup + ground.markup + drawing.markup, /NaN|undefined|Infinity/);
    content.replaceChildren();
    assert.equal(getEventListeners(document, 'keydown').length, 0);
  }
});

test('touch-only visits release the document listener as soon as the panel replaces the map', async t => {
  const { renderChart } = await deck(), content = chartPanel(t);
  for (let i = 0; i < 3; i++) {
    renderChart(content, { player: { x: 0, z: 3.35 }, yaw: 0, target: 'main', found: new Set(), reduced: true });
    assert.equal(getEventListeners(document, 'keydown').length, 1);
    content.replaceChildren();
    assert.equal(getEventListeners(document, 'keydown').length, 0);
  }
});

test('the lens keeps starboard to the right, the hangar below and height above', async () => {
  const { lens } = await deck();
  for (const tilt of [27, 42, 60]) {
    const at = lens(tilt, 2), [x, y] = at(1, 3);
    assert.ok(at(2, 3)[0] > x && at(1, 4)[1] > y && at(1, 3, 1)[1] < y);
    assert.deepEqual(at(0, 2).map(Math.abs), [0, 0]);
  }
});

test('a fitted plan stays in its box and touches two sides of it', async () => {
  const { lens, fit } = await deck();
  const points = [[-8, -7, 0], [8, -7, 5], [8, 13, 0], [-8, 13, 0]], box = { x: 40, y: 20, w: 500, h: 300 };
  const seen = points.map(point => fit(lens(42), points, box)(...point));
  const xs = seen.map(p => p[0]), ys = seen.map(p => p[1]), close = (a, b) => Math.abs(a - b) < 1e-6;
  assert.ok(Math.min(...xs) >= 40 - 1e-6 && Math.max(...xs) <= 540 + 1e-6);
  assert.ok(Math.min(...ys) >= 20 - 1e-6 && Math.max(...ys) <= 320 + 1e-6);
  assert.ok(close(Math.max(...xs) - Math.min(...xs), 500) || close(Math.max(...ys) - Math.min(...ys), 300));
});

test('the shape of the face follows the screen', async () => {
  const { shapeOf } = await deck();
  assert.equal(shapeOf(1280, 612), 'wide');
  assert.equal(shapeOf(1920, 945, 20), 'wide');
  assert.equal(shapeOf(390, 720), 'tall');
  assert.equal(shapeOf(844, 328), 'short');
  assert.equal(shapeOf(853, 379), 'short');
  assert.equal(shapeOf(640, 272), 'short');
});

test('every place keeps a 44 pixel target of its own on every face', async () => {
  const { deckView } = await deck(), { lunarView } = await moon();
  for (const view of [deckView, lunarView]) for (const [shape, w, h, rem] of faces) {
    const { places } = view(w, h, rem, shape);
    for (const [i, a] of places.entries()) {
      assert.ok(a.x >= 22 && a.x <= w - 22 && a.y >= 22 && a.y <= h - 22, `${a.id} leaves the ${shape} face`);
      for (const b of places.slice(i + 1)) {
        assert.ok(Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y)) >= 44, `${a.id} and ${b.id} overlap on the ${shape} face`);
      }
    }
  }
});

test('arrow keys reach every open place, and go where they point', async () => {
  const { deckView, deckOrder, neighbour } = await deck(), { lunarView } = await moon();
  const { available } = await import('../game/src/stations.js');
  const steps = [[0, -1], [0, 1], [-1, 0], [1, 0]];
  const reach = places => {
    const seen = new Set([places[0]]);
    for (const from of seen) for (const [dx, dy] of steps) {
      const next = neighbour(places, from, dx, dy);
      if (!next) continue;
      assert.ok((next.x - from.x) * dx + (next.y - from.y) * dy > 0);
      seen.add(next);
    }
    return seen.size;
  };
  for (const [shape, w, h, rem] of faces) {
    const { places } = deckView(w, h, rem, shape);
    for (const breach of ['', ...deckOrder]) {
      const open = places.filter(({ id }) => available(id, breach));
      if (open.length) assert.equal(reach(open), open.length, `${shape} face, breach at ${breach || 'none'}`);
    }
    assert.equal(reach(lunarView(w, h, rem, shape).places), 3);
    const main = places.find(({ id }) => id === 'main');
    assert.equal(neighbour(places, main, 0, 1).id, 'plane');
  }
});

test('the engraved plate is a true astrolabe for its latitude', async () => {
  const { astrolabe } = await deck();
  const { rim, zenith, nadir, altitude, azimuth } = astrolabe(10), near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} is not ${b}`);
  const horizon = altitude(0);
  // The horizon crosses the equator due east and due west.
  near(Math.hypot(10, horizon.y), horizon.r);
  assert.ok(rim > 10 && zenith < rim);
  for (const a of [15, 60, 120, 165]) {
    const circle = azimuth(a);
    near(Math.hypot(circle.x, zenith - circle.y), Math.abs(circle.r));
    near(Math.hypot(circle.x, nadir - circle.y), Math.abs(circle.r));
  }
  for (let a = 10; a < 90; a += 10) assert.ok(altitude(a).r < altitude(a - 10).r);
});

test('drawing instructions hold numbers and nothing else', async () => {
  const { deckView, limbPlate, stars } = await deck();
  for (const [shape, w, h, rem] of faces) {
    const art = limbPlate(deckView(w, h, rem, shape).at, { equator: 12 }) + stars(w, h, 40);
    for (const [, path] of art.matchAll(/ d="([^"]*)"/g)) assert.match(path, /^M[-\d. MLaZ]+$/);
  }
});

test('a place says what is there, and seals exactly when the lock does', async () => {
  const { account, deckOrder } = await deck();
  const { stations, available } = await import('../game/src/stations.js');
  const { logs } = await import('../game/src/logs.js');
  assert.deepEqual([...deckOrder].sort(), Object.keys(stations).sort());
  for (const breach of ['', ...deckOrder]) {
    const pilot = { target: breach || 'main', near: 'rail', found: new Set(['rail']), breach };
    const facts = deckOrder.map(id => [id, account(id, pilot)]);
    for (const [id, { state, status, what, log }] of facts) {
      assert.equal(state === 'sealed', !available(id, breach));
      assert.equal(Boolean(account(id, pilot).current), state === 'target');
      if (state === 'sealed') assert.equal(status, 'Sealed');
      assert.ok(what.endsWith('.'));
      assert.equal(log, !Object.hasOwn(logs, id) ? '' : id === 'rail' ? 'read' : 'waiting');
    }
    assert.ok(facts.filter(([, { state }]) => state === 'target').length <= 1);
  }
  const arrived = account('gate', { target: 'gate', near: 'gate', found: new Set(), breach: '' });
  assert.equal(arrived.state, 'target');
  assert.equal(arrived.status, 'Objective, you are here');
  assert.equal(account('gate', { target: 'main', near: 'gate', found: new Set(), breach: '' }).state, 'here');
});

test('the last line offers travel only where it leads somewhere', async () => {
  const { account, deckOrder } = await deck(), { lunarAccount, lunarOrder } = await moon();
  const { available, objective } = await import('../game/src/stations.js');
  const travel = 'Choose it to go there.', found = new Set();
  for (const breach of ['', 'recorder', 'rover', 'rail']) for (const near of [null, ...deckOrder]) for (const id of deckOrder) {
    const { go, status, kind, now } = account(id, { target: breach || 'main', near, found, breach });
    if (!available(id, breach)) assert.match(go, /^The lab crossing is sealed, so you cannot go there yet\.$/);
    else assert.equal(go, id === near ? 'You are here.' : travel);
    // The label on the plan says where the pilot is. The detail area says it once, in its last line.
    assert.ok(!/you are here/i.test(kind));
    assert.equal(/you are here/i.test(status), id === near && available(id, breach));
    // A lockdown repeats the order on the pilot's display and adds nothing to it.
    if (breach && id === breach) assert.equal(now, objective('', breach, found)[2] + '.');
  }
  for (const near of [null, ...lunarOrder]) for (const id of lunarOrder) {
    assert.equal(lunarAccount(id, { target: 'relay', near }).go, id === near ? 'You are here.' : travel);
  }
});

test('no description gives away what a flight log says', async () => {
  const { account } = await deck(), { logs } = await import('../game/src/logs.js');
  const common = /^(the|a|an|and|of|to|in|it|is|its|on|with|under|your|you|here|along|by|was|at|for|have|has|log|flight|window|orrery|pumps|three|station)$/;
  const words = text => text.toLowerCase().match(/[a-z]+/g).filter(word => !common.test(word));
  for (const [id, { title, body }] of Object.entries(logs)) for (const found of [new Set(), new Set([id])]) {
    const { what, now, status } = account(id, { target: 'main', near: null, found, breach: '' }), told = new Set(words(title + ' ' + body));
    assert.deepEqual(words([what, now, status].join(' ')).filter(word => told.has(word)), [], `${id} repeats its own log`);
  }
});

test('the lunar consoles read as one sequence', async () => {
  const { lunarAccount, lunarOrder } = await moon();
  assert.deepEqual([...lunarOrder], ['relay', 'witness', 'core']);
  const states = target => lunarOrder.map(id => lunarAccount(id, { target, near: null }).state);
  assert.deepEqual(states('relay'), ['target', 'later', 'later']);
  assert.deepEqual(states('witness'), ['done', 'target', 'later']);
  assert.deepEqual(states('core'), ['done', 'done', 'target']);
  assert.deepEqual(states(null), ['done', 'done', 'done']);
  assert.deepEqual(lunarOrder.map(id => lunarAccount(id, { target: 'relay' }).order), [1, 2, 3]);
  // A pending console never shows the outcome of its own step.
  assert.equal(lunarAccount('core', { target: 'relay' }).status, 'Pending');
  assert.equal(lunarAccount('relay', { target: 'witness', near: 'relay' }).status, 'Air on local power, you are here');
});
