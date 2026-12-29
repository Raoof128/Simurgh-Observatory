import * as THREE from 'three';

const PI = Math.PI;
const { clamp, damp, lerp, smoothstep } = THREE.MathUtils;
const wrap = angle => Math.atan2(Math.sin(angle), Math.cos(angle));

// Finish holds roughness, metalness, glow and surface detail. Positive detail
// crazes the glaze, negative detail engraves the brass frieze.
export const paint = (hex, rough, metal, detail = 0, glow = 0) =>
  ({ rgb: new THREE.Color(hex).toArray(), finish: [rough, metal, glow, detail] });
// The station's shared device finish. Lapis only ever lies in a recess, and brass
// is a chamfer or an index line a few millimetres wide.
export const paints = {
  graphite: paint(0x1a2a39, .5, 0), shadow: paint(0x060a10, .6, 0), steel: paint(0x5a6a78, .36, .85),
  lapis: paint(0x12304a, .16, 0), inlay: paint(0x12304a, .16, 0, -1), brass: paint(0xffce7c, .26, 1),
  ivory: paint(0xe9dcc4, .28, 0, .3), rubber: paint(0x0b1420, .62, 0),
  cyan: paint(0x37dcf5, .3, 0, 0, 1.5), amber: paint(0xff8d1f, .25, 0, 0, 2),
};
const TILE = .2, BAND = .024;

// One repeating tile carries the glaze cracks and the soft mottling that breaks up
// a highlight. Mipmaps fade it with distance.
let relief, reliefUsers = 0;
function reliefMap() {
  if (relief) return relief;
  const size = 256, cells = 7;
  const data = new Uint8Array(size * size * 2);
  let seed = 4391;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const sites = Float32Array.from({ length: cells * cells * 2 }, () => .12 + .76 * random());
  const clouds = Float32Array.from({ length: 256 }, random);
  const cloud = (x, y, n) => {
    const i = Math.floor(x * n), j = Math.floor(y * n);
    const u = smoothstep(x * n - i, 0, 1), v = smoothstep(y * n - j, 0, 1);
    const at = (a, b) => clouds[(b % n) * 16 + a % n];
    return lerp(lerp(at(i, j), at(i + 1, j), u), lerp(at(i, j + 1), at(i + 1, j + 1), u), v);
  };
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x + .5) / size, v = (y + .5) / size;
      const warpU = u * cells + .22 * Math.sin(2 * PI * (3 * v + u)), warpV = v * cells + .22 * Math.sin(2 * PI * (2 * u - v));
      const cu = Math.floor(warpU), cv = Math.floor(warpV);
      let near = 9, next = 9;
      for (let j = -1; j <= 1; j++) {
        for (let i = -1; i <= 1; i++) {
          const k = 2 * ((cv + j + cells) % cells * cells + (cu + i + cells) % cells);
          const dx = cu + i + sites[k] - warpU, dy = cv + j + sites[k + 1] - warpV, d = dx * dx + dy * dy;
          if (d < near) { next = near; near = d; } else if (d < next) next = d;
        }
      }
      near = Math.sqrt(next) - Math.sqrt(near);
      const mottle = .6 * cloud(u, v, 5) + .4 * cloud(v, u, 13);
      const i = 2 * (x + y * size);
      data[i] = 255 * (1 - smoothstep(near, .012, .062)) * (.35 + .65 * mottle);
      data[i + 1] = 255 * mottle;
    }
  }
  const map = new THREE.DataTexture(data, size, size, THREE.RGFormat);
  map.magFilter = THREE.LinearFilter;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.generateMipmaps = true;
  map.anisotropy = 4;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.needsUpdate = true;
  return relief = map;
}

// The shared room map holds no gallery lamps. Follow a reflected ray to the
// ceiling rows, the threshold lamps and the window so glaze and glass show the
// same room the player is standing in.
export const galleryLight = /* glsl */`
  uniform vec3 limb;
  uniform float house;
  vec3 gallery(vec3 p, vec3 r, float blur, float sky) {
    float t = (6.1 - p.y) / max(r.y, .04);
    vec2 roof = p.xz + r.xz * t;
    float s = .07 + blur * t;
    vec2 row = vec2(abs(roof.x) - 4.36, max(abs(roof.y + 2.) - 6., 0.)) / s;
    vec2 sill = vec2(max(abs(roof.x) - 3.7, 0.), roof.y - 3.73) / s;
    float share = .07 / s * smoothstep(.04, .2, r.y);
    vec3 light = vec3(3.4, 1.5, .5) * share / pow(1. + dot(row, row), 2.);
    light += vec3(1.1, 1.9, 2.5) * share / pow(1. + dot(sill, sill), 2.);
    light *= house;
    t = (p.z + 7.6) / max(-r.z, .04);
    vec2 pane = p.xy + r.xy * t;
    vec2 frame = 1. - smoothstep(vec2(0.), vec2(.25 + blur * t), abs(pane - vec2(0., 2.65)) - vec2(6.5, 2.25));
    float up = r.y / max(-r.z, .04) - .03;
    float soft = .012 + blur;
    vec3 earth = limb * (.012 / soft / (1. + up * up / (soft * soft)) + .055 * (1. - smoothstep(-soft, soft, up)));
    return light + sky * earth * frame.x * frame.y * smoothstep(.02, .2, -r.z);
  }
`;

// Everything solid on a character shares this one material.
export function createFinish(uniforms) {
  const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1 });
  uniforms.relief = { value: reliefMap() };
  // The lock and both copies of Vega can share the tile across deck changes.
  reliefUsers++;
  material.addEventListener('dispose', function release() {
    material.removeEventListener('dispose', release);
    if (--reliefUsers === 0) relief.dispose();
  });
  material.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        attribute vec4 finish;
        varying vec4 vFinish;
        varying vec2 vTile;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vFinish = finish;
        vTile = uv;`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec4 vFinish;
        varying vec2 vTile;
        uniform sampler2D relief;
        uniform float lamp;
        ${galleryLight}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec2 trace = texture2D(relief, vTile).rg;
        float craze = max(vFinish.w, 0.) * trace.r;
        // Star and cross, one cell to the band: two squares, one turned, whose points
        // meet the next star. The line is a twentieth of the band and thins to a tint below a pixel.
        vec2 cell = vTile * ${(TILE / BAND).toFixed(5)}, corner = abs(fract(cell + .5) - .5);
        float pixel = max(length(dFdx(cell)), length(dFdy(cell)));
        float edge = abs(min(max(corner.x, corner.y), (corner.x + corner.y) * .70711) - .35355);
        float wire = max(-vFinish.w, 0.) * (1. - smoothstep(.018, .034 + pixel, edge)) * .052 / (.052 + .6 * pixel);
        diffuseColor.rgb *= mix(vec3(1.), vec3(.62, .5, .38), craze) * (.9 + .2 * trace.g);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1., .617, .202), wire);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(vFinish.x * (.8 + .4 * trace.g) + .2 * craze, .06, 1.);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = mix(vFinish.y, 1., wire);')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += vColor.rgb * vFinish.z * lamp;')
      .replace('#include <opaque_fragment>', `
        vec3 eye = (vec4(vViewPosition, 0.) * viewMatrix).xyz;
        vec3 bounce = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix);
        float grazing = pow(1. - saturate(dot(normal, normalize(vViewPosition))), 5.);
        vec3 mirror = mix(vec3(.045), diffuseColor.rgb, metalnessFactor);
        outgoingLight += gallery(cameraPosition - eye, bounce, .7 * roughnessFactor * roughnessFactor, 1. - .75 * metalnessFactor) *
          (mirror + (1. - mirror) * grazing * (1. - roughnessFactor));
        #include <opaque_fragment>`);
  };
  return material;
}

