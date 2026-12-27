import * as THREE from 'three';

// This is a distant body, so keep a fixed bearing when the pilot walks to the
// rail. The gap above the right receiver is narrowest in the vaulted gallery.
const bearing = THREE.MathUtils.degToRad(14.4);
const elevation = THREE.MathUtils.degToRad(15.55);
const radius = Math.tan(THREE.MathUtils.degToRad(2.65));

// Bake an orthographic map of the near side once. The channels hold albedo
// and the two slopes, so craters retain their relief under mip filtering.
function lunarRelief() {
  // At the station's maximum draw buffer the disc spans about 110 pixels.
  const size = 256;
  const count = size * size;
  const stone = new Float32Array(count);
  const height = new Float32Array(count);
  let seed = 0x65af88;
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const smooth = x => x * x * (3 - 2 * x);
  const mix = (a, b, t) => a + t * (b - a);
  for (let scale = 32; scale >= 1; scale /= 2) {
    const width = size / scale + 1;
    const lattice = new Float32Array(width * width);
    for (let i = 0; i < lattice.length; i++) lattice[i] = random() - .5;
    const weights = new Float32Array(scale);
    for (let i = 0; i < scale; i++) weights[i] = smooth(i / scale);
    for (let y = 0; y < size; y++) {
      const row = Math.floor(y / scale) * width;
      const fy = weights[y % scale];
      for (let x = 0; x < size; x++) {
        const at = row + Math.floor(x / scale);
        const fx = weights[x % scale];
        const top = mix(lattice[at], lattice[at + 1], fx);
        const bottom = mix(lattice[at + width], lattice[at + width + 1], fx);
        const value = mix(top, bottom, fy);
        const i = y * size + x;
        stone[i] += value * .15;
        height[i] += value * (.12 + scale * .036);
      }
    }
  }

  // Broad, overlapping dark basalt plains and a brighter southern highland.
  for (const [u, v, a, b] of [
    [-.47, .19, .28, .48], [-.19, .46, .31, .31], [.25, .34, .18, .20],
    [.48, .15, .22, .20], [.68, -.10, .13, .19], [-.09, -.26, .17, .14],
  ]) {
    const half = size / 2;
    for (let y = 0; y < size; y++) {
      const dy = ((y + .5) / half - 1 - v) / b;
      for (let x = 0; x < size; x++) {
        const i = y * size + x;
        const dx = ((x + .5) / half - 1 - u) / a;
        const coast = 1.4 - dx * dx - dy * dy - stone[i] * 2.25;
        stone[i] -= .31 * smooth(THREE.MathUtils.clamp(coast, 0, 1));
      }
    }
  }

  function impact(cx, cy, r, rays = false) {
    const extent = r * (rays ? 6 : 1.38);
    const x0 = Math.max(0, Math.floor(cx - extent)), x1 = Math.min(size, cx + extent);
    const y0 = Math.max(0, Math.floor(cy - extent)), y1 = Math.min(size, cy + extent);
    for (let y = y0; y < y1; y++) {
      for (let x = x0; x < x1; x++) {
        const i = y * size + x;
        const dx = (x - cx) / r, dy = (y - cy) / r;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 1.38) {
          const rim = Math.max(0, 1 - Math.abs(d - .96) * 3.8);
          const peak = r > 5 ? .12 * Math.max(0, 1 - d * 4) : 0;
          height[i] += r * (.12 * rim + peak - .28 * Math.max(0, 1 - d * d));
          stone[i] += .24 * rim - .10 * Math.max(0, 1 - d);
        }
        if (rays && d > 1 && d < 6) {
          const angle = Math.atan2(dy, dx);
          const streak = Math.cos(13 * angle + Math.sin(angle * 7) * 3);
          stone[i] += .28 * Math.max(0, streak - .77) * (6 - d);
        }
      }
    }
  }
  impact(59, 97, 10, true);
  impact(125, 51, 12, true);
  impact(169, 214, 17);
  for (let i = 0; i < 1200; i++) {
    impact(random() * size, random() * size, 1.05 + 8 * random() ** 14);
  }
  const bytes = new Uint8ClampedArray(count * 4);
  for (let i = 0; i < count; i++) {
    bytes[i * 4] = 204 + 191 * stone[i];
    const x = i % size;
    bytes[i * 4 + 1] = 128 + 92 * (height[x ? i - 1 : i] - height[x < size - 1 ? i + 1 : i]);
    bytes[i * 4 + 2] = 128 + 92 * (height[i - size] ?? height[i]) - 92 * (height[i + size] ?? height[i]);
    bytes[i * 4 + 3] = 255;
  }
  const map = new THREE.DataTexture(new Uint8Array(bytes.buffer), size, size);
  map.name = 'Near side • highlands and basalt plains';
  map.generateMipmaps = true;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.magFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  return map;
}

