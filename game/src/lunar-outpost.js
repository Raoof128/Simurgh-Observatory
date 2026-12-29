// Static pressure fittings. Work in metres, with +Z out of the door.
// The underlying drums, foundations and ramp remain part of the habitat.
import * as THREE from 'three';
import { Machine } from './lunar-machine.js';
import { eastSites, westSites } from './lunar-site.js';

const seal = 0x121619, slate = 0x414647, alloy = 0x8a9091, silver = 0xbec3c2;
const shell = 0xe0dfd6, enamel = 0xb7b9b6, oxide = 0xc44728;
const sides = [-1, 1];

// The west doors face just away from the sun. Project a soft pool below
// each existing strip, using the same small irradiance map for the hatch.
function lampSpill() {
  const size = 32;
  const pixels = new Uint8Array(size * size * 4);
  for (let j = 0; j < size; j++) {
    const drop = j / (size - 1);
    const spread = .15 + drop * .55;
    const falloff = Math.min(1, drop * 14) * (1 - drop) ** 2;
    for (let i = 0; i < size; i++) {
      const offset = (i / (size - 1) - .5) * 2;
      const flux = falloff * Math.exp(-((offset / spread) ** 2));
      pixels.set([255 * flux, 237 * flux, 214 * flux, 255], (j * size + i) * 4);
    }
  }
  const map = new THREE.DataTexture(pixels, size, size);
  map.channel = 1;
  map.minFilter = map.magFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  return map;
}

class Fittings extends Machine {
  lampUV = [];

  projectLamps(start, offset, height, reach) {
    // Any intervening dome parts sample the dark corner of the map.
    while (this.lampUV.length < start / 3 * 2) this.lampUV.push(0, 0);
    for (let i = start; i < this.xyz.length; i += 3) {
      const u = offset ? Math.abs(this.xyz[i]) - offset : this.xyz[i];
      this.lampUV.push(.5 + u / reach, (height - this.xyz[i + 1]) / reach);
    }
  }

  // Transform the new section in place. This keeps even the radial details
  // in a single indexed draw per finish, without retained part transforms.
  orient(start, x, z, yaw) {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    for (let i = start; i < this.xyz.length; i += 3) {
      const u = this.xyz[i], d = this.xyz[i + 2];
      const nx = this.normal[i], nz = this.normal[i + 2];
      this.xyz[i] = x + u * c + d * s;
      this.xyz[i + 2] = z + d * c - u * s;
      this.normal[i] = nx * c + nz * s;
      this.normal[i + 2] = nz * c - nx * s;
    }
  }

  box(color, x, y, z, width, height, depth, pitch = 0, roll = 0) {
    const part = new THREE.BoxGeometry(width, height, depth);
    this.append(part.rotateX(pitch).rotateZ(roll).translate(x, y, z), color);
  }

  pin(color, x, y, z, radius, length, segments = 8) {
    this.append(new THREE.CylinderGeometry(radius, radius, length, segments).translate(x, y, z), color);
  }

  bolt(x, y, z, radius = .024) {
    this.plate(slate, Array.from({ length: 6 }, (_, i) => {
      const a = Math.PI * i / 3;
      return [x + radius * Math.cos(a), y + radius * Math.sin(a)];
    }), z + .018, .022);
  }
}

// Stencil bridges run across both bowls so the counter in the zero
// remains attached. Set each cut against the face, clear of its bevel.
function number(paint, digit, x, y, z, height) {
  function cut(path) {
    paint.plate(seal, path.map(([u, v]) => [x + u * height, y + v * height]), z + .009, .011);
  }
  for (const sign of sides) {
    cut([[-.39, .5], [-.586, .5], [-.711, .376], [-.711, -.376],
      [-.586, -.5], [-.39, -.5], [-.39, -.326], [-.479, -.326],
      [-.515, -.29], [-.515, .29], [-.479, .326], [-.39, .326]]
      .map(([u, v]) => [-.365 + sign * (u + .365), v]));
  }
  cut([[.09, .5], [.546, .5], [.666, .38], [.666, .139], [.48, .139],
    [.48, .289], [.443, .326], [.09, .326]]);
  if (digit === 2) {
    cut([[.666, .083], [.666, .014], [.27, -.326], [.666, -.326],
      [.666, -.5], [.077, -.5], [.077, -.256], [.48, .083]]);
  } else {
    cut([[.666, .083], [.588, .014], [.666, -.062], [.666, -.38], [.546, -.5],
      [.09, -.5], [.09, -.326], [.443, -.326], [.48, -.289], [.48, -.12],
      [.443, -.083], [.206, -.083], [.206, .083]]);
  }
}

