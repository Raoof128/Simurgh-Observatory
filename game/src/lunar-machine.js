// All dimensions in metres. Each assembly shares an indexed draw. Keeping
// the removable pack in its own coordinate system lets its guides stay fixed.
import * as THREE from 'three';
import { revolve } from './key-bezel.js';
import { applyMachineShade } from './lunar-vertex-shade.js';
import { makeAlloyTexture } from './lunar-sample.js';
import * as collet from './collet-mesh.js';

const circle = Array.from({ length: 80 }, (_, i) => {
  const a = (Math.PI * i) / 40;
  return [Math.cos(a), Math.sin(a)];
});

export const alloy = {
  black: 0x09121e,
  gasket: 0x17232f,
  blue: 0x193652,
  ceramic: 0xd7dece,
  brass: 0xc88242,
  gold: 0xffcd81,
  steel: 0x73899c,
  silver: 0xb2c8d4,
  copper: 0xb4552a,
  ochre: 0xf0a32c,
};

// Assign reflectivity by part finish so yellow safety enamel and gold
// trim catch different highlights under the same grazing Sun.
function finish(tone, metalness, roughness, grain) {
  return {
    tone: new THREE.Color(tone),
    metalness: Math.round(255 * metalness),
    roughness: Math.round(255 * roughness),
    grain: Math.round(255 * grain),
  };
}

const finishes = new Map([
  [alloy.black,   finish(0x141719, 0.06, 0.52, 0.55)],
  [alloy.gasket,  finish(0x252526, 0.00, 0.82, 0.27)],
  [alloy.blue,    finish(0x33393c, 0.05, 0.42, 0.86)],
  [alloy.ceramic, finish(0xe0dfd6, 0.02, 0.44, 0.57)],
  [alloy.brass,   finish(0x7d7e79, 0.78, 0.45, 0.94)],
  [alloy.gold,    finish(0xd8d7ce, 0.87, 0.28, 0.76)],
  [alloy.steel,   finish(0x7f8588, 0.81, 0.36, 1.00)],
  [alloy.silver,  finish(0xbfc3c5, 0.86, 0.30, 0.87)],
  [alloy.copper,  finish(0xa55434, 0.62, 0.42, 0.95)],
  [alloy.ochre,   finish(0xc44728, 0.03, 0.50, 0.79)],
]);

// One shared finish, one packed sample. Keep the normal in tangent space
// so that the milled detail and highlights follow the removable cartridge.
export function instrumentFinish() {
  const tile = makeAlloyTexture();
  tile.repeat.set(2, 2);
  const material = new THREE.MeshStandardMaterial({
    vertexColors: true,
    normalMap: tile,
    normalScale: new THREE.Vector2(.78, .78),
    metalness: 1,
  });
  material.name = 'Lunar ceramic and turned metals';
  material.onBeforeCompile = (shader) => {
    const varyings = 'varying vec4 vFinish; varying vec3 vDeposit;\n';
    shader.vertexShader = 'attribute float shelter; attribute vec4 finish;\n' + varyings +
      shader.vertexShader.replace('#include <begin_vertex>', `
        #include <begin_vertex>
        vFinish = finish;
        // Ledges retain dust even when the drawer tips forward.
        vDeposit = vec3(shelter, (modelMatrix * vec4(position, 1.)).y, max(0., normal.y));
      `);
    shader.fragmentShader = varyings + shader.fragmentShader
      .replace('#include <metalnessmap_fragment>', `
        vec4 plate = texture2D(normalMap, vNormalMapUv);
        // Centre the scanned roughness and luminance at their mip averages.
        float grain = vFinish.z;
        float stain = plate.a - 72. / 255. + .1 * (168. / 255. - plate.b);
        float polish = vFinish.w * (1. - vDeposit.x) * smoothstep(.41, .77, 1. - plate.b + plate.a);
        float dust = (.24 * (1. - smoothstep(.0, .36, vDeposit.y))
                     + .065 * vDeposit.z * (1. + vDeposit.x)) * clamp(.8 + 5. * stain, .38, 1.4);
        diffuseColor.rgb = min(vec3(1.), diffuseColor.rgb * (1. + grain * (2.28 * stain + .15 * polish)));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.265, .254, .235), dust);
        float metalnessFactor = metalness * vFinish.x * (1. - dust);
        roughnessFactor *= clamp(vFinish.y + grain * (.39 * (plate.b - 168. / 255.) - .07 * polish)
                                 + .44 * dust, .26, .92);
      `)
      .replace('#include <normal_fragment_maps>', `
        vec2 slope = plate.rg * 2. - 1.;
        float rise = sqrt(max(.0001, 1. - dot(slope, slope)));
        normal = normalize(tbn * vec3(slope * normalScale * grain, rise));
      `)
      .replace('#include <aomap_fragment>', `
        #include <aomap_fragment>
        reflectedLight.indirectDiffuse *= 1. - .83 * vDeposit.x;
        reflectedLight.indirectSpecular *= 1. - .76 * vDeposit.x;
      `);
  };
  return material;
}

export class Machine {
  constructor() {
    this.xyz = [];
    this.normal = [];
    this.rgb = [];
    this.faces = [];
    this.uv = [];
    this.finish = [];
  }

  vertex(x, y, z, nx, ny, nz, color, u = x, v = y, edge = 0) {
    const coat = finishes.get(color) ?? finish(color, 0, 0.5, 0.7);
    this.xyz.push(x, y, z);
    this.normal.push(nx, ny, nz);
    this.rgb.push(coat.tone.r, coat.tone.g, coat.tone.b);
    this.uv.push(u, v);
    this.finish.push(coat.metalness, coat.roughness, coat.grain, Math.round(255 * edge));
  }

