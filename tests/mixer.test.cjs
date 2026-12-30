'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { createAudio } = require('../game/src/audio.js');
const { lines } = require('../game/src/lines.js');
const { vesperLines } = require('../game/src/vesper.js');

const music = 'plan/audio/music.mp3';
const room = 'plan/audio/room.mp3';
const welcome = 'plan/audio/vega/welcome.mp3';
const hint = 'plan/audio/vega/hint.mp3';
const motor = 'game/assets/motor.mp3';
const signal = 'game/assets/vesper.mp3';
const lockdownVoice = 'game/assets/station-lock.mp3';
const reply = 'plan/audio/vega/one-door.mp3';
const directions = 'plan/audio/vega/blocked.mp3';
const lockdownReplies = Object.freeze(['one-door', 'blocked']);

function harness(t, pending = '', clock = {}) {
  const page = new EventTarget();
  const document = Object.assign(new EventTarget(), { hidden: false });
  const movie = {};
  const players = new Map();
  const plays = [];
  const captions = [];
  class Player extends EventTarget {
    paused = true;
    ended = false;
    currentTime = 0;
    volume = 1;
    constructor(src) {
      super();
      this.src = src;
      players.set(src, this);
    }
    play() {
      plays.push(this.src);
      this.paused = false;
      this.ended = false;
      if (this.src === pending) {
        return new Promise((_, reject) => { this.reject = reject; });
      }
      return Promise.resolve();
    }
    pause() { this.paused = true; }
    emit(type) {
      const event = new Event(type);
      this.dispatchEvent(event);
      this['on' + type]?.(event);
    }
  }
  const originals = new Map();
  let audio;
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
  const globals = { Audio: Player, window: page, document, ...clock };
  for (const [key, value] of Object.entries(globals)) {
    originals.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
    Object.defineProperty(globalThis, key, { value, configurable: true });
  }
  audio = createAudio(movie, (speaker, text) => captions.push([speaker, text]));
  audio.enable(true);
  audio.mode('play');
  const active = () => [...players.values()].filter(p => !p.paused).map(p => p.src).sort();
  return { audio, page, document, movie, players, plays, captions, active };
}

test('a missing cue script leaves mission transitions available', t => {
  const { audio } = harness(t);
  assert.doesNotThrow(() => audio.transition({ scene: 'deck' }, 'USE', { scene: 'approved' }));
});

test('music and ambience fade under speech and pause cancels their recovery', t => {
  const frames = new Map();
  let time = 0, id = 0;
  const { audio, players, active } = harness(t, '', {
    performance: { now: () => time },
    requestAnimationFrame(fn) { frames.set(++id, fn); return id; },
    cancelAnimationFrame(key) { frames.delete(key); },
  });
  function advance(ms) {
    time += ms;
    // Both channels share one frame. Newly queued callbacks wait for the next one.
    assert.equal(frames.size, 1);
    const [step] = frames.values();
    frames.clear();
    step(time);
  }
  function checkLevels(score, ambience) {
    for (const [path, expected] of [[music, score], [room, ambience]]) {
      const actual = players.get(path).volume;
      assert.ok(Math.abs(actual - expected) < 1e-6,
        `${path} at ${time} ms expected ${expected}, got ${actual}`);
    }
  }
  checkLevels(0, 0);
  advance(205);
  checkLevels(.385, .41);
  advance(205);
  checkLevels(.77, .82);
  assert.equal(frames.size, 0);

  audio.say('welcome');
  advance(30);
  checkLevels(.554, .62);
  advance(45);
  checkLevels(.23, .32);
  assert.equal(frames.size, 0);

  players.get(welcome).emit('ended');
  advance(205);
  checkLevels(.5, .57);
  audio.stop();
  assert.equal(frames.size, 0);
  assert.deepEqual(active(), []);
});

