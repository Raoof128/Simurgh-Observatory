"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const vm = require("node:vm");
const { initial, step, lanes, last } = require("./model.js");
const evidence = require("../evidence/last-slot.json");

const run = (start, ...actions) => actions.reduce(step, start);
const queue = run(initial(), "USE", "PAIR", "EXTRA", "QUEUE");
const gate = run(queue, "WITHDRAW", "ARCHIVE");
const trace = step(gate, "UNSURE");
const finish = start => run(start, ...Array(last(start.row)).fill("STEP"));
const proof = step(finish(trace), "CHECK");

test("classic script creates just SimGame, CommonJS leaves globals untouched", () => {
  const sandbox = {};
  vm.runInNewContext(readFileSync(require.resolve("./model.js"), "utf8"), sandbox);
  assert.deepEqual(Object.keys(sandbox), ["SimGame"]);
  assert.equal(globalThis.SimGame, undefined);
  assert.ok(Object.isFrozen(sandbox.SimGame));
  assert.equal(sandbox.SimGame.step(sandbox.SimGame.initial(), "USE").scene, "approved");
});

test("both timing choices, retry, prediction and reset", () => {
  assert.deepEqual(initial(), {
    scene: "deck", index: 0, row: 1, choice: "", pick: "", reason: "",
    feedback: "", prediction: "", policy: "",
  });
  let state = initial();
  for (const [action, scene] of [
    ["USE", "approved"], ["PAIR", "pair"], ["EXTRA", "extra"], ["QUEUE", "queue"],
  ]) {
    state = step(state, action);
    assert.equal(state.scene, scene);
    assert.ok(Object.isFrozen(state));
    assert.equal(step(state, action), state);
  }
  for (const choice of ["WITHDRAW", "RELEASE"]) {
    const result = step(state, choice);
    assert.equal(result.scene, "comparison");
    assert.equal(result.choice, choice);
    assert.deepEqual(step(result, "RETRY"), queue);
    const archive = step(result, "ARCHIVE");
    assert.equal(archive.scene, "gate");
    assert.equal(archive.index, 0);
    assert.equal(archive.row, 1);
    assert.equal(step(archive, "STEP"), archive);
    for (const prediction of ["LEFT", "RIGHT", "UNSURE"]) {
      const predicted = step(archive, prediction);
      assert.equal(predicted.scene, "trace");
      assert.equal(predicted.prediction, prediction);
      assert.equal(step(finish(predicted), "CHECK").scene, "proof");
      assert.deepEqual(step(predicted, "RESET"), initial());
    }
  }
});

// Derive occupancy from the whole host log, including pre-cancellation events.
function expected(record, index) {
  const events = record.events;
  const cursor = Math.min(events.findIndex(e => e.kind === "cancel") + index, events.length - 1);
  let slot = "Free";
  for (const e of events.slice(0, cursor + 1)) {
    if (e.kind === "reserved") slot = e.key;
    if (e.kind === "retired") slot = "Free";
  }
  const { seq, kind, key, reason } = events[cursor];
  const text = {
    cancel: "cancelled", denied: "denied · " + reason, reserved: "reserved",
    released: "released", outcome: "observed", retired: "reservation retired",
    blocked: "blocked", suppressed: "suppressed",
  };
  assert.ok(Object.hasOwn(text, kind));
  assert.deepEqual(record.arrivals.map(arrival => arrival.key), record.received);
  const receipt = cursor === events.length - 1 ? record.received[0] ?? "Empty" : "Pending";
  return { seq, label: key + " " + text[kind], slot, receipt };
}

test("every event and terminal receipt agrees with the three pinned pairs, both directions", () => {
  assert.equal(evidence.source_schema, "simurgh.capacity.v1");
  assert.equal(evidence.model_inference, false);
  assert.deepEqual(evidence.cases.map(c => c.row), [0, 1, 2]);
  assert.deepEqual([0, 1, 2].map(last), [4, 5, 2]);
  for (const { row, phase20, phase21 } of evidence.cases) {
    let state = step(trace, ["EARLY", "MIDDLE", "LATE"][row]);
    assert.equal(state.row, row);
    assert.equal(step(state, "BACK"), state);
    const snapshots = [];
    for (let i = 0; i <= last(row); i++) {
      assert.equal(state.index, i);
      const view = lanes(state);
      assert.ok(Object.isFrozen(view) && view.every(Object.isFrozen));
      assert.deepEqual(view, [expected(phase20, i), expected(phase21, i)]);
      snapshots.push(view);
      if (row !== 1 || i !== 5) assert.equal(step(state, "CHECK"), state);
      state = step(state, "STEP");
    }
    assert.equal(step(state, "STEP"), state);
    for (const view of snapshots.reverse()) {
      assert.deepEqual(lanes(state), view);
      state = step(state, "BACK");
    }
  }
});

