import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { CH, createMotion, present } from './mechanism.js';

const TAU = Math.PI * 2;
const { lerp, smoothstep } = THREE.MathUtils;

// Each row is a pair of joined cubics. Matching the x controls on the
// leading and trailing edges keeps the pointed ends from folding over.
const profiles = [
  [[.79,.91,1.13,1.42,1.74,2.02,2.145],
   [2.12,2.17,2.61,2.77,2.94,2.98,3.19],
   [2.06,2.12,2.37,2.48,2.61,2.68,3.188]],
  [[.61,.83,1.04,1.41,1.77,2.00,2.125],
   [2.01,2.12,2.43,2.55,2.65,2.62,2.84],
   [1.95,2.04,2.28,2.33,2.39,2.40,2.838]],
  [[.36,.68,.96,1.36,1.71,1.93,2.038],
   [1.94,2.05,2.34,2.37,2.41,2.35,2.55],
   [1.87,2.02,2.17,2.19,2.21,2.24,2.548]],
  [[.15,.56,.82,1.24,1.57,1.78,1.868],
   [1.84,2.12,2.19,2.19,2.16,2.10,2.285],
   [1.74,2.03,2.10,2.03,1.982,1.97,2.283]],
  [[.075,.38,.72,1.04,1.29,1.47,1.555],
   [1.67,1.98,2.14,2.045,1.966,1.934,2.044],
   [1.536,1.93,2.004,1.892,1.823,1.84,2.042]],
  [[.018,.22,.406,.693,.932,1.103,1.259],
   [1.305,1.78,1.992,1.933,1.882,1.781,1.853],
   [1.224,1.59,1.734,1.746,1.767,1.674,1.851]],
];

function cubic(values, t) {
  const i = t < .5 ? 0 : 3;
  const b = t * 2 - i / 3, a = 1 - b;
  return a*a*a*values[i] + 3*a*b*(a*values[i+1] + b*values[i+2]) + b*b*b*values[i+3];
}
const sweep = (index, t) => -.155 - .042 * index - .115 * Math.sin(t * Math.PI) + .235 * t * t;

// A point on the starboard feather. v runs from the leading to the trailing edge.
function vane(index, t, v) {
  const [span, crest, sole] = profiles[index];
  const top = cubic(crest, t), bottom = cubic(sole, t);
  const camber = (top - bottom) * (.24 * Math.sin(Math.PI * v) - .11 * v);
  return [cubic(span, t), lerp(top, bottom, v), sweep(index, t) + camber];
}

// The rail climbs through each gate. Both gates turn toward the spine, so a
// report on the rail has to cross the shutter plane to reach its receiver.
const SLOPE = Math.atan(.57), CS = Math.cos(SLOPE), SN = Math.sin(SLOPE);
const TOE = .66, GATE = .74;
const railY = u => 1.867 + .57 * u;
const gateY = railY(GATE) + .1;
const RECEIVER = 1.471, WELL = .1353;
const DETENT = .58, MOUTH = 1.205;

// Colour, metalness, roughness and the pattern drawn by the metal shader.
const skin = (color, metal, rough, kind = 0) => ({ color: new THREE.Color(color), metal, rough, kind });
const PLAIN = 0, INLAY = 1, LATTICE = 2, GLAZE = 3, STAR = 4;
const gold = skin(0xd8963f, .97, .25), bright = skin(0xf2bd69, .97, .17);
const bronze = skin(0x8a4f28, .94, .34), steel = skin(0x5a5d66, .9, .36);
const night = skin(0x0a101b, .35, .62), slate = skin(0x2b2f38, .84, .42);
const lapis = skin(0x0a2167, .1, .24), ivory = skin(0xe0cba0, .02, .36, GLAZE);
const enamel = skin(0xf3e4c2, .0, .5);
const inlay = { ...lapis, kind: INLAY }, tile = { ...bronze, kind: STAR };
const lattice = { ...gold, kind: LATTICE };

function dress(geometry, { color, metal, rough, kind }) {
  const count = geometry.attributes.position.count;
  const colors = new Float32Array(count * 3), finish = new Float32Array(count * 3);
  for (let i = 0; i < count * 3; i += 3) {
    color.toArray(colors, i);
    finish[i] = metal;
    finish[i + 1] = rough;
    finish[i + 2] = kind;
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('finish', new THREE.BufferAttribute(finish, 3));
  if (!geometry.index) geometry.setIndex(Array.from({ length: count }, (_, i) => i));
  return geometry;
}
function mirrored(source) {
  const geometry = source.clone();
  const { position, normal, form } = geometry.attributes, index = geometry.index;
  for (let i = 0; i < position.count; i++) {
    position.setX(i, -position.getX(i));
    if (normal) normal.setX(i, -normal.getX(i));
    if (form) form.setW(i, form.getW(i) + 8);
  }
  for (let i = 0; i < index.count; i += 3) {
    const a = index.getX(i);
    index.setX(i, index.getX(i + 1));
    index.setX(i + 1, a);
  }
  return geometry;
}
function spread(geometry) {
  const { position } = geometry.attributes, { index } = geometry;
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  let area = 0;
  for (let i = 0; i < index.count; i += 3) {
    a.fromBufferAttribute(position, index.getX(i));
    b.fromBufferAttribute(position, index.getX(i + 1)).sub(a);
    c.fromBufferAttribute(position, index.getX(i + 2)).sub(a);
    area += b.cross(c).length() / 2;
  }
  return area;
}
const collect = parts => {
  const geometry = mergeGeometries(parts);
  for (const part of parts) part.dispose();
  return geometry;
};

function chamfer(w, h, d, b = .003) {
  const x = w/2 - b, y = h/2 - b;
  const shape = new THREE.Shape([[-x,-y],[x,-y],[x,y],[-x,y]].map(([a,c]) => new THREE.Vector2(a,c)));
  return new THREE.ExtrudeGeometry(shape, {
    depth: d - 2*b, bevelEnabled: true, bevelSegments: 1, bevelThickness: b, bevelSize: b,
  }).translate(0, 0, b - d/2);
}
function slab(outline, z, depth, bevel = .004) {
  const shape = new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y)));
  return new THREE.ExtrudeGeometry(shape, {
    depth, bevelEnabled: bevel > 0, bevelSegments: 1, bevelThickness: bevel, bevelSize: bevel,
  }).translate(0, 0, z);
}

// Lean the normals of a flat face outward from a centre, as if it were crowned.
function crowned(geometry, x, y, amount) {
  const { position, normal } = geometry.attributes, n = new THREE.Vector3();
  for (let i = 0; i < position.count; i++) {
    if (Math.abs(normal.getZ(i)) < .9) continue;
    n.set((position.getX(i) - x) * amount, (position.getY(i) - y) * amount, Math.sign(normal.getZ(i))).normalize();
    normal.setXYZ(i, n.x, n.y, n.z);
  }
  return geometry;
}

// Sweep a convex outline through matching stations. Facets stay crisp around
// the outline and smooth along it, unless the section itself is round.
function loft(stations, round = false, caps = true) {
  const sides = stations[0].length, vertices = [], uv = [], triangles = [];
  const middle = stations.map(ring => ring.reduce((sum, p) => sum.map((n, i) => n + p[i] / sides), [0,0,0]));
  const lanes = round ? 1 : sides, across = round ? sides : 1;
  let along = 0;
  const lengths = middle.map((p, i) => along += i ? Math.hypot(...p.map((n, k) => n - middle[i-1][k])) : 0);
  for (let lane = 0; lane < lanes; lane++) {
    const base = vertices.length / 3;
    stations.forEach((ring, i) => {
      let girth = 0;
      for (let j = 0; j <= across; j++) {
        const p = ring[(lane + j) % sides], q = ring[(lane + j + 1) % sides];
        vertices.push(...p);
        uv.push(lengths[i], girth);
        girth += Math.hypot(p[0]-q[0], p[1]-q[1], p[2]-q[2]);
        if (i && j) {
          const k = base + i * (across + 1) + j, back = k - across - 1;
          triangles.push(back-1, back, k-1, k-1, back, k);
        }
      }
    });
  }
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  const at = (v, i) => v.fromArray(vertices, i * 3);
  // Orient by the first face, whichever way the caller listed the outline.
  at(a, triangles[0]); at(b, triangles[1]); at(c, triangles[2]);
  const face = b.clone().sub(a).cross(c.clone().sub(a));
  if (face.dot(a.add(b).add(c).divideScalar(3).sub(new THREE.Vector3(...middle[0]))) < 0) triangles.reverse();
  if (caps) for (const [i, j] of [[0, 1], [stations.length - 1, stations.length - 2]]) {
    const base = vertices.length / 3;
    for (const p of stations[i]) {
      vertices.push(...p);
      uv.push(p[0], p[1]);
    }
    at(a, base); at(b, base + 1); at(c, base + 2);
    const out = new THREE.Vector3(...middle[i]).sub(new THREE.Vector3(...middle[j]));
    const flip = b.clone().sub(a).cross(c.clone().sub(a)).dot(out) < 0;
    for (let k = 1; k < sides - 1; k++) triangles.push(base, base + (flip ? k+1 : k), base + (flip ? k : k+1));
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(triangles);
  geometry.computeVertexNormals();
  return geometry;
}
const circle = (sides, place) => Array.from({ length: sides }, (_, i) =>
  place(Math.cos(i * TAU / sides), Math.sin(i * TAU / sides)));

// A turned moulding. Points are [radius, height] with the metal on the left.
const turned = (points, segments = 96, start = 0, sweepBy = TAU) =>
  new THREE.LatheGeometry(points.map(([r, z]) => new THREE.Vector2(r, z)), segments, start, sweepBy).rotateX(Math.PI / 2);
const bead = (r, z, size, from, to, steps = 8) => Array.from({ length: steps + 1 }, (_, i) => {
  const a = (from + (to - from) * i / steps) * Math.PI / 180;
  return [r + size * Math.cos(a), z + size * Math.sin(a)];
});

// Flat panels carry metre coordinates, so every pattern keeps one scale.
function pane(w, h) {
  const geometry = new THREE.PlaneGeometry(w, h), { uv } = geometry.attributes;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) - .5) * w, (uv.getY(i) - .5) * h);
  return geometry;
}

