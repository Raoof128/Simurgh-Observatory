import * as THREE from 'three';
import { lunarSunDirection } from './lunar-light.js';

// One four-plate die, roughly four metres across. Heights are in millimetres.
const size = 512, mask = size - 1, repeats = 7;
const area = size * size;
const ventLip = 1.2; // Highest point on the die, in millimetres.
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
  function layer(x, y) {
    const sx = x >> 5, sy = y >> 5;
    const next = (sx + 1) & 15, row = sy * 16, below = ((sy + 1) & 15) * 16;
    const u = (x & 31) / 32, v = (y & 31) / 32;
    return (grid[row + sx] * (1 - u) + grid[row + next] * u) * (1 - v)
      + (grid[below + sx] * (1 - u) + grid[below + next] * u) * v;
  }
  // Finer grains collect in the hollows of the broad, patchy deposits.
  return (x, y) => .67 * layer(x, y) + .23 * layer((x * 4) & mask, (y * 4) & mask)
    + .1 * layer((y * 16) & mask, (x * 16) & mask);
}

// Paired drag marks from equipment skids. Most scuff the insulating finish,
// a few cut down to conductive metal. Taper and break up the ends.
function scuffs(random) {
  const wear = new Float32Array(area);
  for (let n = 0; n < 96; n++) {
    const x = random() * size, y = random() * size;
    const run = 8 + random() ** 2 * 83, slope = random() * .68 - .34;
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

function relief(height, orm) {
  const bytes = new Uint8Array(area * 4);
  // Use physical texel spacing on each axis. DataTexture rows run along +V,
  // which is -Z once the deck is rotated into place. No green inversion.
  const dx = 28400 / (size * repeats), dy = 29400 / (size * repeats);
  // Sub-centimetre reveals are smaller than a shadow texel. Trace the lip
  // toward the Sun in plate space and keep its sheltered side in the AO.
  const sun = lunarSunDirection;
  const step = 1 / Math.max(Math.abs(sun.x / dx), Math.abs(sun.z / dy));
  const horizon = [];
  for (let n = 1; n <= 7; n++) {
    const distance = n * step;
    horizon.push({
      x: Math.round(distance * sun.x / dx),
      y: Math.round(-distance * sun.z / dy),
      rise: distance * sun.y,
    });
  }
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = (height[index(x - 1, y)] - height[index(x + 1, y)]) / (2 * dx);
      const ny = (height[index(x, y - 1)] - height[index(x, y + 1)]) / (2 * dy);
      const scale = 127.5 / Math.sqrt(1 + nx * nx + ny * ny);
      const k = index(x, y), i = 4 * k;
      const floor = height[k];
      // Deep expansion joints already have a uniform dark floor at the wrap.
      if (floor < -.5 && floor > -10) {
        let cover = 0;
        for (const ray of horizon) {
          // Once the ray clears even the vent lips, no later sample can block it.
          if (floor + ray.rise >= ventLip) break;
          cover = Math.max(cover, height[index(x + ray.x, y + ray.y)] - floor - ray.rise);
        }
        orm[i] = Math.round(orm[i] * (1 - .34 * THREE.MathUtils.smoothstep(cover, 0, 5)));
      }
      bytes[i] = Math.round(127.5 + nx * scale);
      bytes[i + 1] = Math.round(127.5 + ny * scale);
      bytes[i + 2] = Math.round(127.5 + scale);
      bytes[i + 3] = 255;
    }
  }
  return texture(bytes, 'Deck · tangent relief');
}

// Four compatible field panels. The removable utility panel has a second
// rolling direction and a slightly cleaner coat than the original sheets.
const enamel = [52, 62, 49, 55];

