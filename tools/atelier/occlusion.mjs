// Bake the local visibility of static metal fittings. This is an authoring
// job only. Neither the ray traversal nor the BVH ships in the game.
import { writeFile } from 'node:fs/promises';
import * as THREE from 'three';
import { MeshBVH, SAH } from 'three-mesh-bvh';
import { createLunarHabitat } from '../../game/src/lunar-habitat.js';
import { createLunarApproach } from '../../game/src/lunar-approach.js';
import { createLunarTerrain } from '../../game/src/lunar-terrain.js';
import { traceRim } from '../../game/src/lunar-relief.js';
import { castHabitat, footprintLayout } from '../../game/src/lunar-footprint.js';
import { layoutId } from '../../game/src/lunar-shade.js';
import { releaseScene } from '../../game/src/world.js';
import { deckVisibility } from './visibility.mjs';

const directions = 32;
const hemisphere = Array.from({ length: directions }, (_, i) => {
  const r = Math.sqrt((i + .5) / directions);
  const angle = i * (Math.PI * (3 - Math.sqrt(5)));
  return [Math.sqrt(1 - r * r), r * Math.cos(angle), r * Math.sin(angle)];
});

function compress(data, stride, start) {
  const runs = [];
  for (let i = start; i < data.length;) {
    const value = data[i];
    let count = 1;
    i += stride;
    while (count < 255 && i < data.length && data[i] === value) {
      count++;
      i += stride;
    }
    runs.push(count, value);
  }
  return Buffer.from(runs).toString('base64');
}

function project() {
  const scene = new THREE.Scene();
  try {
    createLunarTerrain(scene);
    createLunarHabitat(scene);
    const base = scene.getObjectByName('Lunar data centre');
    const deck = base.getObjectByName('Dust-scored service deck');
    const ground = scene.getObjectByName('Ejecta plain and crater rim');
    const map = ground.material.uniforms.shadows.value;
    // Isolate the hardware. At runtime stone shadows can still win in both
    // channels, even if the artist scatters a different set of rocks.
    map.image.data.fill(255);
    castHabitat(scene, ground, map);
    const normal = deck.material.normalMap.image;
    console.log('Sunlight and contact', map.image.width, 'px, deck', normal.width, 'px');
    const footprint = {
      layout: footprintLayout(base, ground, map, deck),
      visibility: deckVisibility(ground.geometry, deck),
      direct: compress(map.image.data, 2, 0),
      contact: compress(map.image.data, 2, 1),
      plates: compress(normal.data, 4, 3),
    };
    console.log('Deck terrain', footprint.visibility.count, 'of', ground.geometry.index.count / 3, 'faces');
    return { footprint, skyline: traceRim(ground.geometry) };
  } finally {
    releaseScene(scene);
  }
}