  // Sweep a convex blank along +Z, offsetting the front by a constant
  // distance normal to each edge. At acute tips bound the mitre length.
  plate(color, outline, z, depth, bevel = 0, edge = color) {
    const loop = outline.map((p) => new THREE.Vector2(...p));
    if (THREE.ShapeUtils.isClockWise(loop)) loop.reverse();
    const n = loop.length;
    const normals = loop.map((p, i) => {
      const q = loop[(i + 1) % n];
      return new THREE.Vector2(q.y - p.y, p.x - q.x).normalize();
    });
    const inset = loop.map((p, i) => {
      const v = normals[i].clone().add(normals[(i + n - 1) % n]);
      return p.clone().addScaledVector(v, -bevel / Math.max(0.31, normals[i].dot(v)));
    });
    const cap = (ring, height, sign) => {
      const base = this.xyz.length / 3;
      for (const p of ring) this.vertex(p.x, p.y, height, 0, 0, sign, color);
      for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(ring, [])) {
        this.faces.push(base + a, base + (sign > 0 ? b : c), base + (sign > 0 ? c : b));
      }
    };
    const shoulder = z - Math.min(bevel, depth * 0.7);
    const skirt = (back, front, z0, z1, slope, paint) => {
      const scale = 1 / Math.hypot(1, slope);
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n,
          v = normals[i];
        const start = this.xyz.length / 3;
        // Unroll the skirt along each straight edge. Only the chamfer is
        // exposed to handling, so broad panels keep their original sheen.
        const add = (p, h) => this.vertex(
          p.x, p.y, h, v.x * scale, v.y * scale, slope * scale, paint,
          p.y * v.x - p.x * v.y, z0 + (h - z0) / scale, slope ? 1 : 0
        );
        add(back[i], z0);
        add(back[j], z0);
        add(front[j], z1);
        add(front[i], z1);
        this.faces.push(start, start + 1, start + 2, start, start + 2, start + 3);
      }
    };
    cap(loop, z - depth, -1);
    skirt(loop, loop, z - depth, shoulder, 0, color);
    if (bevel) skirt(loop, inset, shoulder, z, bevel / (z - shoulder), edge);
    cap(inset, z, 1);
  }

  // A clipped corner has to be wider than the chamfer at both ends.
  pad(color, x, y, z, width, height, depth, cut, bevel = 0, edge = color) {
    const l = x - width / 2,
      r = x + width / 2,
      b = y - height / 2,
      t = y + height / 2;
    const outline = cut
      ? [
          [l + cut, b],
          [r - cut, b],
          [r, b + cut],
          [r, t - cut],
          [r - cut, t],
          [l + cut, t],
          [l, t - cut],
          [l, b + cut],
        ]
      : [
          [l, b],
          [r, b],
          [r, t],
          [l, t],
        ];
    this.plate(color, outline, z, depth, bevel, edge);
  }

  // Axial section of an annulus, from the rear outer edge towards the bore.
  // Share normals around the circumference but keep the profile breaks hard.
  turn(x, y, z, profile, count = 32) {
    for (let j = 1; j < profile.length; j++) {
      const [r, a] = profile[j - 1],
        [s, b, paint] = profile[j];
      const length = Math.hypot(s - r, b - a);
      const radial = (b - a) / length,
        axial = (r - s) / length;
      // Keep each band an annulus in texture space. The band width equals
      // the profile length even on a cylindrical wall where r === s. An
      // angular unwrap would require splitting the baked seam vertices.
      const inner = Math.min(r, s), outer = inner + length;
      const bevel = Math.abs(2 * radial * axial);
      const start = this.xyz.length / 3;
      for (let i = 0; i < count; i++) {
        const angle = (i * 2 * Math.PI) / count,
          c = Math.cos(angle),
          d = Math.sin(angle);
        this.vertex(x + c * r, y + d * r, z + a, c * radial, d * radial, axial, paint,
          x + c * outer, y + d * outer, bevel);
        this.vertex(x + c * s, y + d * s, z + b, c * radial, d * radial, axial, paint,
          x + c * inner, y + d * inner, bevel);
        const p = start + i * 2,
          q = start + ((i + 1) % count) * 2;
        this.faces.push(p, q, q + 1, p, q + 1, p + 1);
      }
    }
  }

  append(geometry, color, hoseLength = 0) {
    const base = this.xyz.length / 3;
    const { position: p, normal: n, uv } = geometry.attributes;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      // One full repeat around the hose closes its seam. The knurled
      // collars need an oblique projection to include the tooth flanks.
      const u = hoseLength ? uv.getX(i) * hoseLength : x + .47 * z;
      const v = hoseLength ? uv.getY(i) * .5 : y + .63 * z;
      this.vertex(x, y, z, n.getX(i), n.getY(i), n.getZ(i), color, u, v);
    }
    for (const i of geometry.index.array) this.faces.push(base + i);
    geometry.dispose();
  }

  collar(color, x, y, z, radius, depth) {
    this.append(revolve(collet, circle, 8, radius, depth, z).translate(x, y, 0), color);
  }

  hose(color, radius, path, steps = 12, sides = 7) {
    const curve = new THREE.CatmullRomCurve3(path.map((p) => new THREE.Vector3(...p)));
    this.append(new THREE.TubeGeometry(curve, steps, radius, sides, false), color, curve.getLength());
  }

  mount(root, name, material, x = 0, y = 0, z = 0) {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(this.xyz, 3));
    geometry.setAttribute('normal', new THREE.Float32BufferAttribute(this.normal, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(this.rgb, 3));
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    geometry.setAttribute('finish', new THREE.Uint8BufferAttribute(this.finish, 4, true));
    geometry.setIndex(this.faces);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.name = name;
    applyMachineShade(mesh);
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    root.add(mesh);
    return mesh;
  }
}
