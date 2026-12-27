import * as THREE from 'three';

// One four-plate die, roughly four metres across. Heights are in millimetres.
const size = 512, mask = size - 1, repeats = 7;
const area = size * size;
const index = (x, y) => (y & mask) * size + (x & mask);

function texture(bytes, name, colorSpace = THREE.NoColorSpace) {
  const map = new THREE.DataTexture(bytes, size, size);
  map.name = name;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeats, repeats);
  map.colorSpace = colorSpace;
  map.generateMipmaps = true;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.magFilter = THREE.LinearFilter;
  map.anisotropy = 4;
  map.needsUpdate = true;
  return map;
}

// Dust settles in broad patches. Wrap both axes of the lattice to keep the
// finish continuous where the last plate meets the first.
function dustField(random) {
  const grid = Float32Array.from({ length: 256 }, random);
  return (x, y) => {
    const sx = x >> 5, sy = y >> 5;
    const next = (sx + 1) & 15, row = sy * 16, below = ((sy + 1) & 15) * 16;
    const u = (x & 31) / 32, v = (y & 31) / 32;
    return (grid[row + sx] * (1 - u) + grid[row + next] * u) * (1 - v)
      + (grid[below + sx] * (1 - u) + grid[below + next] * u) * v;
  };
}

// Paired drag marks from equipment skids. Most scuff the insulating finish,
// a few cut down to conductive metal. Taper and break up the ends.
function scuffs(random) {
  const wear = new Float32Array(area);
  for (let n = 0; n < 160; n++) {
    const x = random() * size, y = random() * size;
    const run = 9 + random() * 55, slope = random() * .52 - .26;
    const force = .3 + random() * .7;
    for (let i = 0; i < run; i++) {
      const u = Math.floor(x + i), v = Math.floor(y + i * slope);
      const strength = force * Math.min(1, i / 7, (run - i) / 10) * (.6 + random() * .4);
      const a = n % 3 ? index(u, v) : index(v, u);
      const b = n % 3 ? index(u, v + 3) : index(v + 3, u);
      wear[a] = Math.max(wear[a], strength);
      wear[b] = Math.max(wear[b], strength * .52);
    }
  }
  return wear;
}

function relief(height) {
  const bytes = new Uint8Array(area * 4);
  // Use physical texel spacing on each axis. DataTexture rows run along +V,
  // which is -Z once the deck is rotated into place. No green inversion.
  const dx = 2 * 28400 / (size * repeats), dy = 2 * 29400 / (size * repeats);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = (height[index(x - 1, y)] - height[index(x + 1, y)]) / dx;
      const ny = (height[index(x, y - 1)] - height[index(x, y + 1)]) / dy;
      const scale = 127.5 / Math.sqrt(1 + nx * nx + ny * ny);
      const i = 4 * index(x, y);
      bytes[i] = Math.round(127.5 + nx * scale);
      bytes[i + 1] = Math.round(127.5 + ny * scale);
      bytes[i + 2] = Math.round(127.5 + scale);
      bytes[i + 3] = 255;
    }
  }
  return texture(bytes, 'Deck · tangent relief');
}

export function createDeckMaterial() {
  let seed = 81;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const dust = dustField(random), wear = scuffs(random);
  const paint = new Uint8Array(area * 4), orm = new Uint8Array(area * 4);
  const height = new Float32Array(area);
  for (let y = 0; y < size; y++) {
    const brush = random() - .5;
    for (let x = 0; x < size; x++) {
      const k = index(x, y), i = 4 * k;
      const u = x & 255, v = y & 255;
      const a = Math.min(u, 255 - u), b = Math.min(v, 255 - v);
      const edge = Math.min(a, b, (a + b - 9) * .707);
      const plate = (x >> 8) + 2 * (y >> 8);
      const soil = dust(x, y), grit = random() - .5;
      const scratch = wear[k];
      let value = 66 + plate * 3 + soil * 20 + grit * 11 + brush * 4 + scratch * 19;
      let rough = .57 + soil * .26 + grit * .08 - scratch * .23;
      let depth = grit * .45 + brush * .2 - scratch * 1.3;
      let occlusion = 1, bare = false;

      if (edge < 2) {
        // The bevel slopes down into the expansion joint from both plates.
        value = 20 + edge * 3;
        occlusion = .31;
        depth = -11;
        rough = .91;
      } else if (edge < 3 || (edge < 11 && grit + .5 < .26 * (11 - edge) / 8) || scratch > .64) {
        bare = true;
        depth = edge < 3 ? -4 : -1.3;
      }

      // The slotted cap sits just below the insulating coat in a deeper well.
      const bolt = (a - 15) ** 2 + (b - 15) ** 2;
      if (bolt < 25) {
        bare = bolt < 13 && a !== 15;
        occlusion = bare ? .91 : .4;
        depth = bare ? -1 : -7;
        value = 31;
        rough = .82;
      } else if (plate === 1 && a >= 28 && a < 70 && b >= 54) {
        const slot = v % 11;
        if (slot <= 5) {
          bare = slot === 5;
          depth = bare ? 1.2 : a < 30 || a > 67 ? -3 : -12;
          occlusion = bare ? 1 : .32;
          value = depth < -6 ? 24 : 43;
          rough = .89;
        }
      }
      if (bare) {
        value = 180 + brush * 19 + grit * 21;
        rough = .36 + soil * .14 + brush * .09 + grit * .06;
      }

      height[k] = depth;
      paint[i] = value;
      paint[i + 1] = value + (bare ? 4 : 8);
      paint[i + 2] = value + (bare ? 8 : 14);
      paint[i + 3] = 255;
      orm[i] = Math.round(255 * occlusion);
      orm[i + 1] = Math.round(255 * rough);
      orm[i + 2] = bare ? 255 : 0;
      orm[i + 3] = 255;
    }
  }

  // Three samples the red, green and blue channels for AO, roughness and
  // metalness respectively. All three share UV0 and one linear GPU texture.
  const packed = texture(orm, 'Deck · occlusion, roughness, metalness');
  return new THREE.MeshStandardMaterial({
    name: 'Lunar service plates',
    map: texture(paint, 'Deck · insulating coat', THREE.SRGBColorSpace),
    normalMap: relief(height),
    aoMap: packed, roughnessMap: packed, metalnessMap: packed,
    roughness: 1, metalness: 1,
  });
}
