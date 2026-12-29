import * as THREE from 'three';
import { Machine, alloy } from './lunar-machine.js';
import { witnessOptics } from './lunar-glass.js';
import { coronagraph, cartridge, socket } from './lunar-vesper.js';

const { black, gasket, blue, ceramic, brass, steel, silver, copper, ochre } = alloy;

// Fit a rigid group in its own coordinates before the station is baked.
// Keep its original UVs and fold it into the same indexed draw.
function assemble(m, matrix, build) {
  const start = m.xyz.length;
  build();
  const v = new THREE.Vector3();
  for (let i = start; i < m.xyz.length; i += 3) {
    v.fromArray(m.xyz, i).applyMatrix4(matrix).toArray(m.xyz, i);
    v.fromArray(m.normal, i).transformDirection(matrix).toArray(m.normal, i);
  }
}

function chassis(m, kit, x, z, index, lamp) {
  const relay = index === 0, core = index === 2;
  // Leave the full width of the translated title clear of the shoulders.
  const width = core ? 2.25 : relay ? 2.69 : 2.37;
  m.pad(relay ? ceramic : blue, 0, 2.037, 0.659, width, 0.505, 1.509, 0.061, 0.024);
  m.pad(gasket, 0, 2.055, 0.679, 2.15, 0.412, 0.057, 0.032, 0.01);
  m.pad(blue, 0, 2.055, 0.696, 2.087, 0.366, 0.038, 0.017, 0.007);
  m.pad(black, 0, 2.256, 0.745, 1.132, 0.062, 0.145, 0.012, 0.008);
  kit.signal(lamp, x, 2.254, z + 0.745, 1.053, 0.019, 0.012);

  // The bridge spans the removable core. Its two structural piers sit
  // beyond the socket, including the trunnions when the pack tips out.
  if (core) {
    for (const s of [-1, 1]) {
      m.pad(gasket, s * 1.334, 1.19, 0.77, 0.432, 1.939, 1.613, 0.044, 0.019);
      m.pad(ceramic, s * 1.347, 1.243, 0.835, 0.346, 1.813, 1.537, 0.037, 0.022);
      m.pad(ochre, s * 1.347, 0.531, 0.843, 0.348, 0.128, 0.033, 0);
      m.pad(black, s * 1.345, 1.443, 0.859, 0.135, 0.508, 0.062, 0.034, 0.012);
      kit.signal(lamp, x + s * 1.345, 1.443, z + 0.86, 0.037, 0.426, 0.011);
    }
    return;
  }

  // Relay's drive bolts to a deep left cheek. Witness has its film
  // transport on the other side and a lower, sloping camera housing.
  const side = relay ? -1 : 1;
  const cheek = (color, profile, front, depth, bevel) =>
    m.plate(color, profile.map(([u, v]) => [u * side, v]), front, depth, bevel);
  cheek(gasket, [[1.056, 0.231], [1.462, 0.231], [1.526, 1.759],
    [1.333, 2.076], [1.056, 2.076]], 0.735, 1.548, 0.016);
  if (relay) {
    cheek(ceramic, [[1.115, 0.303], [1.492, 0.303], [1.57, 0.421],
      [1.57, 2.115], [1.41, 2.288], [1.115, 2.288]], 0.826, 1.601, 0.027);
    m.pad(black, -1.321, 1.62, 0.84, 0.233, 0.877, 0.047, 0.043, 0.008);
    for (let i = 0; i < 3; i++) {
      m.pad(steel, -1.32, 1.385 + 0.23 * i, 0.864, 0.113, 0.133, 0.049, 0.016, 0.007);
      kit.signal(lamp, x - 1.32, 1.399 + 0.23 * i, z + 0.865, 0.082, 0.032, 0.009);
    }
    m.pad(ochre, -1.335, 0.504, 0.832, 0.287, 0.055, 0.016, 0);
  } else {
    cheek(blue, [[1.115, 0.278], [1.502, 0.278], [1.586, 0.436],
      [1.586, 1.521], [1.39, 2.063], [1.115, 2.063]], 0.818, 1.6, 0.028);
    m.pad(black, 1.328, 1.308, 0.839, 0.324, 1.07, 0.06, 0.046, 0.019);
    m.pad(steel, 1.328, 1.31, 0.858, 0.257, 1, 0.045, 0.039, 0.009);
    kit.signal(lamp, x + 1.328, 1.698, z + 0.86, 0.162, 0.035, 0.011);
    for (const y of [1.041, 1.39]) {
      m.turn(1.328, y, 0.854, [
        [0.109, -0.012], [0.109, 0.044, black], [0.087, 0.044, steel],
        [0.087, 0.112, blue], [0.071, 0.121, gasket], [0.015, 0.121, gasket],
      ], 20);
      m.pad(ceramic, 1.328, y + 0.046, 0.979, 0.012, 0.06, 0.009, 0);
    }
  }

  // One arched grab rail on the aisle side. The boot is separate from
  // the body so the pressure glove can pass all the way behind the grip.
  const u = -side * 1.278;
  m.pad(relay ? blue : ceramic, u, 1.045, 0.631, 0.388, 1.622, 1.444, 0.084, 0.026);
  for (const y of [0.614, 1.558]) {
    m.pad(gasket, u, y, 0.73, 0.189, 0.185, 0.153, 0.048, 0.014);
    m.pad(steel, u, y, 0.773, 0.132, 0.131, 0.065, 0.031, 0.009);
  }
  m.hose(steel, 0.044, [[u, 0.614, 0.754], [u, 0.614, 0.898], [u, 0.682, 0.96],
    [u, 0.767, 0.96], [u, 1.406, 0.96], [u, 1.489, 0.96], [u, 1.558, 0.898],
    [u, 1.558, 0.754]], 28, 10);
  m.hose(gasket, 0.057, [[u, 0.799, 0.96], [u, 1.382, 0.96]], 1, 12);
}

