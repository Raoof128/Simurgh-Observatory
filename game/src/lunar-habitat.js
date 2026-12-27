import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const TAU = 2 * Math.PI;
const stages = ['relay', 'witness', 'core', 'secure'];
const graphite = 0x19232e, ink = 0x080f16, steel = 0x546675, aluminium = 0xa9b8c4;
const shell = 0xe3dfcb, saffron = 0xefab2e, brass = 0xb67238, stripe = 0xf3deac;
const ice = 0x86e5ff, amber = 0xffa74d;

// A four-metre die with four individually worn plates. The same fastener
// pattern wraps across tiles, even at oblique angles on the approach.
function deckSkin() {
  const n = 512, bytes = new Uint8Array(n * n * 4);
  let seed = 81;
  const noise = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const dust = Float32Array.from({ length: 256 }, noise);
  for (let z = 0; z < n; z++) {
    const grain = (noise() - .5) * 5;
    for (let x = 0; x < n; x++) {
      const u = x & 255, v = z & 255;
      const a = Math.min(u, 255 - u), b = Math.min(v, 255 - v);
      const edge = Math.min(a, b, (a + b - 9) * .7);
      const plate = (x >> 8) + 2 * (z >> 8);
      const sx = x >> 5, sy = z >> 5;
      const next = (sx + 1) & 15, row = sy * 16, below = ((sy + 1) & 15) * 16;
      const tx = (x & 31) / 32, ty = (z & 31) / 32;
      const soil = (dust[row + sx] * (1 - tx) + dust[row + next] * tx) * (1 - ty)
        + (dust[below + sx] * (1 - tx) + dust[below + next] * tx) * ty;
      let value = 72 + plate * 3 + grain + noise() * 15 + (soil - .5) * 24;
      if (edge < 3) value = edge < 1.5 ? 17 : 128;
      else if (edge < 14) value += noise() * (15 - edge);
      if (a < 22 && b < 22) {
        const bolt = (a - 15) ** 2 + (b - 15) ** 2;
        if (bolt < 23) value = bolt > 12 || a === 15 ? 21 : 139;
      }
      if (plate === 1 && a < 70 && a > 27 && b > 53) {
        if (v % 11 < 5) value = a > 29 && a < 68 ? 29 : 52;
        else if (v % 11 === 5) value = 131;
      }
      const i = 4 * (z * n + x);
      bytes[i] = value;
      bytes[i + 1] = value + 8;
      bytes[i + 2] = value + 14;
      bytes[i + 3] = 255;
    }
  }
  const map = new THREE.DataTexture(bytes, n, n);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(7, 7);
  map.colorSpace = THREE.SRGBColorSpace;
  map.generateMipmaps = true;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.anisotropy = 4;
  map.needsUpdate = true;
  return map;
}

// Stencil paths use single-digit coordinates on a 4 × 6 grid. Die-cut
// lettering stays sharp independent of device fonts, DPI and locale.
const glyphs = {
  '0': '103041453616050110 1432', '1': '022026 0646', '2': '011030414223040646',
  '3': '003041423343453606 1333',
  A: '060110304146 0343', B: '060030414233034344453606', C: '401001051646',
  D: '06002042442606', E: '40000646 0333', I: '0040 2026 0646',
  K: '0006 4004 1346', L: '000646', N: '06004640', O: '103041453616050110',
  P: '06003041423303', R: '06003041423303 2346', S: '40100102133344453606',
  T: '0040 2026', U: '000516364540', V: '000216364240', W: '00061623364640',
  Y: '0023 402326',
};

