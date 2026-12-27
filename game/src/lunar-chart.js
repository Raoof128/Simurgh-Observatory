import { lunarStops } from './lunar-motion.js';
import { lens, fit, pen, limbPlate, stars, spark, openChart } from './chart.js';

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

// Without a target every console is finished.
export function lunarAccount(id, { target, near }) {
  const step = lunarOrder.indexOf(id), phase = lunarOrder.indexOf(target);
  const state = step === phase ? 'target' : phase < 0 || step < phase ? 'done' : 'later';
  const status = { target: 'Objective', done: circuits[id].completed, later: 'Pending' }[state];
  const before = state === 'later' ? ` It comes after ${lunarStops[lunarOrder[step - 1]].name}.` : '';
  const here = id === near;
  return { state, order: step + 1, status: status + (here ? ', you are here' : ''), kind: status, what: circuits[id].what,
    go: here ? 'You are here.' : 'Choose it to go there.', now: `Step\u00a0${step + 1}\u00a0of\u00a0${lunarOrder.length}.` + before };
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
  const places = lunarOrder.map(id => {
    const [x, y] = at(...flags[id]);
    return { id, x, y, side: tall ? 'above' : id === 'relay' ? 'port' : 'starboard' };
  });
  return { at, places, w, h };
}

// Morning on the Moon: the Sun is low over the port bow, so every shadow runs
// aft and to starboard. True shadows would be three times as long and hide the plan.
const sun = Math.atan2(-.72, -.65);
const drop = .8;

function moonSky({ at, w, h }) {
  const [cx, limb] = at(0, ridge), r = max(1.5 * w, 1.35 * h), size = min(92, max(30, h * .1));
  const ex = w < h * 1.1 ? w * .83 : w * .82, fall = (ex - cx) ** 2 / 2 / r, ey = max(size + 14, limb + fall - size * 1.5);
  const sx = w < h * 1.1 ? w * .14 : w * .2, sy = max(18, limb * .42);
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
  for (let i = 0; i < 46; i++) {
    const lat = 1.25 - 2.5 * next(), from = -1.4 + 2 * next();
    cloud += band(lat, from, from + .16 + .6 * next() ** 2, .02 + .07 * next());
  }
  const ice = band(1.22, -1.5, 1.5, .3) + band(-1.5, -1.5, 1.5, .26);
  return `<defs>
      <radialGradient id="luna-earth" cx=".3" cy=".34" r=".78">
        <stop offset="0" stop-color="#d9f7ff"/><stop offset=".22" stop-color="#6fc4e6"/><stop offset=".6" stop-color="#1f6ea3"/><stop offset="1" stop-color="#0a2947"/>
      </radialGradient>
      <radialGradient id="luna-air"><stop offset=".74" stop-color="#7fdcff" stop-opacity=".55"/><stop offset="1" stop-color="#4fb4ff" stop-opacity="0"/></radialGradient>
      <radialGradient id="luna-sun"><stop offset="0" stop-color="#fff"/><stop offset=".09" stop-color="#fffdf4" stop-opacity=".9"/>
        <stop offset=".2" stop-color="#e9eef2" stop-opacity=".24"/><stop offset="1" stop-color="#cfdbe4" stop-opacity="0"/></radialGradient>
      <clipPath id="luna-disc"><circle cx="${ex}" cy="${ey}" r="${size}"/></clipPath>
    </defs>
    ${stars(w, limb + .3 * h, round(w / 7), 11)}
    <circle cx="${sx}" cy="${sy}" r="${size * 2.4}" fill="url(#luna-sun)"/><path fill="#fff" d="${spark(sx, sy, size * 1.5, .035)}"/>
    <circle cx="${ex}" cy="${ey}" r="${size * 1.3}" fill="url(#luna-air)"/>
    <circle cx="${ex}" cy="${ey}" r="${size}" fill="url(#luna-earth)"/>
    <g clip-path="url(#luna-disc)">
      <path d="${cloud}" fill="#fff" fill-opacity=".5"/><path d="${ice}" fill="#fff" fill-opacity=".8"/>
      <path d="M${ex + size * .74} ${ey - size * .86}A${size * 1.34} ${size * 1.34} 0 0 1 ${ex - size * .2} ${ey + size * 1.1}L${ex + size * 1.3} ${ey + size * 1.3}V${ey - size}Z" fill="#02050b" fill-opacity=".86"/>
    </g>`;
}