export function fitInstruments(root, drawer, kit, routes, power, finish) {
  const names = ['Relay transceiver', 'Witness spectrometer', 'Vesper armature'];
  for (const [i, x] of [-8, 8, 0].entries()) {
    const z = i === 2 ? -9 : 2;
    const m = new Machine();
    chassis(m, kit, x, z, i, routes[i]);
    if (i === 0) transceiver(m);
    else if (i === 1) spectrometer(m);
    else socket(m);
    m.mount(root, names[i], finish, x, 0, z);
  }
  coronagraph(root, finish, kit, power);
  cartridge(drawer, finish);
}

// An azimuth bearing carries the fork. Its cross shaft runs behind the
// reflector, leaving the entire aperture open apart from the feed stays.
function transceiver(m) {
  m.pad(gasket, 0, 1.456, 0.559, 2.154, 0.661, 0.348, 0.044, 0.011);
  for (const s of [-1, 1]) {
    m.pad(blue, s * 1.001, 1.456, 0.644, 0.136, 0.585, 0.21, 0.016, 0.009);
    m.pad(steel, 0, 1.456 + s * 0.259, 0.607, 1.886, 0.08, 0.129, 0.011, 0.008);
    for (const y of [1.286, 1.626]) {
      m.turn(s * 1.002, y, 0.642, [
        [0.036, -0.008], [0.036, 0.018, black], [0.022, 0.018, steel], [0.019, 0, black],
      ], 8);
    }
    // Roll guards straddle the centre rocker, with enough space for its throw.
    const x = s * 0.324;
    m.hose(steel, 0.017, [[x, 1.129, 0.996], [x, 1.281, 0.996], [x, 1.31, 0.96],
      [x, 1.31, 0.773], [x, 1.281, 0.745], [x, 1.129, 0.745]], 15, 8);
  }
  m.pad(black, 0, 0.647, 0.783, 2.061, 0.784, 0.139, 0.05, 0.013);
  m.pad(ceramic, -0.299, 0.647, 0.855, 1.397, 0.708, 0.155, 0.033, 0.018);
  m.pad(gasket, -0.3, 0.658, 0.864, 1.04, 0.402, 0.048, 0.028);
  for (let j = 0; j < 5; j++) {
    m.pad(steel, -0.3, 0.512 + j * 0.075, 0.903, 0.982, 0.031, 0.059, 0, 0.006);
  }
  m.pad(blue, 0.716, 0.647, 0.864, 0.558, 0.708, 0.16, 0.037, 0.018);
  m.turn(0.716, 0.678, 0.863, [
    [0.21, -0.023], [0.21, 0.036, black], [0.19, 0.059, steel], [0.162, 0.059, silver],
    [0.162, 0.04, gasket], [0.124, 0.04, black], [0.124, 0.113, blue], [0.105, 0.127, steel],
    [0.051, 0.127, gasket],
  ], 24);
  m.pad(ochre, 0.716, 0.678, 1.041, 0.191, 0.059, 0.093, 0.011, 0.007);
  for (let i = -3; i <= 3; i++) {
    const a = 0.372 * i;
    m.pad(black, 0.177 * Math.sin(a) + 0.716, 0.177 * Math.cos(a) + 0.678, 0.924,
      0.011, 0.012, 0.01, 0);
  }

  const base = new THREE.Matrix4().makeRotationY(0.221).setPosition(-0.117, 3.456, -0.23);
  assemble(m, base, () => {
    const axle = new THREE.Matrix4().makeRotationY(Math.PI / 2).setPosition(0, -0.281, -0.342);
    assemble(m, axle, () => {
      m.turn(0, 0, 0, [
        [0.042, -0.552], [0.129, -0.552, blue], [0.161, -0.531, steel],
        [0.161, 0.48, steel], [0.216, 0.48, blue], [0.216, 0.693, blue],
        [0.189, 0.71, steel], [0.094, 0.71, ceramic], [0.084, 0.729, steel],
        [0.03, 0.729, black],
      ], 24);
      m.pad(black, 0, 0, 0.724, 0.103, 0.103, 1.28, 0.018);
    });
    for (const s of [-1, 1]) {
      const x = s * 0.407;
      m.pad(blue, x, -0.716, -0.156, 0.178, 1.01, 0.396, 0.05, 0.021);
      m.pad(ceramic, x, -0.716, -0.135, 0.135, 0.782, 0.077, 0.021, 0.012);
    }
    m.hose(black, 0.044, [[0.62, -0.411, -0.416], [0.807, -0.627, -0.56],
      [0.821, -1.205, -0.423], [0.476, -1.266, -0.091], [0.239, -1.157, -0.091]], 16);
    m.pad(blue, 0, -1.106, -0.023, 1.147, 0.221, 0.713, 0.041, 0.018);
  });
  const aim = base.clone().multiply(new THREE.Matrix4().makeRotationX(-0.687));
  assemble(m, aim, () => {
    m.turn(0, 0, 0, [
      [0.092, -0.59], [0.241, -0.59, blue], [0.241, -0.322, black],
      [0.45, -0.124, steel], [0.45, -0.027, blue],
    ], 24);
    reflector(m);
  });
}

