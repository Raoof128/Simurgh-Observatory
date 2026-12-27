import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { CONTACT, DONE, glowAt, strokeAt } from './hands.js';

const TAU = Math.PI * 2;
const { sin, cos } = Math;
const TILE = .21;
const PARTS = 14;

const hints = {
  deck: 'Begin rehearsal', approved: 'Inspect the pair', pair: 'Inspect extra cargo',
  extra: 'Open queue', queue: 'Choose an action', comparison: 'Compare results',
  gate: 'Predict delivery', trace: 'Inspect events', proof: 'Check receipts',
  contain: 'Choose response', outcome: 'Review response', solved: 'Handover complete',
};
const timing = ['EARLY', 'MIDDLE', 'LATE'];
const replays = ['trace', 'proof', 'contain', 'outcome', 'solved'];
const cyan = '#8ff6f1';
const amber = '#ffc778';

// A slot stays charged after its report leaves. In the late trial that release
// happened before the first visible event, so the label alone cannot show it.
export function slotState(lane, row) {
  if (!lane || lane.slot === 'Free') return 'free';
  return row === 2 || /released|observed/.test(lane.label) ? 'spent' : 'held';
}

// Everything a desk may say. The lanes already stop at the cursor.
export function readout(id, state, lanes, active) {
  const title = { main: 'MAIN', gate: 'GATE', archive: 'ARCHIVE' }[id];
  if (id === 'main') {
    const solved = state.scene === 'solved';
    return {
      title, tag: 'REHEARSAL', lit: active || solved,
      line: solved || active ? hints[state.scene] : 'Dispatch paused',
      note: solved ? 'B ×1 in your inbox' : '',
    };
  }
  if (!replays.includes(state.scene) || lanes.length < 2) {
    return { title, tag: 'NO RECORD OPEN', lit: active, line: active ? hints[state.scene] : 'Awaiting link', note: '' };
  }
  return {
    title, tag: 'SAVED RECORD', lit: true, note: timing[state.row] + ' TRIAL',
    lanes: lanes.map((lane, side) => ({
      label: (side ? 'RIGHT' : 'LEFT') + '  #' + lane.seq,
      value: id === 'archive'
        ? (lane.receipt === 'A' || lane.receipt === 'B' ? lane.receipt + ' ×1' : lane.receipt.toUpperCase())
        : (lane.slot === 'Free' ? 'FREE' : lane.slot + ' ' + slotState(lane, state.row).toUpperCase()),
    })),
  };
}

