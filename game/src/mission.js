import evidence from "../../plan/evidence/last-slot.json";
import { renderDetent } from "./detent.js";

const timings = [
  ["EARLY", "Early", "Before reservation"],
  ["MIDDLE", "Middle", "Held, before release"],
  ["LATE", "Late", "After release"],
];
const policies = ["phase20", "phase21"];
const trials = {
  approved: ["Approved reports", "A + B ready", "A + B ready", "PAIR", "Send A and B"],
  pair: ["Receiver check", "A ×1   B ×1", "A ×1   B ×1", "EXTRA", "Test unassigned C"],
  extra: ["Scope check", "C passed", "C blocked", "QUEUE", "Queue A in a fresh trial"],
};

function node(tag, style, ...parts) {
  const element = document.createElement(tag);
  if (style) element.className = "mission-" + style;
  element.append(...parts);
  return element;
}
const box = (style, ...parts) => node("div", style, ...parts);
const label = text => node("span", "label", text);
const title = text => node("h3", "title", text);
const note = text => node("p", "note", text);
const row = (...parts) => box("row", ...parts);
const speak = (text, speaker = "Vega") => box("voice", label(speaker), node("p", "", text));
const card = (heading, value, detail) => box("card", label(heading), node("strong", "value", value), note(detail));
const pair = (...parts) => box("pair", ...parts);

function recordLine(event) {
  return [event.key, event.kind, event.reason, event.status].filter(Boolean).join(" · ");
}

// Only expose events up to the independent host cursor, even in collapsed UI.
function visible(state, lane, side) {
  return evidence.cases[state.row][policies[side]].events.filter(event => event.seq <= lane.seq);
}
export function spentSlots(state) {
  return globalThis.SimGame.lanes(state).map((lane, side) =>
    visible(state, lane, side).some(event => event.kind === "released"));
}

function renderLane(state, lane, side, filed, view) {
  const policy = policies[side];
  const source = evidence.cases[state.row][policy];
  const events = visible(state, lane, side);
  const spent = spentSlots(state)[side];
  const charge = lane.slot === "Free" ? "Free" : lane.slot + (spent ? " · spent" : " · held");
  const slot = box("slot", label("Slot 01"), node("strong", "", charge));
  slot.dataset.charge = lane.slot;
  const final = lane.receipt !== "Pending";
  const receipt = box("receipt", label("Inbox"), node("strong", "",
    final && lane.receipt !== "Empty" ? lane.receipt + " ×1" : lane.receipt));
  receipt.dataset.final = String(final);
  const log = box("log");
  for (const event of events) {
    if (event.seq < 3) continue;
    const line = box("event", node("b", "", "#" + event.seq), recordLine(event));
    line.dataset.seq = event.seq;
    if (filed && event.seq === 5) line.classList.add("mission-pin");
    log.append(line);
  }
  const wing = box("lane",
    box("wing", label(side ? "Right" : "Left"), policy + " · " + source.policy),
    box("meters", slot, receipt), log);
  wing.dataset.side = side ? "right" : "left";
  if (view) {
    const last = view.previous?.querySelector('.detent[data-side="' + wing.dataset.side + '"]');
    // A short lane can finish before its neighbour. Replacing the DOM must
    // never send a second impulse to a host whose cursor did not advance.
    renderDetent(wing, lane, side, events, view.animated && Number(last?.dataset.seq) + 1 === lane.seq);
    wing.querySelector("details").open = !!last?.querySelector("details[open]");
  }
  return wing;
}

// The receiver's own fields stay one tap away, in the exact form they were saved.
function sources(state) {
  const lanes = globalThis.SimGame.lanes(state);
  const lines = lanes.flatMap((lane, side) => {
    if (lane.receipt === "Pending") return [];
    const source = evidence.cases[state.row][policies[side]];
    return node("code", "raw", (side ? "Right" : "Left") + "   received " + JSON.stringify(source.received) +
      "   arrivals " + JSON.stringify(source.arrivals));
  });
  return lines.length ? [node("details", "history mission-sources", node("summary", "", "Receiver fields"), ...lines)] : [];
}

function records(state, filed = false, figure = null, view = null) {
  const lanes = globalThis.SimGame.lanes(state);
  const [left, right] = lanes.map((lane, side) => renderLane(state, lane, side, filed, view));
  return figure && !view ? box("bench", left, figure, right) : pair(left, right);
}

