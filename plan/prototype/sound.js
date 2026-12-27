(function install(root) {
  "use strict";

  // This fixed list is the only source of media paths, even for public cue calls.
  const levels = Object.freeze({
    music: 0.8, room: 0.8, press: 0.55, step: 0.55, deny: 0.57,
    free: 1, reserve: 0.65, send: 0.72, receive: 1, seal: 0.8,
    error: 0.7, success: 0.8, guide: 1, shutter: 0.7,
  });
  const loops = ["music", "room"];

  function traceSounds(before, after) {
    if (before.scene !== "trace" || after.scene !== "trace" ||
        before.row !== after.row || after.index !== before.index + 1) return [];
    const previous = root.SimGame.lanes(before);
    const sounds = new Set();
    root.SimGame.lanes(after).forEach(({ seq, label, receipt }, i) => {
      const old = previous[i];
      if (seq !== old.seq + 1) return; // A finished lane stays put.
      if (/ denied| blocked| suppressed/.test(label)) sounds.add("deny");
      if (label.endsWith(" reservation retired")) sounds.add("free");
      if (label.endsWith(" reserved")) sounds.add("reserve");
      if (label.endsWith(" released")) sounds.add("send");
      // Late A is observed before the final receiver record is visible.
      if (old.receipt === "Pending" && (receipt === "A" || receipt === "B")) {
        sounds.add("receive");
      }
    });
    // Identical simultaneous events in the two wings share one sound.
    return sounds.size ? [...sounds] : ["step"];
  }

  function decisions(before, action, after) {
    switch (action) {
      case "STEP": return traceSounds(before, after);
      case "USE": return ["guide"];
      case "PAIR": return ["receive"];
      case "EXTRA": case "WITHDRAW": return ["deny"];
      case "QUEUE": return ["reserve"];
      case "RELEASE": return ["send"];
      case "ARCHIVE": case "CHECK": return ["shutter"];
      case "FILE": return [after.scene === "contain" ? "seal" : "error"];
      case "IGNORE": case "SHUTDOWN": return ["error"];
      case "ISOLATE": return ["success"];
      case "LEFT": case "RIGHT": case "UNSURE":
      case "ALEFT": case "BRIGHT": case "BOTH":
      case "DENIED": case "REVOKED": case "LOST":
      case "RETRY": case "AGAIN": return ["press"];
      default: return []; // Review, timing changes, back, reset and seeking.
    }
  }

  function create({ movie, voice }) {
    const tracks = new Map();
    const effects = new Set();
    let enabled = false;
    let mode = "title";
    let blurred = false;
    let gain = 0, target = 0, frame = null;

    function active() {
      return enabled && !blurred && !root.document.hidden &&
        (mode === "title" || mode === "deck");
    }

    function track(name) {
      if (!tracks.has(name)) {
        try {
          const audio = new root.Audio();
          audio.loop = loops.includes(name);
          audio.src = "../audio/" + name + ".mp3";
          tracks.set(name, audio);
        } catch {
          // An unavailable decoder must never block the text game.
          tracks.set(name, null);
        }
      }
      return tracks.get(name);
    }

    function play(audio) {
      try {
        audio.play()?.catch(() => {}); // Blocked playback is optional, never queued.
      } catch { /* Media playback can also fail synchronously. */ }
    }

    function stopEffects() {
      for (const audio of effects) {
        audio.pause();
        try { audio.currentTime = 0; } catch { /* No seekable data yet. */ }
      }
      effects.clear();
    }

    function setGain(value) {
      gain = value;
      for (const name of loops) {
        const audio = tracks.get(name);
        if (audio) audio.volume = levels[name] * gain;
      }
    }

    function cancelFade() {
      if (frame !== null) root.cancelAnimationFrame(frame);
      frame = null;
    }

    function duck() {
      if (!active()) return;
      const speaking = !voice.paused && !voice.ended && !voice.muted &&
        !voice.error && voice.volume !== 0;
      const next = speaking ? 0.3 / levels.music : 1;
      if (next === target) return;
      cancelFade();
      target = next;
      if (gain === target || !root.requestAnimationFrame || !root.cancelAnimationFrame) {
        setGain(target);
        return;
      }

      // A short attack leaves the first radio syllable clear. A slower return
      // prevents the score from surging if the player pauses mid-sentence.
      const from = gain;
      const duration = from > target ? 75 : 360;
      const start = root.performance.now();
      function advance(now) {
        const t = Math.max(0, (now - start) / duration);
        if (t >= 1) {
          frame = null;
          setGain(target);
          return;
        }
        setGain(from + (target - from) * t * t * (3 - 2 * t));
        frame = root.requestAnimationFrame(advance);
      }
      advance(start);
    }

    function sync() {
      stopEffects();
      if (!active()) {
        cancelFade();
        target = 0;
        setGain(0);
        for (const name of loops) tracks.get(name)?.pause();
        return;
      }
      for (const name of loops) track(name);
      duck();
      for (const name of loops) {
        const audio = tracks.get(name);
        if (audio?.paused) play(audio);
      }
    }

    function setEnabled(value) {
      enabled = value === true;
      movie.muted = voice.muted = !enabled;
      sync();
    }

    function setMode(next) {
      if (next === mode) return;
      mode = next;
      sync();
    }

    // At most two distinct effects per action. A new view cancels pending
    // play requests as well as audible tails. There is no delayed cue queue.
    function perform(names) {
      stopEffects();
      if (!active()) return;
      for (const name of names.slice(0, 2)) {
        if (typeof name !== "string" || !Object.hasOwn(levels, name) || loops.includes(name)) continue;
        const audio = track(name);
        if (!audio) continue;
        audio.volume = levels[name];
        effects.add(audio);
        play(audio);
      }
    }

    function transition(before, action, after) {
      if (before === after && action !== "RESET") return;
      perform(active() && mode === "deck" ? decisions(before, action, after) : []);
    }

    for (const event of ["play", "pause", "ended", "error", "volumechange"]) {
      voice.addEventListener(event, duck);
    }
    root.addEventListener("blur", () => { blurred = true; sync(); });
    root.addEventListener("focus", () => { blurred = false; sync(); });
    root.document.addEventListener("visibilitychange", sync);
    setEnabled(false);
    return Object.freeze({ setEnabled, setMode, transition, cue: name => perform([name]) });
  }

  root.SimSound = Object.freeze({ create, decisions });
})(globalThis);
