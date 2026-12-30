import { tr } from './locale.js';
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
import { createHud } from './hud.js';
import { compactDisplay, detailMonitor } from './detail.js';
import { approachHeading } from './approach-heading.js';
import { warmApproach } from './warm.js';
import { createPreferences, initialLowDetail, renderSettings } from './settings.js';
import { openSurvey } from './survey.js';
import { discovery, lead, latest, rack, settle, tile } from './rack.js';

const $ = id => document.getElementById(id);
const model = globalThis.SimGame;
const movie = $('movie'), canvas = $('world'), panel = $('panel'), content = $('content');
const player = { x: 0, z: 3.35 }, found = new Set(), markerPoint = new Vector3();
const entries = Object.entries(stations), emblem = $('place').firstElementChild;
let world, state = model.initial(), mode = 'title', breach = '', crossed = false;
let yaw = 0, pitch = 0, target, near, guideKey, archiveOK = null, memoryPlayed = false;
const transmissions = [];
let replay, approach, dismissBrief, moonWindow, moonbase, lunarWorld;
let shutdownUntil = 0, wasReducedAtStop = false;
const tasks = createLunarTasks();
const incident = () => lunarWorld ? tasks.phase() !== 'secure' : !!breach;
const prefs = createPreferences(__SIMURGH_DEV__ ? { storage: () => sessionStorage } : undefined);
const touchDisplay = matchMedia('(pointer:coarse)').matches;
let qualityLow = initialLowDetail(prefs.detail, touchDisplay, innerWidth, innerHeight, devicePixelRatio);
const monitor = detailMonitor();
const adaptive = touchDisplay && compactDisplay(innerWidth, innerHeight, devicePixelRatio);
let strain = 0;
const motion = matchMedia('(prefers-reduced-motion: reduce)');
// A saved Full never overrules a system that asks for less motion.
let reduced = motion.matches || prefs.motion === 'reduced', sound = prefs.sound !== false;
motion.addEventListener('change', () => {
  reduced = motion.matches || prefs.get('motion') === 'reduced';
  showMotion();
  dirty = true;
});
const cutaway = createCutaway();
const hud = createHud({ panel, reduced: () => reduced });
// Phones in either orientation read the trace from the compact pair of gates.
const small = matchMedia('(max-width: 760px), (max-height: 540px)');
small.addEventListener('change', () => {
  if (panel.open && state.scene === 'trace' && content.querySelector('.mission-console[data-scene="trace"]')) displayMission();
});
let focused = true;
let time = 0, previous = 0, dirty = false, animating = false, locationCue = '', gestureUntil = 0, clearUntil = 0, previewed = false;
$('intro').textContent = tr(intro);

let developer;
const active = () => mode === 'play' && !panel.open && !shutdownUntil &&
  (!__SIMURGH_DEV__ || !developer?.isOpen());
const controls = createControls(canvas, {
  active, use, map, guide, pause, journal, survey,
  interact() {
    updatePrompt();
    if (near) use();
  },
  mouseHint(looking) {
    $('mouse-action').textContent = tr(looking ? 'Free cursor' : 'Mouse look');
  },
  look(horizontal, vertical) {
    yaw = (yaw + horizontal) % (2 * Math.PI);
    pitch = Math.max(-1.25, Math.min(1.25, pitch + vertical));
  },
});

function label(tag, text, parent = content, ...values) {
  const el = document.createElement(tag);
  el.textContent = tr(text, ...values);
  parent.append(el);
  return el;
}
function button(text, click, parent = content) {
  const el = label('button', text, parent);
  el.type = 'button';
  el.addEventListener('click', event => {
    // A pending activation must not cross a panel change or restart.
    if (panel.open && content.contains(el)) click(event);
  });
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
    if (el.id === 'comms') el.dataset.clip = key ?? '';
    if (name) {
      label('b', name, el);
      el.appendChild(document.createElement('span')).textContent = text;
    }
  }
  $('radio').setAttribute('aria-hidden', String(panel.open));
});
const say = audio.say;
for (const [key, level] of Object.entries(prefs.levels ?? {})) audio.setLevel(key, level);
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
function showSound() {
  const label = tr(sound ? 'Sound on' : 'Sound off');
  for (const el of document.querySelectorAll('[data-sound]')) {
    (el.querySelector('span') ?? el).textContent = label;
    el.setAttribute('aria-pressed', String(sound));
  }
  $('title-sound').title = label;
}
function toggleSound() {
  sound = !sound;
  audio.enable(sound);
  prefs.set({ sound });
  showSound();
}
for (const el of document.querySelectorAll('[data-sound]')) el.onclick = toggleSound;
showSound();