// One data tile feeds every glazed and machined part. R is the distance from
// the cloisonné wire, so the wire stays sharp at any magnification. G is the
// distance from a crack in the glaze, B a soft mottle and A a brushed grain.
function makeRelief() {
  const size = 256, half = size / 2;
  const data = new Uint8Array(size * size * 4);
  let seed = 4889;
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const wire = [];
  function curve(...p) {
    const from = wire.at(-1) ?? [0, 0];
    for (let i = 1; i <= 14; i++) {
      const t = i / 14, s = 1 - t;
      wire.push([0, 1].map(k => s ** 3 * from[k] + 3 * s * s * t * p[k] + 3 * s * t * t * p[k + 2] + t ** 3 * p[k + 4]));
    }
  }
  wire.push([0, 0]);
  curve(13, 60, 48, 59, 57, 71);
  wire.push([71, 71], [71, 85]);
  curve(82, 118, 116, 118, 128, 128);
  function toSegment(x, y, [ax, ay], [bx, by]) {
    const dx = bx - ax, dy = by - ay;
    const t = Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
    return Math.hypot(x - ax - t * dx, y - ay - t * dy);
  }
  const petal = (x, y) => Math.min(
    Math.hypot((x - 9.5) / 1.9, y) * 1.25 - 5, Math.hypot(x, (y - 9.5) / 1.9) * 1.25 - 5, Math.hypot(x, y) - 3);
  // The lattice mirrors about both axes, so one quadrant describes the tile.
  const quadrant = new Float32Array((half + 1) ** 2);
  for (let y = 0; y <= half; y++) {
    for (let x = 0; x <= half; x++) {
      let d = Infinity;
      for (let i = 1; i < wire.length; i++) d = Math.min(d, toSegment(x, y, wire[i - 1], wire[i]));
      quadrant[y * (half + 1) + x] = Math.min(d - 1.75, petal(x, y), petal(half - x, half - y));
    }
  }
  const grid = 11;
  const cells = Array.from({ length: grid * grid }, () => [random(), random()]);
  const lattices = [8, 32, 128].map(n => ({ n, value: Float32Array.from({ length: n * n }, random) }));
  function mottle(x, y, { n, value }) {
    const u = x * n / size, v = y * n / size, i = Math.floor(u), j = Math.floor(v);
    const a = u - i, b = v - j, at = (p, q) => value[p % n + (q % n) * n];
    return (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b;
  }
  for (let y = 0; y < size; y++) {
    const streak = random();
    for (let x = 0; x < size; x++) {
      const qx = Math.min(x, size - x), qy = Math.min(y, size - y);
      const u = x * grid / size, v = y * grid / size;
      let first = Infinity, second = Infinity;
      for (let j = Math.floor(v) - 1; j <= Math.floor(v) + 1; j++) {
        for (let i = Math.floor(u) - 1; i <= Math.floor(u) + 1; i++) {
          const [cx, cy] = cells[(i + grid) % grid + ((j + grid) % grid) * grid];
          const d = Math.hypot(i + cx - u, j + cy - v);
          if (d < first) { second = first; first = d; } else if (d < second) second = d;
        }
      }
      const k = 4 * (y * size + x);
      data[k] = 255 * Math.min(1, Math.max(0, (quadrant[qy * (half + 1) + qx] + 4) / 28));
      data[k + 1] = 255 * Math.min(1, (second - first) * 1.6);
      data[k + 2] = 255 * (.5 * mottle(x, y, lattices[0]) + .32 * mottle(x, y, lattices[1]) + .18 * mottle(x, y, lattices[2]));
      data[k + 3] = 255 * (.72 * streak + .28 * random());
    }
  }
  const texture = new THREE.DataTexture(data, size, size);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

// Every finish on a desk shares one draw. Per-vertex data picks the surface:
//   0 satin   1 cloisonné   2 crackled ivory   3 machined metal
//   4 fixed light   5 the station lamp   6 the guide's eye
// Uniform offsets carry the few moving parts, so nothing is uploaded in motion.
function patch(shader) {
  Object.assign(shader.uniforms, this.ware);
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', /* glsl */`#include <common>
      attribute vec4 ware;
      uniform vec3 shift[${PARTS}];
      flat varying vec3 vWare;
      varying vec2 vTile;
      varying vec3 vLook, vSpot;`)
    .replace('#include <begin_vertex>', /* glsl */`#include <begin_vertex>
      transformed += shift[int(ware.w)] * (fract(ware.w) * 2.);
      vWare = ware.xyz;
      vTile = uv;
      vSpot = position;
      vLook = (cameraPosition - (modelMatrix * vec4(transformed, 1.)).xyz) * mat3(modelMatrix);`);
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', /* glsl */`#include <common>
      uniform sampler2D relief;
      uniform vec3 lamp;
      uniform vec4 spill, gaze;
      uniform float halo;
      flat varying vec3 vWare;
      varying vec2 vTile;
      varying vec3 vLook, vSpot;
      float fromWire(vec4 tile) { return (tile.r * 28. - 4.) * ${(TILE / 256).toFixed(6)}; }
      float swell(vec2 at, float kind) {
        vec4 tile = texture2D(relief, at * ${(1 / TILE).toFixed(4)});
        if (kind < 1.5) {
          float d = fromWire(tile);
          return .0011 * smoothstep(.0016, -.0016, d) + .0017 * exp(-max(d, 0.) * 260.) + .00035 * tile.b;
        }
        return .00022 * smoothstep(0., .16, tile.g) + .0004 * tile.b;
      }
      // Four stepped baffles, a ribbed iris and a lit well, each displaced by
      // its own depth so the eye keeps looking inward as the pilot walks past.
      vec3 eye(vec2 at, vec3 look, out float gloss) {
        vec2 slope = look.xy / max(.3, look.z);
        vec2 p = at - slope * .12;
        float r = length(p), aa = fwidth(r) + .004;
        vec3 color = vec3(.0012, .004, .008);
        float open = gaze.z;
        for (int i = 0; i < 4; i++) {
          float f = float(i);
          float d = length(at - slope * (.12 + .055 * f) - gaze.xy * .06 * f);
          float lip = .93 - .085 * f;
          color += vec3(.016, .055, .07) * (1. + f) * smoothstep(aa * 2., 0., abs(d - lip)) * step(d, lip + aa);
        }
        vec2 q = at - slope * .34 - gaze.xy * .34;
        float ring = length(q), angle = atan(q.y, q.x);
        float iris = smoothstep(.62 + aa, .62 - aa, ring) * smoothstep(open - aa, open + aa, ring);
        float rib = .5 + .5 * sin(angle * 48. + 5. * sin(ring * 21.));
        float band = smoothstep(.62, open, ring);
        vec3 teal = mix(vec3(.003, .075, .115), vec3(.02, .62, .66), band * band);
        color = mix(color, teal * (.42 + .58 * rib * (1. - .4 * band)) * gaze.w, iris);
        color += vec3(.03, .42, .48) * gaze.w * smoothstep(aa * 2., 0., abs(ring - .64));
        vec2 s = at - slope * .5 - gaze.xy * .5;
        float well = length(s);
        color += vec3(.25, 1.7, 1.9) * gaze.w * smoothstep(aa * 2.5, 0., abs(well - open * .82)) * .8;
        color += vec3(.5, 2.7, 2.9) * gaze.w * exp(-well * well / (open * open * .115));
        gloss = smoothstep(1., .9, length(at));
        // Window and lamp caught on the outer lens.
        vec2 g = (at + slope * .22 - vec2(-.38, .42)) * mat2(.8, .6, -.6, .8);
        color += vec3(.55, .75, .9) * smoothstep(.21, .16, length(g * vec2(.75, 1.7)));
        color += vec3(1., .62, .3) * .55 * smoothstep(.075, .05, length(at + slope * .22 - vec2(.44, -.46)));
        return color;
      }`)
    .replace('#include <roughnessmap_fragment>', /* glsl */`
      vec4 tile = texture2D(relief, vTile * ${(1 / TILE).toFixed(4)});
      float kind = vWare.z, foot = max(1e-5, .7 * length(fwidth(vTile)));
      float roughnessFactor = vWare.x, finishMetal = vWare.y, relieve = 0.;
      vec3 shine = vec3(0.);
      if (kind > 5.5) {
        float gloss;
        shine = eye(vTile, normalize(vLook), gloss);
        diffuseColor.rgb = vec3(.004);
        roughnessFactor = mix(.4, .07, gloss);
      } else if (kind > 4.5) {
        shine = lamp * (.72 + .28 * diffuseColor.g);
        diffuseColor.rgb = vec3(.1);
      } else if (kind > 3.5) {
        shine = diffuseColor.rgb;
        diffuseColor.rgb = vec3(.1);
      } else if (kind > 2.5) {
        float streak = tile.a - .5, wear = tile.b - .5;
        roughnessFactor = clamp(roughnessFactor + streak * .16 + wear * .22, .08, 1.);
        diffuseColor.rgb *= 1. + .5 * wear;
      } else if (kind > 1.5) {
        float crack = smoothstep(.09 + foot * 60., .0, tile.g) * smoothstep(.0045, .0006, foot);
        diffuseColor.rgb *= mix(vec3(1.), vec3(.55, .43, .31), crack * .55) * (.88 + .24 * tile.b);
        roughnessFactor += .3 * crack;
        relieve = smoothstep(.0028, .0004, foot);
      } else if (kind > .5) {
        float d = fromWire(tile);
        float wire = clamp(.5 - d / foot, 0., 1.);
        float pool = smoothstep(.0, .021, d);
        float crack = smoothstep(.07 + foot * 60., .0, tile.g) * smoothstep(.0022, .0004, foot);
        vec3 glaze = diffuseColor.rgb * mix(.3, 1.2, pool) * (.68 + .64 * tile.b);
        glaze = glaze * (1. - .45 * crack) + vec3(.0, .004, .016) * pool;
        diffuseColor.rgb = mix(glaze, vec3(.98, .56, .2), wire);
        roughnessFactor = mix(roughnessFactor + .1 * crack, .27, wire);
        finishMetal = wire;
        relieve = smoothstep(.0028, .0005, foot);
      }
      // Light leaves the ring at its own radius, so the key face stays readable.
      float away = (distance(vSpot, spill.xyz) - halo) / (halo * .8);
      if (kind > .5 && kind < 3.5) {
        shine += diffuseColor.rgb * max(lamp, 0.) * spill.w * exp(-away * away) * (away < 0. ? .3 : 1.);
      }`)
    .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = finishMetal;')
    .replace('#include <normal_fragment_maps>', /* glsl */`
      if (relieve > .01) {
        vec2 sx = dFdx(vTile), sy = dFdy(vTile);
        float rise = swell(vTile, kind);
        vec2 slope = vec2(swell(vTile + sx, kind), swell(vTile + sy, kind)) - rise;
        vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition);
        vec3 rx = cross(py, normal), ry = cross(normal, px);
        float det = dot(px, rx) * faceDirection;
        normal = normalize(max(abs(det), 1e-12) * normal - sign(det) * relieve * (slope.x * rx + slope.y * ry));
      }`)
    .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += shine;')
    // The bay's soft environment is dim for polished metal. A narrow horizon
    // and a warm sill give rolled edges the light and dark bands they need.
    .replace('#include <lights_fragment_end>', /* glsl */`
      if (metalnessFactor > .3) {
        vec3 bounce = inverseTransformDirection(reflect(-geometryViewDir, normal), viewMatrix);
        float soft = .06 + material.roughness * .5;
        float sill = smoothstep(-soft, soft, bounce.y + .1) * smoothstep(.42 + soft, .42 - soft, bounce.y);
        float key = smoothstep(.78 - soft, .78 + soft, dot(bounce, vec3(-.42, .62, .66)));
        radiance = radiance * .85 + vec3(1., .76, .5) * (sill * (.1 + .34 * smoothstep(.3, -1., bounce.x)) + key * .85);
      }
      #include <lights_fragment_end>`);
}

let shared;
export function createWare() {
  const relief = shared ??= makeRelief();
  const material = new THREE.MeshStandardMaterial({ vertexColors: true });
  material.relief = relief;
  material.ware = {
    relief: { value: relief },
    lamp: { value: new THREE.Vector3() },
    spill: { value: new THREE.Vector4() },
    halo: { value: 1 },
    gaze: { value: new THREE.Vector4(0, 0, .3, 1) },
    shift: { value: Array.from({ length: PARTS }, () => new THREE.Vector3()) },
  };
  material.onBeforeCompile = patch;
  return material;
}

// Finish = tint, roughness, metalness and surface kind. Lights may exceed one.
export const finish = (hex, roughness, metalness = 0, kind = 0, strength = 1) =>
  ({ tint: new THREE.Color(hex).multiplyScalar(strength), roughness, metalness, kind });

// Attributes shared by every ware mesh. UVs are metres on the surface; parts
// without their own mapping take a projection along their dominant axis.
export function dress(geometry, { tint, roughness, metalness, kind }, part = 0, weight = null) {
  const { position, normal } = geometry.attributes;
  const count = position.count;
  const color = new Float32Array(count * 3), ware = new Float32Array(count * 4);
  if (!geometry.userData.mapped) {
    const uv = new Float32Array(count * 2);
    for (let i = 0; i < count; i++) {
      const x = Math.abs(normal.getX(i)), y = Math.abs(normal.getY(i)), z = Math.abs(normal.getZ(i));
      uv[2 * i] = x > y && x > z ? position.getZ(i) : position.getX(i);
      uv[2 * i + 1] = y >= x && y > z ? position.getZ(i) : position.getY(i);
    }
    geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  }
  for (let i = 0; i < count; i++) {
    tint.toArray(color, 3 * i);
    ware.set([roughness, metalness, kind, part + .5 * (weight ? weight(position.getZ(i)) : 1)], 4 * i);
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(color, 3));
  geometry.setAttribute('ware', new THREE.BufferAttribute(ware, 4));
  if (!geometry.index) geometry.setIndex(Array.from({ length: count }, (_, i) => i));
  geometry.morphAttributes = {};
  return geometry;
}

// Turn a [radius, height] profile about +Z. Rows run from the outer foot to
// the crown; reverse them for the inside of a bore.
export function turned(profile, segments = 36, repeats = 0) {
  const geometry = new THREE.LatheGeometry(profile.map(([r, h]) => new THREE.Vector2(r, h)), segments);
  const { uv } = geometry.attributes;
  const girth = TAU * Math.max(...profile.map(([r]) => r));
  let length = 0;
  const along = profile.map(([r, h], i) => i ? length += Math.hypot(r - profile[i - 1][0], h - profile[i - 1][1]) : 0);
  // A band can carry a whole number of wire repeats, centred between nodes.
  const scale = repeats ? repeats * TILE / girth : 1;
  const start = repeats ? TILE / 4 - length * scale / 2 : 0;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * girth * scale, start + along[i % profile.length] * scale);
  geometry.userData.mapped = true;
  return geometry.rotateX(Math.PI / 2);
}