// Use a single draw per combination of shape and finish, including the
// hundreds of rail clips, exposed fasteners and narrow stencil strokes.
function fabrication(root) {
  const batches = new Map();
  const cube = new THREE.BoxGeometry();
  const bevel = new RoundedBoxGeometry(1, 1, 1, 1, .09);
  const pipe = new THREE.CylinderGeometry(1, 1, 1, 12);
  const drum = new THREE.CylinderGeometry(1, 1, 1, 48);
  const dome = new THREE.SphereGeometry(1, 32, 14, 0, TAU, 0, Math.PI / 2);
  const metal = new THREE.MeshStandardMaterial({ roughness: .52, metalness: .39 });
  const glaze = new THREE.MeshStandardMaterial({ roughness: .21, metalness: .53 });
  const lamps = new THREE.MeshBasicMaterial({ toneMapped: false });
  const yAxis = new THREE.Vector3(0, 1, 0);
  const temp = new THREE.Object3D();
  function put(shape, mat, color, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0) {
    temp.position.set(x, y, z);
    temp.scale.set(w, h, d);
    if (rx?.isQuaternion) temp.quaternion.copy(rx);
    else temp.rotation.set(rx, ry, rz, 'YXZ');
    temp.updateMatrix();
    let byShape = batches.get(mat);
    if (!byShape) batches.set(mat, byShape = new Map());
    let parts = byShape.get(shape);
    if (!parts) byShape.set(shape, parts = []);
    parts.push({ matrix: temp.matrix.clone(), color });
  }
  const box = (color, ...args) => put(cube, metal, color, ...args);
  const casing = (color, ...args) => put(bevel, metal, color, ...args);
  const window = (color, ...args) => put(cube, glaze, color, ...args);
  const glow = (color, ...args) => put(cube, lamps, color, ...args);
  const signal = (mat, ...args) => put(cube, mat, 0xffffff, ...args);
  function cylinder(color, x, y, z, radius, height, rx = 0, rz = 0) {
    put(radius < .33 ? pipe : drum, metal, color, x, y, z, radius, height, radius, rx, 0, rz);
  }
  const vault = (color, x, y, z, r, h) => put(dome, metal, color, x, y, z, r, h, r);
  function rod(color, radius, from, to) {
    const a = new THREE.Vector3(...from), b = new THREE.Vector3(...to);
    const mid = a.clone().lerp(b, .5), delta = b.sub(a);
    const span = delta.length();
    const q = new THREE.Quaternion().setFromUnitVectors(yAxis, delta.normalize());
    put(pipe, metal, color, mid.x, mid.y, mid.z, radius, span, radius, q);
  }
  function label(text, cx, y, z, height, paint = ink) {
    const scale = height / 6;
    let left = cx - (text.length * 6 - 2) * scale * .5;
    for (const ch of text) {
      if (ch !== ' ') for (const path of glyphs[ch].split(' ')) {
        for (let i = 2; i < path.length; i += 2) {
          const x1 = +path[i - 2], y1 = +path[i - 1], x2 = +path[i], y2 = +path[i + 1];
          const length = Math.hypot(x2 - x1, y2 - y1);
          if (!length) continue;
          const px = left + (x1 + x2) * .5 * scale;
          const py = y + (3 - (y1 + y2) * .5) * scale;
          const az = Math.atan2(y1 - y2, x2 - x1);
          box(paint, px, py, z, (length + .58) * scale, scale * .88, .009, 0, 0, az);
        }
      }
      left += scale * 6;
    }
  }
  function finish() {
    const pigment = new THREE.Color();
    for (const [mat, byShape] of batches) {
      for (const [shape, parts] of byShape) {
        const mesh = new THREE.InstancedMesh(shape, mat, parts.length);
        mesh.name = mat.name || 'Lunar hardware';
        parts.forEach(({ matrix, color }, i) => {
          mesh.setMatrixAt(i, matrix);
          mesh.setColorAt(i, pigment.setHex(color));
        });
        mesh.castShadow = mat === metal;
        mesh.receiveShadow = mat === metal || mat === glaze;
        root.add(mesh);
      }
    }
    batches.clear();
  }
  return { box, casing, window, glow, signal, cylinder, rod, vault, label, finish };
}

