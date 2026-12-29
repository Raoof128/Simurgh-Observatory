import * as THREE from 'three';
import { hadley, littrow } from './lunar-relief.js';
import { brokenBasalt } from './lunar-basalt.js';
import { width as globeWidth, height as globeHeight, terrain as homeGrid } from './home-grid.js';
import { lunarSunDirection as sun, earthBearing, earthRadius } from './lunar-light.js';

// The same low sun lights the habitat and defines a scan line across the mare.
const horizontal = Math.hypot(sun.x, sun.z);
const ux = -sun.x / horizontal, uz = -sun.z / horizontal;
const { clamp, smoothstep } = THREE.MathUtils;

function randomStream(seed = 72709) {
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

function dustBed(noise, heights, pixels) {
  for (let i = 0; i < 65536; i++) {
    const x = i & 255, y = i >> 8;
    const bed = noise(x / 32, y / 32, 7);
    // Integer shears close over the tile. Fold coherent patches of debris
    // into narrow rough faces, with a wandering contact between flows.
    const chips = noise((x + y) / 16 + bed, (2 * y - x) / 16 - bed, 15);
    const seam = .39 - Math.abs(chips);
    const grit = noise((x - y) / 2, y / 2, 127), powder = noise(x, y);
    heights[i] = .49 * seam + .19 * chips + .145 * grit + .084 * powder;
    pixels[4 * i + 2] = clamp(180 + 23 * bed + 45 * seam + 17 * chips + 16 * grit + 16 * powder, 0, 255);
  }

  // 7.4 m per tile. Work in texels for both radius and height so the
  // gradient has the right scale. Use a stream independent of rock scatter.
  const next = randomStream(0x198611);
  for (let j = 0; j < 94; j++) {
    const x = 256 * next(), y = 256 * next();
    const radius = 2.4 + 10 * next() ** 5;
    const freshness = next(), fresh = freshness * freshness;
    const depth = 2 * radius * (.035 + .104 * fresh);
    const extent = radius * (fresh > .46 && radius > 5 ? 2.37 : 1.4);
    for (let v = Math.floor(y - extent); v <= y + extent; v++) {
      for (let u = Math.floor(x - extent); u <= x + extent; u++) {
        const i = (u & 255) | ((v & 255) << 8);
        const dx = (u - x) / radius, dy = (v - y) / radius;
        const r = Math.sqrt(dx * dx + dy * dy);
        if (r > extent / radius) continue;
        const d = r + .15 * heights[i] / radius;
        const bowl = Math.max(0, 1 - d * d);
        const lip = Math.max(0, 1 - (d - 1) * (d - 1) * 8);
        const rim = lip * lip * (.07 + .15 * fresh);
        let spray = 0;
        if (extent > 2 * radius && r > 1) {
          // Sampling unit direction keeps the streaks radial and seam free.
          const ray = noise(x + 6 * dx / r, y + 6 * dy / r);
          spray = Math.max(0, ray - .09) * Math.min(1, (r - 1) * 5) * (2.37 - r);
        }
        heights[i] += depth * (rim - (.93 - .15 * fresh) * bowl + .08 * spray);
        const at = i * 4 + 2;
        const change = (32 + 124 * fresh) * rim + 66 * fresh * spray - 21 * bowl;
        pixels[at] = Math.max(0, Math.min(255, pixels[at] + change));
      }
    }
  }
}

function dustMap(noise) {
  const pixels = new Uint8Array(256 * 256 * 4);
  const heights = new Float32Array(256 * 256);
  dustBed(noise, heights, pixels);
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
      varying vec3 site;
      varying vec3 face, light;
      varying vec2 fault;
      void main() {
        site = position;
        fault = vec2(.71, .68) * sin(mat2(.10, .32, .33, -.09) * site.xz);
        face = normal;
        light = exposureData;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 site;
      varying vec3 face, light;
      varying vec2 fault;
      uniform sampler2D grains, shadows;
      uniform vec3 sunlight;
      uniform float span;
      void main() {
        vec4 sand = texture2D(grains, (site.xz + fault) / 7.4);
        vec2 mask = texture2D(shadows, site.xz / span + .5).rg;
        // The two planes share a dip and meet across the sloping blocks.
        // Weight the cuts by the rock normal so a cliff viewed edge-on can
        // never stretch one column of texels across an entire hillside.
        // A face derivative would outline each diagonal on steep ridges.
        // Use the continuous survey normal and get sharpness from the beds.
        float cliff = smoothstep(.036, .4, 1. - face.y);
        vec3 n = normalize(face);
        vec3 bedding = vec3(-.14, 1.48, .19);
        float dip = dot(site, bedding) + fault.y * 1.6 + fault.x * .54;
        vec4 west = texture2D(grains, vec2(site.z + fault.x, dip + .31 * site.z) / 19.);
        vec4 north = texture2D(grains, vec2(site.x - fault.x, dip - .18 * site.x) / 17.);
        vec2 planes = n.xz * n.xz + .018;
        float blend = planes.x / (planes.x + planes.y);
        vec4 shale = mix(north, west, blend);
        vec2 slope = sand.rg - 128. / 255.;
        vec3 crags = vec3((north.r - .5) * (1. - blend), 0., (west.r - .5) * blend);
        n = normalize(n + vec3(slope.x, 0., slope.y) * face.y +
          (.4 + 1.13 * cliff) * (crags + (shale.g - .5) * bedding));
        float beam = max(0., dot(n, sunlight)) * light.x * mask.r;
        float fill = light.z * mask.g * sand.a * (.65 + .35 * n.y);
        float vein = shale.b - .72;
        // Follow the darker cross-cut on exposed slopes. Fine dust on the
        // plain stays neutral under the same low sun.
        vein += (.32 * cliff) * (west.b + north.b - shale.b - .72);
        float bed = smoothstep(.35, .81, light.y + vein);
        vec3 pigment = mix(vec3(.53,.58,.64), vec3(1.02,.98,.91), bed);
        float cut = min(0., vein + .025);
        float albedo = max(.09, sand.b + .48 * vein + cliff * (1.65 * vein + 2.47 * cut)) * light.y;
        vec3 irradiance = vec3(.032,.044,.067) * fill + vec3(.93,.86,.78) * beam;
        gl_FragColor = vec4(irradiance * albedo * mix(vec3(1.), pigment, cliff), 1.);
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

// Fold the surveyed shoulders around the pad. The two low passes frame
// the Sun and Earth from the landing circle and the three console stops.
function highlands(noise, x, z, distance, macro, ridge, chips) {
  const east = x / distance, north = -z / distance;
  const block = noise(4.2 * east - 17, 4.2 * north + 8);
  const slip = noise(east * 15 + macro * .4, north * 15 - 8);
  const toe = distance + 5 * macro + 3 * block;
  const wall = smoothstep(toe, 43, 82);
  const summit = 81 - 4 * block + 3 * macro;
  const cross = 20 + 19.6 * east + .5 * slip;
  const along = 20 + (summit - distance) * .39;
  const front = littrow(cross, along);
  const back = hadley(cross + 4, along + 2.8 * block);
  const side = littrow(20 - north * 23, 17 + (distance - 76) * .46 + 1.8 * slip);
  const facing = back + (front - back) * smoothstep(north, -.55, .55);
  const relief = facing + (side - facing) * smoothstep(Math.abs(east), .61, .97);
  // A slipped apron ends in a shelf, then a steeper second cut. Keep the
  // fine scree on the lower slopes, away from the distant silhouette.
  const bench = smoothstep(toe + 4 * slip, 47, 61) - smoothstep(toe, 61, 77);
  const crest = wall * (1 - .68 * smoothstep(distance, summit + 4, summit + 31));
  const spur = 1 - Math.abs(slip);
  const body = 4.5 + 19 * relief + 5.1 * block + 4.8 * spur + 2.1 * macro - 1.74 * ridge;
  let height = crest * body + bench * (1 + 3 * spur + macro);
  height += wall * (.9 * chips - 1.48 * ridge) * (1 - smoothstep(distance, 57, 87));
  if (distance > 96) {
    // A second massif rises beyond the near scarp. Its ridgeline follows
    // the long fault rather than the leading edge of the foreground bench.
    const fold = noise(6.8 * east + 3.8, 6.8 * north);
    const rise = smoothstep(distance + 8 * fold, 96, 149);
    const reverse = hadley(24 - 14 * east + 5 * north, 21 - north * 12 + fold * 4);
    const high = 24 + 28 * reverse + 10 * fold + 4 * macro - 5 * ridge;
    height += rise * high * (1 - .87 * smoothstep(distance, 153, 187));
  }
  const sunPass = smoothstep(-ux * east + uz * north, .93, .998);
  const earthPass = smoothstep(north, .46, .68) * (1 - smoothstep(Math.abs(east - .55), .11, .31));
  const limit = distance * sun.y / horizontal * (.61 + .13 * smoothstep(distance, 85, 140));
  const pass = Math.max(sunPass, earthPass);
  return height - pass * Math.max(0, height - limit + 1.8 * ridge + 1.25 * block);
}

function makeSurface(group, noise, random) {
  // Dense close to the airlock, with longer spans out to the crater wall.
  // Coordinates run away from the sun. Each row carries the highest shadow
  // from the previous vertex, so the entire terrain needs one linear sweep.
  const half = 80, side = 2 * half + 1;
  const steps = new Float32Array(side);
  for (let i = 0; i <= half; i++) {
    const s = i / half;
    steps[half + i] = 46 * s + 73 * s ** 4 + 54 * Math.max(0, (s - .85) / .15) ** 2;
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
    let shadow = -Infinity, caster = steps[0];
    for (let i = 0; i < side; i++) {
      const k = i + side * j, u = steps[i];
      const x = ux * u - uz * v, z = uz * u + ux * v;
      const distance = Math.hypot(x, z);
      const macro = noise(x * .046, z * .046);
      const ridge = Math.abs(noise(x * .12, z * .12));
      const chips = noise(x * .71, z * .71);
      let h = .72 * macro + .53 * ridge + .11 * chips;
      if (distance <= 62) h += .05 * noise(x * 2, z * 2);
      if (distance > 34) h += highlands(noise, x, z, distance, macro, ridge, chips);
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
        ejecta += .73 * rim - .18 * bowl;
        if (r > .85 && radius > 3) {
          // Material falls in broken rays beyond the lip. Sampling the unit
          // direction lets each streak widen with range without a polar seam.
          const span = 9 / (radius * distance);
          const streak = noise(dx * span + crater[0], dz * span + crater[1]);
          const apron = smoothstep(r, .85, 1.11) * (1 - smoothstep(r, 1.1, 2.08));
          const debris = apron * (.15 + .85 * smoothstep(streak, .04, .66));
          h += .022 * radius * debris * (.77 + .49 * chips);
          ejecta += .49 * debris;
        }
      }
      // The interior floor belongs to the base. Extend its clearance past the
      // four corners so even a triangle straddling an edge stays under it.
      const outside = Math.max(Math.abs(x) - 14, -13 - z, z - 16);
      h = -.115 + smoothstep(outside, 1.65, 6.25) * h;
      // Cut a shallow pad into the uphill side of the last east vault.
      // Its bay lamps start at 1.08 m and its piers reach below -3 m.
      if (z < -31 && x > 16 && x < 32) {
        const apron = smoothstep(Math.hypot(x - 24, z + 39.2), 4.9, 7.7);
        const grade = .31 + .09 * ridge + .045 * chips;
        h -= (1 - apron) * Math.max(0, h - grade);
      }
      positions[3 * k] = x;
      positions[3 * k + 1] = h;
      positions[3 * k + 2] = z;
      if (i) shadow -= (u - steps[i - 1]) * sun.y / horizontal;
      // Match the apparent solar radius in the sky. A nearby lip cuts a
      // sharp shadow across its ejecta while a distant ridge has a soft edge.
      const penumbra = .009 * (u - caster);
      const light = 1 - smoothstep(shadow - h, -.005 - penumbra, .035 + penumbra);
      if (h > shadow) {
        shadow = h;
        caster = u;
      }
      exposure[3 * k] = light;
      // Two buried flows dip with the shader's bedding plane. Fold both
      // contacts along the same faults that displace the crest.
      let outcrop = -.02 * smoothstep(h, 3, 17) - .17 * smoothstep(distance, 92, 137);
      if (distance > 58 && h > 3) {
        const bed = h - .065 * x + .086 * z - 1.1 * macro - .28 * chips;
        const lower = smoothstep(bed, 5, 7) - smoothstep(bed, 9.6, 11);
        const upper = smoothstep(bed, 13, 14.5) - smoothstep(bed, 17.4, 19);
        outcrop -= smoothstep(distance, 58, 66) * (.19 * lower + .29 * upper);
      }
      exposure[3 * k + 1] = clamp(.55 + .17 * macro + .15 * chips + .67 * ejecta + outcrop, .175, 1.42);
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
  const stones = [];
  for (let k = 0; k < count; k++) {
    exposure[3 * k + 2] = skyAccess(positions, steps, k, k % side, Math.floor(k / side));
    const x = positions[3 * k], z = positions[3 * k + 2];
    if (Math.abs(x) < 16 && z > -15 && z < 18) continue;
    // Most larger blocks lie in the bright material displaced around a rim.
    const density = .018 + .063 * smoothstep(exposure[3 * k + 1], .69, 1.18);
    if (x * x + z * z > 58 ** 2 || mesh.attributes.normal.getY(k) < .9 || random() > density) continue;
    stones.push(k);
  }
  mesh.setAttribute('exposureData', new THREE.BufferAttribute(exposure, 3));
  const shadowMap = addBasalt(group, mesh.attributes, stones, random);
  const ground = new THREE.Mesh(mesh, regolith(noise, shadowMap));
  ground.name = 'Ejecta plain and crater rim';
  group.add(ground);
}

// A local mask follows the actual crater triangles. Long cast shadows and
// short contact occlusion remain separate, even on the dark side of a ridge.
const shadowSize = 768;
const buriedFraction = .09;
function projectRock(mask, vertices, matrix, normal, beam, radius) {
  const scale = shadowSize / shadowWidth;
  const m = matrix.elements;
  const cx = (m[12] + shadowWidth * .5) * scale - .5;
  const cy = (m[14] + shadowWidth * .5) * scale - .5;
  const r = radius * scale;
  // Project the actual cut faces onto the local slope. Four pairs of
  // support lines preserve the angular silhouette without a shadow draw.
  // The footprint often spans several triangles. Ease the local tangent
  // toward the plain instead of extending one steep face over the full ray.
  const reach = horizontal / Math.max(.14, .65 * beam + .35 * sun.y);
  let near = 0, far = 0, left = 0, right = 0;
  let minSum = 0, maxSum = 0, minDiff = 0, maxDiff = 0;
  for (let i = 0; i < vertices.count; i++) {
    const x = vertices.getX(i), y = vertices.getY(i), z = vertices.getZ(i);
    const dx = m[0] * x + m[4] * y + m[8] * z;
    const dy = m[1] * x + m[5] * y + m[9] * z - buriedFraction * radius;
    const dz = m[2] * x + m[6] * y + m[10] * z;
    const height = Math.max(0, normal.x * dx + normal.y * dy + normal.z * dz);
    const u = (ux * dx + uz * dz + reach * height) * scale;
    const v = (ux * dz - uz * dx) * scale;
    near = Math.min(near, u);
    far = Math.max(far, u);
    left = Math.min(left, v);
    right = Math.max(right, v);
    minSum = Math.min(minSum, u + v);
    maxSum = Math.max(maxSum, u + v);
    minDiff = Math.min(minDiff, u - v);
    maxDiff = Math.max(maxDiff, u - v);
  }
  const extent = Math.ceil(Math.max(2 * r, far + Math.max(right, -left)) + 1);
  const startX = Math.max(0, Math.ceil(cx - extent)), endX = Math.min(shadowSize - 1, cx + extent);
  const startY = Math.max(0, Math.ceil(cy - extent)), endY = Math.min(shadowSize - 1, cy + extent);
  for (let iy = startY; iy <= endY; iy++) {
    for (let ix = startX; ix <= endX; ix++) {
      const dx = ix - cx, dz = iy - cy;
      const u = ux * dx + uz * dz, v = ux * dz - uz * dx;
      const sides = Math.max(near - u, u - far, left - v, v - right);
      const bevels = Math.max(minSum - (u + v), u + v - maxSum, minDiff - (u - v), u - v - maxDiff);
      const cast = 1 - smoothstep(Math.max(sides, bevels * Math.SQRT1_2), -.65, .65);
      const contact = 1 - smoothstep((dx * dx + dz * dz) / (r * r), .32, 3.48);
      const at = 2 * (iy * shadowSize + ix);
      mask[at] = Math.min(mask[at], 255 - 248 * cast);
      mask[at + 1] = Math.min(mask[at + 1], 255 - 173 * contact);
    }
  }
}

function addBasalt(group, { position, normal, exposureData }, stones, random) {
  const shape = brokenBasalt(), pos = shape.attributes.position;
  const stone = new THREE.InstancedMesh(shape,
    new THREE.MeshLambertMaterial({ flatShading: true, vertexColors: true }), stones.length);
  const mask = new Uint8Array(2 * shadowSize * shadowSize).fill(255);
  const transform = new THREE.Object3D();
  const tint = new THREE.Color();
  const slope = new THREE.Vector3();
  for (let i = 0; i < stones.length; i++) {
    const k = stones[i];
    const beam = slope.fromBufferAttribute(normal, k).dot(sun);
    const visibility = exposureData.getX(k);
    const radius = .055 + .72 * random() ** 4;
    transform.position.fromBufferAttribute(position, k);
    transform.position.y -= buriedFraction * radius;
    transform.rotation.set(random(), random() * Math.PI * 2, random());
    transform.scale.set(radius, radius * .73, radius * 1.29);
    transform.updateMatrix();
    stone.setMatrixAt(i, transform.matrix);
    const albedo = (.071 + random() * .27) * (.18 + .82 * visibility * smoothstep(beam, 0, .15));
    stone.setColorAt(i, tint.setRGB(albedo, albedo * .98, albedo * .95));
    projectRock(mask, pos, transform.matrix, slope, beam, radius);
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

// Warp the weather into opposing spiral fronts over the two Atlantic basins.
// This runs once per sky, so the fragment shader only needs a drifting lookup.
function cloudField(noise, lon, lat, rough) {
  const north = lat > 0;
  const dx = lon + (north ? 34 : 15), dy = lat - (north ? 33 : -39);
  const radius = Math.sqrt(dx * dx + dy * dy);
  const twist = (north ? -1 : 1) * 4 * (1 - smoothstep(radius, 0, 24));
  const c = Math.cos(twist), s = Math.sin(twist);
  const x = lon + (c - 1) * dx - s * dy;
  const y = lat + s * dx + (c - 1) * dy;
  const band = y + 5.6 * noise(x / 17, y / 12) + 1.65 * noise(x / 5, y / 5);
  const front = noise(x / 14, band / 3.4) + .61 * noise(x / 5, band / 1.8) + .36 * rough;
  const rain = .22 * Math.cos((lat - 5) * .14) - .24 * smoothstep(20 - Math.abs(lon), 0, 16);
  const eye = 1 - smoothstep(radius, 1, 2.6);
  return smoothstep(front + rain + .35 * (1 - smoothstep(radius, 4, 17)), .12, 1.12) * (1 - eye);
}

// The two Marble mosaics supply geography and night lights. The weather
// moves independently, but all four fields still fit in the same texture.
function earthMap(noise) {
  const w = globeWidth, h = globeHeight;
  const fields = atob(homeGrid);
  const pixels = new Uint8Array(w * h * 4);
  let cursor = 0;
  for (let i = 0; i < fields.length; i += 2) {
    const land = fields.charCodeAt(i), night = fields.charCodeAt(i + 1);
    if (!land) {
      cursor += night * 4; // Run of open water or unseen hemisphere.
      continue;
    }
    pixels[cursor] = Math.round((land >> 5) * 255 / 7);
    pixels[cursor + 1] = Math.round((land & 31) * 255 / 31);
    pixels[cursor + 3] = night;
    cursor += 4;
  }
  for (let y = 0; y < h; y++) {
    const lat = (y + .5) * 180 / h - 90;
    for (let x = 0; x < w; x++) {
      const lon = (x + .5) * 360 / w - 180;
      if (Math.abs(lon - 27) > 104) continue;
      const rough = noise(x * .5, y * .5);
      pixels[(y * w + x) * 4 + 2] = 255 * cloudField(noise, lon, lat, rough);
    }
  }
  const map = mapped(pixels, w, h);
  map.wrapT = THREE.ClampToEdgeWrapping;
  return map;
}

// The sky and its reflection in the observation glass share the same framing.
// Keep a little sky to the right of Earth in narrow portrait views.
export const lunarEarthGLSL = /* glsl */ `
  vec3 lunarEarth() {
    // Derive the pilot's angle from the screen shape. Zooming the survey
    // lens must never move the Earth relative to the mountains or glass.
    float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
    float angle = clamp(61. + (1.6 - aspect) * 25., 61., 90.);
    float extent = aspect * tan(radians(angle) * .5);
    float east = clamp(extent - .155, .22, ${earthBearing.east});
    float lift = .036 * (1. - smoothstep(.46, .68, extent));
    return normalize(vec3(east, ${earthBearing.elevation} + lift, -1.));
  }
`;

const skyVertex = /* glsl */ `
  varying vec3 ray;
  varying vec3 center;
  varying vec2 globe;
  ${lunarEarthGLSL}
  void main() {
    vec2 xy = (position.xy + projectionMatrix[2].xy) /
      vec2(projectionMatrix[0].x, projectionMatrix[1].y);
    ray = vec3(xy, -1.) * mat3(viewMatrix);
    center = lunarEarth();
    // A wide rectilinear lens stretches a planet in the corner into an
    // ellipse. Compensate along the radial direction in the tangent plane.
    vec3 right = normalize(cross(center, vec3(0.,1.,0.)));
    vec3 up = cross(right, center);
    vec3 eye = vec3(0., 0., 1.) * mat3(viewMatrix);
    float facing = max(0., -dot(eye, center));
    vec2 radial = vec2(dot(eye, right), dot(eye, up));
    vec2 p = vec2(dot(ray, right), dot(ray, up));
    globe = (facing * p + radial * dot(radial, p) / (1. + facing)) / ${earthRadius};
    gl_Position = vec4(position.xy, 1., 1.);
  }
`;

const skyFragment = /* glsl */ `
  varying vec3 ray;
  varying vec3 center;
  varying vec2 globe;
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
    float energy = smoothstep(.78, 1., h.z) * (.105 + 1.5 * pow(h.z, 120.));
    return mix(vec3(.42,.68,1.), vec3(1.,.78,.52), h.x) * energy *
      exp(-dot(delta, delta) / (radius * radius)) * min(1., .095 / radius);
  }

  vec3 home(vec2 point, vec3 light) {
    float z = sqrt(max(0., 1. - dot(point, point)));
    vec3 n = vec3(point, z);
    vec2 uv = vec2(.575 + atan(n.x, max(.001, n.z)) / 6.283185,
                    .5 + asin(clamp(n.y, -1., 1.)) / 3.141593);
    vec4 surface = texture2D(atlas, uv);
    vec2 weather = uv + vec2(drift, 0.);
    float clouds = texture2D(atlas, weather).b;
    float angle = dot(n, light);
    float noon = max(0., angle);
    // Project the sun onto local longitude and latitude. Shadows lengthen
    // toward sunset, with a bounded footprint where meridians converge.
    float latitudeScale = max(.32, length(n.xz));
    vec2 beam = vec2(.5 * (light.x * n.z - light.z * n.x), (light.y - angle * n.y) * latitudeScale);
    vec2 shift = beam * (.00165 / ((.23 + noon) * latitudeScale * latitudeScale));
    float shade = texture2D(atlas, weather + shift).b;
    float coast = 4. * surface.r * (1. - surface.r);
    vec3 ocean = mix(vec3(.002,.032,.125), vec3(.014,.21,.32), coast);
    vec3 land = mix(vec3(.021,.083,.053), vec3(.58,.33,.15), smoothstep(.04, .72, surface.g));
    land = mix(land, vec3(.87,.91,.96), smoothstep(.71, 1., surface.g));
    float ice = smoothstep(.84, .96, abs(n.y) + .06 * surface.b);
    vec3 ground = mix(mix(ocean, land, surface.r), vec3(.83,.91,1.), ice);
    float day = smoothstep(-.045, .11, angle);
    vec3 color = ground * (vec3(.008,.021,.047) + (1. - .58 * shade) * day * (.12 + 2. * noon));
    vec3 halfway = normalize(light + vec3(0.,0.,1.));
    float glint = pow(max(0., dot(n, halfway)), 86.);
    color += vec3(1.,.87,.62) * glint * 1.4 * (1. - surface.r) * day;
    color += vec3(1.,.51,.18) * surface.a * 1.75 * (1. - smoothstep(-.18, .02, angle));

    // Sunlit cloud tops outlast the surface. Low light catches their western
    // edges, leaving a broken line of warm fronts at the terminator.
    float tops = smoothstep(-.105, .025, angle);
    vec3 direct = mix(vec3(1.32,.55,.25), vec3(1.13,1.19,1.24), smoothstep(-.04,.17,angle));
    vec3 cloudLight = mix(vec3(.006,.016,.038), direct * (.18 + 2. * noon) *
      (1. + .38 * (clouds - shade)), tops);
    color = mix(color, cloudLight, .94 * clouds);
    float limb = (1. - z) * (1. - z);
    float edge = .085 + .915 * tops;
    color += vec3(.02,.26,.9) * edge * (.075 + 1.45 * limb);
    return color + vec3(.34,.81,1.3) * limb * limb * edge;
  }

  void main() {
    vec3 d = normalize(ray);
    float pixel = max(.0002, length(fwidth(d)) * .65);
    float separation = length(d - sunlight);
    vec3 color = vec3(.00035,.00056,.0013) + stars(d, pixel) * smoothstep(.055, .28, separation);
    float disk = 1. - smoothstep(.009 - pixel, .009 + pixel, separation);
    // Six fine diffraction rays from the visor. No scattering in the vacuum.
    float rays = 0.;
    if (separation < .18) {
      vec3 tangent = normalize(cross(sunlight, vec3(0.,1.,0.)));
      vec2 p = vec2(dot(d, tangent), dot(d, cross(tangent, sunlight)));
      float gap = min(abs(p.y), abs(abs(p.x) * .866025 - .5 * abs(p.y)));
      float width = .0008 + pixel;
      rays = .65 * exp(-gap / width - 30. * separation) * (1. - smoothstep(.11,.18,separation));
    }
    float gapToSun = 10. * separation;
    color += vec3(1.,.91,.78) * (14. * disk + 1.43 * rays);
    color += vec3(1.,.63,.31) * (.017 / (.007 + gapToSun * gapToSun));

    // The scale is composed for this fictional site, the phase follows the sun.
    float r = length(globe), aa = max(.0001, .65 * length(fwidth(globe)));
    // Include neighbouring fragments so the atlas can choose a mip at the rim.
    if (dot(d, center) > .96 && r < 1. + 4. * aa) {
      vec3 right = normalize(cross(center, vec3(0.,1.,0.)));
      vec3 up = cross(right, center);
      vec3 light = vec3(dot(sunlight, right), dot(sunlight, up), -dot(sunlight, center));
      // Confine the blue rim to Earth. Beyond the covered pixels is vacuum.
      color = mix(color, home(globe / max(1., r), light), 1. - smoothstep(1. - aa, 1. + aa, r));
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
  let elapsed = 0, previous = 0;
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
      // Skip held time so clouds resume where the pilot left them.
      if (reduced) { previous = null; return; }
      if (!Number.isFinite(time)) return;
      if (previous !== null) elapsed += Math.max(0, time - previous);
      previous = time;
      drift.value = .005 * Math.sin(elapsed * .035);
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
