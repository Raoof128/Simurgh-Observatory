'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { createMixer } = require('../game/src/mixer.js');

test('interrupted drags and change-only adjustments save the displayed mix once', t => {
  const controls = [];
  function createElement(tag) {
    const element = Object.assign(new EventTarget(), {
      append() {}, style: { setProperty() {} },
      setAttribute(name, value) { this[name] = value; },
    });
    Object.defineProperty(element, 'valueAsNumber', { get: () => Number(element.value) });
    if (tag === 'button' || tag === 'input') controls.push(element);
    return element;
  }
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'document');
  Object.defineProperty(globalThis, 'document', { value: { createElement }, configurable: true });
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, 'document', previous);
    else delete globalThis.document;
  });
  const levels = { voice: .8, music: .3, effects: 0, ambience: .2 };
  const saved = [];
  createMixer(createElement('section'), {
    levels: () => ({ ...levels }),
    setLevel(key, value) { levels[key] = value; },
  }, mix => saved.push(mix));
  const voice = controls.find(control => control.name === 'voice');
  const send = type => voice.dispatchEvent(new Event(type));

  for (const value of ['76', '52', '37']) {
    voice.value = value;
    send('input');
  }
  assert.equal(levels.voice, .37);
  assert.equal(saved.length, 0);
  send('pointercancel');
  assert.deepEqual(saved, [{ ...levels }]);
  send('change');
  send('blur');
  assert.equal(saved.length, 1);

  voice.value = '0';
  send('change');
  assert.equal(voice['aria-valuetext'], '0%');
  assert.deepEqual(saved[1], { voice: 0, music: .3, effects: 0, ambience: .2 });
  voice.value = '20';
  send('input');
  send('blur');
  assert.equal(saved[2].voice, .2);
  controls.find(control => control.type === 'button').dispatchEvent(new Event('click'));
  assert.equal(saved.length, 4);
  assert.deepEqual(saved[3], { voice: 1, music: 1, effects: 1, ambience: 1 });
});
