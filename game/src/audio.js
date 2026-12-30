import { lines } from './lines.js';
import { vesperLines } from './vesper.js';
import { locale, tr } from './locale.js';

const effects = Object.freeze({
  press: .55, step: .55, deny: .57, free: 1, reserve: .65, send: .72,
  receive: 1, seal: .8, error: .70, success: .8, guide: 1, shutter: .7,
});
const local = Object.freeze({
  foot1: .78, foot2: .61, lockdown: .78, unlock: 1, vesper: .82,
  brake: .82, dock: .86, buckle: .95, detent: .94, 'receive-right': 1,
});
const has = (table, key) => typeof key === 'string' && Object.hasOwn(table, key);

// Keep native media playback for file://. One envelope clock handles changing
// targets, even when the player leaves a console halfway through a crossfade.
function envelopes() {
  const pending = new Map();
  let frame;
  function advance(audio, ramp, now) {
    if (now <= ramp.start) return false;
    const t = Math.min(1, (now - ramp.start) / ramp.ms);
    audio.volume = t === 1 ? ramp.to : ramp.from + (ramp.to - ramp.from) * t;
    return t === 1;
  }
  function step(now) {
    frame = undefined;
    for (const [audio, ramp] of pending) {
      if (advance(audio, ramp, now)) {
        pending.delete(audio);
        if (!ramp.to) audio.pause();
      }
    }
    if (pending.size) frame = requestAnimationFrame(step);
  }
  function to(audio, level, ms) {
    const ramp = pending.get(audio);
    if (ms && ramp?.to === level) return;
    // Steering can retarget the motor before every audio frame. Sample the
    // elapsed ramp first so those updates cannot keep it frozen at zero.
    const immediate = !ms || typeof requestAnimationFrame !== 'function';
    const now = immediate ? 0 : performance.now();
    if (ramp && !immediate) advance(audio, ramp, now);
    if (immediate || audio.volume === level) {
      pending.delete(audio);
      audio.volume = level;
      if (!level) audio.pause();
      return;
    }
    if (ramp) {
      ramp.from = audio.volume;
      ramp.to = level;
      ramp.start = now;
      ramp.ms = ms;
    } else pending.set(audio, { from: audio.volume, to: level, start: now, ms });
    if (frame === undefined) frame = requestAnimationFrame(step);
  }
  function reset() {
    if (frame !== undefined) cancelAnimationFrame(frame);
    pending.clear();
    frame = undefined;
  }
  return { to, cancel: audio => pending.delete(audio), reset };
}

