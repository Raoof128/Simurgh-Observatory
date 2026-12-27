import * as THREE from 'three';
import { createLunarSky } from './lunar-terrain.js';
import { lunarSunDirection as sun } from './lunar-light.js';

const { PI, sin, cos, abs, max, min, sqrt, exp } = Math;
const { smoothstep } = THREE.MathUtils;
const sides = [-1, 1];
// Horizontal travel and rise per metre towards the Sun, in the same frame
// as the lunar sky and the walkable deck. Positive Z runs towards the pilot.
const west = sun.x / sun.z, rise = -sun.y / sun.z;

function sequence() {
  // The pilot sees the same landmarks on a second approach.
  let seed = 120304;
  return () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296);
}

function tiledTexture(pixels, size) {
  const map = new THREE.DataTexture(pixels, size, size);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.magFilter = THREE.LinearFilter;
  map.generateMipmaps = true;
  map.anisotropy = 2;
  map.needsUpdate = true;
  return map;
}

function grit(random) {
  const size = 128;
  const pixels = new Uint8Array(size * size * 4);
  for (let i = 0; i < pixels.length; i += 4) {
    const grain = 192 + random() * 63;
    pixels[i] = pixels[i + 1] = pixels[i + 2] = grain;
    pixels[i + 3] = 255;
  }
  return tiledTexture(pixels, size);
}

// A single, tileable machining pattern registers the relief, roughness and
// exposed metal. It remains independent of the terrain generator's seed.
function machinedFinish() {
  const size = 128, random = sequence();
  const height = new Float32Array(size * size);
  const normals = new Uint8Array(size * size * 4);
  const finish = new Uint8Array(size * size * 4);
  const at = (x, y) => (x & 127) + (y & 127) * size;
  for (let y = 0; y < size; y++) {
    const striation = random() - .5;
    for (let x = 0; x < size; x++) {
      const k = at(x, y);
      const lip = min(x, y, size - 1 - x, size - 1 - y);
      const edge = 1 - smoothstep(lip, 0, 3);
      const cut = abs((y + (x >> 3)) % 32 - 15) < 1 && x > 21 && x < 88;
      const wear = cut ? 1 : max(.7 * edge, .15 + .28 * random() + .14 * striation);
      height[k] = .04 * random() + .1 * striation - .53 * edge - (cut ? .13 : 0);
      // Rough paint breaks down at abrasions, revealing shinier metal.
      finish.set([255, 178 - 103 * wear, 64 + 163 * wear, 255], k * 4);
    }
  }
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = height[at(x - 1, y)] - height[at(x + 1, y)];
      const ny = height[at(x, y - 1)] - height[at(x, y + 1)];
      const length = 127 / sqrt(nx * nx + ny * ny + 1);
      normals.set([128 + nx * length, 128 + ny * length, 128 + length, 255], at(x, y) * 4);
    }
  }
  const surface = tiledTexture(finish, size);
  return new THREE.MeshStandardMaterial({
    normalMap: tiledTexture(normals, size), normalScale: new THREE.Vector2(.7, .7),
    roughnessMap: surface, metalnessMap: surface, metalness: 1, roughness: 1, envMapIntensity: .8,
  });
}

// Every component of a given profile shares its vertex buffer. A separate
// circuit drives the runway lamps, so changing the light never moves a part.
function yard(group, dust) {
  const metal = machinedFinish();
  const lamp = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.55, 2.55, 2.55) });
  const stone = new THREE.MeshStandardMaterial({ map: dust, roughness: 1, envMapIntensity: .08 });
  const cube = new THREE.BoxGeometry();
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
    };
  }
  function finish() {
    for (const [name, { geometry, material, transforms, colours }] of batches) {
      const batch = new THREE.InstancedMesh(geometry, material, transforms.length);
      batch.name = name;
      for (let i = 0; i < transforms.length; i++) {
        batch.setMatrixAt(i, transforms[i]);
        batch.setColorAt(i, colours[i]);
      }
      group.add(batch);
    }
    batches.clear();
  }
  const box = part('Vault cladding and conduits', cube);
  // Only the plinths, vaults and runway cast large shadows. Trace towards
  // the Sun against those same boxes once, without a per-frame shadow pass.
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
    rock: part('Impact ejecta', new THREE.DodecahedronGeometry(1), stone),
    finish,
  };
}

