import * as THREE from 'three';
import { frieze, interlace, polygon, strands } from './girih.js';

// Tileable rolling marks in red (height) and green (roughness). A fixed seed
// keeps the machining visible at the rail without introducing frame noise.
function brushedMetal() {
  const size = 256;
  const pixels = new Uint8Array(size * size * 4);
  let seed = 317;
  function noise() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296 - .5;
  }
  for (let row = 0; row < size; row++) {
    const scratch = noise() * 36;
    const y = row * Math.PI * 2 / size;
    for (let col = 0; col < size; col++) {
      const x = col * Math.PI * 2 / size;
      const grain = scratch + 45 * noise();
      const wear = Math.sin(3 * x + Math.cos(5 * y)) * Math.sin(7 * y + 2 * Math.sin(x));
      const i = 4 * (row * size + col);
      pixels[i] = 128 + grain;
      pixels[i + 1] = 190 + grain + 23 * wear;
      pixels[i + 3] = 255;
    }
  }
  const texture = new THREE.DataTexture(pixels, size, size);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

// The shell casts no shadow map, so sunlight would pass straight through it.
// Trace each point back to the glass and keep only what the arch and the rail
// let in. The penumbra widens with distance, and scatter in the glass blurs the
// arch further so its shadow never cuts a hard line across the far wall.
export const windowSun = /* glsl */`
  float railShade(float d, float r, float soft) {
    return clamp(.5 + .5 * (r - abs(d)) / soft, 0., 1.) * min(1., r / soft);
  }
  float windowSun(vec3 p, vec3 sun) {
    float t = (p.z + 7.38) / max(-sun.z, .03);
    if (t < 0.) return 1.;
    vec2 q = p.xy + sun.xy * t;
    float soft = .006 + .006 * t, haze = soft + .0018 * t * t;
    vec2 d = abs(vec2(q.x, q.y + .0104 * q.x * q.x) - vec2(0., 2.94)) - vec2(5.82, 1.03);
    float edge = length(max(d, 0.)) + min(max(d.x, d.y), 0.) - 1.6;
    float bars = max(railShade(q.y - .99, .038, soft), railShade(q.y - .48, .017, soft));
    bars = max(bars, railShade(q.y - .923, .016, soft));
    bars = max(bars, railShade(mod(q.x + .758, 1.516) - .758, .036, soft) * step(q.y, .99));
    return (1. - smoothstep(-haze, haze, edge)) * (1. - .94 * bars);
  }
`;

// Insert the clip into the stock light loop so shadow maps still apply. The Sun
// is the last direct light; `after` sees its highlight apart from the lamps'.
export function clipSun(source, after = '') {
  return source.replace('#include <lights_fragment_begin>', THREE.ShaderChunk.lights_fragment_begin
    .replace('#if ( NUM_DIR_LIGHTS > 0 )', `vec3 lampGlare = reflectedLight.directSpecular, lampWash = reflectedLight.directDiffuse;
#if ( NUM_DIR_LIGHTS > 0 )`)
    .replace('getDirectionalLightInfo( directionalLight, directLight );', `
      getDirectionalLightInfo( directionalLight, directLight );
      if ( dot( geometryNormal, directLight.direction ) > 0. )
        directLight.color *= windowSun( vPlace, inverseTransformDirection( directLight.direction, viewMatrix ) );`)
    .replace('#if ( NUM_RECT_AREA_LIGHTS > 0 )', after + '\n#if ( NUM_RECT_AREA_LIGHTS > 0 )'));
}

