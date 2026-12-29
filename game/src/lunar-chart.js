import { lunarStops } from './lunar-motion.js';
import { lunarSunDirection } from './lunar-light.js';
import { horizonSlopes } from './lunar-bake.js';
import { domeProfile, westSites, eastSites, collectorBank, collectorYaw, collectorPitch } from './lunar-site.js';
import { lens, fit, pen, limbPlate, stars, spark, openChart } from './chart.js';
import { tr } from './locale.js';

const { PI, sin, cos, round, min, max } = Math;
const TAU = 2 * PI;

// The consoles are worked in this order. The floor lights run from the landing
// circle to the working side of each rack, and on to the next one.
const circuits = Object.freeze({
  relay: { track: [[-1.6, 9.6], [-8, 4.65]], completed: 'Air on local power', what: 'The switches for the uplink and the air pumps.' },
  witness: { track: [[-7.6, 4.15], [7.6, 4.15]], completed: 'Key released', what: 'The local recorders and their records.' },
  core: { track: [[7.93, 3.95], [4, 3.95], [.21, -6.48]], completed: 'Battery removed', what: 'Vesper’s rack and its cold storage.' },
});
export const lunarOrder = Object.freeze(Object.keys(circuits));

// Keep the account in English for callers inspecting the route. Only the
// interactive chart formats progress in the pilot's language.
function progress(order, previous) {
  return `Step\u00a0${order}\u00a0of\u00a0${lunarOrder.length}.` + (previous ? ` It comes after ${previous}.` : '');
}

function chartProgress(order, previous) {
  return tr('Step\u00a0{0}\u00a0of\u00a0{1}.', order, lunarOrder.length) +
    (previous ? tr(' It comes after {0}.', tr(previous)) : '');
}

// Without a target every console is finished.
export function lunarAccount(id, { target, near }, describe = progress) {
  const step = lunarOrder.indexOf(id), phase = lunarOrder.indexOf(target);
  const state = step === phase ? 'target' : phase < 0 || step < phase ? 'done' : 'later';
  const status = { target: 'Objective', done: circuits[id].completed, later: 'Pending' }[state];
  const previous = state === 'later' ? lunarStops[lunarOrder[step - 1]].name : '';
  const here = id === near;
  return { state, order: step + 1, status: status + (here ? ', you are here' : ''), kind: status, what: circuits[id].what,
    go: here ? 'You are here.' : 'Choose it to go there.', now: describe(step + 1, previous) };
}

// The regolith falls away behind the domes, a little past the first of them.
const ridge = -25;
const flags = { relay: [-8, 2, 3.9], witness: [8, 2, 3.9], core: [0, -9, 4.1] };
const rackTop = 2.15;

export function lunarView(w, h, rem = 16, shape = 'wide') {
  const tall = shape === 'tall', short = shape === 'short';
  const project = lens(tall ? 54 : short ? 27 : 38, 1.5);
  const box = tall ? { x: .9 * rem, w: w - 1.8 * rem, y: 1.2 * rem, h: h - 2.4 * rem }
    : short ? { x: w * (w < 46 * rem ? .35 : .4), w: w * .5, y: 1.2 * rem, h: h - 2 * rem }
      : { x: w * .27, w: w * .56, y: rem, h: h - 2.2 * rem };
  const at = fit(project, [[-14, 16, -.6], [14, 16, -.6], [-14, -13, 0], [14, -13, 0], [0, -13, short ? 7 : 11]], box);
  // Clear the pilot's arrow even when they walk right up to the rack.
  // Reserve headroom for the core name on unusually short portrait stages.
  const lift = tall ? max(0, min(12, (15 - at.scale) * 3, at(...flags.core)[1] - 5.8 * rem)) : 0;
  const places = lunarOrder.map(id => {
    const [x, y] = at(...flags[id]);
    // At large text sizes separate the side captions from the numbered
    // core mark. The pins still lead back to the actual console positions.
    const shift = tall && id !== 'core' ? min(12, max(0, (20 * rem - w) * .075)) : 0;
    const above = tall || (short && id === 'core' && w < 46 * rem);
    return { id, x: x + (id === 'relay' ? -shift : shift), y: y - lift, side: above ? 'above' : id === 'relay' ? 'port' : 'starboard' };
  });
  return { at, places, w, h };
}

// Morning on the Moon: the Sun is low over the port bow, so every shadow runs
// aft and to starboard. Compress their length to keep the plan legible.
const sun = Math.atan2(lunarSunDirection.z, lunarSunDirection.x);
const drop = .8;