const vertexShader = /* glsl */ `
  uniform vec3 direction;
  uniform float angularSize;
  varying vec2 disc;
  void main() {
    vec3 east = normalize(cross(direction, vec3(0., 1., 0.)));
    vec3 north = cross(east, direction);
    disc = position.xy * 1.09;
    vec3 ray = direction + angularSize * (east * disc.x + north * disc.y);
    // Match the sky's depth exactly. Room geometry occludes the disc, and
    // neither walking nor the reflection camera introduces false parallax.
    gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * ray, 1.);
    gl_Position.z = gl_Position.w;
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D relief;
  uniform float beacon;
  varying vec2 disc;
  float lamp(vec2 p, float size) {
    return exp(-dot(p,p) / (size * size));
  }
  void main() {
    float r = length(disc);
    float pixel = max(.001, fwidth(r));
    vec3 rock = texture2D(relief, disc * .5 + .5).rgb;
    if (r > 1. + pixel) discard;
    float z = sqrt(max(0., 1. - dot(disc, disc)));
    vec3 normal = normalize(vec3(disc + (rock.gb - .502) * .84 * z, z));
    vec3 sunlight = normalize(vec3(-.93, -.24, -.31));
    float day = max(0., dot(normal, sunlight));
    // Dust scatters light back toward the observer. A blue Earth lights
    // the night side enough to read its craters around the radio beacon.
    float scatter = day / (.32 + day + .52 * z);
    float bounce = .014 + .075 * max(0., dot(normal, vec3(.5, -.55, .66)));
    vec3 light = vec3(1.72, 1.55, 1.31) * scatter + vec3(.46,.64,1.) * bounce;
    vec3 color = light * rock.r * rock.r;
    vec2 site = disc - vec2(.29, -.32);
    float foot = max(.011, pixel * .75);
    float pad = lamp(site, foot) * beacon + .47 * lamp(site + vec2(.052, .017), foot);
    color += vec3(1.8, .72, .21) * pad + vec3(.06,.38,.57) * lamp(site - vec2(.059, .022), foot);
    gl_FragColor = vec4(color, 1. - smoothstep(1. - pixel, 1. + pixel, r));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function createMoonWindow(scene) {
  // Both station editions have a small crescent baked into their sky shader.
  // Keep the sky's stars and atmosphere and leave the separate flight sky alone.
  const sky = scene.getObjectByName('Orbital sunrise')?.material;
  if (sky?.isShaderMaterial) {
    const original = sky.fragmentShader;
    const source = original.replace(/(vec3 crescent\(vec3 sky,[^()]*\)\s*\{)[^{}]*\}/, '$1 return sky; }');
    if (source !== original) {
      sky.fragmentShader = source;
      sky.needsUpdate = true;
    }
  }

  const group = new THREE.Group();
  group.name = 'Lunar crossing • near side';
  const direction = new THREE.Vector3(Math.sin(bearing), Math.tan(elevation), -Math.cos(bearing)).normalize();
  const beacon = { value: 1 };
  const material = new THREE.ShaderMaterial({
    vertexShader, fragmentShader, transparent: true, depthWrite: false,
    uniforms: { direction: { value: direction }, angularSize: { value: radius },
      relief: { value: lunarRelief() }, beacon },
  });
  const disc = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  disc.name = 'Moon • Vesper landing lights';
  disc.frustumCulled = false;
  // Blend the limb over opaque space, before the station's translucent glass.
  disc.renderOrder = -1000;
  group.add(disc);
  scene.add(group);
  return {
    update(time, reduced) {
      beacon.value = reduced || !Number.isFinite(time) ? 1 : .84 + .16 * Math.cos(1.6 * time);
    },
  };
}
