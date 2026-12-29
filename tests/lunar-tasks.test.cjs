'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const {
  createLunarTasks, initialLunarTask, stepLunarTask,
} = require('../game/src/lunar-tasks.js');

const play = (state, ...actions) => actions.reduce(stepLunarTask, state);
const relay = initialLunarTask();
const witness = play(relay, 'L_LOCAL', 'L_UPLINK', 'L_RELAY');
const core = play(witness, 'L_AMBER', 'L_TEAL', 'L_RELEASE');
const ready = play(core, 'L_SEAL', 'L_VAULT', 'L_TRIP');

test('relay never loses both supplies and commits only with independent air', () => {
  assert.equal(witness.phase, 'witness');
  assert.match(play(relay, 'L_UPLINK').feedback, /No supply/);
  const visited = new Set();
  const queue = [relay];
  while (queue.length) {
    const state = queue.pop();
    const signature = [state.local, state.uplink, state.fans].join('/');
    if (visited.has(signature)) continue;
    visited.add(signature);
    assert.ok(state.local || state.uplink);
    const apply = stepLunarTask(state, 'L_RELAY');
    const safe = state.local && !state.uplink && state.fans;
    assert.equal(apply.phase, safe ? 'witness' : 'relay');
    if (!safe) assert.ok(apply.feedback);
    for (const action of ['L_UPLINK', 'L_FANS', 'L_LOCAL']) {
      queue.push(stepLunarTask(state, action));
    }
  }
  assert.equal(visited.size, 6);
  const stalled = play(relay, 'L_FANS', 'L_LOCAL', 'L_UPLINK', 'L_RELAY');
  assert.match(stalled.feedback, /pumps back on/);
  assert.deepEqual(play(stalled, 'L_FANS', 'L_RELAY'), witness);
});

test('only two current, original, independent witnesses release the key', () => {
  const options = ['L_AMBER', 'L_TEAL', 'L_ORDER', 'L_COPY', 'L_OLD'];
  for (let bits = 0; bits < 2 ** options.length; bits++) {
    const choices = options.filter((_, i) => bits & (1 << i));
    for (const sequence of [choices, choices.slice().reverse()]) {
      const result = play(witness, ...sequence, 'L_RELEASE');
      assert.equal(result.phase, bits === 3 ? 'core' : 'witness', sequence.join(', '));
      if (bits !== 3) assert.ok(result.feedback);
    }
  }
  assert.match(play(witness, 'L_AMBER', 'L_ORDER', 'L_RELEASE').feedback, /no authority/);
  assert.match(play(core, 'L_SEAL').feedback, /unauthorised reconnect order/);
  assert.match(play(witness, 'L_AMBER', 'L_COPY', 'L_RELEASE').feedback, /mirror/);
  const stale = play(witness, 'L_AMBER', 'L_OLD', 'L_RELEASE');
  assert.match(stale.feedback, /47/);
  assert.ok(Object.isFrozen(stale.selected));
  assert.deepEqual(play(stale, 'L_OLD', 'L_TEAL', 'L_RELEASE'), core);
  assert.deepEqual(play(stale, 'L_RESET'), witness);
});

test('the vault must hold a sealed copy and the rack must be isolated before battery removal', () => {
  assert.equal(core.phase, 'core');
  const actions = ['L_SEAL', 'L_VAULT', 'L_TRIP', 'L_STOP'];
  for (let index = 0; index < actions.length; index++) {
    const state = play(core, ...actions.slice(0, index));
    assert.equal(state.step, index);
    assert.ok(Object.isFrozen(state));
    for (const action of actions.filter((_, i) => i !== index).concat('L_PURGE', 'L_HINT')) {
      const wrong = stepLunarTask(state, action);
      assert.equal(wrong.phase, 'core');
      assert.equal(wrong.step, index);
      assert.ok(wrong.feedback);
    }
    assert.deepEqual(play(state, 'L_RESET'), core);
  }
  assert.match(play(core, 'L_PURGE').feedback, /Erase blocked/);
  assert.match(play(core, 'L_TRIP').feedback, /Interlock closed/);
  const secure = play(ready, 'L_STOP');
  assert.equal(secure.phase, 'secure');
  assert.equal(play(secure, 'L_RESET', 'L_STOP', 'L_UPLINK', 'L_PURGE'), secure);
});

test('commands cannot jump a stage or activate inherited object properties', () => {
  for (const state of [relay, witness, core]) {
    for (const action of ['__proto__', 'constructor', 'toString', null, {}, 1, []]) {
      assert.equal(stepLunarTask(state, action), state);
    }
  }
  assert.equal(play(relay, 'L_STOP', 'L_RELEASE', 'L_SEAL'), relay);
  assert.equal(play(witness, 'L_STOP', 'L_TRIP', 'L_SEAL', 'L_RELAY'), witness);
  assert.equal(play(core, 'L_AMBER', 'L_RELEASE', 'L_LOCAL', 'L_RELAY'), core);
});