export function createDeckMaterial() {
  let seed = 81;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const dust = dustField(random), wear = scuffs(random);
  const paint = new Uint8Array(area * 4), orm = new Uint8Array(area * 4);
  const height = new Float32Array(area);
  const grain = Float32Array.from({ length: size }, () => random() - .5);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const k = index(x, y), i = 4 * k;
      const u = x & 255, v = y & 255;
      const a = Math.min(u, 255 - u), b = Math.min(v, 255 - v);
      const edge = Math.min(a, b);
      const plate = (x >> 8) + 2 * (y >> 8);
      const soil = dust(x, y), grit = random() - .5;
      const scratch = wear[k];
      const crosswise = plate === 1 || plate === 2;
      const brush = grain[crosswise ? x : y];
      let value = enamel[plate] + soil * 25 + grit * 12 + brush * 8 + scratch * 29;
      let rough = .59 + soil * .17 + brush * .06 - scratch * .12;
      let depth = grit * .41 + brush * .26 - scratch * .92;
      let occlusion = 1, bare = false, latch = false;

      // A shallow swage stops short of the mounting flange. Fine powder
      // accumulates behind the rolled lip, broken up by equipment tracks.
      const shoulder = 1 - THREE.MathUtils.smoothstep(edge, 4, 32);
      value -= shoulder * (30 - soil * 22);
      depth -= shoulder * 2.3;
      occlusion -= shoulder * .15;
      rough += shoulder * .08;

      // The broad bonded tread has staggered, rounded punches. Keep their
      // relief shallow so the real lane lights can cross it at any angle.
      const along = crosswise ? v : u, across = crosswise ? u : v;
      const grip = Math.min(across - 29, 226 - across, along - 37, 218 - along);
      if (plate !== 1 && grip >= 0) {
        const row = Math.floor((along - 37) / 14);
        const end = Math.abs((across - 29 + (row % 2) * 14) % 28 - 13.5);
        const dy = (along - 37) % 14 - 6.5;
        const tip = Math.max(0, end - 6);
        const punch = 1 - THREE.MathUtils.smoothstep(tip * tip + dy * dy, 1, 16);
        const bond = THREE.MathUtils.smoothstep(grip, 0, 4);
        depth += bond * (.28 + punch * .55);
        value -= bond * (10 - punch * (7 + soil * 5));
        rough += bond * (.045 - punch * .075);
      }

      const bolt = (a - 15) ** 2 + (b - 15) ** 2;
      if (edge < 2) {
        // Both sides of a seam bottom out at the same depth, including
        // where the last row wraps around to the first.
        value = 19;
        occlusion = .28;
        depth = -11;
        rough = .94;
      } else if (edge === 2) {
        bare = true;
        depth = -3.7;
        occlusion = 1;
      } else if (edge < 8) {
        // The exposed fold takes the first impact when a skid crosses it.
        depth = -.7 + grit * .4;
        bare = scratch > .48 || grit + soil > .76 + edge * .032;
        value += 14;
        occlusion = 1;
      } else if (bolt < 42) {
        // Quarter-turn captive screws with a dark recess under the head.
        bare = bolt < 18 && (crosswise ? b : a) !== 15;
        occlusion = bare ? .94 : .34;
        depth = bare ? -1 : -7;
        value = 26;
        rough = .87;
      } else if (plate === 1 && u >= 22 && u < 68 && v >= 55 && v <= 115) {
        // A short bank of rounded slots clears the hinge side of the lid.
        const slot = v % 11;
        const dx = Math.max(0, Math.abs(u - 44.5) - 19);
        if (dx * dx + (slot - 2.5) ** 2 < 10) {
          bare = slot === 5;
          depth = bare ? ventLip : -12;
          occlusion = bare ? 1 : .31;
          value = 19;
          rough = .92;
        }
      } else if (plate === 1 && u >= 81 && u <= 219 && v >= 42 && v <= 200) {
        // Drop a replaceable cover onto a gasket. The inner stamping has
        // round tool radii, a pair of short hinges and one glove-sized pull.
        const dx = Math.max(0, Math.abs(u - 150) - 60);
        const dy = Math.max(0, Math.abs(v - 121) - 70);
        const seat = 9 - Math.hypot(dx, dy);
        if (seat >= 0) {
          const gap = seat < 3;
          depth = gap ? -9 : -.8 - Math.max(0, 6 - seat) * 1.4 + grit * .3;
          value = gap ? 18 : 60 + soil * 18 + grain[y] * 8 + grit * 9 + scratch * 21;
          occlusion = gap ? .31 : 1;
          rough = gap ? .93 : .55 + soil * .17;
          if (u < 92 && Math.abs(Math.abs(v - 121) - 44) < 12) {
            bare = u === 86 || u === 87;
            depth = bare ? .8 : -1;
            value = 43 + grit * 9;
            occlusion = 1;
          }
          const lip = Math.max(0, Math.abs(v - 121) - 14);
          const well = (u - 187) ** 2 + lip * lip;
          if (well < 169) {
            const bar = u >= 188 && u <= 193 && Math.abs(v - 121) <= 21;
            latch = bar && Math.abs(v - 121) < 12 && grit + soil > .11;
            bare = bar && !latch;
            depth = bar ? -.7 : well > 120 ? -4 : -9;
            occlusion = bar ? .98 : .31;
            value = 19;
            rough = bar ? .55 : .92;
          }
        }
      } else if (scratch > .72) {
        bare = true;
        depth = Math.min(depth, -1.2);
      }
      if (bare) {
        value = 165 + brush * 22 + grit * 24;
        rough = .34 + soil * .14 + brush * .08 + grit * .06;
      }

      // Mineral powder dulls the coating. Keep open seams dark and clear
      // freshly exposed aluminium. One chipped red grip identifies the pull.
      const powder = bare || depth < -4 ? 0
        : THREE.MathUtils.smoothstep(soil, .29, .82) * (1 - scratch);
      value += (14 + 12 * shoulder) * powder;
      rough += .065 * powder;
      height[k] = depth;
      paint[i] = latch ? 188 + grit * 20 : value;
      paint[i + 1] = latch ? 68 + grit * 12 : value + (bare ? 4 : 3 - powder);
      paint[i + 2] = latch ? 40 + grit * 8 : value + (bare ? 5 : 4 - powder * 5);
      paint[i + 3] = 255;
      orm[i] = Math.round(255 * occlusion);
      orm[i + 1] = Math.round(255 * THREE.MathUtils.clamp(rough, 0, 1));
      orm[i + 2] = bare ? 255 : 0;
    }
  }

  // Three samples the red, green and blue channels for AO, roughness and
  // metalness respectively. Alpha starts clear. The contact bake fills it
  // at the untiled scale before this linear texture is uploaded.
  const packed = texture(orm, 'Deck · occlusion, roughness, metalness');
  return new THREE.MeshStandardMaterial({
    name: 'Lunar service plates',
    map: texture(paint, 'Deck · insulating coat', THREE.SRGBColorSpace),
    normalMap: relief(height, orm),
    aoMap: packed, roughnessMap: packed, metalnessMap: packed,
    roughness: 1, metalness: 1,
  });
}
