import * as THREE from 'three';

const size = 512;

// The deck's unscaled UVs cover the habitat in +X, -Z. Rasterize each support
// only over its footprint and the narrow strip receiving indirect occlusion.
function bakeContacts(parent, deck) {
  const { width, height } = deck.geometry.parameters;
  const pitchX = width / size, pitchZ = height / size;
  const data = new Uint8Array(size * size).fill(255);
  const matrix = new THREE.Matrix4();
  for (const mesh of parent.children) {
    if (!mesh.isInstancedMesh || !mesh.material.isMeshStandardMaterial) continue;
    const shape = mesh.geometry.type;
    const post = shape === 'CylinderGeometry';
    const plinth = shape === 'RoundedBoxGeometry';
    if (!post && !plinth && shape !== 'BoxGeometry') continue;
    for (let i = 0; i < mesh.count; i++) {
      mesh.getMatrixAt(i, matrix);
      const m = matrix.elements;
      // Fabrication uses axis-aligned unit boxes and unit-radius posts. Exclude
      // diagonal braces, inset markings, the slab itself and suspended hardware.
      if (m[1] || m[2] || m[4] || m[6] || m[8] || m[9]) continue;
      if (m[5] < .05 || Math.abs(m[13] - m[5] / 2 - deck.position.y) > .016) continue;
      const halfX = post ? m[0] : m[0] / 2;
      const halfZ = post ? m[10] : m[10] / 2;
      const radius = post ? halfX : plinth ? .09 * Math.min(m[0], m[10]) : 0;
      const spread = plinth ? 1 : post ? .24 + halfX * 2 : .36;
      const strength = plinth ? .49 : post ? .33 : .23;
      const cx = size / 2 + (m[12] - deck.position.x) / pitchX;
      const cy = size / 2 - (m[14] - deck.position.z) / pitchZ;
      const rx = (halfX + spread) / pitchX, ry = (halfZ + spread) / pitchZ;
      const x0 = Math.max(0, Math.floor(cx - rx)), x1 = Math.min(size, Math.ceil(cx + rx));
      const y0 = Math.max(0, Math.floor(cy - ry)), y1 = Math.min(size, Math.ceil(cy + ry));
      for (let y = y0; y < y1; y++) {
        const dz = Math.max(0, Math.abs(y + .5 - cy) * pitchZ - halfZ + radius);
        for (let x = x0; x < x1; x++) {
          const dx = Math.max(0, Math.abs(x + .5 - cx) * pitchX - halfX + radius);
          const d = Math.max(0, Math.sqrt(dx * dx + dz * dz) - radius);
          if (d >= spread) continue;
          // A short contact band fades into a broader, weaker penumbra. Keep
          // some bounced light even where feet and the plinth overlap.
          const weight = (1 - d / spread) ** 2 * (.45 + .55 * Math.exp(-d / .085));
          const index = y * size + x;
          data[index] = Math.max(96, Math.round(data[index] * (1 - strength * weight)));
        }
      }
    }
  }
  const texture = new THREE.DataTexture(data, size, size, THREE.RedFormat);
  texture.name = 'Lunar deck contact occlusion';
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

/** Install once, after the habitat's static instance batches have been built. */
export function createLunarContact(parent) {
  const deck = parent.getObjectByName('Dust-scored service deck');
  const material = deck.material;
  if (material.contactMap) return material.contactMap;
  // releaseScene collects textures on the material itself. Raw UVs keep the
  // contact field independent of the repeating surface texture transforms.
  material.contactMap = bakeContacts(parent, deck);
  material.defines.USE_UV = '';
  material.onBeforeCompile = function (shader) {
    shader.uniforms.lunarContactMap = { value: this.contactMap };
    shader.fragmentShader = 'uniform sampler2D lunarContactMap;\n' +
      shader.fragmentShader.replace('#include <aomap_fragment>', `
        #include <aomap_fragment>
        float lunarVisibility = texture2D( lunarContactMap, vUv ).r;
        reflectedLight.indirectDiffuse *= lunarVisibility;
        reflectedLight.indirectSpecular *= lunarVisibility;
      `);
  };
  material.needsUpdate = true;
  return material.contactMap;
}
