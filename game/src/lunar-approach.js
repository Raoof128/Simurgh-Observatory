import * as THREE from 'three';
import { hadley, littrow } from './lunar-relief.js';
import { brokenBasalt } from './lunar-basalt.js';
import { applyBakedShade } from './lunar-shade.js';
import { flightShade } from './lunar-bake.js';
import { machinedFinish, sequence, tiledTexture } from './lunar-finish.js';
import { radiatorCrown } from './lunar-crown.js';
import { createLunarSky } from './lunar-terrain.js';
import { lunarSunDirection as sun } from './lunar-light.js';

const { PI, sin, cos, abs, max, min, sqrt, exp } = Math;
const { smoothstep } = THREE.MathUtils;
const sides = [-1, 1];
// Horizontal travel and rise per metre towards the Sun, in the same frame
// as the lunar sky and the walkable deck. Positive Z runs towards the pilot.
const west = -sun.x / sun.z, rise = sun.y / sun.z;

function grit(random) {
  const size = 128;
  const pixels = new Uint8Array(size * size * 4);
  const bed = Float32Array.from({ length: size * size }, () => random() - .5);
  const grain = (x, y) => bed[(x & 127) + (y & 127) * size];
  const fold = (x, y) => {
    const i = Math.floor(x), j = Math.floor(y);
    const u = x - i, v = y - j;
    const f = (a, b) => grain(a & 15, b & 15);
    return (1 - v) * ((1 - u) * f(i, j) + u * f(i + 1, j)) +
      v * ((1 - u) * f(i, j + 1) + u * f(i + 1, j + 1));
  };
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // Wrap across both seams. Fine powder fills the gaps between larger
      // chips, with short clumps running diagonally across the exposed bed.
      const chip = grain(x - 1, y) + grain(x, y + 1) + grain(x - 2, y + 1);
      const dust = min(255, 185 + 98 * grain(x, y) + 39 * chip);
      const offset = 4 * (x + y * size);
      pixels[offset] = pixels[offset + 1] = pixels[offset + 2] = dust;
      const vein = abs(fold((x - 2 * y) / 8, (2 * x + y) / 8));
      pixels[offset + 3] = max(0, min(255, 113 + 316 * (vein - .16) + 78 * grain(x, y) + 27 * chip));
    }
  }
  return tiledTexture(pixels, size);
}

// Every component of a given profile shares its vertex buffer. A separate
// circuit drives the runway lamps, so changing the light never moves a part.
function yard(group, dust, shadows) {
  const metal = machinedFinish();
  const lamp = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.55, 2.55, 2.55) });
  const stone = new THREE.MeshStandardMaterial({ map: dust, vertexColors: true, roughness: 1, envMapIntensity: .08 });
  const cube = new THREE.BoxGeometry();
  const rubble = brokenBasalt();
  const batches = new Map();
  const masses = [];
  const pose = new THREE.Object3D();
  function part(profile, geometry, material = metal) {
    const transforms = [], colours = [];
    batches.set(profile, { geometry, material, transforms, colours });
    return (colour, x, y, z, w, h, d, turn = 0, tilt = 0, swivel = 0) => {
      pose.position.set(x, y, z);
      pose.rotation.set(tilt, swivel, turn, 'ZXY');
      pose.scale.set(w, h, d);
      pose.updateMatrix();
      transforms.push(pose.matrix.clone());
      colours.push(new THREE.Color(colour));
      return transforms.length - 1;
    };
  }
  function finish() {
    let cladding;
    for (const [name, { geometry, material, transforms, colours }] of batches) {
      const batch = new THREE.InstancedMesh(geometry, material, transforms.length);
      batch.name = name;
      if (name === panels) cladding = batch.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      for (let i = 0; i < transforms.length; i++) {
        batch.setMatrixAt(i, transforms[i]);
        batch.setColorAt(i, colours[i]);
      }
      if (name === panels) applyBakedShade(batch, flightShade);
      group.add(batch);
    }
    batches.clear();
    return cladding;
  }
  const panels = 'Vault cladding and conduits';
  const box = part(panels, cube);
  // Trace towards the Sun against the vaults, runway and gate housings
  // once, without a per-frame shadow pass.
  function mass(colour, x, y, z, w, h, d) {
    box(colour, x, y, z, w, h, d);
    masses.push({ left: x - w / 2, right: x + w / 2, top: y + h / 2,
      bottom: y - h / 2, back: z - d / 2, front: z + d / 2 });
  }
  function shade(x, y, z) {
    let light = 1;
    for (const b of masses) {
      if (y >= b.top || x < b.left - 1.5 || z > b.front + 1.5) continue;
      const dx = max(b.left - x, x - b.right, 0);
      const dz = max(b.back - z, z - b.front, 0);
      const dy = max(0, b.bottom - y);
      const contact = .54 + .46 * smoothstep(dx * dx + dy * dy + dz * dz, 0, 2.25);
      // High resolves the same silhouette in the sun view. Leave only
      // the contact term here so its direct shadow is counted once.
      if (shadows) { light = min(light, contact); continue; }
      const enter = max(0, (x - b.right) / west, b.back - z, (b.bottom - y) / rise);
      const leave = min((x - b.left) / west, b.front - z, (b.top - y) / rise);
      light = min(light, contact * (1 - .78 * smoothstep(leave - enter, -.38, .38)));
    }
    return light;
  }
  return {
    box, mass, shade,
    strip: part('Rack indicators and landing beacons', cube, lamp),
    drum: part('Pressure vessels', new THREE.CylinderGeometry(.5, .5, 1, 24)),
    rim: part('Capture collar', new THREE.TorusGeometry(1, .035, 8, 64)),
    rock: part('Impact ejecta', rubble, stone),
    finish,
  };
}

