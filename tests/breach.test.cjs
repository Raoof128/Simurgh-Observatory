'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { renderBreach } = require('../game/src/breach.js');
const { createCircuit } = require('../game/src/circuit.js');

// Retain detached controls so a queued click can be simulated after a revisit.
class Element extends EventTarget {
  children = [];
  dataset = {};
  style = {};
  attributes = {};
  classList = { toggle() {} };

  append(child) {
    child.parentNode = this;
    this.children.push(child);
  }
  replaceChildren() {
    for (const child of this.children) child.parentNode = null;
    this.children = [];
  }
  setAttribute(name, value) { this.attributes[name] = value; }
  focus() { document.activeElement = this; }
  click() {
    if (!this.disabled) this.dispatchEvent(new Event('click'));
  }
  find(predicate) {
    if (predicate(this)) return this;
    for (const child of this.children) {
      const result = child.find(predicate);
      if (result) return result;
    }
  }
  querySelector(selector) {
    assert.equal(selector, '[data-action="undo"]');
    return this.find(el => el.dataset.action === 'undo');
  }
}

function harness(t, id) {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'document');
  t.after(() => {
    if (original) Object.defineProperty(globalThis, 'document', original);
    else delete globalThis.document;
  });
  globalThis.document = { createElement: () => new Element() };
  const panel = new Element();
  const circuit = createCircuit();
  const events = [], cues = [], results = [];
  const open = () => renderBreach(panel, id, () => results.push(id), cue => cues.push(cue),
    { circuit, onEvent: event => events.push(event) });
  open();
  return {
    events, cues, results, circuit, open,
    action: name => panel.find(el => el.dataset.action === name),
    tile: i => panel.find(el => el.dataset.tile === String(i)),
    record: i => panel.find(el => el.dataset.record === String(i)),
    status: () => panel.find(el => el.attributes.role === 'status').textContent,
  };
}

test('recorder distinguishes authority and freshness without revealing a selection', t => {
  const { action, record, status, results, events } = harness(t, 'recorder');
  assert.equal(action('undo'), undefined);
  action('confirm').click();
  assert.deepEqual(events, []);
  action('hint').click();
  const initial = status();
  record(2).click();
  action('confirm').click();
  assert.match(status(), /Signer mismatch/);
  action('hint').click();
  assert.match(status(), /authority/);
  assert.doesNotMatch(status(), /03:14/);
  record(0).click();
  action('confirm').click();
  assert.match(status(), /out of date/);
  action('hint').click();
  assert.match(status(), /revision/);
  assert.doesNotMatch(status(), /03:14/);
  assert.deepEqual(events, ['RECORDER_HINT', 'SIGNER', 'RECORDER_HINT', 'STALE', 'RECORDER_HINT']);
  assert.deepEqual(results, []);
  action('reset').click();
  action('hint').click();
  assert.equal(status(), initial);
  record(1).click();
  action('confirm').click();
  action('confirm').click();
  assert.deepEqual(results, ['recorder']);
});

test('a powered last bend facing away from the lab needs a turn, not another powered tile', t => {
  const { action, tile, status, results } = harness(t, 'rover');
  for (const index of [2, 4, 8]) tile(index).click();
  action('confirm').click();
  assert.match(status(), /Aim the bend up and right/);
  tile(8).click();
  action('confirm').click();
  assert.deepEqual(results, ['rover']);
});

test('rover preserves a partial repair and rejects detached controls on re-entry', t => {
  const { action, tile, circuit, status, events, open } = harness(t, 'rover');
  assert.equal(action('undo').disabled, true);
  action('confirm').click();
  assert.match(status(), /Breaker tripped/);
  const start = circuit.snapshot();
  tile(2).click();
  action('confirm').click();
  assert.match(status(), /Open circuit/);
  const progress = circuit.snapshot();
  action('hint').click();
  assert.equal(status(), circuit.hint());
  const previous = [tile(4), action('undo'), action('reset'), action('hint'), action('confirm')];
  open();
  for (const control of previous) control.click();
  assert.deepEqual(events, ['BREAKER', 'OPEN', 'ROVER_HINT']);
  assert.deepEqual(circuit.snapshot(), progress);
  assert.equal(action('undo').disabled, false);
  tile(4).click();
  action('undo').focus();
  action('undo').click();
  assert.equal(document.activeElement, action('undo'));
  assert.deepEqual(circuit.snapshot(), progress);
  action('undo').click();
  assert.deepEqual(circuit.snapshot(), start);
  assert.equal(action('undo').disabled, true);
  assert.equal(document.activeElement, tile(2));
  tile(4).click();
  action('reset').click();
  assert.deepEqual(circuit.snapshot(), start);
});

test('closing the breaker seals this attempt against extra inputs and duplicate success', t => {
  const { action, tile, circuit, status, results, cues, events } = harness(t, 'rover');
  for (const index of [2, 4, 8, 8]) tile(index).click();
  assert.match(status(), /Lab connected.*Vesper isolated/);
  const complete = circuit.snapshot();
  action('confirm').click();
  const before = cues.slice();
  assert.equal(before.at(-1), 'success');
  for (const control of [action('confirm'), tile(4), action('reset'), action('undo'), action('hint')]) {
    control.click();
  }
  assert.deepEqual(circuit.snapshot(), complete);
  assert.deepEqual(results, ['rover']);
  assert.deepEqual(cues, before);
  assert.deepEqual(events, []);
});

test('the ceramic click belongs only to a physical turn of the rover switch', t => {
  const { action, tile, cues, open } = harness(t, 'rover');
  const stale = tile(0);
  assert.ok(!cues.includes('detent'));
  stale.click();
  assert.equal(cues.at(-1), 'detent');
  action('undo').click();
  action('reset').click();
  open();
  stale.click();
  assert.equal(cues.filter(name => name === 'detent').length, 1);
  tile(1).click();
  assert.equal(cues.filter(name => name === 'detent').length, 2);
});
