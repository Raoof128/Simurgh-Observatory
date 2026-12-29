import * as THREE from 'three';

// Two broad cleavage planes meet at a broken lip. The notch at 2 runs
// back to 8, then forks down the front of the block towards 10 and 11.
// Relative reflectance in the fourth column darkens the cleft and picks
// out fresh edges without baking in a sun direction.
const corners = [
  [-.70, .54, .365, 1.03], [-.24, .70, .62, 1.13], [.04, .43, .47, .72],
  [.315, .555, .66, 1.09], [.74, .36, .24, .98], [.61, .40, -.55, 1.06],
  [-.09, .725, -.65, 1.07], [-.59, .56, -.26, .97], [.18, .594, -.32, .91],

  [-.585, -.235, .708, .99], [-.13, .015, .96, 1.06], [.455, -.28, .742, 1.08],
  [.94, -.19, .185, 1.02], [.505, -.23, -.785, .94],
  [-.35, .01, -.87, 1.04], [-.94, -.015, -.245, 1.06],

  [-.49, -.64, .33, .94], [.34, -.71, .255, 1.01],
  [.22, -.565, -.61, .89], [-.45, -.574, -.45, 1.03],
];

// Split the crown along the fissure. Offset the fractures on the flanks
// and underside so a tumbled stone has no repeated belt of facets.
const faces = [
  [0, 1, 7], [1, 6, 7], [1, 2, 8], [1, 8, 6], [2, 3, 8], [3, 4, 8], [4, 5, 8], [5, 6, 8],
  [0, 9, 10], [0, 10, 1], [1, 10, 2], [2, 10, 11], [2, 11, 3], [3, 11, 12], [3, 12, 4],
  [4, 12, 13], [4, 13, 5], [5, 13, 6], [6, 13, 14], [6, 14, 7], [7, 14, 15], [7, 15, 0], [0, 15, 9],
  [9, 16, 10], [10, 16, 17], [10, 17, 11], [11, 17, 12], [12, 17, 18], [12, 18, 13],
  [13, 18, 14], [14, 18, 19], [14, 19, 15], [15, 19, 16], [15, 16, 9], [16, 18, 17], [16, 19, 18],
];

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
