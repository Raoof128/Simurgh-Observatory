// The instruments in front of the pilot: a bearing scale, one waypoint, the last
// slot, the objective and a plate for events. The first half is plain
// arithmetic, so the tests can read it without a page.
import { glyph } from './glyphs.js';
import { report } from './report.js';
import { available, stations } from './stations.js';
import { lunarStops } from './lunar-motion.js';
import { slotStatus, stationEvent } from './slot.js';
import { tr } from './locale.js';

export const VIEW = 120; // Degrees of the deck on the engraved scale.
const DEG = 180 / Math.PI;

// Any angle in degrees as the shortest turn, from -180 up to 180.
export const wrap = angle => angle - 360 * Math.floor((angle + 180) / 360);
// Yaw counts to the left. The scale reads to the right, with the window at 0.
export const heading = yaw => wrap(-yaw * DEG);
export const bearing = (dx, dz) => Math.atan2(dx, -dz) * DEG;

// Where the objective sits on the scale. Past the end it stays at the edge. A
// target straight behind keeps its side, so it cannot jump from end to end.
export function offset(turn, reach, last = 0) {
  if (Math.abs(turn) > 172 && last) return last < 0 ? -reach : reach;
  return turn < -reach ? -reach : turn > reach ? reach : turn;
}

const seats = {
  held: ['Held', 'Your last slot, held by {0}'],
  frozen: ['Frozen', 'Your last slot, frozen with {0}'],
  spent: ['Spent', 'Your last slot, spent on {0}'],
};
// Only A and B can ever hold the slot. Anything else shows no seat at all,
// because an empty one would already claim that the slot is free.
export function slotView(slot) {
  const { holder, status } = slot ?? {};
  if (!['A', 'B'].includes(holder) || !Object.hasOwn(seats, status)) return null;
  const [word, label] = seats[status];
  return { holder, status, word: tr(word), label: tr(label, holder) };
}

const plates = {
  'Lab sealed': ['sealed', 'gate'],
  'Order recovered': ['gained', 'recorder'],
  'Lab powered': ['gained', 'rover'],
  'Return sealed': ['sealed', 'rail'],
  'Crossing open': ['gained', 'rail'],
};
export function eventView(words, place) {
  const [, text, token] = /^(Slot (?:spent|frozen)) · ([AB])$/.exec(words) ?? [];
  if (text) return { words, text, token, tone: 'slot', mark: '', status: text.split(' ')[1] };
  if (words === 'Log recovered') return { words, text: words, token: '', tone: 'gained', mark: place || 'archive' };
  if (!Object.hasOwn(plates, words)) return null;
  const [tone, mark] = plates[words];
  return { words, text: words, token: '', tone, mark };
}

// "04 / Gate overlook" counts the mission, but beside a map it reads like the
// number of a place. Spell the count out and let the name stand alone. A log or
// a finished shift is not a step, so it gets no number.
export const steps = { station: 8, moon: 3 };
export function stepView(stage, total) {
  const [, number, place] = /^(?:(\d+)|[^/]+?)\s*\/\s*(.+)$/.exec(stage) ?? [];
  return { step: number ? tr('Step {0} of {1}', Number(number), total) : '', place: tr(place ?? stage) };
}

// Which arrangement fits. Sizes are in rem, so a larger interface scale moves
// the display to a roomier arrangement in the same way as a smaller window.
export function layout(width, height, touch) {
  const narrow = width <= 47.5;
  const low = height <= 34.4 && width > height || touch && !narrow;
  return [
    low ? 'low' : narrow ? 'tall' : 'desk',
    (touch || narrow) && 'pad',
    width <= 73.75 && 'mid',
    low && width <= 50 && 'tight',
    width <= 21.9 && 'slim',
    height <= (low ? 23.5 : 42) && 'tiny',
  ].filter(Boolean).join(' ');
}

