import { lines } from './lines.js';
import { vesperLines } from './vesper.js';

const effects = Object.freeze({
  press: .45, step: .55, deny: .7, free: .8, reserve: .75, send: .75,
  receive: .9, seal: .8, error: .65, success: .8, guide: .7, shutter: .7,
});
const local = Object.freeze({
  foot1: .78, foot2: .61, lockdown: .89, unlock: .95, vesper: .86,
});
const beds = ['music', 'room'];
const has = (table, key) => typeof key === 'string' && Object.hasOwn(table, key);

// Native media elements can stream local files without fetch or a server.
// Each allowed URL owns at most one player, including repeated key presses.
export function createAudio(movie, caption) {
  const players = new Map();
  let enabled = false, scene = 'title', blurred = false;
  let speaker = '', voice = null, timer = 0;
  let distance = 0, left = true;
  movie.muted = true;

  function playable() {
    return scene === 'play' && !blurred && !document.hidden;
  }

  function player(path) {
    if (!players.has(path)) {
      try {
        players.set(path, new Audio(path + '.mp3'));
      } catch {
        players.set(path, null);
      }
    }
    return players.get(path);
  }

  function pause(audio, rewind = true) {
    if (!audio) return;
    try {
      audio.pause();
      if (rewind) audio.currentTime = 0;
    } catch { /* No seekable samples yet. */ }
  }

  function start(audio, level, loop = false) {
    if (!audio) return;
    try {
      audio.volume = level;
      audio.loop = loop;
      if (!loop) audio.currentTime = 0;
      if (!loop || audio.paused) audio.play()?.catch(() => {});
    } catch { /* Text and controls remain available without a decoder. */ }
  }

  function mix() {
    if (!enabled || !playable()) return;
    const gain = speaker === 'Vega' ? .34 : speaker ? .65 : 1;
    for (const name of beds) start(player('plan/audio/' + name), .8 * gain, true);
  }

  function clear() {
    clearTimeout(timer);
    pause(voice);
    voice = null;
    if (speaker === 'Vesper') pause(players.get('game/assets/vesper'));
    if (speaker) caption('', '');
    speaker = '';
  }

  function silence() {
    for (const audio of players.values()) pause(audio, !audio?.loop);
    distance = 0;
  }

  function sync() {
    movie.muted = !enabled || blurred || document.hidden || scene !== 'film';
    if (!playable()) clear();
    if (enabled && playable()) mix();
    else silence();
  }

  function enable(on) {
    enabled = on === true;
    sync();
  }

  function mode(name) {
    if (!['title', 'film', 'play', 'paused'].includes(name)) return;
    scene = name;
    sync();
  }

  function cue(name) {
    if (!enabled || !playable()) return;
    const custom = has(local, name);
    if (!custom && !has(effects, name)) return;
    const level = (custom ? local : effects)[name];
    const path = (custom ? 'game/assets/' : 'plan/audio/') + name;
    start(player(path), level * (speaker === 'Vega' ? .53 : 1));
  }

  function say(key, enemy = false) {
    if (!playable()) return;
    if (key === 'clear' || !key) {
      clear();
      mix();
      return;
    }
    const script = enemy ? vesperLines : lines;
    if (!has(script, key)) return;
    clear();
    const text = script[key];
    speaker = enemy ? 'Vesper' : 'Vega';
    caption(speaker, text);
    mix();
    if (enemy) cue('vesper');
    else if (enabled) {
      voice = player('plan/audio/vega/' + key);
      start(voice, .94);
    }
    // Retain readable captions on mute, failed playback, and short recordings.
    // Bound the extra time in case a decoder stalls or never signals ended.
    const deadline = performance.now() + 8000;
    function finish() {
      if (voice && !voice.paused && !voice.ended && performance.now() < deadline) {
        timer = setTimeout(finish, 150);
        return;
      }
      clear();
      mix();
    }
    timer = setTimeout(finish, Math.max(3200, 800 + text.length * 66));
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
    for (const name of window.SimSound.decisions(before, action, after)) cue(name);
  }

  window.addEventListener('blur', () => { blurred = true; sync(); });
  window.addEventListener('focus', () => { blurred = false; sync(); });
  document.addEventListener('visibilitychange', sync);

  return Object.freeze({
    enable, mode, say, cue, tick, transition,
    talking: () => Boolean(speaker),
    stop: () => mode('paused'),
  });
}
