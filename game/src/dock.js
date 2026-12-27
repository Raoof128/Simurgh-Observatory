import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { createWare, dress, finish, turned } from './terminals.js';

const TAU = Math.PI * 2;
const { sin, cos } = Math;
const EYE = 166;
const { smoothstep, lerp } = THREE.MathUtils;
const point = (x, y, z) => new THREE.Vector3(x, y, z);

// Panels, feathers and their piping are sampled from the same curves. UVs are
// metres, scaled up where the cloisonné should read as small feathers.
function surface(cols, rows, sample, reverse = false, density = 1) {
  const vertices = [], uv = [], indices = [];
  for (let j = 0; j <= rows; j++) {
    for (let i = 0; i <= cols; i++) {
      const p = sample(i / cols, j / rows);
      vertices.push(p.x, p.y, p.z);
      uv.push((p.z - .3 * p.x) * density / 1000, (p.y + .3 * p.x) * density / 1000);
      if (!i || !j) continue;
      const d = vertices.length / 3 - 1, a = d - cols - 2;
      const b = reverse ? d - 1 : a + 1, c = reverse ? a + 1 : d - 1;
      indices.push(a, b, d, a, d, c);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  geometry.userData.mapped = true;
  return geometry;
}

export function createDock(scene) {
  const material = createWare();
  const { gaze, lamp } = material.ware;
  const gold = finish(0xf0b45e, .3, 1, 3), polished = finish(0xf0b45e, .22, 1, 3);
  const graphite = finish(0x081624, .5), ink = finish(0x010204, .9);
  const lapis = finish(0x0e2940, .24, 0, 1), ivory = finish(0xd8ccb2, .3, 0, 2);
  const ember = finish(0xffffff, .5, 0, 5), lens = finish(0xffffff, .1, 0, 6);
  // All machining dimensions below are in millimetres.
  const pieces = [];
  const add = (mat, geometry) => { pieces.push(dress(geometry, mat)); return geometry; };
  function plinth(mat, profile) {
    add(mat, turned(profile, 48).rotateX(-Math.PI / 2));
  }
  function barrel(mat, profile, segments = 40) {
    add(mat, turned(profile, segments).translate(0, EYE, 0));
  }
  function piping(sample, thickness, steps, mat = gold) {
    const points = Array.from({ length: steps + 1 }, (_, i) => sample(i / steps));
    add(mat, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), steps, thickness, 5));
  }

  // A machined socket cups the breast. The charging ring sits in its gap.
  plinth(ink, [[138, 0], [138, 3]]);
  plinth(graphite, [[146, 3], [146, 18]]);
  plinth(gold, [[146, 18], [142, 22]]);
  plinth(graphite, [[142, 22], [116, 34], [112, 34], [112, 24]]);
  plinth(ink, [[112, 26], [84, 26]]);
  plinth(ember, [[105, 26], [104, 30], [98, 30], [97, 26]]);
  plinth(graphite, [[86, 26], [86, 58], [83, 62], [79, 62], [66, 46]]);

  // The body follows a drooping spine from the round brow to a pointed tail.
  const spine = s => 172 - 84 * s ** 1.4;
  function girth(s) {
    if (s < .34) return 120 * Math.sqrt(1 - ((.34 - s) * 2.62) ** 2);
    return 120 * Math.max(0, 1 - ((s - .34) / .66) ** 1.9) ** .84;
  }
  function body(s, a, lift = 0) {
    const r = girth(s) + lift * Math.min(1, (1 - s) * 6);
    return point(r * sin(a), spine(s) + r * 1.03 * cos(a), 112 - 345 * s);
  }
  // The lapis hood narrows from the brow to a point above the tail.
  const brow = s => lerp(1.18, .3, smoothstep(s, -.05, .9)) + .16 * sin(Math.PI * Math.min(1, s * 1.7));
  add(lapis, surface(22, 20, (u, v) => body(v, (2 * u - 1) * brow(v), 2.2), true, 2.1));

  // Folded feathers wrap a hull that stays open behind the tail, so the
  // longest pair crosses past it and gives the profile its point.
  const quill = s => s < .5 ? girth(s) : lerp(girth(.5), 16, smoothstep(s, .42, 1.3));
  function feather(side, start, end, from, to, width, lift) {
    const station = t => {
      const s = lerp(start, end, t);
      return { s, r: quill(s), a: lerp(from, to, t), w: width * sin(Math.PI * (.04 + .96 * t) ** .62) ** .8 };
    };
    const vane = (t, v, out = 0) => {
      const { s, r, a, w } = station(t), bend = a + v * w / Math.max(r, 34);
      const rise = r + lift * (1 - .6 * t) + out;
      return point(side * rise * sin(bend), spine(s) + rise * 1.03 * cos(bend), 112 - 345 * s);
    };
    add(ivory, surface(9, 18, (u, t) => vane(t, 2 * u - 1, 8 * Math.sqrt(Math.max(0, 1 - (2 * u - 1) ** 2)) * (1 - .5 * t)), side > 0));
    add(ivory, surface(2, 10, (u, t) => vane(t, 2 * u - 1, -2.5), side < 0));
    for (const edge of [-1, 1]) piping(t => vane(t, edge), 1.9, 18);
    piping(t => vane(.05 + .85 * t, .1 - .25 * t, 7.6 * (1 - .5 * t)), .75, 10, gold);
  }
  for (const side of [-1, 1]) {
    const flip = side > 0;
    add(ivory, surface(22, 20, (u, v) => body(v, side * lerp(brow(v), Math.PI, u)), flip));
    piping(t => body(t * .96, side * brow(t * .96), 2), 2.4, 28);
    feather(side, .4, 1.3, 1.7, 2.02, 27, 5);
    feather(side, .33, 1.13, 1.5, 1.66, 33, 13);
    feather(side, .27, .92, 1.24, 1.3, 38, 21);

    // A pierced breathing grille low on the breast.
    const vent = (u, v) => body(.24 + .058 * cos(TAU * u) * v, side * (2.24 + .13 * sin(TAU * u) * v), 1.6);
    add(ink, surface(14, 1, vent, flip));
    piping(u => vent(u, 1), 2, 14);
    for (let i = -2; i <= 2; i++) {
      const reach = Math.sqrt(1 - (i / 2.9) ** 2);
      piping(u => body(.24 + .058 * i / 2.9, side * (2.24 + .13 * reach * (2 * u - 1)), 2), 1.2, 4);
    }
  }

  // Deep eye: a flat machined bezel, dark throat and a lens drawn in depth.
  barrel(graphite, [[70, 88], [70, 119]]);
  barrel(gold, [[70, 119], [66, 123]]);
  barrel(graphite, [[66, 123], [57, 123]]);
  barrel(gold, [[57, 123], [54, 119], [54, 109]]);
  barrel(ink, [[54, 114], [52, 110], [49, 110]]);
  barrel(polished, [[50.5, 108], [50, 111.5], [47.5, 111.5], [46.5, 108]]);
  for (let i = 0; i < 12; i++) {
    const long = i % 3 === 0;
    const mark = new THREE.BoxGeometry(long ? 2 : 1.4, long ? 7 : 4, 2).translate(0, 61.5, 122.6);
    add(gold, mark.rotateZ(i * TAU / 12).translate(0, EYE, 0));
  }
  const glass = turned([[47.5, 108.5], [38, 111], [25, 113], [12, 114], [0, 114.3]], 40).translate(0, EYE, 0);
  for (let i = 0; i < glass.attributes.uv.count; i++) {
    const { position, uv } = glass.attributes;
    uv.setXY(i, position.getX(i) / 47.5, (position.getY(i) - EYE) / 47.5);
  }
  add(lens, glass);

  const root = new THREE.Mesh(mergeGeometries(pieces), material);
  for (const piece of pieces) piece.dispose();
  root.name = 'Guide • charging perch';
  root.position.set(.69, 1.38, -.38);
  // Three-quarter profile from the Main console, eye towards the instrument.
  root.rotation.y = -1.24;
  root.scale.setScalar(.001);
  root.castShadow = root.receiveShadow = true;
  scene.add(root);

  function update(time, mood) {
    const alert = mood?.alert ?? 0, dawn = mood?.dawn ?? .5;
    gaze.value.set(
      .16 + .07 * sin(time * .71) * sin(time * .36),
      .03 + .035 * sin(time * .91) - .05 * alert,
      .3 + .07 * smoothstep(dawn, .5, 1) - .13 * alert + .008 * cos(time * 1.64),
      1 + .25 * smoothstep(dawn, .5, 1));
    const charge = .82 + .1 * cos(time * .8);
    lamp.value.set(1.3 * charge, .3 * charge, -.12 * charge);
  }
  update(0);
  return { update };
}