const arc = (x, z, r, from, to, steps) => Array.from({ length: steps + 1 }, (_, i) => {
  const a = from + (to - from) * i / steps;
  return [x + r * cos(a), z + r * sin(a)];
});

// Closed, counter-clockwise outline with mitred normals.
function outlined(shape, segments) {
  const points = shape.getPoints(segments);
  const clean = points.filter((p, i) => p.distanceTo(points[(i + 1) % points.length]) > 1e-5);
  if (THREE.ShapeUtils.area(clean) < 0) clean.reverse();
  return clean.map((p, i) => {
    const before = clean[(i || clean.length) - 1], after = clean[(i + 1) % clean.length];
    const a = p.clone().sub(before).normalize(), b = after.clone().sub(p).normalize();
    const nx = a.y + b.y, ny = -a.x - b.x, scale = 2 / (nx * nx + ny * ny);
    return { x: p.x, y: p.y, nx: nx * scale, ny: ny * scale };
  });
}
function plaque(width, height, r) {
  const shape = new THREE.Shape(), w = width / 2, h = height / 2;
  shape.moveTo(r - w, -h).lineTo(w - r, -h).quadraticCurveTo(w, -h, w, r - h)
    .lineTo(w, h - r).quadraticCurveTo(w, h, w - r, h)
    .lineTo(r - w, h).quadraticCurveTo(-w, h, -w, h - r)
    .lineTo(-w, r - h).quadraticCurveTo(-w, -h, r - w, -h);
  return outlined(shape, 4);
}
const inset = (outline, offset) => outline.map(p => new THREE.Vector2(p.x + p.nx * offset, p.y + p.ny * offset));

