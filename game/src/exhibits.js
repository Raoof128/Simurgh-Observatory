import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const PI = Math.PI;
const steel = 0x344050, navy = 0x102849, black = 0x060e19, ivory = 0xf0dabb;
const copper = 0xf2ad57, bronze = 0x985122, silver = 0xb9bec9;

function canvasMap(width, height, paint) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  paint(ctx);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

// One repeating enamel tile. Neighbouring lobes share the same outline so
// the gilding reads as one continuous pattern across the case.
function enamelTile(ctx) {
  const ground = ctx.createRadialGradient(128, 128, 12, 128, 128, 167);
  ground.addColorStop(0, '#203e68');
  ground.addColorStop(1, '#08172e');
  ctx.fillStyle = ground;
  ctx.fillRect(0, 0, 256, 256);
  ctx.translate(128, 128);
  ctx.strokeStyle = '#ae7741';
  ctx.lineWidth = 1.9;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(0, -128);
    ctx.bezierCurveTo(8, -88, 40, -74, 65, -71);
    ctx.lineTo(71, -65);
    ctx.bezierCurveTo(74, -40, 88, -8, 128, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, -118, 3.5, 9, 0, 0, 2 * PI);
    ctx.stroke();
    ctx.rotate(PI / 2);
  }
}

function dialFace(ctx) {
  ctx.translate(512, 512);
  const sky = ctx.createRadialGradient(0, 0, 52, 0, 0, 505);
  sky.addColorStop(0, '#804321');
  sky.addColorStop(.27, '#183753');
  sky.addColorStop(.86, '#040e1b');
  sky.addColorStop(1, '#255079');
  ctx.fillStyle = sky;
  ctx.fillRect(-512, -512, 1024, 1024);
  ctx.strokeStyle = '#477299';
  ctx.lineWidth = 1.2;
  for (let i = 1; i <= 8; i++) {
    ctx.beginPath();
    ctx.arc(0, 0, i * 55, 0, 2 * PI);
    ctx.stroke();
  }
  for (let i = 0; i < 24; i++) {
    ctx.beginPath();
    ctx.moveTo(0, -76);
    ctx.lineTo(0, -441);
    ctx.stroke();
    ctx.rotate(PI / 12);
  }
  // Deterministic star positions leave the game's random sequence untouched.
  for (let i = 0; i < 315; i++) {
    const angle = i * 2.399963;
    const radius = 440 * Math.sqrt((i + 1) / 315);
    const size = i % 13 === 0 ? 3 : 1.4;
    ctx.fillStyle = i % 4 ? '#abd6ed' : '#ffd997';
    ctx.beginPath();
    ctx.arc(radius * Math.cos(angle), radius * Math.sin(angle), size, 0, 2 * PI);
    ctx.fill();
  }
}