function moonSky({ at, w, h }) {
  // Frame Earth in the gap between the crown and the first dome. The height
  // of that gap changes with lens tilt, even on two screens of equal width.
  const limb = at(0, ridge)[1], roof = at(13.1, -15.65, 5.5)[1];
  const size = min(92, w * .1, h * .08, max(14, min(limb * .34, roof * .4)));
  const ex = min(w * .865, at(13.6, -20, 6)[0]), ey = max(size + 5, min(limb * .43, roof * .48));
  const sx = w < h * 1.1 ? w * .115 : w * .2, sy = max(18, limb * .45);
  // Weather in thin bands along the parallels of a globe that leans to starboard.
  const band = (lat, from, to, thick) => {
    const edge = l => Array.from({ length: 13 }, (_, i) => i / 12).map(t => {
      const lon = from + (to - from) * t, y = l + thick * .5 * sin(t * 9 + lat * 7) * (l > lat ? 1 : .4);
      const a = cos(y) * sin(lon), b = sin(y) * .9 - cos(y) * cos(lon) * .43;
      return `${(ex + size * (a * .92 + b * .39)).toFixed(1)} ${(ey - size * (b * .92 - a * .39)).toFixed(1)}`;
    });
    return 'M' + [...edge(lat), ...edge(lat + thick).reverse()].join('L') + 'Z';
  };
  let cloud = '', seed = 5;
  const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 32; i++) {
    const lat = 1.25 - 2.5 * next(), from = -1.4 + 2 * next();
    cloud += band(lat, from, from + .16 + .6 * next() ** 2, .02 + .07 * next());
  }
  const ice = band(1.22, -1.5, 1.5, .3) + band(-1.5, -1.5, 1.5, .26);
  return `<defs>
      <radialGradient id="luna-earth" cx=".17" cy=".32" r=".7">
        <stop offset="0" stop-color="#d9f7ff"/><stop offset=".22" stop-color="#5ab3db"/><stop offset=".6" stop-color="#154c86"/><stop offset="1" stop-color="#091f45"/>
      </radialGradient>
      <radialGradient id="luna-air"><stop offset=".88" stop-color="#a0e6ff" stop-opacity=".72"/><stop offset="1" stop-color="#398af7" stop-opacity="0"/></radialGradient>
      <radialGradient id="luna-sun"><stop offset=".11" stop-color="#fffdf4"/>
        <stop offset=".18" stop-color="#fff0cd" stop-opacity=".29"/><stop offset="1" stop-color="#cfdbe4" stop-opacity="0"/></radialGradient>
      <clipPath id="luna-disc"><circle cx="${ex}" cy="${ey}" r="${size}"/></clipPath>
    </defs>
    ${stars(w, limb + .3 * h, round(w / 7), 11)}
    <circle cx="${sx}" cy="${sy}" r="${size * 1.6}" fill="url(#luna-sun)"/><path fill="#fff" d="${spark(sx, sy, size, .045)}"/>
    <circle cx="${ex}" cy="${ey}" r="${size * 1.12}" fill="url(#luna-air)"/>
    <circle cx="${ex}" cy="${ey}" r="${size}" fill="url(#luna-earth)"/>
    <g clip-path="url(#luna-disc)">
      <path d="${cloud}" fill="#fff" fill-opacity=".5"/><path d="${ice}" fill="#fff" fill-opacity=".8"/>
      <path transform="translate(${ex} ${ey}) rotate(17)" d="M0 ${-size}A${size * .22} ${size} 0 0 0 0 ${size}A${size} ${size} 0 0 0 0 ${-size}Z" fill="#020b1b" fill-opacity=".89"/>
    </g>`;
}

// Survey positions from makeSurface in lunar-terrain.js. The smaller impacts
// are rounded to a decimetre so opening the chart needs no terrain rebuild.
const craters = [
  [-12, -30, 9], [15, -24, 5.7], [-28, -4, 6.3], [32, 8, 10], [6, 33, 11], [-23, 24, 5],
  [-23, 6.2, 2.8], [-16.4, 13.3, 1.5], [14.5, -15.4, 1.4], [-34, -12.9, 3.7],
  [-33.7, 5.6, 2.2], [39.6, -15.6, 3], [15.3, -17.3, 1.8], [-16.6, 21.1, 3],
  [-29.7, 2.9, 1.9], [-41.3, -12.3, 2.7], [34, -17.8, 3.1], [4.9, -23.7, 4.1],
];

// Fold the measured skyline onto the curved brass plate. Convert the
// forward slopes to radial slopes so a peak at either edge keeps its height.
const skyline = horizonSlopes.map((slope, i) => {
  const x = i - (horizonSlopes.length - 1) / 2;
  return [x, max(.04, (slope / Math.hypot(1, x / 28) - 120) / 218)];
});

