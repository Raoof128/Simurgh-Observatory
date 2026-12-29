import * as THREE from 'three';
import * as brass from './detent-mesh.js';
import * as enamel from './compass-mesh.js';

// Position neighboring seams from the very same sample, including the last
// seam where floating-point sin(2π) would otherwise leave a hairline gap.
function samples(count) {
  return Array.from({ length: count }, (_, i) => {
    const angle = 2 * Math.PI * i / count;
    return [Math.cos(angle), Math.sin(angle)];
  });
}

const spindle = samples(60), compass = samples(48);

// The moving brass must stay inside the diffuser at .077 and below
// the star's contact plane at .034. The cockpit is built in millimetres.
export function keyBezel(scale) {
  return revolve(brass, spindle, 12, .075 * scale, .05 * scale, .0245 * scale);
}

export function compassSeat() {
  return revolve(enamel, compass, 8, 1, 1, 0);
}

export function revolve({ tooth, faces }, circle, repeats, width, height, base) {
  const steps = circle.length / repeats;
  const count = tooth.length / 6;
  const position = new Float32Array(repeats * count * 3);
  const normal = new Float32Array(position.length);
  const uv = new Float32Array(repeats * count * 2);
  const index = new Uint16Array(repeats * faces.length);
  for (let n = 0; n < repeats; n++) {
    const [c, s] = circle[steps * n];
    for (let i = 0; i < count; i++) {
      const j = i * 6, v = n * count + i;
      const [x, y] = circle[(n * steps + tooth[j]) % circle.length];
      const radius = tooth[j + 1] / 100000 * width;
      position[v * 3] = uv[v * 2] = x * radius;
      position[v * 3 + 1] = uv[v * 2 + 1] = y * radius;
      position[v * 3 + 2] = base + tooth[j + 2] / 100000 * height;
      // Apply the inverse transpose for the shorter axial dimension.
      const nx = tooth[j + 3], ny = tooth[j + 4], nz = tooth[j + 5] * width / height;
      const length = Math.hypot(nx, ny, nz);
      normal[v * 3] = (nx * c - ny * s) / length;
      normal[v * 3 + 1] = (nx * s + ny * c) / length;
      normal[v * 3 + 2] = nz / length;
    }
    for (let i = 0; i < faces.length; i++) index[n * faces.length + i] = n * count + faces[i];
  }
  return new THREE.BufferGeometry()
    .setAttribute('position', new THREE.BufferAttribute(position, 3))
    .setAttribute('normal', new THREE.BufferAttribute(normal, 3))
    .setAttribute('uv', new THREE.BufferAttribute(uv, 2))
    .setIndex(new THREE.BufferAttribute(index, 1));
}
