import * as THREE from 'three';
import { HOMECOMING } from './mood.js';

// Si morgh, thirty birds. They rise out of the dawn as one great bird, wheel
// around the instrument and settle along its feathers until the two wings are
// whole. Every pose is a pure function of seconds since B came home, so the
// scene can be scrubbed, paused or rewound without any stored state.
//
//   0   sparks leave the Sun and rise together into one great flying shape
//   3   it banks across the limb, passes the glass and unwinds into a ribbon
//   6   the ribbon wheels once around the wings
//   9   it opens left and right, landing from the lowest feathers outward and up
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
// between the Sun and the left wing, banks over the limb, turns outside the
// right wing tip, passes below both irises and climbs behind the wings to come
// through the open V.
const SUN = [-14, 3.5, -23.8];
const GATE = 8.9;
const route = spline([
  [0, -14, 3.1, -23.6], [1.3, -13.5, 4.5, -20.9], [2.4, -12.1, 5.75, -17.8], [3.1, -10.6, 5.3, -15.7],
  [3.8, -6.7, 3.1, -12.9], [4.45, -1.5, 2.35, -10.1], [5.15, 3.1, 2.75, -6.6], [5.78, 3.45, 2.75, -2.9],
  [6.35, 1.6, 2, -.72], [6.9, -.7, 1.8, -.62], [7.55, -2.85, 2.5, -1.75], [8.2, -2, 3.2, -3.75],
  [GATE, 0, 3.02, -2.05], [9.45, 0, 2.3, -.95],
], [0, .8, 1.6], [0, -1, 1.6]);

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

export function createFlight(perches) {
  const count = perches.length;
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
  const touch = beats.map(value => 9.95 + 3.85 * value / Math.max(1, beat));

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
  const delay = (i, seconds) => fraction(i) * 2.6 * smooth(4, 11, seconds);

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
    // and narrowest where it threads between the two receivers.
    const width = .62 - .32 * smooth(5.2, 6.3, u) + .22 * smooth(7, 7.7, u) - .39 * smooth(8, GATE, u);
    const angle = golden(i) + 1.15 * u, spread = .35 + .65 * ((i * .7548777) % 1);
    const x2 = width * spread * Math.cos(angle), y2 = .72 * width * spread * Math.sin(angle);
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

  // One private descent per bird: through the V, forward of the prow, out below
  // the feathers, then a short climb that spends the last speed on the perch.
  const before = new THREE.Vector3(), after = new THREE.Vector3();
  const leave = [], legs = [];
  order.forEach((perch, i) => {
    let low = GATE - 1, high = GATE + 4;
    for (let n = 0; n < 40; n++) {
      const middle = (low + high) / 2;
      if (middle - delay(i, middle) < GATE) low = middle; else high = middle;
    }
    const from = low, land = touch[i], { x, y, z, sign } = perches[perch];
    const step = .004;
    cruise(i, from - step, before);
    cruise(i, from + step, after);
    const speed = after.clone().sub(before).divideScalar(2 * step);
    cruise(i, from, before);
    const span = land - from, reach = Math.abs(x);
    leave.push(from);
    legs.push(spline([
      [from, before.x, before.y, before.z],
      [from + span * .36, sign * (.3 + .16 * reach), 2.02 + .08 * (y - 2), -.92],
      [from + span * .7, sign * (reach + .16), y - .3, z + .62],
      [land, x, y, z],
    ], speed.toArray(), [-sign * .12, .3, -.35]));
  });

  // The bird's resting point, which is also the point that meets the feather.
  function place(i, seconds, out) {
    if (seconds >= touch[i]) return out.copy(perches[order[i]]);
    if (seconds <= leave[i]) return cruise(i, seconds, out);
    trace(legs[i], seconds, out);
    return out;
  }
  return { count, order, touch, emerge, leave, place };
}

