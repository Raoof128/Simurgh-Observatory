import * as THREE from 'three';

const size = 512;

// Each service circuit is built as paired strips with shorter arrows between
// them. Read the installed strips so bends and shared runs follow the lights.
function bakeTread(mesh, deck, contacts, pitchX, pitchZ) {
  const finish = deck.material.roughnessMap.image.data;
  const matrix = new THREE.Matrix4();
  let first = null;
  for (let i = 0; i < mesh.count; i++) {
    mesh.getMatrixAt(i, matrix);
    const m = matrix.elements;
    const length = Math.hypot(m[8], m[10]);
    if (length < 1 || Math.abs(m[13] - deck.position.y) > .03) continue;
    if (!first) {
      first = matrix.clone();
      continue;
    }
    const mate = first.elements;
    first = null;
    const ux = m[8] / length, uz = m[10] / length;
    // Fit complete strides to each run so the polish comes to rest at a turn.
    const stride = length / Math.round(length / 1.24);
    const rail = Math.hypot(m[12] - mate[12], m[14] - mate[14]) * .5;
    const cx = size / 2 + ((m[12] + mate[12]) * .5 - deck.position.x) / pitchX;
    const cy = size / 2 - ((m[14] + mate[14]) * .5 - deck.position.z) / pitchZ;
    const rx = (Math.abs(m[8]) * .5 + rail + .25) / pitchX;
    const ry = (Math.abs(m[10]) * .5 + rail + .25) / pitchZ;
    const x0 = Math.max(0, Math.floor(cx - rx)), x1 = Math.min(size, Math.ceil(cx + rx));
    const y0 = Math.max(0, Math.floor(cy - ry)), y1 = Math.min(size, Math.ceil(cy + ry));
    for (let y = y0; y < y1; y++) {
      const dz = (cy - y - .5) * pitchZ;
      for (let x = x0; x < x1; x++) {
        const dx = (x + .5 - cx) * pitchX;
        const along = dx * ux + dz * uz;
        const end = length * .5 - Math.abs(along);
        if (end < -.2) continue;
        const left = dx * uz - dz * ux;
        const across = Math.abs(left);
        const k = y * size + x;
        // A narrow dirt trap seats the channels.
        const lip = Math.max(-end, Math.abs(across - rail));
        if (lip < .19) {
          const shade = 1 - THREE.MathUtils.smoothstep(lip, .04, .19);
          contacts[k] = Math.min(contacts[k], 255 - Math.round(85 * shade));
        }
        if (across >= .48) continue;
        // Alternating toe scuffs break up the long glare down the centre.
        // The slightly longer left scrape echoes Vega's walk at the orrery.
        const phase = (along + length * .5) / stride + (left > 0 ? .25 : -.25);
        const travel = (phase - Math.floor(phase) - .5) * stride;
        const reach = left > 0 && travel < 0 ? .47 : .25;
        const side = (across - .14 - travel * .11) / .16;
        const sole = side * side + (travel / reach) ** 2;
        const scuff = 1 - THREE.MathUtils.smoothstep(sole, .08, 1.15);
        const fade = THREE.MathUtils.smoothstep(end, -.2, .52);
        const wear = 1 - THREE.MathUtils.smoothstep(Math.abs(across - .14), .03, .34);
        // Preserve the underlying satin coat between steps and take the
        // stronger of two paths where the return leg crosses the outbound.
        const alpha = 4 * k + 3;
        finish[alpha] = Math.max(finish[alpha], Math.round(fade * (102 * wear + 153 * scuff)));
      }
    }
  }
}

// The deck's unscaled UVs cover the habitat in +X, -Z. Rasterize each support
// only over its footprint and the narrow strip receiving indirect occlusion.
function bakeContacts(parent, deck) {
  const { width, height } = deck.geometry.parameters;
  const pitchX = width / size, pitchZ = height / size;
  const data = new Uint8Array(size * size).fill(255);
  const matrix = new THREE.Matrix4();
  for (const mesh of parent.children) {
    if (!mesh.isInstancedMesh) continue;
    if (mesh.name.endsWith(' service lights')) bakeTread(mesh, deck, data, pitchX, pitchZ);
    if (!mesh.material.isMeshStandardMaterial) continue;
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
  material.roughnessMap.needsUpdate = true;
  material.defines.USE_UV = '';
  material.onBeforeCompile = function (shader) {
    shader.uniforms.lunarContactMap = { value: this.contactMap };
    // Attenuate the directional beam alone. The rack's point lamp still
    // illuminates the floor in the cabinet's shadow, even on Low.
    const lights = THREE.ShaderChunk.lights_fragment_begin.replace(
      'getDirectionalLightInfo( directionalLight, directLight );', `
        getDirectionalLightInfo( directionalLight, directLight );
        #ifndef USE_SHADOWMAP
          directLight.color *= texture2D(normalMap, clamp(vUv, .002, .998)).a;
        #endif
      `);
    // The packed surface already supplied metalness with roughness. Spend
    // that same texture fetch on the untiled tread instead. Preserve the
    // satin metal and leave deep, dust-filled seams untouched.
    shader.fragmentShader = 'uniform sampler2D lunarContactMap;\n' +
      shader.fragmentShader
        .replace('#include <lights_fragment_begin>', lights)
        .replace('#include <metalnessmap_fragment>', `
        float metalnessFactor = metalness * texelRoughness.b;
        float tread = texture2D( roughnessMap, vUv ).a;
        roughnessFactor *= 1.0 - .30 * tread * texelRoughness.r * (1.0 - metalnessFactor);
      `).replace('#include <aomap_fragment>', `
        #include <aomap_fragment>
        float lunarVisibility = texture2D( lunarContactMap, vUv ).r;
        reflectedLight.indirectDiffuse *= lunarVisibility;
        reflectedLight.indirectSpecular *= lunarVisibility;
      `);
  };
  material.needsUpdate = true;
  return material.contactMap;
}
