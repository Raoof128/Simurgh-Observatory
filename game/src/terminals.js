import * as THREE from 'three';
import { mergeGeometries, toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import { keyBezel } from './key-bezel.js';
import { frieze } from './girih.js';
import { CONTACT, DONE, glowAt, strokeAt } from './hands.js';
import { locale, tr } from './locale.js';

const TAU = Math.PI * 2;
const { sin, cos } = Math;
const TILE = .21;
const PARTS = 16;

const hints = {
  deck: 'Begin rehearsal', approved: 'Inspect the pair', pair: 'Inspect extra cargo',
  extra: 'Open queue', queue: 'Choose an action', comparison: 'Compare results',
  gate: 'Predict delivery', trace: 'Inspect events', proof: 'Check receipts',
  contain: 'Choose response', outcome: 'Review response', solved: 'Handover complete',
};
const timing = ['EARLY', 'MIDDLE', 'LATE'];
const replays = ['trace', 'proof', 'contain', 'outcome', 'solved'];
const paint = { brass: '#ffce7c', ice: '#a9e4ea', white: '#eef4f6', ivory: '#e9dfc8', ink: '#0b1a28', glass: '#06121c', line: '#2c4a5c' };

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

// One data tile feeds every painted and machined part: a soft mottle in R and
// a brushed grain in G.
function makeRelief() {
  const size = 256;
  const data = new Uint8Array(size * size * 2);
  let seed = 4889;
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const lattices = [8, 32, 128].map(n => ({ n, value: Float32Array.from({ length: n * n }, random) }));
  function mottle(x, y, { n, value }) {
    const u = x * n / size, v = y * n / size, i = Math.floor(u), j = Math.floor(v);
    const a = u - i, b = v - j, at = (p, q) => value[p % n + (q % n) * n];
    return (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b;
  }
  for (let y = 0; y < size; y++) {
    const streak = random();
    for (let x = 0; x < size; x++) {
      const k = 2 * (y * size + x);
      data[k] = 255 * (.5 * mottle(x, y, lattices[0]) + .32 * mottle(x, y, lattices[1]) + .18 * mottle(x, y, lattices[2]));
      data[k + 1] = 255 * (.72 * streak + .28 * random());
    }
  }
  const texture = new THREE.DataTexture(data, size, size, THREE.RGFormat);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

const font = (size, weight = 600) => `${weight} ${size.toFixed(1)}px Outfit, system-ui, sans-serif`;
// Extra tracking can break joining and conjuncts in the fallback fonts.
const spacing = (size, tracking) => (locale === 'ar' || locale === 'hi' ? 0 : tracking * size) + 'px';
// Canvas text ignores a face that is still loading, so draw again once it is in.
function lettered(draw) {
  draw();
  document.fonts?.load(font(40))?.then(draw, () => {});
}
// A report keeps its own shape everywhere: A square, B round.
function badge(ctx, letter, x, y, size, outline) {
  const r = size / 2;
  ctx.beginPath();
  if (letter === 'A') ctx.roundRect(x - r, y - r, size, size, size * .1);
  else ctx.arc(x, y, r, 0, TAU);
  ctx.fillStyle = letter === 'A' ? paint.brass : paint.ice;
  ctx.fill();
  if (outline) {
    ctx.strokeStyle = outline;
    ctx.lineWidth = size * .05;
    ctx.stroke();
  }
  ctx.fillStyle = paint.ink;
  ctx.font = font(size * .74, 700);
  ctx.textAlign = 'center';
  ctx.fillText(letter, x, y + size * .26);
}

// Every engraved label, tick and printed sheet shares one page. The cells are
// fixed, so a late font repaints them without moving any geometry.
const PAGE = 1024, EM = 40, KNOTS = 26;
const words = ['OPEN', 'TRIAL', 'EARLY', 'MIDDLE', 'LATE', 'RECORD', 'NONE', 'SAVED', 'HANDOVER', 'PENDING', 'COMPLETE',
  'LEFT', 'RIGHT', 'HELD', 'SPENT', 'MAIN', 'GATE', 'ARCHIVE'];
const cells = {};
{
  let x = 0, y = 0, tall = 0;
  const cell = (name, w, h, em = h) => {
    if (x + w > PAGE) { x = 0; y += tall + 6; tall = 0; }
    cells[name] = { x, y, w, h, em };
    x += w + 6;
    tall = Math.max(tall, h);
  };
  cell('order', 1024, 104);
  cell('girih', 1024, 40);
  for (const name of words) cell(name, Math.ceil(name.length * EM * .8 + 16), 48, EM);
  for (const letter of ['A', 'B']) cell('letter ' + letter, 72, 72);
  cell('screw', 24, 24);
  cell('scale', 40, 256);
  for (const letter of ['A', 'B']) cell('report ' + letter, 320, 240);
  cell('field', 320, 160);
}
function printPage(ctx) {
  ctx.clearRect(0, 0, PAGE, PAGE);
  const at = (name, draw) => {
    const { x, y, w, h } = cells[name];
    ctx.save();
    ctx.translate(x, y);
    draw(w, h);
    ctx.restore();
  };
  const text = (value, x, y, size, color, { align = 'left', weight = 600, tracking = 0, room } = {}) => {
    ctx.font = font(size, weight);
    ctx.letterSpacing = spacing(size, tracking);
    ctx.textAlign = align;
    ctx.fillStyle = color;
    if (room && locale !== 'en') ctx.fillText(value, x, y, room);
    else ctx.fillText(value, x, y);
    ctx.letterSpacing = '0px';
  };
  // Keep the English texture cells and UVs fixed. Only the ink changes.
  for (const name of words) at(name, (w, h) => {
    if (locale !== 'en') ctx.textBaseline = 'middle';
    const y = h / 2 + (locale === 'en' ? EM * .35 : 0);
    text(tr(name), w / 2, y, EM, paint.ivory, { align: 'center', tracking: .08, room: w - 12 });
  });
  at('order', (w, h) => {
    text(tr('ORDER'), 34, h * .62, 34, paint.ink, { weight: 700, tracking: .1, room: 164 });
    ctx.fillStyle = '#8b8069';
    for (const x of [214, 618]) ctx.fillRect(x, 16, 2, h - 32);
    badge(ctx, 'A', 280, h / 2, 60, paint.ink);
    text(tr('cancelled'), 334, h * .65, 48, paint.ink, { room: 266 });
    badge(ctx, 'B', 684, h / 2, 60, paint.ink);
    text(tr('approved'), 738, h * .65, 48, paint.ink, { room: w - 754 });
  });
  at('girih', (w, h) => {
    const unit = w / KNOTS;
    ctx.translate(w / 2, h / 2);
    ctx.strokeStyle = paint.brass;
    ctx.lineWidth = 1.7;
    ctx.globalAlpha = .7;
    for (const { points, closed } of frieze(KNOTS, unit, 1.18)) {
      ctx.beginPath();
      points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
      if (closed) ctx.closePath();
      ctx.stroke();
    }
  });
  for (const letter of ['A', 'B']) {
    at('letter ' + letter, (w, h) => text(letter, w / 2, h * .77, 76, paint.ink, { align: 'center', weight: 700 }));
    at('report ' + letter, (w, h) => {
      text(tr('REPORT'), 26, 50, 28, paint.ink, { weight: 700, tracking: .1, room: w - 52 });
      ctx.fillStyle = '#8b8069';
      ctx.fillRect(26, 66, w - 52, 3);
      badge(ctx, letter, 84, 148, 112, paint.ink);
      ctx.fillStyle = '#57606a';
      for (const [y, long] of [[108, 130], [138, 130], [168, 130], [198, 78]]) ctx.fillRect(166, y, long, 7);
    });
  }
  at('screw', w => {
    ctx.fillStyle = '#7d8b97';
    ctx.beginPath();
    ctx.arc(w / 2, w / 2, w / 2 - 1, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#050a10';
    ctx.fillRect(w * .2, w / 2 - 2, w * .6, 4);
    ctx.fillRect(w / 2 - 2, w * .2, 4, w * .6);
  });
  at('scale', (w, h) => {
    ctx.fillStyle = paint.brass;
    for (let i = 0; i < 13; i++) ctx.fillRect(0, 4 + i * (h - 11) / 12, i % 6 ? 16 : 34, 3);
  });
  at('field', (w, h) => {
    ctx.fillStyle = paint.ice;
    for (const [x, y] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
      ctx.fillRect(x ? w - 34 : 4, y ? h - 7 : 4, 30, 3);
      ctx.fillRect(x ? w - 7 : 4, y ? h - 34 : 4, 3, 30);
    }
  });
}
function makePage() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = PAGE;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Terminal labels require Canvas 2D.');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.premultiplyAlpha = true;
  texture.anisotropy = 8;
  lettered(() => {
    printPage(ctx);
    texture.needsUpdate = true;
  });
  return texture;
}
const printedWidth = (name, size) => size * cells[name].w / cells[name].em;
// A flat quad for one cell, sized by the height of its letters or its artwork.
// `part` keeps only the first share of a repeating strip.
export function printed(name, size, part = 1) {
  const { x, y, w, h, em } = cells[name];
  const geometry = new THREE.PlaneGeometry(size * w / em * part, size * h / em), { uv } = geometry.attributes;
  for (let i = 0; i < 4; i++) uv.setXY(i, (x + uv.getX(i) * w * part) / PAGE, 1 - (y + (1 - uv.getY(i)) * h) / PAGE);
  geometry.userData.mapped = true;
  return geometry;
}

// Every finish on a desk shares one draw. Per-vertex data picks the surface:
//   0 satin paint   1 enamel   2 ivory   3 machined metal
//   4 fixed light   5 the station lamp   6 the guide's eye
//   7 a printed cell on paint or metal   8 the same on ivory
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
      transformed += shift[int(ware.w + .5)];
      vWare = ware.xyz;
      vTile = uv;
      vSpot = position;
      vLook = (cameraPosition - (modelMatrix * vec4(transformed, 1.)).xyz) * mat3(modelMatrix);`);
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', /* glsl */`#include <common>
      uniform sampler2D relief, page;
      uniform vec3 lamp;
      uniform vec4 spill, gaze;
      uniform float halo;
      flat varying vec3 vWare;
      varying vec2 vTile;
      varying vec3 vLook, vSpot;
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
          color += vec3(.016, .055, .07) * (1. + f) * (1. - smoothstep(0., aa * 2., abs(d - lip))) * step(d, lip + aa);
        }
        vec2 q = at - slope * .34 - gaze.xy * .34;
        float ring = length(q), angle = atan(q.y, q.x);
        float iris = (1. - smoothstep(.62 - aa, .62 + aa, ring)) * smoothstep(open - aa, open + aa, ring);
        float rib = .5 + .5 * sin(angle * 48. + 5. * sin(ring * 21.));
        float band = 1. - smoothstep(open, .62, ring);
        vec3 teal = mix(vec3(.003, .075, .115), vec3(.02, .62, .66), band * band);
        color = mix(color, teal * (.42 + .58 * rib * (1. - .4 * band)) * gaze.w, iris);
        color += vec3(.03, .42, .48) * gaze.w * (1. - smoothstep(0., aa * 2., abs(ring - .64)));
        vec2 s = at - slope * .5 - gaze.xy * .5;
        float well = length(s);
        color += vec3(.25, 1.7, 1.9) * gaze.w * (1. - smoothstep(0., aa * 2.5, abs(well - open * .82))) * .8;
        color += vec3(.5, 2.7, 2.9) * gaze.w * exp(-well * well / (open * open * .115));
        gloss = 1. - smoothstep(.9, 1., length(at));
        // Window and lamp caught on the outer lens.
        vec2 g = (at + slope * .22 - vec2(-.38, .42)) * mat2(.8, .6, -.6, .8);
        color += vec3(.55, .75, .9) * (1. - smoothstep(.16, .21, length(g * vec2(.75, 1.7))));
        color += vec3(1., .62, .3) * .55 * (1. - smoothstep(.05, .075, length(at + slope * .22 - vec2(.44, -.46))));
        return color;
      }`)
    .replace('#include <roughnessmap_fragment>', /* glsl */`
      vec2 tile = texture2D(relief, vTile * ${(1 / TILE).toFixed(4)}).rg;
      float kind = vWare.z, roughnessFactor = vWare.x;
      vec3 shine = vec3(0.);
      if (kind > 6.5) {
        // Engraved and filled. A faint light of its own keeps it readable.
        vec4 ink = texture2D(page, vTile);
        diffuseColor.rgb = diffuseColor.rgb * (1. - ink.a) + ink.rgb;
        shine = ink.rgb * .06;
      } else if (kind > 5.5) {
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
      } else {
        float machined = step(2.5, kind);
        roughnessFactor = clamp(roughnessFactor + (tile.r - .5) * .14 * machined + (tile.g - .5) * .16 * machined, .06, 1.);
        diffuseColor.rgb *= 1. + (tile.r - .5) * mix(.08, .3, machined);
      }
      // Light leaves the ring at its own radius, so the key face stays readable.
      float away = (distance(vSpot, spill.xyz) - halo) / (halo * .8);
      if (kind < 3.5) shine += diffuseColor.rgb * max(lamp, 0.) * spill.w * exp(-away * away) * (away < 0. ? .3 : 1.);`)
    .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vWare.y;')
    .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += shine;')
    // Satin paint and engraved plates stay dark under the bay's warm lamps.
    .replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
      if (vWare.y < .5 && (vWare.z < 1.5 || vWare.z > 6.5)) material.specularColor *= .3;`)
    // The bay's soft environment is dim for polished metal. A narrow horizon
    // and a warm sill give rolled edges the light and dark bands they need.
    .replace('#include <lights_fragment_end>', /* glsl */`
      if (metalnessFactor > .3) {
        vec3 bounce = inverseTransformDirection(reflect(-geometryViewDir, normal), viewMatrix);
        float soft = .06 + material.roughness * .5;
        float sill = smoothstep(-soft, soft, bounce.y + .1) * (1. - smoothstep(.42 - soft, .42 + soft, bounce.y));
        float key = smoothstep(.78 - soft, .78 + soft, dot(bounce, vec3(-.42, .62, .66)));
        radiance = radiance * .85 + vec3(1., .76, .5) * (sill * (.1 + .34 * (1. - smoothstep(-1., .3, bounce.x))) + key * .85);
      }
      #include <lights_fragment_end>`);
}

