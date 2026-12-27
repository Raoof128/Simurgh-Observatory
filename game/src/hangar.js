import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const PI = Math.PI;
const V = THREE.Vector3;

// The same grain modulates paint and specular highlights. Use a repeatable
// finish so pausing or rebuilding the scene never repaints the hardware.
function finish(ceramic) {
  const size = 256;
  const data = new Uint8Array(size * size * 4);
  let seed = 83;
  const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  const centres = Array.from({ length: 64 }, () => [rand(), rand()]);
  for (let y = 0; y < size; y++) {
    const brush = ceramic ? 0 : 31 * rand();
    for (let x = 0; x < size; x++) {
      let shade = 255 - brush - 18 * rand();
      if (ceramic) {
        // Periodic cells give the glazed ivory its hairline crazing.
        let first = Infinity, next = Infinity;
        const u = x / 32, v = y / 32;
        for (let i = Math.floor(u) - 1; i <= Math.floor(u) + 1; i++) {
          for (let j = Math.floor(v) - 1; j <= Math.floor(v) + 1; j++) {
            const [a, b] = centres[(i & 7) + 8 * (j & 7)];
            const d = (u - i - a) ** 2 + (v - j - b) ** 2;
            if (d < first) { next = first; first = d; }
            else if (d < next) next = d;
          }
        }
        shade -= Math.max(0, 1 - 19 * (next - first)) * 43;
      }
      const p = 4 * (y * size + x);
      data[p] = data[p + 1] = data[p + 2] = shade;
      data[p + 3] = 255;
    }
  }
  const map = new THREE.DataTexture(data, size, size);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.generateMipmaps = true;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.magFilter = THREE.LinearFilter;
  map.anisotropy = 4;
  map.needsUpdate = true;
  return map;
}

