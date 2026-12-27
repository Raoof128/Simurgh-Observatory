import * as THREE from 'three';

const TAU = 2 * Math.PI;

// The room PMREM has no gallery lights. Intersect a reflected eye ray with
// the sill and side lamp rows in room.js. Only the closest lamp in each row
// contributes, so the cost is independent of the number of fittings.
function galleryReflections(shader) {
  shader.fragmentShader = shader.fragmentShader.replace('void main() {', `
    float deckLamp(vec2 offset, float distanceToWall, float radius, float rough) {
      float spread = rough * rough * distanceToWall;
      vec2 blur = vec2(radius + .32 * spread, .045 + 1.55 * spread);
      vec2 d = offset / blur;
      float lobe = 1.0 / (1.0 + dot(d, d));
      return lobe * lobe / (1.0 + 2.8 * spread);
    }

    void main() {
  `).replace('#include <opaque_fragment>', `
    vec3 eye = (vec4(vViewPosition, 0.0) * viewMatrix).xyz;
    vec3 p = cameraPosition - eye;
    vec3 ray = reflect(-normalize(eye), inverseTransformDirection(normal, viewMatrix));

    float frontT = max(p.z + 7.48, 0.0) / max(-ray.z, .06);
    vec2 sill = p.xy + ray.xy * frontT;
    float lampX = clamp(round(sill.x / 1.18), -6.0, 6.0) * 1.18;
    float warm = deckLamp(sill - vec2(lampX, .14), frontT, .145, roughnessFactor)
               * smoothstep(.06, .35, -ray.z);

    float sideT = max(7.88 - sign(ray.x) * p.x, 0.0) / max(abs(ray.x), .06);
    vec2 wall = p.zy + ray.zy * sideT;
    float lampZ = clamp(round((wall.x + 3.38) / 1.635), 0.0, 4.0) * 1.635 - 3.38;
    warm += deckLamp(wall - vec2(lampZ, .319), sideT, .31, roughnessFactor)
          * smoothstep(.06, .35, abs(ray.x));
    outgoingLight += vec3(1.55, .54, .115) * warm * (1.0 - smoothstep(3.7, 4.0, p.z));
    #include <opaque_fragment>
  `);
}

function deckFinish() {
  let seed = 117;
  const noise = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2147483648 - 1;
  // Periodic value noise keeps the polish continuous across the 4 m tile.
  function ripple(period) {
    const n = 1024 / period;
    const field = Float32Array.from({ length: n * n }, noise);
    return (x, y) => {
      const u = x / period, v = y / period;
      const i = Math.floor(u), j = Math.floor(v);
      const k = (i + 1) % n, a = j * n, b = ((j + 1) % n) * n;
      const dx = u - i, dy = v - j;
      const top = field[a + i] * (1 - dx) + field[a + k] * dx;
      const bottom = field[b + i] * (1 - dx) + field[b + k] * dx;
      return top * (1 - dy) + bottom * dy;
    };
  }
  const broad = ripple(64), fine = ripple(16), hammered = ripple(4);
  const plates = Float32Array.from({ length: 16 }, noise);
  const colors = new Uint8ClampedArray(1024 * 1024 * 4);
  const surface = new Uint8ClampedArray(colors.length);
  for (let y = 0; y < 1024; y++) {
    const brush = noise();
    for (let x = 0; x < 1024; x++) {
      const i = 4 * (1024 * y + x);
      const u = Math.min(x % 256, 255 - x % 256);
      const v = Math.min(y % 256, 255 - y % 256);
      const plate = plates[(y >> 8) * 4 + (x >> 8)];
      const patina = broad(x, y) + fine(x, y) * .8;
      const grain = hammered(x, y) * 4 + noise() * 1.8 + brush;
      let tint = plate * 3 + patina * 5 + grain;
      let height = 134 + patina * 15 + grain * 2;
      let rough = 83 + plate * 5 + patina * 19 + grain * 2;
      let metal = 159;
      const edge = Math.min(u, v, u + v - 4);
      if (edge <= 2) {
        tint = edge < 1 ? -27 : edge === 1 ? -9 : 16;
        height = edge < 1 ? 0 : edge === 1 ? 60 : 115;
        rough = edge < 1 ? 211 : 86;
        metal = edge < 1 ? 42 : 160;
      }
      colors[i] = 23 + tint;
      colors[i + 1] = 35 + tint;
      colors[i + 2] = 51 + tint;
      // A ring of burnished metal inside each countersunk fastener.
      const r2 = (u - 12) ** 2 + (v - 12) ** 2;
      if (r2 < 24) {
        const cap = r2 < 11 && (v !== 12 || Math.abs(u - 12) > 2);
        colors[i] = cap ? 98 : 7;
        colors[i + 1] = cap ? 73 : 13;
        colors[i + 2] = cap ? 51 : 19;
        height = cap ? 116 : 32;
        rough = cap ? 56 : 171;
      }
      colors[i + 3] = surface[i + 3] = 255;
      surface[i] = height;
      surface[i + 1] = rough;
      surface[i + 2] = metal;
    }
  }
  function tile(data) {
    const map = new THREE.DataTexture(new Uint8Array(data.buffer), 1024, 1024);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(4, 5.5);
    map.offset.x = .125;
    map.generateMipmaps = true;
    map.magFilter = THREE.LinearFilter;
    map.minFilter = THREE.LinearMipmapLinearFilter;
    map.anisotropy = 8;
    map.needsUpdate = true;
    return map;
  }
  const map = tile(colors);
  map.colorSpace = THREE.SRGBColorSpace;
  // Pack relief, roughness and metalness into one linear GPU texture.
  const finish = tile(surface);
  const material = new THREE.MeshStandardMaterial({
    map, metalness: 1, metalnessMap: finish, roughness: 1, roughnessMap: finish,
    bumpMap: finish, bumpScale: .42,
  });
  material.onBeforeCompile = galleryReflections;
  return material;
}

