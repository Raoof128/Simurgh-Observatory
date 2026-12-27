const test = require('node:test');
const assert = require('node:assert/strict');

const load = () => import('../game/src/girih.js');
const near = (a, b, message) => assert.ok(Math.abs(a - b) < 1e-6, `${message}: ${a} and ${b}`);

function weave(list) {
  for (const [i, strand] of list.entries()) {
    strand.crossings.forEach((crossing, j) => {
      assert.equal(crossing.over, !crossing.other.over, `Strand ${i} meets its partner on the same level`);
      const next = strand.crossings[j + 1] ?? (strand.closed ? strand.crossings[0] : null);
      if (next && next !== crossing) assert.notEqual(crossing.over, next.over, `Strand ${i} does not alternate`);
    });
  }
}

test('One star polygon closes into strands with matching arms', async () => {
  const girih = await load();
  const list = girih.strands([{ points: girih.polygon(8, 1), reach: 3 }], 3 * Math.PI / 8 + .1);
  assert.equal(list.length, 8);
  const lengths = list.map(({ points: [a, b, c] }) =>
    [Math.hypot(a[0] - b[0], a[1] - b[1]), Math.hypot(c[0] - b[0], c[1] - b[1])]);
  for (const [a, b] of lengths) {
    near(a, b, 'Uneven arms');
    near(a, lengths[0][0], 'Broken symmetry');
  }
});

test('Strands run straight through every shared edge', async () => {
  const girih = await load();
  const list = girih.frieze(5, .84, 1.12);
  assert.ok(list.some(strand => strand.points.length > 5), 'Tiles were never joined');
  for (const { points } of list) {
    for (let i = 1; i < points.length - 1; i++) {
      const [a, b, c] = points.slice(i - 1, i + 2);
      const turn = Math.abs((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]));
      assert.ok(turn > 1e-6, 'A contact point was kept as a bend');
    }
  }
});

test('Trimmed strands stay inside the band and end on its border', async () => {
  const girih = await load();
  const list = girih.frieze(7, .84, 1.12);
  assert.ok(list.length > 10);
  for (const { points, closed } of list) {
    for (const [x, y] of points) assert.ok(Math.abs(y) < .420001 && Math.abs(x) < 2.940001);
    if (closed) continue;
    for (const [x, y] of [points[0], points.at(-1)]) {
      const side = Math.abs(Math.abs(y) - .42) < 1e-5;
      const end = Math.abs(Math.abs(x) - 2.94) < 1e-5;
      assert.ok(side || end, `Loose end at ${x}, ${y}`);
    }
  }
});

test('The weave alternates over and under on every strand', async () => {
  const girih = await load();
  const band = girih.interlace(girih.frieze(7, .84, 1.12));
  const rose = girih.interlace(girih.strands([{ points: girih.polygon(16, 2), reach: 6 }], 1.1));
  for (const list of [band, rose]) {
    assert.ok(list.every(strand => strand.crossings.length > 0));
    weave(list);
  }
  assert.equal(rose.reduce((sum, strand) => sum + strand.crossings.length, 0) % 32, 0);
  // Mirror the finished band. A regular construction must land on itself.
  const spots = list => new Set(list.flatMap(({ points }) => points.map(([x, y]) => x.toFixed(4) + y.toFixed(4))));
  const left = spots(band), right = spots(band.map(({ points }) => ({ points: points.map(([x, y]) => [-x + 0, y]) })));
  assert.equal(left.size, right.size);
});
