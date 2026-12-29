'use strict';
const assert = require('node:assert/strict');
const test = require('node:test');
const { showStarBrief } = require('../game/src/star-brief.js');

function scenario(t, reducedInitially, context) {
  let id = 0;
  const pending = new Map(), motion = new EventTarget();
  let reduced = reducedInitially;
  class Element extends EventTarget {
    children = [];
    classList = { toggle() {} };
    setAttribute() {}
    getContext() { return context; }
    append(child) { this.children.push(child); }
    replaceChildren(...children) { this.children = children; }
    getBoundingClientRect() { return { left: 0, top: 0, width: 0, height: 0 }; }
    focus() { document.activeElement = this; }
  }
  global.document = { createElement: () => new Element(), createElementNS: () => new Element() };
  global.window = new EventTarget();
  global.requestAnimationFrame = cb => { pending.set(++id, cb); return id; };
  global.cancelAnimationFrame = frame => pending.delete(frame);
  t.after(() => {
    delete global.document;
    delete global.window;
    delete global.requestAnimationFrame;
    delete global.cancelAnimationFrame;
  });
  const host = new Element(), behind = new Element();
  let finished = 0;
  const cleanup = showStarBrief(host, motion, () => reduced, () => finished++, behind);
  const [, stage, controls] = host.children;
  const heading = stage.children[1].children[1];
  const [, next, enter] = controls.children;
  const update = value => { reduced = value; motion.dispatchEvent(new Event('change')); };
  return { host, behind, pending, next, enter, heading, update, cleanup, finished: () => finished };
}

test('briefing changes motion without resetting its page or starting a second animation', t => {
  const { host, behind, pending, next, enter, heading, update, cleanup, finished } = scenario(t, false, {});
  assert.equal(pending.size, 1);
  next.dispatchEvent(new Event('click'));
  const page = heading.textContent;
  assert.equal(page, 'One dispatch left.');
  update(true);
  assert.equal(pending.size, 0);
  update(true);
  assert.equal(pending.size, 0);
  update(false);
  update(false);
  assert.equal(pending.size, 1);
  assert.equal(heading.textContent, page);
  assert.equal(behind.inert, true);
  enter.dispatchEvent(new Event('click'));
  assert.equal(finished(), 1);
  assert.equal(behind.inert, false);
  assert.equal(host.hidden, true);
  assert.equal(pending.size, 0);
  update(false);
  cleanup();
  assert.equal(pending.size, 0);
});

test('a reduced briefing resumes only after the effective preference changes', t => {
  const { pending, update, cleanup } = scenario(t, true, {});
  assert.equal(pending.size, 0);
  update(true);
  assert.equal(pending.size, 0);
  update(false);
  assert.equal(pending.size, 1);
  cleanup();
  assert.equal(pending.size, 0);
});

test('a missing drawing context never schedules briefing frames', t => {
  const { pending, update, cleanup } = scenario(t, false, null);
  update(true);
  update(false);
  assert.equal(pending.size, 0);
  cleanup();
});