// Builds one jointed surface. Every vertex follows a named joint, so a figure
// costs a single draw in the shadow, mirror and main passes.
export function createRig(root) {
  const bones = [], rest = [];
  const position = [], normal = [], uv = [], color = [], finish = [], joints = [], weights = [], index = [];
  const v = new THREE.Vector3(), n = new THREE.Vector3(), turn = new THREE.Matrix4(), angles = new THREE.Euler();
  let mirror = 1;

  function joint(name, parent, x, y, z) {
    const bone = new THREE.Bone();
    bone.name = name;
    bone.position.set(x * mirror, y, z);
    (parent ?? root).add(bone);
    const base = parent ? rest[bones.indexOf(parent)] : [0, 0, 0];
    bones.push(bone);
    rest.push([base[0] + x * mirror, base[1] + y, base[2] + z]);
    return bone;
  }
  // Points of a rounded rectangle. Slight tension in the corners stops a
  // highlight from kinking where the arc meets the flat side.
  const arcs = new Map();
  function outline(w, h, r, k, dx, dy) {
    w = Math.max(w, 0) / 2; h = Math.max(h, 0) / 2; r = Math.min(r, w, h);
    const round = Math.abs(w - h) < 1e-5 && w - r < 1e-5, key = round ? -k : k;
    if (!arcs.has(key)) {
      arcs.set(key, Array.from({ length: k }, (_, i) => {
        const a = k > 1 ? i / (k - 1) * PI / 2 : 0, power = round ? 1 : .85;
        return k > 1 ? [Math.max(0, Math.cos(a)) ** power, Math.sin(a) ** power] : [1, 1];
      }));
    }
    const arc = arcs.get(key), points = new Float64Array(8 * k);
    for (let i = 0; i < k; i++) {
      const c = arc[i][0] * r + w - r, s = arc[i][1] * r + h - r;
      const u = arc[i][1] * r + w - r, t = arc[i][0] * r + h - r;
      points[2 * i] = dx + c; points[2 * i + 1] = dy + s;
      points[2 * (i + k)] = dx - u; points[2 * (i + k) + 1] = dy + t;
      points[2 * (i + 2 * k)] = dx - c; points[2 * (i + 2 * k) + 1] = dy - s;
      points[2 * (i + 3 * k)] = dx + u; points[2 * (i + 3 * k) + 1] = dy - t;
    }
    return points;
  }
  const between = (loop, i, o) => {
    const x = loop[2 * i] - loop[2 * o], y = loop[2 * i + 1] - loop[2 * o + 1];
    return Math.sqrt(x * x + y * y);
  };
  // Sweep the outline along an axis. Rows are [along, width, height, corner,
  // paint, across, up, tone]. A sharp turn in the profile leaves a crease.
  const still = [0, 0, 0], open = [false, false];
  function sweep(bone, axis, rows, { k = 6, at = still, caps = open, shape = outline, face = null, blend = null, flute = 0 } = {}) {
    const slot = bones.indexOf(bone), target = blend ? bones.indexOf(blend[0]) : slot;
    const count = 4 * k, base = rest[slot], last = rows.length - 1;
    const loops = rows.map(row => shape(row[1], row[2], row[3], k, row[5] ?? 0, row[6] ?? 0));
    const below = rows.map(() => new Float64Array(3 * count)), above = rows.map(() => new Float64Array(3 * count));
    function add(sum, i, x, y, z) { sum[3 * i] += x; sum[3 * i + 1] += y; sum[3 * i + 2] += z; }
    for (let j = 1; j <= last; j++) {
      const p = loops[j - 1], q = loops[j], rise = rows[j][0] - rows[j - 1][0];
      for (let i = 0; i < count; i++) {
        const o = (i + 1) % count;
        const ax = q[2 * o] - p[2 * i], ay = q[2 * o + 1] - p[2 * i + 1];
        const bx = q[2 * i] - p[2 * o], by = q[2 * i + 1] - p[2 * o + 1];
        const x = (ay - by) * rise, y = (bx - ax) * rise, z = ax * by - ay * bx;
        add(above[j - 1], i, x, y, z); add(above[j - 1], o, x, y, z);
        add(below[j], i, x, y, z); add(below[j], o, x, y, z);
      }
    }
    // Round sections repeat a point where two corners meet. Give both one normal.
    function weld(sum, loop) {
      for (let i = k - 1; i < count; i += k) {
        const o = (i + 1) % count;
        if (between(loop, i, o) > 1e-6) continue;
        for (let c = 0; c < 3; c++) sum[3 * i + c] = sum[3 * o + c] = sum[3 * i + c] + sum[3 * o + c];
      }
    }
    turn.makeRotationFromEuler(angles.set(at[3] ?? 0, at[4] ?? 0, at[5] ?? 0));
    const turned = at.length > 3, flip = (axis === 'z') === (mirror < 0);
    function vertex(x, y, t, nx, ny, nz, tu, tv, coat, tone) {
      if (axis === 'z') { v.set(x, y, t); n.set(nx, ny, nz); }
      else if (axis === 'y') { v.set(x, t, y); n.set(nx, nz, ny); }
      else { v.set(t, y, x); n.set(nz, ny, nx); }
      if (turned) { v.applyMatrix4(turn); n.applyMatrix4(turn); }
      n.normalize();
      const rgb = coat.rgb, skin = coat.finish, share = blend ? Math.round(255 * smoothstep((t - blend[1]) / (blend[2] - blend[1]), 0, 1)) : 0;
      position.push(base[0] + mirror * (v.x + at[0]), base[1] + v.y + at[1], base[2] + v.z + at[2]);
      normal.push(mirror * n.x, n.y, n.z);
      uv.push(tu / TILE, tv / TILE);
      color.push(rgb[0] * tone, rgb[1] * tone, rgb[2] * tone);
      finish.push(skin[0], skin[1], skin[2], skin[3]);
      joints.push(slot, target, 0, 0);
      weights.push(255 - share, share, 0, 0);
      return position.length / 3 - 1;
    }
    // A frieze is one star high whatever its band, and closes on a whole number of
    // them. Both edges run in the same count, so the pattern keeps square to the band.
    function girth(loop) {
      let sum = 0;
      for (let i = 0; i < count; i++) sum += between(loop, (i + 1) % count, i);
      return sum;
    }
    function engrave(j) {
      along = -BAND / 2;
      stars = Math.round((girth(loops[j]) + girth(loops[j + 1])) / 2 / step(j + 1));
      stretch = stars * BAND / girth(loops[j]);
    }
    function triangle(i, j, l) { if (flip) index.push(i, l, j); else index.push(i, j, l); }
    let coat = rows[0][4], along = 0, before = 0, stretch = 1, stars = 0;
    const step = j => Math.abs(rows[j][0] - rows[j - 1][0]) + Math.abs(rows[j][1] - rows[j - 1][1]) / 2;
    const slope = j => Math.atan2(rows[j][1] + rows[j][2] - rows[j - 1][1] - rows[j - 1][2], 4 * (rows[j][0] - rows[j - 1][0]));
    function ring(j, sum) {
      const loop = loops[j], tone = rows[j][7] ?? 1, start = position.length / 3;
      let round = 0;
      for (let i = 0; i <= count; i++) {
        const c = i % count;
        if (i) round += between(loop, c, i - 1);
        vertex(loop[2 * c], loop[2 * c + 1], rows[j][0], sum[3 * c], sum[3 * c + 1], sum[3 * c + 2], round * stretch, along,
          coat, flute && i % 2 ? tone * flute : tone);
      }
      return start;
    }
    for (let j = 0; j <= last; j++) {
      const behind = below[j], ahead = above[j], inner = j > 0 && j < last;
      weld(behind, loops[j]);
      weld(ahead, loops[j]);
      const crease = inner && Math.abs(wrap(slope(j + 1) - slope(j))) > .72;
      if (j) {
        const engraved = coat.finish[3] < 0;
        along += engraved ? BAND : step(j);
        if (engraved) stretch = stars * BAND / girth(loops[j]);
      }
      if (!crease) for (let i = 0; i < behind.length; i++) behind[i] = ahead[i] = behind[i] + ahead[i];
      const next = rows[j][4] ?? coat, start = ring(j, j ? behind : ahead);
      if (j) {
        for (let i = 0; i < count; i++) {
          const o = (i + 1) % count;
          if (between(loops[j - 1], i, o) > 1e-6) triangle(before + i, before + i + 1, start + i + 1);
          if (between(loops[j], i, o) > 1e-6) triangle(before + i, start + i + 1, start + i);
        }
      }
      before = start;
      if (inner && (crease || next !== coat)) {
        if (next !== coat && next.finish[3] < 0) engrave(j);
        coat = next;
        before = ring(j, ahead);
        stretch = 1;
      }
      coat = next;
    }
    for (let end = 0; end < 2; end++) {
      if (!caps[end]) continue;
      const j = end ? last : 0, loop = loops[j], out = end ? 1 : -1, tone = rows[j][7] ?? 1, t = rows[j][0];
      const skin = end ? face ?? coat : rows[0][4], dx = rows[j][5] ?? 0, dy = rows[j][6] ?? 0;
      const hub = vertex(dx, dy, t, 0, 0, out, dx, dy, skin, tone);
      for (let i = 0; i < count; i++) vertex(loop[2 * i], loop[2 * i + 1], t, 0, 0, out, loop[2 * i], loop[2 * i + 1], skin, tone);
      for (let i = 0; i < count; i++) {
        const o = (i + 1) % count;
        if (between(loop, i, o) < 1e-6) continue;
        if (end) triangle(hub, hub + 1 + i, hub + 1 + o); else triangle(hub, hub + 1 + o, hub + 1 + i);
      }
    }
  }
  // A closed shell with softly turned ends. Glaze pools a little darker there.
  function pod(bone, coat, axis, stations, { edge = [.02, .02], steps = 3, turns = 3, k = 5, at, face, pool = .72 } = {}) {
    const first = stations[0][0], last = stations.at(-1)[0];
    const [e0, e1] = Array.isArray(edge) ? edge : [edge, edge];
    const marks = [];
    for (let i = 0; i <= turns; i++) marks.push([first + e0 * (1 - Math.cos(i / turns * PI / 2)), e0 * (1 - Math.sin(i / turns * PI / 2))]);
    for (let i = 1; i < steps; i++) marks.push([lerp(first + e0, last - e1, i / steps), 0]);
    for (let i = turns; i >= 0; i--) marks.push([last - e1 * (1 - Math.cos(i / turns * PI / 2)), e1 * (1 - Math.sin(i / turns * PI / 2))]);
    const value = (t, c) => {
      let i = 1;
      while (i < stations.length - 1 && t > stations[i][0]) i++;
      const p = stations[i - 1], q = stations[i], span = q[0] - p[0];
      const grade = m => m === 0 || m === stations.length - 1 ? ((stations[m || 1][c] ?? 0) - (stations[(m || 1) - 1][c] ?? 0)) / (stations[m || 1][0] - stations[(m || 1) - 1][0])
        : ((stations[m + 1][c] ?? 0) - (stations[m - 1][c] ?? 0)) / (stations[m + 1][0] - stations[m - 1][0]);
      const u = (t - p[0]) / span, u2 = u * u, u3 = u2 * u;
      return (2 * u3 - 3 * u2 + 1) * (p[c] ?? 0) + (u3 - 2 * u2 + u) * span * grade(i - 1) +
        (3 * u2 - 2 * u3) * (q[c] ?? 0) + (u3 - u2) * span * grade(i);
    };
    sweep(bone, axis, marks.map(([t, inset], i) => [t, value(t, 1) - 2 * inset, value(t, 2) - 2 * inset,
      Math.max(value(t, 3) - inset, .002), i ? undefined : coat, value(t, 4), value(t, 5),
      lerp(1, pool, Math.min(1, inset / Math.max(.008, Math.min(e0, e1))) ** 2)]), { k, at, face, caps: [true, true] });
  }
  // Lathe work. The profile lists [along, radius, paint, tone].
  function turned(bone, axis, profile, { k = 7, caps = [true, true], ...rest } = {}) {
    sweep(bone, axis, profile.map(([t, r, coat, tone]) => [t, 2 * r, 2 * r, r, coat, 0, 0, tone]), { k, caps, ...rest });
  }
  // A moulding that follows a rounded rectangle at a list of [along, offset, paint].
  function frame(bone, axis, w, h, r, profile, { k = 7, ...rest } = {}) {
    sweep(bone, axis, profile.map(([t, o, coat, tone]) => [t, w + 2 * o, h + 2 * o, r + o, coat, 0, 0, tone]), { k, ...rest });
  }
  function block(bone, coat, at, w, h, d, bevel = 0) {
    const rows = bevel ? [[-d / 2, w - 2 * bevel, h - 2 * bevel, bevel, coat], [bevel - d / 2, w, h, 2 * bevel], [d / 2 - bevel, w, h, 2 * bevel], [d / 2, w - 2 * bevel, h - 2 * bevel, bevel]]
      : [[-d / 2, w, h, 0, coat], [d / 2, w, h, 0]];
    sweep(bone, 'z', rows, { k: bevel ? 2 : 1, at, caps: [false, true] });
  }
  // Flat-sided gem or cloisonné cell from an outline, with a raised centre.
  function gem(bone, coat, x, y, z, points, rise) {
    const slot = bones.indexOf(bone), base = rest[slot];
    let cx = 0, cy = 0;
    for (const [px, py] of points) { cx += px / points.length; cy += py / points.length; }
    points.forEach(([ax, ay], i) => {
      const [bx, by] = points[(i + 1) % points.length];
      const start = position.length / 3;
      n.set(bx - cx, by - cy, -rise).cross(v.set(ax - cx, ay - cy, -rise)).multiplyScalar(-1).normalize();
      for (const [px, py, pz] of [[cx, cy, rise], [ax, ay, 0], [bx, by, 0]]) {
        position.push(base[0] + x + px, base[1] + y + py, base[2] + z + pz);
        normal.push(n.x, n.y, n.z);
        uv.push(px / TILE, py / TILE);
        color.push(...coat.rgb);
        finish.push(...coat.finish);
        joints.push(slot, slot, 0, 0);
        weights.push(255, 0, 0, 0);
      }
      index.push(start, start + 1, start + 2);
    });
  }
  // A smooth patch. Every point names its own joint, so one edge can slide.
  function sheet(columns, rows, coat, at) {
    const start = position.length / 3;
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < columns; i++) {
        const { p, normal: face, bone, tone = 1, coat: own = coat } = at(i, j / (rows - 1));
        const slot = bones.indexOf(bone), base = rest[slot];
        n.set(...face).normalize();
        position.push(base[0] + p[0], base[1] + p[1], base[2] + p[2]);
        normal.push(n.x, n.y, n.z);
        uv.push(p[0] / TILE, p[1] / TILE);
        color.push(own.rgb[0] * tone, own.rgb[1] * tone, own.rgb[2] * tone);
        finish.push(...own.finish);
        joints.push(slot, slot, 0, 0);
        weights.push(255, 0, 0, 0);
        if (i && j) {
          const e = start + j * columns + i;
          index.push(e - columns - 1, e - columns, e, e - columns - 1, e, e - 1);
        }
      }
    }
  }
  function finishRig(material, centre, radius) {
    const geometry = new THREE.BufferGeometry();
    geometry.setIndex(index);
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
    geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3));
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(color, 3));
    geometry.setAttribute('finish', new THREE.Float32BufferAttribute(finish, 4));
    geometry.setAttribute('skinIndex', new THREE.Uint8BufferAttribute(joints, 4));
    geometry.setAttribute('skinWeight', new THREE.Uint8BufferAttribute(weights, 4, true));
    const mesh = new THREE.SkinnedMesh(geometry, material);
    root.add(mesh);
    root.updateMatrixWorld(true);
    mesh.bind(new THREE.Skeleton(bones));
    // Joints move every frame, so cull against a fixed reach instead of the bind pose.
    mesh.boundingSphere = new THREE.Sphere(centre, radius);
    geometry.addEventListener('dispose', () => mesh.skeleton.dispose());
    return mesh;
  }
  return { joint, sweep, pod, turned, frame, block, gem, sheet, finish: finishRig, mirror(side) { mirror = side; } };
}

