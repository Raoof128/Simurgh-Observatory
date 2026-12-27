const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createCircuit, powered } = require('../game/src/circuit.js');

function suggestion(board) {
  const match = /^Turn row ([123]), column ([123]) once\. .+/.exec(board.hint());
  assert.ok(match, board.hint());
  return 3 * (Number(match[1]) - 1) + Number(match[2]) - 1;
}

test('the original route and a second isolation at the junction both work', () => {
  for (const first of [2, 1]) {
    const board = createCircuit();
    assert.equal(board.snapshot().rogue, true);
    assert.equal(suggestion(board), 2);
    board.turn(first);
    for (const i of [4, 8, 8]) {
      assert.equal(board.snapshot().rogue, false);
      assert.equal(suggestion(board), i);
      board.turn(i);
    }
    assert.equal(board.snapshot().online, true);
    assert.equal(board.snapshot().rogue, false);
    assert.match(board.hint(), /Engage power/);
    if (first === 2) {
      board.turn(2);
      assert.equal(board.snapshot().online, true);
      assert.equal(board.snapshot().rogue, true);
      assert.equal(suggestion(board), 2);
    }
  }
});

test('undo restores the exact rotation and reset clears a bounded, local history', () => {
  const board = createCircuit();
  const initial = board.snapshot();
  assert.equal(board.undo(), false);
  for (const i of [undefined, null, '1', 9, -1, 3.5, NaN, {}, Infinity]) {
    assert.equal(board.turn(i), false);
  }
  assert.deepEqual(board.snapshot(), initial);
  const copy = board.snapshot();
  copy.masks.fill(0);
  copy.live.clear();
  assert.deepEqual(board.snapshot(), initial);
  board.turn(1);
  const oneTurn = board.snapshot();
  board.turn(8);
  assert.equal(board.undo(), true);
  assert.deepEqual(board.snapshot(), oneTurn);
  assert.deepEqual(createCircuit().snapshot(), initial);
  for (let i = 0; i < 64; i++) board.turn(i % 9);
  for (let i = 0; i < 64; i++) assert.equal(board.undo(), true);
  assert.equal(board.undo(), false);
  assert.deepEqual(board.snapshot().masks, oneTurn.masks);
  board.turn(4);
  board.reset();
  assert.deepEqual(board.snapshot(), initial);
});

test('power follows reciprocal contacts through a loop without crossing the grid edge', () => {
  const loop = [14, 14, 10, 3, 9, 0, 0, 0, 0];
  assert.deepEqual(powered(loop), new Set([0, 1, 2, 3, 4]));
  assert.deepEqual(powered([10, 10, 10, 10, 10, 10, 10, 10, 10]), new Set([0, 1, 2]));
  assert.deepEqual(powered([10, 5, 10, 10, 10, 10, 10, 10, 10]), new Set([0]));
  assert.throws(() => powered([15]), RangeError);
  assert.throws(() => powered(Array(9).fill(16)), RangeError);
});

// Independently enumerate the rack. Straight pieces have two orientations.
const tiles = [
  [10, 5], [14, 13, 11, 7], [10, 5],
  [5, 10], [9, 3, 6, 12], [12, 9, 3, 6],
  [3, 6, 12, 9], [10, 5], [12, 9, 3, 6],
];
const strides = [1];
for (const tile of tiles) strides.push(strides.at(-1) * tile.length);
const count = strides.at(-1);

function rotate(code, i, steps) {
  const stride = strides[i];
  const period = tiles[i].length;
  const before = Math.floor(code / stride) % period;
  const after = (before + steps + period) % period;
  return code + (after - before) * stride;
}

// Measure minimum clockwise distance from every safe endpoint backwards.
// A board leaking to Vesper can start a repair but cannot be an intermediate.
test('every orientation receives a shortest safe hint, even after unexpected turns', () => {
  const leaks = new Uint8Array(count);
  const moves = new Uint8Array(count);
  const queue = [];
  const distance = new Int16Array(count).fill(-1);
  for (let code = 0; code < count; code++) {
    let cursor = code;
    const board = createCircuit();
    const expected = tiles.map((tile, i) => {
      const turns = cursor % tile.length;
      cursor = Math.floor(cursor / tile.length);
      for (let j = 0; j < turns; j++) board.turn(i);
      return tile[turns];
    });
    const before = board.snapshot();
    const { masks, online, rogue } = before;
    assert.deepEqual(masks, expected);
    leaks[code] = Number(rogue);
    if (online && !rogue) {
      assert.match(board.hint(), /Engage power/);
      queue.push(code);
      distance[code] = 0;
    } else {
      moves[code] = suggestion(board);
    }
    assert.deepEqual(board.snapshot(), before);
  }
  assert.equal(count, 16384);
  assert.equal(queue.length, 48);
  for (const end of queue) {
    for (let i = 0; i < 9; i++) {
      const start = rotate(end, i, -1);
      if (distance[start] !== -1) continue;
      distance[start] = distance[end] + 1;
      if (!leaks[start]) queue.push(start);
    }
  }
  for (let code = 0; code < count; code++) {
    if (distance[code] === 0) continue;
    const next = rotate(code, moves[code], 1);
    assert.equal(leaks[next], 0, 'side feed on board ' + code);
    assert.equal(distance[next], distance[code] - 1, 'non-optimal turn on board ' + code);
  }
});
