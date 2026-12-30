import { compactDisplay } from './detail.js';
import { createMixer, channels } from './mixer.js';
import { lead, part } from './rack.js';
import { tr } from './locale.js';

// What the pilot prefers, kept on this computer only. It never holds a word
// about the shift itself: no progress, no answers, no recordings, no time.
const place = 'simurgh.last-slot.settings';
export const scales = Object.freeze([1, 1.15, 1.3, 1.5]);
// The parts of the display that may leave. The goal, the reticle, the use prompt
// and the radio always stay, so no choice here can leave a pilot lost.
export const parts = Object.freeze({
  bearing: 'Direction strip',
  slot: 'Slot counter',
  slab: 'Event plates',
  detail: 'Objective detail',
  keys: 'Key hints',
});

const own = (table, key) => Object.hasOwn(table, key);

// A phone in landscape and a split-screen tablet can both report a wide window.
// Use the available viewport once at startup, leaving the stored preference alone.
export function initialLowDetail(detail, coarse, width, height, density) {
  if (detail === 'low' || detail === 'high') return detail === 'low';
  if (coarse !== true || compactDisplay(width, height, density)) return false;
  return !Number.isFinite(width) || !Number.isFinite(height) || Math.min(width, height) < 900;
}

// Storage can hold anything: an older version, another page, a hand edit.
export function clean(saved) {
  const kept = {};
  if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return kept;
  if (own(saved, 'scale') && scales.includes(saved.scale)) kept.scale = saved.scale;
  if (own(saved, 'backing') && ['soft', 'strong'].includes(saved.backing)) kept.backing = saved.backing;
  if (own(saved, 'hide') && Array.isArray(saved.hide)) kept.hide = Object.keys(parts).filter(key => saved.hide.includes(key));
  if (own(saved, 'detail') && ['high', 'low'].includes(saved.detail)) kept.detail = saved.detail;
  if (own(saved, 'motion') && ['full', 'reduced'].includes(saved.motion)) kept.motion = saved.motion;
  if (own(saved, 'sound') && typeof saved.sound === 'boolean') kept.sound = saved.sound;
  if (own(saved, 'levels') && saved.levels && typeof saved.levels === 'object') {
    const levels = Object.entries(saved.levels).filter(([key, level]) =>
      own(channels, key) && Number.isFinite(level) && level >= 0 && level <= 1);
    if (levels.length) kept.levels = Object.fromEntries(levels);
  }
  return kept;
}

function savedChoices(store) {
  // A malformed record can be replaced. A blocked read must also stop the
  // write, since another tab may have saved choices we cannot see yet.
  const text = store.getItem(place);
  if (!text || text.length >= 2000) return {};
  try { return clean(JSON.parse(text)); } catch { return {}; }
}
export function recall(storage) {
  try { return savedChoices(storage()); } catch { return {}; }
}
function updateChoices(storage, edit) {
  try {
    const store = storage();
    const saved = savedChoices(store);
    store.setItem(place, JSON.stringify({ ...saved, ...clean(edit(saved)) }));
    return true;
  } catch { return false; }
}
export function keep(storage, prefs) {
  return updateChoices(storage, () => prefs);
}

// The whole contract with the stylesheets: one size, one backing, one list. The
// defaults leave no attribute behind.
export function dress(root, { scale = 1, backing = 'soft', hide = [] }) {
  root.style.setProperty('--scale', String(scale));
  for (const [key, value] of [['backing', backing === 'strong' && backing], ['hide', hide.join(' ')]]) {
    if (value) root.dataset[key] = value;
    else delete root.dataset[key];
  }
}

export function createPreferences({
  root = document.documentElement,
  storage = () => globalThis.localStorage,
  contrast = globalThis.matchMedia?.('(prefers-contrast: more)').matches,
} = {}) {
  // Saving sound or size must not turn a device contrast default into a permanent override.
  let baseline = recall(storage);
  const prefs = { scale: 1, backing: contrast ? 'strong' : 'soft', hide: [], ...baseline };
  let pending = {};
  dress(root, prefs);
  return {
    ...prefs,
    get: key => prefs[key],
    set(change) {
      // Merge only unsaved edits into the latest record. Applying another
      // tab's whole record here could resize the game in mid-shift.
      const edits = clean(change);
      Object.assign(prefs, edits);
      dress(root, prefs);
      Object.assign(pending, edits);
      const saved = updateChoices(storage, latest => {
        // Another tab may have edited the same setting while writes failed.
        // Only an explicit new action here can take precedence over that edit.
        for (const key of Object.keys(pending)) {
          if (!own(edits, key) && JSON.stringify(latest[key]) !== JSON.stringify(baseline[key])) {
            delete pending[key];
          }
        }
        baseline = latest;
        return pending;
      });
      if (saved) {
        baseline = { ...baseline, ...pending };
        pending = {};
      }
    },
  };
}