test('independent mix levels preserve preferences and stop both zeroed beds', t => {
  const { audio, active, players } = harness(t);
  assert.deepEqual(audio.levels(), { music: 1, ambience: 1, voice: 1, effects: 1 });
  const initialMusic = players.get(music).volume;
  const initialRoom = players.get(room).volume;
  audio.setLevel('music', .4);
  assert.ok(players.get(music).volume < initialMusic);
  assert.equal(players.get(room).volume, initialRoom);
  audio.setLevel('ambience', 0);
  assert.deepEqual(active(), [music]);
  audio.setLevel('music', 0);
  assert.deepEqual(active(), []);
  audio.setLevel('ambience', .65);
  audio.setLevel('voice', .55);
  audio.setLevel('effects', .75);
  audio.stop();
  assert.deepEqual(active(), []);
  audio.mode('play');
  assert.deepEqual(active(), [room]);
  assert.deepEqual(audio.levels(), { music: 0, ambience: .65, voice: .55, effects: .75 });
});

test('voice and mechanical effects can be silenced separately without losing dialogue', t => {
  const { audio, active, captions, plays } = harness(t);
  audio.say('welcome');
  assert.ok(active().includes(welcome));
  audio.setLevel('voice', 0);
  assert.ok(!active().includes(welcome));
  audio.say('hint');
  assert.deepEqual(captions.at(-1), ['Vega', lines.hint]);
  assert.ok(!plays.includes(hint));
  audio.say('lock', true);
  assert.ok(active().includes(signal));
  assert.ok(!plays.includes(lockdownVoice));
  audio.setLevel('effects', 0);
  assert.deepEqual(active(), [music, room]);
  const count = plays.length;
  audio.say('trade', true);
  audio.cue('press');
  audio.cue('lockdown');
  audio.flight(.7);
  audio.flight(null);
  assert.deepEqual(captions.at(-1), ['Vesper', vesperLines.trade]);
  // Entering or leaving flight can change which ambient beds are active.
  assert.deepEqual(plays.slice(count).filter(src => src !== music && src !== room), []);
  audio.setLevel('voice', 1);
  audio.say('welcome');
  assert.ok(active().includes(welcome));
});

test('mute, focus loss, hidden pages and pause cancel sounds without replaying one-shots', t => {
  const { audio, page, document, movie, captions, active } = harness(t);
  const hide = hidden => {
    document.hidden = hidden;
    document.dispatchEvent(new Event('visibilitychange'));
  };
  for (const [suspend, resume] of [
    [() => audio.enable(false), () => audio.enable(true)],
    [() => page.dispatchEvent(new Event('blur')), () => page.dispatchEvent(new Event('focus'))],
    [() => hide(true), () => hide(false)],
    [() => audio.stop(), () => audio.mode('play')],
  ]) {
    audio.say('welcome');
    audio.cue('press');
    assert.ok(active().includes(welcome));
    suspend();
    audio.cue('success');
    assert.deepEqual(active(), []);
    resume();
    assert.deepEqual(active(), [music, room]);
  }
  audio.mode('film');
  assert.equal(movie.muted, false);
  assert.deepEqual(active(), []);
  hide(true);
  assert.equal(movie.muted, true);
  audio.enable(false);
  hide(false);
  audio.mode('play');
  audio.say('hint');
  assert.deepEqual(captions.at(-1), ['Vega', lines.hint]);
  assert.deepEqual(active(), []);
});

test('late failure and completion of interrupted speech leave the current speaker intact', async t => {
  const { audio, players, active, captions } = harness(t, welcome);
  audio.say('welcome');
  const old = players.get(welcome);
  audio.say('hint');
  assert.equal(old.paused, true);
  // Playback promises can settle after the radio has moved to another line.
  old.reject(new Error('Interrupted by a new line'));
  await new Promise(resolve => setImmediate(resolve));
  old.ended = true;
  old.emit('ended');
  old.emit('error');
  assert.deepEqual(captions.at(-1), ['Vega', lines.hint]);
  assert.ok(audio.talking());
  assert.ok(active().includes(hint));
  audio.say('lock', true);
  assert.equal(players.get(hint).paused, true);
  assert.deepEqual(captions.at(-1), ['Vesper', vesperLines.lock]);
});

