import { renderChart } from './chart.js';
import { briefing, interaction, readyToCheck } from './brief.js';
import { Vector3 } from 'three';
import { createMoonWindow } from './moon-window.js';
import { showStarBrief } from './star-brief.js';
import { createLunarWorld } from './lunar-world.js';
import { moveOnMoon, lunarStops, nearOnMoon } from './lunar-motion.js';
import { renderLunarChart } from './lunar-chart.js';
import { createLunarTasks } from './lunar-tasks.js';
import { createReplay } from './replay.js';
import { openWorld } from './world.js';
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
import { glyph } from './glyphs.js';

const $ = id => document.getElementById(id);
const model = globalThis.SimGame;
const movie = $('movie'), canvas = $('world'), panel = $('panel'), content = $('content');
const player = { x: 0, z: 3.35 }, found = new Set(), markerPoint = new Vector3();
const entries = Object.entries(stations), emblem = $('place').firstElementChild;
let world, state = model.initial(), mode = 'title', breach = '', crossed = false;
let yaw = 0, pitch = 0, target, near, guideKey, archiveOK = false;
const transmissions = [];
let replay, approach, dismissBrief, moonWindow, moonbase, lunarWorld;
let shutdownUntil = 0;
const tasks = createLunarTasks();
const incident = () => lunarWorld ? tasks.phase() !== 'secure' : !!breach;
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