function sunshield(paint, metal) {
  // Fold a row of open-ended sunshades over the drum. Their short tails
  // sit on two transverse rails. The three deep folds cover the landing.
  function panel(batch, tone, x, width, profile, bevel = 0) {
    const start = batch.xyz.length;
    batch.plate(tone, profile.map(([z, y]) => [-z, y]), width / 2, width, bevel);
    batch.orient(start, x, 0, Math.PI / 2);
  }
  for (const s of sides) {
    metal.box(slate, 0, 5.213, s * 1.922, 8.09, .286, .32);
    for (const x of [-2.79, 2.79]) {
      metal.box(slate, x, 4.04, s * 1.922, .294, 2.15, .317);
    }
  }
  const noses = [3.9, 5.02, 6.16, 6.43, 6.43, 5.27, 3.86];
  for (let i = 0; i < noses.length; i++) {
    const x = (i - 3) * 1.145, nose = noses[i], bend = nose - 2.33;
    const tone = i === 5 ? enamel : shell;
    panel(paint, tone, x, 1.12, [[-2.63, 5.326], [-2.63, 5.547],
      [bend, 5.547], [nose, 3.584], [nose, 3.153], [nose - .612, 3.153],
      [bend - .167, 5.326]], .026);
    panel(metal, slate, x, 1.144, [[bend - .309, 5.203], [bend - .151, 5.375],
      [nose - .52, 3.119], [nose - .761, 3.119]]);
    metal.box(seal, x, 3.103, nose - .401, 1.07, .125, .722);
    metal.box(alloy, x, 3.086, nose - .119, .91, .051, .189);
    if (i > 1 && i < 5) {
      metal.box(0xfff4e1, x, 3.048, nose - .31, .733, .043, .216);
    }
  }
  // The starboard return is a deep shielded duct. On the opposite side
  // leave the exposed stack of intake vanes accessible for servicing.
  paint.box(seal, 2.163, 1.36, 3.843, 1.654, 3.913, 1.69);
  paint.plate(shell, [[1.373, -.647], [2.876, -.647], [3.016, .246], [3.016, 2.99],
    [2.83, 3.208], [1.373, 3.208]], 4.863, .326, .029);
  number(paint, 3, 2.218, 2.154, 4.863, .965);
  for (const x of [1.48, 2.883]) {
    for (const y of [.397, 2.845]) metal.bolt(x, y, 4.863, .028);
  }
  paint.box(oxide, 2.202, .692, 4.87, 1.556, .25, .023);
  metal.pad(slate, 1.715, 1.151, 4.9, .54, .177, .067, .03);
  metal.box(silver, 1.721, 1.154, 4.917, .373, .039, .058);
  paint.box(seal, -2.126, 1.11, 3.901, 1.578, 4.04, 1.738);
  metal.box(alloy, -2.759, 1.168, 4.826, .319, 3.88, .772);
  paint.box(enamel, -1.974, .342, 4.833, 1.196, 2.39, .29);
  for (let i = 0; i < 5; i++) {
    metal.box(alloy, -1.975, 1.733 + i * .283, 4.878, 1.163, .097, .442, .442);
  }
  for (const x of [-1.482, 1.489]) {
    metal.box(slate, x, 2.932, 5.319, .23, .317, 2.044);
  }
}

