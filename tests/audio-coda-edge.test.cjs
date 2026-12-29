'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { createAudio } = require('../game/src/audio.js');

function recording(t, clock = {}) {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const tracks = new Map();
  class Player {
    paused = true;
    currentTime = 0;
    constructor(src) { tracks.set(src, this); }
    play() { this.paused = false; }
    pause() { this.paused = true; }
  }
  const globals = { Audio: Player, window: new EventTarget(), document: new EventTarget(), ...clock };
  let audio;
  const originals = new Map();
  t.after(() => {
    try {
      audio?.stop();
    } finally {
      for (const [key, descriptor] of originals) {
        if (descriptor) Object.defineProperty(globalThis, key, descriptor);
        else delete globalThis[key];
      }
    }
  });
  for (const [key, value] of Object.entries(globals)) {
    originals.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
    Object.defineProperty(globalThis, key, { value, configurable: true });
  }
  audio = createAudio({}, () => {});
  audio.setLevel('voice', 0);
  audio.enable(true);
  audio.mode('play');
  audio.memory();
  return {
    audio, tracks, tick: ms => t.mock.timers.tick(ms),
    coda: tracks.get('game/assets/remembrance.mp3'),
    score: tracks.get('plan/audio/music.mp3'),
  };
}

test('a stalled window recording releases the current score without a media event', t => {
  const { audio, tracks, tick, coda, score } = recording(t);
  assert.equal(score.paused, true);
  coda.currentTime = 4;
  tick(6000);
  assert.equal(coda.paused, false);
  audio.context(true, false);
  tick(6000);
  assert.equal(coda.paused, true);
  assert.equal(coda.onended, null);
  assert.equal(score.paused, true);
  assert.equal(tracks.get('game/assets/tension.mp3').paused, false);
});

test('replaying the window recording replaces its timeout and mute cancels recovery', t => {
  const { audio, tick, coda, score } = recording(t);
  const stale = coda.onerror;
  tick(5000);
  audio.memory();
  stale();
  tick(2000);
  assert.equal(coda.paused, false);
  assert.equal(score.paused, true);
  audio.enable(false);
  tick(12000);
  assert.equal(coda.paused, true);
  assert.equal(score.paused, true);
  audio.enable(true);
  assert.equal(coda.paused, true);
  assert.equal(score.paused, false);
});

test('a decoder error cancels the pending fade before the score returns', t => {
  let frame;
  const { coda, score } = recording(t, {
    performance: { now: () => 0 },
    requestAnimationFrame(fn) { frame = fn; return 1; },
    cancelAnimationFrame() { frame = null; },
  });
  coda.onerror();
  frame(500);
  assert.equal(coda.paused, true);
  assert.equal(coda.volume, 0);
  assert.equal(score.paused, false);
  assert.ok(score.volume > 0);
});
