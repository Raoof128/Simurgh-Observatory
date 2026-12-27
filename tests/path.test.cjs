const test = require('node:test');
const assert = require('node:assert/strict');
const load = () => import('../game/src/path.js');

test('a taut line never cuts through the parts it runs over', async () => {
  const { tautLine } = await load();
  const rounds = [[-.5, 1.8, .27, 1], [-.8, 1.1, .04, 1], [0, 1.02, .1, -1], [.8, 1.1, .04, 1], [.5, 1.8, .19, 1]];
  const line = tautLine(rounds);
  for (let i = 1; i < line.length; i++) {
    const [[ax, ay], [bx, by]] = [line[i - 1], line[i]], long = Math.hypot(bx - ax, by - ay);
    assert.ok(long > 0);
    for (const [x, y, r] of rounds) {
      const t = Math.min(1, Math.max(0, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / long ** 2));
      const gap = Math.hypot(ax + t * (bx - ax) - x, ay + t * (by - ay) - y);
      // Arcs are chords of .22 rad, so they may sag by under one percent.
      assert.ok(gap > .99 * r, 'segment ' + i);
    }
  }
});

test('a taut line bends smoothly from supply to take-up', async () => {
  const { tautLine } = await load();
  const line = tautLine([[-1, 0, .3, 1], [0, -1, .1, 1], [1, 0, .3, 1]], .1);
  for (let i = 2; i < line.length; i++) {
    const [a, b] = [line.slice(i - 2, i), line.slice(i - 1, i + 1)].map(([p, q]) => Math.atan2(q[1] - p[1], q[0] - p[0]));
    const bend = Math.atan2(Math.sin(b - a), Math.cos(b - a));
    assert.ok(bend > -1e-9 && bend < .101, 'joint ' + i);
  }
});

test('impossible rollers are refused', async () => {
  const { tautLine } = await load();
  assert.throws(() => tautLine([[0, 0, 1, 1], [.5, 0, 1, -1]]), /overlap/);
  assert.throws(() => tautLine([[-1, 0, .1, -1], [0, -.2, .1, -1], [1, 0, .1, -1]]), /does not reach/);
});
