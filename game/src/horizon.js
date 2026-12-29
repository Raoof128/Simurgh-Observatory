import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { MIRROR } from './light.js';
import { geometry as orbit, landingAt, second, sunAt } from './sky.js';

// The takeover, seen through the same window. A pose names one moment and this
// file draws it. Nothing here keeps time, so a moment can be drawn twice, out
// of order or never, and an idle pose leaves the ordinary sunrise alone.
const { clamp, lerp, smoothstep } = THREE.MathUtils;
const RADIUS = 245.04;

// How firmly Vesper holds each wing. Port goes dark first, then starboard
// follows it into line.
export function wingsFor(pose) {
  if (!pose || pose.phase === 'idle' || pose.authority !== 'vesper') return { claim: 0, port: 0, starboard: 0 };
  const time = Number.isFinite(pose.elapsed) ? pose.elapsed : 0;
  return {
    claim: smoothstep(time, 0, .5),
    port: smoothstep(time, .1, .8),
    starboard: smoothstep(time, .7, 1.7),
  };
}

// How far the damage has run, from the landing point to the horizon. The beam
// opens it and the fracture carries it on, so it never retreats when the beam ends.
export function damageFor(pose) {
  const share = .2;
  if (pose?.phase === 'beam') return share * smoothstep(pose.progress, .2, 1);
  if (pose?.phase === 'fracture' || pose?.phase === 'aftermath') return lerp(share, 1, clamp(pose.fracture, 0, 1));
  return 0;
}

function sequence(seed) {
  let n = seed;
  return () => {
    n = (n * 16807) % 2147483647;
    return (n - 1) / 2147483646;
  };
}

// Places a part of either world. Ground coordinates are a bearing times an arc.
const placing = /* glsl */ `
  uniform float turn, approach;
  const vec3 DOWN = vec3(0., -.90166, -.43244), AHEAD = vec3(0., .43244, -.90166);
  vec2 turned(vec2 g, float a) { return mat2(cos(a), -sin(a), sin(a), cos(a)) * g; }
  vec3 settle(vec2 g, float lift, vec3 local, bool upper) {
    float arc = max(length(g), .0001), edge = edgeOf(approach);
    vec2 head = g / arc;
    vec3 down = upper ? AXIS : DOWN;
    vec3 along = upper ? ACROSS * head.x - vec3(0., 0., head.y) : vec3(head.x, AHEAD.yz * head.y);
    vec3 side = upper ? ACROSS * head.y + vec3(0., 0., head.x) : vec3(head.y, -AHEAD.yz * head.x);
    float from = upper ? RADIUS / sqrt(1. - edge * edge) : ORBIT, b = arc / RADIUS;
    vec3 up = sin(b) * along - cos(b) * down, out_ = cos(b) * along + sin(b) * down;
    return down * from + up * (RADIUS + lift + local.z) + out_ * dot(local.xy, head) + side * dot(local.xy, vec2(head.y, -head.x));
  }
  // Everything out there lies behind the station, in order of distance.
  vec4 beyond(vec3 p) {
    vec4 clip = projectionMatrix * vec4(mat3(viewMatrix) * p, 1.);
    clip.z = clip.w * (.99984 + .00015 * clamp(length(p) / 130., 0., 1.));
    return clip;
  }
`;

