import * as THREE from 'three';
import { createInstrument } from './instrument.js';

const sides = [-1, 1];
const alloy = (color, metalness = .54, roughness = .33) =>
  new THREE.MeshStandardMaterial({ color, metalness, roughness });
const light = (color, strength) =>
  new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(strength) });

// All parts except the sequenced landing lights and receivers are rigid.
// Bake the local coordinates once so even the window banks cost a single draw.
function fabrication(group) {
  const batches = new Map();
  function add(material, geometry, x = 0, y = 0, z = 0, angle = 0) {
    if (angle) geometry.rotateZ(angle);
    geometry.translate(x, y, z);
    if (!batches.has(material)) batches.set(material, []);
    batches.get(material).push(geometry);
  }
  function finish() {
    for (const [material, parts] of batches) {
      const geometry = new THREE.BufferGeometry();
      const count = parts.reduce((n, g) => n + g.attributes.position.count, 0);
      const elements = parts.reduce((n, g) => n + (g.index?.count ?? g.attributes.position.count), 0);
      const indices = count > 65535 ? new Uint32Array(elements) : new Uint16Array(elements);
      const positions = new Float32Array(count * 3), normals = new Float32Array(count * 3);
      const uv = new Float32Array(count * 2);
      let offset = 0, element = 0;
      for (const part of parts) {
        positions.set(part.attributes.position.array, 3 * offset);
        normals.set(part.attributes.normal.array, 3 * offset);
        uv.set(part.attributes.uv.array, 2 * offset);
        const n = part.index?.count ?? part.attributes.position.count;
        for (let i = 0; i < n; i++) indices[element++] = offset + (part.index ? part.index.array[i] : i);
        offset += part.attributes.position.count;
        part.dispose();
      }
      geometry.setIndex(new THREE.BufferAttribute(indices, 1));
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
      geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      group.add(new THREE.Mesh(geometry, material));
    }
    batches.clear();
  }
  function box(material, w, h, d, ...pose) {
    add(material, new THREE.BoxGeometry(w, h, d), ...pose);
  }
  function relief(material, shape, front, depth, bevel) {
    add(material, new THREE.ExtrudeGeometry(shape, {
      depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel,
      bevelSegments: 1, curveSegments: 5,
    }), 0, 0, front - depth);
  }
  return { add, box, relief, finish };
}

function deckFinish() {
  // Two independent channels carry rolled grain and patches of polished wear.
  const size = 128, data = new Uint8Array(size * size * 4);
  let seed = 673;
  function noise() {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 4294967296 - .5;
  }
  for (let y = 0; y < size; y++) {
    const grain = 41 * noise();
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      data[i] = 127 + 48 * noise() + grain;
      data[i+1] = 182 + grain + 37 * noise() + 21 * Math.sin((x + 3 * y) * Math.PI / 32);
      data[i+3] = 255;
    }
  }
  const map = new THREE.DataTexture(data, size, size);
  map.magFilter = THREE.LinearFilter;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.generateMipmaps = true;
  map.needsUpdate = true;
  const metal = alloy(0x344155, .48, .5);
  metal.bumpMap = metal.roughnessMap = map;
  metal.bumpScale = .018;
  return metal;
}

// Each profile is traced up the port rib and back down the starboard rib.
// Reversing the outer path closes the moulding without a face across the bay.
function portal(inner, outer) {
  const shape = new THREE.Shape();
  function profile([foot, jamb, shoulder, knee, crown, height], reverse) {
    const a = reverse ? 1 : -1;
    if (reverse) shape.lineTo(a*foot, -3.06);
    else shape.moveTo(a*foot, -3.06);
    shape.lineTo(a*jamb, -.28);
    shape.quadraticCurveTo(a*shoulder, .59, a*knee, 1.05);
    shape.lineTo(a*crown, height-.16);
    shape.quadraticCurveTo(a*(crown-.28), height, a*(crown-.65), height);
    shape.lineTo(-a*(crown-.65), height);
    shape.quadraticCurveTo(-a*(crown-.28), height, -a*crown, height-.16);
    shape.lineTo(-a*knee, 1.05);
    shape.quadraticCurveTo(-a*shoulder, .59, -a*jamb, -.28);
    shape.lineTo(-a*foot, -3.06);
  }
  profile(inner, false);
  profile(outer, true);
  shape.closePath();
  return shape;
}