function basin(scale, cx, cy, radius) {
  const relief = max(0, min(5.7 * scale, (cy - radius) * .86));
  const { line } = pen((x, height) => {
    const u = x * scale;
    return [cx + u, cy - Math.sqrt(max(0, radius * radius - u * u)) - height * relief];
  });
  // Only the west faces see sunlight. Their spurs run down to the plain
  // while the eastern slopes merge into a single stretch of shadow.
  let scarps = '';
  for (let i = 1; i < skyline.length; i++) {
    const [left, low] = skyline[i - 1], [x, high] = skyline[i];
    if (high - low < .03) continue;
    const spur = max(.25, 2.2 * high);
    scarps += line([skyline[i - 1], skyline[i], [x - spur * .35, high * .8],
      [x - spur * .4, high * .65], [left - spur, high * .27],
      [left + .21 - spur * .72, high * .57], [left - spur * .41, low * .81]], true);
  }
  const bed = level => line(skyline.map(([x, y]) => [x - level * y, y * level - .04]));
  return `<path fill="#1a2533" d="${line([...skyline, [56, -1], [-56, -1]], true)}"/>
    <path fill="none" stroke="#98b8c6" stroke-opacity=".23" stroke-width=".8" d="${bed(.72)}${bed(.45)}"/>
    <path fill="none" stroke="#cdd4d3" stroke-opacity=".64" d="${line(skyline)}"/>
    <path fill="url(#luna-fault)" fill-opacity=".48" d="${scarps}"/>`;
}

