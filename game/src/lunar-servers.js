import { Machine, alloy } from './lunar-machine.js';
import { bladeTray } from './lunar-hardware-blades.js';
import { serviceReturn } from './lunar-hardware-return.js';

const { black, gasket, blue, ceramic, steel, silver, ochre } = alloy;

function serviceHatch(m) {
  // The fixed right cheek takes the load of both hoses, so the door
  // can swing fully open during a coolant change.
  m.pad(black, 0, 1.95, 0.625, 1.26, 3.14, 0.105);
  m.pad(blue, -0.571, 1.95, 0.952, 0.118, 2.88, 0.34);
  m.pad(steel, 0.182, 1.95, 0.952, 0.072, 2.88, 0.34);
  for (const y of [0.445, 3.455]) {
    m.pad(steel, -0.206, y, 0.951, 0.848, 0.13, 0.35, 0, 0.009);
  }
  m.pad(blue, 0.424, 1.95, 1.055, 0.412, 3.14, 0.444, 0, 0.015);
  m.plate(ceramic, [
    [0.235, 0.398], [0.61, 0.398], [0.61, 1.824],
    [0.32, 1.824], [0.235, 1.739],
  ], 1.093, 0.054, 0.009);
  m.plate(ceramic, [
    [0.235, 2.551], [0.32, 2.466], [0.61, 2.466],
    [0.61, 3.502], [0.235, 3.502],
  ], 1.093, 0.054, 0.009);
  m.pad(steel, 0.385, 2.145, 1.18, 0.286, 0.595, 0.14, 0.041, 0.011, silver);
  serviceReturn(m);

  // Expose the two risers and their shared shutoff behind the door.
  for (const x of [-0.311, -0.069]) {
    m.hose(x < -0.2 ? steel : silver, 0.061, [[x, 0.48, 0.739], [x, 3.42, 0.739]], 1, 10);
  }
  for (const y of [0.814, 3.022]) {
    m.pad(blue, -0.19, y, 0.827, 0.494, 0.096, 0.214, 0, 0.012, steel);
  }
  m.pad(steel, -0.19, 2.145, 0.815, 0.518, 0.541, 0.204, 0.065, 0.017, silver);
  m.turn(-0.19, 2.188, 0.815, [
    [0.156, -0.01], [0.156, 0.036, gasket], [0.135, 0.057, steel],
    [0.076, 0.057, silver], [0.059, 0.081, blue], [0.044, 0.081, blue],
  ], 12);
  m.pad(alloy.ochre, -0.19, 2.037, 0.925, 0.109, 0.426, 0.041, 0.023, 0.007);
  m.pad(steel, -0.19, 2.188, 0.932, 0.066, 0.066, 0.012, 0.018);

  const pivotX = -0.514, pivotZ = 1.003;
  for (const y of [0.714, 3.186]) {
    m.pad(steel, -0.566, y, 1.02, 0.109, 0.168, 0.094, 0, 0.011);
    m.hose(silver, 0.037, [[pivotX, y - 0.118, pivotZ], [pivotX, y + 0.118, pivotZ]], 1, 8);
    for (const dy of [-0.124, 0.124]) {
      m.pad(blue, pivotX, y + dy, 1.045, 0.085, 0.028, 0.084);
    }
  }

  // Form the door in its closed position with the pull on the outside.
  // Rotate its vertices and normals together in the row's shared draw.
  const first = m.xyz.length;
  m.plate(ceramic, [
    [0, 0.476], [0.659, 0.476], [0.728, 0.545],
    [0.728, 3.355], [0.659, 3.424], [0, 3.424],
  ], 0.03, 0.058, 0.009, silver);
  m.pad(gasket, 0.368, 1.95, -0.023, 0.662, 2.846, 0.024, 0.042);
  m.pad(steel, 0.368, 1.95, -0.042, 0.589, 2.774, 0.024, 0.032);
  for (const y of [1.484, 1.866]) {
    m.pad(steel, 0.633, y, 0.087, 0.076, 0.056, 0.063);
  }
  m.pad(blue, 0.633, 1.675, 0.092, 0.042, 0.422, 0.028, 0, 0.007);
  const angle = 106 * Math.PI / 180, c = Math.cos(angle), s = Math.sin(angle);
  for (let i = first; i < m.xyz.length; i += 3) {
    const x = m.xyz[i], z = m.xyz[i + 2], u = m.normal[i], v = m.normal[i + 2];
    m.xyz[i] = pivotX + c * x - s * z;
    m.xyz[i + 2] = pivotZ + s * x + c * z;
    m.normal[i] = c * u - s * v;
    m.normal[i + 2] = s * u + c * v;
  }

  // A folding stay runs from the lintel to the inner skin.
  const a = [0.031, 3.407, 0.911];
  const elbow = [-0.11, 3.336, 1.3];
  const b = [pivotX + c * 0.538 + s * 0.072, 3.304, pivotZ + s * 0.538 - c * 0.072];
  m.pad(steel, b[0], b[1], b[2] + 0.036, 0.062, 0.064, 0.072);
  m.pad(blue, elbow[0], elbow[1], elbow[2] + 0.033, 0.066, 0.052, 0.066);
  m.hose(silver, 0.016, [a, elbow], 1, 7);
  m.hose(steel, 0.016, [elbow, b], 1, 7);
}

