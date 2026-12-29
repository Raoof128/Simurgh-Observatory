import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const tau = 2 * Math.PI;
const { sin, cos } = Math;
const { smoothstep, lerp } = THREE.MathUtils;
const hide = 0x5b5558, charcoal = 0x413d44, bone = 0xe6d3b4;
const navy = 0x122c5c, gold = 0xf0ab4c, thread = 0xffd79a;

// One tile holds the hide, the weave and a soft wear mask. The same relief
// drives the dye and the bump, so valleys stay dark as the hand turns.
function textile() {
  const size = 128;
  const pixels = new Uint8Array(size * size * 4);
  let seed = 1949;
  function noise() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const cells = Array.from({ length: 256 }, () => [noise(), noise()]);
  const worn = Array.from({ length: 64 }, noise);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // Distance between the closest two pores gives a fine crease network.
      const u = x / 8, v = y / 8;
      let first = 9, second = 9;
      for (let i = Math.floor(u) - 1; i <= Math.floor(u) + 1; i++) {
        for (let j = Math.floor(v) - 1; j <= Math.floor(v) + 1; j++) {
          const [dx, dy] = cells[(i & 15) + (j & 15) * 16];
          const dist = (u - i - dx) ** 2 + (v - j - dy) ** 2;
          if (dist < first) { second = first; first = dist; }
          else if (dist < second) second = dist;
        }
      }
      const hideGrain = .12 + .72 * smoothstep(second - first, 0, .26) + .16 * noise();
      const weave = .5 + .24 * cos(tau * (x + y) / 8) + .18 * sin(tau * (x - y) / 4) + .08 * noise();
      const p = x / 16, q = y / 16, i = Math.floor(p), j = Math.floor(q);
      const a = smoothstep(p - i, 0, 1), b = smoothstep(q - j, 0, 1), at = (k, l) => worn[(k & 7) + (l & 7) * 8];
      const wear = lerp(lerp(at(i, j), at(i + 1, j), a), lerp(at(i, j + 1), at(i + 1, j + 1), a), b);
      pixels.set([hideGrain * 255, weave * 255, wear * 255, 255], (y * size + x) * 4);
    }
  }
  const map = new THREE.DataTexture(pixels, size, size);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.generateMipmaps = true;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.magFilter = THREE.LinearFilter;
  map.anisotropy = 4;
  map.needsUpdate = true;
  return map;
}