export function createAudio(movie, caption) {
  const players = new Map(), activeFX = new Map(), fade = envelopes();
  // Keep pending media here even if mix() has pruned a paused player from activeFX.
  const eventFX = new Set();
  const levels = { music: 1, ambience: 1, effects: 1, voice: 1 };
  let enabled = false, scene = 'title', blurred = false, locked = false, reading = false;
  let speech = null, voice = null, timer, distance = 0, left = true;
  let thrust = null, coda = null, brakeTimer, codaTimer;
  let motorRequested = false;
  let scoreRequest = null;
  movie.muted = true;

  const playable = () => scene === 'play' && !blurred && !document.hidden;
  function player(path) {
    if (!players.has(path)) {
      try { players.set(path, new Audio(path + '.mp3')); }
      catch { players.set(path, null); }
    }
    return players.get(path);
  }

  function pause(audio, rewind = true) {
    if (!audio) return;
    fade.cancel(audio);
    try {
      audio.pause();
      if (rewind) audio.currentTime = 0;
    } catch { /* A decoder can fail before the first seekable sample. */ }
  }

  function play(audio, level, loop) {
    audio.volume = level;
    audio.loop = loop;
    if (!loop) audio.currentTime = 0;
    return audio.play();
  }

  function start(audio, level, loop = false, failure) {
    try {
      play(audio, level, loop)?.catch(() => failure?.());
    } catch { failure?.(); }
  }

  async function startScore(audio) {
    // Only a policy denial benefits from another activation. A late rejection
    // belongs to its own request, even if the same track has since restarted.
    const request = { audio, denied: false };
    scoreRequest = request;
    try {
      await play(audio, 0, true);
    } catch (error) {
      if (error?.name === 'NotAllowedError') {
        request.denied = true;
        return;
      }
    }
    if (scoreRequest === request) scoreRequest = null;
  }

  function bed(path, level, ms, score = false) {
    const audio = level ? player(path) : players.get(path);
    if (!audio) return;
    if (!level && scoreRequest?.audio === audio) scoreRequest = null;
    if (level && audio.paused && scoreRequest?.audio !== audio) {
      if (score) startScore(audio);
      else start(audio, 0, true);
    }
    fade.to(audio, level, ms);
  }

  function mixScore() {
    const gain = voice ? .23 : speech?.enemy ? .38 : reading ? .47 : .77;
    const music = coda ? 0 : gain * levels.music;
    const ramp = levels.music ? (voice ? 75 : 410) : 0;
    bed('plan/audio/music', locked ? 0 : music, ramp, true);
    bed('game/assets/tension', locked ? music : 0, ramp, true);
  }

  function mixMotor(ms = 100) {
    const motor = players.get('game/assets/motor');
    if (thrust === null || !motor || motor.paused) return;
    const level = (.42 + .48 * thrust) * levels.effects;
    const duck = brakeTimer !== undefined || voice;
    fade.to(motor, level * (duck ? .33 : 1), duck ? 55 : ms);
  }

  function mix() {
    if (!enabled || !playable()) return;
    const talking = !!voice;
    const ramp = talking ? 75 : 410;
    mixScore();
    const room = thrust !== null ? 0 : (talking ? .32 : reading ? .6 : .82) * levels.ambience;
    bed('plan/audio/room', room, levels.ambience ? ramp : 0);
    if (coda) fade.to(coda, levels.music * (talking ? .29 : .74), ramp);
    if (voice) fade.to(voice, levels.voice * .94, 0);
    if (thrust !== null) mixMotor();
    // Already playing latches and alarms also make space for a reply.
    for (const [fx, base] of activeFX) {
      if (fx.paused || fx.ended) activeFX.delete(fx);
      else fade.to(fx, base * levels.effects * (talking ? .48 : 1), 55);
    }
  }

  function clear() {
    clearTimeout(timer);
    if (voice) {
      voice.onended = voice.onerror = null;
      pause(voice);
      voice = null;
    }
    if (speech?.enemy) pause(players.get('game/assets/vesper'));
    if (speech) caption('', '');
    speech = null;
  }

  function stopCoda() {
    if (!coda) return;
    clearTimeout(codaTimer);
    coda.onended = coda.onerror = null;
    pause(coda);
    coda = null;
  }

  function silence() {
    motorRequested = false;
    scoreRequest = null;
    clearTimeout(brakeTimer);
    brakeTimer = undefined;
    fade.reset();
    for (const audio of players.values()) {
      if (audio !== coda) pause(audio, !audio?.loop);
    }
    activeFX.clear();
    eventFX.clear();
    if (voice) voice.onended = voice.onerror = null;
    voice = null;
    stopCoda();
    // A muted aircraft can keep cruising without another throttle event.
    if (!playable()) thrust = null;
    distance = 0;
  }

  function sync() {
    movie.muted = !enabled || blurred || document.hidden || scene !== 'film';
    if (!playable()) clear();
    if (enabled && playable()) {
      if (thrust !== null) flight(thrust);
      mix();
    } else silence();
  }

  function mode(name) {
    if (!['title', 'film', 'play', 'paused'].includes(name)) return;
    scene = name;
    if (scene === 'title') locked = reading = false;
    sync();
  }

  function setLevel(key, value) {
    if (!has(levels, key) || !Number.isFinite(value)) return;
    levels[key] = Math.max(0, Math.min(1, value));
    // Some mobile media elements ignore volume. Zero must stop the player.
    if (!levels.voice && voice) {
      voice.onended = voice.onerror = null;
      pause(voice);
      voice = null;
    }
    if (!levels.effects) {
      for (const fx of activeFX.keys()) pause(fx);
      activeFX.clear();
      stopEventFX();
    }
    if (!levels.music) stopCoda();
    if (key === 'effects' && thrust !== null) flight(thrust);
    mix();
  }

  function stopEventFX() {
    for (const fx of eventFX) {
      pause(fx);
      activeFX.delete(fx);
    }
    eventFX.clear();
  }

  function cue(name) {
    if (!enabled || !playable() || !levels.effects) return;
    const custom = has(local, name);
    if (!custom && !has(effects, name)) return;
    const fx = player((custom ? 'game/assets/' : 'plan/audio/') + name);
    if (!fx) return;
    const base = (custom ? local : effects)[name];
    // An independent cue can reuse this very same native player.
    eventFX.delete(fx);
    activeFX.set(fx, base);
    fade.cancel(fx);
    start(fx, base * levels.effects * (voice ? .48 : 1));
    // The one-second approach chime and brake can overlap. Keep the motor
    // under both, even as steering changes its pitch and target level.
    if (thrust !== null && (name === 'guide' || name === 'brake')) {
      clearTimeout(brakeTimer);
      brakeTimer = setTimeout(() => {
        brakeTimer = undefined;
        mixMotor(260);
      }, 1050);
      mixMotor();
    }
    return fx;
  }

  let graphemes;
  function captionDuration(script, translated, limit) {
    // Keep the original cadence for short translations. Count a letter with
    // its combining marks once, falling back to code points on older devices.
    let count = script.length;
    if (translated.length > count) {
      if (graphemes === undefined) {
        graphemes = globalThis.Intl?.Segmenter ? new Intl.Segmenter(locale, { granularity: 'grapheme' }) : null;
      }
      const characters = graphemes?.segment(translated) ?? translated;
      count = Math.max(count, Array.from(characters).length);
    }
    return Math.min(limit, Math.max(3000, 700 + count * 63));
  }

  // Only the active transmission owns the next line. A new action, blur or
  // pause invalidates late decoder callbacks as well as the waiting reply.
  function say(key, enemy = false, next = '', force = false) {
    if (!playable()) return;
    if (key === 'clear' || !key) {
      clear();
      mix();
      return;
    }
    const script = enemy ? vesperLines : lines;
    if (!has(script, key)) return;
    if (!force && speech?.key === key && speech.enemy === enemy && (voice || enemy)) return;
    clear();
    const text = script[key];
    const replies = Array.isArray(next) ? next : next ? [next] : [];
    const message = { key, enemy, replies };
    speech = message;
    const translated = tr(text);
    caption(enemy ? 'Vesper' : 'Vega', translated, key);
    const lunar = enemy && key.startsWith('lunar-');
    const station = enemy && !lunar;
    // The station signal is a mechanical effect. The two speakers share Voice
    // so a single slider, interruption and caption clock govern the exchange.
    if (enabled && levels.voice) {
      const clip = station ? 'station-' + key : key;
      voice = player((enemy ? 'game/assets/' : 'plan/audio/vega/') + clip);
    }
    // Select the voice first so the signal starts at its ducked level.
    if (station) cue('vesper');
    if (voice) {
      const finished = () => {
        if (speech !== message || !voice) return;
        voice.onended = voice.onerror = null;
        // A decoder error can leave the element unpaused. Stop it before
        // dropping the only voice handle that battery removal can reach.
        if (!voice.paused && !voice.ended) pause(voice);
        voice = null;
        mix();
      };
      voice.onended = voice.onerror = finished;
      start(voice, .94 * levels.voice, false, finished);
    }
    mix();
    // One bounded timer owns both the caption and its reply, even on mute.
    const limit = lunar ? 12000 : 8000;
    const deadline = performance.now() + limit;
    let position = 0, waitUntil = deadline;
    function finish() {
      if (speech !== message) return;
      if (voice && !voice.paused && !voice.ended) {
        const now = performance.now();
        // A slow download can use most of the caption budget. Give a playing
        // line time to finish, but never let a stuck decoder hold the radio.
        if (voice.currentTime > position) {
          position = voice.currentTime;
          waitUntil = Math.min(deadline + limit, Math.max(waitUntil, now + 2000));
        }
        if (now < waitUntil) {
          timer = setTimeout(finish, 120);
          return;
        }
      }
      clear();
      const [reply, ...rest] = message.replies;
      if (reply && playable()) say(reply, false, rest);
      else mix();
    }
    timer = setTimeout(finish, captionDuration(text, translated, limit));
  }

  function arrive(key) {
    if (!speech) return;
    // Reaching the recorder makes directions stale, but the warning about
    // the pilot's key still matters even if they walked there immediately.
    speech.replies = speech.replies.filter(reply => reply !== key);
    if (key !== 'welcome' && speech.key === key && !speech.enemy) say('clear');
  }

  function flight(power) {
    if (power !== null && !Number.isFinite(power)) return;
    const wasFlying = thrust !== null;
    thrust = power === null ? null : Math.max(0, Math.min(1, power));
    const path = 'game/assets/motor';
    if (thrust === null || !levels.effects || !enabled || !playable()) {
      motorRequested = false;
      clearTimeout(brakeTimer);
      brakeTimer = undefined;
      pause(players.get(path));
    } else {
      const motor = player(path);
      if (motor) {
        // A pending or policy-denied play() can leave paused true. Throttle
        // updates are frequent and never supply a new user activation.
        if (motor.paused && !motorRequested) {
          motorRequested = true;
          start(motor, 0, true);
        }
        motor.preservesPitch = false;
        motor.playbackRate = .78 + .34 * thrust;
        mixMotor();
      }
    }
    if (wasFlying !== (thrust !== null)) mix();
  }

  function retryLoops(event) {
    if (!event.isTrusted || event.repeat ||
        event.ctrlKey || event.metaKey || event.altKey || event.isComposing ||
        event.code === 'Escape' || event.button > 0) return;
    if (scoreRequest?.denied && enabled && playable() && levels.music && !coda) {
      scoreRequest = null;
      mixScore();
    }
    if (!motorRequested || thrust === null || !players.get('game/assets/motor')?.paused) return;
    motorRequested = false;
    flight(thrust);
  }

  function memory() {
    if (!playable()) return;
    cue('buckle');
    if (enabled && levels.music) {
      stopCoda();
      const track = player('game/assets/remembrance');
      if (track) {
        coda = track;
        const finish = () => {
          if (coda !== track || track.onended !== finish) return;
          stopCoda();
          mix();
        };
        // A stalled decoder can hold both scores silent without ever firing
        // ended or error. Give a slow player time as long as it advances.
        function watch() {
          const position = track.currentTime;
          codaTimer = setTimeout(() => {
            if (track.onended !== finish) return;
            if (track.currentTime > position) watch();
            else finish();
          }, 6000);
        }
        track.onended = track.onerror = finish;
        start(track, 0, false, finish);
        if (coda === track) watch();
      }
    }
    say('memory', false, 'permission', true);
  }

  function tick(dt, speed) {
    if (!enabled || !playable() || !Number.isFinite(dt) || dt <= 0 ||
        !Number.isFinite(speed) || speed < .18) {
      distance = 0;
      return;
    }
    distance += Math.min(dt, .1) * Math.min(speed, 3.8);
    if (distance >= 1.04) {
      distance -= 1.04;
      cue(left ? 'foot1' : 'foot2');
      left = !left;
    }
  }

  function transition(before, action, after) {
    if (before === after || !enabled || !playable()) return;
    // Stop once per move so simultaneous events on the two wings survive together.
    stopEventFX();
    const traceStep = action === 'STEP' && after.scene === 'trace';
    for (const name of window.SimSound?.decisions?.(before, action, after) ?? []) {
      // Only the middle trace confirms delivery on one wing. Paired receipts stay centred.
      const rightOnly = name === 'receive' && traceStep && after.row === 1;
      const fx = cue(rightOnly ? 'receive-right' : name);
      // A delayed training receipt or release would mislabel the next trial.
      if (fx && (traceStep || name === 'receive' || name === 'send')) eventFX.add(fx);
    }
  }

  window.addEventListener('pointerup', retryLoops);
  window.addEventListener('keydown', retryLoops);
  window.addEventListener('blur', () => { blurred = true; sync(); });
  window.addEventListener('focus', () => { blurred = false; sync(); });
  document.addEventListener('visibilitychange', sync);
  return Object.freeze({
    enable(on) { enabled = on === true; sync(); },
    context(alert, panel) {
      locked = !!alert;
      reading = !!panel;
      if (!reading) stopEventFX();
      mix();
    },
    levels: () => ({ ...levels }), setLevel, mode, say, arrive, cue, tick, transition, flight, memory,
    silenceVesper() {
      if (speech?.enemy) { clear(); mix(); }
    },
    talking: () => Boolean(speech),
    stop: () => mode('paused'),
  });
}
