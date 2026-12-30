'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { createAudio } = require('../game/src/audio.js');
const { dictionary } = require('../game/src/language-menu.js');
const { lines } = require('../game/src/lines.js');
const { vesperLines } = require('../game/src/vesper.js');
const keys = require('../game/locales/en.json');

function radio(t, code, extras = {}) {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const pack = require(`../game/locales/${code}.json`);
  const text = dictionary(keys, code === 'en' ? null : keys.map(key => pack[key]), code);
  const players = new Map(), events = [];
  class Player {
    paused = true;
    constructor(path) { players.set(path, this); }
    play() { this.paused = false; }
    pause() { this.paused = true; }
    end() { this.paused = true; this.onended?.(); }
  }
  const globals = {
    window: new EventTarget(), document: new EventTarget(), Audio: Player,
    SimurghLanguage: { code, text }, ...extras,
  };
  const previous = new Map();
  let audio;
  t.after(() => {
    try { audio?.stop(); }
    finally {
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
  audio = createAudio({}, (speaker, words, key) => events.push({ speaker, words, key }));
  audio.mode('play');
  return { audio, events, players, pack, tick: ms => t.mock.timers.tick(ms) };
}

test('muted Spanish welcome stays up for the displayed 89 characters', t => {
  const { audio, events, players, pack, tick } = radio(t, 'es');
  audio.say('welcome');
  tick(6306);
  assert.equal(events.at(-1).words, pack[lines.welcome]);
  tick(1);
  assert.equal(events.at(-1).words, '');
  assert.equal(players.size, 0);
});

test('German lunar captions outlast short playback without replaying the voice', t => {
  const { audio, events, players, pack, tick } = radio(t, 'de');
  audio.enable(true);
  audio.say('lunar-intro', true);
  const player = players.get('game/assets/lunar-intro.mp3');
  tick(4200);
  player.end();
  tick(5634);
  assert.equal(events.at(-1).words, pack[vesperLines['lunar-intro']]);
  assert.equal(player.paused, true);
  tick(1);
  assert.equal(audio.talking(), false);
});

for (const code of ['en', 'zh-Hans', 'hi']) {
  test(`${code} preserves the welcome timing when the original reading time suffices`, t => {
    // Hindi uses multiple code points for some of its 55 visible characters.
    const { audio, events, tick } = radio(t, code);
    audio.say('welcome');
    tick(4416);
    assert.equal(events.at(-1).key, 'welcome');
    tick(1);
    assert.equal(events.at(-1).words, '');
  });
}

test('a long recording finishes first, then each Spanish reply gets its own turn', t => {
  const { audio, events, players, tick } = radio(t, 'es');
  audio.enable(true);
  audio.say('lock', true, ['one-door', 'blocked']);
  tick(5110);
  assert.equal(events.at(-1).key, 'lock');
  players.get('game/assets/station-lock.mp3').end();
  tick(120);
  assert.equal(events.at(-1).key, 'one-door');
  players.get('plan/audio/vega/one-door.mp3').end();
  tick(4101);
  assert.equal(events.at(-1).key, 'one-door');
  tick(1);
  assert.equal(events.at(-1).key, 'blocked');
  assert.deepEqual(events.filter(e => e.key).map(e => e.key), ['lock', 'one-door', 'blocked']);
});

test('arrival, replacement, pause and shutdown interrupt extended captions immediately', t => {
  const { audio, events, tick } = radio(t, 'es');
  audio.say('lock', true, ['one-door', 'blocked']);
  tick(4900);
  audio.arrive('blocked');
  tick(210);
  assert.equal(events.at(-1).key, 'one-door');
  tick(4102);
  assert.equal(events.at(-1).words, '');
  audio.say('welcome');
  tick(4500);
  audio.say('practice');
  tick(1807);
  assert.equal(events.at(-1).key, 'practice');
  audio.say('lock', true, 'blocked');
  audio.stop();
  audio.mode('play');
  tick(12000);
  assert.equal(events.at(-1).words, '');
  audio.say('lunar-intro', true, 'blocked');
  audio.silenceVesper();
  tick(15000);
  assert.ok(!events.some(e => e.key === 'blocked'));
  assert.equal(audio.talking(), false);
});

test('older browsers without grapheme segmentation still extend long translations', t => {
  const { audio, events, tick } = radio(t, 'es', { Intl: {} });
  audio.say('welcome');
  tick(6306);
  assert.equal(events.at(-1).key, 'welcome');
  tick(1);
  assert.equal(events.at(-1).words, '');
});

test('an oversized translation cannot hold a station or lunar reply indefinitely', t => {
  const { audio, events, tick } = radio(t, 'es', {
    SimurghLanguage: { code: 'es', text: () => 'A'.repeat(500) },
  });
  for (const [key, limit] of [['lock', 8000], ['lunar-intro', 12000]]) {
    audio.say(key, true, 'hint');
    tick(limit - 1);
    assert.equal(events.at(-1).key, key);
    tick(1);
    assert.equal(events.at(-1).key, 'hint');
  }
});

test('a late voice can finish its sentence while playback advances, with a bounded wait', t => {
  let now = 0;
  const { audio, events, players, tick } = radio(t, 'en', { performance: { now: () => now } });
  audio.enable(true);
  audio.say('lock', true, 'one-door');
  const clip = players.get('game/assets/station-lock.mp3');
  clip.currentTime = 4.1;
  now = 8050;
  tick(now);
  assert.equal(events.at(-1).key, 'lock');
  clip.currentTime = 5.5;
  now = 9520;
  tick(1470);
  assert.equal(events.at(-1).key, 'lock');
  clip.end();
  tick(120);
  assert.equal(events.at(-1).key, 'one-door');
  audio.say('lock', true, 'one-door');
  now += 8100;
  clip.currentTime = 1;
  tick(8100);
  assert.equal(events.at(-1).key, 'lock');
  now += 2100;
  tick(2100);
  assert.equal(events.at(-1).key, 'one-door');
  assert.equal(clip.paused, true);
});

test('a stalled decoder with no playback progress cannot hold the reply', t => {
  let now = 0;
  const { audio, events, tick } = radio(t, 'en', { performance: { now: () => now } });
  audio.enable(true);
  audio.say('lock', true, 'one-door');
  now = 8100;
  tick(now);
  assert.equal(events.at(-1).key, 'one-door');
});
