import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const PI = Math.PI;
const V = THREE.Vector3;
const { lerp, clamp, smoothstep } = THREE.MathUtils;
const SLOTS = 40;

// Red carries brushed streaks, green the hairline crazing of the glaze. One
// tile spans a metre. A fixed seed keeps every rebuild of the scene identical.
let tile = null;
function grainTile() {
  if (tile) return tile;
  const size = 512, cells = 20;
  const data = new Uint8Array(size * size * 2);
  let seed = 83;
  const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  const centres = Float32Array.from({ length: cells * cells * 2 }, () => .12 + .76 * rand());
  const near = new Float32Array(18);
  for (let y = 0; y < size; y++) {
    const streak = 58 * rand(), b = y * 2 * PI / size;
    let cell = -1;
    for (let x = 0; x < size; x++) {
      let first = 81, next = 81;
      const u = x * cells / size, v = y * cells / size, i = Math.floor(u);
      if (i !== cell) {
        cell = i;
        for (let k = 0; k < 9; k++) {
          const p = i + k % 3 - 1, q = Math.floor(v) + Math.floor(k / 3) - 1;
          const c = 2 * ((p + cells) % cells + cells * ((q + cells) % cells));
          near[2 * k] = p + centres[c];
          near[2 * k + 1] = q + centres[c + 1];
        }
      }
      for (let k = 0; k < 18; k += 2) {
        const dx = u - near[k], dy = v - near[k + 1], d = dx * dx + dy * dy;
        if (d < first) { next = first; first = d; }
        else if (d < next) next = d;
      }
      // The glaze has crazed in patches, never as an even net.
      const a = x * 2 * PI / size;
      const patch = .5 + .5 * Math.sin(a + 1.7 * Math.sin(b)) * Math.cos(2 * b + Math.sin(3 * a));
      const p = 2 * (y * size + x);
      data[p] = 255 - streak - 26 * rand();
      data[p + 1] = 255 - 255 * Math.max(0, 1 - (Math.sqrt(next) - Math.sqrt(first)) * 15) * (.12 + .88 * patch * patch);
    }
  }
  const map = new THREE.DataTexture(data, size, size, THREE.RGFormat);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.generateMipmaps = true;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.magFilter = THREE.LinearFilter;
  map.anisotropy = 4;
  map.needsUpdate = true;
  tile = map;
  return map;
}

// Every opaque part of a prop shares one draw. A vertex carries an index into
// this table, so the lamps can dim without touching geometry.
export function createPalette(table) {
  const paint = Array.from({ length: SLOTS }, () => new THREE.Vector4());
  const trait = Array.from({ length: SLOTS }, () => new THREE.Vector4());
  const slot = {};
  Object.entries(table).forEach(([name, [hex, metalness, roughness, brushed = 0, glazed = 0, glow = 0]], i) => {
    const { r, g, b } = new THREE.Color(hex);
    paint[i].set(r, g, b, glow);
    trait[i].set(metalness, roughness, brushed, glazed);
    slot[name] = i;
  });
  return { slot, paint, trait };
}

// Each prop answers to its own lamp in place of the room's point lights.
const lights = THREE.ShaderChunk.lights_fragment_begin
  .replace('#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )', '#if 0')
  .replace('getDirectionalLightInfo( directionalLight, directLight );', `getDirectionalLightInfo( directionalLight, directLight );
    #ifdef BAY
      directLight.color *= doorway( directLight.direction );
    #endif`);

const turnHead = /* glsl */`
  attribute vec4 tone;
  #ifdef TURNS
    uniform vec4 turns[TURNS];
    vec2 turned(vec2 v) {
      int axle = int(tone.w * 255. + .5);
      if (axle == 0) return v;
      vec4 t = turns[axle - 1];
      return vec2(v.x * t.z - v.y * t.w, v.x * t.w + v.y * t.z);
    }
    vec2 hub() {
      int axle = int(tone.w * 255. + .5);
      return axle == 0 ? vec2(0.) : turns[axle - 1].xy;
    }
  #endif
`;
const turnPoint = /* glsl */`
  #include <begin_vertex>
  #ifdef TURNS
    transformed.xy = hub() + turned(transformed.xy - hub());
  #endif
`;

function dress(shader) {
  shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>
    ${turnHead}
    uniform vec4 paint[${SLOTS}], trait[${SLOTS}];
    varying vec4 vPaint, vTrait;
    varying vec3 vTone, vSpot;
    varying vec2 vGrain;
  `).replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
    #ifdef TURNS
      objectNormal.xy = turned(objectNormal.xy);
    #endif
  `).replace('#include <begin_vertex>', turnPoint).replace('#include <fog_vertex>', `
    int slot = int(tone.x * 255. + .5);
    vPaint = paint[slot];
    vTrait = trait[slot];
    vTone = tone.yzw;
    vGrain = uv;
    vSpot = (modelMatrix * vec4(transformed, 1.)).xyz;
  `);
  shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>
    varying vec4 vPaint, vTrait;
    varying vec3 vTone, vSpot;
    varying vec2 vGrain;
    uniform sampler2D grain;
    uniform vec3 lampAt, lampTint;
    uniform vec2 lampCone;
    #ifdef BAY
      uniform vec2 baked;
      uniform float sunrise, service;
      uniform vec3 seamGround;
      // Sunlight can only reach the bay through the gallery threshold. The
      // renderer's shadow frustum does not cover the far corners of the bay.
      float doorway(vec3 direction) {
        vec3 ray = inverseTransformDirection(direction, viewMatrix);
        vec2 p = vSpot.xy + ray.xy * (vSpot.z - 4.1) / max(-ray.z, .05);
        return sunrise * smoothstep(4.6, 3.7, abs(p.x)) * smoothstep(5.6, 4.5, p.y);
      }
    #endif
  `).replace('#include <color_fragment>', `
    #ifdef OVERLAY
      vec4 ink = texture2D(grain, vGrain);
      diffuseColor = mix(vec4(vPaint.rgb, vTone.y), ink * vec4(vPaint.rgb, 1.), vTrait.w);
      float finish = 1.;
    #else
      vec2 marks = texture2D(grain, vGrain).rg;
      float finish = 1. - vTrait.z * (1. - marks.r) - vTrait.w * (1. - marks.g);
      diffuseColor.rgb = vPaint.rgb * finish;
      #ifdef BAY
        // Panel seams narrower than a pixel dissolve into the paint instead of crawling.
        float reach = max(length(dFdx(vSpot)), length(dFdy(vSpot)));
        if (vTone.z > 0.) diffuseColor.rgb = mix(seamGround, diffuseColor.rgb, clamp(vTone.z * .255 / reach, 0., 1.));
      #endif
    #endif
    totalEmissiveRadiance = diffuseColor.rgb * vPaint.a * vTone.x;
  `).replace('#include <roughnessmap_fragment>', `
    float roughnessFactor = clamp(vTrait.y * (1.7 - .7 * finish), 0., 1.);
  `).replace('#include <metalnessmap_fragment>', `
    float metalnessFactor = vTrait.x;
  `).replace('#include <lights_fragment_begin>', `${lights}
    vec3 toLamp = lampAt - vSpot;
    float lampDistance = length(toLamp);
    #ifdef OVERLAY
      float shaft = 1.;
    #else
      float shaft = vTone.y;
    #endif
    directLight.direction = normalize((viewMatrix * vec4(toLamp, 0.)).xyz);
    #ifdef BAY
      float fall = smoothstep(lampCone.x, lampCone.y, toLamp.y / lampDistance) * mix(1., shaft, baked.x);
    #else
      float fall = lampCone.x / (lampCone.y + lampDistance * lampDistance) * shaft;
    #endif
    directLight.color = lampTint * fall;
    RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
  `).replace('#include <lights_fragment_end>', `
    #ifdef BAY
      vec3 facing = inverseTransformDirection(normal, viewMatrix);
      vec3 air = mix(vec3(1.02, .98, .92), vec3(.38, .55, .92), smoothstep(1.5, 7., abs(vSpot.x)));
      irradiance *= air;
      iblIrradiance *= air;
      radiance *= air;
      irradiance += lampTint * baked.x * .16 * saturate(-facing.y);
      irradiance += vec3(9.5, 4.1, 1.35) * service * vTone.y * baked.y;
      float gold = saturate(.5 - .62 * facing.z) * smoothstep(15., 5., vSpot.z);
      irradiance += vec3(1.7, .84, .3) * max(sunrise - 1., 0.) * gold * gold;
    #endif
    irradiance *= vTone.x;
    iblIrradiance *= vTone.x;
    radiance *= vTone.x;
    #include <lights_fragment_end>
  `).replace('#include <opaque_fragment>', `
    #ifdef OVERLAY
      float rim = pow(1. - saturate(abs(dot(normal, geometryViewDir))), 4.);
      float glint = max3(reflectedLight.directSpecular + reflectedLight.indirectSpecular);
      diffuseColor.a = mix(clamp(diffuseColor.a + .55 * rim + glint, 0., 1.), diffuseColor.a, vTrait.w);
    #endif
    #include <opaque_fragment>
  `);
}

// `overlay` covers glazing and printed labels. World dressing only turns
// opaque standard materials into shadow casters, so neither blocks the Sun.
export function createSurface(palette, uniforms, { bay = false, overlay = null, turns = 0 } = {}) {
  const material = new THREE.MeshStandardMaterial(overlay ? { transparent: true, depthWrite: false } : {});
  if (bay) material.defines.BAY = '';
  if (overlay) material.defines.OVERLAY = '';
  if (turns) material.defines.TURNS = turns;
  // Held on the material so the scene teardown finds and frees the texture.
  material.grain = overlay || grainTile();
  material.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, uniforms, {
      paint: { value: palette.paint }, trait: { value: palette.trait }, grain: { value: material.grain },
    });
    dress(shader);
  };
  return material;
}

export function createTurningDepth(uniforms, turns) {
  const material = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  material.defines = { TURNS: turns };
  material.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>
      ${turnHead}`).replace('#include <begin_vertex>', turnPoint);
  };
  return material;
}

// Bevelled blocks blend between three face normals per corner. The highlight
// rolls around each edge with a third of the triangles of a rounded box.
const blockIndex = (() => {
  const corner = [], index = [];
  for (let c = 0; c < 8; c++) corner.push([c & 1 ? 1 : -1, c & 2 ? 1 : -1, c & 4 ? 1 : -1]);
  const at = (c, axis) => corner[c].map((s, i) => s * (i === axis ? 1 : .8));
  function tri(...ids) {
    const [a, b, c] = ids.map(([k, axis]) => new V(...at(k, axis)));
    const n = b.clone().sub(a).cross(c.clone().sub(a));
    if (n.dot(a) < 0) ids.reverse();
    index.push(...ids.map(([k, axis]) => 3 * k + axis));
  }
  function quad(a, b, c, d) { tri(a, b, c); tri(b, d, c); }
  for (let axis = 0; axis < 3; axis++) {
    const u = 1 << (axis + 1) % 3, v = 1 << (axis + 2) % 3, w = 1 << axis;
    for (const base of [0, w]) quad([base, axis], [base + u, axis], [base + v, axis], [base + u + v, axis]);
    const i = (axis + 1) % 3, j = (axis + 2) % 3;
    for (const base of [0, u, v, u + v]) quad([base, i], [base, j], [base + w, i], [base + w, j]);
  }
  for (let c = 0; c < 8; c++) tri([c, 0], [c, 1], [c, 2]);
  return index;
})();

export const range = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);

// Natural cubic through evenly weighted stations. Curvature stays continuous,
// so a highlight can travel the length of the craft without a kink.
export function spline(xs, ys) {
  const n = xs.length, m = new Float64Array(n), c = new Float64Array(n);
  for (let i = 1; i < n - 1; i++) {
    const h0 = xs[i] - xs[i - 1], h1 = xs[i + 1] - xs[i];
    const r = 6 * ((ys[i + 1] - ys[i]) / h1 - (ys[i] - ys[i - 1]) / h0);
    const p = 2 * (h0 + h1) - h0 * c[i - 1];
    c[i] = h1 / p;
    m[i] = (r - h0 * m[i - 1]) / p;
  }
  for (let i = n - 2; i > 0; i--) m[i] -= c[i] * m[i + 1];
  return x => {
    let i = 0;
    while (i < n - 2 && x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i], b = clamp((x - xs[i]) / h, 0, 1), a = 1 - b;
    return a * ys[i] + b * ys[i + 1] + ((a ** 3 - a) * m[i] + (b ** 3 - b) * m[i + 1]) * h * h / 6;
  };
}