// One slab: a piece of a continent with a level top, bays and headlands round
// its edge, a thin crust and a narrower root.
function slab({ bearing, arc, size, thick, lift, spin, delay, upper = false, seed }) {
  const next = sequence(seed), points = 96, long = 1.25 + .3 * next(), heading = (next() - .5) * .8;
  const waves = [2, 3, 5, 8, 13, 21, 34].map((n, i) => [n, next() * Math.PI * 2, .20 / (1 + i * .62)]);
  const outline = Array.from({ length: points }, (_, i) => {
    const a = i / points * Math.PI * 2;
    const reach = size * (.86 + waves.reduce((sum, [n, phase, gain]) => sum + gain * Math.sin(n * a + phase), 0) * .62);
    const x = Math.cos(a) * reach * long, y = Math.sin(a) * reach / long;
    return [x * Math.cos(heading) - y * Math.sin(heading), x * Math.sin(heading) + y * Math.cos(heading)];
  });
  // A flat plate stands furthest above the sphere at its outermost headland.
  // Bury even that edge until the split reaches it from the station side.
  const slope = .035;
  const cover = outline.reduce((highest, [x, y]) =>
    Math.max(highest, (x * x + y * y) / (2 * RADIUS) - slope * y), 0) + .06 * thick;
  const layers = [[1, 0], [.985, -.34], [.90, -.66], [.70, -1]];
  const rings = layers.map(([wide, deep]) => outline.map(([x, y]) => {
    const rough = deep ? 1 + .13 * (next() - .5) : 1;
    return [x * wide * rough, y * wide * rough, thick * deep * (deep ? 1 + .35 * (next() - .5) : 1)];
  }));
  const position = [], skin = [], move = [], index = [];
  const vertex = ([x, y, z], kind) => {
    position.push(x, y, z);
    move.push(lift, delay, cover + slope * y);
    return skin.push(kind) - 1;
  };
  // Facet normals come from screen derivatives. Only the boundary between
  // cloud and rock needs separate vertices.
  const top = vertex([0, 0, 0], 0), root = vertex([0, 0, -thick * 1.15], 1);
  const rim = rings[0].map(p => vertex(p, 0));
  const wall = rings.map(ring => ring.map(p => vertex(p, 1)));
  // The second world is a mirror image, so its slabs wind the other way.
  const face = (a, b, c) => index.push(a, upper ? c : b, upper ? b : c);
  for (let i = 0; i < points; i++) {
    const j = (i + 1) % points;
    face(top, rim[i], rim[j]);
    for (let k = 1; k < wall.length; k++) {
      face(wall[k - 1][i], wall[k][i], wall[k][j]);
      face(wall[k - 1][i], wall[k][j], wall[k - 1][j]);
    }
    face(root, wall[3][j], wall[3][i]);
  }
  const count = skin.length, fill = values => new THREE.Float32BufferAttribute(Array(count).fill(values).flat(), values.length);
  const result = new THREE.BufferGeometry();
  result.setIndex(index);
  result.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  result.setAttribute('skin', new THREE.Float32BufferAttribute(skin, 1));
  result.setAttribute('seat', fill([arc * Math.sin(bearing), arc * Math.cos(bearing), upper ? 1 : 0, thick]));
  result.setAttribute('move', new THREE.Float32BufferAttribute(move, 3));
  result.setAttribute('spin', fill(spin));
  return result;
}

const pieces = [
  // Few enough to be counted, and large enough to be countries.
  { bearing: -.31, arc: 54, size: 9.5, thick: 1.9, lift: 6.0, spin: [.17, -.13, .06], delay: .02, seed: 11 },
  { bearing: .30, arc: 50, size: 12., thick: 2.3, lift: 7.2, spin: [.20, .15, -.05], delay: .06, seed: 37 },
  { bearing: .04, arc: 64, size: 7.5, thick: 1.6, lift: 10.4, spin: [.24, .05, .12], delay: .14, seed: 59 },
  { bearing: .06, arc: 34, size: 6.4, thick: 1.5, lift: 1.9, spin: [.13, -.12, .06], delay: .04, upper: true, seed: 101 },
];

