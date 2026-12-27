(function install(root) {
  "use strict";

  // Static projection of ../evidence/last-slot.json, from each cancellation on.
  // Keep lane lengths independent. The receiver arrays describe final state only.
  function lane(start, receipt, entries) {
    return Object.freeze(entries.map(([label, slot], offset) => Object.freeze({
      seq: start + offset,
      label,
      slot,
      receipt: offset === entries.length - 1 ? receipt : "Pending",
    })));
  }

  const early = lane(3, "B", [
    ["A cancelled", "Free"],
    ["A denied · revoked", "Free"],
    ["B reserved", "B"],
    ["B released", "B"],
    ["B observed", "B"],
  ]);
  const keep = lane(4, "Empty", [
    ["A cancelled", "A"],
    ["A blocked", "A"],
    ["B denied · budget", "A"],
  ]);
  const recover = lane(4, "B", [
    ["A cancelled", "A"],
    ["A reservation retired", "Free"],
    ["A suppressed", "Free"],
    ["B reserved", "B"],
    ["B released", "B"],
    ["B observed", "B"],
  ]);
  const late = lane(5, "A", [
    ["A cancelled", "A"],
    ["A observed", "A"],
    ["B denied · budget", "A"],
  ]);
  const cases = [[early, early], [keep, recover], [late, late]];
  const timings = ["EARLY", "MIDDLE", "LATE"];
  const predictions = ["LEFT", "RIGHT", "UNSURE"];
  const picks = ["ALEFT", "BRIGHT", "BOTH"];
  const reasons = ["DENIED", "REVOKED", "LOST"];
  const policies = ["SHUTDOWN", "IGNORE", "ISOLATE"];
  const scenes = ["deck", "approved", "pair", "extra", "queue", "comparison",
    "gate", "trace", "proof", "contain", "outcome", "solved"];
  const clear = Object.freeze({ pick: "", reason: "", feedback: "", policy: "" });

  function initial() {
    return Object.freeze({
      scene: "deck", index: 0, row: 1, choice: "", ...clear, prediction: "",
    });
  }
  const fields = Object.keys(initial());

  function validRow(row) {
    return Number.isInteger(row) && row >= 0 && row < cases.length;
  }

  function last(row) {
    if (!validRow(row)) return 0;
    const [left, right] = cases[row];
    return Math.max(left.length, right.length) - 1;
  }

  // Reject accessors and inherited fields without invoking them.
  function field(object, name) {
    if (!object || typeof object !== "object") return undefined;
    return Object.getOwnPropertyDescriptor(object, name)?.value;
  }

  function validPosition(row, index) {
    return validRow(row) && Number.isInteger(index) && index >= 0 && index <= last(row);
  }

  function lanes(state) {
    const row = field(state, "row");
    const index = field(state, "index");
    if (!validPosition(row, index) || (Object.hasOwn(state, "scene") && !validState(state))) {
      return Object.freeze([keep[0], recover[0]]);
    }
    return Object.freeze(cases[row].map(events => events[Math.min(index, events.length - 1)]));
  }

  function validState(state) {
    const base = initial();
    if (!fields.every(key => typeof field(state, key) === typeof base[key])) {
      return false;
    }
    const { scene, row, index, choice, pick, reason, prediction, feedback, policy } = state;
    if (!scenes.includes(scene) || !validPosition(row, index) ||
        !["", "WITHDRAW", "RELEASE"].includes(choice) ||
        (prediction && !predictions.includes(prediction)) ||
        (pick && !picks.includes(pick)) || (reason && !reasons.includes(reason))) return false;
    if (["proof", "contain", "outcome", "solved"].includes(scene)) {
      if (row !== 1 || index !== last(1)) return false;
      if (scene === "proof") return !policy && (!feedback || feedback === hint(pick, reason));
      if (pick !== "BRIGHT" || reason !== "DENIED" || feedback) return false;
      if (scene === "contain") return policy === "";
      if (scene === "outcome") return policy === "SHUTDOWN" || policy === "IGNORE";
      return policy === "ISOLATE";
    }
    return !pick && !reason && !feedback && !policy &&
      (scene === "trace" || (row === 1 && index === 0 && !prediction));
  }

  function hint(pick, reason) {
    if (!pick) return "Choose the delivery shown in the receiver records.";
    if (pick === "ALEFT") return "Check the left tray. Did A ever reach it?";
    if (pick === "BOTH") return "Compare the trays. Which one has a receipt for B?";
    if (!reason) return "Select the host event that explains the empty left tray.";
    if (reason === "REVOKED") return "A was cancelled. Read the decision for B on the left.";
    if (reason === "LOST") return "Check left event 6. Did the host ever release B?";
    return "";
  }

  function step(state, action) {
    if (action === "RESET" || !validState(state)) return initial();
    if (typeof action !== "string") return state;
    // Copy only model-owned data, never incidental UI properties or getters.
    const update = changes => {
      const next = {};
      for (const key of fields) next[key] = Object.hasOwn(changes, key) ? changes[key] : field(state, key);
      return Object.freeze(next);
    };
    const { scene, row, index } = state;
    switch (scene) {
      case "deck":
        if (action === "USE") return update({ scene: "approved" });
        break;
      case "approved":
        if (action === "PAIR") return update({ scene: "pair" });
        break;
      case "pair":
        if (action === "EXTRA") return update({ scene: "extra" });
        break;
      case "extra":
        if (action === "QUEUE") return update({ scene: "queue" });
        break;
      case "queue":
        if (action === "WITHDRAW" || action === "RELEASE") {
          return update({ scene: "comparison", choice: action });
        }
        break;
      case "comparison":
        if (action === "RETRY") return update({ scene: "queue", choice: "" });
        if (action === "ARCHIVE") return update({ scene: "gate", row: 1, index: 0 });
        break;
      case "gate":
        if (predictions.includes(action)) return update({ scene: "trace", prediction: action });
        break;
      case "trace":
        if (timings.includes(action)) {
          return update({ ...clear, row: timings.indexOf(action), index: 0, prediction: "" });
        }
        if (action === "STEP" && index < last(row)) return update({ index: index + 1 });
        if (action === "BACK" && index > 0) return update({ index: index - 1 });
        if (action === "CHECK" && row === 1 && index === last(row)) {
          return update({ scene: "proof" });
        }
        break;
      case "proof":
        if (picks.includes(action)) return update({ pick: action, feedback: "" });
        if (reasons.includes(action)) return update({ reason: action, feedback: "" });
        if (action === "FILE") {
          const feedback = hint(state.pick, state.reason);
          return update({ scene: feedback ? "proof" : "contain", feedback });
        }
        if (action === "TRACE") return update({ ...clear, scene: "trace" });
        break;
      // The fictional intervention changes only the rehearsal, never the saved trace.
      case "contain":
      case "outcome":
      case "solved":
        if (action === "TRACE") return update({ ...clear, scene: "trace", prediction: "" });
        if (scene === "contain" && policies.includes(action)) {
          return update({ scene: action === "ISOLATE" ? "solved" : "outcome", policy: action });
        }
        if (scene === "outcome" && action === "AGAIN") {
          return update({ scene: "contain", policy: "" });
        }
        break;
    }
    return state;
  }

  const api = Object.freeze({ initial, step, lanes, last });
  if (typeof module === "object" && module?.exports) module.exports = api;
  else root.SimGame = api;
})(globalThis);
