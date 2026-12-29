import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { CH, createMotion, present } from './mechanism.js';

const TAU = Math.PI * 2;
const { lerp, smoothstep } = THREE.MathUtils;
// The deck prow clears the Main screen and the distant rail at standing height.
// The larger exterior carving keeps its original proportions.
const DECK_KEEL = 1.425, EXTERIOR_KEEL = 1.206;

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
function vane(index, t, v, exterior = false) {
  const [span, crest, sole] = profiles[index];
  const top = cubic(crest, t), bottom = cubic(sole, t);
  const camber = (top - bottom) * (.24 * Math.sin(Math.PI * v) - .11 * v);
  // Move only the root control point on the lowest glass blade. The cubics
  // still meet at the same tangent and all landing points stay in place.
  const rise = !exterior && index === profiles.length - 1
    ? (DECK_KEEL - EXTERIOR_KEEL) * Math.max(0, 1 - 2 * t) ** 3 : 0;
  return [cubic(span, t), lerp(top, bottom, v) + rise, sweep(index, t) + camber];
}

// The rail climbs through each gate. Both gates turn toward the spine, so a
// report on the rail has to cross the shutter plane to reach its receiver.
const SLOPE = Math.atan(.57), CS = Math.cos(SLOPE), SN = Math.sin(SLOPE);
const TOE = .66, GATE = .74;
const OPEN_RADIUS = .306, CAM_RATE = 2.35;
const railY = u => 1.867 + .57 * u;
const gateY = railY(GATE) + .1;
const RECEIVER = 1.471, WELL = .1353;
const DETENT = .58, MOUTH = 1.205;
const POCKET = [.247, 2.141], TILT = -.34;

// Colour, metalness, roughness and the pattern drawn by the metal shader.
// Satin graphite carries every body. Lapis lies only in recesses, brass is kept
// to edges and index marks a few millimetres wide, and gold to the two rings.
const skin = (color, metal, rough, kind = 0) => ({ color: new THREE.Color(color), metal, rough, kind });
const PLAIN = 0, BAND = 1, GLAZE = 2, VANE = 3;
const gold = skin(0xd8963f, .97, .25), brass = skin(0xffce7c, .97, .26);
const satin = skin(0x1a2a39, .60, .5), machined = skin(0x5a6a78, .85, .36);
const night = skin(0x060a10, .5, .6), lapis = skin(0x11293a, .1, .3);
const engraved = { ...lapis, kind: BAND };
const ivory = skin(0xe6d9bd, .02, .3, GLAZE), print = skin(0xe9dfc8, 0, .5);
// Report marks are enamelled, so they hold their tone when no lamp finds them.
const amber = skin(0xe9a544, .2, .5), ice = skin(0xa9e4ea, 0, .4), copper = skin(0xc07a48, .2, .5);
const token = skin(0xffce7c, .2, .5);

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

// Lettering to sit beside the consoles' Outfit: one even stroke, round bowls and
// a flat apex, in units of cap height. A strip is a list of left and right pairs.
const ribbon = (path, half = .075) => path.map(([x, y], i) => {
  const [ax, ay] = path[Math.max(0, i - 1)], [bx, by] = path[Math.min(path.length - 1, i + 1)];
  const l = Math.hypot(bx - ax, by - ay) / half, nx = (ay - by) / l, ny = (bx - ax) / l;
  return [[x + nx, y + ny], [x - nx, y - ny]];
});
const bow = (x, y, r, from, to, steps = 9) => Array.from({ length: steps + 1 }, (_, i) => {
  const a = lerp(from, to, i / steps) * Math.PI / 180;
  return [x + r * Math.cos(a), y + r * Math.sin(a)];
});
const glyphs = {
  A: [.38, [...[0, .596].map(x => [[[x, 0], [x + .164, 0]], [[.298, 1], [.462, 1]]]), ribbon([[.16, .265], [.60, .265]], .068)]],
  B: [.314, [ribbon([[.075, 0], [.075, 1]]), ribbon([[.075, .925], ...bow(.31, .7225, .2025, 90, -90), [.075, .52]]),
    ribbon([[.075, .52], ...bow(.33, .2975, .2225, 90, -90), [.075, .075]])]],
  C: [.44, [ribbon(bow(.475, .5, .425, 48, 312, 22))]],
};
function letter(key, height) {
  const [middle, strips] = glyphs[key], points = [], triangles = [];
  for (const strip of strips) strip.forEach(([left, right], i) => {
    const k = points.length / 3;
    for (const [x, y] of [left, right]) points.push((x - middle) * height, (y - .5) * height, 0);
    if (i) triangles.push(k - 1, k + 1, k - 2, k - 2, k + 1, k);
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(points.map((_, i) => i % 3 === 2 ? 1 : 0), 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(points.filter((_, i) => i % 3 < 2), 2));
  geometry.setIndex(triangles);
  return geometry;
}

// Every report keeps one shape: A square, B round, C a hatched diamond. A solid
// shape is a report. The same shape in outline is only a place for one.
const pill = (length, r) => {
  const path = new THREE.Shape(), x = length / 2 - r;
  path.absarc(x, 0, r, -Math.PI / 2, Math.PI / 2).absarc(-x, 0, r, Math.PI / 2, Math.PI * 1.5);
  return path;
};
const square = (w, h = w) => new THREE.Shape([[-w,-h],[w,-h],[w,h],[-w,h]].map(([x, y]) => new THREE.Vector2(x/2, y/2)));
function hairline(outer, inner, curve = 9) {
  outer.holes.push(inner);
  return new THREE.ShapeGeometry(outer, curve);
}
function outline(key, size, weight = .0028) {
  const inner = size - weight * 2;
  return key === 'B' ? new THREE.RingGeometry(inner * .54, size * .54, 30)
    : hairline(square(size), square(inner)).rotateZ(key === 'C' ? Math.PI / 4 : 0);
}
function badge(key, size, z = 0) {
  // A dark border holds the shape against ivory in any light.
  const plate = (skin, side, lift) => [skin, (key === 'B'
    ? new THREE.CylinderGeometry(side*.55, side*.55, .006, 28).rotateX(Math.PI/2)
    : chamfer(side, side, .006, .0014).rotateZ(key === 'C' ? Math.PI/4 : 0)).translate(0, 0, z + lift)];
  const parts = [plate(night, size + .006, -.0006), plate({ A: amber, B: ice, C: copper }[key], size, .0006)];
  if (key === 'C') for (const a of [-.36, -.24, .24, .36]) {
    parts.push([night, new THREE.PlaneGeometry(size * (.90 - Math.abs(a)), .0018).translate(0, a * size, z + .0040).rotateZ(Math.PI/4)]);
  }
  return parts;
}
// A vacant place for one report: a dark bed inside a bright outline.
const seat = (depth = .030) => [
  [satin, chamfer(.200, .106, depth, .005).translate(0, 0, -depth/2)],
  [night, new THREE.ShapeGeometry(pill(.172, .0405), 9).translate(0, 0, .0006)],
  [token, hairline(pill(.1805, .04475), pill(.1720, .0405)).translate(0, 0, .0010)],
];
// Flush screw with a cross slot, seen only from the front.
const screw = (x, y, z, r = .00375) => [
  [night, new THREE.CircleGeometry(r * 1.3, 12), 0], [machined, new THREE.CircleGeometry(r, 12), .0003],
  [night, new THREE.PlaneGeometry(r * 1.3, r * .3), .0006], [night, new THREE.PlaneGeometry(r * .3, r * 1.3), .0006],
].map(([skin, geometry, up]) => [skin, geometry.translate(x, y, z + up)]);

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
    vec3 orbit = vec3(.003, .005, .013) + vec3(.012, .045, .10) * smoothstep(-.05, .35, -d.y) * (.3 + .9 * dawn);
    orbit += limb * lobe(d.y + .02, w) * keep;
    orbit += vec3(1., .55, .22) * (.12 + 1.1 * dawn) *
      (pow(sunward, mix(220., 7., soft)) * mix(13., 2.2, soft) + .34 * pow(sunward, 4.));
    vec3 cabin = vec3(.010, .011, .016) + vec3(.105, .060, .030) * smoothstep(0., .9, -d.y);
    cabin += vec3(.34, .235, .15) * smoothstep(-.42, .75, d.y + .35 * d.x);
    cabin += vec3(1.75, 1.06, .56) * keep * lobe(length(d.xy - vec2(0., .1)) - .64, w) * (.30 + .70 * smoothstep(-.75, .7, d.y));
    cabin += vec3(.95, .52, .24) * keep * lobe(abs(d.x) - .9, w + .05) * lobe(d.y, .4);
    cabin *= mix(vec3(1.), vec3(.50, .19, .12), mood.y);
    return mix(cabin, orbit, smoothstep(-.1 - w, .1 + w, -d.z));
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
      float a = speck(vec2(floor(cut.y * 1400.), 3.)), b = speck(vec2(floor(cut.y * 3100.), floor(cut.x * 24.)));
      brushed = mix(1., .91 + .11 * a + .07 * b, near);
      roughnessFactor *= mix(1., .94 + .12 * a, near);
    }
  } else if (kind < 1.5) {
    // The consoles' frieze() at contact angle 1.18, one .024 m cell at a time.
    // Folded on its lines of symmetry, every strand is one of three lines.
    float px = max(length(fwidth(cut)) * .7, 1e-5);
    vec2 p = abs(vec2(fract(cut.x / .024) - .5, cut.y / .024));
    p = vec2(max(p.x, p.y), min(p.x, p.y));
    float strand = min(abs(.4180 * p.x - p.y + .2060), abs(.4180 * p.y - p.x + .2060)) * .9226;
    strand = min(strand, abs(.4124 * p.x + p.y - .2062) * .9245) * .024;
    float line = inked(strand, .0006, px);
    diffuseColor.rgb = mix(diffuseColor.rgb, leaf, line);
    metalnessFactor = mix(metalnessFactor, .96, line);
    roughnessFactor = mix(roughnessFactor, .26, line);
  } else if (kind < 2.5) {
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
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.36, .22, .10), crack * near * .30);
    }
  }
  #ifdef EXTERIOR
    else {
      // The carved feather: a gilt shaft with barbs swept toward the tip, drawn
      // by fraction of its length and chord.
      float along = clamp(cut.x, 0., 1.), off = abs(cut.y - .36);
      float flank = smoothstep(.02, .05, off) * smoothstep(.10, .15, cut.y) * smoothstep(-.97, -.92, -cut.y);
      float barb = comb(along * 46. - off * 11., .24) * flank * (1. - .5 * along);
      float shaft = inked(cut.y - .36, .020 * (1. - along) + .003, max(fwidth(cut.y), 1e-5));
      diffuseColor.rgb = mix(diffuseColor.rgb * (1. - .42 * barb), leaf * 1.15, shaft * .85);
      metalnessFactor = mix(metalnessFactor, .8, shaft * .85);
    }
  #endif`;