test('flight power adjusts one local engine loop and stopping it leaves no motor playing', t => {
  const { audio, players, plays, active } = harness(t);
  audio.flight(.7);
  assert.equal(players.get(motor).loop, true);
  assert.ok(active().includes(motor));
  audio.flight(.35);
  audio.flight(.91);
  assert.equal(plays.filter(src => src === motor).length, 1);
  audio.flight(null);
  assert.equal(players.get(motor).paused, true);
  audio.flight(.7);
  audio.stop();
  assert.deepEqual(active(), []);
});

test('mixer control values cannot supply URLs or mutate unknown mix channels', t => {
  const { audio, players, plays } = harness(t);
  const paths = [...players.keys()];
  const defaults = { ...audio.levels() };
  for (const key of ['https://example.invalid/music', '../outside', '__proto__', 'constructor', ['press']]) {
    audio.setLevel(key, .25);
    audio.cue(key);
    audio.say(key);
    audio.say(key, true);
  }
  for (const value of [NaN, Infinity, '0.25', null]) audio.setLevel('voice', value);
  assert.deepEqual(audio.levels(), defaults);
  assert.deepEqual([...players.keys()], paths);
  assert.deepEqual(plays, [music, room]);
});

test('the first lockdown lets Vesper finish before Vega answers, even without effects', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const { audio, players, plays, captions, active } = harness(t);
  const alert = 'game/assets/tension.mp3';
  audio.context(true, false);
  audio.setLevel('effects', 0);
  assert.deepEqual(active(), [alert, room]);
  const score = players.get(alert);
  const baseline = score.volume;
  audio.say('lock', true, lockdownReplies);
  assert.ok(!plays.includes(signal));
  const line = players.get(lockdownVoice);
  assert.equal(line.paused, false);
  assert.ok(score.volume < baseline);
  const volume = line.volume;
  audio.setLevel('voice', .5);
  assert.equal(line.volume, volume / 2);
  // The recording runs longer than the minimum caption dwell.
  t.mock.timers.tick(5500);
  assert.deepEqual(captions.at(-1), ['Vesper', vesperLines.lock]);
  assert.ok(!plays.includes(reply));
  line.ended = line.paused = true;
  line.emit('ended');
  t.mock.timers.tick(150);
  assert.deepEqual(captions.at(-1), ['Vega', lines['one-door']]);
  assert.equal(players.get(reply).volume, volume / 2);
  assert.equal(plays.filter(src => src === reply).length, 1);
  players.get(reply).emit('ended');
  t.mock.timers.tick(3000);
  assert.deepEqual(captions.at(-1), ['Vega', lines.blocked]);
  assert.equal(plays.at(-1), directions);
});

test('early arrival drops the recorder directions but keeps the key warning', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const { audio, players, plays, captions } = harness(t);
  audio.say('lock', true, lockdownReplies);
  audio.arrive('blocked');
  players.get(lockdownVoice).emit('ended');
  t.mock.timers.tick(5000);
  assert.deepEqual(captions.at(-1), ['Vega', lines['one-door']]);
  audio.arrive('blocked');
  players.get(reply).emit('ended');
  t.mock.timers.tick(4000);
  assert.ok(!plays.includes(directions));
  assert.equal(audio.talking(), false);
});

test('arrival, pause and a new transmission cancel outstanding lockdown directions', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const { audio, players, plays, captions, active } = harness(t);
  audio.context(true, false);
  audio.say('lock', true, lockdownReplies);
  const line = players.get(lockdownVoice);
  const lateEnd = line.onended;
  audio.arrive('blocked');
  audio.say('recorder', true);
  assert.equal(line.paused, true);
  lateEnd();
  assert.ok(active().includes('game/assets/station-recorder.mp3'));
  assert.deepEqual(captions.at(-1), ['Vesper', vesperLines.recorder]);
  audio.say('clear');
  t.mock.timers.tick(9000);
  assert.ok(!plays.includes(reply));
  assert.ok(!plays.includes(directions));
  audio.say('trade', true, 'intercom');
  audio.arrive('intercom');
  assert.deepEqual(captions.at(-1), ['Vesper', vesperLines.trade]);
  players.get('game/assets/station-trade.mp3').emit('ended');
  t.mock.timers.tick(6000);
  assert.ok(!plays.includes('plan/audio/vega/intercom.mp3'));
  audio.say('rail', true, 'latch');
  audio.stop();
  audio.mode('play');
  t.mock.timers.tick(6000);
  assert.ok(!plays.includes('plan/audio/vega/latch.mp3'));
  audio.context(false, false);
  assert.deepEqual(active(), [music, room]);
});

