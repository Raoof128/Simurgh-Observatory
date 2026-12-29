import * as THREE from 'three';

const { min, max, sqrt, round } = Math;

export function sequence() {
  // The pilot sees the same landmarks on a second approach.
  let seed = 120304;
  return () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296);
}

export function tiledTexture(pixels, size) {
  const map = new THREE.DataTexture(pixels, size, size);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.magFilter = THREE.LinearFilter;
  map.generateMipmaps = true;
  map.anisotropy = 2;
  map.needsUpdate = true;
  return map;
}

// The cladding, labels and trim share one batch. Read the linear pigment
// once per vertex: steel through brass sit between the lapis and ivory
// ranges, except for the saturated yellow safety paint. Leave ink alone.
function finishShader(shader) {
  const profile = 'flat varying vec2 vLunarFinish;\nvarying float vShelter;\n';
  const packed = 'attribute vec3 shelter0;\nattribute vec3 shelter1;\n';
  shader.vertexShader = packed + profile + shader.vertexShader.replace('#include <color_vertex>', `
    #include <color_vertex>
    vLunarFinish = vec2(0.);
    int face = (gl_VertexID / 4) % 6;
    int corners = int((face < 3 ? shelter0 : shelter1)[face % 3]);
    vShelter = float((corners >> (4 * (gl_VertexID % 4))) & 15) / 15.;
    #ifdef USE_INSTANCING_COLOR
      float alloy = smoothstep(.036, .09, instanceColor.r)
        * (1. - smoothstep(.62, .69, instanceColor.g))
        * (1. - smoothstep(.80, .83, instanceColor.r - instanceColor.b));
      float enamel = (1. - alloy) * smoothstep(.024, .064, instanceColor.r + instanceColor.b);
      vLunarFinish = vec2(alloy, enamel);
      vColor.rgb = min(vec3(1.), vColor.rgb * (1. + .13 * alloy - .11 * enamel));
    #endif
  `);
  shader.fragmentShader = shader.fragmentShader.replace('#include <aomap_fragment>', `
    #include <aomap_fragment>
    // Directional shadows and powered lamps still fall across a recess.
    // Only the diffuse skylight and reflected panorama lose solid angle.
    reflectedLight.indirectDiffuse *= 1. - .88 * vShelter;
    reflectedLight.indirectSpecular *= 1. - .78 * vShelter;
  `);
  // The roughness lookup already fetched this same metalness map. Its
  // spare channels carry the satin tone and the fraction of worn coating.
  shader.fragmentShader = profile + shader.fragmentShader.replace('#include <metalnessmap_fragment>', `
    float intact = 1. - texelRoughness.a;
    roughnessFactor *= 1. - .36 * vLunarFinish.x * intact;
    float metalnessFactor = metalness * (texelRoughness.b
      + (.31 * vLunarFinish.x - .16 * vLunarFinish.y) * intact);
    diffuseColor.rgb = mix(diffuseColor.rgb * (.65 + .7 * texelRoughness.r),
      vec3(.34, .39, .44), .32 * vLunarFinish.y * texelRoughness.a);
  `);
}

// A single, tileable machining pattern registers the relief, roughness and
// exposed metal. It remains independent of the terrain generator's seed.
export function machinedFinish() {
  const size = 128, random = sequence();
  const height = new Float32Array(size * size);
  const normals = new Uint8Array(size * size * 4);
  const finish = new Uint8Array(size * size * 4);
  const at = (x, y) => (x & 127) + (y & 127) * size;
  // Feather the coating in broad patches so wear survives minification
  // without a field of independent points sparkling on the pressure drums.
  const patches = Float32Array.from({ length: 64 }, () => random() - .5);
  const patch = (x, y) => patches[(x & 7) + (y & 7) * 8];
  for (let y = 0; y < size; y++) {
    // End the brush strokes partway across the face. The same UV square
    // wraps both the broad nameplates and the narrow rails.
    let start = random() - .5, end = random() - .5;
    const row = y >> 4, v = (y & 15) / 16;
    for (let x = 0; x < size; x++) {
      if (x && !(x & 31)) {
        start = end;
        end = random() - .5;
      }
      const brush = start + (end - start) * ((x & 31) / 32);
      const grain = random() - .5;
      const k = at(x, y);
      const col = x >> 4, u = (x & 15) / 16;
      const patina = (1 - v) * ((1 - u) * patch(col, row) + u * patch(col + 1, row))
        + v * ((1 - u) * patch(col, row + 1) + u * patch(col + 1, row + 1));
      const dx = min(x, size - 1 - x), dy = min(y, size - 1 - y);
      const lip = min(dx, dy);
      // Roll a continuous radius, then thin the enamel towards the corners.
      // The exposed band breaks up independently of the machined profile.
      const roll = max(0, 3 - lip);
      const corner = max(0, 1 - (dx + dy) / 12);
      const wear = min(1, max(0, 2.04 - lip + 1.7 * patina + .66 * grain + 1.5 * corner));
      const coat = 1 - wear;
      height[k] = coat * (.074 * brush + .023 * grain + .155 * patina + .035) - .08 * roll * roll;
      const p = k * 4;
      finish[p] = 128 + 67 * patina + 29 * brush + 12 * grain;
      finish[p + 1] = 80 + 9 * patina + coat * (63 + 22 * brush + 8 * grain + 29 * patina);
      finish[p + 2] = 227 - coat * (122 + 14 * brush + 12 * grain);
      finish[p + 3] = round(255 * wear);
    }
  }
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = height[at(x - 1, y)] - height[at(x + 1, y)];
      const ny = height[at(x, y - 1)] - height[at(x, y + 1)];
      const length = 127.5 / sqrt(nx * nx + ny * ny + 1);
      const p = at(x, y) * 4;
      normals[p] = round(127.5 + nx * length);
      normals[p + 1] = round(127.5 + ny * length);
      normals[p + 2] = round(127.5 + length);
      normals[p + 3] = 255;
    }
  }
  const surface = tiledTexture(finish, size);
  const material = new THREE.MeshStandardMaterial({
    normalMap: tiledTexture(normals, size), normalScale: new THREE.Vector2(.7, .7),
    roughnessMap: surface, metalnessMap: surface, metalness: 1, roughness: 1, envMapIntensity: .8,
  });
  material.onBeforeCompile = finishShader;
  material.defaultAttributeValues = { shelter0: [0, 0, 0], shelter1: [0, 0, 0] };
  return material;
}
