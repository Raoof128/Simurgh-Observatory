// The segmented radiator sits on a continuous graphite box girder. Its
// datum is the same on the deck and in the larger flight model.
const axis = 2.85;
const graphite = 0x2e3336, enamel = 0xe0dfd6, alloy = 0x8a9091, ceramic = 0xb7b9b6;
const degree = Math.PI / 180;

export function radiatorCrown(plate) {
  for (const side of [-1, 1]) {
    // Measure angles downwards from noon. Set each flat on the chord,
    // overlapping the girder's outside corners behind the enamel skin.
    function segment(color, a, r, span, width, z, depth, bank) {
      plate(color, side * r * Math.sin(a), axis + r * Math.cos(a),
        z, span, width, depth, -side * a, bank !== undefined, bank);
    }

    // A dozen replaceable panels in three pairs of circuits. Each panel
    // has six lamps. The small expansion gaps also mark the circuit breaks.
    const split = 6.5 * degree, step = 1.95 * degree;
    const chord = Math.sin(step / 2) * 2, inset = Math.cos(step / 2);
    for (let panel = 0; panel < 6; panel++) {
      const bank = Math.floor(panel / 2);
      const paint = side < 0 && panel === 4 ? alloy : panel >= 5 ? ceramic : enamel;
      for (let i = 0; i < 6; i++) {
        const a = split + (6 * panel + i + .5) * step;
        const seam = i === 0 || i === 5 ? .036 : 0;
        const lap = (i % 2) * .005;
        segment(graphite, a, 8.35 * inset, chord * 8.68, .59, -.095 + lap, 1.02);
        segment(paint, a, 8.45 * inset, chord * 8.65 - seam, .373, .441 + lap, .126);
        // Sink the light in a black raceway. The two ends of each
        // expansion joint clasp the white heat shield at the outer edge.
        segment(0x161a1b, a, 8.159 * inset, chord * 8.30, .24, .403, .114);
        if (!i) segment(alloy, a, 8.59 * inset, .085, .256, .523, .146);
        segment(0xfff2db, a, 8.107 * inset, chord * 8.105 - seam, .136, .505, .154, bank);
      }
    }

    // Turn each heel back towards the inboard anchor. The exposed flank
    // deepens towards the bearing and continues below the line of lamps.
    const start = split + 36 * step;
    const heelStep = (158 * degree - start) / 18;
    const heelChord = 2 * Math.sin(heelStep / 2);
    for (let j = 0; j < 18; j++) {
      const angle = start + (j + .5) * heelStep;
      const seat = Math.min(j / 7, 1);
      const lap = (j % 2) * .006;
      segment(graphite, angle, 8.35, heelChord * 8.75,
        .59 + .17 * seat, -.095 + lap, 1.02 + .24 * seat);
      const shade = j < 5 ? ceramic : side > 0 && j < 12 ? enamel : alloy;
      segment(shade, angle, 8.45, heelChord * 8.68 - (j % 5 ? 0 : .05),
        .373 + .086 * seat, .441 + lap + .12 * seat, .126);
    }

    // The port manifold extends farther into the split. Its slim lug and
    // the shorter starboard cap terminate both cantilevers in open sky.
    const reach = side < 0 ? .61 : .16;
    segment(graphite, split - reach / 16.7, 8.35, reach + .04, .54, -.1, .94);
    segment(alloy, split - reach / 8.35, 8.35, .071, .61, -.08, 1.014);
    segment(0xc44728, split - .006, 8.45, .105, .374, .442, .127);
  }
}