function valley(group, { rock, shade }, dust, random) {
  // The long side of the grid follows the flight line. Concentrate vertices
  // beside the craft so distant mountains do not cost a second terrain LOD.
  const columns = 177, rows = 201;
  const mesh = new THREE.PlaneGeometry(2, 2, columns - 1, rows - 1);
  const { position, uv } = mesh.attributes;
  const craters = [];
  for (let i = 0; i < 73; i++) {
    const x = (random() * 2 - 1) * 102;
    const z = random() * 212 - 60;
    const r = 2.3 + (random() ** 2) * 15;
    if (abs(x) > 6 + r || z > 46 + r) craters.push({ x, z, r });
  }
  craters.push({ x: -15, z: 83, r: 12 }, { x: 17, z: 53, r: 9.5 });
  const tone = new THREE.Color(), stones = [];
  const colours = new THREE.BufferAttribute(new Float32Array(position.count * 3), 3);
  for (let j = 0; j < rows; j++) {
    const z = j * 304 / (rows - 1) - 148;
    const nearby = craters.filter(c => abs(z - c.z) < c.r * 1.65);
    for (let i = 0; i < columns; i++) {
      const k = j * columns + i;
      const s = 2 * i / (columns - 1) - 1;
      const x = s * (48 + 117 * abs(s));
      const wall = smoothstep(max(abs(x), -z * .75), 26, 94);
      const channel = smoothstep(abs(x), 4, 13);
      const crest = 14 + 4 * sin(.119 * z + .09 * x) + 3.5 * cos(.25 * x - .163 * z)
        + 2.7 * abs(sin(.41 * z + .19 * x)) + random() * 2.2;
      let height = -6.85 + wall * crest + .44 * sin(.154 * x + .091 * z)
        + .26 * cos(.31 * x - .35 * z) + .27 * random();
      let albedo = .76 + random() * .22;
      for (const c of nearby) {
        const dx = (x - c.x) / c.r, dz = (z - c.z) / c.r;
        if (dx * dx + dz * dz > 2.7) continue;
        const d = sqrt(dx * dx + dz * dz);
        const rim = exp(-((d - 1) ** 2) * 41);
        const bowl = max(0, 1 - d * d);
        height += c.r * (.106 * rim - .34 * bowl);
        albedo += .24 * rim - .3 * bowl;
      }
      // Grade the footings under each bank and the raised landing deck.
      // The apron blends back into the crater bowls beyond the last pier.
      const bank = max(abs(x) - 31, -z - 26, z - 13);
      const apron = max(abs(x) - 7.1, z - 43, -z);
      const cut = 1 - smoothstep(min(bank, apron), 0, 4.6);
      height += (-6.4 + .05 * sin(3.7 * z + x) - height) * cut;
      height = min(height, -5.15 + 40 * channel);
      position.setXYZ(k, x, height, z);
      uv.setXY(k, x / 6, z / 6);
      if (abs(x) > 6 && z > 8 && z < 133 && random() < .075) {
        const size = .14 + .83 * (random() ** 4);
        const paint = random() < .5 ? 0x766f6b : 0x595d68;
        const rotation = [random(), random(), random() * PI];
        if (cut < .75 && abs(abs(x) - 6.85) > size + .3) {
          stones.push({ k, x, z, size, paint, rotation });
        }
      }
      tone.set(0xb6b8bf).multiplyScalar(max(.22, albedo));
      colours.setXYZ(k, tone.r, tone.g, tone.b);
    }
  }
  const visibility = new Float32Array(position.count);
  // The grid narrows near the runway. March along the Sun's world-space
  // direction, interpolating the blocker height between adjacent columns.
  // The next row carries the highest previous horizon at this sun angle.
  const dz = 304 / (rows - 1), horizon = new Float32Array(position.count);
  for (let j = 0; j < rows; j++) {
    let left = 0;
    for (let i = 0; i < columns; i++) {
      const k = j * columns + i, x = position.getX(k), y = position.getY(k);
      const probe = x - west * dz;
      let light = shade(x, y, position.getZ(k));
      horizon[k] = y;
      if (j && probe >= position.getX(0)) {
        while (left + 1 < i && position.getX(left + 1) < probe) left++;
        const x0 = position.getX(left);
        const fraction = (probe - x0) / (position.getX(left + 1) - x0);
        const q = (j - 1) * columns + left;
        const obstruction = horizon[q] * (1 - fraction) + horizon[q + 1] * fraction - rise * dz;
        horizon[k] = max(y, obstruction);
        // A ridge and a vault can hide the same Sun, but only once.
        light = min(light, 1 - .76 * smoothstep(obstruction - y, -.04, .32));
      }
      visibility[k] = light;
      colours.setXYZ(k, colours.getX(k) * light, colours.getY(k) * light, colours.getZ(k) * light);
    }
  }
  for (const { k, x, z, size, paint, rotation } of stones) {
    tone.set(paint).multiplyScalar(visibility[k]);
    rock(tone, x, position.getY(k) - .12 * size, z,
      size * 1.4, size, size * .87, ...rotation);
    const contact = 1 - .56 * size;
    colours.setXYZ(k, colours.getX(k) * contact, colours.getY(k) * contact, colours.getZ(k) * contact);
  }
  mesh.setAttribute('color', colours);
  mesh.computeVertexNormals();
  const floor = new THREE.Mesh(mesh, new THREE.MeshStandardMaterial({
    map: dust, roughness: 1, vertexColors: true, envMapIntensity: .09,
  }));
  floor.name = 'Crater field and massif';
  group.add(floor);
}

