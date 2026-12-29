import { Machine, alloy } from './lunar-machine.js';

const { black, gasket, blue, ceramic, steel, silver, ochre } = alloy;

// A cantilever on the port side carries the drum. The starboard side is
// open for servicing the pair of flexible returns below the cold head.
export function coronagraph(root, finish, kit, power) {
  const m = new Machine();
  const cy = 3.82;

  // Single deep barrel with a narrow machined seat at its mouth. Keep
  // the underside of the nose clear of the illuminated designation rail.
  m.turn(0, cy, 0, [
    [1.48, -0.85],
    [1.48, -0.72, black],
    [1.52, -0.68, steel],
    [1.52, 0.17, blue],
    [1.49, 0.19, black],
    [1.49, 0.24, gasket],
    [1.515, 0.24, steel],
    [1.515, 0.69, ceramic],
    [1.489, 0.724, ceramic],
    [1.468, 0.724, ceramic],
    [1.468, 0.702, steel],
    [1.449, 0.702, black],
    [1.449, 0.801, blue],
    [1.436, 0.822, silver],
    [1.414, 0.822, steel],
    [1.414, 0.666, black],
    [1.38, 0.666, gasket],
    [1.38, 0.397, black],
  ], 96);

  // The backing carries the load into the chassis. Set the white cover
  // behind the lens shoulder to expose a deep shadow along the joint.
  m.plate(blue, [
    [-1.545, 2.15], [-0.77, 2.15], [-0.77, 5.302],
    [-1.945, 5.302], [-1.945, 2.977],
  ], 0.016, 0.985, 0.031);
  m.plate(ceramic, [
    [-1.507, 2.185], [-0.977, 2.185], [-0.977, 5.194],
    [-1.543, 5.48], [-2.048, 5.48], [-2.048, 3.038],
  ], 0.19, 1.089, 0.029);
  m.plate(black, [
    [-2.009, 3.506], [-1.58, 3.506], [-1.58, 4.582],
    [-1.727, 4.701], [-2.009, 4.701],
  ], 0.232, 0.11, 0.015);
  m.pad(blue, -1.791, 4.082, 0.257, 0.339, 1.032, 0.07, 0.031, 0.013);
  m.pad(black, -1.789, 4.165, 0.266, 0.115, 0.663, 0.023, 0.021);
  kit.signal(power, -1.789, 4.165, -8.731, 0.037, 0.601, 0.014);

  // The locking pin has a recessed hex drive. Repeat its small seat on
  // the cover corners, leaving the majority of the enamel uninterrupted.
  function pin(x, y, z, radius) {
    m.turn(x, y, z, [
      [radius, -0.009], [radius, 0.012, black],
      [radius * 0.82, 0.024, steel], [radius * 0.47, 0.024, silver],
      [radius * 0.47, -0.004, gasket],
    ], 6);
  }
  pin(-1.791, 3.691, 0.257, 0.071);
  for (const [x, y] of [[-1.925, 5.354], [-1.607, 5.354], [-1.921, 3.14], [-1.444, 2.366]]) {
    pin(x, y, 0.19, 0.034);
  }
  m.pad(ochre, -1.79, 5.06, 0.195, 0.228, 0.089, 0.012, 0);

  // A short saddle supports the cold head. The ports face down so the
  // umbilicals can turn back into the service channel under their own bend.
  m.plate(blue, [
    [0.964, 2.15], [1.54, 2.15], [1.777, 3.353],
    [1.777, 3.954], [0.964, 3.954],
  ], 0.036, 0.882, 0.052, steel);
  m.pad(gasket, 1.663, 3.836, 0.19, 0.704, 0.961, 0.902, 0.102, 0.027);
  m.pad(steel, 1.754, 3.869, 0.319, 0.542, 0.724, 0.738, 0.052, 0.018);
  m.pad(black, 1.778, 3.872, 0.328, 0.436, 0.522, 0.031, 0.022);
  for (let i = 0; i < 7; i++) {
    m.pad(blue, 1.778, 3.668 + i * 0.068, 0.373, 0.417, 0.033, 0.066, 0, 0.006);
  }
  m.plate(ceramic, [
    [1.065, 2.15], [1.548, 2.15], [1.624, 2.541],
    [1.578, 2.603], [1.065, 2.603],
  ], 0.468, 0.482, 0.021);
  for (let j = 0; j < 2; j++) {
    const end = 1.291 + j * 0.212, start = 1.658 + j * 0.213;
    m.hose(j ? steel : gasket, 0.069, [
      [start, 3.535, 0.172], [start, 3.316, 0.172],
      [start - 0.022, 3.127, 0.196], [end + 0.049, 2.852, 0.261],
      [end, 2.759, 0.273], [end, 2.549, 0.273],
    ], 17, 10);
    m.pad(blue, start, 3.452, 0.279, 0.193, 0.16, 0.203, 0.014, 0.009);
    m.pad(steel, end, 2.621, 0.378, 0.189, 0.123, 0.213, 0.009, 0.005);
  }
  pin(1.185, 2.264, 0.468, 0.032);
  pin(1.455, 2.264, 0.468, 0.032);
  m.mount(root, 'Vesper coronagraph', finish, 0, 0, -9);
}