// The same preference applies before launch and on deck. A temporary device
// override never replaces the pilot's saved choice.
function showDetail() {
  const button = $('title-detail');
  const state = tr('Detail') + ' · ' + tr(qualityLow ? 'Low' : 'High');
  button.querySelector('span').textContent = state;
  // The visible state doubles as the command name for speech controls.
  button.dataset.on = String(!qualityLow);
  button.setAttribute('aria-label', state);
  button.title = state;
}
function changeDetail(low) {
  qualityLow = low;
  (lunarWorld || world)?.resize(qualityLow);
  showDetail();
  dirty = true;
}
$('title-detail').onclick = () => {
  if (mode !== 'title') return;
  changeDetail(!qualityLow);
  prefs.set({ detail: qualityLow ? 'low' : 'high' });
};
$('title-detail').disabled = false;
showDetail();
function showMotion() {
  // Launch can precede the first scenery frame. Honor Reduced while loading too.
  $('title').classList.toggle('steady', reduced || strain > 5);
  const toggle = $('title-motion');
  const label = tr('Motion');
  const state = label + ' · ' + tr(reduced ? 'Reduced' : 'Full');
  toggle.querySelector('span').textContent = state;
  toggle.setAttribute('aria-label', label);
  toggle.setAttribute('aria-pressed', String(!reduced));
  toggle.title = motion.matches ? tr('Reduced motion is on in your device settings.') : state;
  toggle.disabled = motion.matches;
}
function toggleMotion() {
  if (motion.matches) return;
  reduced = !reduced;
  prefs.set({ motion: reduced ? 'reduced' : 'full' });
  showMotion();
  dirty = true;
}
$('title-motion').onclick = toggleMotion;
showMotion();

