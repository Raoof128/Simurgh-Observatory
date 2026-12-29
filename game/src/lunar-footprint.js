import { Matrix4 } from 'three';
import { lunarSunDirection as sun } from './lunar-light.js';
import { layoutId } from './lunar-shade.js';

// Heights in 1/256 m fit the entire basin in a signed short. The three
// temporary depth fields are discarded before the first frame.
const units = 256, empty = -32768;
const falloff = [.2, .58, 1, .58, .2];

const casts = mesh => mesh.isMesh && mesh.castShadow && mesh.visible;

// The dust and the deck share one sunlight projection. Recompute both if
// either receiver, the sun or any of the fixed casters changed in the editor.
export function footprintLayout(base, ground, map, deck) {
  base.updateWorldMatrix(true, true);
  const normal = deck.material.normalMap.image;
  const keys = [
    map.image.width, map.image.height, ground.material.uniforms.span.value,
    normal.width, normal.height, deck.geometry.parameters.width, deck.geometry.parameters.height,
    deck.position.z, sun.x * 1000, sun.y * 1000, sun.z * 1000,
  ];
  const geometryKey = geometry => {
    keys.push(layoutId(geometry.attributes.position.array), geometry.index ? layoutId(geometry.index.array) : 0);
  };
  geometryKey(ground.geometry);
  for (const mesh of base.children) {
    if (!casts(mesh)) continue;
    geometryKey(mesh.geometry);
    keys.push(layoutId(mesh.matrixWorld.elements));
    if (mesh.isInstancedMesh) keys.push(mesh.count, layoutId(mesh.instanceMatrix.array));
  }
  return layoutId(keys);
}

// Validate all three byte streams before touching a texture. In particular,
// a partial bake must never darken the stone shadows left by the terrain.
function decode(encoded, pixels) {
  if (typeof encoded !== 'string' || encoded.length > 4 * Math.ceil(2 * pixels / 3)) return null;
  let bytes;
  try { bytes = atob(encoded); } catch { return null; }
  if (bytes.length % 2) return null;
  let length = 0;
  for (let i = 0; i < bytes.length; i += 2) {
    const run = bytes.charCodeAt(i);
    if (!run) return null;
    length += run;
  }
  return length === pixels ? bytes : null;
}

function transfer(bytes, data, stride, index, deck = false) {
  for (let i = 0; i < bytes.length; i += 2) {
    const end = index + stride * bytes.charCodeAt(i), value = bytes.charCodeAt(i + 1);
    if (deck) {
      for (; index < end; index += stride) data[index] = value;
    } else if (value === 255) index = end;
    else {
      for (; index < end; index += stride) data[index] = Math.min(data[index], value);
    }
  }
}

export function applyFootprint(scene, ground, map, bake) {
  const base = scene.getObjectByName('Lunar data centre');
  const deck = base?.getObjectByName('Dust-scored service deck');
  if (!deck || !bake || footprintLayout(base, ground, map, deck) !== bake.layout) return false;
  const mask = map.image.data, normal = deck.material.normalMap;
  const direct = decode(bake.direct, mask.length / 2);
  const contact = decode(bake.contact, mask.length / 2);
  const plates = decode(bake.plates, normal.image.data.length / 4);
  if (!direct || !contact || !plates) return false;
  transfer(direct, mask, 2, 0);
  transfer(contact, mask, 2, 1);
  transfer(plates, normal.image.data, 4, 3, true);
  map.needsUpdate = normal.needsUpdate = true;
  return true;
}