test('a failed station recording leaves the caption and the reply available', async t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const { audio, players, captions, active } = harness(t, lockdownVoice);
  audio.say('lock', true, lockdownReplies);
  players.get(lockdownVoice).reject(new Error('Decoder unavailable'));
  await new Promise(resolve => setImmediate(resolve));
  assert.deepEqual(captions.at(-1), ['Vesper', vesperLines.lock]);
  t.mock.timers.tick(5000);
  assert.deepEqual(captions.at(-1), ['Vega', lines['one-door']]);
  assert.ok(active().includes(reply));
});

test('muted lockdown keeps the exchange readable and unmuting does not replay it', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const { audio, captions, plays } = harness(t);
  audio.enable(false);
  const count = plays.length;
  audio.say('lock', true, lockdownReplies);
  assert.deepEqual(captions.at(-1), ['Vesper', vesperLines.lock]);
  t.mock.timers.tick(5000);
  assert.deepEqual(captions.at(-1), ['Vega', lines['one-door']]);
  t.mock.timers.tick(3000);
  assert.deepEqual(captions.at(-1), ['Vega', lines.blocked]);
  assert.equal(plays.length, count);
  audio.enable(true);
  assert.deepEqual(plays.slice(count), [music, room]);
});

test('a failed radio decoder restores the bed while the caption stays readable', async t => {
  const { audio, players, captions } = harness(t, welcome);
  const score = players.get(music);
  const original = score.volume;
  audio.say('welcome');
  assert.ok(score.volume < original);
  players.get(welcome).reject(new Error('Decoder unavailable'));
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(score.volume, original);
  assert.deepEqual(captions.at(-1), ['Vega', lines.welcome]);
});

test('the window recording hands off both captions on mute and releases the score after playback', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const { audio, players, active, captions } = harness(t);
  const coda = 'game/assets/remembrance.mp3';
  audio.memory();
  assert.ok(active().includes(coda));
  assert.ok(!active().includes(music));
  assert.ok(active().includes('game/assets/buckle.mp3'));
  players.get(coda).emit('ended');
  assert.ok(active().includes(music));
  audio.enable(false);
  audio.memory();
  assert.deepEqual(captions.at(-1), ['Vega', lines.memory]);
  t.mock.timers.tick(5200);
  assert.deepEqual(captions.at(-1), ['Vega', lines.permission]);
  assert.deepEqual(active(), []);
});

test('flight fades advance during continuous steering and restore the engine after mute', t => {
  let now = 0, frame;
  const { audio, players, active } = harness(t, '', {
    performance: { now: () => now },
    requestAnimationFrame(fn) { frame = fn; return 1; },
    cancelAnimationFrame() { frame = null; },
  });
  audio.flight(.65);
  // Game input retargets the ramp before the mixer callback at every frame.
  for (let i = 1; i <= 30; i++) {
    now += 16;
    audio.flight(.65 + .005 * i);
    frame(now);
  }
  assert.ok(players.get(motor).volume > .65);
  assert.ok(!active().includes(room));
  audio.enable(false);
  assert.deepEqual(active(), []);
  audio.enable(true);
  now += 500;
  frame(now);
  assert.ok(active().includes(motor));
  assert.ok(!active().includes(room));
  assert.ok(Math.abs(players.get(motor).volume - .804) < 1e-6);
});

const trainingQueue = ['USE', 'PAIR', 'EXTRA', 'QUEUE'];
const gateStart = [...trainingQueue, 'WITHDRAW', 'ARCHIVE', 'UNSURE'];

