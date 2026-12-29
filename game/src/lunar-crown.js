// Tip coordinates and sweep in the split hoop's frame. The two long
// primaries curl inwards. Below them the fan follows the lower limb of
// Earth, even at its innermost portrait bearing on the landing pad.
const tips = [
  [1.58, 11.75, .235], [3.84, 9.52, .19], [5.84, 7.31, .225],
  [7.68, 6.82, .28], [9.36, 6.28, .34], [10.57, 5.54, .4],
];
// Fraction of span, half the spacing of the two coolant lines.
const stations = [
  [0, .21], [.22, .315], [.425, .407], [.61, .424],
  [.765, .301], [.89, .159], [1, .019],
];
const foil = [0x173858, 0x21516e, 0x315e77, 0x356682, 0x467c92, 0x6996aa];

// Both elevations pack the same parts into their existing box batches.
export function radiatorCrown(plate) {
  tips.forEach(([tipX, tipY, sweep], blade) => {
    const angle = .46 + blade * .171;
    const x = 5.24 * Math.sin(angle), y = 5.24 * Math.cos(angle);
    const dx = tipX - x, dy = tipY - y;
    const bank = Math.floor(blade / 2), z = -.11 * blade;

    // Use the cubic's normal at each joint so the edge pipes meet even
    // where the foil narrows sharply and turns back into the tip.
    const joints = stations.map(([t, radius]) => {
      const bow = sweep * t * (1 - t * t);
      const slope = sweep * (1 - 3 * t * t);
      const tx = dx + dy * slope, ty = dy - dx * slope;
      const scale = radius / Math.hypot(tx, ty);
      return offset => [x + dx * t + dy * bow - ty * scale * offset,
        y + dy * t - dx * bow + tx * scale * offset];
    });
    function pair(color, cx, cy, front, span, width, depth, turn, lamp = false) {
      plate(color, -cx, cy, z + front, span, width, depth, -turn, lamp, bank);
      plate(color, cx, cy, z + front, span, width, depth, turn, lamp, bank);
    }

    // Sleeve the root into the hoop and clamp both pipes above the rim.
    const [u, v] = joints[1](0);
    const turn = Math.atan2(v - y, u - x);
    const cos = Math.cos(turn), sin = Math.sin(turn);
    pair(0x31485d, x + .42 * cos, y + .42 * sin, 0, .45, .738, .43, turn);
    pair(0xe4ad69, x + .59 * cos, y + .59 * sin, 0, .071, .75, .49, turn);

    for (let i = 0; i < foil.length; i++) {
      // Lap the sheets towards the pilot. A 3 cm step keeps the joints
      // distinct even at the far end of the approach. Leave a dark break
      // between the six lamps and close the rails over the last one.
      function bar(color, offset, front, width, depth, overlap, lamp = false) {
        const [a, b] = joints[i](offset), [c, d] = joints[i + 1](offset);
        pair(color, (a + c) / 2, (b + d) / 2, front + i * .03,
          Math.hypot(c - a, d - b) + overlap, width, depth, Math.atan2(d - b, c - a), lamp);
      }
      const width = stations[i][1] + stations[i + 1][1];
      const tip = i === foil.length - 1;
      bar(foil[i], 0, 0, width, .225, tip ? .016 : .073);
      bar(0xc7d9da, 1, .083, tip ? .152 : .191, .193, .043);
      bar(0x86573a, -1, .078, .158, .135, .032);
      bar(0xffc076, -.1, .135, tip ? .085 : .117, .057, -.084, true);
    }
  });
}
