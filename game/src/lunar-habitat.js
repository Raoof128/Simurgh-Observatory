import { addLunarInscriptions } from './lunar-inscriptions.js';
import * as THREE from 'three';
import { earthDirection } from './lunar-light.js';
import { domeProfile, westSites, eastSites, collectorBank, collectorYaw, collectorPitch } from './lunar-site.js';
import { machinedFinish } from './lunar-finish.js';
import { applyBakedShade } from './lunar-shade.js';
import { baseShade } from './lunar-bake.js';
import { radiatorCrown } from './lunar-crown.js';
import { createDeckMaterial } from './lunar-deck.js';
import { createLunarContact } from './lunar-contact.js';
import { createLunarInteriors } from './lunar-interiors.js';
import { createVesperLens } from './lunar-lens.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const TAU = 2 * Math.PI;
const stages = ['relay', 'witness', 'core', 'secure'];
const graphite = 0x19232e, ink = 0x080f16, steel = 0x546675, aluminium = 0xa9b8c4;
const shell = 0xe3dfcb, saffron = 0xefab2e, brass = 0xb67238, stripe = 0xf3deac;
const ice = 0x86e5ff, amber = 0xffa74d;
// The pack tips about its two captive rollers as they descend the slides.
const packY = 1.08, packZ = -8.887, drop = .24, travel = .39;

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

function pressureVault() {
  // Turn a shallow, pointed vault above the pressure drums. Keeping the
  // original rim and apex leaves the crater and both sky discs in view.
  const dome = new THREE.LatheGeometry(domeProfile.map(([r, y]) => new THREE.Vector2(r, y)), 32);
  // The last quad of every meridian ends at a single point. Keep the
  // triangle spanning the shoulder and discard its collapsed apex twin.
  const row = (dome.parameters.points.length - 1) * 6;
  dome.setIndex(new THREE.BufferAttribute(dome.index.array.filter((_, i) => i % row < row - 3), 1));
  return dome;
}

// Use a single draw per combination of shape and finish, including the
// hundreds of rail clips, exposed fasteners and narrow stencil strokes.
function fabrication(root, metal, shade) {
  const batches = new Map();
  const cube = new THREE.BoxGeometry();
  const bevel = new RoundedBoxGeometry(1, 1, 1, 1, .09);
  const pipe = new THREE.CylinderGeometry(1, 1, 1, 12);
  const drum = new THREE.CylinderGeometry(1, 1, 1, 48);
  let dome;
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
    const part = { matrix: temp.matrix.clone(), color };
    parts.push(part);
    return part;
  }
  const box = (color, ...args) => put(cube, metal, color, ...args);
  const casing = (color, ...args) => put(bevel, metal, color, ...args);
  const window = (color, ...args) => put(cube, glaze, color, ...args);
  const glow = (color, ...args) => put(cube, lamps, color, ...args);
  const signal = (mat, ...args) => put(cube, mat, 0xffffff, ...args);
  function cylinder(color, x, y, z, radius, height, rx = 0, rz = 0) {
    put(radius < .33 ? pipe : drum, metal, color, x, y, z, radius, height, radius, rx, 0, rz);
  }
  const vault = (color, x, y, z, r, h) => put(dome ??= pressureVault(), metal, color, x, y, z, r, h, r);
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
    const catches = [];
    for (const [mat, byShape] of batches) {
      for (const [shape, parts] of byShape) {
        const mesh = new THREE.InstancedMesh(shape, mat, parts.length);
        mesh.name = mat.name || 'Lunar hardware';
        parts.forEach(({ matrix, color, detent }, i) => {
          mesh.setMatrixAt(i, matrix);
          mesh.setColorAt(i, pigment.setHex(color));
          if (detent) catches.push({ mesh, i, matrix, detent });
        });
        mesh.castShadow = mat === metal;
        mesh.receiveShadow = mat === metal || mat === glaze;
        if (shape === cube && mat === metal && shade) applyBakedShade(mesh, shade);
        root.add(mesh);
      }
    }
    batches.clear();
    // The panel previews a transfer. Only a committed change moves hardware.
    // Bind the few moving parts to the original batches and keep both poses
    // so re-entry or a reset can restore the exact pre-transfer positions.
    let previous = 0;
    return phase => {
      if (phase === previous) return;
      for (const { mesh, i, matrix, detent } of catches) {
        const engaged = phase >= detent.stage;
        if (engaged === (previous >= detent.stage)) continue;
        mesh.setMatrixAt(i, engaged ? detent.pose : matrix);
        mesh.instanceMatrix.needsUpdate = true;
      }
      previous = phase;
    };
  }
  return { box, casing, window, glow, signal, cylinder, rod, vault, label, finish };
}

function platform(root, kit, stagesLit) {
  const { box, cylinder, rod, signal, glow } = kit;
  const deck = new THREE.Mesh(new THREE.PlaneGeometry(28.4, 29.4), createDeckMaterial());
  deck.name = 'Dust-scored service deck';
  deck.rotation.x = -Math.PI / 2;
  deck.position.z = 1.5;
  deck.receiveShadow = true;
  root.add(deck);
  box(graphite, 0, -.28, 1.5, 28.5, .55, 29.5);

  // The stems retain their original deck contacts. Shoes sleeve the raised
  // curb so the contact bake still sees a single foot at each fixing.
  function stanchion(x, z, lit) {
    cylinder(steel, x, .52, z, .048, 1.05);
    box(graphite, x, .168, z, .238, .188, .238);
    box(brass, x, .266, z, .178, .036, .178);
    box(aluminium, x, .49, z, .153, .119, .153);
    box(lit ? ink : steel, x, .995, z, .166, .146, .166);
    if (lit) {
      box(brass, x, 1.072, z, .184, .046, .184);
      glow(amber, x, 1.109, z, .132, .036, .132);
    }
  }
  for (const s of [-1, 1]) {
    const x = s * 14.14, z = 1.5 + s * 14.64;
    box(ink, x, .076, 1.5, .13, .16, 29.41);
    box(ink, 0, .076, z, 28.15, .16, .13);
    // Pressed toe board, retaining strip and two square rails beneath the
    // round grip. The inner gold edge stays visible against the dark deck.
    for (const [paint, y, height, depth, inset] of [
      [steel, .164, .036, .169, 0], [brass, .108, .037, .026, .07],
      [steel, .49, .072, .059, 0], [stripe, .852, .028, .035, 0],
    ]) {
      // Run one extrusion through the corner and butt the other against
      // its inner face. The thin retaining strip has a different setback.
      box(paint, x - s * inset, y, 1.5, depth, height, 29.28 + depth - 2 * inset);
      box(paint, 0, y, z - s * inset, 28.28 - depth - 2 * inset, height, depth);
    }
    rod(brass, .054, [x, 1.02, -13.14], [x, 1.02, 16.14]);
    rod(brass, .054, [-14.14, 1.02, z], [14.14, 1.02, z]);
    for (let i = 0; i < 15; i++) {
      stanchion(x, i * 2 - 12.5, i % 2 === 0);
      stanchion(i * 2 - 14, z, i % 2 === 0);
    }
  }
  // Shoulder braces on the rear overlook leave the centre of each bay
  // open to the dish. The end stanchions carry only the inboard arm.
  for (let x = -14; x <= 14; x += 4) {
    for (const side of [-1, 1]) {
      if (x * side === 14) continue;
      box(aluminium, x + side * .217, .748, 16.14,
        .083, Math.hypot(.434, .484), .097, 0, 0, -side * Math.atan2(.434, .484));
      box(graphite, x + side * .434, .988, 16.14, .166, .098, .129);
    }
  }
  // Recessed double tracks and directional chevrons read from either end.
  // Each circuit has a dedicated material, so an objective never moves a mesh.
  function track(stage, x1, z1, x2, z2, layer = stage) {
    const yaw = Math.atan2(x2 - x1, z2 - z1), s = Math.sin(yaw), c = Math.cos(yaw);
    const length = Math.hypot(x2 - x1, z2 - z1);
    // Stagger the inlays at the two junctions, including the elbow on the
    // return path. Each arrow points in the same direction as its map trace.
    const rise = .002 * layer;
    for (const side of [-1, 1]) {
      const x = (x1 + x2) / 2 + side * .62 * c, z = (z1 + z2) / 2 - side * .62 * s;
      // A black gasket in the unlit batch keeps the cyan strip legible
      // where the sun reflects straight off the plate on Low.
      glow(ink, x, .002 + rise / 2, z, .19, .004 + rise, length, 0, yaw);
      box(brass, x + side * .076 * c, .003 + rise, z - side * .076 * s,
        .021, .004, length - .04, 0, yaw);
      signal(stagesLit[stage], x, .008 + rise, z, .058, .010, length - .05, 0, yaw);
      for (let k = .52; k < length - .34; k += 1.48) {
        // The last few metres at Witness also carry the returning circuit.
        // Offset the two sets of arrows away from the shared centre line.
        const shared = z1 === z2 && x1 + s * k > 4;
        const offset = side * .165 - (shared ? .16 : 0);
        const px = x1 + s * k + offset * c, pz = z1 + c * k - offset * s;
        const turn = yaw - side * .99;
        glow(ink, px, .002 + rise / 2, pz, .111, .004 + rise, .443, 0, turn);
        signal(stagesLit[stage], px, .007 + rise / 2, pz, .061, .014 + rise, .39, 0, turn);
      }
    }
  }
  track(0, -1.6, 9.6, -8, 4.65);
  track(1, -7.6, 4.15, 7.6, 4.15);
  track(2, 7.93, 3.95, 4, 3.95);
  track(2, 4, 3.95, .21, -6.48, 3);

  // Fold eight hollow brass points around the H like the shutter inlays.
  // A dark bed under the outer edges keeps their silhouette in direct sun.
  function rosePoint(i, tip) {
    const a = TAU * i / 16, r = i % 2 ? 2.04 : tip;
    return [r * Math.sin(a), 12 + r * Math.cos(a)];
  }
  // Clear the first track by 55 mm, including the width of the dark bed.
  const outerTip = 2.62;
  for (let i = 0; i < 16; i++) {
    for (const tip of [outerTip, 1.84]) {
      const [x, z] = rosePoint(i, tip), [nx, nz] = rosePoint(i + 1, tip);
      const yaw = Math.atan2(nx - x, nz - z), length = Math.hypot(nx - x, nz - z);
      const cx = (x + nx) / 2, cz = (z + nz) / 2, lift = (i % 2) * .002;
      if (tip === outerTip) {
        box(ink, cx, .002 + lift / 2, cz, .163, .006 + lift, length + .047, 0, yaw);
        box(i % 2 ? brass : stripe, cx, .009 + lift, cz, .078, .011, length + .02, 0, yaw);
      } else {
        box(brass, cx, .004 + lift / 2, cz, .047, .009 + lift, length, 0, yaw);
      }
    }
  }
  // Each two-index plate shares one brass inner lip. The gap aligns
  // with the relay circuit, keeping its dark gasket clear of the rose.
  for (let i = 0; i < 64; i++) {
    if (i >= 36 && i <= 41) continue;
    const a = TAU * i / 64;
    const s = Math.sin(a), c = Math.cos(a);
    if (i % 2 === 0) {
      const mid = a + TAU / 128;
      box(ink, 3.29 * Math.sin(mid), .002, 12 + 3.29 * Math.cos(mid), .611, .004, .302, 0, mid);
      box(brass, 3.06 * Math.sin(mid), .003, 12 + 3.06 * Math.cos(mid), .583, .006, .059, 0, mid);
    }
    box(i % 8 ? shell : stripe, 3.29 * s, .007, 12 + 3.29 * c,
      i % 8 ? .046 : .115, .008, i % 4 ? .122 : .254, 0, a);
    if (i === 32) {
      // On a phone the Relay track starts outside the landing view. Turn
      // the north lamp into a left chevron on the same physical circuit.
      glow(ink, 0, .0075, 7.94, .39, .015, .744);
      for (const side of [-1, 1]) {
        signal(stagesLit[0], 0, .017, 7.94 + side * .165, .078, .007, .39, 0, -Math.PI / 2 - side * .99);
      }
    } else if (i % 4 === 0) {
      const major = i % 8 === 0;
      box(brass, 3.62 * s, .005, 12 + 3.62 * c, major ? .56 : .36, .009, .188, 0, a);
      box(ink, 3.62 * s, .011, 12 + 3.62 * c, major ? .48 : .29, .007, .124, 0, a);
      glow(ice, 3.62 * s, .017, 12 + 3.62 * c, major ? .39 : .226, .007, .057, 0, a);
    }
  }
  for (const s of [-1, 1]) {
    box(ink, s * .94, .003, 12, .321, .006, 2.94);
    box(stripe, s * .94, .009, 12, .21, .008, 2.83);
  }
  box(ink, 0, .003, 12, 1.559, .006, .39);
  box(stripe, 0, .009, 12, 1.67, .008, .28);
}