function cableGallery(m, x, y, width, hand) {
  // Measure from the disconnect so the whole tray can be handed as a unit.
  const at = (distance) => x + hand * (distance - width / 2);
  m.pad(alloy.black, x, y, .392, width, .76, .062);
  m.pad(alloy.gasket, x, y + .351, .649, width, .058, .272);
  m.pad(alloy.blue, x, y - .345, .842, width, .07, .466);
  m.pad(alloy.gasket, x, y - .316, .867, width, .11, .048, 0, .006);

  // An armoured terminal box closes one end. Recess the pull behind its
  // two pivots so it cannot catch on a passing suit.
  const box = at(.26);
  m.pad(alloy.blue, box, y, .806, .52, .654, .43, 0, .017);
  m.pad(alloy.brass, box, y + .012, .836, .452, .572, .044, .032, .009);
  m.pad(alloy.black, box, y + .042, .848, .258, .267, .025, .028);
  for (const offset of [-.091, .091]) {
    m.pad(alloy.steel, box + offset, y + .05, .9, .038, .116, .067, 0, .006);
    m.turn(box + offset, y - .206, .833,
      [[.022, 0], [.022, .011, alloy.steel], [.009, .011, alloy.steel], [.009, 0, alloy.black]], 6);
  }
  m.pad(alloy.ochre, box, y + .068, .895, .158, .036, .036, 0, .005);
  m.pad(alloy.gasket, at(width - .094), y, .818, .188, .64, .438, 0, .012);
  m.pad(alloy.blue, at(width - .094), y + .016, .836, .145, .56, .034, 0, .008);

  // Rigid conduit rides above the flexible harness. Sink the open tube
  // ends into each strain relief and keep the slack clear of the tray lip.
  const start = .49, end = width - .16;
  const spans = Math.ceil((end - start) / 1.85);
  const pitch = (end - start) / spans;
  for (const [tone, radius, level, z] of [
    [alloy.brass, .063, .186, .532],
    [alloy.gasket, .036, .079, .627],
  ]) {
    m.hose(tone, radius, [[at(start), y + level, z], [at(end), y + level, z]], 1, 9);
  }
  for (let i = 0; i < spans; i++) {
    const a = at(start + i * pitch);
    const b = at(start + (i + 1) * pitch);
    if (i) {
      m.pad(alloy.gasket, a, y + .051, .762, .112, .44, .384, 0, .007);
      m.pad(alloy.brass, a, y + .051, .782, .048, .424, .042, 0, .005);
    }
    const drop = pitch * (i === 0 ? .073 : .054);
    for (const [tone, radius, level, z, sag] of [
      [alloy.blue, .044, -.022, .681, drop * .82],
      [alloy.steel, .021, -.099, .72, drop],
    ]) {
      const path = [0, .25, .5, .75, 1].map((t) => [
        a + (b - a) * t, y + level - 4 * sag * t * (1 - t), z,
      ]);
      m.hose(tone, radius, path, 6, 7);
    }
  }
}