const strokes = {
  A: [[0,0,2,6],[2,6,4,0],[.8,2.2,3.2,2.2]],
  B: [[0,0,0,6],[0,6,3,6],[3,6,4,5.1],[4,5.1,4,4.1],[4,4.1,3,3.2],[3,3.2,0,3.2],[3,3.2,4,2.2],[4,2.2,4,.9],[4,.9,3,0],[3,0,0,0]],
  C: [[4,.9,3,0],[3,0,1,0],[1,0,0,1],[0,1,0,5],[0,5,1,6],[1,6,3,6],[3,6,4,5.1]],
};
function letter(key, height, depth = .004) {
  const s = height / 6, w = height * .15;
  return collect(strokes[key].map(([a, b, c, d]) => {
    const length = Math.hypot(c-a, d-b) * s + w * .72;
    return new THREE.BoxGeometry(length, w, depth)
      .rotateZ(Math.atan2(d-b, c-a)).translate((a+c-4)*s/2, (b+d-6)*s/2, 0);
  }));
}

// A small analytic sky and cabin. Bright bands on a dark surround give turned
// metal one clean highlight, and the glass and gold agree about the Sun.
const surroundings = /* glsl */`
  const vec3 SUN = vec3(-.4848, .0437, -.8735);
  uniform vec3 mood;
  float lobe(float x, float w) { return exp(-x * x / (w * w)); }
  vec3 surroundings(vec3 d, float soft) {
    float w = .04 + .42 * soft, keep = sqrt(.06 / (.06 + .42 * soft));
    float dawn = mood.x, sunward = max(dot(d, SUN), 0.);
    vec3 limb = mix(vec3(.14, .30, .80), vec3(.40, .70, 1.32), min(1., dawn * 2.));
    limb = mix(limb, vec3(2.1, 1.12, .46), dawn * sunward * sunward);
    vec3 orbit = vec3(.003, .005, .013) + vec3(.012, .045, .10) * smoothstep(.05, -.35, d.y) * (.3 + .9 * dawn);
    orbit += limb * lobe(d.y + .02, w) * keep;
    orbit += vec3(1., .55, .22) * (.12 + 1.1 * dawn) *
      (pow(sunward, mix(220., 7., soft)) * mix(13., 2.2, soft) + .34 * pow(sunward, 4.));
    vec3 cabin = vec3(.010, .011, .016) + vec3(.105, .060, .030) * smoothstep(0., -.9, d.y);
    cabin += vec3(.34, .235, .15) * smoothstep(-.42, .75, d.y + .35 * d.x);
    cabin += vec3(1.75, 1.06, .56) * keep * lobe(length(d.xy - vec2(0., .1)) - .64, w) * (.30 + .70 * smoothstep(-.75, .7, d.y));
    cabin += vec3(.95, .52, .24) * keep * lobe(abs(d.x) - .9, w + .05) * lobe(d.y, .4);
    cabin *= mix(vec3(1.), vec3(.50, .19, .12), mood.y);
    return mix(cabin, orbit, smoothstep(.1 + w, -.1 - w, d.z));
  }`;

// Area of a thin line inside one pixel. Lines dim as they shrink, never crawl.
const drafting = /* glsl */`
  float inked(float x, float halfWidth, float px) {
    return clamp((x + halfWidth) / px + .5, 0., 1.) - clamp((x - halfWidth) / px + .5, 0., 1.);
  }
  float comb(float x, float fill) {
    float px = max(fwidth(x), 1e-5);
    float k = abs(fract(x) - .5);
    return mix(inked(.5 - k, fill * .5, px), fill, smoothstep(.4, 1., px));
  }
  // Two crossed squares, the eight-point star used throughout the station.
  float khatam(vec2 p) {
    p = abs(p);
    return min(max(p.x, p.y), (p.x + p.y) * .70711);
  }
  float speck(vec2 p) {
    p = fract(p * vec2(.1734, .2371));
    p += dot(p, p.yx + 27.19);
    return fract(p.x * p.y * 3.17);
  }`;

const metalPattern = /* glsl */`
  float kind = floor(vFinish.z + .5);
  vec2 cut = vPanel;
  float pxMetal = max(length(fwidth(vPanel)), 1e-5);
  float brushed = 1.;
  // Samples on an edge read past the triangle, so nothing here may go negative.
  diffuseColor.rgb = max(diffuseColor.rgb, .0005);
  metalnessFactor = clamp(vFinish.x, 0., 1.);
  roughnessFactor = clamp(vFinish.y, .1, 1.);
  vec3 leaf = vec3(.78, .40, .115);
  if (kind < .5) {
    // Lathe and grinding marks, visible only at arm's length.
    float near = 1. - smoothstep(.0012, .006, pxMetal);
    if (near > 0.) {
      float a = speck(vec2(floor(cut.y * 900.), 3.)), b = speck(vec2(floor(cut.y * 2100.), floor(cut.x * 24.)));
      // Polished gold keeps only a trace of the grain that matt steel shows.
      near *= .22 + .78 * smoothstep(.26, .36, roughnessFactor);
      brushed = mix(1., .76 + .28 * a + .20 * b, near);
      roughnessFactor *= mix(1., .86 + .3 * a, near);
    }
  } else if (kind < 1.5) {
    float cell = fract(cut.x * 8. + .5) - .5;
    vec2 p = vec2(cell * .266, (cut.y - .5) * .043);
    float px = max(length(fwidth(p.yy)), 1e-5) + .0001;
    float wave = .0158 * cos(3.14159 * cell);
    float s = khatam(p);
    float line = inked(abs(p.y) - wave, .0012, px) * step(.0165, s);
    line = max(line, inked(s - .0128, .0016, px));
    line = max(line, clamp((.0052 - khatam(p)) / px + .5, 0., 1.));
    line = max(line, clamp((.0040 - length(vec2(.133 - abs(p.x), p.y))) / px + .5, 0., 1.));
    vec2 grain = vec2(cut.x * 900., cut.y * 15.);
    float fleck = smoothstep(.965, .99, speck(floor(grain))) * (1. - smoothstep(.0012, .004, px));
    diffuseColor.rgb *= .8 + .35 * speck(floor(grain * .31) + 9.) * (1. - smoothstep(.0015, .004, px));
    line = max(line, fleck * .7);
    diffuseColor.rgb = mix(diffuseColor.rgb, leaf, line);
    metalnessFactor = mix(metalnessFactor, .96, line);
    roughnessFactor = mix(roughnessFactor, .24, line);
  } else if (kind < 2.5) {
    // A pierced screen. The straps keep a lit upper edge over a dark well.
    vec2 p = cut / .044;
    float px = max(length(fwidth(p)) * .7, 1e-4);
    float d = abs(khatam(fract(p) - .5) - .3535);
    float lit = abs(khatam(fract(p + vec2(.02, -.045)) - .5) - .3535);
    float strap = clamp((.052 - d) / px + .5, 0., 1.);
    float shade = clamp((.052 - lit) / px + .5, 0., 1.);
    strap = mix(strap, .4, smoothstep(.25, .7, px));
    diffuseColor.rgb = mix(vec3(.004, .006, .011) * (1. - .7 * shade), diffuseColor.rgb * (.55 + .45 * shade), strap);
    metalnessFactor = mix(.2, metalnessFactor, strap);
    roughnessFactor = mix(.8, roughnessFactor, strap);
  } else if (kind < 3.5) {
    float near = 1. - smoothstep(.0012, .004, pxMetal);
    if (near > 0.) {
      // Fine crackle in the glaze, from the distance between nearest cells.
      vec2 p = vRest.xy * 62. + vRest.z * vec2(31., 47.), cell = floor(p);
      float first = 9., second = 9.;
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
        vec2 q = cell + vec2(x, y);
        vec2 to = q + vec2(speck(q), speck(q + 17.)) - p;
        float l = dot(to, to);
        if (l < first) { second = first; first = l; } else second = min(second, l);
      }
      float crack = 1. - smoothstep(.0, .05, sqrt(second) - sqrt(first));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.36, .22, .10), crack * near * .55);
    }
  } else {
    // A chased bronze plate with one lapis star let into it.
    vec2 p = cut;
    float px = max(length(fwidth(p.yy)), 1e-5) + .0001, s = khatam(p);
    float stone = clamp((.0300 - s) / px + .5, 0., 1.);
    float line = max(inked(s - .0312, .0021, px), inked(s - .0200, .0008, px));
    line = max(line, clamp((.0072 - khatam(p)) / px + .5, 0., 1.));
    line = max(line, inked(s - .0405, .0009, px) * .8);
    vec2 q = abs(p);
    line = max(line, inked(max(q.x - .0455, q.y - .0575), .0010, px));
    diffuseColor.rgb = mix(diffuseColor.rgb * .62, vec3(.004, .016, .115), stone);
    metalnessFactor = mix(metalnessFactor, .1, stone);
    diffuseColor.rgb = mix(diffuseColor.rgb, leaf, line);
    metalnessFactor = mix(metalnessFactor, .97, line);
    roughnessFactor = mix(roughnessFactor, .22, line);
  }`;