// Sweep a continuous ribbon with shared edges along each path. Shallow
// bevels pick up grazing light without projecting into the next depth layer.
function inlays(group, material, layer, bevel = false) {
  const vertices = [], indices = [];
  const profile = bevel ? [-1, -.76, .76, 1] : [-1, 1];
  function ribbon(points, width) {
    for (let i = 0; i < points.length; i++) {
      const a = points[Math.max(0, i - 1)], b = points[Math.min(i + 1, points.length - 1)];
      const dx = b.x - a.x, dz = b.y - a.y;
      const k = .5 * width / Math.hypot(dx, dz);
      const p = points[i];
      for (const side of profile) {
        const y = layer * .001 - (bevel && Math.abs(side) === 1 ? .0007 : 0);
        const j = vertices.length / 3, prev = j - profile.length;
        vertices.push(p.x + side * k * dz, y, p.y - side * k * dx);
        if (i > 0 && side !== -1) indices.push(prev - 1, j - 1, j, prev - 1, j, prev);
      }
    }
  }
  const line = (x, z, u, v, width) => ribbon([new THREE.Vector2(x, z), new THREE.Vector2(u, v)], width);
  function arc(radius, start, end, width) {
    const curve = new THREE.ArcCurve(0, -1.6, radius, start, end);
    ribbon(curve.getPoints(Math.ceil((end - start) * 32)), width);
  }
  function finish() {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    material.polygonOffset = true;
    material.polygonOffsetUnits = -layer;
    const mesh = new THREE.Mesh(geometry, material);
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  return { line, arc, ribbon, finish };
}

function contactShadows(group) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(0,5,11,.91)');
  grad.addColorStop(0.45, 'rgba(0,5,11,.72)');
  grad.addColorStop(1, 'rgba(0,5,11,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const spots = [
    [0, -1.6, 4.4, 4.4], [0, 0, 3.3, 1.65],
    [-4, -5.28, 3.5, 2], [4, -5.28, 3.5, 2],
  ];
  const shadows = new THREE.InstancedMesh(
    new THREE.PlaneGeometry().rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(canvas), transparent: true, depthWrite: false,
      polygonOffset: true, polygonOffsetUnits: -8,
    }), spots.length,
  );
  spots.forEach(([x, z, w, h], i) => {
    shadows.setMatrixAt(i, new THREE.Matrix4().makeScale(w, 1, h).setPosition(x, 0.007, z));
  });
  group.add(shadows);
}

