const test = require('node:test');
const assert = require('node:assert/strict');
const load = () => import('../game/src/path.js');

test('a straight tape run touches each guide once in either direction', async () => {
  const { tautLine } = await load();
  for (const turn of [1, -1]) {
    const guides = [-1, 0, 1].map(x => [x, 0, .1, turn]);
    const line = tautLine(guides);
    assert.deepEqual(line, guides.map(([x]) => [x, -.1 * turn]));
  }
});

test('invalid tape steps cannot start an unbounded arc', async () => {
  const { tautLine } = await load();
  const guides = [[-1, 0, .3, 1], [0, -1, .1, 1], [1, 0, .3, 1]];
  for (const step of [-1, NaN, Infinity, .0001, 0, Number.MIN_VALUE]) {
    assert.throws(() => tautLine(guides, step), RangeError);
  }
});