function platform(root, kit, stagesLit) {
  const { box, cylinder, rod, signal, glow } = kit;
  const deck = new THREE.Mesh(new THREE.PlaneGeometry(28.4, 29.4),
    new THREE.MeshStandardMaterial({ map: deckSkin(), roughness: .72, metalness: .2 }));
  deck.name = 'Dust-scored service deck';
  deck.rotation.x = -Math.PI / 2;
  deck.position.z = 1.5;
  deck.receiveShadow = true;
  root.add(deck);
  box(graphite, 0, -.28, 1.5, 28.5, .55, 29.5);
  for (const s of [-1, 1]) {
    const x = s * 14.14, z = 1.5 + s * 14.64;
    box(ink, x, .076, 1.5, .13, .16, 29.3);
    box(ink, 0, .076, z, 28.26, .16, .13);
    for (const h of [.49, 1.02]) {
      const color = h > 1 ? saffron : steel;
      rod(color, .035, [x, h, -13.14], [x, h, 16.14]);
      rod(color, .035, [-14.14, h, z], [14.14, h, z]);
    }
    for (let i = 0; i < 15; i++) {
      const px = i * 2 - 14, pz = i * 2 - 12.5;
      cylinder(steel, x, .52, pz, .048, 1.05);
      cylinder(steel, px, .52, z, .048, 1.05);
      if (i % 2 === 0) {
        glow(amber, x, 1.05, pz, .08, .05, .10);
        glow(amber, px, 1.05, z, .10, .05, .08);
      }
    }
  }
  // Recessed double tracks and directional chevrons read from either end.
  // Each circuit has a dedicated material, so an objective never moves a mesh.
  function track(stage, x1, z1, x2, z2) {
    const yaw = Math.atan2(x2 - x1, z2 - z1), s = Math.sin(yaw), c = Math.cos(yaw);
    const length = Math.hypot(x2 - x1, z2 - z1);
    for (const side of [-1, 1]) {
      const x = (x1 + x2) / 2 + side * .62 * c, z = (z1 + z2) / 2 - side * .62 * s;
      box(ink, x, .003, z, .16, .004, length, 0, yaw);
      signal(stagesLit[stage], x, .007, z, .047, .005, length - .05, 0, yaw);
      for (let k = .52; k < length - .34; k += 1.48) {
        signal(stagesLit[stage], x1 + s * k + side * .14 * c, .012,
          z1 + c * k - side * .14 * s, .061, .006, .39, 0, yaw - side * .99);
      }
    }
  }
  track(0, -1.6, 9.6, -8, 4.65);
  track(1, -7.6, 4.15, 7.6, 4.15);
  track(2, 7.93, 3.95, 4, 3.95);
  track(2, 4, 3.95, .21, -6.48);

  for (let i = 0; i < 64; i++) {
    const a = TAU * i / 64;
    const s = Math.sin(a), c = Math.cos(a);
    box(i % 8 < 2 ? saffron : shell, 3.41 * s, .005, 12 + 3.41 * c,
      .327, .006, .104, 0, a);
    if (i % 4 === 0) {
      box(graphite, 3.65 * s, .005, 12 + 3.65 * c, .45, .006, .24, 0, a);
      glow(ice, 3.65 * s, .011, 12 + 3.65 * c, .32, .007, .073, 0, a);
    }
  }
  for (const s of [-1, 1]) {
    box(stripe, s * .94, .006, 12, .20, .006, 2.83);
    box(stripe, 0, .006, 12 + s * .07, 1.7, .006, .14);
  }
}