// One material for the whole hall. Each vertex carries colour, contact shade,
// metalness, roughness and two kinds of light, so a region is a single draw.
function hallMaterial(uniforms) {
  const grain = brushedMetal();
  const material = new THREE.MeshStandardMaterial({
    vertexColors: true, metalness: 1, roughness: 1, roughnessMap: grain, bumpMap: grain, bumpScale: .3,
  });
  material.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('void main() {', `
        attribute vec4 finish;
        varying vec4 vFinish;
        varying vec3 vPlace;
        void main() {
          vFinish = finish;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`);
    shader.fragmentShader = clipSun(shader.fragmentShader
      .replace('void main() {', `
        uniform float service, siren, homing, daylight;
        uniform vec3 skylight, bounce;
        varying vec4 vFinish;
        varying vec3 vPlace;
        ${windowSun}

        // The tunnels sit outside the wall. Only their mouths admit the Sun.
        float hallSun(vec3 p, vec3 sun) {
          float past = (abs(p.x) - 8.) / max(-sun.x * sign(p.x), .01);
          vec2 mouth = p.yz + sun.yz * past - vec2(1.52, -5.73);
          if (p.y < 3.3 && abs(p.x) > 8.03 && p.z < -4. && dot(mouth, mouth) > 1.9) return 0.;
          return windowSun(p, sun);
        }

        // B's return is told overhead. The crown lights outward from its centre
        // and the ceiling star gains one lamp a second, from the window round.
        float welcome(vec3 p) {
          if (homing <= 0. || p.y < 5.3) return 0.;
          float crown = step(p.z, -6.44) * (1. - step(3.6, abs(p.x)));
          float star = step(length(p.xz + vec2(0., 1.)), 2.0) * step(6., p.y);
          float turn = fract(atan(p.x, -1. - p.z) / 6.2831853 + .03125);
          float due = mix(1.5 * abs(p.x), floor(turn * 16.), star);
          return max(crown, star) * smoothstep(0., 1., homing - due);
        }

        void main() {
          float arrived = welcome(vPlace);
          // Only the sixteen outer lamps wake from near dark. The centre is always lit.
          float wake = vPlace.y > 6. ? 17. * step(1.5, length(vPlace.xz + vec2(0., 1.))) : 4.;`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = vFinish.y * (.52 + .64 * roughnessFactor);`)
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vFinish.x;')
      .replace('#include <emissivemap_fragment>', `
        totalEmissiveRadiance += diffuseColor.rgb * vFinish.z * 8. * service * (1. + wake * arrived);
        totalEmissiveRadiance += vec3(1.9, .19, .045) * vFinish.w * siren;`)
      .replace('#include <lights_fragment_end>', `
        // Lamps hidden behind the gallery kerb and the purlins, and the sky
        // beyond the glass, as closed-form lights. Mirror x to share both sides.
        vec3 way = inverseTransformDirection(geometryNormal, viewMatrix);
        vec2 n = vec2(way.x * sign(vPlace.x), way.y);
        vec2 at = vec2(abs(vPlace.x), vPlace.y);
        vec2 kerb = vec2(8.02, 4.18) - at;
        vec2 cove = vec2(5.62, 5.3) - at;
        float lamps = .30 * max(dot(n, kerb), 0.) / (.05 + dot(kerb, kerb)) * smoothstep(4.12, 4.2, at.y);
        lamps += .36 * max(dot(n, cove), 0.) / (.09 + dot(cove, cove)) * smoothstep(5.0, 5.16, at.y) * step(at.x, 5.66);
        vec2 over = vec2(6.16, -6.4) - vPlace.yz;
        lamps += (.15 + .4 * arrived) * max(dot(way.yz, over), 0.) / (.05 + dot(over, over)) * step(vPlace.z, -6.44) *
                 step(5.3, at.y) * (1. - smoothstep(2.9, 4.6, at.x));
        lamps += .16 * arrived * step(6., at.y) * step(vPlace.z, 1.5) * step(-3.2, vPlace.z);
        // The bright patch of sky sits to port. Keep the aperture broad,
        // but let its reflection pick out the opposite edges of the vault.
        vec3 glass = vec3(-1.3 - .42 * vPlace.x, 2.1 - vPlace.y, -8.9 - vPlace.z);
        float span = dot(glass, glass);
        vec3 fill = vec3(1., .43, .1) * lamps * service * 3.;
        fill += skylight * max(dot(way, glass), 0.) * inversesqrt(span) * (30. / (14. + span));
        fill += bounce * (.5 - .5 * way.y) * (1. - smoothstep(-2., 6., vPlace.z));
        float threshold = vPlace.z + 3.72;
        fill += vec3(1.1, .07, .012) * siren * smoothstep(-.1, .5, -way.z * sign(threshold)) / (1. + 3. * threshold * threshold);
        irradiance += fill * PI;
        #include <lights_fragment_end>
        reflectedLight.indirectSpecular += fill * material.specularColor * .55;
        reflectedLight.indirectDiffuse *= vColor.a;
        reflectedLight.indirectSpecular *= vColor.a;`), `
        // Before sunrise the Sun only glints here. Its wash would grey the walls.
        reflectedLight.directDiffuse = lampWash + (reflectedLight.directDiffuse - lampWash) * daylight;`)
      .replace('windowSun( vPlace', 'hallSun( vPlace');
  };
  return material;
}

// Four-centred arch: a tight haunch, then a long shallow arc that meets its
// mirror at a low point. Listed from the apex down to the floor, x >= 0.
function fourCentred({ half, spring, radius, turn, apex }, crown = 12, haunch = 12, leg = 3) {
  const cx = half - radius, ux = Math.cos(turn), uy = Math.sin(turn);
  const px = cx + radius * ux, py = spring + radius * uy;
  const dx = -px, dy = apex - py;
  const wide = -(dx * dx + dy * dy) / (2 * (dx * ux + dy * uy));
  const mx = px - wide * ux, my = py - wide * uy;
  const top = Math.atan2(apex - my, -mx);
  const path = [];
  for (let i = 0; i <= crown; i++) {
    const a = top + (turn - top) * i / crown;
    path.push({ x: mx + wide * Math.cos(a), y: my + wide * Math.sin(a), nx: Math.cos(a), ny: Math.sin(a) });
  }
  path[0].x = 0;
  for (let i = 1; i <= haunch; i++) {
    const a = turn * (1 - i / haunch);
    path.push({ x: cx + radius * Math.cos(a), y: spring + radius * Math.sin(a), nx: Math.cos(a), ny: Math.sin(a) });
  }
  for (let i = 1; i <= leg; i++) path.push({ x: half, y: spring * (1 - i / leg), nx: 1, ny: 0 });
  return path;
}

const niche = (half, height) => fourCentred(
  { half, spring: height - .86 * half, radius: .62 * half, turn: 1.01, apex: height }, 4, 5, 1);

// Accumulate one region. Coordinates are world metres with x >= 0 to starboard;
// the port side reuses the same buffers through a mirrored mesh.
function createBatch() {
  const position = [], normal = [], uv = [], color = [], finish = [], index = [];

  function vertex(m, x, y, z, nx, ny, nz, shade = 1, lit = 1) {
    position.push(x, y, z);
    normal.push(nx, ny, nz);
    const ax = Math.abs(nx), ay = Math.abs(ny), az = Math.abs(nz);
    if (ax >= ay && ax >= az) uv.push(z, y);
    else if (ay >= az) uv.push(x, z);
    else uv.push(x, y);
    color.push(m.r, m.g, m.b, shade);
    finish.push(m.metal, m.rough, m.service * lit, m.siren);
    return position.length / 3 - 1;
  }

  // Flat quadrilateral. `out` is any direction on the visible side. Shade and
  // lamplight take one value, or one per corner to fade across the panel.
  function face(m, a, b, c, d, out, shade = 1, lit = 1) {
    const ux = c[0] - a[0], uy = c[1] - a[1], uz = c[2] - a[2];
    const vx = d[0] - b[0], vy = d[1] - b[1], vz = d[2] - b[2];
    let x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
    const length = Math.hypot(x, y, z);
    if (length < 1e-9) return;
    const flip = x * out[0] + y * out[1] + z * out[2] < 0;
    const k = (flip ? -1 : 1) / length;
    x *= k; y *= k; z *= k;
    const at = (value, i) => typeof value === 'number' ? value : value[i];
    const i = vertex(m, ...a, x, y, z, at(shade, 0), at(lit, 0));
    vertex(m, ...b, x, y, z, at(shade, 1), at(lit, 1));
    vertex(m, ...c, x, y, z, at(shade, 2), at(lit, 2));
    vertex(m, ...d, x, y, z, at(shade, 3), at(lit, 3));
    if (flip) index.push(i, i + 2, i + 1, i, i + 3, i + 2);
    else index.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }

  // Smooth strip between two rows of [x, y, z, nx, ny, nz].
  function strip(m, near, far, shadeNear = 1, shadeFar = shadeNear, litNear = 1, litFar = 1) {
    const first = position.length / 3;
    let flip = null;
    near.forEach((a, i) => {
      const b = far[i];
      vertex(m, ...a, shadeNear, litNear);
      vertex(m, ...b, shadeFar, litFar);
      if (!i) return;
      const p = near[i - 1], q = far[i - 1];
      if (flip === null) {
        const ux = b[0] - p[0], uy = b[1] - p[1], uz = b[2] - p[2];
        const vx = q[0] - a[0], vy = q[1] - a[1], vz = q[2] - a[2];
        const facing = (uy * vz - uz * vy) * a[3] + (uz * vx - ux * vz) * a[4] + (ux * vy - uy * vx) * a[5];
        if (Math.abs(facing) > 1e-12) flip = facing < 0;
      }
      const j = first + 2 * i;
      if (flip) index.push(j - 2, j + 1, j, j - 2, j - 1, j + 1);
      else index.push(j - 2, j, j + 1, j - 2, j + 1, j - 1);
    });
  }

  function box(m, x0, x1, y0, y1, z0, z1, hidden = '', shade = 1) {
    const sides = {
      r: [[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1],[1,0,0]],
      l: [[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],[-1,0,0]],
      t: [[x0,y1,z0],[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[0,1,0]],
      b: [[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],[0,-1,0]],
      f: [[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],[0,0,1]],
      k: [[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],[x1,y0,z0],[0,0,-1]],
    };
    for (const side in sides) if (!hidden.includes(side)) face(m, ...sides[side], shade);
  }

  function rod(m, a, b, r, sides = 8, caps = false) {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const length = Math.hypot(...d);
    d.forEach((v, i) => { d[i] = v / length; });
    const side = Math.abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0];
    const u = [d[1] * side[2] - d[2] * side[1], d[2] * side[0] - d[0] * side[2], d[0] * side[1] - d[1] * side[0]];
    const scale = 1 / Math.hypot(...u);
    u.forEach((v, i) => { u[i] = v * scale; });
    const v = [d[1] * u[2] - d[2] * u[1], d[2] * u[0] - d[0] * u[2], d[0] * u[1] - d[1] * u[0]];
    const near = [], far = [];
    for (let i = 0; i <= sides; i++) {
      const c = Math.cos(i * 2 * Math.PI / sides), s = Math.sin(i * 2 * Math.PI / sides);
      const n = [0, 1, 2].map(k => c * u[k] + s * v[k]);
      near.push([a[0] + r * n[0], a[1] + r * n[1], a[2] + r * n[2], ...n]);
      far.push([b[0] + r * n[0], b[1] + r * n[1], b[2] + r * n[2], ...n]);
    }
    strip(m, near, far);
    if (caps) for (const [ring, sign] of [[near, -1], [far, 1]]) {
      for (let i = 1; i < sides - 1; i += 2) {
        const out = d.map(k => k * sign);
        face(m, ring[0].slice(0, 3), ring[i].slice(0, 3), ring[i + 1].slice(0, 3),
          ring[Math.min(i + 2, sides)].slice(0, 3), out);
      }
    }
  }

  // Turn a moulding about a horizontal axis along x. Traverse it from the
  // outer edge toward the room, over the lip and down the throat.
  function turned(profile, y, z, sides) {
    for (let k = 1; k < profile.length; k++) {
      const a = profile[k - 1], b = profile[k];
      if (!b.m) continue;
      const dx = b.x - a.x, dr = b.r - a.r, length = Math.hypot(dx, dr);
      const near = [], far = [];
      for (let i = 0; i <= sides; i++) {
        const c = Math.cos(i * 2 * Math.PI / sides), s = Math.sin(i * 2 * Math.PI / sides);
        const n = [dr / length, -dx / length * s, -dx / length * c];
        near.push([a.x, y + a.r * s, z + (a.z ?? 0) + a.r * c, ...n]);
        far.push([b.x, y + b.r * s, z + (b.z ?? 0) + b.r * c, ...n]);
      }
      strip(b.m, near, far, a.shade ?? 1, b.shade ?? 1, b.lit?.[0] ?? 1, b.lit?.[1] ?? 1);
    }
  }

  // Sweep a moulding along an arch. `scale` swells or tapers it on the way.
  function sweep(path, z, profile, { faces = [-1, 1], scale = null } = {}) {
    for (const side of faces) {
      let [r, d] = profile[0];
      for (const [nextR, nextD, m, shade = 1] of profile.slice(1)) {
        const dr = nextR - r, dd = nextD - d, length = Math.hypot(dr, dd);
        const near = [], far = [];
        path.forEach((p, i) => {
          const [deep, wide] = scale ? scale(p, i) : [1, 1];
          // Close the mitre where the two halves meet at the apex.
          const nx = p.x ? p.nx : 0, ny = p.x ? p.ny : 1 / p.ny;
          const n = [-p.nx * dd / length, -p.ny * dd / length, side * dr / length];
          near.push([p.x + r * deep * nx, p.y + r * deep * ny, z + side * d * wide, ...n]);
          far.push([p.x + nextR * deep * nx, p.y + nextR * deep * ny, z + side * nextD * wide, ...n]);
        });
        if (m) strip(m, near, far, shade);
        r = nextR;
        d = nextD;
      }
    }
  }

  // Raised strap with sloped shoulders and mitred bends. Points are [u, v, lift]
  // in the plane that `place(u, v, height)` maps into the room.
  function strap(m, points, closed, place, width, height) {
    const count = points.length;
    const across = i => {
      const a = points[(i + count) % count], b = points[(i + 1) % count];
      const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
      return [(a[1] - b[1]) / length, (b[0] - a[0]) / length];
    };
    const rows = points.map(([u, v, lift = 0], i) => {
      const before = across(!closed && !i ? 0 : i - 1);
      const after = across(!closed && i === count - 1 ? i - 1 : i);
      let ox = before[0] + after[0], oy = before[1] + after[1];
      const length = Math.hypot(ox, oy);
      ox /= length; oy /= length;
      const k = width / 2 / Math.max(.34, ox * after[0] + oy * after[1]);
      return [[-1, 0], [-.56, 1], [.56, 1], [1, 0]].map(([s, up]) =>
        place(u + s * k * ox, v + s * k * oy, up * (height + lift)));
    });
    const [u, v] = points[0], base = place(u, v, 0);
    const out = place(u, v, 1).map((n, i) => n - base[i]);
    for (let i = 0; i < (closed ? count : count - 1); i++) {
      const a = rows[i], b = rows[(i + 1) % count];
      for (let k = 0; k < 3; k++) face(m, a[k], b[k], b[k + 1], a[k + 1], out);
    }
  }

  // Lift the strap over its partner at one crossing and tuck it at the next.
  function weave(m, list, place, width, height, rise) {
    for (const { points, closed, crossings } of list) {
      const path = [];
      const count = points.length - (closed ? 0 : 1);
      for (let i = 0; i < count; i++) {
        const [ax, ay] = points[i], [bx, by] = points[(i + 1) % points.length];
        const reach = .72 * width / Math.hypot(bx - ax, by - ay);
        path.push([ax, ay, 0]);
        let last = 0;
        for (const { at, over } of crossings) {
          if (Math.floor(at) !== i) continue;
          const t = at - i, lift = over ? rise : -rise;
          for (const s of [Math.max(t - reach, last + .02), Math.min(t + reach, .985)]) {
            if (s <= last) continue;
            path.push([ax + s * (bx - ax), ay + s * (by - ay), lift]);
            last = s;
          }
        }
      }
      if (!closed) path.push([...points.at(-1), 0]);
      strap(m, path, closed, place, width, height);
    }
  }

  // Eight and sixteen bit streams, four wide so every vertex stays aligned.
  function finishBatch() {
    const geometry = new THREE.BufferGeometry(), count = position.length / 3;
    const facing = new Int8Array(4 * count);
    for (let i = 0; i < count; i++) {
      for (let k = 0; k < 3; k++) facing[4 * i + k] = Math.round(127 * normal[3 * i + k]);
    }
    const tint = new Uint16Array(4 * count), skin = new Uint8Array(4 * count);
    for (let i = 0; i < 4 * count; i++) {
      tint[i] = 65535 * color[i] + .5;
      skin[i] = 255 * Math.min(1, finish[i]) + .5;
    }
    geometry.setIndex(index);
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
    geometry.setAttribute('normal', new THREE.BufferAttribute(facing, 4, true));
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geometry.setAttribute('color', new THREE.BufferAttribute(tint, 4, true));
    geometry.setAttribute('finish', new THREE.BufferAttribute(skin, 4, true));
    return geometry;
  }
  return { face, strip, box, rod, turned, sweep, strap, weave, finish: finishBatch };
}

// Static shell. All measurements are in metres. The window is an actual opening.
export function createRoom(scene) {
  const shell = new THREE.Group();
  shell.name = 'Perch • observation gallery';
  const uniforms = {
    service: { value: 1 }, siren: { value: 0 }, homing: { value: 0 }, daylight: { value: .3 },
    skylight: { value: new THREE.Color() }, bounce: { value: new THREE.Color() },
  };
  const material = hallMaterial(uniforms);
  const paint = (hex, metal, rough, service = 0, siren = 0) => {
    const { r, g, b } = new THREE.Color(hex);
    return { r, g, b, metal, rough, service: service / 8, siren };
  };
  const recess = paint(0x05090f, .3, .74);
  const graphite = paint(0x1a2432, .5, .5);
  const slate = paint(0x0e1621, .42, .58);
  const steel = paint(0x36465a, .7, .4);
  const lapis = paint(0x0a2a63, .3, .36);
  const gold = paint(0xe0a04a, .94, .28);
  const bronze = paint(0x8e5630, .85, .4);
  const honey = paint(0xffa643, .2, .4, .5);
  const amber = paint(0xffa13b, .1, .4, 4.6);
  const ice = paint(0x7bdce6, .1, .4, 1.1);
  const warning = paint(0x2b0d09, .2, .3, 0, 1);
  const glow = (power, hex = 0xffa13b) => paint(hex, .1, .5, power);

  const windowArch = { half: 7.42, spring: 3.6, radius: 1.6, turn: 1.45, apex: 5.57 };
  const windowHead = fourCentred(windowArch, 14, 12, 2);
  const ribArch = { half: 7.74, spring: 2.3, radius: 2.9, turn: 1.309, apex: 6.05 };
  const rib = fourCentred(ribArch, 14, 14, 5);
  // Height of the ceiling web, a hand above the ribs that carry it.
  const web = x => {
    let i = 1;
    while (i < rib.length - 1 && rib[i].x < x) i++;
    const a = rib[i - 1], b = rib[i];
    return a.y + (b.y - a.y) * (x - a.x) / (b.x - a.x) + .22;
  };

  // Splayed reveal between the window and the vault. u runs along the arch,
  // v across the slope from the glass, h toward the room.
  const splay = { rise: .66, run: .92, width: Math.hypot(.66, .92) };
  function onSplay(p, v, h) {
    const t = v / splay.width;
    const up = -h * splay.run / splay.width;
    return [p.x + (splay.rise * t + up) * p.nx, p.y + (splay.rise * t + up) * p.ny,
      -7.42 + splay.run * t + h * splay.rise / splay.width];
  }

  const front = createBatch(), bow = createBatch(), stern = createBatch(), crown = createBatch();

  function windowFrame() {
    // One quiet light sits deep in the throat, so the gold carries the edge.
    const halo = paint(0xffa643, .2, .4, .3);
    bow.sweep(windowHead, -7.7, [
      [.02, 0], [.02, .046, recess], [.008, .058, bronze], [.008, .084, halo], [-.006, .1, gold],
      [-.004, .15, slate], [.012, .18, bronze], [0, .2, gold], [0, .225, gold], [.02, .245, bronze],
      [.02, .28, recess], [.075, .28, recess], [.088, .292, gold], [.104, .292, gold], [.115, .28, bronze],
      [.62, .28, slate],
    ]);
    const upper = windowHead.filter(p => p.y > 3.6);
    // The reveal is calm lapis-black between two rolled edges.
    for (const [a, b, m, low, high] of [
      [.0, .05, bronze, 0, .035], [.05, .085, gold, .035, .035], [.085, .12, bronze, .035, 0],
      [.12, .2, recess, 0, 0], [.2, .214, gold, .006, .006], [.214, .93, slate, 0, 0],
      [.93, .944, gold, .006, .006], [.944, 1.02, recess, 0, 0], [1.02, 1.06, bronze, 0, .04],
      [1.06, 1.1, gold, .04, .04], [1.1, 1.132, bronze, .04, 0],
    ]) {
      const row = (v, h) => upper.map(p => {
        const tilt = (high - low) / (b - a), s = splay.rise / splay.width, c = splay.run / splay.width;
        const k = 1 / Math.hypot(1, tilt);
        const along = -tilt * k;
        return [...onSplay(p, v, h), p.nx * (along * s - k * c), p.ny * (along * s - k * c), along * c + k * s];
      });
      bow.strip(m, row(a, low), row(b, high));
    }
    // Close the pocket above the reveal for anyone standing at the rail.
    const near = [], far = [];
    for (const p of upper) {
      const [x, y] = onSplay(p, splay.width, 0);
      near.push([x, y, -6.47, 0, 0, -1]);
      far.push([x, Math.min(y, x < 5.85 ? web(x) : 5.2), -6.47, 0, 0, -1]);
    }
    bow.strip(recess, near, far);
    // Small lamps in the reveal keep time with the sill below.
    for (const x of [4.35, 5.5]) {
      const i = upper.findIndex(p => p.x > x);
      const p = upper[i];
      const at = (u, v, h) => onSplay({ x: p.x + u * p.ny, y: p.y - u * p.nx, nx: p.nx, ny: p.ny }, v, h);
      bow.strap(bronze, [[-.27, .566], [.27, .566]], false, at, .15, .03);
      bow.strap(amber, [[-.21, .566], [.21, .566]], false, at, .045, .042);
    }
  }

  // The crown: raised gold strapwork on lapis, computed rather than drawn.
  function cartouche() {
    const half = 2.94, end = 3.48, high = .5;
    const { half: a, spring, radius, turn, apex } = windowArch;
    const px = a - radius + radius * Math.cos(turn), py = spring + radius * Math.sin(turn);
    const wide = -(px * px + (apex - py) ** 2) / (2 * ((apex - py) * Math.sin(turn) - px * Math.cos(turn)));
    const mx = px - wide * Math.cos(turn), my = py - wide * Math.sin(turn);
    const place = (x, v, h) => {
      const nx = (Math.abs(x) - mx) / wide, ny = Math.sqrt(1 - nx * nx);
      return onSplay({ x, y: my + wide * ny, nx: Math.sign(x) * nx, ny }, v + .566, h);
    };
    const out = [0, -.81, .58];
    const reach = x => Math.abs(x) < half ? high : high * (end - Math.abs(x)) / (end - half);
    const cuts = [-end, -half, -2.2, -1.47, -.73, 0, .73, 1.47, 2.2, half, end];
    for (let i = 1; i < cuts.length; i++) {
      const l = cuts[i - 1], r = cuts[i];
      front.face(lapis, place(l, -reach(l), .012), place(r, -reach(r), .012),
        place(r, reach(r), .012), place(l, reach(l), .012), out);
    }
    const lift = (u, v, h) => place(u, v, h + .012);
    const rim = [[-half, -high], [0, -high], [half, -high], [end, 0], [half, high], [0, high], [-half, high], [-end, 0]];
    front.strap(gold, rim, true, lift, .05, .062);
    front.strap(bronze, rim.map(([u, v]) => [u * .985, v * .885]), true, lift, .016, .022);
    // Stretch the band by a twentieth so every strap ends under its border.
    front.weave(gold, interlace(frieze(7, .84, 1.12)), (u, v, h) => lift(u, 1.05 * v, h), .042, .036, .016);
    for (const s of [-1, 1]) front.strap(bronze, [[s * 2.955, -.445], [s * 2.955, .445]], false, lift, .03, .058);
    for (let i = -3; i <= 3; i++) {
      const star = polygon(8, i ? .062 : .078, i * .84, 0, Math.PI / 8);
      front.strap(i ? bronze : gold, star, true, lift, .022, .03);
      front.face(i ? honey : ice, ...[1, 3, 5, 7].map(k => lift(...star[k], .012)), out);
    }
    for (const s of [-1, 1]) front.strap(gold, polygon(4, .1, s * 3.16, 0), true, lift, .024, .03);
  }

  // Recess the diffuser behind a folded lip. The glass sits 35 mm proud of
  // the panel, at the light position used by the floor reflection.
  function footlight(batch, place, halfWidth, halfHeight) {
    const rim = (extra, depth) => {
      const w = halfWidth + extra, h = halfHeight + extra;
      return [place(-w, -h, depth), place(w, -h, depth), place(w, h, depth), place(-w, h, depth)];
    };
    const base = rim(.033, 0), lip = rim(.014, .046), glass = rim(0, .035);
    // Use the panel normal even on the short, steep ends of the hood.
    const origin = place(0, 0, 0), axis = place(0, 0, 1).map((v, i) => v - origin[i]);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      batch.face(bronze, base[i], base[j], lip[j], lip[i], axis, [.45, .45, 1, 1]);
      batch.face(gold, lip[i], lip[j], glass[j], glass[i], axis, [1, 1, .55, .55]);
    }
    batch.face(amber, ...glass, axis);
  }

  function sill() {
    front.box(slate, -7.5, 7.5, 0, .284, -8.1, -7.57, 'bk');
    front.box(steel, -7.5, 7.5, .262, .312, -8.12, -7.545, 'k');
    front.box(gold, -7.5, 7.5, .292, .311, -7.545, -7.522, 'k');
    for (let i = -6; i <= 6; i++) {
      const x = i * 1.18;
      front.box(graphite, x - .55, x + .55, .055, .235, -7.57, -7.525, 'kb');
      footlight(front, (u, v, d) => [x + u, .14 + v, -7.525 + d], .12, .022);
    }
    // Thin rails leave the horizon visible from standing eye height.
    for (const [height, radius, m, sides] of [[.99, .038, gold, 20], [.923, .016, bronze, 8], [.48, .017, steel, 8]]) {
      front.rod(m, [-7.78, height, -7.35], [7.78, height, -7.35], radius, sides);
    }
    for (let i = -5; i <= 5; i++) {
      const x = i * 1.516;
      front.rod(graphite, [x, 0, -7.35], [x, .982, -7.35], .032, 8);
      for (const [y, h, r, m] of [[0, .035, .11, slate], [.035, .1, .066, steel], [.14, .026, .07, gold], [.87, .1, .046, bronze]]) {
        front.rod(m, [x, y, -7.35], [x, y + h, -7.35], r, 10, y < .87);
      }
      front.rod(bronze, [x - .058, .99, -7.35], [x + .058, .99, -7.35], .048, 14);
      for (const s of [-1, 1]) front.rod(gold, [x + s * .046, .99, -7.35], [x + s * .067, .99, -7.35], .052, 16, true);
    }
  }

  // Main ribs grow from a wide foot, swell where they take the load, and
  // thin toward the apex.
  function mainRib(batch, z, sealed) {
    const scale = ({ y, x }) => {
      const load = Math.exp(-(((y - 4.3) / 1.25) ** 2));
      const foot = Math.max(0, 1 - y / .9);
      return [.86 + .75 * load * (x > 4 ? 1 : 0) + .1 * foot, 1 + .28 * foot * foot - .2 * Math.max(0, 1 - x / 7)];
    };
    batch.sweep(rib, z, [
      [.055, 0], [.055, .042, recess, .5], [.012, .056, bronze], [0, .07, gold], [0, .088, gold], [.012, .1, bronze],
      [.012, .2, graphite], [.045, .252, steel], [.05, .262, gold], [.07, .262, gold], [.08, .25, recess, .5],
      [.1, .25, recess, .5], [.108, .268, bronze], [.36, .268, graphite], [.372, .25, recess, .5],
      [.392, .25, gold], [.402, .232, recess, .5], [.72, .2, slate, .7],
    ], { scale });
    // A recessed lamp in each leg marks the way through at eye level.
    batch.box(bronze, 7.735, 7.8, .92, 2.2, z - .058, z + .058, 'r');
    batch.box(amber, 7.726, 7.74, 1.0, 2.12, z - .017, z + .017, 'r');
    batch.box(steel, 7.7, 8.05, 0, .13, z - .4, z + .4, 'br');
    batch.box(gold, 7.712, 8.05, .13, .152, z - .385, z + .385, 'br');
    if (!sealed) return;
    // Separate hatched bars, dark until the lab is sealed. The unbroken arch of
    // them marks the line even where hue does not.
    for (let i = 1; i < rib.length; i++) {
      const a = rib[i - 1], b = rib[i];
      const length = Math.hypot(b.x - a.x, b.y - a.y);
      const steps = Math.max(1, Math.round(length / .42));
      for (let k = 0; k < steps; k++) {
        const p = (k + .16) / steps, q = (k + .84) / steps;
        if (a.y + (b.y - a.y) * p < .3) continue;
        const [deep, wide] = scale(a), [deepB, wideB] = scale(b);
        for (const side of [-1, 1]) {
          const at = (t, r) => {
            const d = deep + (deepB - deep) * t, w = wide + (wideB - wide) * t;
            const nx = a.nx + (b.nx - a.nx) * t, ny = a.ny + (b.ny - a.ny) * t;
            return [a.x + (b.x - a.x) * t + r * d * nx, a.y + (b.y - a.y) * t + r * d * ny, z + side * (.268 * w + .006)];
          };
          const slant = .1 / length;
          batch.face(warning, at(p, .17), at(q, .17), at(q + slant, .235), at(p + slant, .235), [0, 0, side]);
        }
      }
    }
  }

  // Honeycomb cornice under the upper gallery. Every cell is two curved leaves
  // meeting at a crease; each tier hangs its points over the apexes below.
  const leaf = [[0, 0], [.02, .3], [.09, .58], [.24, .82], [.5, 1]];
  function muqarnas(batch, from, to, count) {
    const width = (to - from) / count, tall = .28, reach = .27;
    const cup = glow(2.6, 0x2e1b12);
    for (let tier = 0; tier < 3; tier++) {
      const back = 7.98 - tier * reach, lip = back - reach, base = 3.2 + tier * tall, top = base + tall;
      const spine = y => back - reach * (1 - Math.sqrt(Math.max(0, 1 - y * y)));
      const cells = tier % 2 ? count + 1 : count;
      for (let i = 0; i < cells; i++) {
        const start = from + (i - (tier % 2) / 2) * width;
        for (const mirror of [0, 1]) {
          const z = s => Math.min(to, Math.max(from, start + (mirror ? 1 - s : s) * width));
          if (Math.abs(z(0) - z(.5)) < 1e-6) continue;
          for (let k = 1; k < leaf.length; k++) {
            const [s0, y0] = leaf[k - 1], [s1, y1] = leaf[k];
            const h0 = base + y0 * tall * .93, h1 = base + y1 * tall * .93;
            // Light gathers low in the crease and dies toward the lip.
            batch.face(cup, [lip, h0, z(s0)], [lip, h1, z(s1)], [spine(y1), h1, z(.5)], [spine(y0), h0, z(.5)],
              [-1, .2, 0], [1, 1, .5, .5], [.06, .06, (1 - y1) ** 2, (1 - y0) ** 2]);
            batch.face(graphite, [lip, h0, z(s0)], [lip, h1, z(s1)], [lip, top, z(s1)], [lip, top, z(s0)], [-1, 0, 0], [.7, .7, 1, 1]);
            const trim = s => s - .055 * (1 - s);
            if (s0) batch.face(bronze, [lip - .004, h0, z(s0)], [lip - .004, h1, z(s1)],
              [lip - .004, h1 + .016, z(trim(s1))], [lip - .004, h0 + .008, z(trim(s0))], [-1, 0, 0]);
          }
          batch.face(cup, [lip, base, z(0)], [back, base, z(.5)], [back, base, z(0)], [back, base, z(0)], [0, -1, 0], .8, [.1, .5, .3, .3]);
          if (!mirror && z(0) > from) batch.box(gold, lip - .012, lip + .016, base - .02, base + .03, z(0) - .012, z(0) + .012, 'r');
        }
      }
    }
  }

  // Upper gallery: kerb, rail, back wall and one lit doorway for scale. It is
  // carried above head height and nobody can reach it.
  function gallery(batch, from, to, cells, door) {
    const deck = 4.16;
    muqarnas(batch, from, to, cells);
    batch.box(graphite, 7.1, 8.42, 4.04, deck, from, to, 'r');
    batch.box(gold, 7.088, 7.1, deck - .034, deck - .012, from, to, 'r');
    batch.box(bronze, 7.088, 7.1, 4.052, 4.064, from, to, 'r');
    const posts = Math.max(2, Math.round((to - from) / .82));
    for (let i = 0; i <= posts; i++) {
      const z = from + .05 + (to - from - .1) * i / posts;
      batch.rod(steel, [7.16, deck, z], [7.16, deck + .92, z], .015, 6);
      batch.box(bronze, 7.125, 7.195, deck, deck + .04, z - .035, z + .035, 'b');
      if (i && i % 2) batch.box(amber, 7.078, 7.09, 4.082, 4.108, z - .12, z + .12, 'r');
    }
    for (const [y, r, m] of [[.92, .024, gold], [.62, .011, bronze], [.32, .011, bronze]]) {
      batch.rod(m, [7.16, deck + y, from + .03], [7.16, deck + y, to - .03], r, 6);
    }
    batch.face(slate, [8.34, deck, from], [8.34, deck, to], [8.34, 6.4, to], [8.34, 6.4, from], [-1, 0, 0]);
    const panels = Math.max(2, Math.round((to - from) / .8));
    for (let i = 1; i < panels; i++) {
      const z = from + (to - from) * i / panels;
      if (Math.abs(z - door) > .55) batch.box(graphite, 8.28, 8.34, deck, 6.2, z - .03, z + .03, 'rb');
    }
    const arch = niche(.36, 1.72);
    // Lamplight pools at the head of the door and falls away to the sill.
    const lamp = glow(1), light = v => .06 + .78 * (v / 1.72) ** 2;
    for (const s of [-1, 1]) for (let i = 1; i < arch.length; i++) {
      const a = arch[i - 1], b = arch[i];
      const at = (p, x, o) => [x, deck + p.y + o * (p.x ? p.ny : 1), door + s * (p.x + (p.x ? o * p.nx : 0))];
      for (const [low, high] of i === arch.length - 1 ? [[0, .33], [.33, .66], [.66, 1]] : [[0, 1]]) {
        const p = { ...a, y: b.y + (a.y - b.y) * high }, q = { ...b, y: b.y + (a.y - b.y) * low };
        batch.face(lamp, at(p, 8.33, 0), at(q, 8.33, 0), [8.33, deck + q.y, door], [8.33, deck + p.y, door],
          [-1, 0, 0], .5, [light(p.y), light(q.y), light(q.y) * 1.25, light(p.y) * 1.25]);
      }
      batch.face(bronze, at(a, 8.3, 0), at(b, 8.3, 0), at(b, 8.3, .06), at(a, 8.3, .06), [-1, 0, 0]);
    }
    for (const z of [door - .18, door, door + .18]) batch.box(slate, 8.29, 8.33, deck, deck + 1.66, z - .01, z + .01, 'rb');
    batch.box(slate, 8.29, 8.33, deck + .82, deck + .85, door - .36, door + .36, 'r');
    // Dark ceiling of the side aisle.
    batch.face(recess, [5.95, 5.36, from], [5.95, 5.36, to], [8.42, 6.34, to], [8.42, 6.34, from], [0, -1, 0], .35);
  }

  // An outer skin behind everything. Without it the sky shows past each rib,
  // because the orbit is painted wherever nothing else is drawn.
  function envelope() {
    bow.box(recess, 7.99, 8.42, 3.2, 6.4, -3.99, -3.45, 'rl');
    bow.face(recess, [8.42, 3.2, -7.42], [8.42, 3.2, -3.4], [8.42, 6.42, -3.4], [8.42, 6.42, -7.42], [-1, 0, 0], .5);
    bow.face(slate, [7.47, 3.2, -7.36], [8.42, 3.2, -7.36], [8.42, 6.42, -7.36], [7.47, 6.42, -7.36], [0, 0, 1], .7);
    bow.face(recess, [0, 6.42, -7.4], [8.42, 6.42, -7.4], [8.42, 6.42, -3.4], [0, 6.42, -3.4], [0, -1, 0], .5);
    stern.face(recess, [0, 6.42, -3.5], [8.42, 6.42, -3.5], [8.42, 6.42, 3.84], [0, 6.42, 3.84], [0, -1, 0], .5);
    stern.face(recess, [8.42, 0, -3.99], [8.42, 0, 3.84], [8.42, 6.42, 3.84], [8.42, 6.42, -3.99], [-1, 0, 0], .5);
    stern.face(recess, [7.98, 3.2, 1.45], [8.42, 3.2, 1.45], [8.42, 3.2, 3.84], [7.98, 3.2, 3.84], [0, -1, 0], .5);
    for (const z of [1.46, 1.98]) stern.box(slate, 7.95, 8.42, 0, 6.4, z - .012, z + .012, 'rtb');
    // Above the reveal, from its upper edge out to the skin.
    const near = [], far = [];
    for (const p of windowHead) {
      const [x, y] = onSplay(p, splay.width, 0);
      near.push([x, y, -6.52, 0, 0, 1]);
      far.push([x + (8.42 - x) * p.nx, y + (6.42 - y) * p.ny, -6.52, 0, 0, 1]);
    }
    bow.strip(recess, near.slice(0, 26), far.slice(0, 26), .5);
  }

  // Long octagonal coffers echo the crown. The narrower end points toward
  // the glass, with a steel return facing the window at the other end.
  const blueEnamel = paint(0x102b49, .26, .38);
  function vault(batch, from, to, columns, rows) {
    const down = [0, -1, 0];
    for (const [l, r] of columns) for (let j = 0; j < rows; j++) {
      const start = from + (to - from) * j / rows, end = from + (to - from) * (j + 1) / rows;
      function ring(inset, up) {
        const corner = (x, z) => [x, web(x) + up, z];
        const a = l + inset, b = r - inset, u = start + inset, v = end - inset;
        // A parallel inset shortens each 45 degree cut. The outer row is
        // square so its eight vertices meet the adjacent webs without gaps.
        const trim = (2 - Math.SQRT2) * inset;
        const tip = inset ? .56 - trim : 0, heel = inset ? .32 - trim : 0;
        const tipX = inset ? tip : .4, heelX = inset ? heel : .4;
        return [
          corner(a, u + tip), corner(a + tipX, u), corner(b - tipX, u), corner(b, u + tip),
          corner(b, v - heel), corner(b - heelX, v), corner(a + heelX, v), corner(a, v - heel),
        ];
      }
      let outer = ring(0, -.036);
      for (const [inset, up, m, low, high] of [
        [.092, -.036, graphite, .68, 1], [.114, -.03, gold, 1, .84],
        [.216, .088, steel, .9, .4], [.24, .122, recess, .6, .22],
      ]) {
        const inner = ring(inset, up);
        for (let k = 0; k < 8; k++) {
          const next = (k + 1) % 8;
          batch.face(m, outer[k], outer[next], inner[next], inner[k], down, [low, low, high, high]);
        }
        outer = inner;
      }
      // Shade the two folded sides into the reveal, leaving the centre clear.
      const [a, b, c, d, e, f, g, h] = outer;
      batch.face(blueEnamel, a, b, g, h, down, [.28, .43, .86, .42]);
      batch.face(blueEnamel, b, c, f, g, down, [.43, .43, .86, .86]);
      batch.face(blueEnamel, c, d, e, f, down, [.43, .28, .42, .86]);
    }
    const y = web(5.85);
    batch.box(graphite, 5.74, 5.98, y - .2, y + .12, from, to, 'tfk');
    batch.box(gold, 5.728, 5.74, y - .17, y - .15, from, to, 'rfk');
    batch.box(bronze, 5.76, 5.96, y - .214, y - .2, from, to, 'tfk');
    const count = Math.round((to - from) / .95);
    for (let i = 0; i < count; i++) {
      const z = from + (to - from) * (i + .5) / count;
      batch.box(amber, 5.835, 5.885, y - .222, y - .213, z - .11, z + .11, 't');
    }
  }

  function wall(batch, x, from, to, height, holes, m = slate) {
    const shape = new THREE.Shape([[from, 0], [to, 0], [to, height], [from, height]].map(p => new THREE.Vector2(...p)));
    for (const hole of holes) shape.holes.push(new THREE.Path(hole.map(p => new THREE.Vector2(...p))));
    const plate = new THREE.ShapeGeometry(shape);
    const p = plate.attributes.position, order = plate.index;
    for (let i = 0; i < order.count; i += 3) {
      const [a, b, c] = [0, 1, 2].map(k => { const j = order.getX(i + k); return [x, p.getY(j), p.getX(j)]; });
      batch.face(m, a, b, c, c, [-1, 0, 0]);
    }
    plate.dispose();
  }

  // Tall arched recess with a lamp hidden at its foot.
  function recessed(batch, z, half, height, low = .12) {
    const arch = niche(half, height - low);
    const outline = arch.map(p => [z + p.x, low + p.y]).concat(arch.slice(1).reverse().map(p => [z - p.x, low + p.y]));
    for (const s of [-1, 1]) for (let i = 1; i < arch.length; i++) {
      const a = arch[i - 1], b = arch[i];
      const at = (p, x, o = 0) => [x, low + p.y + o * (p.x ? p.ny : 1), z + s * (p.x + (p.x ? o * p.nx : 0))];
      batch.face(graphite, at(a, 7.98), at(b, 7.98), at(b, 8.32), at(a, 8.32), [-1, -soffit(a), -s * soffit(a)], [1, 1, .4, .4]);
      batch.face(gold, at(a, 7.972), at(b, 7.972), at(b, 7.972, .022), at(a, 7.972, .022), [-1, 0, 0]);
      batch.face(bronze, at(a, 7.975, .05), at(b, 7.975, .05), at(b, 7.975, .062), at(a, 7.975, .062), [-1, 0, 0]);
    }
    // The wash fades upward from the lamp and in from the jambs.
    const rows = [0, .12, .3, .6, 1.05, 1.7, height - low];
    const wash = glow(4.6, 0x2a170b), lit = y => 1.5 * Math.exp(-2.1 * y);
    for (let i = 1; i < rows.length; i++) for (const s of [-1, 1]) {
      const a = rows[i - 1], b = rows[i];
      batch.face(wash, [8.32, low + a, z], [8.32, low + a, z + s * half], [8.32, low + b, z + s * half], [8.32, low + b, z],
        [-1, 0, 0], [.7, .3, .3, .7], [lit(a), .35 * lit(a), .35 * lit(b), lit(b)]);
    }
    batch.box(gold, 8.306, 8.32, low + .3, 1.84, z - .008, z + .008, 'r');
    const flat = (u, v, h) => [8.318 - h, 2.02 + v, z + u];
    batch.strap(gold, polygon(8, .13, 0, 0, Math.PI / 8), true, flat, .018, .02);
    for (const turn of [0, Math.PI / 4]) batch.strap(bronze, polygon(4, .118, 0, 0, turn), true, flat, .014, .014 + .004 * turn);
    batch.box(bronze, 7.965, 8.3, low, low + .045, z - half, z + half, 'rb');
    batch.box(amber, 7.95, 7.972, low + .155, low + .195, z - half * .74, z + half * .74, 'r');
    batch.box(slate, 7.955, 8.02, low + .045, low + .14, z - half, z + half, 'rb');
    return outline;
  }
  const soffit = p => p.ny > .02 ? p.ny : .02;

  // Deep transfer tunnel. The mouth is a shell of overlapping leaves; lit rings
  // step away behind it and bend forward so the end stays out of sight.
  function tunnel() {
    const y = 1.52, z = -5.73, sides = 56;
    const hole = Array.from({ length: 48 }, (_, i) => {
      const a = i * Math.PI / 24;
      return [z + 1.52 * Math.cos(a), y + 1.515 * Math.sin(a)];
    });
    wall(bow, 7.98, -7.44, -3.98, 3.2, [hole]);
    bow.turned([
      { x: 7.98, r: 1.7 }, { x: 7.95, r: 1.69, m: bronze }, { x: 7.95, r: 1.665, m: gold }, { x: 7.965, r: 1.655, m: recess, shade: .5 },
      { x: 7.965, r: 1.635, m: recess, shade: .5 }, { x: 7.87, r: 1.625, m: bronze }, { x: 7.845, r: 1.6, m: gold }, { x: 7.845, r: 1.575, m: gold },
      { x: 7.862, r: 1.56, m: recess, shade: .5 }, { x: 7.862, r: 1.47, m: lapis }, { x: 7.845, r: 1.455, m: gold }, { x: 7.85, r: 1.43, m: gold },
      { x: 7.9, r: 1.415, m: bronze }, { x: 7.965, r: 1.415, m: recess, shade: .4 }, { x: 7.965, r: 1.32, m: recess, shade: .3 },
    ], y, z, sides);
    for (let i = 0; i < 16; i++) {
      const a = (i + .5) * Math.PI / 8;
      const cy = y + 1.515 * Math.sin(a), cz = z + 1.515 * Math.cos(a);
      if (cy < .03) continue;
      bow.rod(gold, [7.862, cy, cz], [7.846, cy, cz], .021, 6, true);
    }
    const leaves = 12, along = 7, across = 4, ember = glow(1.1, 0x7a4a22);
    for (let i = 0; i < leaves; i++) {
      const at = (u, v) => {
        const a = (i + u * 1.02) * 2 * Math.PI / leaves + .95 * v;
        const r = 1.41 - .27 * v ** .8 - .075 * u;
        return [7.95 + 1.15 * v, y + r * Math.sin(a), z + r * Math.cos(a), a];
      };
      const point = (u, v) => {
        const p = at(u, v), q = at(u + .02, v), w = at(u, v + .02);
        const e = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], f = [w[0] - p[0], w[1] - p[1], w[2] - p[2]];
        const n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]];
        const inward = n[1] * Math.sin(p[3]) + n[2] * Math.cos(p[3]) > 0 ? -1 : 1;
        const k = inward / Math.hypot(...n);
        return [p[0], p[1], p[2], n[0] * k, n[1] * k, n[2] * k];
      };
      for (let j = 0; j < across; j++) {
        const u = j / across, w = (j + 1) / across;
        const near = [], far = [];
        for (let k = 0; k <= along; k++) { near.push(point(u, k / along)); far.push(point(w, k / along)); }
        bow.strip(j === across - 1 ? gold : bronze, near, far, .45 + .5 * u, .45 + .5 * w);
      }
      const lip = [], drop = [];
      for (let k = 0; k <= along; k++) {
        const v = k / along, p = at(1, v), a = p[3];
        const n = [0, Math.cos(a), -Math.sin(a)];
        lip.push([p[0], p[1], p[2], ...n]);
        const r = 1.41 - .27 * v ** .8 + .004;
        drop.push([p[0], y + r * Math.sin(a), z + r * Math.cos(a), ...n]);
      }
      bow.strip(ember, lip, drop, .9);
    }
    const bend = x => -.82 * THREE.MathUtils.smoothstep(x, 8.6, 14.6);
    const throat = [{ x: 9.1, r: 1.14, z: bend(9.1) }];
    for (let i = 0; i < 7; i++) {
      const x = 9.28 + i * .86, dim = .92 ** i, last = .8 ** i;
      const add = (dx, r, m, shade = 1) => throat.push({ x: x + dx, r, m, z: bend(x + dx), shade });
      add(0, 1.15, slate, .5 * dim);
      add(.02, 1.04, bronze, dim); add(.03, 1.02, gold, dim); add(.16, 1.02, bronze, .7 * dim); add(.18, 1.06, recess, .4);
      add(.185, 1.1, glow(3.2 * last), 1);
      add(.2, 1.15, recess, .5);
      // Each ring lights the liner behind it.
      throat.push({ x: x + .56, r: 1.15, m: glow(4.4 * last, 0x33200f), z: bend(x + .56), shade: .4 * dim, lit: [1, .1] });
    }
    throat.push({ x: 15.3, r: 1.1, m: recess, z: bend(15.3), shade: .3 }, { x: 15.3, r: .62, m: slate, z: bend(15.3), shade: .5 },
      { x: 15.3, r: .57, m: honey, z: bend(15.3) }, { x: 15.3, r: .01, m: recess, z: bend(15.3), shade: .5 });
    bow.turned(throat, y, z, 40);
    // A level walkway inside the tube gives the rings a scale.
    for (let i = 0; i < 8; i++) {
      const a = 9 + i * .78, b = a + .78, za = z + bend(a), zb = z + bend(b), top = .78;
      bow.face(slate, [a, top, za - .86], [b, top, zb - .86], [b, top, zb + .86], [a, top, za + .86], [0, 1, 0], .9 - .08 * i);
      for (const s of [-1, 1]) bow.face(glow(1.5 * .82 ** i), [a, top + .004, za + s * .62], [b, top + .004, zb + s * .62],
        [b, top + .004, zb + s * .65], [a, top + .004, za + s * .65], [0, 1, 0]);
    }
    bow.face(bronze, [9, .6, z - .86], [9, .78, z - .86], [9, .78, z + .86], [9, .6, z + .86], [-1, 0, 0]);
  }

  function exhibitsBay() {
    const holes = [-2.96, .96].map(z => recessed(stern, z, .33, 2.72));
    wall(stern, 7.98, -3.46, 1.46, 3.2, holes);
    for (const z of [-3.42, -2.5, .5, 1.42]) stern.box(graphite, 7.94, 7.98, 0, 3.2, z - .03, z + .03, 'rb');
  }

  // Open service bay: conduits, clamps and louvres in a real recess.
  function serviceBay() {
    const a = 1.98, b = 3.66;
    stern.face(recess, [8.4, 0, a], [8.4, 0, b], [8.4, 3.2, b], [8.4, 3.2, a], [-1, 0, 0]);
    stern.face(slate, [7.98, 0, b], [8.4, 0, b], [8.4, 3.2, b], [7.98, 3.2, b], [0, 0, -1], [1, .4, .4, 1]);
    stern.box(graphite, 7.965, 8.4, 0, .4, a, b, 'rb');
    stern.box(gold, 7.957, 7.965, .365, .377, a, b, 'r');
    footlight(stern, (u, v, d) => [7.965 - d, .29 + v, 2.82 + u], .24, .024);

    // The copper pair shares a saddle. Heavier risers have individual
    // collars bedded into the same wall rails, clear of the louvre blades.
    const enamel = paint(0xb7b4a4, .18, .42);
    const risers = [[2.2, .07], [3.38, .085]];
    for (const [z, r] of risers) stern.rod(steel, [8.2, .4, z], [8.2, 3.2, z], r, 10);
    for (const z of [2.4, 2.55]) stern.rod(bronze, [8.2, .4, z], [8.2, 3.2, z], .05, 10);
    for (const y of [.68, 2.72]) {
      stern.box(graphite, 8.23, 8.4, y - .065, y + .065, 2.065, 2.68, 'r');
      stern.box(graphite, 8.25, 8.4, y - .065, y + .065, 3.24, 3.54, 'r');
      for (const [z, r] of risers) {
        stern.rod(bronze, [8.2, y - .03, z], [8.2, y + .03, z], r + .015, 10, true);
      }
      for (const z of [2.325, 2.625]) {
        stern.box(steel, 8.155, 8.23, y - .037, y + .037, z - .016, z + .016, 'lr');
        stern.rod(gold, [8.115, y, z], [8.1, y, z], .014, 6, true);
      }
      stern.box(enamel, 8.11, 8.155, y - .038, y + .038, 2.3, 2.65);
    }
    for (let i = 0; i < 13; i++) {
      const y = .62 + i * .17;
      // Fold each blade back to a knife edge so it reads from below, too.
      const l = [8.1, y, 2.72], r = [8.1, y, 3.2];
      const lowL = [8.1, y - .021, 2.72], lowR = [8.1, y - .021, 3.2];
      const backL = [8.3, y + .13, 2.72], backR = [8.3, y + .13, 3.2];
      stern.face(graphite, l, r, backR, backL, [-1, 1, 0], [.9, .9, .15, .15]);
      stern.face(steel, l, r, lowR, lowL, [-1, 0, 0]);
      stern.face(slate, lowL, lowR, backR, backL, [0, -1, 0], [.65, .65, .15, .15]);
    }
    for (const z of [2.7, 3.22]) stern.box(steel, 8.06, 8.4, .53, 2.86, z - .02, z + .02, 'r');
  }

  // The hangar threshold stays open across the entire nine metre span.
  function threshold() {
    stern.box(slate, 4.5, 8.4, 0, 5.52, 3.835, 4.165, 'bt');
    stern.box(slate, 0, 8.4, 5.5, 6.34, 3.835, 4.165, 'tl');
    const corner = [];
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI / 2 * (1 - i / 10);
      corner.push({ x: 3.94 + .584 * Math.cos(a), y: 4.94 + .584 * Math.sin(a), nx: Math.cos(a), ny: Math.sin(a) });
    }
    for (let i = 1; i <= corner.length - 1; i++) {
      const p = corner[i - 1], q = corner[i];
      for (const side of [-1, 1]) stern.face(slate, [p.x, p.y, 4 + side * .165], [q.x, q.y, 4 + side * .165],
        [4.6, 5.6, 4 + side * .165], [4.6, 5.6, 4 + side * .165], [0, 0, side]);
    }
    const opening = [{ x: 0, y: 5.524, nx: 0, ny: 1 }, ...corner, { x: 4.524, y: 0, nx: 1, ny: 0 }];
    stern.sweep(opening, 4, [
      [.03, 0], [.03, .05, recess], [.01, .066, bronze], [.01, .08, honey], [0, .096, gold], [.004, .18, graphite],
      [.03, .232, steel], [.034, .244, gold], [.052, .244, gold], [.066, .23, recess], [.09, .23, recess],
      [.1, .246, bronze], [.27, .246, graphite], [.29, .22, gold], [.3, .16, recess],
    ]);
    // Gallery side of each pier: one tall blind arch and a slim lamp.
    const z = 3.72, arch = niche(1.02, 4.25), x = 6.42;
    stern.face(graphite, [4.8, 0, 3.835], [4.8, 5.5, 3.835], [8, 5.5, 3.835], [8, 0, 3.835], [0, 0, -1], .8);
    for (const s of [-1, 1]) for (let i = 1; i < arch.length; i++) {
      const a = arch[i - 1], b = arch[i];
      const at = (p, o, d) => [x + s * (p.x + (p.x ? o * p.nx : 0)), .16 + p.y + o * (p.x ? p.ny : 1), d];
      stern.face(slate, at(a, 0, 3.83), at(b, 0, 3.83), at(b, .09, z), at(a, .09, z), [0, 0, -1], [.5, .5, 1, 1]);
      stern.face(gold, at(a, .09, z), at(b, .09, z), at(b, .112, z), at(a, .112, z), [0, 0, -1]);
      stern.face(graphite, at(a, .112, z), at(b, .112, z), at(b, .22, z + .03), at(a, .22, z + .03), [0, 0, -1]);
      stern.face(slate, at(a, 0, 3.832), at(b, 0, 3.832), [x, .16 + b.y, 3.832], [x, .16 + a.y, 3.832], [0, 0, -1], [.5, .5, 1, 1]);
    }
    // Its panel repeats the crown's star at the scale of a hand.
    const plane = (u, v, h) => [x + u, 2.55 + v, 3.83 - h];
    const shield = [[-.62, -1.9], [.62, -1.9], [.62, .62], [0, 1.18], [-.62, .62]];
    stern.strap(gold, shield, true, plane, .02, .02);
    stern.strap(bronze, shield.map(([u, v]) => [u * .9, v * .96]), true, plane, .012, .012);
    stern.weave(gold, interlace(strands([{ points: polygon(8, .5), reach: 3 }], 1.12)), plane, .03, .026, .01);
    stern.strap(bronze, polygon(8, .56), true, plane, .02, .02);
    stern.box(bronze, x - .045, x + .045, .95, 1.85, 3.8, 3.832, 'f');
    stern.box(amber, x - .014, x + .014, 1.02, 1.78, 3.788, 3.8, 'f');
    stern.box(graphite, 4.85, 8, 0, .16, 3.66, 3.835, 'fb');
    stern.box(gold, 4.85, 8, .16, .176, 3.67, 3.835, 'fb');
    for (let i = 0; i <= 4; i++) {
      const l = i * .87 - .305, r = i * .87 + .305;
      stern.box(recess, Math.max(0, l - .05), r + .05, 5.93, 6.05, 3.78, 3.835, 'f');
      stern.box(i ? ice : amber, Math.max(0, l), r, 5.974, 6.008, 3.765, 3.78, 'f');
    }
  }

  // Over the dais the vault opens into a sixteen-point rosette. Lines leave
  // the rim at one angle and weave through each other to the lamp.
  function shamsa() {
    const y = 6.24, cz = -1, radius = 2.12, sides = 64;
    const down = [0, -1, 0];
    const at = (u, v, h) => [u, y - h, cz + v];
    const circle = (r, i) => [r * Math.cos(i * 2 * Math.PI / sides), r * Math.sin(i * 2 * Math.PI / sides)];
    const plate = new THREE.Shape([[-2.3, -2.46], [2.3, -2.46], [2.3, 2.46], [-2.3, 2.46]].map(p => new THREE.Vector2(...p)));
    plate.holes.push(new THREE.Path(Array.from({ length: sides }, (_, i) => new THREE.Vector2(...circle(2.24, i)))));
    const corners = new THREE.ShapeGeometry(plate), p = corners.attributes.position;
    for (let i = 0; i < corners.index.count; i += 3) {
      const [a, b, c] = [0, 1, 2].map(k => { const j = corners.index.getX(i + k); return [p.getX(j), 6.05, cz + p.getY(j)]; });
      crown.face(slate, a, b, c, c, down);
    }
    corners.dispose();
    const ring = (list) => {
      for (let k = 1; k < list.length; k++) {
        const [r0, h0] = list[k - 1], [r1, h1, m, shade] = list[k];
        const dr = r1 - r0, dh = h1 - h0, length = Math.hypot(dr, dh);
        const near = [], far = [];
        for (let i = 0; i <= sides; i++) {
          const [c, s] = circle(1, i);
          const n = [c * dh / -length, dr / length, s * dh / -length];
          near.push([r0 * c, h0, cz + r0 * s, ...n]);
          far.push([r1 * c, h1, cz + r1 * s, ...n]);
        }
        crown.strip(m, near, far, shade ?? 1);
      }
    };
    ring([[2.3, 6.05], [2.29, 5.98, bronze], [2.25, 5.96, gold], [2.21, 5.98, gold], [2.19, 6.03, recess, .5], [2.17, 6.03, honey],
      [2.15, 6.0, gold], [2.12, 6.0, gold], [2.1, 6.05, bronze], [2.1, y, slate, .6], [1.2, y, lapis, .6], [.5, y, lapis, 1]]);
    const outer = polygon(16, 2.09 / Math.cos(Math.PI / 16));
    crown.weave(gold, interlace(strands([{ points: outer, reach: 5 }], 1.1)), at, .062, .06, .024);
    const inner = polygon(16, 1.0, 0, 0, Math.PI / 16);
    crown.weave(bronze, interlace(strands([{ points: inner, reach: 4 }], 1.0)), at, .036, .04, .014);
    // A small lamp in every point of the star, held by a turned collar.
    const ready = glow(1.6, 0x5a3512);
    for (let i = 0; i < 16; i++) {
      const a = i * Math.PI / 8, u = 1.8 * Math.cos(a), v = 1.8 * Math.sin(a);
      const spin = polygon(8, .074, u, v, a);
      crown.strap(bronze, spin, true, at, .02, .034);
      crown.face(ready, ...[1, 3, 5, 7].map(k => at(...spin[k], .012)), down);
    }
    ring([[.52, y], [.5, y - .07, bronze], [.46, y - .1, gold], [.43, y - .09, gold], [.4, y - .02, recess, .5],
      [.33, y - .02, recess, .5], [.31, y - .16, bronze], [.27, y - .19, gold], [.24, y - .18, gold]]);
    const dish = [];
    for (const r of [.24, .13, .001]) dish.push(Array.from({ length: 25 }, (_, i) => {
      const a = i * Math.PI / 12;
      return [r * Math.cos(a), y - .18 + .05 * (r / .24) ** 2, cz + r * Math.sin(a), 0, -1, 0];
    }));
    crown.strip(glow(3), dish[0], dish[1], 1, 1, .2, .6);
    crown.strip(glow(3), dish[1], dish[2], 1, 1, .6, 1);
  }

  windowFrame();
  cartouche();
  sill();
  mainRib(bow, -3.72, true);
  tunnel();
  gallery(bow, -7.3, -3.99, 10, -5.45);
  vault(bow, -6.45, -3.99, [[0, 1.95], [1.95, 3.9], [3.9, 5.85]], 1);
  mainRib(stern, 1.72, false);
  exhibitsBay();
  gallery(stern, -3.45, 1.45, 15, -1);
  vault(stern, -3.45, 1.45, [[2.3, 4.05], [4.05, 5.85]], 2);
  gallery(stern, 1.99, 3.7, 5, 2.86);
  vault(stern, 1.99, 3.84, [[0, 2.925], [2.925, 5.85]], 1);
  serviceBay();
  threshold();
  shamsa();
  // Drawn last in each batch, so most of it is already hidden.
  envelope();

  for (const [name, batch, mirrored] of [
    ['window', front], ['bow', bow, true], ['stern', stern, true], ['rosette', crown],
  ]) {
    const geometry = batch.finish();
    for (const side of mirrored ? [1, -1] : [1]) {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.name = 'Gallery • ' + name;
      mesh.scale.x = side;
      mesh.receiveShadow = true;
      shell.add(mesh);
    }
  }
  scene.add(shell);

  const night = new THREE.Color(.05, .1, .24), limb = new THREE.Color(.2, .25, .42), day = new THREE.Color(1.15, .62, .26);
  const warm = new THREE.Color(.34, .17, .06);
  shell.update = (ambient, { dawn, alert, homing = 0 }) => {
    const rise = Math.max(0, 2 * dawn - 1);
    uniforms.service.value = 1 - .86 * alert - .15 * rise;
    uniforms.siren.value = alert;
    uniforms.homing.value = homing;
    uniforms.daylight.value = .3 + .8 * rise;
    if (dawn < .5) uniforms.skylight.value.lerpColors(night, limb, 2 * dawn);
    else uniforms.skylight.value.lerpColors(limb, day, rise);
    uniforms.bounce.value.copy(warm).multiplyScalar(rise);
  };
  shell.update(0, { dawn: .5, alert: 0 });
  return shell;
}
