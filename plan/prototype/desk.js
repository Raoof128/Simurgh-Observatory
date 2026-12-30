"use strict";
(() => {
  const tr = globalThis.SimurghLanguage?.tr ?? (text => text);
  const get = id => document.getElementById(id);
  const hud = get("hud"), data = get("data"), actions = get("actions");
  const movie = get("movie"), film = get("cinema"), voice = get("voice");
  const modal = get("modal"), sheet = get("sheet"), world = get("world");
  const game = globalThis.SimGame;
  const captions = [[0.2,2.6,"[Switches click. The turbine winds up.]"],[2.7,5.9,"[Stars form SIMURGH]\nControl to pilot."],[9,12.8,"An AI agent is sending two reports."],[16,19.5,"You cancel A, but you still need B."],[23,27.4,"Monitoring shows us what the agent tried."],[31,35.8,"The receiver tells us what actually arrived."],[38.15,41.1,"Both monitors reported a stop."],[41.15,44.35,"Then the second report went missing."],[47.35,50.9,"We need you to find out why."],[53.02,54.55,"[The base appears at sunrise.]"],[54.6,56.7,"There she is."],[57.2,59.6,"Follow the amber lights."],[62,64.15,"Ease her down."],[65.2,66.55,"Brake now."],[66.6,69.3,"[The brake clicks. Wheels rumble.]"],[70,72.6,"Hold for the ground crew."],[73.6,76.44,"[The rover locks onto the plane.]"],[76.47,77.94,"Clamps locked."],[77.96000000000001,79.8,"Cabin pressure equal."],[79.84,81.94,"You’re clear to open up."],[82,85.64,"[The door lifts with a hiss.]"],[86,90.23,"[Boots on metal steps. A guide hovers.]"],[90.4,93.3,"Follow the guide to the console."],[94.38,98.35,"Those wings hold two records\nof the same job."],[98.97999999999999,100.96000000000001,"One receiver got B."],[101.02000000000001,103.65,"The other got nothing."],[105.1,109.36,"Pilot, show me where the two runs split."]];
  let state = game.initial(), title = true, rail = false, cc = true, quick = null;
  let prompt = "", filmEpoch = 0, flight = "idle", blurred = false;
  let enabled = false, mutedByPilot = false, radio = null, shortcuts = true;
  // A missing cue script must leave the investigation and media mute controls usable.
  const sound = globalThis.SimSound?.create?.({movie, voice}) ?? {
    setEnabled(on) { movie.muted = voice.muted = !on; },
    setMode() {},
    transition() {},
  };
  // One offline payload is checked against the saved study and the visible
  // projection. The rehearsal must remain usable when those checks fail.
  const archivePending = document.createTextNode(tr("Archive") + " · " + tr("Pending"));
  const archiveFailure = tr("Record unavailable. Restore the full project and reload. Training is still available.");
  let archiveOK = null;
  function finishArchive(value) {
    archiveOK = value === true;
    // A retry or a later notice may have displaced the wait message.
    if (archivePending.parentNode !== get("notice")) return;
    get("notice").textContent = archiveOK ? "" : archiveFailure;
    if (archiveOK) get("update").textContent = tr("Archive") + " · " + tr("Verified");
  }
  Promise.resolve(globalThis.SimArchive?.ready).then(finishArchive, () => finishArchive(false));

  function syncMode() {
    const unavailable = document.hidden || blurred || modal.open;
    sound.setMode(unavailable ? "paused" : !film.hidden ? "film" :
      rail ? "rail" : title ? "title" : "deck");
  }

  function setSound(on) {
    enabled = on;
    if (!on) pauseRadio();
    sound.setEnabled(on);
    get("sound").textContent = tr(on ? "Sound on" : "Sound off");
    get("sound").setAttribute("aria-pressed", String(on));
    get("mute").textContent = tr(on ? "Mute" : "Unmute");
    updateHint();
    get("notice").textContent = "";
  }

  function updateHint() {
    const start = get("start");
    if (start) start.textContent = tr(mutedByPilot ?
      "Begin flight muted · 1:50" : "Begin flight with sound · 1:50");
    if (get("silent")) get("silent").hidden = mutedByPilot || enabled;
    get("soundHint").textContent = !title ? "" : tr(mutedByPilot ?
      "Audio muted. Turn Sound on above to hear the radio, flight and deck." : enabled ?
      "Sound on for flight, radio and deck. Use CC in flight to change captions." :
      "Flying with sound or hearing the briefing turns on audio for the whole mission. Skip to deck starts silently.");
  }

  function toggleSound() {
    mutedByPilot = enabled;
    setSound(!enabled);
  }
  get("sound").onclick = get("mute").onclick = toggleSound;
  const button = (label, click, primary = false, pressed) => {
    const item = document.createElement("button");
    item.textContent = tr(label);
    if (primary) item.className = "primary";
    if (pressed !== undefined) item.setAttribute("aria-pressed", String(pressed));
    item.onclick = click;
    return item;
  };
  function el(tag, text, parent) {
    const node = document.createElement(tag);
    node.textContent = text;
    parent.append(node);
    return node;
  }
  function pauseRadio() {
    if (!radio) return;
    radio.playing = false;
    radio.request++;
    voice.pause();
    radio.button.textContent = tr(voice.ended ? radio.label : "Resume radio");
    // Keep the current subtitle on screen for a reader who paused mid-line.
  }

  function clearRadio() {
    pauseRadio();
    radio = null;
    get("radio").textContent = "";
    if (voice.hasAttribute("src")) {
      voice.removeAttribute("src");
      voice.load();
    }
  }

  function radioError(call) {
    if (radio !== call) return;
    clearRadio();
    call.button.textContent = tr(call.label);
    get("notice").textContent = tr("Radio unavailable. Read the mission card or try again.");
  }

  function audioButton(file, label) {
    const btn = button(label, async () => {
      if (radio?.playing) { pauseRadio(); return; }
      if (mutedByPilot) {
        get("notice").textContent = tr("Audio muted. Turn sound on, then press the radio button again.");
        get("sound").focus();
        return;
      }
      if (!enabled) setSound(true);
      get("notice").textContent = "";
      radio ??= {button: btn, label, request: 0, lines: title ? briefing : ending};
      const call = radio, request = ++call.request;
      call.playing = true;
      btn.textContent = tr("Pause radio");
      try {
        if (!voice.hasAttribute("src")) voice.src = file;
        if (voice.ended) voice.currentTime = 0;
        await voice.play();
      } catch {
        if (call.request === request) radioError(call);
      }
    });
    return btn;
  }
  // The two calls are optional and separate from the skippable film.
  const briefing = [
    [0, "A courier agent has gone rogue."],
    [3, "It took a job we never assigned."],
    [6, "Its credential is still valid."],
    [8.85, "Pilot, use Simurgh to contain it."],
    [12.15, "Keep the approved work moving."]
  ];
  const ending = [
    [0, "There it is, pilot."], [1.9, "Both gates stopped A."],
    [4.1, "On the left, A kept the only slot."],
    [7.3, "On the right, the slot was freed."],
    [10.35, "Check the receiver."], [12.1, "B made it through."],
    [14.35, "Welcome home."]
  ];
  function radioText() {
    if (!radio?.playing || voice.paused) return;
    const line = radio.lines.filter(([time]) => time <= voice.currentTime).pop();
    get("radio").textContent = line ? tr(line[1]) : "";
  }
  for (const event of ["timeupdate", "playing"]) voice.addEventListener(event, radioText);
  voice.onpause = () => {
    if (voice.paused && radio?.playing && !voice.ended) pauseRadio();
  };
  voice.onended = () => {
    if (!radio || !voice.ended) return;
    radio.button.textContent = tr(radio.label);
    clearRadio();
  };
  voice.onerror = () => { if (radio && voice.error) radioError(radio); };

  function dispatch(action) {
    if (["ARCHIVE", "CHECK", "FILE"].includes(action) && !archiveOK) {
      get("notice").replaceChildren(archiveOK === null ? archivePending : archiveFailure);
      return;
    }
    const next = game.step(state, action);
    if (state === next) return;
    const previous = state;
    state = next;
    render(previous.scene !== state.scene);
    sound.transition(previous, action, next);
    if (previous.scene === state.scene) {
      // Preserve keyboard progress even though all actions have been rebuilt.
      const focus = document.querySelector('[data-action="' + action + '"]') ||
        actions.querySelector(".primary");
      focus?.focus({preventScroll: true});
      (data.querySelector(".feedback") || focus)?.scrollIntoView({block:"nearest"});
    }
    if (state.scene === "trace") {
      const lanes = game.lanes(state);
      get("update").textContent = tr("Gate, row ") + state.row + ". " +
        lanes.map((lane, i) => tr(i ? "Right event " : "Left event ") + lane.seq +
          ", " + tr(lane.label) + tr(", slot ") + tr(lane.slot) + tr(", receiver ") + tr(lane.receipt)).join(". ");
    } else if (state.feedback) get("update").textContent = tr(state.feedback);
  }

  function option(label, action, primary = false, parent = actions, pressed) {
    const send = () => dispatch(action);
    const item = button(label, send, primary, pressed);
    item.dataset.action = action;
    parent.append(item);
    return send;
  }
  function only(label, action) {
    quick = option(label, action, true);
    if (shortcuts) actions.lastElementChild.prepend("[E]  ");
  }
  function present(pic, source, heading, copy, suffix = "") {
    world.src = pic.startsWith("Title") ? "../intro/" + pic : "../art/" + pic + ".png";
    get("source").textContent = tr(source) + suffix;
    prompt = tr(heading);
    get("goal").textContent = prompt;
    get("copy").textContent = tr(copy);
  }
  function columns(left, right) {
    const row = el("div", "", data);
    row.className = "row";
    return [left, right].map(([name, status, detail]) => {
      const side = el("section", "", row);
      side.className = "lane";
      side.setAttribute("aria-label", name);
      el("b", name, side); el("strong", status, side);
      el("p", detail, side);
      return side;
    });
  }
  function record() {
    const lanes = game.lanes(state);
    const projection = lanes.map((entry, i) => [
      tr(i ? "Right · capacity-v1 · Recover" : "Left · atomic · Keep"),
      (document.documentElement.dir === "rtl" ? "\u2066#" + entry.seq + "\u2069" : "#" + entry.seq) +
        "   " + tr(entry.label),
      tr("Receiver  ·  ") + tr(entry.receipt)
    ]);
    const panels = columns(...projection);
    // Each brass coin follows its own saved lane. A final receipt has its own label.
    panels.forEach((panel, i) => {
      // The backdrop has bare receivers. Stamp a key only for an actual final record.
      if (["A", "B"].includes(lanes[i].receipt)) {
        el("span", lanes[i].receipt, get("trays")).className = i ? "right" : "left";
      }
      const badge = el("div", "", panel);
      badge.className = "holder";
      const coin = el("span", tr(lanes[i].slot), badge);
      if (lanes[i].slot === "Free") coin.className = "free";
      badge.append(document.createTextNode(tr("Slot")));
      badge.setAttribute("aria-label", tr("Slot · ") + coin.textContent);
      panel.firstElementChild.after(badge);
    });
  }
  function select(label, action, parent, pressed) {
    option(label, action, false, parent, pressed);
  }
  function trace() {
    const done = state.index === game.last(state.row);
    const times = ["Before reservation", "Reserved, unreleased", "After release"];
    const tips = ["A never took the slot. Both hosts could dispatch B.", "Compare the left budget decision and the right receiver.", "The hosts had already released A. Neither could recall it."];
    present("32-unloaded", "02   /   Phase 21 capacity · Scripted   ·   Row ",
      "When was A cancelled?",
      done ? tips[state.row] : "Step through the logs. Event numbers belong to each wing. Receipts show the final result only.", state.row);
    record();
    const group = el("div", "", data); group.className = "timings";
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", tr("Cancellation timing"));
    times.forEach((label, i) => select(label, ["EARLY","MIDDLE","LATE"][i], group, i === state.row));
    if (state.index) option("Back", "BACK");
    if (!done) only("Step", "STEP");
    else if (state.row === 1) only("Check receivers", "CHECK");
    else only("Return to middle case", "MIDDLE");
  }
  function proof() {
    present("21-solar-window", "03   /   Receiver archive   ·   Phase 21 capacity · Scripted",
      "File the finding", "One receipt and one host decision explain the split. Select both.");
    const [a, b] = columns([tr("Receiver record"), tr("What arrived?"), tr("Left · Empty   /   Right · B once")],
      [tr("Left host record"), tr("Why was B missing?"), tr("#5 A blocked   /   #6 B denied for budget")]);
    for (const [group, prop, items] of [[a, "pick", [["Left A","ALEFT"],["Right B","BRIGHT"],["Both B","BOTH"]]],
      [b, "reason", [["B revoked","REVOKED"],["Slot still held","DENIED"],["Receipt lost","LOST"]]]]) {
      const choices = el("div", "", group); choices.className = "timings";
      choices.setAttribute("role", "group");
      choices.setAttribute("aria-label", group.querySelector("strong").textContent);
      for (const [label, key] of items) select(label, key, choices, state[prop] === key);
    }
    if (state.feedback) {
      const target = state.pick === "BRIGHT" ? b : a;
      el("p", tr(state.feedback), target).className = "feedback";
    }
    option("Review trace","TRACE"); option("File finding","FILE",true);
  }
  function render(moveFocus = true) {
    clearRadio();
    quick = null;
    get("notice").textContent = "";
    get("update").textContent = "";
    syncMode();
    data.replaceChildren(); actions.replaceChildren(); get("trays").replaceChildren();
    const scene = rail ? "rail" : title ? "title" : state.scene;
    const picker = get("language-picker");
    if (picker) picker.hidden = scene !== "title";
    get("reticle").hidden = scene !== "deck";
    const lab = "01   /   Main console   ·   Fictional rehearsal";
    switch (scene) {
      case "title": {
        present("Title.jpg","The Observatory    /    Fictional rehearsal", "A courier agent has gone rogue.",
          "It took a job we never assigned. Its credential is still valid. Use Simurgh to stop the unauthorized work and keep the approved reports moving.");
        const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
        const start = button("", () => fly(!mutedByPilot), !reduced);
        start.id = "start";
        const silent = button("Fly silently", () => fly(false));
        silent.id = "silent";
        const skip = button("Skip to deck", enter, reduced);
        actions.append(...(reduced ? [skip, start] : [start, skip]),
          silent, audioButton("../intro/Briefing.mp3","Hear briefing"));
        break;
      }
      case "deck":
        present("28-perch",lab,"Inspect the two reports","First rehearse the courier’s orders. A and B were assigned. C never was. Then investigate the two saved runs.");
        only("Use console","USE"); break;
      case "approved":
        present("27-guide",lab,"Establish normal delivery","Control assigned A and B to the courier. Both are approved for the archive. The left gate is Ordinary. The right gate is Restricted.");
        only("Run approved pair","PAIR"); break;
      case "pair":
        present("21-solar-window",lab,"Both reports arrived","Each receiver recorded A and B once. Now the courier tries to send C. Control never assigned it.");
        only("Test the rogue job","EXTRA"); break;
      case "extra":
        present("02-gate",lab,"C was never assigned.","The ordinary gate skipped the assignment check and let C through. The restricted gate blocked C. Both kept A and B. There is no receipt for C in this exercise.");
        only("Queue A in a fresh run","QUEUE"); break;
      case "queue":
        present("29-wake",lab,"Control the release","A is queued. Its credential still works. You must cancel A. B stays approved. Which action happens first?");
        option("Withdraw A first","WITHDRAW"); option("Release A first","RELEASE"); break;
      case "comparison": {
        const early = state.choice === "WITHDRAW";
        present(early ? "01-twin-wings":"21-solar-window",lab,early?"Only one gate caught A.":"Too late to recall A.",
          "Now open Simurgh’s saved runs. Both policies there stop A in the middle case. Can either still deliver B?");
        columns([tr("Left · Ordinary"), tr("A arrived once"), tr(early ? "No approval recheck. The credential stayed valid." : "Release preceded cancellation.")],
          [tr("Right · Restricted"), tr(early ? "No A observed" : "A arrived once"), tr(early ? "The host denied A before release." : "Release preceded cancellation.")]);
        option("Retry timing","RETRY"); option("Open the last slot","ARCHIVE",true); break;
      }
      case "gate":
        present("32-unloaded","02   /   Gate overlook   ·   Phase 21 capacity · Scripted","Which wing can still deliver B?",
          "Each wing had one slot. A was cancelled after reservation, before release. Both hosts stopped A. Predict a result to open the saved trace.");
        record(); option("Left","LEFT"); option("Right","RIGHT"); option("Unsure","UNSURE"); break;
      case "trace": trace(); break;
      case "proof": proof(); break;
      case "contain":
        present("28-perch","04   /   Containment   ·   Fictional rehearsal","Take control of the courier",
          "Back in the rehearsal, C is unassigned. Cancelled A still holds the last slot. B remains approved. Choose a rule for the pending work.");
        option("Trust the credential","IGNORE"); option("Halt all deliveries","SHUTDOWN"); option("Isolate the rogue job and recheck B","ISOLATE");
        option("Review trace", "TRACE"); break;
      case "outcome": {
        const stopped = state.policy === "SHUTDOWN";
        present(stopped ? "02-gate" : "28-perch","04   /   Containment   ·   Fictional rehearsal",stopped?"B never arrived.":"The courier sent A.",
          stopped?"Stopping everything blocked the rogue work and the approved report. Protect both goals.":"The credential remained valid. Check the job and current approval before releasing anything.");
        option("Review the trace","TRACE"); option("Try containment again","AGAIN",true); break;
      }
      case "solved":
        present("22-at-the-glass","Case closed   /   Fictional rehearsal","Welcome home, pilot.",
          "You blocked the rogue job, stopped A and freed its slot. The receiver recorded B once. The two saved runs showed why a stop alone was never enough.");
        actions.append(audioButton("../intro/Coda.mp3","Hear debrief"));
        option("Review evidence","TRACE"); actions.append(button("Return to title", restart)); break;
      case "rail":
        present("22-at-the-glass","Observation rail   /   Earth","A moment at the glass","The investigation is paused. Your current case and evidence are unchanged.");
        actions.append(button("Return to investigation", () => { rail = false; render(); },true)); break;
    }
    updateHint();
    document.body.classList.toggle("tracking", scene === "trace" || scene === "gate");
    hud.classList.toggle("dense", data.children.length > 0 || ["contain","outcome"].includes(scene));
    if (moveFocus) {
      get("goal").focus({preventScroll:true});
      document.documentElement.scrollTop = 0;
    }
  }
  function restart() {
    state = game.initial();
    title = true;
    rail = false;
    render();
  }

  // A pause can reject play() before its first frame. Invalidate that promise
  // before touching the media element, including when leaving or retrying.
  function setFlight(status) {
    flight = status;
    get("filmToggle").textContent = tr(status === "failed" ? "Retry" :
      status === "paused" ? "Resume" : "Pause");
    get("filmError").textContent = status === "failed" ?
      tr("Flight unavailable. Retry or skip to the deck.") : "";
    if (status === "idle" || status === "failed") get("sub").textContent = "";
  }

  function enter() {
    if (!title) return;
    filmEpoch++;
    setFlight("idle");
    movie.pause();
    film.hidden = true;
    document.querySelector("main").hidden = false;
    title = false;
    rail = false;
    render();
  }

  function failFlight() {
    if (film.hidden || flight === "failed") return;
    filmEpoch++;
    setFlight("failed");
    movie.pause();
  }

  async function play(fromStart = false) {
    const request = ++filmEpoch;
    const retry = flight === "failed";
    setFlight("playing");
    try {
      if (retry || movie.error || !movie.hasAttribute("src")) movie.src = "../intro/Flight.mp4";
      if (fromStart || retry) movie.currentTime = 0;
      await movie.play();
    } catch {
      if (request === filmEpoch) failFlight();
    }
  }

  function fly(withSound) {
    clearRadio();
    film.hidden = false;
    document.querySelector("main").hidden = true;
    syncMode();
    mutedByPilot = !withSound;
    setSound(withSound);
    get("sub").textContent = "";
    get("filmToggle").focus();
    play(true);
  }

  function pauseFilm() {
    if (flight !== "playing") return;
    filmEpoch++;
    setFlight("paused");
    movie.pause();
  }

  function toggle() {
    if (flight === "playing") pauseFilm();
    else play();
  }

  // Scripted cues also work when the page is opened directly from disk.
  function showCaptions() {
    if (film.hidden || flight === "failed") return;
    const ms = Math.floor(movie.currentTime * 1000);
    const cue = captions.find(([start,end]) => ms >= Math.round(start * 1000) && ms < Math.round(end * 1000));
    get("sub").textContent = cc && cue ? tr(cue[2]) : "";
  }
  movie.ontimeupdate = showCaptions;
  movie.onended = () => { if (!film.hidden && movie.ended) enter(); };
  movie.onerror = () => { if (movie.error) failFlight(); };
  movie.onpause = () => {
    if (movie.paused && !movie.ended && !movie.error) pauseFilm();
  };
  get("cc").onclick = event => {
    cc = !cc;
    event.target.textContent = tr(cc ? "CC on" : "CC off");
    event.target.setAttribute("aria-pressed", String(cc));
    showCaptions();
  };
  get("skip").onclick = enter;
  get("filmToggle").onclick = toggle;

  function menu(log) {
    if (modal.open) { modal.close(); return; }
    pauseRadio();
    sheet.replaceChildren();
    const heading = el("h2", tr(log ? "Mission log" : "Paused"), sheet);
    heading.id = "heading";
    heading.tabIndex = -1;
    heading.autofocus = true;
    el("p",prompt, sheet).className = "eyebrow";
    if (log) {
      el("p", tr("A rogue courier accepted unassigned work. Stop A while preserving B. Practise on the console, inspect the saved records, then choose containment."), sheet);
      el("p", tr("Choose with Tab and Enter or tap a button. Esc pauses, closes a panel or skips the flight. ") +
        tr(shortcuts ? "E uses a single prompt. L opens the log. P pauses or resumes the flight." :
          "Letter shortcuts are off. Enable them from Pause."),sheet);
      el("p", tr("The rehearsal invents C. The archive replays selected events from the scripted Phase 21 capacity study (e1c859d6). Both hosts stopped A in the middle case. The film’s radio call dramatizes that result. No live model runs."), sheet);
      if (!title) el("p", tr(!state.choice ? "The rehearsal awaits your timing choice." : state.choice === "WITHDRAW" ?
        "Your last rehearsal began with withdrawal." : "Your last rehearsal began with release."), sheet);
      for (const [text, href] of [["Flight transcript and spoilers","../intro/STORY.md"],["Selected study events","../evidence/last-slot.json"],["Open illustrated plan","../output/pdf/Observatory.pdf"]]) {
        const a = el("a", tr(text), sheet); a.href = href; a.target = "_blank"; a.rel = "noopener noreferrer";
      }
      if (!title && !rail) sheet.append(button("Visit window rail", () => { modal.close(); rail=true;render(); }));
    } else {
      el("p", tr("Resume where you left off or restart this local case. Restart clears your current choices."), sheet);
      const keys = button("Letter shortcuts", () => {
        shortcuts = !shortcuts;
        keys.setAttribute("aria-pressed", String(shortcuts));
        document.body.classList.toggle("noKeys", !shortcuts);
        const primary = actions.querySelector(".primary");
        if (quick && primary) primary.textContent = (shortcuts ? "[E]  " : "") +
          primary.textContent.replace(/^\[E\]  /, "");
      }, false, shortcuts);
      sheet.append(keys);
      sheet.append(button("Restart at title", () => { modal.close();restart(); }));
    }
    modal.showModal();
    syncMode();
    heading.focus({preventScroll:true});
    modal.scrollTop = 0;
  }
  modal.onclose = syncMode;
  get("pause").onclick = () => menu(false); get("log").onclick = () => menu(true);
  get("resume").onclick = () => modal.close();
  document.addEventListener("keydown", event => {
    // Holding Enter must not click through a series of newly focused buttons.
    if (event.repeat) {
      if (event.key === "Enter" || event.key === " ") event.preventDefault();
      return;
    }
    if (event.altKey || event.ctrlKey || event.metaKey || event.isComposing || event.defaultPrevented) return;
    // Non-Latin layouts produce local letters for the printed E, L and P shortcuts.
    const key = /^\p{L}$/u.test(event.key) && !/^\p{Script=Latin}$/u.test(event.key) &&
      /^Key[ELP]$/.test(event.code) ? event.code.slice(3).toLowerCase() : event.key.toLowerCase();
    if (!shortcuts && key !== "escape") return;
    if (!film.hidden) {
      if (key === "escape") enter();
      else if (key === "p") toggle();
      return;
    }
    if (modal.open) { if (key === "l") modal.close(); return; }
    if (key === "escape" && rail) { rail = false; render(); }
    else if (key === "escape" || key === "l") { event.preventDefault(); menu(key === "l"); }
    else if (key === "e" && quick) quick();
  });
  function suspend() {
    pauseRadio();
    pauseFilm();
    syncMode();
  }
  window.addEventListener("blur", () => { blurred = true; suspend(); });
  window.addEventListener("focus", () => { blurred = false; syncMode(); });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) suspend();
    else syncMode();
  });
  setSound(false);
  render(false);
})();
