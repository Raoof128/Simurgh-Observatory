import * as THREE from 'three';
import { size, surface } from './near-side.js';

// This is a distant body, so keep a fixed bearing when the pilot walks to the
// rail. The gap above the right receiver is narrowest in the vaulted gallery.
const bearing = THREE.MathUtils.degToRad(13.5);
const elevation = THREE.MathUtils.degToRad(15.25);
export const moonDirection = new THREE.Vector3(Math.sin(bearing), Math.tan(elevation), -Math.cos(bearing)).normalize();
export const moonRadius = Math.tan(THREE.MathUtils.degToRad(2.10));

// The near side is sampled from LRO. Keep one small disc with a filtering
// margin, not a second full planet map. Texture rows start at the south pole.
function lunarRelief() {
  const pairs = atob(surface);
  const height = new Float32Array(size * size);
  const stone = new Uint8Array(size * size);
  const radius = size / 2;
  let cursor = 0;
  for (let y = 0; y < size; y++) {
    const v = (y + .5 - radius) / radius;
    const span = Math.min(radius, Math.ceil(radius * Math.sqrt(1 - v * v)) + 3);
    for (let x = radius - span; x < radius + span; x++) {
      const i = y * size + x;
      stone[i] = pairs.charCodeAt(cursor++);
      // A step is 50 m. Lift the relief about 13 times for a disc that
      // subtends only a few dozen screen pixels at the station.
      height[i] = (pairs.charCodeAt(cursor++) - 128) * .05 * .72;
    }
  }
  return packRelief(stone, height);
}

function packRelief(stone, height) {
  const half = size / 2;
  const bytes = new Uint8ClampedArray(size * size * 4);
  for (let i = 0; i < size * size; i++) {
    bytes[i * 4] = 204 + 1.12 * (stone[i] - 185);
    const x = i % size;
    const dx = height[x ? i - 1 : i] - height[x < size - 1 ? i + 1 : i];
    const dy = (height[i - size] ?? height[i]) - (height[i + size] ?? height[i]);
    bytes[i * 4 + 1] = 128 + 92 * dx;
    bytes[i * 4 + 2] = 128 + 92 * dy;

    // Evaluate sunlight before filtering. At phone scale a pixel can cover
    // both walls of a crater. Their slopes cancel, their illumination doesn't.
    const y = Math.floor(i / size);
    const u = (x + .5) / half - 1, v = (y + .5) / half - 1;
    const z = Math.sqrt(Math.max(0, 1 - u * u - v * v));
    const incidence = -.93 * u - .24 * v - .31 * z;
    if (incidence <= -.095) continue;
    const nx = u + .5 * dx * z, ny = v + .5 * dy * z;
    const sun = -.93 * nx - .24 * ny - .31 * z;
    if (sun <= 0) continue;

    // Look toward the lower-left Sun. Curvature lowers the local horizon
    // by about distance / (2 * radius), letting peaks catch first light.
    let horizon = -.065;
    if (x >= 8 && y >= 2) {
      horizon = Math.max(horizon, (height[i - 3 - size] - height[i]) / 3 - 3 / size,
        (height[i - 8 - 2 * size] - height[i]) / 8 - 8 / size);
    }
    const visible = THREE.MathUtils.smoothstep(incidence - horizon, -.03, .03);
    bytes[i * 4 + 3] = 255 * visible * sun / Math.sqrt(nx * nx + ny * ny + z * z);
  }
  const map = new THREE.DataTexture(new Uint8Array(bytes.buffer), size, size);
  map.name = 'Near side • highlands and basalt plains';
  map.generateMipmaps = true;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.magFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  return map;
}

// Each scene disposes its own texture. Clones share the same Three.js Source
// so the station and the approach need just one relief bake and GPU image.
let firstMap, views = 0;
export function moonRelief() {
  const map = firstMap ? firstMap.clone() : lunarRelief();
  firstMap ??= map;
  views++;
  function release() {
    map.removeEventListener('dispose', release);
    if (--views === 0) firstMap = null;
  }
  map.addEventListener('dispose', release);
  return map;
}

export const moonSurface = /* glsl */ `
  float lamp(vec2 p, float size) {
    return exp(-dot(p,p) / (size * size));
  }
  vec3 moonSurface(vec2 disc, float pixel, vec4 rock, float beacon) {
    float z = sqrt(max(0., 1. - dot(disc, disc)));
    vec3 normal = normalize(vec3(disc + (rock.gb - .502) * .84 * z, z));
    vec3 sunlight = normalize(vec3(-.93, -.24, -.31));
    // Regolith backscatters toward the viewer. From the Moon, Earth lies
    // nearly along the sightline to the station, filling the whole night side.
    float scatter = rock.a / (.18 + rock.a + .8 * z);
    float bounce = .016 + .041 * max(0., dot(normal, vec3(.09, -.13, .987)));
    float grazing = 1. - smoothstep(.0, .26, abs(dot(vec3(disc, z), sunlight)));
    vec3 key = mix(vec3(1.89, 1.80, 1.63), vec3(2.18, 1.80, 1.36), grazing);
    vec3 light = key * scatter + vec3(.41,.66,1.08) * bounce;
    vec3 color = light * rock.r * rock.r;
    vec2 site = disc - vec2(.29, -.32);
    float foot = max(.011, pixel * .75);
    float pad = lamp(site, foot) * beacon + .47 * lamp(site + vec2(.052, .017), foot);
    color += vec3(1.8, .72, .21) * pad + vec3(.06,.38,.57) * lamp(site - vec2(.059, .022), foot);
    return color;
  }
`;

export function moonBeacon(time, reduced = false) {
  return reduced || !Number.isFinite(time) ? 1 : .84 + .16 * Math.cos(1.6 * time);
}

export function createMoonWindow(scene) {
  const beacon = scene.getObjectByName('Orbital sunrise')?.material?.uniforms?.beacon;
  return {
    update(time, reduced) {
      if (beacon) beacon.value = moonBeacon(time, reduced);
    },
  };
}
