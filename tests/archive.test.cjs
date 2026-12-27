"use strict";

const assert = require("node:assert/strict");
const { webcrypto } = require("node:crypto");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { test } = require("node:test");
const { runInNewContext } = require("node:vm");
const game = require("../plan/prototype/model.js");

function read(path) {
  try {
    return readFileSync(join(__dirname, "../plan", path), "utf8");
  } catch (cause) {
    throw new Error("Cannot read " + path, { cause });
  }
}

const mirror = read("evidence/last-slot.json");
const payload = read("evidence/record.js");
const gate = read("prototype/archive.js");

function load(overrides = {}) {
  const context = { TextEncoder, crypto: webcrypto, SimGame: game };
  runInNewContext(payload, context);
  Object.assign(context, overrides);
  runInNewContext(gate, context);
  return context;
}

test("offline payload preserves every byte of the human-readable mirror", async () => {
  const context = load();
  assert.equal(context.SimArchiveRecord, mirror);
  assert.equal(await context.SimArchive.ready, true);
});

test("missing, malformed or altered records never enable proof", async () => {
  for (const SimArchiveRecord of [undefined, null, {}, "{", mirror.trim(),
    mirror.replace("atomic", "other"), mirror.replace("observed", "blocked")]) {
    assert.equal(await load({ SimArchiveRecord }).SimArchive.ready, false);
  }
});

test("unavailable browser APIs and digest rejection resolve false", async () => {
  const reject = async () => { throw new Error("Unavailable"); };
  for (const overrides of [{ TextEncoder: undefined }, { crypto: undefined },
    { crypto: {} }, { crypto: { subtle: { digest: reject } } }, { SimGame: undefined }]) {
    assert.equal(await load(overrides).SimArchive.ready, false);
  }
});

test("model drift in either lane, including held and intermediate frames, disables proof", async () => {
  for (const [row, index, side, field] of [
    [0, 1, 1, "label"], [1, 5, 0, "receipt"], [1, 5, 1, "seq"], [2, 2, 0, "slot"],
  ]) {
    const SimGame = { ...game, lanes(state) {
      const pair = [...game.lanes(state)];
      if (state.row === row && state.index === index) pair[side] = { ...pair[side], [field]: "wrong" };
      return pair;
    } };
    assert.equal(await load({ SimGame }).SimArchive.ready, false, field);
  }
});

test("incorrect timing selection, shortened traces and throwing models disable proof", async () => {
  for (const change of [
    { step: (state, action) => game.step(state, action === "LATE" ? "EARLY" : action) },
    { last: row => game.last(row) - 1 },
    { lanes() { throw new Error("Unavailable"); } },
  ]) {
    assert.equal(await load({ SimGame: { ...game, ...change } }).SimArchive.ready, false);
  }
});
