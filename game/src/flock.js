import * as THREE from 'three';
import { HOMECOMING } from './mood.js';

// Si morgh, thirty birds. They rise out of the dawn as one great bird, wheel
// around the instrument and settle along its feathers until the two wings are
// whole. Every pose is a pure function of seconds since B came home, so the
// scene can be scrubbed, paused or rewound without any stored state.
//
//   0   sparks leave the Sun and rise together into one great flying shape
//   3   it banks through the gap between the receivers and becomes a ribbon
//   6   the ribbon wheels once around the instrument
//   9   it unfurls from the prow into a second, larger pair of wings
//  10   that outline empties from root to tip as the birds land, lowest first
//  14   one slow breath of light through all thirty
//
// They are a celebration and carry no evidence. Nothing here reads a record.

const TAU = Math.PI * 2;
const { clamp } = THREE.MathUtils;
const smooth = (a, b, t) => {
  const s = clamp((t - a) / (b - a), 0, 1);
  return s * s * s * (s * (6 * s - 15) + 10);
};

// A clamped cubic spline through timed points, [seconds, x, y, z]. Second
// derivatives stay continuous, which keeps the banking free of sudden snaps.
function spline(knots, start = [0, 0, 0], end = [0, 0, 0]) {
  const last = knots.length - 1;
  const slopes = knots.map(() => [0, 0, 0]);
  slopes[0] = start;
  slopes[last] = end;
  for (let axis = 1; axis <= 3; axis++) {
    const upper = [0], right = [start[axis - 1]];
    for (let i = 1; i < last; i++) {
      const [before, here, after] = [knots[i - 1], knots[i], knots[i + 1]];
      const a = 1 / (here[0] - before[0]), c = 1 / (after[0] - here[0]);
      const pivot = 2 * (a + c) - a * upper[i - 1];
      upper[i] = c / pivot;
      right[i] = (3 * ((here[axis] - before[axis]) * a * a + (after[axis] - here[axis]) * c * c)
        - a * right[i - 1]) / pivot;
    }
    for (let i = last - 1; i > 0; i--) slopes[i][axis - 1] = right[i] - upper[i] * slopes[i + 1][axis - 1];
  }
  return { knots, slopes };
}

function trace({ knots, slopes }, seconds, point, tangent) {
  const last = knots.length - 1;
  let i = 0;
  while (i < last - 1 && seconds > knots[i + 1][0]) i++;
  const a = knots[i], b = knots[i + 1], span = b[0] - a[0];
  const s = clamp((seconds - a[0]) / span, 0, 1), r = 1 - s;
  for (let axis = 0; axis < 3; axis++) {
    const p = a[axis + 1], q = b[axis + 1], m = slopes[i][axis] * span, n = slopes[i + 1][axis] * span;
    point.setComponent(axis, p + s * s * (3 - 2 * s) * (q - p) + s * r * (r * m - s * n));
    if (tangent) {
      tangent.setComponent(axis, (6 * s * r * (q - p) + r * (1 - 3 * s) * m + s * (3 * s - 2) * n) / span);
    }
  }
}

// The route is composed for the Main console. The shape rises in the clear sky
// between the Sun and the left wing, crosses the dark gap between the two
// receivers, turns outside the right wing tip, passes below both irises and
// turns in behind the prow.
const SUN = [-14, 3.5, -23.8];
const TURN = 8.4, SPREAD = 9.75;
const route = spline([
  [0, -14, 3.1, -23.6], [1.3, -13.5, 4.5, -20.9], [2.4, -12.1, 5.75, -17.8], [3.1, -10, 6, -15.7],
  [3.8, -5.4, 5.95, -13.1], [4.45, -.4, 5.35, -10.6], [5.15, 3, 3.75, -6.9], [5.78, 3.5, 2.8, -3],
  [6.35, 1.6, 2, -.72], [6.9, -.7, 1.8, -.62], [7.5, -2.85, 2.4, -1.75], [7.97, -1.95, 2.45, -3.8],
  [TURN, -.1, 1.85, -3.75], [8.8, .1, 1.7, -2.9],
], [0, .8, 1.6], [0, 0, 1.6]);

// How wide the great wings may open. reach is half the width of the view one
// metre ahead of the eye. A phone held upright sees only the inner feathers,
// so there the wings are drawn in and stay below the receivers.
const fit = reach => {
  const girth = clamp(3.55 * reach - .4, .8, 2.65);
  return { girth, open: smooth(1.2, 2.65, girth) };
};

// The outline of the great wings, from the prow (0) to a wing tip (1). Seen
// from Main it runs under the lowest feather and out past every glass tip.
function contour({ girth, open }, sign, w, aside, out) {
  const rise = Math.max(0, w), climb = .6 + .52 * open;
  const dx = girth * (1.12 - .24 * w), dy = .16 + 2.6 * climb * rise ** 1.6;
  const n = aside / Math.hypot(dx, dy);
  return out.set(sign * (.3 + girth * w * (1.12 - .12 * w) + n * dy),
    1.64 + .16 * w + climb * rise ** 2.6 - n * dx, -3 + .5 * w);
}

