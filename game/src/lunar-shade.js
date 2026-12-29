import * as THREE from 'three';

// The bake follows the fabrication order. Skip it while editing an asset
// if the layout changed, even if the new version has the same part count.
export function layoutId(matrix) {
  let signature = 0;
  for (const n of matrix) signature = (Math.imul(signature, 31) + Math.round(n * 1000)) | 0;
  return signature;
}

// Each box face carries a nibble of occlusion for each of its four corners.
// The two unsigned-short attributes take twelve bytes per box. Cylinders
// and moving parts can share the material with the unobstructed default.
export function applyBakedShade(mesh, bake) {
  if (layoutId(mesh.instanceMatrix.array) !== bake.layout) return;
  const bytes = atob(bake.data);
  if (bytes.length !== mesh.count * 12) return;
  for (let block = 0; block < 2; block++) {
    const words = new Uint16Array(3 * mesh.count);
    for (let i = 0; i < words.length; i++) {
      const start = 2 * i + block * 2 * words.length;
      words[i] = bytes.charCodeAt(start) | bytes.charCodeAt(start + 1) << 8;
    }
    mesh.geometry.setAttribute('shelter' + block, new THREE.InstancedBufferAttribute(words, 3));
  }
}