function serverRows(kit, channels) {
  const { box, casing, window, glow, signal, rod } = kit;
  const enamel = 0x18324b, bronze = 0xba8251;
  // Half of a pointed iwan, measured inwards and down from the header.
  // Each successive fold projects further to catch the grazing sun.
  const arch = [[.653, .995], [.58, .756], [.389, .552], [.063, .373]];
  // Modules have a local +Z front. The two long aisles turn inward, behind
  // the safety rails. Their coolant and telemetry buses share service trunks.
  function row(ox, oz, yaw, count, tall) {
    const c = Math.cos(yaw), s = Math.sin(yaw), w = count * 1.59, h = tall ? 5.5 : 3.65;
    function panel(fn, paint, x, y, z, width, height, depth, pitch = 0, roll = 0) {
      fn(paint, ox + c * x + s * z, y, oz - s * x + c * z, width, height, depth, pitch, yaw, roll);
    }
    panel(box, graphite, 0, h / 2, -.22, w + .19, h + .3, 1.19);
    panel(casing, enamel, 0, h + .12, -.10, w + .35, .41, 1.26);
    panel(box, bronze, 0, h + .16, .531, w + .18, .066, .042);
    panel(box, ink, 0, h - .19, .42, w, .23, .25);
    panel(box, steel, 0, .19, .46, w, .21, .28);
    const at = (x, y, z) => [ox + c * x + s * z, y, oz - s * x + c * z];
    for (let j = 0; j < 2; j++) {
      const dy = h + .47 + j * .31;
      rod(j ? brass : aluminium, .12, at(-w / 2, dy, 0), at(w / 2, dy, 0));
      for (const side of [-1, 1]) {
        const x = side * (w * .5 + .28 + .31 * j);
        rod(j ? brass : aluminium, .12, at(side * w / 2, dy, 0), at(x, dy - .25, 0));
        rod(j ? brass : aluminium, .12, at(x, dy - .25, 0), at(x, -.32, 0));
        // Each return line can be disconnected above and below the cabinet.
        for (const height of [.47, h - .41]) {
          rod(steel, .14, at(x, height - .14, 0), at(x, height + .14, 0));
          rod(j ? bronze : shell, .15, at(x, height - .04, 0), at(x, height + .04, 0));
        }
      }
    }
    // A deep end web carries the gallery down to the plinth. The two
    // removable yokes bridge both exposed coolant lines at their unions.
    for (const side of [-1, 1]) {
      const end = side * w / 2;
      panel(box, steel, end + side * .052, h / 2, .394, .196, h - .27, .87);
      panel(box, enamel, end + side * .073, h / 2, .665, .218, h - 1.02, .462);
      for (const y of [.47, h - .41]) {
        panel(box, aluminium, end + side * .378, y, .197, .752, .173, .19);
      }
    }
    for (let k = 0; k < count; k++) {
      const x = (k - count / 2 + .5) * 1.59;
      // The long aisles pair their vaults. Across the back, three vaults
      // flank two cooling wells with the exchangers set further in.
      const well = tall ? k % 2 === 1 : k % 4 === 0 || k % 4 === 3;
      const face = well ? .444 : .61;
      panel(well ? box : casing, enamel, x, h / 2, face - .23, 1.54, h - .66, .46);
      panel(window, 0x0b1d30, x, h / 2, face, 1.33, h - .91, .028);
      for (const side of [-1, 1]) {
        const jamb = x + side * arch[0][0];
        if (well) {
          panel(box, steel, jamb, h / 2 - .045, .51, .126, h - .63, .311);
          panel(box, shell, x + side * .46, h - .617, .6, .651, .142, .435, 0, side * .89);
          continue;
        }
        panel(box, bronze, jamb, h / 2 - .365, .695, .122, h - 1.21, .366);
        panel(box, aluminium, jamb, .45, .72, .216, .46, .473);
        for (let j = 1; j < arch.length; j++) {
          const [a, top] = arch[j], [b, bottom] = arch[j - 1];
          const span = b - a, rise = bottom - top;
          panel(box, j === 1 ? aluminium : shell, x + side * (a + b) / 2, h - (top + bottom) / 2,
            .703 + .023 * j, Math.hypot(span, rise) + .047, .146, .38, 0, -side * Math.atan2(rise, span));
        }
      }
      if (well) {
        panel(box, enamel, x, h - .661, .49, 1.18, .615, .25);
        panel(box, steel, x, h - .89, .654, .68, .177, .374);
        panel(glow, ice, x, h - .89, .846, .155, .045, .022);
      } else {
        panel(box, bronze, x, h - .367, .793, .196, .196, .357, 0, Math.PI / 4);
        panel(glow, ice, x, h - .367, .976, .081, .081, .028, 0, Math.PI / 4);
      }
      // Carry the bus out to the front lip so the deeper louvres never
      // hide the status lights from a pilot looking along the aisle.
      const hand = k < count / 2 ? -1 : 1;
      const bus = .865;
      panel(box, ink, x + hand * .375, h / 2 - .23, (face + bus) / 2, .36, h - 1.44, bus - face);
      panel(box, aluminium, x + hand * .18, h / 2 - .23, (face + bus) / 2, .039, h - 1.44, bus - face + .04);
      // Leave a dark return between removable banks. A deep folded scoop
      // cools each bank in the wells. The vaults expose individual vanes.
      const slots = tall ? 16 : 10, bank = tall ? 4 : 5;
      const span = (h - 1.49) / (slots / bank);
      for (let j = 0; j < slots; j++) {
        const level = Math.floor(j / bank), slot = j % bank;
        const y = .629 + level * span + slot * (span - .318) / (bank - 1);
        const channel = (k + j + level) % 3;
        const centre = x - hand * .196;
        if (well) {
          if (!slot) {
            panel(box, graphite, centre, y + .32, face + .073, .764, .82, .141);
            panel(box, bronze, centre, y, face + .175, .764, .081, .324);
            panel(box, 0x486883, centre, y + .29, face + .198, .746, .39, .249, .54);
            panel(box, aluminium, centre, y + .596, face + .221, .746, .112, .332, .54);
          }
        } else {
          const depth = slot ? .196 + slot * .022 : .355;
          panel(box, slot ? 0x405974 : bronze, centre, y, face + depth * .4,
            .752, slot ? .062 : .082, depth, slot ? .34 : .12);
        }
        panel(signal, channels[channel], x + hand * .405, y, bus + .007, .138, .047, .022);
        if (!slot) panel(signal, channels[(channel + 1) % 3], x + hand * .28, y, bus + .007, .049, .047, .022);
      }
    }
  }
  for (const side of [-1, 1]) {
    row(side * 15.45, -4, -side * Math.PI / 2, 8, false);
    row(side * 9.1, -14.99, 0, 5, true);
    // Reserve numerals for the three interlocks. The rack headers repeat
    // the storage bus lamps so the shutdown is visible above the rail.
    const x = side * 9.1;
    box(bronze, x, 5.61, -14.32, 4.84, .68, .36);
    box(enamel, x, 5.61, -14.11, 4.7, .58, .11);
    for (let i = 0; i < channels.length; i++) {
      const centre = x + side * (i - 1) * 1.46;
      box(ink, centre, 5.61, -14.05, 1.34, .28, .04);
      box(steel, centre, 5.49, -14.02, 1.34, .03, .12);
      for (let j = -2; j <= 2; j++) {
        signal(channels[i], centre + j * .24, 5.61, -14.024, .18, .088, .02);
      }
    }
  }
}

