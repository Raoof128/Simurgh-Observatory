'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { createPractice } = require('../game/src/practice.js');

// Exercise the real drill controls, including a click delivered after a redraw.
test('dispatch feedback and an open record follow the pilot through a retry', t => {
  class Element extends EventTarget {
    dataset = {};
    children = [];
    open = false;
    constructor(tag) { super(); this.tag = tag; }
    setAttribute(name, value) { this[name] = value; }
    get childElementCount() { return this.children.length; }
    append(...items) { this.children.push(...items); }
    replaceChildren(...items) { this.children = items; }
    find(match) {
      if (match(this)) return this;
      for (const child of this.children) {
        const found = child.find?.(match);
        if (found) return found;
      }
    }
    querySelector(tag) { return this.find(el => el.tag === tag); }
    contains(target) { return !!this.find(el => el === target); }
    click() { this.dispatchEvent(new Event('click')); }
    focus() { document.activeElement = this; }
    scrollIntoView() { document.inView = this; }
  }
  const prior = Object.getOwnPropertyDescriptor(globalThis, 'document');
  globalThis.document = { createElement: tag => new Element(tag) };
  t.after(() => prior ? Object.defineProperty(globalThis, 'document', prior) : delete globalThis.document);

  const content = new Element('div');
  const record = () => content.querySelector('details');
  const command = code => content.find(el => el.dataset.relay === code);
  const open = id => content.find(el => el.dataset.drill === id).click();
  let openings = 0;
  const practice = createPractice({
    content, cue() {},
    openPanel() { openings++; content.replaceChildren(); document.activeElement = null; },
  });
  practice.visit(true);
  open('echo');
  const atStart = openings;
  record().open = true;
  const stale = command('NEW_ID');
  stale.click();
  assert.equal(record().open, true);
  assert.equal(document.activeElement.role, 'status');
  assert.equal(document.activeElement.tabIndex, -1);
  assert.equal(document.inView, document.activeElement);
  assert.match(document.activeElement.textContent, /job 18/);
  command('RECEIVE').click();
  const feedback = content.find(el => el.dataset.result === 'review');
  assert.ok(feedback.id);
  assert.equal(document.activeElement['aria-describedby'], feedback.id);
  command('RESET').click();
  stale.click();
  command('CHECK').click();
  assert.equal(record().open, true);
  assert.ok(record().children.some(line => line.textContent === 'Previous attempt · B ×2'));
  assert.match(document.activeElement.textContent, /B ×1/);
  record().open = false;
  command('CONFIRM').click();
  assert.equal(openings, atStart);
  assert.equal(record().open, false);
  record().open = true;
  command('MENU').click();
  open('late');
  assert.equal(record().open, false);
});