function moonGround(now) {
  const { at, w, h } = now, { line, arc } = pen(at);
  const [cx, limb] = at(0, ridge), r = max(1.5 * w, 1.35 * h), cy = limb + r;
  const rays = 32;
  let bowls = '', shade = '', glint = '', ejecta = '', slope = '', crest = '', seed = 41;
  const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pit = (x, z, size) => {
    // Skip distant impacts under a portrait crop, advancing both samples
    // of every ray so that all the visible ejecta stay fixed after a turn.
    const [px, py] = at(x, z), extent = size * at.scale * 3;
    if (px < -extent || px > w + extent || py < -extent || py > h + extent) {
      if (size >= 3) for (let i = 0; i < rays; i++) { next(); next(); }
      return;
    }
    // The four crescents share one semicircle. A small rim needs fewer
    // segments to keep its chord error under a pixel on the instrument.
    const count = size < 1 ? 6 : min(20, max(8, Math.ceil(2 * Math.sqrt(size * at.scale))));
    const steps = Array.from({ length: count + 1 }, (_, i) => {
      const a = (i / count - .5) * PI;
      return [cos(a), sin(a)];
    });
    const crescent = (radius, bearing, k) => {
      const dx = radius * cos(bearing), dz = radius * sin(bearing);
      const point = (u, v) => [x + u * dx - v * dz, z + u * dz + v * dx];
      return line([...steps.map(([u, v]) => point(u, v)), ...steps.map(([u, v]) => point(k * u, v)).reverse()], true);
    };
    bowls += line(arc(size, x, z, 0, 0, TAU, count * 2), true);
    shade += crescent(size, sun, -.32);
    glint += crescent(size, sun + PI, size < 1 ? .69 : .91);
    if (size < 1) return;
    // Low light strikes the outer lip and the opposing inner scarp. Keep
    // their two arcs offset so the hollow reads as a depression, not a hill.
    slope += crescent(size * .91, sun + PI, .55);
    crest += crescent(size * 1.085, sun, .92);
    if (size < 3) return;
    for (let i = 0; i < rays; i++) {
      const angle = (i + next() * .6) * TAU / rays;
      const ray = (r, da) => [x + size * r * cos(angle + da), z + size * r * sin(angle + da)];
      ejecta += line([ray(1, -.05), ray(1.2 + next() ** 2 * .85, .02), ray(1, .08)], true);
    }
  };
  for (const crater of craters) pit(...crater);
  for (let i = 0; i < 190; i++) {
    const x = (next() - .5) * 84, z = ridge + next() * 56, size = .16 + .75 * next() ** 4;
    if (Math.abs(x) > 17.5 || z > 17.5 || z < -17) pit(x, z, size);
  }
  // The cast shadow of an upright thing: its foot, joined to its shadowed top.
  const cast = (x, z, foot, high, top = foot) => {
    const away = sun + PI, dx = drop * high * -cos(sun), dz = drop * high * -sin(sun);
    return line([...arc(foot, x, z, 0, away + PI / 2, away + 1.5 * PI, 18), ...arc(top, x + dx, z + dz, 0, away - PI / 2, away + PI / 2, 18)], true);
  };
  // The outline of a solid is the hull of its points once they are on the screen.
  const outline = points => {
    const seen = points.map(p => at(...p)).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const side = list => list.reduce((run, p) => {
      while (run.length > 1) {
        const [a, b] = run.slice(-2);
        if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0) break;
        run.pop();
      }
      run.push(p);
      return run;
    }, []);
    return 'M' + [...side(seen), ...side(seen.reverse())].map(p => p.map(n => n.toFixed(1)).join(' ')).join('L') + 'Z';
  };
  // Only the two sites this side of the engraved horizon are visible.
  const domes = [...eastSites, ...westSites].filter(([, z, radius]) => radius && z >= ridge);
  const [lockX, lockZ] = westSites[0];
  const dome = (x, z, size, spring, rise) => {
    const az = (a, r, h) => [x + r * sin(a), z + r * cos(a), h];
    const seam = (r, h, arcLength = PI) => arc(r, x, z, h, 0, arcLength, 24);
    const body = [...seam(size, spring), ...seam(size, 0).reverse()];
    const roof = outline(domeProfile.flatMap(([r, h]) => seam(size * r, spring + rise * h, TAU)));
    let ribs = '', lights = '', posts = '';
    for (let i = 0; i < 8; i++) {
      const a = i * PI / 4 + PI / 8;
      // Stop far ribs at the tangent to the roof. Engraving a line through
      // the rim would make an opaque pressure shell look transparent.
      const far = cos(a) < -.25, top = far ? 3 : 0;
      ribs += line(domeProfile.slice(top).map(([r, h]) => az(a, size * r, spring + rise * h)));
      if (far) continue;
      posts += line([az(a, size, 0), az(a, size, spring)]);
      const pane = a - PI / 8;
      lights += line([az(pane - .15, size, spring - .5), az(pane + .15, size, spring - .5)]);
    }
    return `<path fill="#102438" stroke="#8d9ba3" d="${line(body, true)}"/>
      <path stroke="#93a5ae" d="${posts}"/><path class="lit-window" d="${lights}"/>
      <path class="shell" fill="url(#luna-shell)" d="${roof}"/>
      <path class="rib" d="${ribs}"/><path stroke="#e7b16b" stroke-width="1.7" d="${line(seam(size, spring))}"/>
      <path fill="#142b40" stroke="#c78d51" d="${line(seam(size * .095, spring + rise, TAU), true)}"/>`;
  };
  // The western lock looks towards the landing rose. Carry the two tread
  // strips out of the door in that direction, clear of the solar banks.
  const vehicleLock = () => {
    const yaw = Math.atan2(-lockX, 12 - lockZ), c = cos(yaw), s = sin(yaw);
    const p = (u, d, height) => [lockX + u * c + d * s, lockZ - u * s + d * c, height];
    const panel = points => line(points.map(v => p(...v)), true);
    const front = [[-3.9, 0], [-3.9, 3.55], [-2.95, 4.55], [2.95, 4.55], [3.9, 3.55], [3.9, 0]];
    const cap = d => front.map(([u, y]) => p(u, d, y));
    const roof = outline([...cap(-2.5), ...cap(2.5)]);
    const ramp = panel([[-2.38, 2.6, .7], [2.38, 2.6, .7], [2.38, 6.2, -.6], [-2.38, 6.2, -.6]]);
    let lights = '', tracks = '', leaves = '', braces = '';
    for (const side of [-1, 1]) {
      lights += line([p(.14 * side, 2.52, 4.13), p(2.38 * side, 2.52, 4.13)]);
      tracks += line([p(1.39 * side, 2.6, .7), p(1.39 * side, 6.2, -.6)]);
      const door = [[.05, .7], [.05, 3.62], [2.3, 3.62], [2.85, 3.08], [2.85, .7]];
      leaves += line(door.map(([x, h]) => p(side * x, 2.54, h)), true);
      braces += line([p(2.76 * side, 2.55, 1.06), p(.55 * side, 2.55, 2.95)]);
    }
    const straps = [-1.6, 0, 1.6].map(d => line(cap(d).slice(1, 4))).join('');
    return `<path class="shell" fill="url(#luna-shell)" d="${roof}"/>
      <path class="rib" d="${straps}"/>
      <path fill="#152a40" stroke="#c59a5e" stroke-width="1.5" d="${line(cap(2.5), true)}"/>
      <path fill="#314558" stroke="#bed2d5" d="${leaves}"/>
      <path stroke="#b3c5d1" d="${braces}"/><path stroke="#9fe7f5" stroke-width="2" d="${lights}"/>
      <path fill="#172839" stroke="#c8b59a" d="${ramp}"/>
      <path stroke="#d3a562" stroke-width="1.6" d="${tracks}"/>`;
  };
  const tank = x => {
    const hoop = (z, r = 2.22, full = false) => Array.from({ length: 25 }, (_, i) => {
      const a = i * (full ? TAU : PI) / 24;
      return [x + r * cos(a), z, 2.65 + r * sin(a)];
    });
    const jacket = (back, front) => line([...hoop(back), ...hoop(front).reverse()], true);
    const bands = [3.79, 5.2, 8.8, 10.21].map(z => line(hoop(z))).join('');
    const feed = [-1, 1].map(s => line([[x + s * .89, 3.7, 4.7], [x + s * .89, 10.3, 4.7]])).join('');
    return `<path class="shell" fill="url(#luna-shell)" d="${jacket(3, 11)}"/>
      <path fill="#173958" stroke="#d2a669" d="${jacket(5.5, 8.5)}"/>
      <path stroke="#8196a3" stroke-width="1.5" d="${bands}"/>
      <path stroke="#ecbc7e" d="${feed}"/>
      <path class="cap" d="${line(hoop(11, 2.22, true), true)}"/>
      <path fill="#25425a" stroke="#849fb1" d="${line(hoop(11, 1.74, true), true)}"/>
      <path fill="#c4c7bc" stroke="#e9b577" d="${line(hoop(11, .81, true), true)}"/>
      <path stroke="#c09052" stroke-width="2" d="${line([[x - .84, 11, 3.49], [x + .84, 11, 1.81]])}"/>`;
  };
  const masts = [[-12, -23, 5], [-14, -24, 3.6], [21, -18, 4.5]];
  // Six banks of four collectors. The footprint and the face use the same
  // four corners, including both the pitch and yaw of the real mount.
  let panels = '', feet = '';
  const c = cos(collectorYaw), s = sin(collectorYaw), lean = sin(collectorPitch), rise = cos(collectorPitch);
  for (const side of [-1, 1]) {
    for (let bank = 0; bank < 3; bank++) {
      const [x, y, z] = collectorBank(side, bank);
      const end = (u, v) => [x + c * u + s * lean * v, z - s * u + c * lean * v, y + rise * v];
      const corners = [end(-3.36, -2.25), end(3.36, -2.25), end(3.36, 2.25), end(-3.36, 2.25)];
      feet += line(corners.map(([x, z, h]) => [x - drop * h * cos(sun), z - drop * h * sin(sun)]), true);
      const stays = [-2.5, 2.5].map(u => {
        const [x, z] = end(u, -2.25);
        return line([[x, z], end(u, -2.25)]) + line([[x, z], end(0, -2.25)]);
      }).join('');
      const ribs = [-1.68, 0, 1.68].map(u => line([end(u, -2.25), end(u, 2.25)])).join('');
      const bars = [-1.12, 0, 1.12].map(v => line([end(-3.36, v), end(3.36, v)])).join('');
      panels += `<path stroke="#a3bac8" stroke-width="1.5" d="${stays}"/>
        <path fill="url(#luna-fin)" stroke="#9aaeb6" d="${line(corners, true)}"/>
        <path stroke="#90c0d7" stroke-opacity=".45" stroke-width=".8" d="${ribs}${bars}"/>
        <path stroke="#e5bd8a" stroke-width="1.4" d="${line(corners.slice(2))}"/>`;
    }
  }
  const shadows = domes.map(([x, z, s, h, roof]) => cast(x, z, s, h + roof, s * .5)).join('') +
    cast(lockX, lockZ, 3.81, 4.55) + masts.map(([x, z, s]) => cast(x, z, .12, s, .05)).join('') +
    [-19, 19].map(x => line([[x - 2.16, 3], [x + 2.16, 3], [x + 4.6, 5.6], [x + 4.6, 13.6], [x + .3, 13.6], [x - 2.16, 11]], true)).join('') + feet;
  return `<defs>
      <clipPath id="luna-clip"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath>
      <linearGradient id="luna-fault" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#a3abb1"/><stop offset=".46" stop-color="#556573"/><stop offset="1" stop-color="#252f3b"/>
      </linearGradient>
      <radialGradient id="luna-dust" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${r}">
        ${[[-1.1 * h, '#121921'], [-.62 * h, '#232e3a'], [-.3 * h, '#444f5c'], [-.08 * h, '#737d87'], [-8, '#a8a8a1'], [0, '#fff2d8']]
    .map(([d, color]) => `<stop offset="${max(0, (r + d) / r).toFixed(4)}" stop-color="${color}"/>`).join('')}
      </radialGradient>
      <linearGradient id="luna-shell" x1=".08" y1=".1" x2=".95" y2=".75">
        <stop offset="0" stop-color="#fbfaf4"/><stop offset=".44" stop-color="#c3c4c1"/><stop offset=".5" stop-color="#7d8185"/><stop offset=".55" stop-color="#1f2329"/><stop offset="1" stop-color="#12151a"/>
      </linearGradient>
      <linearGradient id="luna-fin" x1="0" y1="0" x2=".16" y2="1">
        <stop offset="0" stop-color="#365673"/><stop offset=".48" stop-color="#15334b"/><stop offset="1" stop-color="#060f1c"/>
      </linearGradient>
    </defs>
    ${basin(at.scale, cx, cy, r)}
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#luna-dust)"/>
    <g clip-path="url(#luna-clip)">
      <path fill="#fff4df" fill-opacity=".14" d="${ejecta}"/>
      <path class="bowl" d="${bowls}"/><path class="pit" d="${shade}"/>
      <path fill="#e0d5c2" fill-opacity=".32" d="${slope}"/>
      <path fill="#fff5da" fill-opacity=".68" d="${crest}"/>
      <path class="glint" d="${glint}"/><path class="cast" d="${shadows}"/>
    </g>
    ${limbPlate(at, { z: 1.5, equator: 14.6 })}
    ${masts.map(([x, z, s]) => `<path class="mast" d="${line([[x, z], [x, z, s]])}${line([[x - .7, z, s * .8], [x + .7, z, s * .8]])}${line([[x - .45, z, s * .92], [x + .45, z, s * .92]])}"/>`).join('')}
    ${domes.map(d => dome(...d)).join('')}
    ${vehicleLock()}${panels}
    ${tank(-19)}${tank(19)}`;
}