function spectrometer(m) {
  readers(m);
  // A common tilted rail keeps the finder and science camera parallel.
  // The counterweight sits behind the short arm under the smaller tube.
  m.pad(blue, 0.291, 2.358, 0.086, 1.314, 0.203, 0.849, 0.054, 0.022);
  m.pad(gasket, 0.291, 2.467, -0.042, 0.687, 0.121, 0.584, 0.018, 0.009);
  m.plate(ceramic, [[-0.014, 2.497], [0.607, 2.497], [0.353, 3.253], [0.112, 3.253]],
    -0.034, 0.626, 0.024);
  m.plate(blue, [[-0.566, 2.997], [0.727, 3.226], [0.714, 3.518], [-0.59, 3.297]],
    0.123, 0.725, 0.036);
  m.turn(0.226, 2.985, -0.061, [
    [0.197, -0.028], [0.197, 0.215, gasket], [0.153, 0.245, steel], [0.098, 0.245, silver],
    [0.088, 0.225, black], [0.046, 0.252, blue], [0.033, 0.229, black],
  ], 24);
  m.pad(blue, -0.392, 2.901, -0.782, 0.453, 0.788, 0.353, 0.046, 0.014);
  m.hose(gasket, 0.053, [[0.82, 3.259, -1.295], [0.847, 3.077, -1.529],
    [0.702, 2.684, -1.406], [0.383, 2.469, -0.712], [0.309, 2.404, -0.49]], 15);
  for (const [i, matrix] of witnessOptics.entries()) {
    assemble(m, matrix, () => barrel(m, i === 1));
  }
}

