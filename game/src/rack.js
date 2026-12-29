import { glyph } from './glyphs.js';
import { tr } from './locale.js';
import { logs } from './logs.js';
import { stations, available } from './stations.js';

// The four flight recordings are star tiles from one star-and-cross panel. A
// star brings the glazed corners around it, so the panel grows with the story.
// A place without its tile is a round well: another outline, not another tint.
const order = Object.keys(logs);
const space = 'http://www.w3.org/2000/svg';

// Only what the deck map draws: the room, the side of it, and the sealed crossing.
export function whereabouts(id, breach = '', away = false) {
  if (away) return 'Left on the station';
  if (!available(id, breach)) return 'Behind the sealed crossing';
  const { x, z, lab } = stations[id];
  const room = lab ? 'lab' : z > 4 ? 'hangar' : 'gallery';
  if (x < -2) return 'Port side of the ' + room;
  if (x > 2) return 'Starboard side of the ' + room;
  return lab ? 'At the window, in the lab' : 'In the middle of the ' + room;
}

export function recordings(found, breach = '', away = false) {
  return order.map(id => found.has(id)
    ? { id, name: stations[id].name, found: true, title: logs[id].title, body: logs[id].body }
    : { id, name: stations[id].name, found: false, where: whereabouts(id, breach, away),
      reachable: !away && available(id, breach) });
}

// A set keeps the order in which the pilot picked the recordings up.
export const latest = found => [...found].filter(id => order.includes(id)).at(-1) ?? null;

// Eight outer and eight inner corners of a star that touches its square cell.
export function star(radius = 50) {
  const inner = radius * Math.SQRT1_2 / Math.cos(Math.PI / 8);
  return Array.from({ length: 16 }, (_, i) => {
    const a = (i - 4) * Math.PI / 8, r = i % 2 ? inner : radius;
    return [r * Math.cos(a), r * Math.sin(a)].map(n => Math.round(n * 100) / 100 + 0);
  });
}

export function part(tag, name = '', text = '', parent) {
  const el = document.createElement(tag);
  if (name) el.className = name;
  if (text) el.textContent = text;
  parent?.append(el);
  return el;
}
function draw(parent, tag, attrs) {
  const el = document.createElementNS(space, tag);
  for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, value);
  parent.append(el);
  return el;
}

export function tile(id, found) {
  const face = part('span', found ? 'tile' : 'tile well');
  face.setAttribute('aria-hidden', 'true');
  const svg = draw(face, 'svg', { viewBox: '-50 -50 100 100' });
  if (found) {
    const points = star();
    // Each corner belongs to the cross between four stars.
    for (let i = 0; i < 16; i += 4) {
      const edge = [0, 1, 2, 3, 4].map(n => points[(i + n) % 16]);
      const corner = [edge[0][0] + edge[4][0], edge[0][1] + edge[4][1]];
      const middle = [corner, ...edge].reduce(([x, y], point) => [x + point[0] / 6, y + point[1] / 6], [0, 0]);
      draw(svg, 'polygon', { class: 'glaze', points: [corner, ...edge].join(' ') });
      draw(svg, 'polygon', { class: 'relief', points: [corner, ...edge].map(point =>
        point.map((n, axis) => Math.round((n + (middle[axis] - n) * .24) * 10) / 10)).join(' ') });
    }
    // The deck's sunrise comes from the upper left. Every facet is one flat cut.
    points.forEach((point, i) => {
      const next = points[(i + 1) % 16], a = (i - 3.5) * Math.PI / 8 + (i % 2 ? .62 : -.62);
      const light = Math.round(50 + 34 * Math.cos(a + 2.2));
      draw(svg, 'polygon', { points: [point, next, [0, 0]].join(' '), fill: `hsl(${31 + light / 8} ${58 + light / 4}% ${light}%)` });
    });
    for (const r of [30, 27.4, 25.4, 23.4]) draw(svg, 'circle', { class: r === 30 ? 'hub' : 'wire', r });
  } else {
    draw(svg, 'circle', { class: 'bore', r: 37 });
    draw(svg, 'path', { class: 'shade', d: 'M-31.5 10.5A33.2 33.2 0 0 1 28.8-16.6' });
    draw(svg, 'circle', { class: 'hollow', r: 28 });
  }
  face.append(glyph(id));
  return face;
}

// One recording, set for reading. The same page serves the station and the log.
export function page({ id, title, body }, level = 'h4') {
  const sheet = part('article', 'page');
  const mark = glyph(id);
  mark.classList.add('page-mark');
  sheet.append(mark);
  part(level, '', tr(title), sheet);
  part('p', '', tr(body), sheet);
  return sheet;
}