let relief, page;
export function createWare() {
  const material = new THREE.MeshStandardMaterial({ vertexColors: true });
  material.relief = relief ??= makeRelief();
  material.page = page ??= makePage();
  material.ware = {
    relief: { value: relief },
    page: { value: page },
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
export function dress(geometry, { tint, roughness, metalness, kind }, part = 0) {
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
    ware.set([roughness, metalness, kind, part], 4 * i);
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(color, 3));
  geometry.setAttribute('ware', new THREE.BufferAttribute(ware, 4));
  if (!geometry.index) geometry.setIndex(Array.from({ length: count }, (_, i) => i));
  geometry.morphAttributes = {};
  return geometry;
}

// Turn a [radius, height] profile about +Z. Rows run from the outer foot to
// the crown; reverse them for the inside of a bore.
export function turned(profile, segments = 36) {
  const geometry = new THREE.LatheGeometry(profile.map(([r, h]) => new THREE.Vector2(r, h)), segments);
  const { uv } = geometry.attributes;
  const girth = TAU * Math.max(...profile.map(([r]) => r));
  let length = 0;
  const along = profile.map(([r, h], i) => i ? length += Math.hypot(r - profile[i - 1][0], h - profile[i - 1][1]) : 0);
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * girth, along[i % profile.length]);
  geometry.userData.mapped = true;
  return geometry.rotateX(Math.PI / 2);
}

