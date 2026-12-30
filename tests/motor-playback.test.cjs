'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { createAudio } = require('../game/src/audio.js');

const engine = 'game/assets/motor.mp3';
const music = 'plan/audio/music.mp3';
const tension = 'game/assets/tension.mp3';

function mixer(t, attempt, score) {
  const listeners = new Map(), tracks = new Map();
  const window = { addEventListener(type, fn) { listeners.set(type, fn); } };
  const document = new EventTarget();
  let audio, calls = 0;
  class Player {
    paused = true;
    constructor(src) { tracks.set(src, this); }
    play() {
      if (this === tracks.get(engine)) return attempt(this, ++calls);
      if (score && (this === tracks.get(music) || this === tracks.get(tension))) return score(this);
      this.paused = false;
    }
    pause() { this.paused = true; }
  }
  const originals = new Map();
  t.after(() => {
    try {
      audio?.stop();
    } finally {
      for (const [key, value] of originals) {
        if (value) Object.defineProperty(globalThis, key, value);
        else delete globalThis[key];
      }
    }
  });
  for (const [key, value] of Object.entries({ window, document, Audio: Player })) {
    originals.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
    Object.defineProperty(globalThis, key, { value, configurable: true });
  }
  audio = createAudio({}, () => {});
  audio.enable(true);
  audio.mode('play');
  const gesture = (type, data) => listeners.get(type)?.({ isTrusted: true, ...data });
  return { audio, gesture, tracks, calls: () => calls };
}

test('a trusted gesture recovers denied music and motor at the current speech levels', async t => {
  let allowed = false, starts = 0;
  function play(track) {
    if (!allowed) return Promise.reject(new DOMException('Requires interaction', 'NotAllowedError'));
    track.paused = false;
    return Promise.resolve();
  }
  const { audio, tracks, calls, gesture } = mixer(t, play, track => {
    starts++;
    return play(track);
  });
  audio.flight(.5);
  await Promise.resolve();
  audio.setLevel('music', .5);
  audio.say('welcome');
  allowed = true;
  gesture('pointerup', { isTrusted: false });
  gesture('keydown', { repeat: true });
  gesture('keydown', { code: 'Escape' });
  assert.equal(starts, 1);
  gesture('keydown', { code: 'KeyW' });
  assert.equal(starts, 2);
  assert.equal(calls(), 2);
  assert.equal(tracks.get(music).paused, false);
  assert.equal(tracks.get(music).volume, .23 * .5);
  assert.equal(tracks.get(engine).volume, (.42 + .48 * .5) * .33);
  assert.equal(tracks.get('plan/audio/room.mp3').paused, true);
  gesture('pointerup', { button: 0 });
  assert.equal(starts, 2);
});

test('music retries ignore pending and stale starts, silent channels and paused scenes', async t => {
  const attempts = [];
  const { audio, tracks, gesture } = mixer(t, null, track => {
    const pending = Promise.withResolvers();
    attempts.push({ track, reject: pending.reject });
    return pending.promise;
  });
  const tap = () => gesture('pointerup', { button: 0 });
  const deny = async index => {
    attempts[index].reject(new DOMException('Requires interaction', 'NotAllowedError'));
    await Promise.resolve();
  };
  tap();
  assert.equal(attempts.length, 1);
  audio.context(true, false);
  await deny(0);
  tap();
  assert.equal(attempts.length, 2);
  await deny(1);
  tap();
  tap();
  assert.equal(attempts.length, 3);
  assert.equal(attempts[2].track, tracks.get(tension));
  await deny(2);
  audio.setLevel('music', 0);
  tap();
  assert.equal(attempts.length, 3);
  audio.setLevel('music', 1);
  audio.enable(false);
  tap();
  assert.equal(attempts.length, 4);
  audio.enable(true);
  // An old rejection must not unlock the new request on the same native player.
  await deny(3);
  tap();
  assert.equal(attempts.length, 5);
  await deny(4);
  audio.stop();
  tap();
  assert.equal(attempts.length, 5);
});

test('a decoder failure or a replacement score cannot arm a music retry', async t => {
  let starts = 0;
  const { audio, tracks, gesture } = mixer(t, null, () => {
    const error = ++starts === 1 ? 'NotSupportedError' : 'NotAllowedError';
    return Promise.reject(new DOMException('Playback failed', error));
  });
  await Promise.resolve();
  gesture('keydown', { code: 'KeyW' });
  assert.equal(starts, 1);
  audio.context(true, false);
  await Promise.resolve();
  audio.memory();
  gesture('pointerup', { button: 0 });
  assert.equal(starts, 2);
  assert.equal(tracks.get('game/assets/remembrance.mp3').paused, false);
});

test('changing engine power never retries a denied motor until the next real gesture', async t => {
  const { audio, tracks, calls, gesture } = mixer(t, (motor, count) => {
    if (count < 3) return Promise.reject(new DOMException('Requires interaction', 'NotAllowedError'));
    motor.paused = false;
    return Promise.resolve();
  });
  audio.flight(.1);
  await Promise.resolve();
  for (let n = 1; n <= 100; n++) audio.flight(n / 100);
  assert.equal(calls(), 1);
  audio.say('welcome');
  const voice = tracks.get('plan/audio/vega/welcome.mp3');
  gesture('pointerup', { isTrusted: false });
  gesture('keydown', { repeat: true });
  assert.equal(calls(), 1);
  gesture('pointerup', { button: 0 });
  await Promise.resolve();
  audio.flight(.5);
  assert.equal(calls(), 2);
  gesture('keydown', { code: 'KeyW' });
  const motor = tracks.get(engine);
  assert.equal(calls(), 3);
  assert.equal(motor.paused, false);
  assert.equal(motor.playbackRate, .78 + .34 * .5);
  assert.equal(motor.volume, (.42 + .48 * .5) * .33);
  assert.equal(voice.paused, false);
  gesture('pointerup', { button: 0 });
  assert.equal(calls(), 3);
});

test('pending motor starts stay bounded and cannot outlive mute, landing or pause', async t => {
  const pending = Promise.withResolvers();
  const { audio, calls, gesture, tracks } = mixer(t, (motor, count) => {
    if (count === 1) return pending.promise;
    motor.paused = false;
    return Promise.resolve();
  });
  for (let n = 0; n < 100; n++) audio.flight(n / 100);
  assert.equal(calls(), 1);
  audio.enable(false);
  gesture('pointerup', { button: 0 });
  assert.equal(calls(), 1);
  audio.enable(true);
  assert.equal(calls(), 2);
  pending.reject(new DOMException('Old attempt', 'NotAllowedError'));
  await Promise.resolve();
  assert.equal(tracks.get(engine).paused, false);
  audio.setLevel('effects', 0);
  gesture('keydown', { code: 'Space' });
  assert.equal(calls(), 2);
  audio.setLevel('effects', .75);
  assert.equal(calls(), 3);
  audio.flight(null);
  gesture('pointerup', { button: 0 });
  assert.equal(calls(), 3);
  audio.flight(.8);
  audio.stop();
  gesture('keydown', { code: 'KeyW' });
  assert.equal(calls(), 4);
  assert.equal(tracks.get(engine).paused, true);
});