// Match the pad's brass rose, including the open sector where the first
// circuit leaves for the relay. Omit minor strokes below phone resolution.
function landingRose(at) {
  const { line, arc } = pen(at);
  const point = (i, r) => [r * sin(i * TAU / 64), 12 + r * cos(i * TAU / 64)];
  const petals = Array.from({ length: 16 }, (_, i) => point(4 * i, i % 2 ? 2.04 : 2.72));
  let marks = '', lamps = '';
  for (let i = 0; i < 64; i++) {
    if (i >= 36 && i <= 41) continue;
    if (at.scale >= 14 || i % 2 === 0) marks += line([point(i, i % 4 ? 3.26 : 3.12), point(i, 3.45)]);
    if (i % 4 === 0) lamps += line([point(i - .46, 3.62), point(i + .46, 3.62)]);
  }
  const rim = arc(3.06, 0, 12, 0, -19.5 * TAU / 64, 38.5 * TAU / 64);
  return `<path class="pad" d="${line(petals, true)}"/><path class="seam" d="${line(rim)}"/>
    <path stroke="#e6e5d9" d="${marks}"/><path class="current" d="${lamps}"/>`;
}

// A small-scale tracing of the six tip positions and sweeps in lunar-crown.
// Draw each vane as one foil, with its two coolant lines merged at map scale.
const vaneTips = [
  [1.58, 11.75, .235], [3.84, 9.52, .19], [5.84, 7.31, .225],
  [7.68, 6.82, .28], [9.36, 6.28, .34], [10.57, 5.54, .4],
];

