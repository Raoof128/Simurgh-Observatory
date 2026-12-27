'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { createAudio } = require('../game/src/audio.js');
const { vesperLines } = require('../game/src/vesper.js');

function lunarMixer(t) {
  const players = new Map(), captions = [], plays = [];
  class Player {
    paused = true;
    constructor(src) { this.src = src; players.set(src, this); }
    play() { plays.push(this.src); this.paused = false; }
    pause() { this.paused = true; }
  }
  const globals = { Audio: Player, window: new EventTarget(), document: new EventTarget() };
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
  for (const [key, value] of Object.entries(globals)) {
    previous.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
    Object.defineProperty(globalThis, key, { value, configurable: true });
  }
  audio = createAudio({}, (...entry) => captions.push(entry));
  audio.enable(true);
  audio.mode('play');
  audio.context(true, false);
  return { audio, players, captions, plays };
}

test('lunar speech follows Voice and leaves the station signal on Effects', t => {
  const { audio, players, captions, plays } = lunarMixer(t);
  audio.setLevel('effects', 0);
  audio.say('lunar-intro', true);
  const intro = players.get('game/assets/lunar-intro.mp3');
  assert.equal(intro.paused, false);
  const full = intro.volume;
  audio.setLevel('voice', .5);
  assert.equal(intro.volume, full / 2);
  audio.setLevel('voice', 0);
  assert.equal(intro.paused, true);
  audio.setLevel('effects', 1);
  const before = plays.length;
  audio.say('lunar-witness', true);
  assert.equal(plays.length, before);
  assert.deepEqual(captions.at(-1), ['Vesper', vesperLines['lunar-witness'], 'lunar-witness']);
  audio.say('lock', true);
  assert.equal(plays.at(-1), 'game/assets/vesper.mp3');
});

test('muted lunar messages keep their replay keys and never restart on unmute', t => {
  const { audio, players, captions, plays } = lunarMixer(t);
  audio.enable(false);
  const before = plays.length;
  for (const key of Object.keys(vesperLines).filter(key => key.startsWith('lunar-'))) {
    audio.say(key, true);
    assert.deepEqual(captions.at(-1), ['Vesper', vesperLines[key], key]);
  }
  assert.equal(plays.length, before);
  audio.enable(true);
  assert.ok(!plays.some(path => path.startsWith('game/assets/lunar-')));
  audio.say('lunar-final', true, '', true);
  assert.equal(players.get('game/assets/lunar-final.mp3').paused, false);
});

test('battery removal cuts speech, cancels replies and restores the score without silencing Vega', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const { audio, players, captions, plays } = lunarMixer(t);
  const score = players.get('game/assets/tension.mp3');
  const level = score.volume;
  audio.say('lunar-final', true, 'hint');
  const last = players.get('game/assets/lunar-final.mp3');
  assert.ok(score.volume < level);
  last.currentTime = 2;
  const lateEnd = last.onended;
  audio.silenceVesper();
  assert.equal(last.paused, true);
  assert.equal(last.currentTime, 0);
  assert.equal(last.onended, null);
  assert.equal(last.onerror, null);
  assert.equal(audio.talking(), false);
  assert.equal(score.volume, level);
  assert.deepEqual(captions.at(-1), ['', '']);
  t.mock.timers.tick(15000);
  assert.ok(!plays.includes('plan/audio/vega/hint.mp3'));
  audio.say('welcome');
  // A decoder may already have queued its completion before the battery was pulled.
  lateEnd();
  audio.silenceVesper();
  assert.equal(players.get('plan/audio/vega/welcome.mp3').paused, false);
  assert.equal(captions.at(-1)[0], 'Vega');
});
