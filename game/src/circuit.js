import { tr } from './locale.js';

// Contacts are N, E, S, W in clockwise order. The battery enters from the west.
const NORTH = 1, EAST = 2, SOUTH = 4, WEST = 8;
const initial = [10, 14, 10, 5, 9, 12, 3, 10, 12];
const undoLimit = 64;

export function powered(masks) {
  if (!Array.isArray(masks) || masks.length !== 9) throw new RangeError('Expected nine tiles');
  for (const mask of masks) {
    if (!Number.isInteger(mask) || mask < 0 || mask > 15) throw new RangeError('Invalid contacts');
  }
  const live = new Set();
  if (masks[0] & WEST) live.add(0);
  // Iterating a Set visits new contacts exactly once, including on closed loops.
  for (const i of live) {
    const tile = masks[i];
    if (i >= 3 && (tile & NORTH) && (masks[i - 3] & SOUTH)) live.add(i - 3);
    if (i % 3 < 2 && (tile & EAST) && (masks[i + 1] & WEST)) live.add(i + 1);
    if (i < 6 && (tile & SOUTH) && (masks[i + 3] & NORTH)) live.add(i + 3);
    if (i % 3 > 0 && (tile & WEST) && (masks[i - 1] & EAST)) live.add(i - 1);
  }
  return live;
}

function advise(i, reason) {
  const row = Math.floor(i / 3) + 1;
  const column = i % 3 + 1;
  return tr('Turn row {0}, column {1} once. {2}', row, column, tr(reason));
}

function coach(masks) {
  // This rack has one viable route. Only the tee can branch. The straight
  // tiles to its right and to the left of centre cannot bend toward the lab.
  // Isolate the side feed before restoring power, unless the tee already
  // closes its east contact. The latter is a second valid player solution.
  if ((masks[2] & EAST) && masks[1] !== (NORTH | SOUTH | WEST)) {
    return advise(2, 'Keep the junction from feeding Vesper.');
  }
  if ((masks[1] & (WEST | SOUTH)) !== (WEST | SOUTH)) {
    return advise(1, 'The junction needs a path from the left down to the centre.');
  }
  if (!(masks[0] & WEST)) return advise(0, 'Connect the battery to the junction.');
  if (masks[4] !== (NORTH | EAST)) return advise(4, 'Route power from above to the right.');
  if (masks[5] !== (WEST | SOUTH)) return advise(5, 'Bend the line from the left down toward the lab.');
  if (masks[8] !== (NORTH | EAST)) return advise(8, 'Aim the bend up and right to feed the lab.');
  return tr('The lab is connected and Vesper is isolated. Engage power.');
}

export function createCircuit() {
  const masks = [...initial];
  const history = [];

  function turn(i) {
    if (!Number.isInteger(i) || i < 0 || i >= masks.length) return false;
    if (history.length === undoLimit) history.shift();
    history.push(i);
    masks[i] = ((masks[i] << 1) & 15) | (masks[i] >> 3);
    return true;
  }

  function undo() {
    if (!history.length) return false;
    const i = history.pop();
    masks[i] = (masks[i] >> 1) | ((masks[i] & 1) << 3);
    return true;
  }

  function reset() {
    history.length = 0;
    masks.splice(0, masks.length, ...initial);
  }

  function snapshot() {
    const live = powered(masks);
    return {
      masks: [...masks], live,
      rogue: live.has(2) && !!(masks[2] & EAST),
      online: live.has(8) && !!(masks[8] & EAST),
      canUndo: history.length > 0,
    };
  }

  return { turn, undo, reset, snapshot, hint: () => coach(masks) };
}