function infrastructure(kit) {
  const { box, cylinder, vault, glow, rod, window } = kit;
  const lapis = 0x173b59;

  function tank(side) {
    const x = side * 19, axisY = 2.65, midZ = 7;
    // One continuous pressure barrel under the insulating jackets. Leave
    // three metres of lapis clear for the inboard access hatch.
    cylinder(graphite, x, axisY, midZ, 1.59, 8, Math.PI / 2);
    cylinder(lapis, x, axisY, midZ, 2.22, 3, Math.PI / 2);
    for (const end of [-1, 1]) {
      cylinder(shell, x, axisY, midZ + end * 2.52, 2.22, 1.76, Math.PI / 2);
      cylinder(brass, x, axisY, midZ + end * 1.57, 2.09, .2, Math.PI / 2);
      // A replaceable jacket sits between two clamping bands. Recess the
      // cooler on the deck side. The lower saddle still bears directly on
      // the jacket, with no pipe or band between the two surfaces.
      for (const station of [1.804, 3.211]) {
        cylinder(steel, x, axisY, midZ + end * station, 2.25, .082, Math.PI / 2);
      }
      const fitting = (paint, radius, angle, along, depth, h, w) => box(paint,
        x - side * radius * Math.cos(angle), axisY + radius * Math.sin(angle), midZ + end * along,
        depth, h, w, 0, 0, -side * angle);
      fitting(graphite, 2.184, .212, 2.52, .163, .722, 1.058);
      fitting(ink, 2.26, .212, 2.52, .037, .613, .967);
      for (let slit = 0; slit < 5; slit++) {
        const angle = .212 + (slit - 2) * .048;
        fitting(aluminium, 2.29 / Math.cos(angle - .212), angle, 2.52, .077, .044, .861);
      }
      for (const angle of [-.19, .55]) {
        fitting(steel, 2.207, angle, 2.52, .064, .04, 1.71);
        for (const station of [1.804, 3.211]) {
          fitting(brass, 2.254, angle, station, .108, .174, .146);
        }
      }

      // Each pressure head tapers into the barrel. The tips of the covers
      // meet the barrel first, leaving expansion gaps at the wider shoulder.
      const slope = end * Math.atan2(.64, .65), span = Math.hypot(.64, .65);
      const angles = new THREE.Euler(), plate = new THREE.Quaternion();
      for (let i = 0; i < 16; i++) {
        const a = (i + .5) * TAU / 16;
        plate.setFromEuler(angles.set(slope, 0, -a, 'ZXY'));
        box(shell, x + 1.82 * Math.sin(a), axisY + 1.82 * Math.cos(a), midZ + end * 3.615,
          .56, .16, span, plate);
      }

      // Eight dogs hold the closure. Only the aft end has a projecting neck.
      const neck = end > 0 ? .405 : .15;
      cylinder(lapis, x, axisY, midZ + end * (3.98 + neck / 2), .92, neck + .04, Math.PI / 2);
      for (let i = 0; i < 8; i++) {
        const a = i * TAU / 8;
        box(brass, x + .96 * Math.sin(a), axisY + .96 * Math.cos(a), midZ + end * (3.985 + neck / 2),
          .21, .38, neck + .01, 0, 0, -a);
      }
    }

    // A thick coaming reaches the curved wall even at the top and bottom
    // of the opening. Both doors face the deck, with the same hinge end.
    const disc = (paint, offset, radius, depth) =>
      cylinder(paint, side * offset, axisY, midZ, radius, depth, 0, side * Math.PI / 2);
    disc(graphite, 16.80, .906, .504);
    disc(brass, 16.51, .79, .18);
    disc(shell, 16.416, .721, .108);
    disc(graphite, 16.36, .552, .024);
    disc(aluminium, 16.343, .508, .023);
    disc(lapis, 16.355, .24, .164);
    disc(brass, 16.286, .17, .068);
    for (let i = 0; i < 12; i++) {
      const a = i * TAU / 12;
      box(steel, side * 16.36, axisY + .64 * Math.cos(a), midZ + .64 * Math.sin(a), .04, .052, .086, a);
    }

    // The recessed pressure telltale clears the lever's sweep.
    box(graphite, side * 16.54, axisY + .854, midZ, .342, .18, .548);
    glow(amber, side * 16.373, axisY + .854, midZ, .044, .059, .354);

    // The bar seats in opposing dogs on the fixed collar. Its raised grip
    // remains visible through the open centre of the guard rail.
    const throwAngle = .72;
    box(brass, side * 16.25, axisY, midZ, .075, .112, 1.50, -throwAngle);
    box(saffron, side * 16.203, axisY, midZ, .052, .185, .33, -throwAngle);
    for (const s of [-1, 1]) {
      box(steel, side * 16.438, axisY + s * .796 * Math.sin(throwAngle), midZ + s * .796 * Math.cos(throwAngle),
        .388, .20, .189, -throwAngle);
      box(steel, side * 16.47, axisY + s * .243, midZ - .753, .212, .156, .193);
    }

    // Cantilever the landing from the shell. Its front legs and ladder
    // stiles continue up as handholds, leaving a clear step onto the sill.
    box(graphite, side * 16.33, 1.6225, midZ, 1.78, .135, 2.206);
    box(aluminium, side * 15.417, 1.635, midZ, .075, .116, 2.23);
    for (const s of [-1, 1]) {
      const z = midZ + s * 1.027;
      box(steel, side * 15.379, 1.2325, z, .086, 2.965, .086);
      box(aluminium, side * 16.99, 2.17, z, .105, 1.094, .101);
      box(shell, side * 15.379, 1.2325, midZ + s * .426, .072, 2.965, .072);
      box(lapis, side * 15.379, 2.69, midZ + s * .426, .109, .118, .108);
      for (const [y, paint, size] of [[2.155, steel, .044], [2.69, brass, .068]]) {
        box(paint, side * 16.20, y, z, 1.70, size, size);
        box(paint, side * 15.379, y, midZ + s * .7265, size, size, .601);
      }
    }
    for (let i = 0; i < 5; i++) {
      box(steel, side * 15.331, .16 + .30 * i, midZ, .152, .06, .842);
    }

    // Split saddles carry the barrel at sixty degrees either side of bottom
    // dead centre. Keep the tie below the belly so daylight shows through.
    for (const z of [4.6, 9.4]) {
      box(steel, x, .22, z, 4.28, .19, .32);
      for (const wing of [-1, 1]) {
        const px = x + wing * 2.14, angle = wing * Math.PI / 3;
        // Keep the outboard shoes clear of the rising crater lip.
        const cap = wing === side ? .98 : .43;
        box(graphite, px, (cap - 1.25) / 2, z, .78, cap + 1.25, .8);
        box(brass, px, cap + .045, z, .65, .096, .7);
        box(shell, px, (cap + 1.52) / 2, z, .37, 1.38 - cap, .46);
        // The backing plate sits behind a wider isolator on the shell.
        for (const [color, radius, width, height, depth] of [
          [steel, 2.44, .84, .18, .5], [lapis, 2.28, 1.04, .18, .6],
        ]) {
          box(color, x + radius * Math.sin(angle), axisY - radius * Math.cos(angle),
            z, width, height, depth, 0, 0, angle);
        }
      }
    }
    // Supply and return share the same stand-off from the crown. Their
    // inclined tails terminate inside the square unions and radial sockets.
    for (const [angle, jacket] of [[.30, aluminium], [.55, brass]]) {
      const at = (radius, z) => [x - side * radius * Math.sin(angle), axisY + radius * Math.cos(angle), z];
      rod(jacket, .112, at(2.68, 4.77), at(2.68, 9.23));
      for (const end of [-1, 1]) {
        const z = midZ + 2.4 * end;
        rod(steel, .186, at(2.16, z), at(2.38, z));
        rod(jacket, .112, at(2.31, z), at(2.68, z - .23 * end));
        box(lapis, ...at(2.68, z - .23 * end), .284, .284, .25, 0, 0, side * angle);
      }
    }
  }

  function outpost(side) {
    // Looking from the landing rose, the three western sites line up. Turn
    // the vehicle lock towards it and let the high vault clear the roof.
    const sites = side < 0 ? westSites : eastSites;
    for (const [j, [dx, z, r, spring, rise]] of sites.entries()) {
      if (!r) {
        const yaw = Math.atan2(-dx, 12 - z), c = Math.cos(yaw), s = Math.sin(yaw);
        const bay = (part, paint, x, y, depth, w, h, d, roll = 0, pitch = 0) =>
          part(paint, dx + x * c + depth * s, y, z - x * s + depth * c, w, h, d, pitch, yaw, roll);
        // The two leaves close inside the haunched frame. The sill stands
        // clear of the ejecta and the jambs carry the loads below grade.
        bay(box, graphite, 0, -.865, -.19, 7.76, 3.03, 4.9);
        bay(box, ink, 0, 2.225, -.33, 6.64, 3.39, 4.38);
        bay(box, graphite, 0, 4.32, -.33, 4.82, 1.5, 4.38);
        bay(box, shell, 0, 5.17, 0, 4.89, .73, 5.17);
        bay(box, brass, 0, 4.84, 2.56, 4.39, .19, .22);
        bay(box, steel, 0, .64, 2.04, 6.36, .16, .45);
        bay(box, ink, 0, 4.32, 2, 4.65, .79, .35);
        // Set the ramp toe into the hollow. The eastern shoulder of the
        // threshold must clear the bank that climbs the outside of the jamb.
        const slope = Math.atan2(1.3, 3.6), run = Math.hypot(1.3, 3.6);
        const ramp = (paint, across, along, lift, width, height, length) =>
          bay(box, paint, across, -.055 + lift * Math.cos(slope) - along * Math.sin(slope),
            3.94 + lift * Math.sin(slope) + along * Math.cos(slope), width, height, length, 0, slope);
        ramp(steel, 0, 0, 0, 4.45, .22, run);
        // The centre dog separates with the two leaves. The upper and
        // lower sectors stop at the split instead of bridging the seal.
        for (let sector = 0; sector < 12; sector++) {
          const a = (sector + .5) * TAU / 12;
          const tip = sector % 6 === 0 || sector % 6 === 5;
          bay(box, tip ? stripe : brass, .605 * Math.sin(a), 2.255 + .605 * Math.cos(a), 2.215,
            tip ? .252 : .314, .085, .108, -a);
        }
        for (const end of [-1, 1]) {
          bay(box, shell, end * 3.47, 1.26, 0, .78, 5.72, 5.21);
          bay(box, shell, end * 2.87, 4.545, 0, .8, 2.004, 5.18, end * Math.PI / 4);
          bay(box, brass, end * 3.13, 2.31, 2.52, .17, 3.3, .31);
          bay(box, lapis, end * 1.53, 2.255, 1.955, 2.95, 3.13, .23);
          bay(box, steel, end * .145, 2.255, 2.105, .16, 3.13, .15);
          bay(box, steel, end * 1.60, 2.255, 2.114, .19, 4.08, .12, -end * .718);
          bay(box, graphite, end * .254, 2.255, 2.136, .415, .67, .136);
          bay(box, aluminium, end * .26, 2.255, 2.212, .369, .535, .105);
          bay(box, brass, end * .127, 2.255, 2.294, .18, .284, .086);
          bay(box, steel, end * 1.614, 3.488, 2.117, 2.454, .439, .103);
          bay(window, 0x193750, end * 1.61, 3.49, 2.18, 2.276, .29, .034);
          for (let i = 0; i < 3; i++) {
            bay(box, aluminium, end * (.981 + i * .63), 3.49, 2.191, .052, .4, .067);
            // Separate inspection covers along the lower edge of each
            // leaf and hinge blocks attached to the loaded jamb.
            bay(box, steel, end * (1.083 + i * .698), 1.112, 2.083, .639, .453, .053);
            bay(box, graphite, end * (1.083 + i * .698), 1.11, 2.112, .482, .272, .031);
            bay(box, graphite, end * 3.521, 1.042 + i * 1.29, 2.61, .414, .64, .129);
            bay(box, brass, end * 3.521, 1.042 + i * 1.29, 2.68, .237, .387, .097);
          }
          // Measure each tread along the ramp. It seats 10 mm into the
          // track and stands 15 mm proud, even at the buried end.
          ramp(graphite, end * 1.39, 0, .117, .41, .035, run);
          for (let i = -5; i <= 5; i++) {
            ramp(steel, end * 1.39, i * .325, .137, .37, .025, .105);
          }
          ramp(brass, end * 2.117, 0, .126, .094, .058, run);
          bay(glow, ice, end * 1.13, 4.31, 2.19, 1.86, .19, .04);
          bay(glow, amber, end * 3.125, 2.84, 2.69, .11, 1.11, .04);
        }
        continue;
      }

      // Keep the east pressure roof at the original mast datum. The low
      // far vault sits inside a crater, with its skirt below the basin floor.
      const bottom = -3.35;
      cylinder(lapis, dx, (bottom + spring) / 2, z, r, spring - bottom);
      vault(j === 2 ? aluminium : shell, dx, spring, z, r, rise);
      cylinder(brass, dx, spring + .05, z, r + .11, .29);
      cylinder(graphite, dx, spring - .13, z, r + .055, .12);
      cylinder(lapis, dx, spring + rise * .986, z, r * .095, .15);
      cylinder(brass, dx, spring + rise * .986 + .09, z, .222, .08);
      for (let i = 0; i < 8; i++) {
        const a = TAU * i / 8, post = a + TAU / 16;
        // Align the eight radial seams with the facets of the turned roof.
        // Each length follows the actual change of slope, including the
        // flatter shoulder on the far vault. They end under one weather cap.
        const rib = (paint, radius, y, w, h, d, pitch = 0) =>
          box(paint, dx + radius * Math.sin(post), y, z + radius * Math.cos(post), w, h, d, pitch, post);
        rib(aluminium, r, (spring + bottom) / 2, .36, spring - bottom, .22);
        rib(steel, r + .072, spring - .58, .22, 1.41, .19);
        rib(shell, r + .094, spring + .046, .44, .285, .20);
        for (let k = 1; k < domeProfile.length - 1; k++) {
          const [r0, h0] = domeProfile[k - 1], [r1, h1] = domeProfile[k];
          const run = (r0 - r1) * r, climb = (h1 - h0) * rise;
          rib(k === 1 ? brass : steel, r * (r0 + r1) / 2, spring + rise * (h0 + h1) / 2,
            .092, Math.hypot(run, climb) + .033, .12, -Math.atan2(run, climb));
        }
        const pane = (part, paint, rad, height, width, depth, lift = 0, offset = 0) =>
          part(paint, dx + rad * Math.sin(a) + offset * Math.cos(a), spring - .75 + lift,
            z + rad * Math.cos(a) - offset * Math.sin(a), width, height, depth, 0, a);
        pane(box, graphite, r - .09, .8, 2.12, .30);
        pane(window, 0x214460, r + .056, .48, 1.9, .018);
        pane(box, aluminium, r + .07, .067, 2.12, .22, .33);
        pane(box, brass, r + .07, .046, 2.12, .14, -.32);
        if (i % 3 !== 1) pane(glow, j === 1 ? ice : amber, r + .08, .18, 1.58, .044);
        for (const mullion of [-.49, .49]) {
          pane(box, steel, r + .09, .62, .069, .1, 0, mullion);
        }
        if (!j) {
          // The close shelter has a return plenum below its observation band.
          pane(box, steel, r - .075, .82, 2.31, .254, -.994);
          for (let fin = 0; fin < 4; fin++) {
            pane(box, graphite, r + .051, .079, 2.06, .068, -.77 - .145 * fin);
          }
        }
      }
    }

    // Short, enclosed connections enter both pressure walls below the rim.
    for (let i = 1; i < sites.length; i++) {
      const [x0, z0] = sites[i - 1], [x1, z1] = sites[i];
      const angle = Math.atan2(x1 - x0, z1 - z0), midX = (x0 + x1) / 2, midZ = (z0 + z1) / 2;
      const length = Math.hypot(x1 - x0, z1 - z0) - 4.68;
      box(graphite, midX, -.68, midZ, 2.21, 4.54, length, 0, angle);
      box(aluminium, midX, 1.65, midZ, 2.29, .2, length, 0, angle);
    }
  }

  function collectors(side) {
    // Three banks of four collectors. Both rows face the same low sun.
    // The gaps between the banks leave a clear view of the crater wall.
    const yaw = collectorYaw, pitch = collectorPitch;
    const c = Math.cos(yaw), s = Math.sin(yaw);
    const rise = Math.cos(pitch), lean = Math.sin(pitch);
    for (let bank = 0; bank < 3; bank++) {
      const [x, y, z] = collectorBank(side, bank);
      // Collector plates and through-rails share the same inclined frame.
      // The bus bars on the reverse stay legible from the shaded gallery.
      function panel(color, u, v, w, h, d) {
        box(color, x + c * u + s * lean * v, y + rise * v, z - s * u + c * lean * v,
          w, h, d, pitch, yaw);
      }
      for (let i = 0; i < 4; i++) {
        panel(i % 2 ? 0x153152 : 0x1c4061, (i - 1.5) * 1.68, 0, 1.64, 4.48, .126);
      }
      for (let i = -2; i <= 2; i++) {
        const edge = Math.abs(i) === 2;
        panel(edge ? shell : aluminium, i * 1.68, 0, edge ? .128 : .068, 4.49, edge ? .27 : .196);
      }
      for (const v of [-1.12, 0, 1.12]) {
        panel(v ? steel : brass, 0, v, 6.65, v ? .061 : .096, v ? .169 : .223);
      }
      panel(brass, 0, 2.25, 6.91, .136, .302);
      panel(graphite, 0, -2.25, 6.89, .236, .345);

      // Land the rack directly under the inclined lower sill. The feet
      // extend below the uneven basin and the paired stays meet the hub.
      const bx = x - s * lean * 2.25, bz = z - c * lean * 2.25;
      const sill = y - rise * 2.25;
      // The last pair of caissons rises over the eastern crater lip.
      const cap = bank === 2 ? 1.4 : 1.05;
      box(brass, bx, sill - .095, bz, .52, .4, .44, 0, yaw);
      for (const end of [-1, 1]) {
        const u = end * 2.52, px = bx + c * u, pz = bz - s * u;
        box(steel, px, (sill - 2.6) / 2, pz, .29, sill + 2.6, .29, 0, yaw);
        box(graphite, px, (cap - 2.4) / 2, pz, .72, cap + 2.4, .91, 0, yaw);
        box(shell, px, sill - .18, pz, .51, .36, .52, 0, yaw);
        const h = sill - .18 - cap;
        box(aluminium, bx + c * u / 2, cap + h / 2, bz - s * u / 2,
          .139, Math.hypot(u, h), .16, 0, yaw, Math.atan2(u, h));
      }
    }
  }

  for (const side of [-1, 1]) {
    tank(side);
    outpost(side);
    collectors(side);
  }

  // All antennas use the same Earth bearing and roll reference.
  const axis = earthDirection;
  const across = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), axis).normalize();
  const up = new THREE.Vector3().crossVectors(axis, across);
  const pointing = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(across, up, axis));

  // The two piles carry a level sill even on the broken crater lip. At the
  // east vault a sealed curb takes them through the roof to a short truss.
  function arrayMast(x, z, sill, bearing, bays, wing) {
    for (const s of [-1, 1]) {
      cylinder(steel, x + s * .6, (sill - 2) / 2, z, .225, sill + 2);
    }
    if (x === 21) box(lapis, x, 4.54, z, 1.63, 1.11, .73);
    box(graphite, x, sill, z, 1.78, .26, .83);
    box(brass, x, sill + .154, z, 1.61, .071, .68);

    // Each web ends on the same chord as the next one starts. The outer
    // channels run the full depth so the mast still reads in profile.
    const root = sill + .17, rise = bearing - root;
    function member(paint, a, y, b, top, width, depth) {
      box(paint, x + (a + b) / 2, (top + y) / 2, z,
        width, Math.hypot(b - a, top - y) + .042, depth, 0, 0, Math.atan2(a - b, top - y));
    }
    for (const s of [-1, 1]) member(shell, s * .6, root, s * .21, bearing, .134, .39);
    for (let j = 0; j < bays; j++) {
      const a = j / bays, b = (j + 1) / bays, side = j % 2 ? 1 : -1;
      member(aluminium, side * (.6 - .39 * a), root + rise * a,
        -side * (.6 - .39 * b), root + rise * b, .098, .18);
    }
    box(graphite, x, bearing, z, .78, .29, .63);
    cylinder(brass, x, bearing + .313, z, .245, .362);

    // Twin phased-array tiles share the large dish's Earth bearing. Their
    // dark backs expose the central feed and a single status light to the deck.
    const p = new THREE.Vector3();
    function head(part, paint, u, v, out, w, h, d) {
      p.set(x, bearing + 1, z).addScaledVector(across, u).addScaledVector(up, v).addScaledVector(axis, out);
      part(paint, p.x, p.y, p.z, w, h, d, pointing);
    }
    head(box, steel, 0, 0, -.106, 1.72 * wing, .21, .157);
    head(box, graphite, 0, 0, 0, .31, 1.29, .38);
    for (const s of [-1, 1]) {
      const u = s * (.22 + .5 * wing);
      head(box, shell, u, 0, 0, wing, 1.04, .176);
      head(box, lapis, u, 0, .109, wing - .14, .88, .052);
      head(box, lapis, u, 0, -.109, wing - .17, .78, .052);
    }
    head(box, brass, 0, 0, .305, .211, .211, .255);
    head(box, graphite, 0, 0, .457, .338, .338, .108);
    head(glow, ice, 0, 0, .514, .163, .163, .033);
    head(glow, amber, 0, .485, -.192, .128, .093, .044);
  }
  arrayMast(-12, -23, .75, 10.85, 7, .74);
  arrayMast(-14, -24, .45, 8, 4, .78);
  arrayMast(21, -18, 5.16, 6.18, 1, .61);
  arrayMast(8, 24, 1.54, 14.23, 7, 1.06);

  // Beyond the landing rail, a slotted reflector faces Earth's bearing.
  // Each stave follows the same parabola. The four stays meet the feed
  // at its focus, leaving an open sightline through the rest of the bowl.
  const hub = new THREE.Vector3(-10, 6, 26);
  const focus = 3.2, radius = 3.6, facets = 24;
  const tip = hub.clone().addScaledVector(axis, focus);
  const foot = hub.clone().addScaledVector(axis, -.48);

  // Three buried shoes carry the azimuth race. Keep a clear span under
  // the bearing, including where the near side of the ridge rises.
  const azimuth = Math.atan2(-across.z, across.x);
  const mount = (x, y, z) => [foot.x + across.x * x - across.z * z, y, foot.z + across.z * x + across.x * z];
  for (let i = 0; i < 3; i++) {
    const a = azimuth + (i + .5) * TAU / 3;
    const dx = Math.sin(a), dz = Math.cos(a);
    const shoeX = foot.x + 2.14 * dx, shoeZ = foot.z + 2.14 * dz;
    box(graphite, shoeX, -.13, shoeZ, 1.07, 1.34, 1.12, 0, a);
    box(steel, shoeX, .59, shoeZ, .95, .19, 1.02, 0, a);
    box(shell, foot.x + 1.54 * dx, 1.07, foot.z + 1.54 * dz, .72, 1.60, .46, -.92, a);
  }
  rod(graphite, 1.36, mount(0, 1.37, 0), mount(0, 1.72, 0));
  rod(brass, 1.38, mount(0, 1.70, 0), mount(0, 1.81, 0));
  rod(lapis, 1.26, mount(0, 1.78, 0), mount(0, 2.08, 0));
  box(steel, ...mount(0, 2.19, 0), 3.04, .32, 1.4, 0, azimuth);

  // The fixed cheeks straddle the two brass shoulders of the tilt axle.
  const rise = foot.y - 2.25;
  for (const s of [-1, 1]) {
    const x = 1.27 * s;
    for (const end of [-1, 1]) {
      box(end > 0 ? shell : steel, ...mount(x, 2.25 + rise / 2, end * .25),
        end > 0 ? .4 : .34, Math.hypot(rise, .5), .33, -end * Math.atan2(.5, rise), azimuth);
    }
    rod(graphite, .37, mount(s * 1.05, foot.y, 0), mount(s * 1.52, foot.y, 0));
    rod(brass, .19, mount(s * 1.48, foot.y, 0), mount(s * 1.58, foot.y, 0));
    box(lapis, ...mount(x, 2.41, 0), .5, .29, 1.43, 0, azimuth);
  }

  // A pinned screw jack pushes on the crank behind the dish. The sleeve
  // and extension share one line even if the Earth bearing changes.
  const pin = new THREE.Vector3(...mount(0, 2.51, .32));
  const crank = foot.clone().addScaledVector(axis, -1.52);
  const stroke = t => pin.clone().lerp(crank, t).toArray();
  for (const s of [-1, 1]) box(graphite, ...mount(.31 * s, 2.43, .32), .14, .49, .46, 0, azimuth);
  rod(brass, .125, mount(-.43, pin.y, .32), mount(.43, pin.y, .32));
  rod(lapis, .21, stroke(0), stroke(.62));
  rod(brass, .235, stroke(.6), stroke(.65));
  rod(aluminium, .117, stroke(.63), stroke(1));
  rod(steel, .225, foot.toArray(), crank.toArray());
  rod(graphite, .255, crank.clone().addScaledVector(across, -.32).toArray(), crank.clone().addScaledVector(across, .32).toArray());

  // One cross-shaft carries the whole reflector between the fork cheeks.
  // Both bronze thrust collars bear against the same steel journal.
  const journal = x => foot.clone().addScaledVector(across, x).toArray();
  rod(steel, .38, journal(-1.15), journal(1.15));
  for (const side of [-1, 1]) rod(brass, .43, journal(.88 * side), journal(1.03 * side));

  // The enamel flange overlaps the inner ends of the reflector staves.
  const sleeve = (at, paint, r, start, end) => rod(paint, r,
    at.clone().addScaledVector(axis, start).toArray(), at.clone().addScaledVector(axis, end).toArray());
  sleeve(hub, lapis, .85, -.48, .13);
  sleeve(hub, shell, .88, .085, .16);
  sleeve(hub, lapis, .74, .14, .19);
  sleeve(hub, brass, .51, .17, .245);
  sleeve(hub, ink, .39, .22, .26);
  sleeve(hub, steel, .26, .24, .31);

  // The open horn faces the bowl. Four sockets on the insulated barrel
  // receive the stays, with the same diamond pilot light as the relay.
  sleeve(tip, lapis, .31, -.29, .13);
  sleeve(tip, brass, .37, -.41, -.26);
  sleeve(tip, ink, .28, -.43, -.38);
  sleeve(tip, shell, .34, -.04, .2);
  sleeve(tip, brass, .29, .18, .26);
  sleeve(tip, ink, .23, .235, .28);
  for (const basis of [across, up]) for (const side of [-1, 1]) {
    const socket = tip.clone().addScaledVector(basis, .36 * side).addScaledVector(axis, -.2);
    const along = basis === across;
    box(shell, socket.x, socket.y, socket.z, along ? .28 : .15, along ? .15 : .28, .23, pointing);
  }
  const diode = tip.clone().addScaledVector(axis, .285);
  const diamond = new THREE.Quaternion().setFromAxisAngle(axis, TAU / 8).multiply(pointing);
  glow(ice, diode.x, diode.y, diode.z, .205, .205, .055, diamond);

  const angle = TAU / facets, pitch = 2 * Math.tan(angle / 2);
  const radii = [.75, 1.17, 1.78, 2.56, radius - .095];
  const sag = r => r * r / (4 * focus);
  const frame = new THREE.Matrix4(), rotation = new THREE.Quaternion();
  const out = new THREE.Vector3(), tangent = new THREE.Vector3();
  const radial = new THREE.Vector3(), normal = new THREE.Vector3();
  function orient(a) {
    out.copy(across).multiplyScalar(Math.cos(a)).addScaledVector(up, Math.sin(a));
    tangent.crossVectors(axis, out);
  }
  const surface = r => hub.clone().addScaledVector(out, r).addScaledVector(axis, sag(r));
  function rim(colour, r, h, width, depth) {
    const centre = hub.clone().addScaledVector(out, r).addScaledVector(axis, sag(radius) + h);
    rotation.setFromRotationMatrix(frame.makeBasis(out, tangent, axis));
    box(colour, centre.x, centre.y, centre.z, width, (r - width / 2) * pitch - .004, depth, rotation);
  }
  for (let i = 0; i < facets; i++) {
    const a = i * angle, load = i % 6 === 0, rib = i % 3 === 0;
    orient(a);
    // A ferrule beds each feed stay in a reinforced lapis stave.
    if (load) {
      const shoe = surface(radius);
      rod(steel, .052, shoe.toArray(), tip.toArray());
      radial.subVectors(tip, shoe).normalize();
      normal.crossVectors(radial, tangent);
      rotation.setFromRotationMatrix(frame.makeBasis(radial, tangent, normal));
      shoe.addScaledVector(radial, .18);
      box(brass, shoe.x, shoe.y, shoe.z, .36, .24, .19, rotation);
    }
    // Seat the reflecting faces on the parabola. Each chord follows
    // the mid-span tangent so the centre ray falls close to the focus.
    for (let j = 1; j < radii.length; j++) {
      const r0 = radii[j - 1], r1 = radii[j];
      const p = surface(r0), q = surface(r1);
      const length = radial.subVectors(q, p).length();
      normal.crossVectors(radial.normalize(), tangent);
      rotation.setFromRotationMatrix(frame.makeBasis(radial, tangent, normal));
      const centre = p.lerp(q, .5).addScaledVector(normal, -.048);
      box(rib ? lapis : shell, centre.x, centre.y, centre.z, length, r0 * pitch * (rib ? .84 : .95), .096, rotation);
      if (load) {
        centre.addScaledVector(normal, .065);
        box(aluminium, centre.x, centre.y, centre.z, length, .036 + r0 * .026, .042, rotation);
      }
    }
    // Stagger the lip by half a pitch to bridge every shoulder joint.
    rim(lapis, radius - .065, -.052, .185, .19);
    orient(a + angle / 2);
    rim(brass, radius - .006, .062, .082, .046);
  }
}

