import * as THREE from 'three';
import { hadley, littrow } from './lunar-relief.js';
import { makeSoilTexture } from './lunar-sample.js';
import { brokenBasalt } from './lunar-basalt.js';
import { width as globeWidth, height as globeHeight, terrain as homeGrid } from './home-grid.js';
import { lunarSunDirection as sun, earthBearing, earthRadius, solarRadius } from './lunar-light.js';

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
    // Intersect two sets of shear joints. The broadest cracks die out
    // where the second flow covers the first. Integer shears wrap cleanly.
    const plane = noise((x + y) / 32 + .33 * bed, (3 * y - x) / 32, 7);
    const chips = noise((2 * x - y) / 16 + bed, (2 * y + x) / 16 - bed, 15);
    const split = (1 - smoothstep(Math.abs(plane), .012, .152)) * smoothstep(chips, -.6, .16);
    const seam = .34 - Math.abs(chips);
    const grit = noise((x - y) / 2, y / 2, 127), powder = noise(x, y);
    heights[i] = .54 * plane + .41 * seam - .69 * split + .12 * grit + .071 * powder;
    pixels[4 * i + 2] = clamp(181 + 26 * bed + 37 * seam + 27 * plane - 72 * split +
      13 * grit + 12 * powder, 0, 255);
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
      grains: { value: dustMap(noise) }, fines: { value: makeSoilTexture() },
      shadows: { value: shadows },
      sunlight: { value: sun.clone() }, span: { value: shadowWidth },
    },
    vertexShader: /* glsl */ `
      attribute vec3 exposureData;
      varying vec3 site;
      varying vec3 face, light;
      varying vec2 fault;
      void main() {
        site = position;
        fault = vec2(.78, .92) * sin(mat2(.10, .23, .26, -.09) * site.xz);
        face = normal;
        light = exposureData;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 site;
      varying vec3 face, light;
      varying vec2 fault;
      uniform sampler2D grains, fines, shadows;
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
        float cliff = smoothstep(.042, .31, 1. - face.y);
        vec3 n = normalize(face);
        vec3 bedding = vec3(-.14, 1.68, .19);
        float dip = dot(site, bedding) + fault.y * .9 + fault.x * .54;
        vec4 west = texture2D(grains, vec2(site.z + fault.x, dip + .31 * site.z) / 31.);
        vec4 north = texture2D(grains, vec2(site.x - fault.x, dip - .18 * site.x) / 24.);
        vec2 planes = n.xz * n.xz + .018;
        float blend = planes.x / (planes.x + planes.y);
        vec4 shale = mix(north, west, blend);
        vec2 slope = sand.rg - 128. / 255.;
        vec3 crags = vec3((north.r - .5) * (1. - blend), 0., (west.r - .5) * blend);
        n = normalize(n + vec3(slope.x, 0., slope.y) * face.y +
          (.16 + 1.33 * cliff) * (crags + (shale.g - .5) * bedding));
        // The broad survey supplies the slope. A second scale gives the
        // near ground a rough crust without stretching it across cliffs.
        vec4 grit = texture2D(fines, (site.xz + .23 * fault) * vec2(.393,-.393));
        vec2 tilt = 2. * (grit.rg - 128. / 255.);
        n = normalize(n + vec3(tilt.x, 0., -tilt.y) * (.72 - .56 * cliff));
        // Blend single scattering in loose dust with diffuse reflection
        // from the rock faces. Bound grazing angles at the terminator.
        float incidence = max(0., dot(n, sunlight));
        float emission = max(0., dot(n, normalize(cameraPosition - site)));
        float powder = incidence / max(.36, incidence + emission);
        float horizon = smoothstep(.14, .86, light.x);
        float beam = mix(incidence, powder, .36 - .27 * cliff) * horizon * mask.r;
        float fill = light.z * mask.g * mix(sand.a, shale.a, cliff) * (.61 + .39 * face.y);
        float vein = shale.b - .71;
        float basalt = smoothstep(.03, .32, .64 - light.y - vein);
        float value = sand.b + .27 * vein + cliff * (1.32 * vein + .76 * min(0., vein));
        float albedo = clamp(value, .105, 1.12) * light.y * (.37 + .63 * grit.b);
        vec3 pigment = mix(vec3(1.,.993,.97), vec3(.76,.79,.83), basalt * cliff);
        vec3 irradiance = vec3(.011,.013,.017) * fill + vec3(1.14,1.1,1.04) * beam;
        gl_FragColor = vec4(irradiance * albedo * pigment, 1.);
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

// A tilted block of the Littrow wall breaks off above the western apron.
// Its long fracture dips towards the central saddle. The Hadley range on
// the far side crosses the fracture at a different angle.
function highlands(noise, x, z, distance, macro, ridge, chips) {
  const east = x / distance, north = -z / distance;
  const block = noise(4.2 * east - 17, 4.2 * north + 8);
  const joint = noise(13 * east + .018 * distance, 13 * north + .36 * macro);
  const fracture = Math.abs(joint) + .38 * ridge;
  const offset = 8 * block - 6 * fracture + 3 * macro;
  const west = Math.max(0, 1 - Math.abs(east + .53) * 2.48) * smoothstep(north, .35, .74);
  const step = distance + offset + 7 * west - 5 * east;
  const cross = 22 + 17.5 * east + .85 * joint;
  const along = 20 + (83 - step) * .31;
  const front = littrow(cross, along);
  const back = hadley(20 - east * 19, along + 4 * block);
  const relief = back + (front - back) * smoothstep(north, -.48, .48);

  // Rubble spreads out below two exposed faces. Displace the upper lip
  // along the joints so the ledges split and rejoin instead of tracking
  // each other all the way round the rim.
  const talus = smoothstep(distance + .52 * offset, 44, 73);
  const foot = smoothstep(step, 58, 71);
  const face = smoothstep(step - 5 * joint, 72, 85);
  const slab = 4 + 16 * relief + 18 * west + 4 * block - 4 * fracture;
  let height = talus * (4.6 + 4 * west + 1.6 * macro - 1.2 * ridge + .53 * chips);
  height += (.31 * foot + .69 * face) * slab;
  height *= 1 - .91 * smoothstep(step, 88, 127);

  if (distance > 86) {
    const fold = noise(6 * east + 3.8, 6 * north);
    const crest = distance + 12 * fold - 9 * north;
    const reverse = hadley(19 + 20 * east + 2 * fold, 19 + .21 * (crest - 141) - 6 * north);
    const pass = smoothstep(north, .26, .89) * smoothstep(east, -.48, -.1);
    const high = 17 + 38 * reverse + 10 * fold - 12 * pass + 3 * macro - 4 * ridge;
    height += smoothstep(crest, 95, 143) * high * (1 - .9 * smoothstep(crest, 145, 185));
  }

  // The Sun grazes a low southern spur. Leave room for parallax across
  // the deck and the inward shift of Earth through a narrow portrait lens.
  const sunPass = smoothstep(-ux * east + uz * north, .84, .94);
  const earthPass = smoothstep(north, .46, .72) * smoothstep(east, -.22, -.02);
  const cleft = 1 - smoothstep(Math.abs(east - .52 + .04 * joint), .01, .17);
  const southern = (distance - 23) * sun.y / horizontal * (.79 + .08 * block - .13 * fracture);
  const eastern = (distance - 21) * (.254 - .104 * cleft - .054 * fracture + .025 * block);
  height -= sunPass * Math.max(0, height - southern);
  return height - earthPass * Math.max(0, height - eastern);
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
  // Radius and preservation of the rim. A wide, worn southern depression
  // has been struck again along one flank. The northern cut is much younger.
  const craters = [
    [-12, -30, 9, 1], [6, -34, 6.8, .48], [-38, 1, 11, .78],
    [35, 18, 13.8, .63], [28, 10, 4.2, .86], [5, 43, 18, .27],
    [-4, 32, 6.2, .97], [-24, 20, 8.4, .76], [22, -55, 10, .34],
    [16, 20, 3.5, .91], [-19, .7, 2.8, .83], [20, -.6, 3.9, .66],
  ];
  // Stagger secondary impacts in short chains along the ejection paths.
  for (let i = 0; i < 16; i++) {
    const angle = random() * Math.PI * 2, r = 22 + 38 * random();
    const dx = Math.cos(angle), dz = Math.sin(angle);
    for (let j = 0; j < 3; j++) {
      const along = r + j * 3.2, across = 4 * random() - 2;
      craters.push([dx * along - dz * across, dz * along + dx * across,
        1.5 + 3 * random() ** 2 / (j + 1), .27 + .66 * random()]);
    }
  }
  // Graded strips specified by centre, half-lengths and rounded shoulder.
  // Leave a full grid cell under the outermost pier on each foundation.
  const pads = [
    [-20, -20, 1.5, 1.5, 4.5], [-17, -15, 1.1, 1.8, 3.2],
    [-26, -29.6, 0, 0, 5.6], [-32, -39.2, 0, 0, 5.6],
    [20, -20, 0, 0, 6.2], [26, -29.6, 0, 0, 5.6], [24, -39.2, 0, 0, 5.6],
    [-13, -23.5, 1.5, .6, 1.6], [0, -20, 6, 0, 1.9],
    [-10, 26, 0, 0, 4.2], [8, 24, .6, 0, 1.8],
  ];
  for (const side of [-1, 1]) {
    pads.push([side * 19, 7, 1.4, 3, 2.3], [side * 24 - .6, -3.5, 0, 10.9, 2.4]);
  }
  const count = side * side;
  const graded = new Uint8Array(count);
  const positions = new Float32Array(count * 3);
  const exposure = new Float32Array(count * 3);
  const index = new Uint16Array((side - 1) ** 2 * 6);
  let cursor = 0;
  for (let j = 0; j < side; j++) {
    const v = steps[j];
    const nearby = craters.filter(([x, z, r]) => Math.abs(z * ux - x * uz - v) < r * 2.5);
    let shadow = -Infinity, caster = steps[0];
    for (let i = 0; i < side; i++) {
      const k = i + side * j, u = steps[i];
      const x = ux * u - uz * v, z = uz * u + ux * v;
      const distance = Math.hypot(x, z);
      const macro = noise(x * .046, z * .046);
      const ridge = Math.abs(noise(x * .12, z * .12));
      const chips = noise(x * .71, z * .71);
      let h = .46 * macro + .24 * ridge + .085 * chips;
      let ejecta = 0;
      if (distance < 65) {
        // A shallow rille splits the exposed bedrock beyond the landing
        // rail. Offset its two scarps so the sun catches one broken edge.
        const bed = noise(.092 * x + .31 * z, .27 * x - .14 * z);
        const fault = z - 22 - .46 * x + 2.4 * macro + .52 * bed;
        const cut = 1 - smoothstep(Math.abs(fault), .46, 1.89);
        const scarp = smoothstep(fault, .63, 2.1) - smoothstep(fault, 2.1, 5.8);
        const shelf = 1 - smoothstep(distance, 36, 65);
        h += shelf * (.34 * Math.abs(bed) - .87 * cut + scarp * (.5 + .68 * ridge));
        ejecta += shelf * (.09 * bed - .31 * cut + .19 * scarp);
      }
      if (distance > 34) h += highlands(noise, x, z, distance, macro, ridge, chips);
      for (let n = 0; n < nearby.length; n++) {
        const crater = nearby[n], radius = crater[2], fresh = crater[3];
        const dx = x - crater[0], dz = z - crater[1];
        const r2 = (dx * dx + dz * dz) / (radius * radius);
        if (r2 >= 6.25) continue;
        // The same angular field breaks the rim and launches rays through
        // the breaches. Clamp it near the centre to keep the floor smooth.
        const radial = Math.sqrt(r2);
        const span = 1 / (radius * Math.max(.4, radial));
        const nx = dx * span, nz = dz * span;
        const block = noise(crater[0] + nx * 3, crater[1] + nz * 3);
        const r = radial * (1 + .049 * block) + .019 * chips;
        const bowl = 1 - smoothstep(r, .22, .96);
        const rim = smoothstep(r, .68, .96) * (1 - smoothstep(r, 1.01, 1.37));
        const slump = smoothstep(r, .52, .66) - smoothstep(r, .66, .79);
        const uplift = rim * (.119 + .048 * block + .021 * chips);
        h += radius * (.28 + .72 * fresh) * (uplift - .31 * bowl + .042 * slump);
        ejecta += fresh * (.74 * rim - .29 * bowl - .16 * slump);
        if (r > .88 && radius > 3) {
          const streak = noise(8 * nx + crater[0], 8 * nz + crater[1]);
          const ray = smoothstep(streak - .45 * block, .02, .76);
          const apron = smoothstep(r, .88, 1.1) * (1 - smoothstep(radial, 1.1, 2.5));
          const spray = fresh * apron * (.09 + .91 * ray);
          h += .041 * radius * spray * (.74 + .44 * chips);
          ejecta += .61 * spray;
        }
      }
      // Cut and fill the sites, retaining a little surface relief. The
      // wider no-scatter margin keeps tilted rocks out of steps and ramps.
      if (distance < 62) {
        let edge = Infinity;
        for (const pad of pads) {
          const dx = Math.max(0, Math.abs(x - pad[0]) - pad[2]);
          const dz = Math.max(0, Math.abs(z - pad[1]) - pad[3]);
          edge = Math.min(edge, Math.sqrt(dx * dx + dz * dz) - pad[4]);
        }
        if (edge < 1.6) graded[k] = 1;
        const natural = smoothstep(edge, 0, 3.2);
        h = natural * h + (1 - natural) * (.07 * chips + .13 * macro);
        ejecta *= .28 + .72 * natural;
      }
      // The interior floor belongs to the base. Extend its clearance past the
      // four corners so even a triangle straddling an edge stays under it.
      const outside = Math.max(Math.abs(x) - 14, -13 - z, z - 16);
      h = -.115 + smoothstep(outside, 1.65, 6.25) * h;
      positions[3 * k] = x;
      positions[3 * k + 1] = h;
      positions[3 * k + 2] = z;
      if (i) shadow -= (u - steps[i - 1]) * sun.y / horizontal;
      // Match the apparent solar radius in the sky. A nearby lip cuts a
      // sharp shadow across its ejecta while a distant ridge has a soft edge.
      const penumbra = solarRadius * (u - caster);
      const light = 1 - smoothstep(shadow - h, -.005 - penumbra, .035 + penumbra);
      if (h > shadow) {
        shadow = h;
        caster = u;
      }
      exposure[3 * k] = light;
      // Broken sheets of darker mare basalt show through the pulverised
      // crust. Broad talus aprons taper between the exposed layers.
      let outcrop = -.12 * smoothstep(distance, 92, 137);
      if (distance > 58 && h > 3) {
        const bed = h - .083 * x + .113 * z - 2.4 * macro - .51 * chips;
        const lower = smoothstep(bed, 3, 5) - smoothstep(bed, 8, 11);
        const upper = smoothstep(bed, 14, 15) - smoothstep(bed, 19, 24);
        const cover = smoothstep(noise(.05 * x, .027 * z), -.33, .67);
        outcrop -= smoothstep(distance, 58, 66) * (.22 * lower + .33 * upper) * (1 - .71 * cover);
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
    if (graded[k] || (Math.abs(x) < 16 && z > -15 && z < 18)) continue;
    if (x * x + z * z > 58 ** 2 || mesh.attributes.normal.getY(k) < .87) continue;
    // Impact debris clusters on the broken rim and in narrow spurs
    // beyond it. Keep the low hollows between spurs nearly bare.
    const spur = smoothstep(noise(.14 * x + .26 * z, .08 * z - .02 * x), -.56, .73);
    const fan = smoothstep(exposure[3 * k + 1], .62, 1.07);
    const density = .004 + (.038 + .068 * fan) * spur;
    if (random() < density) stones.push(k);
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
  // Sample the silhouette across the beam at quarter texels. Each edge
  // contributes its own span so a broken shoulder cuts into the long tip.
  // Blend the local incline back into the plain beyond the contact patch.
  const reach = horizontal / Math.max(.14, .46 * beam + .54 * sun.y);
  const half = Math.ceil(6 * r) + 2;
  const near = new Float32Array(2 * half + 1).fill(Infinity);
  const far = new Float32Array(near.length).fill(-Infinity);
  const u = [0, 0, 0], v = [0, 0, 0];
  let extent = r * 2.5;
  for (let i = 0; i < vertices.count; i++) {
    const x = vertices.getX(i), y = vertices.getY(i), z = vertices.getZ(i);
    const dx = m[0] * x + m[4] * y + m[8] * z;
    const dy = m[1] * x + m[5] * y + m[9] * z - buriedFraction * radius;
    const dz = m[2] * x + m[6] * y + m[10] * z;
    const height = Math.max(0, normal.x * dx + normal.y * dy + normal.z * dz);
    const j = i % 3;
    u[j] = (ux * dx + uz * dz + reach * height) * scale;
    v[j] = half + 4 * (ux * dz - uz * dx) * scale;
    extent = Math.max(extent, u[j] + 1.5 * r);
    if (j !== 2) continue;
    for (let a = 0; a < 3; a++) {
      const b = (a + 1) % 3;
      if (v[a] >= v[b]) continue; // Closed mesh, so each edge runs both ways.
      const step = (u[b] - u[a]) / (v[b] - v[a]);
      for (let row = Math.ceil(v[a]); row <= v[b]; row++) {
        const x = u[a] + step * (row - v[a]);
        near[row] = Math.min(near[row], x);
        far[row] = Math.max(far[row], x);
      }
    }
  }
  // Project the three scaled local axes to an ellipse for contact darkness.
  const xx = m[0] ** 2 + m[4] ** 2 + m[8] ** 2;
  const zz = m[2] ** 2 + m[6] ** 2 + m[10] ** 2;
  const xz = m[0] * m[2] + m[4] * m[6] + m[8] * m[10];
  const norm = 1 / ((xx * zz - xz * xz) * scale * scale);
  extent = Math.ceil(extent + 1);
  const startX = Math.max(0, Math.ceil(cx - extent)), endX = Math.min(shadowSize - 1, cx + extent);
  const startY = Math.max(0, Math.ceil(cy - extent)), endY = Math.min(shadowSize - 1, cy + extent);
  for (let iy = startY; iy <= endY; iy++) {
    for (let ix = startX; ix <= endX; ix++) {
      const dx = ix - cx, dz = iy - cy;
      const u = ux * dx + uz * dz, v = ux * dz - uz * dx;
      const row = half + Math.round(4 * v);
      let cast = 0;
      for (let j = Math.max(0, row - 2); j <= Math.min(row + 2, 2 * half); j++) {
        cast += .2 * (1 - smoothstep(Math.max(near[j] - u, u - far[j]), -.52, .52));
      }
      const radial = (zz * dx * dx + xx * dz * dz - 2 * xz * dx * dz) * norm;
      const contact = 1 - smoothstep(radial, .29, 2.74);
      const at = 2 * (iy * shadowSize + ix);
      mask[at] = Math.min(mask[at], 255 - 248 * cast);
      mask[at + 1] = Math.min(mask[at + 1], 255 - 173 * contact);
    }
  }
}

function addBasalt(group, { position, normal, exposureData }, stones, random) {
  const shape = brokenBasalt(), pos = shape.attributes.position;
  // Flecks of pale aggregate in worn, darker ribbons of basalt.
  const grain = randomStream(0x7bad), noise = makeNoise(grain);
  const pixels = new Uint8Array(128 * 128 * 4);
  for (let i = 0; i < pixels.length; i += 4) {
    const x = (i / 4) % 128, y = Math.floor(i / 512);
    const band = noise(x / 16, y / 16, 7);
    const vein = Math.abs(noise(x / 8, (y + x) / 4 + band, 15));
    const value = 187 + 27 * band - 60 * Math.max(0, 1 - 6 * vein) + 68 * grain() ** 6;
    pixels[i] = pixels[i + 1] = pixels[i + 2] = Math.min(255, value);
    pixels[i + 3] = 255;
  }
  const stone = new THREE.InstancedMesh(shape,
    new THREE.MeshLambertMaterial({ flatShading: true, vertexColors: true, map: mapped(pixels, 128, 128) }),
    stones.length);
  const mask = new Uint8Array(2 * shadowSize * shadowSize).fill(255);
  const transform = new THREE.Object3D();
  const tint = new THREE.Color();
  const slope = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0), tilt = new THREE.Quaternion();
  for (let i = 0; i < stones.length; i++) {
    const k = stones[i];
    const beam = slope.fromBufferAttribute(normal, k).dot(sun);
    const visibility = exposureData.getX(k);
    transform.position.fromBufferAttribute(position, k);
    const { x, z } = transform.position;
    const clearance = Math.max(Math.abs(x) - 15, -14 - z, z - 17);
    const radius = Math.min(.065 + 1.04 * random() ** 3.3, clearance / 1.4);
    transform.position.y -= buriedFraction * radius;
    // Wide slabs settle along the local grade. Some blocks have rolled
    // onto a fractured flank, exposing the underside to the low sun.
    const roll = random() < .29 ? Math.PI / 2 : 0;
    transform.rotation.set(.54 * (random() - .5), random() * Math.PI * 2,
      roll + .56 * (random() - .5), 'YXZ');
    transform.quaternion.premultiply(tilt.setFromUnitVectors(up, slope));
    transform.scale.set(radius, radius * (.65 + .5 * random()), radius * (.68 + .54 * random()));
    transform.updateMatrix();
    stone.setMatrixAt(i, transform.matrix);
    const albedo = (.11 + random() * .22) * (.09 + .91 * visibility * smoothstep(beam, -.04, .12));
    stone.setColorAt(i, tint.setRGB(albedo, albedo * .99, albedo * .964));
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
    // A daytime exposure resolves the sunlit dust and hides faint stars.
    float disk = 1. - smoothstep(${solarRadius} - pixel, ${solarRadius} + pixel, separation);
    float glare = .009 / (.002 + 225. * separation * separation);
    vec3 color = vec3(1., .97, .92) * (12. * disk + glare);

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
