import { addOutpostDetails } from './lunar-outpost.js';
import { instrumentFinish } from './lunar-machine.js';
import { serverManifolds } from './lunar-servers.js';
import { installGlass } from './lunar-glass.js';
import { fitInstruments } from './lunar-instruments.js';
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
const graphite = 0x2e3336, ink = 0x121619, steel = 0x757d82, aluminium = 0xb7b9b6;
const shell = 0xe0dfd6, saffron = 0xc44728, brass = 0x828077, stripe = 0xcac9c2;
const ice = 0xc4e9ff, amber = 0xffba76;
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
// The channels encode metalness and roughness, independent of the paint.
// A painted safety band and a brass ferrule can share the same warm hue.
const cladding = [.035, .58];
const finishes = new Map([
  [graphite, [.16, .62]], [ink, [.015, .8]], [shell, [.02, .49]],
  [steel, [.81, .4]], [aluminium, [.88, .33]], [brass, [.85, .37]],
  [0xba8251, [.79, .42]], [0xefba71, [.84, .34]], [0xffce7c, [.82, .38]],
  [saffron, [.04, .44]], [stripe, [.03, .46]],
]);

function assignFinish(shape, parts) {
  const bytes = new Uint8Array(parts.length * 3);
  for (let i = 0; i < parts.length; i++) {
    const [metal, rough] = finishes.get(parts[i].color) ?? cladding;
    bytes[3 * i] = Math.round(255 * metal);
    bytes[3 * i + 1] = Math.round(255 * rough);
    bytes[3 * i + 2] = parts[i].onRamp ? 255 : 0;
  }
  shape.setAttribute('finishPair', new THREE.InstancedBufferAttribute(bytes, 3, true));
}

function fabrication(root, metal, shade) {
  const batches = new Map();
  const cube = new THREE.BoxGeometry();
  const bevel = new RoundedBoxGeometry(1, 1, 1, 1, .09);
  const pipe = new THREE.CylinderGeometry(1, 1, 1, 12);
  const drum = new THREE.CylinderGeometry(1, 1, 1, 48);
  let dome;
  const glaze = new THREE.MeshStandardMaterial({ roughness: .17, metalness: .64, color: 0xabbec8 });
  const lamps = new THREE.MeshBasicMaterial({ color: 0xcbd0cf, toneMapped: false });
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
        if (mat === metal) assignFinish(shape, parts);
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

  // Keep the round pins in their original deck sockets. Each steel blade
  // leans inboard so a gloved hand can slide over the saddle uninterrupted.
  const rake = Math.atan2(.14, .788);
  function stanchion(x, z, yaw, corner, lit) {
    const dx = Math.sin(yaw), dz = Math.cos(yaw);
    function fit(draw, paint, inset, y, w, h, d, pitch = 0) {
      draw(paint, x + inset * dx, y, z + inset * dz, w, h, d, pitch, yaw);
    }
    cylinder(steel, x, .1275, z, .048, .265);
    fit(box, graphite, 0, .179, .205, .198, .21);
    fit(box, steel, .07, .604, .056, Math.hypot(.14, .788), .082, rake);
    // The corner saddles enclose the cut ends of both runs.
    fit(box, shell, .14, corner ? .997 : .977, .108, corner ? .102 : .062, .11);
    fit(box, shell, .052, .506, corner ? .264 : .092, .107, .122);
    if (lit) {
      // A short hood shades the recessed, downward-facing service lens.
      fit(box, graphite, .133, .503, .278, .092, .066);
      fit(box, aluminium, .151, .55, .288, .018, .096);
      fit(glow, shell, .167, .494, .211, .029, .014, .32);
    }
  }
  for (const s of [-1, 1]) {
    const x = s * 14.14, z = 1.5 + s * 14.64;
    box(ink, x, .076, 1.5, .13, .16, 29.41);
    box(ink, 0, .076, z, 28.15, .16, .13);
    // Dark ceramic conduit doubles as a knee rail. Butt the cross run
    // against the side trunk to avoid overlapping faces at the elbow.
    box(ink, x - s * .052, .506, 1.5, .072, .067, 29.248);
    box(ink, 0, .506, z - s * .052, 28.104, .067, .072);
    rod(aluminium, .028, [s * 14, 1.014, -13], [s * 14, 1.014, 16]);
    rod(aluminium, .028, [-14, 1.014, z - s * .14], [14, 1.014, z - s * .14]);
    for (let i = 0; i < 15; i++) {
      stanchion(x, i * 2 - 12.5, -s * Math.PI / 2, false, i % 4 === 2);
      stanchion(i * 2 - 14, z, s < 0 ? 0 : Math.PI, i === 0 || i === 14, i % 4 === 3);
    }
  }
  // Seven stencil strokes in metres, read in the direction of travel.
  // The trailing edge of the paint wears away first under departing boots.
  const numerals = ['023456', '46', '01245', '01246'];
  const strokes = [
    [0, .25, .204, .05], [0, 0, .204, .05], [.014, -.25, .176, .05],
    [-.11, .125, .05, .18], [.11, .125, .05, .18],
    [-.11, -.113, .05, .156], [.11, -.125, .05, .18],
  ];

  // A wide lens runs beside the removable cable covers on the right.
  // Short lamps mark the cover joints on the opposite pilot line.
  function track(stage, x1, z1, x2, z2, signs, layer = stage) {
    const yaw = Math.atan2(x2 - x1, z2 - z1), s = Math.sin(yaw), c = Math.cos(yaw);
    const length = Math.hypot(x2 - x1, z2 - z1);
    const lamp = stagesLit[stage], bed = .003 + .005 * layer;
    // Seat each crossing above the preceding circuit. Unlit black rubber
    // keeps the optical contrast even when the sun glances off the floor.
    function strip(draw, finish, along, right, w, d, turn = 0) {
      const h = draw === glow ? bed : .004;
      const y = draw === glow ? bed / 2 : bed + h / 2;
      draw(finish, x1 + s * along - c * right, y, z1 + c * along + s * right,
        w, h, d, 0, yaw + turn);
    }
    strip(glow, ink, length / 2, .662, .18, length);
    strip(glow, ink, length / 2, -.62, .112, length);
    // The contact map reads these matched lengths to locate tread scars.
    strip(signal, lamp, length / 2, .62, .064, length - .05);
    strip(signal, lamp, length / 2, -.62, .021, length - .05);
    const panels = Math.ceil(length / 2.8), pitch = length / panels;
    for (let i = 0; i < panels; i++) {
      strip(box, i === 1 ? aluminium : steel, (i + .5) * pitch, .704, .069, pitch - .039);
      strip(signal, lamp, (i + 1) * pitch - .36, -.65, .034, .61);
    }
    for (const [i, at] of signs.entries()) {
      // Witness shares its last bay with the return leg. Split the signs
      // down the middle there, with the Vesper number just after the bend.
      const shared = z1 === z2 && x1 + s * at > 4;
      const right = shared ? .125 : 0, scale = shared ? .53 : 1;
      const numbered = !shared && i === 0;
      strip(glow, ink, at - (numbered ? .34 : 0), right, shared ? .37 : .75, numbered ? 1.57 : .89);
      strip(signal, lamp, at - .042, right, .094 * scale, .62);
      for (const side of [-1, 1]) {
        const wing = .233 * scale;
        strip(signal, lamp, at + .21, right + side * wing / 2, .083 * scale,
          Math.hypot(wing, .28) + .026, side * Math.atan2(wing, .28));
      }
      if (!numbered) continue;
      const number = [numerals[0], numerals[stage + 1]];
      for (const [digit, mask] of number.entries()) {
        for (const index of mask) {
          const [x, z, w, d] = strokes[index];
          strip(box, shell, at - .77 + z, x + (digit ? .171 : -.171), w, d);
        }
      }
    }
  }
  track(0, -1.6, 9.6, -8, 4.65, [1.75, 4.05, 6.35]);
  track(1, -7.6, 4.15, 7.6, 4.15, [3.14, 6.45, 9.68, 14.28]);
  track(2, 7.93, 3.95, 4, 3.95, [2.14]);
  track(2, 4, 3.95, .21, -6.48, [2.37, 5.84, 9.46], 3);

  // Three flush tie-downs define the EVA berth. Recess the folded bails
  // between their hinge blocks and keep every fitting below the boot sole.
  function tieDown(x, z, yaw) {
    const s = Math.sin(yaw), c = Math.cos(yaw);
    function plate(finish, u, y, v, w, h, d) {
      box(finish, x + u * c + v * s, y, z + v * c - u * s, w, h, d, 0, yaw);
    }
    plate(ink, 0, .003, 0, .74, .006, 1.56);
    plate(steel, 0, .007, 0, .67, .006, 1.49);
    plate(ink, -.06, .011, 0, .42, .004, .96);
    plate(aluminium, -.17, .015, 0, .056, .006, .48);
    for (const side of [-1, 1]) {
      plate(aluminium, -.06, .015, side * .269, .276, .006, .058);
      plate(graphite, .061, .016, side * .269, .097, .012, .164);
      plate(saffron, .061, .022, side * .269, .055, .002, .057);
      plate(shell, -.06, .012, side * .611, .42, .006, .12);
      for (const corner of [-1, 1]) {
        plate(ink, corner * .294, .011, side * .697, .038, .004, .038);
      }
    }
    plate(ink, .241, .012, 0, .112, .006, .82);
    glow(shell, x + .241 * c, .016, z - .241 * s, .048, .004, .71, 0, yaw);
  }

  // Break the paint at expansion joints. The missing northwest shoulder
  // gives the diagonal Relay run an unobstructed exit from the apron.
  function marking(x1, z1, x2, z2, width) {
    const x = (x1 + x2) / 2, z = (z1 + z2) / 2;
    const yaw = Math.atan2(x2 - x1, z2 - z1), length = Math.hypot(x2 - x1, z2 - z1);
    box(ink, x, .002, z, width + .069, .004, length + .069, 0, yaw);
    box(shell, x, .005, z, width, .004, length, 0, yaw);
  }
  tieDown(0, 14.88, -Math.PI / 2);
  for (const side of [-1, 1]) {
    tieDown(side * 2.6, 12, side < 0 ? Math.PI : 0);
    marking(side * 2.59, 12.96, side * 1.12, 14.74, .19);
    marking(side * 1.84, 12, side * .42, 12, .18);
    marking(side * 1.73, 11.38, side * 1.73, 11.76, .11);
    marking(side * 1.73, 12.24, side * 1.73, 12.62, .11);
  }
  marking(2.6, 11.04, 1.17, 8.78, .19);
  marking(1.96, 11.04, 1.28, 9.965, .064);
  marking(-.59, 8.65, .88, 8.65, .22);
  marking(0, 9.26, 0, 11.58, .26);
  marking(0, 12.42, 0, 13.48, .26);
  box(ink, 0, .002, 12, .52, .004, .52, 0, Math.PI / 4);
  box(shell, 0, .005, 12, .384, .004, .384, 0, Math.PI / 4);
  box(ink, 0, .008, 12, .18, .004, .18, 0, Math.PI / 4);

  // The first metres of track fall outside portrait view. Keep this lamp
  // on the Relay circuit so it changes state with the route.
  glow(ink, 0, .0075, 7.94, .39, .015, .744);
  for (const side of [-1, 1]) {
    signal(stagesLit[0], 0, .017, 7.94 + side * .165, .078, .007, .39, 0, -Math.PI / 2 - side * .99);
  }
}