function occluders(scene) {
  const points = [], faces = [];
  const local = new THREE.Matrix4(), world = new THREE.Matrix4(), v = new THREE.Vector3();
  scene.updateMatrixWorld(true);
  scene.traverse(mesh => {
    if (!mesh.isMesh || (!mesh.castShadow && !mesh.receiveShadow)) return;
    const { index, attributes: { position } } = mesh.geometry;
    for (let i = 0; i < (mesh.isInstancedMesh ? mesh.count : 1); i++) {
      if (mesh.isInstancedMesh) {
        mesh.getMatrixAt(i, local);
        world.multiplyMatrices(mesh.matrixWorld, local);
      } else world.copy(mesh.matrixWorld);
      const first = points.length / 3;
      for (let j = 0; j < position.count; j++) {
        v.fromBufferAttribute(position, j).applyMatrix4(world);
        points.push(v.x, v.y, v.z);
      }
      for (let j = 0; j < (index?.count ?? position.count); j++) {
        faces.push(first + (index ? index.getX(j) : j));
      }
    }
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  geometry.setIndex(faces);
  return new MeshBVH(geometry, { strategy: SAH });
}

// Trace the same cosine-weighted hemisphere for boxes and freeform meshes.
function shelter(bvh, ray, n, u, v, radius) {
  let blocked = 0;
  for (const [normal, a, b] of hemisphere) {
    ray.direction.copy(n).multiplyScalar(normal).addScaledVector(u, a).addScaledVector(v, b);
    const hit = bvh.raycastFirst(ray, THREE.DoubleSide, .0005, radius);
    if (hit) blocked += (1 - hit.distance / radius) ** 2;
  }
  return Math.round(15 * blocked / directions);
}

function sampleMachines(scene, bvh) {
  const machines = Object.create(null), fittings = Object.create(null);
  const ray = new THREE.Ray();
  const n = new THREE.Vector3(), u = new THREE.Vector3(), v = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0), east = new THREE.Vector3(1, 0, 0);
  let vertices = 0;
  scene.traverse(mesh => {
    if (!mesh.isMesh || !mesh.geometry.getAttribute('shelter')) return;
    const outpost = mesh.material.name === 'Pressure vessel cladding';
    if (!outpost && mesh.material.name !== 'Lunar ceramic and turned metals') return;
    if (!mesh.name || machines[mesh.name] || fittings[mesh.name]) throw new Error('Missing or duplicate instrument name: ' + mesh.name);
    const { position, normal } = mesh.geometry.attributes;
    const basis = new THREE.Matrix3().getNormalMatrix(mesh.matrixWorld);
    const bytes = Buffer.alloc(Math.ceil(position.count / 2));
    for (let i = 0; i < position.count; i++) {
      n.fromBufferAttribute(normal, i).applyNormalMatrix(basis);
      u.crossVectors(Math.abs(n.y) < .99 ? up : east, n).normalize();
      v.crossVectors(n, u);
      // Millimetre-scale bevels need a shorter bias and sampling distance
      // than structural cladding. Keep the darkening close to the joint.
      ray.origin.fromBufferAttribute(position, i).applyMatrix4(mesh.matrixWorld).addScaledVector(n, .0008);
      bytes[i >> 1] |= shelter(bvh, ray, n, u, v, outpost ? .72 : .26) << (4 * (i & 1));
    }
    vertices += position.count;
    const records = outpost ? fittings : machines;
    records[mesh.name] = {
      layout: layoutId(position.array), count: position.count, data: bytes.toString('base64'),
    };
  });
  if (!vertices) throw new Error('No lunar instrument meshes found');
  console.log('Instruments and outposts', Object.keys(machines).length + Object.keys(fittings).length, 'assemblies,', vertices, 'vertices,', vertices * directions, 'rays');
  return { machines, fittings };
}

// Place samples inside the edge by a few millimetres. At a bare corner
// an outward-pointing ray can miss a flush neighbour through a tiny gap.
function sampleBox(bvh, geometry, matrix, radius, output, instance, count) {
  const { position, normal } = geometry.attributes;
  const ray = new THREE.Ray();
  const p = new THREE.Vector3(), n = new THREE.Vector3();
  const u = new THREE.Vector3(), v = new THREE.Vector3();
  const scale = new THREE.Vector3().setFromMatrixScale(matrix);
  const inset = n => Math.max(.31, .5 - .017 * radius / n);
  const margin = new THREE.Vector3(inset(scale.x), inset(scale.y), inset(scale.z));
  const basis = new THREE.Matrix3().getNormalMatrix(matrix);
  for (let face = 0; face < 6; face++) {
    const start = 4 * face;
    n.fromBufferAttribute(normal, start);
    const axis = Math.floor(face / 2);
    n.applyNormalMatrix(basis);
    u.setFromMatrixColumn(matrix, (axis + 1) % 3).normalize();
    v.crossVectors(n, u);
    let word = 0;
    for (let corner = 0; corner < 4; corner++) {
      p.fromBufferAttribute(position, start + corner).multiplyScalar(2).multiply(margin);
      p.setComponent(axis, position.array[3 * (start + corner) + axis]);
      ray.origin.copy(p).applyMatrix4(matrix).addScaledVector(n, .002 * radius);
      word |= shelter(bvh, ray, n, u, v, radius) << (4 * corner);
    }
    const offset = (face < 3 ? 0 : count * 3) + instance * 3 + (face % 3);
    output.writeUInt16LE(word, 2 * offset);
  }
}

function bake(flight) {
  const scene = new THREE.Scene();
  try {
    if (flight) createLunarApproach(scene, true);
    else createLunarHabitat(scene);
    const bvh = occluders(scene);
    const target = scene.getObjectByName(flight ? 'Vault cladding and conduits' : 'Lunar data centre');
    const mesh = flight ? target : target.children.find(child =>
      child.isInstancedMesh && child.material.normalMap && child.geometry.type === 'BoxGeometry');
    if (!mesh || mesh.geometry.attributes.position.count !== 24) throw new Error('Missing six-face hardware batch');
    const bytes = Buffer.alloc(12 * mesh.count);
    const pose = new THREE.Matrix4();
    for (let i = 0; i < mesh.count; i++) {
      mesh.getMatrixAt(i, pose);
      pose.premultiply(mesh.matrixWorld);
      sampleBox(bvh, mesh.geometry, pose, flight ? 2.15 : .92, bytes, i, mesh.count);
    }
    console.log(flight ? 'Approach' : 'Base', mesh.count, 'boxes,', mesh.count * directions * 24, 'rays');
    const shade = { layout: layoutId(mesh.instanceMatrix.array), data: bytes.toString('base64') };
    return { shade, surfaces: flight ? null : sampleMachines(scene, bvh) };
  } finally {
    releaseScene(scene);
  }
}

try {
  const { footprint, skyline } = project();
  const base = bake(false);
  const flight = bake(true);
  const generated = [
    '// Generated by tools/atelier/occlusion.mjs from the fixed hardware and terrain.',
    'export const baseShade = ' + JSON.stringify(base.shade) + ';',
    'export const flightShade = ' + JSON.stringify(flight.shade) + ';',
    'export const baseFootprint = ' + JSON.stringify(footprint) + ';',
    'export const horizonSlopes = ' + JSON.stringify(skyline) + ';', '',
  ];
  const instruments = [
    '// Generated by tools/atelier/occlusion.mjs from lunar instruments and exterior fittings.',
    'export const machineShade = ' + JSON.stringify(base.surfaces.machines) + ';',
    'export const outpostShade = ' + JSON.stringify(base.surfaces.fittings) + ';', '',
  ];
  await writeFile(new URL('../../game/src/lunar-machine-bake.js', import.meta.url), instruments.join('\n'));
  await writeFile(new URL('../../game/src/lunar-bake.js', import.meta.url), generated.join('\n'));
} catch (error) {
  console.error('Lunar visibility bake failed.', error.message);
  process.exitCode = 1;
}