// Orthographic, so both the triangle edges and depth are linear across a
// scanline. Pixel centres are integers in all three projections.
function raster(geometry, transform, points, field, width, height, reverse = false) {
  const xyz = geometry.attributes.position.array, m = transform.elements;
  for (let i = 0; i < xyz.length; i += 3) {
    const x = xyz[i], y = xyz[i + 1], z = xyz[i + 2];
    points[i] = m[0] * x + m[4] * y + m[8] * z + m[12];
    points[i + 1] = m[1] * x + m[5] * y + m[9] * z + m[13];
    points[i + 2] = m[2] * x + m[6] * y + m[10] * z + m[14];
  }
  const index = geometry.index?.array, count = index ? index.length : xyz.length / 3;
  for (let i = 0; i < count; i += 3) {
    let a = (index ? index[i] : i) * 3;
    let b = (index ? index[i + 1] : i + 1) * 3;
    let c = (index ? index[i + 2] : i + 2) * 3;
    const by = points[b + 1] - points[a + 1], cy = points[c + 1] - points[a + 1];
    const area = (points[b] - points[a]) * cy - (points[c] - points[a]) * by;
    if (reverse ? area >= -1e-7 : area <= 1e-7) continue;
    const dzdx = ((points[b + 2] - points[a + 2]) * cy - (points[c + 2] - points[a + 2]) * by) / area;

    // Walk the long edge against the two short edges. A mast or rail can
    // cross hundreds of rows but occupy just a single sample on each.
    if (points[a + 1] > points[b + 1]) { const k = a; a = b; b = k; }
    if (points[b + 1] > points[c + 1]) { const k = b; b = c; c = k; }
    if (points[a + 1] > points[b + 1]) { const k = a; a = b; b = k; }
    const y0 = points[a + 1], y1 = points[b + 1], y2 = points[c + 1];
    const top = Math.max(0, Math.ceil(y0)), bottom = Math.min(height - 1, Math.floor(y2));
    if (top > bottom) continue;
    const ac = (points[c] - points[a]) / (y2 - y0);
    const ab = (points[b] - points[a]) / (y1 - y0 || 1);
    const bc = (points[c] - points[b]) / (y2 - y1 || 1);
    const rise = (points[c + 2] - points[a + 2]) / (y2 - y0);
    for (let row = top; row <= bottom; row++) {
      const x = points[a] + ac * (row - y0);
      const other = points[b] + (row < y1 ? ab : bc) * (row - y1);
      const left = Math.max(0, Math.ceil(Math.min(x, other)));
      const right = Math.min(width - 1, Math.floor(Math.max(x, other)));
      let value = points[a + 2] + rise * (row - y0) + dzdx * (left - x);
      for (let k = row * width + left, stop = row * width + right; k <= stop; k++, value += dzdx) {
        if (value > field[k]) field[k] = Math.round(value);
      }
    }
  }
}

// Sample visibility, never interpolated depth. Interpolating the empty sky
// with a thin mast would erase its shadow at the first sub-pixel shift.
function occlusion(field, width, u, v, h) {
  const x = Math.floor(u), y = Math.floor(v), i = x + y * width;
  if (x < 0 || x >= width - 1 || y < 0 || i + width + 1 >= field.length) return 0;
  const sx = u - x, sy = v - y;
  const near = (field[i] > h ? 1 - sx : 0) + (field[i + 1] > h ? sx : 0);
  const far = (field[i + width] > h ? 1 - sx : 0) + (field[i + width + 1] > h ? sx : 0);
  return near + (far - near) * sy;
}