function radiator(m, x, y, width, height, hand) {
  const half = width / 2, rail = height / 2 - 0.112;
  m.pad(alloy.black, x, y, 0.408, width, height, 0.078, 0.042);
  for (const side of [-1, 1]) {
    const cy = y + side * rail;
    const seat = x - hand * (half - 0.104);
    m.pad(alloy.steel, x, cy, 0.548, width - 0.036, 0.116, 0.158, 0, 0.012);
    m.pad(alloy.blue, seat, cy, 0.606, 0.148, 0.166, 0.084, 0.024);
    m.turn(seat, cy, 0.606, [
      [0.054, -0.008], [0.054, 0.021, alloy.steel],
      [0.023, 0.021, alloy.silver], [0.023, -0.004, alloy.black],
    ], 8);
  }

  // Both ends of each heat pipe seat on the same rails. Stagger the
  // exposed edges in depth and height, keeping the root span constant.
  const span = width - 0.338;
  const gaps = Math.round(span / 0.245);
  const rise = Math.min(width * 0.24, height * 0.18);
  for (let i = 0; i <= gaps; i++) {
    const t = i / gaps;
    const cx = x + hand * (0.24 - half + span * t);
    const tip = 0.928 + 0.242 * t;
    const bottom = y - rail + 0.126 + rise * t;
    const top = y + rail - 0.126 - rise * (1 - t);
    const first = m.xyz.length;
    m.plate(alloy.blue, [
      [-0.401, y - rail], [-0.583, y - rail], [0.028 - tip, bottom],
      [0.028 - tip, top], [-0.583, y + rail], [-0.401, y + rail],
    ], cx + 0.016, 0.032);
    // Turn the side profile upright around Y, including its face normals.
    for (let j = first; j < m.xyz.length; j += 3) {
      const u = m.xyz[j], nx = m.normal[j];
      m.xyz[j] = m.xyz[j + 2];
      m.xyz[j + 2] = -u;
      m.normal[j] = m.normal[j + 2];
      m.normal[j + 2] = -nx;
    }
    m.pad(alloy.steel, cx, (top + bottom) / 2, tip, 0.062, top - bottom, 0.066, 0, 0.009);
  }
}