// The reflector vertex is the local origin. Keep the feed on the optical
// axis so the complete assembly can be aimed as a single rigid body.
function reflector(m) {
  const radius = 1.48, depth = 0.38, thickness = 0.054;
  const focus = radius * radius / (4 * depth);
  const height = (r) => depth * (r / radius) ** 2;

  // Six enamel panels meet at narrow bare joints. Share the parabola's
  // analytic normal across those joints and break it only at the rim.
  const panel = Math.PI / 3, gap = 0.011;
  const angles = [];
  for (let i = 0; i < 6; i++) {
    const start = i * panel - Math.PI / 2;
    angles.push(start - gap / 2);
    for (let j = 0; j < 8; j++) angles.push(start + gap / 2 + (panel - gap) * j / 8);
  }
  for (let i = 0; i < angles.length; i++) {
    const a = angles[i], b = angles[(i + 1) % angles.length];
    const ends = [a, b].map((angle) => [Math.cos(angle), Math.sin(angle)]);
    for (const side of [1, -1]) {
      const paint = side < 0 ? blue : i % 9 === 0 ? steel : ceramic;
      const steps = side > 0 ? 7 : 4;
      const offset = side > 0 ? 0 : -thickness;
      m.vertex(0, 0, offset, 0, 0, side, paint);
      for (let j = 1; j <= steps; j++) {
        const r = radius * j / steps;
        const slope = r / (2 * focus), nz = side / Math.hypot(1, slope);
        const p = m.xyz.length / 3;
        for (const [x, y] of ends) {
          m.vertex(r * x, r * y, height(r) + offset, -x * slope * nz, -y * slope * nz, nz, paint);
        }
        if (j === 1) m.faces.push(p - 1, p + (side < 0 ? 1 : 0), p + (side < 0 ? 0 : 1));
        else if (side > 0) m.faces.push(p - 2, p, p + 1, p - 2, p + 1, p - 1);
        else m.faces.push(p - 2, p + 1, p, p - 2, p - 1, p + 1);
      }
    }
    const p = m.xyz.length / 3;
    for (const [j, [x, y]] of ends.entries()) {
      const u = j * radius * Math.hypot(x - ends[0][0], y - ends[0][1]);
      m.vertex(radius * x, radius * y, depth - thickness, x, y, 0, steel, u, 0);
      m.vertex(radius * x, radius * y, depth, x, y, 0, steel, u, thickness);
    }
    m.faces.push(p, p + 2, p + 3, p, p + 3, p + 1);
  }

  // The flared mouth looks back into the bowl. A wider black sleeve around
  // the receiver carries all three stays, including the lower cable conduit.
  m.turn(0, 0, focus, [
    [0.035, 0.066],
    [0.066, 0.066, black],
    [0.132, -0.068, gasket],
    [0.152, -0.068, silver],
    [0.152, -0.042, steel],
    [0.083, 0.058, steel],
    [0.145, 0.058, blue],
    [0.145, 0.151, black],
    [0.115, 0.151, steel],
    [0.115, 0.21, ceramic],
    [0.098, 0.229, silver],
    [0.038, 0.229, ceramic],
  ], 16);
  m.pad(gasket, 0, 0, focus + 0.231, 0.094, 0.094, 0.179, 0.018);
  for (let i = 0; i < 3; i++) {
    const a = 2 * i * panel - Math.PI / 2;
    const at = (r, z) => [r * Math.cos(a), r * Math.sin(a), z];
    const foot = 1.36, z = height(foot);
    m.turn(...at(foot, z), [
      [0.077, -0.046],
      [0.077, 0.046, gasket],
      [0.058, 0.061, steel],
      [0.058, 0.092, i ? steel : ochre],
      [0.02, 0.092, blue],
    ], 10);
    m.hose(blue, i ? 0.019 : 0.029, [at(foot, z + 0.07), at(0.117, focus + 0.111)], 1, 8);
  }
}