// One plate at a time. A panel or a hidden display keeps the rest waiting.
export function createEvents(show, hide, {
  hold = 900, rest = 220, read = 450,
  later = (run, ms) => setTimeout(run, ms), cancel = id => clearTimeout(id), now = () => performance.now(),
} = {}) {
  const waiting = [];
  let current = null, since = 0, timer = null, blocked = true;
  const topic = event => event.text.split(' ')[0];

  function next() {
    timer = null;
    if (blocked || !waiting.length) return;
    current = waiting.shift();
    since = now();
    show(current);
    timer = later(finish, hold);
  }
  function finish() {
    cancel(timer);
    current = null;
    hide();
    timer = later(next, rest);
  }
  function retract(name) {
    for (let i = waiting.length; i--;) if (topic(waiting[i]) === name) waiting.splice(i, 1);
    if (current && topic(current) === name) finish();
  }
  return {
    retract,
    push(event) {
      if (!event) return;
      // A newer word on the same subject replaces one that nobody has read, and
      // any news at all replaces a plate that has already had its first showing.
      for (let i = waiting.length; i--;) if (waiting[i].again || topic(waiting[i]) === topic(event)) waiting.splice(i, 1);
      waiting.push(event);
      if (!current && timer === null) next();
    },
    block(flag) {
      if (blocked === flag) return;
      blocked = flag;
      if (!flag) {
        // Give the room a moment to reappear before the plate lands on it.
        if (!current && timer === null && waiting.length) timer = later(next, rest);
      } else if (current) {
        // A plate that was cut short comes back once, unless there is newer news.
        if (now() - since < read && !current.again && !waiting.length) {
          current.again = true;
          waiting.push(current);
        }
        finish();
      }
    },
    clear() {
      waiting.length = 0;
      if (current) finish();
    },
  };
}

// The sliding scale. Each call compares numbers first, and only a value that
// moved by half a pixel reaches the page. Standing still costs nothing.
export function createScale({ tape, waypoint, distance }) {
  const at = new Float64Array(3).fill(NaN);
  const shown = new Float64Array(3).fill(NaN);
  let marks = [], goal = -1, order = new Uint8Array(0);
  let place = new Float64Array(0), range = place, drawn = place;
  let step = 6, reach = VIEW / 2, gap = 28, side = null, stale = true;
  const snap = px => Math.round(px * 2) / 2;

  // Nearest first, with the objective ahead of everything. A mark behind one
  // that is already drawn folds into a pip, so two glyphs never overlap.
  function survey(x, z) {
    for (let i = 0; i < marks.length; i++) {
      const dx = marks[i].x - x, dz = marks[i].z - z;
      place[i] = bearing(dx, dz);
      range[i] = Math.hypot(dx, dz);
      let k = i;
      for (; k && (i === goal || (order[k - 1] !== goal && range[order[k - 1]] > range[i])); k--) order[k] = order[k - 1];
      order[k] = i;
    }
    for (let i = 0; i < order.length; i++) {
      const mark = marks[order[i]];
      let folded = false;
      for (let k = 0; k < i && !folded; k++) {
        folded = !marks[order[k]].folded && Math.abs(wrap(place[order[i]] - place[order[k]])) * step < gap;
      }
      if (mark.folded !== folded) {
        mark.folded = folded;
        mark.node.classList.toggle('folded', folded);
      }
    }
  }

  return {
    // `spots` are deck positions in metres, with the node that stands for each.
    set(spots) {
      marks = spots.map(({ x, z, node }) => ({ x, z, node, folded: undefined }));
      order = new Uint8Array(marks.length);
      place = new Float64Array(marks.length);
      range = new Float64Array(marks.length);
      drawn = new Float64Array(marks.length).fill(NaN);
      goal = -1;
      stale = true;
    },
    fit(pixels, space, edge) {
      step = pixels;
      gap = space;
      reach = edge;
      drawn.fill(NaN);
      shown.fill(NaN);
      stale = true;
    },
    aim(index) {
      if (index === goal) return;
      goal = index;
      // Only remember a side once this objective has actually been seen. A
      // positive sentinel would send even a first turn of -175° to the right.
      side = null;
      stale = true;
    },
    // True when the view changed since the last call.
    update(x, z, yaw) {
      const walked = stale || x !== at[0] || z !== at[1];
      if (!walked && yaw === at[2]) return false;
      at[0] = x; at[1] = z; at[2] = yaw;
      stale = false;
      if (walked) survey(x, z);
      const facing = heading(yaw);
      const slide = snap(-facing * step);
      if (slide !== shown[0]) {
        shown[0] = slide;
        tape.style.transform = 'translate3d(' + slide + 'px,0,0)';
      }
      for (let i = 0; i < marks.length; i++) {
        const spot = snap((facing + wrap(place[i] - facing)) * step);
        if (spot === drawn[i]) continue;
        drawn[i] = spot;
        marks[i].node.style.transform = 'translate3d(' + spot + 'px,0,0)';
      }
      if (goal < 0) return true;
      const turn = wrap(place[goal] - facing);
      const spot = offset(turn, reach, side);
      const edge = spot === reach ? 1 : spot === -reach ? -1 : 0;
      if (edge !== side) {
        side = edge;
        waypoint.dataset.side = edge < 0 ? 'left' : edge ? 'right' : '';
      }
      const slot = snap(spot * step);
      if (slot !== shown[1]) {
        shown[1] = slot;
        waypoint.style.transform = 'translate3d(' + slot + 'px,0,0)';
      }
      const metres = Math.round(range[goal]);
      if (metres !== shown[2]) {
        shown[2] = metres;
        distance.data = tr('{0} m', metres);
      }
      return true;
    },
  };
}