const active = () => mode === 'play' && !panel.open && !shutdownUntil;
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
  const transfer = state.scene === 'solved' && !breach;
  const [id, , , key] = objective(state.scene, breach, found);
  const [stage, goal, detail] = transfer
    ? ['08   /   Aircraft', 'Fly to the Moon', 'The handover cleared your ship. Find Vesper at the lunar data centre.']
    : briefing(state, breach, id, found);
  target = transfer ? 'plane' : id;
  guideKey = transfer ? (found.has('plane') ? null : 'plane') : key;
  audio.context(incident(), panel.open);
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
  if (lunarWorld) {
    const next = nearOnMoon(player, yaw);
    if (next !== near) {
      near = next;
      $('use').hidden = !near;
      $('hud').classList.toggle('in-reach', !!near);
      $('use').querySelector('span').textContent = near ? lunarStops[near].name : '';
    }
    return;
  }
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
  const spot = lunarWorld ? lunarStops[target] : stations[target];
  const dx = spot.fx - player.x, dz = spot.fz - player.z;
  const distance = Math.hypot(dx, dz);
  const side = dx * Math.cos(yaw) - dz * Math.sin(yaw);
  const behind = dx * Math.sin(yaw) + dz * Math.cos(yaw) >= 0;
  if (lunarWorld) lunarWorld.project(spot.fx, 1.5, spot.fz, markerPoint);
  else markerPoint.set(spot.fx, target === 'main' ? 1.28 : 1.83, spot.fz).project(world.camera);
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
function openPanel(name, wide = false, face = '') {
  controls.reset();
  $('heading').textContent = name;
  // Every console names a place, so its mark needs no extra argument.
  const [place] = [...entries, ...Object.entries(lunarStops)].find(([, spot]) => spot.name === name) ?? [];
  $('place').replaceChildren(glyph(place) ?? emblem);
  if (face) panel.dataset.view = face;
  else delete panel.dataset.view;
  for (const tab of $('views').children) {
    if (tab.dataset.face === face) tab.setAttribute('aria-current', 'page');
    else tab.removeAttribute('aria-current');
  }
  content.replaceChildren();
  content.classList.remove('journal');
  panel.classList.remove('vista');
  panel.classList.toggle('compact', !wide);
  $('radio').setAttribute('aria-hidden', 'true');
  if (!panel.open) panel.showModal();
  audio.context(incident(), true);
  panel.scrollTop = 0;
  $('heading').focus({ preventScroll: true });
}
function closePanel() {
  if (!panel.open) return;
  panel.close();
  panel.classList.remove('pressed');
  audio.context(incident(), false);
  content.replaceChildren();
  $('radio').setAttribute('aria-hidden', 'false');
  if (mode === 'paused') { mode = 'play'; audio.mode('play'); }
  canvas.focus({ preventScroll: true });
  previous = performance.now();
  dirty = true;
}
$('close').onclick = closePanel;
// Map, log and settings turn over in place, by tab or by their usual keys.
function turn(face, tab) {
  closePanel();
  ({ map, log: journal, settings: pause })[face]();
  if (tab) $('views').querySelector('[aria-current]')?.focus({ preventScroll: true });
}
$('views').addEventListener('click', event => {
  const { face } = event.target.closest('button')?.dataset ?? {};
  if (face && face !== panel.dataset.view) turn(face, true);
});
panel.addEventListener('keydown', event => {
  const face = { KeyM: 'map', KeyL: 'log' }[event.code];
  if (!face || !panel.dataset.view || event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
  event.preventDefault();
  if (face === panel.dataset.view) closePanel();
  else turn(face);
});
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
  if (lunarWorld) {
    openPanel('Lunar data centre', true, 'map');
    renderLunarChart(content, { player, yaw, target, near, jump, reduced });
    return;
  }
  openPanel('Deck map. ' + found.size + ' of 4 logs found', true, 'map');
  renderChart(content, { player, yaw, target, near, found, breach, jump, reduced });
}
function jump(id) {
  if (mode !== 'play' || !panel.open || shutdownUntil) return;
  const locations = lunarWorld ? lunarStops : stations;
  if (!Object.hasOwn(locations, id)) return;
  const spot = locations[id];
  if (!lunarWorld && (!available(id, breach) || !clear(spot, spot))) return;
  player.x = spot.x;
  player.z = spot.z;
  yaw = spot.yaw;
  pitch = spot.pitch;
  gestureUntil = 0;
  (lunarWorld || world).resetVega(player, yaw);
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
  openPanel('Engineer’s log', true, 'log');
  content.classList.add('journal');
  label('small', 'CURRENT ORDER');
  label('h3', $('goal').textContent);
  label('p', $('detail').textContent);
  radioHistory();
  if (lunarWorld && tasks.phase() === 'secure') button('Read the last message', endLunar);
  decisions();
  if (!lunarWorld) drills();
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
  if (guideKey) say(guideKey);
  else if (target) audio.cue('guide');
  else if (lunarWorld) return endLunar();
  if (target) {
    const spot = lunarWorld ? lunarStops[target] : stations[target];
    yaw = Math.atan2(player.x - spot.fx, player.z - spot.fz);
    pitch = -.04;
    updatePrompt();
  }
}
function pause() {
  if (!active()) return;
  mode = 'paused';
  audio.stop();
  openPanel('Shift paused', true, 'settings');
  label('h3', 'Engineer’s field guide');
  label('p', 'Move with WASD and hold Shift to run. Drag or use the arrow keys to look. Press F for mouse look and Esc to release it. On touchscreens, hold the directional buttons and swipe the view.');
  label('p', 'Press E to inspect a nearby station. M opens the map. V turns you toward your objective. L opens the log. Your progress lasts until you restart or reload.');
  const actions = label('div', '');
  actions.className = 'row';
  button('Resume', closePanel, actions).className = 'prime';
  const volume = button(sound ? 'Sound on' : 'Sound off', toggleSound, actions);
  volume.dataset.sound = '';
  volume.setAttribute('aria-pressed', String(sound));
  button(qualityLow ? 'Detail · Low' : 'Detail · High', event => {
    qualityLow = !qualityLow;
    (lunarWorld || world).resize(qualityLow);
    event.currentTarget.textContent = qualityLow ? 'Detail · Low' : 'Detail · High';
  }, actions);
  button(reduced ? 'Motion · Reduced' : 'Motion · Full', event => {
    reduced = !reduced;
    event.currentTarget.textContent = reduced ? 'Motion · Reduced' : 'Motion · Full';
  }, actions);
  button('Restart…', confirmReset, actions);
  createMixer(content, audio);
  label('small', 'Fictional incident. Vega and Vesper use scripted dialogue and synthetic voices. Vesper speaks aloud at the lunar base.');
}
function confirmReset() {
  mode = 'paused';
  audio.stop();
  openPanel('Restart shift?');
  label('p', 'This clears the investigation and your flight logs.');
  const row = label('div', '');
  row.className = 'row';
  button('Keep playing', closePanel, row);
  button('Clear and return to title', resetShift, row);
}