function updateMission() {
  const transfer = state.scene === 'solved' && !breach;
  const [id, , , key] = objective(state.scene, breach, found);
  const [stage, goal, detail] = transfer
    ? ['08   /   Aircraft', tr('Fly to the Moon'), tr('The handover cleared your ship. Find Vesper at the lunar data centre.')]
    : briefing(state, breach, id, found);
  target = transfer ? 'plane' : id;
  guideKey = transfer ? (found.has('plane') ? null : 'plane') : key;
  audio.context(incident(), panel.open);
  $('hud').classList.toggle('danger', !!breach);
  hud.station(state, breach, found, target, stage);
  $('goal').textContent = goal;
  $('detail').textContent = detail;
  $('journal').classList.toggle('has-logs', found.size > 0);
  $('journal').setAttribute('aria-label', tr('Log · {0} of 4 found', found.size));
  setLock('port', !!breach);
  setLock('starboard', !!breach);
  world.configure(state, model.lanes(state), target, !!breach);
  dirty = true;
  updatePrompt();
  $('use').querySelector('span').textContent = interaction(near, target, breach);
}
// A pilot who has not moved is still near the same console.
const stood = new Float64Array(3).fill(NaN);
let stoodBehind;
function updatePrompt() {
  if (near !== undefined && stood[0] === player.x && stood[1] === player.z && stood[2] === yaw &&
      stoodBehind === breach) return;
  stood[0] = player.x;
  stood[1] = player.z;
  stood[2] = yaw;
  stoodBehind = breach;
  let current = null, score = -Infinity;
  if (lunarWorld) current = nearOnMoon(player, yaw);
  else for (let i = 0; i < entries.length; i++) {
    const id = entries[i][0], spot = entries[i][1];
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
  if (near === current) return;
  near = current;
  // The map returns focus to the canvas. Describe the new location and action there.
  if (near) {
    $('near-name').textContent = lunarWorld ? '' : tr(stations[near].name);
    canvas.setAttribute('aria-describedby', lunarWorld ? 'use' : 'near-name use');
  } else {
    canvas.removeAttribute('aria-describedby');
  }
  if (!lunarWorld && near && near === target && mode === 'play') audio.arrive(guideKey);
  $('use').hidden = !near;
  $('hud').classList.toggle('in-reach', !!near);
  $('use').querySelector('span').textContent = !near ? '' :
    lunarWorld ? tr(lunarStops[near].name) : interaction(near, target, breach);
}
function updateMarker() {
  if (!hud.sight(player.x, player.z, yaw, pitch) || !target) return;
  const { fx, fz } = (lunarWorld ? lunarStops : stations)[target];
  if (lunarWorld) lunarWorld.project(fx, 1.5, fz, markerPoint);
  else markerPoint.set(fx, target === 'main' ? 1.28 : 1.83, fz).project(world.camera);
  // The projection mirrors a point behind the pilot, so ask the deck instead.
  const behind = (fx - player.x) * Math.sin(yaw) + (fz - player.z) * Math.cos(yaw) >= 0;
  hud.point(markerPoint.x, markerPoint.y, behind || target === near);
}
function openPanel(name, wide = false, face = '', ...values) {
  controls.reset();
  $('heading').textContent = tr(name, ...values);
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
  // Map, log and settings replace the visible heading with navigation.
  ($('views').querySelector('[aria-current]') ?? $('heading')).focus({ preventScroll: true });
}
function closePanel() {
  if (!panel.open) return;
  lens?.dispose();
  lens = undefined;
  panel.close();
  panel.classList.remove('pressed');
  audio.context(incident(), false);
  content.replaceChildren();
  cutaway.clear();
  $('radio').setAttribute('aria-hidden', 'false');
  if (mode === 'paused') { mode = 'play'; audio.mode('play'); }
  canvas.focus({ preventScroll: true });
  // A tab switch, launch or shutdown can close the panel on its way to
  // another screen. Only resume capture if the action ends back on foot.
  queueMicrotask(controls.resume);
  previous = performance.now();
  dirty = true;
}
$('close').onclick = closePanel;
// Map, log and settings turn over in place, by tab or by their usual keys.
function turn(face) {
  closePanel();
  ({ map, log: journal, settings: pause })[face]();
}
$('views').addEventListener('click', event => {
  const { face } = event.target.closest('button')?.dataset ?? {};
  if (face && face !== panel.dataset.view) turn(face);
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

// An opening dialog can transfer focus while a key is held. Activate only once.
for (const section of [$('title'), $('cinema'), panel]) {
  section.addEventListener('keydown', event => {
    if (event.repeat && (event.key === 'Enter' || event.key === ' ') && event.target.closest('button')) {
      event.preventDefault();
    }
  });
}

function map() {
  if (!active()) return;
  if (lunarWorld) {
    openPanel('Lunar data centre', true, 'map');
    renderLunarChart(content, { player, yaw, target, near, jump, reduced });
    return;
  }
  openPanel('Deck map. {0} of 4 logs found', true, 'map', found.size);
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
function showMemory(play = false, parent = content) {
  const sheet = label('article', '', parent);
  sheet.className = 'page memory';
  label('h3', epilogue.title, sheet);
  label('p', epilogue.body, sheet);
  button('Play the window recording', audio.memory, sheet);
  if (play && !memoryPlayed) {
    memoryPlayed = true;
    audio.memory();
  }
}

function historyEntry({ name, text, key }) {
  const item = document.createElement('li');
  label('b', name, item);
  item.appendChild(document.createElement('p')).textContent = text;
  const replayLine = button('Replay', () => {
    replaying = true;
    try {
      say(key, name === 'Vesper', '', true);
      item.setAttribute('aria-current', 'true');
    } finally { replaying = false; }
  }, item);
  replayLine.dataset.speaker = name;
  replayLine.setAttribute('aria-label', tr('Replay {0} · {1}', name, text));
  return item;
}
function radioHistory(parent = content) {
  const log = label('details', '', parent);
  log.id = 'transmissions';
  // A phone keeps the recordings in view and opens the radio on request.
  log.open = !small.matches;
  const header = label('summary', 'Radio history', log);
  label('span', String(transmissions.length), header);
  const list = label('ol', '', log);
  for (const line of transmissions) list.prepend(historyEntry(line));
  settle(list);
}
function drills(parent = content) {
  button('Receiver drills', () => practice.visit(state.scene === 'solved'), parent).dataset.drills = '';
}
function appendDecisions(record, entries) {
  // While this panel is open the only new topic can be the aftermath.
  const displayed = record.querySelectorAll('p').length;
  for (const entry of entries.slice(displayed)) {
    const row = label('p', '', record);
    label('strong', entry.title + ' ', row);
    row.append(tr(entry.body));
  }
  record.querySelector('summary span').textContent = String(entries.length);
}
function decisions(parent = content) {
  const { entries } = shift.summary();
  if (!entries.length) return;
  const record = label('details', '', parent);
  record.dataset.shift = '';
  label('span', '', label('summary', 'Decisions this shift', record));
  appendDecisions(record, entries);
}
function journal() {
  if (!active()) return;
  openPanel('Engineer’s log', true, 'log');
  const screen = label('div', '');
  screen.className = 'folio log';
  const { words, actions } = lead(screen, {
    place: target, title: $('goal').textContent, detail: $('detail').textContent,
  });
  const { guidance } = shift.summary();
  if (guidance) label('p', guidance, words).className = 'hint';
  if (breach === 'recorder' || breach === 'rover') {
    label('p', 'One door? That key opens every gate.', words).className = 'hint';
  }
  const last = lunarWorld && tasks.phase() === 'secure';
  if (last) button('Read the last message', endLunar, actions).className = 'prime';
  const chart = button('Open deck map', () => { closePanel(); map(); }, actions);
  if (!last) chart.className = 'prime';

  const board = label('div', '', screen);
  board.className = 'board';
  const complete = found.size === 4 && state.scene === 'solved';
  const shelf = rack(board, {
    found, breach, away: !!lunarWorld, still: reduced, open: complete ? null : latest(found),
    find(id) {
      closePanel();
      map();
      const destination = content.querySelector(`[data-jump="${id}"]`);
      destination?.focus();
      if (id === 'rail' && !breach && !found.has(id) && destination && !destination.disabled) say('rail');
    },
  });
  if (complete) showMemory(false, shelf);
  const ledger = label('div', '', board);
  ledger.className = 'ledger';
  radioHistory(ledger);
  decisions(ledger);
  if (!lunarWorld) {
    const practiceRow = label('div', '', ledger);
    practiceRow.className = 'practice';
    drills(practiceRow);
    label('span', 'Try a dispatch and check what the crew receives.', practiceRow);
  }
}
function guide() {
  if (!active()) return;
  if (guideKey) say(guideKey);
  else if (target) audio.cue('guide');
  else if (lunarWorld) return endLunar();
  if (target) {
    const spot = lunarWorld ? lunarStops[target] : stations[target];
    yaw = approachHeading(player, spot);
    pitch = -.04;
    updatePrompt();
  }
}
let lens;
function survey() {
  if (!active() && !(mode === 'paused' && panel.open && panel.dataset.view === 'settings')) return;
  mode = 'paused';
  audio.stop();
  openPanel('Survey lens', true, 'survey');
  // M and P can arrive between frames. Finish placing the pilot at the
  // destination before taking the still, without advancing the simulation.
  draw(0);
  lens = openSurvey({
    panel, content, canvas, yaw, pitch, draw: (lunarWorld || world).survey,
    name: lunarWorld ? 'Simurgh-Moon' : 'Simurgh-Observatory',
    changed: () => { dirty = true; }, close: closePanel,
  });
}
function pause() {
  if (!active()) return;
  mode = 'paused';
  audio.stop();
  openPanel('Shift paused', true, 'settings');
  renderSettings(content, {
    prefs, audio, resume: closePanel, restart: confirmReset, survey,
    sound: { on: () => sound, toggle: toggleSound },
    detail: {
      low: () => qualityLow,
      toggle() { changeDetail(!qualityLow); },
    },
    motion: {
      requested: () => prefs.get('motion') === 'reduced',
      toggle: toggleMotion,
    },
    room: { canvas, draw: () => draw(0), arrange: hud.arrange },
  });
}
function confirmReset() {
  mode = 'paused';
  audio.stop();
  openPanel('Restart shift?');
  const screen = label('div', '');
  screen.className = 'restart';
  const held = label('div', '', screen);
  held.className = 'held';
  for (const id of Object.keys(logs)) held.append(tile(id, found.has(id)));
  label('p', 'This clears the investigation and your flight logs.', screen);
  label('p', 'Your settings stay as they are.', screen);
  const row = label('div', '', screen);
  row.className = 'row';
  button('Keep playing', closePanel, row).className = 'prime';
  button('Clear and return to title', resetShift, row).className = 'clears';
}

function resetShift() {
  mode = 'title';
  canvas.inert = true;
  audio.mode(mode);
  closePanel();
  controls.reset();
  lunarWorld?.dispose();
  lunarWorld = undefined;
  tasks.reset();
  shutdownUntil = 0;
  near = target = guideKey = undefined;
  canvas.removeAttribute('aria-describedby');
  world.resize(qualityLow);
  transmissions.length = 0;
  memoryPlayed = false;
  circuit.reset();
  shift.reset();
  practice.reset();
  incursion.clear();
  state = model.initial();
  world.snapMood();
  breach = locationCue = '';
  crossed = false;
  found.clear();
  $('hud').hidden = true;
  $('title').hidden = false;
  $('enter').focus();
  unveil();
}
function displayMission() {
  const gate = state.scene === 'gate' || state.scene === 'trace';
  renderMission(content, state, dispatch, archiveOK, gate ? cutaway : null, { compact: small.matches, reduced });
  if (state.scene === 'trace') cutaway.describe(model.lanes(state), spentSlots(state));
  else cutaway.clear();
  // Both consequences play out in the window, so their results move to the lower edge.
  panel.classList.toggle('vista', state.scene === 'solved' || (state.scene === 'outcome' && state.policy === 'IGNORE'));
  dirty = true;
  const connect = content.querySelector('[data-action="ARCHIVE"]');
  if (connect && !archiveOK) {
    connect.disabled = true;
    const notice = archiveOK === null ? tr('Archive') + ' · ' + tr('Pending')
      : 'The saved archive could not be verified. Open the complete download locally or use HTTPS.';
    label('p', notice).setAttribute('role', 'status');
  }
}
function archiveFinished(result) {
  archiveOK = result === true;
  if (panel.open && content.querySelector('[data-action="ARCHIVE"]')) displayMission();
}
Promise.resolve(globalThis.SimArchive?.ready).then(archiveFinished, () => archiveFinished(false));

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
      if (breach === 'rail') say('trade', true, 'intercom');
      else say('lock', true, ['one-door', 'blocked']);
    } else say(guideKey);
    return;
  }
  displayMission();
  const samePanel = state.scene === prior.scene;
  if (!samePanel) {
    panel.scrollTop = 0;
    // A keyboard pilot on a short screen still sees where the focus went.
    content.querySelector(':focus-visible')?.scrollIntoView({ block: 'nearest' });
  }
  if (state.scene === 'proof' && state.feedback) {
    content.querySelector('[role=alert]')?.scrollIntoView({ block: 'nearest' });
    say(state.pick === 'BRIGHT' ? 'compare' : 'hint');
  } else if (state.scene === 'trace' && !samePanel) say('trace');
  else if (state.scene === 'outcome') say(action === 'IGNORE' ? 'escaped' : 'halt', true, 'failed');
  else if (state.scene === 'solved') {
    // Keep the window invitation only while its recording is still there.
    const [log] = objective(state.scene, breach, found);
    say('end', true, log || 'home');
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
    status.textContent = tr('Vega stopped the handover. Your key also authorizes every other dispatch. Can we open the door without sharing it?');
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
  hud.moon(target, stage);
  $('goal').textContent = tr(goal);
  $('detail').textContent = tr(detail);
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
  label('p', 'Vega reads the maintenance log twice. “You stopped her at the relay. After that, nothing got back to the station.”', record);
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
    wasReducedAtStop = reduced;
    shutdownUntil = time + (reduced ? 1.3 : 2.45);
  } else {
    audio.cue('unlock');
    say('lunar-' + phase, true);
  }
}

function enterDeck(lunar, start) {
  try {
    if (lunar) lunarWorld = moonbase ?? createLunarWorld(world.renderer, world.environment, qualityLow, world.lendGloves);
    else world.cancelPreparation(); // The deck draws on demand from here.
    moonbase = undefined;
    player.x = yaw = time = gestureUntil = 0;
    // Rest the reticle between the iris and the battery station's name.
    pitch = lunar ? .056 : 0;
    player.z = lunar ? 12 : 3.35;
    if (__SIMURGH_DEV__ && start?.spot) {
      const place = (lunar ? lunarStops : stations)[start.spot];
      player.x = place.x;
      player.z = place.z;
      yaw = place.yaw;
      pitch = place.pitch;
      if (player.z > 5) locationCue = 'hangar';
    }
    near = undefined;
    canvas.removeAttribute('aria-describedby');
    if (lunar) updateLunar();
    else updateMission();
    (lunarWorld || world).resetVega(player, yaw);
    mode = 'play';
    draw(0);
    $('hud').hidden = false;
    $('keys').hidden = false;
    previous = performance.now();
    canvas.inert = false;
    canvas.focus({ preventScroll: true });
    if (!__SIMURGH_DEV__ || !start?.open) controls.resume();
    audio.mode('play');
    if (__SIMURGH_DEV__ && start?.spot) return;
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
    startBriefing();
  }, () => reduced, destination, qualityLow, controls.usingKeyboard);
  return flight;
}
function startBriefing() {
  mode = 'briefing';
  dismissBrief = showStarBrief($('briefing'), motion, () => reduced, () => {
    dismissBrief = undefined;
    if (mode === 'briefing') enterDeck(false);
  }, canvas);
}
// Once docked, the approach stands still. Use that moment to build the base.
function prepareMoon() {
  if (moonbase || mode !== 'replay' || state.scene !== 'solved' || !replay.docked()) return;
  try {
    moonbase = createLunarWorld(world.renderer, world.environment, qualityLow, world.lendGloves);
    moonbase.ready().catch(() => {});
    // Sizing the canvas cleared it. Put the docked view back before it shows.
    replay.frame(time, 0);
  } catch {
    // A failed dock redraw can leave an allocated base owning the shared
    // renderer's shadow settings. Release it before retrying on entry.
    moonbase?.dispose();
    moonbase = undefined;
  }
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
  canvas.inert = true;
  audio.stop();
  try {
    if (lunar) world.standby();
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
    discovery(content, { id, found, still: reduced });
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
    if (target) label('small', 'Next stop  /  {0}', content, tr(stations[target].name));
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
    if (speed > .1 && !$('keys').hidden) $('keys').hidden = true;
  }
  if (!lunarWorld && walking && player.z > 5 && !locationCue && !breach && !audio.talking()) {
    locationCue = 'hangar';
    say('hangar');
  }
  audio.tick(dt, speed);
  if (lunarWorld) {
    const still = reduced || (!!shutdownUntil && wasReducedAtStop);
    lunarWorld.render(time, dt, player, yaw, pitch, speed, tasks.phase(), still, !!shutdownUntil);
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
let scenery = false, wander = 0, shown = 0;
function unveil() {
  if (mode !== 'title' || !world?.backdrop) return;
  world.configure(state, model.lanes(state), null, false);
  scenery = true;
  wander = shown = strain = 0;
}
function backdrop(now) {
  const still = reduced || strain > 5, title = $('title').classList;
  // A picture that will not move again is drawn once more in its final place.
  if (still !== title.contains('steady')) {
    title.toggle('steady', still);
    dirty = true;
  }
  // Half the display's rate is plenty for so slow a drift.
  if (shown && !dirty && (still || now - shown < 30)) return;
  const dt = shown ? Math.min(.08, (now - shown) / 1000) : 0;
  // Still frames are intentionally sparse and tell us nothing about GPU load.
  if (!still) strain = dt < .08 ? 0 : strain + 1;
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
function updateFrame(now) {
  if (__SIMURGH_DEV__ && developer?.isOpen()) return;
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
  if (mode === 'paused' && lens && dirty && !document.hidden) {
    lens.render();
    dirty = false;
  }
  // The mixer pauses on blur, even when the page is still visible. Keep the
  // final cue and the blackout together until the pilot comes back.
  if (shutdownUntil && !focused) return;
  // Never persist a performance fallback or override a deliberate choice.
  if (adaptive && !qualityLow && !prefs.get('detail')) {
    const playing = focused && !document.hidden && active();
    if (monitor(playing ? now : null)) changeDetail(true);
  }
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
}
function frame(now) {
  if (mode === 'unavailable') return;
  try {
    if (__SIMURGH_DEV__ && developer?.measuring() && world) {
      // A frame can contain several passes. Count the whole picture instead
      // of reporting only the final fullscreen colour correction.
      const info = world.renderer.info;
      const { autoReset } = info;
      const before = info.render.frame;
      info.autoReset = false;
      info.reset();
      try { updateFrame(now); } finally { info.autoReset = autoReset; }
      developer.tick(now, info.render.frame !== before);
    } else {
      updateFrame(now);
      if (__SIMURGH_DEV__) developer?.tick(now, false);
    }
    requestAnimationFrame(frame);
  } catch (error) {
    // A render failure between scenes must not strand the player in a
    // frozen cockpit with the fallback link still behind it.
    console.error('Game display stopped', error);
    unavailable();
  }
}

function unavailable() {
  if (mode === 'unavailable') return;
  mode = 'unavailable';
  visit++;
  // The renderer can be lost while the optional film covers the title.
  // Its late ended event must not start a new flight behind the fallback.
  movie.pause();
  $('cinema').hidden = true;
  incursion.clear();
  controls.reset();
  if (panel.open) closePanel();
  dismissBrief?.();
  canvas.inert = true;
  // GPU resources can already be gone. Keep releasing the other scenes
  // and make the fixed-view link available even if one disposer fails.
  for (const scene of new Set([replay, approach, moonbase, lunarWorld, world])) {
    try { scene?.dispose(); }
    catch (error) { console.warn('Scene cleanup failed after display loss', error); }
  }
  replay = approach = dismissBrief = moonbase = lunarWorld = world = moonWindow = opening = undefined;
  audio.stop();
  $('title').hidden = false;
  $('hud').hidden = true;
  veil();
  $('title').dataset.state = 'unavailable';
  $('enter').disabled = true;
  $('watch').disabled = true;
  $('status').textContent = tr('3D is unavailable. Fixed view starts a new case without flights or the Moon. For 3D, enable WebGL 2 and reload.');
  $('status').after($('fixed'));
  $('fixed').focus({ preventScroll: true });
}
// Open the station behind the title, so Enter has little left to wait for. The
// approach comes first. The rest of the station can finish during the flight.
let opening, visit = 0;
// A still panel can spare the time. The film, a flight and the deck cannot.
const calm = () => mode === 'title' || mode === 'briefing' || (mode === 'replay' && replay?.docked());
function open() {
  return opening ??= (async () => {
    const mine = ++visit;
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    if (mine !== visit) return;
    const station = await openWorld(canvas, qualityLow, () => mine === visit);
    if (mine !== visit) return station.dispose();
    // Take ownership before resize so a failed allocation still reaches dispose.
    world = station;
    station.resize(qualityLow);
    moonWindow = createMoonWindow(world.camera.parent);
    approach = createFlight('station');
    await warmApproach(approach, station.renderer);
    if (mine !== visit) return;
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
  $('status').textContent = tr('Bringing the observatory online…');
  $('enter').disabled = $('watch').disabled = true;
  audio.mode('title');
  audio.enable(sound);
  try {
    await open();
    if (mode !== 'loading') return;
    if (!approach) {
      approach = createFlight('station');
      await warmApproach(approach, world.renderer);
    }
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
// The decoder can deliver a final timeupdate after failing. Keep the way
// into the cockpit visible until a retry actually starts playing.
let filmFailed = false;
function filmFailure() {
  if (mode !== 'film') return;
  filmFailed = true;
  movie.pause();
  $('hold').textContent = tr('Resume');
  $('film-line').textContent = '';
  $('film-error').textContent = tr('Playback unavailable. Choose Begin approach to fly to the station.');
}
let filmPlayAttempt = 0;
function playMovie() {
  const attempt = ++filmPlayAttempt;
  try {
    if (movie.error) movie.load();
    movie.play()?.catch(error => {
      // A delayed rejection from before Pause must not stop the new playback.
      if (attempt !== filmPlayAttempt) return;
      if (error.name === 'AbortError' && movie.paused) return;
      filmFailure();
    });
  }
  catch { filmFailure(); }
}
$('watch').onclick = () => {
  if (mode !== 'title') return;
  mode = 'film';
  filmFailed = false;
  $('title').hidden = true;
  $('cinema').hidden = false;
  $('film-line').textContent = $('film-error').textContent = '';
  $('hold').focus();
  audio.mode('film');
  audio.enable(sound);
  try { movie.currentTime = 0; } catch { /* Playback can begin before seeking is available. */ }
  playMovie();
};
$('hold').onclick = () => filmFailed || movie.paused ? playMovie() : movie.pause();
movie.onplay = () => { $('hold').textContent = tr('Pause'); };
movie.onpause = () => { $('hold').textContent = tr('Resume'); };
function updateCaptions() {
  if (mode !== 'film' || filmFailed) return;
  const t = movie.currentTime;
  $('cinema').style.setProperty('--played', t / (movie.duration || 110));
  $('film-line').textContent = tr(captions.find(([start, end]) => t >= start && t < end)?.[2] ?? '');
}
movie.ontimeupdate = updateCaptions;
movie.onplaying = () => {
  if (mode !== 'film' || movie.paused || movie.error) return;
  filmFailed = false;
  $('film-error').textContent = '';
  updateCaptions();
};
movie.onerror = filmFailure;
movie.onended = enter;
$('skip').onclick = $('enter').onclick = enter;
$('guide').onclick = guide;
$('use').onclick = use;
$('map').onclick = map;
$('journal').onclick = journal;
$('pause').onclick = pause;
// Deferred bundles can arrive after the first paint over HTTPS. Only expose
// actions when they work, without stealing focus from the language picker.
$('status').textContent = '';
$('enter').disabled = $('watch').disabled = false;
document.querySelector('#title [data-sound]').disabled = false;
if (document.activeElement === document.body) $('enter').focus({ preventScroll: true });
canvas.addEventListener('webglcontextlost', unavailable);
// A visible window can lose focus without a visibilitychange event. Keep
// the attack on hold alongside the radio, also when the result panel is open.
window.addEventListener('blur', () => {
  focused = false;
  if (mode === 'film') movie.pause();
});
window.addEventListener('focus', () => { focused = true; previous = performance.now(); });
window.addEventListener('resize', () => {
  monitor(null);
  // A docked pilot can rotate the screen after the lunar camera is prepared.
  (lunarWorld || moonbase || world)?.resize(qualityLow);
  replay?.resize();
  dirty = true;
});
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && lens) dirty = true;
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
// Only dev.html links this module. esbuild removes the entire branch from
// the player entry, including the checkpoint recipes and keyboard handlers.
if (__SIMURGH_DEV__) {
  import('./developer.js').then(({ createDeveloper, prepareCheckpoint }) => {
    async function start(id, nearby) {
      if (mode === 'unavailable') throw new Error('Reload to retry the 3D renderer.');
      // Do not replace the current run until the recorded fields are verified.
      if (!['title', 'film', 'station-flight', 'briefing', 'station', 'main', 'pair', 'queue'].includes(id)) {
        if (await globalThis.SimArchive?.ready !== true) throw new Error('The receiver archive could not be verified.');
        archiveOK = true;
      }
      // A flight owns the controls in #replay. Release it before constructing
      // another one, and invalidate any pending prewarm of the Moon.
      movie.pause();
      $('cinema').hidden = true;
      dismissBrief?.();
      dismissBrief = undefined;
      replay?.dispose();
      replay = undefined;
      moonbase?.dispose();
      moonbase = undefined;
      audio.flight(null);
      audio.stop();
      if (world) resetShift();
      else {
        mode = 'title';
        $('title').hidden = false;
      }
      if (id === 'title') return $('enter').focus();
      if (id === 'film') return $('watch').click();
      if (id === 'station-flight') return enter();

      mode = 'loading';
      $('title').dataset.state = 'loading';
      $('status').textContent = tr('Bringing the observatory online…');
      $('enter').disabled = $('watch').disabled = true;
      audio.enable(sound);
      try {
        await open();
      } catch (error) {
        unavailable();
        throw error;
      }
      if (mode !== 'loading') return;
      approach?.dispose();
      approach = undefined;
      $('title').hidden = true;
      delete $('title').dataset.state;
      $('status').textContent = '';
      $('enter').disabled = $('watch').disabled = false;
      if (id === 'briefing') return startBriefing();

      const point = prepareCheckpoint(id, { model, shift, circuit });
      state = point.state;
      crossed = point.crossed;
      breach = point.breach;
      for (const item of point.logs) found.add(item);
      if (point.moon) {
        world.standby();
        tasks.reset(point.lunarActions);
        $('journal').classList.toggle('has-logs', found.size > 0);
        $('journal').setAttribute('aria-label', tr('Log · {0} of 4 found', found.size));
      } else world.snapMood();
      if (nearby && point.open && !point.action && id !== 'moon-flight') point.open = false;
      enterDeck(point.moon, point);
      if (mode !== 'play') return;
      // Use the real console handlers to play dialogue and consequences.
      if (point.open) use();
      if (point.action) dispatch(point.action);
      if (id === 'drills') practice.visit(true);
      if (id === 'logs') journal();
      if (id === 'moon-flight') beginFlight('moon');
      if (id === 'ending') {
        audio.silenceVesper();
        endLunar();
      }
    }

    developer = createDeveloper({
      start,
      suspend() {
        controls.reset();
        if (mode === 'film') movie.pause();
        if (mode === 'replay') replay.pause();
      },
      resume() {
        previous = performance.now();
        dirty = true;
        if (active()) controls.resume();
      },
      inspect() {
        const stats = world?.renderer.info.render;
        return {
          mode, phase: mode === 'replay' ? $('replay').dataset.phase :
            lunarWorld ? tasks.phase() : breach || state.scene,
          area: lunarWorld ? 'Moon' : 'Station', logs: found.size, target, near,
          x: player.x, z: player.z, qualityLow,
          calls: stats?.calls, triangles: stats?.triangles,
        };
      },
    });
  }).catch(error => console.error('Developer controls failed', error));
}
requestAnimationFrame(frame);
// Let the title settle first. Enter reports a failure, if there is one.
setTimeout(() => {
  if (mode !== 'unavailable') open().catch(() => {});
}, 350);
