import { stations, available, objective } from './stations.js';
import { logs } from './logs.js';
import { glyph } from './glyphs.js';
import { tr } from './locale.js';

const { PI, sin, cos, hypot, min, max, round } = Math;
const TAU = 2 * PI;

// A long lens over a tilted plate. Points are world metres: x to starboard, z
// toward the hangar, y up. The lens never turns, so the window stays at the top
// and a step to the right on the deck is a step to the right on the map.
export function lens(tilt, pivot = 0, distance = 64) {
  const s = sin(tilt * PI / 180), c = cos(tilt * PI / 180);
  return (x, z, y = 0) => {
    const d = z - pivot, k = distance / (distance - d * c - y * s);
    return [x * k, (d * s - y * c) * k];
  };
}

// Scale a lens until the given points fill a box on the screen, in pixels.
export function fit(project, points, { x, y, w, h }) {
  const seen = points.map(point => project(...point));
  const us = seen.map(p => p[0]), vs = seen.map(p => p[1]);
  const l = min(...us), r = max(...us), t = min(...vs), b = max(...vs);
  const scale = min(w / (r - l), h / (b - t));
  const left = x + (w - scale * (l + r)) / 2, top = y + (h - scale * (t + b)) / 2;
  const at = (...point) => {
    const [u, v] = project(...point);
    return [left + scale * u, top + scale * v];
  };
  at.scale = scale;
  return at;
}

// The closest place in the direction of an arrow key. Straying sideways costs
// more than distance, so Up from Main finds the window and never the Gate.
export function neighbour(places, from, dx, dy) {
  let best = null, least = Infinity;
  for (const place of places) {
    const x = place.x - from.x, y = place.y - from.y;
    const along = x * dx + y * dy, across = Math.abs(x * dy - y * dx);
    const cost = along + 1.7 * across;
    if (along > 6 && across < 3.2 * along && cost < least) { best = place; least = cost; }
  }
  return best;
}

// Path strings for one view. Every number comes from fixed geometry.
export function pen(at) {
  const spot = point => at(...point).map(n => n.toFixed(1)).join(' ');
  const line = (points, close) => 'M' + points.map(spot).join('L') + (close ? 'Z' : '');
  const flip = points => points.map(([x, z, y]) => [-x, z, y]);
  const twin = (points, close) => line(points, close) + line(flip(points), close);
  const arc = (r, x, z, y = 0, from = 0, to = TAU, n = 72) =>
    Array.from({ length: n + 1 }, (_, i) => from + (to - from) * i / n).map(a => [x + r * cos(a), z + r * sin(a), y]);
  // Joined cubics. The lens is nearly parallel, so control points may pass through it.
  const curve = points => 'M' + spot(points[0]) + points.slice(1).map((p, i) => (i % 3 ? ' ' : 'C') + spot(p)).join('');
  // The lens looks straight along the deck: a block shows its lid and its face.
  const block = (l, r, back, front, high, low = 0) =>
    `<path class="lid" d="${line([[l, back, high], [r, back, high], [r, front, high], [l, front, high]], true)}"/>` +
    `<path class="face" d="${line([[l, front, high], [r, front, high], [r, front, low], [l, front, low]], true)}"/>`;
  return { spot, line, flip, twin, arc, curve, block };
}

// The curves of a real astrolabe plate, cut for the latitude of Isfahan. The
// sky is projected from the south pole onto the equator, so every circle of
// altitude and azimuth stays a circle. `equator` is its radius in metres.
export function astrolabe(equator, latitude = 32.65) {
  const rad = PI / 180, up = sin(latitude * rad), flat = cos(latitude * rad);
  const rim = equator * Math.tan((90 + 23.44) / 2 * rad);
  const altitude = a => ({ y: equator * flat / (up + sin(a * rad)), r: equator * cos(a * rad) / (up + sin(a * rad)) });
  const zenith = equator * Math.tan((90 - latitude) / 2 * rad), nadir = -equator * Math.tan((90 + latitude) / 2 * rad);
  const azimuth = a => ({ x: (zenith - nadir) / 2 / Math.tan(a * rad), y: (zenith + nadir) / 2, r: (zenith - nadir) / 2 / sin(a * rad) });
  return { rim, zenith, nadir, altitude, azimuth };
}

const sheet = (w, h, body) =>
  `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true" focusable="false">${body}</svg>`;

// Keep the runs of a polyline that satisfy a test, as separate strokes.
function runs(points, keep, line) {
  let path = '', run = [];
  for (const point of [...points, null]) {
    if (point && keep(point)) { run.push(point); continue; }
    if (run.length > 1) path += line(run);
    run = [];
  }
  return path;
}

// The engraved plate that carries a plan: its web of altitude and azimuth, and
// a graduated limb with one mark for each degree.
export function limbPlate(at, { x = 0, z = 0, equator }) {
  const { line, arc } = pen(at), { rim, altitude, azimuth } = astrolabe(equator);
  const inside = ([u, v]) => hypot(u - x, v - z) < rim;
  const horizon = altitude(0), above = ([u, v]) => inside([u, v]) && hypot(u - x, z - v - horizon.y) < horizon.r;
  let web = '', ticks = '', long = '';
  for (let a = 0; a < 85; a += 7.5) {
    const c = altitude(a);
    web += runs(arc(c.r, x, z - c.y, 0, 0, TAU, 240), inside, line);
  }
  for (let a = 15; a < 180; a += 15) {
    const c = azimuth(a);
    web += runs(arc(Math.abs(c.r), x + c.x, z - c.y, 0, 0, TAU, 300), above, line);
  }
  const inner = rim * 1.03, outer = rim * 1.105;
  for (let i = 0; i < 360; i++) {
    const a = i * TAU / 360, size = i % 15 ? i % 5 ? .28 : .6 : 1;
    const mark = line([[x + inner * cos(a), z + inner * sin(a)], [x + (inner + (outer - inner) * size) * cos(a), z + (inner + (outer - inner) * size) * sin(a)]]);
    if (i % 15) ticks += mark; else long += mark;
  }
  const far = at(x, z - outer)[1], near = at(x, z + outer)[1];
  return `<defs><linearGradient id="chart-ground" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${far}" y2="${near}">
      <stop offset=".22" stop-color="#04101b" stop-opacity="0"/><stop offset=".5" stop-color="#04101b" stop-opacity=".62"/>
    </linearGradient></defs>
    <path class="ground" fill="url(#chart-ground)" d="${line(arc(outer, x, z, 0, 0, TAU, 120), true)}"/>
    <path class="web" d="${web}"/>
    <path class="tick" d="${ticks}"/><path class="tick long" d="${long}"/>
    <path class="limb" d="${line(arc(rim, x, z, 0, 0, TAU, 160), true)}${line(arc(outer, x, z, 0, 0, TAU, 160), true)}"/>
    <path class="limb thin" d="${line(arc(inner, x, z, 0, 0, TAU, 160), true)}"/>`;
}