function serverRows(kit, channels) {
  const { box, casing, window, glow, signal, rod, label } = kit;
  // Modules have a local +Z front. The two long aisles turn inward, behind
  // the safety rails. Their coolant and telemetry buses share service trunks.
  function row(ox, oz, yaw, count, tall) {
    const c = Math.cos(yaw), s = Math.sin(yaw), w = count * 1.59, h = tall ? 5.5 : 3.65;
    function panel(fn, paint, x, y, z, width, height, depth) {
      fn(paint, ox + c * x + s * z, y, oz - s * x + c * z, width, height, depth, 0, yaw);
    }
    panel(box, graphite, 0, h / 2, -.22, w + .19, h + .3, 1.19);
    panel(casing, saffron, 0, h + .12, -.10, w + .35, .41, 1.26);
    panel(box, ink, 0, h - .19, .42, w, .18, .18);
    const at = (x, y, z) => [ox + c * x + s * z, y, oz - s * x + c * z];
    for (let j = 0; j < 2; j++) {
      const dy = h + .47 + j * .31;
      rod(j ? brass : aluminium, .12, at(-w / 2, dy, 0), at(w / 2, dy, 0));
      for (const side of [-1, 1]) {
        const x = side * (w * .5 + .28 + .31 * j);
        rod(j ? brass : aluminium, .12, at(side * w / 2, dy, 0), at(x, dy - .25, 0));
        rod(j ? brass : aluminium, .12, at(x, dy - .25, 0), at(x, -.32, 0));
      }
    }
    for (let k = 0; k < count; k++) {
      const x = (k - count / 2 + .5) * 1.59;
      panel(casing, steel, x, h / 2, .33, 1.54, h - .66, .46);
      panel(window, 0x0b1d30, x, h / 2, .559, 1.33, h - .91, .028);
      panel(box, aluminium, x - .666, h / 2, .595, .032, h - .93, .036);
      panel(box, brass, x + .594, h - .91, .598, .064, .61, .06);
      panel(glow, ice, x, h - .323, .60, .36, .044, .08);
      for (let j = 0; j < (tall ? 16 : 10); j++) {
        const y = .66 + j * .26, channel = (k + j * 7 + (j >> 2)) % 3;
        panel(box, j % 4 ? 0x273743 : steel, x, y, .58, 1.12, .158, .03);
        panel(box, ink, x + .16, y, .601, .64, .105, .017);
        panel(signal, channels[channel], x - .405, y, .606, .12, .037, .022);
        panel(signal, channels[(channel + 1) % 3], x - .28, y, .606, .036, .037, .022);
      }
    }
  }
  for (const side of [-1, 1]) {
    row(side * 15.45, -4, -side * Math.PI / 2, 8, false);
    row(side * 9.1, -14.99, 0, 5, true);
    box(steel, side * 9.1, 5.61, -14.11, 4.7, .63, .11);
    label(side < 0 ? 'DATA 01' : 'DATA 02', side * 9.1, 5.62, -14.045, .41, shell);
  }
}