test("proof requires both answers, hints are targeted and corrected answers work", () => {
  assert.equal(proof.scene, "proof");
  const hints = new Set();
  for (const pick of ["", "ALEFT", "BRIGHT", "BOTH"]) {
    for (const reason of ["", "DENIED", "REVOKED", "LOST"]) {
      const answer = run(proof, reason, pick);
      assert.equal(answer.pick, pick);
      assert.equal(answer.reason, reason);
      const result = step(answer, "FILE");
      const pass = pick === "BRIGHT" && reason === "DENIED";
      assert.equal(result.scene, pass ? "contain" : "proof");
      if (!pass) {
        assert.ok(result.feedback);
        hints.add(result.feedback);
        assert.equal(run(result, "BRIGHT", "DENIED", "FILE").scene, "contain");
      }
      assert.deepEqual(step(result, "RESET"), initial());
      assert.deepEqual(step(result, "TRACE"), pass ? { ...finish(trace), prediction: "" } : finish(trace));
    }
  }
  assert.equal(hints.size, 6);
});

test("containment rehearsal requires proof and preserves the recorded result", () => {
  const contain = run(proof, "BRIGHT", "DENIED", "FILE");
  assert.equal(contain.scene, "contain");
  assert.equal(contain.policy, "");
  assert.equal(step(contain, "AGAIN"), contain);
  for (const policy of ["SHUTDOWN", "IGNORE", "ISOLATE"]) {
    assert.equal(step(proof, policy), proof);
    const result = step(contain, policy);
    assert.equal(result.policy, policy);
    assert.equal(result.scene, policy === "ISOLATE" ? "solved" : "outcome");
    assert.deepEqual(lanes(result), lanes(proof));
    assert.equal(step(result, "ISOLATE"), result);
    if (policy === "ISOLATE") {
      assert.equal(step(result, "AGAIN"), result);
    } else {
      assert.deepEqual(step(result, "AGAIN"), contain);
      assert.equal(run(result, "AGAIN", "ISOLATE").scene, "solved");
    }
    assert.deepEqual(step(result, "TRACE"), { ...finish(trace), prediction: "" });
    assert.deepEqual(step(result, "RESET"), initial());
  }
});

test("stale selections cannot carry into another timing", () => {
  const wrong = run(proof, "ALEFT", "REVOKED", "FILE");
  const retry = run(wrong, "TRACE", "LATE", "EARLY", "MIDDLE");
  assert.deepEqual(retry, { ...trace, prediction: "" });
  assert.equal(step(retry, "FILE"), retry);
  assert.equal(step(step(finish(retry), "CHECK"), "FILE").scene, "proof");
});

test("ignore unknown or out-of-order actions, fail closed on invalid coordinates", () => {
  for (const action of [null, undefined, 1, {}, [], "use", "__proto__", "constructor", "FILE", "STEP"]) {
    assert.equal(step(queue, action), queue);
  }
  for (const invalid of [null, {}, { ...proof, row: -1 }, { ...proof, index: 50 },
    { ...proof, feedback: "untrusted" }, { ...initial(), index: 5 },
    { ...trace, row: "1" }, { ...proof, index: NaN }, { ...trace, row: 0.5 },
    { get scene() { throw Error("getter should never run"); } }]) {
    assert.deepEqual(step(invalid, "FILE"), initial());
    assert.ok(lanes(invalid).every(view => view.receipt === "Pending"));
  }
  assert.equal(last("__proto__"), 0);
  const extra = { ...queue, get debug() { throw Error("unrelated getter"); } };
  assert.deepEqual(step(extra, "RELEASE"), step(queue, "RELEASE"));
  assert.throws(() => { lanes(proof)[0].receipt = "A"; }, TypeError);
  assert.equal(lanes(proof)[0].receipt, "Empty");
});
