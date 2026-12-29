import { lines } from './lines.js';
import { vesperLines } from './vesper.js';
import { locale, tr } from './locale.js';

const effects = Object.freeze({
  press: .55, step: .55, deny: .57, free: 1, reserve: .65, send: .72,
  receive: 1, seal: .8, error: .70, success: .8, guide: 1, shutter: .7,
});
const local = Object.freeze({
  foot1: .78, foot2: .61, lockdown: .78, unlock: 1, vesper: .82,
  brake: .82, dock: .86, buckle: .95, detent: .94,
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
  const levels = { music: 1, ambience: 1, effects: 1, voice: 1 };
  let enabled = false, scene = 'title', blurred = false, locked = false, reading = false;
  let speech = null, voice = null, timer, distance = 0, left = true;
  let thrust = null, coda = null, brakeTimer, codaTimer;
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

  function start(audio, level, loop = false, failure) {
    try {
      audio.volume = level;
      audio.loop = loop;
      if (!loop) audio.currentTime = 0;
      audio.play()?.catch(() => failure?.());
    } catch { failure?.(); }
  }

  function bed(path, level, ms) {
    const audio = level ? player(path) : players.get(path);
    if (!audio) return;
    if (level && audio.paused) start(audio, 0, true);
    fade.to(audio, level, ms);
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
    const gain = talking ? .23 : speech?.enemy ? .38 : reading ? .47 : .77;
    const ramp = talking ? 75 : 410;
    const music = coda ? 0 : gain * levels.music;
    bed('plan/audio/music', locked ? 0 : music, levels.music ? ramp : 0);
    bed('game/assets/tension', locked ? music : 0, levels.music ? ramp : 0);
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
    clearTimeout(brakeTimer);
    brakeTimer = undefined;
    fade.reset();
    for (const audio of players.values()) {
      if (audio !== coda) pause(audio, !audio?.loop);
    }
    activeFX.clear();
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
    }
    if (!levels.music) stopCoda();
    if (key === 'effects' && thrust !== null) flight(thrust);
    mix();
  }

  function cue(name) {
    if (!enabled || !playable() || !levels.effects) return;
    const custom = has(local, name);
    if (!custom && !has(effects, name)) return;
    const fx = player((custom ? 'game/assets/' : 'plan/audio/') + name);
    if (!fx) return;
    const base = (custom ? local : effects)[name];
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
    function finish() {
      if (speech !== message) return;
      if (voice && !voice.paused && !voice.ended && performance.now() < deadline) {
        timer = setTimeout(finish, 120);
        return;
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
      clearTimeout(brakeTimer);
      brakeTimer = undefined;
      pause(players.get(path));
    } else {
      const motor = player(path);
      if (motor) {
        if (motor.paused) start(motor, 0, true);
        motor.preservesPitch = false;
        motor.playbackRate = .78 + .34 * thrust;
        mixMotor();
      }
    }
    if (wasFlying !== (thrust !== null)) mix();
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
    for (const name of window.SimSound?.decisions?.(before, action, after) ?? []) cue(name);
  }

  window.addEventListener('blur', () => { blurred = true; sync(); });
  window.addEventListener('focus', () => { blurred = false; sync(); });
  document.addEventListener('visibilitychange', sync);
  return Object.freeze({
    enable(on) { enabled = on === true; sync(); },
    context(alert, panel) { locked = !!alert; reading = !!panel; mix(); },
    levels: () => ({ ...levels }), setLevel, mode, say, arrive, cue, tick, transition, flight, memory,
    silenceVesper() {
      if (speech?.enemy) { clear(); mix(); }
    },
    talking: () => Boolean(speech),
    stop: () => mode('paused'),
  });
}
