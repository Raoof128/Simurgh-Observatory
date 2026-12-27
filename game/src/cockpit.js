import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const TAU = Math.PI * 2;
const black = 0x070a11, graphite = 0x181b26, midnight = 0x0a1b38;
const lapis = 0x11356a, gold = 0xe6a34f, gilt = 0xffcd83, bronze = 0x8f4c22;
const hide = 0x413b3a, suede = 0x231f22, pearl = 0xe6cdb1;

// Static brasswork, upholstery and trim share one draw per finish. Only the
// yoke, needles and the floating attitude card need their own local transforms.
function workshop(target) {
  const sets = new Map();
  function cast(material, color, geometry, x = 0, y = 0, z = 0) {
    const g = geometry.index ? geometry.toNonIndexed() : geometry;
    g.translate(x, y, z);
    const positions = g.attributes.position;
    const tint = new THREE.Color(color);
    const rgb = new Float32Array(positions.count * 3);
    const uv = new Float32Array(positions.count * 2);
    for (let i = 0; i < positions.count; i++) {
      tint.toArray(rgb, 3 * i);
      // Continuous grain across adjacent cut panels and the curved seam tape.
      uv[i * 2] = (positions.getX(i) + positions.getZ(i) * .38) / 95;
      uv[i * 2 + 1] = (positions.getY(i) + positions.getZ(i) * .19) / 95;
    }
    g.setAttribute('color', new THREE.BufferAttribute(rgb, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    if (!sets.has(material)) sets.set(material, []);
    sets.get(material).push(g);
  }
  function plate(material, color, outline, front, depth, bevel) {
    const shape = new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y)));
    cast(material, color, new THREE.ExtrudeGeometry(shape, {
      depth, bevelEnabled: bevel > 0, bevelSegments: 3, bevelThickness: bevel, bevelSize: bevel,
    }), 0, 0, front - depth - bevel);
  }
  function wire(material, color, path, radius, sides = 8) {
    const spline = new THREE.CatmullRomCurve3(path.map(p => new THREE.Vector3(...p)));
    cast(material, color, new THREE.TubeGeometry(spline, (path.length - 1) * 5, radius, sides));
  }
  function disc(material, color, x, y, z, radius, depth, base = radius, sides = 40) {
    const g = new THREE.CylinderGeometry(radius, base, depth, sides).rotateX(Math.PI / 2);
    cast(material, color, g, x, y, z - depth / 2);
  }
  function rim(material, color, x, y, z, radius, width) {
    cast(material, color, new THREE.TorusGeometry(radius, width, 8, radius > 25 ? 56 : 28), x, y, z);
  }
  function finish(mirror = false) {
    for (const [material, pieces] of sets) {
      const geometry = mergeGeometries(pieces);
      const mesh = new THREE.Mesh(geometry, material);
      target.add(mesh);
      if (mirror) {
        const twin = mesh.clone();
        twin.scale.x = -1;
        target.add(twin);
      }
    }
    sets.clear();
  }
  return { cast, plate, wire, disc, rim, finish };
}

function paint(size, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Cockpit instruments require Canvas 2D.');
  draw(ctx);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

function finishes() {
  const grain = paint(256, ctx => {
    const data = ctx.createImageData(256, 256);
    let seed = 314;
    for (let i = 0; i < data.data.length; i += 4) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const luma = 209 + (seed >>> 27) + ((i / 4 + (i >> 10)) % 5 < 2 ? 15 : 0);
      data.data[i] = data.data[i + 1] = data.data[i + 2] = luma;
      data.data[i + 3] = 255;
    }
    ctx.putImageData(data, 0, 0);
    ctx.strokeStyle = '#22180027';
    ctx.lineWidth = 2.4;
    for (let x = 0; x <= 256; x += 64) {
      for (let y = 0; y <= 256; y += 64) {
        ctx.beginPath();
        for (let n = 0; n <= 16; n++) {
          const angle = n * TAU / 16, r = n % 2 ? 22 : 32;
          ctx.lineTo(x + Math.cos(angle) * r, y + Math.sin(angle) * r);
        }
        ctx.stroke();
      }
    }
  });
  grain.wrapS = grain.wrapT = THREE.RepeatWrapping;
  const finish = (metalness, roughness, extra) => new THREE.MeshStandardMaterial({
    vertexColors: true, metalness, roughness, ...extra,
  });
  return {
    metal: finish(.67, .27, { envMapIntensity: 1.35 }),
    shell: finish(.29, .48, { map: grain }),
    glove: finish(.05, .71, { map: grain, bumpMap: grain, bumpScale: .0011 }),
    edge: new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(1.6, 1.6, 1.6) }),
    lamp: new THREE.MeshBasicMaterial({ vertexColors: true }),
  };
}