function coreFan({ at, places, rem }, target) {
  // As the lens stands up in portrait, let the vanes rise into the strip
  // of sky above the core name. Their roots stay fixed across all tilts.
  const [cx, cy] = at(0, -20.25, 2), spanX = at(1, -20.25, 2)[0] - cx;
  const spanY = min(spanX, max(0, cy - 12) / vaneTips[0][1]);
  const { twin } = pen((x, y) => [cx + spanX * x, cy - spanY * y]);
  const active = lunarOrder.indexOf(target);
  const rim = r => Array.from({ length: 18 }, (_, i) => {
    const a = .39 + i * .12;
    return [r * sin(a), r * cos(a)];
  });
  const mount = twin([...rim(5.62), ...rim(4.9).reverse()], true);
  let blades = '', veins = '';
  for (const [i, [tx, ty, sweep]] of vaneTips.entries()) {
    const angle = .46 + i * .171, x = 5.24 * sin(angle), y = 5.24 * cos(angle);
    const dx = tx - x, dy = ty - y, span = Math.hypot(dx, dy);
    const vane = (t, width = 0) => {
      const bow = sweep * t * (1 - t * t) + width / span;
      return [x + dx * t + dy * bow, y + dy * t - dx * bow];
    };
    blades += twin([vane(0, -.25), vane(.38, -.44), vane(.68, -.4), vane(1),
      vane(.68, .4), vane(.38, .44), vane(0, .25)], true);
    if (active >= 0 && Math.floor(i / 2) >= active) veins += twin([vane(.07), vane(.38), vane(.68), vane(.96)]);
  }
  // The vanes wrap around an eyepiece. Keep this face circular at every
  // lens tilt, just as the numbered instrument marks face the viewer.
  const pin = places.find(place => place.id === 'core');
  const limit = pin.y - (pin.side === 'above' ? 5.6 : 2.4) * rem;
  const r = min(3.5 * spanX, 3.65 * spanY, (limit - cy + 5.7 * spanY) / 2);
  const centre = min(cy - 1.25 * spanY, limit - r);
  const eye = pen((x, y) => [cx + x * r, centre - y * r]);
  const disk = radius => eye.line(eye.arc(radius, 0, 0, 0, 0, TAU, 36), true);
  const star = eye.line(Array.from({ length: 16 }, (_, i) => {
    const a = i * PI / 8, arm = i % 2 ? .31 : .65;
    return [arm * sin(a), arm * cos(a)];
  }), true);
  const pins = Array.from({ length: 12 }, (_, i) => {
    const a = i * PI / 6;
    return eye.line([[.8 * sin(a), .8 * cos(a)], [.94 * sin(a), .94 * cos(a)]]);
  }).join('');
  const hub = r < 8 ? '' : `<path fill="#0d2135" stroke="#bd8953" stroke-width="1.5" d="${disk(1)}"/>
    <path stroke="#f0be80" stroke-width="1.3" d="${pins}"/>
    <path fill="#04111e" stroke="#8095a5" d="${disk(.73)}"/>
    ${active >= 0
      ? `<path fill="#6d2d22" stroke="#e99b69" d="${disk(.53)}"/><path class="iris" fill="#ffbc8c" d="${disk(.24)}"/>`
      : `<path class="shutter" fill="#273644" stroke="#d8ae70" d="${star}"/>`}`;
  return `<path fill="#143651" stroke="#ae8857" stroke-width=".8" d="${blades}"/>
    <path fill="#0a2032" stroke="#c39661" d="${mount}"/>
    ${veins ? `<path stroke="#ffce7c" stroke-width="1.5" d="${veins}"/>` : ''}${hub}`;
}

