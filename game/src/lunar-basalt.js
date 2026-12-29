import * as THREE from 'three';

// One high shoulder, a slipped shelf and a deep tapering fracture between
// them. The fourth component lifts fresh chips and darkens sheltered cuts.
const corners = [
  [-.77, .56, .48, 1.07], [-.34, .68, .69, 1.13], [-.13, .61, .65, 1.27],
  [-.07, .27, .55, .39], [.04, .49, .62, 1.15], [.42, .40, .66, .98],
  [.72, .23, .35, 1.16], [.80, .32, -.33, .91], [.47, .50, -.61, .98],
  [-.20, .805, -.57, 1.08], [-.65, .84, -.40, 1.19], [-.83, .65, .20, 1.10],
  [.09, .695, -.21, 1.17], [.17, .41, -.20, .54], [.24, .57, -.27, 1.08],
  // Follow the split down the face, where it dies into a buried ledge.
  [-.64, -.18, .61, .88], [-.41, .06, .85, 1.02], [-.23, -.15, .86, 1.15],
  [-.16, -.28, .75, .62], [-.09, -.07, .88, 1.07], [.56, -.27, .67, .88],
  [.89, .03, .25, 1.16], [.93, -.14, -.38, 1.02], [.34, -.12, -.82, .90],
  [-.35, .12, -.76, 1.11], [-.81, -.20, -.45, .92], [-.94, .23, .18, 1.04],
  [-.42, -.63, .53, .91], [.46, -.69, .32, .75], [.51, -.55, -.29, .98],
  [-.18, -.72, -.48, .94], [-.62, -.54, -.13, 1.06],
];

const faces = [
  [0, 1, 11], [11, 1, 10], [1, 2, 12], [1, 12, 10], [10, 12, 9],
  [2, 3, 13], [2, 13, 12], [3, 4, 13], [4, 14, 13], [4, 5, 14],
  [5, 6, 7], [5, 7, 14], [7, 8, 14], [14, 8, 13], [13, 8, 12], [12, 8, 9],
  [15, 27, 16], [16, 27, 17], [17, 27, 18], [18, 27, 28], [18, 28, 19],
  [19, 28, 20], [20, 28, 21], [21, 28, 29], [21, 29, 22], [22, 29, 23],
  [23, 29, 30], [23, 30, 24], [24, 30, 25], [25, 30, 31], [25, 31, 26],
  [26, 31, 15], [15, 31, 27], [27, 31, 30], [27, 30, 28], [28, 30, 29],
];
for (let i = 0; i < 12; i++) {
  const next = (i + 1) % 12;
  if (i % 2) faces.push([i, i + 15, next], [next, i + 15, next + 15]);
  else faces.push([i, i + 15, next + 15], [i, next + 15, next]);
}

export function brokenBasalt() {
  const geometry = new THREE.BufferGeometry();
  const vertices = [], colours = [], uv = [];
  for (const face of faces) for (const i of face) {
    const [x, y, z, value] = corners[i];
    vertices.push(x, y, z);
    colours.push(value, value, value);
  }
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colours, 3));
  geometry.computeVertexNormals();

  // Project grit onto the dominant plane of each fracture. This keeps
  // the grain at a consistent scale, including along the vertical split.
  const n = geometry.attributes.normal.array;
  for (let i = 0; i < n.length; i += 9) {
    let axis = Math.abs(n[i]) > Math.abs(n[i + 1]) ? 0 : 1;
    if (Math.abs(n[i + 2]) > Math.abs(n[i + axis])) axis = 2;
    const u = (axis + 1) % 3, v = (axis + 2) % 3;
    const sign = Math.sign(n[i + axis]);
    for (let j = i; j < i + 9; j += 3) uv.push(.5 + .5 * vertices[j + u], .5 + .5 * sign * vertices[j + v]);
  }
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  return geometry;
}
