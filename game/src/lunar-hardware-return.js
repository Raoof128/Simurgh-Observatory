import { alloy } from './lunar-machine.js';

const { black, gasket, ceramic, steel, silver, ochre } = alloy;

function coupling(m, x, y, z, band, radius) {
  // The hex stays on the bulkhead. A dark gap separates it from the
  // sliding release collar, which carries the line ID at both ends.
  m.turn(x, y, z, [
    [0.092, -0.004],
    [0.092, 0.019, steel],
    [0.082, 0.029, silver],
    [0.054, 0.029, steel],
  ], 6);
  m.turn(x, y, z, [
    [0.059, 0.027],
    [0.059, 0.041, black],
    [0.073, 0.045, steel],
    [0.073, 0.067, band],
    [0.067, 0.073, silver],
    [0.054, 0.073, steel],
    [0.054, 0.103, silver],
    [radius + 0.008, 0.109, steel],
    [radius + 0.004, 0.129, gasket],
    [radius - 0.009, 0.129, black],
  ], 8);
}

export function serviceReturn(m) {
  const well = 1.39, rack = 0.385;
  // The narrow casting stands off the recessed exchanger. Its cover
  // overhangs on the right for access to both captive screws.
  m.pad(gasket, well, 1.9, 1.059, 0.285, 0.558, 0.425);
  m.plate(ceramic, [
    [1.226, 1.682], [1.314, 1.594], [1.586, 1.594],
    [1.586, 2.206], [1.314, 2.206], [1.226, 2.118],
  ], 1.1, 0.054, 0.01, silver);
  for (const y of [1.655, 2.145]) {
    m.turn(1.526, y, 1.1, [
      [0.022, -0.003],
      [0.022, 0.01, steel],
      [0.008, 0.01, silver],
      [0.008, -0.002, black],
    ], 6);
  }

  // Seat each end inside its tapered boot before starting the bend.
  // Keep the insulated return below the shorter, braided feed line.
  for (const [start, end, jacket, band, radius, bend] of [
    [1.75, 1.97, ceramic, ochre, 0.041, [
      [1.386, 1.729, 1.332],
      [1.366, 1.659, 1.405],
      [1.312, 1.552, 1.444],
      [1.211, 1.47, 1.455],
      [1.076, 1.438, 1.45],
      [0.924, 1.456, 1.433],
      [0.735, 1.562, 1.425],
      [0.541, 1.769, 1.434],
      [0.427, 1.913, 1.414],
      [0.394, 1.958, 1.364],
    ]],
    [2.05, 2.32, steel, black, 0.035, [
      [1.367, 2.04, 1.319],
      [1.282, 2.017, 1.371],
      [1.108, 1.977, 1.38],
      [0.927, 1.976, 1.37],
      [0.763, 2.031, 1.369],
      [0.627, 2.134, 1.399],
      [0.51, 2.239, 1.435],
      [0.428, 2.293, 1.418],
      [0.394, 2.312, 1.366],
    ]],
  ]) {
    coupling(m, well, start, 1.1, band, radius);
    coupling(m, rack, end, 1.18, band, radius);
    m.hose(jacket, radius, [
      [well, start, 1.2],
      [well, start, 1.241],
      ...bend,
      [rack, end, 1.315],
      [rack, end, 1.28],
    ], 24, 7);
  }
}