// One folded-gold bird, a unit across the wings, nose along -Z, standing on
// its origin. Every vertex carries its place with the wings open and closed,
// so flight, flare and rest share a single buffer and a single draw.
function birdGeometry() {
  const open = [], shut = [], mark = [], index = [];
  const vertex = (a, b, wing, bar, tone) => {
    open.push(...a);
    shut.push(...b);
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
    return level.map((spot, k) => vertex(spot, upright[k], 0, 0, row[8]));
  });
  for (let i = 0; i + 1 < rows.length; i++) {
    for (let k = 0; k < sides; k++) {
      const n = (k + 1) % sides;
      face(rows[i][k], rows[i][n], rows[i + 1][k], rows[i][n], rows[i + 1][n], rows[i + 1][k]);
    }
  }

  // The hoopoe leads the birds in Attar's poem. Its crest lies along the neck
  // in flight and opens like a fan on the perch.
  const root = vertex([0, .165, -.262], [0, .352, -.112], 0, 0, .7);
  let previous = null;
  for (let j = 0; j <= 10; j++) {
    const a = -.78 + 1.95 * j / 10, long = j % 2 ? .128 : .106;
    const point = share => vertex(
      [0, .165 + share * (.034 - .0022 * j), -.262 + share * (.055 + .009 * j)],
      [0, .352 + share * long * Math.cos(a), -.112 + share * long * Math.sin(a)], 0, 0, share < .8 ? .95 : 0);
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
      vertex([side * .037, .144 + y, -.262 + z], [side * .0385, .334 + y, -.13 + z], 0, 0, -1));
    face(eye[0], eye[1], eye[2], eye[1], eye[3], eye[2]);
    const hip = [side * .02, .08, 0];
    face(vertex(hip, [side * .02, .06, -.012], 0, 0, .2), vertex(hip, [side * .02, .06, .012], 0, 0, .2),
      vertex(hip, [side * .024, -.004, -.004], 0, 0, .2));

    // A forked tail, spread in the air and drawn together at rest.
    const tail = [
      [[.004,.09,.17], [.006,.03,.09], .5], [[.03,.088,.2], [.028,.02,.08], .4],
      [[.012,.08,.35], [.004,-.13,.21], .8], [[.062,.082,.34], [.03,-.13,.196], .3],
      [[.02,.078,.41], [.003,-.2,.262], .7], [[.13,.07,.56], [.032,-.27,.31], .1],
    ].map(([a, b, tone]) => vertex([side * a[0], a[1], a[2]], [side * b[0], b[1], b[2]], 0, 0, tone));
    face(tail[0], tail[1], tail[2], tail[1], tail[3], tail[2], tail[2], tail[3], tail[4], tail[3], tail[5], tail[4]);

    // Swept wing: straight arm, pointed hand, notched along the primaries.
    // At rest it lies along the flank with the primaries over the tail.
    const stations = 12, wing = [];
    for (let i = 0; i <= stations; i++) {
      const s = i / stations;
      const lead = -.12 - .1 * Math.sin(Math.PI * Math.min(1, s / .42) / 2) + .5 * Math.max(0, s - .38) ** 1.35;
      const notch = s > .3 && i % 2 ? .8 : 1;
      const chord = .25 * (1 - .3 * s) * (1 - s ** 3.4) * notch + .003;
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
// a wing. mark.y runs from shoulder to wing tip. mark.z is the tone of gold.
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
      p = mix(mix(p, beating, min(1., mark.x)), closed, pose.z);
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
      vec3 sun = normalize(mat3(viewMatrix) * vec3(-.62,.3,-.72));
      vec3 bay = normalize(mat3(viewMatrix) * vec3(-.35,.8,.5));
      float light = .16 + .62 * max(0., dot(N, bay)) + .85 * max(0., dot(N, sun));
      light += .3 * pow(1. - max(0., dot(N, V)), 3.);
      float shine = pow(max(0., dot(N, normalize(bay + V))), 18.);
      float tone = max(0., leaf.z);
      vec3 color = mix(vec3(.5,.13,.012), vec3(1.05,.52,.13), tone) * light;
      float chord = leaf.x - 1.;
      if (chord > -.01) {
        // Barred primaries, a pale leading edge and a fine shaft per feather.
        float width = fwidth(leaf.y) * 4.6;
        float wave = abs(fract(leaf.y * 4.6 - .3 * chord) - .5);
        float bar = smoothstep(.24 - width, .24 + width, wave) * smoothstep(.12, .3, chord) * smoothstep(.12,.2,leaf.y);
        color *= 1. - .74 * bar * (1. - smoothstep(.35, .9, width));
        float edge = 1. - smoothstep(.0, .22, chord);
        color = mix(color, vec3(.62,.86,1.) * (.3 + light), edge * .6);
      }
      color += vec3(1.,.74,.38) * shine * .55 * (.3 + tone);
      color = leaf.z < -.5 ? vec3(.004,.005,.012) : color * glow;
      gl_FragColor = vec4(color, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
});