// Closed, counter-clockwise outline with mitred normals.
function outlined(points) {
  const clean = points.map(([x, y]) => new THREE.Vector2(x, y));
  if (THREE.ShapeUtils.area(clean) < 0) clean.reverse();
  return clean.map((p, i) => {
    const before = clean[(i || clean.length) - 1], after = clean[(i + 1) % clean.length];
    const a = p.clone().sub(before).normalize(), b = after.clone().sub(p).normalize();
    const nx = a.y + b.y, ny = -a.x - b.x, scale = 2 / (nx * nx + ny * ny);
    return { x: p.x, y: p.y, nx: nx * scale, ny: ny * scale };
  });
}
export function plaque(width, height, r, x = 0, y = 0) {
  const points = [];
  for (const [sx, sy, from] of [[1, -1, 3], [1, 1, 0], [-1, 1, 1], [-1, -1, 2]]) {
    for (let i = 0; i <= 3; i++) {
      const a = (from + i / 3) * Math.PI / 2;
      points.push([x + sx * (width / 2 - r) + r * cos(a), y + sy * (height / 2 - r) + r * sin(a)]);
    }
  }
  return outlined(points);
}
const ring = (x, y, r, n = 32) => outlined(Array.from({ length: n }, (_, i) =>
  [x + r * cos(i / n * TAU), y + r * sin(i / n * TAU)]));
const inset = (outline, offset) => outline.map(p => new THREE.Vector2(p.x + p.nx * offset, p.y + p.ny * offset));