function barrel(m, primary) {
  const count = primary ? 40 : 32;
  const circle = Array.from({ length: count }, (_, i) => {
    const angle = (i * 2 * Math.PI) / count;
    return [Math.cos(angle), Math.sin(angle)];
  });

  // A solid centre avoids the collapsed triangles of a zero-radius turn.
  function disk(radius, z, direction, paint) {
    const hub = m.xyz.length / 3;
    m.vertex(0, 0, z, 0, 0, direction, paint);
    for (const [x, y] of circle) m.vertex(radius * x, radius * y, z, 0, 0, direction, paint);
    for (let i = 0; i < count; i++) {
      const a = hub + 1 + i;
      const b = hub + 1 + ((i + 1) % count);
      if (direction > 0) m.faces.push(hub, a, b);
      else m.faces.push(hub, b, a);
    }
  }

  disk(0.465, -1.07, -1, blue);
  m.turn(0, 0, 0, [
    [0.465, -1.07],
    [0.54, -1.025, steel],
    [0.6, -0.905, ceramic],
    [0.6, 0.067, ceramic],
    [0.574, 0.087, ceramic],
    [0.574, 0.121, black],
    [0.624, 0.145, steel],
    [0.624, 0.329, gasket],
    [0.597, 0.359, steel],
    [0.63, 0.391, ceramic],
  ], count);

  // Bias the visor toward the Sun. Cutting both walls with the same
  // plane gives the exposed metal lip a constant normal across its face.
  const slopeX = -0.18, slopeY = 0.24;
  const inv = 1 / Math.hypot(slopeX, slopeY, 1);
  const rim = (x, y) => 0.881 + slopeX * x + slopeY * y;
  const start = m.xyz.length / 3;
  for (let i = 0; i <= count; i++) {
    const [x, y] = circle[i % count];
    const u = (i * 2 * Math.PI) / count;
    const outer = rim(0.63 * x, 0.63 * y);
    const inner = rim(0.558 * x, 0.558 * y);
    m.vertex(0.63 * x, 0.63 * y, 0.391, x, y, 0, ceramic, u * 0.63, 0.391);
    m.vertex(0.63 * x, 0.63 * y, outer, x, y, 0, ceramic, u * 0.63, outer);
    m.vertex(0.63 * x, 0.63 * y, outer, -slopeX * inv, -slopeY * inv, inv, silver);
    m.vertex(0.558 * x, 0.558 * y, inner, -slopeX * inv, -slopeY * inv, inv, silver);
    m.vertex(0.558 * x, 0.558 * y, inner, -x, -y, 0, black, u * 0.558, inner);
    m.vertex(0.558 * x, 0.558 * y, 0.675, -x, -y, 0, black, u * 0.558, 0.675);
    if (!i) continue;
    for (let a = start + (i - 1) * 6; a < start + i * 6; a += 2) {
      m.faces.push(a, a + 6, a + 7, a, a + 7, a + 1);
    }
  }

  // Only the larger optic needs an extra knife edge for stray light.
  const baffle = primary ? [[0.518, 0.665, gasket], [0.541, 0.646, black]] : [];
  m.turn(0, 0, 0, [
    [0.558, 0.675],
    ...baffle,
    [0.505, 0.635, black],
    [0.505, 0.595, gasket],
  ], count);
  disk(0.505, 0.595, 1, black);
}