function infrastructure(kit) {
  const { box, casing, cylinder, vault, glow, rod, window } = kit;
  // Pairs of insulated pressure cans, steel hoops and radiator combs.
  for (const side of [-1, 1]) {
    const x = side * 19;
    cylinder(graphite, x, 1.33, 7, 2.16, 8.3, Math.PI / 2);
    for (let k = 0; k < 7; k++) {
      const z = 3.4 + k * 1.2;
      cylinder(k % 3 ? saffron : shell, x, 1.33, z, 2.22, 1.08, Math.PI / 2);
      cylinder(aluminium, x, 1.33, z + .564, 2.25, .075, Math.PI / 2);
      window(ink, x - side * 2.19, 1.55, z, .18, .77, .68);
      glow(amber, x - side * 2.29, 1.71, z, .04, .076, .43);
    }
    for (let j = 0; j < 3; j++) {
      const z = -20 - 9.6 * j;
      const dx = side * (20 + 6 * j), r = 4.5 - .38 * j;
      cylinder(steel, dx, 1, z, r, 3.19);
      vault(j === 0 ? shell : aluminium, dx, 2.6, z, r, 2.59);
      cylinder(brass, dx, 2.65, z, r + .11, .29);
      for (let i = 0; i < 24; i++) {
        const a = TAU * i / 24;
        glow(amber, dx + r * Math.sin(a), 1.68, z + r * Math.cos(a), .66, .29, .08, 0, a);
      }
    }
    for (let k = 0; k < 12; k++) {
      const z = -14 + k * 1.93;
      casing(aluminium, side * 24, 3, z, 4.5, 6.3, .27, 0, 0, -side * .34);
      box(steel, side * 24.24, 3, z, 4.3, 6.7, .07, 0, 0, -side * .34);
    }
  }
  for (const [x, z, h] of [[-12, -23, 10], [-14, -24, 7], [21, -18, 9], [8, 24, 14]]) {
    for (const side of [-1, 1]) {
      rod(aluminium, .066, [x + side * .6, 0, z], [x, h, z]);
    }
    for (let j = 0; j < 8; j++) {
      const a = .57 * (1 - j / 8);
      rod(steel, .048, [x - a, h * j / 8, z], [x + a, h * (j + 1) / 8, z]);
    }
    cylinder(graphite, x, h - .24, z, .38, .51);
    cylinder(aluminium, x, h + .87, z, .06, 2);
    glow(0xff6a3d, x, h + 1.91, z, .13, .2, .13);
  }
}

function consoles(kit, stagesLit, channels) {
  const { box, casing, cylinder, glow, window, signal, label, rod } = kit;
  for (const [i, name] of ['01 RELAY', '02 WITNESS', '03 VESPER'].entries()) {
    const x = [-8, 8, 0][i], z = i === 2 ? -9 : 2;
    const lamp = stagesLit[i];
    casing(ink, x, .09, z, 3.24, .17, 2.12);
    casing(steel, x, .20, z, 3.12, .11, 2.00);
    casing(graphite, x, .99, z - .27, 2.94, 1.56, 1.25);
    for (const s of [-1, 1]) {
      casing(saffron, x + s * 1.28, 1.21, z + .12, .38, 2.09, 1.13);
      cylinder(steel, x + s * 1.49, 1.16, z - .58, .095, 2.3);
      signal(lamp, x + s * 1.279, 1.29, z + .693, .074, 1.17, .028);
      box(ink, x + s * 1.28, .51, z + .693, .24, .25, .035);
      for (let j = 0; j < 3; j++) {
        cylinder(aluminium, x + s * 1.28, .45 + j * .06, z + .716, .017, .014, Math.PI / 2);
      }
    }
    casing(graphite, x, 2.037, z + .32, 3.14, .61, .7);
    box(shell, x, 2.055, z + .681, 2.79, .384, .033);
    label(name, x, 2.055, z + .702, .252);
    signal(lamp, x, 2.319, z + .522, 2.31, .067, .33);
    for (const s of [-1, 1]) {
      cylinder(aluminium, x + s * 1.46, 2.058, z + .687, .049, .043, Math.PI / 2);
    }
    if (i === 2) continue;
    casing(steel, x, .61, z + .52, 2.06, .84, .47);
    for (let j = 0; j < 13; j++) box(ink, x + (j - 6) * .135, .62, z + .76, .069, .38, .045);
    casing(brass, x, 1.078, z + .63, 2.19, .145, .85);
    for (let j = 0; j < 9; j++) {
      const px = x - .82 + j * .204;
      box(ink, px, 1.161, z + .894, .152, .035, .153);
      signal(lamp, px, 1.184, z + .894, .078, .014, .075);
    }
    if (i === 0) {
      window(0x0c3246, x, 1.456, z + .47, 2.10, .55, .15);
      // Four distinct contact lanes and their returning echoes.
      for (let j = 0; j < 37; j++) {
        const t = j / 36, amp = (.02 + Math.pow(Math.sin(t * Math.PI * 4), 8) * .071);
        const value = Math.sin(t * TAU * 6) * amp;
        glow(ice, x + (t - .5) * 1.87, 1.55 + value, z + .553, .039, .027, .01);
        signal(lamp, x + (t - .5) * 1.87, 1.34 - value * .67, z + .553, .04, .034, .01);
      }
      // Stepped antenna with crossed outriggers, inside the console footprint.
      for (const s of [-1, 1]) {
        cylinder(brass, x + s * .74, 2.95, z - .35, .044, 2.17);
        rod(steel, .048, [x + s * .73, 2.54, z - .35], [x, 3.98, z - .35]);
        signal(lamp, x + s * .74, 4.02, z - .35, .11, .091, .11);
      }
      cylinder(aluminium, x, 3.47, z - .35, .092, 2.88);
      for (let j = 0; j < 5; j++) {
        rod(steel, .048, [x - 1 + j * .13, 3.27 + j * .28, z - .35],
          [x + 1 - j * .13, 3.27 + j * .28, z - .35]);
      }
    } else {
      // The two witness recorders are separately sealed and powered.
      for (const s of [-1, 1]) {
        const px = x + s * .535;
        casing(steel, px, 1.469, z + .505, 1.015, .55, .315);
        window(ink, px, 1.494, z + .675, .86, .34, .08);
        for (let j = 0; j < 5; j++) {
          signal(channels[j % 3], px - .27 + .135 * j, 1.495, z + .721, .075, .17, .014);
        }
        cylinder(graphite, px, 2.748, z - .48, .52, .67, Math.PI / 2);
        cylinder(aluminium, px, 2.748, z - .137, .442, .076, Math.PI / 2);
        cylinder(ink, px, 2.748, z - .083, .282, .092, Math.PI / 2);
        cylinder(brass, px, 2.748, z - .034, .134, .11, Math.PI / 2);
        signal(lamp, px, 2.748, z + .03, .104, .104, .061);
      }
    }
  }
}