// 0 graphite hide   1 ivory kid   2 woven navy   3 bullion thread
// A lit key also warms the glove that covers it. Relief follows the size of
// the hand, because a distant reach is scaled about the eye.
function stitch(shader) {
  shader.uniforms.grain = { value: this.grain };
  shader.uniforms.ember = this.ember;
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', `#include <common>
      attribute float stuff;
      flat varying vec2 vStuff;
      varying vec2 vThread;`)
    .replace('#include <begin_vertex>', `#include <begin_vertex>
      vStuff = vec2(stuff, length(modelViewMatrix[0].xyz));
      vThread = uv;`);
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', /* glsl */`#include <common>
      uniform sampler2D grain;
      uniform vec4 ember;
      flat varying vec2 vStuff;
      varying vec2 vThread;
      float pile(vec2 at) {
        vec3 tile = texture2D(grain, at).rgb;
        return vStuff.x > 1.5 ? tile.g * .22 : tile.r * (vStuff.x > .5 ? .09 : .2) + tile.b * .3;
      }`)
    .replace('#include <roughnessmap_fragment>', /* glsl */`
      vec3 tile = texture2D(grain, vThread).rgb;
      float roughnessFactor = .5, sheen = 0., thread = step(2.5, vStuff.x);
      if (vStuff.x < .5) {
        diffuseColor.rgb *= .5 + .72 * tile.r;
        roughnessFactor = .4 + .24 * tile.b;
      } else if (vStuff.x < 1.5) {
        diffuseColor.rgb *= (.76 + .3 * tile.r) * mix(vec3(.84, .77, .68), vec3(1.), smoothstep(.15, .6, tile.b));
        roughnessFactor = .56 + .2 * tile.b;
      } else if (vStuff.x < 2.5) {
        diffuseColor.rgb *= .45 + .95 * tile.g;
        roughnessFactor = .9;
        sheen = 1.;
      } else roughnessFactor = .3;`)
    .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = .85 * thread;')
    .replace('#include <normal_fragment_maps>', /* glsl */`
      if (thread < .5) {
        float rise = pile(vThread);
        vec2 slope = vec2(pile(vThread + dFdx(vThread)), pile(vThread + dFdy(vThread))) - rise;
        slope *= vStuff.y * (1. - smoothstep(.01, .12, length(fwidth(vThread))));
        vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition);
        vec3 rx = cross(py, normal), ry = cross(normal, px);
        float det = dot(px, rx) * faceDirection;
        normal = normalize(max(abs(det), 1e-12) * normal - sign(det) * (slope.x * rx + slope.y * ry));
      }`)
    .replace('#include <emissivemap_fragment>', /* glsl */`
      vec3 toward = ember.xyz + vViewPosition;
      float gap = dot(toward, toward) / (vStuff.y * vStuff.y * 9000000. * .0011);
      float wrap = max(0., .35 + .65 * dot(normal, normalize(toward)));
      totalEmissiveRadiance += diffuseColor.rgb * vec3(1., .42, .07) * (ember.w * wrap / (1. + gap * gap));
      float rim = 1. - abs(dot(normal, normalize(vViewPosition)));
      totalEmissiveRadiance += vec3(.01, .02, .045) * (sheen * rim * rim);`);
}
function gloveware() {
  const material = new THREE.MeshStandardMaterial({ vertexColors: true });
  material.grain = textile();
  material.ember = { value: new THREE.Vector4(0, 0, -1, 0) };
  material.onBeforeCompile = stitch;
  return material;
}
function made(geometry, stuff) {
  const count = geometry.attributes.position.count;
  geometry.setAttribute('stuff', new THREE.BufferAttribute(new Float32Array(count).fill(stuff), 1));
  return geometry;
}

// The wrist is the origin, fingertips face -Z. Model in millimetres. Each
// sample describes a point on a cross-section, its dye, occlusion and UVs.
function surface(columns, rows, sample) {
  const xyz = [], colors = [], uv = [], indices = [];
  const color = new THREE.Color();
  const distinct = k => xyz[3 * k] !== xyz[3 * k + 3] ||
    xyz[3 * k + 1] !== xyz[3 * k + 4] || xyz[3 * k + 2] !== xyz[3 * k + 5];
  for (let j = 0; j <= rows; j++) {
    for (let i = 0; i <= columns; i++) {
      const [p, tint, shade, u, v] = sample(i / columns, j / rows, j);
      xyz.push(p.x, p.y, p.z);
      color.setHex(tint).multiplyScalar(shade);
      colors.push(color.r, color.g, color.b);
      uv.push(u, v);
      if (i && j) {
        const c = j * (columns + 1) + i, a = c - columns - 2;
        // End rings at a fingertip or at the centre of the star collapse
        // to one point. Emit just the fan triangle at those poles.
        if (distinct(a)) indices.push(a, a + 1, c);
        if (distinct(c - 1)) indices.push(a, c, c - 1);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setIndex(indices);
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(xyz, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geometry.computeVertexNormals();
  return geometry;
}

function cord(path, radius, color, segments = 32) {
  const points = Array.from({ length: segments + 1 }, (_, i) => path(i / segments));
  const line = new THREE.CatmullRomCurve3(points);
  const geometry = new THREE.TubeGeometry(line, segments, radius, 6);
  const rgb = new Float32Array(geometry.attributes.position.count * 3);
  const tint = new THREE.Color(color);
  for (let i = 0; i < rgb.length; i += 3) tint.toArray(rgb, i);
  geometry.setAttribute('color', new THREE.BufferAttribute(rgb, 3));
  return geometry;
}

function palmPoint(angle, depth, lift = 0) {
  const spread = smoothstep(depth, 1, 66);
  const knuckle = smoothstep(depth, 73, 104);
  const x = sin(angle) * (35 + 12 * spread - 6 * knuckle + lift);
  const crown = cos(angle);
  const dip = Math.max(0, crown) * smoothstep(depth, 38, 86);
  const tendons = dip * (1.2 * cos((x + 10) * .28) - x * .055);
  const y = crown * (26 - 4 * spread - 8 * knuckle + lift) + tendons;
  return new THREE.Vector3(x, y, -depth);
}

function gauntlet(leather, kid, brass) {
  leather.push(surface(48, 29, (u, _, row) => {
    if (row === 29) return [new THREE.Vector3(0, 0, -97), hide, .53, u * 8, 3.6];
    const v = row / 28;
    const d = -9 + v * 111, a = tau * (u - .5);
    const point = palmPoint(a, d);
    // The outer knuckles sit slightly behind the index and middle.
    point.z += smoothstep(d, 78, 102) * (4 + 10 * (point.x / 44) ** 2 + point.x * .08);
    return [point, hide, .96 - .37 * smoothstep(d, 79, 102), u * 12, d / 20];
  }));

  // Curved, upholstered insert with a pale wrap running down the thumb side.
  function panel(u, v) {
    const a = lerp(-1.02 + .1 * v, 1.08 - .14 * v, u);
    const d = lerp(-1, 75 + 12 * sin(Math.PI * u), v);
    const puff = sin(u * Math.PI) * sin(v * Math.PI);
    return palmPoint(a, d, 1.25 + 2.35 * puff);
  }
  function shield(u, v) {
    const inset = .14 + .18 * (1 - smoothstep(v, .1, .85));
    return panel(lerp(inset, .99, u), lerp(.17 + .18 * (1 - u) ** 3, 1, v));
  }
  kid.push(surface(26, 18, (u, v) => [panel(u, v), bone, .72 + .24 * v, u * 5, v * 5]));
  leather.push(surface(24, 18, (u, v) => {
    const p = shield(u, v);
    p.y += .68 + 1.4 * sin(u * Math.PI) * sin(v * Math.PI);
    return [p, charcoal, .92 - .4 * smoothstep(v, .36, .68), u * 3.4, v * 3.7];
  }));
  // Individual padded stays fan out from the wrist. Roll their edges back
  // into the dark gusset so the hand reads as four knuckles even in profile.
  for (let i = 0; i < 4; i++) {
    const outer = Math.abs(i - 1.5) / 1.5;
    leather.push(surface(8, 10, (u, v) => {
      const side = 2 * u - 1, end = 2 * v - 1;
      const across = (i + .5 + side * (.44 - .08 * end ** 4)) / 4;
      const from = .12 + .14 * outer + .075 * side ** 2;
      const along = lerp(from, .974 - .035 * side ** 2, v);
      const p = shield(across, along);
      const roll = (1 - side ** 4) * (1 - end ** 6);
      p.y += .35 + roll * (4.2 + 3.2 * v - outer);
      return [p, 0x706970, .32 + .67 * roll, u * .85, v * 2.65];
    }));
  }
  const piping = [
    t => panel(0, t), t => shield(0, t), t => shield(t, 0),
    t => panel(1, t), t => panel(t, 1),
  ];
  for (const path of piping) brass.push(cord(path, .86, gold, 26));
  // Recessed saddle stitches follow the raised welt.
  for (let i = 0; i < 18; i++) {
    brass.push(cord(t => panel(.047, (i + .64 * t) / 18), .5, thread, 2));
  }
}

function sleeve(kid, cloth, brass) {
  function band(parts, tint, sections) {
    parts.push(surface(40, sections.length - 1, (u, v, j) => {
      const [z, r, shade = 1] = sections[j], a = tau * (u - .5);
      return [new THREE.Vector3(r * sin(a), .83 * r * cos(a), z), tint, shade, 10 * u, z / 26];
    }));
  }
  // Two rolled lips capture the ribbed expansion joint at the wrist.
  band(kid, bone, [[24, 42, .6], [18, 45], [15, 45], [13, 43, .62], [13, 39, .32]]);
  band(cloth, charcoal, [[15, 41], [13, 42], [12, 43], [10, 41, .48],
    [8, 43], [6, 42], [5, 40, .45]]);
  band(kid, bone, [[7, 39, .32], [7, 43, .75], [5, 44], [2, 44], [0, 42], [-3, 35, .42], [-3, 30, .4]]);
  band(cloth, navy, [[59, 43], [56, 49, .6], [52, 50], [21, 47], [18, 45, .55], [18, 40]]);
  for (const [z, r] of [[21, 47], [53, 50]]) {
    band(brass, gold, [[z + 1.4, r - 2], [z + 1.1, r + .7], [z, r + 1.3],
      [z - 1.1, r + .7], [z - 1.4, r - 2]]);
  }
  // Seat the console's compass in a turned bezel on the curved strap.
  function clasp(u, r, lift) {
    const x = r * cos(u * tau), z = 37 + r * sin(u * tau);
    const radius = 47 + (z - 21) * 3 / 31;
    return new THREE.Vector3(x, Math.sqrt(radius * radius - x * x) * .83 + lift, z);
  }
  const lip = [[11.8, 1.7], [12.2, 3], [13, 3], [13.9, 2], [14.2, -.6]];
  brass.push(surface(32, lip.length - 1, (u, v, row) =>
    [clasp(u, ...lip[row]), gold, 1 - .58 * v, u, v]));
  cloth.push(surface(32, 1, (u, v) => [clasp(u, 12 * v, 2), navy, 1 - .6 * v, u, v]));
  const star = surface(16, 1, (u, v) => {
    const i = Math.round(16 * u), r = v * (i % 2 ? 4 : i % 4 ? 7.8 : 11);
    return [clasp(u, r, v ? 1.9 : 4.8), i % 2 ? 0xbc712c : 0xffd584, 1, u, v];
  }).toNonIndexed();
  star.computeVertexNormals();
  star.setIndex(Array.from({ length: star.attributes.position.count }, (_, i) => i));
  brass.push(star);

  function fold(a, z) {
    const crease = cos(z * .185 + 1.5 * sin(a * 2 + z * .018));
    const r = 45 + (z - 52) * .14 + 2 * sin(3 * a + z * .06) + 4.5 * crease;
    return new THREE.Vector3(r * sin(a), r * .83 * cos(a), z);
  }
  cloth.push(surface(36, 46, (u, v) => {
    const z = 270 - 222 * v, a = tau * (u - .5);
    const p = fold(a, z);
    return [p, navy, .8 + .18 * sin(z * .185 + a), u * 12, z / 28];
  }));
  brass.push(cord(t => fold(-.36, 56 + 210 * t), .9, gold, 62));
}

// Integrate tangent angles down each finger so the leather is continuous
// through the hinges. The cross-sections narrow and gather over each joint.
function digit(index, reach, load) {
  const thumb = index === 4;
  const [x, y, z, radius, length, spread] = [
    [-32, 5, -80, 11.8, 96, -.064], [-10, 6, -84, 12, 101, -.006],
    [12, 4, -80, 11.4, 95, .038], [32, 1, -73, 10.1, 79, .068],
    [-24, -5, -17, 14, 104, -.43],
  ][index];
  const center = new THREE.Vector3(x, y, z);
  const rings = 40;
  const extension = index === 0 ? reach : 0;
  const curl = thumb ? .72 : 1 + .077 * index;
  // A pointing hand folds the other fingers home, clear of the panel.
  const fist = index && !thumb ? reach : 0;
  // Spread the bend farther around the little finger's shorter joint so
  // the inside seam cannot fold through itself when the grip tightens.
  const hinge = (index === 3 ? .09 : .061) * fist;
  return surface(16, rings, (u, t, j) => {
    const a = tau * (u - .5);
    const first = smoothstep(t, .34 - hinge, .56 + hinge);
    const second = smoothstep(t, .65 - .03 * fist, .81 + .03 * fist);
    // Take the extra bend at the hinge to keep the raised guards off the
    // panel while the index is extended. Preserve the fingertip angle.
    const bend = (.34 + .84 * first + .51 * second) * curl + fist * (.15 + .93 * first + .5 * second);
    // At the stop the index arches over its middle joint and straightens
    // against the key. The thumb draws in and the other fingers tighten.
    const flex = index === 0 ? .074 - .15 * first : thumb ? -.06 : .12 * first;
    const pitch = lerp(bend, -.055 + .09 * first + .19 * second, extension) + load * flex;
    const yaw = thumb ? spread + (.67 - reach * .29 + load * .15) * first : spread;
    const cp = cos(pitch), sp = sin(pitch), cy = cos(yaw), sy = sin(yaw);
    if (u === 0 && j) {
      const step = length / rings;
      center.x += sy * cp * step;
      center.y -= sp * step;
      center.z -= cy * cp * step;
    }
    const groove = (d) => Math.exp(-((t - d) ** 2) * 2200);
    const seam = groove(.45) + groove(.725);
    const crease = .047 * (groove(.4) + groove(.5) + groove(.675) + groove(.775));
    const cap = Math.sqrt(Math.max(0, 1 - Math.max(0, (t - .875) / .125) ** 2));
    const base = thumb ? .68 * (1 - smoothstep(t, 0, .6)) : .21 * (1 - smoothstep(t, 0, .25));
    // Round each root into the palm. This also closes the thenar pad where
    // it projects beyond the base of the thumb during a reach.
    const root = Math.sqrt(1 - Math.min(0, t / .16 - 1) ** 2);
    const r = radius * root * cap * (1 + base - .135 * t - .09 * seam + crease);
    const crown = cos(a), inside = Math.max(0, -crown);
    const gather = first * (1 - first) + second * (1 - second);
    const compression = inside * gather * (.18 + .65 * fist) * (1 - extension);
    // A slightly flattened, raised strip protects each phalanx. It stops
    // short of the knuckle folds and leaves the finger pad free to press.
    const guard = smoothstep(crown, .34, .83) * smoothstep(t, .125, .2)
      * (1 - smoothstep(t, .825, .925)) * (1 - seam);
    // Flatten the leather against the star and let the sides bulge.
    const pad = index === 0 ? load * smoothstep(t, .78, .93) : 0;
    const side = sin(a) * r * (1 + .055 * pad);
    const top = crown * r * (1.12 - compression - .11 * pad * inside) + guard * 1.35;
    const p = new THREE.Vector3(center.x + side * cy + top * sy * sp,
      center.y + top * cp, center.z + side * sy - top * cy * sp);
    const shade = (.71 + .25 * crown + .32 * guard) * (1 - .57 * seam + crease);
    // The thumb's pale reinforcement matches the glove on the flight yoke.
    const wrap = thumb && t >= .5 && t <= .675;
    return [p, wrap ? bone : t > .725 ? charcoal : hide, shade, u * 5, t * length / 16];
  });
}

function makeGlove() {
  const wrist = new THREE.Group();
  wrist.scale.setScalar(.001);
  const leather = [], kid = [], cloth = [], brass = [];
  gauntlet(leather, kid, brass);
  sleeve(kid, cloth, brass);
  const material = gloveware();
  const parts = [leather, kid, cloth, brass].flatMap((group, stuff) => group.map(part => made(part, stuff)));
  wrist.add(new THREE.Mesh(mergeGeometries(parts), material));

  // A half reach, the point and its loaded pose share three morph slots.
  // The little finger folds first, the thumb follows the index.
  const digits = (curls, load = 0) => mergeGeometries(curls.map((t, i) => digit(i, t, load)));
  const geometry = made(digits([0, 0, 0, 0, 0]), 0);
  const point = [1, 1, 1, 1, 1];
  const poses = [digits([.52, .48, .55, .62, .36]), digits(point), digits(point, 1)];
  for (const attr of ['position', 'normal']) {
    geometry.morphAttributes[attr] = poses.map(p => p.attributes[attr]);
  }
  const fingers = new THREE.Mesh(geometry, material);
  wrist.add(fingers);
  // The press axis stays in the hand's YZ plane. Sample the underside of
  // each distal ring in both poses so contact follows the moving leather.
  function underside(pose) {
    const vertex = new THREE.Vector3(), strip = new Float32Array(9 * 3);
    for (let i = 0; i < 9; i++) {
      vertex.fromBufferAttribute(pose.attributes.position, (32 + i) * 17).toArray(strip, i * 3);
    }
    return strip;
  }
  return { wrist, weights: fingers.morphTargetInfluences, open: underside(poses[1]),
    pressed: underside(poses[2]), ember: material.ember.value };
}

// One clock drives the finger, the key and its light. Contact comes early
// because the panel is already opening. Everything rests again before .95 s.
export const CONTACT = .2, DONE = .9;
const BOTTOM = .29, HOLD = .4, LIFT = .54;
const ease = t => { const u = Math.min(1, Math.max(0, t)); return u * u * (3 - 2 * u); };

// Key compression, from 0 at rest to 1 against its stop.
export function strokeAt(t) {
  if (!(t > CONTACT) || t >= LIFT) return 0;
  return t < HOLD ? ease((t - CONTACT) / (BOTTOM - CONTACT)) : 1 - ease((t - HOLD) / (LIFT - HOLD));
}
// The gasket acknowledges the input at once and flares under the finger.
export function glowAt(t) {
  if (!(t >= 0) || t >= DONE) return 0;
  const fade = 1 - ease((t - LIFT) / (DONE - LIFT));
  return (.2 * ease(t / .05) + .8 * ease((t - CONTACT + .02) / .08)) * fade;
}
// Distance from the key along the approach, 1 out of view and 0 in contact.
export function awayAt(t) {
  if (!(t > 0) || t >= DONE) return 1;
  if (t < CONTACT) return (1 - t / CONTACT) ** 2;
  return t <= LIFT ? 0 : ease((t - LIFT) / (DONE - LIFT)) ** 1.4;
}

const FAR = 2.45, NEAR = .45;
const elbow = new THREE.Vector3(.29, -.36, -.12);
const [aim, back, side, tail, press, contact] = Array.from({ length: 6 }, () => new THREE.Vector3());
const basis = new THREE.Matrix4();

// Solve the wrist in eye space so one point of the finger pad meets the key.
// A key two strides away is beyond a real arm. The whole arm is therefore
// scaled about the eye: it looks exactly like an arm of true proportions, yet
// the pad meets the key in the world. Nothing is stretched. Beyond that range,
// or facing away, there is no solution and the console answers alone.
export function solveReach(point, normal, pad, bend, out, limit = FAR) {
  const distance = point.length();
  if (!(distance > NEAR && distance < limit) || point.z > -.6 * distance) return false;
  press.copy(normal).negate();
  if (press.dot(point) < .4 * distance) return false;
  const span = THREE.MathUtils.clamp(.36 + .12 * distance, .46, .64);
  out.scale = distance / span;
  aim.copy(point).divideScalar(out.scale).sub(elbow).normalize();
  // Keep the pad under the finger: neither a poke with the nail nor a slap.
  const lean = Math.acos(THREE.MathUtils.clamp(aim.dot(press), -1, 1));
  // Keep the curled fingers behind the pad even before the wrist rolls in.
  const wanted = THREE.MathUtils.clamp(lean, .72, .88) - bend;
  side.copy(aim).addScaledVector(press, -aim.dot(press)).normalize();
  aim.copy(press).multiplyScalar(Math.cos(wanted)).addScaledVector(side, Math.sin(wanted));
  back.copy(normal).addScaledVector(aim, -normal.dot(aim)).normalize();
  tail.copy(aim).negate();
  side.crossVectors(back, tail);
  out.quaternion.setFromRotationMatrix(basis.makeBasis(side, back, tail));
  // Deepest pad vertex along the press, in the frame of the hand.
  const py = press.dot(back), pz = press.dot(tail);
  let deepest = -Infinity;
  for (let i = 0; i < pad.length; i += 3) {
    const depth = pad[i + 1] * py + pad[i + 2] * pz;
    if (depth > deepest) { deepest = depth; contact.set(pad[i], pad[i + 1], pad[i + 2]); }
  }
  out.position.copy(point).sub(contact.multiplyScalar(out.scale * .001).applyQuaternion(out.quaternion));
  return true;
}

export function createHands(camera) {
  const { wrist: right, weights, open, pressed, ember } = makeGlove();
  const pad = new Float32Array(open.length);
  const left = right.clone();
  left.scale.x *= -1;
  const rig = new THREE.Group();
  rig.name = 'Pilot gloves';
  rig.visible = false;
  rig.add(left, right);
  camera.add(rig);

  let phase = 0, stride = 0, reach = 0, hold = 0;
  let target = null, clock = Infinity;
  const point = new THREE.Vector3(), normal = new THREE.Vector3(), turn = new THREE.Quaternion();
  const solved = { scale: 1, position: new THREE.Vector3(), quaternion: new THREE.Quaternion() };
  const relaxed = new THREE.Quaternion().setFromEuler(new THREE.Euler(-.5, .1, .5, 'YXZ'));

  function pose(hand, side, swing, point) {
    const walking = stride * (1 - point);
    const forward = walking * (.5 + .5 * swing);
    const arc = point * (1 - point);
    hand.position.set(
      side * (.295 - .036 * forward - .095 * point),
      -.435 + .121 * walking + .052 * forward + .196 * point + .07 * arc,
      -.316 - .088 * forward - .131 * point
    );
    hand.rotation.set(.1 + .075 * forward + .05 * point, side * (.19 + .08 * forward + .28 * point),
      side * (.52 - .32 * point + .07 * walking * swing), 'YXZ');
    hand.scale.set(side * .001, .001, .001);
  }
  function extend(amount, load = 0) {
    weights[0] = 1 - Math.abs(2 * amount - 1);
    weights[1] = Math.max(0, 2 * amount - 1) - load;
    weights[2] = load;
  }
  // Follow the live camera, so a turn of the head never drags the finger off.
  function solve(depth, load, limit) {
    turn.copy(camera.quaternion).invert();
    point.copy(target.point).addScaledVector(target.normal, -target.travel * depth)
      .sub(camera.position).applyQuaternion(turn);
    normal.copy(target.normal).applyQuaternion(turn);
    for (let i = 0; i < pad.length; i++) pad[i] = lerp(open[i], pressed[i], load);
    return solveReach(point, normal, pad, .1 * load, solved, limit);
  }
  function operate() {
    const away = awayAt(clock), depth = strokeAt(clock);
    // The hard stop takes the full weight. Ease the wrist back a little
    // while holding the key down, then let its spring return the hand.
    const load = depth * (1 - .35 * smoothstep(clock, BOTTOM, HOLD));
    // A gesture that has begun may finish while the pilot drifts back.
    if (!solve(depth, load, FAR + .5)) return false;
    const { scale, position, quaternion } = solved;
    right.scale.setScalar(.001 * scale);
    right.quaternion.copy(quaternion).slerp(relaxed, .62 * away);
    // Descend on the key's own axis over the last few centimetres.
    right.position.copy(position).addScaledVector(normal, .085 * scale * Math.sqrt(away));
    right.position.x += .2 * scale * away;
    right.position.y -= .3 * scale * away;
    right.position.z += .1 * scale * away;
    extend(1 - smoothstep(away, .045, .8) * .65, load);
    ember.set(point.x, point.y, point.z, 9 * glowAt(clock));
    return true;
  }
  function reset() {
    phase = hold = reach = stride = 0;
    clock = Infinity;
    target = null;
    weights.fill(0);
    ember.w = 0;
    rig.visible = false;
  }
  // The two decks never render together. Move the gloves with the pilot,
  // retaining the finger morph buffers and the textile already on the GPU.
  // Only the station owns the materials and can dispose them.
  function recall() {
    if (rig.parent === camera) return;
    reset();
    camera.add(rig);
  }
  const controls = {
    reset,
    recall,
    lend(view) {
      if (rig.parent !== camera || view === camera || !view?.isCamera) throw new Error('Pilot gloves unavailable');
      reset();
      view.add(rig);
      return {
        reset, update: controls.update,
        release() { if (rig.parent === view) recall(); },
      };
    },
    // With a key anchor, report whether the finger will land on it.
    use(anchor) {
      if (!anchor?.point) { hold = .25; return false; }
      if (clock < DONE) return false;
      target = anchor;
      if (!solve(0, 0)) { target = null; return false; }
      clock = reach = hold = 0;
      return true;
    },
    update(time, dt, speed, visible) {
      if (!visible) { reset(); return; }
      const step = THREE.MathUtils.clamp(dt, 0, .1);
      const gait = THREE.MathUtils.clamp(speed / 1.8, 0, 1);
      phase = (phase + step * (4 + 2.8 * gait)) % tau;
      stride = THREE.MathUtils.damp(stride, gait, 10, step);
      reach = THREE.MathUtils.damp(reach, hold > 0 ? 1 : 0, hold > 0 ? 18 : 10, step);
      hold = Math.max(0, hold - step);
      if (target) {
        clock += step;
        if (clock >= DONE || !operate()) { target = null; clock = Infinity; }
      }
      rig.visible = Boolean(target) || stride + reach > .003;
      if (!rig.visible) return;
      const swing = Math.sin(phase);
      pose(left, -1, -swing, 0);
      left.visible = stride > .003;
      if (target) return;
      ember.w = 0;
      pose(right, 1, swing, reach);
      extend(smoothstep(reach, .05, .93));
    },
  };
  return controls;
}