function slabs(shared) {
  const material = new THREE.ShaderMaterial({
    uniforms: shared,
    vertexShader: /* glsl */ `
      attribute float skin;
      attribute vec4 seat;
      attribute vec3 move;
      attribute vec3 spin;
      uniform float rift;
      varying vec3 at;
      varying vec4 rest;
      varying vec2 kind;
      ${orbit}
      ${second}
      ${placing}
      vec3 roll(vec3 p, vec3 a) {
        vec3 c = cos(a), s = sin(a);
        p.yz = vec2(c.x * p.y - s.x * p.z, s.x * p.y + c.x * p.z);
        p.xz = vec2(c.y * p.x + s.y * p.z, c.y * p.z - s.y * p.x);
        return vec3(c.z * p.x - s.z * p.y, s.z * p.x + c.z * p.y, p.z);
      }
      void main() {
        float k = smoothstep(move.y, 1., rift);
        bool upper = seat.z > .5;
        vec3 local = roll(position, spin * k);
        float rise = move.x * k;
        at = settle(seat.xy, rise, local, upper);
        // The sky has no depth buffer. Slice each plate against the retreating
        // shell here so the high edges break free before the hot roots.
        float height = rise + local.z + dot(local.xy, local.xy) * (.5 / RADIUS);
        float shell = mix(move.z, -.5 * seat.w, k);
        vec2 ground = seat.xy + position.xy;
        rest = vec4(upper ? ground : turned(ground, -turn), position.z / seat.w, height - shell);
        kind = vec2(skin, seat.z);
        gl_Position = beyond(at);
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D clouds, surface;
      uniform vec3 sun;
      uniform float approach, rift;
      varying vec3 at;
      varying vec4 rest;
      varying vec2 kind;
      ${orbit}
      ${second}
      void main() {
        vec3 d = normalize(at), n = normalize(cross(dFdx(at), dFdy(at)));
        if (rest.w <= 0.) discard;
        n *= sign(-dot(n, d));
        float near = dot(d, sun), r2 = 2. - 2. * near;
        float warm = exp(-r2 * 5.);
        vec3 beam = mix(vec3(.30, .32, .36), vec3(2.3, 1.15, .48), warm);
        float facing = max(dot(n, sun), 0.);
        // Thin edges catch the Sun that stands behind them.
        float brink = pow(max(0., 1. - abs(dot(n, d))), 7.);
        vec3 color;
        if (kind.x < .5) {
          float arc = length(rest.xy);
          vec2 head = rest.xy / max(arc, .001);
          float edge = edgeOf(approach);
          vec2 uv = kind.y > .5
            ? locate(vec2(-head.x, head.y), 83. * arc / RADIUS / acos(sqrt(1. - edge * edge)))
            : locate(head, arc);
          vec4 cloud = texture2D(clouds, uv), ground = texture2D(surface, uv);
          float dry = smoothstep(.2, .6, ground.a);
          vec3 paint = mix(vec3(.012, .022, .034), pow(ground.rgb, vec3(1.8)) * .62, dry);
          paint = mix(paint, vec3(.66) * mix(.4, 1., cloud.g), cloud.r);
          color = paint * (beam * (.03 + .22 * facing) + vec3(.012, .016, .023));
        } else {
          // Broken rock. Heat gathers toward the root that left the ground last.
          float layer = .5 + .5 * sin(rest.z * 21. + rest.x * .9 + rest.y * .7);
          vec3 rock = mix(vec3(.012, .010, .010), vec3(.026, .020, .017), layer);
          color = rock * (beam * (.10 + .9 * facing) + .05);
          float deep = clamp(-rest.z, 0., 1.);
          color += vec3(1.05, .29, .045) * pow(deep, 7.) * .5 * (1. - smoothstep(.45, 1., rift)) * (kind.y > .5 ? .4 : 1.);
        }
        color += beam * brink * (.03 + .30 * warm);
        float value = dot(color, vec3(.27, .60, .13));
        float heat = smoothstep(-.12, .42, (color.r - color.b) / max(color.r + color.b, .0001));
        heat *= smoothstep(.004, .09, value);
        color = mix(color, value * mix(vec3(.84, 1.00, 1.28), vec3(1.42, .93, .50), heat), .84 * approach);
        gl_FragColor = vec4(max(color, 0.), 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const plates = pieces.map(slab), geometry = mergeGeometries(plates);
  for (const plate of plates) plate.dispose();
  return new THREE.Mesh(geometry, material);
}

// The sky lies behind everything, so the Moon would pass in front of the second
// world. This writes that world's depth and no colour, and eclipses the Moon.
function shade(shared) {
  const columns = 220, position = [], index = [];
  for (let i = 0; i <= columns; i++) {
    const along = (i / columns - .5) * 3.6;
    position.push(along, 0, 0, along, 1, 0);
    if (i < columns) index.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3);
  }
  const result = new THREE.BufferGeometry();
  result.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  result.setIndex(index);
  const material = new THREE.ShaderMaterial({
    uniforms: shared, colorWrite: false, side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      uniform float approach, rift;
      ${second}
      void main() {
        float limb = edgeOf(approach) + rift * torn(position.x + .03, 17.), over = mix(limb, .97, position.y);
        vec3 d = AXIS * over + sqrt(1. - over * over) * (ACROSS * sin(position.x) - vec3(0., 0., cos(position.x)));
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * d, 1.);
        gl_Position.z = gl_Position.w * .999996;
      }`,
    fragmentShader: 'void main() { gl_FragColor = vec4(0.); }',
  });
  return new THREE.Mesh(result, material);
}