function portico(paint, metal) {
  // The blank end of the lintel retains the bay number. Behind the
  // opposite cover sit the return lines and a recessed heat exchanger.
  paint.pad(shell, -2.569, 4.862, 2.921, 3.967, 1.109, .265, .04, .024);
  number(paint, 2, -2.113, 4.868, 2.921, .889);
  for (const x of [-4.374, -.743]) {
    for (const y of [4.471, 5.263]) metal.bolt(x, y, 2.921, .032);
  }
  metal.pad(slate, 1.347, 4.878, 2.832, 3.737, .937, .202, 0, .013);
  metal.box(seal, .961, 4.858, 2.843, 2.7, .724, .044);
  for (let i = 0; i < 4; i++) {
    metal.box(alloy, .969, 4.613 + i * .164, 2.918, 2.637, .059, .218, .34);
  }
  paint.box(enamel, 2.774, 4.873, 2.946, .847, 1.009, .396);
  paint.box(oxide, 2.774, 5.158, 3.149, .848, .17, .014);
  for (const side of sides) {
    // Raking sacrificial toes take the first impact at either side of
    // the lane. Pairs of slanted cuts mark the swept width of the load.
    const face = path => path.map(([x, y]) => [x * side, y]);
    metal.plate(slate, face([[3.217, -.634], [4.197, -.634], [4.197, 1.564],
      [3.731, 2.004], [3.217, 2.004]]), 3.539, .435, .038);
    for (let i = 0; i < 2; i++) {
      const y = 1.527 - i * .269;
      paint.plate(oxide, face([[3.312, y], [3.832, y - .318],
        [3.832, y - .146], [3.312, y + .172]]), 3.551, .015);
    }
    for (const y of [2.402, 3.723]) {
      for (const offset of [-.296, .296]) {
        metal.bolt(side * (3.79 + offset), y, 3.174, .047);
      }
    }
  }
}

function crewDoor(paint, metal) {
  // The deep right return houses the equalisation controls. The hinge
  // side stops short so that a suited crew member can swing the leaf out.
  paint.box(seal, 0, 1.31, 4.67, 2.68, 3.16, .72);
  metal.box(slate, -1.234, 1.253, 5.141, .212, 3.04, .558);
  paint.plate(enamel, [[-.86, 2.588], [1.35, 2.588], [1.35, 2.91],
    [-1.35, 2.91], [-1.35, 2.757]], 5.639, .69, .022);
  paint.box(seal, -.14, 2.559, 5.369, 1.118, .093, .29);
  paint.box(0xfff2d9, -.14, 2.503, 5.416, .908, .028, .191);
  paint.box(slate, 1.071, 1.211, 5.267, .557, 2.956, .64);
  paint.plate(shell, [[.794, 1.62], [1.349, 1.4], [1.349, 2.373],
    [.794, 2.626]], 5.747, .361, .022);
  paint.plate(enamel, [[.794, -.26], [1.349, -.26], [1.349, .748],
    [1.035, .972], [.794, .972]], 6.03, .561, .021);
  metal.pad(alloy, 1.09, 1.238, 5.691, .38, .39, .132, .04, .011);
  paint.box(seal, 1.09, 1.305, 5.7, .312, .165, .028);
  paint.box(0x9de0d8, 1.012, 1.305, 5.718, .091, .029, .014);
  paint.pad(oxide, 1.09, 1.125, 5.73, .194, .053, .053, .009);

  // Offsetting the same four centres keeps the gasket a constant width
  // through the bends, including the short curves of the viewing port.
  const cx = -.14;
  function rounded(y, dx, dy, r) {
    const loop = [];
    for (let i = 0; i < 4; i++) {
      const x0 = cx + (i === 0 || i === 3 ? dx : -dx);
      const y0 = y + (i < 2 ? dy : -dy);
      for (let j = 0; j <= 4; j++) {
        const a = (i + j / 4) * Math.PI / 2;
        loop.push([x0 + r * Math.cos(a), y0 + r * Math.sin(a)]);
      }
    }
    return loop;
  }
  const hatch = r => rounded(1.411, .353, .718, r);
  metal.plate(alloy, hatch(.464), 5.089, .098, .021, silver);
  paint.plate(seal, hatch(.402), 5.114, .056, .009);
  paint.plate(shell, hatch(.358), 5.196, .107, .049, enamel);
  const port = r => rounded(1.953, .243, .053, r);
  metal.plate(slate, port(.131), 5.228, .051, .012, alloy);
  metal.plate(0x0c1519, port(.083), 5.234, .017);
  metal.pad(silver, cx, 2.124, 5.304, .551, .032, .093, .012, .006);

  for (const y of [.864, 1.894]) {
    metal.plate(alloy, [[-1.073, y - .111], [-.782, y - .092], [-.65, y - .043],
      [-.65, y + .043], [-.782, y + .092], [-1.073, y + .111]], 5.236, .224, .013);
    metal.pin(slate, -.98, y, 5.242, .067, .325, 12);
    metal.pin(silver, -.98, y, 5.242, .078, .144, 12);
    metal.bolt(-.753, y, 5.235, .03);
    metal.pad(slate, .583, y, 5.244, .324, .116, .22, .033, .013);
    metal.bolt(.667, y, 5.242, .039);
  }

  // A single over-centre handle drives the two dogs through the door.
  // Leave room behind the grip for a pressure glove.
  metal.turn(cx, 1.274, 5.189, [
    [.208, 0], [.208, .038, seal], [.19, .051, silver], [.135, .051, alloy],
    [.12, .039, slate], [.091, .039, seal], [.091, .121, slate],
    [.05, .121, alloy], [.05, .082, slate],
  ], 24);
  metal.plate(alloy, [[-.211, 1.205], [.255, .965], [.286, 1.033],
    [-.102, 1.36], [-.196, 1.351]], 5.354, .074, .011);
  paint.box(oxide, .235, 1.021, 5.336, .342, .085, .122, 0, -.594);
  metal.bolt(cx, 1.274, 5.352, .053);

  // Seat the stair in the falling apron and bury the return of the grab
  // rail in the outer stringer. The landing stops below the lower seal.
  for (let i = 0; i < 3; i++) {
    const top = .282 - i * .13, front = 5.85 + i * .33;
    const depth = i ? .33 : .85;
    metal.box(slate, cx, (top - .26) / 2, front - depth / 2, 1.817, top + .26, depth);
    metal.box(alloy, cx, top - .013, front, 1.791, .043, .06);
  }
  metal.box(slate, .875, -.12, 6.255, .257, .362, .557);
  metal.hose(silver, .032, [[.953, .947, 5.774], [.953, 1.18, 5.813],
    [.953, 1.185, 5.979], [.953, .98, 6.386], [.953, .852, 6.446],
    [.953, .026, 6.446]], 16, 8);
  metal.pin(alloy, .953, .074, 6.446, .06, .115);
}