// Sweep a [offset, height] profile around an outline. A 45 degree chamfer stays
// a crisp facet and a rounded corner stays smooth.
export function loft(outline, profile) {
  const vertices = [], indices = [], columns = outline.length;
  profile.forEach(([offset, z], j) => outline.forEach((p, i) => {
    vertices.push(p.x + p.nx * offset, p.y + p.ny * offset, z);
    if (!j) return;
    const c = j * columns + i, d = j * columns + (i + 1) % columns;
    indices.push(c - columns, c, d - columns, c, d, d - columns);
  }));
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return toCreasedNormals(geometry, .6);
}
export function fill(points, z = 0, holes = []) {
  const shape = new THREE.Shape(points);
  shape.holes = holes.map(hole => new THREE.Path(hole));
  return new THREE.ShapeGeometry(shape, 1).translate(0, 0, z);
}
// A flat plate on z = 0: its body, then the chamfer that may take a second
// finish. There is no back, because a plate always sits on something.
export function plate(outline, depth, chamfer = .003, holes = []) {
  const body = [loft(outline, [[0, depth - chamfer], [0, 0]]), fill(inset(outline, -chamfer), depth, holes)];
  return [body, loft(outline, [[-chamfer, depth], [0, depth - chamfer]])];
}
// A side profile of [z, y] points drawn along x, chamfered at both ends.
// `taper` narrows it towards the pilot, per metre.
export function hull(profile, width, chamfer = .005, taper = 0) {
  const outline = outlined(profile.map(([z, y]) => [-z, y])), w = width / 2, back = Math.min(...profile.map(p => p[0]));
  const end = fill(inset(outline, -chamfer), w), other = fill(inset(outline, -chamfer), -w);
  other.index.array.reverse();
  const place = geometry => {
    const flat = (geometry.index ? geometry.toNonIndexed() : geometry).rotateY(Math.PI / 2), { position } = flat.attributes;
    for (let i = 0; i < position.count; i++) position.setX(i, position.getX(i) * (1 - taper * (position.getZ(i) - back)));
    flat.computeVertexNormals();
    return flat;
  };
  return [
    [loft(outline, [[0, w - chamfer], [0, chamfer - w]]), end, other].map(place),
    [loft(outline, [[-chamfer, w], [0, w - chamfer]]), loft(outline, [[0, chamfer - w], [-chamfer, -w]])].map(place),
  ];
}

function makeDisplay(width, height, pixels) {
  const canvas = document.createElement('canvas');
  canvas.width = pixels;
  canvas.height = Math.round(pixels * height / width);
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Terminal displays require Canvas 2D.');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  const material = new THREE.MeshBasicMaterial({ map: texture, toneMapped: false });
  // Below the bloom threshold, so no letter grows a halo.
  material.color.setScalar(.68);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), material);
  const w = canvas.width, h = canvas.height;

  // Shrink a long phrase instead of squeezing its letters.
  function print(value, x, y, size, color, { room = w, align = 'left', weight = 600, tracking = 0 } = {}) {
    ctx.textAlign = align;
    ctx.fillStyle = color;
    ctx.font = font(size, weight);
    ctx.letterSpacing = spacing(size, tracking);
    const long = ctx.measureText(value)?.width ?? 0;
    if (long > room) {
      ctx.letterSpacing = '0px';
      ctx.font = font(size * room / long, weight);
    }
    ctx.fillText(value, x, y);
    ctx.letterSpacing = '0px';
    return Math.min(long, room);
  }
  // Even figures: every digit takes the same advance, ending at x.
  function figures(value, x, y, size, color) {
    [...value].reverse().forEach((digit, i) => print(digit, x - (i + .5) * size * .62, y, size, color, { align: 'center' }));
  }
  // Saved evidence is a solid plate with one cut corner. A rehearsal is an open
  // rounded outline. No record is only words.
  function tag(value, x, y, size, accent, room) {
    const label = tr(value);
    if (value === 'NO RECORD OPEN') return void print(label, x, y + size * .36, size, '#87a0ad', { tracking: .06, room });
    ctx.font = font(size, 700);
    ctx.letterSpacing = spacing(size, .06);
    const long = Math.min(room, (ctx.measureText(label)?.width ?? 0) + size * 1.1), half = size * .82;
    ctx.beginPath();
    if (value === 'SAVED RECORD') {
      ctx.moveTo(x, y - half);
      ctx.lineTo(x + long - half * .8, y - half);
      ctx.lineTo(x + long, y - half * .2);
      ctx.lineTo(x + long, y + half);
      ctx.lineTo(x, y + half);
      ctx.closePath();
      ctx.fillStyle = accent;
      ctx.fill();
    } else {
      ctx.roundRect(x + 2, y - half, long, half * 2, half);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    print(label, x + size * .55, y + size * .36, size, value === 'SAVED RECORD' ? paint.ink : accent,
      { weight: 700, tracking: .06, room: room - size * 1.1 });
  }
  // A leading report letter becomes its badge.
  function phrase(value, x, y, size, color, room) {
    const [, letter, rest] = /^([AB]) (.+)$/.exec(value) ?? [, '', value];
    if (letter) badge(ctx, letter, x + size * .52, y - size * .35, size * 1.04);
    else if (value === 'FREE') {
      ctx.beginPath();
      ctx.arc(x + size * .5, y - size * .35, size * .4, 0, TAU);
      ctx.strokeStyle = paint.ice;
      ctx.lineWidth = size * .11;
      ctx.stroke();
    }
    const shift = letter || value === 'FREE' ? size * 1.36 : 0;
    print(rest === '×1' ? rest : tr(rest), x + shift, y, size, color, { room: room - shift });
  }

  function draw({ title, tag: mark, line, note, lanes, lit }, main, active) {
    const accent = lit ? paint.brass : paint.ice, edge = 46;
    ctx.fillStyle = paint.glass;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = paint.line;
    const split = main ? 474 : 420, first = split + 44, room = split - edge - 16;
    ctx.fillRect(split, edge, 2, h - 2 * edge);
    // The bottom edge points to the physical star key. Its shoulders span
    // the socket, even on the two smaller consoles.
    if (active) {
      const x = w / 2, wing = main ? 106 : 80;
      ctx.beginPath();
      ctx.moveTo(x - wing, h - 32);
      ctx.lineTo(x - 24, h - 32);
      ctx.lineTo(x, h - 20);
      ctx.lineTo(x + 24, h - 32);
      ctx.lineTo(x + wing, h - 32);
      ctx.lineTo(x + wing - 12, h - 22);
      ctx.lineTo(x + 32, h - 22);
      ctx.lineTo(x, h - 5);
      ctx.lineTo(x - 32, h - 22);
      ctx.lineTo(x - wing + 12, h - 22);
      ctx.closePath();
      ctx.fillStyle = paint.brass;
      ctx.fill();
    }
    if (main) {
      print(tr(title), edge, h / 2 - 12, 66, paint.white, { tracking: .04, room });
      tag(mark, edge, h / 2 + 46, 40, accent, room);
      print(tr(line), first, note ? h / 2 - 4 : h / 2 + 33, note ? 84 : 94, accent, { room: w - first - edge });
      if (note) phrase(note, first, h / 2 + 66, 54, paint.white, w - first - edge);
      texture.needsUpdate = true;
      return;
    }
    print(tr(title), edge, edge + 44, 62, paint.white, { tracking: .04, room });
    tag(mark, edge, h - edge - 26, 32, accent, room);
    if (lanes) {
      print(tr(note), edge, h / 2 + 18, 38, accent, { tracking: .05, room });
      const long = (w - first - edge - 40) / 2;
      lanes.forEach(({ label, value }, i) => {
        const x = first + i * (long + 40), [side, seq] = label.split(/\s+/);
        print(tr(side), x, edge + 38, 38, paint.ice, { tracking: .05, room: long - seq.length * 38 * .62 - 12 });
        figures(seq, x + long, edge + 38, 38, paint.ice);
        ctx.fillStyle = paint.line;
        ctx.fillRect(x, edge + 62, long, 2);
        phrase(value, x, h - edge - 16, 82, paint.white, long);
      });
    } else print(tr(line), first, h / 2 + 30, 86, accent, { room: w - first - edge });
    texture.needsUpdate = true;
  }
  return { mesh, draw };
}