function consoles(kit, stagesLit, channels) {
  const { box, casing, cylinder, glow, window, signal, label, rod } = kit;
  const lapis = 0x183554, gold = 0xefba71;

  // Tangent plates reproduce the two chart marks with the same instanced
  // metal and service-light batches as the cabinets. The insets are separate
  // lengths so the edges meet, but the illuminated segments stay distinct.
  function arc(cx, cy, z, radius, centre, span, count, baseWidth, lamp, tipWidth = baseWidth) {
    const step = span / count;
    const pitch = 2 * radius * Math.tan(step / 2);
    for (let n = 0; n < count; n++) {
      const a = centre + (n + .5) * step - span / 2;
      const x = cx + radius * Math.cos(a), y = cy + radius * Math.sin(a);
      const turn = a + Math.PI / 2;
      // Both receiver horns bear on the low end. Taper toward the sky
      // regardless of winding, keeping the key bow at constant section.
      const width = THREE.MathUtils.lerp(baseWidth, tipWidth, .5 + .5 * Math.sin(a) / Math.SQRT1_2);
      box(tipWidth === baseWidth ? gold : shell, x, y, z,
        pitch * (1 + width / (2 * radius)), width, .26, 0, 0, turn);
      box(lapis, x, y, z + .14, pitch * .96, width * .61, .03, 0, 0, turn);
      signal(lamp, x, y, z + .161, pitch * .77, width * .24, .02, 0, 0, turn);
    }
  }

  for (const [i, name] of ['01 RELAY', '02 WITNESS', '03 VESPER'].entries()) {
    const x = [-8, 8, 0][i], z = i === 2 ? -9 : 2;
    const lamp = stagesLit[i];
    casing(ink, x, .09, z, 3.24, .17, 2.12);
    casing(steel, x, .20, z, 3.12, .11, 2.00);
    // The core needs a full-depth socket behind the removable pack.
    if (i === 2) casing(graphite, x, .99, z - .555, 2.94, 1.56, .68);
    else casing(graphite, x, .99, z - .27, 2.94, 1.56, 1.25);
    for (const s of [-1, 1]) {
      const px = x + s * 1.28;
      casing(i === 2 ? saffron : lapis, px, 1.21, z + .12, .38, 2.09, 1.13);
      cylinder(steel, x + s * 1.49, 1.16, z - .58, .095, 2.3);
      // Recess the live strip between the two projecting stiles. The upper
      // and lower bands carry the strain back to the rear post in profile.
      box(gold, px + s * .126, 1.07, z + .696, .041, 1.54, .071);
      box(i === 2 ? lapis : brass, px - s * .126, 1.07, z + .696, .041, 1.54, .071);
      box(ink, px, 1.185, z + .688, .158, 1.032, .025);
      signal(lamp, px, 1.185, z + .706, .074, .928, .023);
      box(ink, px, .51, z + .693, .24, .25, .035);
      box(aluminium, px, .51, z + .717, .097, .097, .023, 0, 0, Math.PI / 4);
      box(ink, px, .51, z + .73, .047, .047, .009, 0, 0, Math.PI / 4);
      box(ink, x + s * 1.476, 1.015, z + .088, .04, 1.22, .993);
      for (const end of [-1, 1]) {
        const y = 1.015 + end * .612;
        box(i === 2 ? lapis : brass, px, y, z + .1, .404, .076, 1.15);
        box(steel, x + s * 1.505, y, z + .469, .106, .135, .264);
        box(shell, x + s * 1.517, 1.015 + end * .306, z + .057,
          .066, Math.hypot(.612, .864), .106, end * Math.atan2(.864, .612));
      }
      cylinder(brass, x + s * 1.518, 1.015, z - .375, .123, .096, 0, Math.PI / 2);
      box(lapis, x + s * 1.572, 1.015, z - .375, .02, .108, .108, Math.PI / 4);
    }
    // Cable risers flank a louvred return. From the rear the cabinet still
    // has a serviceable face, clear of the pilot's path behind the rack.
    box(ink, x, .99, z - .917, 2.23, 1.26, .08);
    for (const s of [-1, 1]) {
      box(steel, x + s * 1.094, .99, z - .967, .12, 1.34, .118);
      box(brass, x + s * 1.094, 1.424, z - 1.023, .147, .096, .043);
    }
    for (let j = 0; j < 6; j++) {
      box(j === 5 ? aluminium : lapis, x, .533 + j * .184, z - .98, 2.05, .073, .163, -.43);
    }
    casing(graphite, x, 2.037, z + .32, 3.14, .61, .7);
    box(shell, x, 2.055, z + .681, 2.79, .384, .033);
    // A two-metre inscription fits the narrow portrait view at all stops.
    const letterHeight = Math.min(.252, 1.94 * 6 / (name.length * 6 - 2));
    label(name, x, 2.055, z + .702, letterHeight);
    signal(lamp, x, 2.319, z + .522, 2.31, .067, .33);
    for (const s of [-1, 1]) {
      cylinder(aluminium, x + s * 1.46, 2.058, z + .687, .049, .043, Math.PI / 2);
    }
    if (i === 2) continue;
    for (const side of [-1, 1]) {
      box(gold, x + side * 1.46, 2.055, z + .673, .174, .386, .019);
    }
    box(gold, x, 2.055, z + .669, 2.83, .431, .021);
    casing(ink, x, .61, z + .52, 2.06, .84, .47);
    // A common housing, with an open heat sink at Relay and two
    // individually removable memory cassettes below the Witness optics.
    for (const side of [-1, 1]) {
      const px = x + side * .492;
      if (i === 0) {
        for (let j = 0; j < 5; j++) {
          box(j ? steel : brass, px, .414 + j * .1, z + .768,
            .883, .038, .122, .44);
        }
      } else {
        casing(lapis, px, .635, z + .768, .904, .502, .069);
        box(side < 0 ? brass : aluminium, px, .784, z + .805, .819, .069, .023);
        for (const end of [-1, 1]) {
          box(steel, px + end * .324, .585, z + .864, .074, .116, .124);
        }
        casing(shell, px, .585, z + .941, .723, .074, .079);
      }
    }
    casing(lapis, x, 1.078, z + .63, 2.19, .145, .85);
    box(gold, x, 1.073, z + 1.055, 2.03, .036, .016);
    if (i === 0) {
      // Three broad porcelain rockers in the same order as the transfer
      // panel. The centre switch stays closed to keep the pumps running.
      for (let j = -1; j <= 1; j++) {
        const px = x + j * .65, tilt = j === 1 ? -.32 : .32;
        box(brass, px, 1.157, z + .875, .533, .035, .305);
        box(ink, px, 1.18, z + .875, .493, .035, .268);
        const rocker = casing(shell, px, 1.218, z + .875, .434, .078, .24, tilt);
        const strip = signal(lamp, px, 1.218 + .041 * Math.cos(tilt), z + .875 + .041 * Math.sin(tilt),
          .233, .016, .046, tilt);
        if (j !== 0) {
          const pivot = new THREE.Matrix4().makeTranslation(px, 1.218, z + .875)
            .multiply(new THREE.Matrix4().makeRotationX(-2 * tilt))
            .multiply(new THREE.Matrix4().makeTranslation(-px, -1.218, -z - .875));
          for (const part of [rocker, strip]) {
            part.detent = { stage: 1, pose: pivot.clone().multiply(part.matrix) };
          }
        }
      }
      // The glass is inset behind a folded bronze lip. Inner rails cast
      // a real shadow across the top of the waveform at grazing incidence.
      for (const s of [-1, 1]) {
        box(steel, x + s * .996, 1.456, z + .548, .078, .539, .101);
        box(gold, x, 1.456 + s * .251, z + .549, 1.95, .03, .112);
      }
      window(0x0c3246, x, 1.456, z + .47, 2.10, .55, .15);
      for (let j = -2; j <= 2; j++) {
        box(brass, x + j * .468, 1.446, z + .545, .008, .48, .004);
      }
      // Connect adjacent samples to keep the two traces continuous at arm's length.
      const sample = t => Math.sin(t * TAU * 6) * (.02 + Math.sin(t * Math.PI * 4) ** 8 * .071);
      const count = 80, step = 1.87 / count;
      for (let j = 0; j < count; j++) {
        const a = sample(j / count), b = sample((j + 1) / count);
        const px = x + (j + .5 - count / 2) * step;
        const centre = (a + b) / 2, rise = b - a;
        glow(ice, px, 1.55 + centre, z + .558, Math.hypot(step, rise) + .004, .011, .012,
          0, 0, Math.atan2(rise, step));
        signal(lamp, px, 1.34 - centre * .67, z + .558, Math.hypot(step, .67 * rise) + .004, .014, .012,
          0, 0, Math.atan2(-.67 * rise, step));
      }
      // Each receiver wing is held by its lower horn. Leave the upper gap
      // clear so the paired arcs read against the sky from the arrival pad.
      const mast = z - .28;
      cylinder(brass, x, 2.67, mast, .156, 1.96);
      cylinder(lapis, x, 2.57, mast, .267, .34);
      cylinder(gold, x, 2.76, mast, .227, .052);
      for (const s of [-1, 1]) {
        const angle = s < 0 ? Math.PI : 0;
        arc(x, 3.72, mast, 1.34, angle, Math.PI / 2, 12, .244, lamp, .121);
        arc(x, 3.72, mast, .82, angle, Math.PI / 2, 8, .185, lamp, .099);
        const foot = x + s * .98;
        rod(lapis, .084, [foot, 1.61, mast], [foot, 2.83, mast]);
        rod(steel, .053, [foot, 2.58, mast], [x + s * .59, 3.16, mast]);
        cylinder(brass, foot, 2.58, mast, .131, .282, Math.PI / 2);
        cylinder(lapis, foot, 2.58, mast + .143, .079, .026, Math.PI / 2);
      }
      cylinder(gold, x, 3.72, mast, .289, .46, Math.PI / 2);
      cylinder(ink, x, 3.72, mast + .237, .216, .06, Math.PI / 2);
      signal(lamp, x, 3.72, mast + .28, .193, .193, .054, 0, 0, Math.PI / 4);
    } else {
      // Two independent optical readers. The coloured seals retract
      // together only after the two local records have been verified.
      for (const s of [-1, 1]) {
        const px = x + s * .535, port = px + s * .241, readout = px - s * .207;
        const frame = s < 0 ? brass : steel, tint = s < 0 ? amber : ice;
        casing(frame, px, 1.469, z + .505, 1.015, .55, .315);
        window(ink, readout, 1.486, z + .666, .44, .306, .038);
        for (let j = 0; j < 5; j++) {
          const channel = j % 3;
          const height = channel === 0 ? .105 : channel === 1 ? .192 : .15;
          signal(channels[channel], readout - .16 + .08 * j, 1.487, z + .689, .044, height, .017);
        }
        glow(tint, readout, 1.286, z + .666, .355, .027, .014);
        // The barrel, retaining ring, pupil and offset reflection occupy
        // different planes, so walking sideways reveals the throat.
        cylinder(ink, port, 1.469, z + .692, .224, .116, Math.PI / 2);
        cylinder(s < 0 ? gold : aluminium, port, 1.469, z + .745, .19, .068, Math.PI / 2);
        cylinder(lapis, port, 1.469, z + .775, .162, .048, Math.PI / 2);
        cylinder(ink, port, 1.469, z + .799, .123, .02, Math.PI / 2);
        cylinder(s < 0 ? 0x734528 : 0x17667c, port, 1.469, z + .81, .088, .008, Math.PI / 2);
        for (let i = 0; i < 4; i++) {
          const a = Math.PI / 4 + i * Math.PI / 2;
          box(steel, port + .197 * Math.cos(a), 1.469 + .197 * Math.sin(a), z + .779,
            .055, .037, .047, 0, 0, a);
        }
        glow(tint, port, 1.469, z + .818, .089, .089, .018, 0, 0, Math.PI / 4);
        glow(ice, port - .055, 1.536, z + .817, .041, .012, .009, 0, 0, .51);
        for (const edge of [-1, 1]) {
          box(aluminium, px + edge * .376, 1.174, z + .877, .037, .065, .305);
        }
        box(ink, px, 1.159, z + .882, .712, .036, .298);
        const seal = casing(frame, px, 1.184, z + .959, .666, .061, .132);
        const key = glow(tint, px, 1.215, z + .959, .37, .012, .039);
        for (const part of [seal, key]) {
          part.detent = { stage: 2, pose: part.matrix.clone().setPosition(
            px, part.matrix.elements[13], z + .805) };
        }
      }
      // A hollow key bow crowns the left recorder. Its two teeth sit
      // above the right recorder, mirroring the angle of the map mark.
      const spine = z - .24, tilt = -Math.PI / 4;
      cylinder(steel, x - .61, 2.50, spine, .111, 1.62);
      cylinder(steel, x + .89, 2.10, spine, .111, .81);
      arc(x - .61, 3.93, spine, .65, 0, TAU, 24, .243, lamp);
      box(gold, x + .35, 2.97, spine, 1.72, .244, .26, 0, 0, tilt);
      box(lapis, x + .35, 2.97, spine + .14, 1.59, .147, .03, 0, 0, tilt);
      signal(lamp, x + .35, 2.97, spine + .161, 1.48, .052, .02, 0, 0, tilt);
      for (const [offset, length] of [[.38, .61], [.87, .44]]) {
        const tooth = (length / 2 + .06) * Math.SQRT1_2;
        box(gold, x + offset + tooth, 3.32 - offset + tooth, spine,
          .216, length, .24, 0, 0, tilt);
      }
    }
  }
}

