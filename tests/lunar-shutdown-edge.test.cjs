'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { createAudio } = require('../game/src/audio.js');

const final = 'game/assets/lunar-final.mp3';

function core(t) {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const tracks = new Map(), captions = [];
  class Player {
    paused = true;
    constructor(src) { this.src = src; tracks.set(src, this); }
    play() {
      this.paused = false;
      if (this.src === final) {
        return new Promise((_, reject) => { this.fail = reject; });
      }
    }
    pause() { this.paused = true; }
  }
  const previous = new Map();
  let audio;
  t.after(() => {
    try {
      audio?.stop();
    } finally {
      for (const [key, descriptor] of previous) {
        if (descriptor) Object.defineProperty(globalThis, key, descriptor);
        else delete globalThis[key];
      }
    }
  });
  const globals = { Audio: Player, window: new EventTarget(), document: new EventTarget() };
  for (const [key, value] of Object.entries(globals)) {
    previous.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
    Object.defineProperty(globalThis, key, { value, configurable: true });
  }
  audio = createAudio({}, (speaker, text, key) => captions.push(key));
  audio.enable(true);
  audio.mode('play');
  audio.context(true, true);
  audio.say('lunar-final', true);
  return { audio, captions, last: tracks.get(final) };
}

for (const failure of ['error event', 'rejected playback']) {
  test('battery removal after a voice decoder failure · ' + failure, async t => {
    const { audio, captions, last } = core(t);
    // A decoder can fail after play() has already left the paused state.
    last.currentTime = .5;
    if (failure === 'error event') last.onerror();
    else {
      last.fail(new Error('Decoder stopped'));
      await Promise.resolve();
    }
    assert.equal(captions.at(-1), 'lunar-final');
    audio.context(false, false);
    audio.silenceVesper();
    assert.equal(last.paused, true);
    assert.equal(audio.talking(), false);
    assert.equal(last.onerror, null);
  });
}

test('a late rejection cannot silence the manual replay of an extracted voice', async t => {
  const { audio, last } = core(t);
  const failOriginal = last.fail;
  audio.silenceVesper();
  audio.say('lunar-final', true, '', true);
  failOriginal(new Error('Battery removed'));
  await Promise.resolve();
  assert.equal(last.paused, false);
  audio.setLevel('voice', 0);
  assert.equal(last.paused, true);
});