function alloy(uniforms, { exterior = false, iris = false } = {}) {
  const material = new THREE.MeshStandardMaterial({ vertexColors: true });
  if (exterior || iris) material.side = THREE.DoubleSide;
  if (exterior) material.defines.EXTERIOR = '';
  if (iris) material.defines.IRIS = '';
  material.onBeforeCompile = shader => {
    shader.uniforms.mood = uniforms.mood;
    shader.uniforms.aperture = uniforms.aperture;
    if (iris) shader.uniforms.level = uniforms.level;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', /* glsl */`#include <common>
        attribute vec3 finish;
        varying vec3 vFinish, vRest;
        varying vec2 vPanel;
        #ifdef IRIS
          attribute vec4 blade;
          uniform vec2 aperture;
          #ifdef USE_SHADOWMAP
            uniform vec2 level[${CHANNELS}];
            varying float railSpill;
          #endif
          // Leaf, position across it, position along it, and drop of the lip.
          vec3 leafAt(float open, out vec3 n) {
            float r = mix(open, .336, blade.z), v = blade.y;
            float turn = ${CAM_RATE.toFixed(3)} * (r - open) + .7 * (r - .336);
            float a = turn + (blade.x + v) * .7853982;
            vec2 radius = vec2(cos(a), sin(a)), tangent = vec2(-radius.y, radius.x);
            // A 2.5 mm crown rolls the cabin reflection over each closing leaf.
            // It tapers to nothing at the pupil, where all eight tips must meet.
            float t = min(r / .13, 1.), roll = t * t * (3. - 2. * t);
            // The overlap beyond v=1 stays flat. The crown and centre lift
            // together must fit inside the 12.9 mm half-gap at the rail.
            float face = min(v, 1.);
            float crown = .0075 - .013 * v + .010 * face * (1. - face);
            float slope = -.013 + .010 * (1. - 2. * face) * step(v, 1.);
            float rise = roll * crown + .007 * (1. - r / .336);
            // Differentiate the swept surface here instead of sampling two
            // neighbouring vertices, which also keeps the normals on the lip.
            vec3 along = vec3(radius + tangent * r * ${(CAM_RATE + .7).toFixed(3)},
              6. * t * (1. - t) * crown / .13 - .007 / .336);
            vec3 across = vec3(tangent * r * .7853982, roll * slope);
            n = normalize(cross(along, across) + vec3(0., 0., 1e-7));
            return vec3(r * radius, rise - blade.w);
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
          vec3 leafPoint = leafAt(open, objectNormal);
          float cosToe = ${Math.cos(TOE).toFixed(6)}, sinToe = ${Math.sin(TOE).toFixed(6)} * hand;
          #ifdef USE_SHADOWMAP
            // Where the near strip ends at the shutter cut, in the leaf plane.
            // The moving metal picks up its light only as it passes that point.
            float railX = .015 / sinToe;
            vec2 offset = leafPoint.xy - vec2(railX, .57 * abs(railX) * cosToe - .1);
            float catchLight = 1. / (1. + 195. * dot(offset, offset));
            railSpill = (hand < 0. ? level[2].x : level[0].x) * catchLight * catchLight;
          #endif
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
        #if defined(IRIS) && defined(USE_SHADOWMAP)
          varying float railSpill;
        #endif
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
          #if defined(IRIS) && defined(USE_SHADOWMAP)
            reflectedLight.indirectSpecular += railSpill * mix(vec3(.038, .18, .32), vec3(.21, .064, .021), mood.y);
          #endif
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
        vec3 light = tint * lit.x * (mix(1., mix(.07, 1.15, dash), lit.y) + wake * 1.8);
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
  // The brass collars stay put as the shutter cam takes up each feather.
  const hinges = profiles.map((_, index) => {
    const [x, y] = vane(index, .036, .5);
    return `vec2(${x.toFixed(6)}, ${y.toFixed(6)})`;
  });
  return new THREE.ShaderMaterial({
    uniforms, transparent: true, premultipliedAlpha: true, depthWrite: false,
    side: THREE.DoubleSide, forceSinglePass: true,
    vertexShader: /* glsl */`
      attribute vec4 form;
      uniform vec2 breath;
      #ifdef USE_SHADOWMAP
        uniform vec2 aperture;
        uniform vec3 mood, hold;
        const vec2 hinge[${hinges.length}] = vec2[](${hinges.join(', ')});
      #endif
      varying vec2 panel;
      varying vec4 edge;
      varying vec3 eye, axis, place;
      void main() {
        vec3 p = position, n = normal;
        float ripple = breath.y * sin(breath.x * .62 + floor(form.w) * .74);
        #ifdef USE_SHADOWMAP
          // The upper pinions fold first. Each wing follows only its own
          // shutter. Both return to the surveyed perches before the flock lands.
          bool port = form.w >= 8.;
          float hand = port ? -1. : 1., pinion = floor(form.w) - (port ? 8. : 0.);
          float shut = 1. - (port ? aperture.x : aperture.y) / ${OPEN_RADIUS.toFixed(3)};
          float draw = smoothstep(0., .8, max(shut, port ? hold.y : hold.z) - .04 * pinion);
          float free = 1. - smoothstep(3., 7., mood.z);
          ripple *= free;
          float angle = hand * (1.6 * ripple - (.047 - .005 * pinion) * draw * free);
          vec2 pivot = hinge[int(pinion)] * vec2(hand, 1.);
          float c = cos(angle), s = sin(angle);
          mat2 turn = mat2(c, s, -s, c);
          p.xy = pivot + turn * (p.xy - pivot);
          n.xy = turn * n.xy;
        #endif
        p.z += ripple * uv.x * uv.x;
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        eye = -mv.xyz;
        axis = normalMatrix * n;
        place = (modelMatrix * vec4(p, 1.)).xyz;
        panel = uv;
        edge = form;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      varying vec2 panel;
      varying vec4 edge;
      varying vec3 eye, axis, place;
      uniform vec3 hold;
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
        etch = mix(etch, .08, smoothstep(.2, .6, px)) * smoothstep(-.40, -.08, -t);

        // Lapis to ice for the whole shift. Sunrise crosses the wings from the
        // Sun's side only after dawn passes .7, so gold belongs to the ending.
        float warm = smoothstep(0., 1., dawn * 11.6 - 9.45 - place.x * .62);
        float day = .5 + .5 * min(1., dawn * 2.);
        vec3 fire = vec3(1.75, .66, .13), ice = vec3(.045, .50, 1.02) * day;
        vec3 light = mix(ice, fire, warm);
        light = mix(light, mix(vec3(.16, .86, 1.22) * day, vec3(2.2, 1.35, .62), warm), smoothstep(.55, 1., t) * .8);
        float wave = mood.z * .62 - 1.0 * (s + abs(place.x) * .35);
        wave = mood.z < 15.9 ? exp(-wave * wave * 9.) * smoothstep(0., .4, mood.z) : 0.;
        vec3 ember = vec3(.74, .175, .050) * (1. - .55 * t) + vec3(.010, .034, .075);
        light = mix(light, ember, alert * .94) + fire * wave * .7;

        vec3 mirror = toWorld(reflect(-V, N));
        vec3 seen = surroundings(mirror, .05);
        float fresnel = .035 + .965 * pow(graze, 5.);
        float ahead = max(dot(-toWorld(V), SUN), 0.);
        float through = (.55 * pow(ahead, 14.) + .10 * pow(ahead, 4.)) * dawn * (1. - alert) * warm;
        float within = smoothstep(.5, 1., dawn) * warm;

        // The blade is deep in the middle and clears toward its edges and tip.
        // It stays dark enough to stand off bright cloud and blue enough to
        // leave black sky.
        float cover = body * (mix(.62 + .14 * alert, .30, warm) + .40 * graze * graze * mix(.6, 1., warm));
        float clear = smoothstep(.10, .95, t) * .55 + smoothstep(.30, 1., panel.y) * .45;
        vec3 depths = mix(vec3(.0028, .0165, .0560), vec3(.0065, .0720, .1750), clear * clear) * day;
        depths = mix(depths, vec3(.004, .006, .010), alert * .9);
        vec3 lit = mix(body * depths, cover * vec3(.0007, .0032, .0105), warm);
        lit += body * seen * fresnel * .8;
        lit += light * body * (.27 * bleed + .040 * barb + .20 * rib + .05 * barb * hair + .13 * etch + .30 * farRim);
        lit += fire * body * (through * (.05 + 1.5 * bleed + .8 * barb) + within * (.030 + .26 * bleed + .16 * barb + .12 * etch));

        // Light gathers at the rolled edge, strongest where it faces the Sun.
        vec3 inward = normalize((rimLead > rimTrail ? inLead : inTrail) + vec3(1e-6));
        float q = clamp(rimLead > rimTrail ? lead / wl - 1. : trail / wt - 1., -1., 1.);
        vec3 roll = toWorld(normalize(N * sqrt(1. - q * q * .9) + inward * q));
        float faces = max(dot(-toWorld(inward), SUN), 0.), sunny = faces * warm;
        float power = (rimLead > rimTrail ? 1.35 : .95) * (.80 + .75 * graze) * (1. + 1.2 * sunny + .5 * within);
        // Before then the Sun gilds nothing but the edges turned toward it.
        float kissed = smoothstep(.12, .42, faces) * smoothstep(.2, .5, dawn) * (1. - warm) * (1. - alert);
        vec3 rolled = mix(light, vec3(1.70, .80, .27), kissed * .9) * power * (1.15 - .45 * q * q);
        rolled += .25 * surroundings(reflect(-toWorld(V), roll), .1) * mix(.4, 1., warm);
        lit = mix(lit, rolled, rim);
        cover = mix(cover, 1., rim * .9);
        lit += light * .14 * (1. - body) * exp(min(min(lead, trail), 0.) / .0036);

        float side = clamp(c / quill, -1., 1.);
        vec3 metal = vec3(.80, .43, .13) * (surroundings(mirror + vec3(0., -side * .7, 0.), .16) + .05) + light * .08;
        lit = mix(lit, metal, shaft);
        cover = mix(cover, 1., shaft);

        // Vesper's hold runs from the root to the tip. The light goes out and the
        // glass clears, so a thin outline stands against whatever lies behind it.
        float grip = place.x < 0. ? hold.y : hold.z;
        grip = smoothstep(t - .12, t + .12, grip * 1.24 - .12);
        float wire = max(rimLead, rimTrail * .5);
        lit = mix(lit, body * vec3(.0010, .0014, .0022) + wire * vec3(.150, .165, .190), grip);
        cover = mix(cover, max(body * .12, wire * .6), grip);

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
      const p = vane(index, t, v, true), k = vertices.length / 3;
      if (j > 10) p[2] -= .4 * Math.sin(Math.PI * v) * (vane(index, t, 0, true)[1] - vane(index, t, 1, true)[1]);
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
  dress(geometry, skin(0xffffff, .39, .3, VANE));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  return geometry;
}

// Fifteen landing points on the leading edges of each wing, in world space.
// They follow the same curves as the feathers they rest on. From the Main
// console every one clears the receivers, and five a side fit an upright phone.
const stands = [[.74, .94], [.58, .76, .94], [.54, .74, .94], [.56, .94], [.56, .76, .94], [.74, .94]];
function perches() {
  const points = [];
  for (const sign of [-1, 1]) {
    profiles.forEach(([span, crest], index) => {
      for (const t of stands[index]) {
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

// The outer race drives the roots of all eight iris leaves. Four porcelain
// shoes make the rotation legible against the stationary engraved inner race.
function driveRace() {
  const parts = [], pitch = TAU / 8, gap = .004 / .353;
  const profile = [[.362,.050],[.362,.059],[.359,.062],[.348,.062],[.3455,.059],[.3455,.050]];
  for (let i = 0; i < 8; i++) {
    const start = i * pitch + gap / 2, arc = pitch - gap;
    for (let j = 1; j < profile.length; j++) {
      const face = j === 3 && !(i % 2) ? ivory : j === 2 ? machined : satin;
      parts.push([face, turned([profile[j-1], profile[j]], 10, start, arc)]);
    }
    for (const [skin, bolt] of screw(.3533, 0, .0623, .0045)) {
      parts.push([skin, bolt.rotateZ((i + .5) * pitch)]);
    }
  }
  return parts;
}

function wing(add, lamp, exterior) {
  const turn = geometry => geometry.rotateY(-TOE).translate(GATE, gateY, 0);

  // Rail: a machined channel between two brass guide wires.
  const fit = (parts, place) => { for (const [skin, geometry] of parts) add(skin, place(geometry)); };
  for (const [from, to, a, b, channel] of [[.07, 0, false, true, 0], [0, 1.29, true, false, 1]]) {
    const run = (skin, outline) => add(skin, stock(outline, from, to, a, b));
    run(satin, box(.046, .009, -.046));
    run(machined, box(.021, -.046, -.064));
    run(night, box(.030, .0112, .004));
    for (const h of [-.0385, .0385]) run(brass, circle(6, (c, s) => [h + .0040*c, .0098 + .0040*s]));
    // Both lengths of stock share the report's distance from the spine.
    // A local UV restarts the wake at the far side of the shutter cut.
    for (const [h, z, color] of [[.0046,.0150,0xc4f0ff],[.0125,.0130,0x1f86c8]]) {
      const strip = stock(box(h, z, .008), from, to, a, b);
      const { position, uv } = strip.attributes;
      for (let i = 0; i < position.count; i++) {
        uv.setX(i, position.getX(i) * CS + (position.getY(i) - railY(0)) * SN);
      }
      lamp(strip, color, channel);
    }
  }
  for (let i = 0; i < 26; i++) {
    const u = .16 + i * .044;
    if (Math.abs(u - GATE) > .075) add(i % 4 ? machined : brass, onRail(new THREE.PlaneGeometry(.0022, i % 4 ? .006 : .010), u, 0, -.0245, .0116));
  }
  for (const u of [.175, .385, 1.12, 1.235]) {
    add(satin, onRail(chamfer(.030, .112, .088, .004), u, 0, 0, -.022));
    fit([-.047, .047].flatMap(h => screw(0, h, .0224)), g => onRail(g, u));
  }
  // The one slot this host may spend. It is a place on the rail, so an empty
  // slot is a visible gap in the light and not a missing colour.
  fit(seat(), g => onRail(g, DETENT, 0, 0, .0175));

  // One closed set of turned mouldings. The rolled gold always meets a dark
  // undercut. Inside it the face is cut into eight plates with real gaps.
  const ring = (skin, points, segments = 80) => add(skin, turn(turned(points, segments)));
  // Lathe normals round every corner, so flat work is turned one facet at a time.
  const facets = (skin, points, segments, start, arc) => {
    for (let i = 1; i < points.length; i++) add(skin, turn(turned([points[i-1], points[i]], segments, start, arc)));
  };
  ring(satin, [[.384,-.094],[.398,-.086],[.402,-.076],[.402,.034],[.398,.042],[.392,.045]], 56);
  ring(gold, bead(.3855, .064, .0190, -62, 198, 11));
  ring(night, [[.3685,.062],[.366,.050],[.3105,.050]]);
  // The exterior sculpture is frozen open. The deck mounts these same parts
  // in the moving batch, clear of the fixed gold and the engraved bed.
  if (exterior) fit(driveRace(), turn);
  const gap = .0024 / .335, plate = TAU / 8 - gap;
  for (let i = 0; i < 8; i++) {
    const from = i * TAU / 8 + gap / 2;
    facets(satin, [[.3215,.0560],[.3215,.0598],[.3199,.0614],[.3146,.0614],[.3130,.0598],[.3130,.050]], 10, from, plate);
  }
  const field = turned([[.3455,.0566],[.3215,.0566]], 80), fieldUv = field.attributes.uv;
  for (let i = 0; i < fieldUv.count; i++) fieldUv.setXY(i, fieldUv.getX(i) * 88 * .024, (.5 - fieldUv.getY(i)) * .024);
  add(engraved, turn(field));
  ring(gold, bead(.3065, .0565, .0050, 0, 236, 6));
  ring(satin, [[.3030,.053],[.2995,.050],[.2995,.017]]);
  ring(night, [[.2995,.017],[.318,.015],[.318,-.015],[.2995,-.017]], 56);
  ring(satin, [[.2995,-.017],[.2995,-.078]], 56);
  ring(brass, bead(.3060, -.082, .0060, 130, 340, 4), 56);
  ring(satin, [[.311,-.088],[.372,-.090]], 56);
  ring(gold, bead(.374, -.090, .0125, 178, 388, 5), 56);
  // Lugs clamp the fixed barrel.
  for (let i = 0; i < 8; i++) {
    const a = TAU * i / 8 + TAU / 32;
    add(satin, turn(chamfer(.017, .040, .112, .003).translate(.4035, 0, -.021).rotateZ(a)));
    fit(screw(0, 0, 0, .0056), g => turn(g.rotateY(Math.PI/2).translate(.4122, 0, .012).rotateZ(a)));
  }

  // The half-moon yoke carries the ring on two trunnions above its pedestal.
  const arc = 176 * Math.PI / 180;
  facets(satin, [[.414,-.038],[.442,-.038],[.448,-.032],[.448,.032],[.442,.038],[.414,.038],[.414,-.038]], 48, -arc/2, arc);
  add(brass, turn(turned(bead(.4458, .0358, .0024, -60, 150, 3), 48, -arc/2, arc)));
  for (const side of [-1, 1]) {
    // A stepped bearing with a recessed hex drive and a proud brass bevel.
    const boss = (skin, profile, n = 24) => add(skin, turn(turned(profile, n).translate(side*.431, 0, 0)));
    boss(satin, [[.001,-.079],[.046,-.079],[.046,.064]]);
    boss(brass, [[.046,.064],[.041,.069],[.038,.069]]);
    boss(night, [[.038,.069],[.038,.065],[.030,.065]]);
    boss(machined, [[.030,.065],[.030,.074],[.025,.079],[.013,.079]]);
    boss(satin, [[.016,.0788],[.011,.0788],[.011,.073]], 6);
    add(night, turn(new THREE.CircleGeometry(.012, 6).translate(side*.431, 0, .073)));
  }
  add(satin, chamfer(.150, .058, .29, .006).translate(GATE, 1.914, -.055));
  add(night, chamfer(.146, .004, .284, .001).translate(GATE, 1.9445, -.055));
  add(satin, chamfer(.158, .010, .296, .003).translate(GATE, 1.9515, -.055));

  // Capacity index: a pointer in a slotted scale, parked at A, at B or at the
  // long mark between them when the slot is free. The letters are places here.
  const scale = (skin, w, h, d, z) => add(skin, chamfer(w, h, d, d > .02 ? .005 : .0008).translate(GATE, 1.9, z));
  scale(satin, .316, .082, .034, .098);
  scale(brass, .2960, .0620, .0020, .1150);
  scale(night, .2905, .0565, .0020, .1158);
  add(lapis, new THREE.PlaneGeometry(.156, .013).translate(GATE, 1.9, .1171));
  for (const [x, h] of [[-.064, .006], [-.032, .003], [0, .011], [.032, .003], [.064, .006]]) {
    add(brass, new THREE.PlaneGeometry(.0020, h).translate(GATE + x, 1.9120 + h/2, .1171));
  }

  // Receiver: three wells milled into one block, open to the rail at its foot.
  // Each empty well shows the four corner marks of the plate it is waiting for.
  const tray = (skin, w, h, d, a, y, z, b = .003) => add(skin, onRail(chamfer(w, h, d, b), RECEIVER, a, y, z));
  const flat = (skin, w, h, a, y, z) => add(skin, onRail(new THREE.PlaneGeometry(w, h), RECEIVER, a, y, z));
  tray(satin, .436, .196, .094, 0, 0, -.034, .008);
  for (const y of [-.0865, .0865]) {
    tray(satin, .444, .023, .052, 0, y, .042, .004);
    flat(brass, .4170, .0026, 0, y * .935, .0684);
  }
  for (const side of [-1, 1]) {
    tray(satin, .0205, .150, .052, side*.2115, 0, .042, .004);
    flat(brass, .0026, .1592, side*.2072, 0, .0684);
    tray(satin, .0105, .150, .034, side*WELL/2, 0, .036, .002);
    fit([-.0865, .0865].flatMap(y => screw(side*.2125, y, .0686)), g => onRail(g, RECEIVER));
  }
  for (const a of [-WELL, 0, WELL]) {
    flat(night, .1225, .148, a, 0, .0138);
    for (const x of [-1, 1]) for (const y of [-1, 1]) {
      flat(brass, .0170, .0026, a + x*.0430, y*.0640, .0146);
      flat(brass, .0026, .0170, a + x*.0502, y*.0568, .0146);
    }
  }
  // The mouth is a short collar on the rail, sized for one report.
  const mouth = turned([[.058,-.016],[.058,.016],[.052,.021],[.044,.016],[.044,-.016]], 28);
  add(satin, onRail(mouth.rotateY(Math.PI/2), 1.268, 0, 0, .062));
  add(brass, onRail(turned(bead(.0555, 0, .0024, -90, 90, 3), 28).rotateY(-Math.PI/2), 1.2495, 0, 0, .062));

  // The shoulder carries the pocket where a withdrawn report is set aside. It
  // has the shape of the slot, so a filled pocket answers an empty slot.
  add(satin, slab([[.095,1.982],[.095,2.176],[.286,2.252],[.384,2.152]], -.07, .062, .006));
  fit(seat(.022), g => g.rotateZ(TILT).translate(...POCKET, .024));
  // Latch pedestal.
  add(satin, onRail(chamfer(.044, .062, .070, .004), .5, 0, .071, .012));
  add(machined, onRail(new THREE.CylinderGeometry(.0235, .0235, .066, 20).rotateX(Math.PI/2), .5, 0, .095, .045));

  // Feather carrier. Every glass root sits inside its own pointed socket.
  const path = [[.05,1.52,-.24],[.10,1.69,-.235],[.17,1.815,-.225],[.36,1.902,-.205],[.60,1.985,-.185],
    [.79,2.086,-.150],[1.0,2.245,-.115],[1.2,2.415,-.09],[1.36,2.535,-.075]];
  const curve = new THREE.CatmullRomCurve3(path.map(p => new THREE.Vector3(...p)));
  const spar = (skin, half, thick, dy, dz) => add(skin, loft(curve.getPoints(28).map((p, i) => {
    const d = curve.getTangent(i / 28), l = Math.hypot(d.x, d.y), k = 1 - .35 * i / 28;
    return [[-1,-.4],[-.4,-1],[.4,-1],[1,-.4],[1,.4],[.4,1],[-.4,1],[-1,.4]].map(([h, z]) =>
      [p.x - d.y/l*(half*h*k + dy*k), p.y + d.x/l*(half*h*k + dy*k), p.z + thick*z + dz]);
  })));
  spar(satin, .040, .034, 0, 0);
  spar(brass, .0030, .0030, .036, .028);
  add(satin, slab([[.09,1.62],[.09,1.90],[.60,2.17],[.66,2.10],[.60,1.99],[.36,1.905],[.17,1.815]], -.165, .10, .004));
  add(night, slab([[.125,1.845],[.125,1.888],[.50,2.092],[.47,2.03]], -.0608, .0006, 0));
  add(lapis, slab([[.1285,1.8512],[.1285,1.8850],[.4930,2.0838],[.4675,2.0325]], -.0598, .0002, 0));
  for (let index = 0; index < profiles.length; index++) {
    const socket = (skin, from, to, point, bulge, grow) => add(skin, loft(Array.from({ length: 4 }, (_, i) =>
      circle(14, (c, s) => {
        const v = .5 - .5 * c * grow, lip = Math.max(0, 1 - c*c);
        const p = vane(index, lerp(from, to + point * lip, i / 3), v, exterior);
        return [p[0], p[1], p[2] + s * bulge * (1 - .25 * i / 3)];
      })), true));
    socket(satin, .0, .036, .030, .018, 1.16);
    socket(brass, .030, .0385, .0310, .0150, 1.13);
  }
}

function spine(add, lamp, tip) {
  const rise = tip - EXTERIOR_KEEL;
  add(satin, slab([[0,1.225 + rise],[-.170,1.83],[-.128,2.215],[.128,2.215],[.170,1.83]], -.155, .19, .010));
  add(satin, slab([[0,1.30 + rise],[-.143,1.84],[-.108,2.192],[.108,2.192],[.143,1.84]], -.176, .020, .004));
  // Service side: a recessed cover, four fasteners and one row of vents.
  const rear = (skin, geometry) => add(skin, geometry.rotateY(Math.PI).translate(0, 0, -.1808));
  rear(night, hairline(square(.186, .290), square(.182, .286)).translate(0, 2.01, 0));
  for (const x of [-.078, .078]) for (const y of [1.882, 2.138]) for (const [skin, geometry] of screw(x, y, .0004)) rear(skin, geometry);
  for (let i = 0; i < 7; i++) rear(night, new THREE.PlaneGeometry(.100, .0050).translate(0, 1.95 + i * .0130, .0002));

  // Prow facets meet on one bright ridge.
  const facet = (skin, points) => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(points.flat(), 3));
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(points.flatMap(p => [p[0], p[1]]), 2));
    geometry.setIndex(points.length === 4 ? [0,1,2,0,2,3] : [0,1,2]);
    geometry.computeVertexNormals();
    add(skin, geometry);
  };
  const keel = [0,tip,.030], ridge = [0,1.822,.196];
  for (const s of [-1, 1]) {
    const edge = [s*.142,1.845,.048], turnBy = points => s < 0 ? points : points.reverse();
    facet(satin, turnBy([keel, ridge, edge]));
    const inset = (a, b, c, lift) => {
      const p = [0,1,2].map(i => keel[i]*a + ridge[i]*b + edge[i]*c);
      return [p[0] + s*lift*.75, p[1], p[2] + lift*.65];
    };
    // A folded porcelain cheek stands off the keel on a dark gasket. Its
    // ridge catches the cabin light even with the centre rail parked.
    const field = (k, lift) => [inset(1-2*k-.06, k+.03, k+.03, lift),
      inset(k, 1-2*k, k, lift), inset(k, k, 1-2*k, lift)];
    facet(night, turnBy(field(.074, .0012)));
    facet(lapis, turnBy(field(.092, .0018)));
    const foot = field(.126, .0019), cap = field(.147, .009);
    for (let i = 0; i < 3; i++) {
      const j = (i + 1) % 3;
      facet(i === 0 ? brass : machined, turnBy([foot[i], foot[j], cap[j], cap[i]]));
    }
    const crest = inset(.26, .42, .32, .021);
    facet(ivory, turnBy([cap[0], cap[1], crest]));
    facet(ivory, turnBy([cap[1], cap[2], crest]));
    facet(ivory, turnBy([cap[2], cap[0], crest]));
    facet(satin, turnBy([edge, ridge, [0,1.845,.2], [s*.146,1.845,.06]]));
    facet(satin, turnBy([keel, edge, [s*.150,1.85,-.10], [0,tip,-.02]]));
  }
  add(brass, loft([[...keel, .0022], [...ridge, .0042]].map(([x, y, z, r]) => circle(8, (c, q) => [x + c*r, y, z + q*r])), true));

  // The face keeps one short rail and one inbox for the fictional dispatch.
  const face = (skin, w, h, d, y, z, b = .004) => add(skin, chamfer(w, h, d, b).translate(0, y, z));
  face(satin, .252, .386, .110, 2.031, .098, .008);
  face(night, .2280, .3620, .0020, 2.031, .1530, .0005);
  face(satin, .2236, .3576, .0100, 2.031, .1535, .002);
  for (const s of [-1, 1]) {
    // Two lapis recesses hold the only pattern on the body.
    add(brass, pane(.1968, .0288).rotateZ(Math.PI/2).translate(s*.0620, 1.966, .1589));
    add(engraved, pane(.1920, .0240).rotateZ(Math.PI/2).translate(s*.0620, 1.966, .1593));
    add(machined, chamfer(.0050, .200, .008, .0015).translate(s*.0270, 1.966, .162));
    add(satin, chamfer(.0120, .134, .024, .003).translate(s*.0590, 2.133, .170));
    add(satin, chamfer(.130, .0100, .024, .003).translate(0, 2.133 + s*.0650, .170));
    add(brass, new THREE.PlaneGeometry(.0022, .1220).translate(s*.0541, 2.133, .1823));
    add(brass, new THREE.PlaneGeometry(.1104, .0022).translate(0, 2.133 + s*.0611, .1823));
    for (const y of [1.866, 2.196]) for (const [skin, geometry] of screw(s*.1000, y, .1588)) add(skin, geometry);
  }
  add(night, new THREE.PlaneGeometry(.1060, .1200).translate(0, 2.133, .1590));
  add(night, new THREE.PlaneGeometry(.0440, .2000).translate(0, 1.966, .1590));
  for (const [w, z, color] of [[.006,.1640,0xc4f0ff],[.016,.1630,0x1f86c8]]) {
    const strip = new THREE.BoxGeometry(w, .196, .003).translate(0, 1.966, z);
    const { position, uv } = strip.attributes;
    for (let i = 0; i < position.count; i++) uv.setX(i, position.getY(i) - 1.868);
    lamp(strip, color, 4);
  }
  // Finial over the crown.
  add(satin, slab([[-.128,2.218],[-.070,2.238],[-.030,2.243],[0,2.292],[.030,2.243],[.070,2.238],[.128,2.218]], -.030, .125, .006));
  add(brass, new THREE.PlaneGeometry(.250, .0024).translate(0, 2.2290, .1014));
  add(brass, new THREE.OctahedronGeometry(.015).scale(1,1.35,1).translate(0, 2.304, .034));
}

function dais(add, lamp) {
  // Recessed plinth with independently machined bands and radial deck keys.
  const disc = (skin, r, h, y) => add(skin, new THREE.CylinderGeometry(r, r, h, 72).translate(0, y, 0));
  const hoop = (skin, r, t, y) => add(skin, new THREE.TorusGeometry(r, t, 5, r > .5 ? 72 : 36).rotateX(Math.PI/2).translate(0, y, 0));
  const glow = (color, r, t, y) => lamp(new THREE.TorusGeometry(r, t, 4, r > .5 ? 72 : 36).rotateX(Math.PI/2).translate(0, y, 0), color, 5);
  disc(night, 1.6, .085, .0425);
  disc(brass, 1.566, .006, .088);
  disc(satin, 1.560, .020, .101);
  disc(satin, 1.54, .188, .201);
  disc(satin, 1.552, .035, .311);
  disc(satin, 1.523, .045, .35);
  disc(night, 1.42, .045, .369);
  disc(satin, 1.025, .016, .397);
  for (const [r, t, h, skin] of [[1.539,.012,.26,night], [1.4995,.004,.373,brass], [1.387,.004,.392,brass],
    [.97,.004,.406,brass], [.26,.004,.406,brass], [1.538,.010,.28,night]]) hoop(skin, r, t, h);
  for (const [color, r, t, h] of [[0xffbb55,1.581,.009,.083], [0x2f86b8,1.05,.010,.393], [0x6fdcff,.72,.014,.406],
    [0x2f86b8,.66,.006,.406], [0x6fdcff,.974,.006,.417], [0x2f86b8,.484,.005,.419], [0x6fdcff,.144,.010,.45]]) glow(color, r, t, h);
  for (let i = 0; i < 64; i++) {
    const a = TAU * i / 64, s = Math.sin(a), c = Math.cos(a);
    add(i % 4 ? machined : satin, new THREE.BoxGeometry(i % 4 ? .008 : .018, .008, i % 4 ? .05 : .175).rotateY(a).translate(s*1.245, .393, c*1.245));
    if (i % 4) continue;
    add(night, new THREE.BoxGeometry(.29,.122,.035).rotateY(a).translate(s*1.54, .184, c*1.54));
    lamp(new THREE.BoxGeometry(.21,.028,.015).rotateY(a).translate(s*1.56, .183, c*1.56), 0xffbb55, 5);
  }
  disc(satin, .21, .044, .426);
  // A narrow shaft ties the levitating keel to the concentric emitters.
  lamp(new THREE.CylinderGeometry(.007,.025,.185,12).translate(0, .539, 0), 0x6fdcff, 5);
  const base = .6275;
  lamp(new THREE.CylinderGeometry(.0022,.005,DECK_KEEL - base,8).translate(0, (DECK_KEEL + base) / 2, 0), 0x3f9fce, 5);
}

// Eight leaves per gate, posed in the vertex shader from one number each. The
// stored positions only tell the shader its side and give shadows an open ring.
function shutters() {
  const across = [0, 0, .035, .045, .34, .62, .88, 1.01, 1.36], tones = [.35, 1.2, 1.05, 1.35, 1.15, .85, .38, .06, .04];
  const along = 13, position = [], blade = [], color = [], finish = [], uv = [], index = [];
  const tint = new THREE.Color(), leafSkin = new THREE.Color(0x65748a), lip = new THREE.Color(0xf0b562);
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
    race: driveRace(),
    report: [
      [ivory, new THREE.CapsuleGeometry(.0345, .078, 7, 22).rotateZ(Math.PI/2)],
      ...[-.0365, .0365].map(x => [brass, new THREE.CylinderGeometry(.0354, .0354, .0050, 24, 1, true).rotateZ(Math.PI/2).translate(x, 0, 0)]),
      ...[-.0725, .0725].map(x => [brass, new THREE.SphereGeometry(.0090, 10, 6).scale(.5, 1, 1).translate(x, 0, 0)]),
      [satin, chamfer(.112, .052, .020, .004).translate(0, 0, -.044)],
      ...[-.0365, .0365].flatMap(x => [-.029, .029].map(y => [satin, chamfer(.013, .012, .046, .003).translate(x, y, -.030)])),
    ],
    latch: [
      [brass, crowned(slab([[-.026,-.014],[-.020,.020],[.030,.027],[.120,.027],[.180,.010],[.197,-.040],[.188,-.108],[.176,-.056],[.160,-.013],[.110,-.002],[.024,-.017]], -.009, .018, .0035), .085, -.020, 7)],
      [machined, new THREE.CylinderGeometry(.0150, .0150, .034, 18).rotateX(Math.PI/2)],
      [night, new THREE.CylinderGeometry(.0055, .0055, .037, 12).rotateX(Math.PI/2)],
    ],
    pointer: [
      [brass, chamfer(.028, .036, .018, .004)],
      [night, new THREE.PlaneGeometry(.0030, .026).translate(0, 0, .0093)],
    ],
    // A sash hinged along its upper edge. It shuts the well without hiding that
    // the well is vacant.
    lid: [
      [machined, chamfer(.1195, .0150, .009, .002).translate(0, -.0075, 0)],
      [machined, chamfer(.1195, .0130, .009, .002).translate(0, -.1395, 0)],
      ...[-.0540, .0540].map(x => [machined, chamfer(.0115, .1200, .009, .002).translate(x, -.0740, 0)]),
      ...[-.0165, .0165].map(x => [machined, chamfer(.0045, .1200, .006, .001).translate(x, -.0740, 0)]),
      [brass, new THREE.PlaneGeometry(.0960, .0024).translate(0, -.1395, .0047)],
      [satin, new THREE.CylinderGeometry(.0052, .0052, .112, 10).rotateZ(Math.PI/2)],
    ],
    // Holds a retired report beside the spine, clear of its rail.
    tray: [[satin, chamfer(.060, .030, .150, .003).translate(0, 0, -.080)], ...seat(.016)],
    bar: [
      [brass, chamfer(.108, .010, .012, .003).translate(.050, 0, 0)],
      [machined, new THREE.CylinderGeometry(.010, .010, .020, 14).rotateX(Math.PI/2)],
    ],
  };
  for (const key of 'ABC') shapes['tag' + key] = [
    ...badge(key, .043), [night, letter(key, .027).translate(0, 0, .0041)],
  ];
  for (const key of 'AB') shapes['stamp' + key] = [
    [brass, chamfer(.102, .126, .010, .003)],
    [ivory, chamfer(.096, .120, .006, .002).translate(0, 0, .0045)],
    ...badge(key, .0760, .0060), [night, letter(key, .044).translate(0, 0, .0101)],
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
    aperture: { value: new THREE.Vector2(OPEN_RADIUS, OPEN_RADIUS) },
    breath: { value: new THREE.Vector2() },
    level: { value: level }, runner: { value: runner },
    hold: { value: new THREE.Vector3() },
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
  wing(gather(half), beam(halfLight), exterior);
  if (exterior) for (let i = 0; i < profiles.length; i++) half.push(ivoryFeather(i));
  for (const part of half) metal.push(mirrored(part), part);
  for (const part of halfLight) {
    const port = mirrored(part);
    port.attributes.channel.array.fill(part.attributes.channel.getX(0) + 2);
    light.push(port, part);
  }
  spine(gather(metal), beam(light), exterior ? EXTERIOR_KEEL : DECK_KEEL);
  if (!exterior) dais(gather(metal), beam(light));
  for (const x of [-GATE, GATE]) for (const [key, side] of [['A', -1], ['B', 1]]) {
    const at = geometry => geometry.translate(x + side*.1120, 1.9, .1171);
    metal.push(dress(at(letter(key, .0225)), print), dress(at(outline(key, .0400, .0022)), key === 'A' ? token : ice));
  }
  // Shadows and the deck mirror need the castings, not the screws. Broad parts
  // come first in the index, and those two passes stop there.
  const broad = metal.filter(part => spread(part) > .035), fine = metal.filter(part => !broad.includes(part));
  const castings = broad.reduce((sum, part) => sum + part.index.count, 0);
  const body = new THREE.Mesh(collect([...broad, ...fine]), alloy(uniforms, { exterior }));
  const only = count => body.geometry.setDrawRange(0, count);
  body.onBeforeShadow = () => only(castings);
  body.onAfterShadow = () => only(Infinity);
  // Only the deck's mirror looks from under the floor. The trace lens is also a
  // private camera, and it needs every part.
  body.onBeforeRender = (renderer, world, camera) => only(!exterior && camera.matrixWorld.elements[13] < 0 ? castings : Infinity);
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
  feathers.geometry.computeBoundingSphere();
  feathers.geometry.boundingSphere.radius += .10; // Include the sweep of the longest tip.
  const leaves = new THREE.Mesh(shutters(), alloy(uniforms, { iris: true }));
  root.add(leaves, feathers);
  const { batch, make } = movers(alloy(uniforms));
  root.add(batch);

  // Hosts: port wing, starboard wing, then the spine with its single inbox.
  const hosts = [-1, 1, 0].map(sign => ({
    sign, motion: createMotion(),
    race: sign ? make('race') : null,
    reports: [...(sign ? 'ABC' : 'AB')].map(key => [make('report'), make('tag' + key)]),
    latch: make('latch'), stamps: ['A', 'B'].map(key => make('stamp' + key)),
    lids: sign ? [0,1,2].map(() => make('lid')) : [make('lid')],
    bead: sign ? make('pointer') : null, bar: sign ? null : make('bar'), tray: sign ? null : make('tray'),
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

  // Level the plate outside the rim before pressing it flush into the well.
  // Driving both strokes from the recorded drop also reverses them on rewind.
  function press(id, drop, x, y, bed, tilt, size) {
    const feed = 1 - smoothstep(drop, .04, .52);
    const stroke = 1 - smoothstep(drop, .48, .94);
    const height = .080 * feed * size;
    put(id, x - height * Math.sin(tilt), y + height * Math.cos(tilt),
      bed + size * (.0052 + .104 * stroke + .037 * feed), tilt, -.64 * feed, size * smoothstep(drop, 0, .35));
  }

  function poseWing({ sign, reports, latch, stamps, lids, bead, race, host }, value) {
    const tilt = sign * SLOPE, port = sign < 0 ? 0 : 1;
    const aperture = OPEN_RADIUS * value[CH.gate];
    uniforms.aperture.value.setComponent(port, aperture);
    // Match leafAt at the fixed outer radius. Both shutters turn in their
    // local front plane, then toe in toward the spine.
    const phase = sign < 0 ? TAU / 8 : 0; // Mirror the porcelain shoes at rest.
    angles.set(0, -sign * TOE, phase + CAM_RATE * (OPEN_RADIUS - aperture), 'YXZ');
    batch.setMatrixAt(race, matrix.compose(at.set(sign * GATE, gateY, 0), spin.setFromEuler(angles), scale.setScalar(1)));
    // The port wing is a mirror image, so its latch turns over with it.
    const open = 1.62 * (1 - value[CH.latch]);
    const flip = sign < 0 ? Math.PI : 0;
    batch.setMatrixAt(latch, matrix.compose(at.set(sign * (.5 - .095*SN), railY(.5) + .095*CS, .075),
      spin.setFromEuler(angles.set(0, flip, SLOPE + open, 'YXZ')), scale.setScalar(1)));
    put(bead, sign * GATE + value[CH.counter] * .064, 1.9, lerp(.104, .124, value[CH.shown]));
    // A rewind must conceal the snapshot on its first frame. Even an open,
    // unstamped well would disclose a final Empty result on a pending lane.
    const pending = host.mode === 'evidence' && host.receipt === 'Pending';
    for (let i = 0; i < 3; i++) {
      // Wells read A, B, C from left to right on both wings.
      const a = sign * (i - 1) * WELL, lift = pending ? 0 : value[CH.lids + i];
      const x = sign * (RECEIVER + a*CS), y = railY(RECEIVER) + a*SN;
      put(lids[i], x - sign * .0725*SN, y + .0725*CS, .066, tilt, -2.55 * lift);
      if (i > 1) continue;
      press(stamps[i], pending ? 0 : value[CH.stamps + i], x, y, .0138, tilt, 1);
    }
    const run = runner[port ? 0 : 2];
    run.set(0, 0, 0);
    for (let i = 0; i < 3; i++) {
      const s = value[CH.travel + i], clear = value[CH.clear + i];
      const u = s < 1 ? lerp(.13, DETENT, s) : s < 2 ? lerp(DETENT, MOUTH, s - 1) : lerp(MOUTH, 1.35, s - 2);
      const size = smoothstep(s, .02, .22) * (1 - smoothstep(s, 2.5, 2.95));
      // Lift clear of the detent, arc over the latch, then lower into the
      // pocket. One recorded coordinate drives the reverse stroke as well.
      const lift = smoothstep(clear, 0, .30), swing = smoothstep(clear, .24, .78);
      const seat = smoothstep(clear, .70, 1);
      const x = sign * lerp(u, POCKET[0], swing);
      const y = lerp(railY(u), POCKET[1], swing) + .21 * swing * (1 - swing);
      const z = .075 + .084 * lift - .072 * seat;
      put(reports[i][0], x, y, z, sign * lerp(SLOPE, TILT, swing), 0, size);
      put(reports[i][1], x, y, z + .0355 * size, 0, 0, size);
      if (size > .1 && lift < 1) {
        run.x = u / CS;
        run.y = size * (1 - lift);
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
    const run = runner[4].set(0, 0, 0);
    for (let i = 0; i < 2; i++) {
      press(stamps[i], value[CH.stamps + i], 0, 2.133, .159, 0, .86);
      const s = value[CH.travel + i], clear = value[CH.clear + i];
      const y = s < 1 ? lerp(1.85, 1.922, s) : s < 2 ? lerp(1.922, 2.045, s - 1) : lerp(2.045, 2.13, s - 2);
      const size = small * smoothstep(s, .1, .8) * (1 - smoothstep(s, 2.4, 2.9));
      const lift = smoothstep(clear, 0, .45), swing = smoothstep(clear, .3, 1);
      const x = .163 * swing, z = .205 + .06 * lift * (1 - swing) - .058 * swing;
      put(reports[i][0], x, lerp(y, 1.768, swing), z, Math.PI/2 - 1.0 * swing, 0, size);
      put(reports[i][1], x, lerp(y, 1.768, swing), z + .0355 * size, 0, 0, size);
      if (size > .1 && !clear) run.set(y - 1.868, size * active, 0);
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
  const hold = ({ claim, port, starboard }) => uniforms.hold.value.set(claim, port, starboard);
  return { update, hold, perches: perches(), settled, lens };
}