// Turns an outline point into a point on its quill, the curved line that runs
// back from the outline (0) to the shoulder beside the prow (1).
function quill(sign, share, point) {
  const { x, y, z } = point, far = (1 - share) ** 2, bend = 2 * share * (1 - share), near = share * share;
  return point.set(
    far * x + bend * (.7 * x + sign * .09) + near * sign * .3,
    far * y + bend * (.35 * y + 1.24) + near * 1.9,
    far * z + bend * (.7 * z - .87) - near * 2.9);
}

// Slots of the great bird, across and ahead, in metres.
// Eight carry the body and forked tail, eleven carry each wing.
function shape() {
  const slots = [[0, 1.62], [0, 1.18], [0, .66], [0, .1], [-.2, -.5], [.2, -.5], [-.48, -1.2], [.48, -1.2]];
  for (const side of [-1, 1]) {
    for (let j = 1; j <= 7; j++) {
      const s = j / 7;
      slots.push([side * (.26 + 2.6 * s), .82 + .62 * Math.sin(Math.PI * Math.min(1, s * 1.15)) - 1.05 * s * s]);
    }
    for (let j = 1; j <= 4; j++) {
      const s = j / 5;
      slots.push([side * (.34 + 2.5 * s), .2 + .5 * Math.sin(Math.PI * s) - .82 * s * s]);
    }
  }
  return slots;
}