function coreHousing(kit, live, latch) {
  const { box, cylinder, casing, rod, glow, signal } = kit;
  const lapis = 0x153451, gilt = 0xffce7c;
  // The split antenna behind the iris frames the core from the arrival pad.
  // Keep its upper right quadrant open so Earth stays clear of the machinery.
  for (const side of [-1, 1]) {
    const x = side * 1.38;
    casing(lapis, x, 3.08, -9.46, .49, 5.83, .96);
    box(gilt, x + side * .224, 4.11, -8.951, .038, 3.53, .08);
    // The fork carries the dial by its casing. Leave the centre of each
    // gusset open and keep the steel bearings behind the brass bezel.
    for (const end of [-1, 1]) {
      const slope = -side * end * Math.atan2(.57, .485);
      const y = 3.82 + end * 1.434;
      box(steel, side * .977, y, -9.251, .217, .8, .637, 0, 0, slope);
      box(shell, side * .977, y, -8.947, .114, .78, .087, 0, 0, slope);
    }
    for (let j = 0; j < 8; j++) {
      const y = 2.35 + j * .46;
      box(j % 3 ? graphite : brass, x, y, -9.10, .396, .345, .46);
      box(ink, x, y, -8.87, .228, .265, .051);
      signal(live, x, y, -8.84, .072, .176, .032);
    }
    box(steel, x, 5.926, -9.46, .561, .137, 1.048);
    box(shell, x, 6.018, -9.56, .368, .129, .598);
    cylinder(aluminium, x, 6.14, -9.56, .09, 1.4);
    cylinder(brass, x, 6.76, -9.56, .16, .17);
    glow(amber, x, 6.94, -9.56, .064, .18, .064);
    for (let j = 0; j < 19; j++) {
      const a = side * (.46 + j * .117), r = 5.38;
      const dx = Math.sin(a), dy = Math.cos(a);
      box(j % 4 ? lapis : brass, r * dx, 4.85 + r * dy, -20.25,
        .598, .72, 1.6, 0, 0, -a);
      box(gilt, 5.664 * dx, 4.85 + 5.664 * dy, -19.43,
        .653, .064, .07, 0, 0, -a);
      signal(live, 5.17 * dx, 4.85 + 5.17 * dy, -19.437, .42, .091, .054, 0, 0, -a);
      if (j % 3 === 0) {
        box(shell, r * dx, 4.85 + r * dy, -20.25, .13, .86, 1.73, 0, 0, -a);
      }
    }
    rod(steel, .3, [side * 6, -.8, -20], [side * 4.79, 6.8, -20]);
    rod(graphite, .46, [side * 2.7, -.8, -20], [side * 5.1, 5.2, -20]);
  }
  cylinder(ink, 0, 3.82, -9.311, 1.50, 1.22, Math.PI / 2);
  cylinder(brass, 0, 3.82, -8.702, 1.465, .17, Math.PI / 2);
  cylinder(lapis, 0, 3.82, -8.589, 1.43, .14, Math.PI / 2);
  cylinder(ink, 0, 3.82, -8.484, 1.12, .13, Math.PI / 2);
  // Twelve divisions per leaf. The long index points to its pivot and
  // interrupts the power band, leaving eight readable arcs at a distance.
  for (let j = 0; j < 96; j++) {
    const a = TAU * j / 96, x = Math.sin(a), y = Math.cos(a);
    const major = j % 12 === 0;
    const length = major ? .153 : j % 3 ? .051 : .098;
    const r = 1.315 - length / 2;
    box(major ? gilt : stripe, r * x, 3.82 + r * y, -8.255,
      major ? .042 : .016, length, .019, 0, 0, -a);
    if (major) {
      box(gilt, 1.088 * x, 3.82 + 1.088 * y, -8.247, .081, .081, .038, 0, 0, Math.PI / 4 - a);
      cylinder(ink, 1.088 * x, 3.82 + 1.088 * y, -8.226, .019, .012, Math.PI / 2);
    } else if (j % 2) {
      signal(live, 1.088 * x, 3.82 + 1.088 * y, -8.254, .111, .036, .017, 0, 0, -a);
    }
  }
  // The socket is hollow. The backplane meets the pack at full insertion
  // and the sill clears the lowest rear corner as the handle tips up.
  box(ink, 0, 1.016, -9.2, 1.85, 1.4, .04);
  box(graphite, 0, .313, -8.915, 2.13, .14, .69);
  // The sloped shoe continues the sill onto the plinth. Its raised
  // shoulders sit outside the swept volume of the pack and handgrip.
  box(lapis, 0, .268, -8.285, 2.13, .095, .592, .12);
  box(steel, 0, .24, -8.002, 2.21, .089, .073);
  box(brass, 0, .274, -7.965, 1.686, .023, .022);
  for (let j = -3; j <= 3; j++) {
    box(ink, j * .194, .316, -8.274, .105, .014, .288, .12);
  }
  const pitch = Math.atan2(drop, travel), run = Math.hypot(drop, travel);
  const cos = Math.cos(pitch), sin = Math.sin(pitch);
  for (const s of [-1, 1]) {
    // Two clamp blocks pin the front edge to the existing mounting plate.
    box(graphite, s * .968, .372, -8.365, .206, .2, .481);
    box(shell, s * .968, .461, -8.394, .179, .065, .487, .453);
    box(brass, s * .968, .345, -8.127, .173, .097, .061);
    box(lapis, s * .968, .346, -8.091, .064, .064, .023, 0, 0, Math.PI / 4);
    box(graphite, s * 1.012, .99, -8.93, .224, 1.52, .69);
    box(ink, s * .993, 1.073, -8.561, .155, .919, .071);
    signal(latch, s * .993, 1.073, -8.524, .061, .77, .026);
    // The two lips of each channel straddle the axle, with a stop just
    // beyond its travel. Measure both offsets in the slide's local frame.
    for (const offset of [-.071, .071]) {
      box(offset > 0 ? shell : steel, s * .861, packY - drop / 2 + cos * offset,
        packZ + travel / 2 + sin * offset, .094, .044, run + .128, pitch);
    }
    box(brass, s * .861, packY - drop - sin * .074,
      packZ + travel + cos * .074, .102, .19, .032, pitch);
    // Contacts sit behind the fitted cover, emerging as the drawer drops.
    for (const x of [.32, .58]) {
      cylinder(brass, x * s, 1.385, -9.1775, .071, .005, Math.PI / 2);
      signal(live, x * s, 1.385, -9.1735, .079, .032, .003);
    }
  }
}

