// A taut line around a row of round parts, such as tape over its guides.
// Each part is [x, y, radius, turn]. A turn of 1 runs counter-clockwise and -1
// clockwise. The result starts on the first part and ends on the last.
export function tautLine(rounds, step = .22) {
  if (!Number.isFinite(step) || step <= 0) throw new RangeError('Expected a positive angular step');
  const spans = rounds.slice(1).map(([x1, y1, r1, s1], i) => {
    const [x0, y0, r0, s0] = rounds[i];
    const dx = x1 - x0, dy = y1 - y0, gap = Math.hypot(dx, dy);
    const cos = (s0 * r0 - s1 * r1) / gap;
    if (!(Math.abs(cos) < 1)) throw new RangeError('Round parts ' + i + ' and ' + (i + 1) + ' overlap');
    const sin = Math.sqrt(1 - cos * cos);
    // The span is tangent to both parts, so one normal serves both contacts.
    return [(cos * dx + sin * dy) / gap, (cos * dy - sin * dx) / gap];
  });
  const contact = ([x, y, r, s], [nx, ny]) => [x + s * r * nx, y + s * r * ny];
  const points = [contact(rounds[0], spans[0])];
  for (let i = 1; i < rounds.length - 1; i++) {
    const [x, y, r, s] = rounds[i], [from, to] = [spans[i - 1], spans[i]].map(([nx, ny]) => Math.atan2(s * ny, s * nx));
    const full = 2 * Math.PI, wrap = ((s * (to - from)) % full + full) % full;
    // A grazing guide has a single contact. Duplicating it would leave the
    // tape mesh with a zero-length edge and no normal.
    if (Math.min(wrap, full - wrap) < 1e-12) {
      points.push(contact(rounds[i], spans[i - 1]));
      continue;
    }
    // Almost a whole turn means the line has lifted off this part.
    if (wrap > 1.6 * Math.PI) throw new RangeError('The line does not reach round part ' + i);
    const n = Math.max(1, Math.ceil(wrap / step));
    // Bound subdivision before each segment expands into four tape faces.
    if (n > 4096) throw new RangeError('Angular step too small for the tape mesh');
    for (let k = 0; k <= n; k++) {
      const a = from + s * wrap * k / n;
      points.push([x + r * Math.cos(a), y + r * Math.sin(a)]);
    }
  }
  points.push(contact(rounds[rounds.length - 1], spans[spans.length - 1]));
  return points;
}
