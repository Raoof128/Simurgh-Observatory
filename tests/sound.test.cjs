"use strict";

const assert = require("node:assert/strict");
const test = require("node:test");
const vm = require("node:vm");
const { readFileSync } = require("node:fs");
const game = require("../plan/prototype/model.js");
const source = readFileSync(require.resolve("../plan/prototype/sound.js"), "utf8");

function harness(failure, clock = {}) {
  const page = new EventTarget();
  const document = new EventTarget();
  const movie = new EventTarget();
  const voice = Object.assign(new EventTarget(), { paused: true });
  const plays = [];
  const tracks = new Map();
  class Audio {
    paused = true;
    currentTime = 0;
    constructor() {
      if (failure === "constructor") throw Error("Media unavailable");
    }
    set src(path) {
      this.path = path;
      this.name = path.replace("../audio/", "").replace(".mp3", "");
      tracks.set(this.name, this);
    }
    play() {
      if (failure === "throw") throw Error("Decoder failure");
      if (failure === "reject") return Promise.reject(Error("Playback denied"));
      this.paused = false;
      plays.push(this.name);
      if (failure === "pending") {
        return new Promise((resolve, reject) => { this.cancel = reject; });
      }
      return Promise.resolve();
    }
    pause() {
      this.paused = true;
      this.cancel?.(Error("Interrupted before playback"));
    }
  }
  const sandbox = { Audio, SimGame: game, document, addEventListener: page.addEventListener.bind(page), ...clock };
  vm.runInNewContext(source, sandbox);
  const sound = sandbox.SimSound.create({ movie, voice });
  const active = () => [...tracks.keys()].filter(name => !tracks.get(name).paused);
  let state = game.initial();
  function act(action) {
    const next = game.step(state, action);
    const start = plays.length;
    sound.transition(state, action, next);
    state = next;
    return plays.slice(start);
  }
  function deck() {
    sound.setMode("deck");
    sound.setEnabled(true);
  }
  function trace() {
    deck();
    ["USE", "PAIR", "EXTRA", "QUEUE", "WITHDRAW", "ARCHIVE", "RIGHT"].forEach(act);
  }
  return { sound, active, plays, tracks, act, deck, trace, movie, voice, document, page };
}

const loops = ["music", "room"];

function frameClock() {
  const frames = new Map();
  let time = 0, id = 0;
  return {
    api: {
      performance: { now: () => time },
      requestAnimationFrame(fn) { frames.set(++id, fn); return id; },
      cancelAnimationFrame(key) { frames.delete(key); },
    },
    pending: () => frames.size,
    advance(ms) {
      time += ms;
      const due = [...frames.values()];
      frames.clear();
      for (const fn of due) fn(time);
    },
  };
}

test("the two beds rise together, duck promptly, and recover from the current level", () => {
  const clock = frameClock();
  const { voice, tracks, plays, deck } = harness(undefined, clock.api);
  deck();
  const level = () => tracks.get("music").volume;
  assert.equal(level(), 0);
  clock.advance(120);
  assert.ok(level() > 0 && level() < 0.8);
  assert.equal(tracks.get("room").volume, level());
  clock.advance(400);
  assert.equal(level(), 0.8);
  voice.paused = false;
  voice.dispatchEvent(new Event("play"));
  clock.advance(30);
  assert.ok(level() > 0.3 && level() < 0.8);
  clock.advance(65);
  assert.equal(level(), 0.3);
  voice.paused = true;
  voice.dispatchEvent(new Event("pause"));
  clock.advance(140);
  const mid = level();
  assert.ok(mid > 0.3 && mid < 0.8);
  voice.paused = false;
  voice.dispatchEvent(new Event("play"));
  assert.equal(level(), mid);
  assert.equal(clock.pending(), 1);
  clock.advance(100);
  assert.equal(level(), 0.3);
  voice.error = new Error("radio unavailable");
  voice.dispatchEvent(new Event("error"));
  clock.advance(500);
  assert.equal(level(), 0.8);
  assert.equal(clock.pending(), 0);
  assert.deepEqual(plays, loops);
});

test("mute and suspension cancel pending fades and never resume an effect", () => {
  const clock = frameClock();
  const { sound, page, tracks, deck, active } = harness(undefined, clock.api);
  deck();
  clock.advance(80);
  sound.cue("guide");
  page.dispatchEvent(new Event("blur"));
  assert.equal(clock.pending(), 0);
  assert.deepEqual(active(), []);
  page.dispatchEvent(new Event("focus"));
  assert.deepEqual(active(), loops);
  assert.equal(tracks.get("room").volume, 0);
  assert.equal(clock.pending(), 1);
  sound.setEnabled(false);
  assert.equal(clock.pending(), 0);
  clock.advance(500);
  assert.deepEqual(active(), []);
});