function batteryDrawer(root, latch, live, finishMaterial) {
  const drawer = new THREE.Group();
  drawer.name = 'Vesper removable battery';
  root.add(drawer);
  const { box, casing, cylinder, label, signal, finish } = fabrication(drawer, finishMaterial);
  casing(brass, 0, 0, 0, 1.58, .79, .57);
  casing(0x12304a, 0, 0, .243, 1.50, .704, .149);
  box(stripe, 0, .151, .323, 1.37, .244, .028);
  label('BATTERY', .102, .15, .342, .152);
  // Repeat the battery terminal and lightning cut from the map on the
  // nameplate. This stays readable after the latch lights go dark.
  box(ink, -.55, .14, .342, .128, .156, .012);
  box(ink, -.55, .227, .342, .056, .025, .012);
  box(stripe, -.55, .103, .349, .128, .012, .006);
  for (const side of [-1, 1]) {
    box(stripe, -.55 + side * .007, .158 - side * .018, .349,
      .022, .063, .006, 0, 0, -.627);
  }
  box(stripe, -.55, .158, .349, .053, .019, .006);
  const gripZ = .51;
  for (const s of [-1, 1]) {
    cylinder(steel, s * .80, 0, 0, .105, .026, 0, Math.PI / 2);
    cylinder(aluminium, s * .847, 0, 0, .046, .1, 0, Math.PI / 2);
    // Stand the grip clear of the face so a gloved hand fits behind it.
    box(shell, s * .477, -.118, .41, .138, .201, .21);
    cylinder(brass, s * .477, -.115, gripZ, .102, .145, 0, Math.PI / 2);
    signal(latch, .666 * s, -.11, .326, .062, .27, .044);
    for (const x of [.314, .365]) {
      cylinder(stripe, s * x, -.115, gripZ, .078, .025, 0, Math.PI / 2);
    }
  }
  cylinder(ink, 0, -.115, gripZ, .073, .84, 0, Math.PI / 2);
  signal(latch, 0, -.115, gripZ + .059, .55, .059, .047);
  for (let j = 0; j < 5; j++) {
    signal(live, -.194 + .097 * j, -.25, .329, .069, .045, .045);
  }
  finish();
  return drawer;
}

