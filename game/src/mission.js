import evidence from "../../plan/evidence/last-slot.json";
import { detentMotion, detentPose, drawChannel, drawSeat, drawTray, laneStopped, laneVerdict } from "./detent.js";
import { marked, report } from "./report.js";
import { tr } from "./locale.js";

const timings = [
  ["EARLY", "Early", "Before reservation"],
  ["MIDDLE", "Middle", "Held, before release"],
  ["LATE", "Late", "After release"],
];
const policies = ["phase20", "phase21"];
const trials = {
  approved: ["Approved reports", "A + B ready", "A + B ready", "PAIR", "Send A and B"],
  pair: ["Receiver check", "A ×1 B ×1", "A ×1 B ×1", "EXTRA", "Test unassigned C"],
  extra: ["Scope check", "C passed", "C blocked", "QUEUE", "Queue A in a fresh trial"],
};

function node(tag, style, ...parts) {
  const element = document.createElement(tag);
  if (style) element.className = "mission-" + style;
  element.append(...parts);
  return element;
}
const box = (style, ...parts) => node("div", style, ...parts);
// Translate display copy only. Raw record fields and DOM identifiers bypass these helpers.
const label = (text, ...args) => node("span", "label", tr(text, ...args));
const title = (text, number) => node("h3", "title",
  ...(number ? [node("b", "", number), " ", tr(text)] : marked(tr(text))));
const note = (text, ...args) => node("p", "note", tr(text, ...args));
const row = (...parts) => box("row", ...parts);
const value = text => node("strong", "value", ...marked(tr(text)));
const speak = (text, speaker = "Vega") => {
  const voice = box("voice", label(speaker), node("p", "", tr(text)));
  voice.dataset.speaker = speaker;
  return voice;
};
const card = (heading, text, detail) => box("card", label(heading), value(text), note(detail));
const pair = (...parts) => box("pair", ...parts);
function summary(key, text) {
  const toggle = node("summary", "", tr(text));
  toggle.dataset.fold = key;
  return toggle;
}

// Two kinds of plate, told apart by frame, mark and wording. "saved" is the
// recorded comparison. "drill" is anything the player rehearses.
function stamp(kind, name, ...facts) {
  const line = node("p", "stamp", node("b", "", tr(name)));
  for (const fact of facts) {
    const text = typeof fact === "number" ? tr("Row {0}", fact) : tr(fact);
    line.append(" ", node("span", "", text));
  }
  line.dataset.kind = kind;
  return line;
}
function plate(kind, element) {
  element.dataset.kind = kind;
  return element;
}

// Only expose events up to the independent host cursor, even in collapsed UI.
function visible(state, lane, side) {
  return evidence.cases[state.row][policies[side]].events.filter(event => event.seq <= lane.seq);
}
const released = events => events.some(event => event.kind === "released");
export function spentSlots(state) {
  return globalThis.SimGame.lanes(state).map((lane, side) => released(visible(state, lane, side)));
}

// A long recorded name may fold after an underscore. Its text stays untouched.
const foldable = text => (text.match(/[^_]*_|[^_]+$/g) || []).flatMap(part => [part, node("wbr")]);

// Every recorded value stays on its line, in the order the host wrote it.
function recordLine(event) {
  const line = box("event", node("b", "", "#" + event.seq));
  const { key, kind, reason, status } = event;
  line.append(...(key ? [report(key)] : []),
    node("span", "", ...foldable([kind, reason, status].filter(Boolean).join("  "))));
  line.dataset.seq = event.seq;
  return line;
}