// One bake for both detail levels. Project the receiving terrain back into
// the light's view, so the shadow follows crater slopes and can cross gaps
// under a pressure tank or between the legs of the antenna.
export function castHabitat(scene, ground, map) {
  const base = scene.getObjectByName('Lunar data centre');
  if (!base) return;
  const { data, width, height } = map.image;
  const scale = width / ground.material.uniforms.span.value;
  const mid = (width - 1) * .5;
  const surface = new Int16Array(width * height).fill(empty);
  const feet = new Int16Array(surface.length).fill(empty);
  const floor = new Matrix4().set(
    scale, 0, 0, mid,
    0, 0, scale, mid,
    0, units, 0, 0,
    0, 0, 0, 1,
  );
  // The fixed hardware and pressure hulls are direct casting batches. The
  // removable battery is nested, and the iris and lamps are non-casters.
  const casters = base.children.filter(casts);
  let capacity = ground.geometry.attributes.position.array.length;
  for (const mesh of casters) capacity = Math.max(capacity, mesh.geometry.attributes.position.array.length);
  const vertices = new Float32Array(capacity);
  raster(ground.geometry, floor, vertices, surface, width, height, true);
  // Looking up instead gives the lowest underside above each patch of dust.
  floor.elements[6] = -units;

  // Resolve narrow rails across the beam and foreshorten along it. The
  // second axis is the height of a ray as it crosses the base centreline.
  const run = Math.hypot(sun.x, sun.z), dx = -sun.x / run, dz = -sun.z / run;
  const slope = sun.y / run;
  const cols = 2 * width, rows = Math.ceil(1.5 * height);
  const beam = new Int16Array(cols * rows).fill(empty);
  const originU = (cols - 1) * .5, originV = (rows - 1) * .5;
  const light = new Matrix4().set(
    -dz * 2 * scale, 0, dx * 2 * scale, originU,
    dx * 4 * scale * slope, 4 * scale, dz * 4 * scale * slope, originV,
    0, units, 0, 0,
    0, 0, 0, 1,
  );
  const instance = new Matrix4(), view = new Matrix4();
  base.updateWorldMatrix(true, true);
  for (const mesh of casters) {
    // A merged chassis already stores every part in its mesh frame.
    // Reproject its triangles once, alongside the repeated vault panels.
    const count = mesh.isInstancedMesh ? mesh.count : 1;
    for (let i = 0; i < count; i++) {
      if (mesh.isInstancedMesh) {
        mesh.getMatrixAt(i, instance);
        instance.premultiply(mesh.matrixWorld);
      } else {
        instance.copy(mesh.matrixWorld);
      }
      raster(mesh.geometry, view.multiplyMatrices(light, instance), vertices, beam, cols, rows);
      raster(mesh.geometry, view.multiplyMatrices(floor, instance), vertices, feet, width, height);
    }
  }

  // Low has no live shadow target. Reuse this light view while it exists.
  // Normal RGB repeats across each plate, but its unused alpha can hold
  // the entire deck's sunlight, sampled once at the original plane UV.
  const deck = base.getObjectByName('Dust-scored service deck');
  if (deck) {
    const texture = deck.material.normalMap;
    const image = texture.image, size = deck.geometry.parameters;
    for (let j = 0; j < image.height; j++) {
      const z = (deck.position.z + (.5 - (j + .5) / image.height) * size.height) * scale;
      for (let i = 0; i < image.width; i++) {
        const x = ((i + .5) / image.width - .5) * size.width * scale;
        const u = originU + 2 * (dx * z - dz * x);
        const v = originV + 4 * slope * (dx * x + dz * z);
        const shadow = occlusion(beam, cols, u, v, .018 * units);
        image.data[4 * (j * image.width + i) + 3] = 255 - 248 * shadow;
      }
    }
    texture.needsUpdate = true;
  }

  // Preserve both channels of the stone bake. Keep a clear border because
  // the texture clamps to its last texel on the distant mountains.
  const du = -2 * dz, dv = 4 * slope * dx, dh = 4 * scale / units;
  for (let z = 1; z < height - 1; z++) {
    const u0 = originU + 2 * dx * (z - mid);
    const v0 = originV + 4 * slope * dz * (z - mid);
    for (let x = 1; x < width - 1; x++) {
      const k = z * width + x, h = surface[k];
      if (h === empty) continue;
      const u = u0 + du * (x - mid), v = v0 + dv * (x - mid) + dh * h;
      const shade = occlusion(beam, cols, u, v, h);
      if (shade > 0) data[2 * k] = Math.min(data[2 * k], 255 - 248 * shade);
      // Only the underside within a metre of the surface blocks local fill.
      // Feather over the dust immediately beside the foot even in shadow.
      if (feet[k] === empty || x < 3 || x >= width - 3 || z < 3 || z >= height - 3) continue;
      const gap = Math.max(0, -feet[k] - h);
      if (gap >= units) continue;
      const amount = 173 * (1 - gap / units) ** 2;
      data[2 * k + 1] = Math.min(data[2 * k + 1], 255 - amount);
      // Interior patches are already in contact along every edge.
      const near = -h - units / 5;
      if (feet[k - 1] > near && feet[k + 1] > near && feet[k - width] > near && feet[k + width] > near) continue;
      for (let rowOffset = -2; rowOffset <= 2; rowOffset++) {
        const row = k + rowOffset * width, weight = falloff[rowOffset + 2] * amount;
        for (let offset = -2; offset <= 2; offset++) {
          const i = 2 * (row + offset) + 1;
          data[i] = Math.min(data[i], 255 - weight * falloff[offset + 2]);
        }
      }
    }
  }
  map.needsUpdate = true;
}