function alloy(uniforms, { exterior = false, iris = false } = {}) {
  const material = new THREE.MeshStandardMaterial({ vertexColors: true });
  if (exterior || iris) material.side = THREE.DoubleSide;
  if (exterior) material.defines.EXTERIOR = '';
  if (iris) material.defines.IRIS = '';
  material.onBeforeCompile = shader => {
    shader.uniforms.mood = uniforms.mood;
    shader.uniforms.aperture = uniforms.aperture;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', /* glsl */`#include <common>
        attribute vec3 finish;
        varying vec3 vFinish, vRest;
        varying vec2 vPanel;
        #ifdef IRIS
          attribute vec4 blade;
          uniform vec2 aperture;
          // Leaf, position across it, position along it, and drop of the lip.
          vec3 leafAt(float across, float along, float drop, float open) {
            float r = mix(open, .336, along);
            float turn = 2.35 * (r - open) + .7 * (r - .336);
            float a = turn + (blade.x + across) * .7853982;
            float rise = smoothstep(0., .13, r) * (.0075 - .013 * across) + .010 * (1. - r / .336);
            return vec3(r * cos(a), r * sin(a), rise - drop);
          }
        #endif`)
      .replace('#include <beginnormal_vertex>', /* glsl */`
        vec3 objectNormal = normal;
        vPanel = uv;
        vFinish = finish;
        vRest = position;
        #ifdef IRIS
          float hand = position.x < 0. ? -1. : 1.;
          float open = hand < 0. ? aperture.x : aperture.y;
          vec3 leafPoint = leafAt(blade.y, blade.z, blade.w, open);
          vec3 leafAcross = leafAt(blade.y + .02, blade.z, blade.w, open) - leafPoint;
          vec3 leafAlong = leafAt(blade.y, blade.z + .02, blade.w, open) - leafPoint;
          objectNormal = cross(leafAlong, leafAcross);
          objectNormal = normalize(objectNormal + vec3(0., 0., 1e-7));
          float cosToe = ${Math.cos(TOE).toFixed(6)}, sinToe = ${Math.sin(TOE).toFixed(6)} * hand;
          mat3 facing = mat3(cosToe, 0., sinToe, 0., 1., 0., -sinToe, 0., cosToe);
          objectNormal = facing * objectNormal;
        #endif`)
      .replace('#include <begin_vertex>', /* glsl */`
        #ifdef IRIS
          vec3 transformed = facing * leafPoint + vec3(${GATE.toFixed(4)} * hand, ${gateY.toFixed(6)}, 0.);
        #else
          vec3 transformed = position;
        #endif`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vFinish, vRest;
        varying vec2 vPanel;
        ${surroundings}
        ${drafting}`)
      .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>
        ${metalPattern}`)
      .replace('#include <lights_fragment_end>', /* glsl */`#include <lights_fragment_end>
        #ifndef EXTERIOR
          // The deck lamps are strongly coloured. Metal answers in its own hue,
          // which keeps gold from turning green, and close lamps never clip.
          vec3 weigh = vec3(.35, .45, .20);
          vec3 own = material.specularColor / max(dot(material.specularColor, weigh), .001);
          float glint = dot(reflectedLight.directSpecular, weigh);
          reflectedLight.directSpecular = mix(reflectedLight.directSpecular, own * glint, .88 * metalnessFactor) / (1. + .9 * glint);
          float wash = dot(reflectedLight.directDiffuse, weigh);
          reflectedLight.directDiffuse = mix(reflectedLight.directDiffuse, diffuseColor.rgb / max(dot(diffuseColor.rgb, weigh), .001) * wash, .6) / (1. + 1.2 * wash);
        #endif`)
      .replace('#include <lights_fragment_maps>', /* glsl */`
        #ifdef EXTERIOR
          #include <lights_fragment_maps>
        #else
          vec3 worldNormal = inverseTransformDirection(geometryNormal, viewMatrix);
          vec3 mirror = inverseTransformDirection(reflect(-geometryViewDir, geometryNormal), viewMatrix);
          radiance += surroundings(mirror, material.roughness) * brushed;
          iblIrradiance += mix(vec3(.16, .11, .075), vec3(.13, .17, .26), worldNormal.y * .5 + .5) * (1. - .55 * mood.y);
        #endif`);
  };
  return material;
}

