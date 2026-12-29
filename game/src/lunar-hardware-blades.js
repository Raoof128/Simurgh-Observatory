import { alloy } from './lunar-machine.js';

const { black, blue, brass, ochre, silver, steel } = alloy;

// Depth is the installed face of a tray in the rack's local +Z frame.
export function bladeTray(m, centre, y, depth, access) {
  const seat = depth - 0.046;
  const pull = centre + 0.19;
  m.pad(black, centre, y, seat, 0.724, 0.6, seat - 0.73);

  for (let i = 0; i < 4; i++) {
    const row = y + (i - 1.5) * 0.14;
    const open = access && i === 1;
    const face = open ? depth + 0.052 : depth;
    m.pad(blue, centre, row, face, 0.674, 0.122, face - seat + 0.008, 0, 0.005);

    if (!open) {
      m.pad(brass, pull, row, face + 0.012, 0.164, 0.028, 0.016);
      continue;
    }

    // Only the unseated tray exposes the slide shoes and safety catch.
    // The pull stands forward on two short legs for a gloved hand.
    m.pad(black, pull, row, face + 0.003, 0.188, 0.078, 0.007);
    for (const side of [-1, 1]) {
      m.pad(steel, centre + side * 0.339, row - 0.03, face - 0.014, 0.018, 0.032, face - seat);
      m.pad(brass, pull + side * 0.068, row, face + 0.027, 0.02, 0.022, 0.03);
    }
    m.pad(silver, pull, row, face + 0.037, 0.164, 0.028, 0.014);
    m.pad(ochre, centre - 0.277, row, face + 0.014, 0.066, 0.036, 0.018);
  }
}