// One optical bench keeps both objectives registered with the glass domes.
// Its face sits behind the two channel windows and the moving seal tracks.
function readers(m) {
  m.pad(blue, 0, 1.456, 0.646, 2.124, 0.586, 0.355, 0.048, 0.015);
  for (const s of [-1, 1]) {
    const lens = s * 0.776;
    const display = s * 0.328;
    m.pad(black, display, 1.486, 0.662, 0.49, 0.36, 0.042, 0.022, 0.009);
    m.pad(gasket, display, 1.684, 0.73, 0.468, 0.036, 0.105, 0, 0.006);

    // The wide rear flange steps down to a narrow hood so the first and
    // last bars of the readout stay visible on an oblique approach.
    m.turn(
      lens,
      1.469,
      0.855,
      [
        [0.244, -0.228],
        [0.244, -0.177, gasket],
        [0.228, -0.165, steel],
        [0.228, -0.078, ceramic],
        [0.216, -0.066, ceramic],
        [0.205, -0.066, steel],
        [0.205, 0.059, black],
        [0.196, 0.068, brass],
        [0.171, 0.068, blue],
        [0.155, 0.041, black],
        [0.155, 0.012, gasket],
        [0.144, 0.012, steel],
        [0.144, -0.056, black],
      ],
      32
    );
    for (let i = 0; i < 3; i++) {
      const angle = (i * 2 * Math.PI) / 3 + Math.PI / 2;
      m.turn(
        lens + 0.183 * Math.cos(angle),
        1.469 + 0.183 * Math.sin(angle),
        0.923,
        [
          [0.011, -0.004],
          [0.011, 0.003, steel],
          [0.006, 0.003, silver],
          [0.005, -0.003, black],
        ],
        6
      );
    }

    // The two cassettes slide out independently. Both have the same keyed
    // corner and right-hand release so either can fit the service reader.
    const cx = s * 0.5;
    m.pad(gasket, cx, 0.632, 0.796, 0.98, 0.694, 0.127, 0.032, 0.012);
    m.plate(
      ceramic,
      [
        [cx - 0.45, 0.322],
        [cx + 0.45, 0.322],
        [cx + 0.45, 0.866],
        [cx + 0.368, 0.948],
        [cx - 0.45, 0.948],
      ],
      0.855,
      0.098,
      0.012
    );
    m.pad(black, cx - 0.076, 0.769, 0.864, 0.632, 0.249, 0.027, 0.041, 0.007);
    // The tape winds onto one spool as it leaves the other. The hub
    // diameters and transport centres are identical in both recorders.
    const reelX = (hand) => cx - 0.076 + hand * 0.17;
    const reelRadius = (hand) => (hand === s ? 0.102 : 0.074);
    for (const hand of [-1, 1]) {
      const radius = reelRadius(hand);
      m.turn(
        reelX(hand),
        0.769,
        0.864,
        [
          [radius, -0.005],
          [radius, 0.014, gasket],
          [0.048, 0.014, brass],
          [0.042, 0.022, steel],
          [0.021, 0.022, silver],
          [0.018, -0.002, black],
        ],
        16
      );
    }
    // Tangent to the unequal reels, below their centres.
    const slope = (reelRadius(1) - reelRadius(-1)) / (reelX(1) - reelX(-1));
    const down = Math.sqrt(1 - slope * slope);
    const tape = (hand, offset) => {
      const r = reelRadius(hand) + offset;
      return [reelX(hand) - slope * r, 0.769 - down * r];
    };
    m.plate(steel, [tape(-1, 0), tape(1, 0), tape(1, 0.009), tape(-1, 0.009)], 0.876, 0.015);
    m.pad(gasket, cx + 0.339, 0.757, 0.864, 0.103, 0.231, 0.037, 0.018, 0.006);
    m.pad(ochre, cx + 0.339, 0.712, 0.89, 0.079, 0.114, 0.033, 0, 0.009);
    m.pad(copper, cx + 0.339, 0.727, 0.906, 0.082, 0.027, 0.026, 0, 0.004);

    // A rigid pull leaves room behind the grip for a pressure glove.
    m.pad(black, cx, 0.49, 0.861, 0.56, 0.193, 0.029, 0.04, 0.005);
    for (const end of [-1, 1]) {
      m.pad(steel, cx + end * 0.301, 0.49, 1.004, 0.061, 0.106, 0.164, 0, 0.01);
    }
    m.pad(blue, cx, 0.49, 1.023, 0.575, 0.078, 0.064, 0.014, 0.011);
  }
}