// The face of the thermal bulkhead is the common datum for the fin
// roots, cable trays and drawer slides. Depths increase towards the pilot.
export function serverManifolds(root, finish) {
  const m = new Machine();

  function row(ox, oz, yaw, width) {
    const first = m.xyz.length;
    // The floor extends below grade. Five rear and eight side isolation
    // blocks carry each row across the uneven regolith.
    const count = Math.round(width / 1.59);
    m.pad(black, 0, -0.044, 0.744, width, 0.384, 1.545);
    m.pad(steel, 0, 0.245, 0.944, width + 0.012, 0.19, 1.72, 0, 0.022);
    for (let i = 0; i < count; i++) {
      const x = (i + 0.5) * width / count - width / 2;
      m.pad(blue, x, 0.085, 1.043, 1.27, 0.195, 0.339, 0, 0.014);
    }

    return {
      bulkhead(left, right, height) {
        m.pad(black, (left + right) / 2, (height + 0.31) / 2,
          0.373, right - left, height - 0.31, 1.18);
      },
      // A deep beam bears the occupied gallery. The scarf on its
      // unsupported end exposes a dark return and the recessed task lamp.
      canopy(left, right, bottom, top, front, hand) {
        const span = right - left;
        const x = (left + right) / 2;
        const cut = Math.min(0.58, (top - bottom) * 0.68);
        const tip = (dx) => x + hand * (span / 2 - dx);
        m.pad(blue, x, bottom + 0.074, front - 0.133, span - 0.05, 0.182, front + 0.46);
        m.plate(ceramic, [
          [tip(span), bottom], [tip(cut), bottom], [tip(0), bottom + cut],
          [tip(0), top], [tip(span), top],
        ], front, front + 0.71, 0.018);
        // Lift pockets in the sheet are paired at the lifting points,
        // clear of the long uninterrupted weather surface.
        for (const distance of [0.45, span - 0.45]) {
          m.pad(gasket, tip(distance), top - 0.117, front + 0.008, 0.148, 0.047, 0.021);
          m.pad(steel, tip(distance), top - 0.123, front + 0.019, 0.107, 0.013, 0.025);
        }
        const height = top - bottom;
        m.pad(ochre, tip(span - 0.176), bottom + Math.min(0.189, height / 2),
          front + 0.005, 0.352, Math.min(0.151, height * 0.55), 0.032);
        if (height < 0.54) return;

        // Make the joints continuous around the folded leading edge.
        // One removable lid sits over the trunk at the outboard joint.
        const seam = Math.min(2.28, span * 0.48);
        const lid = tip(span - seam);
        const middle = bottom + height / 2;
        for (const cx of span > 5 ? [tip(seam), lid] : [lid]) {
          m.pad(blue, cx, middle, front + 0.004, 0.024, height - 0.045, 0.013);
          m.pad(steel, cx, top - 0.01, front - 0.012, 0.034, 0.024, front + 0.69);
        }
        if (height < 0.77) return;
        m.pad(gasket, lid, top + 0.037, front - 0.072, 1.326, 0.111, 1.05, 0, 0.014);
        m.pad(silver, lid, top + 0.106, front - 0.041, 1.358, 0.072, 1.107, 0, 0.008);
        for (const side of [-1, 1]) {
          m.pad(steel, lid + side * 0.5, top + 0.061, front - 0.013, 0.119, 0.166, 0.098);
        }

        // A recessed bleed manifold is accessible without lifting the
        // roof cover. Mark the pressure side with paired vermilion tabs.
        const port = tip(1.402);
        m.pad(gasket, port, middle, front + 0.025, 1.228, 0.514, 0.042, 0.039);
        m.pad(silver, port, middle, front + 0.051, 1.185, 0.472, 0.038, 0.031, 0.01);
        m.pad(black, port - hand * 0.135, middle, front + 0.059, 0.666, 0.276, 0.023);
        for (let i = -1; i <= 1; i++) {
          m.pad(steel, port - hand * 0.135, middle + 0.081 * i,
            front + 0.11, 0.648, 0.032, 0.054, 0, 0.005);
        }
        for (const offset of [0.323, 0.42]) {
          m.pad(ochre, port + hand * offset, middle, front + 0.057, 0.061, 0.313, 0.012);
        }
        if (span > 6) {
          // The extended starboard fascia bridges a second coolant feed.
          const cx = tip(3.19);
          m.pad(ochre, cx, middle + 0.193, front + 0.005, 0.969, 0.173, 0.022);
          m.pad(blue, cx, middle - 0.028, front + 0.008, 0.918, 0.039, 0.022);
          m.pad(steel, cx - 0.217, middle - 0.121, front + 0.008, 0.483, 0.039, 0.022);
        }
      },
      // Replaceable insulated wall sections sit proud of their seals.
      // Keep all of the latches at the same comfortable glove height.
      door(left, right, top, front, hand, dark = false) {
        const x = (left + right) / 2;
        const height = top - 0.36, width = right - left;
        const handle = x + hand * (width / 2 - 0.175);
        m.pad(gasket, x, top - height / 2, front - 0.044, width, height, front - 0.37);
        m.pad(dark ? blue : ceramic, x, top - height / 2, front,
          width - 0.044, height - 0.044, 0.085, 0.042, 0.012);
        m.pad(black, handle, 1.488, front + 0.008, 0.135, 0.395, 0.018, 0.027);
        for (const y of [1.347, 1.629]) {
          m.pad(steel, handle, y, front + 0.062, 0.061, 0.051, 0.058);
        }
        m.pad(silver, handle, 1.488, front + 0.079, 0.045, 0.322, 0.037, 0, 0.006);
        for (const y of [0.785, top - 0.42]) {
          m.pad(steel, x - hand * (width / 2 - 0.064), y, front + 0.02, 0.117, 0.185, 0.066);
        }
        if (width > 1.5 && !dark) {
          const cy = top - 0.603;
          m.pad(steel, x, cy, front + 0.021, width - 0.48, 0.696, 0.03, 0.026);
          m.pad(silver, x, cy, front + 0.041, width - 0.532, 0.646, 0.032, 0.018, 0.006);
          for (let i = 0; i < 4; i++) {
            m.pad(blue, x, cy + (i - 1.5) * 0.109, front + 0.046, width - 0.763, 0.049, 0.016);
          }
          m.pad(ochre, x, 1.356, front + 0.004, 0.46, 0.109, 0.01);
        }
      },
      trays(x, bottom, levels, access) {
        m.pad(gasket, x, bottom + levels * 0.31, 0.794, 0.806, levels * 0.62, 0.45);
        for (let i = 0; i < levels; i++) {
          bladeTray(m, x, bottom + i * 0.62 + 0.31, 0.984, access && i === 2);
        }
      },
      openCabinet() {
        m.pad(gasket, 0, 1.95, 0.52, 1.29, 3.16, 0.19);
        serviceHatch(m);
      },
      fins: (...args) => radiator(m, ...args),
      gallery: (...args) => cableGallery(m, ...args),
      finishRow() {
        // Bake all four local frames into one indexed draw.
        const c = Math.cos(yaw), s = Math.sin(yaw);
        for (let i = first; i < m.xyz.length; i += 3) {
          const x = m.xyz[i], z = m.xyz[i + 2], u = m.normal[i], v = m.normal[i + 2];
          m.xyz[i] = ox + c * x + s * z;
          m.xyz[i + 2] = oz - s * x + c * z;
          m.normal[i] = c * u + s * v;
          m.normal[i + 2] = -s * u + c * v;
        }
      },
    };
  }
  return { row, mount: () => m.mount(root, 'Server manifolds', finish) };
}