// Fixed stars. The seed keeps the sky the same on every visit.
export function stars(w, top, count, seed = 7) {
  const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let small = '', bright = '';
  for (let i = 0; i < count; i++) {
    const x = next() * w, y = next() * top, r = .5 + 1.1 * next() ** 3;
    if (i % 11) small += `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r.toFixed(2)} ${r.toFixed(2)} 0 1 0 ${(2 * r).toFixed(2)} 0a${r.toFixed(2)} ${r.toFixed(2)} 0 1 0 ${(-2 * r).toFixed(2)} 0`;
    else bright += spark(x, y, 3 + 3 * r, .16);
  }
  return `<path class="star" d="${small}"/><path class="star bright" d="${bright}"/>`;
}
// A four point glint. `waist` sets how sharply it is cut.
export function spark(x, y, r, waist) {
  const points = Array.from({ length: 8 }, (_, i) => {
    const a = i * PI / 4, k = i % 2 ? r * waist : r;
    return (x + k * sin(a)).toFixed(1) + ' ' + (y - k * cos(a)).toFixed(1);
  });
  return 'M' + points.join('L') + 'Z';
}

// ---- The Observatory. Metres, taken from the room, the floor and the hangar.

const hull = [[7, -7.35], [8, -6.35], [8, 3.6], [7.75, 4.2], [7.75, 12.9], [6.9, 13.75]];
const beam = z => z < -6.35 ? z + 14.35 : z < 3.6 ? 8 : z < 4.2 ? 8 - (z - 3.6) / 2.4 : z < 12.9 ? 7.75 : 20.65 - z;
const seam = -3.72, dais = -1.6;

// Each feather of the starboard wing is a pair of joined cubics: its reach,
// its leading edge and its trailing edge.
const feathers = [
  [[.79, .91, 1.13, 1.42, 1.74, 2.02, 2.145], [2.12, 2.17, 2.61, 2.77, 2.94, 2.98, 3.19], [2.06, 2.12, 2.37, 2.48, 2.61, 2.68, 3.188]],
  [[.61, .83, 1.04, 1.41, 1.77, 2, 2.125], [2.01, 2.12, 2.43, 2.55, 2.65, 2.62, 2.84], [1.95, 2.04, 2.28, 2.33, 2.39, 2.4, 2.838]],
  [[.36, .68, .96, 1.36, 1.71, 1.93, 2.038], [1.94, 2.05, 2.34, 2.37, 2.41, 2.35, 2.55], [1.87, 2.02, 2.17, 2.19, 2.21, 2.24, 2.548]],
  [[.15, .56, .82, 1.24, 1.57, 1.78, 1.868], [1.84, 2.12, 2.19, 2.19, 2.16, 2.1, 2.285], [1.74, 2.03, 2.1, 2.03, 1.982, 1.97, 2.283]],
  [[.075, .38, .72, 1.04, 1.29, 1.47, 1.555], [1.67, 1.98, 2.14, 2.045, 1.966, 1.934, 2.044], [1.536, 1.93, 2.004, 1.892, 1.823, 1.84, 2.042]],
  [[.018, .22, .406, .693, .932, 1.103, 1.259], [1.305, 1.78, 1.992, 1.933, 1.882, 1.781, 1.853], [1.224, 1.59, 1.734, 1.746, 1.767, 1.674, 1.851]],
];
// The aircraft: half-width and height along the hull, then the upper wing.
const fuselage = [[.012, 6.63, 1.26], [.172, 7.05, 1.3], [.365, 7.55, 1.36], [.555, 8.05, 1.43], [.735, 8.55, 1.5], [.885, 9.05, 1.58],
  [.965, 9.6, 1.64], [.955, 10.3, 1.7], [.86, 11.1, 1.77], [.68, 11.9, 1.86], [.44, 12.6, 1.97], [.03, 13.28, 2.1]];
const wing = [[.36, 1.4, 7.5, 12.55], [.86, 1.7, 8.5, 12.3], [1.3, 1.79, 8.9, 12.2], [1.72, 1.85, 9.16, 12.12], [2.82, 1.95, 9.63, 12.04], [3.94, 2.08, 10.1, 11.93],
  [4.4, 2.22, 10.37, 11.83], [4.74, 2.42, 10.68, 11.7], [4.985, 2.83, 11.36, 11.44]];

// Where each mark stands: x, z and height in metres. It floats over its device
// to leave the pilot's own arrow clear. The hangar is approached from the window
// side, so there the marks stand in front of the machines instead.
const flags = {
  rail: [0, -7.35, 2.9], gate: [-4, -5.28, 2.1], archive: [4, -5.28, 2.1],
  recorder: [-7.4, -1, 2], main: [0, -.4, .35], orrery: [7.4, -1, 2],
  fuel: [-6, 7.7, .6], plane: [0, 10.9, 2], rover: [4.6, 7.7, .6],
};
// The height of the device under a raised mark, where its pin is set.
const seats = { rail: .99, gate: 1.05, archive: 1.05, recorder: .95, orrery: .95 };
// Names stand beside the hull on a wide face. On a tall one they keep to the
// side of the mark where the pilot never stands, and on a slim desktop the
// hangar names leave the left margin to the detail area.
const sides = {
  wide: {}, slim: { fuel: 'below', plane: 'below', rover: 'below' }, short: { rail: 'above', plane: 'below' },
  tall: { main: 'starboard', fuel: 'below', plane: 'below', rover: 'below' },
};
// The back rows stand higher, clear of the wings and of each other.
const lift = {
  wide: { rail: 1.1, gate: 1.2, archive: 1.2 }, tall: { rail: .7 }, short: { rail: .4, gate: 1.3, archive: 1.3, recorder: .3, orrery: .3 },
};
export const deckOrder = Object.freeze(Object.keys(flags));

// A tall screen stands the plate up, a short one lays it down.
export const shapeOf = (w, h, rem = 16) => w < h * 1.1 ? 'tall' : h < 26 * rem ? 'short' : 'wide';