function serverRows(kit, channels, manifolds) {
  const { box, glow, signal } = kit;
  // All distances refer to the front of one row. Keep the shared status
  // buses on the drawer faces so a shutdown is visible along either aisle.
  function row(ox, oz, yaw, count, build) {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    const rack = manifolds.row(ox, oz, yaw, count * 1.59);
    function panel(fn, paint, x, y, z, width, height, depth) {
      fn(paint, ox + c * x + s * z, y, oz - s * x + c * z, width, height, depth, 0, yaw);
    }
    function taskLight(x, y, z, span) {
      panel(box, graphite, x, y, z - .07, span + .095, .089, .162);
      panel(glow, ice, x, y - .011, z + .016, span, .032, .017);
    }
    function recorder(x, levels, access = false) {
      rack.trays(x, .391, levels, access);
      for (let i = 0; i < 4 * levels; i++) {
        const y = .491 + .62 * Math.floor(i / 4) + (i % 4) * .14;
        const face = access && i === 9 ? 1.042 : .99;
        panel(signal, channels[(i + levels) % 3], x - .156, y, face, .071, .022, .019);
      }
    }
    function telemetry(x, y, z) {
      panel(box, ink, x, y, z - .041, 1.55, .182, .115);
      for (let i = 0; i < channels.length; i++) {
        const start = x + (i - 1) * .485;
        panel(signal, channels[i], start - .042, y, z + .022, .296, .046, .021);
        panel(signal, channels[i], start + .166, y, z + .022, .05, .046, .021);
      }
    }
    build(rack, taskLight, recorder, telemetry);
    rack.finishRow();
  }

  // West. The occupied laboratory bears on the tall insulated end.
  // The lower pair of blade stacks steps away from the Vesper aperture.
  row(-9.1, -14.99, 0, 5, (rack, task, recorder, bus) => {
    rack.bulkhead(-3.975, .21, 5.76);
    rack.bulkhead(.21, 2.11, 3.88);
    rack.bulkhead(2.11, 3.975, 2.67);
    rack.door(-3.975, -2.36, 3.84, 1.071, 1);
    rack.door(-2.36, -1.42, 3.84, 1.062, -1);
    rack.fins(-.597, 2.10, 1.6, 3.45, 1);
    rack.gallery(-1.85, 4.24, 4.19, -1);
    rack.canopy(-4.12, .66, 4.656, 5.85, 1.19, 1);
    task(-2.16, 4.591, 1.052, 2.3);
    bus(-3.012, 4.94, 1.19);

    recorder(.716, 5, true);
    recorder(1.548, 5);
    rack.canopy(.253, 2.56, 3.534, 4.113, 1.13, 1);
    task(1.09, 3.465, 1.024, 1.073);
    rack.fins(3.067, 1.5, 1.72, 2.26, -1);
  });

  // East. The long, high overhang shelters an open exchanger. Leave the
  // projection beyond the short fin bank clear of the landing sightline.
  row(9.1, -14.99, 0, 5, (rack, task, recorder, bus) => {
    rack.bulkhead(-3.975, -2.425, 2.795);
    rack.bulkhead(-2.425, 3.975, 5.265);
    rack.fins(-3.206, 1.571, 1.48, 2.386, 1);
    rack.canopy(-3.99, -2.45, 2.79, 3.01, .925, -1);
    recorder(-1.958, 5);
    recorder(-1.126, 5, true);
    rack.openCabinet();
    rack.door(.699, 1.9, 3.523, .674, 1, true);
    rack.gallery(-.277, 3.93, 4.287, 1);
    rack.fins(2.947, 2.355, 1.999, 3.956, 1);
    rack.canopy(-3.032, 4.097, 4.333, 5.357, 1.314, -1);
    bus(2.94, 4.668, 1.314);
    task(-.248, 4.268, 1.174, 2.947);
    task(.203, 3.54, .969, .904);
  });

  // The two long galleries share their bearing height. Their service
  // openings follow the occupied spaces overhead and face inwards.
  row(-15.45, -4, Math.PI / 2, 8, (rack, task, recorder, bus) => {
    rack.bulkhead(-6.36, 6.36, 3.923);
    rack.door(-6.36, -4.68, 3.323, .87, 1, true);
    rack.door(-4.68, -3.009, 3.323, .922, -1);
    rack.fins(-1.535, 1.851, 2.877, 2.936, -1);
    rack.canopy(-6.438, .145, 3.361, 3.985, 1.114, 1);
    bus(-5.369, 3.607, 1.114);
    for (let i = 0; i < 3; i++) recorder(.452 + i * .842, 4);
    rack.door(2.574, 4.903, 2.912, .941, -1);
    rack.door(4.903, 6.36, 2.912, .899, 1);
    rack.gallery(3.196, 3.3, 6.312, -1);
    rack.canopy(.164, 6.405, 3.698, 3.969, 1.019, -1);
    task(1.354, 3.625, .91, 1.566);
  });

  row(15.45, -4, -Math.PI / 2, 8, (rack, task, recorder, bus) => {
    rack.bulkhead(-6.36, 6.36, 3.919);
    rack.fins(-5.267, 2.119, 2.118, 3.466, 1);
    rack.door(-4.148, -2.83, 2.312, .98, 1);
    rack.door(-2.83, -1.801, 2.312, .969, -1);
    recorder(-1.327, 3);
    recorder(-.493, 3);
    rack.gallery(-2.099, 2.735, 4.123, 1);
    rack.canopy(-4.177, .102, 3.145, 3.98, 1.123, 1);
    task(-2.196, 3.077, 1.012, 1.921);
    rack.door(.023, 1.359, 3.292, .873, 1, true);
    rack.fins(2.788, 1.814, 2.804, 2.887, 1);
    rack.door(4.228, 6.36, 3.292, .943, -1);
    rack.canopy(.124, 6.393, 3.327, 3.952, 1.063, -1);
    bus(5.216, 3.538, 1.063);
  });
}