export function createFlight(perches, reach = Infinity) {
  const count = perches.length, size = fit(reach);
  const fraction = i => count > 1 ? i / (count - 1) : 0;
  // Landing order: lowest feather first, then outward along each feather, left
  // and right almost together. A longer rest separates one feather from the next.
  const order = perches.map((_, i) => i).sort((a, b) =>
    perches[b].feather - perches[a].feather || perches[a].t - perches[b].t || perches[a].sign - perches[b].sign);
  const beats = [];
  let beat = 0;
  order.forEach((perch, i) => {
    if (i) {
      const before = perches[order[i - 1]], here = perches[perch];
      if (before.feather !== here.feather) beat += 2;
      else if (before.t !== here.t) beat += 1.15;
      else beat += .42;
    }
    beats.push(beat);
  });
  const touch = beats.map(value => 11 + 2.9 * value / Math.max(1, beat));

  const slots = shape();
  // Keep mirrored birds on their own side of the great bird where possible.
  const free = slots.map((_, i) => i);
  const slotOf = order.map(perch => {
    const side = perches[perch].sign;
    let pick = free.findIndex(i => slots[i][0] * side > 0);
    if (pick < 0) pick = 0;
    return slots[free.length ? free.splice(pick, 1)[0] : 0];
  });
  const golden = i => i * 2.399963;
  const emerge = order.map((_, i) => .08 + 1.05 * ((i * .618034) % 1));

  const centre = new THREE.Vector3(), heading = new THREE.Vector3();
  const right = new THREE.Vector3(), up = new THREE.Vector3();
  const across = new THREE.Vector3(), ahead = new THREE.Vector3(), above = new THREE.Vector3();
  // Followers trail the leader by a delay that grows without ever exceeding
  // real time, so the compact shape draws out into a ribbon and none reverse.
  // The last to land lead, because they have the farthest to go to the tips.
  const delay = (i, seconds) => (1 - fraction(i)) * .85 * smooth(3.9, 7, seconds);

  function cruise(i, seconds, out) {
    const u = seconds - delay(i, seconds);
    trace(route, u, centre, heading);
    heading.normalize();
    right.set(-heading.z, 0, heading.x).normalize();
    up.crossVectors(right, heading);
    // The great bird climbs with its back to Main and its wings spread across
    // the sky, then rolls into the turn towards the glass.
    const roll = smooth(2.75, 4.75, seconds), lean = .98;
    ahead.set(0, 1, 0).lerp(heading, roll).normalize();
    across.set(.825, 0, -.565)
      .multiplyScalar(1 - roll)
      .addScaledVector(right, roll * Math.cos(lean)).addScaledVector(up, -roll * Math.sin(lean));
    across.addScaledVector(ahead, -across.dot(ahead)).normalize();
    above.crossVectors(across, ahead);
    const [wide, long] = slotOf[i];
    const reach = Math.abs(wide) / 2.86;
    const lift = reach * (.2 + .5 * Math.sin(TAU * .74 * seconds - 1.15 * reach + 1));
    const flat = .92 * wide * Math.cos(lift), high = .92 * Math.abs(wide) * Math.sin(lift);
    // The ribbon breathes: open in the turns, narrow in front of the console
    // and narrowest where it gathers behind the prow.
    const width = .62 - .3 * smooth(5.2, 6.3, u) + .2 * smooth(7, 7.6, u) - .36 * smooth(7.7, TURN, u);
    const angle = golden(i) + 1.5 * u, spread = .35 + .65 * ((i * .7548777) % 1);
    // Each bird also rises and dips by itself, as a hoopoe does.
    const dip = .1 * Math.sin(TAU * (1.05 * u + (i * .381966) % 1)) * (1 - smooth(7.7, TURN, u));
    const x2 = width * spread * Math.cos(angle), y2 = .72 * width * spread * Math.sin(angle) + dip;
    const loose = smooth(3.9, 5.5, seconds);
    const bound = 1 - loose;
    out.copy(centre)
      .addScaledVector(across, flat * bound)
      .addScaledVector(ahead, (long + high * (1 - roll)) * bound)
      .addScaledVector(above, high * roll * bound)
      .addScaledVector(right, x2 * loose)
      .addScaledVector(up, y2 * loose);
    const born = emerge[i], gather = smooth(born, 2.7, seconds);
    if (gather < 1) {
      const swirl = Math.sin(Math.PI * gather) * (1.1 + 1.5 * ((i * .381966) % 1));
      const turn = golden(i) + 2.2 * gather;
      out.x = SUN[0] + (out.x - SUN[0]) * gather + swirl * Math.cos(turn);
      out.y = SUN[1] + (out.y - SUN[1]) * gather + swirl * Math.abs(Math.sin(turn));
      out.z = SUN[2] + (out.z - SUN[2]) * gather;
    }
    return out;
  }

  // Each bird then has a private path in three parts: outward along the great
  // wing to its place, a slow drift there, and a turn back on to its perch.
  const before = new THREE.Vector3(), after = new THREE.Vector3(), mark = new THREE.Vector3();
  const row = { [-1]: 0, 1: 0 }, seat = [], leave = [], arrive = [], part = [], unfurl = [], legs = [];
  const drift = .022;
  const berth = order.map(perch => row[perches[perch].sign]++);
  order.forEach((perch, i) => {
    let low = TURN - 1, high = TURN + 4;
    for (let n = 0; n < 40; n++) {
      const middle = (low + high) / 2;
      if (middle - delay(i, middle) < TURN) low = middle; else high = middle;
    }
    const from = low, land = touch[i], { x, y, z, sign } = perches[perch];
    const w = (berth[i] + .7) / row[sign], side = berth[i] % 2 ? -.075 : .075;
    // A narrow view shortens the edge, so there the birds fly three deep.
    const aside = size.open * side * w + (1 - size.open) * .125 * (berth[i] % 3 - 1);
    const there = Math.max(from + .5, SPREAD - .35 * w), away = land - .85 - .4 * w;
    seat.push({ sign, w, aside, there });
    leave.push(from);
    arrive.push(there);
    part.push(away);

    const step = .004, stop = share => contour(size, sign, w * share, aside * share, mark).toArray();
    cruise(i, from - step, before);
    cruise(i, from + step, after);
    const speed = after.clone().sub(before).divideScalar(2 * step).toArray();
    cruise(i, from, before);
    contour(size, sign, w + drift, aside, after);
    const slow = after.sub(contour(size, sign, w, aside, mark)).toArray();
    unfurl.push(spline([
      [from, ...before.toArray()], [from + .42 * (there - from), ...stop(.4)],
      [from + .7 * (there - from), ...stop(.78)], [there, ...stop(1)],
    ], speed, slow));
    contour(size, sign, w + drift * (away - there), aside, mark);
    legs.push(spline([
      [away, ...mark.toArray()], [away + .58 * (land - away), x - sign * .3, y - .12, z - .5], [land, x, y, z],
    ], slow, [sign * .42, .3, .3]));
  });

  // How firmly a bird holds its place in the great wings, from 0 to 1.
  const hold = (i, seconds) => smooth(arrive[i] - .5, arrive[i], seconds) * (1 - smooth(part[i], part[i] + .45, seconds));

  // The great wings beat slowly, and each beat runs out to the tips.
  const sweep = (i, seconds) => TAU * .6 * (seconds - SPREAD) - 1.2 * seat[i].w;
  function sway(i, seconds, out) {
    const { w } = seat[i];
    out.y += .15 * w * w * Math.sin(sweep(i, seconds)) * hold(i, seconds);
    return out;
  }

  // A bird's place in the great wings, or a point along the quill behind it.
  function plume(i, seconds, share, out) {
    const { sign, w, aside, there } = seat[i];
    contour(size, sign, w + drift * Math.max(0, seconds - there), aside, out);
    return quill(sign, share, sway(i, seconds, out));
  }

  // The bird's resting point, which is also the point that meets the feather.
  function place(i, seconds, out) {
    if (seconds >= touch[i]) return out.copy(perches[order[i]]);
    if (seconds <= leave[i]) return cruise(i, seconds, out);
    if (seconds >= arrive[i] && seconds <= part[i]) return plume(i, seconds, 0, out);
    trace(seconds < arrive[i] ? unfurl[i] : legs[i], seconds, out);
    return sway(i, seconds, out);
  }
  return { count, order, touch, emerge, leave, arrive, part, place, hold, plume, sweep, open: size.open };
}

const LEAN = .18, CROWN = [.352, -.112];