export function deckView(w, h, rem = 16, shape = shapeOf(w, h, rem)) {
  const tall = shape === 'tall', short = shape === 'short', slim = shape === 'wide' && w < 75 * rem;
  const project = lens(tall ? 60 : short ? 28 : 34, 2);
  // Leave a strip of sky above the arch, and room for names beside the hull.
  const box = tall ? { x: 1.5 * rem, w: w - 3 * rem, y: 3.6 * rem, h: h - 4 * rem }
    : short ? { x: w * (w < 46 * rem ? .4 : .42), w: w * .46, y: 3.8 * rem, h: h - 4.1 * rem }
      : { x: w * (slim ? .255 : .275), w: w * (slim ? .55 : .57), y: 2.3 * rem, h: h - 2.9 * rem };
  const at = fit(project, [...hull.flatMap(([x, z]) => [[x, z, -.6], [-x, z, -.6]]), [0, -7.35, short ? 3.3 : 5.75]], box);
  const side = sides[slim ? 'slim' : shape];
  const flag = id => {
    const [x, z, y] = flags[id];
    return at(x, z, y + (lift[shape][id] ?? 0));
  };
  // A shallow lens can put the pilot's arrow right on top of the glyph
  // after travel. Move only the flags, leaving the floor and stops exact.
  const compact = w < 56 * rem;
  const abovePilot = at(stations.main.x, stations.main.z)[1] - 40;
  const clearOfGate = flag('gate')[1] + 44 + 1.2 * rem;
  // At large type sizes borrow spare sky above the whole lab row.
  const sky = flag('rail')[1] - (tall ? 5.4 : 3.8) * rem;
  const rise = compact ? max(0, min(sky, clearOfGate - abovePilot)) : 0;
  const places = deckOrder.map(id => {
    const [x, top] = flag(id), stop = stations[id];
    let y = stop.lab ? top - rise : top;
    if (id === 'main' && compact) {
      y = min(top, max(clearOfGate - rise, abovePilot));
      // Keep the approach below Main open. Portrait has room beside the
      // wings, unless the pilot has chosen a particularly large text size.
      if (!tall || w < 22 * rem) return { id, x, y, side: 'above' };
    }
    if (stop.z > 4 && (short || slim)) {
      const clearOfCaption = h - 22 - 1.8 * rem;
      y = max(top, min(clearOfCaption, at(stop.x, stop.z)[1] + 34));
    }
    return { id, x, y, side: side[id] ?? (tall ? 'above' : flags[id][0] < 0 ? 'port' : 'starboard') };
  });
  return { at, places, w, h, grow: tall ? 1.5 : short ? 1.4 : 1.78 };
}

function deckSky({ at, w, h }) {
  const [cx, limb] = at(0, -7.35, 3.45), r = max(1.55 * w, 1.3 * h), cy = limb + r;
  const far = r + 90, stop = (d, color, opacity = 1) => `<stop offset="${((r + d) / far).toFixed(4)}" stop-color="${color}" stop-opacity="${opacity}"/>`;
  const half = at(7.42, -7.35, 0)[0] - cx, crown = at(0, -7.35, 5.57)[1];
  const sunX = cx - .8 * half, sunY = cy - Math.sqrt(r * r - (sunX - cx) ** 2);
  const moonX = cx + .84 * half, moonY = limb + (crown - limb) * .42, m = .075 * half;
  // Meridians and parallels of the world below, cut faintly into its night side.
  let graticule = '';
  const lean = .62, globe = (lon, lat) => {
    const y = sin(lat) * cos(lean) - cos(lat) * cos(lon) * sin(lean);
    return [cx + r * cos(lat) * sin(lon), cy - r * y, sin(lat) * sin(lean) + cos(lat) * cos(lon) * cos(lean)];
  };
  const stroke = points => runs(points, ([, y, z]) => z > 0 && y < h + 60, run => 'M' + run.map(([x, y]) => x.toFixed(1) + ' ' + y.toFixed(1)).join('L'));
  const step = PI / 36, span = Array.from({ length: 61 }, (_, i) => i / 60);
  for (let i = -14; i <= 14; i++) graticule += stroke(span.map(t => globe(i * step * 1.5, .15 + t * 1.42)));
  for (let i = 4; i <= 17; i++) graticule += stroke(span.map(t => globe((t - .5) * PI, i * step)));
  return `<defs>
      <radialGradient id="chart-earth" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${far}">
        ${stop(-300, '#061523')}${stop(-130, '#0a2a41')}${stop(-46, '#14567a')}${stop(-9, '#4aa9c9')}${stop(-1, '#d3fbff')}
        ${stop(1.5, '#8be4f5', .9)}${stop(9, '#3f9fc4', .45)}${stop(34, '#1d5f8c', .16)}${stop(90, '#0b2c4a', 0)}
      </radialGradient>
      <radialGradient id="chart-sun" gradientUnits="userSpaceOnUse" cx="${sunX}" cy="${sunY}" r="${half * .7}">
        <stop offset="0" stop-color="#fffdf0"/><stop offset=".035" stop-color="#fff0c4"/><stop offset=".08" stop-color="#ffcf7d" stop-opacity=".6"/>
        <stop offset=".3" stop-color="#ff9d45" stop-opacity=".26"/><stop offset="1" stop-color="#ff8a30" stop-opacity="0"/>
      </radialGradient>
    </defs>
    ${stars(w, limb + 10, round(w / 11))}
    <circle cx="${cx}" cy="${cy}" r="${far}" fill="url(#chart-earth)"/>
    <path class="graticule" d="${graticule}"/>
    <circle cx="${sunX}" cy="${sunY}" r="${half * .7}" fill="url(#chart-sun)"/>
    <path fill="#fff6da" d="${spark(sunX, sunY, half * .24, .05)}"/><path fill="#ffe2a4" opacity=".8" d="${spark(sunX, sunY, half * .07, .5)}"/>
    <path fill="#f1f4ee" d="M${moonX} ${moonY - m}a${m} ${m} 0 1 0 0 ${2 * m}a${m * 1.25} ${m * 1.25} 0 0 1 0 ${-2 * m}Z"/>`;
}