// Fissures run from the landing point in a few long branches.
function fissures(shared) {
  const next = sequence(2027), position = [], strand = [], index = [];
  function branch(x, y, heading, reach, width, start, depth) {
    const steps = Math.ceil(reach / 1.1);
    let px = x, py = y, a = heading, previous;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps, half = 2.4 * width * Math.pow(1 - t, .7) * (.6 + .8 * next()) + .03;
      const nx = Math.cos(a), ny = -Math.sin(a), k = position.length / 3;
      position.push(px + nx * half, py + ny * half, 0, px - nx * half, py - ny * half, 0);
      strand.push(start + reach * t, 1, start + reach * t, -1);
      // Child branches append their own pairs before this branch resumes.
      if (i) index.push(previous, previous + 1, k, k, previous + 1, k + 1);
      previous = k;
      if (depth && i > 1 && i < steps - 3 && next() < .10) {
        branch(px, py, a + (next() < .5 ? -1 : 1) * (.5 + .6 * next()), reach * (1 - t) * .55, half * .7, start + reach * t, depth - 1);
      }
      a = heading + (a - heading) * .6 + (next() - .5) * .95;
      px += Math.sin(a) * reach / steps;
      py += Math.cos(a) * reach / steps;
    }
  }
  for (const [heading, reach, width] of [[-.30, 26, .46], [1.05, 30, .42], [2.75, 15, .34], [-1.9, 13, .30]]) {
    branch(0, 0, heading, reach, width, 0, 2);
  }
  const result = new THREE.BufferGeometry();
  result.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  result.setAttribute('strand', new THREE.Float32BufferAttribute(strand, 2));
  result.setIndex(index);
  const material = new THREE.ShaderMaterial({
    uniforms: shared, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending, premultipliedAlpha: true,
    vertexShader: /* glsl */ `
      attribute vec2 strand;
      uniform vec2 landing;
      varying vec2 path;
      varying vec3 at;
      ${orbit}
      ${second}
      ${placing}
      void main() {
        path = strand;
        at = settle(turned(position.xy + landing, turn), .02, vec3(0.), false);
        gl_Position = beyond(at);
      }`,
    fragmentShader: /* glsl */ `
      uniform float crack, rift, turn;
      varying vec2 path;
      varying vec3 at;
      ${orbit}
      ${second}
      void main() {
        vec3 d = normalize(at);
        vec2 level = vec2(d.x, dot(d, vec3(0., .43244, -.90166)));
        float depth = dot(d, vec3(0., -.90166, -.43244)) - TANGENT - rift * torn(atan(level.x, level.y), 3.);
        // Let the trailing edge of the ramp reach even the 30-unit tip.
        float reach = 32.5 * smoothstep(0., .75, crack);
        float open = smoothstep(0., 2.5, reach - path.x) * smoothstep(0., .004, depth);
        // A thin seam of heat with a faint spill, brighter where the ground gapes.
        float x = path.y * path.y, gape = .35 + .65 * shelf(path.x * .9 + 7.);
        float heat = (exp(-x * 26.) + .10 * (1. - x) * (1. - x)) * gape;
        vec3 hot = mix(vec3(1.7, .50, .09), vec3(4.2, 2.4, 1.0), exp(-x * 60.));
        gl_FragColor = vec4(hot * open * heat * (1. - smoothstep(.55, 1., rift)), 0.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  return new THREE.Mesh(result, material);
}

// The station's laser leaves the spine and runs to the vanishing point of the
// landing direction. It keeps a readable width however far it goes.
function lance(shared) {
  const rows = 40, position = [], index = [];
  for (let i = 0; i <= rows; i++) {
    const along = i ? .05 * Math.pow(60000, (i - 1) / (rows - 1)) : 0;
    position.push(along, 1, 0, along, -1, 0);
    if (i < rows) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 2, i * 2 + 1, i * 2 + 3);
  }
  const result = new THREE.BufferGeometry();
  result.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  result.setIndex(index);
  const material = new THREE.ShaderMaterial({
    uniforms: shared, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending, premultipliedAlpha: true,
    vertexShader: /* glsl */ `
      uniform vec2 landing;
      varying vec2 across;
      ${orbit}
      ${second}
      ${placing}
      void main() {
        vec3 line = mat3(viewMatrix) * normalize(settle(turned(landing, turn), 0., vec3(0.), false));
        vec3 p = (viewMatrix * vec4(0., 2.345, -1.57, 1.)).xyz + line * position.x;
        vec3 side = normalize(cross(line, p) + vec3(0., 1e-6, 0.));
        float wide = (.062 + .0078 * max(-p.z, 0.)) * mix(.30, 1., smoothstep(0., .9, position.x));
        across = vec2(position.y, position.x);
        gl_Position = projectionMatrix * vec4(p + side * position.y * wide, 1.);
        gl_Position.z = min(gl_Position.z, gl_Position.w * .99983);
      }`,
    fragmentShader: /* glsl */ `
      uniform float blast;
      varying vec2 across;
      void main() {
        float x = across.x * across.x;
        float core = 1. - smoothstep(0., .055, x), halo = pow(max(0., 1. - x), 5.);
        vec3 light = vec3(5.2, 4.3, 3.2) * core + vec3(.66, .38, .19) * halo;
        gl_FragColor = vec4(light * blast, 0.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  return new THREE.Mesh(result, material);
}

export function createHorizon(scene, { sky, instrument } = {}) {
  const strained = sky.strain();
  const { approach, rift, blast, crack, sun, night, landing } = strained.uniforms, { turn } = strained.shared;
  const shared = { ...strained.shared, ...strained.uniforms };
  const parts = { shade: shade(shared), slabs: slabs(shared), fissures: fissures(shared), lance: lance(shared) };
  const distant = [parts.shade, parts.slabs, parts.fissures];
  Object.values(parts).forEach((mesh, i) => {
    mesh.name = ['Second limb', 'Broken crust', 'Fissures', 'Station laser'][i];
    // Their shaders place them. The scene graph knows nothing of where they are.
    mesh.frustumCulled = mesh.visible = false;
    mesh.renderOrder = 1001 + i;
    scene.add(mesh);
  });
  parts.slabs.onBeforeRender = () => strained.follow(parts.slabs);
  let active = false, still = true;

  function set(pose) {
    approach.value = clamp(pose?.approach || 0, 0, 1);
    rift.value = clamp(pose?.fracture || 0, 0, 1);
    blast.value = clamp(pose?.beam || 0, 0, 1);
    crack.value = damageFor(pose);
    active = approach.value > 0 || blast.value > 0 || rift.value > 0;
    still = !pose || pose.phase === 'idle' || pose.phase === 'aftermath';
    strained.show(active);
    // The deck's blurred reflection cannot resolve these three.
    for (const mesh of distant) mesh.layers.disable(MIRROR);
    parts.shade.visible = approach.value > 0;
    parts.slabs.visible = rift.value > 0;
    // The fault is cold at the end, and a cold seam gives no light.
    parts.fissures.visible = crack.value > 0 && rift.value < 1;
    parts.lance.visible = blast.value > 0;
    instrument?.hold?.(wingsFor(pose));
  }

  // The second world holds the last of the sunrise in the gap.
  function update(time, step, mood) {
    if (!active) return;
    const dawn = Number.isFinite(mood?.dawn) ? clamp(mood.dawn, 0, 1) : .5;
    const held = lerp(dawn, .468, smoothstep(approach.value, 0, 1));
    sunAt(held, sun.value);
    landingAt(turn.value, landing.value);
    night.value = (1 - smoothstep(dawn, .08, .4)) * (1 - approach.value);
  }

  return { set, update, settled: () => still };
}