function coreHousing(kit, live, latch) {
  const { box, cylinder, casing, rod, glow, signal } = kit;
  // The split antenna behind the iris frames the core from the arrival pad.
  // Keep its upper right quadrant open so Earth stays clear of the machinery.
  for (const side of [-1, 1]) {
    const x = side * 1.38;
    casing(graphite, x, 3.08, -9.46, .49, 5.83, .96);
    for (let j = 0; j < 8; j++) {
      const y = 2.35 + j * .46;
      box(j % 3 ? steel : brass, x, y, -9.10, .499, .32, .46);
      signal(live, x, y, -8.861, .066, .17, .033);
    }
    cylinder(aluminium, x, 6.14, -9.56, .09, 1.4);
    cylinder(brass, x, 6.76, -9.56, .16, .17);
    glow(amber, x, 6.94, -9.56, .064, .18, .064);
    for (let j = 0; j < 19; j++) {
      const a = side * (.46 + j * .117), r = 5.38;
      const dx = Math.sin(a), dy = Math.cos(a);
      box(j % 4 ? steel : brass, r * dx, 4.85 + r * dy, -20.25,
        .598, .72, 1.6, 0, 0, -a);
      signal(live, 5.17 * dx, 4.85 + 5.17 * dy, -19.437, .42, .091, .054, 0, 0, -a);
      if (j % 3 === 0) {
        box(shell, r * dx, 4.85 + r * dy, -20.25, .13, .86, 1.73, 0, 0, -a);
      }
    }
    rod(steel, .3, [side * 6, -.25, -20], [side * 4.79, 6.8, -20]);
    rod(graphite, .46, [side * 2.7, -.21, -20], [side * 5.1, 5.2, -20]);
  }
  cylinder(ink, 0, 3.82, -9.311, 1.50, 1.22, Math.PI / 2);
  cylinder(brass, 0, 3.82, -8.702, 1.4, .17, Math.PI / 2);
  cylinder(steel, 0, 3.82, -8.589, 1.34, .14, Math.PI / 2);
  cylinder(ink, 0, 3.82, -8.484, 1.12, .13, Math.PI / 2);
  for (let j = 0; j < 48; j++) {
    const a = TAU * j / 48, x = Math.sin(a), y = Math.cos(a);
    box(j % 4 ? aluminium : brass, 1.29 * x, 3.82 + 1.29 * y, -8.49,
      .076, j % 4 ? .115 : .21, .11, 0, 0, -a);
    signal(live, 1.146 * x, 3.82 + 1.146 * y, -8.443, .119, .046, .04, 0, 0, -a);
  }
  // Socket wall, two extraction rails, four blind-mate contacts.
  casing(graphite, 0, .966, -8.95, 2.13, 1.39, .566);
  box(ink, 0, 1.016, -8.65, 1.85, 1.123, .063);
  for (const s of [-1, 1]) {
    box(aluminium, s * .858, .59, -8.542, .126, .12, .45);
    signal(latch, s * .971, 1.03, -8.603, .061, .77, .146);
    // Contacts sit behind the fitted cover, emerging as the drawer drops.
    for (const y of [.94, 1.29]) cylinder(brass, .57 * s, y, -8.612, .079, .042, Math.PI / 2);
  }
}