// The twin wings are the landmark of this deck. They stand square to the lens
// and larger than life, so the tilt of the plate never flattens them.
function twinWings({ at, grow }) {
  const k = at.scale * grow, [cx, foot] = at(0, dais, .8);
  const spot = ([x, y]) => (cx + k * x).toFixed(1) + ' ' + (foot - k * (y - 1.206)).toFixed(1);
  const line = (points, close) => 'M' + points.map(spot).join('L') + (close ? 'Z' : '');
  const curve = points => 'M' + spot(points[0]) + points.slice(1).map((p, i) => (i % 3 ? ' ' : 'C') + spot(p)).join('');
  const twin = (points, close) => line(points, close) + line(points.map(([x, y]) => [-x, y]), close);
  let plumes = '', barbs = '';
  for (const [span, crest, sole] of [...feathers].reverse()) for (const s of [1, -1]) {
    const edge = t => span.map((x, i) => [s * x, crest[i] + (sole[i] - crest[i]) * t]);
    plumes += `<path class="plume" fill="url(#chart-plume)" d="${curve(edge(0))}L${curve(edge(1).reverse()).slice(1)}Z"/><path class="crest" d="${curve(edge(0))}"/>`;
    barbs += curve(edge(.34)) + curve(edge(.67));
  }
  // Each arm climbs through its ring to a slatted receiver.
  const arm = (x, side) => [x - .495 * side, 1.867 + .57 * x + .869 * side];
  const bar = (from, to, half) => [arm(from, half), arm(to, half), arm(to, -half), arm(from, -half)];
  const slats = Array.from({ length: 6 }, (_, i) => 1.33 + i * .07).map(x => twin([arm(x, .07), arm(x, -.07)])).join('');
  const ring = r => Array.from({ length: 41 }, (_, i) => i * TAU / 40).map(a => [.74 + .79 * r * cos(a), 2.389 + r * sin(a)]);
  return `<circle cx="${cx}" cy="${foot - k}" r="${2.5 * k}" fill="url(#chart-aura)"/>
    ${plumes}<path class="barb" d="${barbs}"/>
    <path class="arm" d="${twin(bar(.12, 1.27, .05), true)}${twin(bar(1.27, 1.74, .1), true)}"/><path class="slat" d="${slats}"/>
    <path class="current" d="${twin([arm(.24, 0), arm(1.2, 0)])}"/>
    <path class="ringgate" fill-rule="evenodd" d="${twin(ring(.42), true)}${twin(ring(.325), true)}"/>
    <path class="spine" d="${line([[0, 1.206], [.17, 1.83], [.128, 2.215], [.03, 2.243], [0, 2.32], [-.03, 2.243], [-.128, 2.215], [-.17, 1.83]], true)}"/>
    <path class="keel" d="${line([[0, 1.206], [0, 1.845]])}${line([[-.17, 1.83], [0, 1.9], [.17, 1.83]])}${twin([[.05, 1.93], [.05, 2.17]])}"/>`;
}