// Emitters share one draw. Each vertex names its channel, so a rail can go
// dark beyond a closed gate or break into dashes without a second material.
const CHANNELS = 6;
function emitters(uniforms) {
  return new THREE.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */`
      attribute vec3 color;
      attribute float channel;
      uniform vec2 level[${CHANNELS}];
      uniform vec3 runner[${CHANNELS}];
      varying vec3 tint, runs;
      varying vec2 lit, strip;
      void main() {
        tint = color;
        lit = level[int(channel + .5)];
        runs = runner[int(channel + .5)];
        strip = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: /* glsl */`
      varying vec3 tint, runs;
      varying vec2 lit, strip;
      uniform vec3 mood;
      void main() {
        float px = max(fwidth(strip.x), 1e-5);
        float dash = clamp((.0145 - abs(fract(strip.x / .045) - .5) * .045) / px + .5, 0., 1.);
        dash = mix(dash, .62, smoothstep(.015, .04, px));
        // A report carries a brighter length of rail with it.
        float wake = runs.y * exp(-abs(strip.x - runs.x) / .055);
        vec3 light = tint * (lit.x * mix(1., mix(.07, 1.15, dash), lit.y) + wake * 1.8);
        light = mix(light, vec3(light.b * .55, light.b * .13, light.b * .045), mood.y * .86);
        gl_FragColor = vec4(light, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}

// Feathers are one slab of dark glass with a rolled edge. Distances to both
// edges travel with the surface in metres, so the rim keeps its true width and
// is filtered on both sides by a narrow transparent margin. Refraction shifts
// the far edge against the near one instead of paying for a transmission pass.
function glass(uniforms) {
  return new THREE.ShaderMaterial({
    uniforms, transparent: true, premultipliedAlpha: true, depthWrite: false,
    side: THREE.DoubleSide, forceSinglePass: true,
    vertexShader: /* glsl */`
      attribute vec4 form;
      uniform vec2 breath;
      varying vec2 panel;
      varying vec4 edge;
      varying vec3 eye, axis, place;
      void main() {
        vec3 p = position;
        p.z += breath.y * uv.x * uv.x * sin(breath.x * .62 + floor(form.w) * .74);
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        eye = -mv.xyz;
        axis = normalMatrix * normal;
        place = (modelMatrix * vec4(p, 1.)).xyz;
        panel = uv;
        edge = form;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      varying vec2 panel;
      varying vec4 edge;
      varying vec3 eye, axis, place;
      ${surroundings}
      ${drafting}
      vec3 toWorld(vec3 v) { return (vec4(v, 0.) * viewMatrix).xyz; }
      void main() {
        float t = clamp(panel.x, 0., 1.), lead = edge.x, trail = edge.y, s = edge.z;
        float dawn = mood.x, alert = mood.y;
        vec3 V = normalize(eye), N = normalize(axis);
        if (dot(N, V) < 0.) N = -N;
        float facing = min(dot(N, V), 1.), graze = 1. - facing;

        // Gradients of the two edge distances across the surface, in view space.
        vec3 dx = -dFdx(eye), dy = -dFdy(eye);
        vec3 ax = cross(dy, N), ay = cross(N, dx);
        float area = dot(dx, ax);
        area = abs(area) < 1e-12 ? 1e-12 : area;
        vec3 inLead = (ax * dFdx(lead) + ay * dFdy(lead)) / area;
        vec3 inTrail = (ax * dFdx(trail) + ay * dFdy(trail)) / area;
        float pxLead = max(fwidth(lead), 1e-5), pxTrail = max(fwidth(trail), 1e-5);

        float thick = mix(.0105, .0034, sqrt(t));
        vec3 depth = -(V - N * facing) * thick * 1.45;
        float farLead = lead + dot(inLead, depth), farTrail = trail + dot(inTrail, depth);
        float body = clamp(lead / pxLead + .5, 0., 1.) * clamp(trail / pxTrail + .5, 0., 1.);

        // From across the deck the rim keeps half a pixel and gives up light.
        float wl = max(thick * .36, .5 * pxLead), wt = max(thick * .22, .32 * pxTrail);
        float rimLead = inked(lead - wl, wl, pxLead), rimTrail = inked(trail - wt, wt, pxTrail) * .8;
        float rim = max(rimLead, rimTrail);
        float farRim = max(inked(farLead - wl, wl * .3, pxLead), inked(farTrail - wt, wt * .34, pxTrail)) * body * (1. - rim);
        float bleed = body * (exp(-max(lead, 0.) / .019) + .7 * exp(-max(trail, 0.) / .015));

        // The quill, its barbs and their barbules, then an etched star field.
        float chord = fract(edge.w);
        float c = (panel.y - .34 * (1. - .4 * t)) * chord, reach = abs(c);
        float quill = .0054 * (1. - t) * (1. - t) + .0005;
        float shaft = inked(c, quill, max(fwidth(c), 1e-5)) * (1. - smoothstep(.72, .96, t)) * body;
        float close = 1. - smoothstep(.0007, .0030, max(fwidth(s), pxLead));
        float barb = comb((s - 1.3 * reach) / .0082, .22) * mix(.12, 1., close);
        float rib = comb((s - 1.3 * reach) / .0738, .030);
        float hair = close > .5 ? comb((s + 1.9 * reach) / .0029, .3) * (close * 2. - 1.) : 0.;
        vec2 star = vec2(s, c) / .044;
        float px = max(length(fwidth(star)) * .7, 1e-4);
        float etch = clamp((.026 - abs(khatam(fract(star) - .5) - .3535)) / px + .5, 0., 1.);
        etch = mix(etch, .08, smoothstep(.2, .6, px)) * smoothstep(.40, .08, t);

        // Sunrise crosses the wings from the Sun's side.
        float warm = smoothstep(0., 1., dawn * 5.1 - 2.95 - place.x * .62);
        vec3 fire = vec3(1.75, .66, .13), ice = vec3(.055, .43, 1.28);
        vec3 light = mix(ice * (.5 + .5 * min(1., dawn * 2.)), fire, warm);
        light = mix(light, mix(vec3(.55, 1.15, 1.75), vec3(2.2, 1.35, .62), warm), smoothstep(.55, 1., t) * .8);
        float wave = mood.z * .62 - 1.0 * (s + abs(place.x) * .35);
        wave = mood.z < 15.9 ? exp(-wave * wave * 9.) * smoothstep(0., .4, mood.z) : 0.;
        vec3 ember = vec3(.46, .100, .026) * (1. - .75 * t) + vec3(.010, .034, .075);
        light = mix(light, ember, alert * .94) + fire * wave * .7;

        vec3 mirror = toWorld(reflect(-V, N));
        vec3 seen = surroundings(mirror, .05);
        float fresnel = .035 + .965 * pow(graze, 5.);
        float ahead = max(dot(-toWorld(V), SUN), 0.);
        float through = (.55 * pow(ahead, 14.) + .10 * pow(ahead, 4.)) * dawn * (1. - alert);
        float within = smoothstep(.5, 1., dawn) * warm;

        float cover = body * (.30 + .40 * graze * graze);
        vec3 lit = cover * vec3(.0007, .0032, .0105);
        lit += body * seen * fresnel * .8;
        lit += light * body * (.27 * bleed + .040 * barb + .20 * rib + .05 * barb * hair + .13 * etch + .30 * farRim);
        lit += fire * body * (through * (.05 + 1.5 * bleed + .8 * barb) + within * (.030 + .26 * bleed + .16 * barb + .12 * etch));

        // Light gathers at the rolled edge, strongest where it faces the Sun.
        vec3 inward = normalize((rimLead > rimTrail ? inLead : inTrail) + vec3(1e-6));
        float q = clamp(rimLead > rimTrail ? lead / wl - 1. : trail / wt - 1., -1., 1.);
        vec3 roll = toWorld(normalize(N * sqrt(1. - q * q * .9) + inward * q));
        float sunny = max(dot(-toWorld(inward), SUN), 0.) * warm;
        float power = (rimLead > rimTrail ? 1.35 : .95) * (.80 + .75 * graze) * (1. + 1.2 * sunny + .5 * within);
        vec3 rolled = light * power * (1.15 - .45 * q * q) + .25 * surroundings(reflect(-toWorld(V), roll), .1);
        lit = mix(lit, rolled, rim);
        cover = mix(cover, 1., rim * .9);
        lit += light * .14 * (1. - body) * exp(min(min(lead, trail), 0.) / .0036);

        float side = clamp(c / quill, -1., 1.);
        vec3 metal = vec3(.80, .43, .13) * (surroundings(mirror + vec3(0., -side * .7, 0.), .16) + .05) + light * .08;
        lit = mix(lit, metal, shaft);
        cover = mix(cover, 1., shaft);

        gl_FragColor = vec4(max(lit, 0.), cover);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}

function feather(index) {
  const rows = [-1, 0, .07, .2, .36, .52, .68, .84, .94, 1, 2], columns = 32, margin = .012;
  const add = (p, q, k) => p.map((n, i) => n + q[i] * k);
  const unit = p => { const l = Math.hypot(...p) || 1; return p.map(n => n / l); };
  const edges = [0, 1].map(v => Array.from({ length: 97 }, (_, i) => vane(index, i / 96, v)).flat());
  function away([x, y, z], line) {
    let best = Infinity;
    for (let i = 3; i < line.length; i += 3) {
      const ax = x - line[i-3], ay = y - line[i-2], az = z - line[i-1];
      const bx = line[i] - line[i-3], by = line[i+1] - line[i-2], bz = line[i+2] - line[i-1];
      const h = Math.min(1, Math.max(0, (ax*bx + ay*by + az*bz) / (bx*bx + by*by + bz*bz)));
      best = Math.min(best, (ax - bx*h)**2 + (ay - by*h)**2 + (az - bz*h)**2);
    }
    return Math.sqrt(best);
  }
  const vertices = [], uv = [], form = [], triangles = [];
  let along = 0, last = null;
  for (let i = 0; i <= columns + 1; i++) {
    const t = Math.min(1, i / columns), beyond = i > columns;
    const step = unit(add(vane(index, Math.min(1, t + .004), .5), vane(index, Math.min(1, t + .004) - .008, .5), -1));
    const shaft = vane(index, t, .34);
    if (last) along += beyond ? margin : Math.hypot(...add(shaft, last, -1));
    last = shaft;
    // The width of the blade rides in the fraction of the feather's number.
    const width = Math.max(.0004, Math.hypot(...add(vane(index, t, 0), vane(index, t, 1), -1)));
    rows.forEach((v, j) => {
      const outer = v < 0 ? 0 : v > 1 ? 1 : v;
      let p = vane(index, t, outer), lead, trail;
      if (outer !== v) {
        // Step square to the edge, inside the plane of the blade.
        const inner = add(p, vane(index, t, v < 0 ? .3 : .7), -1);
        const rise = inner[0]*step[0] + inner[1]*step[1] + inner[2]*step[2];
        p = add(p, unit(add(inner, step, -rise)), margin);
      }
      if (beyond) p = add(p, step, margin);
      lead = away(p, edges[0]) * (v < 0 || beyond ? -1 : 1);
      trail = away(p, edges[1]) * (v > 1 || beyond ? -1 : 1);
      const k = vertices.length / 3;
      vertices.push(...p);
      uv.push(t, outer);
      form.push(lead, trail, along, index + width);
      if (i <= columns && j < rows.length - 1) {
        const next = k + rows.length;
        triangles.push(k, k+1, next, next, k+1, next+1);
      }
    });
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geometry.setAttribute('form', new THREE.Float32BufferAttribute(form, 4));
  geometry.setIndex(triangles);
  geometry.computeVertexNormals();
  return geometry;
}

// The exterior sculpture uses the same silhouette, with an ivory front,
// rolled metal margins and solid bronze return in place of glass.
function ivoryFeather(index) {
  const sections = [0,.035,.063,.089,.23,.5,.78,.9,.94,.968,1,.97,.5,.03,0];
  const trim = [0x9a501d,0xffca76,0x5c331c,0xe7d6bb,0xffefd3,0xebd9c0,0xffeac9,
    0xeed6b0,0x77451d,0xf6be73,0xb47b44,0x7f5330,0x654332,0x765037,0x9a501d].map(hex => new THREE.Color(hex));
  const vertices = [], uv = [], colors = [], triangles = [], rows = sections.length, columns = 24;
  for (let i = 0; i <= columns; i++) {
    const t = i / columns;
    sections.forEach((v, j) => {
      const p = vane(index, t, v), k = vertices.length / 3;
      if (j > 10) p[2] -= .4 * Math.sin(Math.PI * v) * (vane(index, t, 0)[1] - vane(index, t, 1)[1]);
      vertices.push(...p);
      uv.push(t, v);
      colors.push(...trim[j].toArray());
      if (i < columns && j < rows - 1) triangles.push(k, k+1, k+rows, k+rows, k+1, k+rows+1);
    });
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(triangles);
  geometry.computeVertexNormals();
  dress(geometry, skin(0xffffff, .39, .3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  return geometry;
}

// Fifteen landing points on the leading edges of each wing, in world space.
// They follow the same curves as the feathers they rest on.
function perches() {
  const points = [];
  for (const sign of [-1, 1]) {
    profiles.forEach(([span, crest], index) => {
      const count = index < 3 ? 3 : 2;
      // The top feather passes behind the receivers, so its birds sit past them.
      const first = index ? .5 : .7;
      for (let i = 0; i < count; i++) {
        const t = first + (.94 - first) * i / (count - 1);
        points.push({ x: sign * cubic(span, t), y: cubic(crest, t), z: sweep(index, t) - 1.6, sign, feather: index, t });
      }
    });
  }
  return points;
}

// Place a part on the starboard rail: a along it, h square to it, z forward.
const onRail = (geometry, u, a = 0, h = 0, z = 0) => geometry.rotateZ(SLOPE)
  .translate(u + a*CS - h*SN, railY(u) + a*SN + h*CS, z);
// Rail stock is cut parallel to the shutters, leaving a slot for the leaves.
function stock(outline, from, to, cutFrom = false, cutTo = false) {
  const station = (u, cut, gap) => outline.map(([h, z]) => {
    const x = cut ? GATE + z / Math.tan(TOE) + h*SN + gap : u;
    return [x - h*SN, railY(x) + h*CS, z];
  });
  return loft([station(from, cutFrom, .021), station(to, cutTo, -.021)]);
}
const box = (h, z, back, low = -h) => [[low, back], [h, back], [h, z], [low, z]];

function wing(add, lamp) {
  const turn = geometry => geometry.rotateY(-TOE).translate(GATE, gateY, 0);

  // Rail: a machined channel between two rolled gold guides.
  for (const [from, to, a, b, channel] of [[.07, 0, false, true, 0], [0, 1.29, true, false, 1]]) {
    const run = (skin, outline) => add(skin, stock(outline, from, to, a, b));
    run(slate, box(.043, .008, -.046));
    run(bronze, box(.021, -.046, -.064));
    run(night, box(.030, .0105, .004));
    for (const h of [-.0385, .0385]) {
      run(gold, circle(8, (c, s) => [h + .0078*c, .0115 + .0078*s]));
      run(bright, box(h*.56 + .0022, .0135, .008, h*.56 - .0022));
    }
    lamp(stock(box(.0046, .0150, .008), from, to, a, b), 0xc4f0ff, channel);
    lamp(stock(box(.0125, .0130, .008), from, to, a, b), 0x1f86c8, channel);
  }
  for (let i = 0; i < 26; i++) {
    const u = .16 + i * .044;
    if (Math.abs(u - GATE) > .075) add(i % 4 ? bronze : bright, onRail(new THREE.BoxGeometry(.0036, .0085, .004), u, 0, .0285, .012));
    if (Math.abs(u - GATE) > .075) add(i % 4 ? bronze : bright, onRail(new THREE.BoxGeometry(.0036, .0085, .004), u, 0, -.0285, .012));
  }
  for (const u of [.175, .385, 1.12, 1.235]) {
    add(gold, onRail(chamfer(.026, .112, .088, .004), u, 0, 0, -.022));
    for (const h of [-.047, .047]) add(bright, onRail(new THREE.CylinderGeometry(.0065, .0075, .008, 10).rotateX(Math.PI/2), u, 0, h, .025));
  }

  // One closed set of turned mouldings. The undercuts are real grooves, so the
  // gold always meets a dark line and never the lapis directly.
  const ring = (skin, points, segments = 80) => add(skin, turn(turned(points, segments)));
  ring(steel, [[.384,-.094],[.398,-.086],[.402,-.076],[.402,.034],[.398,.042],[.392,.045]], 56);
  ring(gold, bead(.3855, .064, .0190, -62, 198, 11));
  ring(night, [[.3685,.062],[.366,.050],[.3625,.050],[.3615,.061]]);
  ring(bright, bead(.3605, .0625, .0030, -20, 200, 4));
  ring(inlay, [[.3580,.0610],[.3180,.0610]]);
  ring(bright, bead(.3158, .0625, .0028, -20, 200, 4));
  ring(night, [[.3135,.061],[.3130,.050],[.3105,.050]]);
  ring(gold, bead(.3042, .0560, .0090, 10, 232, 7));
  ring(bronze, [[.2995,.052],[.2995,.017]]);
  ring(night, [[.2995,.017],[.318,.015],[.318,-.015],[.2995,-.017]], 56);
  ring(steel, [[.2995,-.017],[.2995,-.078]], 56);
  ring(gold, bead(.3065, -.082, .0095, 130, 340, 5), 56);
  ring(slate, [[.314,-.088],[.366,-.090]], 56);
  ring(gold, bead(.374, -.090, .0125, 178, 388, 5), 56);
  for (let i = 0; i < 16; i++) {
    const a = TAU * (i + .5) / 16, big = i % 2 === 0;
    add(big ? gold : bronze, turn(chamfer(.017, big ? .040 : .020, .112, .003)
      .translate(.4035, 0, -.021).rotateZ(a)));
    if (big) add(bright, turn(new THREE.CylinderGeometry(.0068, .0068, .005, 10)
      .rotateZ(Math.PI/2).translate(.4135, 0, .012).rotateZ(a)));
  }

  // The half-moon yoke carries the ring on two trunnions above its pedestal.
  const arc = 176 * Math.PI / 180;
  add(slate, turn(turned([[.414,-.038],[.442,-.038],[.448,-.031],[.448,.031],[.442,.038],[.414,.038],[.414,-.038]], 48, -arc/2, arc)));
  for (const z of [-.036, .036]) add(gold, turn(turned(bead(.445, z, .0058, -100, 190, 5), 48, -arc/2, arc)));
  for (const side of [-1, 1]) {
    const boss = (skin, r, d, z) => add(skin, turn(new THREE.CylinderGeometry(r, r, d, 28)
      .rotateX(Math.PI/2).translate(side*.431, 0, z)));
    boss(steel, .046, .150, -.004);
    boss(gold, .049, .012, .058);
    boss(slate, .036, .012, .072);
    boss(bright, .025, .014, .078);
    boss(night, .010, .016, .0785);
    boss(gold, .040, .012, -.082);
  }
  add(slate, chamfer(.150, .058, .29, .006).translate(GATE, 1.914, -.055));
  add(gold, chamfer(.158, .012, .296, .003).translate(GATE, 1.944, -.055));

  // Capacity index: a slotted scale with A and B engraved at its two ends.
  const scale = (skin, w, h, d, z) => add(skin, chamfer(w, h, d, .004).translate(GATE, 1.9, z));
  scale(gold, .316, .082, .034, .098);
  scale(slate, .300, .066, .012, .112);
  scale(night, .196, .034, .004, .1185);
  for (let i = -4; i <= 4; i++) {
    add(i % 4 ? bronze : bright, new THREE.BoxGeometry(.0026, i % 4 ? .007 : .012, .003).translate(GATE + i*.0195, 1.9245, .119));
  }

  // Receiver: three wells milled into one block, open to the rail at its foot.
  const tray = (skin, w, h, d, a, y, z, b = .003) => add(skin, onRail(chamfer(w, h, d, b), RECEIVER, a, y, z));
  tray(slate, .436, .196, .094, 0, 0, -.034, .008);
  tray(night, .404, .160, .006, 0, 0, .0165, .001);
  for (const y of [-.0855, .0855]) {
    tray(gold, .440, .021, .052, 0, y, .042, .005);
    tray(bronze, .420, .008, .030, 0, y * .86, .036);
  }
  for (const a of [-.2095, .2095]) tray(gold, .021, .180, .052, a, 0, .042, .005);
  for (const a of [-WELL/2, WELL/2]) tray(bronze, .0105, .150, .034, a, 0, .036);
  for (const a of [-1, 1]) for (const y of [-1, 1]) {
    tray(bright, .056, .012, .084, a*.196, y*.0995, .034, .003);
    tray(bright, .012, .052, .084, a*.2235, y*.0795, .034, .003);
  }
  // The mouth is a short collar on the rail, sized for one report.
  const mouth = turned([[.058,-.016],[.058,.016],[.052,.021],[.044,.016],[.044,-.016]], 28);
  add(gold, onRail(mouth.rotateY(Math.PI/2), 1.268, 0, 0, .062));

  // Shoulder screen and the hook where a retired report is set aside.
  const shoulder = [[.095,1.982],[.095,2.176],[.286,2.252],[.384,2.152]];
  add(steel, slab(shoulder, -.07, .062, .006));
  add(gold, slab([[.106,2.004],[.106,2.166],[.281,2.236],[.358,2.150]], -.004, .010, .004));
  add(lattice, slab([[.116,2.022],[.116,2.157],[.278,2.221],[.338,2.148]], .010, .002, 0));
  const aside = (skin, w, h, d, z) => add(skin, chamfer(w, h, d, .003).rotateZ(-.34).translate(.236, 2.137, z));
  aside(gold, .184, .072, .016, .016);
  aside(night, .168, .056, .006, .0235);
  // Latch pedestal.
  add(slate, onRail(chamfer(.044, .062, .070, .004), .5, 0, .071, .012));
  add(gold, onRail(new THREE.CylinderGeometry(.0235, .0235, .066, 20).rotateX(Math.PI/2), .5, 0, .095, .045));

  // Feather carrier. Every glass root sits inside its own pointed brass socket.
  const path = [[.05,1.52,-.24],[.10,1.69,-.235],[.17,1.815,-.225],[.36,1.902,-.205],[.60,1.985,-.185],
    [.79,2.086,-.150],[1.0,2.245,-.115],[1.2,2.415,-.09],[1.36,2.535,-.075]];
  const curve = new THREE.CatmullRomCurve3(path.map(p => new THREE.Vector3(...p)));
  const spar = (skin, half, thick, dy, dz) => add(skin, loft(curve.getPoints(28).map((p, i) => {
    const d = curve.getTangent(i / 28), l = Math.hypot(d.x, d.y), k = 1 - .35 * i / 28;
    return [[-1,-.4],[-.4,-1],[.4,-1],[1,-.4],[1,.4],[.4,1],[-.4,1],[-1,.4]].map(([h, z]) =>
      [p.x - d.y/l*(half*h*k + dy*k), p.y + d.x/l*(half*h*k + dy*k), p.z + thick*z + dz]);
  })));
  spar(slate, .040, .034, 0, 0);
  spar(gold, .0062, .0062, .036, .028);
  spar(bronze, .0052, .0052, -.037, .026);
  add(slate, slab([[.09,1.62],[.09,1.90],[.60,2.17],[.66,2.10],[.60,1.99],[.36,1.905],[.17,1.815]], -.165, .10, .004));
  add(gold, slab([[.125,1.845],[.125,1.888],[.50,2.092],[.47,2.03]], -.064, .006, .002));
  add(lattice, slab([[.133,1.856],[.133,1.882],[.482,2.074],[.462,2.032]], -.0565, .002, 0));
  for (let index = 0; index < profiles.length; index++) {
    const socket = (skin, from, to, point, bulge, grow) => add(skin, loft(Array.from({ length: 4 }, (_, i) =>
      circle(14, (c, s) => {
        const v = .5 - .5 * c * grow, lip = Math.max(0, 1 - c*c);
        const p = vane(index, lerp(from, to + point * lip, i / 3), v);
        return [p[0], p[1], p[2] + s * bulge * (1 - .25 * i / 3)];
      })), true));
    socket(gold, .0, .034, .030, .018, 1.16);
    socket(bronze, .030, .044, .034, .0145, 1.11);
    socket(bright, .040, .046, .036, .0175, 1.17);
  }
}

function spine(add, lamp) {
  add(steel, slab([[0,1.225],[-.170,1.83],[-.128,2.215],[.128,2.215],[.170,1.83]], -.155, .19, .010));
  add(gold, slab([[0,1.30],[-.143,1.84],[-.108,2.192],[.108,2.192],[.143,1.84]], -.176, .020, .004));
  add(slate, slab([[0,1.37],[-.121,1.85],[-.092,2.172],[.092,2.172],[.121,1.85]], -.184, .012, .003));
  add(tile, pane(.104, .128).rotateY(Math.PI).translate(0, 2.02, -.1885));
  // Prow facets meet on one bright ridge.
  const facet = (skin, points) => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(points.flat(), 3));
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(points.flatMap(p => [p[0], p[1]]), 2));
    geometry.setIndex(points.length === 4 ? [0,1,2,0,2,3] : [0,1,2]);
    geometry.computeVertexNormals();
    add(skin, geometry);
  };
  const keel = [0,1.206,.030], ridge = [0,1.822,.196];
  for (const s of [-1, 1]) {
    const edge = [s*.142,1.845,.048], turnBy = points => s < 0 ? points : points.reverse();
    facet(gold, turnBy([keel, ridge, edge]));
    const inset = (a, b, c, lift) => {
      const p = [0,1,2].map(i => keel[i]*a + ridge[i]*b + edge[i]*c);
      return [p[0] + s*lift*.75, p[1], p[2] + lift*.65];
    };
    facet(slate, turnBy([inset(.80,.14,.06,.0022), inset(.10,.83,.07,.0022), inset(.10,.14,.76,.0022)]));
    facet(gold, turnBy([edge, ridge, [0,1.845,.2], [s*.146,1.845,.06]]));
    facet(steel, turnBy([keel, edge, [s*.150,1.85,-.10], [0,1.206,-.02]]));
  }
  add(bright, loft([[...keel, .0032], [...ridge, .0065]].map(([x, y, z, r]) => circle(8, (c, q) => [x + c*r, y, z + q*r])), true));

  // The face keeps one short rail and one inbox for the fictional dispatch.
  const face = (skin, w, h, d, y, z, b = .004) => add(skin, chamfer(w, h, d, b).translate(0, y, z));
  face(gold, .252, .386, .110, 2.031, .098, .008);
  face(slate, .222, .358, .010, 2.031, .1535);
  face(gold, .206, .342, .006, 2.031, .1575, .002);
  face(night, .194, .330, .004, 2.031, .1595, .001);
  for (const s of [-1, 1]) {
    add(lattice, pane(.0615, .190).translate(s*.0625, 1.968, .1625));
    add(gold, chamfer(.006, .200, .010, .002).translate(s*.0285, 1.966, .163));
    add(gold, chamfer(.011, .131, .024, .003).translate(s*.0565, 2.133, .170));
    add(lattice, pane(.030, .118).translate(s*.0785, 2.133, .1625));
    add(gold, chamfer(.118, .010, .024, .003).translate(0, 2.133 + s*.0635, .170));
  }
  lamp(new THREE.BoxGeometry(.196, .006, .003).rotateZ(Math.PI/2).translate(0, 1.966, .1640), 0xc4f0ff, 4);
  lamp(new THREE.BoxGeometry(.196, .016, .003).rotateZ(Math.PI/2).translate(0, 1.966, .1630), 0x1f86c8, 4);
  // Finial over the crown.
  add(gold, slab([[-.128,2.216],[-.070,2.238],[-.030,2.243],[0,2.292],[.030,2.243],[.070,2.238],[.128,2.216]], -.030, .125, .006));
  add(bright, new THREE.OctahedronGeometry(.017).scale(1,1.35,1).translate(0, 2.304, .034));
}

function dais(add, lamp) {
  // Recessed plinth with independently machined bands and radial deck keys.
  const disc = (skin, r, h, y) => add(skin, new THREE.CylinderGeometry(r, r, h, 72).translate(0, y, 0));
  const hoop = (skin, r, t, y) => add(skin, new THREE.TorusGeometry(r, t, 5, r > .5 ? 72 : 36).rotateX(Math.PI/2).translate(0, y, 0));
  const glow = (color, r, t, y) => lamp(new THREE.TorusGeometry(r, t, 4, r > .5 ? 72 : 36).rotateX(Math.PI/2).translate(0, y, 0), color, 5);
  disc(night, 1.6, .085, .0425);
  disc(gold, 1.571, .025, .095);
  disc(slate, 1.54, .188, .201);
  disc(gold, 1.552, .035, .311);
  disc(steel, 1.523, .045, .35);
  disc(night, 1.42, .045, .369);
  disc(slate, 1.025, .016, .397);
  for (const [r, t, h, skin] of [[1.539,.012,.26,night], [1.493,.011,.373,bright], [1.387,.008,.392,gold],
    [.97,.009,.406,gold], [.26,.012,.406,gold], [1.538,.014,.28,bronze], [1.52,.009,.365,bright]]) hoop(skin, r, t, h);
  for (const [color, r, t, h] of [[0xffbb55,1.581,.009,.083], [0x2f86b8,1.05,.010,.393], [0x6fdcff,.72,.014,.406],
    [0x2f86b8,.66,.006,.406], [0x6fdcff,.974,.006,.417], [0x2f86b8,.484,.005,.419], [0x6fdcff,.144,.010,.45]]) glow(color, r, t, h);
  for (let i = 0; i < 64; i++) {
    const a = TAU * i / 64, s = Math.sin(a), c = Math.cos(a);
    add(i % 4 ? steel : gold, new THREE.BoxGeometry(.018, .008, i % 4 ? .05 : .175).rotateY(a).translate(s*1.245, .393, c*1.245));
    if (i % 4) continue;
    add(night, new THREE.BoxGeometry(.29,.122,.035).rotateY(a).translate(s*1.54, .184, c*1.54));
    lamp(new THREE.BoxGeometry(.21,.028,.015).rotateY(a).translate(s*1.56, .183, c*1.56), 0xffbb55, 5);
  }
  disc(steel, .21, .044, .426);
  // A narrow shaft ties the levitating keel to the concentric emitters.
  lamp(new THREE.CylinderGeometry(.007,.025,.185,12).translate(0, .539, 0), 0x6fdcff, 5);
  lamp(new THREE.CylinderGeometry(.0022,.005,.575,8).translate(0, .915, 0), 0x3f9fce, 5);
}

// Eight leaves per gate, posed in the vertex shader from one number each. The
// stored positions only tell the shader its side and give shadows an open ring.
function shutters() {
  const across = [0, 0, .035, .045, .34, .62, .88, 1.01, 1.36], tones = [.35, 1.2, 1.05, 1.35, 1.15, .85, .38, .06, .04];
  const along = 13, position = [], blade = [], color = [], finish = [], uv = [], index = [];
  const tint = new THREE.Color(), leafSkin = new THREE.Color(0x6b7080), lip = new THREE.Color(0xf0b562);
  for (const hand of [-1, 1]) for (let leaf = 0; leaf < 8; leaf++) for (let j = 0; j <= along; j++) {
    across.forEach((v, n) => {
      const k = position.length / 3, r = lerp(.31, .336, j / along), a = (leaf + Math.min(v, 1)) * TAU / 8;
      position.push(hand * (GATE + r * Math.cos(a) * Math.cos(TOE)), gateY + r * Math.sin(a), r * Math.cos(a) * Math.sin(TOE));
      blade.push(leaf, v, Math.pow(j / along, .8), n ? 0 : .0042);
      tint.copy(n < 3 ? lip : leafSkin).multiplyScalar(tones[n]).toArray(color, k * 3);
      finish.push(.93, n < 3 ? .2 : .37, PLAIN);
      uv.push(j / along * .3, v * .11);
      if (j < along && n < across.length - 1) {
        const next = k + across.length;
        index.push(k, next, k+1, next, next+1, k+1);
      }
    });
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(position.map((_, i) => i % 3 === 2 ? 1 : 0), 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(color, 3));
  geometry.setAttribute('finish', new THREE.Float32BufferAttribute(finish, 3));
  geometry.setAttribute('blade', new THREE.Float32BufferAttribute(blade, 4));
  geometry.setIndex(index);
  return geometry;
}

// Every moving part is a rigid instance in one batch. Matrices are written only
// while a transition runs.
function movers(material) {
  const shapes = {
    report: [
      [ivory, new THREE.CapsuleGeometry(.0345, .078, 7, 22).rotateZ(Math.PI/2)],
      ...[-.034, .034].map(x => [gold, new THREE.CylinderGeometry(.0362, .0362, .0085, 24, 1, true).rotateZ(Math.PI/2).translate(x, 0, 0)]),
      ...[-.0725, .0725].map(x => [gold, new THREE.SphereGeometry(.0125, 10, 6).scale(.5, 1, 1).translate(x, 0, 0)]),
      [slate, chamfer(.112, .052, .020, .004).translate(0, 0, -.044)],
      ...[-.034, .034].flatMap(x => [-.029, .029].map(y => [gold, chamfer(.013, .012, .046, .003).translate(x, y, -.030)])),
    ],
    latch: [
      [bright, crowned(slab([[-.026,-.014],[-.020,.020],[.030,.027],[.120,.027],[.180,.010],[.197,-.040],[.188,-.108],[.176,-.056],[.160,-.013],[.110,-.002],[.024,-.017]], -.009, .018, .0035), .085, -.020, 7)],
      [bright, new THREE.CylinderGeometry(.0150, .0150, .034, 18).rotateX(Math.PI/2)],
      [night, new THREE.CylinderGeometry(.0055, .0055, .037, 12).rotateX(Math.PI/2)],
    ],
    bead: [
      [bright, chamfer(.046, .044, .020, .005)],
      [night, new THREE.BoxGeometry(.004, .030, .003).translate(0, 0, .0095)],
    ],
    // Hinged along its upper edge.
    lid: [
      [gold, chamfer(.1195, .146, .009, .003).translate(0, -.073, 0)],
      [tile, pane(.104, .128).translate(0, -.073, .0049)],
      [slate, pane(.104, .128).rotateY(Math.PI).translate(0, -.073, -.0049)],
      [bright, new THREE.CylinderGeometry(.0052, .0052, .112, 10).rotateZ(Math.PI/2)],
    ],
    // Holds a retired report beside the spine, clear of its rail.
    tray: [
      [steel, chamfer(.060, .030, .150, .003).translate(0, 0, -.080)],
      [gold, chamfer(.152, .062, .014, .003)],
      [night, chamfer(.138, .048, .005, .001).translate(0, 0, .0065)],
    ],
    bar: [
      [gold, chamfer(.108, .015, .014, .004).translate(.050, 0, 0)],
      [bright, new THREE.CylinderGeometry(.010, .010, .020, 14).rotateX(Math.PI/2)],
    ],
  };
  for (const key of 'ABC') shapes['tag' + key] = [
    [gold, new THREE.CylinderGeometry(.0275, .0275, .007, 24).rotateX(Math.PI/2)],
    [ivory, new THREE.CircleGeometry(.0235, 24).translate(0, 0, .0037)],
    [night, letter(key, .029, .003).translate(0, 0, .0045)],
  ];
  for (const key of 'AB') shapes['stamp' + key] = [
    [bright, chamfer(.102, .126, .010, .003)],
    [ivory, chamfer(.090, .114, .006, .002).translate(0, 0, .0045)],
    [night, letter(key, .070, .004).translate(0, 0, .0085)],
  ];
  const ready = Object.entries(shapes).map(([name, parts]) =>
    [name, collect(parts.map(([skin, geometry]) => dress(geometry, skin)))]);
  const count = attribute => ready.reduce((sum, [, geometry]) => sum + attribute(geometry), 0);
  const batch = new THREE.BatchedMesh(64, count(g => g.attributes.position.count), count(g => g.index.count), material);
  batch.perObjectFrustumCulled = false;
  batch.sortObjects = false;
  const ids = {};
  for (const [name, geometry] of ready) {
    ids[name] = batch.addGeometry(geometry);
    geometry.dispose();
  }
  batch.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 2.2, 0), 2.2);
  // Scene teardown releases geometry only. Let that free the matrices as well.
  batch.geometry.addEventListener('dispose', function release() {
    batch.geometry.removeEventListener('dispose', release);
    batch.dispose();
  });
  return { batch, make: name => batch.addInstance(ids[name]) };
}

export function createInstrument(scene, { exterior = false } = {}) {
  const root = new THREE.Group();
  root.name = 'Simurgh • twin receivers';
  root.position.z = -1.6;
  scene.add(root);
  const level = Array.from({ length: CHANNELS }, () => new THREE.Vector2(1, 0));
  const runner = Array.from({ length: CHANNELS }, () => new THREE.Vector3());
  const uniforms = {
    mood: { value: new THREE.Vector3(.5, 0, 0) },
    aperture: { value: new THREE.Vector2(.306, .306) },
    breath: { value: new THREE.Vector2() },
    level: { value: level }, runner: { value: runner },
  };

  const metal = [], light = [];
  const gather = list => (skin, geometry) => list.push(dress(geometry, skin));
  const beam = list => (geometry, color, channel) => {
    const plain = geometry.index ? geometry : dress(geometry, night), count = plain.attributes.position.count;
    const tint = new THREE.Color(color), tints = new Float32Array(count * 3);
    for (let i = 0; i < tints.length; i += 3) tint.toArray(tints, i);
    plain.setAttribute('color', new THREE.BufferAttribute(tints, 3));
    plain.setAttribute('channel', new THREE.Float32BufferAttribute(new Float32Array(count).fill(channel), 1));
    plain.deleteAttribute('finish');
    plain.deleteAttribute('normal');
    list.push(plain);
  };
  const half = [], halfLight = [];
  wing(gather(half), beam(halfLight));
  if (exterior) for (let i = 0; i < profiles.length; i++) half.push(ivoryFeather(i));
  for (const part of half) metal.push(mirrored(part), part);
  for (const part of halfLight) {
    const port = mirrored(part);
    port.attributes.channel.array.fill(part.attributes.channel.getX(0) + 2);
    light.push(port, part);
  }
  spine(gather(metal), beam(light));
  if (!exterior) dais(gather(metal), beam(light));
  for (const x of [-GATE, GATE]) for (const [key, side] of [['A', -1], ['B', 1]]) {
    metal.push(dress(letter(key, .034).translate(x + side*.126, 1.9, .119), enamel));
  }
  // Shadows and the deck mirror need the castings, not the screws. Broad parts
  // come first in the index, and those two passes stop there.
  const broad = metal.filter(part => spread(part) > .035), fine = metal.filter(part => !broad.includes(part));
  const castings = broad.reduce((sum, part) => sum + part.index.count, 0);
  const body = new THREE.Mesh(collect([...broad, ...fine]), alloy(uniforms, { exterior }));
  const only = count => body.geometry.setDrawRange(0, count);
  body.onBeforeShadow = () => only(castings);
  body.onAfterShadow = () => only(Infinity);
  // The mirror looks through a private camera that is never part of the scene.
  body.onBeforeRender = (renderer, world, camera) => only(camera.parent || exterior ? Infinity : castings);
  body.onAfterRender = () => only(Infinity);
  root.add(body);
  root.add(new THREE.Mesh(collect(light), emitters(uniforms)));
  if (exterior) return { update() {}, perches: [], settled: () => true, lens: null };

  const panes = [];
  // Back to front inside the single transparent draw.
  for (let i = profiles.length - 1; i >= 0; i--) {
    const pane = feather(i);
    panes.push(mirrored(pane), pane);
  }
  const feathers = new THREE.Mesh(collect(panes), glass(uniforms));
  const leaves = new THREE.Mesh(shutters(), alloy(uniforms, { iris: true }));
  root.add(leaves, feathers);
  const { batch, make } = movers(alloy(uniforms));
  root.add(batch);

  // Hosts: port wing, starboard wing, then the spine with its single inbox.
  const hosts = [-1, 1, 0].map(sign => ({
    sign, motion: createMotion(),
    reports: [...(sign ? 'ABC' : 'AB')].map(key => [make('report'), make('tag' + key)]),
    latch: make('latch'), stamps: ['A', 'B'].map(key => make('stamp' + key)),
    lids: sign ? [0,1,2].map(() => make('lid')) : [make('lid')],
    bead: sign ? make('bead') : null, bar: sign ? null : make('bar'), tray: sign ? null : make('tray'),
  }));

  const matrix = new THREE.Matrix4(), at = new THREE.Vector3(), scale = new THREE.Vector3();
  const spin = new THREE.Quaternion(), angles = new THREE.Euler();
  function put(id, x, y, z, rz = 0, rx = 0, size = 1) {
    batch.setVisibleAt(id, size > .002);
    if (size <= .002) return;
    // Hinges turn in the part's own frame, before the slope of the wing.
    spin.setFromEuler(angles.set(rx, 0, rz, 'ZYX'));
    batch.setMatrixAt(id, matrix.compose(at.set(x, y, z), spin, scale.setScalar(size)));
  }

  function poseWing({ sign, reports, latch, stamps, lids, bead }, value) {
    const tilt = sign * SLOPE, port = sign < 0 ? 0 : 1;
    const rail = (id, u, a, h, z, rz = 0, rx = 0, size = 1) =>
      put(id, sign * (u + a*CS - h*SN), railY(u) + a*SN + h*CS, z, tilt + sign*rz, rx, size);
    uniforms.aperture.value.setComponent(port, lerp(0, .306, value[CH.gate]));
    // The port wing is a mirror image, so its latch turns over with it.
    const open = 1.62 * (1 - value[CH.latch]);
    const flip = sign < 0 ? Math.PI : 0;
    angles.set(0, flip, 0);
    batch.setMatrixAt(latch, matrix.compose(at.set(sign * (.5 - .095*SN), railY(.5) + .095*CS, .075),
      spin.setFromEuler(angles.set(0, flip, SLOPE + open, 'YXZ')), scale.setScalar(1)));
    put(bead, sign * GATE + value[CH.counter] * .076, 1.9, lerp(.106, .124, value[CH.shown]));
    for (let i = 0; i < 3; i++) {
      // Wells read A, B, C from left to right on both wings.
      const a = sign * (i - 1) * WELL, lift = value[CH.lids + i];
      rail(lids[i], RECEIVER, a, .0725, .066, 0, -2.55 * lift);
      if (i > 1) continue;
      const drop = value[CH.stamps + i], up = 1 - drop;
      rail(stamps[i], RECEIVER, a, .17 * up, .030 + .13 * up, 0, -.7 * up, smoothstep(drop, 0, .35));
    }
    const run = runner[port ? 0 : 2];
    run.y = 0;
    for (let i = 0; i < 3; i++) {
      const s = value[CH.travel + i], clear = value[CH.clear + i];
      const u = s < 1 ? lerp(.13, DETENT, s) : s < 2 ? lerp(DETENT, MOUTH, s - 1) : lerp(MOUTH, 1.35, s - 2);
      const size = smoothstep(s, .02, .22) * (1 - smoothstep(s, 2.5, 2.95));
      const lift = smoothstep(clear, 0, .45), swing = smoothstep(clear, .3, 1);
      const x = sign * lerp(u - .05*SN*lift, .236, swing), y = lerp(railY(u) + .06*lift, 2.137, swing);
      const z = .075 + .075 * lift * (1 - swing) + .012 * swing;
      put(reports[i][0], x, y, z, sign * lerp(SLOPE, -.34, swing), 0, size);
      put(reports[i][1], x, y, z + .0355, 0, 0, size);
      if (size > .1 && !clear) {
        run.x = u / CS;
        run.y = size;
      }
    }
    // Light stops at a shut gate, so a closed path is dark on its far side.
    const glow = lerp(.10, 1, value[CH.glow]), near = port ? 0 : 2;
    level[near].set(glow, value[CH.dash]);
    level[near + 1].set(glow * lerp(.03, 1, smoothstep(value[CH.gate], .05, .9)), value[CH.dash]);
    runner[near + 1].copy(run);
  }

  function poseSpine({ reports, latch, stamps, lids, bar, tray }, value, active) {
    const small = .82;
    put(tray, .163, 1.768, .100, .57, 0, active);
    put(lids[0], 0, 2.133 + .0635, .186, 0, -2.6 * Math.max(value[CH.lids], value[CH.lids + 1]), .86);
    const open = .74 * (1 - value[CH.latch]);
    put(latch, -.078, 1.846, .198, Math.PI/2 + open, 0, small * active);
    put(bar, .054, 2.026, .176, lerp(Math.PI, Math.PI/2, value[CH.gate]), 0, active);
    for (let i = 0; i < 2; i++) {
      const drop = value[CH.stamps + i], up = 1 - drop;
      put(stamps[i], 0, 2.133 + .15*up, .170 + .11*up, 0, -.7*up, .86 * smoothstep(drop, 0, .35));
      const s = value[CH.travel + i], clear = value[CH.clear + i];
      const y = s < 1 ? lerp(1.85, 1.922, s) : s < 2 ? lerp(1.922, 2.045, s - 1) : lerp(2.045, 2.13, s - 2);
      const size = small * smoothstep(s, .1, .8) * (1 - smoothstep(s, 2.4, 2.9));
      const lift = smoothstep(clear, 0, .45), swing = smoothstep(clear, .3, 1);
      const x = .163 * swing, z = .205 + .06 * lift * (1 - swing) - .058 * swing;
      put(reports[i][0], x, lerp(y, 1.768, swing), z, Math.PI/2 - 1.0 * swing, 0, size);
      put(reports[i][1], x, lerp(y, 1.768, swing), z + .0355*small, 0, 0, size);
    }
    level[4].set(active * value[CH.glow] * .95 + .05, value[CH.dash]);
  }

  let last, seenState, seenLanes;
  function update(time, state, lanes, mood, reduced = false) {
    const step = last === undefined ? 0 : Math.max(0, time - last);
    last = time;
    if (state !== seenState || lanes !== seenLanes) {
      seenState = state;
      seenLanes = lanes;
      const { wings, spine: centre } = present(state.scene, state, lanes);
      hosts[0].host = wings[0];
      hosts[1].host = wings[1];
      hosts[2].host = centre;
    }
    for (const item of hosts) {
      const aimed = item.motion.aim(item.host, reduced), moved = item.motion.advance(step);
      if (!aimed && !moved) continue;
      if (item.sign) poseWing(item, item.motion.values);
      else poseSpine(item, item.motion.values, item.host.mode === 'idle' ? 0 : 1);
    }
    if (mood) uniforms.mood.value.set(mood.dawn, mood.alert, mood.homing);
    uniforms.breath.value.set(reduced ? 0 : time, reduced ? 0 : .0035);
  }
  update(0, { scene: 'deck' });

  // Both rings, detents, scales and receivers, square on. fov suits a 2.4:1
  // strip. Narrower views need span metres across at the look point.
  const lens = { eye: [0, 2.36, 2.7], look: [0, 2.36, -1.6], fov: 19.5, span: 3.5 };
  // Mechanisms only. The feathers breathe for as long as the loop runs.
  const settled = () => hosts.every(item => item.motion.settled());
  return { update, perches: perches(), settled, lens };
}