// The wide craters, the inner domes and the tanks lie where the base has them.
// The outer domes are drawn nearer and the masts shorter, to stay on the face.
const craters = [[15, -24, 5.7], [-28, -4, 6.3], [32, 8, 10], [6, 33, 11], [-23, 24, 5], [-23, -16, 2.6], [25, -9, 2.1], [23, 17, 2.4], [-19, 14.5, 1.5], [18.5, -5, 1.2], [-34, 9, 4]];

function moonGround(now) {
  const { at, w, h } = now, { line, arc } = pen(at);
  const [cx, limb] = at(0, ridge), r = max(1.5 * w, 1.35 * h), cy = limb + r;
  // A crescent of a disc that faces the bearing. `k` sets where its inner edge crosses.
  const crescent = (x, z, size, bearing, k) => {
    const turn = (along, side) => [x + size * (along * cos(bearing) - side * sin(bearing)), z + size * (along * sin(bearing) + side * cos(bearing))];
    const steps = Array.from({ length: 19 }, (_, i) => (i / 18 - .5) * PI);
    return line([...steps.map(a => turn(cos(a), sin(a))), ...steps.reverse().map(a => turn(k * cos(a), sin(a)))], true);
  };
  let bowls = '', shade = '', glint = '', seed = 41;
  const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pit = (x, z, size) => {
    bowls += line(arc(size, x, z, 0, 0, TAU, 36), true);
    shade += crescent(x, z, size, sun, -.1);
    glint += crescent(x, z, size * 1.05, sun + PI, .86);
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
  const dome = (x, z, size) => {
    const ribs = [.12, .3, .5, .7, .88].map(t => line(Array.from({ length: 13 }, (_, i) => i * PI / 24)
      .map(b => [x + size * cos(b) * cos(t * PI), z + size * cos(b) * sin(t * PI), size * sin(b)]))).join('');
    const belt = b => line(arc(size * cos(b), x, z, size * sin(b), .02 * PI, .98 * PI, 24));
    const lights = [.36, .43, .57, .64].map(t => line([[x + size * .98 * cos(t * PI), z + size * .98 * sin(t * PI), .55], [x + size * .97 * cos(t * PI), z + size * .97 * sin(t * PI), .95]])).join('');
    return `<path class="shell" fill="url(#luna-shell)" d="${outline([0, .15, .3, .45, .6, .75, .9, 1.05, 1.2, 1.35, 1.5].flatMap(b => arc(size * cos(b), x, z, size * sin(b), 0, TAU, 40)))}"/>
      <path class="rib" d="${ribs}${belt(.42)}${belt(.86)}"/><path class="lit-window" d="${lights}"/>`;
  };
  const tank = x => {
    const hoop = (z, from = 0) => Array.from({ length: 25 }, (_, i) => from + i * (from ? TAU : PI) / 24).map(a => [x + 2.16 * cos(a), z, 2.16 + 2.16 * sin(a)]);
    return `<path class="shell" fill="url(#luna-shell)" d="${line([...hoop(3), [x - 2.16, 11, 2.16], [x + 2.16, 11, 2.16]], true)}"/>
      <path class="rib" d="${[4.6, 6.2, 7.8, 9.4].map(z => line(hoop(z))).join('')}"/>
      <path class="cap" d="${line(hoop(11, .001), true)}"/><path class="rib" d="${line(Array.from({ length: 25 }, (_, i) => i * TAU / 24).map(a => [x + .8 * cos(a), 11, 2.16 + .8 * sin(a)]), true)}"/>`;
  };
  const domes = [[-20, -20, 4.5], [20, -20, 4.5], [-28.8, -17.5, 4.1], [28.8, -17.5, 4.1]];
  const masts = [[-12, -23, 5], [-14, -24, 3.6]];
  const fins = [-24, 24].flatMap(x => [-7, -4.4, -1.8].map(z => [x, z]));
  const shadows = domes.map(([x, z, s]) => cast(x, z, s, s * 1.1, s * .5)).join('') + masts.map(([x, z, s]) => cast(x, z, .12, s, .05)).join('') +
    [-19, 19].map(x => line([[x - 2.16, 3], [x + 2.16, 3], [x + 4.6, 5.6], [x + 4.6, 13.6], [x + .3, 13.6], [x - 2.16, 11]], true)).join('') +
    fins.map(([x, z]) => line([[x - 2, z], [x + 2, z], [x + 3.7, z + 1.7], [x - .3, z + 1.7]], true)).join('');
  return `<defs>
      <clipPath id="luna-clip"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath>
      <radialGradient id="luna-dust" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${r}">
        ${[[-1.1 * h, '#17191c'], [-.62 * h, '#2b2e32'], [-.3 * h, '#4d5054'], [-.08 * h, '#7f8283'], [-8, '#b2b3b0'], [0, '#f4f3ed']]
    .map(([d, color]) => `<stop offset="${max(0, (r + d) / r).toFixed(4)}" stop-color="${color}"/>`).join('')}
      </radialGradient>
      <linearGradient id="luna-shell" x1=".08" y1=".1" x2=".95" y2=".75">
        <stop offset="0" stop-color="#fbfaf4"/><stop offset=".44" stop-color="#c3c4c1"/><stop offset=".5" stop-color="#7d8185"/><stop offset=".55" stop-color="#1f2329"/><stop offset="1" stop-color="#12151a"/>
      </linearGradient>
    </defs>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#luna-dust)"/>
    <g clip-path="url(#luna-clip)"><path class="bowl" d="${bowls}"/><path class="pit" d="${shade}"/><path class="glint" d="${glint}"/><path class="cast" d="${shadows}"/></g>
    ${limbPlate(at, { z: 1.5, equator: 14.6 })}
    ${masts.map(([x, z, s]) => `<path class="mast" d="${line([[x, z], [x, z, s]])}${line([[x - .7, z, s * .8], [x + .7, z, s * .8]])}${line([[x - .45, z, s * .92], [x + .45, z, s * .92]])}"/>`).join('')}
    ${domes.map(d => dome(...d)).join('')}
    ${fins.map(([x, z]) => `<path class="fin" d="${line([[x - 2, z], [x + 2, z], [x + 2, z, 2.1], [x - 2, z, 2.1]], true)}"/>`).join('')}
    ${tank(-19)}${tank(19)}`;
}

function moonDeck({ at }, target) {
  const { line, arc, block } = pen(at);
  const rim = [[-14, -13], [14, -13], [14, 16], [-14, 16]];
  let tiles = '', bolts = '', dash = '';
  for (let x = -12; x <= 12; x += 2) tiles += line([[x, -13], [x, 16]]);
  for (let z = -11; z <= 15; z += 2) tiles += line([[-14, z], [14, z]]);
  for (let x = -13; x <= 13; x += 2) bolts += line([[x, 16, -.12], [x, 16, -.42]]);
  for (let i = 0; i < 32; i++) dash += line(arc(3.41, 0, 12, 0, i * TAU / 32, (i + .55) * TAU / 32, 4));
  const shadow = (l, r, back, front, high) => {
    const x = drop * high * -cos(sun), z = drop * high * -sin(sun), cut = n => min(14, n);
    return line([[max(-14, l), back], [r, back], [cut(r + x), back + z], [cut(r + x), front + z], [cut(l + x), front + z], [max(-14, l), front]], true);
  };
  // A row of server racks: a cut for every cabinet and a few lamps on its face.
  const row = (l, r, back, front, high, step) => {
    let cuts = '', lamps = '';
    if (r - l > 2) for (let x = l + step; x < r - .1; x += step) cuts += line([[x, back, high], [x, front, high], [x, front, 0]]);
    else for (let z = back + step; z < front - .1; z += step) cuts += line([[l, z, high], [r, z, high]]);
    if (r - l > 2) for (let i = 0; i < 15; i++) {
      const x = l + .35 + (i * 1.37) % (r - l - .7), y = .8 + (i * 2.11) % (high - 1.4);
      lamps += line([[x, front, y], [x + .34, front, y]]);
    }
    return block(l, r, back, front, high) + `<path class="slit" d="${cuts}"/><path class="lamp" d="${lamps}"/>`;
  };
  // Chevrons painted along a track point to the next console.
  const chevrons = points => points.slice(1).map((to, i) => {
    const from = points[i], length = Math.hypot(to[0] - from[0], to[1] - from[1]), a = Math.atan2(to[1] - from[1], to[0] - from[0]);
    const n = max(1, Math.floor(length / 1.5));
    return Array.from({ length: n }, (_, k) => (k + .7) / n * length).map(d => {
      const put = (along, side) => [from[0] + (d + along) * cos(a) - side * sin(a), from[1] + (d + along) * sin(a) + side * cos(a)];
      return line([put(-.42, -.42), put(0, 0), put(-.42, .42)]);
    }).join('');
  }).join('');
  const tracks = lunarOrder.map(id => {
    const { state } = lunarAccount(id, { target }), { track } = circuits[id];
    return `<g class="track ${state}"><path class="way" d="${line(track)}"/><path class="chevron" d="${chevrons(track)}"/></g>`;
  }).join('');
  const racks = [...lunarOrder].sort((a, b) => lunarStops[a].fz - lunarStops[b].fz).map(id => {
    const { fx, fz } = lunarStops[id], { state } = lunarAccount(id, { target });
    const l = fx - 1.65, r = fx + 1.65, desk = [[l + .25, fz, 1.72], [r - .25, fz, 1.72], [r - .25, fz, .98], [l + .25, fz, .98]];
    return `<g class="rack ${state}">${block(l, r, fz - 2.3, fz, rackTop)}<path class="desk" d="${line(desk, true)}"/>
      <path class="slit" d="${[-.82, 0, .82].map(x => line([[fx + x, fz - 2.3, rackTop], [fx + x, fz, rackTop]])).join('')}${line([[l + .25, fz, .62], [r - .25, fz, .62]])}"/></g>`;
  }).join('');
  const h = [[[-.94, 10.6], [-.94, 13.4]], [[.94, 10.6], [.94, 13.4]], [[-.94, 12], [.94, 12]]].map(p => line(p)).join('');
  return `<defs>
      <linearGradient id="luna-deck" gradientUnits="userSpaceOnUse" x1="${at(-14, -13)[0]}" y1="${at(-14, -13)[1]}" x2="${at(8, 16)[0]}" y2="${at(8, 16)[1]}">
        <stop offset="0" stop-color="#454b52"/><stop offset=".45" stop-color="#2a2f36"/><stop offset="1" stop-color="#171a20"/>
      </linearGradient>
      <clipPath id="luna-floor"><path d="${line(rim, true)}"/></clipPath>
    </defs>
    <path class="cast" d="${line([[-13.6, 16], [-13, 17.4], [15.6, 17.4], [15.6, -11.4], [14, -13], [14, 16]], true)}"/>
    ${[-1, 1].map(s => row(9.1 * s - 4, 9.1 * s + 4, -15.65, -14.35, 5.5, 1.6)).join('')}
    <path class="hull-face" d="${line([[-14, 16], [14, 16], [14, 16, -.6], [-14, 16, -.6]], true)}"/><path class="bolt" d="${bolts}"/>
    <path class="deck" d="${line(rim, true)}" fill="url(#luna-deck)"/>
    <path class="tile" d="${tiles}"/>
    <g clip-path="url(#luna-floor)"><path class="cast" d="${[-1, 1].map(s => shadow(9.1 * s - 4, 9.1 * s + 4, -15.65, -14.35, 5.5)).join('')}${shadow(-16.1, -14.8, -10.4, 2.4, 3.65)}${
  lunarOrder.map(id => shadow(lunarStops[id].fx - 1.65, lunarStops[id].fx + 1.65, lunarStops[id].fz - 2.3, lunarStops[id].fz, rackTop)).join('')}"/></g>
    <path class="edge" d="${line(rim, true)}"/><path class="edge thin" d="${line([[-13.6, -12.6], [13.6, -12.6], [13.6, 15.6], [-13.6, 15.6]], true)}"/>
    <path class="landing" d="${dash}"/><path class="landing" d="${h}"/>
    ${tracks}
    ${[-1, 1].map(s => row(s < 0 ? -16.1 : 14.8, s < 0 ? -14.8 : 16.1, -10.4, 2.4, 3.65, 1.6)).join('')}
    ${racks}`;
}

export function renderLunarChart(content, { player, yaw, target, near, jump, reduced }) {
  const places = lunarOrder.map(id => {
    const { fx, fz } = lunarStops[id];
    return { ...lunarAccount(id, { target, near }), id, name: lunarStops[id].name, stop: lunarStops[id],
      foot: [fx, fz - 1.15, rackTop], disabled: false, current: id === target };
  });
  openChart(content, {
    kind: 'lunar', places, player, yaw, reduced, jump, view: lunarView, first: target ?? near ?? 'core',
    key: [['you', 'You'], ['target', 'Objective'], ['done', 'Done'], ['later', 'Pending'], ['', 'Each deck tile is 2 m']],
    art: now => [moonSky(now), moonGround(now), moonDeck(now, target)],
  });
}