function deckPlan(now, shut) {
  const { at } = now;
  const { line, twin, flip, arc, curve, block } = pen(at);
  const around = (points, y) => [...points, ...flip(points).reverse()].map(([x, z]) => [x, z, y]);
  const outline = around(hull, 0);
  let tiles = '', bays = '', posts = '', sill = '', slots = '', grilles = '';
  for (let z = -6; z <= 12; z += 2) tiles += line([[-beam(z), z], [beam(z), z]]);
  for (let x = -6; x <= 6; x += 2) tiles += line([[x, Math.abs(x) > 7 ? -6 : -7.35], [x, 13.75]]);
  for (let i = 0; i < 18; i++) bays += twin([[2.745, 4.5 + i * .5], [i % 4 ? 2.6 : 2.3, 4.5 + i * .5]]);
  for (const z of [-3, 0, 9, 12]) for (let i = -11; i <= 11; i += 2) grilles += twin([[6.76, z + i * .08], [7.14, z + i * .08]]);
  for (let i = -5; i <= 5; i++) posts += line([[i * 1.516, -7.35], [i * 1.516, -7.35, .99]]);
  for (let i = -6; i <= 6; i++) sill += line([[i * 1.18 - .5, -7.52, .16], [i * 1.18 + .5, -7.52, .16]]);
  for (let i = 0; i < 64; i++) {
    const a = i * TAU / 64, r = i % 4 ? 1.72 : 1.62;
    slots += line([[r * cos(a), dais + r * sin(a)], [1.84 * cos(a), dais + 1.84 * sin(a)]]);
  }

  // The arch of the great window: a tight haunch, then a long shallow arc.
  const arch = (half, spring, radius, apex, z, grow = 0) => {
    const side = [[half + grow, z, 0], [half + grow, z, spring]];
    for (let i = 1; i <= 8; i++) {
      const a = i / 8 * 1.45;
      side.push([half - radius + (radius + grow) * cos(a), z, spring + (radius + grow) * sin(a)]);
    }
    const [x, , y] = side[side.length - 1];
    for (let i = 1; i <= 8; i++) side.push([x * (1 - i / 8), z, y + (apex + grow - y) * (1 - (1 - i / 8) ** 2)]);
    return [...side, ...flip(side).reverse().slice(1)];
  };
  const pane = arch(7.42, 3.6, 1.6, 5.57, -7.35), frame = arch(7.42, 3.6, 1.6, 5.57, -7.35, .34);
  const course = pane.flatMap((a, i) => i ? [0, .5].map(t => {
    const mix = (p, q) => p.map((n, k) => n + (q[k] - n) * t);
    return line([mix(pane[i - 1], a), mix(frame[i - 1], frame[i])]);
  }) : []).join('');
  const nave = arch(7.74, 2.3, 2.9, 6.05, seam);

  // The transfer tunnels leave the walls on either side of the lab.
  const pipe = x => -5.73 - .82 * min(1, max(0, (x - 8.6) / 6)) ** 2 * (3 - 2 * min(1, max(0, (x - 8.6) / 6)));
  const reach = Array.from({ length: 9 }, (_, i) => 8 + i * .66);
  // Seen square on, each lit ring would be a bare line. A little turn shows it round.
  const hoop = x => Array.from({ length: 13 }, (_, i) => -PI / 2 + i * PI / 12)
    .map(a => [x + .34 * cos(a), pipe(x) + 1.41 * sin(a) * .72, 1.52 - 1.41 * sin(a) * .7]);
  const tube = [...reach.map(x => hoop(x)[0]), ...hoop(reach[8]), ...reach.map(x => hoop(x)[12]).reverse()];

  const star = [0, 1].map(turn => Array.from({ length: 4 }, (_, i) => (i + turn / 2) * PI / 2)
    .map(a => [.95 * cos(a), dais + .95 * sin(a), .41]));

  const skin = around(fuselage.map(([x, z, y]) => [x, z, y]), 0).map(([x, z], i) => [x, z, fuselage[i < 12 ? i : 23 - i][2]]);
  const blade = [...wing.map(([x, y, lead]) => [x, lead, y]), ...wing.map(([x, y, , trail]) => [x, trail, y]).reverse()];
  // The lower wing is shorter and slimmer, and hangs clear of the upper one.
  const under = [...wing.map(([x, y, a]) => [x * .87, a + .3, y - .62]), ...wing.map(([x, y, , b]) => [x * .87, b - .1, y - .62]).reverse()];
  const chord = t => wing.map(([x, y, a, b]) => [x, a + (b - a) * t, y]);
  const ribs = wing.slice(1, -1).map(([x, y, a, b]) => twin([[x, a + .12 * (b - a), y], [x, b, y]])).join('') + [.3, .47, .64, .81].map(t => twin(chord(t))).join('');
  const frames = fuselage.slice(8, -1).map(([x, z, y]) => line([[-x, z, y], [x, z, y]])).join('');
  const canopy = [[0, 7.6, 1.62], [.34, 8.2, 1.8], [.56, 9, 2.1], [.5, 10, 2.3], [.3, 11, 2.25], [0, 11.6, 2.2]];
  const lead = [[.012, 6.63, 1.26], [.172, 7.05, 1.3], ...chord(0)];
  // Both wings cast away from the port sunrise. Mirror the wing before
  // projecting its shadow, or the two shadows would lean apart.
  const shadow = points => line(points.map(([x, z, y]) => [x + .31 * y, z + .2 * y]), true);
  // Morning light rakes in through the window and across the lab.
  const shaft = [[-6.4, -7.35], [5.2, -7.35], [7.95, -4.7], [7.95, 3.6], [-.2, 3.6]];

  const zone = shut && [...hull.filter(([, z]) => shut === 'lab' ? z < seam : z > seam)];
  const closed = zone && (shut === 'lab' ? around([...zone, [8, seam]], 0) : around([[8, seam], ...zone], 0));

  return `<defs>
      <marker id="chart-stop" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" refX="6" refY="6">
        <circle cx="6" cy="6" r="4" fill="#9cf0ed" stroke="#04101b" stroke-width="2"/>
      </marker>
      <pattern id="chart-hatch" patternUnits="userSpaceOnUse" width="9" height="9" patternTransform="rotate(45)">
        <path d="M0 0V9" stroke="#ff9e73" stroke-width="3"/>
      </pattern>
      <linearGradient id="chart-deck" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${at(0, -7.35)[1]}" y2="${at(0, 13.75)[1]}">
        <stop offset="0" stop-color="#1f5470"/><stop offset=".2" stop-color="#153c56"/><stop offset=".55" stop-color="#0d2639"/><stop offset="1" stop-color="#081826"/>
      </linearGradient>
      <linearGradient id="chart-wing" x1="0" y1="0" x2=".14" y2="1">
        <stop stop-color="#92b6c4"/><stop offset=".44" stop-color="#345f78"/><stop offset=".72" stop-color="#18405a"/><stop offset="1" stop-color="#0a2133"/>
      </linearGradient>
      <linearGradient id="chart-hull">
        <stop stop-color="#537483"/><stop offset=".32" stop-color="#e9e0c6"/><stop offset=".5" stop-color="#a3bbc1"/>
        <stop offset=".51" stop-color="#305870"/><stop offset="1" stop-color="#102a40"/>
      </linearGradient>
      <linearGradient id="chart-plume" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2b86b6" stop-opacity=".9"/><stop offset="1" stop-color="#0e4166" stop-opacity=".9"/></linearGradient>
      <linearGradient id="chart-shaft" gradientUnits="userSpaceOnUse" x1="${at(-6, -7.35)[0]}" y1="${at(-6, -7.35)[1]}" x2="${at(-4.4, 1.6)[0]}" y2="${at(-4.4, 1.6)[1]}">
        <stop offset="0" stop-color="#ffc676" stop-opacity=".46"/><stop offset=".5" stop-color="#ffa95a" stop-opacity=".16"/><stop offset="1" stop-color="#ff9d45" stop-opacity="0"/>
      </linearGradient>
      <radialGradient id="chart-aura">
        <stop offset="0" stop-color="#8fe9ff" stop-opacity=".42"/><stop offset=".5" stop-color="#4fb4dc" stop-opacity=".14"/><stop offset="1" stop-color="#4fb4dc" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="chart-tube"><stop offset="0" stop-color="#1c3a50"/><stop offset="1" stop-color="#1c3a50" stop-opacity="0"/></linearGradient>
      <linearGradient id="chart-tube-port" x1="1" x2="0"><stop offset="0" stop-color="#1c3a50"/><stop offset="1" stop-color="#1c3a50" stop-opacity="0"/></linearGradient>
    </defs>
    <path class="under" d="${line(outline.map(([x, z]) => [x, z, -.6]), true)}"/>
    <path d="${line(tube, true)}" fill="url(#chart-tube)"/><path d="${line(flip(tube), true)}" fill="url(#chart-tube-port)"/>
    ${reach.map((x, i) => `<path class="hoop" opacity="${(1 - i / 9).toFixed(2)}" d="${twin(hoop(x))}"/>`).join('')}
    <path class="deck" d="${line(outline, true)}" fill="url(#chart-deck)"/>
    <path d="${line(shaft, true)}" fill="url(#chart-shaft)"/>
    <path class="tile" d="${tiles}"/>
    <path class="grille" d="${grilles}"/>
    <path class="inlay-line" d="${curve([[.91, 1.66], [2.18, 1.66], [2.64, 1.32], [2.64, .5], [2.64, -.4], [2.64, -1.3], [2.64, -2.16], [2.64, -3.52], [4, -3.4], [4, -4.6]])}
      ${curve(flip([[.91, 1.66], [2.18, 1.66], [2.64, 1.32], [2.64, .5], [2.64, -.4], [2.64, -1.3], [2.64, -2.16], [2.64, -3.52], [4, -3.4], [4, -4.6]]))}
      ${twin([[.31, .12], [.31, 4.95]])}"/>
    <path class="bay" d="${bays}${twin([[2.77, 4.32], [2.77, 13.75]])}${twin([[7.75, 4.2], [4.5, 4.2]])}"/>
    <path class="seam" d="${line([[-8, seam - .2], [8, seam - .2]])}${line([[-8, seam + .2], [8, seam + .2]])}"/>
    ${closed ? `<path class="shut" d="${line(closed, true)}" fill="url(#chart-hatch)"/>` : ''}
    <path class="edge" d="${line(outline, true)}"/>

    <path class="glass" d="${line(pane, true)}"/>
    <path class="rail" d="${posts}"/><path class="rail top" d="${line([[-7.6, -7.35, .99], [7.6, -7.35, .99]])}"/>
    ${block(-7.5, 7.5, -7.9, -7.52, .3)}<path class="lamp" d="${sill}"/>
    <path class="course" d="${course}"/><path class="arch" d="${line(frame)}"/><path class="arch inner" d="${line(pane)}"/>
    <path class="nave" d="${line(nave)}"/>
    ${[-1, 1].map(s => block(4 * s - .9, 4 * s + .9, -5.56, -5, 1.05)).join('')}
    ${[-1, 1].map(s => block(s < 0 ? -8 : 6.8, s < 0 ? -6.8 : 8, -2.4, .4, .95)).join('')}
    <path class="reel" d="${[-1.65, -.35].map(z => line(arc(.44, -7.4, z, .95, 0, TAU, 28), true) + line(arc(.12, -7.4, z, .95, 0, TAU, 12), true)).join('')}
      ${[.52, .34, .1].map(r => line(arc(r, 7.4, -1, .95, 0, TAU, 28), true)).join('')}${line(arc(.09, 7.75, -1.4, .95, 0, TAU, 10), true)}"/>
    ${closed ? `<path class="bar" d="${line([[-8, seam, 0], [8, seam, 0], [8, seam, .9], [-8, seam, .9]], true)}" fill="url(#chart-hatch)"/>` : ''}

    <path class="plinth" d="${line(arc(1.95, 0, dais), true)}"/><path class="slot" d="${slots}"/>
    <path class="drum" d="${line([...arc(1.55, 0, dais, .37, -PI, 0, 36), ...arc(1.55, 0, dais, 0, 0, PI, 36)], true)}"/>
    <path class="crown" d="${line(arc(1.5, 0, dais, .4), true)}"/>
    <path class="khatam" d="${star.map(points => line(points, true)).join('')}${line(arc(1.05, 0, dais, .4), true)}"/>
    ${twinWings(now)}
    ${block(-.9, .9, -.56, 0, .95)}

    <g class="pier">${[-1, 1].map(s => block(s < 0 ? -8 : 4.5, s < 0 ? -4.5 : 8, 3.83, 4.17, .55)).join('')}</g>
    ${[-.53, -.11, .31].map(x => block(-6 - x - .19, -6 - x + .19, 6.2, 6.96, 1.25)).join('')}
    ${block(3.95, 5.25, 6.1, 7.1, .5)}${block(4.08, 5.12, 6.65, 7.1, 1.15, .5)}
    <path class="craft-shade" d="${shadow(blade)}${shadow(flip(blade).reverse())}${shadow(skin)}"/>
    <path class="blade low" d="${twin(under, true)}"/>
    <path class="blade" fill="url(#chart-wing)" d="${twin(blade, true)}"/>
    <path class="rib" d="${ribs}"/><path class="gilt thin" d="${twin(chord(.12))}"/>
    <path class="skin" fill="url(#chart-hull)" d="${line(skin, true)}"/><path class="rib" d="${frames}"/>
    <path class="canopy" d="${line([...canopy, ...flip(canopy).reverse()], true)}"/>
    <path class="gilt" d="${twin(lead)}${line([[0, 6.63, 1.3], [0, 7.6, 1.62]])}${line([[0, 11.6, 2.2], [0, 13.28, 2.1]])}"/>
    <path class="under-edge" d="${line(outline.filter(([, z]) => z > 12), false)}"/>`;
}