// Small shape library. All pieces are indexed and carry UVs in metres.
export function createKit(palette) {
  let pieces = [];
  const kit = { frame: new THREE.Matrix4(), bake: null, axle: 0 };
  const p = new V(), q = new V();

  function add(name, g, { at = null, spin = null, matrix = null, shade = 1, lamp = 1, fine = 0 } = {}) {
    const slot = palette.slot[name];
    if (slot === undefined) throw new RangeError('Unknown finish ' + name);
    if (!g.index) g.setIndex([...Array(g.attributes.position.count).keys()]);
    const m = new THREE.Matrix4();
    if (spin) m.makeRotationFromEuler(new THREE.Euler(...spin));
    if (matrix) m.multiply(matrix);
    if (at) m.setPosition(...at);
    m.premultiply(kit.frame);
    g.applyMatrix4(m);
    if (m.determinant() < 0) {
      const { array } = g.index;
      for (let i = 0; i < array.length; i += 3) [array[i], array[i + 1]] = [array[i + 1], array[i]];
    }
    const { position, normal } = g.attributes;
    const tone = new Uint8Array(position.count * 4);
    for (let i = 0; i < position.count; i++) {
      let a = typeof shade === 'number' ? shade : shade[i], b = typeof lamp === 'number' ? lamp : lamp[i];
      if (kit.bake) {
        const [occlusion, reach] = kit.bake(p.fromBufferAttribute(position, i), q.fromBufferAttribute(normal, i));
        a *= occlusion;
        b *= reach;
      }
      tone.set([slot, 255 * clamp(a, 0, 1), 255 * clamp(b, 0, 1), fine || kit.axle], 4 * i);
    }
    g.setAttribute('tone', new THREE.BufferAttribute(tone, 4, true));
    for (const key of Object.keys(g.attributes)) {
      if (!['position', 'normal', 'uv', 'tone'].includes(key)) g.deleteAttribute(key);
    }
    pieces.push(g);
  }

  function raw(position, normal, uv, index) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(index);
    return g;
  }

  function block(name, x, y, z, w, h, d, bevel = .006, options) {
    // An edge under four millimetres never spans a pixel, so leave it square.
    if (bevel < .004) {
      const g = new THREE.BoxGeometry(w, h, d), { uv, normal } = g.attributes;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (normal.getX(i) ? d : w) + x, uv.getY(i) * (normal.getY(i) ? d : h) + y + z);
      add(name, g, { at: [x, y, z], ...options });
      return;
    }
    const half = [w / 2, h / 2, d / 2], b = Math.min(bevel, w * .45, h * .45, d * .45);
    const position = [], normal = [], uv = [];
    for (let c = 0; c < 8; c++) for (let axis = 0; axis < 3; axis++) {
      const v = half.map((s, i) => (c >> i & 1 ? 1 : -1) * (i === axis ? s : s - b));
      position.push(...v);
      normal.push(...[0, 1, 2].map(i => i === axis ? Math.sign(v[i]) : 0));
      uv.push(...(axis === 0 ? [v[2] + z, v[1] + y] : axis === 1 ? [v[0] + x, v[2] + z] : [v[0] + x, v[1] + y]));
    }
    add(name, raw(position, normal, uv, [...blockIndex]), { at: [x, y, z], ...options });
  }

  // Turned parts. The profile lists [radius, height] upward along the outside.
  function lathe(name, profile, sides, { at = [0, 0, 0], axis = null, arc = 2 * PI, ...options } = {}) {
    const position = [], normal = [], uv = [], index = [];
    const slopes = profile.slice(1).map(([r, h], i) => {
      const dr = r - profile[i][0], dh = h - profile[i][1], l = Math.hypot(dr, dh) || 1;
      return [dh / l, -dr / l];
    });
    let run = 0;
    slopes.forEach((n, i) => {
      const ends = [profile[i], profile[i + 1]];
      const soft = [slopes[i - 1], slopes[i + 1]].map(o => {
        if (!o || o[0] * n[0] + o[1] * n[1] < .74) return n;
        const l = Math.hypot(o[0] + n[0], o[1] + n[1]);
        return [(o[0] + n[0]) / l, (o[1] + n[1]) / l];
      });
      const base = position.length / 3;
      const length = Math.hypot(ends[1][0] - ends[0][0], ends[1][1] - ends[0][1]);
      for (let k = 0; k < 2; k++) for (let j = 0; j <= sides; j++) {
        const a = arc * j / sides, sin = Math.sin(a), cos = Math.cos(a);
        position.push(ends[k][0] * sin, ends[k][1], ends[k][0] * cos);
        normal.push(soft[k][0] * sin, soft[k][1], soft[k][0] * cos);
        uv.push(a * Math.max(ends[0][0], ends[1][0]), run + k * length);
        if (j && k) {
          const d = base + sides + 1 + j, b = base + j;
          if (ends[0][0]) index.push(b - 1, b, d);
          if (ends[1][0]) index.push(b - 1, d, d - 1);
        }
      }
      run += length;
    });
    const matrix = new THREE.Matrix4();
    if (axis) matrix.makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new V(0, 1, 0), new V(...axis).normalize()));
    add(name, raw(position, normal, uv, index), { matrix, at, ...options });
  }

  // A chamfered drum, centred at `at`.
  function drum(name, at, r, h, { sides = r < .03 ? 8 : r < .08 ? 12 : 20, top = r, edge = Math.min(.006, h * .3, r * .3), axis, ...options } = {}) {
    const y = h / 2;
    lathe(name, r < .03 ? [[0, -y], [r, -y], [top, y], [0, y]]
      : [[0, -y], [r, -y], [top, y - edge], [top - edge, y], [0, y]], sides, { at, axis, ...options });
  }

  // A fastener shows only its head: `at` sits on the surface.
  function bolt(name, at, r, h, axis = [0, 1, 0], options) {
    lathe(name, [[r, 0], [r * .84, h], [0, h]], 6, { at, axis, ...options });
  }

  function rod(name, a, b, r, sides = r < .02 ? 6 : r < .05 ? 8 : 14, options) {
    const start = new V(...a), axis = new V(...b).sub(start);
    const length = axis.length();
    lathe(name, [[r, 0], [r, length]], sides, { at: a, axis: axis.toArray(), ...options });
  }

  // Hoses and rails. `swell` shapes ribbed boots and coiled braid.
  function hose(name, points, r, { steps = 6 * points.length, sides = r < .02 ? 6 : 8, swell = null, closed = false, ...options } = {}) {
    const path = new THREE.CatmullRomCurve3(points.map(v => new V(...v)), closed, 'centripetal');
    const frames = path.computeFrenetFrames(steps, closed), length = path.getLength();
    const position = [], normal = [], uv = [], index = [];
    for (let i = 0; i <= steps; i++) {
      const centre = path.getPointAt(i / steps), radius = r * (swell ? swell(i / steps, i) : 1);
      for (let j = 0; j <= sides; j++) {
        const a = 2 * PI * j / sides;
        const n = frames.normals[i].clone().multiplyScalar(Math.cos(a)).addScaledVector(frames.binormals[i], Math.sin(a));
        position.push(...centre.clone().addScaledVector(n, radius).toArray());
        normal.push(...n.toArray());
        uv.push(length * i / steps, a * r);
        if (i && j) {
          const d = i * (sides + 1) + j, b = d - sides - 1;
          index.push(b - 1, b, d - 1, b, d, d - 1);
        }
      }
    }
    add(name, raw(position, normal, uv, index), options);
  }

  // Cut plate. `plane: 'zy'` stands the outline along the craft, centred on x.
  function plate(name, outline, depth, bevel, { plane = 'xy', at = [0, 0, 0], ...options } = {}) {
    const g = new THREE.ExtrudeGeometry(new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y))), {
      depth: depth - 2 * bevel, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 1, curveSegments: 1,
    });
    g.translate(0, 0, bevel - depth / 2);
    const matrix = new THREE.Matrix4();
    if (plane === 'zy') matrix.set(0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1);
    if (plane === 'xz') matrix.set(1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 1);
    add(name, g, { matrix, at, ...options });
  }

  // Evaluate one surface over a grid. Normals come from the surface itself, so
  // neighbouring strips of paint reflect as a single skin.
  function patch(name, surface, us, vs, { flip = false, lift = 0, normal: normalAt = null, shade = 1, uv: map = null, ...options } = {}) {
    if (typeof us === 'number') us = range(0, 1, us);
    if (typeof vs === 'number') vs = range(0, 1, vs);
    const position = [], normal = [], uv = [], index = [], tones = [];
    const e = 1e-4, a = new V(), b = new V(), n = new V(), w = us.length;
    const u0 = us[0], u1 = us[w - 1], v0 = vs[0], v1 = vs[vs.length - 1];
    vs.forEach((v, j) => us.forEach((u, i) => {
      const point = surface(u, v);
      if (normalAt) n.set(...normalAt(u, v));
      else {
        const ul = Math.max(u0, u - e), ur = Math.min(u1, u + e), vl = Math.max(v0, v - e), vr = Math.min(v1, v + e);
        a.set(...surface(ur, v)).sub(b.set(...surface(ul, v)));
        b.set(...surface(u, vr)).sub(n.set(...surface(u, vl)));
        n.crossVectors(b, a).normalize();
        if (flip) n.negate();
      }
      position.push(point[0] + lift * n.x, point[1] + lift * n.y, point[2] + lift * n.z);
      normal.push(n.x, n.y, n.z);
      uv.push(...(map ? map(u, v, point) : [point[0] + point[1], point[2] + .37 * point[1]]));
      tones.push(typeof shade === 'number' ? shade : shade(u, v, point, n));
      if (i && j) {
        const d = j * w + i, c = d - w;
        if (flip) index.push(c - 1, c, d - 1, c, d, d - 1);
        else index.push(c - 1, d - 1, c, c, d - 1, d);
      }
    }));
    add(name, raw(position, normal, uv, index), { shade: tones, ...options });
  }

  // Mitred bar along a polyline in the xy plane. The section lists [inset, z]
  // corners and the finish of the face that starts at each corner.
  function beam(path, section, { shade = null, ...options } = {}) {
    const joints = path.map(([x, y], i) => {
      const side = k => {
        const [a, b] = [path[k], path[k + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
        return [(b[1] - a[1]) / l, (a[0] - b[0]) / l];
      };
      const before = side(Math.max(0, i - 1)), after = side(Math.min(path.length - 2, i));
      const k = 1 + before[0] * after[0] + before[1] * after[1];
      return [x, y, (before[0] + after[0]) / k, (before[1] + after[1]) / k];
    });
    const byName = new Map();
    for (let e = 0; e < section.length - 1; e++) {
      const [d0, z0, name] = section[e], [d1, z1] = section[e + 1];
      if (!name) continue;
      if (!byName.has(name)) byName.set(name, [[], [], [], [], []]);
      const [position, normal, uv, index, tones] = byName.get(name);
      for (let i = 1; i < joints.length; i++) {
        const base = position.length / 3;
        let run = 0;
        for (const [k, j] of [joints[i - 1], joints[i]].entries()) {
          for (const [d, z] of [[d0, z0], [d1, z1]]) {
            position.push(j[0] + d * j[2], j[1] + d * j[3], z);
            uv.push(run, d + z);
            tones.push(shade ? shade(j[0], j[1], d, z) : 1);
          }
          if (!k) run = Math.hypot(joints[i][0] - j[0], joints[i][1] - j[1]);
        }
        const a = new V(...position.slice(3 * base, 3 * base + 3));
        const n = new V(...position.slice(3 * base + 3, 3 * base + 6)).sub(a)
          .cross(new V(...position.slice(3 * base + 6, 3 * base + 9)).sub(a)).normalize();
        for (let k = 0; k < 4; k++) normal.push(n.x, n.y, n.z);
        index.push(base, base + 1, base + 2, base + 1, base + 3, base + 2);
      }
    }
    for (const [name, [position, normal, uv, index, tones]] of byName) {
      add(name, raw(position, normal, uv, index), { shade: tones, ...options });
    }
  }

  // Build the starboard half once and reflect it.
  function both(build) {
    const frame = kit.frame.clone();
    build(1);
    kit.frame.multiply(new THREE.Matrix4().makeScale(-1, 1, 1));
    build(-1);
    kit.frame.copy(frame);
  }

  function take(material, name) {
    const mesh = new THREE.Mesh(mergeGeometries(pieces), material);
    mesh.name = name;
    for (const g of pieces) g.dispose();
    pieces = [];
    return mesh;
  }
  return Object.assign(kit, { add, raw, block, lathe, drum, bolt, rod, hose, plate, patch, beam, both, take, last: () => pieces[pieces.length - 1] });
}

// Whole rings of vertices share a station, so each curve is solved once there.
function memo(f) {
  const seen = new Map();
  return x => {
    let y = seen.get(x);
    if (y === undefined) seen.set(x, y = f(x));
    return y;
  };
}
const column = (rows, k) => memo(spline(rows.map(row => row[0]), rows.map(row => row[k])));

// z, half-width, chine height, shoulder rise, canopy rise, canopy half-width,
// keel depth and keel sharpness. The nose stays inside the walkable footprint.
const hullRows = [
  [6.63, .012, 1.262, .01, 0, .1, .016, 1],
  [7.05, .172, 1.3, .078, .012, .17, .135, 1],
  [7.55, .365, 1.36, .15, .07, .31, .235, .85],
  [8.05, .555, 1.43, .222, .232, .47, .335, .62],
  [8.55, .735, 1.505, .295, .43, .61, .43, .4],
  [9.05, .885, 1.575, .352, .55, .69, .505, .24],
  [9.6, .965, 1.64, .392, .55, .7, .545, .15],
  [10.3, .955, 1.7, .4, .43, .63, .54, .12],
  [11.1, .86, 1.77, .372, .295, .52, .47, .16],
  [11.9, .68, 1.86, .312, .185, .42, .355, .3],
  [12.6, .44, 1.965, .22, .095, .32, .23, .5],
  [13.28, .03, 2.1, .02, .004, .2, .02, .8],
];
const hullAt = hullRows[0].slice(1).map((_, k) => column(hullRows, k + 1));
const [girth, chine] = hullAt;
const hullRow = memo(z => hullAt.map(f => f(z)));

// The angle runs from the crown over the chine to the keel.
function hull(a, z) {
  const [w, mid, rise, dome, bell, keel, vee] = hullRow(z);
  if (a <= PI / 2) {
    const x = w * Math.sin(a), t = x / bell;
    return [x, mid + rise * Math.cos(a) + (t < 1 ? dome * (1 - t * t) ** 3 : 0), z];
  }
  const t = 2 * a / PI - 1;
  return [w * lerp(Math.sin(a), 1 - t, vee), mid - keel * lerp(-Math.cos(a), t, vee), z];
}
function gradient(surface, sign = 1) {
  const e = 1e-3, a = new V(), b = new V(), c = new V();
  return (u, v) => {
    a.set(...surface(u + e, v)).sub(c.set(...surface(u - e, v)));
    b.set(...surface(u, v + e)).sub(c.set(...surface(u, v - e)));
    return b.cross(a).normalize().multiplyScalar(sign).toArray();
  };
}
const hullNormal = gradient(hull);
const skinAt = (y, z) => hull(hullAngle(y, z), z)[0];
function hullAngle(y, z) {
  let a = .3, b = 2.7;
  for (let i = 0; i < 20; i++) {
    const mid = (a + b) / 2;
    if (hull(mid, z)[1] > y) a = mid;
    else b = mid;
  }
  return a;
}

// Span station: x, height, leading edge, trailing edge, half-thickness.
const upperWing = [
  [1.3, 1.79, 8.98, 12.14, .135], [1.72, 1.852, 9.16, 12.12, .124], [2.24, 1.905, 9.39, 12.08, .11],
  [2.82, 1.945, 9.63, 12.04, .094], [3.4, 1.995, 9.86, 11.99, .078], [3.94, 2.08, 10.1, 11.93, .062],
  [4.4, 2.22, 10.37, 11.83, .046], [4.74, 2.42, 10.68, 11.7, .031], [4.93, 2.64, 11.02, 11.56, .018],
  [4.985, 2.83, 11.36, 11.44, .004],
];
const lowerWing = upperWing.map(([x, y, a, b, h], i) =>
  [1.24 + (x - 1.3) * .9, y - .43 - .018 * i, a + (b - a) * .22, b - .1 * (b - a), h * .84]);

function foil(rows) {
  const at = rows[0].map((_, k) => spline(range(0, 1, rows.length - 1), rows.map(row => row[k])));
  const row = memo(s => at.map(f => f(s)));
  const wing = (phi, s) => {
    const [x, y, lead, trail, h] = row(s);
    const c = (1 - Math.cos(phi)) / 2, root = Math.abs(Math.sin(phi / 2));
    const half = 10 * (.2969 * root - .126 * c - .3516 * c * c + .2843 * c ** 3 - .1036 * c ** 4);
    return [x, y + (trail - lead) * .1 * c * (1 - c) + Math.sign(Math.sin(phi)) * h * half, lead + (trail - lead) * c];
  };
  wing.rows = rows;
  return wing;
}

// Join a wing to the hull with a cubic fillet that leaves the skin along its
// tangent plane. The leading edge reaches forward to become the chine line.
function fairing(wing, seat, fore, aft, gap) {
  const lead = wing(0, 0)[2], trail = wing(PI, 0)[2], cache = new Map();
  function ends(phi) {
    const key = Math.round(phi * 1e6);
    if (cache.has(key)) return cache.get(key);
    const c = (1 - Math.cos(phi)) / 2;
    const w = new V(...wing(phi, 0)), over = wing(-phi, 0)[1];
    const mid = (w.y + over) / 2;
    const z = lerp(lead - fore, trail + aft, c);
    const line = lerp(chine(z) + seat, mid, smoothstep(z, lead - .1, lead + 1.1));
    const skin = (y, at) => new V(...hull(hullAngle(y, at), at));
    const a = hullAngle(line + (w.y - mid) * 1.25 + gap * Math.sin(phi), z);
    const b = new V(...hull(a, z)), n = new V(...hullNormal(a, z));
    const inner = skin(line, lerp(lead + .4, trail - .4, c)).sub(b);
    const reach = w.distanceTo(b) * 1.15;
    inner.addScaledVector(n, -inner.dot(n)).normalize().multiplyScalar(reach);
    const out = new V(...wing(phi, .004)).sub(w).normalize().multiplyScalar(reach);
    const pair = [b, inner, w, out];
    cache.set(key, pair);
    return pair;
  }
  function skin(phi, t) {
    const [b, tb, w, tw] = ends(phi);
    const t2 = t * t, t3 = t2 * t;
    return b.clone().multiplyScalar(2 * t3 - 3 * t2 + 1).addScaledVector(tb, t3 - 2 * t2 + t)
      .addScaledVector(w, 3 * t2 - 2 * t3).addScaledVector(tw, t3 - t2).toArray();
  }
  // Where the upper edge of the fillet lies on the hull at a given station.
  skin.edge = z => {
    const c = (z - lead + fore) / (trail + aft - lead + fore), phi = Math.acos(1 - 2 * clamp(c, 0, 1));
    if (c <= 0 || c >= 1) return PI / 2;
    return hullAngle(ends(phi)[0].y, z);
  };
  return skin;
}

const planform = [upperWing, lowerWing].map(rows => {
  const [lead, trail, rise] = [2, 3, 1].map(k => column(rows, k));
  return { lead, trail, rise, root: rows[0][0], tip: rows[rows.length - 1][0] };
});
// Share of the overhead light that the craft itself keeps from a point.
function canopyShade(x, y, z, soft = .12) {
  const ax = Math.abs(x);
  let open = 1;
  if (z > 6.6 && z < 13.3 && y < chine(z) - .06) {
    open *= smoothstep(ax, girth(z) - soft, girth(z) + soft * 1.6);
  }
  for (const { lead, trail, rise, root, tip } of planform) {
    if (ax > tip + soft || y > rise(ax) - .07) continue;
    const inside = smoothstep(z, lead(ax) - soft, lead(ax) + soft) * (1 - smoothstep(z, trail(ax) - soft, trail(ax) + soft));
    open *= 1 - inside * smoothstep(ax, root - .9, root - .5) * (1 - smoothstep(ax, tip - soft, tip + soft));
  }
  return open;
}

// Rounded slot section, used for the ion pods and the pump columns.
function slotSection(u, straight, r) {
  const L = Math.max(straight, 0);
  if (u < 1) return [L * u, r];
  if (u < 3) { const a = PI / 2 * (2 - u); return [L + r * Math.cos(a), r * Math.sin(a)]; }
  if (u < 5) return [L * (4 - u), -r];
  if (u < 7) { const a = PI / 2 * (u - 6); return [-L - r * Math.cos(a), r * Math.sin(a)]; }
  return [L * (u - 8), r];
}
const slotSteps = [0, ...range(1, 3, 6), 4, ...range(5, 7, 6), 8];

function craft(kit, veil, art) {
  kit.bake = (p, n) => {
    const open = canopyShade(p.x, p.y, p.z);
    return [(.5 + .5 * smoothstep(n.y, -1, .35)) * (.62 + .38 * open), open];
  };
  const spine = column([[6.63, .006], [7.05, .034], [7.55, .046], [8.05, .05], [9.05, .052], [9.75, .085],
    [10.3, .15], [11.1, .195], [11.9, .165], [12.6, .1], [13.28, .008]], 1);
  const upper = foil(upperWing), shoulder = fairing(upper, 0, .4, .24, .15);
  const paint = column([[6.63, .55], [7.05, .72], [7.55, .92], [8.05, 1.06], [8.55, 1.08], [9.05, 1.04],
    [9.6, .98], [10.3, .87], [11.1, .8], [11.9, .8], [12.6, .84], [13.28, .9]], 1);
  const line = (z, metres) => metres / Math.max(girth(z), .05);
  const ridge = z => Math.asin(Math.min(.9, spine(z) / girth(z)));
  const glassFrom = 7.74, glassTo = 9.78;
  // Falcon eyes: a pointed inner corner that opens toward the shoulder.
  const pane = z => {
    const u = clamp((z - glassFrom) / (glassTo - glassFrom), 0, 1);
    const outer = Math.asin(Math.min(.95, .8 * hullAt[4](z) / girth(z)));
    const from = ridge(z) + line(z, .016);
    return from + Math.max(0, outer - from) * Math.pow(4 * u * (1 - u), lerp(1.05, .42, Math.min(1, u * 1.5)));
  };
  const zs = [...range(0, 1, 9).map(t => 6.63 + (glassFrom - 6.63) * t ** 1.35),
    ...range(0, 1, 15).map(t => lerp(glassFrom, glassTo, (1 - Math.cos(PI * t)) / 2)).slice(1),
    ...range(glassTo, 13.28, 12).slice(1)];
  // The navy hood draws in ahead of the wing and follows its fillet aft.
  const edges = zs.map(z => Math.min(paint(z), shoulder.edge(z) - line(z, .045)));
  const soft = edges.map((v, i) => (edges[Math.max(0, i - 1)] + 2 * v + edges[Math.min(edges.length - 1, i + 1)]) / 4);
  const mask = z => {
    const i = Math.max(1, zs.findIndex(v => v >= z));
    return lerp(soft[i - 1], soft[i], (z - zs[i - 1]) / (zs[i] - zs[i - 1]));
  };
  const eyes = zs.filter(z => z >= glassFrom && z <= glassTo);
  function strip(on, name, lo, hi, n, at = zs, options = {}) {
    const mix = (u, z) => lerp(lo(z), hi(z), u);
    on.patch(name, (u, z) => hull(mix(u, z), z), n, at, { normal: (u, z) => hullNormal(mix(u, z), z),
      uv: (u, z, [x, y]) => [x + y, z], ...options });
  }

  kit.both(side => {
    veil.frame.makeScale(side, 1, 1);
    const lip = z => ridge(z) + line(z, .016);
    const sill = z => z > glassFrom && z < glassTo ? pane(z) + line(z, .022) * Math.min(1, (pane(z) - lip(z)) * 12) : lip(z);
    strip(kit, 'ivory', () => 0, ridge, 3);
    strip(kit, 'gold', ridge, lip, 1);
    strip(kit, 'gold', pane, sill, 1, eyes, { lift: .003 });
    strip(kit, 'navy', sill, mask, 5);
    strip(kit, 'gold', mask, z => mask(z) + line(z, .015), 1);
    strip(kit, 'ivory', z => mask(z) + line(z, .015), z => PI / 2 - line(z, .011), 3);
    strip(kit, 'gold', z => PI / 2 - line(z, .011), z => PI / 2 + line(z, .011), 1);
    // A low quarter light on the boarding side opens the skin beside the footwell.
    const low = range(0, 1, 9), from = z => PI / 2 + line(z, .011);
    const belly = (u, z) => lerp(from(z), PI, u);
    if (side > 0) strip(kit, 'ivory', from, () => PI, low.length - 1);
    else footwell(kit, veil, belly, zs, low);

    for (const [z, a, b] of [[7.38, 1.02, 3.1], [9.9, .98, 1.5], [9.94, 1.66, 3.1], [11.35, .84, 1.4], [12.2, .86, 3.1]]) {
      kit.patch('seam', hull, range(a, b, 9), [z, z + .005], { normal: hullNormal, lift: .0012, fine: 5 });
    }
    // Service panels with quarter-turn fasteners.
    for (const [z0, z1, a0, a1] of [[10.35, 11.0, 1.9, 2.35], [7.55, 7.86, 1.86, 2.4]]) {
      for (const a of [a0, a1]) kit.patch('seam', hull, [a, a + line(z0, .005)], range(z0, z1, 6), { normal: hullNormal, lift: .0012, fine: 5 });
      for (const z of [z0, z1]) kit.patch('seam', hull, range(a0, a1, 5), [z, z + .005], { normal: hullNormal, lift: .0012, fine: 5 });
      for (const a of [a0 + .06, a1 - .06]) for (const z of [z0 + .04, z1 - .035]) {
        kit.bolt('bare', hull(a, z), .012, .004, hullNormal(a, z));
      }
    }

    // Glazing over an occupied-looking, empty cabin.
    strip(veil, 'glass', lip, pane, 7, eyes, { lamp: .56 });
    const inside = (u, z) => { const p = hull(u, z), n = hullNormal(u, z); return p.map((v, i) => v - .028 * n[i]); };
    kit.patch('cabin', (u, z) => inside(u * lip(z), z), 2, eyes, { flip: true, shade: .5 });
    kit.patch('cabin', (u, z) => inside(lerp(pane(z), 1.5, u), z), 3, eyes, { flip: true, shade: (u, z) => .25 + .75 * Math.exp(-6 * (z - 8.42) ** 2) });
  });
  veil.frame.identity();
  cabin(kit);

  for (const [k, rows] of [upperWing, lowerWing].entries()) {
    const wing = k ? foil(rows) : upper, normal = gradient(wing, -1);
    const root = k ? fairing(wing, -.3, .2, .16, .085) : shoulder;
    const spans = range(0, 1, 16).map(t => 1 - (1 - t) ** 1.25);
    const vane = s => lerp(2.62, k ? 2.1 : 1.86, smoothstep(s, .03, .4));
    const bands = [
      ['gold', () => -.15, () => .15, 2], ['ivory', () => .15, vane, 6],
      ['gold', vane, s => vane(s) + .035, 1], ['navy', s => vane(s) + .035, () => 2.86, 3],
      ['gold', () => 2.86, () => 3.26, 2], ['ivory', () => 3.26, () => 2 * PI - .15, 6],
    ];
    const seats = bands.map(([, lo, hi, n]) => range(lo(0), hi(0), n));
    kit.both(() => {
      for (const [name, lo, hi, n] of bands) {
        const mix = (u, s) => lerp(lo(s), hi(s), u);
        kit.patch(name, (u, s) => wing(mix(u, s), s), n, spans, { flip: true, normal: (u, s) => normal(mix(u, s), s),
          uv: (u, s, [x, , z]) => [x, z] });
      }
      // The gilt edge narrows to a point where it meets the hull.
      for (const [name, us] of [['gold', seats[0]], ['ivory', [...seats[1], ...seats[2].slice(1), ...seats[3].slice(1)]], ['gold', seats[4]], ['ivory', seats[5]]]) {
        const last = us.length - 1;
        const edges = [us[0], us[last]].map(phi => [phi, lerp(phi < 1 ? 0 : phi > 4 ? 2 * PI : PI, phi, .06)]);
        kit.patch(name, (u, t) => {
          const w = 1 - smoothstep(t, 0, .8);
          const lo = lerp(edges[0][0], edges[0][1], w), hi = lerp(edges[1][0], edges[1][1], w);
          return root(lerp(lo, hi, (u - us[0]) / (us[last] - us[0])), t);
        }, us, 4, { flip: true, uv: (u, t, [x, y, z]) => [x + y, z] });
      }
      // Hinge and rib lines give both faces of the wing a scale.
      const cut = (us, ss) => kit.patch('seam', wing, us, ss, { flip: true, normal, lift: .0013, fine: 5 });
      for (const s of [.2, .44, .66]) {
        const w = .0009;
        cut(range(.2, 2.55 - .5 * s, 6), [s, s + w]);
        cut(range(3.3, 2 * PI - .2, 7), [s, s + w]);
      }
      cut([2 * PI - 2.12, 2 * PI - 2.112], range(.03, .8, 9));
      const [x, y, a, b] = rows[rows.length - 1];
      kit.lathe('beacon', [[0, -.05], [.012, -.03], [.016, 0], [.012, .03], [0, .05]], 10, { at: [x, y, (a + b) / 2], axis: [0, 0, 1] });
    });
  }

  // Ion pods. The profile runs out of the intake throat, over the lip and back
  // into the nozzle: z, half-width, half-height.
  const pod = [[9.98, .6, .078], [9.72, .632, .096], [9.55, .668, .124], [9.5, .69, .142], [9.53, .712, .156],
    [9.72, .73, .168], [10.4, .735, .172], [11.2, .7, .15], [11.85, .64, .112], [12.0, .622, .098], [11.98, .6, .084], [11.8, .57, .066]];
  const podAt = [0, 1, 2].map(k => spline(range(0, 1, pod.length - 1), pod.map(row => row[k])));
  const shell = (u, t) => {
    const [z, w, h] = podAt.map(f => f(t));
    const [x, y] = slotSection(u, w - h, h);
    return [2.08 + x, 1.27 + y, z];
  };
  const stop = i => i / (pod.length - 1);
  kit.both(() => {
    kit.patch('throat', shell, slotSteps, range(0, stop(2), 5), { shade: (u, t) => lerp(1, .05, clamp(t / stop(2), 0, 1) ** .6) });
    kit.patch('gold', shell, slotSteps, range(stop(2), stop(4.3), 5));
    kit.patch('ivory', shell, slotSteps, range(stop(4.3), stop(8), 8), { uv: (u, t, [x, y, z]) => [x + y, z] });
    kit.patch('gold', shell, slotSteps, range(stop(8), stop(10), 4));
    kit.patch('throat', shell, slotSteps, range(stop(10), 1, 2), { shade: (u, t) => clamp((t - stop(10)) / stop(1), .05, 1) });
    for (const [z, w, h, dir] of [[9.93, .52, .062, -1], [11.84, .5, .05, 1]]) {
      kit.block('void', 2.08, 1.27, z - dir * .02, 1.2, h * 2.5, .02);
      for (let i = -6; i <= 6; i++) kit.patch('ion', (u, v) => [2.08 + (i + dir * (.4 - .8 * u)) * w / 6.4, 1.27 + h * 1.35 * (v - .5), z + dir * .003], 1, 1, { lamp: 0 });
    }
    for (let i = -3; i <= 3; i++) kit.block('steel', 2.08 + i * .165, 1.27, 9.73, .01, .2, .22, 0, { shade: .8 });
    for (let i = 0; i < 6; i++) kit.block('void', 2.819, 1.27, 10.3 + i * .12, .012, .13, .05, 0, { spin: [.35, 0, 0] });
    kit.patch('seam', (u, z) => { const [x, y] = slotSection(u, .56, .1735); return [2.08 + x, 1.27 + y, z]; }, slotSteps, [10.86, 10.865], { fine: 5 });
  });

  gear(kit, 0, 8.12, 1.2, .2);
  gear(kit, -1.95, 10.55, 1.12, .255);
  gear(kit, 1.95, 10.55, 1.12, .255);
  boarding(kit);
  stencils(veil, art);
  kit.bake = null;
}

// The seat is softly lit and nobody has moved it.
function cabin(kit) {
  const glow = (y, z) => clamp(.25 + .9 * Math.exp(-5 * (z - 8.62) ** 2 - 2.5 * (y - 1.95) ** 2), 0, 1);
  kit.patch('cabin', (u, z) => [u * (skinAt(1.55, z) - .03), 1.55, z], range(-1, 1, 2), range(7.95, 9.76, 8), { shade: .35 });
  kit.patch('cabin', (u, z) => { const p = hull(u, 9.76); return [p[0] * .96, lerp(1.55, p[1] - .03, z), 9.74]; }, range(-1.2, 1.2, 12), 2, { shade: .4 });
  kit.plate('cabin', [[-.6, 1.55], [.6, 1.55], [.46, 1.84], [0, 1.9], [-.46, 1.84]], .05, .012, { at: [0, 0, 8.36], shade: .8 });
  kit.hose('gold', [[-.48, 1.83, 8.385], [-.25, 1.885, 8.4], [0, 1.905, 8.405], [.25, 1.885, 8.4], [.48, 1.83, 8.385]], .008, { steps: 12, sides: 5 });
  for (const [x, y, r] of [[-.3, 1.73, .06], [-.13, 1.77, .07], [.05, 1.775, .075], [.24, 1.75, .065]]) {
    kit.lathe('gold', [[r - .01, 0], [r, .006], [r - .004, .016]], 18, { at: [x, y, 8.386], axis: [0, 0, 1] });
    kit.lathe('dial', [[r - .012, .004], [0, .004]], 14, { at: [x, y, 8.386], axis: [0, 0, 1], shade: .55 });
  }
  // Yoke, seat, headrest and harness.
  kit.rod('steel', [0, 1.6, 8.42], [0, 1.78, 8.56], .018);
  kit.hose('ivory', [[-.15, 1.86, 8.56], [-.15, 1.78, 8.57], [-.05, 1.765, 8.575], [.05, 1.765, 8.575], [.15, 1.78, 8.57], [.15, 1.86, 8.56]], .015, { steps: 14 });
  const seat = (t, across) => {
    const path = [[8.74, 1.745], [8.8, 1.77], [9.0, 1.745], [9.12, 1.76], [9.18, 1.86], [9.23, 2.02], [9.28, 2.16], [9.29, 2.2]];
    const at = t * (path.length - 1), i = Math.min(path.length - 2, Math.floor(at)), f = at - i;
    return [across, lerp(path[i][1], path[i + 1][1], f), lerp(path[i][0], path[i + 1][0], f)];
  };
  kit.patch('leather', (x, t) => { const [, y, z] = seat(t, x); const wing = Math.abs(x) ** 3 * 6; return [x, y + wing * .5, z - wing * 1.2 * t]; },
    range(-.23, .23, 8), 14, { shade: (x, t, [, y, z]) => glow(y, z) * (1 - .35 * Math.cos(x * 60) ** 8) });
  kit.block('leather', 0, 1.69, 8.96, .44, .1, .42, .03, { shade: .45 });
  kit.block('dark', 0, 1.99, 9.31, .44, .44, .05, .02, { spin: [.24, 0, 0], shade: .4 });
  kit.block('ivory', 0, 2.255, 9.27, .25, .13, .075, .03, { spin: [.16, 0, 0], shade: .8 });
  for (const x of [-.09, .09]) {
    kit.patch('cream', (u, t) => { const [, y, z] = seat(lerp(.5, 1, t), 0); return [x + (u - .5) * .045 + x * .12 * Math.sin(3 * t), y + .004, z - .014]; }, 1, 8, { shade: .85 });
    kit.block('gold', x * 1.1, 1.9, 9.165, .055, .035, .012, .004, { spin: [.3, 0, 0] });
  }
}

// Under the seat, on the boarding side: one spare left boot.
function footwell(kit, veil, belly, zs, low) {
  const zc = 8.44, half = .145, from = z => PI / 2 + .011 / girth(z);
  const hole = [1, 4], cut = [zc - half, zc + half];
  const rows = [...zs.filter(z => cut.every(c => Math.abs(z - c) > .02)), ...cut].sort((a, b) => a - b);
  const normal = (u, z) => hullNormal(belly(u, z), z), skin = (u, z) => hull(belly(u, z), z);
  const uv = (u, z, [x, y]) => [x + y, z];
  kit.patch('ivory', skin, low.slice(0, hole[0] + 1), rows, { normal, uv });
  kit.patch('ivory', skin, low.slice(hole[1]), rows, { normal, uv });
  kit.patch('ivory', skin, low.slice(hole[0], hole[1] + 1), rows.filter(z => z <= cut[0]), { normal, uv });
  kit.patch('ivory', skin, low.slice(hole[0], hole[1] + 1), rows.filter(z => z >= cut[1]), { normal, uv });
  const mid = (low[hole[0]] + low[hole[1]]) / 2, tall = (low[hole[1]] - low[hole[0]]) / 2;
  const oval = (t, r) => {
    const c = Math.cos(t), s = Math.sin(t), k = (Math.abs(c) ** 9 + Math.abs(s) ** 9) ** (-1 / 9);
    return [mid + tall * r * k * s, zc + half * r * k * c];
  };
  const turn = range(0, 2 * PI, 32);
  const rim = [[.84, -.02], [.86, .008], [.93, .014], [1.02, .012], [1.1, .001]];
  kit.patch('gold', (t, k) => {
    const i = Math.min(3, Math.floor(k * 4)), f = k * 4 - i;
    const [u, z] = oval(t, lerp(rim[i][0], rim[i + 1][0], f)), n = normal(u, z);
    return skin(u, z).map((v, j) => v + n[j] * lerp(rim[i][1], rim[i + 1][1], f));
  }, turn, 4, { flip: false });
  veil.patch('glass', (t, r) => skin(...oval(t, Math.max(.001, r * .86))), turn, 2, { lamp: .12, normal: (t, r) => normal(...oval(t, Math.max(.001, r * .86))) });

  // The compartment is built on the mirrored half, so x stays positive here.
  const [x0, y0, y1, z0, z1] = [.1, 1.235, 1.5, zc - .22, zc + .24];
  const out = (u, y, z) => lerp(x0, skinAt(y, z) - .012, u);
  const warm = (x, y, z) => clamp(1.2 - 1.7 * Math.hypot(x - .42, y - 1.46, z - zc), .08, 1);
  const wall = (surface, options) => kit.patch('cabin', surface, 4, 4, { shade: (u, v, p) => warm(...p), lamp: 0, ...options });
  wall((u, v) => [x0, lerp(y0, y1, u), lerp(z0, z1, v)], { flip: true });
  wall((u, v) => { const z = lerp(z0, z1, v); return [out(u, y0, z), y0, z]; });
  wall((u, v) => { const y = lerp(y0, y1, v); return [out(u, y, z0), y, z0]; }, { flip: true });
  wall((u, v) => { const y = lerp(y0, y1, v); return [out(u, y, z1), y, z1]; });
  kit.block('cabin', .27, y1 - .03, zc, .3, .06, .4, .012, { lamp: 0 });
  kit.block('dial', .46, y1 - .018, zc, .05, .01, .12, .003, { lamp: 0, shade: .6 });
  boot(kit, .4, y0 + .004, zc + .02);
}

function boot(kit, x, y, z) {
  // Heel to toe and up the shaft: centre z, centre y, half-width, half-length, lean.
  const ring = [[0, .012, .036, .098], [0, .03, .038, .1], [.004, .052, .037, .094], [.018, .074, .035, .076],
    [.034, .098, .033, .056], [.042, .125, .034, .05], [.044, .16, .037, .052], [.044, .186, .039, .054]];
  const [cz, cy, w, l] = [0, 1, 2, 3].map(k => spline(range(0, 1, 7), ring.map(row => row[k])));
  kit.patch('boot', (a, t) => {
    const front = Math.max(0, -Math.cos(a)) * (1 - t);
    return [x + w(t) * Math.sin(a) * (1 - .12 * front), y + cy(t) - .008 * front, z + cz(t) + l(t) * Math.cos(a)];
  }, range(0, 2 * PI, 16), range(0, 1, 9), { flip: true, lamp: 0, shade: (a, t) => .55 + .45 * t });
  kit.block('rubber', x, y + .007, z - .004, .074, .014, .198, .005, { lamp: 0 });
  kit.block('rubber', x, y + .018, z + .066, .066, .024, .06, .004, { lamp: 0 });
  const strap = (a, t) => [x + .039 * Math.sin(a), y + .106 + .016 * (t - .5) + .012 * Math.cos(a), z + .036 + .058 * Math.cos(a)];
  kit.patch('leather', strap, range(0, 2 * PI, 14), 1, { flip: true, lamp: 0 });
  kit.lathe('gold', [[.008, 0], [.014, .003], [.016, .007], [.012, .009]], 12, { at: [x + .041, y + .107, z + .03], axis: [1, 0, 0], lamp: 0 });
}

function gear(kit, x, z, top, r) {
  const nose = !x, w = nose ? .1 : .14, gapAt = nose ? .1 : .145, steer = kit.frame.clone();
  kit.frame.multiply(new THREE.Matrix4().makeTranslation(x, 0, z));
  const tyre = [[r * .56, -.5], [r * .84, -.55], [r * .97, -.38], [r, -.09], [r * .97, 0],
    [r, .09], [r * .97, .38], [r * .84, .55], [r * .56, .5]].map(([a, b]) => [a, b * w]);
  for (const s of [-1, 1]) {
    const at = [s * gapAt, r, 0];
    kit.lathe('rubber', tyre, 16, { at, axis: [1, 0, 0] });
    kit.lathe('silver', [[r * .57, .44 * w], [r * .5, .4 * w], [r * .42, .12 * w], [r * .2, .2 * w], [r * .17, .5 * w], [0, .52 * w]], 14, { at, axis: [s, 0, 0] });
    kit.lathe('gold', [[r * .6, .43 * w], [r * .57, .5 * w]], 16, { at, axis: [s, 0, 0] });
    for (let i = 0; i < 6; i++) {
      const a = i * PI / 3;
      kit.lathe('void', [[r * .06, 0], [0, 0]], 6, { at: [at[0] + s * w * .22, r + r * .33 * Math.cos(a), r * .33 * Math.sin(a)], axis: [s, 0, 0] });
    }
    if (!nose) for (const t of [-1, 1]) {
      kit.plate('gold', [[r * .5, 0], [r * 1.42, 0], [r * 1.42, .05], [r * .86, .14]].map(([a, b]) => [t * a, b]), .13, .008, { plane: 'zy', at });
    }
  }
  const leg = nose ? .75 : 1;
  kit.drum('steel', [0, r, 0], .042 * leg, gapAt * 2 - w, { axis: [1, 0, 0] });
  // Oleo: a bright piston sliding into the painted outer cylinder.
  const collar = r + (top - r) * .43;
  kit.lathe('steel', [[0, -.075], [.05, -.07], [.066, -.02], [.066, .03], [.046, .06]].map(([a, b]) => [a * leg, b]), 16, { at: [0, r, 0] });
  kit.rod('silver', [0, r + .05, 0], [0, collar + .02, 0], .043 * leg, 18);
  kit.lathe('gold', [[.046, 0], [.074, .004], [.078, .02], [.078, .042], [.07, .05]].map(([a, b]) => [a * leg, b]), 16, { at: [0, collar, 0] });
  kit.lathe('ivory', [[.068, 0], [.07, .01], [.07, .19], [.082, .22], [.082, top - collar]].map(([a, b]) => [a * leg, b]), 16, { at: [0, collar + .05, 0] });
  // Torque links share the load across the sliding joint.
  const fold = (r + collar) / 2 + .02, out = nose ? -.17 : .19, dir = Math.sign(out);
  for (const [a, b] of [[r + .03, fold - .012], [collar + .03, fold + .012]]) {
    const n = Math.hypot(out, b - a), up = [(a - b) / n * .022, out / n * .022];
    kit.plate('steel', [[dir * .05 + up[0] * dir, a + up[1] * dir], [out, b + up[1] * .7 * dir], [out, b - up[1] * .7 * dir], [dir * .05 - up[0] * dir, a - up[1] * dir]], .045, .005, { plane: 'zy' });
  }
  kit.drum('gold', [0, fold, out], .017, .075, { axis: [1, 0, 0], sides: 10 });
  const brace = nose ? .5 : .62;
  kit.rod('silver', [0, collar + .13, .06], [0, collar + .13 + (top - collar) * .4, brace * .62], .02 * leg);
  kit.rod('steel', [0, collar + .13 + (top - collar) * .36, brace * .56], [0, top + .08, brace], .03 * leg);
  kit.drum('gold', [0, collar + .12, .072], .024, .1, { axis: [1, 0, 0], sides: 10 });
  kit.hose('rubber', [[.05 * leg, r + .03, .03], [.1 * leg, r + .14, .07], [.105 * leg, collar, .055], [.09 * leg, collar + .2, .02], [.05, top, .02]], .008, { steps: 14, sides: 5 });
  // The leg folds into a lined well with doors hinged down on either side.
  const wide = nose ? .13 : .2, long = nose ? .36 : .42, sag = nose ? .02 : .005;
  kit.block('void', 0, top - .035 + sag, .1, wide * 2, .07, long * 2, .004);
  for (let i = -2; i <= 2; i++) kit.block('bronze', 0, top - .068 + sag, .1 + i * long * .38, wide * 1.9, .012, .016, .002, { shade: .6 });
  for (const s of [-1, 1]) {
    const door = [[.1 - long, top + .01], [.1 + long, top + .01], [.1 + long * .82, top - .17], [.1 - long * .78, top - .17]];
    kit.plate('ivory', door, .014, .004, { plane: 'zy', at: [s * (wide + .02), 0, 0], spin: null });
    kit.plate('navy', door.map(([a, b]) => [lerp(.1, a, .86), lerp(top - .075, b, .78)]), .006, 0, { plane: 'zy', at: [s * (wide + .011), 0, 0] });
    for (const t of [-.6, .6]) kit.drum('gold', [s * (wide + .02), top + .004, .1 + t * long], .012, .07, { axis: [0, 0, 1], sides: 8 });
  }
  if (nose) {
    kit.block('steel', 0, collar + .16, -.075, .13, .05, .05, .01);
    for (const s of [-1, 1]) {
      kit.lathe('gold', [[.02, 0], [.036, .01], [.04, .05], [.033, .052]], 14, { at: [s * .042, collar + .16, -.09], axis: [0, 0, -1] });
      kit.lathe('warm', [[.034, .04], [0, .046]], 12, { at: [s * .042, collar + .16, -.09], axis: [0, 0, -1], shade: .4 });
    }
  }
  kit.frame.copy(steer);
}

// The boarding side is the only part of the finish worn through to metal.
function boarding(kit) {
  const s = -1;
  const place = (a, z, lift = 0) => { const p = hull(a, z), n = hullNormal(a, z); return [s * (p[0] + lift * n[0]), p[1] + lift * n[1], z + lift * n[2]]; };
  const worn = (name, a0, z0, ra, rz, lift, seed) => kit.patch(name, (t, r) => {
    const edge = 1 + .16 * Math.sin(3 * t + seed) + .1 * Math.sin(7 * t + 2 * seed) + .05 * Math.sin(13 * t);
    return place(a0 + ra * r * edge * Math.sin(t), z0 + rz * r * edge * Math.cos(t), lift);
  }, range(0, 2 * PI, 22), 1, { flip: true, normal: (t, r) => {
    const [x, y, z] = hullNormal(a0 + ra * r * Math.sin(t), z0 + rz * r * Math.cos(t));
    return [s * x, y, z];
  } });
  for (const [a, z, ra, rz, seed] of [[1.36, 8.17, .1, .12, 1], [1.44, 8.34, .05, .05, 4], [1.3, 8.03, .035, .05, 2.6]]) {
    worn('primer', a, z, ra, rz, .0014, seed);
    worn('bare', a, z, ra * .72, rz * .8, .0022, seed + .3);
  }
  // A brass grab rail, brightest where a hand has closed on it.
  const grab = [[1.02, 8.1, 0], [1.04, 8.1, .055], [1.06, 8.14, .075], [1.09, 8.32, .075], [1.1, 8.36, .055], [1.1, 8.37, 0]].map(([a, z, l]) => place(a, z, l));
  kit.hose('gold', grab, .013, { steps: 20 });
  kit.hose('polished', [grab[2], grab[2].map((v, i) => (v + grab[3][i]) / 2), grab[3]], .0136, { steps: 6 });
  // A folding ladder hangs from the sill. Each tread is bright at the lip.
  for (const z of [7.94, 8.22]) {
    kit.plate('steel', link(s * .53, 1.29, .03, s * .94, .4, .024, 4), .02, .004, { at: [0, 0, z] });
    kit.bolt('gold', [s * .53, 1.29, z + (z < 8 ? -.01 : .01)], .02, .012, [0, 0, z < 8 ? -1 : 1]);
    kit.block('rubber', s * .945, .385, z, .06, .03, .034, .006);
  }
  for (const y of [.94, .55]) {
    const x = lerp(.53, .94, (1.29 - y) / .89);
    kit.block('dark', s * x, y, 8.08, .15, .026, .26, .006);
    kit.block('polished', s * (x + .073), y + .003, 8.08, .012, .026, .25, 0);
    for (let i = -3; i <= 3; i++) kit.block('bronze', s * (x - .008), y + .0145, 8.08 + i * .036, .11, .006, .01, 0);
    kit.block('bare', s * (x + .012), y + .0148, 8.075, .085, .0045, .12, 0);
  }
}

function stencils(veil, art) {
  const flat = (region, z, a, width, height, side) => {
    const [u0, v0, u1, v1] = art[region];
    const p = (i, j) => {
      const at = z + (i - .5) * width, tilt = a + (.5 - j) * height / Math.max(.4, girth(at));
      return [hull(tilt, at), hullNormal(tilt, at)];
    };
    veil.patch('ink', (i, j) => { const [q, n] = p(i, j); return [side * (q[0] + .002 * n[0]), q[1] + .002 * n[1], q[2]]; }, 6, 3,
      { flip: side < 0, uv: (i, j) => [side > 0 ? lerp(u1, u0, i) : lerp(u0, u1, i), lerp(v0, v1, j)] });
  };
  flat('ground', 7.705, 2.12, .2, .06, -1);
  flat('ground', 7.705, 2.12, .2, .06, 1);
  flat('service', 10.675, 2.12, .34, .11, -1);
  flat('service', 10.675, 2.12, .34, .11, 1);
}

// Outline of a link that wraps two bearings of different radius.
function link(ax, ay, ra, bx, by, rb, n = 7) {
  const heading = Math.atan2(by - ay, bx - ax), lean = Math.acos(clamp((ra - rb) / Math.hypot(bx - ax, by - ay), -1, 1));
  const end = (x, y, r, from, to) => range(from, to, n).map(a => [x + r * Math.cos(a), y + r * Math.sin(a)]);
  return [...end(ax, ay, ra, heading + lean, heading + 2 * PI - lean), ...end(bx, by, rb, heading - lean, heading + lean)];
}
const round = (w, h, r, n = 3) => [[1, 1], [-1, 1], [-1, -1], [1, -1]].flatMap(([sx, sy], q) =>
  range(q * PI / 2, (q + 1) * PI / 2, n).map(a => [sx * (w / 2 - r) + r * Math.cos(a), sy * (h / 2 - r) + r * Math.sin(a)]));

function rover(kit, veil, art) {
  const origin = new THREE.Matrix4().makeTranslation(4.6, 0, 6.5);
  kit.frame.copy(origin);
  veil.frame.copy(origin);
  // Local +z is the tail. Nothing may cross z = -.65, the stop line in front.
  kit.bake = (p, n) => [(.42 + .58 * smoothstep(p.y, .05, .62)) * (.7 + .3 * smoothstep(n.y, -1, .2)), smoothstep(p.y, .1, .8)];

  kit.block('steel', 0, .43, .1, 1.18, .15, .96, .03);
  kit.block('gold', 0, .51, .1, 1.1, .022, .9, .006);
  kit.block('dark', 0, .335, .1, .86, .06, .72, .02);
  for (const z of [-.41, .61]) {
    kit.block('rubber', 0, .43, z, 1.2, .1, .06, .02);
    for (const x of [-.42, .42]) kit.drum('bare', [x, .43, z + Math.sign(z) * .033], .02, .012, { axis: [0, 0, 1], sides: 6 });
  }
  const flank = [[-.35, .53], [-.35, .8], [-.255, 1.12], [-.16, 1.2], [.42, 1.2], [.545, 1.1], [.565, .98], [.565, .53]];
  kit.plate('ivory', flank, .84, .022, { plane: 'zy' });
  kit.plate('navy', [[-.13, 1.19], [-.09, 1.245], [.38, 1.245], [.43, 1.19]], .7, .014, { plane: 'zy' });
  for (const x of [-.352, .352]) kit.hose('gold', [[x, 1.21, -.13], [x, 1.252, -.09], [x, 1.252, .38], [x, 1.21, .425]], .008, { steps: 10 });

  // Slewing ring on the deck: races, bolts and a sealed cap.
  kit.lathe('bronze', [[.262, 0], [.262, .03], [.25, .038]], 32, { at: [0, 1.243, .13] });
  kit.lathe('gold', [[.25, .034], [.238, .05], [.224, .05]], 32, { at: [0, 1.243, .13] });
  kit.lathe('steel', [[.224, .042], [.216, .046], [.216, .1], [.2, .112], [.172, .112]], 32, { at: [0, 1.243, .13] });
  kit.lathe('gold', [[.176, .11], [.168, .122], [.156, .122]], 32, { at: [0, 1.243, .13] });
  kit.lathe('navy', [[.158, .114], [.12, .132], [.06, .14], [0, .14]], 28, { at: [0, 1.243, .13] });
  kit.lathe('gold', [[.055, .136], [.05, .16], [.035, .17], [0, .172]], 16, { at: [0, 1.243, .13] });
  for (let i = 0; i < 12; i++) {
    const a = (i + .5) * PI / 6;
    kit.bolt('bare', [.237 * Math.cos(a), 1.291, .13 + .237 * Math.sin(a)], .0105, .01);
  }

  // Auxiliary supply. An open ring crossed by a bar is the status mark: its
  // outline stays legible when colour does not.
  const slope = .29, face = (x, y, out) => [x, y + out * .28, -.362 + (y - .8) * .3 - out * .96];
  const lean = [slope, 0, 0];
  for (const [y, z] of [[.55, -.351], [1.115, -.258]]) kit.rod('gold', [-.42, y, z], [.42, y, z], .006, 6);
  kit.both(() => {
    kit.rod('gold', [.418, .56, -.349], [.418, 1.11, -.262], .006, 6);
    kit.block('seam', .3, .845, -.3475, .22, .0035, .004, 0, { spin: lean, shade: .8 });
  });
  kit.block('dark', 0, .665, -.36, .56, .24, .05, .018);
  kit.block('gold', 0, .665, -.376, .53, .212, .03, .012);
  kit.block('void', 0, .665, -.386, .504, .186, .026, .008);
  const ring = range(-1.05, 4.2, 22).map(a => [-.09 + .05 * Math.cos(a), .665 + .05 * Math.sin(a), -.403]);
  kit.hose('power', ring, .0085, { steps: 20, sides: 5 });
  kit.rod('power', [-.09, .667, -.403], [-.09, .737, -.403], .0085, 8);
  for (let i = 0; i < 5; i++) {
    const h = .032 + .021 * i;
    kit.block('power', -.004 + i * .034, .607 + h / 2, -.402, .022, h, .012, 0);
  }
  for (const y of [.585, .745]) kit.hose('polished', [[-.25, y, -.37], [-.245, y, -.44], [-.2, y, -.455], [.2, y, -.455], [.245, y, -.44], [.25, y, -.37]], .0095, { steps: 14, sides: 5 });
  for (const x of [-.055, .235]) kit.rod('polished', [x, .585, -.455], [x, .745, -.455], .007);

  // Lamps sit in deep housings behind their guards.
  for (let i = 0; i < 5; i++) kit.block('steel', 0, .868 + i * .031, -.346 + i * .0094, .225, .008, .028, 0, { spin: [-.5, 0, 0] });
  kit.plate('gold', round(.262, .172, .02), .02, .005, { at: face(0, .93, .002), spin: lean });
  kit.plate('void', round(.238, .148, .014), .02, 0, { at: face(0, .93, .004), spin: lean });
  kit.both(() => {
    const at = face(.25, .965, .02);
    kit.plate('gold', round(.21, .175, .04), .05, .008, { at, spin: lean });
    kit.plate('dark', round(.17, .135, .028), .012, 0, { at: face(.25, .965, .046), spin: lean });
    kit.plate('warm', round(.145, .11, .022), .008, 0, { at: face(.25, .965, .05), spin: lean, shade: .8 });
    for (const k of [-.036, .036]) {
      kit.rod('bronze', face(.25 + k, .89, .066), face(.25 + k, 1.045, .066), .0055, 6);
    }
    kit.rod('bronze', face(.165, .968, .068), face(.335, .968, .068), .0055, 6);
  });

  kit.both(() => {
    // Shoulder housing with a mesh access panel.
    kit.plate('ivory', [[-.13, .53], [-.13, 1.02], [-.06, 1.12], [.42, 1.12], [.5, 1.04], [.5, .53]], .17, .02, { plane: 'zy', at: [.47, 0, 0] });
    kit.plate('gold', round(.25, .3, .03), .012, 0, { plane: 'zy', at: [.558, .77, .33] });
    kit.plate('void', round(.222, .272, .022), .01, 0, { plane: 'zy', at: [.562, .77, .33] });
    for (let i = -4; i <= 4; i++) for (const t of [-1, 1]) {
      kit.rod('bronze', [.569, .77 - .128, .33 + i * .024 - t * .02], [.569, .77 + .128, .33 + i * .024 + t * .02], .0032, 4);
    }
    for (const [y, z] of [[.6, -.08], [.6, .46], [.96, .46]]) kit.drum('bare', [.558, y, z], .012, .008, { axis: [1, 0, 0], sides: 6 });

    // Force path: body clevis, ram, crank, wrist bearing, palm and jaws.
    const shoulder = [.6, .97, .1], elbow = [.6, .7, -.27];
    kit.lathe('steel', [[.135, -.06], [.135, 0], [.122, .012], [.11, .012]], 24, { at: [.555, shoulder[1], shoulder[2]], axis: [1, 0, 0] });
    kit.plate('ivory', link(shoulder[2], shoulder[1], .098, elbow[2], elbow[1], .082), .062, .01, { plane: 'zy', at: [.612, 0, 0] });
    for (const [x, y, z, r] of [[.64, ...shoulder.slice(1), .082], [.64, ...elbow.slice(1), .068]]) {
      kit.lathe('gold', [[r, -.01], [r, .012], [r * .88, .02], [r * .78, .02]], 24, { at: [x, y, z], axis: [1, 0, 0] });
      kit.lathe('dark', [[r * .8, .006], [r * .66, .018], [r * .5, .018]], 20, { at: [x, y, z], axis: [1, 0, 0] });
      kit.lathe('silver', [[r * .5, .01], [r * .46, .034], [r * .34, .042], [0, .042]], 14, { at: [x, y, z], axis: [1, 0, 0] });
    }
    const back = [.71, 1.06, .42], crank = [.71, .8, -.29], along = t => back.map((v, i) => lerp(v, crank[i], t));
    const pull = crank.map((v, i) => v - back[i]);
    kit.plate('steel', link(back[2], back[1], .045, .4, .93, .07), .03, .005, { plane: 'zy', at: [.665, 0, 0] });
    kit.block('steel', .61, .95, .41, .13, .1, .12, .012);
    for (const at of [back, crank]) kit.drum('silver', at, .024, .125, { axis: [1, 0, 0], sides: 12 });
    kit.plate('steel', link(crank[2], crank[1], .042, elbow[2], elbow[1], .06), .026, .005, { plane: 'zy', at: [.668, 0, 0] });
    kit.drum('steel', along(.05), .036, .07, { axis: pull, sides: 14 });
    kit.rod('ivory', along(.1), along(.58), .046, 18);
    for (const [t, r] of [[.1, .05], [.33, .05], [.58, .052]]) kit.drum('gold', along(t), r, .024, { axis: pull, sides: 14 });
    kit.hose('rubber', [along(.6), along(.7), along(.79)], .036, { steps: 14, sides: 10, swell: (t, i) => (i % 2 ? .74 : 1.06) * (1 - .22 * t) });
    kit.rod('silver', along(.78), along(.97), .021, 12);
    kit.drum('steel', along(.97), .036, .05, { axis: pull, sides: 12 });

    // Forearm, boot and wrist.
    kit.block('steel', .575, .7, -.335, .11, .12, .13, .014);
    kit.hose('rubber', [[.57, .7, -.36], [.535, .7, -.43], [.47, .7, -.475]], .062, { steps: 10, sides: 10, swell: (t, i) => i % 2 ? .82 : 1.04 });
    kit.block('steel', .425, .7, -.5, .11, .17, .13, .016);
    kit.lathe('gold', [[.052, -.006], [.052, .012], [.044, .02], [.03, .02]], 18, { at: [.425, .7, -.565], axis: [0, 0, -1] });
    kit.lathe('dark', [[.034, .006], [.02, .03], [0, .032]], 12, { at: [.425, .7, -.565], axis: [0, 0, -1] });
    for (const k of [-1, 1]) {
      const jaw = [[.425, .028], [.445, .075], [.43, .13], [.37, .175], [.225, .185], [.145, .155], [.118, .1], [.128, .058], [.17, .058],
        [.187, .098], [.24, .118], [.315, .112], [.35, .07], [.36, .028]].map(([a, b]) => [a, .7 + k * b]);
      kit.plate('silver', jaw, .062, .008, { at: [0, 0, -.55] });
      kit.plate('ivory', [[.405, .1], [.36, .145], [.235, .158], [.225, .14], [.33, .13], [.385, .085]].map(([a, b]) => [a, .7 + k * b]), .066, 0, { at: [0, 0, -.55] });
      kit.block('rubber', .149, .7 + k * .051, -.55, .044, .02, .058, .004);
      for (let i = 0; i < 5; i++) kit.block('rubber', .205 + i * .028, .7 + k * (.104 + .006 * Math.sin(i * .8)), -.55, .017, .018, .058, .003, { spin: [0, 0, k * .7] });
      for (const [a, b, r] of [[.405, .07, .018], [.19, .15, .011]]) kit.drum('bronze', [a, .7 + k * b, -.55], r, .084, { axis: [0, 0, 1], sides: 10 });
      kit.rod('silver', [.452, .7 + k * .03, -.485], [.43, .7 + k * .11, -.515], .011, 8);
    }

    // Both lines leave a threaded port and arrive square to another.
    const lines = [
      [[.33, 1.222, .38], [.33, 1.33, .38], [.47, 1.39, .33], [.66, 1.33, .24], [.7, 1.17, .22], [.71, 1.04, .23]],
      [[.33, 1.222, .24], [.33, 1.32, .23], [.46, 1.36, .12], [.55, 1.24, -.1], [.56, 1.0, -.3], [.505, .87, -.42], [.44, .84, -.47], [.425, .775, -.49]],
    ];
    for (const points of lines) {
      kit.hose('rubber', points, .0165, { steps: 20, sides: 6 });
      for (const [end, next] of [[points[0], points[1]], [points.at(-1), points.at(-2)]]) {
        const axis = next.map((v, i) => v - end[i]), l = Math.hypot(...axis), step = t => end.map((v, i) => v + axis[i] / l * t);
        kit.drum('gold', step(.012), .027, .024, { axis, sides: 6 });
        kit.drum('silver', step(.036), .021, .03, { axis, sides: 8 });
      }
    }
    const grip = [[.4, 1.11, -.02], [.4, 1.2, -.02], [.42, 1.29, 0], [.43, 1.31, .06], [.43, 1.31, .42], [.42, 1.29, .48], [.4, 1.2, .5], [.4, 1.11, .5]];
    kit.hose('gold', grip, .0175, { steps: 18, sides: 6 });
    kit.hose('rubber', [[.43, 1.31, .12], [.43, 1.31, .24], [.43, 1.31, .36]], .0215, { steps: 8, sides: 8 });

    for (const z of [-.22, .44]) {
      kit.lathe('gold', [[.052, 0], [.06, .012], [.06, .03], [.045, .04]], 16, { at: [.5, .32, z] });
      kit.block('steel', .5, .31, z + .02, .135, .022, .12, .008);
      for (const t of [-1, 1]) kit.plate('steel', link(z + .02, .3, .032, z + .05, .158, .036, 3), .014, 0, { plane: 'zy', at: [.5 + t * .062, 0, 0] });
      kit.lathe('rubber', [[.09, -.046], [.138, -.05], [.156, -.022], [.151, -.006], [.151, .006], [.156, .022], [.138, .05], [.09, .046]], 16, { at: [.5, .158, z + .05], axis: [1, 0, 0] });
      for (const t of [-1, 1]) kit.lathe('bronze', [[.093, .038], [.075, .03], [0, .034]], 14, { at: [.5, .158, z + .05], axis: [t, 0, 0] });
      kit.drum('gold', [.5, .158, z + .05], .017, .16, { axis: [1, 0, 0], sides: 10 });
    }
  });
  const [u0, v0, u1, v1] = art.tug;
  kit.block('gold', ...face(0, 1.066, .004), .3, .056, .014, .004, { spin: lean });
  veil.add('ink', new THREE.PlaneGeometry(.29, .046), { matrix: new THREE.Matrix4().makeRotationY(PI), spin: lean, at: face(0, 1.066, .0125) });
  map(veil, u0, v0, u1, v1);
  kit.bake = null;
  kit.frame.identity();
  veil.frame.identity();
}

// Aim the last quad added at its cell in the printed sheet.
export function map(kit, u0, v0, u1, v1) {
  const { uv } = kit.last().attributes;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, lerp(u0, u1, uv.getX(i)), lerp(v0, v1, uv.getY(i)));
}