test("opt-in, shared mute, fixed local names, idempotent modes and radio ducking", () => {
  const { sound, active, plays, tracks, movie, voice } = harness();
  assert.ok(movie.muted && voice.muted);
  sound.cue("press");
  sound.setEnabled("true");
  assert.equal(tracks.size, 0);
  sound.setEnabled(true);
  assert.equal(movie.muted, false);
  assert.equal(voice.muted, false);
  sound.setMode("deck");
  sound.cue("press");
  sound.setMode("deck");
  assert.deepEqual(plays, [...loops, "press"]);
  assert.deepEqual(active(), plays);
  for (const name of ["../bad", "constructor", "__proto__", "room", ["press"]]) sound.cue(name);
  assert.equal(tracks.size, 3);
  for (const [name, audio] of tracks) assert.equal(audio.path, "../audio/" + name + ".mp3");
  voice.paused = false;
  voice.dispatchEvent(new Event("play"));
  for (const name of loops) {
    assert.equal(tracks.get(name).loop, true);
    assert.equal(tracks.get(name).volume, 0.3);
  }
  voice.paused = true;
  voice.dispatchEvent(new Event("pause"));
  for (const name of loops) assert.equal(tracks.get(name).volume, 0.8);
  sound.setEnabled(false);
  assert.ok(movie.muted && voice.muted);
  assert.deepEqual(active(), []);
});

test("film, rail, pause, blur and backgrounding discard pending effects", () => {
  const { sound, page, document, active, deck, tracks } = harness();
  deck();
  for (const mode of ["film", "rail", "paused"]) {
    sound.cue("press");
    tracks.get("press").currentTime = 0.2;
    sound.setMode(mode);
    assert.equal(tracks.get("press").currentTime, 0);
    sound.cue("step");
    assert.deepEqual(active(), []);
    sound.setMode("deck");
    assert.deepEqual(active(), loops);
  }
  sound.cue("guide");
  page.dispatchEvent(new Event("blur"));
  assert.deepEqual(active(), []);
  document.hidden = true;
  document.dispatchEvent(new Event("visibilitychange"));
  page.dispatchEvent(new Event("focus"));
  assert.deepEqual(active(), []);
  document.hidden = false;
  document.dispatchEvent(new Event("visibilitychange"));
  assert.deepEqual(active(), loops);
});

test("only new forward receiver records sound, including after the shorter lane ends", () => {
  const { act, trace, active } = harness();
  trace();
  for (const [timing, expected] of [
    ["EARLY", [["deny"], ["reserve"], ["send"], ["receive"]]],
    ["MIDDLE", [["deny", "free"], ["deny"], ["reserve"], ["send"], ["receive"]]],
    ["LATE", [["step"], ["deny", "receive"]]],
  ]) {
    assert.deepEqual(act(timing), []);
    assert.deepEqual(active(), loops);
    for (const cues of expected) {
      assert.deepEqual(act("STEP"), cues);
      assert.deepEqual(active().sort(), [...loops, ...cues].sort());
    }
    assert.deepEqual(act("STEP"), []);
    assert.deepEqual(act("BACK"), []);
    assert.deepEqual(active(), loops);
    assert.deepEqual(act("STEP"), expected.at(-1));
  }
  assert.deepEqual(act("RESET"), []);
  assert.deepEqual(active(), loops);
});

test("training never sounds a receipt for C and review never replays results", () => {
  const { act, deck, active } = harness();
  deck();
  for (const [action, cue] of [
    ["USE", "guide"], ["PAIR", "receive"], ["EXTRA", "deny"], ["QUEUE", "reserve"],
    ["RELEASE", "send"], ["RETRY", "press"], ["WITHDRAW", "deny"],
    ["ARCHIVE", "shutter"], ["LEFT", "press"],
  ]) assert.deepEqual(act(action), [cue]);
  for (let i = 0; i < game.last(1); i++) act("STEP");
  assert.deepEqual(act("CHECK"), ["shutter"]);
  assert.deepEqual(act("FILE"), ["error"]);
  act("BRIGHT");
  act("DENIED");
  assert.deepEqual(act("FILE"), ["seal"]);
  for (const policy of ["IGNORE", "SHUTDOWN"]) {
    assert.deepEqual(act(policy), ["error"]);
    act("AGAIN");
  }
  assert.deepEqual(act("ISOLATE"), ["success"]);
  assert.deepEqual(act("TRACE"), []);
  assert.deepEqual(active(), loops);
});

test("skipping or muting cancels pending play requests without retries", async () => {
  const { sound, deck, active, plays } = harness("pending");
  deck();
  sound.cue("guide");
  sound.setMode("film");
  sound.setMode("deck");
  assert.deepEqual(active(), loops);
  sound.setEnabled(false);
  await new Promise(resolve => setImmediate(resolve));
  assert.deepEqual(active(), []);
  assert.deepEqual(plays, [...loops, "guide", ...loops]);
});

test("missing audio, synchronous exceptions and rejected playback leave decisions usable", async () => {
  for (const failure of ["constructor", "throw", "reject"]) {
    const { trace, act, sound, active } = harness(failure);
    trace();
    act("STEP");
    sound.setEnabled(false);
    assert.deepEqual(active(), []);
  }
  await new Promise(resolve => setImmediate(resolve));
});