// ---- What the map says about a place. No line reveals a result: the words
// describe what stands there, and the state repeats only what the pilot was told.

const furniture = {
  rail: 'The rail along the great window.',
  gate: 'The left and right gates, side by side.',
  archive: 'The left and right inboxes.',
  recorder: 'The port-side tape deck, away from Vesper’s network.',
  main: 'The dispatch console, under the twin wings.',
  orrery: 'A brass model of the planets.',
  fuel: 'Three fuel pumps in the hangar.',
  plane: 'Your aircraft, parked in its bay.',
  rover: 'The service rover and its battery.',
};

export function account(id, { target, near, found, breach }) {
  const what = furniture[id], log = !Object.hasOwn(logs, id) ? '' : found.has(id) ? 'read' : 'waiting';
  if (!available(id, breach)) {
    return { state: 'sealed', status: 'Sealed', kind: 'Sealed', what, log, now: '', go: 'The lab crossing is sealed, so you cannot go there yet.' };
  }
  const here = id === near, tape = { read: 'You have read the flight log here.', waiting: 'A flight log is waiting here.', '': '' }[log];
  const go = here ? 'You are here.' : 'Choose it to go there.';
  if (id === target) {
    // In a lockdown the objective is already on the pilot's display, word for word.
    const now = breach ? objective('', breach, found)[2] + '.' : id === 'plane' ? 'Cleared for the Moon.' : tape;
    return { state: 'target', current: true, status: here ? 'Objective, you are here' : 'Objective', kind: 'Objective', what, log, now, go };
  }
  const kind = { read: 'Log read', waiting: 'Flight log' }[log] ?? (stations[id].lab ? 'Lab' : id === 'rover' ? 'Hangar' : 'Gallery');
  return { state: here ? 'here' : '', status: here ? 'You are here' : kind, kind, what, log, now: tape, go };
}

// ---- The instrument that holds either map.

const vector = 'http://www.w3.org/2000/svg';
function draw(parent, tag, attrs) {
  const el = document.createElementNS(vector, tag);
  for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, value);
  parent.append(el);
  return el;
}
function add(parent, tag, className, text = '') {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  parent.append(el);
  return el;
}

const octagon = 'M15.5 3.5h17l12 12v17l-12 12h-17l-12-12v-17Z';
// The eight point star of the tiles, kept for the objective alone.
const khatam = 'M' + Array.from({ length: 16 }, (_, i) => {
  const a = i * PI / 8, r = i % 2 ? 17.2 : 22.4;
  return (24 + r * sin(a)).toFixed(2) + ' ' + (24 - r * cos(a)).toFixed(2);
}).join('L') + 'Z';

