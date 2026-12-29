import * as THREE from 'three';
import { sequence } from './lunar-finish.js';
import { lunarSunDirection as sun } from './lunar-light.js';
import { lunarStops } from './lunar-motion.js';
import { makeSoilTexture } from './lunar-sample.js';

const { clamp, smoothstep } = THREE.MathUtils;
const stops = Object.values(lunarStops);

function run(x, z, x0, z0, x1, z1) {
  const dx = x1 - x0, dz = z1 - z0;
  const t = clamp(((x - x0) * dx + (z - z0) * dz) / (dx * dx + dz * dz), 0, 1);
  return Math.hypot(x - x0 - t * dx, z - z0 - t * dz);
}

// Match the gasket centres in lunar-habitat. Keep the whole landing berth,
// including its separate north chevron, and both sides of each elbow clear.
function clearance(x, z) {
  let gap = Math.min(
    13.86 - Math.abs(x), 14.36 - Math.abs(z - 1.5),
    Math.hypot(x, z - 12) - 4.14, Math.hypot(.62 * x, z - 7.94) - .48,
    run(x, z, -1.6, 9.6, -8, 4.65) - 1.21,
    run(x, z, -7.6, 4.15, 7.6, 4.15) - 1.21,
    run(x, z, 7.93, 3.95, 4, 3.95) - 1.21,
    run(x, z, 4, 3.95, .21, -6.48) - 1.27,
  );
  for (const { fx, fz } of stops) {
    // Leave room in front of each lip, including the map arrival.
    gap = Math.min(gap, Math.max(Math.abs(x - fx) - 2.04, fz - 2.68 - z, z - fz - 2.22));
  }
  return gap;
}

// The servicing cart turned across the landing apron. Keep the wheel
// centres in world metres for the mesh, ejected chips and tread shader.
const axle = 1.32, crossing = 6.54, heading = .235, bend = .011;
function wheelDistance(x, z) {
  return Math.abs(Math.abs(z - crossing - x * (heading + x * bend)) - axle / 2);
}

function elevation(x, z, grit) {
  const seam = Math.sin(1.72 * x + .58 * z + Math.cos(1.54 * z));
  const ripple = Math.cos(2.61 * z - .72 * x) + Math.sin(4.27 * x + 3.92 * z);
  const gap = clearance(x, z);
  // Raised spoil follows the swept perimeter. Further out, shallow
  // overlapping scoops break up the otherwise continuous level sheet.
  const ridge = 1 - smoothstep(Math.abs(gap - .83 - .18 * seam), .04, .7);
  const scoop = Math.abs(Math.sin(.48 * x - .93 * z + .31 * seam));
  const bank = .068 + .087 * ridge + .064 * scoop * scoop
    + .032 * Math.cos(.98 * z + .67 * x) + .023 * seam + .013 * ripple + .03 * grit;
  const wheel = wheelDistance(x, z);
  const rut = .078 * (1 - smoothstep(wheel, .11, .32));
  const lip = .034 * (1 - smoothstep(Math.abs(wheel - .36), .03, .18));
  const edge = gap + .082 * ripple + .15 * grit;
  // The intact deck clips the buried toes of the banks. Never leave two
  // parallel sheets at y=0, especially under the millimetre-high inlays.
  return -.031 + smoothstep(edge, .085, .72) * (Math.max(.012, bank - rut + lip) + .031);
}

const cols = 80, rows = 82;
const spanX = 28, spanZ = 29, startZ = -13;