// Retain old buttons across panel changes to exercise stale native events.
class Element extends EventTarget {
  constructor(tag) {
    super();
    this.tag = tag;
    this.children = [];
    this.dataset = {};
    this.attributes = {};
  }
  append(child) {
    child.parentNode = this;
    this.children.push(child);
  }
  replaceChildren() {
    for (const child of this.children) child.parentNode = null;
    this.children.length = 0;
  }
  setAttribute(name, value) { this.attributes[name] = value; }
  removeAttribute(name) { delete this.attributes[name]; }
  click() { this.dispatchEvent(new Event('click')); }
  find(check) {
    if (check(this)) return this;
    for (const child of this.children) {
      const result = child.find(check);
      if (result) return result;
    }
  }
}

test('panel progress survives a revisit, rejects stale presses and clears on full reset', t => {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'document');
  t.after(() => {
    if (original) Object.defineProperty(globalThis, 'document', original);
    else delete globalThis.document;
  });
  globalThis.document = { createElement: tag => new Element(tag) };
  const tasks = createLunarTasks();
  const content = new Element('div');
  const events = [], speech = [];
  const open = id => tasks.open(id, content, phase => {
    assert.equal(tasks.phase(), phase);
    events.push(phase);
  }, key => speech.push(key));
  const button = id => content.find(el => el.dataset.action === id);
  function press(...actions) {
    for (const action of actions) {
      const control = button(action);
      assert.equal(control.tag, 'button');
      assert.equal(control.type, 'button');
      assert.ok(!control.disabled);
      control.click();
    }
  }
  for (const id of ['witness', 'core', 'secure', '__proto__']) {
    open(id);
    assert.equal(content.find(el => el.tag === 'button'), undefined);
  }
  open('relay');
  const detached = button('L_LOCAL');
  press('L_LOCAL');
  content.replaceChildren();
  detached.click();
  open('relay');
  assert.equal(button('L_LOCAL').attributes['aria-pressed'], 'true');
  press('L_UPLINK', 'L_RELAY', 'L_RELAY');
  assert.deepEqual(events, ['witness']);
  open('witness');
  press('L_AMBER', 'L_ORDER', 'L_RELEASE');
  open('witness');
  assert.match(content.find(el => el.attributes.role === 'status').textContent, /no authority/);
  press('L_ORDER', 'L_TEAL', 'L_RELEASE');
  function checkBattery(unlocked) {
    const pull = button('L_STOP');
    assert.equal(content.find(el => el.tag === 'details').open, !unlocked);
    assert.equal(content.find(el => el.tag === 'summary').hidden, !unlocked);
    assert.equal(pull.disabled, !unlocked);
    assert.equal(pull.attributes['aria-describedby'], unlocked ? 'lunar-last lunar-warning' : undefined);
    for (const id of ['lunar-last', 'lunar-warning']) {
      assert.equal(content.find(el => el.id === id).hidden, !unlocked);
    }
  }
  open('core');
  checkBattery(false);
  button('L_STOP').click();
  assert.equal(tasks.phase(), 'core');
  const ask = key => content.find(el => el.dataset.ask === key);
  const first = ask('lunar-promise');
  first.click();
  ask('lunar-right').click();
  assert.equal(content.find(el => el.dataset.clip)?.dataset.clip, 'lunar-right');
  assert.equal(button('L_STOP').disabled, true);
  press('L_SEAL', 'L_VAULT');
  open('core');
  checkBattery(false);
  first.click();
  press('L_TRIP', 'L_TRIP');
  assert.deepEqual(speech, ['lunar-promise', 'lunar-right', 'lunar-final']);
  checkBattery(true);
  const review = content.find(el => el.tag === 'details');
  review.open = true;
  press('L_HINT', 'L_VAULT');
  assert.ok(review.open);
  open('core');
  checkBattery(true);
  press('L_RESET');
  checkBattery(false);
  press('L_SEAL', 'L_VAULT', 'L_TRIP');
  checkBattery(true);
  const pull = button('L_STOP');
  assert.equal(pull.textContent, 'Pull Vesper’s battery');
  const warning = content.find(el => el.className === 'mission-alert');
  assert.equal(warning.hidden, false);
  assert.match(warning.textContent, /living voice forever/);
  const repeat = new Event('keydown', { cancelable: true });
  Object.assign(repeat, { repeat: true, key: 'Enter' });
  assert.equal(pull.dispatchEvent(repeat), false);
  press('L_STOP', 'L_STOP');
  assert.deepEqual(events, ['witness', 'core', 'secure']);
  open('core');
  assert.equal(button('L_STOP'), undefined);
  tasks.reset();
  pull.click();
  open('relay');
  assert.equal(tasks.phase(), 'relay');
  assert.equal(button('L_LOCAL').attributes['aria-pressed'], 'false');
  assert.deepEqual(events, ['witness', 'core', 'secure']);
});