export function createFloor(scene) {
  const group = new THREE.Group();
  group.name = 'Observatory deck';
  scene.add(group);
  const deck = new THREE.Mesh(new THREE.PlaneGeometry(16, 22).rotateX(-Math.PI / 2), deckFinish());
  deck.position.z = 3;
  deck.receiveShadow = true;
  group.add(deck);

  const metal = (color, roughness, glow = 0) => new THREE.MeshStandardMaterial({
    color, metalness: .64, roughness, emissive: color, emissiveIntensity: glow,
  });
  const lights = (color, intensity = 1) => new THREE.MeshBasicMaterial({
    color: new THREE.Color(color).multiplyScalar(intensity),
  });
  const routes = { main: lights(0), gate: lights(0), archive: lights(0) };
  const batches = [];
  const layer = (material, depth, bevel) => {
    const batch = inlays(group, material, depth, bevel);
    batches.push(batch);
    return batch;
  };
  const rim = layer(metal(0x8b532f, .3), 1, true);
  const recess = layer(metal(0x070e18, .64), 2);
  const brass = layer(metal(0xdb9144, .24, .13), 3, true);
  const steel = layer(metal(0x2c4154, .34), 3, true);
  const channel = layer(metal(0x321b12, .42), 4);
  const amber = layer(lights(0xff9d35, 3.1), 5);
  const main = layer(routes.main, 6);

  // A partial graduated circle follows the instrument plinth. The break at
  // the front leaves the centre aisle and its two guide rails unobstructed.
  const start = Math.PI / 2 + .34, end = Math.PI / 2 + TAU - .34;
  rim.arc(1.84, start, end, .102);
  recess.arc(1.84, start, end, .074);
  brass.arc(1.84, start, end, .046);
  brass.arc(2.01, start, end, .017);
  for (let i = 1; i < 16; i++) {
    const a = Math.PI / 2 + i * TAU / 16;
    const halfSpan = i === 1 || i === 15 ? .04 : .065;
    amber.arc(1.84, a - halfSpan, a + halfSpan, .022);
    for (const offset of [-.042, 0, .042]) {
      const t = a + offset, r = offset ? 1.965 : 1.906;
      brass.line(r * Math.cos(t), -1.6 + r * Math.sin(t),
        1.998 * Math.cos(t), -1.6 + 1.998 * Math.sin(t), offset ? .01 : .017);
    }
  }
  for (const s of [-1, 1]) {
    const x = s * .31;
    rim.line(x, .12, x, 4.95, .164);
    recess.line(x, .12, x, 4.95, .14);
    brass.line(x, .12, x, 4.95, .102);
    channel.line(x, .12, x, 4.95, .052);
    for (let i = 0; i < 8; i++) {
      const z = .14 + i * .6;
      amber.line(x, z, x, z + .56, .027);
      brass.line(x + s * .061, z + .565, x + s * .061, z + .595, .008);
    }
    // Cyan is reserved for the selected console. Keep the main arrow in
    // view from the arrival point, ahead of any on-screen movement hints.
    main.line(s * .145, .76, 0, .63, .042);
    main.line(s * .42, 1.66, s * .8, 1.66, .046);
    recess.line(s * .42, 1.66, s * .8, 1.66, .096);

    const guide = layer(s < 0 ? routes.gate : routes.archive, 6);
    const path = new THREE.Path();
    path.moveTo(s * .91, 1.66);
    path.bezierCurveTo(s * 2.18, 1.66, s * 2.64, 1.32, s * 2.64, .5);
    path.lineTo(s * 2.64, -2.16);
    path.bezierCurveTo(s * 2.64, -3.52, s * 4, -3.4, s * 4, -4.6);
    const points = path.getPoints(24);
    rim.ribbon(points, .112);
    recess.ribbon(points, .084);
    guide.ribbon(points, .043);
    for (const z of [.33, -1.9]) {
      for (const dir of [-1, 1]) {
        guide.line(s * 2.64 + dir * .12, z, s * 2.64, z - .115, .041);
      }
    }
    brass.line(s * 3.45, -4.63, s * 4.55, -4.63, .034);

    // Peripheral return-air trenches, broken into serviceable sections.
    for (const z of [-6, -3, 0, 3, 9, 12]) {
      const x = s * 6.95;
      rim.line(x, z - 0.96, x, z + 0.96, 0.45);
      recess.line(x, z - 0.93, x, z + 0.93, 0.39);
      for (let i = -11; i <= 11; i++) {
        const v = z + i * 0.08;
        steel.line(x - 0.193, v, x + 0.193, v, 0.04);
      }
    }
    // Paired flush lamps leave the middle clear for the gear inspection.
    for (const z of [-5.2, -2.6, 0, 2.6, 5.2, 7.8, 10.4, 13]) {
      const x = s * (z < 4 ? 5.74 : 3.07);
      rim.line(x, z - 0.81, x, z + 0.81, 0.21);
      recess.line(x, z - 0.78, x, z + 0.78, 0.17);
      brass.line(x, z - .68, x, z + .68, .09);
      channel.line(x, z - .66, x, z + .66, .06);
      amber.line(x, z - .64, x, z + .64, .031);
      brass.line(x, z + 0.69, x, z + 0.75, 0.105);
    }
    brass.line(s * 2.77, 4.32, s * 2.77, 13.95, 0.045);
    for (let i = 0; i < 18; i++) {
      const z = 4.5 + i * 0.5;
      brass.line(s * 2.745, z, s * (i % 4 ? 2.65 : 2.4), z, 0.034);
    }
    for (const z of [4, 8.35, 12.6]) {
      recess.line(s * 3.42, z, s * 4.38, z, 0.24);
      for (let i = 0; i < 6; i++) {
        const x = s * (3.49 + i * 0.15);
        brass.line(x, z - 0.095, x + s * 0.085, z + 0.095, 0.072);
      }
      amber.line(s * 3.45, z - 0.17, s * 4.36, z - 0.17, 0.035);
    }
  }
  for (const batch of batches) batch.finish();
  contactShadows(group);

  function setTarget(id) {
    for (const key of ['main', 'gate', 'archive']) {
      routes[key].color.setHex(key === id ? 0x87efed : 0x334350);
      if (key === id) routes[key].color.multiplyScalar(2);
    }
  }
  setTarget(null);
  return { setTarget };
}