const TAIL = 12;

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
  blending: THREE.AdditiveBlending,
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
        view.xy += across * shape.x * max(power.y, least * .55);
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
          // One thin ring of light runs out through the glass of the feather.
          float ring = smoothstep(.84,.95,r) * (1. - smoothstep(.95,1.,r));
          color = vec3(1.,.5,.14) * ring;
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
  const flight = createFlight(perches);
  const { count, order, touch, emerge, place } = flight;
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

  const here = new THREE.Vector3(), past = new THREE.Vector3(), next = new THREE.Vector3();
  const nose = new THREE.Vector3(), up = new THREE.Vector3(), right = new THREE.Vector3();
  const basis = new THREE.Matrix4(), turn = new THREE.Quaternion(), size = new THREE.Vector3();
  const rest = order.map(perch => {
    // Near profile, breast turned a little to the room, looking outward.
    const { sign } = perches[perch], yaw = .34;
    nose.set(sign * Math.cos(yaw), 0, Math.sin(yaw));
    right.set(-nose.z, 0, nose.x);
    up.crossVectors(right, nose);
    return new THREE.Quaternion().setFromRotationMatrix(basis.makeBasis(right, up, nose.negate()));
  });

  // Heading and bank come from the path itself: a bird leans until its lift
  // matches gravity plus the turn, as a real one does.
  function attitude(i, seconds) {
    const h = .05;
    place(i, seconds - h, past);
    place(i, seconds + h, next);
    nose.subVectors(next, past);
    up.copy(past).add(next).addScaledVector(here, -2).multiplyScalar(.8 / (h * h));
    up.y += 9.8;
    if (nose.lengthSq() < 1e-8) return turn.copy(rest[i]);
    nose.normalize();
    right.crossVectors(nose, up).normalize();
    up.crossVectors(right, nose);
    return turn.setFromRotationMatrix(basis.makeBasis(right, up, nose.negate()));
  }

  function light(k, center, strength, radius, corners) {
    for (let n = 0; n < corners; n++) {
      position.setXYZ(k + n, center.x, center.y, center.z);
      power.setXY(k + n, strength, radius);
    }
  }

  function draw(seconds) {
    for (let i = 0; i < count; i++) {
      const land = touch[i], late = seconds - land;
      place(i, seconds, here);
      const shown = smooth(emerge[i], emerge[i] + .7, seconds);
      const settled = smooth(land - .2, land + .9, seconds);
      // Beyond the glass the birds are drawn larger, so that twenty metres away
      // they still have wings. They fluff out a little once they come to rest.
      const far = smooth(-6.8, -11.5, here.z);
      const span = (.178 + .036 * ((i * .7548777) % 1)) * shown * (1 + .75 * far + .22 * settled);
      attitude(i, seconds).slerp(rest[i], smooth(land - .42, land, seconds));
      basis.compose(here, turn, size.setScalar(span));
      birds.setMatrixAt(i, basis);

      // Bursts of beats with glides between them, then a hard flare to land.
      const flare = smooth(land - .85, land - .3, seconds);
      const burst = smooth(-.55, .35, Math.sin(TAU * (.46 * seconds + (i * .618034) % 1)));
      const force = (.12 + .62 * burst) * (1 - flare) + .8 * flare;
      const phase = TAU * ((4.5 + .7 * ((i * .381966) % 1)) * seconds + (i * .7548777) % 1);
      const raise = .13 + .3 * flare;
      const fold = smooth(land - .02, land + .42, seconds);
      const breath = Math.sin(Math.PI * clamp((seconds - 14 - .35 * i / count) / 1.65, 0, 1)) ** 2;
      const spark = late > 0 ? Math.exp(-3.4 * late) * smooth(0, .12, late) : 0;
      const flown = 1.75 + 1.6 * far;
      pose.setXYZW(i, raise + force * Math.sin(phase), raise * .7 + force * 1.15 * Math.sin(phase - .95), fold,
        flown + (2 - flown) * settled + 1.2 * spark + 1.1 * breath);

      const halo = shown * (.5 + 1.5 * far);
      const wave = clamp(late / 1.1, 0, 1);
      light((count + i) * 4, here, late > 0 ? 1.5 * (1 - wave) ** 2.2 * smooth(0, .12, wave) : 0,
        .04 + .17 * (1 - (1 - wave) ** 2), 4);
      here.y += span * (.1 + .1 * settled);
      light(i * 4, here, halo + (.34 - halo) * settled + .7 * spark + .5 * breath, .1 + .05 * breath, 4);

      const k = count * 8 + i * (TAIL + 1) * 2;
      const trail = shown * (.95 + 1.1 * far) * (1 - smooth(land - .35, land + .2, seconds));
      place(i, seconds + .027, next);
      for (let j = 0; j <= TAIL; j++) {
        place(i, seconds - .027 * j, here);
        next.sub(here);
        for (let n = k + j * 2; n < k + j * 2 + 2; n++) {
          position.setXYZ(n, here.x, here.y + .018, here.z);
          along.setXYZ(n, next.x, next.y, next.z);
          power.setXY(n, trail, .012 * (1 - .75 * j / TAIL));
        }
        next.copy(here);
      }
    }
    lights.geometry.setDrawRange(0, seconds >= HOMECOMING ? count * 6 : Infinity);
    for (const item of [birds.instanceMatrix, pose, position, along, power]) item.needsUpdate = true;
  }

  let shown = 0;
  function update(time, step, mood, reduced) {
    const homing = mood?.homing > 0 ? mood.homing : 0;
    const seconds = homing && reduced ? HOMECOMING : Math.min(HOMECOMING, homing);
    if (seconds === shown) return;
    shown = seconds;
    root.visible = count > 0 && seconds > 0;
    if (root.visible) draw(seconds);
  }
  return { update, settled: () => shown === 0 || shown === HOMECOMING };
}