function drum(paint, metal, radius, spring, rise) {
  const degree = Math.PI / 180;
  const entry = -Math.PI / 4;
  const crown = spring + .13 * rise;
  const span = (180 - 38.5) / 4;
  const panel = (angle, draw) => {
    const p = paint.xyz.length, m = metal.xyz.length;
    draw();
    paint.orient(p, 0, 0, entry + angle * degree);
    metal.orient(m, 0, 0, entry + angle * degree);
  };

  // Leave the forward 77 degrees to the airlock. Each wide facet carries
  // its own folds so the pressure barrel still shows in the expansion joints.
  for (const side of sides) {
    for (let bay = 0; bay < 4; bay++) {
      panel(side * (38.5 + (bay + .5) * span), () => {
        const windowBay = bay === 1 || (bay === 0 && side > 0);
        metal.box(slate, 0, (crown - .89) / 2, radius - .02, 2.75, crown + .81, .22);
        paint.plate(bay < 2 ? shell : enamel, [
          [-1.43, -.58], [1.43, -.58], [1.43, .97], [1.23, 1.19],
          [-1.13, 1.19], [-1.43, .83],
        ], radius + .21, .15, .025);
        if (!windowBay) {
          paint.plate(bay === 3 ? enamel : shell, [
            [-1.43, 1.22], [1.27, 1.22], [1.43, 1.39], [1.43, crown],
            [-1.43, crown],
          ], radius + .23, .18, .026);
          if (bay === 0) {
            // The blind end of the bank houses the shutter motor.
            metal.pad(slate, -.77, 2.04, radius + .29, .98, 1.39, .11, .09);
            paint.pad(enamel, -.71, 2.03, radius + .45, .91, 1.28, .19, .09, .026);
            metal.box(seal, -.78, 1.66, radius + .46, .52, .09, .06);
            paint.box(oxide, -.78, 1.66, radius + .51, .36, .05, .07);
          }
          return;
        }

        // Deep reveals, a projecting brow and a single sliding blast shutter.
        // Different shutter positions give the three ports distinct sightlines.
        paint.pad(seal, 0, 1.92, radius + .15, 2.82, 1.45, .11, .16);
        metal.pad(seal, 0, 1.92, radius + .18, 2.54, 1.18, .06, .13, .018);
        const drop = side < 0 ? .88 : bay ? .61 : .22;
        const lip = 2.55 - drop;
        metal.plate(slate, [
          [-1.31, lip + .13], [-1.14, lip], [1.31, lip],
          [1.31, 2.59], [-1.31, 2.59],
        ], radius + .27, .125, .012);
        metal.box(alloy, .08, lip + .024, radius + .286, 2.43, .046, .06);
        metal.box(slate, 0, 1.26, radius + .27, 2.72, .092, .36, -.16);
        for (const edge of sides) {
          metal.box(alloy, edge * 1.344, 1.92, radius + .239, .073, 1.29, .21);
        }
        paint.plate(shell, [
          [-1.43, 2.71], [-1.24, 2.57], [1.43, 2.57],
          [1.43, crown], [-1.43, crown],
        ], radius + .56, .51, .039);
      });
    }
  }

  // Supply and return follow the barrel beneath the sunward windows.
  // Turn both ends into the insulation and clamp the pair to each bay.
  const point = (angle, y, r) => {
    const yaw = entry + angle * degree;
    return [r * Math.sin(yaw), y, r * Math.cos(yaw)];
  };
  const standOff = radius + .59;
  for (const [y, bore, finish] of [[.49, .166, alloy], [.89, .112, silver]]) {
    const pipe = [point(44, y, radius - .13), point(44, y, standOff - .28)];
    for (let angle = 47; angle <= 127; angle += 8) pipe.push(point(angle, y, standOff));
    pipe.push(point(130, y, standOff - .28), point(130, y, radius - .13));
    metal.hose(finish, bore, pipe, 42, 10);
  }
  for (const angle of [38.5 + span * .5, 38.5 + span * 1.5, 119]) {
    panel(angle, () => {
      metal.box(slate, 0, .68, radius + .35, .29, .84, .44);
      for (const [y, r] of [[.49, .195], [.89, .142]]) {
        const clamp = new THREE.CylinderGeometry(r, r, .14, 12);
        metal.append(clamp.rotateZ(Math.PI / 2).translate(0, y, standOff), slate);
      }
      paint.box(oxide, 0, 1.065, radius + .575, .21, .062, .057);
    });
  }
}