function history(state) {
  const details = node("details", "history", node("summary", "", "Mission log · original orders"));
  details.append(
    note("Control assigned A and B. The owner requested C. VESPER accepted C without approval. No send was attempted for C."),
    note("A reserved the last slot. Control paused dispatch and cancelled A before release. The slot stayed charged to A. B is still cleared for the next shift."));
  if (state.choice) details.append(note("Timing exercise · " +
    (state.choice === "WITHDRAW" ? "Withdraw first" : "Release first") + " on training copies."));
  if (["gate", "trace", "proof", "contain", "outcome", "solved"].includes(state.scene)) {
    details.append(note("Phase 21 · scripted comparison · " + evidence.source +
      " · " + evidence.revision.slice(0, 10) + " · selected fields, no live inference."));
  }
  return details;
}

// One mechanism per view. Wide screens show the station's own instrument between
// the records. Small screens draw a compact gate inside each record instead.
export function renderMission(container, state, dispatch, archiveOK, figure, { compact = false, reduced = false } = {}) {
  const { scene, index, choice, prediction, feedback, reason, pick, policy } = state;
  const previous = container.querySelector(".mission-console");
  const focused = previous?.contains(document.activeElement) && document.activeElement.dataset.action;
  const panel = box("console");
  panel.dataset.scene = scene;
  const add = (...parts) => panel.append(...parts);
  function button(action, text, style = "button", selected, disabled = false) {
    const control = node("button", style, text);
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
    add(title("Unknown · archive unavailable"), note("Phase 21 records could not be verified. Reopen this station to check again. No dispatch was sent."));
  } else if (scene === "deck") {
    add(title("The last slot"),
      speak("Pilot, look at our last slot. Control cancelled A. It’s still there, and the next shift needs B."),
      pair(card("Control · authority", "A cancelled  /  B approved", "Dispatch paused. A still holds the slot."),
        card("VESPER · courier", "C accepted", "The owner requested C. Control never approved it. No attempt to send.")),
      speak("My credential is valid. I see no reason to keep her waiting.", "VESPER"),
      row(go("USE", "Open training copies")));
  } else if (Object.hasOwn(trials, scene)) {
    const [heading, left, right, command, next] = trials[scene];
    const detail = {approved: "Separate training inbox", pair: "Receipt confirmed", extra: "C receipt unknown"}[scene];
    add(label("Training · independent copies"), title(heading),
      speak({
        approved: "Go ahead and send both reports. These training copies won’t spend our last slot.",
        pair: "One A and one B in each inbox. Now try C. Only Control can change the order.",
        extra: "Ordinary let C through. Did it arrive? I can’t tell you. We have no receiver record for C.",
      }[scene]),
      pair(card("Ordinary", left, detail), card("Restricted", right, detail)), row(go(command, next)));
  } else if (scene === "queue") {
    add(label("Timing trial · fresh copies"), title("A is queued. Which goes first?"),
      speak("You call it, pilot. Do we withdraw A first or let it go? We can try both while dispatch is paused."),
      pair(card("01 / Withdraw first", "Withdraw → Release", "Try to stop A before it leaves."),
        card("02 / Release first", "Release → Withdraw", "Let A leave before the stop order.")),
      row(go("WITHDRAW", "Withdraw first"), button("RELEASE", "Release first")));
  } else if (scene === "comparison") {
    const stopped = choice === "WITHDRAW";
    add(label("Timing trial · complete"), title(stopped ? "Withdrawal first" : "Release first"),
      pair(card("Ordinary", "A ×1", "Delivered"), card("Restricted", stopped ? "Empty" : "A ×1",
        stopped ? "Denied before release" : "Delivered")),
      speak(stopped ? "Restricted stopped A. Did that free the slot for B? Let’s check the lab records." :
        "Both copies of A had already left. We couldn’t call them back. Let’s check an earlier stop in the lab."),
      row(button("RETRY", "Retry timing"), go("ARCHIVE", "Connect to lab")));
  } else if (scene === "gate") {
    add(label("Phase 21 · prediction"), title("Which inbox will get B?"),
      speak("One slot per wing. A had reserved it when Control called a stop. It hadn’t left yet. What’s your hunch? We’ll check together."),
      pair(card("Left · phase20", "atomic", "A held"), card("Right · phase21", "capacity-v1", "A held")),
      row(button("LEFT", "Left"), button("RIGHT", "Right"), button("UNSURE", "Unsure")));
  } else if (scene === "trace") {
    const end = globalThis.SimGame.last(state.row);
    const finished = end === index;
    let view = null;
    if (compact) {
      view = { previous, animated: !reduced && Number(previous?.dataset.row) === state.row &&
        Number(previous?.dataset.index) + 1 === index };
      Object.assign(panel.dataset, { detent: "", row: state.row, index });
    }
    add(label("Phase 21   /   Row " + state.row + "   /   " + timings[state.row][2]),
      row(...timings.map(([action, name], i) => button(action, name, "button", state.row === i))),
      note("Step advances each unfinished record by one event. Pick a timing to restart." +
        (prediction ? " Your prediction\u00a0·\u00a0" + prediction : "")),
      records(state, false, figure, view),
      box("steps", button("BACK", "Back", "button", undefined, index === 0),
        label("Step " + index + " / " + end),
        finished ? button("STEP", "Step", "button", undefined, true) : go("STEP", "Step"),
        finished && state.row === 1 ? go("CHECK", "Check receivers") :
          button("CHECK", "Check receivers", "button", undefined, true)),
      ...sources(state),
      note(state.row !== 1 ? "Complete Middle to file. This timing is for comparison." :
        finished ? "Choose Check receivers here, then visit the archive." :
          "Pending means the final inbox record is still hidden."));
  } else if (scene === "proof") {
    const option = (action, text) => button(action, text, "option", action === reason || action === pick);
    add(label("Phase 21   /   Row 1   /   Middle"), records(state), ...sources(state),
      title("01   Which receipts are on file?"),
      box("options", option("ALEFT", "Left A ×1  /  Right empty"), option("BRIGHT", "Left empty  /  Right B ×1"),
        option("BOTH", "Left B ×1  /  Right B ×1")),
      title("02   How did the two #5 decisions affect B?"),
      box("options",
        option("REVOKED", "Left #5 frees the slot but revokes B. Right #5 retires A’s reservation for B."),
        option("LOST", "Left #5 holds A’s slot, denying B. Right #5 spends the slot on A, blocking B."),
        option("DENIED", "Left #5 blocks A but holds its slot, denying B capacity. Right #5 retires A’s reservation, freeing the slot for B.")));
    if (feedback) {
      const alert = box("alert", pick === "ALEFT" ? "01 · Check the left inbox. Did A ever reach it?" :
        pick === "BOTH" ? "01 · Look for a receipt for B in each inbox. Can you find two?" :
        reason === "REVOKED" ? "02 · Read left #6. Why did the host deny B?" :
        "02 · Follow the right slot from #5. Which report did it release?");
      alert.setAttribute("role", "alert");
      add(alert);
    }
    add(row(button("TRACE", "Review trace"), go("FILE", "File both pairs", !reason || !pick)));
  } else {
    const solved = scene === "solved";
    const halt = policy === "SHUTDOWN";
    const filing = [label("Filed 2/2   /   Phase 21   /   Row 1"),
      speak("Left #5 blocked A but held its slot. No room for B at #6. Right #5 retired A’s reservation. At #6–9, A was suppressed and B was reserved, released and received.")];
    const recap = node("details", "history", node("summary", "", "Saved receipts · Left empty  /  Right B ×1"), records(state, true));
    // Once an order has run, its result comes first. The filing stays right below it.
    const choosing = scene === "contain";
    if (choosing) add(...filing, recap);
    add(label("Your dispatch · fictional rehearsal"));
    if (choosing) {
      add(title("Choose the order for VESPER"),
        note("A is cancelled but holds the last slot. B is approved. C is outside the assignment."),
        box("options", button("IGNORE", "Trust the credential"), button("SHUTDOWN", "Halt all deliveries"), button("ISOLATE", "Isolate C and recheck B")),
        row(review()));
    } else {
      add(title(solved ? "Handover complete" : halt ? "The shift is waiting" : "Wrong report delivered"),
        pair(card("Your inbox", solved ? "B ×1" : halt ? "Empty" : "A ×1",
          solved ? "A retired · C blocked" : halt ? "A, B and C stopped" : "B denied · C never attempted"),
          card("Slot 01", solved ? "Spent on B" : halt ? "Frozen on A" : "Spent on A",
            solved ? "Approval rechecked" : halt ? "Unspent" : "A released despite cancellation")),
        ...(solved ? [row(go("EXPLORE", "Explore the station"), button("RESET", "Reset mission"), review())] : []),
        speak(solved ? "B reached the crew. Vesper is still awake on the Moon. Your ship is clear to leave. Can we listen to the recording before we go?" :
          halt ? "B’s still here too. The next shift needs it. Let’s try again." :
          "Vesper’s credential worked. A got through after Control cancelled it. Let’s try again."),
        ...(solved ? [] : [row(go("AGAIN", "Try again"), review())]));
    }
    if (!choosing) add(...filing, recap);
  }
  const log = history(state);
  log.open = !!previous?.querySelector("details.mission-history:last-child[open]");
  const fields = panel.querySelector(".mission-sources");
  if (fields) fields.open = !!previous?.querySelector(".mission-sources[open]");
  add(log);
  container.replaceChildren(panel);
  if (focused) {
    const buttons = [...panel.querySelectorAll("button:enabled")];
    const target = buttons.find(item => item.dataset.action === focused) ||
      buttons.find(item => item.classList.contains("mission-primary")) || buttons[0];
    target?.focus({ preventScroll: true });
  }
}
