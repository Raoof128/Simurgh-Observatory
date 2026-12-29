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
const west = sun.x / sun.z, rise = -sun.y / sun.z;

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
      if (y >= b.top || x < b.left - 1.5 || z < b.back - 1.5) continue;
      const dx = max(b.left - x, x - b.right, 0);
      const dz = max(b.back - z, z - b.front, 0);
      const dy = max(0, b.bottom - y);
      const contact = .54 + .46 * smoothstep(dx * dx + dy * dy + dz * dz, 0, 2.25);
      // High resolves the same silhouette in the sun view. Leave only
      // the contact term here so its direct shadow is counted once.
      if (shadows) { light = min(light, contact); continue; }
      const enter = max(0, (x - b.right) / west, z - b.front, (b.bottom - y) / rise);
      const leave = min((x - b.left) / west, z - b.back, (b.top - y) / rise);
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
  const basalt = new THREE.Color(0x636878), feldspar = new THREE.Color(0xe9ddc9);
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
      // From the flight line, the lower shoulders pass by before the high
      // rim. The same survey cuts reappear beyond the containment rail.
      const radius = max(abs(x), -z * .77);
      const wall = smoothstep(radius + bed * 12, 23, 86);
      const saddle = .37 + .63 * smoothstep(abs(x), 16, 65);
      const cross = 20 + .145 * x, along = 20 + .132 * z;
      const valley = littrow(cross + .83 * bed, along - 1.18 * fracture);
      const scarp = hadley(16 + .155 * abs(x) - 5 * bed, 18 + .133 * z);
      const shelf = smoothstep(radius + 8 * bed, 32, 49) - smoothstep(radius, 49, 66);
      const buttress = littrow(20 + .112 * x, 23 - .209 * z - .04 * x);
      const front = 13 + 27 * valley + 9 * bed - 8 * fracture + 1.7 * chips;
      const tooth = 4 + 24 * buttress + 5.4 * bed;
      const rear = 16 + 28 * scarp + 8 * bed - 5.1 * fracture + 1.84 * chips;
      const outer = smoothstep(radius, 90, 122);
      const crest = saddle * (max(front, tooth) * (1 - outer) + outer * rear);
      const pass = x < 0 ? 3 + .84 * abs(x) * rise / west : 4 + .526 * x;
      const massif = min(crest, pass + 2.6 * bed - 2.6 * fracture);
      let height = -6.85 + wall * massif + .76 * bed - .38 * fracture + .19 * chips;
      height += shelf * (2.1 + 4 * bed + 3.7 * buttress - 2.6 * fracture);
      let albedo = .79 + .25 * bed + .27 * chips - .22 * outer;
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
      // Grade the footings under each bank and the raised landing deck.
      // The apron blends back into the crater bowls beyond the last pier.
      const bank = max(abs(x) - 31, -z - 26, z - 13);
      const apron = max(abs(x) - 7.1, z - 43, -z);
      const cut = 1 - smoothstep(min(bank, apron), 0, 4.6);
      height += (-6.4 + .05 * sin(3.7 * z + x) - height) * cut;
      height = min(height, -5.15 + 40 * channel);
      position.setXYZ(k, x, height, z);
      uv.setXY(k, x / 8 + bed * .3, z / 8 + fracture * .17 + height * .039);
      if (abs(x) > 8 && abs(x) < 69 && z > 8 && z < 133 && random() < .055 + chalk * .18) {
        const size = .13 + (1.22 + .68 * chalk) * (random() ** 4);
        const paint = random() < .45 ? 0x898078 : 0x4a515e;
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
      const ridge = smoothstep(height, -4, 16) * (.58 + .22 * vein);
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
  for (let j = 0; j < rows; j++) {
    let left = 0;
    for (let i = 0; i < columns; i++) {
      const k = j * columns + i, x = position.getX(k), y = position.getY(k);
      const probe = x - west * dz;
      let light = shade(x, y, position.getZ(k));
      // Carry the exposed part of a block into the next scan line only.
      // This gives scattered basalt long shadows without self-occlusion.
      horizon[k] = shadows ? y : y + max(0, blocks[k] - .36);
      if (j && probe >= position.getX(0)) {
        while (left + 1 < i && position.getX(left + 1) < probe) left++;
        const x0 = position.getX(left);
        const fraction = (probe - x0) / (position.getX(left + 1) - x0);
        const q = (j - 1) * columns + left;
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
      colours.setXYZ(k, colours.getX(k) * light, colours.getY(k) * (.94 * light + .06),
        colours.getZ(k) * (.84 * light + .16));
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

const ivory = 0xe1d9c5, copper = 0xc57741, brass = 0xf1b75d, carbon = 0x161d27;
const stone = 0x909499, navy = 0x24384b, black = 0x070c14, tin = 0x607583;
const amber = 0xffac45, ice = 0x88f5ff, signal = 0xe94223;

function repository({ box, mass, strip, drum, rim }) {
  const exchangerZ = -13.2, lift = 6.2, reach = 3.45;
  // Cant the exchangers outboard to separate the two dishes from the crown
  // until the braking line. Their feet still stand on the outer vaults.
  function exchanger(base, roof, side) {
    const x = base + side * reach;
    const z = exchangerZ, y = roof + lift + 3.1;
    const length = Math.hypot(lift, reach), angle = -side * Math.atan2(reach, lift);
    for (const s of sides) {
      const foot = base + s * 2.77, mid = foot + side * reach / 2;
      box(navy, mid, roof + lift / 2, z, .56, length, 2.68, angle);
      box(ivory, foot, roof + .5, z, 1.06, .56, 3.02);
      drum(copper, mid - s * .58, roof + lift / 2, z + .9, .49, length, .49, angle);
      box(ivory, (foot + x) / 2, roof + 2.41, z + 1.31, .35,
        Math.hypot(x - foot, 4.82), .41, -Math.atan2(x - foot, 4.82));
    }
    // The cooling lines enter a recessed header. A short rear barrel
    // leaves the rim overhanging the supports in the oblique runway view.
    mass(carbon, x, y, z - .72, 5.8, 5.8, 2.24);
    drum(tin, x, y, z - .89, 8.48, 1.85, 8.48, 0, PI / 2);
    drum(copper, x, y, z - .04, 8.84, .37, 8.84, 0, PI / 2);
    drum(black, x, y, z + .41, 8.52, .58, 8.52, 0, PI / 2);
    // Each fixed, folded cooling panel widens towards the outer rail.
    // The exposed edge faces the sky, the darker return carries coolant.
    for (let i = 0; i < 12; i++) {
      const a = (i + .5) * PI / 6, c = cos(a), s = sin(a);
      box(0x214560, x + 1.92 * c, y + 1.92 * s, z + 1.05,
        1.73, 1.08, .25, a, side * .81, -.23);
      box(0x467c92, x + 3.35 * c, y + 3.35 * s, z + 1.41,
        1.77, 1.78, .23, a, side * .81, -.31);
      box(0xc7d9da, x + 3.34 * c - side * .56 * s, y + 3.34 * s + side * .56 * c,
        z + 2.02, 1.85, .14, .17, a, side * .81, -.31);
    }
    // Segmented ceramic shroud. Three raised saddles carry converging
    // braces to the nose, with a visible gap above the fins between them.
    for (let i = 0; i < 24; i++) {
      const a = (i + 2) * PI / 12, c = cos(a), s = sin(a);
      const saddle = i % 8 === 0;
      box(i % 2 ? navy : lapis, x + 4.31 * c, y + 4.31 * s, z + .97,
        .5, 1.17, 2.06, a);
      box(saddle ? copper : ivory, x + 4.39 * c, y + 4.39 * s, z + 2.04,
        saddle ? .94 : .65, 1.14, saddle ? .94 : .47, a, 0, .28);
      if (!saddle) continue;
      box(gold, x + 2.6 * c, y + 2.6 * s, z + 2.79, 3.8, .21, .32, a, 0, .31);
      strip(amber, x + 4.39 * c, y + 4.39 * s, z + 2.555, .27, .65, .12, a, 0, .28);
    }
    rim(0xbb864b, x, y, z + 2.27, 4.037, 4.037, 2.81);
    drum(navy, x, y, z + 1.86, 2.55, 2.56, 2.55, 0, PI / 2);
    drum(brass, x, y, z + 3.18, 2.22, .37, 2.22, 0, PI / 2);
    drum(lapis, x, y, z + 3.51, 1.86, .5, 1.86, 0, PI / 2);
    drum(0xc7d9da, x, y, z + 3.76, .95, .2, .95, 0, PI / 2);
    drum(lapis, x, y, z + 3.89, .711, .156, .711, 0, PI / 2);
    drum(brass, x, y, z + 3.976, .336, .11, .336, 0, PI / 2);
  }

  for (const side of sides) {
    for (let bay = 0; bay < 3; bay++) {
      const x = side * (11 + 7.55 * bay);
      const z = -.5 - 4.2 * bay;
      const h = [9.65, 6.25, 3.35][bay];
      mass(carbon, x, (h - 8) / 2, z - 8, 7.4, h + 8, 16);
      box(steelTint(bay), x, h, z - 7.56, 7.54, .58, 17.58);
      box(brass, x, h - .29, z + 1.18, 7.36, .23, .43, 0, .49);
      box(black, x, h - 1.13, z + .22, 7.04, 1.52, .52);
      // A recessed observation gallery wraps the front of each cold aisle.
      // A few dark panes break the luminous line without animation.
      for (let i = -4; i <= 4; i++) {
        const wx = x + i * .73;
        const lit = (i * side + 2 * bay + 4) % 6 !== 0;
        box(navy, wx, h - 1.02, z + .51, .68, .96, .14, 0, .16);
        if (lit) {
          strip(bay === 1 ? 0x86b4ce : 0xffc273, wx, h - .9, z + .608, .59, .55, .08, 0, .16);
        }
        box(tin, wx + .336, h - 1.02, z + .73, .068, 1.03, .46, 0, .16);
      }
      box(steelTint(bay), x, h - 1.64, z + .52, 7.05, .22, 1.28);
      // Four cassette stacks under the observation gallery. Stagger the
      // cold plates in depth so their hinges and return slots pass in
      // front of one another when viewed from the sides of the runway.
      const count = 4 - bay;
      const pitch = (h - 1.8 + (bay === 2 ? 5.2 : 3)) / count;
      for (let rack = 0; rack < 4; rack++) {
        const rx = x + side * (rack - 1.5) * 1.625;
        const front = z + (rack % 2 ? .73 : .51);
        box(black, rx, (h - 7.1) / 2, z + .17, 1.61, h + 3.6, .39);
        box(carbon, rx, h - 1.81, front + .176, 1.42, .176, .23);
        strip(ice, rx, h - 1.86, front + .25, 1.13, .077, .14);
        for (let u = 0; u < count; u++) {
          const y = h - 1.82 - (u + .5) * pitch;
          box(lapis, rx, y, front - .16, 1.45, pitch - .12, .53);
          box(black, rx, y + pitch * .07, front + .11, 1.23, pitch * .63, .095);
          for (let blade = 0; blade < 3; blade++) {
            box(blade === 0 ? 0x41677c : navy, rx, y + (.29 - .205 * blade) * pitch,
              front + .222, 1.18, .135 * pitch, .29, 0, -.49);
          }
          box(tin, rx, y - pitch * .37, front + .126, 1.37, .13, .22, 0, -.32);
          box(copper, rx - .637 * side, y + .11, front + .247, .099, pitch * .6, .19);
          strip((u + rack + bay) % 4 ? ice : amber, rx + .41 * side, y - pitch * .36,
            front + .252, .24, .075, .074);
        }
      }
      for (const sign of sides) {
        const column = x + 3.51 * sign;
        box(steelTint(bay), column, (h - 6) / 2, z + .5, .35, h + 6, 1.67);
        box(copper, column, h - 1.3, z + 1.37, .37, 2.4, .15);
        box(tin, column, h - 2.8, z + .9, .37, .47, 1.06);
        box(navy, column, h + .135, z + .83, .32, .36, .32);
        strip(amber, column, h + .42, z + .83, .12, .23, .13);
      }
      if (bay === 2) exchanger(x, h, side);
      else {
        // Shallow, receding heat pipes keep the space above the seal free.
        for (let i = 0; i < 2; i++) {
          const y = h + .68 + i * .44, pz = z - 1.14 - i * 2.36;
          drum(i % 2 ? tin : copper, x, y, pz, .86, 6.91, .86, PI / 2);
          for (const sign of sides) {
            box(steelTint(bay), x + sign * 2.83, (h + y) / 2, pz, .32, y - h + 1, 1.28);
          }
        }
      }
      // The supply manifold sits clear of the upper landing terrace.
      const foot = bay === 2 ? -4.79 : -2.64;
      drum(copper, x, foot, z + 1.15, .37, 7.12, .37, PI / 2);
      for (const s of sides) box(tin, x + 2.4 * s, foot, z + .87, .3, .62, 1.17);
    }
    // Stepped landing terraces anchored in the regolith.
    for (let tier = 0; tier < 3; tier++) {
      const y = -3.25 - tier * 1.07, z = 6.6 + tier * 3.13;
      const w = 14 + tier * 2.1;
      mass(carbon, side * (7 + w / 2), y - .82, z - 8, w, 1.75, 16);
      box(stone, side * (7 + w / 2), y + .14, z - 8, w, .32, 16.4);
      box(copper, side * (7 + w / 2), y - .13, z + .12, w, .09, .29);
      for (let i = 0; i < 8; i++) {
        strip(amber, side * (7.7 + i * (w - 1) / 8), y + .33, z, .5, .075, .28);
      }
    }
  }
  // The west exchanger carries the site antenna, clear of the central seal.
  const mast = -26.1 - reach, z = exchangerZ;
  box(tin, mast, 17.16, z + .06, 1.9, .54, 2.55);
  box(navy, mast, 17.65, z, 2.21, .81, 1.58);
  box(copper, mast, 18, z, 2.29, .16, 1.65);
  for (let i = 0; i < 3; i++) {
    const h = 19.2 + i * 2.3;
    for (const s of sides) {
      box(i % 2 ? copper : ivory, mast + s * .75, h, z, .17, 2.33, .17);
      box(tin, mast, h, z + .08 * s, .086, 2.65, .082, .565 * s);
    }
    box(tin, mast, h + 1.14, z, 1.83, .12, .52);
    if (i % 2 === 0) strip(signal, mast, h + 1.15, z + .3, .21, .18, .16);
  }
  drum(ivory, mast, 26.7, z, .14, 3.6, .14);
  strip(signal, mast, 28.6, z, .21, .23, .21);
}

function steelTint(bay) {
  return bay === 1 ? tin : ivory;
}

const lapis = 0x0c2944, gold = 0xf4bf71;

function captureBay({ box, mass, strip, drum, rim }) {
  // A recessed seal sits behind the guide ring. Nothing inside the full
  // lateral and vertical flight envelope projects past the docking face.
  mass(carbon, 0, -.14, -5, 14.8, 14.5, 13.6);
  // Eight segments carry the vault roof around the pressure seal. The
  // lower ends disappear into the runway on either side of the threshold.
  box(lapis, 0, 6.72, 1.8, 14.5, .66, 1.68);
  box(brass, 0, 6.93, 2.65, 14.65, .12, .18, 0, .36);
  for (const side of sides) {
    for (let i = -1; i < 3; i++) {
      const a = (i + .5) * PI / 6, c = side * cos(a), s = sin(a);
      const turn = side > 0 ? a : PI - a;
      box(navy, c * 5.91, .5 + s * 5.91, 2.32, .81, 3.34, 1.44, turn);
      box(ivory, c * 5.94, .5 + s * 5.94, 3.048, .51, 3.03, .29, turn, 0, .48);
      box(copper, c * 5.64, .5 + s * 5.64, 3.17, .18, 3, .24, turn, 0, -.35);
    }
  }
  // A stepped bronze lip surrounds a recessed, blue enamel annulus. The
  // scale sits on its own front face, clear of the descending clamp shoes.
  drum(carbon, 0, .5, 2.17, 11.44, .96, 11.44, 0, PI / 2);
  drum(copper, 0, .5, 2.68, 10.95, .2, 10.95, 0, PI / 2);
  drum(lapis, 0, .5, 2.89, 10.38, .33, 10.38, 0, PI / 2);
  drum(navy, 0, .5, 2.96, 7.42, .22, 7.42, 0, PI / 2);
  drum(black, 0, .5, 3.08, 6.2, .38, 6.2, 0, PI / 2);
  for (const [radius, z, colour] of [[5.18, 2.95, gold], [4.21, 3.17, copper],
    [3.23, 3.88, brass], [2.91, 3.87, ivory]]) {
    rim(colour, 0, .5, z, radius, radius, radius);
  }
  // Twelve hour marks, subdivided to match the four locking shoes in
  // each sector. Only the cardinal indices carry their own light.
  for (let i = 0; i < 96; i++) {
    const a = i * PI / 48, c = cos(a), s = sin(a);
    const hour = i % 8 === 0;
    const length = hour ? .55 : i % 4 === 0 ? .36 : i % 2 === 0 ? .23 : .12;
    const r = 4.94 - length / 2;
    box(hour ? gold : ivory, r * c, .5 + r * s, 3.07, length, hour ? .145 : .049, .045, a);
    if (hour) {
      // The keystone clears the inward bevel on both neighbouring panels.
      box(navy, c * 5.737, .5 + s * 5.737, 2.94, 1.16, .61, .82, a);
      box(copper, c * 5.43, .5 + s * 5.43, 3.25, .7, .53, .4, a, 0, -.28);
      box(black, c * 5.37, .5 + s * 5.37, 3.434, .33, .43, .12, a, 0, -.28);
      if (i % 24 === 0) strip(amber, c * 5.37, .5 + s * 5.37, 3.502, .17, .35, .07, a, 0, -.28);
      else box(ivory, c * 5.37, .5 + s * 5.37, 3.54, .15, .15, .19, a + PI / 4);
    }
  }
  // Individual clamp shoes, enamel panels, fasteners and inset guidance lights.
  for (let i = 0; i < 48; i++) {
    const a = i * PI / 24, c = cos(a), s = sin(a);
    const major = i % 4 === 0;
    // Behind each lock shoe, ceramic standoffs carry the illuminated seal.
    box(black, c * 3.015, .5 + s * 3.015, 3.356, .77, .387, 1.11, a);
    box(major ? copper : i % 2 ? lapis : navy, c * 3.69, .5 + s * 3.69, 3.15,
      major ? .99 : .74, .414, major ? 1.37 : .83, a);
    if (major) {
      // The enamel pressure arms bridge the raised guide rings. A pin
      // passes through the root of each arm on the outer bronze race.
      box(carbon, c * 3.55, .5 + s * 3.55, 3.934, 1.08, .37, .37, a, 0, .26);
      box(ivory, c * 3.54, .5 + s * 3.54, 4.111, .93, .306, .164, a, 0, .26);
      drum(copper, c * 3.942, .5 + s * 3.942, 4.039, .319, .176, .319, 0, PI / 2);
      box(gold, c * 3.942, .5 + s * 3.942, 4.132, .14, .14, .067, a + PI / 4);
      box(copper, c * 2.985, .5 + s * 2.985, 4.091, .446, .43, .484, a, 0, -.23);
      strip(amber, c * 2.908, .5 + s * 2.908, 4.327, .146, .306, .077, a, 0, -.23);
      // The two horizontal shoes carry the final pair of brake indicators.
      const indicator = i % 24 === 0;
      box(carbon, 2.48 * c, .5 + 2.48 * s, 3.41, indicator ? .46 : .33, 1.22, .18, a);
      if (!indicator) box(ivory, 2.48 * c, .5 + 2.48 * s, 3.51, .054, .3, .06, a);
    } else if (i % 2 === 0) {
      box(tin, c * 3.7, .5 + s * 3.7, 3.6, .315, .29, .132, a);
      strip(amber, c * 3.066, .5 + s * 3.066, 3.94, .076, .255, .074, a);
      drum(brass, c * 3.7, .5 + s * 3.7, 3.71, .146, .121, .146, 0, PI / 2);
    } else {
      box(0x46647c, c * 3.7, .5 + s * 3.7, 3.568, .44, .31, .183, a, 0, .37);
      box(gold, c * 3.54, .5 + s * 3.54, 3.705, .056, .264, .066, a, 0, .37);
    }
  }
  // The rotating frame runs over uninterrupted enamel. Keep the lip below
  // the lowest brass crossing, including when the lock is partway closed.
  drum(0x123959, 0, .5, 3.385, 4.46, .26, 4.46, 0, PI / 2);
  rim(copper, 0, .5, 3.47, 2.192, 2.192, 1.55);
  for (const side of sides) {
    // Arrestor rails terminate in a pair of cylinder housings. The exposed
    // piston is held at both ends, with a collar at the same height as the rail.
    const x = side * 6.58;
    box(carbon, x, 1.64, 2.24, 1.19, 9.11, 1.64);
    drum(tin, x, 1.64, 3.033, .59, 8.82, .59);
    for (const y of [-1.62, 4.81]) {
      drum(navy, x, y, 3.052, .992, 2.38, .992);
      for (const s of sides) drum(copper, x, y + .91 * s, 3.052, 1.04, .25, 1.04);
    }
    box(ivory, side * 7.055, 1.42, 2.56, .286, 8.52, 1.9);
    box(copper, x, 2.21, 3.109, .94, 1.21, .961);
    box(navy, x, 2.21, 3.586, .794, .94, .243);
    strip(ice, side * 7.056, 1.43, 3.521, .09, 5.48, .14);
  }

  // A six-jaw collet surrounds the spindle. The open shoes cover the
  // amber windows in their tracks. Closure exposes the lamps mechanically.
  drum(lapis, 0, .5, 3.58, 2.66, .24, 2.66, 0, PI / 2);
  rim(gold, 0, .5, 3.71, 1.32, 1.32, 1.32);
  drum(copper, 0, .5, 3.81, .88, .32, .88, 0, PI / 2);
  drum(lapis, 0, .5, 3.98, .74, .12, .74, 0, PI / 2);
  rim(gold, 0, .5, 4.026, .362, .362, 1.56);
  drum(brass, 0, .5, 4.057, .328, .104, .328, 0, PI / 2);
  drum(0x28577a, 0, .5, 4.11, .264, .054, .264, 0, PI / 2);
  drum(gold, 0, .5, 4.139, .082, .041, .082, 0, PI / 2);
  for (let i = 0; i < 6; i++) {
    const a = i * PI / 3, c = cos(a), s = sin(a);
    box(black, .861 * c, .5 + .861 * s, 3.704, .858, .405, .042, a);
    for (const side of sides) {
      // Bearing strips support the moving shoe at z=3.752 without
      // rubbing against the status window in the middle of the track.
      box(carbon, .86 * c - side * .169 * s, .5 + .86 * s + side * .169 * c,
        3.736, .82, .072, .032, a);
      box(tin, .889 * c - side * .238 * s, .5 + .889 * s + side * .238 * c,
        3.755, .782, .092, .14, a);
      box(0xb3cfdf, .897 * c - side * .254 * s, .5 + .897 * s + side * .254 * c,
        3.819, .738, .068, .059, a, side * .52);
    }
    strip(amber, 1.08 * c, .5 + 1.08 * s, 3.722, .13, .25, .055, a);
    strip(ivory, .264 * c, .5 + .264 * s, 4.045, .071, .227, .034, a);
  }

  // Pack all moving parts together in the existing cladding buffer. The
  // three square frames turn a half-index to line up with the twelve shoes.
  const parts = [];
  function moving(colour, a, r, z, w, h, d, rotor = false) {
    const index = box(colour, r * cos(a), .5 + r * sin(a), z, w, h, d, a);
    parts.push({ index, a, r, z, w, h, d, rotor });
  }
  const apothem = 2.13 / Math.SQRT2;
  for (let i = 0; i < 12; i++) {
    const a = i * PI / 6, z = 3.554 + .041 * (i % 3);
    moving(copper, a, 1.407, z - .009, .227, .136, .093, true);
    moving(i % 3 === 0 ? ivory : gold, a, apothem, z,
      .057, 2 * apothem + .05, .038, true);
  }
  for (let i = 0; i < 6; i++) {
    const a = i * PI / 3;
    moving(copper, a, 1.04, 3.838, .44, .36, .172);
    moving(ivory, a, 1.015, 3.932, .364, .336, .068);
    moving(lapis, a, 1.128, 3.967, .094, .227, .035);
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

// A lip and a crater floor can differ by five metres at the same gate.
// Seat each mast on its own terrain triangle, not a nominal flat runway.
function foundations({ mass, box }, position, columns, dz) {
  for (const side of sides) {
    const x = side * mastX;
    let col = 0;
    while (col < columns - 2 && position.getX(col + 1) < x) col++;
    const u = (x - position.getX(col)) / (position.getX(col + 1) - position.getX(col));
    for (let i = 0; i < gateCount; i++) {
      const z = threshold + gateSpacing * i;
      const row = (z - position.getZ(0)) / dz, j = Math.floor(row), v = row - j;
      const k = j * columns + col;
      const a = position.getY(k), b = position.getY(k + 1);
      const c = position.getY(k + columns), d = position.getY(k + columns + 1);
      const base = u + v <= 1 ? a + (b - a) * u + (c - a) * v :
        d + (c - d) * (1 - u) + (b - d) * (1 - v);
      // A buried pile carries a copper isolator and two splayed braces.
      mass(navy, x, base - .83, z, 1.37, 2.42, 1.16);
      box(copper, x, base + .45, z, 1.21, .14, 1.05);
      for (const leg of sides) {
        box(tin, x + .26 * leg, base + 1.02, z, .14, 1.22, .33, leg * .43);
      }
    }
  }
}

function runway(group, { box, mass, strip, drum, shade }) {
  // The braking surface begins 34 metres out from the pilot's stop at z=9.
  // Beyond it pairs of poles mark the open channel through the crater field.
  const stop = 9, edge = threshold, span = 40;
  const pitch = 7.03, slope = .1, rake = Math.atan(slope);
  const rail = z => 1.96 - slope * (z - 6);
  mass(black, 0, -3.6, 23, 13.6, 1.29, span);
  for (const side of sides) {
    const x = side * 5.52;
    box(navy, x, -4.39, 23, .84, .44, span);
    // The rising arrestor rails join the last gate to the sides of the
    // collar. Their open trusses leave the scale of the galleries visible.
    const track = side * 6.58;
    box(navy, track, rail(23) - .1, 23, .43, .49, span / cos(rake), 0, rake);
    box(ivory, track, rail(23) + .192, 23, .48, .155, span / cos(rake), 0, rake);
    box(copper, track, rail(23) - .35, 23, .47, .08, span / cos(rake), 0, rake);
    for (let i = 0; i < 6; i++) {
      const z = 6 + pitch * i;
      mass(tin, x, -5.6, z, 1.05, 2.48, 1.19);
      box(carbon, x, -6.39, z, 2.2, .65, 2.4);
      box(copper, x, -4.82, z, 1.13, .2, 1.27);
      // Knee braces meet the beam at the underside of the braking deck.
      box(stone, x - side * .96, -4.96, z, 2.38, .29, .52, -side * .66);
      const top = rail(z) - .24;
      mass(navy, track, (top - 2.95) / 2, z, .4, top + 2.95, .6);
      box(tin, track, -2.66, z, .51, .64, .96);
      box(copper, track, rail(z), z, .54, .65, .74, 0, rake);
      strip(amber, track, rail(z) + .357, z, .2, .08, .46, 0, rake);
      if (i < 5) {
        const fall = top + 2.68;
        box(tin, track, top - fall / 2, z + 1.6, .26, .27,
          Math.hypot(3.2, fall), 0, Math.atan2(fall, 3.2));
      }
    }
    // A split crash beam carries the threshold stripes around the lip.
    // Its front face stays visible at grazing angles over the crater field.
    box(navy, side * 3.18, -3.58, edge, 6.26, 1.11, .16);
    box(ivory, side * 5.43, -3.54, edge + .11, 1.61, .77, .18);
    box(copper, side * 3.18, -4.12, edge + .08, 6.26, .11, .24);
    // Continuous channels keep the paired sweep legible in foreshortening.
    box(black, side * 4.17, -2.82, 23, .92, .065, span);
    box(ivory, side * 3.61, -2.82, 23, .14, .065, span);
    box(copper, side * 4.74, -2.82, 23, .18, .065, span);
  }
  const plate = new THREE.Color();
  for (let row = 0; row < 20; row++) {
    const z = 4 + 2 * row;
    for (let i = -3; i <= 3; i++) {
      const x = 1.87 * i;
      const light = shade(x, -2.836, z);
      plate.set(i % 2 ? tin : navy).multiplyScalar(.32 + .68 * light);
      box(plate, x, -2.901, z, 1.84, .13, 1.97);
    }
    for (const side of sides) {
      box(navy, 6.31 * side, -2.753, z, .45, .21, 1.94);
      box(brass, 6.31 * side, -2.64, z, .32, .045, 1.89);
      if (row % 3 === 1 && row < 19) {
        box(ivory, side * 1.31, -2.82, z, 2.71, .042, .34, 0, 0, -side * .43);
      }
    }
  }
  for (const side of sides) {
    const x = side * mastX;
    for (let i = 0; i < gateCount; i++) {
      const z = edge + gateSpacing * i;
      const height = i === 0 ? .45 : -1.38;
      // The deepest possible bowl on the approach drops below -12 m.
      mass(tin, x, (height - 16) / 2, z, .21, 16 + height, .21);
      drum(i === 0 ? copper : navy, x, height - .61, z, .48, 1.22, .48);
      box(brass, x, height - .36, z, .51, .12, .51);
      // A hood and an inward pointing twin bar make a paired gate even
      // while the landing surface itself is hidden below the windscreen.
      const length = i === 0 ? 1.71 : 1.28;
      const centre = x - side * (length / 2 - .28);
      mass(carbon, centre, height, z, length, .57, .64);
      box(brass, centre, height + .31, z + .046, length + .13, .093, .91, 0, -.095);
      // Lips shade each tube individually at the low solar angle.
      box(navy, centre, height + .32, z + .18, length + .20, .067, .85, 0, -.095);
      box(black, centre, height, z + .405, length, .06, .21);
      for (const band of sides) {
        box(i === 0 ? copper : ivory, centre + band * length / 2, height, z,
          .093, .56, .862);
        box(copper, centre + band * (length / 2 - .066), height, z + .34, .038, .52, .076);
        strip(i === 0 ? amber : ice, centre, height + band * .12, z + .34,
          length - .191, .14, .085);
      }
      box(navy, centre, height - .288, z + .02, length + .096, .085, .82);
      box(tin, x - side * .4, height - .61, z, .12, 1.02, .21, side * .78);
      // One, two, then three bars at 60 m, 30 m and the braking line.
      if (i % 3 === 0) {
        const marks = 3 - i / 3;
        mass(carbon, x, height - .21 - .3 * marks, z + .23, 1.29, .6 * marks, .18);
        for (let j = 0; j < marks; j++) {
          strip(i === 0 ? amber : ice, x, height - .51 - j * .6, z + .36, .87, .21, .1);
        }
      }
    }
  }
  // Fold the threshold markings over the lip between the two light channels.
  for (let i = -3; i <= 3; i++) {
    box(ivory, i * .98, -2.82, edge - .6, .53, .045, 1.34);
    box(ivory, i * .98, -3.12, edge + .065, .53, .61, .095);
  }

  const deckPairs = (edge - stop) / 2;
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
  repository(factory);
  const receive = captureBay(factory);
  radiatorCrown((color, x, y, z, w, h, d, turn, lamp) => {
    const part = lamp ? factory.strip : factory.box;
    const scale = 1.82;
    part(color, x * scale, y * scale + 3.5, z * scale - 2.5,
      w * scale, h * scale, d * scale, turn);
  });
  for (const side of sides) {
    for (let j = 0; j < 10; j++) {
      const a = side * (.46 + j * .106);
      factory.box(brass, 9.5 * sin(a), 3.5 + 9.5 * cos(a), -3, 1.12, .72, 3.1, -a);
    }
    factory.box(navy, side * 5.32, 8.8, -3, 1.1, 6.5, 1.6, side * .39);
  }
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