function pumps(kit, veil, art) {
  const origin = new THREE.Matrix4().makeTranslation(-6, 0, 6.6);
  kit.frame.copy(origin);
  veil.frame.copy(origin);
  kit.bake = (p, n) => [(.4 + .6 * smoothstep(p.y, .1, 1)) * (.72 + .28 * smoothstep(n.y, -1, .3)), 1];
  kit.block('steel', 0, .1, 0, 1.56, .2, 1.36, .02);
  kit.block('gold', 0, .2, 0, 1.5, .014, 1.3, .004);
  kit.block('steel', 0, .204, 0, 1.45, .012, 1.25, 0, { shade: .6 });
  for (let i = -6; i <= 6; i++) kit.block('dark', i * .11, .211, -.5, .07, .008, .28, .002);
  kit.both(() => {
    for (const z of [-.6, .6]) {
      kit.block('steel', .735, 1.2, z, .07, 2.0, .075, .01);
      kit.block('gold', .735, .25, z, .1, .09, .1, .01);
      kit.plate('steel', [[0, 0], [-.17, 0], [0, -.17]], .02, .003, { at: [.71, 2.14, z] });
    }
    for (const y of [.55, 2.18]) kit.block('steel', .735, y, 0, .055, .06, 1.2, .008);
    kit.rod('gold', [.72, 1.02, -.56], [.72, 1.02, .56], .02);
  });
  for (const z of [-.6, .6]) kit.block('steel', 0, 2.18, z, 1.54, .075, .08, .01);
  kit.rod('gold', [-.7, 2.03, .3], [.7, 2.03, .3], .034, 16);

  for (const [i, x] of [-.48, 0, .48].entries()) {
    // Rounded enamel casing with a domed shoulder.
    const wall = [[.21, .2, .17], [.23, .205, .175], [.9, .205, .175], [1.36, .205, .175], [1.45, .19, .16], [1.52, .14, .112], [1.545, .05, .045], [1.55, .001, .001]];
    const at = [0, 1, 2].map(k => spline(range(0, 1, wall.length - 1), wall.map(row => row[k])));
    const casing = (u, t) => {
      const w = Math.max(at[1](t), .001), d = Math.max(at[2](t), .001), [a, b] = slotSection(u, w - .11, .11);
      return [x + a, at[0](t), .02 + b * d / .11];
    };
    kit.patch('navy', casing, slotSteps, [0, 1, 2, 3, 3.5, 4, 4.5, 5, 5.5, 6, 7].map(i => i / 7), { flip: true, uv: (u, t, [a, b, c]) => [a + c, b] });
    for (const y of [.33, 1.3]) kit.patch('gold', (u, t) => {
      const [a, b] = slotSection(u, .098, .114 + .008 * Math.sin(PI * t));
      return [x + a, y + (t - .5) * .024, .02 + b * 1.57];
    }, slotSteps, 3, { flip: true });

    // Gauge: rolled bezel, dished well, printed face, needle and its own glass.
    const head = [x, 1.74, -.3], out = [0, 0, -1];
    kit.rod('bronze', [x, 1.53, .02], [x, 1.74, .02], .036, 14);
    kit.drum('gold', [x, 1.565, .02], .052, .035);
    kit.lathe('bronze', [[0, -.36], [.05, -.36], [.06, -.3], [.09, -.12], [.13, -.06], [.138, 0]], 20, { at: head, axis: out });
    kit.lathe('gold', [[.138, -.005], [.156, .004], [.162, .022], [.156, .042], [.14, .05], [.125, .036]], 36, { at: head, axis: out });
    kit.lathe('dark', [[.126, .042], [.118, -.012]], 28, { at: head, axis: out, shade: .55 });
    veil.lathe('glass', [[.127, .04], [.085, .056], [0, .064]], 24, { at: head, axis: out, lamp: .035 });
    kit.lathe('cream', [[.119, -.012], [0, -.012]], 28, { at: head, axis: out, shade: .8 });
    veil.add('ink', new THREE.CircleGeometry(.117, 32).rotateY(PI), { at: [x, 1.74, -.2895] });
    map(veil, ...art.dial);
    // Two hold pressure. The third has settled on its stop.
    const angle = [.72, -2.2, .35][i], tip = r => [x + r * Math.sin(angle), 1.74 + r * Math.cos(angle), -.312];
    kit.rod('void', tip(-.03), tip(.088), .0032, 5);
    kit.drum('gold', [x, 1.74, -.313], .011, .014, { axis: out, sides: 12 });
    kit.hose('bronze', [[x + .1, 1.7, -.14], [x + .15, 1.62, -.1], [x + .16, 1.5, -.06], [x + .15, 1.4, 0]], .011, { steps: 8, sides: 5 });

    // Sight glass: the level is a height, not a colour.
    const sx = x - .11, level = [.24, .03, .17][i];
    for (const y of [.93, 1.235]) {
      kit.drum('gold', [sx, y, -.185], .027, .04, { sides: 12 });
      kit.rod('gold', [sx, y, -.185], [sx, y, -.13], .014, 8);
    }
    kit.rod('void', [sx, .945, -.176], [sx, 1.22, -.176], .009, 6);
    kit.rod('fuel', [sx, .945, -.187], [sx, .945 + level, -.187], .0115, 8, { shade: .8 });
    veil.rod('glass', [sx, .945, -.187], [sx, 1.22, -.187], .018, 10, { lamp: .14 });

    // Nozzle on its cradle. The paint behind it has been rubbed bright.
    const nx = x + .075;
    kit.patch('primer', (t, r) => [nx + .012 + .085 * r * (1 + .13 * Math.sin(4 * t + i)) * Math.sin(t), 1.06 + .15 * r * (1 + .1 * Math.sin(5 * t + 2 * i)) * Math.cos(t), -.1575], range(0, 2 * PI, 22), 1);
    kit.patch('bare', (t, r) => [nx + .015 + .055 * r * (1 + .16 * Math.sin(3 * t + i)) * Math.sin(t), 1.08 + .1 * r * (1 + .12 * Math.sin(5 * t + i)) * Math.cos(t), -.1585], range(0, 2 * PI, 22), 1);
    kit.block('dark', nx, .955, -.2, .09, .09, .09, .012);
    kit.lathe('gold', [[.03, 0], [.046, .05], [.05, .06], [.043, .062]], 14, { at: [nx, .945, -.21], axis: [0, 1, -.28] });
    kit.hose('silver', [[nx, .95, -.215], [nx, 1.03, -.24], [nx, 1.1, -.262], [nx, 1.15, -.29]], .0185, { steps: 6, sides: 8 });
    kit.hose('steel', [[nx, 1.1, -.262], [nx, 1.155, -.292], [nx, 1.18, -.34], [nx, 1.165, -.4]], .031, { steps: 9, sides: 8, swell: t => 1.05 - .25 * Math.abs(t - .45) });
    kit.hose('gold', [[nx, 1.1, -.29], [nx, 1.075, -.33], [nx, 1.085, -.385], [nx, 1.14, -.405]], .0065, { steps: 9, sides: 4 });
    kit.hose('bronze', [[nx, 1.14, -.315], [nx, 1.115, -.34], [nx, 1.115, -.375]], .0075, { steps: 8, sides: 5 });
    // Braided line with crimped couplings at both ends.
    const slack = [.33, .29, .34][i];
    const line = [[nx, 1.155, -.41], [nx + .01, 1.06, -.46], [nx + .025, .72, -.47], [nx + .02, slack + .03, -.44], [nx - .05, slack - .035, -.4], [nx - .14, slack + .02, -.36], [nx - .185, .47, -.29], [nx - .185, .56, -.2], [nx - .185, .57, -.155]];
    kit.hose('rubber', line, .0195, { steps: 28, sides: 6 });
    for (const [at2, axis] of [[line[0], [0, -1, -.3]], [line[8], [0, 0, -1]]]) {
      kit.drum('gold', at2, .031, .032, { axis, sides: 6 });
      kit.drum('silver', at2.map((v, k) => v + axis[k] * .03), .026, .036, { axis, sides: 9 });
    }
  }

  kit.block('gold', 0, 1.42, -.6, 1.42, .024, .03, .005);
  kit.block('gold', 0, 1.42, -.622, .56, .102, .02, .005);
  veil.add('ink', new THREE.PlaneGeometry(.54, .084), { matrix: new THREE.Matrix4().makeRotationY(PI), at: [0, 1.42, -.6335] });
  map(veil, ...art.fuel);

  // A work tag, tied to the empty pump and never collected.
  const tag = (u, v) => [.03 + (u - .5) * .062, .925 - v * .115 + .006 * Math.sin(6 * u), -.44 + .02 * v * v + .01 * u];
  kit.patch('cream', tag, 3, 5, { lamp: .9 });
  kit.patch('cream', tag, 3, 5, { flip: true });
  kit.hose('bronze', [[.03, .92, -.44], [.045, .99, -.42], [.07, 1.075, -.35]], .0022, { steps: 8, sides: 4 });
  for (let i = 0; i < 4; i++) kit.block('seam', .034, .885 - i * .018, -.4395 + .002 * i, .044 - .012 * (i === 3), .0024, .002, .0005);

  // The open microphone that kept those eleven minutes.
  const m = [.7, 1.62, -.655];
  kit.block('dark', m[0], m[1], m[2] + .012, .1, .17, .03, .01);
  for (let i = -2; i <= 2; i++) kit.block('void', m[0], m[1] + .035 + i * .013, m[2] - .004, .06, .005, .006, .001);
  kit.drum('dial', [m[0], m[1] - .045, m[2] - .004], .0085, .01, { axis: [0, 0, 1], sides: 12 });
  kit.hose('gold', [[m[0], m[1] - .1, m[2] + .02], [m[0], m[1] - .115, m[2] - .01], [m[0], m[1] - .1, m[2] - .02]], .006, { steps: 8 });
  kit.lathe('dark', [[.0, -.05], [.017, -.046], [.02, -.01], [.026, .012], [.032, .03], [.032, .05]], 18, { at: [m[0], m[1] - .16, m[2] + .005], axis: [0, 1, -.15] });
  kit.lathe('silver', [[.032, .046], [.033, .062], [.024, .078], [0, .084]], 18, { at: [m[0], m[1] - .16, m[2] + .005], axis: [0, 1, -.15] });
  kit.hose('rubber', range(0, 1, 84).map(t => {
    const sag = [lerp(m[0], .725, t), lerp(m[1] - .212, .72, t) - .13 * Math.sin(PI * t), lerp(m[2] + .01, -.63, t)];
    const a = t * 2 * PI * 15;
    return [sag[0] + .013 * Math.cos(a), sag[1], sag[2] + .013 * Math.sin(a) - .012];
  }), .0036, { steps: 112, sides: 3 });

  // One hooded strip still burns over the gauges.
  kit.plate('steel', [[-.7, 2.08], [-.6, 2.14], [-.56, 2.14], [-.56, 2.08]], 1.24, .005, { plane: 'zy' });
  kit.block('warm', 0, 2.083, -.625, 1.1, .014, .05, .004, { shade: .55 });
  kit.bake = null;
  kit.frame.identity();
  veil.frame.identity();
}