let serial = 0;
function option(parent, name) {
  const row = part('div', 'opt', '', parent), id = 'opt-' + ++serial;
  part('strong', '', tr(name), row).id = id;
  return { row, id };
}
function group(parent, name) {
  const set = part('section', 'set', '', parent), id = 'set-' + ++serial;
  const top = part('div', 'set-top', '', set);
  part('h4', '', tr(name), top).id = id;
  set.setAttribute('aria-labelledby', id);
  return { set, top };
}
function press(parent, name, act, text = '') {
  const el = part('button', name, text && tr(text), parent);
  el.type = 'button';
  el.addEventListener('click', act);
  return el;
}

// A lever with two ends. Its words say the state, its knob repeats it by position.
function lever(parent, name, said, words, high, flip) {
  const el = press(parent, 'lever', () => { flip(); show(); });
  // The full name reads “Motion · Full”. The words beside it already say “Motion”.
  const prefix = tr(name) + ' · ';
  if (said) part('span', 'said', prefix, el);
  const state = part('span', '', '', el);
  function show() {
    el.dataset.on = String(high());
    state.textContent = (said ? '' : prefix) + tr(words[high() ? 0 : 1]);
  }
  show();
  return el;
}
function explain(parent, text, el) {
  const note = part('p', 'note', tr(text), parent);
  note.id = 'note-' + ++serial;
  el.setAttribute('aria-describedby', note.id);
}
// The whole row is the switch, so it stays easy to hit in a compact list.
function toggle(parent, name, on, flip) {
  const el = press(parent, 'lever', () => { flip(); show(); }), title = part('span', '', tr(name), el);
  const state = part('span', 'state', '', el);
  title.id = 'opt-' + ++serial;
  el.setAttribute('role', 'switch');
  el.setAttribute('aria-labelledby', title.id);
  function show() {
    el.dataset.on = String(on());
    el.setAttribute('aria-checked', String(on()));
    state.textContent = tr(on() ? 'On' : 'Off');
  }
  show();
  return el;
}

const keys = [
  [['Shift'], 'Hold to run'],
  [['F'], 'Switch between mouse look and a free cursor'],
  [['E'], 'Use a station. With mouse capture, you can also click.'],
  [['V'], 'Turn to your objective'],
  [['M'], 'Open or close the map'],
  [['L'], 'Open or close the log'],
  [['P'], 'Open or close the survey lens on foot'],
  [['Esc'], 'Pause, or close a screen'],
  [['←', '→'], 'Step through the gate records'],
];
const arrows = { '↑': 'Up arrow', '←': 'Left arrow', '↓': 'Down arrow', '→': 'Right arrow' };
function caps(parent, names) {
  for (const name of names) {
    const cap = part('kbd', '', name, parent);
    if (own(arrows, name)) {
      cap.setAttribute('role', 'img');
      cap.setAttribute('aria-label', tr(arrows[name]));
    }
  }
}
function keyChart(parent) {
  const clusters = part('dl', 'clusters', '', parent);
  for (const [names, text] of [[['W', 'A', 'S', 'D'], 'Walk'], [['↑', '←', '↓', '→'], 'Look, or move the mouse']]) {
    const pair = part('div', '', '', clusters);
    caps(part('dt', 'cluster', '', pair), names);
    part('dd', '', tr(text), pair);
  }
  const list = part('dl', 'keys', '', parent);
  for (const [names, text] of keys) {
    const pair = part('div', '', '', list);
    caps(part('dt', '', '', pair), names);
    part('dd', '', tr(text), pair);
  }
  part('p', 'note touch-note', tr('On a touchscreen, hold the arrow buttons to walk and swipe the view to look.'), parent);
}

// The settings cover the display they change, so a sample of it stands here: the
// live objective block, whatever its markup, over a picture of the room.
const sampled = '#mission';
const copied = ['font-size', 'font-weight', 'line-height', 'letter-spacing', 'text-transform', 'text-wrap', 'color',
  'background-color', 'background-image', 'border', 'border-radius', 'corner-shape', 'padding', 'margin', 'display',
  'gap', 'align-items', 'align-self', 'place-items', 'flex', 'stroke-width'];
