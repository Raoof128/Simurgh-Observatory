import * as THREE from 'three';
import { lunarSunDirection as sun } from './lunar-light.js';

// The same low sun lights the habitat and defines a scan line across the mare.
const horizontal = Math.hypot(sun.x, sun.z);
const ux = -sun.x / horizontal, uz = -sun.z / horizontal;
const { clamp, smoothstep } = THREE.MathUtils;

function randomStream() {
  let seed = 72709;
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

// A wrapping lattice serves the relief, powder grain and Earth's weather.
function makeNoise(random) {
  const field = new Float32Array(256 * 256);
  for (let i = 0; i < field.length; i++) field[i] = random() * 2 - 1;
  return (x, y, mask = 255) => {
    const a = Math.floor(x), b = Math.floor(y);
    let u = x - a, v = y - b;
    u *= u * (3 - 2 * u);
    v *= v * (3 - 2 * v);
    const left = a & mask, right = (a + 1) & mask;
    const row = (b & mask) * 256, next = ((b + 1) & mask) * 256;
    return (1 - v) * ((1 - u) * field[row + left] + u * field[row + right]) +
      v * ((1 - u) * field[next + left] + u * field[next + right]);
  };
}

function mapped(data, width, height) {
  const map = new THREE.DataTexture(data, width, height);
  map.magFilter = THREE.LinearFilter;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.generateMipmaps = true;
  map.needsUpdate = true;
  return map;
}

function dustMap(noise) {
  const pixels = new Uint8Array(256 * 256 * 4);
  const heights = new Float32Array(256 * 256);
  for (let i = 0; i < 65536; i++) {
    const x = i & 255, y = i >> 8;
    const bed = noise(x / 32, y / 32, 7), clods = noise(x / 8, y / 8, 31);
    const grit = noise(x / 2, y / 2, 127), powder = noise(x, y);
    heights[i] = .53 * clods + .18 * grit + .115 * powder;
    pixels[4 * i + 2] = clamp(183 + 25 * bed + 31 * clods + 23 * grit + 29 * powder, 0, 255);
  }
  // Store the surface gradient alongside albedo and the light lost inside
  // small pits. Wrapping the differences keeps the tile edges continuous.
  for (let i = 0; i < heights.length; i++) {
    const row = i & 0xff00;
    const l = heights[row | ((i - 1) & 255)], r = heights[row | ((i + 1) & 255)];
    const t = heights[(i - 256) & 65535], b = heights[(i + 256) & 65535];
    pixels[i * 4] = clamp(128 + (l - r) * 108, 0, 255);
    pixels[i * 4 + 1] = clamp(128 + (t - b) * 108, 0, 255);
    pixels[i * 4 + 3] = 255 - clamp((l + r + t + b - 4 * heights[i]) * 49, 0, 115);
  }
  const map = mapped(pixels, 256, 256);
  map.anisotropy = 4;
  return map;
}

const shadowWidth = 128;

function regolith(noise, shadows) {
  return new THREE.ShaderMaterial({
    uniforms: {
      grains: { value: dustMap(noise) }, shadows: { value: shadows },
      sunlight: { value: sun.clone() }, span: { value: shadowWidth },
    },
    vertexShader: /* glsl */ `
      attribute vec3 exposureData;
      varying vec2 site;
      varying vec3 face, light;
      void main() {
        site = position.xz;
        face = normal;
        light = exposureData;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec2 site;
      varying vec3 face, light;
      uniform sampler2D grains, shadows;
      uniform vec3 sunlight;
      uniform float span;
      void main() {
        vec4 sand = texture2D(grains, site / 7.4);
        vec2 mask = texture2D(shadows, site / span + .5).rg;
        // A slope field in metres along X and Z perturbs the geometric
        // normal. Mip filtering naturally suppresses sub-pixel highlights.
        vec2 slope = (sand.rg * 255. - 128.) / 255.;
        vec3 n = normalize(face + vec3(slope.x, 0., slope.y) * face.y);
        float beam = max(0., dot(n, sunlight)) * light.x * mask.r;
        float fill = light.z * mask.g * sand.a;
        vec3 irradiance = vec3(.039,.049,.072) * fill + vec3(1.57,1.49,1.38) * beam;
        gl_FragColor = vec4(irradiance * sand.b * light.y, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
}

// Estimate how much of the sky each vertex can see. Opposing terrain
// samples cancel the slope of a flat hillside. The grid spreads out away
// from the deck, so each difference uses its own distance in metres.
function skyAccess(positions, steps, k, i, j) {
  const side = steps.length;
  const y = positions[3 * k + 1];
  let cover = 0;
  for (let axis = 0; axis < 2; axis++) {
    const stride = axis === 0 ? 1 : side;
    const at = axis === 0 ? i : j;
    let before = -1, after = -1;
    for (let d = 1; d < 28; d *= 3) {
      if (at >= d) before = Math.max(before,
        (positions[3 * (k - d * stride) + 1] - y) / (steps[at] - steps[at - d]));
      if (at + d < side) after = Math.max(after,
        (positions[3 * (k + d * stride) + 1] - y) / (steps[at + d] - steps[at]));
    }
    cover += Math.max(0, before + after);
  }
  return 1 / (1 + .36 * cover);
}

function makeSurface(group, noise, random) {
  // Dense close to the airlock, with longer spans out to the crater wall.
  // Coordinates run away from the sun. Each row carries the highest shadow
  // from the previous vertex, so the entire terrain needs one linear sweep.
  const half = 80, side = 2 * half + 1;
  const steps = new Float32Array(side);
  for (let i = 0; i <= half; i++) {
    const s = i / half;
    steps[half + i] = 46 * s + 73 * s ** 4;
    steps[half - i] = -steps[half + i];
  }
  const craters = [
    [-12, -30, 9], [15, -24, 5.7], [-28, -4, 6.3], [32, 8, 10],
    [6, 33, 11], [-23, 24, 5], [24, -45, 14], [-45, -55, 19],
  ];
  for (let i = 0; i < 54; i++) {
    const angle = random() * Math.PI * 2, r = 19 + 55 * random();
    craters.push([Math.cos(angle) * r, Math.sin(angle) * r, 1.35 + 4 * random() ** 2]);
  }
  const count = side * side;
  const positions = new Float32Array(count * 3);
  const exposure = new Float32Array(count * 3);
  const index = new Uint16Array((side - 1) ** 2 * 6);
  let cursor = 0;
  for (let j = 0; j < side; j++) {
    const v = steps[j];
    const nearby = craters.filter(([x, z, r]) => Math.abs(z * ux - x * uz - v) < r * 2.15);
    let shadow = -Infinity;
    for (let i = 0; i < side; i++) {
      const k = i + side * j, u = steps[i];
      const x = ux * u - uz * v, z = uz * u + ux * v;
      const distance = Math.hypot(x, z);
      const macro = noise(x * .046, z * .046);
      const ridge = Math.abs(noise(x * .12, z * .12));
      const chips = noise(x * .71, z * .71);
      const saddle = .52 + .48 * smoothstep(Math.abs(x) + Math.max(0, z), 12, 68);
      const wall = smoothstep(distance + 12 * macro, 49, 104) * saddle;
      let h = .72 * macro + .53 * ridge + .11 * chips + .05 * noise(x * 2, z * 2);
      h += wall * (15 + 10 * macro - 6 * ridge + 2 * noise(x * .31, z * .31) + chips);
      let ejecta = 0;
      for (let n = 0; n < nearby.length; n++) {
        const crater = nearby[n], radius = crater[2];
        const dx = x - crater[0], dz = z - crater[1];
        const r2 = (dx * dx + dz * dz) / (radius * radius);
        if (r2 > 2.15 ** 2) continue;
        const distance = Math.sqrt(r2);
        const r = distance + .045 * ridge + .02 * chips;
        const rim = Math.exp(-((r - 1) ** 2) * 26);
        const bowl = 1 - smoothstep(r, .29, .99);
        h += radius * (.111 * rim - .265 * bowl);
        ejecta += .43 * rim - .12 * bowl;
        if (r > .85 && radius > 3) {
          // Material falls in broken rays beyond the lip. Sampling the unit
          // direction lets each streak widen with range without a polar seam.
          const span = 9 / (radius * distance);
          const streak = noise(dx * span + crater[0], dz * span + crater[1]);
          const apron = smoothstep(r, .85, 1.11) * (1 - smoothstep(r, 1.1, 2.08));
          const debris = apron * (.28 + .72 * smoothstep(streak, -.22, .74));
          h += .022 * radius * debris * (.77 + .49 * chips);
          ejecta += .24 * debris;
        }
      }
      // The interior floor belongs to the base. Extend its clearance past the
      // four corners so even a triangle straddling an edge stays under it.
      const outside = Math.max(Math.abs(x) - 14, -13 - z, z - 16);
      h = -.115 + smoothstep(outside, 1.65, 6.25) * h;
      positions[3 * k] = x;
      positions[3 * k + 1] = h;
      positions[3 * k + 2] = z;
      if (i) shadow -= (u - steps[i - 1]) * sun.y / horizontal;
      const light = 1 - smoothstep(shadow - h, .005, .19);
      shadow = Math.max(h, shadow);
      exposure[3 * k] = light;
      exposure[3 * k + 1] = clamp(.86 + .16 * macro + .14 * chips + ejecta, .32, 1.51);
      if (i && j) {
        const a = k - side - 1;
        index[cursor++] = a;
        index[cursor++] = k - 1;
        index[cursor++] = k;
        index[cursor++] = a;
        index[cursor++] = k;
        index[cursor++] = k - side;
      }
    }
  }
  const mesh = new THREE.BufferGeometry();
  mesh.setIndex(new THREE.BufferAttribute(index, 1));
  mesh.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  mesh.computeVertexNormals();
  const normal = new THREE.Vector3();
  const stones = [];
  for (let k = 0; k < count; k++) {
    normal.fromBufferAttribute(mesh.attributes.normal, k);
    exposure[3 * k + 2] = skyAccess(positions, steps, k, k % side, Math.floor(k / side));
    const x = positions[3 * k], z = positions[3 * k + 2];
    if (Math.abs(x) < 16 && z > -15 && z < 18) continue;
    // Most larger blocks lie in the bright material displaced around a rim.
    const density = .022 + .056 * smoothstep(exposure[3 * k + 1], .87, 1.31);
    if (x * x + z * z > 58 ** 2 || normal.y < .9 || random() > density) continue;
    const beam = normal.dot(sun);
    stones.push({ x, y: positions[3 * k + 1], z, beam, visibility: exposure[3 * k] });
  }
  mesh.setAttribute('exposureData', new THREE.BufferAttribute(exposure, 3));
  const shadowMap = addBasalt(group, stones, random);
  const ground = new THREE.Mesh(mesh, regolith(noise, shadowMap));
  ground.name = 'Ejecta plain and crater rim';
  group.add(ground);
}

// A local mask follows the actual crater triangles. Long cast shadows and
// short contact occlusion remain separate, even on the dark side of a ridge.
const shadowSize = 768;
function projectRock(mask, x, z, radius, beam) {
  const scale = shadowSize / shadowWidth;
  const cx = (x + shadowWidth * .5) * scale - .5;
  const cy = (z + shadowWidth * .5) * scale - .5;
  const r = radius * scale;
  const reach = .78 * r * horizontal / Math.max(.14, beam);
  const length = .5 * reach + .85 * r, width = .86 * r;
  const extent = Math.ceil(reach + 2 * r + 1);
  const startX = Math.max(0, Math.ceil(cx - extent)), endX = Math.min(shadowSize - 1, cx + extent);
  const startY = Math.max(0, Math.ceil(cy - extent)), endY = Math.min(shadowSize - 1, cy + extent);
  for (let iy = startY; iy <= endY; iy++) {
    for (let ix = startX; ix <= endX; ix++) {
      const dx = ix - cx, dz = iy - cy;
      const along = (ux * dx + uz * dz - .5 * reach) / length;
      const across = (ux * dz - uz * dx) / width;
      const cast = 1 - smoothstep(along * along + across * across, .52, 1.26);
      const contact = 1 - smoothstep((dx * dx + dz * dz) / (r * r), .32, 3.48);
      const at = 2 * (iy * shadowSize + ix);
      mask[at] = Math.min(mask[at], 255 - 248 * cast);
      mask[at + 1] = Math.min(mask[at + 1], 255 - 173 * contact);
    }
  }
}

function addBasalt(group, stones, random) {
  const shape = new THREE.DodecahedronGeometry(1);
  const pos = shape.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const scale = 1 + .19 * Math.sin(17 * x - 2 * y + 5 * z);
    pos.setXYZ(i, x * scale, y * scale, z * scale);
  }
  shape.computeVertexNormals();
  const stone = new THREE.InstancedMesh(shape,
    new THREE.MeshLambertMaterial({ flatShading: true }), stones.length);
  const mask = new Uint8Array(2 * shadowSize * shadowSize).fill(255);
  const transform = new THREE.Object3D();
  const tint = new THREE.Color();
  for (let i = 0; i < stones.length; i++) {
    const { x, y, z, beam, visibility } = stones[i];
    const radius = .055 + .55 * random() ** 4;
    transform.position.set(x, y - .09 * radius, z);
    transform.rotation.set(random(), random() * Math.PI * 2, random());
    transform.scale.set(radius, radius * .73, radius * 1.29);
    transform.updateMatrix();
    stone.setMatrixAt(i, transform.matrix);
    const albedo = (.13 + random() * .32) * (.18 + .82 * visibility * smoothstep(beam, 0, .15));
    stone.setColorAt(i, tint.setRGB(albedo, albedo * .98, albedo * .95));
    projectRock(mask, x, z, radius, beam);
  }
  stone.name = 'Fractured basalt';
  group.add(stone);
  const texture = new THREE.DataTexture(mask, shadowSize, shadowSize, THREE.RGFormat);
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

// Hand-drawn longitude / latitude outlines for the hemisphere facing the base.
// Rasterise once, then use the other channels for dry uplands and cloud cover.
function earthMap(noise) {
  const land = [
    [[-17,15],[-10,29],[-4,35],[11,37],[12,32],[20,33],[32,31],[43,12],[51,12],
      [43,-1],[40,-16],[35,-20],[32,-29],[20,-35],[12,-19],[9,-3],[9,4],[0,5],[-10,5]],
    [[-10,36],[-9,43],[-1,44],[-5,48],[8,54],[14,54],[22,59],[14,55],[5,58],
      [6,63],[21,71],[30,70],[41,66],[64,71],[83,74],[99,75],[118,69],[137,69],
      [164,70],[171,61],[159,60],[143,57],[139,49],[123,38],[120,28],[106,21],
      [107,12],[102,7],[99,14],[92,22],[82,16],[78,8],[73,12],[67,24],[56,26],
      [50,30],[56,23],[51,15],[44,12],[35,28],[35,36],[27,36],[28,41],[21,36],
      [17,43],[13,45],[17,38],[13,39],[8,44],[3,42],[0,38]],
    [[-81,7],[-70,12],[-62,10],[-52,4],[-48,-1],[-35,-6],[-41,-21],[-49,-28],
      [-57,-37],[-66,-54],[-74,-53],[-72,-21],[-80,-6]],
    [[47,-13],[50,-17],[47,-25],[43,-24]],
    [[-6,50],[1,51],[-4,59],[-6,56]],
    [[-52,60],[-60,67],[-74,78],[-43,84],[-16,80],[-25,70]],
    [[-180,-72],[-72,-65],[-56,-74],[5,-70],[37,-69],[78,-67],[180,-70],[180,-90],[-180,-90]],
  ];
  const w = 320, h = 160;
  const mask = new Uint8Array(w * h), pixels = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) {
    const lat = (y + .5) * 180 / h - 90;
    for (const polygon of land) {
      const edges = [];
      let a = polygon.at(-1);
      for (const b of polygon) {
        if ((a[1] > lat) !== (b[1] > lat)) {
          const lon = a[0] + (b[0] - a[0]) * (lat - a[1]) / (b[1] - a[1]);
          edges.push(Math.round((lon + 180) * w / 360));
        }
        a = b;
      }
      edges.sort((a, b) => a - b);
      for (let j = 1; j < edges.length; j += 2) {
        mask.fill(255, y * w + edges[j - 1], y * w + edges[j]);
      }
    }
  }
  for (let i = 0; i < mask.length; i++) {
    const x = i % w, y = Math.floor(i / w);
    const lat = (y + .5) * 180 / h - 90;
    const rough = noise(x * .5, y * .5);
    const a = clamp(Math.round(x + 1.45 * rough), 0, w - 1);
    const b = clamp(Math.round(y + 1.2 * noise(x, y)), 0, h - 1);
    const band = y + 4.6 * noise(x / 24, y / 18) + 1.2 * rough;
    const cloud = noise(x / 15, band / 4) + .52 * noise(x / 7, band / 2) + .33 * rough;
    pixels[i * 4] = mask[a + b * w];
    pixels[i * 4 + 1] = 255 * (1 - smoothstep(Math.abs(Math.abs(lat) - 23) + 3 * rough, 4, 16));
    pixels[i * 4 + 2] = 255 * smoothstep(cloud, .08, .95);
    pixels[i * 4 + 3] = 255 * smoothstep(Math.abs(lat) + rough * 3, 62, 77);
  }
  const map = mapped(pixels, w, h);
  map.wrapT = THREE.ClampToEdgeWrapping;
  return map;
}

const skyVertex = /* glsl */ `
  varying vec3 ray;
  void main() {
    vec2 xy = (position.xy + projectionMatrix[2].xy) /
      vec2(projectionMatrix[0].x, projectionMatrix[1].y);
    ray = vec3(xy, -1.) * mat3(viewMatrix);
    gl_Position = vec4(position.xy, 1., 1.);
  }
`;

const skyFragment = /* glsl */ `
  varying vec3 ray;
  uniform vec3 sunlight;
  uniform sampler2D atlas;
  uniform float drift;

  vec3 stars(vec3 dir, float pixel) {
    // Project onto the dominant cube face to avoid a pole at zenith.
    vec3 a = abs(dir);
    bool side = a.x > a.y && a.x > a.z;
    vec3 f = side ? dir.yzx : (a.y > a.z ? dir.zxy : dir.xyz);
    float seed = side ? 11. : (a.y > a.z ? 17. : 23.);
    vec2 grid = f.xy / abs(f.z) * 83.;
    vec3 p = fract(vec3(floor(grid), sign(f.z) * seed) * vec3(.1031, .1030, .0973));
    p += dot(p, p.yzx + 33.33);
    vec3 h = fract((p.xxy + p.yzz) * p.zyx);
    vec2 delta = fract(grid) - .12 - .76 * h.xy;
    float radius = max(.052, pixel * 68.);
    float energy = smoothstep(.85, 1., h.z) * (.22 + pow(h.z, 88.));
    return mix(vec3(.52,.74,1.), vec3(1.,.85,.64), h.x) * energy *
      exp(-dot(delta, delta) / (radius * radius)) * min(1., .095 / radius);
  }

  vec3 home(vec2 point) {
    float z = sqrt(max(0., 1. - dot(point, point)));
    vec3 n = vec3(point, z);
    // Keep the planet recognisable at phone width. The apparent scale and
    // phase are composed for this fictional site, not ephemeris data.
    vec2 uv = vec2(.554 + atan(n.x, max(.001, n.z)) / 6.283185,
                    .5 + asin(clamp(n.y, -1., 1.)) / 3.141593);
    vec4 surface = texture2D(atlas, uv);
    float clouds = texture2D(atlas, uv + vec2(drift, 0.)).b;
    vec3 ocean = mix(vec3(.008,.065,.195), vec3(.04,.34,.51), surface.r * (1. - surface.r) * 4.);
    vec3 land = mix(vec3(.084,.162,.089), vec3(.53,.33,.147), surface.g);
    vec3 globe = mix(ocean, land, surface.r);
    globe = mix(globe, vec3(.94,.965,1.), max(surface.a, .91 * clouds));
    float angle = dot(n, normalize(vec3(-.87,.4,.27)));
    float day = smoothstep(-.09, .085, angle);
    vec3 color = globe * (.022 + day * (.19 + 1.68 * max(0., angle)));
    float limb = pow(1. - z, 2.);
    return color + vec3(.044,.36,.91) * (.17 + .83 * day) * (.082 + 1.8 * limb);
  }

  void main() {
    vec3 d = normalize(ray);
    float pixel = max(.0002, length(fwidth(d)) * .65);
    vec3 color = vec3(.00035,.00056,.0013) + stars(d, pixel);
    float separation = length(d - sunlight);
    float disk = 1. - smoothstep(.009 - pixel, .009 + pixel, separation);
    color += vec3(1.,.923,.78) * (9. * disk + .000084 / (.00004 + separation * separation));

    vec3 center = normalize(vec3(.263,.309,-.914));
    vec3 right = normalize(cross(center, vec3(0.,1.,0.)));
    vec3 up = cross(right, center);
    vec2 point = vec2(dot(d, right), dot(d, up)) / .08716;
    float r = length(point), aa = pixel / .08716;
    if (dot(d, center) > .96 && r < 1.2) {
      float halo = exp(-46. * max(0., r - 1.));
      color += vec3(.03,.24,.61) * halo * (.55 - .33 * point.x);
      color = mix(color, home(point), 1. - smoothstep(1. - aa, 1. + aa, r));
    }
    gl_FragColor = vec4(color, 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

// The cockpit and the surface get independent resources. Disposing either
// scene cannot invalidate a map still referenced by the other.
export function createLunarSky(scene) {
  const drift = { value: 0 };
  const material = new THREE.ShaderMaterial({
    vertexShader: skyVertex, fragmentShader: skyFragment, depthWrite: false,
    uniforms: { sunlight: { value: sun.clone() }, atlas: { value: earthMap(makeNoise(randomStream())) }, drift },
  });
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  sky.name = 'Earth over the lunar horizon';
  sky.frustumCulled = false;
  sky.renderOrder = 1000;
  scene.add(sky);
  return {
    update(time, reduced) {
      if (!reduced && Number.isFinite(time)) drift.value = .005 * Math.sin(time * .035);
    },
  };
}

export function createLunarTerrain(scene) {
  const group = new THREE.Group();
  group.name = 'Lunar highlands';
  const random = randomStream();
  makeSurface(group, makeNoise(random), random);
  scene.add(group);
  return createLunarSky(scene);
}
