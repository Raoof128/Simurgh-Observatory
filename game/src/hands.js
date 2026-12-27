import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const tau = 2 * Math.PI;
const { sin, cos } = Math;
const { smoothstep, lerp } = THREE.MathUtils;
const hide = 0x494249, charcoal = 0x35323a, bone = 0xcab69e;
const navy = 0x112951, gold = 0xe7a351, thread = 0xf2d39d;

// Local, tileable grain. Use the same relief for the dye and bump so valleys
// stay dark as the hand turns from the window light into the hangar.
function textile(woven) {
  const size = 128;
  const pixels = new Uint8Array(size * size * 4);
  let seed = 1949;
  function noise() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const cells = Array.from({ length: 256 }, () => [noise(), noise()]);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let grain;
      if (woven) {
        grain = .55 + .21 * cos(tau * (x + y) / 8) + .17 * sin(tau * (x - y) / 4);
      } else {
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
        grain = .15 + .65 * smoothstep(second - first, 0, .26);
      }
      const value = 150 + Math.floor(76 * grain + 28 * noise());
      const offset = (y * size + x) * 4;
      pixels[offset] = pixels[offset + 1] = pixels[offset + 2] = value;
      pixels[offset + 3] = 255;
    }
  }
  const map = new THREE.DataTexture(pixels, size, size);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.generateMipmaps = true;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.magFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  return new THREE.MeshStandardMaterial({
    vertexColors: true, map, bumpMap: map, bumpScale: woven ? .00044 : .00072,
    roughness: woven ? .79 : .58, metalness: .04,
  });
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

function gauntlet(leather, brass) {
  leather.push(surface(48, 29, (u, _, row) => {
    if (row === 29) return [new THREE.Vector3(0, 0, -97), hide, .53, u * 8, 3.6];
    const v = row / 28;
    const d = -9 + v * 111, a = tau * (u - .5);
    const point = palmPoint(a, d);
    // The outer knuckles sit slightly behind the index and middle.
    point.z += smoothstep(d, 78, 102) * (4 + 10 * (point.x / 44) ** 2 + point.x * .08);
    return [point, hide, .96 - .37 * smoothstep(d, 79, 102), u * 8, d / 30];
  }));

  // Curved, upholstered insert with a pale wrap running down the thumb side.
  function panel(u, v) {
    const a = lerp(-1.19 + .27 * v, 1.08 - .14 * v, u);
    const d = lerp(-1, 75 + 12 * sin(Math.PI * u), v);
    const puff = sin(u * Math.PI) * sin(v * Math.PI);
    return palmPoint(a, d, 1.25 + 2.35 * puff);
  }
  function shield(u, v) {
    const inset = .23 + .1 * (1 - smoothstep(v, .1, .85));
    return panel(lerp(inset, .99, u), lerp(.17 + .18 * (1 - u) ** 3, 1, v));
  }
  leather.push(surface(28, 20, (u, v) => [panel(u, v), bone, .84 + .16 * v, u * 3, v * 3]));
  leather.push(surface(22, 18, (u, v) => {
    const p = shield(u, v);
    p.y += 1.1 + sin(u * Math.PI) * sin(v * Math.PI);
    return [p, charcoal, .96, u * 2, v * 2.2];
  }));
  const piping = [
    t => panel(0, t), t => shield(0, t), t => shield(t, 0),
    t => panel(1, t), t => panel(t, 1),
  ];
  for (const path of piping) brass.push(cord(path, 1.35, gold));
  // Recessed saddle stitches follow the raised welt.
  for (let i = 0; i < 18; i++) {
    brass.push(cord(t => panel(.047, (i + .64 * t) / 18), .46, thread, 3));
  }
}

function sleeve(leather, cloth, brass) {
  function band(parts, tint, sections) {
    parts.push(surface(40, sections.length - 1, (u, v, j) => {
      const [z, r, shade = 1] = sections[j], a = tau * (u - .5);
      return [new THREE.Vector3(r * sin(a), .83 * r * cos(a), z), tint, shade, 10 * u, z / 26];
    }));
  }
  band(leather, bone, [
    [24, 42, .6], [18, 45], [15, 45], [12, 43, .62], [11, 41, .35],
    [9, 43, .71], [6, 44], [3, 44], [0, 42], [-3, 35, .42], [-3, 30, .4],
  ]);
  band(cloth, navy, [[59, 43], [56, 49], [52, 50], [21, 47], [18, 45], [18, 40]]);
  for (const [z, r] of [[21, 47], [53, 50]]) {
    band(brass, gold, [[z + 2, r - 2], [z + 1.6, r + 1], [z, r + 2],
      [z - 1.6, r + 1], [z - 2, r - 2]]);
  }
  // Faceted eight-point compass follows the curvature of the cuff.
  const star = surface(16, 1, (u, v) => {
    const i = Math.round(16 * u), r = v * (i % 2 ? 4.8 : 13.1);
    const x = r * cos(u * tau), z = 37 + r * sin(u * tau);
    const radius = 47 + (z - 21) * 3 / 31;
    const y = Math.sqrt(radius * radius - x * x) * .83 + (v ? 1 : 5);
    return [new THREE.Vector3(x, y, z), i % 2 ? 0xbc712c : 0xffd584, 1, u, v];
  }).toNonIndexed();
  star.computeVertexNormals();
  star.setIndex(Array.from({ length: star.attributes.position.count }, (_, i) => i));
  brass.push(star);

  function fold(a, z) {
    const crease = cos(z * .185 + 1.5 * sin(a * 2 + z * .018));
    const r = 45 + (z - 52) * .14 + 2 * sin(3 * a + z * .06) + 4.5 * crease;
    return new THREE.Vector3(r * sin(a), r * .83 * cos(a), z);
  }
  cloth.push(surface(40, 56, (u, v) => {
    const z = 270 - 222 * v, a = tau * (u - .5);
    const p = fold(a, z);
    return [p, navy, .8 + .18 * sin(z * .185 + a), u * 12, z / 28];
  }));
  brass.push(cord(t => fold(-.36, 56 + 210 * t), 1.32, gold, 72));
}