const ivory = 0xe1d9c5, copper = 0xc57741, brass = 0xf1b75d, carbon = 0x161d27;
const stone = 0x909499, navy = 0x24384b, black = 0x070c14, tin = 0x607583;
const amber = 0xffac45, ice = 0x88f5ff, signal = 0xe94223;

function repository({ box, mass, strip, drum }) {
  // Shelves of coolant manifolds and independent radiator wings silhouette
  // the data centre against the ridge before the pilot can resolve the doors.
  for (const side of sides) {
    for (let bay = 0; bay < 3; bay++) {
      const x = side * (11 + 7.55 * bay);
      const z = -.5 - 4.2 * bay;
      const h = [8.4, 5.5, 2.8][bay] + (side < 0 ? 1.6 : 0);
      mass(carbon, x, (h - 8) / 2, z - 8, 7.4, h + 8, 16);
      box(steelTint(bay), x, h, z - 8, 7.54, .58, 16.5);
      box(copper, x, h - .44, z, 7.3, .24, .45);
      box(black, x, h - 1.36, z, 7.04, 1.58, .38);
      for (let rack = -2; rack <= 2; rack++) {
        const rx = x + rack * 1.36;
        box(navy, rx, (h - 6.7) / 2, z + .24, 1.26, h + 2.2, .44);
        box(ivory, rx, h - 1.09, z + .36, 1.16, .75, .32);
        strip(bay === 1 ? amber : ice, rx, h - 1.67, z + .51, .87, .09, .12);
        const count = bay === 0 ? 14 : 8;
        for (let u = 0; u < count; u++) {
          const y = h - 2.63 - (h + 1.3) * u / count;
          box(carbon, rx, y, z + .47, 1.17, .41, .08);
          box(tin, rx, y + .16, z + .53, 1.1, .034, .11);
          strip((u + rack + bay) % 5 ? ice : amber, rx - .42, y, z + .524,
            .076, .067, .036);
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
      // Angled fins with a bright bound edge. The descending right-hand
      // silhouette leaves the line of sight to Earth clear during descent.
      for (let i = 0; i < 6; i++) {
        const px = x + i * 1.16 - 3.05, py = h + 2.75, pz = z - 3;
        box(navy, px, py, pz, .53, 5.4, 4.5, -.16 * side);
        box(tin, px + side * .42, py + 2.66, pz, .56, .1, 4.6, -.16 * side);
        box(copper, px, py, pz + 2.25, .085, 5.44, .075, -.16 * side);
      }
      for (let i = 0; i < 3; i++) {
        const pz = z + 1.5 + i * .48;
        drum(i === 0 ? copper : tin, x, -3.65, pz, .32, 7.71, .32, PI / 2);
      }
    }
    // Stepped landing terraces anchored in the regolith.
    for (let tier = 0; tier < 3; tier++) {
      const y = -3.25 - tier * 1.07, z = 6.6 + tier * 3.13;
      const w = 14 + tier * 2.1;
      mass(carbon, side * (7 + w / 2), y - .82, z - 8, w, 1.75, 16);
      box(stone, side * (7 + w / 2), y + .14, z - 8, w, .32, 16.4);
      box(copper, side * (7 + w / 2), y - .13, z + .16, w, .09, .1);
      for (let i = 0; i < 8; i++) {
        strip(amber, side * (7.7 + i * (w - 1) / 8), y + .33, z, .5, .075, .28);
      }
    }
  }
  // The off-axis radio mast identifies the West bank when the craft banks.
  box(navy, -12, 10.56, -6.3, 2.21, .81, 1.58);
  box(copper, -12, 10.91, -6.3, 2.29, .16, 1.65);
  for (let i = 0; i < 7; i++) {
    const h = 12 + i * 2.3;
    for (const s of sides) {
      box(i % 2 ? copper : ivory, -12 + s * .75, h, -6.3, .17, 2.33, .17);
      box(tin, -12, h, -6.3 + .08 * s, .086, 2.65, .082, .565 * s);
    }
    box(tin, -12, h + 1.14, -6.3, 1.83, .12, .52);
    if (i % 2 === 0) strip(signal, -12, h + 1.15, -6, .21, .18, .16);
  }
  drum(ivory, -12, 28.4, -6.3, .14, 3.6, .14);
  strip(signal, -12, 30.3, -6.3, .21, .23, .21);
}

function steelTint(bay) {
  return bay === 1 ? tin : ivory;
}

function captureBay({ box, mass, strip, drum, rim }) {
  // A recessed seal sits behind the guide ring. Nothing inside the full
  // lateral and vertical flight envelope projects past the docking face.
  mass(carbon, 0, -.14, -5, 14.8, 14.5, 13.6);
  box(tin, 0, 5.53, 1.8, 14.5, 1.1, 1.68);
  box(ivory, 0, 6.58, 1.44, 14.9, .68, 2.33);
  strip(amber, 0, 6.1, 2.68, 13.46, .077, .12);
  drum(carbon, 0, .5, 2.24, 10.11, .95, 10.11, 0, PI / 2);
  drum(navy, 0, .5, 2.8, 7.42, .32, 7.42, 0, PI / 2);
  drum(black, 0, .5, 3.08, 6.2, .38, 6.2, 0, PI / 2);
  for (const [radius, z, colour] of [[4.59, 2.84, copper], [4.11, 3.21, tin],
    [3.23, 3.67, brass], [2.91, 3.87, ivory], [2.77, 3.73, copper], [2.34, 3.29, tin]]) {
    rim(colour, 0, .5, z, radius, radius, radius);
  }
  // Individual clamp shoes, enamel panels, fasteners and inset guidance lights.
  for (let i = 0; i < 48; i++) {
    const a = i * PI / 24, c = cos(a), s = sin(a);
    const major = i % 6 === 0;
    // Behind each lock shoe, ceramic standoffs carry the illuminated seal.
    box(black, c * 3.015, .5 + s * 3.015, 3.356, .77, .387, 1.11, a);
    box(major ? copper : i % 2 ? ivory : stone, c * 3.69, .5 + s * 3.69, 3.15,
      major ? .99 : .74, .414, major ? 1.37 : .83, a);
    box(navy, c * 3.7, .5 + s * 3.7, 3.62, .26, .261, .126, a);
    strip(major ? amber : ice, c * 3.066, .5 + s * 3.066, 3.94,
      major ? .225 : .084, major ? .314 : .24, .074, a);
    if (major) {
      box(copper, c * 2.94, .5 + s * 2.94, 4.05, .44, .35, .32, a);
      strip(amber, c * 2.85, .5 + s * 2.85, 4.228, .075, .26, .048, a);
    } else {
      drum(brass, c * 3.7, .5 + s * 3.7, 3.71, .11, .107, .11, 0, PI / 2);
    }
    if (i % 3 === 0) {
      box(carbon, 2.48 * c, .5 + 2.48 * s, 3.41, .33, .92, .09, a);
      strip(ice, 2.48 * c, .5 + 2.48 * s, 3.48, .054, .24, .06, a);
    }
  }
  // The paired tooth pattern on the lock carries through the pressure shutters.
  for (const side of sides) {
    for (let i = 0; i < 10; i++) {
      const x = .116 + .222 * i;
      const span = 2 * sqrt(2.29 ** 2 - x * x);
      box(i % 2 ? navy : carbon, side * x, .5, 3.295, .206, span, .084);
    }
    box(tin, side * .085, .5, 3.38, .12, 4.38, .1);
    for (const above of sides) {
      strip(amber, side * .086, .5 + 1.7 * above, 3.452, .056, .92, .06);
      box(copper, side * 5.65, 1.32 + 2.8 * above, 2.76, 1.94, 2.64, 1.2);
      for (let i = 0; i < 5; i++) {
        box(carbon, side * 5.65, .48 + 2.8 * above + .41 * i, 3.4, 1.58, .26, .14);
      }
    }
    box(ivory, side * 6.85, 1.42, 2.56, .45, 8.52, 1.9);
    strip(ice, side * 6.88, 1.43, 3.56, .09, 5.48, .28);
  }
  // Raised metal "02" can be read head-on when the dashboard covers the pad.
  drum(navy, 0, .5, 3.45, 2.62, .26, 2.62, 0, PI / 2);
  rim(copper, 0, .5, 3.59, 1.32, 1.32, 1.32);
  for (const [x, mask] of [[-.46, '1111110'], [.46, '1101101']]) {
    const strokes = [[0, .59], [.33, .295], [.33, -.295], [0, -.59],
      [-.33, -.295], [-.33, .295], [0, 0]];
    for (let i = 0; i < strokes.length; i++) {
      if (mask[i] !== '1') continue;
      const [dx, dy] = strokes[i];
      strip(ivory, x + dx, .5 + dy, 3.601, dx ? .116 : .56, dx ? .492 : .115, .048);
    }
  }
}

function runway(group, { box, mass, strip, drum, shade }) {
  // The braking surface begins 34 metres out from the pilot's stop at z=9.
  // Beyond it pairs of poles mark the open channel through the crater field.
  const edge = 43, span = 40;
  mass(black, 0, -3.6, 23, 13.6, 1.29, span);
  for (const side of sides) {
    const x = side * 5.52;
    box(navy, x, -4.39, 23, .84, .44, span);
    for (let i = 0; i < 6; i++) {
      const z = 6 + 7.03 * i;
      mass(tin, x, -5.6, z, 1.05, 2.48, 1.19);
      box(carbon, x, -6.39, z, 2.2, .65, 2.4);
      box(copper, x, -4.82, z, 1.13, .2, 1.27);
    }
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
      box(ivory, 6.31 * side, -2.753, z, .45, .21, 1.94);
      box(copper, 4.17 * side, -2.82, z, .73, .065, 1.98);
      strip(amber, 6.31 * side, -2.62, z, .18, .08, .36);
      if (row % 3 === 1) {
        box(ivory, side * .82, -2.82, z, 1.32, .042, .23, 0, 0, -side * .47);
      }
    }
  }
  for (const side of sides) {
    const x = side * 6.85;
    for (let i = 0; i < 9; i++) {
      const z = edge + 10 * i;
      const height = i === 0 ? .45 : -1.38;
      // The deepest possible bowl on the approach drops below -12 m.
      drum(tin, x, (height - 16) / 2, z, .22, 16 + height, .22);
      drum(i === 0 ? copper : ivory, x, height - .61, z, .44, 1.22, .44);
      strip(i === 0 ? amber : ice, x, height, z, .36, .44, .35);
      if (i === 0) {
        box(carbon, x, height - 1.11, z + .23, 1.29, 1.91, .18);
        for (let j = 0; j < 3; j++) {
          strip(amber, x, height - .57 - j * .55, z + .36, .87, .185, .1);
        }
      }
    }
  }
  for (let i = -6; i <= 6; i++) {
    box(ivory, i * .86, -2.82, edge - .88, .41, .045, 1.27);
  }

  const lights = new THREE.InstancedMesh(new THREE.BoxGeometry(.37, .11, .98),
    new THREE.MeshBasicMaterial(), 40);
  lights.name = 'Lunar approach centreline cues';
  const matrix = new THREE.Matrix4();
  for (let i = 0; i < 20; i++) {
    for (const side of sides) {
      lights.setMatrixAt(i * 2 + (side > 0 ? 1 : 0), matrix.makeTranslation(side * 4.17, -2.734, 4 + i * 2));
    }
  }
  group.add(lights);
  const colour = new THREE.Color();
  let staticBrake;
  function update(time, braking, reduced) {
    if (reduced && staticBrake === braking) return;
    staticBrake = reduced ? braking : undefined;
    for (let i = 0; i < 20; i++) {
      // The base signal stays lit even at the lowest point of the sweep.
      const phase = (i / 20 + time * .46) % 1;
      const pulse = reduced ? 0 : 2.3 * exp(-95 * (phase - .5) ** 2);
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

export function createLunarApproach(scene) {
  const group = new THREE.Group();
  group.name = 'Vesper data vault · Approach 02';
  scene.add(group);
  const sky = createLunarSky(scene);
  const random = sequence();
  const dust = grit(random);
  const factory = yard(group, dust);
  repository(factory);
  captureBay(factory);
  const lamps = runway(group, factory);
  valley(group, factory, dust, random);
  factory.finish();
  return {
    update(time, flight, reduced) {
      const seconds = !reduced && Number.isFinite(time) ? Math.max(0, time) : 0;
      sky.update(seconds, reduced);
      lamps(seconds, flight?.braking === true, reduced);
    },
  };
}