function batteryDrawer(root, latch, live) {
  const drawer = new THREE.Group();
  drawer.name = 'Vesper removable battery';
  root.add(drawer);
  const { box, casing, cylinder, label, signal, finish } = fabrication(drawer);
  casing(saffron, 0, 0, 0, 1.58, .79, .57);
  casing(ink, 0, 0, .243, 1.50, .704, .149);
  box(stripe, 0, .151, .323, 1.25, .244, .028);
  label('BATTERY', 0, .15, .342, .157);
  for (const s of [-1, 1]) {
    for (let j = 0; j < 5; j++) box(steel, .789 * s, .008, -.21 + j * .092, .031, .622, .047);
    box(steel, s * .477, -.117, .379, .12, .221, .158);
    cylinder(aluminium, s * .477, -.116, .455, .039, .034, Math.PI / 2);
    signal(latch, .666 * s, -.11, .326, .062, .27, .044);
  }
  cylinder(brass, 0, -.115, .455, .073, .97, 0, Math.PI / 2);
  signal(latch, 0, -.115, .514, .72, .059, .047);
  for (let j = 0; j < 5; j++) {
    signal(live, -.194 + .097 * j, -.25, .329, .069, .045, .045);
  }
  finish();
  return drawer;
}

function aperture(root, live) {
  const lens = new THREE.Mesh(new THREE.CircleGeometry(.95, 64), live);
  lens.name = 'Vesper lens';
  lens.position.set(0, 3.82, -8.396);
  root.add(lens);
  const bezel = new THREE.Mesh(new THREE.RingGeometry(.93, 1.114, 64),
    new THREE.MeshStandardMaterial({ color: brass, metalness: .54, roughness: .36 }));
  bezel.name = 'Vesper bezel';
  bezel.position.set(0, 3.82, -8.275);
  root.add(bezel);
  const eye = new THREE.Mesh(new THREE.SphereGeometry(.30, 24, 12),
    new THREE.MeshStandardMaterial({ color: ink, metalness: .45, roughness: .14 }));
  eye.name = 'Vesper pupil';
  eye.position.set(0, 3.82, -8.381);
  eye.scale.z = .103;
  root.add(eye);

  // Overlapping leaves pivot about individual pins behind the bronze bezel.
  // The small axial stagger keeps the seam order stable with the far camera.
  const shape = new THREE.Shape();
  shape.moveTo(-.88, 0);
  shape.lineTo(.12, -.459);
  shape.lineTo(.23, 0);
  shape.lineTo(.12, .459);
  shape.closePath();
  const leaf = new THREE.ExtrudeGeometry(shape, { steps: 1, depth: .011, bevelEnabled: false });
  const shutters = new THREE.InstancedMesh(leaf,
    new THREE.MeshStandardMaterial({ metalness: .48, roughness: .43 }), 8);
  shutters.name = 'Vesper aperture';
  const pivot = new THREE.Object3D();
  shutters.position.set(0, 3.82, -8.337);
  for (let i = 0; i < 8; i++) {
    shutters.setColorAt(i, new THREE.Color(i % 2 ? steel : graphite));
  }
  shutters.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1.38);
  root.add(shutters);
  return amount => {
    for (let i = 0; i < 8; i++) {
      const a = i * TAU / 8;
      pivot.position.set(.86 * Math.cos(a), .86 * Math.sin(a), i * .005);
      pivot.rotation.z = a + (1 - amount) * .854;
      pivot.updateMatrix();
      shutters.setMatrixAt(i, pivot.matrix);
    }
    shutters.instanceMatrix.needsUpdate = true;
  };
}