// One folded-gold bird, a unit across the wings, nose along -Z, standing on
// its origin. Every vertex carries its place with the wings open and closed,
// so flight, flare and rest share a single buffer and a single draw.
function birdGeometry() {
  const open = [], shut = [], mark = [], index = [];
  // Leaning the upright pose forward about the feet sets the back near 50 degrees.
  const vertex = (a, [x, y, z], wing, bar, tone) => {
    open.push(...a);
    shut.push(x, y, z - LEAN * y);
    mark.push(wing, bar, tone);
    return open.length / 3 - 1;
  };
  const face = (...corners) => index.push(...corners);

  // The body is one tube along two spines: level in flight, upright at rest.
  // Each row is z, y, half width, half depth for both, then a tone.
  const body = [
    [-.435,.106,.002,.002, -.262,.262,.002,.002, .15], [-.365,.122,.007,.007, -.222,.3,.007,.008, .15],
    [-.3,.132,.015,.015, -.172,.324,.014,.015, .3], [-.275,.136,.032,.031, -.146,.329,.034,.034, .85],
    [-.232,.137,.042,.041, -.1,.323,.044,.046, 1], [-.175,.119,.042,.043, -.082,.265,.047,.05, .95],
    [-.095,.09,.062,.064, -.066,.19,.074,.074, .9], [.02,.073,.056,.058, -.006,.118,.069,.07, .72],
    [.13,.08,.034,.035, .072,.05,.042,.044, .5], [.225,.086,.012,.012, .125,-.012,.016,.018, .35],
  ];
  const sides = 8;
  const ring = (i, at) => {
    const before = body[Math.max(0, i - 1)], here = body[i], after = body[Math.min(body.length - 1, i + 1)];
    const dz = after[at] - before[at], dy = after[at + 1] - before[at + 1], length = Math.hypot(dz, dy);
    return Array.from({ length: sides }, (_, k) => {
      const a = TAU * (k + .5) / sides, h = here[at + 3] * Math.cos(a);
      return [here[at + 2] * Math.sin(a), here[at + 1] + h * dz / length, here[at] - h * dy / length];
    });
  };
  const rows = body.map((row, i) => {
    const level = ring(i, 0), upright = ring(i, 4);
    return level.map((spot, k) => vertex(spot, upright[k], 0, i < 5 ? 1 : i === 5 ? .3 : 0, row[8]));
  });
  for (let i = 0; i + 1 < rows.length; i++) {
    for (let k = 0; k < sides; k++) {
      const n = (k + 1) % sides;
      face(rows[i][k], rows[i][n], rows[i + 1][k], rows[i][n], rows[i + 1][n], rows[i + 1][k]);
    }
  }

  // The hoopoe leads the birds in Attar's poem. Its crest lies back in flight
  // and at rest, and is raised once, like a fan, just after it lands. A crest
  // vertex stores its negated radius in mark.x and its angle in mark.y.
  const root = vertex([0, .165, -.262], [0, CROWN[0], CROWN[1]], 0, 1, .7);
  let previous = null;
  for (let j = 0; j <= 10; j++) {
    const long = j % 2 ? .128 : .106;
    const point = share => vertex(
      [0, .165 + share * (.034 - .0022 * j), -.262 + share * (.055 + .009 * j)],
      [0, CROWN[0] + share * (.05 - .0052 * j), CROWN[1] + share * (.045 + .0085 * j)],
      -share * long, 1 + j / 10, share < .8 ? .95 : 0);
    const now = [point(.7), point(.86), point(1)];
    if (previous) {
      face(root, previous[0], now[0]);
      for (let k = 0; k < 2; k++) {
        face(previous[k], previous[k + 1], now[k], now[k], previous[k + 1], now[k + 1]);
      }
    }
    previous = now;
  }

  for (const side of [-1, 1]) {
    // Bead eye and a slender leg, both small enough to vanish in flight.
    const eye = [[0, .011], [-.01, 0], [.01, 0], [0, -.011]].map(([z, y]) =>
      vertex([side * .037, .144 + y, -.262 + z], [side * .0385, .334 + y, -.13 + z], 0, 1, -1));
    face(eye[0], eye[1], eye[2], eye[1], eye[3], eye[2]);
    const hip = [side * .02, .08, 0];
    face(vertex(hip, [side * .02, .06, -.012], 0, 0, .2), vertex(hip, [side * .02, .06, .012], 0, 0, .2),
      vertex(hip, [side * .024, -.004, -.004], 0, 0, .2));

    // Broader, separated streamers keep the fork legible against the sky.
    const tail = [
      [[.004,.09,.17], [.006,.03,.09], .5], [[.032,.088,.2], [.028,.02,.08], .4],
      [[.012,.08,.32], [.004,-.13,.21], .8], [[.088,.082,.32], [.03,-.13,.196], .3],
      [[.044,.078,.4], [.003,-.2,.262], .7], [[.153,.064,.56], [.032,-.27,.31], .1],
    ].map(([a, b, tone]) => vertex([side * a[0], a[1], a[2]], [side * b[0], b[1], b[2]], 0, 0, tone));
    face(tail[0], tail[1], tail[2], tail[1], tail[3], tail[2], tail[2], tail[3], tail[4], tail[3], tail[5], tail[4]);

    // Swept wing: straight arm, pointed hand, notched along the primaries.
    // At rest it lies along the flank with the primaries over the tail.
    const stations = 12, wing = [];
    for (let i = 0; i <= stations; i++) {
      const s = i / stations;
      const lead = -.12 - .1 * Math.sin(Math.PI * Math.min(1, s / .42) / 2) + .5 * Math.max(0, s - .38) ** 1.35;
      const notch = s > .45 && i % 2 ? .73 : 1;
      const chord = .288 * (1 - .22 * s) * (1 - s ** 4) * notch + .003;
      const broad = .15 * Math.sin(Math.PI * (.2 + .775 * s)) ** .75 + .004;
      const flank = .082 * (1 - .74 * s * s);
      wing.push([0, .28, 1].map(v => {
        const offset = (.52 - v) * broad;
        return vertex(
          [side * (.03 + .47 * s), .118 + .02 * (1 - s) * Math.sin(Math.PI * v), lead + chord * v],
          [side * (flank - .036 * (2 * v - .9) ** 2), .235 - .3 * s - .55 * offset, -.052 + .25 * s - .835 * offset],
          1 + v, s, 1 - .3 * s);
      }));
    }
    for (let i = 0; i < stations; i++) {
      for (let k = 0; k < 2; k++) {
        face(wing[i][k], wing[i + 1][k], wing[i][k + 1], wing[i + 1][k], wing[i + 1][k + 1], wing[i][k + 1]);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setIndex(index);
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(open, 3));
  geometry.setAttribute('closed', new THREE.Float32BufferAttribute(shut, 3));
  geometry.setAttribute('mark', new THREE.Float32BufferAttribute(mark, 3));
  return geometry;
}

// mark.x is 0 on the body and 1 to 2 from the leading to the trailing edge of
// a wing. mark.y runs from shoulder to wing tip, or marks the head on a body.
// mark.z is the tone of gold. pose holds the arm, the hand, then the fold with
// the raised crest added above 1 and the sign choosing which way it looks.
const birdMaterial = () => new THREE.ShaderMaterial({
  // Queued after the glass feathers: a bird of light is never dimmed by them.
  transparent: true, depthWrite: true, side: THREE.DoubleSide, forceSinglePass: true,
  vertexShader: /* glsl */`
    attribute vec3 closed;
    attribute vec3 mark;
    attribute vec4 pose;
    varying vec3 eye;
    varying vec3 leaf;
    varying float glow;
    void main() {
      vec3 p = position;
      // The arm turns at the shoulder and the hand follows at the wrist.
      float reach = abs(p.x), arm = min(reach, .2), hand = reach - arm;
      vec3 beating = vec3(sign(p.x) * (arm * cos(pose.x) + hand * cos(pose.y)),
        p.y + arm * sin(pose.x) + hand * sin(pose.y), p.z + hand * .55 * max(0., pose.x - pose.y));
      vec3 still = closed;
      float fold = min(1., abs(pose.z)), crest = max(0., abs(pose.z) - 1.);
      if (mark.x < 0.) {
        float a = -.78 + 1.95 * (mark.y - 1.);
        vec2 fan = vec2(${CROWN[0]}, ${CROWN[1]}) - mark.x * vec2(cos(a), sin(a));
        still.yz = mix(still.yz, vec2(fan.x, fan.y - ${LEAN} * fan.x), crest);
      }
      if (mark.x < .5) {
        // At rest the head turns towards the room.
        float a = sign(pose.z) * .62 * min(1., mark.y), c = cos(a), s = sin(a);
        vec2 neck = vec2(0., -.135), q = still.xz - neck;
        still.xz = neck + vec2(c * q.x + s * q.y, c * q.y - s * q.x);
      }
      p = mix(mix(p, beating, clamp(mark.x, 0., 1.)), still, fold);
      leaf = mark;
      glow = pose.w;
      vec4 view = modelViewMatrix * instanceMatrix * vec4(p, 1.);
      eye = view.xyz;
      gl_Position = projectionMatrix * view;
    }`,
  fragmentShader: /* glsl */`
    varying vec3 eye;
    varying vec3 leaf;
    varying float glow;
    void main() {
      // Screen derivatives give each fold its own flat facet, like gold leaf.
      vec3 N = normalize(cross(dFdx(eye), dFdy(eye)));
      vec3 V = normalize(-eye);
      if (dot(N, V) < 0.) N = -N;
      vec3 sun = normalize(mat3(viewMatrix) * vec3(-.55,.18,-.8));
      vec3 bay = normalize(mat3(viewMatrix) * vec3(-.35,.8,.5));
      vec3 R = reflect(-V, N);
      // Burnished metal: dark where it mirrors the deck, bright towards the
      // lamps overhead, with a hot line wherever a facet turns to the dawn.
      float sky = smoothstep(-.35, .8, dot(R, mat3(viewMatrix) * vec3(0.,1.,0.)));
      float light = .1 + .25 * max(0., dot(N, bay)) + .7 * sky * sky + 1.4 * pow(max(0., dot(R, sun)), 5.);
      float rim = pow(1. - max(0., dot(N, V)), 2.2);
      float shine = pow(max(0., dot(R, bay)), 14.);
      float tone = max(0., leaf.z);
      vec3 color = mix(vec3(.17,.034,.002), vec3(.66,.225,.016), tone) * light;
      float chord = leaf.x - 1.;
      if (chord > -.01) {
        // Barred primaries, a pale leading edge and a fine shaft per feather.
        float width = fwidth(leaf.y) * 4.6;
        float wave = abs(fract(leaf.y * 4.6 - .3 * chord) - .5);
        float bar = smoothstep(.24 - width, .24 + width, wave) * smoothstep(.12, .3, chord) * smoothstep(.12,.2,leaf.y);
        color *= 1. - .74 * bar * (1. - smoothstep(.35, .9, width));
        float edge = 1. - smoothstep(.0, .22, chord);
        color = mix(color, vec3(.62,.86,1.) * (.3 + light), edge * .5);
      }
      // Near the lit wings and clouds the metal goes dark and only its rim
      // burns, so a bird stands out by brightness against gold as well as sky.
      color = color * glow * glow + vec3(1.,.55,.16) * (1.5 * rim + .8 * shine * (.3 + tone)) * (.45 + .6 * glow);
      if (leaf.z < -.5) color = vec3(.004,.005,.012);
      gl_FragColor = vec4(color, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
});

const TAIL = 12;
const quillLight = Array.from({ length: TAIL + 1 }, (_, j) => Math.sin(Math.PI * j / TAIL));

// Trails, halos and landing ripples share one additive buffer. The halo quads
// come first so the draw range can drop everything else once the birds rest.
function lightGeometry(count) {
  const quads = count * 2, points = quads * 4 + count * (TAIL + 1) * 2;
  const shape = new Float32Array(points * 3), index = [];
  const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  let k = 0;
  for (let i = 0; i < quads; i++) {
    index.push(k, k + 1, k + 2, k, k + 2, k + 3);
    for (const [x, y] of corners) shape.set([x, y, i < count ? 0 : 1], k++ * 3);
  }
  for (let i = 0; i < count; i++) {
    for (let j = 0; j <= TAIL; j++) {
      if (j < TAIL) index.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
      for (const side of [-1, 1]) shape.set([side, 1 - j / TAIL, 2], k++ * 3);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setIndex(index);
  geometry.setAttribute('shape', new THREE.BufferAttribute(shape, 3));
  for (const [name, size] of [['position', 3], ['along', 3], ['power', 2]]) {
    const attribute = new THREE.BufferAttribute(new Float32Array(points * size), size);
    attribute.setUsage(THREE.DynamicDrawUsage);
    geometry.setAttribute(name, attribute);
  }
  return geometry;
}

const lightMaterial = () => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true,
  // Add light but leave alpha alone. The window shafts read it as open sky.
  blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneFactor,
  blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
  vertexShader: /* glsl */`
    attribute vec3 shape;
    attribute vec3 along;
    attribute vec2 power;
    varying vec3 form;
    varying float strength;
    void main() {
      form = shape;
      strength = power.x;
      vec4 view = modelViewMatrix * vec4(position, 1.);
      // Distant birds stay at least a couple of pixels wide.
      float least = -view.z / projectionMatrix[1][1] * .0052;
      if (shape.z > 1.5) {
        vec3 run = mat3(modelViewMatrix) * along;
        vec2 across = normalize(cross(run, view.xyz).xy + vec2(1e-6));
        view.xy += across * shape.x * max(power.y, least * .55) * pow(shape.y, .8);
      } else if (shape.z > .5) {
        // The ripple lies almost flat, as it would on still water.
        view = modelViewMatrix * vec4(position + power.y * vec3(shape.x, shape.y * vec2(.4,.92)), 1.);
      } else {
        view.xy += shape.xy * max(power.y, least * 4.);
        // Draw the halo in front of its own bird.
        view.xyz *= 1. - .05 / max(.2, -view.z);
      }
      gl_Position = projectionMatrix * view;
    }`,
  fragmentShader: /* glsl */`
    varying vec3 form;
    varying float strength;
    void main() {
      vec3 color;
      if (form.z > 1.5) {
        float core = 1. - form.x * form.x;
        color = mix(vec3(1.,.2,.015), vec3(1.,.5,.13), form.y * form.y) * core * core * form.y * form.y;
      } else {
        float r = length(form.xy);
        if (r > 1.) discard;
        float soft = (1. - r) * (1. - r);
        if (form.z > .5) {
          // One soft wavelet runs out through the glass and is gone early.
          float ring = smoothstep(.5,.93,r) * (1. - smoothstep(.93,1.,r));
          color = vec3(1.,.5,.14) * ring * ring;
        } else {
          color = vec3(1.,.4,.08) * .2 * soft * soft + vec3(1.,.66,.3) * exp(-42. * r * r);
        }
      }
      #ifdef TONE_MAPPING
        // Without the light buffer each layer is graded before it is added.
        color *= .32;
      #endif
      gl_FragColor = vec4(color * strength, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
});

export function createFlock(scene, perches) {
  let view = 1, flight = createFlight(perches, view);
  let { order, touch, emerge, place, hold, plume } = flight;
  const { count } = flight;
  const root = new THREE.Group();
  root.name = 'Thirty birds';
  root.visible = false;
  scene.add(root);

  const geometry = birdGeometry();
  const pose = new THREE.InstancedBufferAttribute(new Float32Array(count * 4), 4);
  pose.setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute('pose', pose);
  const birds = new THREE.InstancedMesh(geometry, birdMaterial(), count);
  birds.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const lights = new THREE.Mesh(lightGeometry(count), lightMaterial());
  // Light falls on top of the glass feathers, so a bird passing behind a wing
  // still shows as a glow within it.
  birds.renderOrder = 2;
  lights.renderOrder = 3;
  birds.frustumCulled = lights.frustumCulled = false;
  root.add(birds, lights);
  const { position, along, power } = lights.geometry.attributes;
  const buffers = [birds.instanceMatrix, pose, position, along, power];

  const here = new THREE.Vector3(), past = new THREE.Vector3(), next = new THREE.Vector3();
  const waypoint = new THREE.Vector3();
  const nose = new THREE.Vector3(), up = new THREE.Vector3(), right = new THREE.Vector3();
  const basis = new THREE.Matrix4(), turn = new THREE.Quaternion(), size = new THREE.Vector3();
  const pitch = new THREE.Quaternion(), shoulder = new THREE.Vector3(1, 0, 0);
  const rest = order.map(perch => {
    // Near profile, breast turned a little to the room, looking outward.
    const { sign } = perches[perch], yaw = .34;
    nose.set(sign * Math.cos(yaw), 0, Math.sin(yaw));
    right.set(-nose.z, 0, nose.x);
    up.crossVectors(right, nose);
    return new THREE.Quaternion().setFromRotationMatrix(basis.makeBasis(right, up, nose.negate()));
  });

  // In the great wings each bird faces out along its quill and shows its back.
  const stations = () => order.map((perch, i) => {
    const { sign } = perches[perch];
    nose.subVectors(plume(i, flight.arrive[i], 0, next), plume(i, flight.arrive[i], .05, past)).normalize();
    up.set(-nose.y * sign, nose.x * sign, 0).multiplyScalar(.55);
    up.z += .84;
    right.crossVectors(nose, up).normalize();
    up.crossVectors(right, nose);
    return new THREE.Quaternion().setFromRotationMatrix(basis.makeBasis(right, up, nose.negate()));
  });
  let station = stations();

  function compose(reach) {
    view = reach;
    flight = createFlight(perches, reach);
    ({ order, touch, emerge, place, hold, plume } = flight);
    station = stations();
  }

  // Sample either side of the beat and bank into lateral acceleration only.
  // At the top of a sharp dive the vertical acceleration can exceed gravity.
  // Using it to drive roll would flip the bird upside down in a single frame.
  function attitude(i, seconds, center) {
    const h = .11;
    place(i, seconds - h, past);
    place(i, seconds + h, next);
    nose.subVectors(next, past);
    up.copy(past).add(next).addScaledVector(center, -2).multiplyScalar(.8 / (h * h));
    right.set(-nose.z, 0, nose.x);
    if (right.lengthSq() < 1e-10) return turn.copy(rest[i]);
    right.normalize();
    nose.normalize();
    const lean = up.dot(right) / 9.8;
    up.crossVectors(right, nose).addScaledVector(right, lean);
    right.crossVectors(nose, up).normalize();
    up.crossVectors(right, nose);
    return turn.setFromRotationMatrix(basis.makeBasis(right, up, nose.negate()));
  }

  // While hovering, a tiny drift can reverse the apparent heading. Turn into
  // the formation from a definite approach heading and leave on a definite
  // departure heading. Sampling the path keeps rewinds and resizes identical.
  function orient(i, seconds) {
    const enter = flight.arrive[i], depart = flight.part[i], land = touch[i];
    if (seconds >= land) return turn.copy(rest[i]);
    if (seconds >= enter && seconds <= depart) return turn.copy(station[i]);
    const sample = seconds < enter ? Math.min(seconds, enter - .34) : Math.max(seconds, depart + .4);
    attitude(i, sample, sample === seconds ? here : place(i, sample, waypoint));
    if (sample !== seconds) {
      const weight = seconds < enter ? smooth(sample, enter, seconds) : 1 - smooth(depart, sample, seconds);
      turn.slerp(station[i], weight);
    }
    return turn.slerp(rest[i], smooth(land - .42, land, seconds));
  }

  function light(k, center, strength, radius, corners) {
    for (let n = 0; n < corners; n++) {
      position.setXYZ(k + n, center.x, center.y, center.z);
      power.setXY(k + n, strength, radius);
    }
  }

  // Every sample on a quill shares the current endpoint in waypoint. Only
  // the part still following the bird's wake needs the earlier flight path.
  function trailPoint(i, seconds, sign, held, share, out) {
    if (held === 1) return quill(sign, share, out.copy(waypoint));
    place(i, seconds, out);
    if (held > 0) out.lerp(quill(sign, share, past.copy(waypoint)), held);
    return out;
  }

  function draw(seconds) {
    for (let i = 0; i < count; i++) {
      const land = touch[i], late = seconds - land;
      place(i, seconds, here);
      orient(i, seconds);
      const shown = smooth(emerge[i], emerge[i] + .7, seconds);
      const settled = smooth(land - .2, land + .9, seconds);
      // Beyond the glass the birds are drawn larger, so that twenty metres away
      // they still have wings, and a little larger in the outline of the wings.
      const far = smooth(-6.8, -11.5, here.z), held = hold(i, seconds);
      const span = (.184 + .03 * ((i * .7548777) % 1)) * shown * (1 + .75 * far + .2 * flight.open * held);
      // Present the breast to brake, then rock forward over the planted feet.
      const brake = smooth(-.32, -.05, late);
      const rock = .26 * brake - .41 * smooth(-.05, .14, late) + .15 * smooth(.14, .46, late);
      if (late > -.32 && late < .46) turn.multiply(pitch.setFromAxisAngle(shoulder, rock));
      basis.compose(here, turn, size.setScalar(span));
      birds.setMatrixAt(i, basis);

      // When the two wings meet, mirrored birds glide on the same slow beat.
      // The wrists trail the shoulders. Light catches each pair in turn on
      // the first upsweep, while the whole silhouette is still intact.
      let arm = 0, hand = 0, glint = 0;
      if (held > 0) {
        const sweep = flight.sweep(i, seconds);
        arm = held * (.16 + .46 * Math.sin(sweep + .45));
        hand = held * (.1 + .64 * Math.sin(sweep));
        glint = held * (1 - smooth(0, .45, Math.abs(sweep)));
      }
      // Outside the formation each bird has its own short bursts of flight.
      // The last upstroke brakes the approach before both wings fold.
      if (held < 1) {
        const flare = smooth(land - .85, land - .3, seconds);
        const burst = smooth(-.55, .35, Math.sin(TAU * (.46 * seconds + (i * .618034) % 1)));
        const force = ((.055 + .7 * burst) * (1 - flare) + .8 * flare) * (1 - brake);
        const phase = TAU * ((4.5 + .7 * ((i * .381966) % 1)) * seconds + (i * .7548777) % 1);
        const beat = phase - .2 * Math.sin(phase);
        const raise = .13 + .26 * flare + .58 * brake - .84 * smooth(.01, .29, late);
        arm += (1 - held) * (raise + force * Math.sin(beat));
        hand += (1 - held) * (raise * .7 + force * 1.15 * Math.sin(beat - .95));
      }
      const fold = smooth(land - .02, land + .42, seconds);
      const breath = Math.sin(Math.PI * clamp((seconds - 14 - .35 * i / count) / 1.65, 0, 1)) ** 2;
      const spark = late > 0 ? Math.exp(-3.4 * late) * smooth(0, .12, late) : 0;
      const near = 1.3 - .46 * held + .32 * glint, flown = near + (1.95 - near) * far;
      const crest = smooth(.38, .72, late) * (1 - smooth(.95, 1.6, late));
      const { sign } = perches[order[i]];
      pose.setXYZW(i, arm, hand, sign * (fold + crest), flown + (.88 - flown) * settled + .7 * spark + .75 * breath);

      const halo = shown * (.36 + 1.64 * far - .22 * held);
      const wave = clamp(late / .6, 0, 1);
      light((count + i) * 4, here, late > 0 ? .8 * (1 - wave) ** 3 * smooth(0, .15, wave) : 0,
        .03 + .08 * (1 - (1 - wave) ** 2), 4);
      here.y += span * (.1 + .1 * settled);
      light(i * 4, here, halo + (.15 - halo) * settled + .5 * spark + .5 * breath, .1 + .05 * breath, 4);

      const k = count * 8 + i * (TAIL + 1) * 2;
      const trail = shown * (.95 + 1.1 * far + .48 * held + .56 * glint) * (1 - smooth(land - .35, land + .2, seconds));
      // Short near the room, long in the sky. In the great wings the light
      // lies along the quills, so thirty trails become thirty feathers.
      const lag = .009 + .012 * far;
      if (held > 0) plume(i, seconds, 0, waypoint);
      // Extend the quill one step beyond the bird for the tangent at its tip.
      trailPoint(i, seconds + lag, sign, held, -.52 / TAIL, next);
      for (let j = 0; j <= TAIL; j++) {
        trailPoint(i, seconds - lag * j, sign, held, .52 * j / TAIL, here);
        next.sub(here);
        // A quill begins softly behind its bird, so each feather stands apart.
        const bright = trail * (1 - held * (1 - quillLight[j]));
        for (let n = k + j * 2; n < k + j * 2 + 2; n++) {
          position.setXYZ(n, here.x, here.y + .018, here.z);
          along.setXYZ(n, next.x, next.y, next.z);
          power.setXY(n, bright, .012 + (.012 + .014 * flight.open) * held);
        }
        next.copy(here);
      }
    }
    lights.geometry.setDrawRange(0, seconds >= HOMECOMING ? count * 6 : Infinity);
    for (const item of buffers) item.needsUpdate = true;
  }

  // mood.homing sets the whole pose. reach is half the width of the view one
  // metre ahead of the eye, tan(fov / 2) * aspect, and only changes on a resize.
  let shown = 0, priming = false;
  function update(time, step, mood, reduced, reach = Infinity) {
    const homing = mood?.homing > 0 ? mood.homing : 0;
    const seconds = homing && reduced ? HOMECOMING : Math.min(HOMECOMING, homing);
    // Every landscape view fits the full wings, so it shares one composition.
    const width = reach > 0 ? Math.min(reach, 1) : 1;
    if (seconds === shown && width === view) return;
    if (width !== view) compose(width);
    shown = seconds;
    root.visible = count > 0 && (priming || seconds > 0);
    if (root.visible) draw(seconds);
  }

  // Compiles both materials and uploads their buffers ahead of the finale. Call
  // prime(true), draw one ordinary frame, then prime(false). Everything is
  // really drawn, because drivers build a pipeline on its first draw, but the
  // birds have no size yet and their lights no strength.
  function prime(on) {
    priming = on;
    root.visible = count > 0 && (on || shown > 0);
    if (on && root.visible && !shown) draw(0);
  }
  return { update, prime, settled: () => shown === 0 || shown === HOMECOMING };
}