function sample(source, copy) {
  const style = getComputedStyle(source);
  // Text finds its own width here. A mark has no text and keeps its size.
  for (const name of source.textContent.trim() ? copied : [...copied, 'width', 'height']) {
    copy.style.setProperty(name, style.getPropertyValue(name));
  }
  [...source.children].forEach((child, i) => sample(child, copy.children[i]));
}
// Fill the plate from the middle of the view, whatever shape the window has.
export function cover(from, to) {
  const scale = Math.max(to.width / from.width, to.height / from.height);
  const w = to.width / scale, h = to.height / scale;
  return [(from.width - w) / 2, (from.height - h) / 2, w, h];
}
function preview(parent, room) {
  const view = part('div', 'preview', '', parent);
  view.setAttribute('aria-hidden', 'true');
  const plate = part('canvas', '', '', view);
  plate.width = 720; plate.height = 405;
  const source = document.querySelector(sampled), copy = source.cloneNode(true);
  for (const el of [copy, ...copy.querySelectorAll('*')]) {
    for (const attribute of ['id', 'style', 'data-part']) el.removeAttribute(attribute);
  }
  view.append(copy);
  return {
    // A drawing buffer only holds its picture until the browser has shown it, so
    // the room is drawn once more and copied in the same turn.
    room() {
      room.draw();
      if (!room.canvas.width || !room.canvas.height) return;
      try {
        const context = plate.getContext('2d');
        context?.drawImage(room.canvas, ...cover(room.canvas, plate), 0, 0, plate.width, plate.height);
        plate.hidden = !context;
      } catch {
        // Even if the browser denies the snapshot, the live text sample still works.
        plate.hidden = true;
      }
    },
    refresh() {
      // The scale can cross a layout breakpoint before ResizeObserver runs.
      // Fit the real plate first so the sample shows the size the pilot gets.
      room.arrange();
      sample(source, copy);
    },
  };
}

export function renderSettings(content, { prefs, audio, sound, resume, restart, detail, motion, room, survey }) {
  const screen = part('div', 'folio settings', '', content);
  const { words, actions } = lead(screen, {
    title: tr('Shift paused'), detail: tr('Your progress lasts until you restart or reload.'),
  });
  // It stands with the title, so it is in view at every size without a scroll.
  part('p', 'fine', tr('Fictional incident. Vega and Vesper use scripted dialogue and synthetic voices. Replay their messages in the Log under Radio history.'), words);
  press(actions, 'prime', resume, 'Resume');
  if (survey) press(actions, '', survey, 'Survey lens');
  press(actions, '', restart, 'Restart…');

  const board = part('div', 'board', '', screen);
  const left = part('div', 'board-column', '', board);
  const sounds = group(left, 'Sound');
  const master = press(sounds.top, 'lever', sound.toggle, sound.on() ? 'Sound on' : 'Sound off');
  master.dataset.sound = '';
  master.setAttribute('aria-pressed', String(sound.on()));
  createMixer(sounds.set, audio, levels => prefs.set({ levels }));

  const view = {};
  const look = group(left, 'Picture');
  explain(look.set, 'Low draws fewer pixels and skips live sun shadows.',
    lever(look.top, 'Detail', false, ['High', 'Low'], () => !detail.low(), () => {
      detail.toggle();
      prefs.set({ detail: detail.low() ? 'low' : 'high' });
      view.sample.room();
    }));
  const move = group(left, 'Motion');
  // Keep the stored choice intact while the system temporarily overrides it.
  move.set.dataset.motion = '';
  part('p', 'system-motion', tr('Reduced motion is on in your device settings.'), move.set);
  explain(move.set, 'Reduced stops drift, sway and banking.',
    lever(move.top, 'Motion', true, ['Full', 'Reduced'], () => !motion.requested(), motion.toggle));

  const { set: face } = group(board, 'Interface');
  view.sample = preview(face, room);
  const { refresh } = view.sample;
  const sizes = part('fieldset', 'sizes', '', face);
  part('legend', '', tr('Interface size'), sizes);
  for (const scale of scales) {
    const label = part('label', '', '', sizes), dot = part('input', '', '', label);
    dot.type = 'radio';
    dot.name = 'interface-size';
    dot.value = String(scale);
    dot.checked = scale === prefs.get('scale');
    part('span', '', Math.round(scale * 100) + '%', label);
    dot.addEventListener('change', () => {
      prefs.set({ scale });
      refresh();
      // Every measure on the screen has just moved. Keep the chosen size in view.
      dot.scrollIntoView({ block: 'nearest' });
    });
  }
  const { row: backing } = option(face, 'Text backing');
  explain(backing, 'Strong puts a solid plate behind the text.',
    lever(backing, 'Text backing', true, ['Strong', 'Soft'], () => prefs.get('backing') === 'strong', () => {
      prefs.set({ backing: prefs.get('backing') === 'strong' ? 'soft' : 'strong' });
      refresh();
    }));
  const switches = part('div', 'switches', '', face);
  for (const [key, name] of Object.entries(parts)) {
    // Offer a switch only for a part that this build of the display has.
    if (!document.querySelector(`#hud [data-part="${key}"],#hud #${key}`)) continue;
    const shown = () => !prefs.get('hide').includes(key);
    const control = toggle(switches, name, shown, () => {
      const hide = prefs.get('hide');
      prefs.set({ hide: shown() ? [...hide, key] : hide.filter(other => other !== key) });
      refresh();
    });
    control.dataset.setting = key;
  }

  keyChart(group(board, 'Controls').set);
  view.sample.room();
  refresh();
}
