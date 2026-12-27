import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const TAU = Math.PI * 2;
const point = (x, y, z) => new THREE.Vector3(x, y, z);
const finish = (color, metalness, roughness) =>
  new THREE.MeshStandardMaterial({ color, metalness, roughness });

// Fine crazing in the ivory glaze. Tile the cell seeds at the texture edges
// so that the grain wraps the shell without a visible seam at the back.
function glaze() {
  const size = 128;
  const data = new Uint8Array(size * size * 4);
  const seed = i => .5 + .37 * Math.sin(71 * i + 1);
  for (let i = 0; i < size * size; i++) {
    const x = (i % size) / 16, y = Math.floor(i / size) / 16;
    let first = Infinity, second = Infinity;
    for (let v = Math.floor(y) - 1; v <= Math.floor(y) + 1; v++) {
      for (let u = Math.floor(x) - 1; u <= Math.floor(x) + 1; u++) {
        const id = (u & 7) + 8 * (v & 7);
        const d = (u + seed(id) - x) ** 2 + (v + seed(id + 87) - y) ** 2;
        if (d < first) {
          second = first;
          first = d;
        } else if (d < second) second = d;
      }
    }
    const tint = 255 - Math.round(44 * Math.max(0, 1 - 18 * (second - first)));
    data.fill(tint, 4 * i, 4 * i + 3);
    data[4 * i + 3] = 255;
  }
  const texture = new THREE.DataTexture(data, size, size);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

// Parameterise both the panels and their metal piping with the same curves.
function surface(cols, rows, sample, reverse = false) {
  const vertices = [], uv = [], indices = [];
  for (let j = 0; j <= rows; j++) {
    for (let i = 0; i <= cols; i++) {
      const p = sample(i / cols, j / rows);
      vertices.push(p.x, p.y, p.z);
      uv.push((p.z - .47 * p.x) / 162, (p.y + .34 * p.x) / 162);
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
  return geometry;
}

export function createDock(scene) {
  const root = new THREE.Group();
  root.name = 'Guide • charging perch';
  root.position.set(.69, 1.38, -.38);
  root.rotation.y = -.48;
  // All machining dimensions below are in millimetres.
  root.scale.setScalar(.001);
  const gold = finish(0xe6a156, .69, .235), bronze = finish(0x995323, .63, .32);
  const navy = finish(0x0b2855, .38, .2), black = finish(0x050d19, .36, .25);
  const ivory = finish(0xf2dfc3, .14, .265);
  ivory.map = glaze();
  const glass = finish(0x043648, .46, .12);
  glass.emissive.setHex(0x002939);
  const amber = new THREE.MeshBasicMaterial({ color: 0xffa431 });
  amber.color.multiplyScalar(3);
  const blue = new THREE.MeshBasicMaterial({ color: 0x0acded });
  const parts = new Map();
  function add(material, geometry) {
    if (!parts.has(material)) parts.set(material, []);
    parts.get(material).push(geometry);
  }
  function turn(material, profile, front = false) {
    const geometry = new THREE.LatheGeometry(profile.map(([r, h]) => new THREE.Vector2(r, h)), 48);
    if (front) geometry.rotateX(Math.PI / 2).translate(0, 156, 0);
    add(material, geometry);
  }
  function piping(sample, thickness, steps) {
    const points = Array.from({ length: steps + 1 }, (_, i) => sample(i / steps));
    add(gold, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), steps, thickness, 5));
  }

  // The machined socket rises around the underside of the shell. Recess the
  // four charging lights between the contact cup and the outer retaining ring.
  turn(black, [[154, 0], [154, 7], [146, 11], [121, 29], [113, 34], [0, 34]]);
  turn(bronze, [[151, 5], [151, 10], [147, 26], [141, 31], [129, 31]]);
  turn(gold, [[152, 6], [153, 8], [151, 11], [148, 11]]);
  turn(gold, [[147, 25], [146, 29], [139, 33], [130, 33], [129, 30]]);
  turn(gold, [[117, 33], [115, 36], [111, 36], [109, 33]]);
  turn(bronze, [[85, 33], [81, 45], [73, 49], [68, 58], [0, 58]]);
  turn(gold, [[72, 49], [72, 54], [65, 60], [48, 60]]);
  for (let i = 0; i < 4; i++) {
    const arc = new THREE.TorusGeometry(94, 4, 6, 12, 1.27);
    add(amber, arc.rotateZ(.15 + i * TAU / 4).rotateX(Math.PI / 2).translate(0, 36, 0));
  }

  // A slightly forward crown and a tucked chin give the pod its egg profile.
  function hull(angle, latitude, pad = 0) {
    const s = Math.sin(latitude), c = Math.cos(latitude);
    return point((146 + pad) * c * Math.sin(angle), 154 + (105 + pad) * s,
      (119 + pad) * c * Math.cos(angle) + 13 * s);
  }
  const belt = a => -.059 - .2 * (1 - Math.cos(a));
  for (const upper of [false, true]) {
    add(upper ? navy : ivory, surface(56, 14, (u, v) => {
      const angle = TAU * u;
      const lo = upper ? belt(angle) : -Math.PI / 2;
      const hi = upper ? Math.PI / 2 : belt(angle);
      return hull(angle, lo + (hi - lo) * v);
    }));
  }
  piping(u => hull(TAU * u, belt(TAU * u)), 2.1, 56);

  for (const side of [-1, 1]) {
    function cheek(u, v) {
      const f = .5 - .5 * Math.cos(Math.PI * u);
      const height = Math.sin(Math.PI * u) * (.4 - .14 * f);
      return hull(side * (.49 + 2.36 * f), .365 - .32 * f + (2 * v - 1) * height, 2.4);
    }
    add(ivory, surface(24, 8, cheek, side < 0));
    for (const edge of [0, 1]) piping(u => cheek(u, edge), 2, 24);

    // Two folded vanes on each side sweep aft. The oval cross-sections thin
    // toward separate tips and the lower vane tucks under the upper leading edge.
    for (const lower of [0, 1]) {
      function vane(u, v) {
        const taper = Math.sin(Math.PI * u) ** .72 * (1.35 - .83 * u);
        const x = 132 + 47 * u + (17 * Math.cos(TAU * v) + 9) * taper - 7 * lower;
        const y = 150 - 76 * u ** 1.6 + 24 * Math.sin(TAU * v) * taper - 25 * lower;
        return point(side * x, y, 43 - (205 - 12 * lower) * u);
      }
      add(ivory, surface(20, 12, vane, side < 0));
      for (const edge of [.25, .75]) piping(u => vane(u, edge), 1.9, 20);
    }
    // Slotted air intake set into each ceramic cheek below the equator.
    const vent = (u, v) => hull(side * (.92 + .205 * Math.cos(TAU * u) * v),
      -.72 + .102 * Math.sin(TAU * u) * v, 2.4);
    add(black, surface(20, 3, vent, side > 0));
    piping(u => vent(u, 1), 1.6, 20);
    for (let i = -1; i <= 1; i++) {
      piping(u => hull(side * (.92 + .084 * i + .06 * (u - .5)), -.815 + .19 * u, 3), 1.3, 4);
    }
  }

  // Annular lens barrel with nested anti-reflection baffles, a fixed glass
  // shoulder and an independently articulated emitter in the central well.
  turn(bronze, [[70, 73], [70, 115], [68, 121], [50, 121]], true);
  turn(gold, [[70, 110], [71, 116], [68, 123], [63, 126], [58, 126], [56, 123]], true);
  turn(black, [[58, 118], [59, 126], [53, 128], [48, 125], [0, 125]], true);
  turn(glass, [[48, 124], [46, 129], [36, 134], [29, 135], [25, 132], [0, 132]], true);
  turn(black, [[40, 131], [39, 133], [36, 134], [35, 132]], true);
  turn(blue, [[30, 134], [29, 135.6], [28, 135.6], [27, 134]], true);
  for (let i = 0; i < 8; i++) {
    const mark = new THREE.BoxGeometry(2, 6, 2).translate(0, 53, 128);
    add(gold, mark.rotateZ(i * TAU / 8).translate(0, 156, 0));
  }
  for (const [material, pieces] of parts) {
    const mesh = new THREE.Mesh(mergeGeometries(pieces), material);
    mesh.castShadow = mesh.receiveShadow = material.isMeshStandardMaterial === true;
    root.add(mesh);
    for (const piece of pieces) piece.dispose();
  }
  parts.clear();
  const optic = new THREE.Group();
  optic.position.set(0, 156, 134);
  const iris = new THREE.Mesh(new THREE.SphereGeometry(17, 24, 12), blue);
  iris.scale.z = .32;
  const light = new THREE.MeshBasicMaterial({ color: 0x82faff });
  light.color.multiplyScalar(3.5);
  const core = new THREE.Mesh(new THREE.SphereGeometry(9, 20, 10), light);
  core.position.z = 4;
  core.scale.z = .45;
  optic.add(iris, core);
  root.add(optic);
  scene.add(root);

  function update(time) {
    optic.position.x = 4 * Math.sin(time * .71) * Math.sin(time * .36);
    optic.position.y = 156 + 2.4 * Math.sin(time * .91);
    optic.scale.setScalar(.965 + .035 * Math.cos(time * 1.64));
  }
  return { update };
}
