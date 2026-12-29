import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { createWare, dress, finish, turned } from './terminals.js';

const TAU = Math.PI * 2;
const { sin, cos } = Math;
const EYE = 166;
const { smoothstep, lerp } = THREE.MathUtils;
const point = (x, y, z) => new THREE.Vector3(x, y, z);

// Panels, feathers and their piping are sampled from the same curves.
function surface(cols, rows, sample, reverse = false, density = 1) {
  const vertices = [], uv = [], indices = [];
  const row = [];
  for (let j = 0; j <= rows; j++) {
    const first = sample(0, j / rows), start = vertices.length / 3;
    let a;
    for (let i = 0; i <= cols; i++) {
      const p = i ? sample(i / cols, j / rows) : first;
      // Pointed feathers and circular caps meet at one vertex. Share it so
      // the fan has a continuous normal and no zero-area triangles.
      const d = p.distanceToSquared(first) < 1e-10 ? start : vertices.length / 3;
      if (d === vertices.length / 3) {
        vertices.push(p.x, p.y, p.z);
        uv.push((p.z - .3 * p.x) * density, (p.y + .3 * p.x) * density);
      }
      const b = row[i], c = row[i - 1];
      if (i && j) {
        if (a !== b) indices.push(a, reverse ? d : b, reverse ? b : d);
        if (c !== d) indices.push(a, reverse ? c : d, reverse ? d : c);
      }
      row[i] = d;
      a = b;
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
  const { gaze, lamp, halo, spill, shift } = material.ware;
  const gold = finish(0xf0b45e, .3, 1, 3), polished = finish(0xf0b45e, .22, 1, 3);
  const graphite = finish(0x081624, .5), ink = finish(0x010204, .9);
  const lapis = finish(0x0d2948, .23, 0, 1), ivory = finish(0xd8ccb2, .3, 0, 2);
  const porcelain = finish(0xeee1c9, .24, 0, 2);
  const ember = finish(0xffffff, .5, 0, 5), lens = finish(0xffffff, .1, 0, 6);
  // All machining dimensions below are in millimetres.
  const pieces = [];
  function add(mat, geometry, part = 0) {
    pieces.push(dress(geometry, mat, part));
    // The shared brush grain expects metres. Only the optical disc uses
    // normalized aperture coordinates.
    if (mat !== lens) {
      const { uv } = geometry.attributes;
      for (let i = 0; i < uv.array.length; i++) uv.array[i] *= .001;
    }
  }
  function plinth(mat, profile) {
    add(mat, turned(profile, 48).rotateX(-Math.PI / 2));
  }
  function barrel(mat, profile, part = 0) {
    add(mat, turned(profile, 40).translate(0, EYE, 0), part);
  }
  function piping(sample, thickness, steps) {
    // Keep the same stations as the plate. Equal arc lengths would cut
    // across the tight shoulder curve and leave a gap under the wire.
    const path = new THREE.Curve();
    path.getPoint = sample;
    path.getUtoTmapping = u => u;
    add(gold, new THREE.TubeGeometry(path, steps, thickness, 5));
  }

  // The shoulder slopes down towards the viewer, exposing the charge band
  // even at the shallow angle from the arrival ramp.
  plinth(ink, [[138, 0], [138, 3]]);
  plinth(graphite, [[138, 3], [146, 3], [146, 18]]);
  plinth(gold, [[146, 18], [142, 22]]);
  plinth(graphite, [[142, 22], [125, 27], [120, 27]]);
  plinth(ink, [[120, 27], [117, 25], [113, 25]]);
  plinth(ember, [[113, 25], [111, 32], [106, 34]]);
  plinth(ink, [[106, 34], [91, 34]]);
  plinth(graphite, [[91, 34], [80, 48], [74, 51], [56, 48], [42, 43]]);
  halo.value = 110;
  spill.value.set(0, 30, 0, .18);

  // The body follows a drooping spine from the round brow to a pointed tail.
  const spine = s => 172 - 68 * s ** 1.4;
  function girth(s) {
    if (s < .34) return 120 * Math.sqrt(1 - ((.34 - s) * 2.62) ** 2);
    return 120 * Math.max(0, 1 - ((s - .34) / .66) ** 1.9) ** .84;
  }
  function body(s, a, lift = 0) {
    const r = girth(s) + lift * Math.min(1, (1 - s) * 6);
    return point(r * sin(a), spine(s) + r * 1.03 * cos(a), 112 - 345 * s);
  }
  // A single dark channel runs from the lens to the wing hinge. The ivory
  // cheek grows out of the hood above it and tapers back into the tail.
  const brow = s => 1.75 - .09 * sin(Math.PI * s) + .25 * smoothstep(s, .35, .8);
  add(lapis, surface(30, 20, (u, v) => body(v, (2 * u - 1) * brow(v)), false, 2.1));
  function cheek(side, t, v) {
    const s = .052 + .43 * (1 - cos(Math.PI * t)), w = sin(Math.PI * t);
    const a = 1.32 + (.49 * v - .22 * w) * w;
    return body(s, side * a, 1.7 + 3 * (1 - v * v) * w);
  }

  // Each feather has a convex face and a shaded return meeting at the rim.
  // The folded pair clears the body before sweeping down past the tail.
  const quill = s => s < .5 ? girth(s) : lerp(girth(.5), 43, smoothstep(s, .5, 1.4));
  function feather(side, start, end, from, to, width, lift, face, inset = -1) {
    const vane = (u, v, camber = 0) => {
      const t = 1 - cos(u * Math.PI / 2);
      const s = lerp(start, end, t), r = quill(s);
      const w = 2 * Math.sqrt(t) * (1 - t);
      const bend = lerp(from, to, t) + v * width * w / r;
      const rise = r + 2 + lift * smoothstep(t, 0, .24) * (1 - .54 * t) + camber * (1 - v * v) * w;
      return point(side * rise * sin(bend), spine(s) + rise * 1.03 * cos(bend), 112 - 345 * s);
    };
    // Expose a strip of blue seating under the overlap of the two plates.
    if (inset > -1) add(lapis, surface(2, 18, (u, t) => vane(t, lerp(-1, inset, u), 12), side < 0));
    add(face, surface(7, 18, (u, t) => vane(t, lerp(inset, 1, u), 12), side < 0));
    add(lapis, surface(4, 18, (u, t) => vane(t, 2 * u - 1, -3), side > 0));
    for (const edge of [-1, 1]) piping(t => vane(t, edge), 2.1, 18);
  }
  for (const side of [-1, 1]) {
    const flip = side < 0;
    add(ivory, surface(12, 20, (u, v) => body(v, side * lerp(brow(v), Math.PI, u)), flip));
    piping(t => body(t * .96, side * brow(t * .96), 1), 2.3, 24);
    add(ivory, surface(8, 20, (u, t) => cheek(side, t, 2 * u - 1), flip));
    for (const edge of [-1, 1]) piping(t => cheek(side, t, edge), 2, 20);
    feather(side, .36, 1.15, 1.78, 2.09, 37, 6, ivory, .08);
    feather(side, .285, 1.25, 1.54, 1.65, 42, 22, porcelain);

    // A pierced breathing grille low on the breast.
    const vent = (u, v) => body(.24 + .058 * cos(TAU * u) * v, side * (2.32 + .105 * sin(TAU * u) * v), 1.6);
    add(ink, surface(14, 1, vent, flip));
    piping(u => vent(u, 1), 2, 14);
    for (let i = -1; i <= 1; i++) {
      const reach = Math.sqrt(1 - (i / 2) ** 2);
      piping(u => body(.24 + .029 * i, side * (2.32 + .105 * reach * (2 * u - 1)), 2), 1.4, 4);
    }
  }

  // Deep eye: a flat machined bezel, dark throat and a lens drawn in depth.
  barrel(lapis, [[76, 86], [76, 99], [71, 104]]);
  barrel(polished, [[71, 104], [71, 107], [70, 108]]);
  barrel(graphite, [[70, 108], [70, 119]]);
  barrel(gold, [[70, 119], [66, 123]]);
  barrel(graphite, [[66, 123], [57, 123]]);
  barrel(gold, [[57, 123], [54, 119]]);
  barrel(ink, [[54, 119], [54, 111], [50, 111]]);
  barrel(polished, [[51, 105], [51, 111], [50, 113], [48, 113], [47, 110]], 1);
  for (let i = 0; i < 12; i++) {
    const long = i % 3 === 0;
    const mark = new THREE.BoxGeometry(long ? 2 : 1.4, long ? 7 : 4, 2).translate(0, 61.5, 122.6);
    add(gold, mark.rotateZ(i * TAU / 12).translate(0, EYE, 0));
  }
  const glass = surface(40, 5, (u, v) => point(49 * v * sin(TAU * u),
    EYE + 49 * v * cos(TAU * u), 116.8 - 5.3 * v * v));
  for (let i = 0; i < glass.attributes.uv.count; i++) {
    const { position, uv } = glass.attributes;
    uv.setXY(i, position.getX(i) / 49, (position.getY(i) - EYE) / 49);
  }
  add(lens, glass, 1);

  const root = new THREE.Mesh(mergeGeometries(pieces), material);
  for (const piece of pieces) piece.dispose();
  root.name = 'Guide • charging perch';
  root.position.set(.69, 1.38, -.38);
  root.rotation.y = -1.055;
  root.scale.setScalar(.001);
  root.castShadow = root.receiveShadow = true;
  scene.add(root);

  function update(time, mood) {
    const alert = mood?.alert ?? 0, dawn = mood?.dawn ?? .5;
    // The iris leads, then the lens racks forward inside its fixed bezel.
    // The case stays still in the shadow cache. Lockdown parks the lens.
    const scan = sin(time * .76 - .6), day = smoothstep(dawn, .5, 1);
    const look = smoothstep(scan, -.18, .54) * (1 - alert);
    shift.value[1].z = 3.8 * smoothstep(scan, .12, .82) * (1 - alert);
    gaze.value.set(
      -.3 + .36 * look,
      .01 + .11 * look + .015 * sin(time * .91) * (1 - alert) - .07 * alert,
      .3 + .07 * day - .13 * alert - .29 * look * (1 - look),
      1 + .25 * day);
    const charge = .82 + .1 * cos(time * .8) - .34 * alert;
    lamp.value.set(1.65 * charge, .4 * charge, -.12 * charge);
  }
  update(0);
  return { update };
}
