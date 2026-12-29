'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { renderBreach } = require('../game/src/breach.js');
const { createCircuit } = require('../game/src/circuit.js');

test('holding Undo cannot turn the restored tile and only plain arrows navigate', t => {
  const buttons = [];
  const tile = i => buttons.find(el => el.dataset.tile === String(i));
  const undo = () => buttons.find(el => el.dataset.action === 'undo');
  class Element extends EventTarget {
    children = [];
    classList = { toggle() {} };
    style = {};
    dataset = {};
    append(child) { this.children.push(child); child.parentNode = this; }
    setAttribute() {}
    replaceChildren() { this.children = []; }
    querySelector() { return undo(); }
    focus() { document.activeElement = this; }
  }
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'document');
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, 'document', previous);
    else delete globalThis.document;
  });
  globalThis.document = {
    createElement(tag) {
      const element = new Element();
      if (tag === 'button') buttons.push(element);
      return element;
    },
  };
  function press(key, options = {}, consumed = false) {
    const target = document.activeElement;
    const event = Object.assign(new Event('keydown', { cancelable: true }), { key, ...options });
    if (consumed) event.preventDefault();
    // Model the native button activation following an unhandled Enter.
    if (target.dispatchEvent(event) && key === 'Enter' && !target.disabled) target.dispatchEvent(new Event('click'));
    return event.defaultPrevented;
  }

  const circuit = createCircuit(), initial = circuit.snapshot();
  renderBreach(new Element(), 'rover', assert.fail, () => {}, { circuit });
  tile(2).focus();
  press('Enter');
  assert.equal(circuit.snapshot().canUndo, true);
  undo().focus();
  press('Enter');
  assert.equal(document.activeElement, tile(2));
  assert.equal(press('Enter', { repeat: true }), true);
  assert.equal(press(' ', { repeat: true }), true);
  assert.deepEqual(circuit.snapshot(), initial);
  for (const flag of ['ctrlKey', 'altKey', 'metaKey', 'shiftKey', 'isComposing']) {
    assert.equal(press('ArrowLeft', { [flag]: true }), false, flag);
    assert.equal(document.activeElement, tile(2));
  }
  press('ArrowLeft', {}, true);
  assert.equal(document.activeElement, tile(2));
  assert.equal(press('ArrowLeft'), true);
  assert.equal(document.activeElement, tile(1));
  assert.equal(press('ArrowLeft', { repeat: true }), true);
  assert.equal(document.activeElement, tile(0));
});