// Integrate tangent angles down each finger so the leather is continuous
// through the hinges. The cross-sections narrow and gather over each joint.
function digit(index, reach) {
  const thumb = index === 4;
  const [x, y, z, radius, length, spread] = [
    [-32, 5, -80, 11.8, 96, -.064], [-10, 6, -84, 12, 101, -.006],
    [12, 4, -80, 11.4, 95, .038], [32, 1, -73, 10.1, 79, .068],
    [-24, -5, -17, 14, 104, -.43],
  ][index];
  const center = new THREE.Vector3(x, y, z);
  const rings = 40;
  const extension = index === 0 ? reach : 0;
  const curl = thumb ? .72 : 1 + .077 * index + (index ? .13 * reach : 0);
  return surface(16, rings, (u, t, j) => {
    const a = tau * (u - .5);
    const first = smoothstep(t, .34, .56), second = smoothstep(t, .65, .81);
    const bend = (.34 + .84 * first + .51 * second) * curl;
    const pitch = lerp(bend, -.055 + .09 * first + .19 * second, extension);
    const yaw = thumb ? spread + (.67 - reach * .29) * first : spread;
    const cp = cos(pitch), sp = sin(pitch), cy = cos(yaw), sy = sin(yaw);
    if (u === 0 && j) {
      const step = length / rings;
      center.x += sy * cp * step;
      center.y -= sp * step;
      center.z -= cy * cp * step;
    }
    const groove = (d) => Math.exp(-((t - d) ** 2) * 2200);
    const seam = groove(.45) + groove(.725);
    const crease = .05 * cos(44 * Math.PI * t + 1.4 * sin(a)) * (groove(.4) + groove(.5) + groove(.675));
    const cap = Math.sqrt(Math.max(0, 1 - Math.max(0, (t - .875) / .125) ** 2));
    const base = thumb ? .68 * (1 - smoothstep(t, 0, .6)) : .21 * (1 - smoothstep(t, 0, .25));
    // Round each root into the palm. This also closes the thenar pad where
    // it projects beyond the base of the thumb during a reach.
    const root = Math.sqrt(1 - Math.min(0, t / .16 - 1) ** 2);
    const r = radius * root * cap * (1 + base - .12 * t - .08 * seam + crease);
    const side = sin(a) * r, top = cos(a) * r * 1.12;
    const p = new THREE.Vector3(center.x + side * cy + top * sy * sp,
      center.y + top * cp, center.z + side * sy - top * cy * sp);
    const shade = (.76 + .24 * cos(a)) * (1 - .45 * seam + crease);
    return [p, t > .725 ? charcoal : hide, shade, u * 3, t * length / 26];
  });
}

function makeGlove() {
  const wrist = new THREE.Group();
  wrist.scale.setScalar(.001);
  const leather = [], cloth = [], brass = [];
  gauntlet(leather, brass);
  sleeve(leather, cloth, brass);
  const skin = textile(false);
  const metal = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .31, metalness: .62 });
  wrist.add(new THREE.Mesh(mergeGeometries(leather), skin),
    new THREE.Mesh(mergeGeometries(cloth), textile(true)),
    new THREE.Mesh(mergeGeometries(brass), metal));

  // Bake intermediate curls to avoid length loss during a straight morph.
  // Both gloves share the same buffers, with independent pose weights.
  const digits = t => mergeGeometries(Array.from({ length: 5 }, (_, i) => digit(i, t)));
  const geometry = digits(0);
  const poses = [digits(1 / 3), digits(2 / 3), digits(1)];
  for (const attr of ['position', 'normal']) {
    geometry.morphAttributes[attr] = poses.map(p => p.attributes[attr]);
  }
  const fingers = new THREE.Mesh(geometry, skin);
  wrist.add(fingers);
  return { wrist, weights: fingers.morphTargetInfluences };
}

export function createHands(camera) {
  const { wrist: right, weights } = makeGlove();
  const left = right.clone();
  left.scale.x *= -1;
  const rig = new THREE.Group();
  rig.name = 'Pilot gloves';
  rig.visible = false;
  rig.add(left, right);
  camera.add(rig);

  let phase = 0, stride = 0, reach = 0, hold = 0;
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
  }
  function reset() {
    phase = hold = reach = stride = 0;
    weights.fill(0);
    rig.visible = false;
  }
  return {
    reset,
    use() { hold = .25; },
    update(time, dt, speed, visible) {
      if (!visible) { reset(); return; }
      const step = THREE.MathUtils.clamp(dt, 0, .1);
      const gait = THREE.MathUtils.clamp(speed / 1.8, 0, 1);
      phase = (phase + step * (4 + 2.8 * gait)) % tau;
      stride = THREE.MathUtils.damp(stride, gait, 10, step);
      reach = THREE.MathUtils.damp(reach, hold > 0 ? 1 : 0, hold > 0 ? 18 : 10, step);
      hold = Math.max(0, hold - step);
      rig.visible = stride + reach > .003;
      if (!rig.visible) return;
      const swing = Math.sin(phase);
      pose(left, -1, -swing, 0);
      pose(right, 1, swing, reach);
      const extension = smoothstep(reach, .05, .93) * weights.length;
      for (let i = 0; i < weights.length; i++) {
        weights[i] = Math.max(0, 1 - Math.abs(extension - i - 1));
      }
    },
  };
}