function gateHarness(t, pending = '', setup = gateStart) {
  const { readFileSync } = require('node:fs');
  const { runInNewContext } = require('node:vm');
  const game = require('../plan/prototype/model.js');
  const mix = harness(t, pending);
  const context = { SimGame: game };
  runInNewContext(readFileSync(require.resolve('../plan/prototype/sound.js'), 'utf8'), context);
  mix.page.SimSound = context.SimSound;
  mix.audio.context(false, true);
  let state = setup.reduce(game.step, game.initial());
  function act(...actions) {
    for (const name of actions) {
      const next = game.step(state, name);
      mix.audio.transition(state, name, next);
      state = next;
    }
    return game.lanes(state);
  }
  return { ...mix, act };
}

test('training stops the pending A/B receipt before the C denial', t => {
  const receipt = 'plan/audio/receive.mp3';
  const { act, players, audio, active } = gateHarness(t, receipt, ['USE']);
  act('PAIR');
  assert.equal(players.get(receipt).paused, false);
  audio.cue('detent');
  act('EXTRA');
  assert.deepEqual(active(), [music, room, 'game/assets/detent.mp3', 'plan/audio/deny.mp3'].sort());
});

test('training stops dispatch on retry or panel close, preserving a reused player', t => {
  const dispatch = 'plan/audio/send.mp3';
  const { act, players, audio } = gateHarness(t, dispatch, trainingQueue);
  act('RELEASE');
  const clip = players.get(dispatch);
  assert.equal(clip.paused, false);
  act('RETRY');
  assert.equal(clip.paused, true);
  assert.equal(players.get('plan/audio/press.mp3').paused, false);
  act('RELEASE');
  assert.equal(clip.paused, false);
  audio.context(false, false);
  assert.equal(clip.paused, true);
  audio.context(false, true);
  act('RETRY', 'RELEASE');
  audio.cue('send');
  act('RETRY');
  assert.equal(clip.paused, false);
});

test('the Gate cancels an outstanding delivery on rewind and timing change', async t => {
  const receipt = 'game/assets/receive-right.mp3';
  const { act, players, active, audio } = gateHarness(t, receipt);
  act('STEP', 'STEP', 'STEP', 'STEP', 'STEP');
  const clip = players.get(receipt);
  assert.equal(clip.paused, false);
  const rejectOldRequest = clip.reject;
  assert.equal(act('BACK')[1].receipt, 'Pending');
  assert.equal(clip.paused, true);
  act('STEP');
  rejectOldRequest(new Error('Earlier play was interrupted'));
  await Promise.resolve();
  assert.equal(clip.paused, false);
  act('EARLY');
  assert.equal(clip.paused, true);
  assert.deepEqual(active(), [music, room]);
  audio.say('welcome');
  act('STEP');
  audio.context(false, false);
  assert.deepEqual(active(), [music, room, welcome].sort());
});

test('the Gate preserves same-step effects and protects unrelated cues on exit', t => {
  const { act, audio, players } = gateHarness(t);
  const paused = key => players.get((key === 'receive-right' ? 'game/assets/' : 'plan/audio/') + key + '.mp3').paused;
  act('STEP');
  assert.ok(!paused('deny') && !paused('free'));
  act('STEP');
  assert.ok(!paused('deny') && paused('free'));
  act('STEP', 'STEP', 'STEP');
  assert.ok(paused('send') && !paused('receive-right'));
  act('CHECK');
  assert.ok(paused('receive-right') && !paused('shutter'));
  audio.context(false, false);
  assert.ok(!paused('shutter'));
});

test('both symmetric Gate timings keep their single shared receipt centred', t => {
  const { act, plays, active } = gateHarness(t);
  act('EARLY', 'STEP', 'STEP', 'STEP', 'STEP');
  act('LATE', 'STEP', 'STEP');
  assert.deepEqual(plays.filter(src => src.includes('receive')), [
    'plan/audio/receive.mp3', 'plan/audio/receive.mp3',
  ]);
  assert.deepEqual(active(), [music, room, 'plan/audio/deny.mp3', 'plan/audio/receive.mp3'].sort());
});