function vehicleLock(paint, metal) {
  for (const side of sides) {
    const leaf = points => points.map(([x, y]) => [side * x, y]);

    // Each half carries its own pressure seal and wear rail. The dark pocket
    // behind the moving shoes runs all the way back to the hangar wall.
    paint.box(seal, side * 1.502, 2.31, 1.965, 2.972, 3.164, .224);
    metal.pad(slate, side * .115, 2.31, 2.338, .152, 3.118, .284, 0, .012);
    metal.pad(alloy, side * 1.58, .943, 2.27, 2.748, .283, .216, 0, .017);
    metal.box(slate, side * 1.58, .867, 2.283, 2.732, .072, .044);

    // Stagger the skins in depth. A removable end panel on the left gives
    // access to the drive without lifting out the full upper slab.
    const crown = [[2.946, 2.326], [2.946, 3.493], [2.618, 3.821]];
    const end = side < 0 ? [[2.078, 2.326], [2.078, 3.821]] : crown;
    paint.plate(shell, leaf([[.216, 2.619], [.509, 2.326], ...end, [.216, 3.821]]),
      2.439, .389, .032, enamel);
    if (side < 0) {
      paint.plate(enamel, leaf([[2.109, 2.326], ...crown, [2.109, 3.821]]), 2.397, .34, .021);
      paint.box(seal, -2.54, 2.59, 2.404, .408, .092, .022);
      metal.box(alloy, -2.54, 2.614, 2.425, .35, .039, .052);
    }
    paint.plate(enamel, leaf([[.216, 1.126], [2.706, 1.126], [2.946, 1.366],
      [2.946, 1.928], [.509, 1.928], [.216, 1.635]]), 2.38, .327, .032, alloy);

    // Two bright sliding faces disappear into a stepped sleeve at the jamb.
    for (const y of [2.043, 2.211]) {
      metal.pad(silver, side * 1.214, y, 2.311, 1.328, .091, .137, 0, .013);
    }
    metal.pad(slate, side * 2.283, 2.127, 2.435, 1.368, .327, .381, 0, .023);
    metal.pad(alloy, side * 1.67, 2.127, 2.478, .182, .358, .269, 0, .013);
    metal.pad(slate, side * 2.746, 2.127, 2.562, .448, .696, .25, 0, .032);
    metal.box(alloy, side * 2.746, 2.127, 2.566, .146, .49, .076);

    // Recess the latch body into the clipped corners of the two skins.
    // Vermilion marks the pinch edges and lines up across the closed latch.
    metal.plate(slate, leaf([[.044, 1.713], [.207, 1.713], [.621, 2.007],
      [.621, 2.247], [.207, 2.541], [.044, 2.541]]), 2.505, .438, .021);
    metal.pad(alloy, side * .223, 2.127, 2.584, .329, .483, .104, 0, .018);
    paint.box(oxide, side * .223, 2.127, 2.59, .29, .078, .023);
    paint.box(oxide, side * .336, 3.204, 2.442, .082, 1.074, .012);
    paint.box(oxide, side * .336, 1.413, 2.383, .082, .392, .012);
  }
}

