// Persian strapwork from first principles, with no drawing data.
//
// Polygons in contact: two strands leave the midpoint of every tile edge at one
// contact angle. Each meets its partner from a neighbouring edge and turns there.
// The same angle on both sides of an edge carries a strand straight across it.
// `reach` picks the partner: 1 draws a plain star, more overlaps it into a lattice.
const key = (x, y, u, v) => [x, y, u, v].map(n => Math.round(n * 1e4) + 0).join();

export function polygon(sides, radius, x = 0, y = 0, turn = 0) {
  return Array.from({ length: sides }, (_, i) => {
    const a = turn + i * 2 * Math.PI / sides;
    return [x + radius * Math.cos(a), y + radius * Math.sin(a)];
  });
}

// A row of touching octagons with the diamonds that fill the gaps between them,
// cut on its lines of symmetry so every strand ends square on the border.
export function frieze(count, width, angle) {
  const corner = width / 2 / Math.cos(Math.PI / 8);
  const gap = corner * Math.sin(Math.PI / 8) * Math.SQRT2;
  const left = -count * width / 2, tiles = [];
  for (let i = 0; i <= count; i++) {
    for (const y of [-.5, .5]) tiles.push({ points: polygon(4, gap, left + i * width, y * width) });
    if (i < count) tiles.push({ points: polygon(8, corner, left + (i + .5) * width, 0, Math.PI / 8), reach: 2 });
  }
  return trim(trim(strands(tiles, angle), -width / 2, width / 2), left, -left, 0);
}

export function strands(tiles, angle) {
  const pieces = [];
  for (const { points, reach = 1 } of tiles) {
    const n = points.length;
    const edges = points.map(([x, y], i) => {
      const [u, v] = points[(i + 1) % n];
      const length = Math.hypot(u - x, v - y);
      const tx = (u - x) / length, ty = (v - y) / length;
      const along = Math.cos(angle), inward = Math.sin(angle);
      return {
        x: (x + u) / 2, y: (y + v) / 2,
        ahead: [tx * along - ty * inward, ty * along + tx * inward],
        behind: [-tx * along - ty * inward, -ty * along + tx * inward],
      };
    });
    edges.forEach((a, i) => {
      const b = edges[(i + reach) % n];
      const [ax, ay] = a.ahead, [bx, by] = b.behind;
      const t = ((b.x - a.x) * by - (b.y - a.y) * bx) / (ax * by - ay * bx);
      pieces.push({
        points: [[a.x, a.y], [a.x + t * ax, a.y + t * ay], [b.x, b.y]],
        from: key(a.x, a.y, ax, ay), to: key(b.x, b.y, -bx, -by),
        start: key(a.x, a.y, -ax, -ay), end: key(b.x, b.y, bx, by),
      });
    });
  }

  // Match directed ends. The contact point drops out because the strand is
  // straight there, which leaves every crossing inside a segment.
  const ends = new Map();
  for (const piece of pieces) {
    ends.set(piece.from, [piece, false]);
    ends.set(piece.end, [piece, true]);
  }
  const used = new Set();
  function follow(exit) {
    const bends = [];
    let last;
    for (;;) {
      const next = ends.get(exit);
      if (!next || used.has(next[0])) return { bends, last, closed: Boolean(next) };
      const [piece, reversed] = next;
      used.add(piece);
      bends.push(piece.points[1]);
      last = piece.points[reversed ? 0 : 2];
      exit = reversed ? piece.start : piece.to;
    }
  }
  const result = [];
  for (const piece of pieces) {
    if (used.has(piece)) continue;
    used.add(piece);
    const forward = follow(piece.to);
    if (forward.closed && forward.bends.length) {
      result.push({ points: [piece.points[1], ...forward.bends], closed: true });
      continue;
    }
    const back = follow(piece.start);
    result.push({ closed: false, points: [
      back.last ?? piece.points[0], ...back.bends.reverse(), piece.points[1],
      ...forward.bends, forward.last ?? piece.points[2],
    ] });
  }
  return result;
}

// Trim to a band across one axis. Strands that leave and return become several.
export function trim(list, low, high, axis = 1) {
  const result = [];
  for (const { points, closed } of list) {
    const inside = p => p[axis] > low - 1e-6 && p[axis] < high + 1e-6;
    if (closed && points.every(inside)) { result.push({ points, closed }); continue; }
    let path = closed ? [...points, points[0]] : points;
    if (closed) {
      const out = points.findIndex(p => !inside(p));
      path = [...points.slice(out), ...points.slice(0, out + 1)];
    }
    let run = [];
    const flush = () => {
      if (run.length > 1) result.push({ points: run, closed: false });
      run = [];
    };
    for (let i = 0; i < path.length; i++) {
      const p = path[i], q = path[i + 1];
      if (inside(p)) run.push(p);
      if (!q) break;
      const cuts = [low, high].map(edge => (edge - p[axis]) / (q[axis] - p[axis]))
        .filter(t => t > 1e-6 && t < 1 - 1e-6).sort((a, b) => a - b);
      for (const t of cuts) {
        run.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]);
        if (run.length > 1) flush();
      }
      if (!cuts.length && !inside(q)) flush();
    }
    flush();
  }
  return result;
}

// Weave the strands. Every crossing gets one strand over and one under, and
// each strand alternates along its whole length. `at` is segment plus fraction.
export function interlace(list) {
  const woven = list.map(strand => ({ ...strand, crossings: [] }));
  const segments = [];
  woven.forEach((strand, s) => {
    const count = strand.points.length - (strand.closed ? 0 : 1);
    for (let i = 0; i < count; i++) {
      segments.push([s, i, strand.points[i], strand.points[(i + 1) % strand.points.length]]);
    }
  });
  for (let i = 0; i < segments.length; i++) {
    const [s, m, a, b] = segments[i];
    const ux = b[0] - a[0], uy = b[1] - a[1];
    for (let j = i + 1; j < segments.length; j++) {
      const [r, n, c, d] = segments[j];
      const vx = d[0] - c[0], vy = d[1] - c[1];
      const det = ux * vy - uy * vx;
      if (Math.abs(det) < 1e-9) continue;
      const wx = c[0] - a[0], wy = c[1] - a[1];
      const t = (wx * vy - wy * vx) / det, k = (wx * uy - wy * ux) / det;
      if (t < 1e-5 || t > 1 - 1e-5 || k < 1e-5 || k > 1 - 1e-5) continue;
      const one = { at: m + t, strand: s }, two = { at: n + k, strand: r, other: one };
      one.other = two;
      woven[s].crossings.push(one);
      woven[r].crossings.push(two);
    }
  }
  for (const strand of woven) strand.crossings.sort((a, b) => a.at - b.at);
  const queue = [];
  for (const strand of woven) {
    if (!strand.crossings.length || strand.crossings[0].over !== undefined) continue;
    strand.crossings[0].over = true;
    queue.push(strand);
    for (const next of queue) {
      const known = next.crossings.findIndex(c => c.over !== undefined);
      next.crossings.forEach((crossing, i) => {
        if (crossing.over !== undefined) return;
        crossing.over = next.crossings[known].over === ((i - known) % 2 === 0);
        if (crossing.other.over === undefined) crossing.other.over = !crossing.over;
        const partner = woven[crossing.other.strand];
        if (!queue.includes(partner)) queue.push(partner);
      });
      const first = next.crossings[known];
      if (first.other.over === undefined) first.other.over = !first.over;
      const partner = woven[first.other.strand];
      if (!queue.includes(partner)) queue.push(partner);
    }
    queue.length = 0;
  }
  return woven;
}
