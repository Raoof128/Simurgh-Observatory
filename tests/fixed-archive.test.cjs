"use strict";

const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { test } = require("node:test");
const { setImmediate: settled } = require("node:timers/promises");
const { runInNewContext } = require("node:vm");
const game = require("../plan/prototype/model.js");

function readDesk() {
  try {
    return readFileSync(require.resolve("../plan/prototype/desk.js"), "utf8");
  } catch (cause) {
    throw new Error("Cannot load the fixed-view controller", { cause });
  }
}
const source = readDesk();

// Drive the real fixed-view buttons with an independently controlled archive check.
function rehearsal(archive) {
  class Element extends EventTarget {
    children = [];
    dataset = {};
    classList = { toggle() {} };
    get firstElementChild() { return this.children[0]; }
    get lastElementChild() { return this.children.at(-1); }
    get textContent() { return this.children.map(item => item.textContent ?? item).join(""); }
    set textContent(value) { this.replaceChildren(...(value ? [value] : [])); }
    append(...items) {
      for (const item of items) {
        if (typeof item === "object") item.parentNode = this;
        this.children.push(item);
      }
    }
    replaceChildren(...items) {
      for (const item of this.children) if (typeof item === "object") item.parentNode = null;
      this.children = [];
      this.append(...items);
    }
    prepend(text) { this.children.unshift(text); }
    after() {}
    focus() {}
    pause() {}
    hasAttribute() { return false; }
    setAttribute() {}
  }
  const nodes = new Map();
  function get(id) {
    if (!nodes.has(id)) nodes.set(id, new Element());
    return nodes.get(id);
  }
  get("cinema").hidden = true;
  const document = Object.assign(new EventTarget(), {
    body: get("body"), documentElement: get("html"), getElementById: get,
    querySelector: get, createElement: () => new Element(), createTextNode: textContent => ({ textContent }),
  });
  runInNewContext(source, {
    document, window: new EventTarget(), SimGame: game, SimArchive: archive,
    matchMedia: () => ({ matches: true }),
  });
  function click(action) {
    const control = get("actions").children.find(node => node.dataset.action === action);
    assert.ok(control, action);
    control.onclick();
  }
  get("actions").children.find(node => node.textContent === "Skip to deck").onclick();
  for (const step of ["USE", "PAIR", "EXTRA", "QUEUE", "WITHDRAW"]) click(step);
  return { click, notice: get("notice"), goal: get("goal"), update: get("update") };
}

test("slow archive verification clears the wait notice without navigating for the player", async () => {
  const { promise, resolve } = Promise.withResolvers();
  const { click, notice, goal, update } = rehearsal({ ready: promise });
  click("ARCHIVE");
  click("ARCHIVE");
  assert.equal(notice.textContent, "Archive · Pending");
  resolve(true);
  await settled();
  assert.equal(notice.textContent, "");
  assert.equal(update.textContent, "Archive · Verified");
  assert.equal(goal.textContent, "Only one gate caught A.");
  click("ARCHIVE");
  assert.equal(goal.textContent, "Which wing can still deliver B?");
});

test("missing, rejected and unverified archives keep proof locked and allow retraining", async () => {
  for (const fault of ["missing", "rejected", "invalid", "truthy"]) {
    const { promise, resolve, reject } = Promise.withResolvers();
    const { click, notice, goal } = rehearsal(fault === "missing" ? undefined : { ready: promise });
    if (fault !== "missing") click("ARCHIVE");
    if (fault === "rejected") reject(new Error("Verification failed"));
    else resolve(fault === "truthy" ? "true" : false);
    await settled();
    if (fault !== "missing") assert.match(notice.textContent, /^Record unavailable/);
    click("ARCHIVE");
    assert.match(notice.textContent, /^Record unavailable/);
    assert.equal(goal.textContent, "Only one gate caught A.");
    click("RETRY");
    assert.equal(notice.textContent, "");
    click("RELEASE");
    click("ARCHIVE");
    assert.equal(goal.textContent, "Too late to recall A.");
  }
});

test("a late failure cannot interrupt a new rehearsal", async () => {
  const { promise, resolve } = Promise.withResolvers();
  const { click, notice, goal } = rehearsal({ ready: promise });
  click("ARCHIVE");
  click("RETRY");
  resolve(false);
  await settled();
  assert.equal(notice.textContent, "");
  assert.equal(goal.textContent, "Control the release");
});
