// Authoring only. Classify the whole camera envelope, never just the landing
// view. Keep the unchanged survey for light transport and overhead inspection.
import { Vector3 } from 'three';
import { lunarSunDirection } from '../../game/src/lunar-light.js';

function sections(position, size) {
  // The height field is square in axes parallel and transverse to sunlight.
  // A cut through any row or column is an exact piecewise linear ridge.
  const sun = lunarSunDirection;
  const length = Math.hypot(sun.x, sun.z);
  const project = (x, z, y) => [
    -(x * sun.x + z * sun.z) / length, (x * sun.z - z * sun.x) / length, y,
  ];
  const grid = Array.from({ length: position.count }, (_, k) =>
    project(position.getX(k), position.getZ(k), position.getY(k)));
  const steps = grid.slice(0, size).map(point => point[0]);
  if (!Number.isInteger(size) || steps.some((v, i) => i && v <= steps[i - 1]) ||
      grid.some(([u, v], k) => Math.abs(u - steps[k % size]) > .001 ||
        Math.abs(v - steps[Math.floor(k / size)]) > .001)) {
    throw new Error('Expected a square, sun-aligned terrain grid');
  }

  // Every sightline through the triangle crosses this plane inside the
  // convex hull of the twelve corner-to-vertex crossings. Compare the top
  // of that entire interval to the lowest point of the ridge beneath it.
  function obscured(face, eyes) {
    for (const axis of [0, 1]) {
      const other = 1 - axis;
      for (let i = 0; i < size; i++) {
        const plane = steps[i], sign = Math.sign(plane);
        if (Math.abs(plane) < 24 || face.some(p => (p[axis] - plane) * sign <= .05)) continue;
        let left = Infinity, right = -Infinity, top = -Infinity;
        for (const eye of eyes) {
          for (const target of face) {
            const t = (plane - eye[axis]) / (target[axis] - eye[axis]);
            const x = eye[other] + t * (target[other] - eye[other]);
            left = Math.min(left, x);
            right = Math.max(right, x);
            top = Math.max(top, eye[2] + t * (target[2] - eye[2]));
          }
        }
        const height = j => grid[axis ? i * size + j : j * size + i][2];
        let low = Infinity;
        for (let j = 1; j < size && steps[j - 1] <= right; j++) {
          if (steps[j] < left) continue;
          const start = steps[j - 1], slope = (height(j) - height(j - 1)) / (steps[j] - start);
          low = Math.min(low, height(j - 1) + slope * (Math.max(left, start) - start),
            height(j) + slope * (Math.min(right, steps[j]) - steps[j]));
          if (low <= top + .25) break;
        }
        if (Number.isFinite(low) && low > top + .25) return true;
      }
    }
    return false;
  }
  return { project, grid, obscured };
}

export function deckVisibility(geometry, deck) {
  const position = geometry.attributes.position;
  const order = geometry.index.array;
  const { project, grid, obscured } = sections(position, Math.sqrt(position.count));
  const { width, height } = deck.geometry.parameters;
  const x = width * .5 - .2, z = deck.position.z, half = height * .5 - .2, ceiling = 3;
  const eyes = [-x, x].flatMap(u => [z - half, z + half].map(v => project(u, v, ceiling)));
  if (deck.position.x || deck.position.y || deck.rotation.x !== -Math.PI / 2 ||
      eyes.some(([u, v]) => Math.max(Math.abs(u), Math.abs(v)) > 23)) {
    throw new Error('Update the lunar deck visibility bounds');
  }
  // A jagged skyline can block a distant face with a different peak
  // from each corner of the pad. Each tile must independently pass
  // the entire convex crossing test before its shared face can be culled.
  const divisions = 4;
  const corners = Array.from({ length: divisions }, (_, i) =>
    [2 * i / divisions - 1, 2 * (i + 1) / divisions - 1]);
  const tiles = corners.flatMap(us => corners.map(vs =>
    us.flatMap(u => vs.map(v => project(u * x, z + v * half, ceiling)))));
  const bits = Buffer.alloc(Math.ceil(order.length / 24));
  const a = new Vector3(), b = new Vector3(), c = new Vector3(), n = new Vector3();
  const buried = p => Math.abs(p.x) < x && Math.abs(p.z - z) < half && p.y < -.01;
  let count = 0;
  for (let i = 0; i < order.length; i += 3) {
    a.fromBufferAttribute(position, order[i]);
    b.fromBufferAttribute(position, order[i + 1]);
    c.fromBufferAttribute(position, order[i + 2]);
    if (buried(a) && buried(b) && buried(c)) continue;
    n.crossVectors(b.sub(a), c.sub(a)).normalize();
    if (!(n.y > 0)) throw new Error('Expected upward-facing lunar terrain');
    // The corner farthest along the normal gives the most favourable
    // possible view. Leave a safety margin around grazing angles.
    const facing = x * Math.abs(n.x) + ceiling * n.y + z * n.z + half * Math.abs(n.z);
    if (facing < n.dot(a) - .15) continue;
    const triangle = [grid[order[i]], grid[order[i + 1]], grid[order[i + 2]]];
    if (tiles.every(tile => obscured(triangle, tile))) continue;
    const face = i / 3;
    bits[face >> 3] |= 1 << (face % 8);
    count++;
  }
  return { x, z, half, ceiling, count, data: bits.toString('base64') };
}
