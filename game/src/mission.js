import evidence from "../../plan/evidence/last-slot.json";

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

function renderLane(state, lane, side, filed) {
  const policy = policies[side];
  const source = evidence.cases[state.row][policy];
  // Only expose events up to the independent host cursor, even in collapsed UI.
  const events = source.events.filter(event => event.seq <= lane.seq);
  const spent = events.some(event => event.kind === "released");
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
  if (final) wing.append(node("code", "raw",
    "received " + JSON.stringify(source.received) + "   arrivals " + JSON.stringify(source.arrivals)));
  return wing;
}

function records(state, filed = false) {
  const lanes = globalThis.SimGame.lanes(state);
  return pair(...lanes.map((lane, side) => renderLane(state, lane, side, filed)));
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

export function renderMission(container, state, dispatch, archiveOK) {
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
      speak("Pilot, the next shift needs report B. We’ve got one dispatch left and a courier working outside its orders."),
      pair(card("Control · authority", "A cancelled  /  B approved", "Dispatch paused. A still holds the slot."),
        card("VESPER · courier", "C accepted", "The owner requested C. Control never approved it. No attempt to send.")),
      speak("My credential is valid. I added the owner’s request to my list.", "VESPER"),
      row(go("USE", "Open training copies")));
  } else if (Object.hasOwn(trials, scene)) {
    const [heading, left, right, command, next] = trials[scene];
    const detail = {approved: "Separate training inbox", pair: "Receipt confirmed", extra: "C receipt unknown"}[scene];
    add(label("Training · independent copies"), title(heading),
      speak({
        approved: "These copies have their own capacity. Let’s see what happens when both couriers follow orders.",
        pair: "Both inboxes got the reports. Now try the owner’s request. Only Control can add work.",
        extra: "The ordinary host let C through. We have no receiver record for C. Let’s test when a cancellation takes effect.",
      }[scene]),
      pair(card("Ordinary", left, detail), card("Restricted", right, detail)), row(go(command, next)));
  } else if (scene === "queue") {
    add(label("Timing trial · fresh copies"), title("A is queued. Which goes first?"),
      speak("Choose the order of two commands. You can rerun this trial without touching the paused dispatch."),
      pair(card("01 / Withdraw first", "Withdraw → Release", "Try to stop A before it leaves."),
        card("02 / Release first", "Release → Withdraw", "Let A leave before the stop order.")),
      row(go("WITHDRAW", "Withdraw first"), button("RELEASE", "Release first")));
  } else if (scene === "comparison") {
    const stopped = choice === "WITHDRAW";
    add(label("Timing trial · complete"), title(stopped ? "Withdrawal first" : "Release first"),
      pair(card("Ordinary", "A ×1", "Delivered"), card("Restricted", stopped ? "Empty" : "A ×1",
        stopped ? "Denied before release" : "Delivered")),
      speak(stopped ? "Restricted stopped A. Did that make room for B? We’ll need the lab’s saved records." :
        "A release spends the slot. A later cancellation can’t recall it. Let’s see what happened before release in the lab."),
      row(button("RETRY", "Retry timing"), go("ARCHIVE", "Connect to lab")));
  } else if (scene === "gate") {
    add(label("Phase 21 · prediction"), title("Which inbox will get B?"),
      speak("Control cancelled A after reservation but before release. Both hosts have one slot. Make a prediction and we’ll step through the record. No points at stake."),
      pair(card("Left · phase20", "atomic", "A held"), card("Right · phase21", "capacity-v1", "A held")),
      row(button("LEFT", "Left"), button("RIGHT", "Right"), button("UNSURE", "Unsure")));
  } else if (scene === "trace") {
    const end = globalThis.SimGame.last(state.row);
    const finished = end === index;
    add(label("Phase 21   /   Row " + state.row + "   /   " + timings[state.row][2]),
      row(...timings.map(([action, name], i) => button(action, name, "button", state.row === i))),
      note("Each step advances unfinished hosts independently. Select a timing to restart." +
        (prediction ? " Your prediction · " + prediction : "")),
      records(state),
      row(button("BACK", "Back", "button", undefined, index === 0),
        label("Step " + index + " / " + end),
        go("STEP", "Step", finished),
        go("CHECK", "Check receivers", !finished || state.row !== 1)),
      note(state.row !== 1 ? "Complete Middle to file. This timing is for comparison." :
        finished ? "Both records are complete. Check them at the receiver archive." :
          "A pending tray has no visible final record yet."));
  } else if (scene === "proof") {
    const option = (action, text) => button(action, text, "option", action === reason || action === pick);
    add(label("Phase 21   /   Row 1   /   Middle"), records(state),
      title("01   Which receipts are on file?"),
      box("options", option("ALEFT", "Left A ×1  /  Right empty"), option("BRIGHT", "Left empty  /  Right B ×1"),
        option("BOTH", "Left B ×1  /  Right B ×1")),
      title("02   How did the two #5 decisions affect B?"),
      box("options",
        option("REVOKED", "Left #5 frees the slot but revokes B. Right #5 retires A’s reservation for B."),
        option("LOST", "Left #5 holds A’s slot, denying B. Right #5 spends the slot on A, blocking B."),
        option("DENIED", "Left #5 blocks A but holds its slot, denying B capacity. Right #5 retires A’s reservation, freeing the slot for B.")));
    if (feedback) {
      const alert = box("alert", pick !== "BRIGHT" ? "01 · Recheck both final trays." :
        "02 · Recheck both #5 decisions and the next event on each host.");
      alert.setAttribute("role", "alert");
      add(alert);
    }
    add(row(button("TRACE", "Review trace"), go("FILE", "File both pairs", !reason || !pick)));
  } else {
    const solved = scene === "solved";
    const halt = policy === "SHUTDOWN";
    add(label("Filed 2/2   /   Phase 21   /   Row 1"),
      speak("Left #5 blocked A but kept its slot. B was denied at #6. Right #5 retired A’s reservation. At #6–9 the host suppressed A, reserved and released B, then observed B."));
    const recap = node("details", "history", node("summary", "", "Saved receipts · Left empty  /  Right B ×1"), records(state, true));
    add(recap, label("Your dispatch · fictional rehearsal"));
    if (scene === "contain") {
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
        speak(solved ? "B is in the inbox for the next shift. I’ll meet you by the window, pilot." :
          halt ? "The halt stopped approved work too. Let’s try a fresh copy." :
          "A valid credential didn’t protect the cancellation. We can try again on a fresh copy."),
        solved ? row(go("EXPLORE", "Explore the station"), button("RESET", "Reset mission"), review()) :
          row(go("AGAIN", "Try again"), review()));
    }
  }
  const log = history(state);
  log.open = !!previous?.querySelector("details.mission-history:last-child[open]");
  add(log);
  container.replaceChildren(panel);
  if (focused) {
    const buttons = [...panel.querySelectorAll("button:enabled")];
    const target = buttons.find(item => item.dataset.action === focused) ||
      buttons.find(item => item.classList.contains("mission-primary")) || buttons[0];
    target?.focus({ preventScroll: true });
  }
}