// Sweep a [offset, height] profile around an outline. The UVs unfold outwards
// from the face, so the cloisonné carries on over an edge without a break.
function loft(outline, profile, place) {
  const vertices = [], uv = [], indices = [], columns = outline.length;
  let s = profile[0][0];
  profile.forEach(([offset, z], j) => {
    if (j) s += Math.hypot(offset - profile[j - 1][0], z - profile[j - 1][1]);
    outline.forEach((p, i) => {
      const at = [p.x + p.nx * offset, p.y + p.ny * offset, z];
      place?.(at, j);
      vertices.push(...at);
      uv.push(p.x + p.nx * s, p.y + p.ny * s);
      if (!j) return;
      const c = j * columns + i, d = j * columns + (i + 1) % columns;
      indices.push(c - columns, c, d - columns, c, d, d - columns);
    });
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  geometry.userData.mapped = true;
  return geometry;
}
// A chamfered block with no back, for parts that sit against a panel.
function brick(w, h, d, r) {
  const x = w / 2, y = h / 2, corner = [[r - x, -y], [x - r, -y], [x, r - y], [x, y - r], [x - r, y], [r - x, y], [-x, y - r], [-x, r - y]];
  const outline = outlined(new THREE.Shape(corner.map(([u, v]) => new THREE.Vector2(u, v))), 1);
  const front = fill(inset(outline, -r), d / 2), rim = loft(outline, [[-r, d / 2], [-r * .25, d / 2 - r * .25], [0, d / 2 - r], [0, -d / 2]]);
  const geometry = mergeGeometries([front, rim]);
  geometry.userData.mapped = true;
  return geometry;
}
function fill(points, z = 0, holes = []) {
  const shape = new THREE.Shape(points);
  shape.holes = holes.map(hole => new THREE.Path(hole));
  const geometry = new THREE.ShapeGeometry(shape, 1).translate(0, 0, z);
  geometry.userData.mapped = true;
  return geometry;
}
const circle = (x, y, r, n = 40) => Array.from({ length: n }, (_, i) =>
  new THREE.Vector2(x + r * cos(i / n * TAU), y + r * sin(i / n * TAU)));

// Letters A and B, drawn once and used for counters and receipts.
function glyph(letter, height, raised = true) {
  const shape = new THREE.Shape(), s = height, path = points => points.map(([x, y]) => new THREE.Vector2(x * s, y * s));
  if (letter === 'A') {
    shape.setFromPoints(path([[-.42, -.5], [-.24, -.5], [-.17, -.27], [.17, -.27], [.24, -.5], [.42, -.5], [.11, .5], [-.11, .5]]));
    shape.holes.push(new THREE.Path(path([[-.125, -.12], [0, .3], [.125, -.12]])));
  } else {
    shape.moveTo(-.34 * s, -.5 * s).lineTo(.06 * s, -.5 * s).bezierCurveTo(.44 * s, -.5 * s, .44 * s, -.02 * s, .15 * s, .02 * s)
      .bezierCurveTo(.38 * s, .08 * s, .36 * s, .5 * s, .04 * s, .5 * s).lineTo(-.34 * s, .5 * s).closePath();
    for (const [low, high] of [[-.35, -.07], [.1, .35]]) {
      const hole = new THREE.Path(), mid = (low + high) / 2;
      hole.moveTo(-.16 * s, low * s).lineTo(-.16 * s, high * s).lineTo(.02 * s, high * s)
        .quadraticCurveTo(.17 * s, high * s, .17 * s, mid * s).quadraticCurveTo(.17 * s, low * s, .02 * s, low * s);
      shape.holes.push(hole);
    }
  }
  return new THREE.ExtrudeGeometry(shape, {
    depth: height * .04, curveSegments: 4, bevelEnabled: raised, bevelSegments: 1, bevelSize: height * .018, bevelThickness: height * .03,
  });
}

function makeDisplay(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = Math.round(1200 * height / width);
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Terminal displays require Canvas 2D.');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  const material = new THREE.MeshBasicMaterial({ map: texture, toneMapped: false });
  material.color.setScalar(.88);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), material);
  const w = canvas.width, h = canvas.height, edge = 46;
  const field = ctx.createLinearGradient(0, 0, 0, h);
  field.addColorStop(0, '#0c2a3e');
  field.addColorStop(.3, '#05182b');
  field.addColorStop(1, '#020d1a');

  // Shrink a long phrase instead of squeezing its letters.
  function print(value, x, y, size, color, room, align = 'left') {
    const fit = Math.min(size, room / (.603 * value.length));
    ctx.fillStyle = color;
    ctx.font = 'bold ' + fit.toFixed(1) + 'px Menlo, Consolas, monospace';
    ctx.textAlign = align;
    ctx.fillText(value, x, y);
    return .603 * value.length * fit;
  }
  // Saved evidence carries a solid seal, a rehearsal only an open outline.
  function tag(value, x, y, size, saved, accent) {
    const long = .603 * value.length * size + size * .9;
    ctx.beginPath();
    ctx.roundRect(x - long, y, long, size * 1.5, size * .22);
    if (saved) {
      ctx.fillStyle = accent;
      ctx.fill();
    } else {
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    print(value, x - long / 2, y + size * 1.1, size, saved ? '#04121f' : accent, long, 'center');
  }

  function paint({ title, tag: mark, line, note, lanes, lit }, main) {
    const accent = lit ? amber : cyan;
    ctx.fillStyle = field;
    ctx.fillRect(0, 0, w, h);
    if (main) {
      print(title, edge, h * .45, 74, '#f4fbff', 300);
      tag(mark, edge + 292, h * .58, 45, false, accent);
      ctx.fillStyle = '#4c7486';
      ctx.fillRect(376, h * .16, 3, h * .68);
      print(line, 416, h * (note ? .47 : .61), 86, accent, w - 416 - edge);
      if (note) print(note, 416, h * .82, 56, '#f4fbff', w - 416 - edge);
      texture.needsUpdate = true;
      return;
    }
    print(title, edge, 108, 92, '#f4fbff', 520);
    tag(mark, w - edge, 44, 46, Boolean(lanes), accent);
    ctx.fillStyle = '#4c7486';
    ctx.fillRect(edge, 146, w - 2 * edge, 3);
    if (lanes) {
      lanes.forEach(({ label, value }, i) => {
        const x = edge + i * (w / 2 - 16);
        print(label, x, 215, 54, cyan, 500);
        print(value, x, 324, 104, '#ffffff', 500);
      });
      ctx.fillStyle = '#35586a';
      ctx.fillRect(w / 2 - 6, 176, 3, 160);
      print(note, w / 2 - 4, h - 26, 44, accent, 700, 'center');
    } else {
      print(line, edge, 262, 92, accent, w - 2 * edge);
      for (let i = 0; i < 37; i++) {
        ctx.fillStyle = i % 6 ? '#2f5361' : accent;
        ctx.fillRect(edge + 30 * i, 346, 15, 9);
      }
    }
    texture.needsUpdate = true;
  }
  return { mesh, paint };
}

export function createTerminals(scene) {
  const gold = finish(0xe3a041, .25, 1, 3), polished = finish(0xf8c46c, .17, 1, 3);
  const bronze = finish(0x92522a, .34, 1, 3), steel = finish(0x35414f, .4, .85, 3);
  const clasp = finish(0x8494a4, .3, .8, 3);
  const ink = finish(0x060b12, .42), rubber = finish(0x0a0d12, .72), navy = finish(0x0e2144, .3);
  const lapis = finish(0x081e58, .11, 0, 1), ivory = finish(0xecd6b0, .2, 0, 2);
  const dial = finish(0x24140a, .5, .55, 3), leaf = finish(0xffc661, .24, .72, 3), paper = finish(0xe9dcc2, .7);
  const warm = finish(0xffab46, .5, 0, 4, 1.5), ice = finish(0x9df4ff, .5, 0, 4, 1.7);
  const lamp = finish(0xffffff, .5, 0, 5);
  const anchors = {};
  const RAKE = -.54;

  function desk(id, x, z) {
    const main = id === 'main';
    const material = createWare();
    const { shift, spill, halo, lamp: glow } = material.ware;
    const group = new THREE.Group();
    group.name = 'Console • ' + id;
    group.position.set(x, 0, z);
    const pieces = [];
    const base = new THREE.Matrix4();
    const face = new THREE.Matrix4().makeRotationX(RAKE).setPosition(0, 1.016, main ? 0 : .058);
    const move = new THREE.Matrix4();
    function add(frame, geometry, mat, px = 0, py = 0, pz = 0, part = 0, weight = null) {
      dress(geometry, mat, part, weight);
      pieces.push(geometry.applyMatrix4(move.makeTranslation(px, py, pz).premultiply(frame)));
    }
    const box = (frame, mat, px, py, pz, w, h, d, r = 0) =>
      add(frame, r ? new RoundedBoxGeometry(w, h, d, 1, r) : new THREE.BoxGeometry(w, h, d), mat, px, py, pz);
    const block = (frame, mat, px, py, pz, w, h, d, r) => add(frame, brick(w, h, d, r), mat, px, py, pz);
    const turn = (frame, mat, profile, px, py, pz, segments, repeats) =>
      add(frame, turned(profile, segments, repeats), mat, px, py, pz);
    function screw(frame, px, py, pz, r) {
      turn(frame, gold, [[r, 0], [r, r * .25], [r * .72, r * .55], [0, r * .62]], px, py, pz, 14);
      block(frame, ink, px, py, pz + r * .56, r * 1.25, r * .2, r * .2, r * .05);
    }

    function pedestal() {
      box(base, ink, 0, .029, 0, 1.66, .058, .546, .02);
      box(base, gold, 0, .07, 0, 1.612, .03, .52, .013);
      box(base, warm, 0, .09, 0, 1.56, .009, .5);
      box(base, steel, 0, .128, 0, 1.58, .066, .505, .022);
      box(base, navy, 0, .44, -.042, 1.344, .607, .372, .04);
      box(base, ink, 0, .421, .144, .997, .398, .034, .012);
      for (let i = 0; i < 7; i++) block(base, steel, 0, .256 + i * .054, .164, .96, .022, .026, .008);
      for (const side of [-1, 1]) {
        const px = side * .624;
        // A half-round enamel pier between turned gold collars.
        const pier = plaque(.235, .444, .09);
        const upright = new THREE.Matrix4().makeRotationX(-Math.PI / 2).setPosition(px, .165, -.01);
        add(upright, loft(pier, [[0, .5], [0, 0]]), lapis);
        for (const y of [.03, .485]) {
          add(upright, loft(pier, arc(0, y, .015, Math.PI / 2, -Math.PI / 2, 5)), gold);
        }
        block(base, ink, px, .42, .211, .07, .4, .014, .006);
        block(base, warm, px, .42, .218, .018, .32, .006, .002);
        for (const y of [.248, .592]) block(base, gold, px, y, .217, .052, .018, .014, .006);
      }
      box(base, ink, 0, .668, -.008, 1.69, .05, .452, .018);
      box(base, gold, 0, .7, -.008, 1.75, .034, .482, .015);
      box(base, steel, 0, .737, -.023, 1.758, .05, .478, .02);
    }

    // The casting: glazed panel, dark reveal, rolled gold rim, then the glaze
    // again down the flank to the vertical back plane inside the footprint.
    function casting(outline, holes) {
      const slope = sin(RAKE), rise = cos(RAKE), depth = main ? .265 : .323;
      const back = at => {
        const dz = -depth - at[1] * slope;
        at[2] = rise * dz;
        at[1] += slope * dz;
      };
      add(face, fill(inset(outline, -.058), .02, holes), lapis);
      add(face, loft(outline, [[-.058, .02], [-.052, .0192], [-.048, .016], [-.046, .004]]), lapis);
      add(face, loft(outline, [[-.046, .006], [-.034, .006]]), ink);
      add(face, loft(outline, arc(-.04, .008, .006, Math.PI, 0, 4)), polished);
      add(face, loft(outline, arc(-.008, .004, .027, Math.PI, -Math.PI / 2, main ? 10 : 8)), gold);
      add(face, loft(outline, [[-.01, -.021], [-.01, -.05], [-.01, -.3]], (at, j) => { if (j === 2) back(at); }), lapis);
      const rear = fill(inset(outline, -.01).reverse());
      const { position } = rear.attributes, at = [0, 0, 0];
      for (let i = 0; i < position.count; i++) {
        at[0] = position.getX(i);
        at[1] = position.getY(i);
        back(at);
        position.setXYZ(i, ...at);
      }
      rear.index.array.reverse();
      rear.computeVertexNormals();
      add(face, rear, steel);
    }

    // A gold frame steps down past a rubber gasket to the glass.
    function screen(width, height, y) {
      const outline = plaque(width + .034, height + .034, .02);
      add(face, loft(outline, [[-.017, .0065], [-.0155, .0125], [-.012, .0145], [-.0075, .0125]]), rubber, 0, y);
      add(face, loft(outline, [[-.0075, .0125], [-.004, .027], [.001, .0315], [.009, .0315], [.0145, .027], [.017, .018]]), gold, 0, y);
      add(face, fill(inset(outline, 0), .005), ink, 0, y);
      const display = makeDisplay(width, height);
      display.mesh.applyMatrix4(move.makeTranslation(0, y, .0075).premultiply(face));
      group.add(display.mesh);
      return { ...display, hole: inset(outline, .008).map(p => p.setY(p.y + y)) };
    }

    // The key rides in a dark bore. A lit gasket and a coil sit under the gap.
    function starKey(frame, px, py, pz, k) {
      const scaled = profile => profile.map(([r, h]) => [r * k, h * k]);
      const at = (mat, profile, segments = main ? 44 : 28) => turn(frame, mat, scaled(profile), px, py, pz, segments);
      at(ink, [[.163, .012], [.162, .019], [.156, .021], [.151, .018]]);
      at(gold, [[.153, .012], [.152, .024], [.148, .032], [.142, .036], [.136, .036], [.131, .032], [.1285, .024], [.128, .006]]);
      at(ink, [[.128, .006], [.127, -.026], [.09, -.026]]);
      at(lamp, [[.1235, -.012], [.122, .002], [.117, .007], [.1105, .007], [.1065, .002], [.105, -.012]]);
      const coil = new THREE.Curve();
      const turns = 3;
      coil.getPoint = (t, target = new THREE.Vector3()) =>
        target.set(.1015 * k * cos(t * turns * TAU), .1015 * k * sin(t * turns * TAU), k * (-.008 + .034 * t));
      add(frame, new THREE.TubeGeometry(coil, main ? 54 : 36, .0021 * k, 4), polished, px, py, pz, 2,
        height => THREE.MathUtils.clamp((height / k + .008) / .034, 0, 1));
      const cap = (mat, profile, segments = main ? 44 : 28) => add(frame, turned(scaled(profile), segments), mat, px, py, pz, 1);
      cap(ink, [[.092, -.016], [.092, .026], [.0985, .029]]);
      cap(gold, [[.0985, .029], [.0985, .038], [.0965, .0435], [.092, .0455], [.0885, .0445], [.0865, .0395]]);
      cap(dial, [[.0865, .0395], [.05, .0368], [0, .0365]]);
      const vertices = [], rim = i => {
        const a = i * TAU / 16, r = i % 2 ? .029 : i % 4 ? .058 : .081;
        return [r * k * sin(a), r * k * cos(a), .0385 * k];
      };
      for (let i = 0; i < 16; i++) vertices.push(0, 0, .0615 * k, ...rim(i + 1), ...rim(i));
      const star = new THREE.BufferGeometry();
      star.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
      star.computeVertexNormals();
      add(frame, star, leaf, px, py, pz, 1);
      cap(gold, [[.0115, .054], [.0112, .0598], [.0095, .061], [0, .061]], 20);

      const normal = new THREE.Vector3(0, 0, 1).transformDirection(frame);
      const point = new THREE.Vector3(px, py, pz + .061 * k).applyMatrix4(frame).add(group.position);
      anchors[id] = { point, normal, travel: .0135 * k };
      spill.value.set(point.x - x, point.y, point.z - z, 0);
      halo.value = .125 * k;
      return circle(px, py, .1535 * k, 48);
    }

    function handrail() {
      const axle = new THREE.Matrix4().makeRotationY(Math.PI / 2).setPosition(0, .243, .108).premultiply(face);
      add(axle, turned([[.049, -.262], [.049, .262]], 32), ivory);
      for (const side of [-1, 1]) {
        const clamp = new THREE.Matrix4().makeRotationY(side * Math.PI / 2).setPosition(side * .3, .243, .108).premultiply(face);
        add(clamp, turned([[.05, -.05], [.058, -.049], [.0635, -.044], [.065, -.036], [.063, -.03], [.058, -.027],
          [.058, -.023], [.066, -.02], [.069, -.012], [.069, .002], [.066, .01], [.06, .013], [.06, .018],
          [.0665, .021], [.0675, .03], [.063, .044], [.052, .056], [.034, .064], [.0, .066]], 28), gold);
        block(face, gold, side * .3, .238, .052, .082, .118, .088, .02);
        block(face, ink, side * .3, .23, .021, .108, .15, .018, .008);
        screw(face, side * .3, .196, .096, .0125);
        for (const [u, v] of [[.734, -.161], [.688, -.29], [.548, .087]]) screw(face, u * side, v, .02, .019);
      }
    }

    function perch() {
      const post = new THREE.Matrix4().makeRotationX(-Math.PI / 2).setPosition(.69, 0, -.1);
      turn(post, steel, [[.112, .74], [.1, .9], [.076, 1.05], [.07, 1.2]], 0, 0, 0, 32);
      turn(post, gold, [[.07, 1.19], [.08, 1.2], [.082, 1.212], [.076, 1.222]], 0, 0, 0, 32);
      turn(post, bronze, [[.074, 1.22], [.084, 1.25], [.112, 1.285], [.146, 1.312], [.15, 1.322]], 0, 0, 0, 32);
      turn(post, warm, [[.148, 1.322], [.148, 1.334]], 0, 0, 0, 32);
      turn(post, gold, [[.152, 1.332], [.166, 1.34], [.169, 1.35], [.166, 1.36], [.158, 1.366]], 0, 0, 0, 32);
      turn(post, steel, [[.158, 1.364], [.16, 1.38], [0, 1.38]], 0, 0, 0, 32);
    }

    // One seat per wing. The counter stands in closed jaws while the slot is
    // held, and drops to the lower sill once spent. A shutter then bars the
    // seat, because a spent slot is empty of cargo without being free.
    const home = new THREE.Vector3(0, .45, -.05);
    const seats = [];
    function portal(side, first) {
      const px = side * .236, py = 1.402, pz = -.13;
      const front = (mat, profile, repeats) => turn(base, mat, profile, px, py, pz, 40, repeats);
      front(bronze, [[0, -.06], [.17, -.06], [.177, -.054], [.178, -.046]]);
      front(lapis, [[.174, -.048], [.174, .02]], 7);
      front(gold, [[.173, .016], [.182, .019], [.187, .027], [.187, .036], [.181, .044], [.171, .047], [.162, .043], [.158, .034]]);
      front(lapis, [[.16, .034], [.143, .037], [.126, .034]], 14);
      front(gold, [[.128, .033], [.125, .039], [.12, .039], [.1165, .033], [.116, .008]]);
      front(ink, [[.116, .01], [.116, -.032], [.1, -.034], [.098, -.03], [.08, -.03], [.078, -.034], [0, -.034]]);
      for (let i = 0; i < 8; i++) {
        const a = (i + .5) * TAU / 8;
        turn(base, polished, [[.0065, 0], [.006, .004], [0, .006]], px + .143 * cos(a), py + .143 * sin(a), pz + .036, 8);
      }
      const seat = .036, tray = -.06;
      turn(base, bronze, [[.057, -.03], [.057, -.02], [.054, -.018], [.05, -.02], [.05, -.03]], px, py + seat, pz, 32);
      const spark = new THREE.Shape(Array.from({ length: 16 }, (_, i) => {
        const r = i % 2 ? .021 : .045;
        return new THREE.Vector2(r * sin(i * TAU / 16), r * cos(i * TAU / 16));
      }));
      add(base, new THREE.ShapeGeometry(spark), ice, px, py + seat, pz - .027);
      const sill = new THREE.Shape();
      const low = Math.asin(.086 / .116);
      sill.absarc(0, 0, .116, Math.PI + low, TAU - low);
      sill.closePath();
      add(base, new THREE.ExtrudeGeometry(sill, { depth: .012, bevelEnabled: false, curveSegments: 14 }), gold, px, py, pz - .002);

      function jaw(way, part) {
        const shape = new THREE.Shape(), a = Math.PI / 2 - way * Math.PI / 2, open = .82;
        shape.absarc(0, 0, .074, a - open, a + open);
        shape.absarc(0, 0, .0515, a + open, a - open, true);
        const plate = new THREE.ExtrudeGeometry(shape, {
          depth: .01, curveSegments: 10, bevelSize: .0015, bevelThickness: .0025, bevelSegments: 1,
        });
        add(base, plate, clasp, px, py + seat, pz - .02, part);
      }
      jaw(-1, first);
      jaw(1, first + 1);
      const hidden = part => (geometry, mat, dx = 0, dy = 0, dz = 0) =>
        add(base, geometry, mat, home.x + dx, home.y + dy, home.z + dz, part);
      const shutter = hidden(first + 2);
      shutter(turned([[.051, 0], [.051, .008], [.048, .011], [0, .011]], 32), steel);
      for (const dy of [-.024, 0, .024]) {
        shutter(brick(2 * Math.sqrt(.045 ** 2 - dy * dy), .013, .008, .003), gold, 0, dy, .013);
      }
      ['A', 'B'].forEach((letter, i) => {
        const counter = hidden(first + 3 + i);
        const edge = Array.from({ length: 42 }, (_, k) => {
          const a = k * TAU / 42, r = k % 3 ? .0465 : .0445;
          return { x: r * cos(a), y: r * sin(a), nx: cos(a), ny: sin(a) };
        });
        counter(loft(edge, [[-.002, .013], [0, .011], [0, 0]]), gold);
        counter(turned([[.0448, .0128], [.042, .0145], [.038, .0145], [.0365, .0125], [.036, .009]], 36), polished);
        counter(turned([[.036, .009], [0, .009]], 36), finish(0x4a2a17, .5, .8, 3));
        counter(glyph(letter, .043), polished, 0, 0, .0105);
      });
      seats.push({
        // Offsets from the hidden store to the seat and to the sill.
        held: new THREE.Vector3(px, py + seat, pz - .016).sub(home),
        spent: new THREE.Vector3(px, py + tray, pz - .019).sub(home),
        barred: new THREE.Vector3(px, py + seat, pz - .024).sub(home), first,
      });
    }

    // Hooded inbox with a raked tray. A louvred door stays shut until the
    // record reaches its final event, so an early glance cannot give it away.
    function inbox(side, first) {
      const px = side * .269, width = .364;
      const hood = new THREE.Shape();
      hood.moveTo(.03, 1.175).lineTo(.03, 1.36).quadraticCurveTo(.03, 1.43, .1, 1.43)
        .bezierCurveTo(.18, 1.43, .235, 1.385, .235, 1.3).lineTo(.235, 1.175).closePath();
      const profile = outlined(hood, 8);
      // The outline lives in the (-z, y) plane. Extrude it along x.
      const flank = new THREE.Matrix4().makeRotationY(Math.PI / 2).setPosition(px, 0, 0);
      add(flank, loft(profile, [[0, width / 2], [0, -width / 2]]), lapis);
      for (const end of [-1, 1]) {
        const cap = new THREE.Matrix4().makeRotationY(end * Math.PI / 2).setPosition(px + end * width / 2, 0, 0);
        const outline = end > 0 ? profile : outlined(new THREE.Shape(profile.map(p => new THREE.Vector2(-p.x, p.y))), 1);
        add(cap, fill(inset(outline, -.012), .004), lapis);
        add(cap, loft(outline, arc(-.004, 0, .011, Math.PI, 0, 6)), gold);
      }
      const mouth = plaque(.336, .148, .02);
      const frame = new THREE.Matrix4().makeTranslation(px, 1.292, -.03);
      add(frame, loft(mouth, [[-.012, .001], [-.008, .009], [0, .012], [.007, .008], [.01, -.002]]), gold);
      add(frame, fill(inset(mouth, -.008), .002), ink);

      const rake = new THREE.Matrix4().makeRotationX(-.72).setPosition(px, 1.247, .012);
      box(rake, steel, 0, 0, -.006, .33, .17, .012, .004);
      for (const end of [-1, 1]) box(rake, gold, end * .167, -.004, .005, .012, .172, .034, .005);
      block(rake, gold, 0, -.086, .008, .346, .018, .036, .008);
      for (const end of [-1, 1]) block(rake, bronze, end * .11, .005, .0015, .012, .13, .005, .002);

      const hidden = (part, geometry, mat, matrix) => {
        geometry.applyMatrix4(matrix ?? new THREE.Matrix4());
        add(base, geometry, mat, home.x, home.y, home.z, part);
      };
      const stand = new THREE.Matrix4().makeRotationX(-.72);
      for (let i = 0; i < 6; i++) {
        hidden(first, brick(.318, .02, .008, .003), i % 5 ? steel : gold,
          new THREE.Matrix4().makeRotationX(.3).setPosition(0, .056 - i * .0225, 0));
      }
      ['A', 'B'].forEach((letter, i) => {
        const sheet = new THREE.PlaneGeometry(.25, .2, 1, 10);
        const { position } = sheet.attributes;
        for (let k = 0; k < position.count; k++) {
          const v = position.getY(k) / .1;
          position.setZ(k, .006 + .012 * Math.max(0, v) ** 2);
        }
        sheet.computeVertexNormals();
        const reverse = sheet.clone();
        reverse.index.array.reverse();
        reverse.computeVertexNormals();
        hidden(first + 1 + i, sheet, paper, stand);
        hidden(first + 1 + i, reverse, paper, stand);
        const print = (geometry, u, v, mat = navy) => hidden(first + 1 + i, geometry.translate(u, v, .007), mat, stand);
        print(glyph(letter, .1, false), -.058, -.018);
        for (const [u, v, w] of [[.052, .012, .092], [.052, -.012, .092], [.036, -.036, .06]]) {
          print(new THREE.BoxGeometry(w, .008, .002), u, v);
        }
        print(turned([[.017, 0], [.017, .003], [0, .004]], 16), .082, -.052, gold);
      });
      seats.push({
        door: new THREE.Vector3(px, 1.292, -.022).sub(home),
        paper: new THREE.Vector3(px, 1.258, .016).sub(home), first,
      });
    }

    // Instruments either side of the glass: guarded throws at the gate,
    // labelled drawers at the archive.
    function flanks() {
      for (const side of [-1, 1]) {
        const px = side * .668;
        add(face, loft(plaque(.236, .3, .02), arc(0, .02, .007, Math.PI, 0, 5)), gold, px, -.045);
        if (id === 'gate') {
          for (const k of [-1, 1]) {
            const u = px + k * .052;
            block(face, ink, u, .002, .024, .07, .16, .02, .009);
            turn(face, bronze, [[.024, .03], [.023, .044], [.017, .05], [0, .05]], u, -.012, 0, 20);
            block(face, polished, u, .016, .064, .017, .082, .02, .007);
          }
          for (let i = 0; i < 5; i++) {
            turn(face, i === 2 ? gold : steel, [[.0135, .018], [.013, .028], [0, .03]], px + (i - 2) * .041, -.138, 0, 12);
          }
        } else {
          for (let row = 0; row < 3; row++) {
            for (const k of [-1, 1]) {
              const u = px + k * .053, v = .048 - row * .092;
              block(face, ivory, u, v, .024, .094, .08, .022, .006);
              block(face, gold, u, v - .014, .042, .036, .012, .018, .005);
              block(face, ink, u, v + .018, .0355, .05, .015, .002, .001);
            }
          }
        }
        for (const v of [-.222, .148]) screw(face, side * .772, v, .02, .012);
      }
    }

    pedestal();
    const outline = new THREE.Shape();
    let display;
    if (main) {
      const low = -.4;
      outline.moveTo(-.77, low).lineTo(.77, low).quadraticCurveTo(.873, low, .873, low + .109)
        // The recessed shoulders leave the right perch clear.
        .lineTo(.873, -.178).bezierCurveTo(.873, -.015, .728, -.033, .637, .14)
        .bezierCurveTo(.532, .34, .464, .397, .256, .397).lineTo(-.256, .397)
        .bezierCurveTo(-.464, .397, -.532, .34, -.637, .14).bezierCurveTo(-.728, -.033, -.873, -.015, -.873, -.178)
        .lineTo(-.873, low + .109).quadraticCurveTo(-.873, low, -.77, low);
      display = screen(1.16, .178, -.222);
      const bore = starKey(face, 0, .054, 0, .85);
      casting(outlined(outline, 10), [display.hole, bore]);
      handrail();
      perch();
    } else {
      const low = -.298, top = .215;
      outline.moveTo(-.77, low).lineTo(.77, low).quadraticCurveTo(.873, low, .873, low + .109)
        .lineTo(.873, top - .12).quadraticCurveTo(.873, top, .75, top).lineTo(-.75, top)
        .quadraticCurveTo(-.873, top, -.873, top - .12).lineTo(-.873, low + .109).quadraticCurveTo(-.873, low, -.77, low);
      display = screen(.94, .332, -.045);
      casting(outlined(outline, 7), [display.hole]);
      flanks();
      // The keystone between the two wings carries the desk's star key.
      const crown = new THREE.Matrix4().makeRotationX(RAKE).setPosition(0, 1.282, -.082);
      box(crown, steel, 0, -.012, -.05, .16, .175, .1, .02);
      starKey(crown, 0, 0, .006, .46);
      for (const side of [-1, 1]) {
        if (id === 'gate') {
          portal(side, side < 0 ? 3 : 8);
          box(base, steel, side * .236, 1.2, -.15, .2, .1, .1, .02);
        } else inbox(side, side < 0 ? 3 : 6);
      }
    }

    const body = new THREE.Mesh(mergeGeometries(pieces), material);
    for (const piece of pieces) piece.dispose();
    group.add(body);
    scene.add(group);

    const { normal, travel } = anchors[id];
    // AgX pulls strong amber towards cream. A trace of negative blue holds it.
    const hot = new THREE.Vector3(3.4, .92, -.3), rest = new THREE.Vector3();
    let clock = Infinity, still = false;
    function settle() {
      const depth = still ? 0 : strokeAt(clock);
      const light = still ? Number(clock < DONE) : glowAt(clock);
      shift.value[1].copy(normal).multiplyScalar(-travel * depth);
      shift.value[2].copy(shift.value[1]);
      glow.value.copy(rest).lerp(hot, light);
      spill.value.w = .12 + .5 * light;
    }

    function place(part, offset) {
      if (offset) shift.value[part].copy(offset);
      else shift.value[part].set(0, 0, 0);
    }
    function update(state, lanes, targetId) {
      const active = id === targetId;
      const view = readout(id, state, lanes, active);
      display.paint(view, main);
      if (view.lit) rest.set(1.5, .3, -.13);
      else rest.set(.05, .22, .27);
      settle();
      seats.forEach((seat, side) => {
        const lane = view.lanes && lanes[side], { first } = seat;
        if (id === 'gate') {
          const charge = slotState(lane, state.row);
          const apart = charge === 'free' ? .02 : 0;
          shift.value[first].set(-apart, 0, 0);
          shift.value[first + 1].set(apart, 0, 0);
          place(first + 2, charge === 'spent' && seat.barred);
          for (const [i, letter] of ['A', 'B'].entries()) {
            place(first + 3 + i, lane?.slot === letter && seat[charge]);
          }
        } else {
          place(first, (!lane || lane.receipt === 'Pending') && seat.door);
          for (const [i, letter] of ['A', 'B'].entries()) {
            place(first + 1 + i, lane?.receipt === letter && seat.paper);
          }
        }
      });
    }
    return {
      update,
      // Without a hand on the way the key answers at once. A key already in
      // motion ignores further presses instead of queueing them.
      press(byHand, reduced) {
        if (clock < DONE) return false;
        still = reduced;
        clock = byHand || reduced ? 0 : CONTACT;
        settle();
        return true;
      },
      tick(dt) {
        if (clock === Infinity) return;
        clock += dt;
        if (clock >= DONE) clock = Infinity;
        settle();
      },
    };
  }

  const desks = { main: desk('main', 0, -.28), gate: desk('gate', -4, -5.28), archive: desk('archive', 4, -5.28) };
  const all = Object.values(desks);
  function update(state, lanes, targetId) {
    for (const item of all) item.update(state, lanes, targetId);
  }
  function press(id, byHand = false, reduced = false) {
    return Object.hasOwn(desks, id) && desks[id].press(byHand, reduced);
  }
  function tick(dt) {
    for (const item of all) item.tick(dt);
  }
  update({ scene: 'deck' }, [], 'main');
  return { update, press, tick, anchors };
}