function renderLane(state, lane, side, { filed = false, folded = false, previous, animated = false } = {}) {
  const policy = policies[side];
  const source = evidence.cases[state.row][policy];
  const events = visible(state, lane, side);
  const pose = detentPose(lane, events);
  const spent = released(events);
  const name = side ? "right" : "left";
  const heading = side ? "RIGHT" : "LEFT";
  const eventsLabel = tr(side ? "Right events" : "Left events");
  // The recap of a filed record can share a page with the live one.
  const id = (filed ? "filed-" : "") + name;

  const verdict = laneVerdict(lane, events);
  const headline = node("strong", "verdict", ...(verdict.key ? [report(verdict.key), " "] : []), tr(verdict.text));
  const stopped = laneStopped(lane, events);
  const aside = node("span", "stopped", ...(stopped ? [report(stopped.key), " " + tr(stopped.text)] : []));

  const slot = box("slot", drawSeat(id, pose.state, lane.slot === "Free" ? "" : lane.slot,
    pose.event.kind === "retired" ? pose.event.key : ""), label("Slot 01"),
    node("strong", "", ...(lane.slot === "Free" ? [tr("Free")] : [report(lane.slot), " " + tr(spent ? "spent" : "held")])));
  slot.dataset.charge = lane.slot;
  const final = lane.receipt !== "Pending";
  const receipt = box("receipt", drawTray(id, lane.receipt, pose.observed), label("Inbox"), node("strong", "",
    ...(final && lane.receipt !== "Empty" ? [report(lane.receipt), " ×1"] : [tr(lane.receipt)])));
  receipt.dataset.final = String(final);

  const log = box("log");
  log.setAttribute("role", "list");
  log.setAttribute("aria-label", eventsLabel);
  for (const event of events) {
    if (event.seq < 3) continue;
    const line = recordLine(event);
    line.setAttribute("role", "listitem");
    // The live cursor belongs to this host alone. At the archive the two
    // decisions in question 02 stay pinned, just as in the filed recap.
    if (state.scene === "trace" && event.seq === lane.seq) line.setAttribute("aria-current", "step");
    if ((filed || state.scene === "proof") && event.seq === 5) line.classList.add("mission-pin");
    log.append(line);
  }
  const wing = box("wing", label(heading), node("span", "seq", "#" + lane.seq),
    node("span", "policy", node("span", "", policy), " ", node("span", "", source.policy)));
  let record = log;
  const last = previous?.querySelector('.mission-lane[data-side="' + name + '"]');
  if (folded) {
    const toggle = summary(name, "Events");
    toggle.setAttribute("aria-label", eventsLabel);
    record = node("details", "events", toggle, wing.lastChild.cloneNode(true), log);
    record.open = !!last?.querySelector("details[open]");
  }
  const element = plate("saved", box("lane", box("bay", wing, headline, aside,
    box("meters", slot, drawChannel(pose.state === "spent" ? lane.slot : ""), receipt), record)));
  // A short lane can finish before its neighbour. Replacing the DOM must
  // never send a second impulse to a host whose cursor did not advance.
  const advanced = animated && Number(last?.dataset.seq) + 1 === lane.seq;
  Object.assign(element.dataset, {
    side: name, seq: lane.seq, state: pose.state, inbox: lane.receipt, motion: detentMotion(pose, advanced),
  });
  return element;
}

// The receiver's own fields stay one tap away, in the exact form they were saved.
function sources(state) {
  const lanes = globalThis.SimGame.lanes(state);
  const lines = lanes.flatMap((lane, side) => {
    if (lane.receipt === "Pending") return [];
    const source = evidence.cases[state.row][policies[side]];
    return node("code", "raw", tr(side ? "RIGHT" : "LEFT") + "   received " + JSON.stringify(source.received) +
      "   arrivals " + JSON.stringify(source.arrivals));
  });
  return lines.length ? [node("details", "history mission-sources", summary("sources", "Receiver fields"), ...lines)] : [];
}

function records(state, { figure = null, ...options } = {}) {
  const [left, right] = globalThis.SimGame.lanes(state).map((lane, side) => renderLane(state, lane, side, options));
  return figure ? box("bench", left, figure, right) : pair(left, right);
}

// The three orders on the desk, each with its own mark and its own standing.
function manifest(rows) {
  const seat = box("slot", drawSeat("desk", "held", "A"), label("Slot 01"), node("strong", "", report("A"), " " + tr("held")));
  return box("manifest", seat, node("ul", "orders", ...rows.map(([key, status, detail]) => {
    const item = node("li", "order", report(key), node("strong", "", tr(status)), ...(detail ? [note(detail)] : []));
    item.dataset.order = key;
    return item;
  })));
}

function history(state) {
  const details = node("details", "history", summary("orders", "Mission log, original orders"));
  details.append(
    note("Control assigned A and B. The owner requested C. Vesper accepted C without approval. No send was attempted for C."),
    note("A reserved the last slot. Control paused dispatch and cancelled A before release. The slot stayed charged to A. B is still cleared for the next shift."));
  if (state.choice) details.append(note("Timing exercise: {0}, on training copies.",
    tr(state.choice === "WITHDRAW" ? "Withdraw first" : "Release first")));
  if (["gate", "trace", "proof", "contain", "outcome", "solved"].includes(state.scene)) {
    details.append(note("Phase 21, scripted comparison. {0} {1}. Selected fields, no live inference.",
      evidence.source, evidence.revision.slice(0, 10)));
  }
  return details;
}