const ribs = [5.25, 7.0, 8.75, 10.5, 12.25];
// Each frame stands a little inside the one before it. The legs only lean in
// above head height, so the walkable width never changes.
const frame = k => [[7.77, 0], [7.77, 2.3], [7.3 - .34 * k, 3.45 - .05 * k], [6.95 - .62 * k, 4.32 - .16 * k],
  [6.0 - .75 * k, 4.8 - .24 * k], [1.95 - .1 * k, 5.95 - .5 * k], [0, 5.95 - .5 * k]];

function bay(kit, veil, art) {
  kit.block('wall', 0, 3.15, 14.12, 16.2, 6.3, .18, 0, { shade: .2 });
  kit.block('wall', 0, 6.39, 9, 16.2, .18, 10.2, 0, { shade: .28 });
  kit.both(() => {
    kit.block('wall', 8.09, 3.15, 9, .18, 6.3, 10.2, 0, { shade: .3 });
    for (const [k, z] of ribs.entries()) {
      const path = frame(k / (ribs.length - 1));
      const height = (x, y, d) => (.34 + .66 * smoothstep(y, 7.5, 1.2)) * (1 - .35 * smoothstep(d, .1, .5));
      const face = [[.52, -.1, 'web'], [.18, -.1, 'web'], [.18, -.21, 'steel'], [.045, -.21, 'gold'], [.02, -.21, 'gold'], [0, -.19, 'steel'],
        [0, -.06, 'gold'], [0, -.045, 'void'], [0, .045, 'gold'], [0, .06, 'steel'], [0, .19, 'gold'], [.02, .21, 'gold'], [.045, .21, 'steel'], [.18, .21, 'web'], [.18, .1, 'web'], [.52, .1]];
      kit.beam(path, face, { shade: height, at: [0, 0, z], lamp: .02 });
      // Gussets and stiffeners give each knee somewhere to send its load.
      for (const i of [2, 3, 4]) {
        const [x, y] = path[i];
        kit.bolt('bronze', [x + .11, y + .06, z - .21], .045, .02, [0, 0, -1], { shade: .7 });
      }
      kit.block('steel', 7.69, .62, z, .16, 1.24, .5, .03, { shade: .75, lamp: .15 });
      kit.block('gold', 7.608, 1.2, z, .012, .03, .44, .002, { shade: .8 });
      // Low fixtures at the foot of every frame.
      kit.block('void', 7.606, .74, z, .012, .62, .13, .002);
      kit.block('service', 7.601, .74, z, .012, .54, .045, .003);
      kit.block('gold', 7.6, .74, z, .016, .02, .14, .002);
      if (k === ribs.length - 1) continue;
      const mid = z + .875, wash = y => 1.1 * Math.exp(-Math.abs(y - 2.55) * 1.25);
      kit.patch('panel', (u, v) => [7.93, lerp(.46, 2.72, u), mid + (v - .5) * 1.3], 6, 4, { shade: (u, v) => .35 + .4 * u,
        lamp: .5, uv: (u, v, [, y, zz]) => [zz, y] });
      const { tone } = kit.last().attributes, { position } = kit.last().attributes;
      for (let i = 0; i < tone.count; i++) {
        const f = 1 - Math.min(1, Math.abs(position.getZ(i) - mid) / .72) ** 2 * .65;
        tone.array[4 * i + 2] = 255 * clamp(wash(position.getY(i)) * f, 0, 1);
      }
      for (const t of [-.68, .68]) kit.block('steel', 7.92, 1.6, mid + t, .07, 2.3, .07, 0, { shade: .5, lamp: .12 });
      for (const t of [-.44, .44]) kit.block('bronze', 7.922, 1.45, mid + t, .012, 1.5, .014, .002, { shade: .8, lamp: .4 });
      kit.block('void', 7.925, 1.02, mid, .012, .26, .52, 0);
      for (let i = 0; i < 5; i++) kit.block('steel', 7.918, .93 + i * .046, mid, .014, .012, .5, .002, { shade: .8, lamp: .3 });
      // Balcony with its lamp tucked beneath the edge.
      kit.block('steel', 7.52, 2.86, mid, .84, .1, 1.36, 0, { shade: .6 });
      kit.block('gold', 7.095, 2.88, mid, .014, .035, 1.34, .003, { shade: .9 });
      kit.block('dark', 7.5, 2.79, mid, .5, .05, .9, 0, { shade: .6 });
      kit.block('service', 7.5, 2.762, mid, .07, .012, .62, .003);
      for (const t of [-.62, -.31, 0, .31, .62]) kit.rod('gold', [7.12, 2.9, mid + t], [7.12, 3.36, mid + t], .011, 4, { shade: .8 });
      for (const y of [3.12, 3.36]) kit.rod('gold', [7.12, y, mid - .69], [7.12, y, mid + .69], y > 3.2 ? .017 : .009, 6, { shade: .9 });
      for (const t of [-.4, .4]) kit.plate('steel', [[7.95, 2.8], [7.2, 2.8], [7.95, 2.4]], .035, .004, { at: [0, 0, mid + t], shade: .5, lamp: .2 });
    }
    kit.block('steel', 7.88, .225, 9, .22, .45, 9.7, .012, { shade: .55 });
    kit.block('gold', 7.77, .44, 9, .012, .022, 9.7, .003, { shade: .8 });
    for (const y of [.7, .96]) kit.rod('gold', [7.8, y, 4.3], [7.8, y, 13.7], .014, 8, { shade: .7, lamp: .1 });

    // Upper wall in deep flutes, falling into darkness.
    const pitch = 44, flute = (y0, y1) => kit.patch('wall', (u, v) => {
      const i = Math.round(u * pitch * 2);
      return [i % 2 ? 7.99 : 7.9, lerp(y0, y1, v), lerp(4.2, 13.95, u)];
    }, pitch * 2, 2, { shade: (u, v) => (Math.round(u * pitch * 2) % 2 ? .12 : .75) * (1 - .8 * v), normal: () => [-.94, 0, -.34], flip: true });
    flute(2.95, 6.2);
    // Purlins tie the frames together along the bay.
    for (let k = 0; k < ribs.length - 1; k++) {
      const a = frame(k / 4), b = frame((k + 1) / 4);
      for (const i of [3, 4, 5]) {
        const lift = i === 5 ? .3 : .26;
        kit.rod(i === 4 ? 'steel' : 'dark', [a[i][0] + .1, a[i][1] + lift, ribs[k]], [b[i][0] + .1, b[i][1] + lift, ribs[k + 1]], i === 4 ? .045 : .07, 6, { shade: .6 });
      }
      kit.rod('bronze', [a[5][0] - .7, a[5][1] + .22, ribs[k]], [b[5][0] - .7, b[5][1] + .22, ribs[k + 1]], .022, 6, { shade: .7 });
    }
  });

  // Pressure door: tall flutes, warm from the footlights, with a stepped inlay
  // that climbs from the threshold to the lattice.
  const count = 44, edge = 5.6, floor = y => 1.25 * Math.exp(-y * .95);
  kit.patch('wall', (u, v) => {
    const i = Math.round(u * count * 2);
    return [lerp(-edge, edge, u), lerp(.02, 5.9, v), i % 2 ? 14.02 : 13.93];
  }, count * 2, [0, .06, .14, .25, .4, .6, 1], { normal: u => { const s = Math.round(u * count * 2) % 2 ? .3 : -.3; return [s, 0, -Math.sqrt(1 - s * s)]; },
    shade: (u, v) => (Math.round(u * count * 2) % 2 ? .2 : .9) * (1 - .72 * v) });
  {
    const { tone, position } = kit.last().attributes;
    for (let i = 0; i < tone.count; i++) tone.array[4 * i + 2] = 255 * clamp(floor(position.getY(i)), 0, 1) * (tone.array[4 * i + 1] > 60 ? 1 : .3);
  }
  const strip = (w, name) => [[w, -.02, name], [w * .6, -.034, name], [-w * .6, -.034, name], [-w, -.02]];
  const glowUp = (x, y) => .55 + .45 * Math.exp(-y * .5);
  kit.both(() => {
    for (const [w, path] of [
      [.022, [[.12, .1], [.12, 3.05], [.46, 3.4], [.46, 3.75], [.9, 4.06], [3.95, 4.06]]],
      [.014, [[.27, .1], [.27, 2.55], [.8, 3.05], [.8, 3.42], [1.22, 3.72], [3.7, 3.72], [4.5, 3.0], [4.5, .1]]],
      [.014, [[.42, .1], [.42, 2.1], [1.14, 2.75], [1.14, 3.1], [1.5, 3.4], [3.45, 3.4], [4.16, 2.76], [4.16, .1]]],
      [.026, [[4.85, .1], [4.85, 3.2], [3.95, 4.06]]],
    ]) kit.beam(path, strip(w, 'inlay'), { at: [0, 0, 13.92], shade: glowUp, lamp: .25 });
    const portal = [[5.35, 0], [5.35, 3.5], [4.3, 4.5], [1.75, 4.98], [0, 4.98]];
    kit.beam(portal, [[.62, -.02, 'web'], [.2, -.02, 'web'], [.2, -.1, 'steel'], [.03, -.1, 'inlay'], [0, -.075, 'steel'], [0, .2]], { at: [0, 0, 13.84], shade: (x, y) => .3 + .5 * smoothstep(y, 6, .5), lamp: .1 });
    kit.block('wall', 6.9, 2.9, 13.93, 2.3, 5.8, .06, .01, { shade: .25 });
    for (let i = 0; i < 4; i++) {
      kit.block('steel', 1.0 + i * 1.18, .17, 13.86, .78, .16, .1, .012, { shade: .6 });
      kit.block('service', 1.0 + i * 1.18, .18, 13.806, .5, .035, .012, .003);
    }
    kit.block('inlay', 2.72, .3, 13.86, 5.2, .02, .06, .004, { shade: .9 });
  });

  // A girih band of eight-point stars crowns the threshold.
  const y = 5.4, z = 13.72, star = (x, r) => range(0, 16, 16).slice(0, -1).map(i => {
    const a = i * PI / 8, k = r * (i % 2 ? .765 : 1);
    return [x + k * Math.cos(a), y + k * Math.sin(a)];
  });
  kit.plate('navy', [[-1.86, 5.05], [1.86, 5.05], [2.16, 5.4], [1.86, 5.76], [-1.86, 5.76], [-2.16, 5.4]], .06, .012, { at: [0, 0, z + .06], shade: .85 });
  const bar = (points, w) => {
    const loop = [...points, points[0], points[1]];
    kit.beam(loop, [[w, 0, 'gold'], [w * .3, -.022, 'gold'], [-w, 0]], { at: [0, 0, z + .022] });
  };
  bar([[-1.86, 5.05], [1.86, 5.05], [2.16, 5.4], [1.86, 5.76], [-1.86, 5.76], [-2.16, 5.4]], .02);
  for (const x of [-1.24, 0, 1.24]) {
    bar(star(x, .345), .02);
    bar(star(x, .2), .011);
  }
  for (const x of [-.62, .62]) for (const s of [-1, 1]) {
    kit.beam([[x - .275, y + s * .12], [x - .13, y], [x, y + s * .13], [x + .13, y], [x + .275, y + s * .12]], [[.013, 0, 'gold'], [0, -.018, 'gold'], [-.013, 0]], { at: [0, 0, z + .02] });
  }
  kit.block('gold', 0, 4.68, 13.74, 2.36, .3, .06, .014);
  kit.block('dark', 0, 4.68, 13.71, 2.3, .245, .02, .006);
  veil.add('ink', new THREE.PlaneGeometry(2.2, .2), { matrix: new THREE.Matrix4().makeRotationY(PI), at: [0, 4.68, 13.697] });
  map(veil, ...art.sign);

  // The work light left burning over the craft: two crossed squares.
  const lamp = (r, turn) => range(0, 4, 4).map(i => [r * Math.cos(i * PI / 2 + turn), r * Math.sin(i * PI / 2 + turn)]);
  for (const turn of [0, PI / 4]) {
    for (const [name, inner, outer, h, height] of [['gold', .9, 1.0, .05, 5.12], ['work', .925, .975, .012, 5.09]]) {
      const a = lamp(outer * 1.05, turn), b = lamp(inner * 1.05, turn);
      for (let i = 0; i < 4; i++) {
        const quad = [a[i], a[i + 1], b[i + 1], b[i]];
        kit.plate(name, quad, h, .002, { plane: 'xz', at: [0, height + (turn ? .003 : 0), 8.9], lamp: 0 });
      }
    }
  }
  for (const [x, zz] of [[.74, .74], [-.74, .74], [.74, -.74], [-.74, -.74]]) kit.rod('bronze', [x, 5.13, 8.9 + zz], [x * .8, 6.3, 8.9 + zz * .8], .012, 6);
}