function valley(group, factory, dust, random, shadows) {
  const { rock, shade } = factory;
  // The long side of the grid follows the flight line. Concentrate vertices
  // beside the craft so distant mountains do not cost a second terrain LOD.
  const columns = 177, rows = 201;
  const mesh = new THREE.PlaneGeometry(2, 2, columns - 1, rows - 1);
  const { position, uv } = mesh.attributes;
  // Choose coherent fracture planes instead of independent spikes at
  // each vertex. Reuse this field at block, ridge and ejecta scales.
  const seed = sequence();
  const strata = Float32Array.from({ length: 4096 }, () => 2 * seed() - 1);
  const sample = (x, z) => strata[(x & 63) + 64 * (z & 63)];
  function fault(x, z) {
    const i = Math.floor(x), j = Math.floor(z);
    const u = x - i, v = z - j;
    return (1 - v) * ((1 - u) * sample(i, j) + u * sample(i + 1, j)) +
      v * ((1 - u) * sample(i, j + 1) + u * sample(i + 1, j + 1));
  }
  const craters = [];
  for (let i = 0; i < 73; i++) {
    const x = (random() * 2 - 1) * 102;
    const z = random() * 212 - 60;
    const r = 2.3 + (random() ** 2) * 15;
    if (abs(x) > 6 + r || z > 46 + r) craters.push({ x, z, r });
  }
  craters.push({ x: -15, z: 83, r: 12 }, { x: 17, z: 53, r: 9.5 });
  const tone = new THREE.Color(), stones = [];
  const basalt = new THREE.Color(0x777570), feldspar = new THREE.Color(0xdedbd3);
  const colours = new THREE.BufferAttribute(new Float32Array(position.count * 3), 3);
  const blocks = new Float32Array(position.count);
  for (let j = 0; j < rows; j++) {
    const z = j * 304 / (rows - 1) - 148;
    const nearby = craters.filter(c => abs(z - c.z) < c.r * 2.2);
    for (let i = 0; i < columns; i++) {
      const k = j * columns + i;
      const s = 2 * i / (columns - 1) - 1;
      const x = s * (48 + 117 * abs(s));
      const channel = smoothstep(abs(x), 4, 13);
      const bed = fault(x * .039 - z * .012, z * .044 + x * .021);
      const fracture = abs(fault(x * .136 + z * .07, z * .072 - x * .05));
      const chips = fault(x * .41, z * .37);
      // The east face breaks towards the Sun. Its two scarps step past
      // one another as the ship descends. Across the basin the opposing
      // blocks dip away, leaving the landing strip in direct sunlight.
      const across = abs(x), radius = max(across, -z * .77);
      const step = x > 0 ? .26 * (z - 53) : -.18 * (z - 19);
      const strike = max(across + step, -z * .72 + .17 * x) + 7 * bed - 3 * fracture;
      const ledge = smoothstep(strike, 27, 34) * (1 - smoothstep(strike, 36, 58));
      const wall = smoothstep(strike, 43, 55);
      const outer = smoothstep(radius, 77, 111);
      const saddle = .21 + .79 * smoothstep(across, 13, 57);
      const front = wall > 0 && outer < 1 ? littrow(20 + .14 * x + bed, 20 + .129 * z - 1.4 * fracture) : 0;
      const rear = outer > 0 ? hadley(16 + .14 * across - 4 * bed, 18 + .13 * z) : 0;
      const buttress = ledge > 0 ? littrow(20 + .112 * x, 23 - .209 * z - .04 * x) : 0;

      // Cut oblique gullies into the survey contours. Expose pale fresh
      // faces along broken edges and leave darker talus below each lip.
      const joint = fault(x * .062 - z * .034, z * .103 + x * .039);
      const split = smoothstep(abs(joint + .11 * chips), .02, .34);
      const scar = max(0, 1 - 2.3 * fracture);
      const shoulder = 3 + 6 * buttress + 3 * bed + 2.8 * split - 4 * fracture;
      const peak = 10 + 31 * front + 11 * bed + 8 * split - 9 * fracture;
      const ridgeback = 14 + 32 * rear + 12 * bed + 7 * scar - 6 * fracture;
      const crest = saddle * (wall * peak * (1 - outer) + outer * ridgeback);
      const bluff = max(crest, ledge * shoulder);
      const pass = x < 0 ? 1 + .86 * across * rise / west : 3 + .53 * across;
      // A sunken block cuts through the western skyline at a shallow
      // angle. The exposed spur in front separates from it on approach.
      const notch = x < 0 ? max(0, 1 - .05 * abs(x - .51 * z + 74 + 6 * bed)) : 0;
      const cap = pass - wall * (5.8 * fracture + 5 * (1 - split) + 12 * notch);
      const massif = min(bluff, max(0, cap));
      let height = -6.85 + channel * massif + .76 * bed - .38 * fracture +
        chips * (.19 + .98 * wall + .45 * ledge);
      let albedo = .78 + .18 * bed + .22 * chips - .18 * outer + .13 * (split - 1);
      let chalk = 0;
      for (const c of nearby) {
        const dx = (x - c.x) / c.r, dz = (z - c.z) / c.r;
        if (dx * dx + dz * dz > 2.2 ** 2) continue;
        const radius = sqrt(dx * dx + dz * dz);
        const d = radius + .041 * chips - .043 * fracture;
        const rim = exp(-((d - 1) ** 2) * 49);
        const bowl = 1 - smoothstep(d, .33, .99);
        height += c.r * (.133 * rim - .29 * bowl);
        albedo -= .27 * bowl;
        chalk += .49 * rim;
        if (d > .9 && c.r > 4) {
          // Rays fan outward as they leave the lip. Unit direction avoids
          // a join in the material on the back side of the impact.
          const ray = fault(c.x + 8 * dx / radius, c.z + 8 * dz / radius);
          const debris = smoothstep(ray + .21 * chips, -.23, .72) *
            smoothstep(d, .9, 1.11) * (1 - smoothstep(d, 1.1, 2.14));
          height += c.r * debris * .033;
          chalk += .43 * debris;
        }
      }
      // Include the first vertex beyond each footing so interpolated
      // triangles remain level all the way out to the slab edges.
      const bank = max(across - 33, -z - 26.5, z - 13.2);
      const apron = max(across - 7.85, z - 43.6, -z);
      const cut = 1 - smoothstep(min(bank, apron), 0, 4.6);
      height += (-6.4 - height) * cut;
      height = min(height, -5.15 + 40 * channel);
      position.setXYZ(k, x, height, z);
      uv.setXY(k, x / 8 + bed * .3, z / 8 + fracture * .17 + height * .039);
      if (abs(x) > 8 && abs(x) < 69 && z > 8 && z < 133 && random() < .055 + chalk * .18) {
        const size = .13 + (1.22 + .68 * chalk) * (random() ** 4);
        const paint = random() < .45 ? 0xa39e95 : 0x545351;
        const rotation = [random(), random(), random() * PI];
        // Beyond the verge, small grains already live in the relief map.
        const visible = abs(x) < 21 || size >= .14;
        if (visible && cut < .75 && abs(x) - mastX > size * 1.6 + .4) {
          stones.push({ k, x, z, size, paint, rotation });
          blocks[k] = size;
        }
      }
      const seam = height * .23 - .045 * x + bed * 1.5 + chips * .3;
      const vein = exp(-abs(seam - Math.round(seam)) * 15);
      const ridge = smoothstep(height, -5, 11) * (.27 + .22 * scar + .25 * vein);
      tone.copy(basalt).lerp(feldspar, min(1, ridge + chalk)).multiplyScalar(max(.25, albedo));
      colours.setXYZ(k, tone.r, tone.g, tone.b);
    }
  }
  const visibility = new Float32Array(position.count);
  // The grid narrows near the runway. March along the Sun's world-space
  // direction, interpolating the blocker height between adjacent columns.
  // The next row carries the highest previous horizon at this sun angle.
  const dz = 304 / (rows - 1), horizon = new Float32Array(position.count);
  foundations(factory, position, columns, dz);
  // Positive Z is sunward. Sweep back towards the gate, so a row samples
  // an already traced horizon even when the shadow crosses the runway.
  for (let j = rows - 1; j >= 0; j--) {
    let left = 0;
    for (let i = 0; i < columns; i++) {
      const k = j * columns + i, x = position.getX(k), y = position.getY(k);
      const probe = x - west * dz;
      let light = shade(x, y, position.getZ(k));
      // Carry the exposed part of a block into the next scan line only.
      // This gives scattered basalt long shadows without self-occlusion.
      horizon[k] = shadows ? y : y + max(0, blocks[k] - .36);
      if (j < rows - 1 && probe >= position.getX(0)) {
        while (left + 1 < i && position.getX(left + 1) < probe) left++;
        const x0 = position.getX(left);
        const fraction = (probe - x0) / (position.getX(left + 1) - x0);
        const q = (j + 1) * columns + left;
        const obstruction = horizon[q] * (1 - fraction) + horizon[q + 1] * fraction - rise * dz;
        horizon[k] = max(horizon[k], obstruction);
        // A ridge and a vault can hide the same Sun, but only once.
        light = min(light, 1 - .89 * smoothstep(obstruction - y, -.04, .25));
      }
      // Nearby opposing slopes occlude the sky over couloirs. Use
      // samples in metres so wide, outer cells do not darken at the joins.
      let cover = 0;
      for (let d = 1; d <= 9; d *= 3) {
        if (i >= d && i + d < columns) {
          const a = (position.getY(k - d) - y) / (x - position.getX(k - d));
          const b = (position.getY(k + d) - y) / (position.getX(k + d) - x);
          cover += max(0, a + b);
        }
        if (j >= d && j + d < rows) {
          cover += max(0, (position.getY(k - d * columns) + position.getY(k + d * columns) - 2 * y) / (d * dz));
        }
      }
      light /= 1 + .16 * cover * smoothstep(abs(x), 7, 26);
      visibility[k] = light;
      colours.setXYZ(k, colours.getX(k) * light, colours.getY(k) * light, colours.getZ(k) * light);
    }
  }
  for (const { k, x, z, size, paint, rotation } of stones) {
    tone.set(paint).multiplyScalar(.12 + .88 * visibility[k]);
    rock(tone, x, position.getY(k) - .24 * size, z,
      size * 1.4, size, size * .87, ...rotation);
    const contact = max(.18, 1 - .65 * size);
    colours.setXYZ(k, colours.getX(k) * contact, colours.getY(k) * contact, colours.getZ(k) * contact);
  }
  mesh.setAttribute('color', colours);
  mesh.computeVertexNormals();
  const floor = new THREE.Mesh(mesh, new THREE.MeshStandardMaterial({
    map: dust, bumpMap: dust, bumpScale: .024, roughness: 1, vertexColors: true, envMapIntensity: .06,
  }));
  // Project a broad set of fractures separately from the bump UVs. This
  // also gives steep faces their own light and dark inclusions, even where
  // a projection from above would pull the powder into long streaks.
  floor.material.onBeforeCompile = shader => {
    const field = 'varying vec3 vOutcrop;\n';
    shader.vertexShader = field + shader.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      vOutcrop = position;
    `);
    shader.fragmentShader = field + shader.fragmentShader.replace('#include <map_fragment>', `
      #include <map_fragment>
      vec3 p = vOutcrop;
      float west = texture2D(map, vec2(p.z + .23 * p.x, 1.4 * p.y + .27 * p.x) / 29.).a;
      float north = texture2D(map, vec2(p.x - .21 * p.z, 1.3 * p.y - .29 * p.z) / 33.).a;
      float cleft = min(west, north);
      float relief = smoothstep(-6., 4., p.y);
      diffuseColor.rgb *= mix(1., .64 + .65 * (west + north) - .42 * max(0., .52 - cleft), .34 + .66 * relief);
      diffuseColor.a = opacity;
    `);
  };
  floor.name = 'Crater field and massif';
  floor.receiveShadow = shadows;
  group.add(floor);
}

const ivory = 0xe0dfd6, chalk = 0xb7b9b6, tin = 0x8a9091;
const carbon = 0x2e3336, black = 0x121619, signal = 0xc44728;
const amber = 0xffac45, ice = 0x88f5ff, task = 0xfff2db;

function westVault({ box, mass, strip, drum }) {
  // A buried raft takes both shear walls. The slot between the walls is
  // deep enough to keep the lift trunk and its two coolant lines in shade.
  mass(carbon, -20.4, -5.3, -10, 21.8, 3, 26);
  mass(tin, -20.6, -3.67, -10.2, 19.6, .54, 24.6);
  mass(chalk, -24, 8.15, -12.5, 5.8, 23.3, 14.6);
  mass(carbon, -20, 7.38, -12.4, 2.4, 21.76, 10.4);
  mass(ivory, -16.98, 3.63, -10.5, 3.84, 14.26, 12.6);
  for (const x of [-20.56, -19.83]) {
    drum(tin, x, 7.38, -7.09, .34, 21.5, .34);
    for (const y of [-1, 6.3, 15.8]) box(black, x, y, -7.13, .52, .38, .64);
  }
  box(tin, -20, 17.97, -6.87, 2.42, .48, 1.34);
  box(signal, -19.1, 13.4, -6.5, .34, 3.9, 1.85);

  // Replaceable outer shield. Exposed joint covers stop short of the
  // edges where the plates slide into the two vertical retainers.
  for (const [low, high] of [[-3.4, 1.6], [1.67, 10.2], [10.27, 19.8]]) {
    box(ivory, -24.1, (low + high) / 2, -5.05, 5.54, high - low, .58);
  }
  for (const x of [-26.63, -21.59]) box(chalk, x, 8.2, -4.72, .18, 22.94, .22);
  box(carbon, -24.22, 15.55, -4.73, 3.61, 1.06, .14);
  for (let i = 0; i < 4; i++) box(tin, -24.22, 15.17 + .26 * i, -4.59, 3.53, .09, .35, 0, .4);
  box(signal, -25.5, 17.91, -4.73, .96, 3.64, .14);
  box(chalk, -18.5, 3.54, -4.03, .65, 13.9, .52);
  box(black, -16.49, 2.13, -4.13, 2.11, 4.67, .21);
  box(tin, -16.49, 2.13, -3.99, 1.87, 4.42, .17);
  box(carbon, -16.49, 3.65, -3.88, 1.63, .44, .12);

  // The two deep knees resolve the spotting room load into the east
  // wall, leaving an uninterrupted sight line beneath the gallery.
  for (const z of [-11.5, -5.13]) {
    box(carbon, -15.02, 6.93, z, .51, 7.64, 1.11);
    box(chalk, -13.26, 7.12, z, .88, Math.hypot(3.68, 6.45), .81, -Math.atan2(3.68, 6.45));
    box(tin, -13.92, 10.36, z, 7.8, .72, 1.2);
    box(carbon, -11.46, 9.98, z, 1.33, .34, 1.27);
  }
  mass(chalk, -14.42, 11.2, -8.04, 9.4, 1.08, 11.2);
  mass(black, -14.5, 12.66, -8.18, 8.48, 1.92, 10.14);
  mass(ivory, -14.7, 14.4, -8.28, 10.1, 1.68, 12.3);
  box(tin, -14.44, 13.65, -2.21, 9.88, .28, .85);
  box(ivory, -14.41, 11.29, -2.32, 9.48, .8, .53);
  box(signal, -10.39, 11.31, -2.027, 1.3, .75, .09);
  box(signal, -9.65, 11.31, -3.48, .09, .75, 2.89);
  box(chalk, -14.54, 15.42, -10.16, 7.3, .44, 6.74);
  box(carbon, -16.81, 15.95, -11.7, 2.34, .7, 2.82);

  // Recess the glass behind a projecting visor. Only a few occupied
  // stations have lamps, mounted high to avoid reflecting off the deck.
  for (let i = 0; i < 6; i++) {
    const x = -17.96 + 1.39 * i;
    box(carbon, x, 12.63, -2.99, 1.29, 1.67, .16, 0, .16);
    box(tin, x - .68, 12.63, -2.85, .091, 1.94, .54, 0, .16);
    if (i === 1 || i === 2 || i === 5) strip(task, x, 13.04, -2.82, .99, .136, .088);
  }
  for (let i = 0; i < 5; i++) {
    const z = -4.14 - i * 1.95;
    box(carbon, -10.17, 12.63, z, .22, 1.58, 1.8);
    box(tin, -10, 12.63, z - .93, .63, 1.89, .13);
    if (i < 2) strip(task, -10.03, 13.04, z, .09, .13, 1.48);
  }

  // The folded optical axis turns out over the approach. The barrel
  // stands proud of the head so the front baffle casts a deep shadow.
  box(tin, -24, 19.92, -12.5, 5.95, .32, 14.98);
  drum(carbon, -23.92, 20.33, -8.1, 4.01, .57, 4.01);
  drum(chalk, -23.92, 21.35, -8.1, 2.94, 1.56, 2.94);
  drum(black, -23.92, 22.17, -8.1, 3.13, .25, 3.13);
  box(ivory, -23.92, 23.69, -7.67, 3.59, 2.92, 4.15);
  box(chalk, -23.92, 24.95, -5.32, 3.62, .41, 1.13);
  drum(tin, -23.92, 23.58, -5.48, 2.48, .54, 2.48, 0, PI / 2);
  drum(black, -23.92, 23.58, -5.11, 2.14, .24, 2.14, 0, PI / 2);
  drum(carbon, -23.92, 23.58, -4.98, 1.49, .08, 1.49, 0, PI / 2);
  box(carbon, -22.1, 23.51, -8.52, .23, 1.86, 1.75);
  box(tin, -21.89, 23.51, -8.52, .22, 1.59, 1.57);

  for (const [x, z, height] of [[-26.28, -17.9, 5.71], [-21.89, -14.9, 3.59]]) {
    box(carbon, x, 20.39, z, .85, .67, .91);
    box(chalk, x, 20.09 + height / 2, z, .116, height, .116);
    box(tin, x, 21.65, z, .29, 2.18, .29);
    box(tin, x, 19.7 + height, z, 1.57, .11, .16);
    strip(signal, x, 20.15 + height, z, .17, .19, .17);
  }

  // A shielded freight lock sits under the bridge. Its lowered sill
  // runs out onto the raft, below the pilot's path through the seal.
  mass(carbon, -12.24, -3.2, -5.2, 8.6, 6.75, 14.48);
  mass(chalk, -12.15, .49, -5.08, 8.91, .73, 15.1);
  mass(tin, -12.29, -5.29, 3.67, 9.51, 2.68, 4.44);
  box(black, -12.13, -1.88, 2.08, 6.24, 3.93, .26);
  for (const s of sides) {
    const x = -12.13 + s * 1.32;
    box(tin, x, -2.11, 2.19, 2.58, 3.58, .19);
    box(chalk, x, -2.05, 2.31, 2.36, 2.96, .15);
    box(carbon, x, -1.27, 2.41, 1.61, .47, .12);
    box(signal, -12.13 + s * 2.91, -1.12, 2.27, .24, 1.42, .44);
    strip(task, x, .013, 2.87, 1.31, .126, .14);
  }
  box(tin, -12.13, .21, 2.67, 6.53, .31, 1.52);
  box(chalk, -12.13, -3.85, 4, 6.22, .25, 3.8);
}

function eastVault({ box, mass, strip, drum }) {
  // Pull the upper wall back behind the loading doors. The deep reveal
  // shelters the coolant mains and lets the crane reach their couplings.
  mass(carbon, 19.68, -.62, -13.1, 23.54, 11.56, 20.8);
  mass(black, 19.56, -2.04, -1.15, 23.32, 8.72, 3.2);
  mass(carbon, 19.4, -4.78, 1.98, 22.94, 3.24, 3.28);
  box(tin, 19.38, -3.08, 2.01, 23.14, .18, 3.48);
  box(black, 15.08, -2.94, 1.98, 10.55, .11, 3.4);

  // Unequal roof spans share a continuous structural deck. The outboard
  // lift gear needs more headroom and sits behind the loading line.
  mass(carbon, 19.47, 5.4, -10.45, 23.82, .64, 25.9);
  box(black, 16.54, 5.49, 2.91, 17.96, .54, 1.14);
  box(ivory, 16.52, 6.08, .1, 18.3, .86, 7.56);
  box(chalk, 16.52, 6.27, -13.78, 18.26, .48, 20.18);
  box(carbon, 16.65, 5.83, -13.68, 17.98, .38, 20.15);
  box(ivory, 28.58, 5.99, -10.88, 5.78, .66, 26.1);
  for (const x of [9.21, 20.93, 24.72]) {
    box(carbon, x, 4.86, .27, .52, .64, 5.99);
    box(tin, x, 4.37, -.49, .34, .43, 4.96, 0, -.27);
  }
  box(signal, 8.32, 6.08, 3.89, .74, .85, .07);
  box(black, 22.14, 6.08, 3.886, .09, .85, .045);
  mass(carbon, 26.04, 7.54, -15.34, 9.92, 2.54, 15.82);
  box(black, 26.12, 8.34, -7.18, 9.74, .71, .66);
  box(ivory, 26.31, 9.11, -14.71, 11.34, .75, 18.46);
  box(tin, 26.19, 8.71, -6.58, 10.84, .18, 1.94);
  box(chalk, 30.13, 7.57, -7.33, 1.87, 2.31, 1.47);
  for (const x of [22.04, 23.2, 24.36, 25.52]) {
    box(tin, x, 8.35, -6.82, .11, .7, .24, -.24);
  }

  // Separate sliding leaves land on a common recessed sill. The diagonal
  // stiffeners carry the free edges back to their top roller carriages.
  for (const s of sides) {
    const x = 15.1 + s * 2.56;
    box(carbon, x, -.38, .69, 5.02, 4.92, .52);
    box(black, x, .94, .99, 4.79, .09, .13);
    box(tin, x, -.61, 1.03, 5.99, .18, .16, s * .66);
    box(tin, 15.1 + s * 4.96, -.4, 1.2, .27, 5.04, .55);
    box(black, 15.1 + s * .19, -.39, 1.16, .29, 4.89, .42);
    box(chalk, 15.1 + s * .19, -.25, 1.4, .12, .86, .12);
    box(signal, 15.1 + s * 4.96, 1.48, 1.49, .28, .76, .08);
    box(tin, 15.1 + s * 3.31, -2.91, 2.21, .21, .13, 2.97);
  }
  box(carbon, 8.93, -.34, 1.2, 2.06, 5.65, 1.68);
  box(chalk, 8.67, -.28, 2.08, 1.28, 5.31, .24);
  box(carbon, 25.86, -.34, .93, 11.18, 5.54, 1.32);
  box(black, 26.68, -.28, 1.64, 6.9, 3.96, .18);
  for (let i = 0; i < 5; i++) {
    box(carbon, 26.68, 1.19 - i * .73, 1.86, 6.71, .53, .58, 0, -.45);
  }
  box(tin, 21.58, -.99, 1.64, 1.52, 3.91, .4);
  box(black, 21.58, .19, 1.86, .94, .67, .1);
  box(signal, 22.08, -1.21, 1.92, .1, .61, .16);

  // The narrow service walk doubles as the door track housing.
  box(carbon, 19.6, 2.39, .25, 23.74, .49, 4.76);
  box(tin, 19.56, 2.65, .31, 23.84, .1, 4.82);
  box(black, 19.58, 2.32, 2.65, 23.28, .18, .18);
  box(black, 19.52, 3.86, -2.56, 23.1, 2.49, .44);
  for (const [y, diameter] of [[3.26, .42], [4.15, .64]]) {
    drum(tin, 18.72, y, -.67, diameter, 19.04, diameter, PI / 2);
    for (const x of [11.92, 18.74, 23.35]) {
      drum(carbon, x, y, -.67, diameter + .19, .38, diameter + .19, PI / 2);
    }
  }
  for (const x of [9.36, 18.74, 27.89]) {
    box(carbon, x, 3.86, -1.5, 1.34, 2.41, 1.97);
    box(chalk, x, 3.84, -.37, 1.06, 2.28, .86);
    box(black, x, 3.65, .08, .78, .64, .12);
    box(tin, x, 3.68, .16, .38, .32, .14);
  }
  for (const [x, width] of [[10.77, 1.3], [16.93, 2.07], [26.46, 1.16]]) {
    box(black, x, 4.94, 1.67, width + .3, .38, .82);
    strip(task, x, 4.88, 2.08, width, .13, .12);
  }

  // A short guard protects access to the lift. Keep the pipe bay open
  // above the doors so replacement spools can come straight out.
  for (const x of [21.1, 24.24, 27.38, 30.52]) {
    box(tin, x, 3.2, 2.43, .09, 1.09, .1);
  }
  box(tin, 25.81, 3.72, 2.43, 9.58, .1, .11);
  box(tin, 25.81, 3.21, 2.43, 9.49, .06, .09);
}

function repairCrane({ box, mass, strip, drum }) {
  const axis = 22.5, z = 8.5;
  // Place inclined members by their pin centres so each end lands on a seat.
  function beam(colour, x0, y0, x1, y1, depth, gauge, plane = z) {
    const dx = x1 - x0, dy = y1 - y0;
    box(colour, (x0 + x1) / 2, (y0 + y1) / 2, plane,
      Math.hypot(dx, dy), gauge, depth, Math.atan2(dy, dx));
  }

  // The two buried shoes take the overturning load. Leave the passage
  // beneath the bearing open for access to the repository behind it.
  for (const side of sides) {
    const foot = axis + side * 3.65;
    mass(carbon, foot, -6.06, z, 3.16, 1.12, 4.8);
    box(tin, foot, -5.43, z, 2.8, .26, 4.23);
    box(black, foot, -4.91, z, 1.98, .84, 3.44);
    const shoulder = axis + side * .78;
    beam(carbon, foot, -4.94, shoulder, 9.86, 2.38, 1.19);
    for (const face of sides) {
      beam(side < 0 ? ivory : chalk, foot, -5.08, shoulder, 9.82,
        .34, 1.33, z + face * 1.31);
    }
    drum(tin, foot, -4.91, z, .65, 3.72, .65, 0, PI / 2);
  }
  box(tin, axis, 4.68, z, 3.76, .54, 2.24);
  beam(carbon, 20.8, 4.76, 23.32, 9.72, 1.04, .52);
  mass(carbon, axis, 9.7, z, 4.18, 1.18, 3.61);
  drum(tin, axis, 10.41, z, 3.45, .36, 3.45);
  drum(black, axis, 10.76, z, 3.14, .41, 3.14);

  // The running surface continues under the jib, clear of the upper stays.
  mass(carbon, 18.16, 11.47, z, 19.92, 1.1, 1.43);
  box(chalk, 18.16, 12.04, z, 20.04, .23, 1.75);
  box(tin, 14.62, 10.9, z, 12.8, .18, 1.86);
  for (const face of sides) {
    const plane = z + face * .77;
    box(ivory, 14.86, 11.61, plane, 12.8, .82, .26);
    beam(chalk, 10.41, 12.08, axis, 15.32, .16, .18, plane);
    beam(tin, 16.58, 12.08, axis, 15.32, .14, .14, plane);
    beam(carbon, axis, 15.32, 27.36, 12.08, .31, .32, plane);
    beam(ivory, 21.49, 11.46, axis, 15.34, .53, .63, plane);
    beam(tin, 23.53, 11.46, axis, 15.34, .46, .4, plane);
  }
  for (const x of [10.41, 16.58, 27.36]) box(carbon, x, 12.18, z, .52, .37, 2.04);
  drum(carbon, axis, 15.32, z, .85, 2.33, .85, 0, PI / 2);
  drum(chalk, axis, 15.32, z, .49, 2.42, .49, 0, PI / 2);
  box(signal, 8.25, 11.5, z, .45, 1.37, 1.98);

  // A short stack of ballast slabs hangs in a cradle under the tail.
  mass(black, 26.94, 10.25, z, 3.35, 3.44, 2.58);
  for (let i = 0; i < 3; i++) {
    box(i === 0 ? tin : chalk, 26.94, 9.02 + i * .97, z, 3.54, .89, 2.89);
  }
  for (const face of sides) {
    box(carbon, 27.36, 10.35, z + face * 1.48, .47, 3.56, .23);
  }
  box(carbon, 26.94, 8.55, z, 3.74, .24, 3.26);

  // The trolley carries a twin-fall hoist. Keep the unloaded gripping
  // jaws open and parked outboard of the pilot's approach corridor.
  const trolley = 9.96;
  box(black, trolley, 10.54, z, 2.24, .67, 2.12);
  drum(tin, trolley, 10.04, z, 1.04, 1.89, 1.04, 0, PI / 2);
  for (const side of sides) {
    box(chalk, trolley, 10.27, z + side * 1.1, 2.08, 1.22, .24);
    box(tin, trolley + side * .47, 7.53, z, .108, 5.04, .108);
  }
  strip(task, trolley, 9.78, z + 1.225, .68, .13, .07);
  drum(black, trolley, 5.04, z, 1.03, .88, 1.03, 0, PI / 2);
  for (const side of sides) {
    box(signal, trolley, 5.04, z + side * .47, 1.29, 1.08, .23);
    const elbow = trolley + side * .73;
    beam(tin, trolley + side * .34, 4.77, elbow, 3.82, .46, .29);
    beam(ivory, elbow, 3.93, trolley + side * .43, 3.53, .54, .27);
  }
  drum(tin, trolley, 5.04, z, .43, 1.24, .43, 0, PI / 2);
}

function receivingHall({ box, mass, strip, drum }) {
  // A low transverse bunker joins the archives. Both ends of the radiator
  // seat on pivots above the raft, behind the two very different rooflines.
  mass(carbon, 0, -4.91, -7.24, 16.2, 3.66, 20.48);
  mass(black, 0, .24, -5.12, 14.8, 6.88, 12.22);
  for (const s of sides) {
    const bearing = 13.3 * s;
    mass(carbon, bearing, -.98, -2.14, 2.14, 4.78, 3.47);
    box(tin, bearing, 1.03, -.52, 2.45, 1.16, 2.36);
    drum(black, bearing, 1.34, .73, 1.53, .71, 1.53, 0, PI / 2);
    drum(chalk, bearing, 1.34, 1.09, .92, .28, .92, 0, PI / 2);

    // The runway blades pass through sprung buffers. A tall replaceable
    // cheek guards each ram from the outwash at the end of a descent.
    const x = s * 6.58;
    mass(carbon, x, .32, .6, 1.88, 7.53, 5.39);
    box(black, x, 2.38, 3.25, .95, 1.37, .74);
    box(s < 0 ? chalk : ivory, x + s * .68, .46, 3.43, .43, 6.99, 1.13);
    box(signal, x + s * .68, 2.25, 4, .43, 1.17, .06);
    drum(tin, x, -.28, 3.27, .46, 4.94, .46);
    drum(black, x, -1.68, 3.29, .85, 2.29, .85);
    drum(chalk, x, -.61, 3.29, .92, .18, .92);
    box(black, x, 3.26, 3.18, 1.14, .47, 1.27);
    strip(task, x, 3.23, 3.81, .93, .13, .14);

    // Slab doors retract into the side pockets. The drive heads remain
    // behind their rubber bump rails, outboard of the pressure coupling.
    const door = s * 4.15;
    mass(carbon, door, .24, 1.53, 3.19, 6.56, 1.68);
    box(s < 0 ? chalk : tin, door, .24, 2.41, 2.69, 6.38, .42);
    box(black, s * 5.31, .24, 2.67, .32, 6.03, .32);
    box(tin, s * 5.3, .24, 2.79, .145, 5.85, .14);
    for (const y of [-2.02, 2.43]) {
      box(carbon, door, y, 2.7, 2.74, .38, .27);
      box(black, s * 3.07, y, 2.89, .61, .73, .39);
      drum(tin, s * 3.07, y, 3.1, .35, .2, .35, 0, PI / 2);
      box(black, s * 5.29, y, 2.86, .58, .59, .38);
    }
    box(black, s * 3.34, .5, 2.83, 1.55, 1.55, .52);
    box(carbon, s * 3.26, .5, 3.09, 1.39, 1.32, .34);
    for (const y of [.08, .92]) {
      drum(tin, s * 3.84, y, 3.25, .22, 1.93, .22, PI / 2);
      drum(carbon, s * 4.35, y, 3.25, .46, 1.42, .46, PI / 2);
      drum(chalk, s * 3.76, y, 3.25, .49, .14, .49, PI / 2);
      box(black, s * 4.87, y, 2.94, .42, .56, .76);
    }
    // The braking brackets have their own black backing. Leave their
    // faces at z=3.49 to clear all three windows of the animated lights.
    box(black, s * 2.48, .5, 2.11, .63, 1.92, 2.53);
    box(carbon, s * 2.5, .5, 3.39, .59, 1.39, .2);
    for (const y of [-.25, 1.25]) box(ivory, s * 2.48, y, 3.42, .62, .14, .26);
    box(signal, s * 2.82, .5, 3.24, .15, 1.63, .37);
  }

  // The overhead transfer beam runs out over the western truck. A gap
  // between the two girders exposes the traveller and its suspended brake.
  mass(carbon, -.13, 3.91, -1.81, 15.18, .91, 10.59);
  mass(black, .04, 4.78, -.17, 14.29, 1.02, 4.83);
  mass(ivory, -1.15, 6.1, -.09, 17.16, 1.64, 8.63);
  box(tin, -.15, 5.24, 3.68, 15.24, .19, 1.25);
  box(black, -.15, 4.38, 3.53, 14.88, .22, 1.37);
  for (const x of [-6.8, -3.64, .05, 2.32, 6.86]) {
    box(tin, x, 4.79, 2.96, .23, .91, 1.64);
  }
  box(carbon, -4.97, 4.59, 3.87, 2.15, 1.24, 1.39);
  box(signal, -4.97, 4.65, 4.51, 1.94, .84, .31);
  for (const x of [-5.57, -4.37]) drum(black, x, 4.65, 4.69, .44, .16, .44, 0, PI / 2);
  box(tin, -5.01, 3.94, 3.76, .82, .63, 1.12);
  box(black, -4.97, 3.66, 3.77, 1.34, .32, 1.25);
  strip(task, -4.97, 3.6, 4.39, .85, .1, .08);
  for (const x of [-7.28, .17, 3.92]) box(carbon, x, 6.1, 4.231, .059, 1.63, .034);
  box(signal, -8.85, 6.1, 4.22, 1.49, 1.63, .08);

  // The bay number is stencilled on the last shield, above the door
  // travel. The flat bars are part of the metal batch like the paint below.
  for (const y of [5.61, 6.59]) {
    box(carbon, 5.24, y, 4.234, .65, .155, .032);
    box(carbon, 6.21, y, 4.234, .78, .155, .032);
  }
  for (const x of [4.94, 5.54]) box(carbon, x, 6.1, 4.234, .16, .87, .032);
  box(carbon, 6.52, 6.4, 4.234, .16, .34, .032);
  box(carbon, 6.214, 6.1, 4.234, .78, .16, .032, .45);
  box(carbon, 5.9, 5.8, 4.234, .16, .34, .032);

  // An external service platform reaches the drive on the west side.
  // The access stair rises from the freight lock, clear of both rails.
  mass(carbon, -8.25, 2.03, .76, 1.61, 4.45, 4.94);
  box(tin, -8.69, 3.32, 3.54, 3.16, .22, 2.85);
  for (const x of [-10.1, -8.71, -7.37]) {
    box(chalk, x, 3.93, 4.86, .068, 1.17, .068);
    box(carbon, x, 2.68, 3.69, .17, .16, 2.61, 0, -.46);
  }
  for (const y of [3.91, 4.5]) box(chalk, -8.74, y, 4.86, 2.81, .074, .07);
  for (let i = 0; i < 10; i++) {
    box(tin, -12.92 + .28 * i, .97 + .245 * i, 3.95, .34, .082, 1.31);
  }
  const angle = Math.atan2(2.45, 2.8);
  for (const z of [3.34, 4.56]) {
    box(carbon, -11.64, 1.94, z, 3.89, .27, .16, angle);
    box(chalk, -11.64, 3.05, z, 3.81, .072, .069, angle);
    for (const i of [0, 4, 9]) box(tin, -12.92 + .28 * i, 1.34 + .245 * i, z, .057, 1.2, .057);
  }
  mass(carbon, -13.97, .64, 3.32, 2.92, .47, 3.05);
  box(black, -13.97, .24, 2.47, 2.76, .63, .87);
}

function captureBay({ box, strip, drum, rim }) {
  // The ship meets a pressure coupling, recessed far inside the sliding
  // shutters. The four triangular gussets transfer its load into the wall.
  box(black, 0, .26, 1.53, 5.34, 6.42, 1.46);
  for (const s of sides) {
    box(carbon, s * 2.02, .46, 2.38, .38, 6.11, .49);
    for (const edge of sides) {
      const y = .5 + edge * 1.85;
      box(tin, s * 1.62, y, 2.58, 1.69, .42, .64, -s * edge * PI / 4);
      box(carbon, s * 1.89, y, 2.87, .62, 1.02, .52);
      drum(chalk, s * 1.89, y, 3.14, .29, .11, .29, 0, PI / 2);
    }
  }
  function face(colour, radius, depth, z) {
    drum(colour, 0, .5, z, 2 * radius, depth, 2 * radius, 0, PI / 2);
  }
  face(carbon, 1.95, .86, 2.65);
  face(tin, 1.81, .28, 3.12);
  face(black, 1.73, .26, 3.28);
  rim(carbon, 0, .5, 3.36, 1.69, 1.69, 2.1);
  face(carbon, 1.1, .22, 3.49);
  face(black, .54, .14, 3.64);
  face(tin, .37, .19, 3.76);
  face(black, .29, .14, 3.91);
  rim(tin, 0, .5, 3.97, .256, .256, .48);
  face(0x283331, .141, .037, 3.99);
  face(black, .117, .017, 4.012);
  strip(ice, 0, .5, 4.022, .057, .057, .014);

  // Each shoe has a recessed amber indicator uncovered by closure. A
  // machined slide carries the nose up to the central pin without contact.
  for (let i = 0; i < 6; i++) {
    const a = i * PI / 3, c = cos(a), s = sin(a);
    box(black, .796 * c, .5 + .796 * s, 3.61, .73, .43, .06, a);
    for (const edge of sides) {
      const x = .825 * c - edge * .208 * s, y = .5 + .825 * s + edge * .208 * c;
      box(tin, x, y, 3.673, .69, .066, .19, a);
      box(chalk, x, y, 3.764, .68, .035, .026, a);
    }
    strip(amber, .971 * c, .5 + .971 * s, 3.647, .12, .213, .042, a);
  }

  // All moving parts are contiguous, so the drive only uploads its own
  // transforms. The six dogs rotate first, then the fingers close radially.
  const parts = [];
  function moving(colour, a, r, z, w, h, d, rotor = false) {
    const index = box(colour, r * cos(a), .5 + r * sin(a), z, w, h, d, a);
    parts.push({ index, a, r, z, w, h, d, rotor });
  }
  for (let i = 0; i < 6; i++) {
    const a = i * PI / 3;
    moving(carbon, a, 1.35, 3.48, .4, .7, .17, true);
    moving(i % 3 ? chalk : ivory, a, 1.41, 3.61, .328, .612, .16, true);
    moving(black, a, 1.451, 3.686, .123, .3, .027, true);
    moving(tin, a, 1.45, 3.7, .077, .142, .023, true);
    moving(black, a, .98, 3.743, .39, .334, .145);
    moving(ivory, a, .962, 3.846, .396, .323, .118);
    moving(signal, a, .839, 3.918, .087, .291, .062);
    moving(tin, a, 1.072, 3.912, .084, .195, .038);
  }
  return colletDrive(parts);
}

function colletDrive(parts) {
  const span = { start: 16 * parts[0].index, count: 16 * parts.length };
  const pose = new THREE.Matrix4();
  let travel = 0, previous = null;
  return function receive(matrix, time, distance, reduced, clear) {
    // Use the pilot's actual clearance. A late correction can engage or
    // release the jaws, but never move the ship or change the verdict.
    const valid = clear && Number.isFinite(distance) && distance >= 0;
    const target = valid ? 1 - smoothstep(distance, 0, 9) : 0;
    const dt = previous === null ? 0 : min(.1, max(0, time - previous));
    previous = reduced ? null : time;
    if (target === travel) return;
    // Freeze between endpoints on pause or a preference change. Contact
    // still settles the jaws even if motion is disabled for the whole run.
    const approaching = distance > 0 && distance < 9;
    if (approaching && (reduced ? valid : dt === 0)) return;
    const slew = !reduced && approaching ? 1.6 * dt : 1;
    travel = max(travel - slew, min(target, travel + slew));
    const turn = PI / 12 * smoothstep(travel, 0, .8);
    const grip = .38 * smoothstep(travel, .49, 1);
    for (let i = 0; i < parts.length; i++) {
      const { index, a, r, z, w, h, d, rotor } = parts[i];
      const angle = rotor ? a + turn : a;
      const radius = rotor ? r : r - grip;
      const c = cos(angle), s = sin(angle);
      pose.set(c * w, -s * h, 0, radius * c,
        s * w, c * h, 0, .5 + radius * s,
        0, 0, d, z,
        0, 0, 0, 1);
      pose.toArray(matrix.array, 16 * index);
    }
    // The renderer consumes the range after each upload. Reuse its storage.
    matrix.updateRanges[0] = span;
    matrix.needsUpdate = true;
  };
}

const mastX = 6.85;
const gateSpacing = 10, gateCount = 9, threshold = 43;

function foundations({ mass, box }, position, columns, dz) {
  for (const side of sides) {
    const x = side * mastX;
    let col = 0;
    while (col < columns - 2 && position.getX(col + 1) < x) col++;
    const left = position.getX(col);
    const u = (x - left) / (position.getX(col + 1) - left);
    for (let i = 0; i < gateCount; i++) {
      const z = threshold + gateSpacing * i;
      // Match the diagonal of the terrain mesh so opposite masts may sit
      // on a crater rim and floor while their lamps share one datum.
      const row = (z - position.getZ(0)) / dz;
      const v = row % 1;
      const k = (row - v) * columns + col;
      const a = position.getY(k), b = position.getY(k + 1);
      const c = position.getY(k + columns), d = position.getY(k + columns + 1);
      const base = u + v <= 1 ? a + (b - a) * u + (c - a) * v :
        d + (c - d) * (1 - u) + (b - d) * (1 - v);

      // Socket cast into a buried footing, with a removable dust cover.
      mass(carbon, x, base - .87, z, .92, 2.2, 1.12);
      box(chalk, x, base + .25, z, .99, .12, 1.18);
      box(tin, x, base + .55, z, .39, .51, .52);
    }
  }
}

function approachGates({ box, mass, strip, drum }) {
  for (const side of sides) {
    const x = side * mastX;
    for (let i = 0; i < gateCount; i++) {
      const z = threshold + gateSpacing * i;
      const height = i === 0 ? .45 : -1.38;
      const length = i === 0 ? 1.71 : 1.28;
      const centre = x - side * (length / 2 - .28);
      const light = i === 0 ? amber : ice;

      // The buried stalk reaches below the deepest bowl. A cross-pin
      // supports the cantilever without a brace across the sight line.
      mass(tin, x, (height - 16.25) / 2, z, .17, height + 15.75, .28);
      drum(carbon, x, height - .31, z, .36, .42, .36, PI / 2);
      mass(black, centre, height, z + .09, length, .46, .43);
      // The ceramic visor flares upward towards the approaching pilot.
      // Leave the inboard end open for the oblique view at each flyby.
      box(ivory, centre, height + .279, z + .128, length + .12, .074, .66, 0, -.24);
      box(i === 0 ? signal : chalk, x + side * .248, height - .024, z + .054,
        .094, .55, .52);
      for (const band of sides) {
        strip(light, centre, height + band * .12, z + .34, length - .191, .14, .085);
      }

      // Single, double and triple range marks at 60 m, 30 m and the lip.
      if (i % 3 !== 0) continue;
      const marks = 3 - i / 3;
      mass(black, x, height - .21 - .3 * marks, z + .22, 1.04, .6 * marks, .2);
      for (let j = 0; j < marks; j++) {
        strip(light, x, height - .51 - j * .6, z + .36, .87, .21, .1);
      }
    }
  }
}

function arrestorDeck({ box, mass, strip, drum, shade }) {
  const span = threshold - 3, middle = threshold - span / 2;
  const rail = z => 1.96 - .1 * (z - 6);
  const rake = Math.atan(.1); // One metre of rise in ten metres of travel.
  const length = (span - .08) / cos(rake);

  // The leading edge is a replaceable crush beam ahead of the deep keel.
  // Leave the centre span open underneath, in silhouette against the dust.
  mass(black, 0, -3.55, middle, 13.56, 1.22, span);
  mass(carbon, 0, -4.28, middle, 10.8, .34, span - .16);
  box(tin, 0, -4.36, threshold - .04, 10.94, .1, .21);
  for (const side of sides) {
    const x = side * 5.52;
    for (let i = 0; i < 6; i++) {
      const z = 6 + 7.03 * i;
      mass(carbon, x, -5.37, z, 1.61, 2.52, 2.28);
      box(black, x, -6.28, z, 2.44, .69, 3.18);
      box(tin, x, -4.56, z, 1.84, .25, 2.6);
      box(chalk, x - side * .36, -5.36, z + 1.16, .72, 1.19, .12);
    }
    box(carbon, 3.24 * side, -3.56, threshold, 6.39, 1.04, .22);
    box(black, 4.65 * side, -3.55, threshold + .1, 2.31, .62, .12);
    box(tin, 4.64 * side, -3.42, threshold + .16, 1.87, .16, .07);
    box(signal, 6.13 * side, -3.56, threshold + .12, .38, .91, .14);

    // An exposed guide blade rides in deep sockets. Alternate high and low
    // webs let the low sun reach the bed between the taller bearing blocks.
    const track = side * 6.58;
    box(carbon, track, rail(middle) - .08, middle, .4, .56, length, 0, rake);
    box(tin, track, rail(middle) + .2, middle, .45, .09, length, 0, rake);
    box(black, side * 6.36, rail(middle) - .025, middle, .095, .22, length, 0, rake);
    box(tin, side * 6.29, rail(middle) - .116, middle, .095, .062, length, 0, rake);
    for (let i = 0; i < 6; i++) {
      const z = 6 + 7.03 * i;
      const y = rail(z), height = y + 2.68;
      const web = i === 0 || i === 2 ? 2.54 : .68;
      mass(carbon, side * 6.43, -2.97 + height / 2, z, .7, height, web);
      box(black, side * 6.31, -2.75, z, .94, .42, web + .38);
      if (web > 1) {
        box(chalk, side * 6.06, -2.55 + (height - .73) / 2, z,
          .16, height - .73, web - .13);
        box(tin, side * 6.35, -2.72 + height / 2, z + web / 2, .61, height - .48, .15);
        box(signal, side * 6.04, y - .93, z + .65, .23, .37, .61);
      }
      box(black, track, y + .197, z, .53, .26, .98, 0, rake);
      strip(amber, track, y + .357, z, .2, .08, .46, 0, rake);
    }

    // Preserve the open sightline along both moving light channels all the
    // way to the stop. Their lenses sit proud of the black ceramic liners.
    box(black, side * 4.17, -2.872, middle, .94, .164, span);
    box(tin, side * 4.69, -2.88, middle, .1, .18, span);
    box(ivory, side * 3.55, -2.88, middle, .21, .17, span);
    for (let j = 0; j < 10; j++) {
      const z = 5 + 4 * j;
      const bed = shade(side * 1.73, -2.836, z) < .48 ? black : carbon;
      box(bed, side * 1.728, -2.901, z, 3.406, .13, 3.955);
      box(carbon, side * 5.745, -2.897, z, 1.96, .15, 3.95);
      box(black, side * 5.17, -2.814, z + 1.3, .53, .024, .24);
      box(tin, side * 5.17, -2.803, z + 1.3, .31, .037, .054);
    }

    // Broad aiming blocks shorten towards the stop. The outer threshold
    // bars turn down the face so they survive a nearly edge-on approach.
    for (const z of [13, 21, 29, 37]) {
      box(ivory, side * 2.82, -2.834, z, .49, .053, (z - 1) * .068);
    }
    box(ivory, side * 1.97, -2.834, 9, 2.53, .053, .32);
    for (const lane of [.83, 1.89, 2.95]) {
      box(ivory, side * lane, -2.831, threshold - .88, .59, .068, 1.98);
      box(ivory, side * lane, -3.17, threshold + .11, .59, .74, .096);
    }
  }

  // A pair of cable reels feed the port guide. Their hoods bolt to the
  // outer bearing plates, leaving the inboard hubs exposed for service.
  for (const z of [6.91, 9.47]) {
    mass(black, -5.54, -2.21, z, 1.39, 1.34, 2.28);
    box(carbon, -6.29, -1.48, z, .21, 2.46, 1.06);
    box(tin, -6.24, -.36, z, .22, .27, 1.26);
    drum(tin, -5.62, -1.11, z, 1.46, 1.13, 1.46, PI / 2);
    for (const x of [-6.12, -5.08]) {
      drum(carbon, x, -1.11, z, 1.83, .12, 1.83, PI / 2);
    }
    drum(signal, -5.01, -1.11, z, .63, .23, .63, PI / 2);
    box(chalk, -5.57, -.2, z, 1.35, .19, 1.43);
    box(tin, -5.73, -.4, z + .79, 1.02, .17, .75, 0, .64);
  }

  // The opposite carriage encloses its hydraulic pack behind two lift-off
  // panels. Leave a narrow inspection slit beneath the overhanging cap.
  mass(carbon, 5.59, -1.87, 19.78, 1.57, 2.07, 5.18);
  box(black, 5.58, -.78, 19.78, 1.52, .36, 5.03);
  box(chalk, 5.53, -.57, 19.78, 1.62, .16, 5.27);
  for (const z of [18.5, 21.06]) {
    box(ivory, 4.81, -1.89, z, .15, 1.67, 2.48);
    box(black, 4.73, -1.37, z + .75, .075, .16, .43);
  }
  box(signal, 5.13, -1.82, 22.4, .48, 1.62, .16);
  for (let i = 0; i < 5; i++) {
    box(black, 5.78, -1.22 - .22 * i, 22.38, .65, .105, .2, 0, .28);
  }
  strip(task, 5.24, -.787, 22.32, .64, .064, .16);
}

function runway(group, factory) {
  arrestorDeck(factory);
  approachGates(factory);
  const stop = 9;
  const deckPairs = (threshold - stop) / 2;
  const lights = new THREE.InstancedMesh(new THREE.BoxGeometry(),
    new THREE.MeshBasicMaterial(), 2 * (deckPairs + 3));
  lights.name = 'Lunar approach centreline cues';
  const matrix = new THREE.Matrix4();
  function pair(i, x, y, z, width, height, depth) {
    matrix.makeScale(width, height, depth);
    for (const side of sides) {
      lights.setMatrixAt(i * 2 + (side > 0 ? 1 : 0), matrix.setPosition(side * x, y, z));
    }
  }
  for (let i = 0; i < deckPairs; i++) {
    pair(i, 4.17, -2.705, stop + 1 + i * 2, .56, .17, 1.31);
  }
  // Transfer the three pairs behind the stop to the capture shoes. The
  // pilot can still see brake state after the deck drops below the dash.
  pair(deckPairs, 2.5, .5, 3.524, .13, .78, .06);
  pair(deckPairs + 1, 2.43, .04, 3.524, .27, .14, .06);
  pair(deckPairs + 2, 2.43, .96, 3.524, .27, .14, .06);
  group.add(lights);
  const colour = new THREE.Color();
  let staticBrake;
  function update(time, braking, reduced) {
    if (reduced && staticBrake === braking) return;
    staticBrake = reduced ? braking : undefined;
    for (let i = 0; i < lights.count / 2; i++) {
      // The base signal stays lit even at the lowest point of the sweep.
      const phase = (i / deckPairs + time * .46) % 1;
      const pulse = reduced || i >= deckPairs ? 0 : 2.3 * exp(-95 * (phase - .5) ** 2);
      colour.set(braking ? amber : ice).multiplyScalar(1.42 + pulse);
      lights.setColorAt(i * 2, colour);
      lights.setColorAt(i * 2 + 1, colour);
    }
    lights.instanceColor.needsUpdate = true;
  }
  update(0, false, true);
  lights.instanceColor.setUsage(THREE.DynamicDrawUsage);
  return update;
}

export function createLunarApproach(scene, shadows = false) {
  const group = new THREE.Group();
  group.name = 'Vesper data vault · Approach 02';
  scene.add(group);
  const sky = createLunarSky(scene);
  const random = sequence();
  const dust = grit(random);
  const factory = yard(group, dust, shadows);
  westVault(factory);
  eastVault(factory);
  repairCrane(factory);
  receivingHall(factory);
  const receive = captureBay(factory);
  radiatorCrown((color, x, y, z, w, h, d, turn, lamp) => {
    const part = lamp ? factory.strip : factory.box;
    const scale = 1.82;
    part(color, x * scale, y * scale + 3.5, z * scale - .45,
      w * scale, h * scale, d * scale, turn);
  });
  const lamps = runway(group, factory);
  valley(group, factory, dust, random, shadows);
  const cladding = factory.finish();
  if (shadows) {
    for (const mesh of group.children) {
      if (mesh.isInstancedMesh && mesh.material.isMeshStandardMaterial) {
        mesh.castShadow = mesh.receiveShadow = true;
      }
    }
  }
  return {
    update(time, flight, reduced, withinClearance = false) {
      const seconds = !reduced && Number.isFinite(time) ? Math.max(0, time) : 0;
      sky.update(seconds, reduced);
      lamps(seconds, flight?.braking === true, reduced);
      receive(cladding, seconds, flight?.range, reduced, withinClearance);
    },
  };
}
