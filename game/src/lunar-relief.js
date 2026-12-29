import { apennines, side, taurus } from './massifs.js';

// Relative LOLA heights. The two 41 by 41 surveys share the same sampling
// interval. Compress their relief into a fictional basin at the player's scale.
function profile(encoded) {
  const grid = atob(encoded);
  const last = side - 1;
  return (u, v) => {
    const x = Math.min(last, Math.max(0, u)), y = Math.min(last, Math.max(0, v));
    const i = Math.min(last - 1, Math.floor(x)), j = Math.min(last - 1, Math.floor(y));
    const tx = x - i, ty = y - j, k = j * side + i;
    const a = grid.charCodeAt(k) * (1 - tx) + grid.charCodeAt(k + 1) * tx;
    const b = grid.charCodeAt(k + side) * (1 - tx) + grid.charCodeAt(k + side + 1) * tx;
    return (a * (1 - ty) + b * ty) / 255;
  };
}

export const littrow = profile(taurus);
export const hadley = profile(apennines);

// Project the north wall onto a vertical plane 28 m ahead of the pilot at
// the landing rose. In this view each triangle edge is a straight line.
// Keep the highest slope at each station, in millimetres of rise per metre.
export function traceRim(geometry) {
  const vertices = geometry.attributes.position.array, faces = geometry.index.array;
  const half = 56, heights = new Array(2 * half + 1).fill(0);
  for (let i = 0; i < faces.length; i++) {
    const a = 3 * faces[i], b = 3 * faces[i % 3 === 2 ? i - 2 : i + 1];
    const near = 12 - vertices[a + 2], far = 12 - vertices[b + 2];
    if (near < 38 || far < 38) continue;
    const x = 28 * vertices[a] / near, y = 28 * vertices[b] / far;
    // The adjacent triangle supplies the other direction of an interior edge.
    if (x >= y) continue;
    const left = (vertices[a + 1] - 1.6) / near, right = (vertices[b + 1] - 1.6) / far;
    const end = Math.min(half, Math.floor(y));
    for (let j = Math.max(-half, Math.ceil(x)); j <= end; j++) {
      const slope = left + (right - left) * (j - x) / (y - x);
      heights[j + half] = Math.max(heights[j + half], Math.round(1000 * slope));
    }
  }
  return heights;
}

// Arrange the original faces in two contiguous runs before the GPU sees
// them. The pilot only needs the first run. A studio camera off the pad
// can still render the entire survey without uploading another buffer.
export function setDeckVisibility(ground, visibility) {
  const geometry = ground.geometry;
  if (!visibility) return false;
  const { x, z, half, ceiling, count, data } = visibility;
  const index = geometry.index, order = index.array;
  const bytes = Math.ceil(order.length / 3 / 8);
  if (typeof data !== 'string' || data.length !== 4 * Math.ceil(bytes / 3) ||
      ![x, z, half, ceiling].every(Number.isFinite) || !(x > 0 && half > 0 && ceiling > 0) ||
      !Number.isInteger(count) || count <= 0 || count * 3 >= order.length) return false;
  let bits;
  try { bits = atob(data); } catch { return false; }
  if (bits.length !== bytes) return false;
  const sorted = new order.constructor(order.length);
  let front = 0, back = count * 3;
  for (let i = 0, face = 0; i < order.length; i += 3, face++) {
    const shown = bits.charCodeAt(face >> 3) & (1 << (face % 8));
    const to = shown ? front : back;
    sorted[to] = order[i];
    sorted[to + 1] = order[i + 1];
    sorted[to + 2] = order[i + 2];
    if (shown) front += 3;
    else back += 3;
  }
  if (front !== count * 3) return false;
  index.array.set(sorted);
  index.needsUpdate = true;
  // Restrict only the draw. Ray queries for support checks and collision
  // must still see the complete basin, including faces behind the player.
  ground.onBeforeRender = (renderer, scene, camera) => {
    const eye = camera.matrixWorld.elements;
    const onDeck = Math.abs(eye[12]) <= x && Math.abs(eye[14] - z) <= half && eye[13] > 0 && eye[13] <= ceiling;
    geometry.setDrawRange(0, onDeck ? front : Infinity);
  };
  ground.onAfterRender = () => geometry.setDrawRange(0, Infinity);
  return true;
}