export function createLunarHabitat(scene) {
  const root = new THREE.Group();
  root.name = 'Lunar data centre';
  const lamp = name => {
    const material = new THREE.MeshBasicMaterial({ toneMapped: false });
    material.name = name;
    return material;
  };
  const routes = stages.slice(0, 3).map(name => lamp(name + ' service lights'));
  const channels = [0, 1, 2].map(i => lamp('Storage bus ' + i));
  const live = lamp('Vesper power');
  const latch = lamp('Isolation handle');
  const kit = fabrication(root);
  platform(root, kit, routes);
  serverRows(kit, channels);
  infrastructure(kit);
  consoles(kit, routes, channels);
  coreHousing(kit, live, latch);
  kit.finish();
  const battery = batteryDrawer(root, latch, live);
  const close = aperture(root, live);
  const trace = new THREE.Color(0x50e6ff);
  const cold = new THREE.Color(0x1c3039);
  const red = new THREE.Color(0xff442b);
  let lastPhase = -1, cutoff = 0, previousIris = -1;

  function update(time, phase, reduced = false) {
    const t = Number.isFinite(time) ? Math.max(0, time) : 0;
    const index = stages.indexOf(phase);
    // Re-entering a completed mission starts powered down. Only the actual
    // transition plays the physical removal, once, on the supplied clock.
    if (index === 3 && (lastPhase !== 3 || reduced)) {
      cutoff = reduced || lastPhase < 0 ? t - 2 : t;
    }
    lastPhase = index;
    const elapsed = index === 3 ? Math.max(0, t - cutoff) : 0;
    const draw = THREE.MathUtils.smoothstep(elapsed, 0, .66);
    const dark = THREE.MathUtils.smoothstep(elapsed, .29, 1.42);
    const iris = THREE.MathUtils.smoothstep(elapsed, .40, 1.16);
    if (iris !== previousIris) close(iris);
    previousIris = iris;
    battery.position.set(0, 1.08 - .24 * draw, -8.887 + .39 * draw);
    battery.rotation.x = -.144 * draw;
    live.color.copy(red).lerp(cold, dark);
    latch.color.copy(index === 2 ? trace : cold);
    const pulse = reduced ? 1 : .86 + .14 * Math.sin(3.1 * t);
    if (index === 2) latch.color.multiplyScalar(pulse);
    for (let i = 0; i < 3; i++) {
      if (index === i) routes[i].color.copy(trace).multiplyScalar(pulse);
      else routes[i].color.setHex(i < index ? 0x46978c : 0xb66b31);
      const activity = reduced ? 1 : .71 + .29 * Math.sin(t * (2.17 + i) + i * 1.47);
      channels[i].color.setHex(i === 0 ? amber : ice).multiplyScalar(activity).lerp(cold, dark);
    }
  }
  update(0, 'relay', true);
  lastPhase = -1;
  scene.add(root);
  return { update };
}