export function socket(m) {
  // The collector rings are flush with the contact plane. Keep the bore
  // clear so the four live pins show when the pack leaves the recess.
  for (const s of [-1, 1]) {
    for (const x of [0.32, 0.58]) {
      m.turn(
        s * x,
        1.385,
        -0.18,
        [
          [0.11, -0.01],
          [0.11, 0.003, gasket],
          [0.089, 0.003, black],
          [0.084, 0.007, silver],
          [0.07, 0.007, steel],
          [0.07, 0, black],
        ],
        16
      );
    }

    // A deep cast shoe shoulders the end of each slide. The replaceable
    // enamel cover stops short of the shoe, exposing the bearing block.
    const side = (points) => points.map(([x, y]) => [s * x, y]);
    m.plate(
      blue,
      side([
        [0.904, 0.335],
        [1.086, 0.335],
        [1.086, 0.741],
        [0.904, 0.655],
      ]),
      0.872,
      0.52,
      0.018,
      steel
    );
    m.turn(
      s * 0.995,
      0.499,
      0.872,
      [
        [0.056, -0.011],
        [0.056, 0.006, black],
        [0.04, 0.006, steel],
        [0.036, 0.021, silver],
        [0.018, 0.021, steel],
        [0.018, -0.004, gasket],
      ],
      6
    );
    m.plate(
      ceramic,
      side([
        [0.918, 0.706],
        [1.086, 0.786],
        [1.086, 1.526],
        [0.918, 1.526],
      ]),
      0.668,
      0.147,
      0.012
    );
    // The habitat's latch lights protrude through these black boots.
    m.pad(black, s * 1.01, 1.27, 0.696, 0.099, 0.36, 0.037, 0.026, 0.009);
  }

  // The lintel is a single folded dust hood. A witness tab on the right
  // and the archive seal on the left remain legible after power is cut.
  m.pad(blue, 0, 1.632, 0.592, 2.164, 0.23, 0.82, 0.036, 0.012);
  m.plate(
    ceramic,
    [
      [-1.086, 1.544],
      [0.812, 1.544],
      [0.921, 1.705],
      [0.921, 1.745],
      [-1.086, 1.745],
    ],
    0.69,
    0.115,
    0.01
  );
  m.pad(ochre, 0.989, 1.646, 0.643, 0.096, 0.132, 0.063, 0.014, 0.006);
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4,
      c = Math.cos(a),
      s = Math.sin(a);
    m.plate(
      black,
      [
        [0.014, 0],
        [0.038, -0.014],
        [0.071, 0],
        [0.038, 0.014],
      ].map(([r, w]) => [-0.937 + r * c - w * s, 1.645 + r * s + w * c]),
      0.692,
      0.004
    );
  }
}

export function cartridge(drawer, finish) {
  const m = new Machine();
  // The cut corner keys the enamel lid to the case. Keep its face at
  // 338 mm so the stencil and the translated nameplate both seat on it.
  m.pad(blue, 0, 0, 0.284, 1.562, 0.75, 0.076, 0.052, 0.016, steel);
  m.plate(
    ceramic,
    [
      [-0.744, -0.296],
      [-0.696, -0.344],
      [0.502, -0.344],
      [0.744, -0.227],
      [0.744, 0.307],
      [0.708, 0.343],
      [-0.613, 0.343],
      [-0.744, 0.212],
    ],
    0.338,
    0.062,
    0.012
  );

  // The rubber dust seal joins both latch windows and the five live cells.
  m.pad(gasket, 0, -0.133, 0.343, 1.45, 0.342, 0.072, 0.044, 0.004);
  m.pad(black, 0, -0.25, 0.346, 0.502, 0.079, 0.012, 0.014, 0.003);
  for (const s of [-1, 1]) {
    m.pad(black, s * 0.666, -0.11, 0.345, 0.094, 0.298, 0.016, 0.012, 0.003);
    // Short cast arms put the load into the case on either side of the grip.
    m.plate(
      steel,
      [
        [s * 0.4, -0.185],
        [s * 0.475, -0.239],
        [s * 0.564, -0.239],
        [s * 0.564, -0.002],
        [s * 0.445, -0.002],
        [s * 0.4, -0.047],
      ],
      0.568,
      0.24,
      0.014,
      silver
    );
  }

  // Exposed hinge on the left. The opposite end has a single wide
  // vermilion thumb catch with a raised lip, usable in a pressure glove.
  m.turn(
    -0.483,
    -0.115,
    0.564,
    [
      [0.064, 0],
      [0.064, 0.012, gasket],
      [0.055, 0.019, steel],
      [0.031, 0.019, silver],
      [0.031, 0.004, black],
    ],
    16
  );
  m.pad(black, -0.483, -0.115, 0.573, 0.064, 0.064, 0.009, 0.015);
  m.pad(black, 0.482, -0.115, 0.576, 0.18, 0.238, 0.034, 0.028, 0.008);
  m.plate(
    ochre,
    [[0.392, -0.162], [0.443, -0.218], [0.558, -0.218], [0.558, -0.011], [0.392, -0.011]],
    0.594,
    0.022,
    0.006
  );
  m.pad(ochre, 0.475, -0.04, 0.61, 0.165, 0.045, 0.021, 0.009, 0.005);

  // A flat bed in the round grip supports the luminous latch strip.
  m.pad(black, 0, -0.115, 0.583, 0.59, 0.086, 0.043, 0.018, 0.007);
  m.mount(drawer, 'Vesper cartridge', finish);
}