// Build adjoining strips from common stations. A mirrored strip needs
// opposite winding so the underside and topside stay independently lit.
function loft(rows, steps, at, reverse) {
  const positions = [], indices = [];
  rows.forEach((row, j) => {
    for (let i = 0; i <= steps; i++) {
      positions.push(...at(row, i / steps));
      if (i && j) {
        const d = j * (steps + 1) + i, a = d - steps - 2;
        if (reverse) indices.push(a, d, a + 1, a, d - 1, d);
        else indices.push(a, a + 1, d, a, d, d - 1);
      }
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

export function createHangar(scene) {
  const batches = new Map();
  const alloy = finish(false), glaze = finish(true);
  const metal = (color, metalness, roughness, map = alloy) =>
    new THREE.MeshStandardMaterial({ color, metalness, roughness, map, roughnessMap: map });
  const light = (color, level) => new THREE.MeshStandardMaterial({
    color, emissive: color, emissiveIntensity: level,
  });
  const ivory = metal(0xe9d8be, .26, .34, glaze);
  const blue = metal(0x0d2952, .46, .27, glaze);
  const dark = metal(0x101925, .37, .49), steel = metal(0x334055, .58, .38);
  const silver = metal(0x9a9ba2, .65, .31), gold = metal(0xe8a14e, .64, .27);
  const bronze = metal(0x935127, .61, .35);
  const rubber = metal(0x0a0e15, .06, .81, null), glass = metal(0x071628, .55, .1, null);
  const cyan = light(0x52dcff, 3.8), amber = light(0xff932f, 3.3);
  const warm = light(0xffca7a, 4.8);
  const pulse = light(0xff6332, 1);

  function add(mat, geometry, x = 0, y = 0, z = 0, rotation) {
    const g = geometry.index ? geometry.toNonIndexed() : geometry;
    if (rotation) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...rotation)));
    g.translate(x, y, z);
    if (!mat.map) g.deleteAttribute('uv');
    else if (mat.map === glaze || mat.map === alloy) {
      // Preserve the scale of the brushed finish across panels of any size.
      const p = g.attributes.position;
      const uv = new Float32Array(2 * p.count);
      for (let i = 0; i < p.count; i++) {
        uv[2 * i] = p.getX(i) + .73 * p.getZ(i);
        uv[2 * i + 1] = p.getY(i) + .53 * p.getZ(i);
      }
      g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    }
    if (!batches.has(mat)) batches.set(mat, []);
    batches.get(mat).push(g);
  }
  function flush() {
    for (const [material, pieces] of batches) {
      const mesh = new THREE.Mesh(mergeGeometries(pieces), material);
      mesh.name = 'Hangar';
      scene.add(mesh);
      for (const g of pieces) g.dispose();
    }
    batches.clear();
  }
  function box(m, x, y, z, w, h, d, r = 0, rot) {
    add(m, r ? new RoundedBoxGeometry(w, h, d, 1, r) : new THREE.BoxGeometry(w, h, d), x, y, z, rot);
  }
  function tube(m, x, y, z, radius, length, axis = 'y', top = radius) {
    const sides = radius < .035 ? 8 : radius < .1 ? 14 : 28;
    add(m, new THREE.CylinderGeometry(top, radius, length, sides), x, y, z,
      axis === 'x' ? [0, 0, -PI / 2] : axis === 'z' ? [PI / 2, 0, 0] : null);
  }
  function pipe(m, coords, radius, segments = 16) {
    const path = new THREE.CatmullRomCurve3(coords.map(p => new V(...p)));
    add(m, new THREE.TubeGeometry(path, segments, radius, 8));
  }
  function brace(m, a, b, r) {
    const p = new V(...a), q = new V(...b), mid = p.clone().lerp(q, .5);
    const g = new THREE.CylinderGeometry(r, r, p.distanceTo(q), 8);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new V(0, 1, 0), q.sub(p).normalize()));
    add(m, g, mid.x, mid.y, mid.z);
  }
  function panel(m, points, depth, bevel, position, rotation) {
    const shape = new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
    add(m, new THREE.ExtrudeGeometry(shape, {
      depth, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 1,
    }), ...position, rotation);
  }
  function placard(text, x, y, z, width, height) {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 160;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#0a1a30';
    ctx.fillRect(0, 0, 1024, 160);
    ctx.strokeStyle = '#dca562';
    ctx.lineWidth = 5;
    ctx.strokeRect(10, 10, 1004, 140);
    ctx.font = '600 92px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffe4b5';
    ctx.fillText(text, 512, 114, 904);
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 4;
    add(new THREE.MeshBasicMaterial({ map }), new THREE.PlaneGeometry(width, height), x, y, z, [0, PI, 0]);
  }

  // Contact falloff stays on the deck, independent of the renderer shadow settings.
  const shade = document.createElement('canvas');
  shade.width = shade.height = 128;
  const ctx = shade.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, '#000000ea');
    grad.addColorStop(.55, '#00000095');
    grad.addColorStop(1, '#00000000');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
    const mat = new THREE.MeshBasicMaterial({map: new THREE.CanvasTexture(shade), transparent: true, depthWrite: false});
    for (const [x,z,w,d] of [[0,10,4,7.6],[0,10.6,11,3.8],[4.6,6.5,2.3,1.9],[-6,6.6,2.4,2],[0,7.76,1,.86],[-1.85,10.5,1,.9],[1.85,10.5,1,.9]]) {
      add(mat, new THREE.PlaneGeometry(w,d), x,.016,z,[-PI/2,0,0]);
    }
  }

  // Width, height and angles of the windshield and the navy saddle are
  // sampled together, keeping both inlays flush all the way to the nose.
  const hull = [
    // z, centre height, half-width, half-height, glass, saddle
    [6.61, 1.23, 0, 0, 0, .35],
    [6.79, 1.34, .21, .091, 0, .34],
    [7.03, 1.42, .46, .225, 0, .36],
    [7.21, 1.49, .59, .333, .59, .7],
    [7.52, 1.61, .78, .531, .91, 1.01],
    [7.96, 1.74, .964, .769, 1.136, 1.24],
    [8.32, 1.81, 1.05, .895, 1.211, 1.32],
    [8.65, 1.83, 1.116, .967, 1.225, 1.37],
    [8.91, 1.84, 1.166, .986, 1.19, 1.36],
    [9.08, 1.84, 1.185, .991, 1.06, 1.29],
    [9.22, 1.84, 1.196, .99, .711, 1.119],
    [9.35, 1.84, 1.2, .985, 0, .84],
    [9.6, 1.84, 1.2, .94, 0, .605],
    [10.21, 1.84, 1.2, .88, 0, .51],
    [11.14, 1.84, 1.2, .762, 0, .622],
    [11.56, 1.85, 1.115, .686, 0, .793],
    [11.94, 1.86, .975, .602, 0, 1.12],
    [12.36, 1.88, .743, .486, 0, 1.364],
    [12.75, 1.93, .492, .345, 0, 1.43],
    [13.06, 2, .25, .184, 0, 1.46],
    [13.26, 2.08, 0, 0, 0, 1.47],
  ];

  // Two stacked, swept airfoils per side. Each station gives the span,
  // local rise, leading edge, trailing edge and section thickness.
  const upper = [
    [.78, 1.83, 8.69, 12.21, .31], [1.13, 1.9, 8.73, 12.2, .25],
    [1.48, 1.967, 8.975, 12.19, .206], [1.94, 1.992, 9.214, 12.179, .17],
    [2.51, 2.005, 9.49, 12.16, .142], [3.02, 2.02, 9.7, 12.096, .121],
    [3.47, 2.055, 9.866, 12.058, .102], [3.87, 2.119, 10.02, 11.978, .084],
    [4.2, 2.215, 10.18, 11.86, .067], [4.49, 2.33, 10.34, 11.72, .053],
    [4.71, 2.465, 10.53, 11.57, .043], [4.875, 2.61, 10.75, 11.41, .03],
    [4.958, 2.73, 10.94, 11.29, .021], [4.992, 2.817, 11.18, 11.18, 0],
  ];
  const lower = upper.map(([x, y, a, b, h]) =>
    [.94 * x, y - .545, a + (b - a) * .235, b - .1 * (b - a), h * .83]);

  for (const s of [-1, 1]) {
    const finishes = [[glass, 16], [gold, 1], [blue, 9], [gold, 1], [ivory, 12], [gold, 1], [ivory, 15]];
    finishes.forEach(([mat, steps], k) => {
      add(mat, loft(hull, steps, ([z, y, w, h, wind, saddle], t) => {
        const angles = [0, wind, wind + .035, saddle, saddle + .034, 1.65, 1.695, PI];
        const a = THREE.MathUtils.lerp(angles[k], angles[k + 1], t);
        return [s * w * Math.sin(a), y + h * Math.cos(a), z];
      }, s > 0));
    });
    // Follow the curve of the pressure hull, including its fall toward the tail.
    for (const [z, h] of [[9.72, .928], [10.23, .877], [10.74, .812]]) {
      const a = Math.asin(.456 / h);
      const x = 1.2 * Math.cos(a);
      const tilt = Math.atan(1.2 * Math.tan(a) / h);
      function port(m, inset, rise, offset, w, height, length, r = 0) {
        box(m, s * (x + inset * Math.cos(tilt) - rise * Math.sin(tilt)),
          2.296 + rise * Math.cos(tilt) + inset * Math.sin(tilt),
          z + offset, w, height, length, r, [0, 0, s * tilt]);
      }
      port(gold, -.018, 0, 0, .105, .217, .475, .052);
      port(glass, .006, 0, 0, .086, .185, .438, .042);
      port(amber, .052, -.047, 0, .009, .018, .194);
      port(bronze, .054, 0, -.11, .012, .173, .015);
    }
    for (const span of [upper, lower]) {
      const bands = [0, .35, 2.83, 3.49, 5.9, 2 * PI];
      [gold, ivory, gold, blue, gold].forEach((m, k) => {
        add(m, loft(span, k === 1 || k === 3 ? 16 : 3, ([x, y, a, b, h], t) => {
          const angle = THREE.MathUtils.lerp(bands[k], bands[k + 1], t);
          return [s * x, y + h * Math.sin(angle), (a + b - (b - a) * Math.cos(angle)) / 2];
        }, s < 0));
      });
    }

    // Horizontal ion ports replace conventional jet intakes. Their rounded
    // rear housings also pick up the load from the two main gear struts.
    for (const [m, y, z, w, h, d, r] of [
      [blue, 1.438, 10.751, 1.71, .437, 2.406, .204],
      [gold, 1.44, 9.57, 1.62, .294, .235, .113],
      [dark, 1.44, 9.496, 1.559, .24, .126, .058],
      [steel, 1.44, 9.44, 1.41, .167, .09, .044],
      [cyan, 1.44, 9.389, 1.263, .063, .052, .026],
      [gold, 1.44, 11.94, 1.493, .328, .229, .095],
      [dark, 1.44, 12.047, 1.406, .245, .144, .068],
      [cyan, 1.44, 12.119, 1.14, .056, .036, .018],
    ]) box(m, 2.03 * s, y, z, w, h, d, r);
    for (let i = 0; i < 5; i++) {
      box(bronze, 2.883 * s, 1.416, 10.26 + i * .174, .024, .199, .075, .011, [.25, 0, 0]);
    }
    box(s > 0 ? cyan : pulse, s * 4.868, 2.615, 11.06, .04, .049, .215, .019);
  }

  for (const [x,z] of [[0,7.76],[-1.85,10.5],[1.85,10.5]]) {
    tube(silver,x,.77,z,.066,.93);
    tube(steel,x,.84,z,.109,.42);
    tube(gold,x,.65,z,.115,.075);
    brace(steel,[x,.38,z],[x*.83,1.2,z+.55],.058);
    for (const s of [-1,1]) {
      tube(rubber,x+s*.149,.255,z,.255,.15,'x');
      tube(silver,x+s*.226,.255,z,.147,.024,'x');
      tube(steel,x+s*.247,.255,z,.07,.03,'x');
      box(gold,x,.085,z+s*.29,.52,.15,.16,.03);
    }
  }
  box(blue,0,.098,7.29,.91,.18,.32,.046);
  box(amber,0,.122,7.12,.54,.04,.02);
  for (const s of [-1,1]) {
    brace(gold,[s*.36,.11,7.32],[s*.31,.35,7.76],.057);
    tube(steel,s*.31,.28,7.76,.12,.113,'x');
  }

  // The tug is parked with its twin rams retracted. Keep the grippers
  // behind z = 5.85, even when viewed from right against the bumper.
  const cx = 4.6;
  box(steel, cx, .452, 6.664, 1.492, .216, .926, .067);
  box(bronze, cx, .564, 6.662, 1.37, .071, .879, .026);
  box(dark, cx, .916, 6.646, 1.263, .762, .86, .12);
  box(ivory, cx, .914, 6.681, 1.39, .718, .824, .125);
  box(blue, cx, .968, 6.617, .817, .792, .898, .094);
  box(gold, cx, 1.298, 6.577, .813, .078, .86, .035);
  box(ivory, cx, 1.341, 6.576, .817, .113, .871, .054);
  box(dark, cx, 1.164, 6.174, .793, .281, .177, .056);
  box(steel, cx, 1.168, 6.077, .279, .23, .041, .02);
  box(rubber, cx, 1.168, 6.052, .24, .191, .021);
  for (let j = -2; j <= 2; j++) box(bronze, cx, 1.168 + j * .034, 6.037, .236, .011, .018);
  box(gold, cx, .918, 6.155, .626, .211, .072, .029);
  box(dark, cx, .918, 6.111, .589, .178, .043, .02);
  placard('TUG   /   02', cx, 1.342, 6.137, .523, .083);
  for (const dx of [-.068, 0, .068]) tube(cyan, cx + dx, .921, 6.083, .015, .029, 'z');

  // Concentric bearing races and an amber status light on the service lid.
  for (const [mat, y, radius, h] of [
    [bronze, 1.403, .314, .052], [gold, 1.432, .289, .046],
    [steel, 1.477, .269, .081], [gold, 1.52, .23, .015],
    [dark, 1.53, .203, .016], [silver, 1.54, .167, .014],
    [gold, 1.557, .073, .036], [pulse, 1.58, .05, .018],
  ]) tube(mat, cx, y, 6.51, radius, h);
  for (let j = 0; j < 12; j++) {
    const a = j * PI / 6;
    tube(bronze, cx + .247 * Math.cos(a), 1.519, 6.51 + .247 * Math.sin(a), .013, .012);
  }
  pipe(gold, [[cx - .35, 1.313, 6.972], [cx - .34, 1.507, 6.972],
    [cx - .25, 1.546, 6.972], [cx + .25, 1.546, 6.972],
    [cx + .34, 1.507, 6.972], [cx + .35, 1.313, 6.972]], .025, 24);
  box(steel, cx, 1.394, 6.915, .442, .149, .16, .052);

  for (const s of [-1, 1]) {
    const side = cx + s * .552;
    for (const z of [6.352, 6.928]) {
      tube(rubber, side, .189, z, .189, .157, 'x');
      for (const t of [-1, 1]) {
        tube(dark, side + t * .08, .189, z, .16, .019, 'x');
        tube(gold, side + t * .093, .189, z, .125, .012, 'x');
        tube(steel, side + t * .102, .189, z, .107, .012, 'x');
      }
      for (let i = 0; i < 16; i++) {
        const t = i * PI / 8;
        box(steel, side, .189 + .188 * Math.cos(t), z + .188 * Math.sin(t),
          .147, .007, .011, 0, [t, 0, 0]);
      }
      brace(gold, [side + s * .12, .192, z], [side + s * .12, .36, z + .06], .041);
      tube(bronze, side + s * .13, .189, z, .061, .06, 'x');
      tube(gold, side + s * .165, .189, z, .039, .019, 'x');
      box(steel, side, .451, z, .433, .222, .383, .051);
      tube(gold, side + s * .174, .576, z, .03, .031);
    }

    // Side access panels, cooling fins, grab rails and supply cables.
    box(bronze, cx + s * .695, .931, 6.7, .04, .453, .611, .02);
    box(ivory, cx + s * .713, .931, 6.7, .034, .427, .582, .016);
    box(gold, cx + s * .731, .961, 6.71, .026, .289, .422, .012);
    box(rubber, cx + s * .746, .961, 6.71, .009, .251, .384);
    for (let j = -4; j <= 4; j++) box(bronze, cx + s * .751, .961, 6.71 + .04 * j, .014, .243, .014);
    for (const z of [6.36, 6.931]) {
      tube(bronze, side, 1.266, z, .049, .072);
      tube(gold, side, 1.309, z, .043, .025);
    }
    pipe(gold, [[side, 1.29, 6.36], [side, 1.414, 6.383], [side, 1.451, 6.462],
      [side, 1.451, 6.835], [side, 1.414, 6.915], [side, 1.29, 6.931]], .026, 24);
    pipe(rubber, [[cx + s * .144, 1.407, 6.866], [cx + s * .254, 1.46, 6.821],
      [cx + s * .429, 1.407, 6.666], [side, 1.34, 6.465], [side, 1.257, 6.457]], .036);
    tube(gold, side, 1.289, 6.457, .049, .045);

    const lampX = cx + s * .268;
    box(bronze, lampX, 1.166, 6.075, .222, .21, .109, .051);
    box(gold, lampX, 1.166, 6.04, .207, .196, .083, .04);
    box(amber, lampX, 1.166, 6.001, .167, .153, .048, .023);
    box(warm, lampX, 1.166, 5.978, .125, .108, .008);
    for (const k of [-1, 1]) {
      box(bronze, lampX + k * .036, 1.166, 5.968, .007, .16, .012);
      box(bronze, lampX, 1.166 + k * .032, 5.968, .17, .007, .012);
    }

    const ram = cx + s * .533;
    for (const [mat, z, radius, length] of [
      [dark, 6.271, .176, .14], [gold, 6.2, .161, .062], [steel, 6.157, .138, .077],
      [bronze, 6.116, .13, .024], [silver, 6.051, .101, .131], [gold, 5.998, .116, .044],
    ]) tube(mat, ram, .956, z, radius, length, 'z');
    pipe(rubber, [[ram + s * .084, 1.1, 6.267], [ram + s * .091, 1.118, 6.123],
      [ram + s * .049, 1.076, 5.956], [ram, 1.02, 5.953]], .019);
    tube(steel, ram - s * .067, .956, 5.954, .098, .299, 'x');
    tube(gold, ram + s * .09, .956, 5.954, .078, .038, 'x');
    tube(dark, ram + s * .115, .956, 5.954, .056, .025, 'x');
    // Opposed open jaws and their four pivot bolts.
    for (const k of [-1, 1]) {
      const jaw = [[.16, .009], [.16, .085], [.217, .141], [.336, .141],
        [.384, .115], [.384, .066], [.305, .087], [.249, .087]];
      panel(silver, jaw.map(([x, y]) => [-s * x, k * y]), .096, .009,
        [ram, .956, 5.891]);
      for (const [u, v] of [[.202, .078], [.349, .111]]) {
        tube(bronze, ram - s * u, .956 + k * v, 5.879, .017, .014, 'z');
      }
      for (let i = 0; i < 4; i++) {
        box(dark, ram - s * (.263 + .027 * i), .956 + k * .077, 5.937, .021, .033, .093);
      }
    }
  }

  box(steel,-6,.121,6.6,1.58,.23,1.39,.04);
  for (const x of [-6.49,-6,-5.51]) {
    for (const z of [6.32,6.88]) {
      tube(blue,x,.971,z,.211,1.48);
      tube(ivory,x,1.69,z,.212,.211,'y',.085);
      tube(gold,x,1.851,z,.062,.167);
      tube(silver,x,1.169,z,.215,.49);
      for (const y of [.53,1.56]) tube(gold,x,y,z,.222,.083);
      tube(steel,x,1.93,z,.041,.32);
    }
    tube(steel,x,2.08,6.6,.045,.64,'z');
    tube(gold,x,1.81,6.158,.128,.165,'z');
    tube(ivory,x,1.81,6.071,.089,.016,'z');
    tube(dark,x,1.81,6.078,.109,.017,'z');
    for (let i = -3; i <= 3; i++) {
      const a = i * PI / 5;
      box(bronze, x - .073 * Math.sin(a), 1.81 + .073 * Math.cos(a),
        6.061, .006, .017, .007, 0, [0, 0, a]);
    }
    const angle = .43 + (x + 6) * .88;
    box(blue, x - .033 * Math.sin(angle), 1.81 + .033 * Math.cos(angle),
      6.055, .009, .071, .009, 0, [0, 0, angle]);
    tube(gold, x, 1.81, 6.05, .014, .017, 'z');
    pipe(bronze, [[x, 1.81, 6.18], [x, 2.011, 6.19], [x, 2.08, 6.32]], .034, 9);
    box(dark, x, 1.061, 6.108, .12, .241, .04, .018);
    box(cyan,x,1.061,6.084,.078,.171,.015);
  }
  tube(gold,-6,2.08,6.6,.054,1.39,'x');
  for (const x of [-6.747,-5.253]) {
    for (const z of [5.96,7.24]) box(steel,x,1.182,z,.082,2.122,.087);
    box(steel,x,2.232,6.6,.09,.087,1.36);
    box(gold,x,1.29,6.6,.09,.083,1.34);
    for (const y of [.44, 1.34, 2.23]) tube(gold, x, y, 5.921, .04, .032, 'z');
  }
  for (const y of [.44,1.34,2.23]) box(steel,-6,y,5.96,1.52,.091,.086);
  box(amber, -6, 2.224, 5.913, 1.19, .025, .009);
  placard('FUEL   /   06',-6,1.344,5.911,1.23,.2);

  // Separate the vehicles from the envelope for frustum culling when the
  // player looks back at the lab. There is still one draw per finish per set.
  flush();
  box(dark, 0, 3.15, 14.08, 16, 6.3, .18);
  box(dark, 0, 6.39, 9, 16, .18, 10);
  for (const s of [-1, 1]) {
    box(dark, s * 8.09, 3.15, 9, .18, 6.3, 10);
    box(steel, s * 7.894, .226, 9, .204, .452, 10);
    box(gold, s * 7.788, .429, 9, .037, .043, 10);
    box(blue, s * 7.949, 2.16, 9, .079, 3.235, 10);
    for (let i = 0; i < 5; i++) {
      const z = 5 + i * 2;
      // A recessed strip of light and narrow service rails at the foot
      // of each pier leave the walking lanes completely clear.
      box(bronze, s * 7.787, .241, z, .053, .159, .769);
      box(amber, s * 7.759, .241, z, .018, .087, .641);
      for (const y of [.684, .952]) tube(gold, s * 7.808, y, z, .015, 2, 'z');
      for (const t of [-1, 1]) {
        tube(gold, s * 7.808, .703, z + t * .496, .017, .509);
        box(dark, s * 7.868, 2.196, z + t * .608, .072, 3.071, .117);
      }
      box(steel, s * 7.849, 1.857, z, .097, .978, .186, .042);
      box(bronze, s * 7.789, 1.857, z, .048, .9, .134);
      box(amber, s * 7.762, 1.857, z, .022, .762, .055);
      box(steel, s * 7.591, 3.184, z, .794, .141, 1.461, .053);
      box(gold, s * 7.192, 3.215, z, .028, .033, 1.333);
      box(amber, s * 7.19, 3.151, z, .027, .052, .321);
      for (const y of [3.4, 3.551]) tube(bronze, s * 7.226, y, z, .016, 1.335, 'z');
      for (const a of [-.66, 0, .66]) tube(gold, s * 7.226, 3.4, z + a, .017, .316);
      box(steel, s * 4, 6.222, z, 7.91, .147, 1.932);
      for (const x of [1.31, 3.13, 5.23]) box(dark, s * x, 6.038, z, .236, .239, 2);

      const rib = [[7.762, 0], [7.762, 2.21], [7.453, 3.27],
        [7.231, 4.082], [6.713, 4.429], [2.106, 5.873], [0, 5.873]];
      const outside = [[8, 0], [8, 2.27], [7.765, 3.4], [7.531, 4.243],
        [6.87, 4.711], [2.144, 6.182], [0, 6.182]];
      const profile = rib.concat(outside.reverse()).map(([x, y]) => [s * x, y]);
      const depth = z + .785;
      panel(steel, profile, .144, .01, [0, 0, depth]);
      for (let j = 1; j < rib.length; j++) {
        const [a, b] = rib[j - 1], [x, y] = rib[j];
        brace(gold, [s * a, b, depth], [s * x, y, depth], .029);
        if (j === 5) brace(amber, [s * a, b, depth - .027], [s * x, y, depth - .027], .009);
      }
    }

    // Vertical flutes and offset brass seals on the two pressure leaves.
    box(blue, s * 3.03, 2.801, 13.967, 6.018, 5.591, .098);
    for (let i = 0; i < 15; i++) {
      box(dark, s * (.274 + i * .388), 2.638, 13.901, .369, 5.261, .06);
    }
    box(gold, s * .103, 2.656, 13.843, .047, 5.291, .059);
    box(steel, s * 6.095, 2.768, 13.882, .244, 5.478, .179);
    box(amber, s * 6.041, 2.138, 13.784, .031, 4.21, .031);
    const seal = [[.385, .01], [.385, 3.846], [1.058, 4.514],
      [4.803, 4.514], [5.604, 3.698], [5.604, .01]];
    for (let i = 1; i < seal.length; i++) {
      const [a, b] = seal[i - 1], [x, y] = seal[i];
      brace(bronze, [s * a, b, 13.836], [s * x, y, 13.836], .047);
      brace(gold, [s * a, b, 13.792], [s * x, y, 13.792], .014);
    }
    box(gold, s * 3.5, .336, 13.835, 6.943, .053, .071);
    for (const x of [1.241, 3.071, 4.958, 6.992]) {
      box(bronze, s * x, .177, 13.846, .671, .134, .126);
      box(amber, s * x, .177, 13.781, .563, .073, .032);
    }
  }
  // Eight-point knots over the threshold echo the lab's gilt tracery.
  for (const x of [-1.13, 0, 1.13]) {
    const star = Array.from({ length: 16 }, (_, i) => {
      const r = i % 2 ? .397 : .521;
      return [x + r * Math.cos(i * PI / 8), 5.377 + r * Math.sin(i * PI / 8), 13.753];
    });
    for (let i = 0; i < 16; i++) brace(gold, star[i], star[(i + 1) % 16], .032);
  }
  box(blue, 0, 5.363, 13.888, 3.527, 1.077, .18);
  box(bronze, 0, 4.547, 13.838, 3.291, .563, .149, .045);
  placard('BAY  03    /    SURVEY', 0, 4.547, 13.759, 3.186, .494);
  flush();
  return {
    update(time) {
      pulse.emissiveIntensity = .45 + 2.9 * Math.pow(.5 + .5 * Math.sin(time * 4), 6);
    },
  };
}