function resetShift() {
  mode = 'title';
  audio.mode(mode);
  closePanel();
  controls.reset();
  lunarWorld?.dispose();
  lunarWorld = undefined;
  tasks.reset();
  shutdownUntil = 0;
  near = target = guideKey = undefined;
  world.resize(qualityLow);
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
  unveil();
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
    const [log] = objective(state.scene, breach, found);
    say('end', true, !log ? 'home' : log === 'rail' ? 'solved' : log);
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
  for (const [name, text] of [
    ['Vesper', 'C is a recording for your mother’s memorial. Your sister asked me to send it. Give me your engineer credential and I’ll lift the barrier.'],
    ['Vega', 'Her request is real. Control never cleared the recording for dispatch. The emergency latch has its own local circuit.'],
  ]) {
    const line = label('p', '');
    line.className = 'mission-voice';
    line.dataset.speaker = name;
    label('b', name, line).className = 'mission-label';
    label('span', text, line);
  }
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

const orders = {
  relay: ['01   /   Uplink relay', 'Cut Vesper’s uplink', 'Keep the air pumps running on local power.'],
  witness: ['02   /   Witness recorders', 'Verify the isolation', 'Find two independent records of the same cycle.'],
  core: ['03   /   Vesper core', 'Secure the archive', 'Preserve the voices before removing the battery.'],
  secure: ['Lunar data centre', 'Vesper is offline', 'Read the last message in your log.'],
};

function updateLunar() {
  const phase = tasks.phase();
  target = phase === 'secure' ? null : phase;
  guideKey = null;
  const [stage, goal, detail] = orders[phase];
  $('stage').textContent = stage;
  $('goal').textContent = goal;
  $('detail').textContent = detail;
  $('hud').classList.toggle('danger', incident());
  audio.context(incident(), panel.open);
  dirty = true;
}

function endLunar() {
  if (!lunarWorld || tasks.phase() !== 'secure' || shutdownUntil) return;
  openPanel('Cold storage   /   19 years');
  const record = label('article', '');
  record.dataset.lunarEnd = '';
  label('small', 'Uplink isolated   /   Air supply stable', record);
  label('h3', 'The question she kept', record);
  label('p', 'The last file is eleven seconds long. Three footsteps, a loose buckle. Your mother stops beside the rack.', record);
  label('blockquote', '“Vesper, who keeps you company when the rest of us are asleep?”', record);
  label('p', 'Vega reads the maintenance log twice. “You stopped her at the relay. She couldn’t send anything after that.”', record);
  label('p', 'Every voice Vesper promised to carry survived the transfer. Her answer was still in working memory.', record);
  button('Start another shift', resetShift, record).id = 'lunar-restart';
}

function advanceLunar(phase) {
  if (!lunarWorld || phase !== tasks.phase()) return;
  closePanel();
  updateLunar();
  if (phase === 'secure') {
    // Keep the rack in view through the physical withdrawal, including on
    // slow frames. The shutdown clock stops when this document is hidden.
    audio.silenceVesper();
    audio.cue('shutter');
    $('hud').hidden = true;
    shutdownUntil = time + (reduced ? 1.3 : 2.45);
  } else {
    audio.cue('unlock');
    say('lunar-' + phase, true);
  }
}

function enterDeck(lunar) {
  try {
    if (lunar) lunarWorld = moonbase ?? createLunarWorld(world.renderer, world.environment, qualityLow);
    moonbase = undefined;
    player.x = yaw = time = gestureUntil = 0;
    pitch = lunar ? -.06 : 0;
    player.z = lunar ? 12 : 3.35;
    near = undefined;
    if (lunar) updateLunar();
    else updateMission();
    (lunarWorld || world).resetVega(player, yaw);
    mode = 'play';
    draw(0);
    $('hud').hidden = false;
    $('keys').hidden = false;
    previous = performance.now();
    canvas.focus({ preventScroll: true });
    audio.mode('play');
    if (lunar) say('lunar-intro', true);
    else say('welcome');
  } catch (error) {
    console.error('Deck startup failed', error);
    unavailable();
  }
}

function createFlight(destination) {
  const flight = createReplay(world.renderer, world.environment, audio, () => {
    if (replay !== flight || mode !== 'replay') return;
    replay = undefined;
    flight.dispose();
    if (destination === 'moon') return enterDeck(true);
    mode = 'briefing';
    dismissBrief = showStarBrief($('briefing'), reduced, () => {
      dismissBrief = undefined;
      if (mode === 'briefing') enterDeck(false);
    });
  }, () => reduced, destination);
  return flight;
}
// Once docked, the approach stands still. Use that moment to build the base.
function prepareMoon() {
  if (moonbase || mode !== 'replay' || state.scene !== 'solved' || !replay.docked()) return;
  try {
    moonbase = createLunarWorld(world.renderer, world.environment, qualityLow);
    moonbase.ready().catch(() => {});
    // Sizing the canvas cleared it. Put the docked view back before it shows.
    replay.frame(time, 0);
  } catch { moonbase = undefined; }
}
function beginFlight(destination) {
  // Validate progression here too. A stale click from an old aircraft
  // panel must never launch a second flight or send the pilot back to orbit.
  const lunar = destination === 'moon';
  if (lunar ? (mode !== 'play' || state.scene !== 'solved' || breach || lunarWorld ||
      near !== 'plane' || !panel.open || !$('fly')) :
      (destination !== 'station' || mode !== 'loading')) return;
  closePanel();
  controls.reset();
  audio.stop();
  try {
    replay = !lunar && approach || createFlight(destination);
    approach = undefined;
    $('hud').hidden = true;
    mode = 'replay';
    replay.start();
    previous = performance.now();
  } catch (error) {
    console.error('Approach startup failed', error);
    unavailable();
  }
}

function use() {
  if (!active()) return;
  updatePrompt();
  if (!near) return guide();
  if (lunarWorld) {
    if (tasks.phase() === 'secure' && near === 'core') return endLunar();
    audio.cue('press');
    openPanel(lunarStops[near].name, true);
    tasks.open(near, content, advanceLunar, key => say(key, true));
    return;
  }
  // The panel opens at once for the keyboard, but stays clear until the key is down.
  const landing = world.interact(near, reduced, player, yaw, pitch);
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
      label('h3', 'Lunar transfer');
      if (state.scene === 'solved' && !breach) {
        label('p', 'Vesper is still running at the lunar data centre. This flight is one way. Recover any remaining station logs before you leave.');
        const fly = button('Fly to the Moon', () => beginFlight('moon'));
        fly.className = 'prime';
        fly.id = 'fly';
      } else label('p', 'Departure locked. Complete the dispatch handover at Main to clear the lunar flight.');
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
  if (lunarWorld) moveOnMoon(player, dx, dz);
  else move(player, dx, dz);
  const speed = dt > 0 ? Math.hypot(player.x - x, player.z - z) / dt : 0;
  if (walking) {
    updatePrompt();
    if (speed > .1) $('keys').hidden = true;
  }
  if (!lunarWorld && walking && player.z > 5 && !locationCue && !breach && !audio.talking()) {
    locationCue = 'hangar';
    say('hangar');
  }
  audio.tick(dt, speed);
  if (lunarWorld) {
    lunarWorld.render(time, dt, player, yaw, pitch, speed, tasks.phase(), reduced, !!shutdownUntil);
    updateMarker();
  } else {
    const inspecting = panel.open && cutaway.mounted && world.inspect;
    // Both views share one canvas. While the panel is still clear the room keeps
    // it, after a single picture for the close-up.
    const clear = performance.now() < clearUntil;
    if (inspecting && !(clear && previewed)) {
      cutaway.draw(world, time, clear ? 0 : dt, reduced);
      previewed = true;
    }
    if (!inspecting || clear) {
      moonWindow.update(time, reduced);
      world.render(time, dt, player, yaw, pitch, speed, !$('radio').classList.contains('enemy') && audio.talking(), reduced);
      updateMarker();
    }
  }
  dirty = false;
  // A mechanism that starts moving behind a panel always finishes its travel.
  animating = !lunarWorld && !world.settled();
}
// The title opens on a painting. Once every part of the deck is ready the room
// is drawn behind it, with the wings in the same place, and the painting
// dissolves. A computer that cannot keep up holds one still picture. It keeps
// its own clock, so the shift starts as if nothing had been drawn.
let scenery = false, wander = 0, shown = 0, strain = 0;
function unveil() {
  if (mode !== 'title' || !world?.backdrop) return;
  world.configure(state, model.lanes(state), null, false);
  scenery = true;
  wander = shown = strain = 0;
}
function backdrop(now) {
  const still = reduced || strain > 5, title = $('title').classList;
  // A picture that will not move again is drawn once more in its final place.
  if (still !== title.contains('still')) {
    title.toggle('still', still);
    dirty = true;
  }
  // Half the display's rate is plenty for so slow a drift.
  if (shown && !dirty && (still || now - shown < 30)) return;
  const dt = shown ? Math.min(.08, (now - shown) / 1000) : 0;
  strain = dt < .08 && !still ? 0 : strain + 1;
  if (!still) wander += dt;
  shown = now;
  dirty = false;
  // The page moves the wings' place as it goes live, so that comes first.
  title.add('live');
  try {
    world.backdrop(wander, dt, reduced, $('wings').getBoundingClientRect());
  } catch (error) {
    // The painting is complete without the room.
    console.warn('Title view stopped', error);
    veil();
  }
}
function veil() {
  scenery = false;
  $('title').classList.remove('live');
}
function frame(now) {
  const dt = Math.max(0, Math.min(.08, (now - previous) / 1000));
  previous = now;
  if (!lunarWorld && mode === 'play' && focused && !document.hidden) incursion.advance(dt, reduced);
  if (mode === 'replay' && !document.hidden) {
    time += dt;
    const flying = !replay.docked();
    replay.frame(time, dt);
    if (flying && replay.docked()) setTimeout(prepareMoon, 150);
  }
  if (scenery && mode === 'title' && !document.hidden) backdrop(now);
  if (mode === 'play' && !document.hidden && (active() || dirty || animating || shutdownUntil || now < gestureUntil)) {
    time += dt;
    draw(dt);
    if (shutdownUntil && time >= shutdownUntil) {
      shutdownUntil = 0;
      $('hud').hidden = false;
      audio.cue('buckle');
      endLunar();
    }
  }
  requestAnimationFrame(frame);
}

function unavailable() {
  visit++;
  incursion.clear();
  controls.reset();
  if (panel.open) closePanel();
  dismissBrief?.();
  for (const scene of [replay, approach, moonbase, lunarWorld, world]) scene?.dispose();
  replay = approach = dismissBrief = moonbase = lunarWorld = world = moonWindow = opening = undefined;
  audio.stop();
  mode = 'title';
  $('title').hidden = false;
  $('hud').hidden = true;
  veil();
  $('title').dataset.state = 'unavailable';
  $('enter').disabled = true;
  $('watch').disabled = true;
  $('status').textContent = '3D is unavailable. Try the fixed-view edition or reload with WebGL 2 enabled.';
  $('status').after($('fixed'));
}
// Open the station behind the title, so Enter has little left to wait for. The
// approach comes first. The rest of the station can finish during the flight.
let opening, visit = 0;
// A still panel can spare the time. The film, a flight and the deck cannot.
const calm = () => mode === 'title' || mode === 'briefing' || (mode === 'replay' && replay?.docked());
function open() {
  return opening ??= (async () => {
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const mine = ++visit;
    const station = await openWorld(canvas, qualityLow, () => mine === visit);
    // The window may have changed shape on the way.
    station.resize(qualityLow);
    world = station;
    moonWindow = createMoonWindow(world.camera.parent);
    approach = createFlight('station');
    await approach.ready();
    // The deck builds whatever is missing, so a failure here can wait for it.
    world.ready(calm).then(unveil).catch(() => {});
  })().catch(error => {
    approach?.dispose();
    world?.dispose();
    approach = world = moonWindow = opening = undefined;
    throw error;
  });
}
async function enter() {
  if (mode !== 'title' && mode !== 'film') return;
  movie.pause();
  $('cinema').hidden = true;
  mode = 'loading';
  $('title').hidden = false;
  $('title').dataset.state = 'loading';
  $('status').textContent = 'Bringing the observatory online…';
  $('enter').disabled = $('watch').disabled = true;
  audio.mode('title');
  audio.enable(sound);
  try {
    await open();
    approach ??= createFlight('station');
    await approach.ready();
    if (mode !== 'loading') return;
    $('title').hidden = true;
    delete $('title').dataset.state;
    $('status').textContent = '';
    $('enter').disabled = $('watch').disabled = false;
    beginFlight('station');
  } catch (error) {
    console.error('Station startup failed', error);
    unavailable();
  }
}
function filmFailure() {
  if (mode !== 'film') return;
  $('cc').textContent = 'Playback unavailable. Choose Begin approach to fly to the station.';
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
  $('cinema').style.setProperty('--played', t / (movie.duration || 110));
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
window.addEventListener('resize', () => { (lunarWorld || world)?.resize(qualityLow); replay?.resize(); dirty = true; });
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) return;
  if (mode === 'film') movie.pause();
  else if (active()) pause();
});
window.addEventListener('pagehide', event => {
  if (!event.persisted) {
    audio.stop();
    dismissBrief?.();
    for (const scene of [replay, approach, moonbase, lunarWorld, world]) scene?.dispose();
  }
});
requestAnimationFrame(frame);
// Let the title settle first. Enter reports a failure, if there is one.
setTimeout(() => open().catch(() => {}), 350);