function octagram(radius) {
  const shape = new THREE.Shape();
  const points = r => Array.from({ length: 16 }, (_, i) => {
    const a = (i + 1) * Math.PI / 8;
    const d = i % 2 ? r * .76537 : r;
    return new THREE.Vector2(Math.cos(a) * d, Math.sin(a) * d);
  });
  shape.setFromPoints(points(radius));
  shape.closePath();
  const hole = new THREE.Path(points(radius * .84).reverse());
  hole.closePath();
  shape.holes.push(hole);
  return shape;
}

export function createApproach(scene) {
  const station = new THREE.Group();
  station.name = 'Simurgh • inbound berth';
  scene.add(station);
  const { add, box, relief, finish } = fabrication(station);
  const shadow = alloy(0x050c16, .28, .64), hull = alloy(0x172334);
  const panel = alloy(0x24334a, .49, .39), steel = deckFinish();
  const lapis = alloy(0x0b2658, .42, .25), brass = alloy(0xe0a45c, .68, .25);
  const bronze = alloy(0x92532d, .61), ivory = alloy(0xe6d7ba, .28);
  const amber = light(0xffad50, 4.7), filament = light(0xff963e, 1.55);
  const ice = light(0x6fe6ff, 1.65);
  const polygon = points => new THREE.Shape(points.map(([x,y]) => new THREE.Vector2(x,y)));
  const inside = d => [8+d, 8+d, 8+d, 7.28+d, 2.4+d*.32, 4+d];
  const outside = d => [10.94+d, 10.16+d, 9.93+d, 9.45+d, 6.6+d, 5.11+d];
  const molding = (mat, path, low, high, z, depth, bevel) =>
    relief(mat, portal(path(low), path(high)), z, depth, bevel);

  // The sculpture is set back on the upper pressure hull. Its full-size
  // keel ends behind the hangar bulkhead, clear of the approach corridor.
  const crown = new THREE.Group();
  crown.name = 'Simurgh • exterior twin receivers';
  crown.scale.set(15.8, 12.9, 15.8);
  crown.position.set(0, -19.35, 3.28);
  station.add(crown);
  createInstrument(crown, { exterior: true });

  // A continuous pressure shell behind the bolted, stepped armour fascia.
  relief(hull, portal(inside(.75), outside(.2)), -.85, 21.3, .07);
  relief(steel, portal(inside(.21), outside(.04)), .05, .98, .055);
  relief(hull, portal(inside(.37), outside(-.28)), .13, .12, .034);
  molding(bronze, outside, -.17, -.052, .147, .095, .017);
  molding(brass, inside, .2, .32, .157, .2, .019);
  molding(shadow, inside, .01, .18, .11, 1.05, .01);
  molding(filament, inside, .055, .094, .133, .055, .007);

  // Five roof trusses recede at equal spacing. Each contains a separate
  // narrow emitter set into the inner edge of its brass shoe.
  for (let i = 0; i < 5; i++) {
    const z = -1.46 - 3.34*i;
    molding(panel, inside, .03, .85, z, .48, .044);
    molding(bronze, inside, .01, .27, z+.056, .5, .018);
    molding(amber, inside, .068, .151, z+.082, .19, .01);
    molding(brass, inside, .6, .66, z+.049, .08, .009);
    for (const side of sides) {
      box(hull, .98, .52, .89, side*8.31, -2.74, z-.28);
      box(steel, .67, .18, .91, side*8.23, -2.42, z-.28);
      box(amber, .28, .064, .08, side*8.23, -2.7, z+.19);
    }
  }

  // Persian eight-point stars with narrow cut-through centers and a lapis backing.
  for (const z of [.21, -4.62, -11.3]) {
    box(lapis, 4.13, .85, .21, 0, 4.49, z);
    for (const h of [4.076, 4.897]) box(brass, 4.2, .053, .09, 0, h, z+.12);
    for (let j = -2; j <= 2; j++) {
      const radius = j === 0 ? .67 : .46;
      const reliefStar = new THREE.ExtrudeGeometry(octagram(radius), {
        depth: .068, bevelThickness: .012, bevelSize: .012, bevelSegments: 1,
      });
      add(brass, reliefStar, j*.799, 4.49, z+.13);
      box(j ? steel : filament, .185, .185, .056, j*.799, 4.49, z+.12, Math.PI/4);
    }
  }

  // Carrier decks sweep aft from the threshold. Stepped leading edges,
  // long galleries and scattered cabin windows keep the scale legible.
  box(shadow, 31, 1.65, 26.8, 0, -3.98, -11.9);
  box(panel, 24.7, .51, 27.8, 0, -3.34, -11.7);
  box(brass, 24.76, .074, .12, 0, -3.32, 2.24);
  box(panel, 22.8, 1.38, 15.25, 0, 5.64, -14.7);
  for (const side of sides) {
    const part = (mat, points, front, depth, bevel) =>
      relief(mat, polygon(points.map(([x,y]) => [side*x,y])), front, depth, bevel);
    const block = (mat, w, h, d, x, y, z, angle = 0) =>
      box(mat, w, h, d, x*side, y, z, angle*side);
    part(hull, [[8.95,-3.75],[19,-3.75],[18.7,-.27],[16.84,2.61],[7.8,2.61]], -.97, 21, .095);
    part(panel, [[6.9,2.4],[15,2.4],[13.38,5.88],[6.16,6.16]], -3.2, 17, .083);
    part(shadow, [[15,-3.76],[33.1,-3.01],[36,-1.51],[33,.07],[21,1.52],[15.2,1.52]], -4, 17.8, .12);
    part(panel, [[16.9,-.82],[37.65,-1.68],[37.65,-1.06],[17,.81]], -3.78, 17.11, .105);
    part(hull, [[17.15,.48],[32,-.75],[30,.28],[17.15,1.59]], -5.35, 13.6, .06);
    block(panel, 9.7, .53, 23.1, 14.05, -3.18, -10.67);
    block(brass, 9.85, .072, .11, 14.05, -3.04, .95);
    block(bronze, 20.2, .089, .17, 27.01, -1.25, -3.58, -.043);
    block(steel, 7.9, .43, .49, 12.81, 2.33, -.79);
    block(shadow, 6.70, .61, .23, 13.25, 1.31, -.86);
    block(brass, 6.73, .042, .09, 13.25, 1.04, -.72);
    for (let j = 0; j < 18; j++) {
      const x = 10.35 + .34*j;
      block(j % 4 === 0 ? filament : amber, .262, .173, .09, x, 1.31, -.73);
      if (j%3 === 0) block(steel, .113, 3.82, .22, x, -1.07, -.83);
      if (j%5 !== 0) block(j%3 ? filament : amber, .166, .2, .08, x+.17, -2.45, -.76);
    }
    for (let j = 0; j < 40; j++) {
      const x = 18.4 + .46*j, y = .41 - .093*(x-18.4);
      if (j%9 === 0) continue;
      block(j%5 ? filament : amber, .35, .108, .09, x, y, -3.62, -.093);
    }
    for (let j = 0; j < 8; j++) {
      block(steel, .37, 2.36 - .155*j, .54, 19.25+j*2.11, -2.02, -4, -.21);
      block(hull, .24, 3.15, .36, 7.43+j*.84, 4.04, -3.04, .22);
      for (let k = 0; k < 2; k++) {
        block((j+k)%3 ? amber : filament, .246, .168, .13, 7.73+j*.84-k*.16, 3.15+k*.78, -2.96);
      }
    }

    // Armoured feet, captive bolts and threshold beacons.
    part(steel, [[8.69,-3],[11.69,-3],[11.37,-2.3],[8.87,-2.3]], .61, 2, .044);
    block(bronze, 2.45, .08, .31, 10.11, -2.33, .57);
    for (const x of [9.62,10.15,10.68]) block(amber, .197, .126, .048, x, -2.66, .68);
    for (let j = 0; j < 5; j++) {
      const x = 9.99-.226*j, y = -1.95+.617*j;
      add(brass, new THREE.CylinderGeometry(.078,.084,.09,8).rotateX(Math.PI/2), side*x, y, .191);
      block(shadow, .088, .019, .027, x, y, .245, .57);
    }
  }

  // Ribbed aft wall and a survey craft in its cradle, framed through the
  // runway arches. The twin swept vanes share the courier's keel profile.
  box(shadow, 19.6, 8, .41, 0, .5, -16.205);
  for (let i = -15; i <= 15; i++) {
    const x = .53*i;
    box(hull, .45, 7.1, .091, x, .52, -15.91);
    if (i%4 === 0) box(bronze, .043, 7.1, .057, x, .52, -15.83);
  }
  for (const [material, radius, height, y] of [
    [shadow, 3.21, .14, -2.93], [brass, 3.12, .058, -2.838],
    [panel, 3.03, .21, -2.72], [filament, 2.95, .038, -2.61],
    [lapis, 2.89, .1, -2.55], [ice, 2.06, .03, -2.492],
    [hull, 1.97, .07, -2.45],
  ]) add(material, new THREE.CylinderGeometry(radius, radius, height, 64), 0, y, -12.4);
  for (const side of sides) {
    box(steel, .255, .81, .6, side*.92, -2.11, -12.39, side*.21);
    for (let i = 0; i < 2; i++) {
      const y = -1.025 - i*.32;
      const x = side * (2.83 - i*.17);
      const fin = new THREE.Shape();
      fin.moveTo(0, -1.98);
      fin.bezierCurveTo(.24*side, y+.26, 1.87*side, y-.98, x, y);
      fin.bezierCurveTo(2.07*side, y-.99, .45*side, -1.47, 0, -1.98);
      fin.closePath();
      relief(brass, fin, -11.96-i*.26, .94, .051);
      relief(ivory, fin, -11.9-i*.26, .075, .015);
    }
    box(ice, .69, .046, .12, side*.97, -1.805, -11.96);
  }
  add(lapis, new THREE.SphereGeometry(1,24,12).scale(.53,.36,.83), 0,-1.38,-12.24);
  relief(brass, polygon([[0,-2.1],[-.45,-1.28],[0,-1.47],[.45,-1.28]]), -11.39, .84, .036);
  relief(lapis, polygon([[0,-2],[-.32,-1.39],[0,-1.51],[.32,-1.39]]), -11.325, .09, .024);

  // The inlaid panels span the full runway from the lip at +38 to the
  // rear wall at -16. An undertray keeps the narrow joints dark at grazing angles.
  box(shadow, 16, .56, 54, 0, -3.36, 11);
  for (let row = 0; row < 27; row++) {
    const z = -15 + row*2;
    for (let i = 0; i < 8; i++) box(steel, 1.983, .085, 1.981, i*2-7, -3.0425, z);
    for (const side of sides) {
      const x = side*7.69;
      box(hull, .61, .181, 1.983, x, -2.936, z);
      box(brass, .09, .033, 1.974, side*7.45, -2.842, z);
      box(filament, .113, .071, .344, x, -2.829, z);
      if (z < 0) {
        box(panel, .85, .47, 1.99, x, -2.71, z);
        box(amber, .132, .084, .436, side*7.259, -2.68, z);
      }
    }
  }
  for (const side of sides) {
    for (const x of [4.08,4.79,6.86]) box(bronze, .046, .02, 38, side*x, -2.992, 19);
    box(shadow, .62, .022, 38, side*4.435, -2.991, 19);
    box(brass, .129, .045, 9.45, side*.56, -2.993, -4.725);
    box(filament, .052, .021, 9.45, side*.56, -2.963, -4.725);
    for (let i = 0; i < 6; i++) {
      box(panel, .57, .26, 6.31, side*6.64, -3.58, 3.16+6.33*i);
      box(steel, 15.9, .17, .21, 0, -3.46, 2.95 + 6.32*i + side*.54);
    }
  }
  const rows = 24;
  const guides = new THREE.InstancedMesh(new THREE.BoxGeometry(.424, .074, .781), amber, rows*2);
  guides.name = 'Paired approach lights';
  const matrix = new THREE.Matrix4();
  for (let i = 0; i < rows; i++) {
    const z = (i+.5) * 38 / rows;
    for (const side of sides) {
      const x = side*4.435;
      box(bronze, .546, .052, .912, x, -2.963, z);
      guides.setMatrixAt(i*2 + (side > 0 ? 1 : 0), matrix.makeTranslation(x, -2.929, z));
    }
  }
  finish();
  station.add(guides);
  const colour = new THREE.Color();
  function update(time) {
    // Constant base intensity preserves a continuous line through each pulse.
    for (let i = 0; i < rows; i++) {
      const phase = (i/rows + time*.56) % 1;
      const gain = .76 + 1.65 * Math.exp(-260 * (phase-.5)**2);
      colour.setScalar(gain);
      guides.setColorAt(i*2, colour);
      guides.setColorAt(i*2+1, colour);
    }
    guides.instanceColor.needsUpdate = true;
  }
  update(0);
  guides.instanceColor.setUsage(THREE.DynamicDrawUsage);
  return { update };
}
