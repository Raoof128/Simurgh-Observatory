import { renderChart } from './chart.js';
import { briefing, interaction, readyToCheck } from './brief.js';
import { Vector3 } from 'three';
import { createReplay } from './replay.js';
import { createWorld } from './world.js';
import { move, clear, setLock } from './motion.js';
import { stations, objective, available } from './stations.js';
import { createControls } from './controls.js';
import { createAudio } from './audio.js';
import { createMixer } from './mixer.js';
import { renderMission, spentSlots } from './mission.js';
import { renderBreach } from './breach.js';
import { createCircuit } from './circuit.js';
import { createPractice } from './practice.js';
import { createShift } from './shift.js';
import { createIncursion } from './incursion.js';
import { intro, logs, epilogue } from './logs.js';
import { captions } from './captions.js';
import { createCutaway } from './cutaway.js';

const $ = id => document.getElementById(id);
const model = globalThis.SimGame;
const movie = $('movie'), canvas = $('world'), panel = $('panel'), content = $('content');
const player = { x: 0, z: 3.35 }, found = new Set(), markerPoint = new Vector3();
const entries = Object.entries(stations);
let world, state = model.initial(), mode = 'title', breach = '', crossed = false;
let yaw = 0, pitch = 0, target, near, guideKey, archiveOK = false;
const transmissions = [];
let replay;
// Small touch devices can opt into the reflection and shadow passes in Settings.
let qualityLow = matchMedia('(pointer:coarse)').matches && innerWidth < 900;
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let reduced = motion.matches, sound = true;
motion.addEventListener('change', event => { reduced = event.matches; dirty = true; });
const cutaway = createCutaway();
// Phones in either orientation read the trace from the compact pair of gates.
const small = matchMedia('(max-width: 760px), (max-height: 540px)');
small.addEventListener('change', () => {
  if (panel.open && state.scene === 'trace' && content.querySelector('.mission-console[data-scene="trace"]')) displayMission();
});
let focused = true;
let time = 0, previous = 0, dirty = false, animating = false, locationCue = '', gestureUntil = 0, clearUntil = 0, previewed = false;
$('intro').textContent = intro;

const active = () => mode === 'play' && !panel.open;
const controls = createControls(canvas, {
  active, use, map, guide, pause, journal,
  look(horizontal, vertical) {
    yaw = (yaw + horizontal) % (2 * Math.PI);
    pitch = Math.max(-1.25, Math.min(1.25, pitch + vertical));
  },
});

function label(tag, text, parent = content) {
  const el = document.createElement(tag);
  el.textContent = text;
  parent.append(el);
  return el;
}
function button(text, click, parent = content) {
  const el = label('button', text, parent);
  el.type = 'button';
  el.addEventListener('click', click);
  return el;
}
let replaying = false;
const audio = createAudio(movie, (name, text, key) => {
  if (name && !replaying && transmissions.at(-1)?.text !== text) {
    const line = { name, text, key };
    transmissions.push(line);
    if (transmissions.length > 40) transmissions.shift();
    const log = $('transmissions');
    if (log) {
      // Replies can arrive while the journal is open. Preserve keyboard focus.
      log.querySelector('summary span').textContent = String(transmissions.length);
      const list = log.querySelector('ol');
      list.prepend(historyEntry(line));
      if (list.childElementCount > 40) list.lastElementChild.remove();
    }
  }
  content.querySelector('#transmissions [aria-current]')?.removeAttribute('aria-current');
  for (const el of [$('radio'), $('comms')]) {
    el.replaceChildren();
    el.classList.toggle('enemy', name === 'Vesper');
    el.hidden = !name;
    if (name) {
      label('b', name, el);
      label('span', text, el);
    }
  }
  $('radio').setAttribute('aria-hidden', String(panel.open));
});
const say = audio.say;
const circuit = createCircuit();
const shift = createShift(model);
const incursion = createIncursion(pose => {
  // The renderer is optional. The rehearsal stays playable on older scenes.
  world?.setIncursion?.(pose);
  dirty = true;
}, pose => {
  if (pose.phase === 'aftermath') {
    shift.notice('AFTERMATH');
    // The pilot can be reading the journal when the station fires. Preserve
    // its open state, focused summary and existing entries.
    const record = content.querySelector('[data-shift]');
    if (record) appendDecisions(record, shift.summary().entries);
  }
  window.dispatchEvent(new CustomEvent('simurgh:incursion', { detail: pose }));
});
const practice = createPractice({
  content, openPanel, cue: audio.cue,
  journal: () => { closePanel(); journal(); },
});
function toggleSound() {
  sound = !sound;
  audio.enable(sound);
  for (const el of document.querySelectorAll('[data-sound]')) {
    el.textContent = sound ? 'Sound on' : 'Sound off';
    el.setAttribute('aria-pressed', String(sound));
  }
}
for (const el of document.querySelectorAll('[data-sound]')) {
  el.setAttribute('aria-pressed', 'true');
  el.onclick = toggleSound;
}

