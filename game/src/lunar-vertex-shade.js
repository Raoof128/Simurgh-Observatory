import * as THREE from 'three';
import { machineShade, outpostShade } from './lunar-machine-bake.js';
import { layoutId } from './lunar-shade.js';

// The GPU interpolates a single normalized byte. Bind a zeroed attribute
// even while modelling so an unbaked assembly shares the same shader.
export function applyMachineShade(mesh) {
  const { geometry } = mesh;
  const position = geometry.attributes.position;
  const shade = new Uint8Array(position.count);
  geometry.setAttribute('shelter', new THREE.BufferAttribute(shade, 1, true));
  const entry = machineShade[mesh.name] ?? outpostShade[mesh.name];
  if (!entry || entry.count !== position.count || entry.layout !== layoutId(position.array)) return;
  let bytes;
  try {
    bytes = atob(entry.data);
  } catch {
    // A broken asset should leave an instrument unshaded and usable.
    return;
  }
  if (bytes.length !== Math.ceil(position.count / 2)) return;
  for (let i = 0; i < position.count; i++) {
    const nibble = (bytes.charCodeAt(i >> 1) >> ((i & 1) * 4)) & 15;
    shade[i] = nibble * 17;
  }
}