// The moment a recording is found: its star, its words, then the panel it joins.
export function discovery(parent, { id, found, still }) {
  const sheet = page({ id, title: logs[id].title, body: logs[id].body }, 'h3');
  sheet.classList.add('discovery');
  sheet.classList.toggle('still', still);
  sheet.firstChild.replaceWith(tile(id, true));
  const tally = part('div', 'held', '', sheet);
  for (const other of order) tally.append(tile(other, found.has(other)));
  part('span', '', tr('{0} of {1} flight recordings', found.size, order.length), tally);
  parent.append(sheet);
}

export function rack(parent, { found, breach, away, open, find, still }) {
  const shelf = part('section', 'rack', '', parent);
  shelf.classList.toggle('still', still);
  shelf.setAttribute('aria-labelledby', 'rack-name');
  const top = part('div', 'rack-top', '', shelf);
  part('h3', '', tr('Flight recordings'), top).id = 'rack-name';
  part('span', 'tally', tr('{0} OF {1}', found.size, order.length), top);
  const row = part('div', 'rack-row', '', shelf);
  for (const item of recordings(found, breach, away)) {
    const { id } = item;
    const name = tr(item.name);
    if (!item.found) {
      const where = tr(item.where);
      const place = part(item.reachable ? 'button' : 'div', 'entry empty', '', row);
      place.append(tile(id, false));
      const words = part('span', 'entry-name', '', place);
      part('b', '', name, words);
      part('span', '', where, words);
      if (item.reachable) {
        place.type = 'button';
        place.setAttribute('aria-label', tr('{0}. Not found yet. {1}. Show on the map', name, where));
        place.addEventListener('click', () => find(id));
      }
      continue;
    }
    const entry = part('details', 'entry', '', row);
    const summary = part('summary', '', '', entry);
    summary.append(tile(id, true));
    const words = part('span', 'entry-name', '', summary);
    part('b', '', tr(item.title), words);
    part('span', '', name, words);
    entry.append(page(item));
    entry.open = id === open;
    // One page at a time. The shared name does this natively in newer browsers.
    entry.name = 'recording';
    entry.addEventListener('toggle', () => {
      if (!entry.open) return;
      for (const other of row.querySelectorAll('details[open]')) if (other !== entry) other.open = false;
    });
  }
  if (row.querySelector('button')) part('p', 'note', tr('Choose an empty place to see it on the map'), top);
  return shelf;
}

// The band across the top of a full screen instrument: one fact, then its actions.
// Which lines of a scrolling list are in full view. If none fits, show them all.
export function whole(lines, view) {
  const seen = lines.map(({ top, bottom }) => top >= view.top - 1 && bottom <= view.bottom + 1);
  return seen.includes(true) ? seen : seen.map(() => true);
}
// The list opens on whole entries and never shows a slice of one.
export function settle(list) {
  const show = () => {
    const lines = [...list.children], seen = whole(lines.map(line => line.getBoundingClientRect()), list.getBoundingClientRect());
    lines.forEach((line, i) => line.classList.toggle('cut', !seen[i]));
  };
  function fit() {
    // Measure against the limit in the stylesheet, then close up to the last entry that fits.
    list.style.removeProperty('--fit');
    const start = list.getBoundingClientRect().top - list.scrollTop;
    const ends = [...list.children].map(line => line.getBoundingClientRect().bottom - start);
    const last = ends.filter(end => end <= list.clientHeight + 1).at(-1);
    if (last) list.style.setProperty('--fit', last + 'px');
    show();
  }
  // The screen around the list sets the limit. Watching the list itself would
  // answer its own change of height.
  const screen = new ResizeObserver(() => list.isConnected ? fit() : screen.disconnect());
  screen.observe(list.closest('dialog'));
  list.parentElement.addEventListener('toggle', fit);
  list.addEventListener('scroll', show, { passive: true });
  // From the keyboard, the entry in focus lines up with the top, where the list rests.
  list.addEventListener('focusin', event => {
    if (event.target.matches(':focus-visible')) {
      list.scrollTop += event.target.closest('li').getBoundingClientRect().top - list.getBoundingClientRect().top;
    }
  });
}

export function lead(parent, { place, title, detail }) {
  const band = part('div', 'lead', '', parent);
  const mark = glyph(place);
  if (mark) part('span', 'lead-mark', '', band).append(mark);
  const words = part('div', 'lead-words', '', band);
  part('h3', '', title, words);
  part('p', '', detail, words);
  return { words, actions: part('div', 'lead-actions', '', band) };
}