function moonDeck(now, target) {
  const { at } = now;
  const { line } = pen(at);
  const powered = lunarOrder.includes(target);
  const rim = [[-14, -13], [14, -13], [14, 16], [-14, 16]];
  let tiles = '', bolts = '';
  for (let x = -12; x <= 12; x += 2) tiles += line([[x, -13], [x, 16]]);
  for (let z = -11; z <= 15; z += 2) tiles += line([[-14, z], [14, z]]);
  for (let x = -13; x <= 13; x += 2) bolts += line([[x, 16, -.12], [x, 16, -.42]]);
  const shadow = (l, r, back, front, high) => {
    const x = drop * high * -cos(sun), z = drop * high * -sin(sun), cut = n => min(14, n);
    return line([[max(-14, l), back], [r, back], [cut(r + x), back + z], [cut(r + x), front + z], [cut(l + x), front + z], [max(-14, l), front]], true);
  };
  // Reference the gradients from the SVG itself so offline play never
  // resolves the fragment against a stylesheet location.
  const cabinet = (l, r, back, front, high) => {
    const top = [[l, front, high], [r, front, high]];
    return `<path class="cabinet-lid" fill="url(#luna-enamel)" d="${line([...top, [r, back, high], [l, back, high]], true)}"/>
      <path class="cabinet-face" fill="url(#luna-cabinet)" d="${line([...top, [r, front], [l, front]], true)}"/>`;
  };
  // A row of server racks: a cut for every cabinet and a few lamps on its face.
  const row = (l, r, back, front, high, step) => {
    let cuts = '', lamps = '', bays = '';
    if (r - l > 2) for (let x = l + step; x < r - .1; x += step) cuts += line([[x, back, high], [x, front, high], [x, front, 0]]);
    else for (let z = back + step; z < front - .1; z += step) cuts += line([[l, z, high], [r, z, high]]);
    if (r - l > 2) {
      // Three pointed vaults alternate with two recessed cooling wells.
      // At phone scale keep the silhouette and omit the individual slats.
      for (let i = 0; i < 5; i++) {
        const x = l + (i + .5) * step;
        const p = (u, v) => [x + u, front, high - v];
        const crown = i % 2 ? [p(-.4, .52), p(.4, .52)] : [p(-.5, .78), p(0, .38), p(.5, .78)];
        bays += line([p(-.65, high - .34), p(-.65, 1.06), ...crown, p(.65, 1.06), p(.65, high - .34)]);
        if (at.scale >= 14) for (let j = 0; j < 4; j++) cuts += line([p(-.5, 1.6 + j), p(.5, 1.6 + j)]);
        if (powered) for (const y of [1.3, 3.3]) lamps += line([p(-.26, y), p(.26, y)]);
      }
    } else if (powered) {
      const x = l < 0 ? r - .35 : l + .35;
      for (let z = back + step / 2; z < front; z += step) lamps += line([[x, z - .23, high], [x, z + .23, high]]);
    }
    return cabinet(l, r, back, front, high) + `<path class="slit" d="${cuts}"/>` +
      (bays ? `<path class="vaults" d="${bays}"/>` : '') +
      (lamps ? `<path class="lamp" d="${lamps}"/>` : '');
  };
  // Keep arrowheads square to the projected line. Projecting their wings
  // separately flattens the return arrows on a phone held in landscape.
  const chevrons = points => points.slice(1).map((to, i) => {
    const [x, y] = at(...points[i]), [u, v] = at(...to);
    const dx = u - x, dy = v - y, length = Math.hypot(dx, dy);
    if (!length) return '';
    const wing = min(12, max(4, at.scale * .37), length * .4);
    const n = min(12, max(1, round(length / (3.2 * wing))));
    const a = wing * dx / length, b = wing * dy / length;
    const spot = (x, y) => x.toFixed(1) + ' ' + y.toFixed(1);
    let path = '';
    for (let k = 0; k < n; k++) {
      const t = (k + .65) / n, px = x + t * dx, py = y + t * dy;
      path += 'M' + spot(px - a + b, py - b - a) + 'L' + spot(px, py) + 'L' + spot(px - a - b, py - b + a);
    }
    return path;
  }).join('');
  // Put the working leg above the retraced section at Witness.
  const tracks = [...lunarOrder].sort((a, b) => (a === target) - (b === target)).map(id => {
    const { state } = lunarAccount(id, { target }), { track } = circuits[id];
    const arrows = state === 'target' ? `<path class="chevron" d="${chevrons(track)}"/>` : '';
    return `<g class="track ${state}"><path class="way" d="${line(track)}"/>${arrows}</g>`;
  }).join('');
  const racks = [...lunarOrder].sort((a, b) => lunarStops[a].fz - lunarStops[b].fz).map(id => {
    const { fx, fz } = lunarStops[id], { state } = lunarAccount(id, { target });
    const l = fx - 1.65, r = fx + 1.65, desk = [[l + .25, fz, 1.72], [r - .25, fz, 1.72], [r - .25, fz, .98], [l + .25, fz, .98]];
    return `<g class="rack ${state}">${cabinet(l, r, fz - 2.3, fz, rackTop)}<path class="desk" d="${line(desk, true)}"/>
      <path class="slit" d="${[-.82, 0, .82].map(x => line([[fx + x, fz - 2.3, rackTop], [fx + x, fz, rackTop]])).join('')}${line([[l + .25, fz, .62], [r - .25, fz, .62]])}"/></g>`;
  }).join('');
  const h = [[[-.94, 10.6], [-.94, 13.4]], [[.94, 10.6], [.94, 13.4]], [[-.94, 12], [.94, 12]]].map(p => line(p)).join('');
  return `<defs>
      <linearGradient id="luna-deck" gradientUnits="userSpaceOnUse" x1="${at(-14, -13)[0]}" y1="${at(-14, -13)[1]}" x2="${at(8, 16)[0]}" y2="${at(8, 16)[1]}">
        <stop offset="0" stop-color="#536571"/><stop offset=".39" stop-color="#293e4e"/><stop offset=".42" stop-color="#172a3d"/><stop offset="1" stop-color="#08131f"/>
      </linearGradient>
      <linearGradient id="luna-cabinet" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#b89261"/><stop offset=".04" stop-color="#354b5e"/>
        <stop offset=".14" stop-color="#142638"/><stop offset=".91" stop-color="#081523"/><stop offset="1" stop-color="#29394b"/>
      </linearGradient>
      <linearGradient id="luna-enamel" x1="0" y1="0" x2=".88" y2=".4">
        <stop offset="0" stop-color="#faf3dd"/><stop offset=".5" stop-color="#bac4c8"/><stop offset="1" stop-color="#768795"/>
      </linearGradient>
      <clipPath id="luna-floor"><path d="${line(rim, true)}"/></clipPath>
    </defs>
    <path class="cast" d="${line([[-13.6, 16], [-13, 17.4], [15.6, 17.4], [15.6, -11.4], [14, -13], [14, 16]], true)}"/>
    ${coreFan(now, target)}
    ${[-1, 1].map(s => row(9.1 * s - 4, 9.1 * s + 4, -15.65, -14.35, 5.5, 1.6)).join('')}
    <path class="hull-face" d="${line([[-14, 16], [14, 16], [14, 16, -.6], [-14, 16, -.6]], true)}"/><path class="bolt" d="${bolts}"/>
    <path class="deck" d="${line(rim, true)}" fill="url(#luna-deck)"/>
    <path class="tile" d="${tiles}"/>
    <g clip-path="url(#luna-floor)"><path class="cast" d="${[-1, 1].map(s => shadow(9.1 * s - 4, 9.1 * s + 4, -15.65, -14.35, 5.5)).join('')}${shadow(-16.1, -14.8, -10.4, 2.4, 3.65)}${
  lunarOrder.map(id => shadow(lunarStops[id].fx - 1.65, lunarStops[id].fx + 1.65, lunarStops[id].fz - 2.3, lunarStops[id].fz, rackTop)).join('')}"/></g>
    <path class="edge" d="${line(rim, true)}"/><path class="edge thin" d="${line([[-13.6, -12.6], [13.6, -12.6], [13.6, 15.6], [-13.6, 15.6]], true)}"/>
    ${landingRose(at)}<path class="landing" d="${h}"/>
    ${tracks}
    ${[-1, 1].map(s => row(s < 0 ? -16.1 : 14.8, s < 0 ? -14.8 : 16.1, -10.4, 2.4, 3.65, 1.6)).join('')}
    ${racks}`;
}

export function renderLunarChart(content, { player, yaw, target, near, jump, reduced }) {
  const places = lunarOrder.map(id => {
    const { fx, fz } = lunarStops[id];
    return { ...lunarAccount(id, { target, near }, chartProgress), id, name: lunarStops[id].name, stop: lunarStops[id],
      foot: [fx, fz - 1.15, rackTop], disabled: false, current: id === target };
  });
  openChart(content, {
    kind: 'lunar', places, player, yaw, reduced, jump, view: lunarView, first: target ?? near ?? 'core',
    key: [['you', 'You'], ['target', 'Objective'], ['done', 'Done'], ['later', 'Pending'], ['', 'Each deck tile is 2 m']],
    art: now => [moonSky(now), moonGround(now), moonDeck(now, target)],
  });
}