export function createHud({ panel, reduced }, doc = document) {
  const $ = id => doc.getElementById(id);
  const root = $('hud'), tape = $('tape'), waypoint = $('waypoint'), marker = $('marker');
  const slab = $('slab'), seat = $('slot'), mark = $('mark');
  // The scale carries the distance. The objective block has it too, and shows it
  // when the player has turned the scale off.
  const metres = doc.createTextNode(''), range = element('span', 'range', ' ');
  waypoint.lastElementChild.append(metres);
  const scale = createScale({ tape, waypoint, distance: {
    set data(text) {
      metres.data = text;
      range.firstChild.data = text;
    },
  } });
  const spot = new Float64Array(3).fill(NaN);
  let deck, ids = [], nodes = [], goal, told, still, fitted = '', resized = true;

  // The dialog and the flights only change an attribute, so listen to those.
  const events = createEvents(show, hide);
  const gate = () => events.block(panel.open || root.hidden);
  new MutationObserver(gate).observe(panel, { attributes: true, attributeFilter: ['open'] });
  new MutationObserver(gate).observe(root, { attributes: true, attributeFilter: ['hidden'] });

  function element(tag, style, text = '') {
    const el = doc.createElement(tag);
    if (style) el.className = style;
    el.textContent = text;
    return el;
  }
  const engrave = (host, place) => host.replaceChildren(...[glyph(place, doc)].filter(Boolean));
  function show({ text, token, tone, mark, status = '' }) {
    Object.assign(slab.dataset, { tone, status, holder: token });
    const sign = element('span', 'sign');
    if (token) sign.append(report(token, doc));
    else engrave(sign, mark);
    // The queue uses the original text to group events and retract stale plates.
    const message = tr(text);
    slab.replaceChildren(sign, element('strong', '', message));
    slab.hidden = false;
    $('event').textContent = token ? message + ' · ' + token : message;
  }
  function hide() {
    slab.hidden = true;
    $('event').textContent = '';
  }

  // Both decks share the scale. Only the places on it differ.
  function visit(places) {
    if (deck === places) return;
    deck = places;
    root.dataset.deck = places === lunarStops ? 'moon' : 'station';
    ids = Object.keys(places);
    nodes = ids.map(id => {
      const node = element('span', 'mark');
      engrave(node, id);
      return node;
    });
    tape.replaceChildren(...nodes);
    scale.set(ids.map((id, i) => ({ x: places[id].fx, z: places[id].fz, node: nodes[i] })));
    goal = undefined;
  }
  function aim(id) {
    if (goal === id) return;
    goal = id;
    scale.aim(ids.indexOf(id));
    nodes.forEach((node, i) => node.classList.toggle('goal', ids[i] === id));
    waypoint.hidden = !id;
    if (!id) marker.hidden = true;
    for (const host of [mark, marker, waypoint.firstElementChild]) engrave(host, id);
    mark.hidden = !id;
  }
  function stage(text, total) {
    const { step, place } = stepView(text, total);
    // A compact mission card may have space for the distance alone.
    const label = element('span', 'stage-label');
    if (step) label.append(element('b', '', step), ', ');
    label.append(place);
    if (goal) label.append(element('span', 'range-separator', ', '));
    $('stage').replaceChildren(label, ...(goal ? [range] : []));
  }

  // The window, the interface scale and the pointer decide the arrangement. The
  // reticle is measured only because its size follows the interface scale.
  const coarse = doc.defaultView.matchMedia('(pointer: coarse)');
  let touch = coarse.matches;
  const tools = $('tools'), compass = $('bearing');
  let width = 0, height = 0, edge = 0, clearX = 0, clearY = 0, toolsWidth = 0;
  function useTouch(next) {
    if (touch === next) return;
    touch = next;
    arrange();
  }
  function arrange() {
    const w = root.clientWidth, h = root.clientHeight;
    if (!w || !h) return;
    width = w;
    height = h;
    const rem = parseFloat(getComputedStyle(doc.documentElement).fontSize);
    const next = layout(width / rem, height / rem, touch);
    if (next !== fitted) root.dataset.fit = fitted = next;
    resized = true;
    // Projected coordinates span two units. Even on a phone, leave room for
    // the marker's 1.15rem half-width, the closed ring and a gap between them.
    edge = Math.min(.92, 1 - 2.7 * rem / width);
    clearX = Math.max(.09, 5.5 * rem / width);
    clearY = Math.max(.26, 5.5 * rem / height);
    // Text scale, language and font loading change the width of the controls.
    // Reserve their measured span before computing the degrees per pixel.
    if (tools.offsetWidth && toolsWidth !== tools.offsetWidth) {
      toolsWidth = tools.offsetWidth;
      compass.style.setProperty('--controls-width', toolsWidth + 'px');
    }
    // Whole pixels keep the cuts on the scale even.
    const strip = tape.parentElement.clientWidth;
    if (!strip) return;
    const step = Math.max(1, Math.round(strip / VIEW * 5)) / 5;
    tape.style.setProperty('--deg', step + 'px');
    // Keep the raised badge inside the strip so its arrow clears the controls.
    scale.fit(step, 1.95 * rem, Math.max(.5, strip / 2 - 1.6 * rem) / step);
  }
  const sizes = new ResizeObserver(arrange);
  for (const el of [root, tools, tape.parentElement, $('reticle')]) sizes.observe(el);
  coarse.addEventListener('change', () => useTouch(coarse.matches));
  // A laptop's primary pointer may still be fine during a touchscreen swipe.
  // Let a HUD button finish its click before moving controls underneath it.
  function pointer(event) {
    if (event.pointerType === 'touch' || event.pointerType === 'mouse') useTouch(event.pointerType === 'touch');
  }
  doc.addEventListener('pointerdown', event => {
    if (!event.target.closest?.('#hud button')) pointer(event);
  }, true);
  root.addEventListener('click', pointer);

  return {
    arrange,
    station(state, breach, found, place, text) {
      visit(stations);
      aim(place);
      stage(text, steps.station);
      nodes.forEach((node, i) => node.classList.toggle('sealed', !available(ids[i], breach)));
      const now = { state, breach, found: found.size };
      const slot = slotStatus(state, breach);
      const view = slotView(slot);
      seat.hidden = !view;
      if (view) {
        seat.dataset.holder = view.holder;
        seat.dataset.status = view.status;
        seat.setAttribute('aria-label', view.label);
        seat.firstElementChild.replaceChildren(report(view.holder, doc));
        seat.querySelector('strong').textContent = view.word;
      }
      // A fresh shift has no news, and a slot that is held again has no result.
      if (state.scene === 'deck' && !breach && !found.size) events.clear();
      else if (slot.status === 'held') events.retract('Slot');
      events.push(eventView(stationEvent(told, now), [...found].at(-1)));
      told = now;
    },
    moon(place, text) {
      visit(lunarStops);
      aim(place);
      stage(text, steps.moon);
      seat.hidden = true;
      told = undefined;
      events.clear();
    },
    // Runs on every frame. True means the waypoint in the room may have moved.
    sight(x, z, yaw, pitch) {
      const calm = reduced();
      if (calm !== still) {
        still = calm;
        root.classList.toggle('still', calm);
      }
      const moved = scale.update(x, z, yaw);
      if (!moved && !resized && pitch === spot[2]) return false;
      spot[2] = pitch;
      resized = false;
      return true;
    },
    // Screen position of the objective, from -1 to 1. It leaves the page while
    // the scale can show the way or the reticle is already on it.
    point(x, y, here) {
      const seen = !here && Math.abs(x) < edge && y > -.5 && y < .62 && !(Math.abs(x) < clearX && Math.abs(y) < clearY);
      if (marker.hidden === seen) marker.hidden = !seen;
      if (!seen) return;
      const left = Math.round((x + 1) * width) / 2, top = Math.round((1 - y) * height) / 2;
      if (left === spot[0] && top === spot[1]) return;
      spot[0] = left;
      spot[1] = top;
      marker.style.transform = 'translate3d(' + left + 'px,' + top + 'px,0)';
    },
  };
}