// Keep the aggregate size constant across the large door leaves, the hose
// clamps and the slanted roof. The local coordinates stay fixed on the
// static fittings even when the survey camera zooms all the way in.
function cladding(shader) {
  const varyings = 'varying vec3 vHousing; varying float vRecess;\n';
  shader.vertexShader = 'attribute float shelter;\n' + varyings +
    shader.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      vHousing = position;
      vRecess = shelter;
    `);
  shader.fragmentShader = varyings + shader.fragmentShader
    .replace('#include <normal_fragment_maps>', `
      vec3 face = normal * mat3(viewMatrix);
      vec3 along = abs(face.y) > .9 ? vec3(1., 0., 0.) : normalize(vec3(face.z, 0., -face.x));
      vec3 vertical = normalize(cross(face, along));
      vec2 sheet = vec2(dot(vHousing, along), dot(vHousing, vertical));
      vec4 grain = texture2D(normalMap, sheet * .73);
      vec4 coarse = texture2D(normalMap, sheet * vec2(.29, .21) + .21);
      vec2 scratch = (grain.rg + .47 * coarse.rg - 1.47 * vec2(128./255.));
      normal = normalize(normal + mat3(viewMatrix) * (along * scratch.x + vertical * scratch.y) * 1.34);
      float stain = .47 * (coarse.b - .66) + grain.a - .28;
      float grit = clamp(.09 + .48 * (1. - smoothstep(.03, .68, vHousing.y))
        + .15 * vRecess + .09 * max(0., face.y), 0., .8) * clamp(.6 + 2.5 * stain, 0., 1.);
      vec3 dust = vec3(.24, .22, .208);
      diffuseColor.rgb = mix(diffuseColor.rgb * clamp(.96 + stain, .54, 1.22), dust, grit);
      roughnessFactor = clamp(roughnessFactor + .48 * stain + .28 * grit, .21, .91);
      metalnessFactor *= 1. - grit;
    `)
    .replace('#include <aomap_fragment>', `
      #include <aomap_fragment>
      reflectedLight.indirectDiffuse *= 1. - .77 * vRecess;
      reflectedLight.indirectSpecular *= 1. - .86 * vRecess;
    `);
}

export function addOutpostDetails(root, finishMap) {
  const paint = new Fittings(), metal = new Fittings();
  const [east, z, radius, spring, rise] = eastSites[0];
  const [west, bayZ] = westSites[0];
  crewDoor(paint, metal);
  sunshield(paint, metal);
  for (const batch of [paint, metal]) {
    batch.projectLamps(0, 0, 2.495, 2.38);
    batch.orient(0, 0, 0, -Math.PI / 4);
  }
  drum(paint, metal, radius, spring, rise);
  for (const batch of [paint, metal]) batch.orient(0, east, z, 0);
  const p = paint.xyz.length, m = metal.xyz.length;
  vehicleLock(paint, metal);
  portico(paint, metal);
  const yaw = Math.atan2(-west, 12 - bayZ);
  const lightMap = lampSpill();
  for (const [batch, start, name, roughness, metalness] of [
    [paint, p, 'Outpost ceramic and seals', .55, .14],
    [metal, m, 'Outpost fittings and pressure glass', .31, .57],
  ]) {
    batch.projectLamps(start, 1.13, 4.25, 4.15);
    batch.orient(start, west, bayZ, yaw);
    const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness, metalness, lightMap, lightMapIntensity: 2.45 });
    material.name = 'Pressure vessel cladding';
    if (finishMap) {
      material.normalMap = finishMap;
      material.onBeforeCompile = cladding;
    }
    const mesh = batch.mount(root, name, material);
    mesh.geometry.setAttribute('uv1', new THREE.Float32BufferAttribute(batch.lampUV, 2));
  }
}
