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
  assert.equal(reading(left, 0), 'Left #5  A blocked. Slot kept by A.');
  assert.equal(reading(right, 1), 'Right #5  A reservation retired. Slot free.');
});

test('the caption never mentions a receipt before the final event', async () => {
  const { reading } = await load();
  for (let i = 0; i < 5; i++) {
    assert.doesNotMatch(reading(middle(i)[1], 1), /observed|received/i);
  }
  assert.equal(reading(middle(5)[1], 1, true), 'Right #9  B observed. Slot spent on B.');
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

test('a small screen drops the picture and keeps the spoken line', async () => {
  const { createCutaway } = await load();
  const element = name => ({
    name, children: [], parent: null, textContent: '',
    setAttribute(key, value) { this[key] = value; },
    getContext: () => null,
    append(...items) {
      for (const item of items) {
        item.parent?.children.splice(item.parent.children.indexOf(item), 1);
        item.parent = this;
        this.children.push(item);
      }
    },
  });
  globalThis.document = { createElement: element };
  try {
    const cutaway = createCutaway();
    cutaway.describe(middle(1), [false, false]);
    const words = cutaway.view(true);
    assert.equal(words.role, 'status');
    assert.match(words.children.map(line => line.textContent).join(' '), /Left #5 .* Right #5 /);
    element('panel').append(words);
    assert.ok(!cutaway.figure.children.includes(words));
    assert.equal(cutaway.view(false), cutaway.figure);
    assert.ok(cutaway.figure.children.includes(words));
  } finally { delete globalThis.document; }
});