// Light and shade on the deck multiply whatever floor lies beneath them, so
// the plates, inlays and reflections keep their own finish.
function parkedShadow(state) {
  const width = 256, height = 160, x0 = -7.6, x1 = 7.6, z0 = 4.3, z1 = 13.75;
  const data = new Uint8Array(width * height * 2);
  const soft = (d, r) => 1 - smoothstep(d, 0, r);
  for (let j = 0; j < height; j++) for (let i = 0; i < width; i++) {
    const x = lerp(x0, x1, (i + .5) / width), z = lerp(z0, z1, (j + .5) / height);
    const pool = 1 - smoothstep(Math.hypot(x / 5.1, (z - 9.4) / 4.1), .34, 1);
    let open = .22 + .78 * canopyShade(x * .97, .1, 9.4 + (z - 9.4) * .97, .26);
    for (const [cx, cz, r] of [[0, 8.12, .34], [-1.95, 10.55, .46], [1.95, 10.55, .46], [-.95, 8.18, .3]]) {
      open *= 1 - .8 * soft(Math.hypot(x - cx, z - cz), r);
    }
    for (const [cx, cz, w, d] of [[4.6, 6.6, .56, .42], [-6, 6.6, .74, .62]]) {
      open *= 1 - .9 * soft(Math.hypot(Math.max(0, Math.abs(x - cx) - w), Math.max(0, Math.abs(z - cz) - d)), .42);
    }
    const near = Math.max(soft(Math.hypot(x - 4.6, z - 5.3), 1.7) * .4, soft(Math.hypot(x + 6, z - 5.5), 1.5) * .34);
    const p = 2 * (j * width + i);
    data[p] = 255 * clamp(Math.max(pool, near), 0, 1);
    data[p + 1] = 255 * clamp(open, 0, 1);
  }
  const map = new THREE.DataTexture(data, width, height, THREE.RGFormat);
  map.magFilter = map.minFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-PI / 2), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, toneMapped: false,
    blending: THREE.CustomBlending, blendSrc: THREE.DstColorFactor, blendDst: THREE.SrcColorFactor,
    uniforms: { map: { value: map }, power: state.power, direct: { value: 0 } },
    vertexShader: /* glsl */`
      varying vec2 st;
      void main() {
        st = vec2(uv.x, 1. - uv.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: /* glsl */`
      uniform sampler2D map;
      uniform float power, direct;
      varying vec2 st;
      void main() {
        vec2 light = texture2D(map, st).rg;
        // Half is neutral: the blend doubles the product of source and deck.
        vec3 edge = mix(vec3(.6, .76, 1.), vec3(1.), smoothstep(0., .5, light.r));
        vec3 gain = light.g * edge * (1. + power * light.r * vec3(3.1, 2.4, 1.5));
        // Without a linear target the deck below is already display colour.
        gl_FragColor = vec4(.5 * mix(gain, pow(gain, vec3(.36)), direct), 1.);
      }`,
  }));
  mesh.position.set((x0 + x1) / 2, .016, (z0 + z1) / 2);
  mesh.name = 'Hangar deck light';
  mesh.onBeforeRender = renderer => { mesh.material.uniforms.direct.value = renderer.getRenderTarget() ? 0 : 1; };
  return mesh;
}

// One printed sheet holds every label of a prop. Transparent cells sit over
// the paint beneath them.
export function createSheet(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d'), art = {};
  function cell(name, x, y, w, h, draw) {
    art[name] = [x / width, 1 - (y + h) / height, (x + w) / width, 1 - y / height];
    if (!ctx) return;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.translate(x, y);
    draw(w, h);
    ctx.restore();
  }
  function text(value, x, y, size, colour, weight = 600, spacing = 0) {
    ctx.font = weight + ' ' + size + 'px sans-serif';
    ctx.fillStyle = colour;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    const length = [...value].reduce((sum, c) => sum + ctx.measureText(c).width + spacing, -spacing);
    let at = x - length / 2;
    for (const c of value) {
      const w = ctx.measureText(c).width;
      ctx.fillText(c, at + w / 2, y);
      at += w + spacing;
    }
  }
  function print() {
    const sheet = new THREE.CanvasTexture(canvas);
    sheet.colorSpace = THREE.SRGBColorSpace;
    sheet.anisotropy = 4;
    return sheet;
  }
  return { ctx, art, cell, text, print };
}

function printSheet() {
  const { ctx, art, cell, text, print } = createSheet(1024, 1024);
  const label = value => (w, h) => {
    ctx.fillStyle = '#0b1d38';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#c9924f';
    ctx.lineWidth = 3;
    ctx.strokeRect(6, 6, w - 12, h - 12);
    text(value, w / 2, h * .53, h * .5, '#f3dfba', 600, h * .06);
  };
  cell('sign', 0, 0, 1024, 93, (w, h) => text('BAY  03    /    SURVEY', w / 2, h * .54, 66, '#ffe0ab', 600, 9));
  cell('tug', 0, 100, 620, 96, label('TUG   /   02'));
  cell('fuel', 0, 204, 620, 96, label('FUEL   /   06'));
  cell('ground', 0, 310, 320, 96, (w, h) => {
    text('GROUND POWER', w / 2, h * .34, 33, '#22344fd8', 600, 2);
    text('28 V', w / 2, h * .76, 28, '#22344fd8', 600, 3);
  });
  cell('service', 330, 310, 400, 130, (w, h) => {
    ctx.strokeStyle = '#22344fc8';
    ctx.lineWidth = 3;
    ctx.strokeRect(5, 5, w - 10, h - 10);
    text('SERVICE PANEL', w / 2, h * .32, 36, '#22344fd8', 600, 2);
    text('QUARTER TURN TO OPEN', w / 2, h * .7, 23, '#22344fd8', 500, 2);
  });
  cell('dial', 0, 450, 512, 512, w => {
    ctx.translate(w / 2, w / 2);
    ctx.strokeStyle = '#3c2a1c';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, 178, .75 * PI, 2.25 * PI);
    ctx.stroke();
    for (let i = 0; i <= 40; i++) {
      const a = (-.75 + 1.5 * i / 40) * PI, major = i % 5 === 0;
      ctx.lineWidth = major ? 8 : 3;
      ctx.beginPath();
      ctx.moveTo(214 * Math.sin(a), -214 * Math.cos(a));
      ctx.lineTo((major ? 172 : 193) * Math.sin(a), -(major ? 172 : 193) * Math.cos(a));
      ctx.stroke();
    }
    ctx.lineWidth = 11;
    ctx.strokeStyle = '#a5562c';
    ctx.beginPath();
    ctx.arc(0, 0, 150, .75 * PI, .92 * PI);
    ctx.stroke();
    // Age has browned the paper from the rim inwards.
    const age = ctx.createRadialGradient(0, 0, 130, 0, 0, 256);
    age.addColorStop(0, '#6b431c00');
    age.addColorStop(1, '#6b431c88');
    ctx.fillStyle = age;
    ctx.fillRect(-w / 2, -w / 2, w, w);
  });
  return { sheet: print(), art };
}

export function createHangar(scene) {
  const palette = createPalette({
    ivory: [0xe6d8be, 0, .34, 0, .3], navy: [0x0b2147, .15, .22, 0, .3], gold: [0xe3a357, .8, .27, .2],
    inlay: [0xc68a48, .8, .44, .3], polished: [0xffd592, .9, .16, .1], bronze: [0x935732, .74, .38, .32], silver: [0xc6cad0, .9, .23, .24],
    steel: [0x505866, .72, .38, .38], dark: [0x1c222c, .45, .5, .3], web: [0x2a3242, .6, .42, .45],
    wall: [0x1c2a40, .4, .5, .4], panel: [0x142a4a, .25, .42, .25], void: [0x030508, 0, .9],
    throat: [0x1d5d78, .3, .5, 0, 0, .75], rubber: [0x171a20, 0, .82], seam: [0x6b5a45, .2, .6],
    bare: [0xb4aca0, .75, .38, .5], primer: [0x8b8f7c, .1, .62], cream: [0xe9d8b4, 0, .72],
    leather: [0x74401f, 0, .48, 0, .1, .3], cabin: [0x1b2a42, .1, .7, 0, 0, .3], boot: [0x4a2c18, 0, .46, 0, .1, .22],
    service: [0xff9a3e, 0, .4, 0, 0, 3], warm: [0xffd29a, 0, .4, 0, 0, 2.4], work: [0xfff0d6, 0, .4, 0, 0, 3.2],
    dial: [0xffb765, 0, .4, 0, 0, 1.7], ion: [0x7fe4ff, 0, .4, 0, 0, 2.4], beacon: [0xffe9c8, 0, .3, 0, 0, 1.4],
    power: [0xb9f1ff, 0, .4, 0, 0, 1.2], fuel: [0xe7b25a, 0, .35, 0, 0, .3],
  });
  const { sheet, art } = printSheet();
  const clear = createPalette({ glass: [0x0c2246, .3, .06], ink: [0xffffff, .05, .5, 0, 1] });
  const state = { sunrise: { value: 1 }, service: { value: 1 }, power: { value: 1 } };
  const ground = { value: new THREE.Color(0xe6d8be) };
  // Every prop has a lamp of its own, aimed down from the frames above it.
  function lit(at, tint, cone, baked) {
    return {
      lampAt: { value: new V(...at) }, lampTint: { value: new THREE.Color(...tint) }, lampCone: { value: new THREE.Vector2(...cone) },
      baked: { value: new THREE.Vector2(...baked) }, sunrise: state.sunrise, service: state.service, seamGround: ground,
    };
  }
  const lamps = [
    lit([0, 5.1, 8.7], [2.1, 1.76, 1.32], [.42, .74], [1, 0]),
    lit([4.2, 3.9, 4.4], [1.9, 1.6, 1.2], [.3, .7], [1, 0]),
    lit([-6.1, 3.7, 4.7], [1.6, 1.36, 1.05], [.3, .7], [1, 0]),
    lit([0, 5.1, 8.9], [1.9, 1.75, 1.55], [-.25, .85], [0, 1]),
    lit([0, 5.1, 8.4], [4.2, 3.5, 2.6], [.2, .7], [0, 0]),
  ];
  const levels = lamps.map(lamp => lamp.lampTint.value.clone());
  const kit = createKit(palette), veil = createKit(clear);
  const solid = (build, i, name) => {
    build(kit, veil, art);
    scene.add(kit.take(createSurface(palette, lamps[i], { bay: true }), 'Hangar ' + name));
  };
  solid(craft, 0, 'aircraft');
  solid(rover, 1, 'rover');
  solid(pumps, 2, 'pumps');
  solid(bay, 3, 'frames');
  scene.add(veil.take(createSurface(clear, lamps[4], { bay: true, overlay: sheet }), 'Hangar glazing and labels'));
  scene.add(parkedShadow(state));

  const { slot, paint } = palette;
  const amber = new THREE.Color(0xff9a3e), ember = new THREE.Color(0xff4a22), mix = new THREE.Color();
  return {
    update(time, mood) {
      const { dawn = .5, alert = 0 } = mood ?? {};
      state.sunrise.value = dawn < .5 ? lerp(.06, 1, dawn * 2) : lerp(1, 2.1, dawn * 2 - 1);
      // Vesper keeps the emergency circuit. Everything else in the bay sinks.
      state.service.value = 1 - .8 * alert;
      state.power.value = 1 - .72 * alert;
      lamps.forEach((lamp, i) => lamp.lampTint.value.copy(levels[i]).multiplyScalar(1 - (i === 1 ? .35 : .74) * alert));
      mix.copy(amber).lerp(ember, alert);
      paint[slot.service].set(mix.r, mix.g, mix.b, lerp(3, 1.1, alert));
      paint[slot.work].w = lerp(3.2, .35, alert);
      paint[slot.warm].w = lerp(2.4, .9, alert);
      paint[slot.power].w = lerp(1.1, 4.2, alert);
      paint[slot.beacon].w = 1.3 + .5 * Math.sin(time * .9);
    },
  };
}