function apron(random) {
  const vertices = [], uv = [], indices = [], exposed = [];
  function face(a, b, c) {
    indices.push(a, b, c);
    if (Math.max(vertices[3 * a + 1], vertices[3 * b + 1], vertices[3 * c + 1]) > 0) {
      exposed.push(a, b, c);
    }
  }
  for (let row = 0; row <= rows; row++) {
    for (let col = 0; col <= cols; col++) {
      const x = spanX * (col / cols - .5) + (random() - .5) * .102;
      const z = spanZ * row / rows + startZ + (random() - .5) * .102;
      vertices.push(x, elevation(x, z, random() - .5), z);
      uv.push(x / 2.68, -z / 2.68);
      if (!row || !col) continue;
      const d = row * (cols + 1) + col, c = d - 1, b = d - cols - 1, a = b - 1;
      if ((row + col) % 2) {
        face(a, c, d);
        face(d, b, a);
      } else {
        face(a, c, b);
        face(b, c, d);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  // Include the buried neighbours in the edge normals, then omit them at draw time.
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  geometry.setIndex(exposed);
  return geometry;
}

// Each jittered vertex stays within 51 mm of its lattice point. Check
// the nominal cell and its eight neighbours, without allocating a ray or
// scanning every triangle on each step. Buried faces return deck level.
function groundSampler(geometry) {
  const pos = geometry.attributes.position;
  function height(x, z, a, b, c) {
    const dx = x - pos.getX(a), dz = z - pos.getZ(a);
    const bx = pos.getX(b) - pos.getX(a), bz = pos.getZ(b) - pos.getZ(a);
    const cx = pos.getX(c) - pos.getX(a), cz = pos.getZ(c) - pos.getZ(a);
    const area = bx * cz - bz * cx;
    const v = (dx * cz - dz * cx) / area;
    const w = (dz * bx - dx * bz) / area;
    if (v < -1e-7 || w < -1e-7 || v + w > 1.0000001) return null;
    return Math.max(0, pos.getY(a) * (1 - v - w) + pos.getY(b) * v + pos.getY(c) * w);
  }
  return (x, z) => {
    const u = Math.floor((x / spanX + .5) * cols);
    const v = Math.floor((z - startZ) * rows / spanZ);
    for (let j = Math.max(0, v - 1); j <= Math.min(v + 1, rows - 1); j++) {
      for (let i = Math.max(0, u - 1); i <= Math.min(u + 1, cols - 1); i++) {
        const a = j * (cols + 1) + i, b = a + 1, c = a + cols + 1, d = c + 1;
        const y = (i + j) % 2
          ? height(x, z, a, c, d) ?? height(x, z, d, b, a)
          : height(x, z, a, c, b) ?? height(x, z, b, c, d);
        if (y !== null) return y;
      }
    }
    return 0;
  };
}

// A small local shadow field resolves fragments narrower than a texel in
// the habitat shadow camera. It survives the switch to baked lighting on Low.
function imprint(map, p, radius, height) {
  const { data, width } = map.image;
  const scale = width / 30;
  const x = (15 + p.x) * scale - .5, y = (16.5 - p.z) * scale - .5;
  const dx = -sun.x / sun.y * height * scale, dy = sun.z / sun.y * height * scale;
  const r = Math.max(.78, radius * scale);
  const x0 = Math.max(0, Math.floor(x + Math.min(0, dx) - 1.5 * r));
  const x1 = Math.min(width - 1, x + Math.max(0, dx) + 1.5 * r);
  const y0 = Math.max(0, Math.floor(y + Math.min(0, dy) - 1.5 * r));
  const y1 = Math.min(width - 1, y + Math.max(0, dy) + 1.5 * r);
  for (let v = y0; v <= y1; v++) for (let u = x0; u <= x1; u++) {
    const t = clamp(((u - x) * dx + (v - y) * dy) / (dx * dx + dy * dy), 0, 1);
    const d = Math.hypot(u - x - dx * t, v - y - dy * t) / (r * (1.15 - .6 * t));
    const i = u + v * width;
    data[i] = Math.min(data[i], 42 + 213 * smoothstep(d, .55, 1.26));
  }
}

// A fractured plate with one steep cleavage face and a sloping, chipped
// crown. Duplicate the edges so each facet catches the grazing sun separately.
function breccia() {
  const corners = [
    [.98, -.37, .05], [.35, -.47, .74], [-.68, -.42, .45],
    [-.92, -.33, -.19], [.19, -.43, -.69],
    [.64, .26, .12], [.28, .51, .53], [-.48, .74, .33],
    [-.81, .32, -.14], [.12, .38, -.47],
  ];
  const facets = [0, 1, 2, 0, 2, 3, 0, 3, 4, 5, 7, 6, 5, 9, 7, 7, 9, 8];
  for (let i = 0; i < 5; i++) {
    const j = (i + 1) % 5;
    facets.push(i, i + 5, j, j, i + 5, j + 5);
  }
  const shape = new THREE.BufferGeometry();
  shape.setAttribute('position', new THREE.Float32BufferAttribute(facets.flatMap(i => corners[i]), 3));
  shape.computeVertexNormals();
  return shape;
}

function fragments(height, contacts, random, count) {
  const mesh = new THREE.InstancedMesh(breccia(), new THREE.MeshStandardMaterial({
    color: 0xa6a6a2, roughness: .94,
  }), count);
  const p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), normal = new THREE.Vector3();
  const stone = new THREE.Object3D(), tint = new THREE.Color();
  let used = 0;
  function seat(x, z, r, yaw) {
    const y = height(x, z);
    if (y < r * .95 || clearance(x, z) < .3 || wheelDistance(x, z) < .22 + r) return;
    // Use the rendered height even on the jittered triangles bordering a
    // rut. The base stays buried, with the fracture plane tilted uphill.
    p.set(x, y, z);
    normal.set(height(x - r, z) - height(x + r, z), 2 * r,
      height(x, z - r) - height(x, z + r)).normalize();
    stone.position.set(x, y - .12 * r, z);
    stone.quaternion.setFromUnitVectors(up, normal);
    stone.rotateY(yaw);
    stone.scale.set(r * (1 + .32 * random()), r * (.46 + .57 * random()), r * (.65 + .36 * random()));
    stone.updateMatrix();
    mesh.setMatrixAt(used, stone.matrix);
    const value = .2 + .69 * random();
    mesh.setColorAt(used++, tint.setRGB(value, value * .997, value * (.92 + .1 * random())));
    imprint(contacts, p, r * .83, stone.scale.y * .59);
  }

  // Larger splinters caught along the outer berm, tails facing the turn.
  seat(-1.93, 6.39, .106, -.35);
  seat(-1.76, 6.43, .046, .43);
  seat(-1.58, 6.48, .026, -.56);
  seat(1.59, 6.98, .087, -.22);
  seat(1.77, 6.95, .042, .51);
  seat(2.91, 6.22, .061, -.5);
  seat(3.07, 6.26, .036, -.29);
  for (let attempt = 0; attempt < count * 10 && used < count; attempt++) {
    const x = (random() - .5) * spanX, z = startZ + random() * spanZ;
    const seam = Math.sin(1.63 * x + .75 * z + Math.cos(1.06 * z));
    if (random() < .35 + .34 * seam) continue;
    const r = .015 + .135 * random() ** 2.7;
    const yaw = wheelDistance(x, z) < .56 ? -.24 - 2 * bend * x + .56 * (random() - .5)
      : Math.PI * 2 * random();
    seat(x, z, r, yaw);
  }
  mesh.count = used;
  return mesh;
}

const powder = `
  vec2 metres = vNormalMapUv * 2.68;
  vec4 soil = texture2D(normalMap, vNormalMapUv);
  vec4 grit = texture2D(normalMap, vec2(vNormalMapUv.y, -vNormalMapUv.x) * 3.73);
  vec2 fineSlope = grit.rg * 2. - 1.;
  vec2 slope = soil.rg * 2. - 1. + .32 * vec2(-fineSlope.y, fineSlope.x);

  // UV north is world -Z. Follow the actual ruts, including their turn.
  float east = metres.x;
  float offsetZ = -metres.y - ${crossing} - east * (${heading} + east * ${bend});
  float tyre = offsetZ - sign(offsetZ) * ${axle / 2};
  vec2 across = vec2(-${heading} - 2. * ${bend} * east, -1.);
  float widthDelta = abs(tyre) + .055 * (soil.a - .5);
  float compact = 1. - smoothstep(.184, .24, widthDelta);
  float shoulder = 1. - smoothstep(.008, .048, abs(widthDelta - .213));

  // Staggered grouser bars. Break the impression at patches of loose
  // spoil, and fade the narrow grooves before they start to alias.
  float spacing = 4.15;
  float pitch = spacing * east + 1.82 * abs(tyre) + .12 * sign(tyre) + .085 * soil.a;
  float footprint = max(.02, spacing * fwidth(east) + 1.82 * fwidth(tyre));
  float wear = smoothstep(-.66, .1, .41 + sin(3.06 * east + offsetZ) + .5 * soil.a);
  float mark = compact * wear * smoothstep(.004, .023, abs(tyre))
    * (1. - smoothstep(.21, .54, footprint));
  float groove = fract(pitch) - .5;
  float printDepth = mark * (1. - smoothstep(.069, .168 + .38 * footprint, abs(groove)));
  vec2 cleat = vec2(1., 0.) + .44 * sign(tyre) * across;
  slope *= .85 - .44 * compact;
  slope -= .17 * shoulder * sign(tyre) * across;
  slope -= 4.1 * groove * printDepth * cleat;
  normal = normalize(tbn * vec3(slope, sqrt(max(.001, 1. - dot(slope, slope)))));
  float contact = texture2D(fragmentShadows, (metres + vec2(15., 16.5)) / 30.).r;
  float fines = .56 * (soil.a - .5) + .32 * (grit.a - .5);
  diffuseColor.rgb *= (.24 + .76 * soil.b) * (.84 + .16 * grit.b)
      * (1. + fines * (1. - .55 * compact)) * contact
      * (1. - .15 * compact - .31 * printDepth + .09 * shoulder);
`;

function finish(shader) {
  if (this.fragmentShadows) {
    shader.uniforms.fragmentShadows = { value: this.fragmentShadows };
    shader.fragmentShader = 'uniform sampler2D fragmentShadows;\n' +
      shader.fragmentShader.replace('#include <normal_fragment_maps>', powder);
  }
  if (!this.deckSun) return;
  // Low disables live shadows. Borrow the deck's untiled visibility instead
  // of brightening soil in the shadows of the cabinets and radiator banks.
  shader.uniforms.deckSun = { value: this.deckSun };
  const lights = THREE.ShaderChunk.lights_fragment_begin.replace(
    'getDirectionalLightInfo( directionalLight, directLight );', `
      getDirectionalLightInfo( directionalLight, directLight );
      #ifndef USE_SHADOWMAP
        vec3 site = cameraPosition - (vec4(vViewPosition, 0.) * viewMatrix).xyz;
        directLight.color *= texture2D(deckSun, vec2(site.x / 28.4, (1.5 - site.z) / 29.4) + .5).a;
      #endif
    `);
  shader.fragmentShader = 'uniform sampler2D deckSun;\n' +
    shader.fragmentShader.replace('#include <lights_fragment_begin>', lights);
}

export function addRegolith(scene, low = false) {
  const random = sequence(), size = low ? 512 : 1024;
  const contacts = new THREE.DataTexture(new Uint8Array(size * size).fill(255), size, size, THREE.RedFormat);
  contacts.magFilter = THREE.LinearFilter;
  contacts.minFilter = THREE.LinearMipmapLinearFilter;
  contacts.generateMipmaps = true;
  // The basin already owns a repeating soil sample. Isolated studio scenes
  // can omit the basin and still release their own copy via releaseScene.
  const ground = scene.getObjectByName('Ejecta plain and crater rim');
  const normalMap = ground?.material?.uniforms?.fines?.value ?? makeSoilTexture();
  const soil = new THREE.Mesh(apron(random), new THREE.MeshStandardMaterial({
    color: 0x757574, roughness: .98, normalMap,
  }));
  soil.name = 'Service deck regolith';
  soil.material.fragmentShadows = contacts;
  const surface = groundSampler(soil.geometry);
  const rocks = fragments(surface, contacts, random, low ? 254 : 410);
  rocks.name = 'Regolith fragments';
  contacts.needsUpdate = true;
  const deck = scene.getObjectByName('Dust-scored service deck');
  for (const mesh of [soil, rocks]) {
    mesh.receiveShadow = true;
    mesh.material.deckSun = deck?.material?.normalMap;
    mesh.material.onBeforeCompile = finish;
    scene.add(mesh);
  }
  return surface;
}
