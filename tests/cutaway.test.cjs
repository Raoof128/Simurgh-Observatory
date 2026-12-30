'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const model = require('../plan/prototype/model.js');
const load = () => import('../game/src/cutaway.js');

const middle = index => {
  let state = model.initial();
  for (const action of ['USE', 'PAIR', 'EXTRA', 'QUEUE', 'WITHDRAW', 'ARCHIVE', 'RIGHT']) state = model.step(state, action);
  for (let i = 0; i < index; i++) state = model.step(state, 'STEP');
  return model.lanes(state);
};

test('the cutaway puts the one hidden difference into words', async () => {
  const { reading } = await load();
  const [left, right] = middle(1);
  assert.equal(reading(left, 0), 'Left #5  A blocked. Slot kept by A. Receiver · Pending');
  assert.equal(reading(right, 1), 'Right #5  A reservation retired. Slot free. Receiver · Pending');
});

test('the Gate announces a receipt only at the end of its own lane', async () => {
  const { reading } = await load();
  for (let i = 0; i < 5; i++) {
    assert.match(reading(middle(i)[1], 1), /Receiver · Pending$/);
  }
  assert.equal(reading(middle(2)[0], 0), 'Left #6  B denied · budget. Slot kept by A. Receiver · Empty');
  assert.equal(reading(middle(4)[1], 1, true), 'Right #8  B released. Slot spent on B. Receiver · Pending');
  assert.equal(reading(middle(5)[1], 1, true), 'Right #9  B observed. Slot spent on B. Arrival recorded. B ×1.');
  for (const side of [0, 1]) {
    const late = index => reading(model.lanes({ row: 2, index })[side], side, true);
    assert.match(late(1), /#6  A observed\. Slot spent on A\. Receiver · Pending$/);
    assert.match(late(2), /#7  B denied · budget\. Slot spent on A\. Arrival recorded\. A ×1\.$/);
    assert.match(reading(model.lanes({ row: 0, index: 4 })[side], side, true), /Arrival recorded\. B ×1\.$/);
  }
});

test('the Gate uses the localised receiver labels and preserves Arabic quantity order', async t => {
  const { reading } = await load();
  const { dictionary } = require('../game/src/language-menu.js');
  const pack = require('../game/locales/ar.json');
  const before = globalThis.SimurghLanguage;
  t.after(() => {
    if (before) globalThis.SimurghLanguage = before;
    else delete globalThis.SimurghLanguage;
  });
  globalThis.SimurghLanguage = { text: dictionary(Object.keys(pack), Object.values(pack), 'ar') };
  assert.ok(reading(middle(4)[0], 0).endsWith(pack['Receiver ·'] + ' ' + pack.Empty));
  assert.ok(reading(middle(4)[1], 1, true).endsWith(pack['Receiver ·'] + ' ' + pack.Pending));
  assert.match(reading(middle(5)[1], 1, true), /B \u2066×1\u2069\.$/);
});

test('lens framing survives wide, square and portrait canvases', async () => {
  const { frameLens } = await load();
  for (const canvas of [390 / 844, 1, 16 / 9, 21 / 9]) {
    for (const shape of [1.3, 1.5, 2.4]) {
      const { fov, visible } = frameLens(30, canvas, shape);
      assert.ok(fov >= 30 - 1e-9 && fov < 140, `${canvas} ${shape} ${fov}`);
      const crop = Math.atan(Math.tan(fov * Math.PI / 360) * visible) * 360 / Math.PI;
      assert.ok(Math.abs(crop - 30) < 1e-9);
      assert.ok(visible <= 1);
    }
  }
});

test('both wing tips stay inside the figure at every shape', async () => {
  const { coverLens } = await load();
  const lens = { fov: 19.5, span: 3.5 }, range = 4.3;
  for (const shape of [.9, 1.3, 1.6, 2.1, 2.6, 4]) {
    const fov = coverLens(lens, range, shape);
    const across = 2 * range * Math.tan(fov * Math.PI / 360) * shape;
    assert.ok(fov >= lens.fov && across >= lens.span - 1e-9, `${shape} ${across}`);
  }
});

function cutawayDocument(t, context) {
  const element = name => ({
    name, children: [], parentNode: null, textContent: '',
    setAttribute(key, value) { this[key] = value; },
    getContext: () => context,
    append(...items) {
      for (const item of items) {
        item.parentNode?.children.splice(item.parentNode.children.indexOf(item), 1);
        item.parentNode = this;
        this.children.push(item);
      }
    },
    replaceChildren(...items) {
      for (const child of this.children) child.parentNode = null;
      this.children = [];
      this.append(...items);
    },
    replaceWith(next) {
      next.parentNode = this.parentNode;
      this.parentNode.children.splice(this.parentNode.children.indexOf(this), 1, next);
      this.parentNode = null;
    },
  });
  const before = globalThis.document;
  globalThis.document = { createElement: element };
  t.after(() => {
    if (before === undefined) delete globalThis.document;
    else globalThis.document = before;
  });
  return element;
}

test('the Gate keeps one live region through steps, compact layout and rewind', async t => {
  const { createCutaway } = await load();
  const element = cutawayDocument(t, {});
  const content = element('content');
  const cutaway = createCutaway();
  cutaway.mount(content, null, element('prediction'));
  const words = content.children[1];
  const [left, , right] = words.children;
  assert.equal(words.role, 'status');
  assert.equal(words['aria-atomic'], 'false');
  assert.equal(left.textContent + right.textContent, '');
  // Reattaching the same node can interrupt speech even if it ends up in the same place.
  Object.defineProperty(words, 'parentNode', { writable: false });
  function step(index, compact) {
    const panel = element('trace');
    if (!compact) panel.append(cutaway.figure);
    cutaway.mount(content, content.children[0], panel);
    assert.equal(content.children[0], panel);
    assert.equal(content.children[1], words);
    cutaway.describe(middle(index), [false, index >= 4]);
  }
  step(1, false);
  assert.match(words.children.map(line => line.textContent).join(' '), /Left #5 .* Right #5 /);
  step(4, true);
  assert.match(left.textContent, /Receiver · Empty$/);
  // A write to this line could retrigger speech while only the right cursor moves.
  Object.defineProperty(left, 'textContent', { writable: false });
  step(5, true);
  assert.match(right.textContent, /Arrival recorded\. B ×1\.$/);
  Object.defineProperty(right, 'textContent', { writable: false });
  step(5, false);
  Object.defineProperty(right, 'textContent', { writable: true });
  step(4, false);
  assert.match(right.textContent, /Right #8 .*Receiver · Pending$/);
});

test('the Gate reads without a canvas and clears both readings before reopening', async t => {
  const { createCutaway } = await load();
  const element = cutawayDocument(t, null);
  const content = element('content');
  const cutaway = createCutaway();
  assert.equal(cutaway.figure, null);
  cutaway.mount(content, null, element('trace'));
  cutaway.describe(middle(5), [false, true]);
  const [left, , right] = content.children[1].children;
  assert.match(right.textContent, /Arrival recorded\. B ×1\.$/);
  content.replaceChildren();
  cutaway.clear();
  cutaway.mount(content, null, element('prediction'));
  assert.equal(left.textContent + right.textContent, '');
});