// A faceted, high-relief wind rose. Each pair of faces catches the light at
// opposing angles, including on the much smaller embroidered cuff badges.
function rose(shop, metal, x, y, z, radius, orientation) {
  for (let side = 0; side < 2; side++) {
    const vertices = [];
    for (let i = 0; i < 8; i++) {
      const a = i * TAU / 8, b = a + (side ? 1 : -1) * TAU / 16;
      const length = radius * (i % 2 ? .74 : 1);
      const tip = [length * Math.cos(a), length * Math.sin(a), 0];
      const foot = [radius * .29 * Math.cos(b), radius * .29 * Math.sin(b), .4];
      vertices.push(0, 0, radius * .26, ...(side ? tip : foot), ...(side ? foot : tip));
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    g.computeVertexNormals();
    if (orientation) g.applyQuaternion(orientation);
    shop.cast(metal, side ? gilt : gold, g, x, y, z);
  }
}

// Full-width mouldings are sampled symmetrically. The coaming sits just below
// the lower edge of the forward 60% of the frame at a vertical FOV of 64°.
function canopy(group, { metal, shell, edge }) {
  const cabin = workshop(group);
  const across = half => [...half.slice(1).reverse().map(([x, y]) => [-x, y]), ...half];
  const contour = points => new THREE.SplineCurve(
    across(points).map(([x, y]) => new THREE.Vector2(x, y))
  ).getPoints(64).map(v => [v.x, v.y]);
  const lip = [[0, -109], [180, -114], [352, -126], [534, -155],
    [690, -182], [860, -225], [1170, -310], [1890, -360]];
  const brow = [[0, -129], [144, -137], [267, -154], [351, -175], [388, -191],
    [450, -236], [567, -257], [667, -278], [719, -306], [800, -399], [1044, -684]];
  const well = [[0, -308], [144, -310], [236, -321], [388, -363],
    [490, -420], [617, -550], [910, -943]];
  for (const [path, z, color, bevel] of [[lip, -27, midnight, 7], [brow, -15, pearl, 7]]) {
    const points = contour(path);
    cabin.plate(shell, color, [...points, [-points[0][0], -1500], [points[0][0], -1500]], z, 16, bevel);
  }
  const panel = contour(brow).map(([x, y]) => [x * .944, y - 12]);
  cabin.plate(shell, graphite, [...panel, [980, -1300], [-980, -1300]], 0, 21, 5);
  // The recessed lower footwell covers the lower half of the filled fascia.
  const inset = contour(well).map(([x, y]) => [x * .94, y - 3]);
  cabin.plate(shell, 0x06090f, [...inset, [840, -1250], [-840, -1250]], 6, 10, 3);
  for (const [profile, yOff, z, radius, paint, finish] of [
    [lip, 0, -22, 10, black, shell], [lip, 4, -14, 2.7, gilt, metal],
    [lip, 6, -12, .95, 0x97d7ff, edge], [lip, -5, -13, 2.3, bronze, metal],
    [brow, 3, -9, 3.4, gold, metal], [brow, 5, -7, 1.25, gilt, metal],
    [well, 4, 6, 4, graphite, metal], [well, 0, 9, 1.1, bronze, metal],
  ]) cabin.wire(finish, paint, across(profile).map(([x, y]) => [x, y + yOff, z]), radius);
  cabin.wire(metal, gold, across(brow).map(([x, y]) => [.944 * x, y - 12, 2]), 2.4);
  cabin.finish();

  const side = workshop(group);
  const arch = [[514, -173], [588, -163], [636, -139], [689, -74],
    [749, 78], [813, 294], [880, 558], [985, 1010]];
  const pillar = [[684, -76], [708, -65], [715, -156], [759, -204], [915, -232]];
  side.plate(shell, midnight, [[480, -162], [595, -162], [644, -141], [694, -71],
    [726, -73], [734, -160], [775, -206], [860, -224], [802, -242], [539, -194]], -21, 18, 4);
  for (const [offset, depth, width, tint, finish] of [
    [24, -29, 25, graphite, shell], [15, -14, 13, bronze, metal],
    [10, -8, 8, pearl, shell], [1, -5, 3, gilt, metal],
    [0, -2, 1, 0x9dd6fa, edge], [20, -4, 2, gold, metal], [39, -9, 4, bronze, metal],
  ]) {
    // Tuck the ends inside the coaming so the two rolled edges meet smoothly.
    side.wire(finish, tint, arch.map(([x, y], i) =>
      [x + offset * Math.min(1, i / 3), y, depth - (i === 0 ? 32 : 0)]), width);
  }
  side.wire(metal, bronze, pillar.map(([x, y]) => [x + 18, y, -17]), 12);
  side.wire(metal, gilt, pillar.map(([x, y]) => [x + 16, y, -6]), 3);
  side.wire(metal, gold, [[555, -165, -9], [633, -184, -9], [690, -194, -9],
    [684, -151, -9], [693, -99, -9]], 2.6);
  side.disc(metal, gold, 702, -71, 0, 4, 8, 5, 12);
  side.finish(true);
}

function instrumentFace(kind) {
  const attitude = kind === 'attitude', trim = kind === 'trim';
  const map = paint(512, ctx => {
    ctx.translate(256, 256);
    const glass = ctx.createRadialGradient(0, 0, 3, 0, 0, 256);
    glass.addColorStop(0, attitude ? '#ffc36a' : '#20334a');
    glass.addColorStop(.24, attitude ? '#6ab6e0' : '#182c44');
    glass.addColorStop(.7, attitude ? '#17497d' : '#101929');
    glass.addColorStop(1, '#03050a');
    ctx.fillStyle = glass;
    ctx.fillRect(-256, -256, 512, 512);
    if (attitude) {
      const ground = ctx.createLinearGradient(0, 0, 0, 248);
      ground.addColorStop(0, '#483121');
      ground.addColorStop(.32, '#1c1b22');
      ground.addColorStop(1, '#040811');
      ctx.fillStyle = ground;
      ctx.fillRect(-256, 0, 512, 256);
      ctx.fillStyle = '#ffc466';
      ctx.fillRect(-256, -4, 512, 8);
      ctx.fillStyle = '#f3efca';
      for (let i = -3; i <= 3; i++) {
        if (!i) continue;
        const w = i % 2 ? 34 : 74;
        ctx.fillRect(-w / 2, 52 * i, w, 3);
      }
    }
    if (trim) {
      ctx.strokeStyle = '#ffab40';
      ctx.lineWidth = 17;
      ctx.shadowBlur = 20;
      ctx.shadowColor = '#fa661c';
      ctx.beginPath();
      ctx.arc(0, 6, 148, Math.PI, TAU);
      ctx.stroke();
      ctx.fillStyle = '#ffcc74';
      ctx.fillRect(-208, 5, 416, 9);
      ctx.beginPath();
      ctx.moveTo(0, 24);
      ctx.lineTo(-48, 122);
      ctx.lineTo(0, 99);
      ctx.lineTo(48, 122);
      ctx.fill();
      return;
    }
    const divisions = attitude ? 36 : 60;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 32px monospace';
    for (let i = 0; i < divisions; i++) {
      const angle = i * TAU / divisions;
      const major = i % (attitude ? 3 : 5) === 0;
      if (!attitude && i > 25 && i < 35) continue;
      ctx.fillStyle = major ? '#ffd486' : '#d99b50';
      ctx.save();
      ctx.rotate(angle);
      ctx.fillRect(major ? -3 : -1.5, -238, major ? 6 : 3, major ? 31 : 13);
      ctx.restore();
      if (!attitude && major) {
        ctx.fillText(String(((i + 25) % 60) / 5 * (kind === 'brake' ? 10 : 1)),
          176 * Math.sin(angle), -176 * Math.cos(angle));
      }
    }
    if (!attitude) {
      ctx.font = 'bold 26px monospace';
      ctx.fillStyle = '#e0ad66';
      ctx.fillText(kind === 'brake' ? 'BRK %' : 'G', 0, 126);
    }
    const gleam = ctx.createLinearGradient(-40, -239, 58, 143);
    gleam.addColorStop(0, '#bcdfff17');
    gleam.addColorStop(.41, '#d0edff09');
    gleam.addColorStop(.42, '#10182800');
    ctx.fillStyle = gleam;
    ctx.fillRect(-256, -256, 512, 512);
  });
  return new THREE.MeshBasicMaterial({ map, color: new THREE.Color(1.65, 1.65, 1.65) });
}

function instruments(group, { metal, shell, edge, lamp }) {
  const panel = workshop(group);
  const trim = instrumentFace('trim');
  function gauge(kind, x, y, r) {
    panel.disc(shell, black, x, y, 7, r + 7, 9, r + 10);
    panel.disc(metal, bronze, x, y, 12, r + 4, 6, r + 7);
    panel.rim(metal, gilt, x, y, 12, r + 3, 2.3);
    panel.rim(metal, black, x, y, 13, r, 1.55);
    const face = new THREE.Mesh(new THREE.CircleGeometry(r, 64),
      kind === 'trim' ? trim : instrumentFace(kind));
    face.position.set(x, y, 12.5);
    group.add(face);
    return face;
  }
  const horizon = gauge('attitude', 0, -206, 61);
  panel.wire(edge, 0xf8ae40, [[-55, -206, 14], [55, -206, 14]], 1.45);
  panel.plate(edge, 0xffcf78, [[0, -201], [5, -206], [0, -211], [-5, -206]], 16, 1, 0);
  panel.plate(metal, gold, [[-8, -265], [-3, -253], [3, -253], [8, -265]], 16, 2, .6);
  const brake = gauge('brake', -149, -214, 48);
  const load = gauge('load', 149, -214, 48);
  for (const side of [-1, 1]) {
    gauge('trim', 293 * side, -226, 25);
    for (const x of [76, 217]) {
      for (const y of [x === 76 ? -155 : -172, -265]) {
        panel.disc(metal, bronze, side * x, y, 5, 4.3, 5, 5, 12);
        panel.disc(metal, black, side * x, y, 5.4, 2, 1, 2, 6);
      }
    }
  }
  panel.finish();
  const needle = new THREE.Group();
  const pointer = workshop(needle);
  pointer.plate(edge, 0xffbf5b, [[-1, 44], [1, 44], [2, -12], [0, -18], [-2, -12]], 2, 1, .25);
  pointer.disc(metal, gilt, 0, 0, 4, 4, 3, 5, 16);
  pointer.finish();
  const second = needle.clone();
  needle.position.copy(brake.position);
  second.position.copy(load.position);
  group.add(needle, second);

  const controls = workshop(group);
  const plate = [[344, -291], [526, -293], [547, -301], [598, -355], [600, -363],
    [578, -362], [465, -343], [346, -333], [337, -317], [333, -301]];
  controls.plate(metal, bronze, plate, 12, 18, 5);
  controls.plate(metal, gilt, plate, 14, 5, 3);
  controls.plate(shell, graphite, plate, 16, 4, 1.5);
  const accent = [[541, -387], [566, -374], [621, -390], [681, -443],
    [747, -533], [685, -535], [590, -452]];
  controls.plate(metal, gold, accent, 12, 16, 5);
  controls.plate(shell, lapis, accent, 14, 4, 2);
  for (let i = 0; i < 3; i++) {
    const x = 364 + 28 * i;
    controls.disc(metal, black, x, -313, 19, 12, 4, 13, 24);
    controls.rim(metal, gold, x, -313, 19, 9.5, 1.8);
    controls.cast(lamp, 0xffffff, new THREE.SphereGeometry(8, 16, 10).scale(1, 1, .49), x, -313, 19);
  }
  for (const [x, y, z] of [[368, -244, 2], [471, -310, 17], [526, -323, 17]]) {
    controls.disc(metal, black, x, y, z + 2, 20, 3, 21);
    controls.disc(metal, bronze, x, y, z + 12, 16, 10, 18);
    for (let k = 0; k < 20; k++) {
      const a = TAU * k / 20;
      controls.cast(metal, gold, new THREE.BoxGeometry(1.6, 1.6, 9).rotateZ(a),
        x + 16.6 * Math.cos(a), y + 16.6 * Math.sin(a), z + 7);
    }
    controls.rim(metal, gilt, x, y, z + 12, 15.5, 1.4);
    controls.disc(metal, gold, x, y, z + 12.5, 14.3, 2);
    controls.wire(metal, bronze, [[x - 5, y + 12, z + 13], [x - 2, y + 5, z + 13]], 1);
  }
  controls.finish(true);
  return { needle, second, horizon };
}

// Model one right glove, then instance its geometry under a reflected transform.
// The curled fingers pass behind the post and return on the inboard side.
// The opposed thumb lies on the front, with the cuff aligned to the forearm.
function pilot(shop, { glove, metal }) {
  const origin = new THREE.Vector3(278, 42, 10);
  const axis = new THREE.Vector3(.61, -.51, .67).normalize();
  const dorsal = new THREE.Vector3(-.46, .65, .86).projectOnPlane(axis).normalize();
  const lateral = new THREE.Vector3().crossVectors(axis, dorsal);
  const basis = new THREE.Matrix4().makeBasis(lateral, axis, dorsal).setPosition(origin);
  const point = (s, r, angle = 0) =>
    new THREE.Vector3(Math.sin(angle) * r, s, Math.cos(angle) * r).applyMatrix4(basis);

  function lathe(finish, color, profile, start = 0, length = TAU) {
    const section = profile.map(([s, r]) => new THREE.Vector2(r, s));
    const g = new THREE.LatheGeometry(section, Math.ceil(32 * length / TAU), start, length);
    shop.cast(finish, color, g.applyMatrix4(basis));
  }
  const seam = (profile, angle, r) => shop.wire(metal, gold,
    profile.map(([s, width]) => point(s, width, angle).toArray()), r, 6);
  const hand = [[-39, 0], [-34, 18], [-19, 32], [0, 43], [19, 46], [34, 45],
    [51, 42], [61, 43], [67, 41], [74, 44], [83, 43], [96, 42]];
  lathe(glove, hide, hand);
  const back = [[-7, 41], [0, 44.5], [19, 47.5], [34, 46.5], [51, 43.5],
    [61, 44.5], [67, 42.5], [75, 45.5]];
  lathe(glove, pearl, back, -.44, .97);
  for (const angle of [-.44, .53]) seam(back, angle, 1.25);
  lathe(glove, pearl, [[73, 44], [75, 46.5], [79, 47], [83, 46], [86, 47], [91, 46]]);
  lathe(glove, midnight, [[84, 43], [86, 47], [90, 48], [114, 50], [121, 50], [123, 47]]);
  for (const [s, r] of [[86, 47], [120, 50]]) {
    lathe(metal, gold, [[s - 2, r - 1], [s - 1, r + 1], [s + 1, r + 1], [s + 2, r - 1]]);
  }
  const badge = point(103, 50.5);
  rose(shop, metal, badge.x, badge.y, badge.z, 14, new THREE.Quaternion().setFromRotationMatrix(basis));
  const folds = [[119, 47], [126, 50], [133, 56], [139, 57], [146, 53], [151, 52],
    [156, 55], [172, 61], [181, 60], [194, 56], [205, 61], [214, 63],
    [225, 61], [243, 65], [260, 70], [280, 68], [341, 78], [424, 94]];
  lathe(glove, 0x102952, folds);
  for (const angle of [-.4, -.32]) seam(folds, angle, .95);

  for (let i = 0; i < 4; i++) {
    const y = 70 - i * 22, x = 213 + i * 4;
    const r = [12.8, 13, 12.2, 10.5][i];
    const finger = [[289, y - 9, 8], [270, y, -19], [244 + i * 4, y, -29],
      [x + 5, y - 1, -22], [x, y - 4, -7], [x + 4, y - 8, 7]];
    shop.wire(glove, suede, finger, r, 12);
    shop.cast(glove, hide, new THREE.SphereGeometry(r, 12, 8).scale(1, .98, 1.2), ...finger[5]);
    shop.wire(glove, hide, finger.slice(1, 5), r + .7, 10);
  }
  const thumb = [[284, 10, 42], [268, 32, 49], [250, 47, 48],
    [235, 56, 44], [218, 62, 32]];
  shop.wire(glove, suede, thumb, 16, 14);
  shop.wire(glove, hide, thumb.slice(1, 4), 17.2, 14);
  shop.cast(glove, hide, new THREE.SphereGeometry(15.9, 16, 12), ...thumb[4]);
  shop.wire(glove, 0x8c7764, [[267, 41, 60], [245, 57, 59], [229, 66, 52],
    [218, 72, 44], [210, 73, 38]], .95, 6);
}

function wheel(group, finishes) {
  const { shell, glove, metal } = finishes;
  const center = workshop(group);
  center.plate(shell, graphite, [[-38, -12], [38, -12], [31, -110],
    [50, -304], [-50, -304], [-31, -110]], -16, 31, 5);
  center.disc(metal, bronze, 0, 0, 7, 59, 41, 56);
  center.disc(shell, lapis, 0, 0, 21, 51, 15, 60);
  center.rim(metal, gold, 0, 0, 21, 48.5, 4.4);
  center.disc(glove, suede, 0, 0, 22, 44, 6);
  center.rim(metal, gilt, 0, 0, 22, 43, 1.3);
  rose(center, metal, 0, 0, 23, 32);
  center.finish();

  const grip = workshop(group);
  const arm = [[23, 36], [48, 17], [65, 9], [104, 2], [193, -11],
    [217, -12], [226, -8], [230, 6], [229, 28], [220, 62], [211, 83],
    [211, 91], [243, 97], [254, 88], [270, 48], [277, 14], [278, -18],
    [274, -35], [263, -46], [241, -50], [187, -42], [112, -31],
    [81, -29], [53, -31], [26, -41]];
  grip.plate(glove, suede, arm, 2, 20, 9);
  grip.plate(metal, gold, arm, 8, 5, 5);
  grip.plate(shell, lapis, arm, 10, 3, 2);
  const binding = [[96, -1], [161, -11], [212, -19], [227, -17], [236, -9],
    [239, 10], [232, 42], [218, 83], [242, 88], [257, 51], [267, 12],
    [268, -22], [261, -38], [247, -43], [220, -41], [156, -32], [86, -24], [76, -23]];
  grip.plate(metal, gold, binding, 13, 3, 3);
  grip.plate(glove, 0x735444, binding, 15, 3, 1);
  grip.wire(glove, pearl, [[107, -4, 15], [169, -13, 15], [208, -19, 15],
    [228, -17, 15], [237, -6, 15]], 2.5);
  grip.cast(metal, gilt, new THREE.SphereGeometry(25, 24, 12).scale(1, .49, .88),
    234, 92, -2);
  grip.cast(shell, lapis, new THREE.SphereGeometry(20, 24, 12).scale(1, .42, .76),
    234, 98, -2);
  pilot(grip, finishes);
  grip.finish(true);
}

export function createCockpit(camera) {
  // The dashboard is 753 mm away. At 64° this maps one millimetre to one
  // design unit on the 941-high reference plates. The nearer wheel subtends
  // the same field at 64% of that distance.
  const cabin = new THREE.Group();
  cabin.name = 'Replay trainer cockpit';
  cabin.scale.setScalar(.001);
  cabin.position.z = -.753;
  const yoke = new THREE.Group();
  yoke.name = 'Yoke and pilot';
  yoke.scale.setScalar(.64);
  yoke.position.set(0, -338 * .64, 753 * .36);
  cabin.add(yoke);
  const finish = finishes();
  canopy(cabin, finish);
  const dials = instruments(cabin, finish);
  wheel(yoke, finish);
  camera.add(cabin);

  function update(time, bank, active) {
    const roll = THREE.MathUtils.clamp(bank, -1, 1);
    yoke.rotation.z = -.245 * roll;
    dials.horizon.rotation.z = .38 * roll;
    dials.needle.rotation.z = (active ? -1 : 1) * TAU * 25 / 60;
    dials.second.rotation.z = 2.09 - .78 * Math.abs(roll) + (active ? .024 * Math.sin(time * 4) : 0);
    if (active) finish.lamp.color.setRGB(5.6, 2.25, .32);
    else finish.lamp.color.setRGB(.95, .23, .012);
  }
  update(0, 0, false);
  return { update };
}