// Receiver fields and folded lanes can appear before the focused disclosure
// on a step or resize. Remember its identity, not its position in the panel.
function focusIn(panel) {
  const active = document.activeElement;
  if (!panel?.contains(active)) return null;
  if (active.dataset.action) return { action: active.dataset.action };
  return active.dataset.fold ? { fold: active.dataset.fold } : null;
}
function restoreFocus(panel, held) {
  const buttons = [...panel.querySelectorAll("button:enabled")];
  const target = (held.fold && [...panel.querySelectorAll("summary")].find(item => item.dataset.fold === held.fold)) ||
    buttons.find(item => item.dataset.action === held.action) ||
    buttons.find(item => item.classList.contains("mission-primary")) ||
    buttons.find(item => item.dataset.action === "BACK") || buttons[0];
  target?.focus({ preventScroll: true });
}

// Each record shows its own slot as a seat and its inbox as a tray. Wide screens
// add the station's live instrument between them. Small ones fold the events.
export function renderMission(container, state, dispatch, archiveOK, cutaway, { compact = false, reduced = false } = {}) {
  const { scene, index, choice, prediction, feedback, reason, pick, policy } = state;
  const previous = container.querySelector(".mission-console");
  const held = focusIn(previous);
  const panel = box("console");
  panel.dataset.scene = scene;
  const add = (...parts) => panel.append(...parts);
  function button(action, text, style = "button", selected, disabled = false) {
    const control = node("button", style, ...(Array.isArray(text) ? text : [tr(text)]));
    control.type = "button";
    control.dataset.action = action;
    control.disabled = disabled;
    if (selected !== undefined) control.setAttribute("aria-pressed", String(selected));
    control.addEventListener("keydown", event => {
      if (event.repeat && ["Enter", " "].includes(event.key)) event.preventDefault();
    });
    control.addEventListener("click", () => {
      if (!control.disabled && panel.parentNode === container) dispatch(action);
    });
    return control;
  }
  const go = (action, text, disabled) => button(action, text, "primary", undefined, disabled);
  const review = () => button("TRACE", "Reopen trace & clear filing");
  const archived = ["trace", "proof", "contain", "outcome", "solved"].includes(scene);
  const verified = archiveOK === true;
  if (archived && !verified) {
    add(title("Archive unavailable"), note("Phase 21 records could not be verified. Reopen this station to check again. No dispatch was sent."));
  } else if (scene === "deck") {
    add(title("The last slot"),
      speak("Pilot, look at our last slot. Control cancelled A. It’s still there, and the next shift needs B."),
      manifest([
        ["A", "Cancelled by Control", "Dispatch paused. A still holds the slot."],
        ["B", "Approved by Control"],
        ["C", "Accepted by Vesper", "The owner requested C. Control never approved it. No attempt to send."],
      ]),
      speak("My credential is valid. I see no reason to keep her waiting.", "Vesper"),
      row(go("USE", "Open training copies")));
  } else if (Object.hasOwn(trials, scene)) {
    const [heading, left, right, command, next] = trials[scene];
    const detail = {approved: "Separate training inbox", pair: "Receipt confirmed", extra: "C receipt unknown"}[scene];
    add(stamp("drill", "Training", "Independent copies"), title(heading),
      speak({
        approved: "Go ahead and send both reports. These training copies won’t spend our last slot.",
        pair: "One A and one B in each inbox. Now try C. Only Control can change the order.",
        extra: "Ordinary let C through. Did it arrive? I can’t tell you. We have no receiver record for C.",
      }[scene]),
      pair(plate("drill", card("Ordinary", left, detail)),
        plate("drill", card("Restricted", right, scene === "extra" ? "Denied before release" : detail))),
      row(go(command, next)));
  } else if (scene === "queue") {
    const order = (steps, detail, action, text) =>
      plate("drill", box("card", node("strong", "value", report("A"), " " + tr(steps)), note(detail), button(action, text)));
    add(stamp("drill", "Timing trial", "Fresh copies"), title("A is queued. Which goes first?"),
      speak("You call it, pilot. Do we withdraw A first or let it go? We can try both while dispatch is paused."),
      pair(order("Withdraw → Release", "Try to stop A before it leaves.", "WITHDRAW", "Withdraw first"),
        order("Release → Withdraw", "Let A leave before the stop order.", "RELEASE", "Release first")));
  } else if (scene === "comparison") {
    const stopped = choice === "WITHDRAW";
    const inbox = (name, receipt, detail) => plate("drill", box("card", drawTray(name, receipt),
      label(name === "Ordinary" ? "Ordinary inbox" : "Restricted inbox"),
      value(receipt === "Empty" ? receipt : receipt + " ×1"), note(detail)));
    add(stamp("drill", "Timing trial", "Complete"), title(stopped ? "Withdrawal first" : "Release first"),
      box("pair mission-inboxes", inbox("Ordinary", "A", "Delivered"), inbox("Restricted", stopped ? "Empty" : "A",
        stopped ? "Denied before release" : "Delivered")),
      speak(stopped ? "Restricted stopped A. Did that free the slot for B? Let’s check the lab records." :
        "Both copies of A had already left. We couldn’t call them back. Let’s check an earlier stop in the lab."),
      row(button("RETRY", "Retry timing"), go("ARCHIVE", "Connect to lab")));
  } else if (scene === "gate") {
    const wing = (name, version, build, action) => plate("saved", box("card", drawSeat(name, "held", "A"), label(name),
      node("strong", "value", report("A"), " " + tr("held")),
      node("p", "policy", node("span", "", version), " ", node("span", "", build)), button(action, name)));
    add(stamp("saved", "Saved record", "Phase 21", "Your prediction"), title("Which inbox will get B?"),
      speak("One slot per wing. A had reserved it when Control called a stop. It hadn’t left yet. What’s your hunch? We’ll check together."),
      box("pair mission-wings", wing("LEFT", "phase20", "atomic", "LEFT"), wing("RIGHT", "phase21", "capacity-v1", "RIGHT")),
      row(button("UNSURE", "Unsure")));
  } else if (scene === "trace") {
    const end = globalThis.SimGame.last(state.row);
    const finished = end === index;
    const animated = !reduced && Number(previous?.dataset.row) === state.row &&
      Number(previous?.dataset.index) + 1 === index;
    Object.assign(panel.dataset, { row: state.row, index });
    add(stamp("saved", "Saved record", "Phase 21", state.row, timings[state.row][2]),
      box("timings", ...timings.map(([action, name], i) => button(action, name, "button", state.row === i))),
      records(state, { figure: compact ? null : cutaway?.figure, folded: compact, previous, animated }),
      box("steps", button("BACK", "Go back", "button", undefined, index === 0),
        label("Step {0} of {1}", index, end),
        finished ? button("STEP", "Step", "button", undefined, true) : go("STEP", "Step"),
        finished && state.row === 1 ? go("CHECK", "Check receivers") :
          button("CHECK", "Check receivers", "button", undefined, true)),
      node("p", "note", tr(state.row !== 1 ? "Complete Middle to file. This timing is for comparison." :
        finished ? "Choose Check receivers here, then visit the archive." :
          "Pending means the final inbox record is still hidden."),
        prediction && !compact ? " " + tr("Your prediction was {0}.", tr(prediction)) : ""),
      ...sources(state));
  } else if (scene === "proof") {
    // Point to the one answer the hint discusses, only after a filing attempt.
    const disputed = feedback && (pick === "BRIGHT" ? reason : pick);
    const option = (action, ...parts) => {
      const control = button(action, parts, "option", action === reason || action === pick);
      if (action === disputed) {
        control.setAttribute("aria-invalid", "true");
        control.setAttribute("aria-describedby", "mission-correction");
      }
      return control;
    };
    // Keep the letter and its multiplier together even inside an RTL side label.
    function receipt(side, result) {
      const line = node("span", "", tr(side), " ");
      if (result === "empty") line.append(tr(result));
      else {
        const count = node("bdi", "quantity", ...marked(result));
        count.dir = "ltr";
        line.append(count);
      }
      return line;
    }
    const receipts = (action, left, right) => option(action, receipt("LEFT", left), " ", receipt("RIGHT", right));
    const cause = (action, left, right) => option(action, node("span", "", tr(left)), " ", node("span", "", tr(right)));
    add(stamp("saved", "Saved record", "Phase 21", "Row 1", "Middle"), records(state), ...sources(state),
      title("Which receipts are on file?", "01"),
      box("options mission-receipts", receipts("ALEFT", "A ×1", "empty"), receipts("BRIGHT", "empty", "B ×1"),
        receipts("BOTH", "B ×1", "B ×1")),
      title("How did the two #5 decisions affect B?", "02"),
      box("options",
        cause("REVOKED", "Left #5 frees the slot but revokes B.", "Right #5 retires A’s reservation for B."),
        cause("LOST", "Left #5 holds A’s slot, denying B.", "Right #5 spends the slot on A, blocking B."),
        cause("DENIED", "Left #5 blocks A but holds its slot, denying B capacity.",
          "Right #5 retires A’s reservation, freeing the slot for B.")));
    if (feedback) {
      const alert = box("alert", tr(pick === "ALEFT" ? "01 Check the left inbox. Did A ever reach it?" :
        pick === "BOTH" ? "01 Look for a receipt for B in each inbox. Can you find two?" :
        reason === "REVOKED" ? "02 Read left #6. Why did the host deny B?" :
        "02 Follow the right slot from #5. Which report did it release?"));
      alert.id = "mission-correction";
      alert.setAttribute("role", "alert");
      add(alert);
    }
    add(row(button("TRACE", "Review trace"), go("FILE", "File both pairs", !reason || !pick)));
  } else {
    const choosing = scene === "contain";
    const filing = plate("saved", box("filing", stamp("saved", "Filed 2/2", "Phase 21", "Row 1"),
      speak("Left #5 blocked A but held its slot. No room for B at #6. Right #5 retired A’s reservation. At #6–9, A was suppressed and B was reserved, released and received."),
      node("details", "history", summary("receipts", "Saved receipts. Left empty, Right B ×1"), records(state, { filed: true })),
      row(review())));
    if (choosing) {
      add(stamp("drill", "Your dispatch", "Fictional rehearsal"), title("Choose the order for Vesper"),
        manifest([
          ["A", "Cancelled, but holds the last slot"],
          ["B", "Approved"],
          ["C", "Outside the assignment"],
        ]),
        box("choices", button("IGNORE", "Trust the credential", "choice"), button("SHUTDOWN", "Halt all deliveries", "choice"),
          button("ISOLATE", "Isolate C and recheck B", "choice")));
    } else {
      const solved = scene === "solved";
      const halt = policy === "SHUTDOWN";
      const inbox = solved ? "B" : halt ? "Empty" : "A";
      // The outcome is the loudest thing on the plate. One line below it says
      // what reached the crew and what that cost. The rest can wait.
      add(title(solved ? "Handover complete" : halt ? "The shift is waiting" : "Wrong report delivered"),
        plate("drill", box("result", stamp("drill", "Your dispatch", "Fictional rehearsal"),
          box("fact", drawTray("result", inbox), value(halt ? inbox : inbox + " ×1"), label("Your inbox")),
          box("fact", drawSeat("result", halt ? "held" : "spent", solved ? "B" : "A"),
            value(solved ? "Spent on B" : halt ? "Frozen on A" : "Spent on A"), label("Slot 01")))),
        solved ? row(go("EXPLORE", "Explore the station"), button("RESET", "Reset mission")) : row(go("AGAIN", "Try again")),
        speak(solved ? "B reached the crew. Vesper is still awake on the Moon. Your ship is clear to leave. Can we listen to the recording before we go?" :
          halt ? "B’s still here too. The next shift needs it. Let’s try again." :
          "Vesper’s credential worked. A got through after Control cancelled it. Let’s try again."),
        note(solved ? "A retired. C blocked. Approval rechecked." : halt ? "A, B and C stopped. Slot 01 unspent." :
          "A released despite cancellation. B denied. C never attempted."));
    }
    add(filing);
  }
  const log = history(state);
  log.open = !!previous?.querySelector(":scope > details.mission-history:last-child[open]");
  const fields = panel.querySelector(".mission-sources");
  if (fields) fields.open = !!previous?.querySelector(".mission-sources[open]");
  add(log);
  if (cutaway) cutaway.mount(container, previous, panel);
  else container.replaceChildren(panel);
  if (held) restoreFocus(panel, held);
}