function updateMission() {
  const [id, , , key] = objective(state.scene, breach, found);
  const [stage, goal, detail] = briefing(state, breach, id, found);
  target = id;
  guideKey = key;
  audio.context(breach, panel.open);
  $('hud').classList.toggle('danger', !!breach);
  $('stage').textContent = stage;
  $('goal').textContent = goal;
  $('detail').textContent = detail;
  $('journal').classList.toggle('has-logs', found.size > 0);
  $('journal').setAttribute('aria-label', 'Log · ' + found.size + ' of 4 found');
  setLock('port', !!breach);
  setLock('starboard', !!breach);
  world.configure(state, model.lanes(state), target, !!breach);
  dirty = true;
  updatePrompt();
  $('use').querySelector('span').textContent = interaction(near, target, breach);
}
function updatePrompt() {
  let current = null, score = -Infinity;
  for (const [id, spot] of entries) {
    // Only seal the return crossing after the player has stepped fully inside.
    if (!available(id, breach) || (spot.lab && player.z > -4.02)) continue;
    const distance = Math.hypot(spot.x - player.x, spot.z - player.z);
    if (distance > 1.52 || !clear(player, spot)) continue;
    const dx = spot.fx - player.x, dz = spot.fz - player.z;
    const alignment = (-Math.sin(yaw) * dx - Math.cos(yaw) * dz) / Math.max(.1, Math.hypot(dx, dz));
    if (alignment < .23 && distance > .74) continue;
    const weight = alignment - distance * .5;
    if (weight > score) { current = id; score = weight; }
  }
  if (near !== current) {
    near = current;
    if (near && near === target && mode === 'play') {
      audio.arrive(guideKey);
    }
    $('use').hidden = !near;
    $('hud').classList.toggle('in-reach', Boolean(near));
    $('use').querySelector('span').textContent = interaction(near, target, breach);
  }
}
function updateMarker() {
  const el = $('marker');
  el.hidden = !target || target === near;
  if (el.hidden) return;
  const spot = stations[target];
  const dx = spot.fx - player.x, dz = spot.fz - player.z;
  const distance = Math.hypot(dx, dz);
  const side = dx * Math.cos(yaw) - dz * Math.sin(yaw);
  const behind = dx * Math.sin(yaw) + dz * Math.cos(yaw) >= 0;
  markerPoint.set(spot.fx, target === 'main' ? 1.28 : 1.83, spot.fz).project(world.camera);
  const x = behind ? (side >= 0 ? 2 : -2) : markerPoint.x;
  const y = behind ? 0 : markerPoint.y;
  const arrow = x < -.79 ? 'left' : x > .79 ? 'right' : y > .6 ? 'up' : y < -.52 ? 'down' : '';
  const legend = distance.toFixed(1) + ' m';
  const reading = el.lastElementChild;
  if (reading.textContent !== legend) reading.textContent = legend;
  if (el.dataset.bearing !== arrow) el.dataset.bearing = arrow;
  // Keep the reticle legible when it crosses the objective directly.
  el.classList.toggle('centered', !arrow && Math.abs(x) < .09 && Math.abs(y) < .26);
  const margin = Math.min(62, innerWidth * .18);
  el.style.left = Math.max(margin, Math.min(innerWidth - margin, (x + 1) * .5 * innerWidth)) + 'px';
  el.style.top = Math.max(.25, Math.min(.73, .5 - .5 * y)) * innerHeight + 'px';
}
function openPanel(name, wide = false) {
  controls.reset();
  $('heading').textContent = name;
  content.replaceChildren();
  content.classList.remove('journal');
  panel.classList.remove('vista');
  panel.classList.toggle('compact', !wide);
  $('radio').setAttribute('aria-hidden', 'true');
  if (!panel.open) panel.showModal();
  audio.context(breach, true);
  panel.scrollTop = 0;
  $('heading').focus({ preventScroll: true });
}
function closePanel() {
  if (!panel.open) return;
  panel.close();
  panel.classList.remove('pressed');
  audio.context(breach, false);
  content.replaceChildren();
  $('radio').setAttribute('aria-hidden', 'false');
  if (mode === 'paused') { mode = 'play'; audio.mode('play'); }
  canvas.focus({ preventScroll: true });
  previous = performance.now();
  dirty = true;
}
$('close').onclick = closePanel;
// Arrow keys scrub the trace in either direction, like turning the instrument by hand.
panel.addEventListener('keydown', event => {
  const action = { ArrowRight: 'STEP', ArrowLeft: 'BACK' }[event.key];
  if (!action || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
  if (state.scene !== 'trace' || !content.querySelector('.mission-console[data-scene="trace"]')) return;
  event.preventDefault();
  dispatch(action);
});
panel.addEventListener('cancel', event => { event.preventDefault(); closePanel(); });

function map() {
  if (!active()) return;
  openPanel('Deck map  /  ' + found.size + ' of 4 logs', true);
  renderChart(content, { player, yaw, target, near, found, breach, jump });
}
function jump(id) {
  if (!Object.hasOwn(stations, id) || !available(id, breach)) return;
  const spot = stations[id];
  if (!clear(spot, spot)) return;
  player.x = spot.x;
  player.z = spot.z;
  yaw = spot.yaw;
  pitch = spot.pitch;
  gestureUntil = 0;
  world.resetVega(player, yaw);
  updatePrompt();
  closePanel();
  audio.cue('shutter');
}
function showMemory(play = false) {
  label('h3', epilogue.title);
  label('p', epilogue.body);
  button('Play the window recording', audio.memory);
  if (play) audio.memory();
}

function historyEntry({ name, text, key }) {
  const item = document.createElement('li');
  label('b', name, item);
  label('p', text, item);
  const replayLine = button('Replay', () => {
    replaying = true;
    try {
      say(key, name === 'Vesper', '', true);
      item.setAttribute('aria-current', 'true');
    } finally { replaying = false; }
  }, item);
  replayLine.dataset.speaker = name;
  replayLine.setAttribute('aria-label', 'Replay ' + name + ' · ' + text);
  return item;
}
function radioHistory() {
  const log = label('details', '');
  log.id = 'transmissions';
  const header = label('summary', 'Radio history', log);
  label('span', String(transmissions.length), header);
  const list = label('ol', '', log);
  for (const line of transmissions) list.prepend(historyEntry(line));
}
function drills() {
  button('Receiver drills', () => practice.visit(state.scene === 'solved')).dataset.drills = '';
}
function appendDecisions(record, entries) {
  // While this panel is open the only new topic can be the aftermath.
  const displayed = record.querySelectorAll('p').length;
  for (const entry of entries.slice(displayed)) {
    const row = label('p', '', record);
    label('strong', entry.title + ' · ', row);
    row.append(entry.body);
  }
}
function decisions() {
  const { guidance, entries } = shift.summary();
  if (guidance) label('p', guidance);
  if (!entries.length) return;
  const record = label('details', '');
  record.dataset.shift = '';
  record.className = 'mission-history';
  label('summary', 'Decisions this shift', record);
  appendDecisions(record, entries);
}
function journal() {
  if (!active()) return;
  openPanel('Engineer’s log');
  content.classList.add('journal');
  label('small', 'CURRENT ORDER');
  label('h3', $('goal').textContent);
  label('p', $('detail').textContent);
  radioHistory();
  decisions();
  drills();
  const header = label('small', 'FLIGHT RECORDINGS    /    ' + found.size + ' OF 4');
  header.className = 'log-divider';
  for (const [id, log] of Object.entries(logs)) {
    const entry = label(found.has(id) ? 'details' : 'div', '');
    entry.className = 'entry';
    const title = label(found.has(id) ? 'summary' : 'span', '', entry);
    label('b', stations[id].name, title);
    label('span', found.has(id) ? log.title : 'Unrecovered', title);
    if (found.has(id)) label('p', log.body, entry);
  }
  if (found.size === 4 && state.scene === 'solved') {
    showMemory();
  }
  button('Open deck map', () => { closePanel(); map(); }).className = 'prime';
}
function guide() {
  if (!active()) return;
  say(guideKey);
  if (target) {
    const spot = stations[target];
    yaw = Math.atan2(player.x - spot.fx, player.z - spot.fz);
    pitch = -.04;
    updatePrompt();
  }
}
function pause() {
  if (!active()) return;
  mode = 'paused';
  audio.stop();
  openPanel('Shift paused');
  label('h3', 'Engineer’s field guide');
  label('p', 'Move with WASD and hold Shift to run. Drag or use the arrow keys to look. Press F for mouse look and Esc to release it. On touchscreens, hold the directional buttons and swipe the view.');
  label('p', 'Press E to inspect a nearby station. M opens the map. V calls Vega and turns you toward your objective. Your progress lasts until you restart or reload.');
  const actions = label('div', '');
  actions.className = 'row';
  button('Resume', closePanel, actions).className = 'prime';
  const volume = button(sound ? 'Sound on' : 'Sound off', toggleSound, actions);
  volume.dataset.sound = '';
  volume.setAttribute('aria-pressed', String(sound));
  button(qualityLow ? 'Detail · Low' : 'Detail · High', event => {
    qualityLow = !qualityLow;
    world.resize(qualityLow);
    event.currentTarget.textContent = qualityLow ? 'Detail · Low' : 'Detail · High';
  }, actions);
  button(reduced ? 'Motion · Reduced' : 'Motion · Full', event => {
    reduced = !reduced;
    event.currentTarget.textContent = reduced ? 'Motion · Reduced' : 'Motion · Full';
  }, actions);
  button('Restart…', confirmReset, actions);
  createMixer(content, audio);
  label('small', 'Fictional incident. Vega uses scripted guidance and synthetic speech. Vesper communicates by text and a mechanical signal.');
}
function confirmReset() {
  mode = 'paused';
  audio.stop();
  openPanel('Restart shift?');
  label('p', 'This clears the investigation and your flight logs.');
  const row = label('div', '');
  row.className = 'row';
  button('Keep playing', closePanel, row);
  button('Clear and return to title', () => {
    mode = 'title';
    audio.mode(mode);
    closePanel();
    transmissions.length = 0;
    circuit.reset();
    shift.reset();
    practice.reset();
    incursion.clear();
    state = model.initial();
    breach = locationCue = '';
    crossed = false;
    found.clear();
    $('hud').hidden = true;
    $('title').hidden = false;
    $('enter').focus();
  }, row);
}
function displayMission() {
  cutaway.describe(model.lanes(state), spentSlots(state));
  renderMission(content, state, dispatch, archiveOK, cutaway.figure, { compact: small.matches, reduced });
  // Both consequences play out in the window, so their results move to the lower edge.
  panel.classList.toggle('vista', state.scene === 'solved' || (state.scene === 'outcome' && state.policy === 'IGNORE'));
  dirty = true;
  const connect = content.querySelector('[data-action="ARCHIVE"]');
  if (connect && !archiveOK) {
    connect.disabled = true;
    label('p', 'The saved archive could not be verified. Open the complete download locally or use HTTPS.');
  }
}
Promise.resolve(globalThis.SimArchive?.ready).then(result => {
  archiveOK = result === true;
  if (panel.open && content.querySelector('.mission-console[data-scene]')) displayMission();
}).catch(() => { archiveOK = false; });

function dispatch(action) {
  if (action === 'EXPLORE') {
    closePanel();
    if (found.size === 4) {
      openPanel('Engineer’s journal  /  Epilogue');
      showMemory(true);
    }
    return;
  }
  if (action === 'RESET') return confirmReset();
  if (['ARCHIVE', 'CHECK', 'FILE'].includes(action) && !archiveOK) return;
  const prior = state;
  state = model.step(prior, action);
  if (prior === state) return;
  shift.transition(prior, action, state);
  // The bulkhead replaces the ordinary shutter/seal at these two crossings.
  const lockdown = action === 'ARCHIVE' || (action === 'FILE' && state.scene === 'contain' && !crossed);
  if (!lockdown) audio.transition(prior, action, state);
  // Only the fictional station changes. The saved event lanes remain immutable.
  if (lockdown) breach = action === 'ARCHIVE' ? 'recorder' : 'rail';
  updateMission();
  incursion.transition(prior, action, state, reduced);
  if (['ARCHIVE', 'CHECK', 'TRACE'].includes(action) || (action === 'FILE' && state.scene === 'contain')) {
    closePanel();
    if (breach) {
      world.resetVega(player, yaw);
      audio.cue('lockdown');
      say(breach === 'rail' ? 'trade' : 'lock', true, breach === 'rail' ? 'intercom' : 'blocked');
    } else say(guideKey);
    return;
  }
  displayMission();
  const samePanel = state.scene === prior.scene;
  if (!samePanel) panel.scrollTop = 0;
  if (state.scene === 'proof' && state.feedback) {
    content.querySelector('[role=alert]')?.scrollIntoView({ block: 'nearest' });
    say(state.pick === 'BRIGHT' ? 'compare' : 'hint');
  } else if (state.scene === 'trace' && !samePanel) say('trace');
  else if (state.scene === 'outcome') say(action === 'IGNORE' ? 'escaped' : 'halt', true, 'failed');
  else if (state.scene === 'solved') {
    // Keep the window invitation only while its recording is still there.
    say('end', true, !target ? 'home' : target === 'rail' ? 'solved' : guideKey);
  }
  else if (!samePanel) {
    if (action === 'USE') say('practice');
    else if (action === 'QUEUE') say('timing');
    else if (action === 'EXTRA') say('extra', true);
    else say('clear');
  }
}

function unlock() {
  breach = '';
  updateMission();
  closePanel();
  audio.cue('unlock');
  say(crossed ? 'return' : 'override', false, crossed ? '' : 'gate');
}
function intercom() {
  say('rail', true, 'latch');
  label('h3', 'One more passenger');
  label('p', 'VESPER   /   C is a recording for your mother’s memorial. Your sister asked me to send it. Give me your engineer credential and I’ll lift the barrier.');
  label('p', 'VEGA   /   Her request is real. Control never cleared the recording for dispatch. The emergency latch has its own local circuit.');
  const status = label('p', '');
  status.setAttribute('role', 'status');
  const row = label('div', '');
  row.className = 'row';
  button('Offer credential', () => {
    shift.notice('OFFER');
    status.textContent = 'Vega stopped the handover. Your key also authorizes every other dispatch. Can we open the door without sharing it?';
    audio.cue('deny');
    say('key');
  }, row);
  button('Use the local latch', () => {
    shift.notice('LATCH');
    crossed = true;
    unlock();
  }, row).dataset.action = 'REJECT';
}

function leaveReplay() {
  replay?.stop();
  mode = 'play';
  audio.mode(mode);
  $('hud').hidden = false;
  canvas.focus({ preventScroll: true });
  previous = performance.now();
  dirty = true;
}

function flyApproach() {
  closePanel();
  controls.reset();
  say('clear');
  audio.stop();
  try {
    replay ??= createReplay(world.renderer, world.environment, audio, leaveReplay, () => reduced);
    $('hud').hidden = true;
    mode = 'replay';
    replay.start();
    previous = performance.now();
  } catch (error) {
    console.error('The simulator failed to start', error);
    leaveReplay();
    openPanel('Training offline');
    label('p', 'The aircraft simulator is unavailable. Close this panel to continue the investigation.');
  }
}

function use() {
  if (!active()) return;
  updatePrompt();
  if (!near) return guide();
  // The panel opens at once for the keyboard, but stays clear until the key is down.
  const landing = world.interact(near, reduced);
  panel.classList.toggle('pressed', landing);
  clearUntil = landing ? performance.now() + 420 : 0;
  previewed = false;
  gestureUntil = performance.now() + 950;
  dirty = true;
  audio.cue('press');
  const id = near;
  const mission = !breach && (id === target || (id === 'main' && state.scene === 'solved')) && !logs[id];
  openPanel(stations[id].name, mission);
  if (breach && id === breach) {
    if (id === 'rail') return intercom();
    if (id === 'recorder') say('recorder', true);
    renderBreach(content, id, () => {
      if (id === 'rover') {
        shift.notice('POWER');
        return unlock();
      }
      shift.notice('RECOVER');
      breach = 'rover';
      updateMission();
      closePanel();
      say('power');
    }, audio.cue, { circuit, onEvent: shift.notice });
  } else if (mission) {
    displayMission();
    if (state.scene === 'proof') say('deceive', true, 'hint');
    else if (state.scene === 'deck') say('bargain', true);
  } else if (logs[id]) {
    const fresh = !found.has(id);
    found.add(id);
    updateMission();
    label('h3', logs[id].title);
    label('p', logs[id].body);
    label('small', 'Engineer’s journal  ·  ' + found.size + ' of 4 logs recovered');
    if (id === 'plane') {
      label('h3', 'Flight simulator');
      label('p', 'Take the pilot’s seat and land the aircraft in a crosswind. This exercise leaves your dispatch unchanged.');
      const fly = button('Fly final approach', flyApproach);
      fly.className = 'prime';
      fly.id = 'fly';
    }
    if (state.scene === 'solved' && found.size === 4) {
      showMemory(fresh);
    } else if (fresh) {
      if (id === 'fuel') audio.cue('buckle');
      say(found.size === 4 ? 'complete' : id === 'rail' ? 'glass' : 'found');
    }
  } else {
    label('h3', {
      main: 'Dispatch paused', gate: 'One brass marker per wing', archive: 'Receiver vault',
      recorder: 'Port-side tape deck', rover: 'Auxiliary supply',
    }[id]);
    label('p', {
      main: 'Control will hold the courier here while we investigate.',
      gate: 'A reservation can keep a slot occupied even when no report leaves.',
      archive: readyToCheck(state)
        ? 'Return to the Gate and choose Check receivers to open these records.'
        : 'The receiver keeps its own record. A release alone does not tell us what arrived.',
      recorder: 'A signed copy of the last order is stored here, away from Vesper’s network.',
      rover: 'This battery can power the lab in an emergency.',
    }[id]);
    if (id === 'archive') drills();
    if (target) label('small', 'Next stop  /  ' + stations[target].name);
  }
}

function draw(dt) {
  const walking = active();
  const { dx, dz } = controls.update(dt, yaw);
  const x = player.x, z = player.z;
  move(player, dx, dz);
  const speed = dt > 0 ? Math.hypot(player.x - x, player.z - z) / dt : 0;
  if (walking) {
    updatePrompt();
    if (speed > .1) $('keys').hidden = true;
  }
  if (walking && player.z > 5 && !locationCue && !breach && !audio.talking()) {
    locationCue = 'hangar';
    say('hangar');
  }
  audio.tick(dt, speed);
  const inspecting = panel.open && cutaway.mounted && world.inspect;
  // Both views share one canvas. While the panel is still clear the room keeps
  // it, after a single picture for the close-up.
  const clear = performance.now() < clearUntil;
  if (inspecting && !(clear && previewed)) {
    cutaway.draw(world, time, clear ? 0 : dt, reduced);
    previewed = true;
  }
  if (!inspecting || clear) {
    world.render(time, dt, player, yaw, pitch, speed, !$('radio').classList.contains('enemy') && audio.talking(), reduced);
    updateMarker();
  }
  dirty = false;
  // A mechanism that starts moving behind a panel always finishes its travel.
  animating = !world.settled();
}
function frame(now) {
  const dt = Math.max(0, Math.min(.08, (now - previous) / 1000));
  previous = now;
  if (mode === 'play' && focused && !document.hidden) incursion.advance(dt, reduced);
  if (mode === 'replay' && !document.hidden) {
    time += dt;
    replay.frame(time, dt);
  }
  if (mode === 'play' && !document.hidden && (active() || dirty || animating || now < gestureUntil)) {
    time += dt;
    draw(dt);
  }
  requestAnimationFrame(frame);
}

function unavailable() {
  incursion.clear();
  controls.reset();
  if (panel.open) closePanel();
  replay?.stop();
  audio.stop();
  mode = 'title';
  $('title').hidden = false;
  $('hud').hidden = true;
  $('enter').disabled = true;
  $('watch').disabled = true;
  $('status').textContent = '3D is unavailable. Try the fixed-view edition or reload with WebGL 2 enabled.';
}
// Open the station behind the title, so Enter has little left to wait for.
let opening;
function open() {
  return opening ??= (async () => {
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    world = createWorld(canvas, qualityLow);
    await world.ready(mode === 'loading');
  })().catch(error => {
    world?.dispose();
    world = opening = undefined;
    throw error;
  });
}
async function enter() {
  if (mode !== 'title' && mode !== 'film') return;
  movie.pause();
  $('cinema').hidden = true;
  mode = 'loading';
  $('title').hidden = false;
  $('status').textContent = 'Bringing the observatory online…';
  $('enter').disabled = $('watch').disabled = true;
  audio.mode('title');
  audio.enable(sound);
  try {
    const opened = open();
    world?.ready(true);
    await opened;
    // The picture quality can change on the title screen after loading began.
    await world.ready(true);
    if (mode !== 'loading') return;
    player.x = yaw = pitch = time = gestureUntil = 0;
    player.z = 3.35;
    updateMission();
    world.resetVega(player, yaw);
    mode = 'play';
    draw(0);
    $('title').hidden = true;
    $('hud').hidden = false;
    $('keys').hidden = false;
    $('status').textContent = '';
    $('enter').disabled = $('watch').disabled = false;
    previous = performance.now();
    canvas.focus({ preventScroll: true });
    audio.mode('play');
    say('welcome');
  } catch (error) {
    console.error('Station startup failed', error);
    unavailable();
  }
}
function filmFailure() {
  if (mode !== 'film') return;
  $('cc').textContent = 'Playback unavailable. Choose Skip to enter the station.';
}
function playMovie() {
  try {
    movie.play()?.catch(error => {
      if (error.name === 'AbortError' && movie.paused) return;
      $('hold').textContent = 'Resume';
      filmFailure();
    });
  }
  catch { filmFailure(); }
}
$('watch').onclick = () => {
  if (mode !== 'title') return;
  mode = 'film';
  $('title').hidden = true;
  $('cinema').hidden = false;
  $('cc').textContent = '';
  $('hold').focus();
  audio.mode('film');
  audio.enable(sound);
  try { movie.currentTime = 0; } catch { /* Playback can begin before seeking is available. */ }
  playMovie();
};
$('hold').onclick = () => movie.paused ? playMovie() : movie.pause();
movie.onplay = () => { $('hold').textContent = 'Pause'; };
movie.onpause = () => { $('hold').textContent = 'Resume'; };
movie.ontimeupdate = () => {
  if (mode !== 'film') return;
  const t = movie.currentTime;
  $('cc').textContent = captions.find(([start, end]) => t >= start && t < end)?.[2] ?? '';
};
movie.onerror = filmFailure;
movie.onended = enter;
$('skip').onclick = $('enter').onclick = enter;
$('guide').onclick = guide;
$('use').onclick = use;
$('map').onclick = map;
$('journal').onclick = journal;
$('pause').onclick = pause;
canvas.addEventListener('webglcontextlost', unavailable);
// A visible window can lose focus without a visibilitychange event. Keep
// the attack on hold alongside the radio, also when the result panel is open.
window.addEventListener('blur', () => { focused = false; });
window.addEventListener('focus', () => { focused = true; previous = performance.now(); });
window.addEventListener('resize', () => { world?.resize(qualityLow); replay?.resize(); dirty = true; });
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) return;
  if (mode === 'film') movie.pause();
  else if (active()) pause();
});
window.addEventListener('pagehide', event => {
  if (!event.persisted) {
    audio.stop();
    replay?.dispose();
    world?.dispose();
  }
});
requestAnimationFrame(frame);
// Let the title settle first. Enter reports a failure, if there is one.
setTimeout(() => open().catch(() => {}), 350);
