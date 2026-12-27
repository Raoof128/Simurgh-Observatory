(function install(root) {
  "use strict";

  // Pins the reviewed extract, distinct from the compressed pack hash inside it.
  const expectedHash = "4da7cc3d4a38c9478e16f8b880b1285ba9e5a3dc7fdc5e926d306e1512d6e5f4";
  const barriers = ["before_admit", "after_admit", "after_release"];
  const timings = ["EARLY", "MIDDLE", "LATE"];

  function describe(event) {
    switch (event.kind) {
      case "cancel": return "cancelled";
      case "denied": return "denied · " + event.reason;
      case "retired": return "reservation retired";
      case "outcome": return event.status;
      case "reserved":
      case "released":
      case "suppressed":
      case "blocked": return event.kind;
      default: throw new Error("Unexpected archive event");
    }
  }

  function project({ events, received }) {
    let slot = "Free";
    const frames = [];
    for (const event of events) {
      // A reservation may already be held at the first visible frame.
      if (event.kind === "reserved") slot = event.key;
      if (event.kind === "retired") slot = "Free";
      if (!frames.length && event.kind !== "cancel") continue;
      frames.push({
        seq: event.seq,
        label: event.key + " " + describe(event),
        slot,
        receipt: event === events.at(-1) ? (received[0] ?? "Empty") : "Pending",
      });
    }
    return frames;
  }

  function matches(game, entry, row) {
    if (entry.row !== row || entry.case.barrier !== barriers[row] ||
        entry.phase20.policy !== "atomic" || entry.phase21.policy !== "capacity-v1") return false;
    const lanes = [project(entry.phase20), project(entry.phase21)];
    const last = Math.max(...lanes.map(lane => lane.length)) - 1;
    if (game.last(row) !== last) return false;

    let state = game.step({ ...game.initial(), scene: "trace" }, timings[row]);
    for (let index = 0; index <= last; index++) {
      if (state.scene !== "trace" || state.row !== row || state.index !== index) return false;
      const actual = game.lanes(state);
      if (!Array.isArray(actual) || actual.length !== 2) return false;
      for (const [side, lane] of lanes.entries()) {
        // The shorter policy holds its terminal frame while the other finishes.
        const expected = lane[Math.min(index, lane.length - 1)];
        const shown = actual[side];
        if (shown.seq !== expected.seq || shown.label !== expected.label ||
            shown.slot !== expected.slot || shown.receipt !== expected.receipt) return false;
      }
      if (index !== last) state = game.step(state, "STEP");
    }
    return true;
  }

  async function verify() {
    try {
      const source = root.SimArchiveRecord;
      if (typeof source !== "string") return false;
      const bytes = new TextEncoder().encode(source);
      const digest = await root.crypto.subtle.digest("SHA-256", bytes);
      const hash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
      if (hash !== expectedHash) return false;
      const { cases } = JSON.parse(source);
      return cases.length === barriers.length &&
        cases.every((entry, row) => matches(root.SimGame, entry, row));
    } catch {
      // Missing browser capabilities or an incompatible model must disable proof.
      return false;
    }
  }

  root.SimArchive = Object.freeze({ ready: verify() });
})(globalThis);