function plate(parent, state) {
  const art = draw(parent, 'svg', { viewBox: '0 0 48 48', class: 'chart-plate', 'aria-hidden': 'true' });
  draw(art, 'path', { d: state === 'target' ? khatam : octagon, class: 'metal' });
  if (state === 'sealed') draw(art, 'path', { d: octagon, fill: 'url(#chart-hatch)', class: 'hatch' });
  if (state === 'done') for (const layer of ['tick back', 'tick']) draw(art, 'path', { d: 'm28.5 38 5.5 5.5L45 30.5', class: layer });
  return art;
}
// A log not yet read is an empty page. A log that was read is solid and ticked.
function page(parent, log) {
  const art = draw(parent, 'svg', { viewBox: '0 0 16 18', class: 'chart-log ' + log, 'aria-hidden': 'true' });
  draw(art, 'path', { d: 'M2 1.5h8l4 4v11H2Z', class: 'leaf' });
  draw(art, 'path', { d: log === 'read' ? 'M4.6 10.6 7 13l4.4-5.4' : 'M10 1.5v4h4', class: 'pen' });
  return art;
}
// The pilot's arrow for the key. On the map it lies on the deck in perspective.
function dart(parent) {
  const art = draw(parent, 'svg', { viewBox: '0 0 16 18', class: 'chart-dart', 'aria-hidden': 'true' });
  draw(art, 'path', { d: 'M8 1 14.5 16.5 8 12.8 1.5 16.5Z' });
}

const arrows = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };

export function openChart(content, { kind, view, art, places: stops, player, yaw, first, key, reduced, jump }) {
  // Each chart supplies its own formatted progress line. Share the remaining
  // translations between the button descriptions and the selected place.
  const places = stops.map(place => ({
    ...place, name: tr(place.name), kind: tr(place.kind), what: tr(place.what), go: tr(place.go),
  }));
  const chart = document.createElement('div');
  chart.className = 'chart ' + kind + '-chart' + (reduced ? ' still' : '');
  const stage = add(chart, 'div', 'chart-stage');
  const layers = ['sky', 'limb', 'plan'].map(name => add(stage, 'div', 'chart-layer ' + name));
  const plan = layers[2], drawing = add(plan, 'div', 'chart-drawing');
  const marks = add(plan, 'div', 'chart-places'), over = add(plan, 'div', 'chart-over');
  const detail = add(chart, 'section', 'chart-detail');
  detail.setAttribute('aria-label', tr('Selected place'));
  const emblem = add(detail, 'span', 'chart-emblem'), title = add(detail, 'h3', '');
  const status = add(detail, 'p', 'chart-status'), words = add(detail, 'p', 'chart-what'), go = add(detail, 'p', 'chart-go');
  const legend = add(chart, 'ul', 'chart-key');
  for (const [shape, text] of key) {
    const item = add(legend, 'li', shape);
    if (shape === 'you') dart(item);
    else if (shape === 'read' || shape === 'waiting') page(item, shape);
    else if (shape) plate(item, shape);
    item.append(tr(text));
  }

  const buttons = new Map(), byId = new Map(places.map(place => [place.id, place]));
  let now, course, spots = new Map(), held = null, hover = null;

  // The layers drift apart as the plate leans toward what the pilot looks at.
  function lean(x, y) {
    if (reduced) return;
    const reach = stage.clientWidth / 128;
    layers.forEach((layer, i) => {
      const k = [-.35, .4, 1][i] * reach;
      layer.style.transform = `translate(${round(-x * k)}px,${round(-y * k * .7)}px)`;
    });
  }
  function show(id) {
    const place = byId.get(id);
    for (const [name, item] of buttons) item.classList.toggle('lit', name === id);
    chart.classList.toggle('chosen', !!(hover || held));
    detail.className = 'chart-detail ' + place.state;
    emblem.replaceChildren();
    plate(emblem, place.state);
    emblem.append(glyph(id));
    title.textContent = place.name;
    status.textContent = place.kind;
    words.textContent = [place.what, place.now].filter(Boolean).join(' ');
    go.textContent = place.go;
    trace(place);
  }
  // Travel is one step, so its course is an arc over the deck, not a route.
  function trace(place) {
    if (!course) return;
    const { x, z } = place.stop, length = hypot(x - player.x, z - player.z);
    if (place.disabled || length < .8) return course.setAttribute('d', '');
    const points = Array.from({ length: 25 }, (_, i) => i / 24)
      .map(t => [player.x + (x - player.x) * t, player.z + (z - player.z) * t, .3 * length * 2 * t * (1 - t)]);
    course.setAttribute('d', pen(now.at).line(points));
  }
  // A focused button owns Enter. A parked pointer must not describe another stop.
  const settle = () => show(held ?? hover ?? first);

  for (const place of places) {
    const item = add(marks, 'button', 'chart-place ' + place.state);
    item.type = 'button';
    item.dataset.jump = place.id;
    item.disabled = place.disabled;
    if (place.current) item.setAttribute('aria-current', 'step');
    item.setAttribute('aria-description', [place.what, place.now, place.disabled && place.go].filter(Boolean).join(' '));
    const mark = add(item, 'span', 'chart-mark');
    plate(mark, place.state);
    mark.append(glyph(place.id));
    if (place.log) page(mark, place.log);
    if (place.order) add(mark, 'b', 'chart-order', place.order + ' ');
    const name = add(item, 'span', 'chart-name', place.name);
    name.append(' ');
    // The current-location aside can collapse independently on narrow maps.
    // Split the source, since other languages use different punctuation.
    const [status, aside] = place.status.split(', ');
    const note = add(name, 'small', place.quiet ? 'quiet' : '', tr(status));
    if (aside) add(note, 'span', 'chart-aside', tr(', ' + aside));
    item.addEventListener('click', () => jump(place.id));
    item.addEventListener('focus', () => {
      held = place.id;
      hover = null;
      settle();
      const spot = spots.get(place.id);
      lean((spot.x / now.w - .5) * 1.4, (spot.y / now.h - .5) * 1.4);
    });
    item.addEventListener('blur', () => { held = null; settle(); });
    buttons.set(place.id, item);
  }
  // A disabled button swallows pointer events, so the stage finds the place.
  stage.addEventListener('pointermove', event => {
    const box = stage.getBoundingClientRect(), x = event.clientX - box.left, y = event.clientY - box.top;
    if (event.pointerType !== 'touch') lean(2 * x / box.width - 1, 2 * y / box.height - 1);
    let next = event.target.closest?.('[data-jump]')?.dataset.jump ?? null, reach = 30;
    if (!next) for (const [id, spot] of spots) {
      const gap = hypot(spot.x - x, spot.y - y);
      if (gap < reach) { next = id; reach = gap; }
    }
    if (next !== hover) { hover = next; settle(); }
  });
  stage.addEventListener('pointerleave', () => { hover = null; settle(); lean(0, 0); });

  function lay() {
    const box = chart.getBoundingClientRect(), rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    if (!box.width || !box.height) return;
    // The shape of the whole face decides where its parts go, then the stage is measured.
    const shape = chart.dataset.shape = shapeOf(box.width, box.height, rem);
    const w = round(stage.clientWidth), h = round(stage.clientHeight);
    if (now?.w === w && now.h === h && now.rem === rem) return;
    now = { ...view(w, h, rem, shape), rem };
    spots = new Map(now.places.map(spot => [spot.id, spot]));
    // Only fixed drawing instructions and numbers enter these templates. Every
    // word on the map is a text node, and the native buttons own all travel.
    const [sky, limb, ground] = art(now);
    layers[0].innerHTML = sheet(w, h, sky);
    layers[1].innerHTML = sheet(w, h, limb);
    drawing.innerHTML = sheet(w, h, ground);
    const canvas = drawing.firstElementChild, { spot, line, arc } = pen(now.at);

    for (const place of places) {
      const { x, y, side } = spots.get(place.id), foot = place.foot;
      const pin = draw(canvas, 'g', { class: 'chart-pin ' + place.state });
      if (foot) draw(pin, 'path', { class: 'base', d: line(arc(.12, ...foot, 0, TAU, 12), true) });
      if (foot) draw(pin, 'path', { class: 'stem', d: 'M' + spot(foot) + 'L' + x.toFixed(1) + ' ' + y.toFixed(1) });
      const item = buttons.get(place.id);
      // Only a lateral name can swap sides to clear the pilot. Bringing an
      // overhead name down again would cover the next mark on a narrow face.
      item.dataset.side = side === 'above' || side === 'below' ? side : place.side ?? side;
      item.style.left = x + 'px';
      item.style.top = y + 'px';
    }
    // A name over a mark at the edge of a tall face slides back into view.
    for (const { id, x } of now.places) {
      const name = buttons.get(id).lastElementChild, half = name.offsetWidth / 2 + 4;
      const shift = shape === 'tall' && /above|below/.test(buttons.get(id).dataset.side) ? max(0, half - x) - max(0, x + half - w) : 0;
      name.style.transform = shift ? `translateX(${round(shift)}px)` : '';
    }
    // The pilot looks along -Z at zero yaw and turns toward -X as it grows.
    const pose = (right, ahead) => [player.x + right * cos(yaw) - ahead * sin(yaw), player.z - right * sin(yaw) - ahead * cos(yaw), .02];
    const size = max(1, (shape === 'short' ? 24 : 30) / now.at.scale), [px, py] = now.at(player.x, player.z);
    const beam = draw(draw(canvas, 'defs', {}), 'radialGradient', { id: 'chart-beam', gradientUnits: 'userSpaceOnUse', cx: px, cy: py, r: 3.6 * size * now.at.scale });
    draw(beam, 'stop', { offset: 0, 'stop-color': '#9cf0ed', 'stop-opacity': .62 });
    draw(beam, 'stop', { offset: 1, 'stop-color': '#9cf0ed', 'stop-opacity': 0 });
    const sight = Array.from({ length: 13 }, (_, i) => (i / 12 - .5) * 1.15).map(a => pose(3.6 * size * sin(a), 3.6 * size * cos(a)));
    draw(canvas, 'path', { class: 'sight', fill: 'url(#chart-beam)', d: line([pose(0, 0), ...sight], true) });
    course = draw(canvas, 'path', { class: 'chart-course' });
    if (kind === 'deck') course.setAttribute('marker-end', 'url(#chart-stop)');
    // The ring stays on the floor beneath names and glyphs. Only the arrow
    // crosses above them, so the pilot stays visible without crossing out text.
    draw(canvas, 'path', { class: 'chart-footing', d: line(arc(.86 * size, player.x, player.z, .02, 0, TAU, 40), true) });
    over.innerHTML = sheet(w, h, '');
    const you = draw(over.firstElementChild, 'g', { class: 'chart-position' });
    draw(you, 'path', { class: 'arrow', d: line([[0, .78], [.52, -.5], [0, -.2], [-.52, -.5]].map(([a, b]) => pose(a * size, b * size)), true) });
    settle();
  }

  content.replaceChildren(chart);
  lay();
  const watch = new ResizeObserver(() => { if (chart.isConnected) lay(); });
  watch.observe(chart);

  // Arrow keys work from anywhere on this face. The first press picks up the
  // place already described, and Tab still visits every open place in order. A
  // click on the plate drops focus to the page, so the page has to listen.
  const host = content.closest('dialog');
  function steer(event) {
    if (!chart.isConnected || (host && !host.open)) return;
    const step = arrows[event.key];
    if (!step || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    const open = now.places.filter(({ id }) => !byId.get(id).disabled);
    const next = held ? neighbour(open, spots.get(held), ...step)?.id : byId.get(first).disabled ? open[0]?.id : first;
    if (next) buttons.get(next).focus();
  }
  document.addEventListener('keydown', steer);
  // Replacing the panel contents can happen before the first resize, and a
  // touch player may never press another key to release a detached chart.
  const lifetime = new MutationObserver(() => {
    if (chart.isConnected) return;
    document.removeEventListener('keydown', steer);
    watch.disconnect();
    lifetime.disconnect();
  });
  lifetime.observe(content, { childList: true });
}

export function renderChart(content, { player, yaw, target, near, found, breach, jump, reduced }) {
  const pilot = { target, near, found, breach };
  // The Main name lies to starboard unless the pilot stands on that side.
  const crowded = player.x > 2.5 && player.z > seam && player.z < 2.5;
  const places = deckOrder.map(id => {
    const facts = account(id, pilot), [x, z] = flags[id];
    return { ...facts, id, name: stations[id].name, now: tr(facts.now), stop: stations[id], foot: seats[id] && [x, z, seats[id]],
      disabled: facts.state === 'sealed', quiet: !facts.state, side: id === 'main' && crowded ? 'port' : undefined };
  });
  const key = [['you', 'You'], ['target', 'Objective'], ['waiting', 'Flight log'], ['read', 'Log read']];
  if (breach) key.push(['sealed', 'Lab crossing sealed']);
  key.push(['', 'Each floor tile is 2 m']);
  openChart(content, {
    kind: 'deck', places, player, yaw, key, reduced, jump, view: deckView,
    first: target ?? near ?? 'main',
    art: now => [deckSky(now), limbPlate(now.at, { z: dais, equator: 12.4 }), deckPlan(now, breach ? breach === 'rail' ? 'deck' : 'lab' : '')],
  });
}
