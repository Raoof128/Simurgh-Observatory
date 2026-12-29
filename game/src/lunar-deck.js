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

// One survey mark at the meeting of four plates. Two square straps cross
// at 45 degrees. Each breaks under the other on alternate sides of the star.
function inlay(u, v) {
  const a = Math.abs(u), b = Math.abs(v);
  const square = Math.abs(Math.max(a, b) - 43);
  const diamond = Math.abs((a + b) * Math.SQRT1_2 - 43);
  const over = (a > b) === (u * v > 0);
  return over ? square < 1.25 || (diamond < 1.25 && square > 3)
    : diamond < 1.25 || (square < 1.25 && diamond > 3);
}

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
      const edge = Math.min(a, b, (a + b - 9) * .707);
      const plate = (x >> 8) + 2 * (y >> 8);
      const soil = dust(x, y), grit = random() - .5;
      const scratch = wear[k];
      // Adjacent sheets have perpendicular rolling directions. Foot traffic
      // is applied in deck space after the service lights are installed.
      const crosswise = plate === 1 || plate === 2;
      let brush = grain[crosswise ? x : y];
      let value = 39 + plate * 2 + soil * 19 + grit * 8 + brush * 6 + scratch * 19;
      let rough = .54 + soil * .22 + brush * .07 - scratch * .17;
      let depth = grit * .34 + brush * .44 - scratch * 1.3;
      let occlusion = 1, bare = false, brass = false;

      // A folded edge surrounds a shallow, clipped-corner tread. Bake the
      // reveal into the same height field as the grain so it catches the Sun.
      const inset = Math.min(a - 12, b - 12, (a + b - 46) * Math.SQRT1_2);
      if (inset < 0) {
        value -= 11;
        rough -= .08;
      } else if (inset < 2) {
        value = 20;
        depth = -5;
        occlusion = .61;
      } else {
        depth -= 1.8;
        // The press leaves a shallow runout inside the fold. Dust stays in
        // this low shoulder while boots polish the open centre of each sheet.
        if (inset < 24) {
          const trough = ((24 - inset) / 22) ** 2;
          depth -= trough * 1.7;
          value -= trough * (23 - soil * 14);
          rough += trough * .12;
          occlusion -= trough * .18;
        }
      }

      const cx = x - 255.5, cy = y - 255.5;
      const radiusSq = cx * cx + cy * cy;
      if (edge < 2) {
        // The bevel slopes down into the expansion joint from both plates.
        value = 20 + edge * 3;
        occlusion = .31;
        depth = -11;
        rough = .91;
      } else if (edge < 3) {
        bare = true;
        depth = -4;
      } else if (radiusSq > 28 * 28 && radiusSq < 68 * 68) {
        // Turn the four quadrants together, leaving the expansion joints open.
        // Circular tool marks follow the lapis seat across the rolled sheets.
        const radius = Math.sqrt(radiusSq);
        brush = grain[Math.floor(radius)];
        const bevel = Math.max(0, Math.abs(radius - 48) - 16);
        depth = -4.8 + bevel * .95 + brush * .42;
        value = 28 + soil * 7 + brush * 8 + grit * 4;
        rough = .39 + soil * .13 + brush * .07;
        occlusion = 1;
        if (bevel > .5 && bevel < 3.5) {
          bare = true;
        } else if (inlay(cx, cy)) {
          bare = brass = true;
          depth = -3.6;
        }
      } else if ((edge < 11 && grit + .5 < .26 * (11 - edge) / 8) || scratch > .64) {
        bare = true;
        depth = -1.3;
      } else if (radiusSq > 84 * 84 && inset >= -5 && inset < -3.5 && a + b < 84) {
        bare = brass = true;
        depth = -.45;
        occlusion = 1;
      }

      // The slotted cap sits just below the insulating coat in a deeper well.
      const bolt = (a - 15) ** 2 + (b - 15) ** 2;
      if (bolt < 49) {
        const collar = bolt >= 30 && bolt < 42;
        brass = collar;
        bare = collar || (bolt < 16 && (crosswise ? b : a) !== 15);
        occlusion = bare ? .91 : .36;
        depth = collar ? .6 : bare ? -1 : -7;
        value = 31;
        rough = .82;
      } else if (plate === 1 && a >= 77 && v >= 45 && v <= 202) {
        // A removable cover fits between the two banks of louvres. The
        // milled corners are exposed, but the long edges retain their coat.
        const side = a - 77, end = Math.min(v - 45, 202 - v);
        const cut = (side + end - 17) * Math.SQRT1_2;
        const seat = Math.min(side, end, cut);
        if (seat >= 0) {
          brush = grain[y];
          bare = seat >= 3 && seat < 7 && seat === cut;
          depth = seat < 3 ? -9 : -1 - Math.max(0, 7 - seat) * 1.35 + brush * .36;
          occlusion = seat < 3 ? .32 : 1;
          value = seat < 3 ? 17 : 31 + soil * 12 + brush * 8 + grit * 6 + scratch * 16;
          rough = seat < 3 ? .9 : .47 + soil * .17 + brush * .07;

          // Fold the U-shaped bail flush into a finger well. Only the two
          // pivot blocks are brass, keeping the lift distinct from a waypoint.
          const dx = 127.5 - a, dy = v - 88;
          if (dx < 34 && Math.abs(dy) <= 17 && dx + Math.abs(dy) < 44) {
            const bar = Math.min(26 - dx, 10 + dy, (31 + dy - dx) * Math.SQRT1_2);
            brass = Math.abs(dx - 23) < 5 && Math.abs(dy - 10) <= 3;
            bare = brass || (dy <= 10 && bar >= 0 && bar < 5);
            depth = brass ? -.6 : bare ? -1.5 : -9;
            occlusion = bare ? .95 : .3;
            value = 16;
            rough = .91;
          }
        }
      } else if (plate === 1 && a >= 28 && a < 70 && v >= 54 && v <= 192) {
        // End on a complete louvre just short of the survey seat.
        const slot = v % 11;
        if (slot <= 5) {
          brass = false;
          bare = slot === 5;
          depth = bare ? ventLip : a < 30 || a > 67 ? -3 : -12;
          occlusion = bare ? 1 : .32;
          value = depth < -6 ? 24 : 43;
          rough = .89;
        }
      }
      if (bare) {
        value = (brass ? 221 : 176) + brush * 19 + grit * 21;
        rough = (brass ? .25 : .32) + soil * .14 + brush * .09 + grit * .06;
      }

      height[k] = depth;
      paint[i] = value;
      paint[i + 1] = value + (brass ? -54 : bare ? 4 : 15);
      paint[i + 2] = value + (brass ? -126 : bare ? 8 : 31);
      paint[i + 3] = 255;
      orm[i] = Math.round(255 * occlusion);
      orm[i + 1] = Math.round(255 * rough);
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