export function createExhibits(scene) {
  const metal = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: .38, roughness: .32 });
  const polished = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: .65, roughness: .23 });
  const tile = canvasMap(256, 256, enamelTile);
  if (tile) {
    tile.wrapS = tile.wrapT = THREE.RepeatWrapping;
    tile.repeat.set(7, 5);
  }
  const enamel = new THREE.MeshStandardMaterial({
    map: tile, color: tile ? 0xffffff : navy, metalness: .32, roughness: .25,
  });
  const orange = new THREE.MeshStandardMaterial({
    color: 0xff560c, emissive: 0xff3400, emissiveIntensity: .26, roughness: .31, metalness: .21,
  });
  const beacon = new THREE.MeshStandardMaterial({
    color: 0xb64206, emissive: 0xff3700, emissiveIntensity: 2, roughness: .17,
  });
  const cyan = new THREE.MeshStandardMaterial({ color: 0x489fcb, emissive: 0x35c9ff, emissiveIntensity: 1.5 });
  const amber = new THREE.MeshStandardMaterial({ color: 0xffba61, emissive: 0xff860e, emissiveIntensity: 2.6 });
  const tracks = [];
  const batches = new Map();
  let mount;

  // Both cases are built in wall coordinates, with +Z pointing into the room.
  function part(shape, finish, x, y, z, rx = 0, rz = 0) {
    const g = shape.index ? shape.toNonIndexed() : shape;
    if (g !== shape) shape.dispose();
    g.rotateX(rx).rotateZ(rz).translate(x, y, z);
    const alloy = finish === copper || finish === bronze || finish === silver;
    const material = finish.isMaterial ? finish : alloy ? polished : metal;
    if (material.vertexColors) {
      const rgb = new THREE.Color(finish);
      const data = new Float32Array(g.attributes.position.count * 3);
      for (let i = 0; i < data.length; i += 3) rgb.toArray(data, i);
      g.setAttribute('color', new THREE.BufferAttribute(data, 3));
    }
    if (!batches.has(material)) batches.set(material, []);
    batches.get(material).push(g);
  }

  function box(color, x, y, z, w, h, d, r = 0, roll = 0) {
    part(r ? new RoundedBoxGeometry(w, h, d, 1, r) : new THREE.BoxGeometry(w, h, d),
      color, x, y, z, 0, roll);
  }
  function disc(color, x, y, z, r, depth) {
    part(new THREE.CylinderGeometry(r, r, depth, r > .2 ? 64 : r < .04 ? 12 : 32), color, x, y, z, PI / 2);
  }
  function ring(color, x, y, z, radius, gauge) {
    part(new THREE.TorusGeometry(radius, gauge, 6, radius > .25 ? 80 : 32), color, x, y, z);
  }
  function compass(x, y, z, radius) {
    const points = [];
    for (let i = 0; i <= 16; i++) {
      const a = i * PI / 8;
      const r = radius * (i % 2 ? .25 : i % 4 ? .73 : 1);
      points.push([r * Math.cos(a), r * Math.sin(a), 0]);
    }
    const vertices = [];
    for (let i = 0; i < 16; i++) vertices.push(0, 0, radius * .25, ...points[i], ...points[i + 1]);
    const star = new THREE.BufferGeometry();
    star.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    // Match the UV attribute of the other meshes in the polished batch.
    star.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(vertices.length / 3 * 2), 2));
    star.computeVertexNormals();
    part(star, copper, x, y, z);
  }
  function plaque(x, y, z, w, h, title, subtitle, light = false) {
    const height = Math.round(1024 * h / w);
    const map = canvasMap(1024, height, ctx => {
      ctx.fillStyle = light ? '#ffe8b9' : '#061221';
      ctx.fillRect(0, 0, 1024, height);
      ctx.strokeStyle = light ? '#7f4217' : '#bf873e';
      ctx.lineWidth = 3;
      ctx.strokeRect(8, 8, 1008, height - 16);
      ctx.fillStyle = light ? '#152432' : '#f5ead4';
      ctx.font = 'bold ' + Math.round(height * .42) + 'px sans-serif';
      ctx.fillText(title, 38, height * .49, 948);
      ctx.fillStyle = light ? '#8b3011' : '#92f3ed';
      ctx.font = 'bold ' + Math.round(height * .23) + 'px monospace';
      ctx.fillText(subtitle, 40, height * .83, 944);
    });
    if (!map) return;
    part(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, toneMapped: false }), x, y, z);
  }

  function cabinet(side, title, subtitle) {
    mount = new THREE.Group();
    mount.name = title;
    mount.rotation.y = -side * PI / 2;
    mount.position.set(side * 7.96, 0, -1);
    scene.add(mount);
    box(black, 0, 1.48, .17, 2.82, 2.96, .34, .13);
    box(navy, 0, 1.76, .32, 2.68, 2.26, .21, .1);
    box(black, 0, 1.69, .411, 2.48, 1.98, .08, .04);
    part(new THREE.PlaneGeometry(2.42, 1.92), enamel, 0, 1.73, .453);
    box(black, 0, .12, .53, 2.68, .24, 1.04, .065);
    box(bronze, 0, .191, .545, 2.71, .074, 1.048, .025);
    box(navy, 0, .43, .56, 2.73, .466, 1.04, .07);
    box(steel, 0, .71, .58, 2.85, .13, 1.116, .04);
    box(copper, 0, .719, 1.141, 2.77, .038, .018);
    box(amber, 0, .657, 1.119, 2.58, .011, .012);
    box(copper, 0, .43, 1.08, 1.94, .38, .06, .026);
    plaque(0, .43, 1.113, 1.83, .303, title, subtitle);
    box(navy, 0, 2.805, .51, 2.83, .23, .94, .075);
    box(bronze, 0, 2.82, .976, 2.69, .12, .029, .012);
    box(black, 0, 2.82, .989, 2.62, .08, .019);
    box(copper, 0, 2.728, .965, 2.68, .021, .028);
    for (let j = -2; j <= 2; j++) {
      box(amber, j * .522, 2.82, 1, .403, .023, .013);
    }
    for (const s of [-1, 1]) {
      const x = 1.305 * s;
      box(steel, x, 1.73, .505, .196, 1.936, .48, .052);
      box(copper, x, 1.73, .735, .148, 1.914, .053, .026);
      box(navy, x, 1.73, .756, .117, 1.893, .033, .016);
      box(bronze, x, 1.73, .776, .047, 1.39, .018);
      box(amber, x, 1.73, .787, .013, 1.272, .01);
      box(copper, 1.203 * s, 1.73, .49, .032, 1.932, .07);
      box(black, s * 1.154, .43, 1.075, .235, .285, .023);
      for (let j = -2; j <= 2; j++) box(steel, s * 1.154, .43 + j * .05, 1.097, .211, .02, .03);
      for (const y of [.919, 2.541]) {
        disc(black, x, y, .778, .097, .042);
        ring(copper, x, y, .8, .089, .01);
        compass(x, y, .801, .074);
      }
    }
  }

  function finishCabinet() {
    for (const [material, parts] of batches) {
      mount.add(new THREE.Mesh(mergeGeometries(parts), material));
      for (const g of parts) g.dispose();
    }
    batches.clear();
  }

  cabinet(-1, 'FLIGHT DATA RECORDER', 'PORT   /   01     MAGNETIC TAPE TRANSPORT');
  box(bronze, 0, 1.987, .493, 2.308, 1.17, .08, .039);
  box(navy, 0, 1.987, .524, 2.262, 1.122, .066, .032);
  plaque(0, 2.448, .561, 1.035, .138, 'PORT   /   01', 'MAGNETIC TAPE TRANSPORT');
  const reelY = 1.935, guideY = 1.496;
  for (const s of [-1, 1]) {
    const x = s * .637, radius = s < 0 ? .328 : .245;
    disc(black, x, reelY, .589, .431, .068);
    ring(bronze, x, reelY, .624, .418, .012);
    disc(0x633020, x, reelY, .674, radius, .104);
    for (let r = radius - .014; r > .126; r -= .027) ring(0x391c16, x, reelY, .726, r, .003);
    ring(copper, x, reelY, .756, .389, .022);
    ring(silver, x, reelY, .762, .353, .009);
    for (let j = 0; j < 6; j++) {
      const a = j * PI / 3 + s * .28;
      const dx = -Math.sin(a), dy = Math.cos(a);
      box(copper, x + .24 * dx, reelY + .24 * dy, .75, .066, .296, .03, .012, a);
      box(navy, x + .24 * dx, reelY + .24 * dy, .765, .038, .214, .009, 0, a);
      disc(ivory, x + .389 * dx, reelY + .389 * dy, .778, .012, .009);
    }
    disc(bronze, x, reelY, .754, .119, .063);
    disc(navy, x, reelY, .795, .098, .026);
    ring(copper, x, reelY, .807, .086, .009);
    compass(x, reelY, .81, .071);

    // Both reels feed at an external tangent. Different spool radii change
    // the departure angle and the amount of tape wrapped around each guide.
    const guideX = .365, guideR = .054;
    const dx = guideX - Math.abs(x), dy = guideY - reelY;
    const angle = Math.atan2(dy, dx) + Math.acos((radius - guideR) / Math.hypot(dx, dy));
    const ax = x + s * radius * Math.cos(angle), ay = reelY + radius * Math.sin(angle);
    const bx = s * (guideX + guideR * Math.cos(angle)), by = guideY + guideR * Math.sin(angle);
    box(0x96452a, (ax + bx) / 2, (ay + by) / 2, .674,
      Math.hypot(ax - bx, ay - by), .009, .088, 0, Math.atan2(by - ay, bx - ax));
    disc(silver, s * guideX, guideY, .647, guideR, .18);
    const wrap = PI / 2 + angle;
    part(new THREE.CylinderGeometry(guideR + .004, guideR + .004, .088, 12, 1, true,
      s < 0 ? -wrap : 0, wrap), 0x96452a, s * guideX, guideY, .674, PI / 2);
    disc(copper, s * guideX, guideY, .743, .061, .018);
    disc(black, s * guideX, guideY, .755, .024, .009);
    for (let j = 0; j < 4; j++) box(j === 3 ? amber : cyan, s * (.91 + j * .052), 1.513, .563, .033, .062, .018);
  }
  box(0x96452a, 0, guideY - .058, .674, .73, .009, .088);
  box(black, 0, 1.512, .67, .39, .139, .227, .02);
  box(copper, 0, 1.512, .788, .29, .063, .021);
  box(black, 0, 1.512, .799, .237, .029, .01);

  // The raised amber lens projects beyond both reel hubs, keeping its
  // orange signal visible from the oblique approach to the port wall.
  disc(black, 0, reelY, .657, .195, .203);
  disc(bronze, 0, reelY, .768, .184, .083);
  ring(copper, 0, reelY, .801, .172, .019);
  disc(beacon, 0, reelY, .865, .143, .142);
  for (const z of [.829, .877, .925]) ring(copper, 0, reelY, z, .144, .008);
  part(new THREE.SphereGeometry(.138, 32, 18).scale(1, 1, .61), beacon, 0, reelY, .932);
  ring(amber, 0, reelY, .999, .084, .01);
  disc(amber, 0, reelY, 1.012, .042, .014);
  box(black, -.21, .807, .785, 1.68, .064, .613, .025);
  box(orange, -.21, 1.114, .784, 1.59, .555, .55, .052);
  for (const s of [-1, 1]) {
    const x = -.21 + s * .622;
    box(bronze, x, 1.114, .784, .107, .568, .564, .02);
    box(ivory, x, 1.114, 1.068, .074, .519, .017);
    for (const y of [.903, 1.324]) {
      disc(black, x, y, 1.079, .026, .015);
      disc(copper, x, y, 1.089, .018, .012);
      box(black, x, y, 1.096, .023, .005, .004, 0, s * .68);
    }
    box(bronze, -.21, 1.114 + s * .202, 1.053, 1.073, .024, .026, .01);
  }
  box(black, -.21, 1.113, 1.06, 1.068, .315, .021, .01);
  plaque(-.21, 1.113, 1.073, 1.019, .288, 'FLIGHT RECORDER', 'DO NOT OPEN   /   FR–01', true);
  box(bronze, .899, .802, .712, .438, .054, .462, .02);
  box(navy, .899, 1.101, .712, .405, .572, .436, .035);
  disc(black, .899, 1.197, .948, .137, .04);
  ring(copper, .899, 1.197, .976, .115, .014);
  for (let i = -2; i <= 2; i++) box(i === 2 ? amber : cyan, .899 + i * .053, .925, .939, .032, .068, .02);
  for (const dx of [-.039, .039]) for (const dy of [-.039, .039]) disc(silver, .899 + dx, 1.197 + dy, .98, .015, .028);
  finishCabinet();

  cabinet(1, 'PLANETARY ORRERY', 'STARBOARD   /   02     KINETIC SCALE MODEL');
  const cy = 1.727;
  disc(black, 0, cy, .467, .931, .032);
  const chart = canvasMap(1024, 1024, dialFace);
  const dial = new THREE.MeshStandardMaterial({
    map: chart, metalness: .18, roughness: .38, color: chart ? 0xd3e4ff : navy,
  });
  part(new THREE.CircleGeometry(.912, 96), dial, 0, cy, .485);
  ring(bronze, 0, cy, .488, .911, .028);
  ring(copper, 0, cy, .509, .919, .01);
  ring(copper, 0, cy, .493, .821, .009);
  ring(cyan, 0, cy, .488, .807, .003);
  for (let j = 0; j < 60; j++) {
    const angle = j * PI / 30;
    const x = -.857 * Math.sin(angle), y = cy + .857 * Math.cos(angle);
    if (j % 15 === 0) compass(x, y, .488, .032);
    else box(j % 5 ? silver : copper, x, y, .493, .009, j % 5 ? .026 : .053, .013, 0, angle);
  }
  for (const s of [-1, 1]) {
    const x = s * 1.109;
    box(bronze, x, cy, .497, .088, 1.691, .091, .028);
    box(copper, x, cy, .541, .031, 1.598, .016);
    for (const y of [cy - .768, cy + .768]) {
      disc(bronze, x, y, .573, .081, .098);
      disc(navy, x, y, .629, .065, .025);
      ring(copper, x, y, .643, .06, .007);
      compass(x, y, .643, .049);
    }
  }
  disc(bronze, 0, cy, .531, .174, .09);
  ring(copper, 0, cy, .567, .167, .014);
  disc(steel, 0, cy, .644, .093, .147);
  for (let j = 0; j < 16; j++) {
    const angle = j * PI / 8;
    box(copper, -.143 * Math.sin(angle), cy + .143 * Math.cos(angle), .607,
      .015, .074, .067, 0, angle);
  }
  ring(copper, 0, cy, .641, .16, .009);
  part(new THREE.SphereGeometry(.133, 36, 24), amber, 0, cy, .8);

  // Longitude is periodic so a rotating enamel globe never shows a seam.
  const strata = canvasMap(256, 128, ctx => {
    for (let j = 0; j < 128; j++) {
      const tone = .8 + .13 * Math.cos(.32 * j) + .07 * Math.sin(j * 1.12);
      ctx.fillStyle = 'hsl(0 0% ' + Math.round(100 * tone) + '%)';
      ctx.beginPath();
      ctx.moveTo(0, 135);
      for (let x = 0; x <= 256; x += 2) {
        const a = x * PI / 128;
        ctx.lineTo(x, j + Math.sin(j * PI / 128) * (4 * Math.sin(2 * a) + 2 * Math.cos(5 * a + j * .1)));
      }
      ctx.lineTo(256, 135);
      ctx.fill();
    }
  });

  // Tilt after scaling so the planets travel on the exposed wire tracks.
  function orbit(a, b, tilt, size, color, speed, phase) {
    const wire = new THREE.TorusGeometry(1, .006 / a, 6, 120);
    wire.scale(a, b, a);
    part(wire, copper, 0, cy, .8, tilt);
    const planet = new THREE.Mesh(new THREE.SphereGeometry(size, 32, 20),
      new THREE.MeshStandardMaterial({ color, map: strata, metalness: .19, roughness: .22 }));
    if (size > .08) {
      const band = new THREE.Mesh(new THREE.RingGeometry(size * 1.24, size * 1.57, 64),
        new THREE.MeshStandardMaterial({ color: copper, metalness: .56, roughness: .29, side: THREE.DoubleSide }));
      band.rotation.x = PI / 2;
      planet.add(band);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(size * 1.69, .003, 6, 64), band.material);
      band.add(rim);
      planet.rotation.set(-.36, 0, 0, 'ZXY');
    }
    mount.add(planet);
    tracks.push({ planet, a, yRadius: b * Math.cos(tilt), depth: b * Math.sin(tilt), speed, phase, ringed: size > .08 });
  }
  orbit(.315, .269, .33, .043, 0xee8355, .65, .5);
  orbit(.528, .426, -.352, .062, 0x57cbe8, .39, 2.61);
  orbit(.77, .59, .257, .088, 0xf1b66c, .21, 4.16);
  orbit(1.012, .763, -.23, .057, 0xbbe7e0, .13, 5.95);
  finishCabinet();

  function update(time) {
    for (const t of tracks) {
      const angle = t.phase + t.speed * time;
      const sin = Math.sin(angle), cos = Math.cos(angle);
      t.planet.position.set(t.a * cos, cy + t.yRadius * sin, .8 + t.depth * sin);
      // Align the ring axle with the projected tangent so its rim clears
      // the wire even as the globe travels around the ends of the ellipse.
      if (t.ringed) t.planet.rotation.z = Math.atan2(t.a * sin, t.yRadius * cos);
      t.planet.rotation.y = angle * .65;
    }
    beacon.emissiveIntensity = 2.15 + .42 * Math.sin(time * 2.2);
  }
  update(0);
  return { update };
}