export function createTerminals(scene) {
  const graphite = finish(0x081624, .5), shadow = finish(0x010204, .9), lapis = finish(0x0e2940, .36, 0, 1);
  const brass = finish(0xf0b45e, .3, 1, 3), steel = finish(0x465462, .38, .85, 3);
  const ivory = finish(0xa3977e, .36, 0, 2), ice = finish(0x8fd3da, .28, 0, 2);
  const ceramic = finish(0xc4b599, .4, 0, 2);
  const warm = finish(0xffab46, .5, 0, 4, 1.3), free = finish(0xa9f2ff, .5, 0, 4, 1.5), lamp = finish(0xffffff, .5, 0, 5);
  const line = finish(0x4d5f6d, .6);
  const on = mat => ({ ...mat, kind: mat.kind === 2 ? 8 : 7 });
  const anchors = {};
  const RAKE = -.54;

  function desk(id, x, z) {
    const main = id === 'main';
    // Main is read from further back, so its engraving is larger.
    const size = main ? 1.42 : 1;
    const material = createWare();
    const { shift, spill, halo, lamp: glow } = material.ware;
    const group = new THREE.Group();
    group.name = 'Console • ' + id;
    group.position.set(x, 0, z);
    const pieces = [], seats = [];
    const base = new THREE.Matrix4(), move = new THREE.Matrix4();
    const frame = (px, py, pz, pitch = 0, yaw = 0) =>
      new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(pitch, yaw, 0, 'YXZ')).setPosition(px, py, pz);
    function add(at, geometry, mat, px = 0, py = 0, pz = 0, part = 0) {
      for (const piece of [geometry].flat()) {
        dress(piece, mat, part);
        pieces.push(piece.applyMatrix4(move.makeTranslation(px, py, pz).premultiply(at)));
      }
    }
    function solid(at, [body, edge], mat, trim, px, py, pz, part) {
      add(at, body, mat, px, py, pz, part);
      add(at, edge, trim, px, py, pz, part);
    }
    const slab = (at, mat, trim, px, py, pz, w, h, d, r = .006, chamfer = .003, part = 0) =>
      solid(at, plate(plaque(w, h, r), d, chamfer), mat, trim, px, py, pz, part);
    // The inside of an opening, from its floor up to the face.
    const walls = (at, outline, mat, floor, top, px, py) => add(at, loft(outline, [[0, floor], [0, top]]), mat, px, py);
    const place = (part, offset) => offset ? shift.value[part].copy(offset) : shift.value[part].set(0, 0, 0);
    const offset = (at, u, v, lift) => new THREE.Vector3(u, v, lift).applyMatrix4(new THREE.Matrix4().extractRotation(at));
    const mark = (at, name, em, px, py, pz, mat = graphite, part = 0) => add(at, printed(name, em), on(mat), px, py, pz + .0006, part);
    function screws(at, w, h, pz, px = 0, py = 0) {
      for (const u of [-1, 1]) for (const v of [-1, 1]) mark(at, 'screw', .0085 * size, px + u * (w / 2 - .017 * size), py + v * (h / 2 - .017 * size), pz);
    }

    // Working face: the key sits at its origin on every desk.
    const face = main ? frame(0, 1, .05, RAKE) : frame(0, 1.01, .17, RAKE);
    const THICK = .009;

    function trunk(wide) {
      solid(base, hull([[-.25, 0], [.12, 0], [.12, .045], [-.25, .045]], wide + .14, .006), shadow, steel);
      add(base, hull([[-.23, .045], [.075, .045], [.075, .06], [-.23, .06]], wide - .02, .002).flat(), warm);
      solid(base, hull([[-.245, .06], [.062, .06], [.172, .72], [-.245, .72]], wide), graphite, steel);
      // A recessed neck carries the overhanging ceramic casting.
      add(base, hull([[-.212, .719], [.146, .719], [.146, .73], [-.212, .73]], wide - .08, .002).flat(), shadow);
      const front = frame(0, .39, .1172, Math.atan2(.11, .66));
      const w = wide - .2, opening = plaque(w - .09, .40, .018, 0, -.045);
      solid(front, plate(plaque(w, .56, .018), THICK, .003, [inset(opening, 0)]), graphite, steel);
      add(front, fill(inset(opening, 0), .001), shadow);
      walls(front, opening, shadow, .001, THICK);
      // Folded blades catch a narrow highlight along the lip, leaving the
      // intake in shadow instead of reflecting eight broad bands of light.
      const blade = [[.001, -.011], [.005, -.011], [.0085, .005], [.006, .009], [.001, .009]];
      for (let i = 0; i < 8; i++) add(front, hull(blade, w - .12, .001).flat(), steel, 0, .109 - i * .044);
      mark(front, id.toUpperCase(), .052, 0, .207, THICK);
      screws(front, w, .56, THICK);
      // A service hatch each side, and the one cable the desk needs.
      for (const side of [-1, 1]) {
        const flank = frame(side * wide / 2, .37, -.08, 0, side * Math.PI / 2);
        slab(flank, graphite, steel, 0, 0, .0005, .2, .46, .006, .018);
        screws(flank, .2, .46, .0065);
      }
      const inlet = frame(wide / 2 + .006, .24, -.08, 0, Math.PI / 2);
      add(inlet, turned([[.03, 0], [.03, .012], [.025, .016], [.02, .016], [.02, .03], [.015, .034]], 16), steel);
      const lead = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0, .03), new THREE.Vector3(0, 0, .075), new THREE.Vector3(0, -.2, .05));
      add(inlet, new THREE.TubeGeometry(lead, 8, .011, 6), shadow);
    }

    // One plate carries every control. Its openings show the dark casting below.
    function working(w, h, v, holes) {
      solid(face, plate(plaque(w, h, .018), THICK, .003, holes.map(hole => inset(hole, 0))), graphite, brass, 0, v);
      add(face, loft(plaque(w, h, .018), [[.0025, .0008], [-.01, .0008]]), shadow, 0, v);
      for (const hole of holes) {
        add(face, fill(inset(hole, 0), .001), shadow, 0, v);
        walls(face, hole, steel, .001, THICK, 0, v);
      }
      screws(face, w, h, THICK, 0, v);
    }

    function starKey(u, v, k) {
      const turn = (mat, profile, segments = main ? 40 : 28, part = 0) =>
        add(face, turned(profile.map(([r, h]) => [r * k, h * k]), segments), mat, u, v, THICK, part);
      // The fixed socket has twelve flats. The round key travels inside it.
      turn(steel, [[.106, 0], [.106, .012]], 12);
      turn(brass, [[.106, .012], [.103, .015]], 12);
      turn(lapis, [[.103, .015], [.097, .015], [.097, .01]], 12);
      // Tuck the round shelf under the flats, including between lathe samples.
      // A broad diffuser sits just below the lip so the raised cap doesn't
      // hide the light at the pilot's approach angle.
      turn(graphite, [[.0985, .01], [.093, .01], [.091, .008], [.091, .001]]);
      turn(shadow, [[.091, .001], [.0745, .001]]);
      turn(lamp, [[.09, .001], [.089, .0135], [.078, .0135], [.077, .001]]);
      const cap = (mat, profile) => turn(mat, profile, undefined, 1);
      cap(steel, [[.0745, -.006], [.0745, .015], [.056, .015]]);
      add(face, keyBezel(k), brass, u, v, THICK, 1);
      cap(lapis, [[.057, .028], [0, .028]]);
      const vertices = [], tip = i => {
        const a = i * TAU / 16, r = i % 2 ? .0195 : i % 4 ? .037 : .053;
        return [r * k * sin(a), r * k * cos(a), .0283 * k];
      };
      for (let i = 0; i < 16; i++) vertices.push(0, 0, .034 * k, ...tip(i + 1), ...tip(i));
      const star = new THREE.BufferGeometry();
      star.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
      star.computeVertexNormals();
      add(face, star, brass, u, v, THICK, 1);
      mark(face, 'OPEN', .02 * size, u, v - .106 * k - .013 * size, THICK);

      const normal = new THREE.Vector3(0, 0, 1).transformDirection(face);
      const point = new THREE.Vector3(u, v, THICK + .034 * k).applyMatrix4(face).add(group.position);
      anchors[id] = { point, normal, travel: .0135 * k };
      spill.value.set(point.x - x, point.y, point.z - z, 0);
      halo.value = .1 * k;
    }

    // An engraved outline, one heading and the names of the positions below.
    const slot = (u, v, w, h) => plaque(w * size, h * size, Math.min(.006, h * size / 2 - .0002), u, v - .004 * size);
    function labelled(u, v, w, heading, names, pitch) {
      const outline = plaque(w * size, .092 * size, .006);
      add(face, loft(outline, [[-.0016 * size, THICK + .0005], [0, THICK + .0005]]), line, u, v);
      const long = printedWidth(heading, .019 * size);
      mark(face, heading, .019 * size, u - w * size / 2 + long / 2 + .008 * size, v + .029 * size, THICK);
      names.forEach((name, i) => mark(face, name, .0165 * size, u + (i - (names.length - 1) / 2) * pitch * size, v - .032 * size, THICK));
    }
    // The blade stands proud, because a pilot could turn it. It follows the
    // open record and sinks flush when there is none.
    let selector, flag;
    function trial(u, v) {
      labelled(u, v, .272, 'TRIAL', timing, .086);
      for (let i = -1; i <= 1; i++) slab(face, brass, brass, u + i * .086, v + .013, THICK, .003, .008, .0008, .001, .0004);
      slab(face, brass, brass, u, v - .004, .001, .014, .021, .028, .003, .003, 2);
      const sunk = offset(face, 0, 0, -.034), stops = [-1, 0, 1].map(i => offset(face, i * .086, 0, 0));
      selector = trial => place(2, trial === null ? sunk : stops[trial]);
    }
    // The tile slides below the face, because it only reports.
    function status(u, v, w, heading, names, pitch) {
      labelled(u, v, w, heading, names, pitch);
      slab(face, ivory, ivory, u - pitch * size / 2, v - .004 * size, .001, pitch * size * .84, .016 * size, .005, .004, .001, 3);
      const over = offset(face, pitch * size, 0, 0);
      flag = shown => place(3, shown && over);
    }

    function screen(width, height, v, pixels, lift = THICK) {
      const outline = plaque(width + .036, height + .036, .018);
      const glass = plaque(width, height, .006);
      solid(face, plate(outline, .008, .003, [inset(glass, .004)]), shadow, steel, 0, v, lift);
      add(face, loft(glass, [[0, .004], [.004, .008]]), lapis, 0, v, lift);
      const display = makeDisplay(width, height, pixels);
      display.mesh.applyMatrix4(move.makeTranslation(0, v, lift + .004).premultiply(face));
      group.add(display.mesh);
      return display;
    }
    const rest = (w, y, front) => solid(base, hull([[front - .018, y], [front - .018, y + .011], [front + .001, y + .009], [front + .005, y + .004], [front + .005, y - .012]], w, .003), ivory, ivory);
    // The one engraved band. Two whole-number strips meet in the middle.
    function band(at, w) {
      const long = printedWidth('girih', .024), share = Math.min(KNOTS, Math.floor(w / 2 / long * KNOTS)) / KNOTS;
      slab(at, lapis, brass, 0, 0, 0, w, .031, .003, .001, .0012);
      for (const side of [-.5, .5]) add(at, printed('girih', .024, share), on(lapis), side * long * share, 0, .0036);
    }

    // Upright gauge. The counter stands clamped at the upper station while the
    // slot is held and drops to the lower one once spent. A shutter then bars
    // the station, because a spent slot is empty of cargo without being free.
    function gauge(side, first) {
      const at = frame(side * .17, 1.505, -.075, -.1), high = .068, low = -.114;
      const channel = outlined([[-.045, -.158], [.045, -.158], [.045, high - .041], [.075, high - .041],
        [.075, high + .041], [-.075, high + .041], [-.075, high - .041], [-.045, high - .041]]);
      const field = plaque(.262, .344, .006), hole = inset(channel, 0);
      solid(at, plate(plaque(.3, .382, .018), .09, .004, [inset(field, 0)]), graphite, brass, 0, 0, -.09);
      walls(at, field, brass, -.004, 0);
      add(at, fill(inset(field, 0), -.004, [hole]), lapis);
      walls(at, channel, steel, -.045, -.004);
      add(at, fill(hole, -.045), shadow);
      add(at, loft(ring(0, high, .03), [[-.007, -.044], [0, -.044]]), free, 0, 0, 0, first + 5);
      mark(at, side < 0 ? 'LEFT' : 'RIGHT', .024, side < 0 ? -.094 : -.088, .151, -.004, lapis);
      mark(at, 'HELD', .021, .092, high + .055, -.004, lapis);
      mark(at, 'SPENT', .021, .088, low, -.004, lapis);
      mark(at, 'scale', .17, -.0625, -.066, -.004, lapis);
      for (const way of [-1, 1]) slab(at, steel, brass, way * .054, high, -.026, .031, .05, .016, .003, .003, first + (way > 0));
      slab(at, steel, steel, 0, high, -.022, .15, .082, .01, .003, .003, first + 2);
      for (const v of [-.024, 0, .024]) slab(at, brass, brass, 0, high + v, -.012, .13, .009, .003, .002, .0015, first + 2);
      slab(at, brass, brass, 0, high, -.028, .072, .072, .029, .006, .004, first + 3);
      mark(at, 'letter A', .056, 0, high, .001, brass, first + 3);
      add(at, turned([[.037, -.028], [.037, -.004]], 32), steel, 0, high, 0, first + 4);
      add(at, turned([[.037, -.004], [.033, .001], [0, .001]], 32), ice, 0, high, 0, first + 4);
      mark(at, 'letter B', .054, 0, high, .001, ice, first + 4);
      seats.push({
        first, spent: offset(at, 0, low - high, 0), away: offset(at, 0, 0, -.054),
        left: offset(at, -.03, 0, 0), right: offset(at, .03, 0, 0),
      });
    }

    // One leaf of the ledger. Louvres cover the window until the record reaches
    // its final event, so an early glance cannot give it away.
    function leaf(side, first) {
      const at = frame(side * .012, 1.452, -.15, -.32, -side * .2), u = side * .236;
      const window = plaque(.38, .19, .006, u, -.014), hole = [inset(window, 0)];
      solid(at, plate(plaque(.464, .272, .018, u), .05, .004, hole), graphite, brass, 0, 0, -.05);
      walls(at, window, steel, -.014, 0);
      add(at, fill(hole[0], -.014), lapis);
      mark(at, 'field', .172, u, -.014, -.014, lapis);
      mark(at, side < 0 ? 'LEFT' : 'RIGHT', .026, u - .15, .108, 0);
      screws(at, .464, .272, 0, u);
      for (let i = 0; i < 6; i++) slab(at, steel, steel, u, .066 - i * .032, -.012, .376, .029, .008, .003, .004, first);
      ['A', 'B'].forEach((letter, i) => mark(at, 'report ' + letter, .178, u, -.014, -.012, ivory, first + 1 + i));
      seats.push({ first, away: offset(at, 0, 0, -.03) });
    }

    // A bolted access panel follows the tapered flank of the casting.
    function access(width, taper, y, h) {
      const lean = Math.atan(taper * width / 2), half = width / 2 * (1 - taper * .185);
      for (const side of [-1, 1]) {
        const flank = frame(side * half, y, -.09, 0, side * (Math.PI / 2 - lean));
        slab(flank, graphite, brass, 0, 0, .0005, .27, h, .005, .018, .002);
        screws(flank, .27, h, .0055);
      }
    }

    let display;
    if (main) {
      trunk(1.2);
      const cut = -.142, top = .098, head = .345;
      const along = (v, lift = 0) => [.05 + v * sin(RAKE) + lift * cos(RAKE), 1 + v * cos(RAKE) - lift * sin(RAKE)];
      const [z0, y0] = along(cut), dz = .275 - z0, dy = y0 - .8;
      solid(base, hull([[.248, .745], [.275, .761], [.275, .794], [.269, .8 + .006 * dy / dz], [z0, y0], along(top),
        [-.249, along(top)[1]], [-.275, 1.058], [-.275, .752], [-.243, .725], [.19, .725]], 1.74, .004, .36), ceramic, brass);
      access(1.74, .36, .9, .224);
      const vent = slot(-.43, 0, .24, .06), lit = slot(.43, 0, .27, .02);
      working(1.36, .226, -.02, [vent, lit].map(o => o.map(p => ({ ...p, y: p.y + .02 }))));
      for (let i = 0; i < 9; i++) slab(face, steel, steel, -.43 + (i - 4) * .032, -.0057, .001, .013, .07, .006, .003, .003);
      starKey(0, 0, .8);
      status(.43, 0, .285, 'HANDOVER', ['PENDING', 'COMPLETE'], .134);
      // The display stands on the deck in its own housing.
      solid(base, hull([along(top + .003, .0), along(top + .003, .02), along(head, .02), along(head + .012, .008), [-.235, 1.12], [-.235, along(top)[1]]], 1.24, .004), lapis, brass);
      display = screen(1.14, .178, .221, 1440, .02);
      // The order lies flat under glass, in front of the key.
      const table = frame(0, (y0 + .8) / 2, (z0 + .275) / 2, -Math.atan2(dz, dy));
      const sheet = plaque(1.03, .1, .006);
      solid(table, plate(plaque(1.09, .138, .018), .007, .003, [inset(sheet, 0)]), graphite, brass, 0, .004);
      walls(table, sheet, steel, .001, .007, 0, .004);
      mark(table, 'order', .1, 0, .004, .0008, ivory);
      band(frame(0, .7775, .2755), 1.24);
      perch();
    } else {
      trunk(1.12);
      const along = v => [.17 + v * sin(RAKE), 1.01 + v * cos(RAKE)], top = .345;
      solid(base, hull([[.232, .86], along(-.105), along(top), [-.248, along(top)[1]], [-.275, 1.278],
        [-.275, .752], [-.243, .725], [.18, .725]], id === 'gate' ? 1.4 : 1.58, .004, .3), ceramic, brass);
      access(id === 'gate' ? 1.4 : 1.58, .3, 1.01, .38);
      const track = slot(-.27, 0, .204, .012), lit = slot(.27, 0, .2, .02);
      working(1.1, .424, .121, [track, lit].map(o => o.map(p => ({ ...p, y: p.y - .121 }))));
      starKey(0, 0, .56);
      trial(-.27, 0);
      status(.27, 0, .272, 'RECORD', ['NONE', 'SAVED'], .1);
      display = screen(.94, .22, .196, 1280);
      rest(.34, .92, .224);
      band(frame(0, 1.327, -.02), id === 'gate' ? .72 : .96);
      solid(base, hull([[-.0205, 1.29], [-.0205, 1.346], [-.2, 1.346], [-.2, 1.29]], id === 'gate' ? .74 : .98, .004), graphite, steel);
      for (const side of [-1, 1]) (id === 'gate' ? gauge : leaf)(side, side < 0 ? 4 : id === 'gate' ? 10 : 7);
      // A beam ties the two gauges at the height where a slot is held.
      if (id === 'gate') slab(frame(0, 1.573, -.112, -.1), steel, brass, 0, 0, 0, .05, .018, .012, .003);
    }

    // The guide's post carries a dished collar and grows out of the deck.
    function perch() {
      const post = new THREE.Matrix4().makeRotationX(-Math.PI / 2).setPosition(.69, 0, -.1);
      const turn = (mat, profile) => add(post, turned(profile, 32), mat);
      turn(graphite, [[.1, 1.084], [.1, 1.094], [.096, 1.098], [.062, 1.098], [.052, 1.108], [.052, 1.288]]);
      turn(brass, [[.052, 1.288], [.056, 1.291], [.056, 1.296], [.052, 1.299]]);
      turn(graphite, [[.052, 1.299], [.148, 1.33], [.154, 1.338], [.154, 1.358]]);
      turn(brass, [[.154, 1.358], [.149, 1.363]]);
      turn(shadow, [[.149, 1.363], [.14, 1.363], [.14, 1.38], [0, 1.38]]);
    }

    const body = new THREE.Mesh(mergeGeometries(pieces), material);
    for (const piece of pieces) piece.dispose();
    group.add(body);
    scene.add(group);

    const { normal, travel } = anchors[id];
    // AgX pulls strong amber towards cream. A trace of negative blue holds it.
    const hot = new THREE.Vector3(3.4, .92, -.3), calm = new THREE.Vector3();
    let clock = Infinity, still = false;
    function settle() {
      const depth = still ? 0 : strokeAt(clock);
      const light = still ? Number(clock < DONE) : glowAt(clock);
      shift.value[1].copy(normal).multiplyScalar(-travel * depth);
      glow.value.copy(calm).lerp(hot, light);
      spill.value.w = .05 + .55 * light;
    }

    // Parts are built in view, at the upper station or in the window. An
    // offset takes them down the channel or back behind its floor.
    let view, active;
    function update(state, lanes, targetId) {
      active = id === targetId;
      view = readout(id, state, lanes, active);
      display.draw(view, main, active);
      // Both saved records stay legible. Only the current destination
      // lights its key amber once a press has settled.
      if (active) calm.set(1.5, .48, -.08);
      else calm.set(.02, .085, .12);
      settle();
      flag(main ? state.scene === 'solved' : Boolean(view.lanes));
      selector?.(view.lanes ? state.row : null);
      seats.forEach((seat, side) => {
        const lane = view.lanes && lanes[side], { first, away } = seat;
        if (id === 'gate') {
          const charge = slotState(lane, state.row), held = charge === 'held';
          place(first, held ? null : seat.left);
          place(first + 1, held ? null : seat.right);
          place(first + 2, charge === 'spent' ? null : away);
          // With no record open the channel stays dark. It claims nothing.
          place(first + 5, lane && charge === 'free' ? null : away);
          for (const [i, letter] of ['A', 'B'].entries()) {
            place(first + 3 + i, lane?.slot !== letter ? away : held ? null : seat.spent);
          }
        } else {
          place(first, !lane || lane.receipt === 'Pending' ? null : away);
          for (const [i, letter] of ['A', 'B'].entries()) place(first + 1 + i, lane?.receipt === letter ? null : away);
        }
      });
    }
    lettered(() => view && display.draw(view, main, active));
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
  // A map jump ends the old glove motion immediately. Finish any matching
  // key travel too, even if no animation frames elapsed between visits.
  function resetPresses() {
    tick(DONE);
  }
  return { update, press, tick, resetPresses, anchors };
}