// The visor is a lit display set behind domed glass and a dark baffle. Working
// in the head's own space gives each layer its parallax without extra surfaces.
function visorMaterial(uniforms) {
  return new THREE.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */`
      varying vec3 vAt, vRay, vSkin, vWorld, vFacing;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.);
        vAt = position;
        vRay = transpose(mat3(modelMatrix)) * (world.xyz - cameraPosition);
        vSkin = normal;
        vWorld = world.xyz;
        vFacing = mat3(modelMatrix) * normal;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,
    fragmentShader: /* glsl */`
      varying vec3 vAt, vRay, vSkin, vWorld, vFacing;
      uniform vec4 lids;   // openness left and right, worry, delight
      uniform vec4 mouth;  // lamp stretch from the centre outwards
      uniform vec3 gaze;   // offset across the display, then smile
      uniform float lamp;
      ${galleryLight}
      float join(float a, float b, float k) {
        float h = max(k - abs(a - b), 0.) / k;
        return max(a, b) + h * h * k * .25;
      }
      float panel(vec2 p, vec2 half_, float r) {
        vec2 q = abs(p) - half_ + r;
        return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r;
      }
      // Distance to one eye. x grows away from the nose. Lids are soft cuts, so
      // a blink, a frown and a grin all come from the same lamp.
      float eye(vec2 p, float open) {
        float d = length(vec2(p.x, p.y - clamp(p.y, -.0225, .0225))) - .0265;
        d = join(d, p.y - mix(-.005, .056, open) + lids.z * (.0125 + .5 * p.x), .011);
        d = join(d, -p.y - mix(.009, .062, open), .011);
        return join(d, .05 - length(p - vec2(0., -.112 + .088 * lids.w)), .009);
      }
      float eyes(vec2 p, out vec2 local) {
        p -= gaze.xy;
        float side = p.x < 0. ? -1. : 1.;
        // Mirror the lid cut alone. Both lenses reflect the same light source.
        local = p - vec2(side * .091, .166);
        return eye(vec2(side * local.x, local.y), side < 0. ? lids.x : lids.y);
      }
      void main() {
        vec3 ray = normalize(vRay), skin = normalize(vSkin);
        vec3 inside = refract(ray, skin, .78);
        vec2 slide = inside.xy / max(-inside.z, .2);
        float depth = vAt.z - .166;
        vec2 near = vAt.xy + slide * depth;
        vec2 far = vAt.xy + slide * (depth + .016);

        // Display plate, faintly lit by its own lamps.
        vec2 local;
        float d = eyes(far, local);
        float w = max(fwidth(d), .0003);
        float well = smoothstep(0., .017, -d);
        float halo = exp(-60. * max(d, 0.));
        float open = max(lids.x, lids.y);
        vec3 color = vec3(.0012, .0026, .0062) + vec3(.0008, .0022, .0045) * smoothstep(.02, .27, far.y);
        color += (vec3(.002, .075, .115) * halo * halo + vec3(.0003, .0065, .0105) * exp(-13. * max(d, 0.))) * (.35 + .65 * open);

        // The emitter sits 14 mm below its lens. A smaller, nearer catchlight
        // moves against it through the turn and disappears under the lid.
        vec2 core = local + slide * .014;
        vec2 glint = local - slide * .010 - vec2(-.008, .023);
        float spot = max(0., 1. - dot(glint, glint * vec2(5000., 10000.)));
        vec3 light = mix(vec3(.003, .21, .38), vec3(.025, .68, 1.08), well);
        light += vec3(.34, .54, .56) * exp(-dot(core, core * vec2(5200., 1500.))) * open;
        light *= .70 + .48 * smoothstep(-.045, .045, local.y);
        light += vec3(1.55, 1.65, 1.50) * spot * spot;
        color = mix(color, light, smoothstep(-w, w, -d));

        // Seven voice lamps on a curve.
        vec2 m = far - vec2(gaze.x * .35, .0745 + gaze.y * .35);
        float i = clamp(floor(m.x / .0128 + .5), -3., 3.);
        float reach = i * i * .0012 * gaze.z;
        float stretch = abs(i) < .5 ? mouth.x : abs(i) < 1.5 ? mouth.y : abs(i) < 2.5 ? mouth.z : mouth.w;
        float dot_ = panel(vec2(m.x - i * .0128, m.y - reach), vec2(.0041, .0037 * stretch), .0034);
        float dw = max(.7 * length(fwidth(m)), .0003);
        float bend = clamp(m.x / .0128, -3., 3.);
        color += vec3(.10, .032, .004) * exp(-95. * length(vec2(m.x - bend * .0128, m.y - bend * bend * .0012 * gaze.z))) * lamp;
        color = mix(color, vec3(1.75, .66, .12) * (.7 + .3 * lamp), smoothstep(-dw, dw, -dot_));

        // Warm cheeks appear only with real delight.
        vec2 cheek = (vec2(abs(far.x) - .137, far.y - .098)) * vec2(30., 52.);
        color += vec3(.42, .13, .035) * lids.w * exp(-dot(cheek, cheek));

        // A stepped baffle in front of the plate hides its edge as the view turns.
        float lip = panel(near - vec2(0., .151), vec2(.206, .103), .04);
        float lw = max(fwidth(lip), .0003);
        vec3 baffle = vec3(.0045, .0065, .010) + vec3(.012, .055, .075) * exp(-abs(lip) * 420.) * (.4 + exp(-20. * max(d, 0.)));
        color = mix(color * smoothstep(-.004, .030, -lip), baffle, smoothstep(-lw, lw, lip));

        // The back of the glass returns a dim second image of the eyes.
        vec2 ghost;
        float g = eyes(vAt.xy - slide * .010 + vec2(0., -.004), ghost);
        color += vec3(.001, .016, .024) * smoothstep(-.006, .012, -g);

        vec3 facing = normalize(vFacing), view = normalize(vWorld - cameraPosition);
        float cosine = clamp(-dot(facing, view), 0., 1.);
        float fresnel = .04 + .96 * pow(1. - cosine, 5.);
        vec3 bounce = reflect(view, facing);
        color += gallery(vWorld, bounce, .018, 1.) * fresnel * 2.6;
        color += limb * .02 * fresnel + vec3(.007, .011, .017) * (.4 + bounce.y) * (.3 + 2. * fresnel);
        gl_FragColor = vec4(color, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}

function visorGeometry() {
  const w = .4525, h = .2425, r = .056, columns = 25, rows = 17;
  const position = [], normal = [], index = [], v = new THREE.Vector3();
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < columns; i++) {
      const u = 2 * i / (columns - 1) - 1, t = 2 * j / (rows - 1) - 1;
      const y = t * h / 2, over = Math.max(0, Math.abs(y) - h / 2 + r);
      const x = u * (w / 2 - r + Math.sqrt(Math.max(0, r * r - over * over)));
      const p = 2 * x / w, q = 2 * y / h;
      position.push(x, y + .151, .1825 + .0125 * (1 - p * p) * (1 - q * q) ** .6);
      v.set(.10 * p + .10 * p ** 5, .12 * q + .14 * q ** 5, 1).normalize().toArray(normal, normal.length);
      if (i && j) {
        const e = j * columns + i;
        index.push(e - columns - 1, e - columns, e, e - columns - 1, e, e - 1);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setIndex(index);
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3));
  return geometry;
}

// One soft pool grounds the body and both boots.
function contactMaterial(feet) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { feet },
    vertexShader: 'varying vec2 at; void main(){ at=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: /* glsl */`
      varying vec2 at;
      uniform vec4 feet[2];  // position, heading and height
      void main() {
        float shade = .30 * exp(-dot(at, at) * 7.);
        for (int i = 0; i < 2; i++) {
          vec2 d = at - feet[i].xy;
          float s = sin(feet[i].z), c = cos(feet[i].z), rise = feet[i].w;
          d = vec2(c * d.x - s * d.y, s * d.x + c * d.y - .036);
          vec2 edge = max(abs(d) - vec2(.055, .10), 0.);
          shade = max(shade, .78 * exp(-dot(edge, edge) * 900. / (1. + 60. * rise)) / (1. + 22. * rise));
        }
        float fade = 1. - smoothstep(.40, .62, length(at));
        gl_FragColor = vec4(.003, .007, .014, shade * fade);
      }`,
  });
}

// Feet belong to the deck. A planted boot keeps its world position until its turn
// to swing, then travels to where the hip will be. Pure state, no scene objects.
export function createStepper(spread = .099) {
  const feet = [1, -1].map(side => ({ side, x: 0, z: 0, yaw: 0, pitch: 0, lift: 0, swing: -1, start: 0, fromX: 0, fromZ: 0, fromYaw: 0, fromPitch: 0 }));
  const gait = { feet, cycle: .03, duty: .6, speed: 0, turn: 0, surge: 0, drift: 0, stepping: false };
  let lastX, lastZ, lastYaw = 0, vx = 0, vz = 0;

  function plant(foot, x, z, yaw) {
    foot.x = x + foot.side * spread * Math.cos(yaw);
    foot.z = z - foot.side * spread * Math.sin(yaw);
    foot.yaw = yaw;
    foot.pitch = foot.lift = 0;
    foot.swing = -1;
  }
  const strayed = (foot, x, z, yaw) => Math.hypot(
    x + foot.side * spread * Math.cos(yaw) - foot.x, z - foot.side * spread * Math.sin(yaw) - foot.z);

  function update(x, z, yaw, dt) {
    const step = clamp(dt, 0, .1);
    if (lastX === undefined || Math.hypot(x - lastX, z - lastZ) > .55) {
      for (const foot of feet) plant(foot, x, z, yaw);
      vx = vz = gait.speed = gait.turn = gait.surge = gait.drift = 0;
      gait.cycle = .03;
      gait.stepping = false;
      lastX = x; lastZ = z; lastYaw = yaw;
      return gait;
    }
    if (!step) return gait;
    const oldX = vx, oldZ = vz, sin = Math.sin(yaw), cos = Math.cos(yaw);
    vx = damp(vx, (x - lastX) / step, 20, step);
    vz = damp(vz, (z - lastZ) / step, 20, step);
    gait.turn = damp(gait.turn, wrap(yaw - lastYaw) / step, 12, step);
    const ax = (vx - oldX) / step, az = (vz - oldZ) / step;
    gait.surge = damp(gait.surge, ax * sin + az * cos, 7, step);
    gait.drift = damp(gait.drift, ax * cos - az * sin, 7, step);
    lastX = x; lastZ = z; lastYaw = yaw;
    const v = gait.speed = Math.hypot(vx, vz);

    const cadence = Math.max(gait.stepping && v < .6 ? 1.4 : 0, .95 + .75 * v - .055 * v * v);
    // A short leg can only cover .4 m of deck. Above a stroll that forces a
    // shorter support phase, until both boots leave the floor at a run.
    gait.duty = damp(gait.duty, Math.min(.6, .4 * cadence / Math.max(v, .01)), 14, step);
    const loose = gait.stepping ? .015 : .05, twist = gait.stepping ? .08 : .3;
    let astray = false;
    for (const foot of feet) {
      astray ||= foot.swing >= 0 || strayed(foot, x, z, yaw) > loose || Math.abs(wrap(foot.yaw - yaw)) > twist;
    }
    gait.stepping = v > .05 || astray;
    const push = Math.min(1, v * gait.duty / cadence / .3);
    if (gait.stepping) gait.cycle = (gait.cycle + step * cadence) % 1;
    for (const foot of feet) {
      const offset = foot.side < 0 ? .5 : 0;
      let p = (gait.cycle + offset) % 1;
      const gap = strayed(foot, x, z, yaw), spin = Math.abs(wrap(foot.yaw - yaw));
      if (foot.swing < 0 && gait.stepping) {
        const other = feet[foot.side < 0 ? 0 : 1];
        const stretched = other.swing < 0 && (gap > .33 || spin > .8);
        if (stretched || (p >= gait.duty && (v > .05 || gap > .012 || spin > .06))) {
          foot.swing = 0;
          foot.fromX = foot.x; foot.fromZ = foot.z; foot.fromYaw = foot.yaw; foot.fromPitch = foot.pitch;
          if (stretched) {
            gait.cycle = (gait.duty + 1 - offset) % 1;
            p = gait.duty;
          }
          foot.start = p;
        }
      }
      if (foot.swing < 0) {
        const s = p < gait.duty ? p / gait.duty : 0;
        foot.pitch = push * (.32 * (1 - smoothstep(s, 0, .16)) - .72 * smoothstep(s, .6, 1));
        foot.lift = 0;
        continue;
      }
      // The shared cycle lands both feet half a stride apart at any speed.
      const landed = p < foot.start, u = foot.swing = landed ? 1 : (p - foot.start) / (1 - foot.start);
      const left = ((landed ? 0 : 1) - p + .5 * gait.duty) / cadence;
      const heading = yaw + clamp(gait.turn * left, -.5, .5);
      const goalX = x + vx * left + foot.side * spread * Math.cos(heading);
      const goalZ = z + vz * left - foot.side * spread * Math.sin(heading);
      // Travel ends before the boot comes down, so a heel never skids in.
      const e = smoothstep(u, .05, .9);
      foot.x = lerp(foot.fromX, goalX, e);
      foot.z = lerp(foot.fromZ, goalZ, e);
      foot.yaw = foot.fromYaw + wrap(heading - foot.fromYaw) * e;
      foot.pitch = lerp(foot.fromPitch, .32 * push, smoothstep(u, .08, .85));
      const span = Math.hypot(goalX - foot.fromX, goalZ - foot.fromZ) + .12 * Math.abs(wrap(heading - foot.fromYaw));
      foot.lift = Math.min(.11, .012 + .11 * span) * Math.sin(PI * u ** .85) ** 1.5;
      if (u === 1) {
        foot.swing = -1;
        foot.lift = 0;
      }
    }
    if (!gait.stepping) gait.cycle = .03;
    return gait;
  }
  return { gait, update };
}

const link = .277, sole = .09, heel = -.088, ball = .13;

function buildBody(rig) {
  const { graphite, shadow, steel, lapis, inlay, brass, ivory, rubber, cyan, amber } = paints;
  const pelvis = rig.joint('Pelvis', null, 0, .59, 0);
  const torso = rig.joint('Torso', pelvis, 0, .085, 0);
  const head = rig.joint('Gimbal', torso, 0, .342, 0);
  const star = (size, waist) => Array.from({ length: 16 }, (_, i) => {
    const a = i * PI / 8 + PI / 2, r = i % 2 ? size * waist : size;
    return [r * Math.cos(a), r * Math.sin(a)];
  });
  // Rubber gaiters stretch between two joints, so a bend never opens a gap.
  function gaiter(bone, axis, from, to, radius, folds, options = {}) {
    const profile = [];
    for (let i = 0; i <= folds * 2; i++) {
      const t = i / (folds * 2);
      profile.push([lerp(from, to, t), (i % 2 ? .89 : 1) * lerp(radius[0], radius[1], t), i ? undefined : rubber, i % 2 ? .45 : 1.25]);
    }
    rig.turned(bone, axis, profile, { k: 5, caps: [false, false], ...options });
  }
  // A machined collar: dark satin land, 45 degree chamfers, one fine brass edge.
  const collar = (from, to, r, side = 1) => {
    const c = .003, low = side < 0 ? brass : graphite, high = side < 0 ? graphite : brass;
    return [[from, r - c, low], [from + c, r, graphite], [to - c, r, high], [to, r - c, graphite]];
  };

  // Pelvis and waist.
  rig.pod(pelvis, graphite, 'y', [[-.062, .240, .170, .07], [-.01, .322, .212, .085], [.045, .318, .206, .085], [.078, .262, .176, .075]], { edge: [.028, .02], k: 6, steps: 3 });
  rig.frame(pelvis, 'y', .322, .212, .085, [[.0145, -.003, brass], [.0155, .0008], [.0185, .0008], [.0195, -.003]]);
  rig.pod(pelvis, steel, 'z', [[.09, .082, .046, .014], [.1125, .078, .042, .013]], { edge: [.002, .003], k: 4, turns: 1, steps: 1, at: [0, .019, 0] });
  rig.block(pelvis, shadow, [0, .019, .1125], .046, .005, .0012);
  gaiter(pelvis, 'y', .066, .128, [.118, .112], 3, { blend: [torso, .068, .124] });

  // Ceramic chest. A dark frame stands on it and holds a sunk lapis field.
  rig.pod(torso, ivory, 'y', [[.030, .300, .212, .085], [.09, .356, .254, .098], [.185, .394, .282, .108], [.255, .372, .266, .104], [.296, .292, .212, .092]], { edge: [.03, .034], k: 7, steps: 6, turns: 4 });
  rig.frame(torso, 'z', .283, .216, .055, [[.085, .0140, graphite], [.1390, .0112], [.1500, .0105], [.1535, .0070], [.1535, .0010, brass], [.1505, -.0020, shadow], [.1440, -.0020]], { at: [0, .163, 0] });
  rig.pod(torso, lapis, 'z', [[.07, .280, .213, .054], [.1465, .280, .213, .054]], { edge: [.002, .0004], k: 7, steps: 1, turns: 1, at: [0, .163, 0], pool: 1 });
  // Station emblem, drawn as an inlaid outline with a small lamp that follows her voice.
  rig.gem(torso, brass, 0, .192, .1466, star(.0500, .66), .0004);
  rig.gem(torso, lapis, 0, .192, .1468, star(.0455, .66), .0005);
  rig.gem(torso, brass, 0, .192, .1472, star(.0190, .62), .0004);
  rig.gem(torso, cyan, 0, .192, .1475, star(.0150, .62), .0016);
  // Stroked lettering stays crisp without fonts, texture requests or a DOM.
  const letters = [
    [[0,1,.5,0],[.5,0,1,1]],
    [[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],
    [[1,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,1,.47],[1,.47,.56,.47]],
    [[0,0,.5,1],[.5,1,1,0],[.19,.39,.81,.39]],
  ];
  letters.forEach((letter, i) => {
    for (const [a,b,c,d] of letter) {
      const dx = (c-a)*.020, dy = (d-b)*.026;
      rig.block(torso, ivory, [(i-1.5)*.035 + (a+c-1)*.010, .082 + (b+d)*.013, .1468, 0, 0, Math.atan2(dy,dx)],
        Math.hypot(dx,dy)+.0032, .0036, .0012);
    }
  });
  // Life support pack.
  rig.pod(torso, graphite, 'z', [[-.176, .222, .186, .046], [-.10, .262, .222, .055]], { edge: [.010, .01], k: 6, turns: 2, steps: 2, at: [0, .165, 0] });
  rig.frame(torso, 'z', .262, .222, .055, [[-.131, .0015, brass], [-.130, .0035], [-.127, .0035], [-.126, .0015]], { at: [0, .165, 0], k: 5 });
  rig.pod(torso, shadow, 'z', [[-.1768, .150, .108, .018], [-.168, .150, .108, .018]], { edge: .001, k: 4, turns: 1, steps: 1, at: [0, .150, 0] });
  for (let i = 0; i < 5; i++) rig.block(torso, steel, [0, .110 + i * .020, -.1765, .6, 0, 0], .138, .0035, .012);

  // Collar and neck.
  rig.turned(torso, 'y', [[.262, .126, ivory, .8], [.288, .1205], [.2965, .1165], [.2965, .1145, shadow], [.2950, .1145], [.2950, .1125, graphite], [.3000, .1125, brass], [.3030, .1095, graphite], [.3030, .1015], [.297, .099]], { k: 9, caps: [false, false] });
  gaiter(torso, 'y', .286, .352, [.0985, .076], 4, { k: 9, blend: [head, .292, .344] });

  // Head shell. A dark strap wraps the widest section and carries the one
  // engraved band, sunk between two brass edges.
  rig.pod(head, ivory, 'z', [[-.212, .496, .330, .124], [-.10, .521, .352, .128], [.045, .521, .352, .128], [.156, .508, .338, .12]],
    { edge: [.10, .062], k: 9, steps: 3, turns: 6, at: [0, .151, 0], pool: .82 });
  rig.frame(head, 'z', .521, .352, .128, [[-.0620, -.004, graphite], [-.0620, .0045], [-.0590, .0075], [-.0410, .0075, brass], [-.0385, .0050, shadow], [-.0385, .0030, inlay], [-.0145, .0030, shadow], [-.0145, .0050, brass], [-.0120, .0075, graphite], [.0060, .0075], [.0090, .0045], [.0090, -.004]],
    { at: [0, .151, 0], k: 8 });
  // Face bezel: a flat dark land between a bright outer chamfer and a fine inner one.
  // It stands above the glass edge, and its reveal closes under the glass.
  rig.frame(head, 'z', .484, .274, .072, [[.100, -.004, shadow], [.126, -.002], [.1340, .0100], [.1370, .0120], [.1370, .0140, graphite], [.1815, .0140, brass],
    [.1870, .0085, graphite], [.1870, -.0085, brass], [.1846, -.0109, shadow], [.1826, -.0145], [.1808, -.0195], [.1785, -.0320]],
    { at: [0, .151, 0], k: 9 });
  // Service hatch behind the head.
  rig.pod(head, graphite, 'z', [[-.219, .232, .102, .018], [-.200, .236, .106, .019]], { edge: [.003, .002], k: 5, turns: 1, steps: 1, at: [0, .15, 0] });
  rig.pod(head, shadow, 'z', [[-.2196, .150, .036, .006], [-.21, .150, .036, .006]], { edge: .0004, k: 3, turns: 1, steps: 1, at: [0, .15, 0] });
  rig.block(head, cyan, [0, .151, -.2200, 0, PI, 0], .112, .006, .002);
  // Fasteners sunk flush with the hatch, each with a dark drive slot.
  for (const x of [-.098, .098]) for (const y of [.115, .185]) {
    rig.turned(head, 'z', [[-.2200, .0032, steel], [-.2194, .0038, shadow], [-.2194, .0052], [-.2170, .0052]], { k: 3, at: [x, y, 0], caps: [true, false] });
    rig.block(head, shadow, [x, y, -.2200, 0, PI, x * 9], .0050, .0011, .0006);
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const a = .06 + i * .17;
      rig.block(head, shadow, [s * (.148 + .1 * Math.sin(a)), .15, -.1115 - .1 * Math.cos(a), 0, PI - s * a, 0], .0060, .046, .004);
    }
  }

  // The aerial folds back while running. Its rod has its own joint and whips.
  const aerial = rig.joint('Aerial', head, .268, .176, -.068);
  const whip = rig.joint('Whip', aerial, 0, .062, 0);
  rig.turned(aerial, 'y', [[-.016, .016, graphite], [.010, .0165, brass], [.013, .0135], [.013, .0085, steel],
    [.030, .0092], [.034, .0078], [.038, .0088], [.042, .0074], [.046, .0084], [.050, .0070], [.064, .0052]], { k: 5 });
  rig.turned(whip, 'y', [[-.004, .0050, steel], [.068, .0034], [.068, .0080, brass], [.0705, .0080], [.0705, .0070, amber], [.079, .0112],
    [.0865, .0136], [.094, .0122], [.0995, .0066], [.101, 0]], { k: 5 });

  const sides = [];
  for (const s of [1, -1]) {
    rig.mirror(s);
    // Hearing port. A dark cup, a sunk lapis ring, then a fluted steel grille.
    const ear = { at: [0, .146, -.025], k: 7, caps: [false, false] };
    rig.turned(head, 'x', [[.226, .110, shadow], [.2635, .110], [.2635, .107, graphite], [.2830, .107], [.2860, .104], [.2860, .0945, brass], [.2835, .0920, lapis], [.2790, .0915], [.2790, .0800, brass], [.2815, .0775, graphite], [.2815, .0740], [.2780, .0735]], ear);
    rig.turned(head, 'x', [[.2790, .0740, steel], [.2830, .0560]], { ...ear, k: 9, flute: .30 });
    rig.turned(head, 'x', [[.2790, .0560, shadow], [.2850, .0560], [.2850, .0545, graphite], [.2870, .0525], [.2870, .0300, brass], [.2850, .0280, shadow], [.2790, .0270],
      [.2790, .0180], [.2790, .0170, amber], [.2825, .0150], [.2840, 0]], ear);

    const arm = rig.joint('Shoulder', torso, .229, .222, 0);
    const elbow = rig.joint('Elbow', arm, 0, -.221, 0);
    const hand = rig.joint('Gripper', elbow, 0, -.202, 0);
    const fingers = rig.joint('Fingers', hand, -.004, -.070, 0);
    gaiter(torso, 'x', .172, .216, [.044, .056], 2, { at: [0, .222, 0], blend: [arm, .176, .212] });
    // Pauldron with one brass hem and a slotted axle in a sunk well.
    rig.pod(arm, graphite, 'x', [[-.036, .150, .150, .068], [.010, .170, .160, .072], [.078, .146, .136, .062]], { edge: [.014, .040], k: 6, steps: 2, turns: 4, at: [0, .006, 0], pool: .8 });
    rig.frame(arm, 'x', .160, .154, .070, [[-.0265, -.003, brass], [-.0255, .0012], [-.0225, .0012], [-.0215, -.003]], { at: [0, .006, 0], k: 6 });
    rig.turned(arm, 'x', [[.070, .044, shadow], [.0785, .044], [.0785, .042, graphite], [.0820, .042], [.0845, .0395], [.0845, .0350, brass], [.0822, .0327, lapis],
      [.0795, .0325], [.0795, .0170, steel], [.0835, .0170], [.0855, .0150], [.0855, 0]], { k: 6, at: [0, .006, 0], caps: [false, false] });
    rig.block(arm, shadow, [.0857, .006, 0, 0, PI / 2, .5], .020, .0032, .0010);
    gaiter(arm, 'y', -.156, -.060, [.040, .047], 4);
    rig.turned(arm, 'y', [[-.190, .040, steel], [-.180, .0455], ...collar(-.180, -.150, .0485, -1), [-.146, .0425]], { k: 5 });
    // Elbow barrel, then a flared gauntlet.
    rig.turned(elbow, 'x', [[-.050, .030, shadow], ...collar(-.050, -.040, .0435, -1), [-.040, .0415, steel], [.040, .0415], ...collar(.040, .050, .0435),
      [.050, .0325, graphite], [.047, .0300, shadow], [.047, .0125, steel], [.0515, .0115], [.0515, 0]], { k: 6, caps: [true, false] });
    rig.pod(elbow, ivory, 'y', [[-.187, .114, .124, .046], [-.140, .122, .134, .050], [-.080, .106, .118, .046], [-.030, .078, .088, .036]], { edge: [.012, .018], k: 6, steps: 3 });
    rig.pod(elbow, graphite, 'x', [[.046, .044, .088, .014], [.0650, .038, .082, .012]], { edge: [.002, .003], k: 4, turns: 1, steps: 1, at: [0, -.122, 0] });
    rig.block(elbow, brass, [.0651, -.122, 0, 0, PI / 2, 0], .0028, .050, .0008);
    rig.turned(elbow, 'y', [[-.206, .040, rubber], [-.202, .0475], ...collar(-.202, -.186, .0510)], { k: 5 });
    // Articulated glove: palm, knuckle guard, three fingers and a thumb.
    rig.pod(hand, steel, 'y', [[-.074, .046, .092, .020], [-.030, .056, .096, .024], [.004, .058, .070, .026]], { edge: [.008, .012], k: 4, steps: 2, turns: 2 });
    rig.pod(hand, graphite, 'x', [[.016, .086, .058, .018], [.036, .080, .052, .016]], { edge: [.002, .004], k: 4, turns: 1, steps: 1, at: [0, -.038, 0] });
    for (let i = -1; i <= 1; i++) {
      const long = i ? 0 : .004;
      rig.pod(fingers, ivory, 'y', [[-.036 - long, .024, .0255, .0105], [.004, .026, .0275, .0115]], { edge: [.004, .006], k: 3, turns: 1, steps: 1, at: [0, 0, i * .030] });
      rig.pod(fingers, rubber, 'y', [[-.038, .021, .0235, .0095], [.006, .021, .0235, .0095]], { edge: [.010, .004], k: 3, turns: 2, steps: 1, at: [-.0005, -.034 - long, i * .030, 0, 0, -.62] });
    }
    rig.pod(hand, ivory, 'y', [[-.034, .023, .025, .010], [.010, .027, .029, .012]], { edge: [.005, .008], k: 4, turns: 2, steps: 1, at: [-.018, -.030, .049, -.55, 0, -.25] });
    rig.pod(hand, rubber, 'y', [[-.030, .020, .022, .009], [.004, .020, .022, .009]], { edge: [.009, .004], k: 3, turns: 2, steps: 1, at: [-.027, -.055, .066, -.12, 0, -.5] });

    const thigh = rig.joint('Hip', pelvis, .099, 0, 0);
    const knee = rig.joint('Knee', thigh, 0, -link, 0);
    const foot = rig.joint('Ankle', knee, 0, -link, 0);
    gaiter(thigh, 'y', -.108, -.018, [.058, .066], 3);
    rig.pod(thigh, ivory, 'y', [[-.226, .116, .126, .048], [-.150, .142, .156, .058], [-.070, .126, .140, .055]], { edge: [.014, .032], k: 6, steps: 2 });
    rig.turned(thigh, 'y', [[-.246, .050, rubber], [-.234, .0555], ...collar(-.234, -.217, .0595)], { k: 5 });
    // Knee axle and guard.
    rig.turned(knee, 'x', [[-.062, .036, shadow], [-.062, .046, steel], [-.056, .0500], [.054, .0500], ...collar(.054, .066, .0470), [.066, .0350, graphite], [.0635, .0330, shadow], [.0625, .0170],
      [.0625, .0165, steel], [.0680, .0150], [.0680, 0]], { k: 6, caps: [true, false] });
    rig.pod(knee, graphite, 'z', [[.018, .112, .112, .034], [.080, .096, .094, .028]], { edge: [.004, .018], k: 6, turns: 2, steps: 1, at: [0, -.006, 0, .10], pool: .85 });
    rig.pod(knee, ivory, 'y', [[-.232, .106, .110, .044], [-.170, .138, .144, .055, 0, -.005], [-.100, .136, .144, .055, 0, -.007], [-.056, .108, .114, .045]], { edge: [.014, .022], k: 6, steps: 3 });
    rig.pod(knee, graphite, 'z', [[.040, .050, .112, .014], [.0730, .044, .106, .012]], { edge: [.002, .003], k: 4, turns: 1, steps: 1, at: [0, -.146, 0] });
    rig.block(knee, brass, [0, -.146, .0731], .0028, .070, .0008);
    rig.turned(knee, 'y', [[-.246, .044, shadow], [-.241, .0505], ...collar(-.241, -.224, .0540)], { k: 5 });
    gaiter(knee, 'y', -link + .012, -.240, [.050, .046], 2, { blend: [foot, -.243, -.262] });
    // Boot. The sole rolls up at the toe and heel to suit the gait.
    rig.sweep(foot, 'y', [[-.0900, .128, .196, .050, shadow, 0, .030], [-.0870, .150, .230, .060, , 0, .034], [-.0790, .166, .258, .066, , 0, .036], [-.0600, .170, .264, .068, , 0, .037], [-.0570, .166, .260, .066, , 0, .037]], { k: 7, caps: [true, false] });
    rig.frame(foot, 'y', .164, .256, .066, [[-.0560, 0, brass], [-.0550, .0025], [-.0520, .0025], [-.0510, -.001]], { at: [0, 0, .037] });
    rig.pod(foot, graphite, 'y', [[-.056, .160, .250, .064, 0, .036], [-.036, .160, .244, .066, 0, .034], [-.004, .142, .186, .064, 0, .012], [.030, .112, .124, .054, 0, -.002]], { edge: [.004, .016], k: 6, steps: 4, pool: .8 });
    rig.turned(foot, 'y', [[.016, .0560, shadow], [.024, .0560], ...collar(.024, .036, .0585), [.034, .0500, graphite]], { k: 6, caps: [false, false] });
    rig.pod(foot, steel, 'z', [[.128, .066, .016, .005], [.1615, .054, .014, .004]], { edge: [.002, .002], k: 3, turns: 1, steps: 1, at: [0, -.034, 0] });
    sides.push({ s, arm, elbow, hand, fingers, thigh, knee, foot });
  }
  rig.mirror(1);
  return { pelvis, torso, head, aerial, whip, sides };
}

const dart = i => .004 * Math.sin(i * 127.1);

// How far each part turns toward a bearing, in radians from the way she walks.
// Eyes and neck go first, then the trunk and hips follow. Directly behind her both
// ways round are equal, so the pull fades out there and the head cannot whip across.
export const NECK = 1.08;
export function turnToward(bearing, out = {}) {
  const size = Math.abs(bearing), side = Math.sign(bearing), hold = 1 - smoothstep(size, 2.2, 2.9);
  const spare = Math.max(0, size - .42);
  out.trunk = side * hold * Math.min(.38, .34 * spare);
  out.hips = side * hold * Math.min(.18, .15 * spare);
  out.look = side * hold * Math.min(size, NECK + Math.abs(out.trunk + out.hips) / Math.max(hold, 1e-6));
  return out;
}

export function createVega(scene) {
  const root = new THREE.Group();
  root.name = 'Vega';
  scene.add(root);
  const shared = {
    limb: { value: new THREE.Color(.34, .62, 1.05) }, house: { value: 1 }, lamp: { value: 1 },
  };
  const rig = createRig(root);
  const { pelvis, torso, head, aerial, whip, sides } = buildBody(rig);
  rig.finish(createFinish(shared), new THREE.Vector3(0, .74, 0), 1.02);

  const lids = new THREE.Vector4(1, 1, 0, 0), mouth = new THREE.Vector4(1, 1, 1, 1), gaze = new THREE.Vector3(0, 0, 1);
  const visor = new THREE.Mesh(visorGeometry(), visorMaterial({
    limb: shared.limb, house: shared.house, lamp: shared.lamp,
    lids: { value: lids }, mouth: { value: mouth }, gaze: { value: gaze },
  }));
  visor.name = 'Visor';
  head.add(visor);

  const prints = [new THREE.Vector4(), new THREE.Vector4()];
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.3).rotateX(-PI / 2), contactMaterial({ value: prints }));
  pool.position.y = .003;
  root.add(pool);

  const stepper = createStepper();
  const hip = new THREE.Vector3(), aim = new THREE.Vector3(), inverse = new THREE.Quaternion(), grip = new THREE.Quaternion();
  const share = { look: 0, trunk: 0, hips: 0 };
  const tilt = new THREE.Euler(0, 0, 0, 'YXZ');
  for (const { thigh } of sides) thigh.rotation.order = 'ZXY';
  head.rotation.order = 'YXZ';
  const sway = { pitch: -.5, roll: 0, dp: 0, dr: 0, bend: 0, db: 0 };
  let speech = 0, inflection = 0, pace = 0, worry = 0, joy = 0, awe = 0;
  let listening = 0, settled = 0, greeting = 0, greeted = false;
  let lookYaw = 0, lookPitch = .2, twist = 0, swivel = 0, height = .613, lastYaw = 0, lastPitch = 0, blinking = 1;

  // The aerial is a light spring carried by the head. Short substeps keep it
  // stable when a slow frame arrives.
  function spring(dt, pitch, roll, kick) {
    const count = Math.max(1, Math.ceil(dt / .016)), h = dt / count;
    for (let i = 0; i < count; i++) {
      sway.dp += h * (340 * (pitch - sway.pitch) - 8.5 * sway.dp + kick);
      sway.dr += h * (340 * (roll - sway.roll) - 8.5 * sway.dr);
      sway.db += h * (900 * (pitch - sway.pitch) * .5 - 900 * sway.bend - 9 * sway.db);
      sway.pitch += h * sway.dp;
      sway.roll += h * sway.dr;
      sway.bend += h * sway.db;
    }
  }

  function animate(time, dt, speed, talking, mood, viewer) {
    const step = clamp(dt, 0, .1);
    const p = root.position, yaw = root.rotation.y;
    const { feet, cycle, duty, turn, surge, drift } = stepper.update(p.x, p.z, yaw, step);
    pace = damp(pace, clamp(speed, 0, 4.6), 9, step);
    const walk = smoothstep(pace, .05, 1.2), run = smoothstep(pace, 1.9, 4.2), still = 1 - walk;
    speech = damp(speech, talking ? 1 : 0, 10, step);
    worry = damp(worry, clamp(mood?.alert ?? 0, 0, 1), 3, step);
    // She watches the birds all the way in, then keeps a quieter smile.
    const homing = mood?.homing ?? 0, arriving = homing > 0 && homing < 15.5;
    joy = damp(joy, homing > .6 ? arriving ? 1 : .72 : 0, 2.6, step);
    awe = damp(awe, arriving && !(homing > 6.2 && homing < 7.6) ? 1 : 0, 3.2, step);
    const dawn = mood?.dawn ?? .5;
    shared.limb.value.setRGB(lerp(.10, .34, Math.min(1, 2 * dawn)) + 1.1 * Math.max(0, dawn - .5), lerp(.24, .62, Math.min(1, 2 * dawn)) + .2 * Math.max(0, dawn - .5), lerp(.62, 1.05, Math.min(1, 2 * dawn)) - .7 * Math.max(0, dawn - .5));
    shared.house.value = 1 - .55 * worry;

    // Speech arrives as a gate, so let the mouth follow a quick syllable rhythm
    // and the eyes, hand and aerial settle more slowly after each phrase.
    const syllable = .5 + .3 * Math.sin(24 * time) + .2 * Math.sin(33 * time + .7);
    const pulse = speech * clamp(syllable * (.72 + .28 * Math.sin(5.1 * time)), 0, 1);
    inflection = damp(inflection, pulse, 6, step);
    const breath = Math.sin(1.75 * time), slow = Math.sin(.43 * time + .6 * Math.sin(.21 * time));

    // Attention. Glance at the seal while it holds, at the wings while the birds
    // arrive and otherwise at the pilot, on the move as well.
    // The camera supplies the eye position. The escort knows whether the
    // pilot is actually looking at Vega, including behind obstructions.
    const pilot = root.userData.pilot;
    const subject = viewer ?? pilot;
    const looking = (subject?.looking ?? pilot?.looking ?? !!viewer) === true &&
      Number.isFinite(subject?.x) && Number.isFinite(subject.y) && Number.isFinite(subject.z);
    let tx = looking ? subject.x : p.x + Math.sin(yaw);
    let ty = looking ? subject.y : 1.4;
    let tz = looking ? subject.z : p.z + Math.cos(yaw);
    const watch = worry * smoothstep(Math.sin(.9 * time - .4), .25, .7);
    if (mood?.lunar) {
      // There is no station seal to watch here. Hold the pilot's gaze.
      if (!looking) ty -= .20 * still * watch;
    } else {
      tx = lerp(tx, 0, watch); ty = lerp(ty, 3.2, watch); tz = lerp(tz, -3.7, watch);
    }
    tx = lerp(tx, .5 * Math.sin(.7 * time), awe); ty = lerp(ty, 2.75 + .2 * Math.sin(.5 * time), awe); tz = lerp(tz, -1.6, awe);
    const bearing = wrap(Math.atan2(tx - p.x, tz - p.z) - yaw);
    turnToward(bearing, share);
    const wantYaw = share.look, wantPitch = clamp(Math.atan2(ty - 1.19, Math.max(.4, Math.hypot(tx - p.x, tz - p.z))), -.45, .75);
    const follow = awe > .3 ? 4 : 7;
    lookYaw = damp(lookYaw, wantYaw + .035 * still * slow, follow, step);
    lookPitch = damp(lookPitch, wantPitch, follow, step);
    twist = damp(twist, share.trunk, follow, step);
    swivel = damp(swivel, share.hips, 3, step);

    // Once the eyes meet, cock the head towards the listening ear, then
    // relax into a smaller tilt. A held glance never restarts the gesture.
    const attentive = looking && time > 0
      ? still * (1 - speech) * (1 - worry) * (1 - joy) * (1 - smoothstep(Math.abs(bearing - lookYaw), .12, .42))
      : 0;
    listening = damp(listening, attentive, 5, step);
    settled = damp(settled, listening, 1.9, step);
    const interest = listening * (1 - .7 * settled);

    // Answer a deliberate glance once. Wait out a passing glance, and let
    // her finish a sentence without greeting again at each pause.
    if (!looking && listening < .1 && !greeting) greeted = false;
    const offer = !greeted && attentive > .8 && listening > .44 && settled < .68;
    if (greeting && !offer) greeted = true;
    greeting = time > 0 ? clamp(greeting + step * (offer ? 2.5 : -2.2), 0, 1) : 0;
    const salute = smoothstep(greeting, 0, 1);
    const bow = smoothstep(greeting, .46, 1);

    // Weight shifts over the planted boot. The trunk leans into a start, sits
    // back into a stop and banks through a turn.
    const beat = 2 * PI * (cycle - duty / 2), side = Math.cos(beat), reach = Math.cos(2 * PI * cycle);
    const push = clamp(surge * .032, -.17, .17), bank = clamp(-turn * pace * .028 - drift * .012, -.16, .16);
    const settle = still * (1 - .6 * joy);
    pelvis.position.x = .021 * side * walk * (1 - .5 * run) + .013 * slow * settle;
    pelvis.position.z = -.35 * push * .12;
    const bounce = joy * still * (arriving ? 1 : .3) * Math.max(0, Math.sin(6.6 * time)) ** 2;
    const target = .613 + .0025 * breath + .008 * Math.cos(2 * beat) * walk * (1 - 2.6 * run) - .014 * walk - .042 * run
      - .055 * Math.abs(push) - .012 * worry * still - .004 * Math.abs(slow) * settle + .010 * bounce;
    pelvis.rotation.set(.05 * walk + .07 * run + .35 * push, -.085 * reach * walk + swivel, .040 * side * walk + .5 * bank + .018 * slow * settle);

    height = damp(height, target, 22, step);
    let limit = height;
    for (const { s } of sides) {
      const foot = feet[s > 0 ? 0 : 1], a = foot.pitch, pivot = a > 0 ? heel : ball;
      const along = pivot - pivot * Math.cos(a) - sole * Math.sin(a);
      const dx = foot.x - p.x, dz = foot.z - p.z, c = Math.cos(yaw), n = Math.sin(yaw), heading = wrap(foot.yaw - yaw);
      const print = prints[s > 0 ? 0 : 1];
      print.set(c * dx - n * dz, n * dx + c * dz, heading, foot.lift);
      foot.ankleX = print.x + Math.sin(heading) * along;
      foot.ankleZ = print.y + Math.cos(heading) * along;
      foot.ankleY = sole * Math.cos(a) - pivot * Math.sin(a) + foot.lift;
      if (foot.swing >= 0) continue;
      const gapX = foot.ankleX - pelvis.position.x - s * .099, gapZ = foot.ankleZ - pelvis.position.z;
      limit = Math.min(limit, foot.ankleY + Math.sqrt(Math.max(.04, .304 - gapX * gapX - gapZ * gapZ)));
    }
    pelvis.position.y = limit;
    inverse.copy(pelvis.quaternion).invert();
    for (const { s, thigh, knee, foot: ankle } of sides) {
      const foot = feet[s > 0 ? 0 : 1];
      hip.set(s * .099, 0, 0).applyQuaternion(pelvis.quaternion).add(pelvis.position);
      aim.set(foot.ankleX, foot.ankleY, foot.ankleZ).sub(hip).applyQuaternion(inverse);
      const bend = Math.acos(Math.min(.9995, aim.length() / (2 * link)));
      thigh.rotation.set(-Math.atan2(aim.z, Math.hypot(aim.x, aim.y)) - bend, 0, Math.atan2(aim.x, -aim.y));
      knee.rotation.x = 2 * bend;
      grip.copy(pelvis.quaternion).multiply(thigh.quaternion).multiply(knee.quaternion).invert();
      ankle.quaternion.setFromEuler(tilt.set(-foot.pitch, prints[s > 0 ? 0 : 1].z, 0)).premultiply(grip);
    }

    torso.position.y = .085 + .0022 * breath;
    torso.rotation.set(.05 * walk + .10 * run + .65 * push + .010 * breath * still + .05 * worry * still - .06 * awe + .045 * bow,
      .17 * reach * walk + twist, -.055 * side * walk + .5 * bank - .022 * slow * settle);
    // The head stays level on a rocking trunk, however far it is turned.
    const carried = pelvis.rotation.y + torso.rotation.y;
    const nod = speech * (.040 * Math.sin(time * 5.3) + .022 * Math.sin(time * 8.7));
    tilt.set(-lookPitch + nod + .012 * breath + .05 * worry * still + .065 * bow,
      clamp(lookYaw + .030 * speech * Math.sin(1.9 * time), carried - NECK, carried + NECK),
      .035 * still * Math.sin(.61 * time) + .055 * speech * Math.sin(2.7 * time) + .10 * awe * Math.sin(.8 * time) + .14 * interest);
    grip.copy(pelvis.quaternion).multiply(torso.quaternion).invert();
    head.quaternion.setFromEuler(tilt).premultiply(grip);
    // Limit the gimbal after accounting for the turn of its parent joints.
    head.rotation.y = clamp(head.rotation.y, lastYaw - 5.5 * step, lastYaw + 5.5 * step);

    const bob = walk * Math.cos(2 * beat);
    spring(step, -.42 - .30 * walk - .25 * run - .38 * worry + .26 * joy + .34 * inflection, -.10 + .10 * worry + .05 * speech * Math.sin(time * 5),
      -26 * surge * .4 + 34 * bob + 60 * pulse - 24 * (head.rotation.x - lastPitch) / Math.max(step, .008));
    aerial.rotation.x = clamp(sway.pitch, -1.35, .25);
    aerial.rotation.z = clamp(sway.roll - .8 * (head.rotation.y - lastYaw), -.4, .3);
    whip.rotation.x = clamp(sway.bend * 1.6, -.5, .5);
    lastYaw = head.rotation.y;
    lastPitch = head.rotation.x;

    for (const { s, arm, elbow, hand, fingers } of sides) {
      const swing = s * reach * walk * (.38 + .30 * run);
      const beatOne = Math.sin(time * 3.1 + s * .8), beatTwo = Math.sin(time * 4.7 + s * 1.7);
      const gesture = speech * still * (s > 0 ? 1 : .42) * (1 - .5 * worry), lifted = joy * still;
      arm.rotation.set(.10 + swing - .5 * push - gesture * (.34 + .12 * beatOne) + .015 * breath - .30 * worry * still - lifted * (.62 + .10 * beatOne) + .12 * run,
        -s * (.22 * worry * still + .20 * lifted),
        s * (.105 + .03 * walk + .10 * gesture + .010 * breath - .02 * worry + .30 * lifted) + .4 * bank);
      elbow.rotation.x = -.30 - .22 * walk - .75 * run - .16 * Math.abs(swing) - gesture * (.82 + .24 * beatTwo) - 1.02 * worry * still - lifted * (1.15 + .16 * beatTwo);
      hand.rotation.set(gesture * (.22 * beatTwo - .15) + .25 * lifted, s * (gesture * (.55 + .2 * beatOne) + .5 * lifted), -s * (.06 + .16 * gesture - .30 * worry * still));
      fingers.rotation.z = -s * (.16 + .30 * walk + .34 * run + .42 * worry * still - .30 * gesture * (.6 + .4 * beatOne) - .42 * lifted);
      if (s > 0 && salute) {
        // Sweep the elbow out first so the gauntlet clears the enamel.
        // The palm turns inward and the fingertips rest over her star.
        arm.rotation.set(lerp(arm.rotation.x, -.38, salute), lerp(arm.rotation.y, -1.11, salute), lerp(arm.rotation.z, .70, salute));
        elbow.rotation.x = lerp(elbow.rotation.x, -1.65, salute);
        hand.rotation.set(lerp(hand.rotation.x, 0, salute), lerp(hand.rotation.y, 1.25, salute), lerp(hand.rotation.z, -.78, salute));
        fingers.rotation.z = lerp(fingers.rotation.z, -.23, salute);
      }
    }

    // Eyes lead the head, then make small quick fixations of their own.
    const slot = Math.floor(time / 1.37), settleIn = smoothstep(time / 1.37 - slot, 0, .05);
    const keen = (1 - .6 * speech) * (1 - .6 * worry);
    gaze.x = clamp((bearing * (1 - smoothstep(Math.abs(bearing), 2.2, 2.9)) - lookYaw) * .035, -.016, .016) + keen * lerp(dart(slot - 1), dart(slot), settleIn);
    gaze.y = clamp((wantPitch - lookPitch) * .030, -.010, .012) + .4 * keen * lerp(dart(slot + 40), dart(slot + 41), settleIn) + .003 * awe;
    const blink = Math.min(Math.abs(time % 4.91 - 3.71), Math.abs(time % 10.1 - 2.33), Math.abs(time % 10.1 - 2.61));
    // A large glance also closes the lids for a moment.
    blinking = damp(blinking, Math.abs(wantYaw - lookYaw) > .5 ? .25 : 1, 16, step);
    const open = Math.min(blinking, smoothstep(blink, .012, .095)) * (1 - .10 * worry + .06 * inflection);
    const smile = salute * (1 - speech) * (1 - worry) * (1 - joy);
    lids.set(open * (1 - .36 * interest), open, worry, joy * (1 - .6 * awe * (.5 + .5 * Math.sin(.9 * time))) + .42 * smile);
    gaze.z = lerp(lerp(1, -.35, worry), 1.75, joy) + .58 * smile;
    const wide = 1 + .2 * joy;
    mouth.set(wide + 4.2 * pulse, wide + 3.4 * pulse * (.75 + .25 * Math.sin(time * 23)),
      wide + 2.2 * pulse * (.7 + .3 * Math.sin(time * 19 + 1)), wide + .9 * pulse);
    shared.lamp.value = .85 + .75 * inflection + .25 * joy;
  }
  animate(0, 0, 0, false);
  return { root, animate };
}