function aperture(root, live, pupil) {
  const lens = new THREE.Mesh(new THREE.CircleGeometry(.95, 64), live);
  lens.name = 'Vesper lens';
  lens.position.set(0, 3.82, -8.396);
  root.add(lens);
  // Turn the guard out of a single profile. The raised brass lips catch
  // grazing light while the broad lapis face hides the opening leaf tips.
  const gold = 0xf4bd72, lapis = 0x12304a;
  const profile = [
    [1.405, -.266, brass], [1.405, -.04, brass], [1.38, .019, gold],
    [1.337, .019, gold], [1.324, .012, lapis], [1.179, .012, lapis],
    [1.166, .025, gold], [1.15, .025, gold], [1.136, .012, ink],
    [1.035, .012, ink], [1.019, .031, gold], [.976, .031, gold],
    [.93, .009, brass], [.93, -.006, ink],
  ];
  const turned = new THREE.LatheGeometry(profile.map(([r, depth]) => new THREE.Vector2(r, depth)), 96);
  const colors = new Float32Array(turned.attributes.position.count * 3);
  const pigment = new THREE.Color();
  for (let i = 0; i < colors.length / 3; i++) {
    pigment.setHex(profile[i % profile.length][2]).toArray(colors, i * 3);
  }
  turned.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  turned.rotateX(Math.PI / 2);
  const bezel = new THREE.Mesh(turned,
    new THREE.MeshStandardMaterial({ vertexColors: true, metalness: .53, roughness: .34 }));
  bezel.name = 'Vesper bezel';
  bezel.position.set(0, 3.82, -8.275);
  root.add(bezel);
  const eye = new THREE.Mesh(new THREE.SphereGeometry(.30, 24, 12), pupil);
  eye.name = 'Vesper pupil';
  eye.position.set(0, 3.82, -8.381);
  eye.scale.z = .103;
  root.add(eye);

  // Each 5 mm slot holds a 3 mm leaf with a 1 mm raised star and a
  // millimetre of clearance to the next leaf throughout its sweep.
  const leafPitch = .005, leafDepth = .003;
  const shape = new THREE.Shape();
  shape.moveTo(-.88, 0);
  shape.lineTo(.12, -.459);
  shape.lineTo(.23, 0);
  shape.lineTo(.12, .459);
  shape.closePath();
  const leaf = new THREE.ExtrudeGeometry(shape, { steps: 1, depth: leafDepth, bevelEnabled: false });
  const shutters = new THREE.InstancedMesh(leaf,
    new THREE.MeshStandardMaterial({ metalness: .48, roughness: .43 }), 8);
  shutters.name = 'Vesper aperture';
  const pivot = new THREE.Object3D();
  shutters.position.set(0, 3.82, -8.337);
  for (let i = 0; i < 8; i++) {
    shutters.setColorAt(i, new THREE.Color(i % 2 ? 0x345675 : lapis));
  }
  shutters.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1.38);
  root.add(shutters);
  // Each leaf carries one hollow brass point. Keep its shoulders just
  // inside the next leaf's projected edge from the extraction camera.
  const petal = new THREE.Shape();
  petal.moveTo(-.75, 0);
  petal.lineTo(-.451, .138);
  petal.lineTo(-.12, 0);
  petal.lineTo(-.451, -.138);
  petal.closePath();
  const slot = new THREE.Path();
  slot.moveTo(-.682, 0);
  slot.lineTo(-.45, -.10);
  slot.lineTo(-.205, 0);
  slot.lineTo(-.45, .10);
  slot.closePath();
  petal.holes.push(slot);
  const engraving = new THREE.InstancedMesh(new THREE.ShapeGeometry(petal).translate(0, 0, leafDepth + .001),
    new THREE.MeshStandardMaterial({ color: gold, metalness: .41, roughness: .33 }), 8);
  engraving.name = 'Vesper shutdown star';
  engraving.position.copy(shutters.position);
  engraving.boundingSphere = shutters.boundingSphere.clone();
  root.add(engraving);
  return amount => {
    for (let i = 0; i < 8; i++) {
      // Put the 35 mm step at the left seam, away from the low sightline.
      const a = Math.PI + i * TAU / 8;
      pivot.position.set(.86 * Math.cos(a), .86 * Math.sin(a), i * leafPitch);
      pivot.rotation.z = a + (1 - amount) * .854;
      pivot.updateMatrix();
      shutters.setMatrixAt(i, pivot.matrix);
      engraving.setMatrixAt(i, pivot.matrix);
    }
    shutters.instanceMatrix.needsUpdate = true;
    engraving.instanceMatrix.needsUpdate = true;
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
  const metal = machinedFinish();
  const finishShader = metal.onBeforeCompile;
  // Match the occlusion on the deck at each foot. Recover height from the
  // view-space position so this works on moving and instanced parts alike.
  metal.onBeforeCompile = shader => {
    finishShader.call(metal, shader);
    shader.fragmentShader = shader.fragmentShader.replace('#include <aomap_fragment>', `
      #include <aomap_fragment>
      float footHeight = cameraPosition.y - dot(viewMatrix[1].xyz, vViewPosition);
      float bounce = mix(.70, 1., smoothstep(0., .16, footHeight));
      reflectedLight.indirectDiffuse *= bounce;
      reflectedLight.indirectSpecular *= bounce;
    `);
  };
  const kit = fabrication(root, metal, baseShade);
  platform(root, kit, routes);
  serverRows(kit, channels);
  infrastructure(kit);
  consoles(kit, routes, channels);
  coreHousing(kit, live, latch);
  // Each interlock retires two vanes on either side of the split hoop.
  const banks = routes.map((_, i) => lamp('Radiator bank ' + i));
  radiatorCrown((color, x, y, z, w, h, d, turn, lit, bank) => {
    if (lit) kit.signal(banks[bank], x, y + 4.85, z - 20.25, w, h, d, 0, 0, turn);
    else kit.box(color, x, y + 4.85, z - 20.25, w, h, d, 0, 0, turn);
  });
  const interlock = kit.finish();
  createLunarContact(root);
  const interiors = createLunarInteriors(root);
  const optics = createVesperLens();
  const battery = batteryDrawer(root, latch, live, metal);
  addLunarInscriptions(root, battery);
  const close = aperture(root, optics.material, optics.pupil);
  const trace = new THREE.Color(0x50e6ff);
  const cold = new THREE.Color(0x1c3039);
  const red = new THREE.Color(0xff442b).multiplyScalar(2.8);
  const emission = { power: 1, pulse: 1 };
  let lastPhase = -1, cutoff = 0, previousIris = -1;

  function update(time, phase, reduced = false) {
    const t = Number.isFinite(time) ? Math.max(0, time) : 0;
    const index = stages.indexOf(phase);
    interlock(index);
    // Re-entering a completed mission starts powered down. Only the actual
    // transition plays the physical removal, once, on the supplied clock.
    const restoringShutdown = index === 3 && lastPhase < 0;
    if (index === 3 && (lastPhase !== 3 || reduced)) {
      cutoff = reduced || restoringShutdown ? t - 2 : t;
    }
    lastPhase = index;
    const elapsed = index === 3 ? Math.max(0, t - cutoff) : 0;
    const draw = THREE.MathUtils.smoothstep(elapsed, 0, .66);
    const dark = THREE.MathUtils.smoothstep(elapsed, .29, 1.42);
    // The cam takes up the slack as the contacts break. The blades sweep
    // together, then the latch draws the last five degrees into the star.
    const iris = .04 * THREE.MathUtils.smoothstep(elapsed, .29, .42)
      + .86 * THREE.MathUtils.smoothstep(elapsed, .48, 1.00)
      + .10 * THREE.MathUtils.smoothstep(elapsed, 1.04, 1.16);
    if (iris !== previousIris) close(iris);
    previousIris = iris;
    battery.position.set(0, packY - drop * draw, packZ + travel * draw);
    battery.rotation.x = -.144 * draw;
    live.color.copy(red).lerp(cold, dark);
    latch.color.copy(index === 2 ? trace : cold);
    const pulse = reduced ? 1 : .86 + .14 * Math.sin(3.1 * t);
    // Use the same cutoff for the display and its reflected illumination.
    emission.power = 1 - dark;
    emission.pulse = pulse;
    optics.update(t, emission.power, reduced);
    // The initial relay preview also primed the bays. Skip their fade on re-entry.
    interiors.update(t, phase, reduced || restoringShutdown);
    if (index === 2) latch.color.multiplyScalar(1.9 * pulse);
    for (let i = 0; i < 3; i++) {
      banks[i].color.setHex(index > i && i < 2 ? 0x192a39 : 0xffc076).lerp(cold, dark);
      if (index === i) routes[i].color.copy(trace).multiplyScalar(2.25 * pulse);
      else routes[i].color.setHex(i < index ? 0x46978c : 0xb66b31);
      const activity = reduced ? 1 : .71 + .29 * Math.sin(t * (2.17 + i) + i * 1.47);
      channels[i].color.setHex(i === 0 ? amber : ice).multiplyScalar(1.75 * activity).lerp(cold, dark);
    }
    return emission;
  }
  update(0, 'relay', true);
  lastPhase = -1;
  scene.add(root);
  return { update };
}