function infrastructure(kit) {
  const { box, cylinder, vault, glow, rod, window } = kit;

  function tank(side) {
    const x = side * 19, midZ = 7, split = side > 0;
    const inboard = distance => x - side * distance;
    const at = (distance, y, z) => [inboard(distance), y, z];
    const drum = (paint, y, z, r, length) => cylinder(paint, x, y, z, r, length, Math.PI / 2);

    // A bulk dewar to the west, with separate liquid and vapour receivers
    // to the east. Their removable heads share the same service envelope.
    function receiver(y, r, finish) {
      drum(finish, y, midZ, r, 7.36);
      for (const end of [-1, 1]) {
        drum(graphite, y, midZ + end * 3.66, r + .045, .17);
        drum(steel, y, midZ + end * 3.78, r * .91, .14);
        drum(finish, y, midZ + end * 3.91, r * .78, .16);
        cylinder(graphite, inboard(r * .29), y, midZ + end * 4.035, .32, .14, Math.PI / 2);
        cylinder(aluminium, inboard(r * .29), y, midZ + end * 4.115, .215, .06, Math.PI / 2);
      }
    }
    if (split) {
      receiver(1.86, 1.25, shell);
      receiver(4.03, .80, steel);
    } else {
      receiver(2.65, 2.04, aluminium);
    }

    // Fold the blanket around the exposed shoulders. The west set has
    // its overlap at the back, the two east vessels share one forward hood.
    const hood = split ? 8.91 : 5.48, length = split ? 3.31 : 4.28;
    function fold(u, y, v, top) {
      const span = Math.hypot(v - u, top - y);
      const angle = Math.atan2(top - y, -side * (v - u));
      const centre = at((u + v) / 2, (y + top) / 2, hood);
      box(graphite, ...centre, span + .08, .14, length + .09, 0, 0, angle);
      box(shell, ...centre, span - .062, .22, length, 0, 0, angle);
    }
    if (split) {
      fold(-.64, 4.93, .64, 4.93);
      for (const s of [-1, 1]) {
        fold(s * .64, 4.93, s * 1.46, 3.95);
        fold(s * 1.46, 3.95, s * 1.46, 1.34);
        fold(s * 1.46, 1.34, s * .91, .73);
      }
    } else {
      for (let i = -4; i <= 4; i++) {
        const a = (i - .5) * Math.PI / 6, b = a + Math.PI / 6;
        fold(2.22 * Math.sin(a), 2.65 + 2.22 * Math.cos(a),
          2.22 * Math.sin(b), 2.65 + 2.22 * Math.cos(b));
      }
    }

    // Deep foundations bridge the sloping crater lip. The upper receiver
    // sits on its own pair of posts so its weight bypasses the lower skin.
    const spread = split ? 1.1 : 1.68;
    for (const z of [4.6, 9.4]) {
      box(graphite, x, .39, z, spread * 2 + .94, .47, .93);
      if (split) box(graphite, x, 3.21, z, 2.98, .18, .54);
      for (const s of [-1, 1]) {
        const leg = inboard(s * spread);
        box(graphite, leg, -.42, z, .82, 2.18, 1.13);
        box(steel, leg, .72, z, .91, .15, 1.21);
        box(graphite, leg, .99, z, .58, .48, .79);
        box(steel, leg, 1.26, z, .96, .32, .82, 0, 0, -side * s * .71);
        if (split) box(graphite, inboard(s * 1.38), 1.98, z, .21, 2.51, .51);
      }
    }

    // An insulated transfer chest sits beside the jacket. The return line
    // takes a higher tapping on the vapour space, clear of the liquid line.
    const face = split ? 1.56 : 2.22, lead = split ? -1 : 1;
    const chest = hood + lead * .53, port = midZ + lead * 2.88;
    box(graphite, ...at(face + .04, 2.63, chest), .56, 2.17, 1.65);
    box(steel, ...at(face + .33, 2.63, chest), .13, 1.98, 1.47);
    box(ink, ...at(face + .409, 2.96, chest), .052, .97, 1.18);
    for (let i = 0; i < 4; i++) {
      box(aluminium, ...at(face + .455, 2.63 + i * .21, chest), .14, .055, 1.12, 0, 0, -side * .31);
    }
    box(shell, ...at(face + .418, 2.03, chest), .08, .58, 1.18);
    box(graphite, ...at(face + .466, 2.03, chest), .037, .24, .88);
    glow(ice, ...at(face + .49, 2.03, chest - .17), .022, .062, .4);
    box(saffron, ...at(face + .54, 2.03, chest + .28), .16, .32, .15);

    for (const upper of [false, true]) {
      const y = upper ? 3.34 : 2.05;
      const tap = upper ? (split ? 4.03 : 3.83) : 1.81;
      const bore = upper ? .11 : .174, distance = face + .26;
      const reach = split ? (upper ? .8 : 1.25) : (upper ? 1.65 : 1.86);
      const z = upper ? port - lead * .73 : port;
      const paint = upper ? steel : shell;
      const elbow = at(distance, tap, z);
      const bend = at(distance, y, z - lead * Math.abs(tap - y));
      rod(steel, bore + .09, at(reach - .19, tap, z), at(reach + .14, tap, z));
      rod(paint, bore, at(reach, tap, z), elbow);
      rod(paint, bore, elbow, bend);
      rod(paint, bore, bend, at(distance, y, chest));
      for (const joint of [bend, elbow]) {
        const width = bore * 2.23;
        box(graphite, ...joint, width, width, width);
      }
      cylinder(steel, inboard(distance), y, chest + lead * .92, bore + .056, .25, Math.PI / 2);
    }
  }

  function outpost(side) {
    const sites = side < 0 ? westSites : eastSites;
    for (const [j, [dx, z, r, spring, rise]] of sites.entries()) {
      if (!r) {
        // The pressurised box ends at the inner seal. Open pockets on
        // either flank leave space for the leaves to slide into the wall.
        const yaw = Math.atan2(-dx, 12 - z), c = Math.cos(yaw), s = Math.sin(yaw);
        const bay = (part, paint, x, y, depth, w, h, d, roll = 0, pitch = 0) =>
          part(paint, dx + x * c + depth * s, y, z - x * s + depth * c, w, h, d, pitch, yaw, roll);
        bay(box, graphite, 0, -.865, -.19, 9.72, 3.03, 4.9);
        bay(box, ink, 0, 2.225, -.33, 9.21, 3.39, 4.38);
        bay(box, steel, 0, .64, 2.04, 6.36, .16, .45);
        bay(box, graphite, 0, 4.21, -.31, 9.02, .64, 4.58);
        bay(box, ink, 0, 4.114, 2.048, 6.12, .45, .24);
        bay(box, steel, 0, 3.981, 2.32, 6.11, .169, .69);
        bay(box, ink, 0, 3.932, 2.581, 5.99, .068, .196);
        bay(box, stripe, -.42, 4.869, -.192, 8.587, 1.098, 5.903);
        bay(box, steel, -.42, 5.429, -.44, 8.54, .072, 5.376);
        for (const end of [-1, 1]) {
          bay(box, graphite, end * 3.262, 2.17, 2.316, .526, 4.17, .943);
          bay(box, steel, end * 3.047, 2.41, 2.658, .142, 3.68, .379);
          bay(box, ink, end * 1.13, 4.19, 2.34, 1.739, .245, .418);
          bay(glow, ice, end * 1.13, 4.194, 2.562, 1.53, .105, .054);
          bay(glow, amber, end * 3.045, 2.73, 2.85, .045, .52, .039);
          // Cast blocks diminish into the spoil banks on both sides.
          // The hillside steps down sooner on the western return.
          for (let i = 0; i < 3; i++) {
            const top = (end < 0 ? 4.32 : 4.98) - i * 1.297;
            const front = 3.175 - i * .427;
            bay(box, i ? 0x94948d : 0xb9b9ae, end * (3.791 + i * 1.029), (top - 2.98) / 2,
              (front - 3.1) / 2, 1.008, top + 2.98, front + 3.1);
            bay(box, graphite, end * (3.791 + i * 1.029), top - .148, front, .798, .087, .025);
          }
        }
        // The ramp is surveyed against the ground. Its toe and treads
        // share the same tilt, including the sections below the regolith.
        const slope = Math.atan2(1.3, 3.6), run = Math.hypot(1.3, 3.6);
        const ramp = (paint, across, along, lift, width, height, length) => {
          const plate = bay(box, paint, across, -.055 + lift * Math.cos(slope) - along * Math.sin(slope),
            3.94 + lift * Math.sin(slope) + along * Math.cos(slope), width, height, length, 0, slope);
          plate.onRamp = true;
        };
        ramp(steel, 0, 0, 0, 4.45, .22, run);
        for (const end of [-1, 1]) {
          ramp(ink, end * 1.39, 0, .117, .41, .035, run);
          for (let i = -5; i <= 5; i++) {
            ramp(steel, end * 1.39, i * .325, .137, .37, .025, .105);
          }
          ramp(stripe, end * 2.117, 0, .126, .094, .058, run);
        }
        continue;
      }
      if (!j) {
        // The outer thermal shield and access vestibule fit around the
        // pressure vessel in addOutpostDetails.
        cylinder(graphite, dx, (spring - 3.35) / 2, z, r, spring + 3.35);
        vault(steel, dx, spring, z, r, rise);
        continue;
      }

      // The two western vaults sit on the same bearing. Offset the lift
      // and the service shaft to opposite sides of that sightline.
      const west = side < 0, bottom = -3.35, apex = spring + rise;
      const bearing = Math.atan2(-dx, 12 - z);
      const yaw = bearing + (west ? -.19 : .26);
      const c = Math.cos(yaw), s = Math.sin(yaw);
      const fit = (part, paint, x, y, depth, w, h, d, pitch = 0) =>
        part(paint, dx + x * c + depth * s, y, z + depth * c - x * s, w, h, d, pitch, yaw);
      const shaft = (paint, x, depth, top, w, d) =>
        fit(box, paint, x, (bottom + top) / 2, depth, w, top - bottom, d);

      cylinder(graphite, dx, (bottom + spring) / 2, z, r, spring - bottom);
      vault(j === 1 ? graphite : aluminium, dx, spring, z, r, rise);
      cylinder(ink, dx, spring - .14, z, r + .06, .32);
      cylinder(steel, dx, spring + .08, z, r + .14, .16);

      if (j === 1) {
        // A stepped azimuth bearing takes the weight of the shutters.
        const shoulder = spring + rise * .6;
        cylinder(ink, dx, shoulder + .21, z, r * .74, .57);
        cylinder(steel, dx, shoulder + .48, z, r * .76, .13);
        cylinder(graphite, dx, (shoulder + apex + .55) / 2, z, r * .57, apex - shoulder - .45);
        cylinder(ink, dx, apex + .09, z, r * .6, .25);
        if (west) {
          // The dark throat remains visible between the parked leaves.
          fit(box, ink, 0, apex + 1.34, -.35, 3.57, 2.43, 2.17);
          fit(window, graphite, -.29, apex + 1.42, .78, 1.27, 2.08, .19);
          fit(box, steel, -.29, apex + .49, 1.25, 1.43, .28, 1.24);
          for (const hand of [-1, 1]) {
            const x = -.29 + hand * 1.31, h = hand < 0 ? 2.67 : 3.31;
            fit(box, graphite, x, apex + .35 + h / 2, .15, 1.38, h, 3.18, -.24);
            fit(box, aluminium, x, apex + .39 + h / 2, 1.74, 1.35, h, .15, -.24);
            fit(box, shell, x, apex + .37 + h, -.22, 1.41, .18, 3.37, -.24);
          }
          fit(box, saffron, 1.02, apex + 3.27, 1.56, 1.36, .42, .11, -.24);
        } else {
          // A shallow survey cabin looks out under one long sun baffle.
          fit(box, graphite, -.42, apex + .75, 0, 5.72, 1.26, 2.95);
          fit(window, ink, -.79, apex + .81, 1.49, 4.71, .71, .11);
          fit(box, shell, -.85, apex + 1.48, .41, 5.36, .26, 4.15);
          fit(box, aluminium, -1.01, apex + .39, 1.6, 4.54, .12, .63);
          fit(box, shell, 1.96, apex + .85, 1.46, .77, 1.41, .62);
          fit(box, steel, -.15, apex + .79, 1.58, .12, .84, .1);
          fit(glow, ice, -2.36, apex + .53, 1.56, .75, .08, .05);
        }

        // A guided freight car shares the outboard wall with its winch.
        const top = apex + (west ? .39 : -.77), car = top - 2.09;
        shaft(steel, 3.58, 1.21, top, 1.72, 2.12);
        fit(box, shell, 3.58, top - .45, 1.36, 1.96, .93, 2.64);
        fit(box, ink, 3.58, car, 2.36, 1.66, 2.44, .43);
        for (const hand of [-1, 1]) {
          shaft(aluminium, 3.58 + hand * .87, 2.32, top - .87, .14, .34);
          fit(box, graphite, 3.58 + hand * .36, car, 2.62, .68, 2.19, .13);
        }
        fit(box, saffron, 3.58, car - .83, 2.71, 1.41, .43, .08);
        fit(glow, ice, 3.58, top - .8, 2.69, .9, .09, .06);
      } else {
        // The western service block rises clear of the nearer drum.
        // Its eastern counterpart is sunk into the basin, below Earth.
        const x = west ? -4.38 : -1.06, top = apex + (west ? 5.32 : 2.16);
        shaft(ink, x, -.74, top - .2, 3.42, 3.79);
        shaft(shell, x - .68, -.67, top, 2.26, 4.18);
        shaft(shell, x + 1.23, -.58, top - (west ? 1.38 : .67), 1.26, 4.36);
        fit(box, steel, x - .68, top - .16, -.67, 2.35, .16, 4.27);
        fit(box, saffron, x - .68, top - 1.06, 1.44, 2.26, .67, .1);
        fit(box, graphite, x - .68, top - 2.42, 1.53, 1.77, 1.57, .36);
        for (let i = 0; i < 3; i++) {
          fit(box, aluminium, x - .68, top - 1.93 - .43 * i, 1.77, 1.61, .14, .43, .53);
        }
        if (west) {
          cylinder(steel, dx, apex - .1, z, .82, .27);
          cylinder(ink, dx, apex + .11, z, .71, .18);
        } else {
          // Preserve the surveyed footings and light clearance over
          // the crater apron. Each lamp seats in a dark recess.
          for (let i = 0; i < 8; i++) {
            const a = i * TAU / 8, post = a + TAU / 16;
            box(steel, dx + r * Math.sin(post), (spring + bottom) / 2,
              z + r * Math.cos(post), .36, spring - bottom, .22, 0, post);
            if (i % 3 === 1) continue;
            const lampY = spring - .75;
            box(ink, dx + (r - .05) * Math.sin(a), lampY,
              z + (r - .05) * Math.cos(a), 1.83, .46, .22, 0, a);
            glow(amber, dx + (r + .08) * Math.sin(a), lampY,
              z + (r + .08) * Math.cos(a), 1.58, .18, .044, 0, a);
          }
        }
      }
    }

    // The transfer galleries sit in trenches, with the expansion joints
    // and insulated supply header exposed above the ground.
    for (let i = 1; i < sites.length; i++) {
      const [x0, z0] = sites[i - 1], [x1, z1] = sites[i];
      const angle = Math.atan2(x1 - x0, z1 - z0), midX = (x0 + x1) / 2, midZ = (z0 + z1) / 2;
      const length = Math.hypot(x1 - x0, z1 - z0) - 4.68;
      box(graphite, midX, -.68, midZ, 2.21, 4.54, length, 0, angle);
      box(stripe, midX, 1.65, midZ, 2.29, .2, length, 0, angle);
      box(steel, midX, -.621, midZ, 2.43, 4.91, .398, 0, angle);
      const a = .775 * side;
      const point = t => [midX + a * Math.cos(angle) + t * Math.sin(angle), 1.938,
        midZ - a * Math.sin(angle) + t * Math.cos(angle)];
      rod(aluminium, .145, point(-length / 2), point(length / 2));
    }
  }

  function collectors(side) {
    const yaw = collectorYaw, pitch = collectorPitch;
    const c = Math.cos(yaw), s = Math.sin(yaw);
    const rise = Math.cos(pitch), lean = Math.sin(pitch);
    for (let bank = 0; bank < 3; bank++) {
      const [x, y, z] = collectorBank(side, bank);
      // Keep the pivot, rear tubes and glass in the chart's inclined frame.
      function at(u, v, normal) {
        const offset = lean * v + rise * normal;
        return [x + c * u + s * offset, y + rise * v - lean * normal, z - s * u + c * offset];
      }

      // Four leaves on separate torque tubes. A shorter top sheet and open
      // slots break the silhouette against the ridge from either side.
      for (let row = 0; row < 4; row++) {
        const v = (row - 1.5) * 1.16;
        const left = row === 3 ? -2.28 : -3.36, right = 3.36;
        box(graphite, ...at((left + right) / 2, v, 0), right - left, 1.02, .116, pitch, yaw);
        for (const [a, b] of [[left + .035, -.69], [-.62, right - .035]]) {
          window(graphite, ...at((a + b) / 2, v, .07), b - a, .959, .032, pitch, yaw);
        }
        rod(steel, .096, at(left + .23, v, -.14), at(right - .23, v, -.14));
      }
      box(aluminium, ...at(0, 0, -.306), .356, 3.87, .231, pitch, yaw);
      rod(graphite, .315, at(-.69, 0, -.668), at(.69, 0, -.668));
      rod(saffron, .248, at(.675, 0, -.668), at(.751, 0, -.668));

      // A single buried caisson carries the axle. Only the leaves tilt.
      const [px, top, pz] = at(0, 0, -.668);
      const cap = bank === 2 ? 1.4 : 1.05;
      box(graphite, px, (cap - 2.6) / 2, pz, 1.43, cap + 2.6, 1.19, 0, yaw);
      box(steel, px, cap, pz, 1.49, .134, 1.25, 0, yaw);
      box(shell, px, (top + cap) / 2, pz, .806, top - cap, .46, 0, yaw);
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

  function arrayMast(x, z, sill, bearing, bays, wing) {
    // Both buried piles carry the tilting load. The roof unit has a sealed
    // upstand so its swivel and the lower edge of the array clear the shield.
    const roof = bays === 1;
    const shoe = roof ? sill + .39 : sill;
    for (const side of [-1, 1]) {
      cylinder(steel, x + side * .6, (shoe - 2) / 2, z, .225, shoe + 2);
    }
    if (roof) box(steel, x, shoe - .66, z, 1.69, 1.23, .78);
    box(graphite, x, shoe, z, 1.83, .31, .94);

    // The two western booms rake apart. The inner extrusion slides out
    // along the same axis as its enamel sleeve, past the jack's top pin.
    const hand = bays === 4 ? -1 : 1;
    const rise = bearing - shoe;
    const toe = roof ? 0 : -.43 * hand;
    const pivot = roof ? 0 : hand * rise * .073;
    const angle = Math.atan2(toe - pivot, rise);
    const length = Math.hypot(pivot - toe, rise);
    const at = t => x + toe + (pivot - toe) * t;
    function stage(paint, start, end, width, depth) {
      const mid = (start + end) / 2;
      box(paint, at(mid), shoe + rise * mid, z, width, length * (end - start), depth, 0, 0, angle);
    }
    if (roof) {
      stage(shell, 0, 1, .65, .59);
    } else {
      const seam = bays === 4 ? .47 : .63;
      stage(shell, 0, seam - .01, .53, .62);
      stage(graphite, seam - .02, seam, .58, .67);
      stage(aluminium, seam - .01, 1, .25, .33);
      const pin = seam - .08;
      const joint = [at(pin), shoe + rise * pin, z];
      rod(steel, .094, [x + .58 * hand, shoe, z], joint);
      cylinder(steel, ...joint, .16, .69, Math.PI / 2);
      box(shell, x + .58 * hand, shoe + .21, z, .34, .41, .49);
    }
    cylinder(graphite, at(1), bearing, z, .31, .24);
    cylinder(aluminium, at(1), bearing + .33, z, .158, .48);

    // A single offset aperture and its counterweight turn together. The
    // long-range sets stack their two tiles vertically, the others across.
    const p = new THREE.Vector3();
    function head(part, paint, u, v, out, w, h, d) {
      p.set(at(1), bearing + .99, z).addScaledVector(across, hand * u)
        .addScaledVector(up, v).addScaledVector(axis, out);
      part(paint, p.x, p.y, p.z, w, h, d, pointing);
    }
    const tall = bays === 7;
    const w = (tall ? 1.28 : 2.13) * wing;
    const h = tall ? 2.17 : 1.04;
    const u = .19 + w / 2, v = tall ? .43 : .09;
    head(box, graphite, 0, .16, 0, .29, 1.52, .44);
    head(box, steel, (w - .43) / 2, 0, -.112, w + .89, .21, .15);
    head(box, aluminium, -.49, 0, 0, .43, .57, .47);
    head(box, shell, u, v, 0, w, h, .16);
    for (const s of [-1, 1]) {
      head(box, ink, u + (tall ? 0 : s * w / 4), v + (tall ? s * h / 4 : 0), .11,
        (tall ? w : w / 2) - .07, (tall ? h / 2 : h) - .07, .075);
    }
    head(box, steel, .32, v, -.115, .156, h - .12, .093);
    head(box, saffron, 0, .91, 0, .31, .13, .46);
    head(glow, ice, 0, .72, .226, .09, .16, .036);
    head(glow, amber, 0, .72, -.226, .09, .16, .036);
  }
  arrayMast(-12, -23, .75, 10.85, 7, .74);
  arrayMast(-14, -24, .45, 8, 4, .78);
  arrayMast(21, -18, 5.16, 6.18, 1, .61);
  arrayMast(8, 24, 1.54, 14.23, 7, 1.06);

  // The rear station is a prime-focus paraboloid. Three shorter lower
  // sectors leave room to swing the reflector past its elevation drive.
  const hub = new THREE.Vector3(-10, 6, 26);
  const focus = 3.92, radius = 4.32, sectors = 20;
  const sag = r => r * r / (4 * focus);
  const dishPoint = (x, y, depth) => hub.clone().addScaledVector(across, x)
    .addScaledVector(up, y).addScaledVector(axis, depth);
  const shaft = (paint, r, from, to) => rod(paint, r,
    dishPoint(0, 0, from).toArray(), dishPoint(0, 0, to).toArray());

  // Bed the turntable on four piles, independent of the local slope.
  // The broad drive pylon carries the motor, the slim one an idler.
  const pivot = dishPoint(0, 0, -1.23);
  const yaw = Math.atan2(-across.z, across.x);
  const mount = (x, y, z) => [pivot.x + across.x * x - across.z * z, y,
    pivot.z + across.z * x + across.x * z];
  for (const side of [-1, 1]) {
    for (const end of [-1, 1]) {
      box(graphite, ...mount(side * 1.38, -.39, end * .98), .91, 2.68, .91, 0, yaw);
    }
    box(steel, ...mount(side * 1.38, 1.03, 0), .94, .26, 3.04, 0, yaw);
  }
  box(graphite, ...mount(0, 1.26, 0), 3.76, .25, 2.89, 0, yaw);
  rod(aluminium, 1.51, mount(0, 1.38, 0), mount(0, 1.56, 0));
  box(ink, ...mount(0, 1.74, 0), 4.14, .4, 1.94, 0, yaw);
  const height = pivot.y - 1.88;
  for (const side of [-1, 1]) {
    const x = side * 1.61, width = side === 1 ? .81 : .49;
    box(shell, ...mount(x, 1.88 + height / 2, -.29),
      width, Math.hypot(height, .58), .87, Math.atan2(.58, height), yaw);
    box(steel, ...mount(x, 1.88 + height / 2, .34),
      width * .66, Math.hypot(height, .68), .29, -Math.atan2(.68, height), yaw);
    rod(graphite, .55, mount(x - width * .56, pivot.y, 0), mount(x + width * .56, pivot.y, 0));
  }
  rod(steel, .32, mount(-1.92, pivot.y, 0), mount(2.23, pivot.y, 0));
  rod(saffron, .39, mount(2.05, pivot.y, 0), mount(2.27, pivot.y, 0));
  box(graphite, ...mount(2.07, pivot.y - .82, -.2), .45, 1.16, .73, 0, yaw);
  box(aluminium, ...mount(2.32, pivot.y - .86, -.2), .09, .92, .67, 0, yaw);

  // Black flared throat around the recessed vertex. The back of this
  // drum takes the tilt shaft and the roots of the reflector stiffeners.
  shaft(graphite, 1.16, -1.58, -.32);
  shaft(ink, 1.27, -.43, -.25);
  const angle = TAU / sectors, span = 2 * Math.tan(angle / 2);
  const frame = new THREE.Matrix4(), q = new THREE.Quaternion();
  for (let i = 0; i < sectors; i++) {
    const a = i * angle, short = i >= 14 && i <= 16;
    const out = across.clone().multiplyScalar(Math.cos(a)).addScaledVector(up, Math.sin(a));
    const tangent = new THREE.Vector3().crossVectors(axis, out);
    const point = (r, depth) => hub.clone().addScaledVector(out, r).addScaledVector(axis, depth);

    // Use the actual chord slope for each folded sheet. A strip of sky
    // through the outer course is bounded by two webs and a solid lip.
    function sheet(paint, r0, r1, gauge, width, offset = 0, z0 = sag(r0), z1 = sag(r1)) {
      const start = point(r0, z0), end = point(r1, z1);
      const radial = end.clone().sub(start).normalize();
      const normal = new THREE.Vector3().crossVectors(radial, tangent);
      const centre = start.clone().lerp(end, .5).addScaledVector(tangent, offset)
        .addScaledVector(normal, -gauge / 2);
      q.setFromRotationMatrix(frame.makeBasis(radial, tangent, normal));
      box(paint, ...centre.toArray(), start.distanceTo(end) + .012, width, gauge, q);
    }
    sheet(ink, 1.15, 1.79, .18, 1.32 * span, 0, -.31, sag(1.79));
    sheet(aluminium, 1.77, 2.48, .104, 1.84 * span);
    sheet(shell, 2.48, 3.17, .107, 2.51 * span);
    if (!short) {
      for (const side of [-1, 1]) sheet(aluminium, 3.17, 3.91, .1, .36, side * .311);
      sheet(i === 12 ? steel : shell, 3.91, radius, .14, 3.93 * span);
    }
    const edge = short ? 3.17 : radius;
    sheet(short ? steel : aluminium, edge - .09, edge, .29, (edge - .1) * span,
      0, sag(edge - .09) + .021, sag(edge) + .021);
    if (i % 2 === 0 || i === 15) {
      sheet(graphite, .94, edge - .04, .21, .125, 0, -1.18, sag(edge) - .19);
    }

    // Two tension stays and one rigid service boom converge on the
    // receiver. The boom carries the waveguide from the short sill.
    if (i === 2 || i === 8 || i === 15) {
      const start = point(edge - .07, sag(edge) - .04);
      const end = point(.23, focus + .33);
      const along = end.clone().sub(start).normalize();
      q.setFromRotationMatrix(frame.makeBasis(along, tangent,
        new THREE.Vector3().crossVectors(along, tangent)));
      const boom = i === 15;
      box(boom ? shell : steel, ...start.clone().lerp(end, .5).toArray(),
        start.distanceTo(end) + .1, boom ? .23 : .074, boom ? .19 : .083, q);
      if (boom) {
        const shift = tangent.clone().multiplyScalar(.143);
        rod(steel, .055, start.add(shift).toArray(), end.add(shift).toArray());
      }
    }
  }

  // The horn mouth is at the focus. An insulated offset electronics
  // pack rests on its back, with a single deck-facing pilot light.
  shaft(steel, .38, focus, focus + .17);
  shaft(ink, .32, focus - .012, focus + .08);
  shaft(graphite, .29, focus + .15, focus + .74);
  box(shell, ...dishPoint(.21, .04, focus + .61).toArray(), .63, .48, .41, pointing);
  box(steel, ...dishPoint(.23, .04, focus + .83).toArray(), .51, .38, .06, pointing);
  glow(ice, ...dishPoint(.33, .08, focus + .87).toArray(), .13, .054, .031, pointing);
}

function consoles(kit, stagesLit, channels) {
  const { box, casing, cylinder, glow, window, signal, label } = kit;
  for (const [i, name] of ['01 RELAY', '02 WITNESS', '03 VESPER'].entries()) {
    const x = [-8, 8, 0][i], z = i === 2 ? -9 : 2;
    const lamp = stagesLit[i];
    // Keep the feet aligned with the deck anchors. Only the core needs
    // a clear front cavity for the full travel of its removable battery.
    casing(ink, x, .09, z, 3.24, .17, 2.12);
    casing(steel, x, .20, z, 3.12, .11, 2);
    for (const s of [-1, 1]) {
      cylinder(steel, x + s * 1.49, .168, z - .58, .095, .316);
    }
    if (i === 2) casing(graphite, x, 1.045, z - .59, 3.02, 1.628, .63);
    else casing(graphite, x, 1.04, z - .258, 2.346, 1.658, 1.31);
    // A removable rear panel seals the return plenum. Offset the intake
    // to leave room for a service hatch on the drive side.
    const hand = i === 1 ? -1 : 1;
    casing(ink, x, 1.07, z - .919, 2.81, 1.634, .154);
    box(i === 0 ? shell : aluminium, x + hand * .451, 1.072, z - .992, 1.747, 1.464, .111);
    box(graphite, x - hand * .884, 1.072, z - .992, .799, 1.464, .111);
    for (let j = 0; j < 7; j++) {
      box(steel, x - hand * .884, .658 + j * .138, z - 1.069, .662, .062, .108, -.38);
    }
    for (const s of [-1, 1]) {
      box(ink, x + hand * 1.198, 1.072 + s * .481, z - 1.068, .066, .189, .064);
    }
    label(name, x, 2.055, z + .702, .17, shell);
    if (i === 2) continue;
    casing(ink, x, .664, z + .486, 2.156, .869, .539);
    casing(i === 0 ? graphite : aluminium, x, 1.078, z + .63, 2.19, .145, .85);
    if (i === 0) {
      // Three broad porcelain rockers in the same order as the transfer
      // panel. The centre switch stays closed to keep the pumps running.
      for (let j = -1; j <= 1; j++) {
        const px = x + j * .65, tilt = j === 1 ? -.32 : .32;
        box(steel, px, 1.157, z + .875, .533, .035, .305);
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
    } else {
      // Two independent optical readers. The coloured seals retract
      // together only after the two local records have been verified.
      for (const s of [-1, 1]) {
        const px = x + s * .535, readout = px - s * .207;
        const frame = s < 0 ? graphite : steel, tint = s < 0 ? amber : ice;
        window(ink, readout, 1.486, z + .666, .44, .306, .038);
        for (let j = 0; j < 5; j++) {
          const channel = j % 3;
          const height = channel === 0 ? .105 : channel === 1 ? .192 : .15;
          signal(channels[channel], readout - .16 + .08 * j, 1.487, z + .689, .044, height, .017);
        }
        glow(tint, readout, 1.286, z + .666, .355, .027, .014);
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
    }
  }
}

function coreHousing(kit, live, latch) {
  const { box, cylinder, casing, rod, signal } = kit;

  // The port end of the hoop pivots higher than the return end. Each
  // sweeping brace lands on a pair of piles just outside the deck.
  for (const s of [-1, 1]) {
    const port = s < 0;
    const bearing = port ? [-8.326, 7.06, -20] : [7.916, 5.04, -20];
    const knee = port ? [-7.44, 3.91, -20] : [6.93, 3.01, -20];
    rod(graphite, .256, [s * 6, -.8, -20], bearing);
    rod(steel, .148, [s * 2.7, -.8, -20], knee);
    for (const x of [2.7, 6]) {
      cylinder(graphite, s * x, -.048, -20, .614, 1.076);
      cylinder(aluminium, s * x, .418, -20, .638, .104);
    }
    cylinder(ink, bearing[0], bearing[1], -20.11, .49, 1.322, Math.PI / 2);
    cylinder(steel, bearing[0], bearing[1], -19.448, .348, .153, Math.PI / 2);
    cylinder(graphite, bearing[0], bearing[1], -19.351, .211, .085, Math.PI / 2);
    casing(shell, s * 1.28, 1.244, -9.534, .418, 2.113, .838);
  }

  // The closed back of the pressure vessel ends immediately behind the
  // optical glass. Leave the well and the moving shutter volume empty.
  cylinder(ink, 0, 3.82, -9.191, 1.473, 1.318, Math.PI / 2);
  cylinder(graphite, 0, 3.82, -9.863, 1.348, .125, Math.PI / 2);

  // The socket is hollow. The rolled front lip sits below the rear
  // corner of the pack as it tips. Leave the tray clear between skids.
  box(ink, 0, 1.016, -9.2, 1.85, 1.4, .04);
  box(graphite, 0, .306, -8.699, 2.17, .118, 1.108);
  box(steel, 0, .295, -8.09, 2.17, .097, .14, .18);
  box(ink, 0, .261, -8.012, 2.17, .105, .046);

  const pitch = Math.atan2(drop, travel), run = Math.hypot(drop, travel);
  const cos = Math.cos(pitch), sin = Math.sin(pitch);
  for (const s of [-1, 1]) {
    // Back the entire length of each channel, including the lower stop.
    // The indicator faces sit just proud of the machined socket boots.
    box(graphite, s * .995, .968, -8.849, .18, 1.24, .788);
    box(ink, s * .994, .831, -8.422, .176, .377, .103);
    signal(latch, s * 1.01, 1.27, -8.3, .052, .286, .014);

    // The 92 mm roller runs in a 98 mm slot. Measure both lips and the
    // stop along the same incline as the axle, leaving 3 mm per side.
    for (const offset of [-.071, .071]) {
      box(offset > 0 ? steel : aluminium, s * .861, packY - drop / 2 + cos * offset,
        packZ + travel / 2 + sin * offset, .094, .044, run + .128, pitch);
    }
    box(graphite, s * .861, packY - drop - sin * .074,
      packZ + travel + cos * .074, .102, .19, .032, pitch);

    for (const x of [.32, .58]) {
      cylinder(steel, x * s, 1.385, -9.1775, .071, .005, Math.PI / 2);
      signal(live, x * s, 1.385, -9.1735, .079, .032, .003);
    }
  }
}

function batteryDrawer(root, latch, live, finishMaterial) {
  const drawer = new THREE.Group();
  drawer.name = 'Vesper removable battery';
  root.add(drawer);
  const { box, casing, cylinder, label, signal, finish } = fabrication(drawer, finishMaterial);
  casing(graphite, 0, 0, -.022, 1.58, .75, .516);
  // The enamel front is part of cartridge(). Its localized cover sits
  // over the same stencil, so both travel with the handle and lamp bank.
  label('BATTERY', .102, .15, .342, .118, ink);
  // Repeat the battery terminal and lightning cut from the map on the
  // nameplate. This stays readable after the latch lights go dark.
  box(ink, -.55, .14, .342, .128, .156, .012);
  box(ink, -.55, .227, .342, .056, .025, .012);
  box(shell, -.55, .103, .349, .128, .012, .006);
  for (const side of [-1, 1]) {
    box(shell, -.55 + side * .007, .158 - side * .018, .349,
      .022, .063, .006, 0, 0, -.627);
  }
  box(shell, -.55, .158, .349, .053, .019, .006);
  const gripZ = .51;
  for (const s of [-1, 1]) {
    cylinder(steel, s * .80, 0, 0, .105, .026, 0, Math.PI / 2);
    cylinder(aluminium, s * .847, 0, 0, .046, .1, 0, Math.PI / 2);
    cylinder(aluminium, s * .378, -.115, gripZ, .047, .132, 0, Math.PI / 2);
    cylinder(graphite, s * .339, -.115, gripZ, .068, .033, 0, Math.PI / 2);
    signal(latch, .666 * s, -.11, .326, .062, .27, .044);
  }
  // Leave 11 cm behind the overmould for the knuckles of a pressure glove.
  cylinder(ink, 0, -.115, gripZ, .056, .66, 0, Math.PI / 2);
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
  // Turn the shoulder down into a blackened dish. Only the final cut at
  // the bore exposes bare metal. Its inward slope picks up the low sun.
  const profile = [
    [1.405, -.266, ink], [1.405, 0, ink], [1.395, .012, ink],
    [1.355, .027, graphite], [1.302, .031, graphite], [1.239, .031, graphite],
    [1.037, .018, ink], [.954, .018, ink],
    [.95, .017, steel], [.937, .009, aluminium], [.93, .005, steel],
    [.93, -.006, ink],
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
    new THREE.MeshStandardMaterial({ vertexColors: true, metalness: .63, roughness: .29 }));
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
  const leafPitch = .005, leafDepth = .003, halfSpan = .459;
  const shape = new THREE.Shape();
  shape.moveTo(-.88, 0);
  shape.lineTo(.12, -halfSpan);
  shape.lineTo(.23, 0);
  shape.lineTo(.12, halfSpan);
  shape.closePath();
  const leaf = new THREE.ExtrudeGeometry(shape, { steps: 1, depth: leafDepth, bevelEnabled: false });
  // The positive-Y shoulder slides beneath the next leaf. Shade the lap
  // in local space so the brushed faces stay distinct as they rotate.
  const { position, normal } = leaf.attributes;
  const shade = new Float32Array(position.count * 3);
  for (let i = 0; i < position.count; i++) {
    const value = normal.getZ(i) > 0 ? .62 - .38 * position.getY(i) / halfSpan : .12;
    shade.fill(value, i * 3, i * 3 + 3);
  }
  leaf.setAttribute('color', new THREE.BufferAttribute(shade, 3));
  const shutters = new THREE.InstancedMesh(leaf,
    new THREE.MeshStandardMaterial({ color: steel, vertexColors: true, metalness: .61, roughness: .46 }), 8);
  shutters.name = 'Vesper aperture';
  const pivot = new THREE.Object3D();
  shutters.position.set(0, 3.82, -8.337);
  shutters.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1.38);
  root.add(shutters);
  // Each leaf carries one hollow silver point. Keep its shoulders just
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
    new THREE.MeshStandardMaterial({ color: aluminium, metalness: .39, roughness: .42 }), 8);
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
    // Keep the relief, machining marks and encoded corner shade shared
    // with the descent scene. The surface adds an authored finish per part.
    const profile = 'flat varying vec3 vFinishPair;\n';
    shader.vertexShader = 'attribute vec3 finishPair;\n' + profile +
      shader.vertexShader.replace('#include <begin_vertex>', `
        #include <begin_vertex>
        vFinishPair = finishPair;
      `);
    shader.fragmentShader = profile + shader.fragmentShader.replace('#include <lights_physical_fragment>', `
      // Use metres in the base frame so a boot-sized rail and a pressure
      // housing pick up the same fine dust along their bottom edges.
      vec3 site = cameraPosition - vViewPosition * mat3(viewMatrix);
      vec3 worldNormal = normal * mat3(viewMatrix);
      vec2 plane = abs(worldNormal.y) > .65 ? site.xz :
        vec2(abs(worldNormal.x) > abs(worldNormal.z) ? site.z : site.x, site.y);
      vec2 grain = texture2D(roughnessMap, plane * .54).rg - .5;
      float dust = (.43 * (1. - smoothstep(.0, .35, site.y)) +
        .048 * max(0., worldNormal.y)) * clamp(.88 + 2. * grain.x, .35, 1.5);
      float bare = texelRoughness.a * .64;
      float finish = mix(vFinishPair.x, .77, bare);
      metalnessFactor = finish * (1. - dust);
      roughnessFactor = clamp(vFinishPair.y + .55 * grain.y +
        .13 * (texelRoughness.g - .53) + .35 * dust - .09 * bare, .21, .94);
      float lightness = dot(diffuseColor.rgb, vec3(.25,.58,.17));
      vec3 coat = mix(diffuseColor.rgb, vec3(lightness), .32 * (1. - bare));
      diffuseColor.rgb = mix(coat * (1. + .63 * grain.x), vec3(.25,.239,.219), dust);
      if (vFinishPair.z > .5) {
        // Continue the two pools of service light down the loading ramp.
        // The ramp faces the landing rose, along the lock's local +Z.
        vec2 lock = vec2(${westSites[0][0].toFixed(3)}, ${westSites[0][1].toFixed(3)});
        vec2 forward = normalize(vec2(0.,12.) - lock);
        vec2 offset = site.xz - lock;
        float reach = dot(offset, forward) - 2.19;
        float across = abs(dot(offset, vec2(forward.y, -forward.x))) - 1.13;
        float falloff = 1. / (1. + .24 * reach * reach + .79 * across * across);
        totalEmissiveRadiance += vec3(.27,.37,.46) * falloff * max(0., worldNormal.y)
          * (diffuseColor.rgb + .016);
      }
      #include <lights_physical_fragment>
    `).replace('#include <aomap_fragment>', `
      #include <aomap_fragment>
      float footHeight = cameraPosition.y - dot(viewMatrix[1].xyz, vViewPosition);
      float bounce = mix(.70, 1., smoothstep(0., .16, footHeight));
      reflectedLight.indirectDiffuse *= bounce;
      reflectedLight.indirectSpecular *= bounce;
    `);
  };
  const kit = fabrication(root, metal, baseShade);
  platform(root, kit, routes);
  const finish = instrumentFinish();
  const manifolds = serverManifolds(root, finish);
  serverRows(kit, channels, manifolds);
  manifolds.mount();
  infrastructure(kit);
  consoles(kit, routes, channels);
  coreHousing(kit, live, latch);
  // Each interlock retires two vanes on either side of the split hoop.
  const banks = routes.map((_, i) => lamp('Radiator bank ' + i));
  radiatorCrown((color, x, y, z, w, h, d, turn, lit, bank) => {
    if (lit) kit.signal(banks[bank], x, y + 4.85, z - 20.25, w, h, d, 0, 0, turn);
    else kit.box(color, x, y + 4.85, z - 20.25, w, h, d, 0, 0, turn);
  });
  const battery = batteryDrawer(root, latch, live, metal);
  fitInstruments(root, battery, kit, routes, live, finish);
  const updateGlass = installGlass(root);
  const interlock = kit.finish();
  addOutpostDetails(root, finish.normalMap);
  createLunarContact(root);
  const interiors = createLunarInteriors(root);
  const optics = createVesperLens();
  addLunarInscriptions(root, battery);
  const close = aperture(root, optics.material, optics.pupil);
  const trace = new THREE.Color(0x62ddf7);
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
    updateGlass(t, index, emission.power, reduced);
    // The initial relay preview also primed the bays. Skip their fade on re-entry.
    interiors.update(t, phase, reduced || restoringShutdown);
    if (index === 2) latch.color.multiplyScalar(1.9 * pulse);
    for (let i = 0; i < 3; i++) {
      const retired = index > i && i < 2;
      banks[i].color.setHex(retired ? 0x242728 : 0xff8648).multiplyScalar(retired ? 1 : 3.15).lerp(cold, dark);
      if (index === i) routes[i].color.copy(trace).multiplyScalar(1.55 * pulse);
      else routes[i].color.setHex(i < index ? 0x568178 : 0x975c42);
      const activity = reduced ? 1 : .71 + .29 * Math.sin(t * (2.17 + i) + i * 1.47);
      channels[i].color.setHex(i === 0 ? amber : ice).multiplyScalar(.72 * activity).lerp(cold, dark);
    }
    return emission;
  }
  update(0, 'relay', true);
  lastPhase = -1;
  scene.add(root);
  return { update };
}
