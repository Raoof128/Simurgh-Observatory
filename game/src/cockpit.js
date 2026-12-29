import * as THREE from 'three';
import { locale, tr } from './locale.js';
import { compassSeat } from './key-bezel.js';
import { MARKERS } from './approach.js';
import { lunarSunDirection } from './lunar-light.js';
import { sunAt } from './sky.js';

const { clamp, lerp, smoothstep } = THREE.MathUtils;
const TAU = Math.PI * 2;

// One unit is a millimetre on the dashboard, 753 mm from the pilot's eye. At
// a vertical FOV of 64° that is also one pixel of the 941-high reference
// plates. Nearer and deeper parts are placed along the same sight lines.
const EYE = 753, YOKE = .64, HUB = -338;
const sight = (x, y, z) => {
  const k = (EYE - z) / EYE;
  return [x * k, y * k, z];
};
// The wheel hangs at 64% of the distance, where its own units read the same.
const reach = ([x, y, z]) => [x * YOKE, (y + HUB) * YOKE, z * YOKE + EYE * (1 - YOKE)];
const held = (x, y, z) => {
  const k = (EYE - z) / EYE;
  return new THREE.Vector3(x * k, (y + HUB) * k - HUB, z);
};

// Rig channels. Every moving part turns about its own pivot in the shader,
// so the cabin, wheel, needles and gloves share two opaque draws.
const STILL = [0, 0, 0, 0], WHEEL = [0, HUB * YOKE, 1, 1];
const CARD = 2, BRAKE = 3, LOAD = 4, LAMP = 5;

// colour, metalness, roughness, texture
const PLAIN = 0, HIDE = 1, CRACKLE = 2, TURNED = 3, STONE = 4, GLOVE = 5, CLOTH = 6, WORN = 7;
const skins = {
  black: [0x06070a, .2, .55, PLAIN], pit: [0x020204, 0, .95, PLAIN], well: [0x030406, .1, .8, HIDE],
  graphite: [0x191a20, .12, .58, HIDE], fascia: [0x14151a, .16, .54, HIDE],
  roll: [0x101218, .14, .42, HIDE], deck: [0x1c1d22, .82, .36, WORN],
  ivory: [0xb79d84, .04, .44, CRACKLE], lapis: [0x0a2768, .3, .2, STONE],
  gold: [0xc98a3c, .92, .26, PLAIN], gilt: [0xe8ae60, .92, .2, PLAIN],
  bronze: [0x7d4c26, .88, .33, PLAIN], turned: [0xd09a52, .9, .28, TURNED],
  glove: [0xffffff, .03, .6, GLOVE], cuff: [0x060b1a, .04, .66, CLOTH],
  sleeve: [0x0b1a45, .02, .78, CLOTH],
};

// The two trainers use the same dial and switch hardware. On the lander
// those parts have anodised collars, steel rims and machined aluminium caps.
const lunarSkins = {
  ...skins,
  fascia: [0x292d2e, .18, .64, HIDE], deck: [0x454a49, .55, .55, WORN],
  graphite: [0x333636, .38, .54, PLAIN], roll: [0x121619, .04, .72, HIDE],
  bronze: [0x565952, .72, .42, PLAIN], gold: [0x717676, .68, .4, PLAIN],
  gilt: [0x979c9a, .8, .34, PLAIN], turned: [0xafb2af, .79, .37, TURNED],
  enamel: [0xdadad1, .09, .47, PLAIN], safety: [0xc44728, .08, .56, PLAIN],
  cuff: [0x303636, .12, .68, CLOTH], sleeve: [0xb7b9b6, .03, .78, CLOTH],
};

function vectors(points) {
  return points.map(p => p.isVector3 ? p : new THREE.Vector3(p[0], p[1], p[2] ?? 0));
}
// Sampling by control point keeps matching edges of a panel in step.
function curve(points, count) {
  const path = new THREE.CatmullRomCurve3(vectors(points), false, 'centripetal');
  return Array.from({ length: count + 1 }, (_, i) => path.getPoint(i / count));
}
// The starboard half of a symmetric moulding, level where it meets the port.
function half(points, count) {
  const [, [x, y]] = points;
  const path = new THREE.CatmullRomCurve3(vectors([[-x, y], ...points]), false, 'centripetal');
  const start = 1 / points.length;
  return Array.from({ length: count + 1 }, (_, i) => path.getPoint(lerp(start, 1, i / count)));
}
// Positive distances lie to the right of the direction of travel.
function offset(path, distance) {
  return path.map((p, i) => {
    const a = path[Math.max(0, i - 1)], b = path[Math.min(path.length - 1, i + 1)];
    const x = b.x - a.x, y = b.y - a.y, l = Math.hypot(x, y) || 1;
    return new THREE.Vector3(p.x + y / l * distance, p.y - x / l * distance, p.z);
  });
}
const depth = (path, z) => path.map((p, i) => new THREE.Vector3(...sight(p.x, p.y, typeof z === 'function' ? z(i / (path.length - 1)) : z)));

export function flightFov(aspect) {
  return clamp(64 + (1.2 - aspect) * 35, 64, 95);
}

// The camera stays in its seat. A wide viewport sees at most tan(32°)
// vertically. Narrower screens see farther down but never reach .75 of
// the eye distance horizontally. Give both limits a margin for rounding.
// Each bit is one convex region outside every possible view. A triangle
// is safe to omit only when all three vertices share a bit.
function outsideCabin(x, y, depth) {
  if (depth <= 0 || Math.abs(y) <= .63 * depth) return 0;
  const side = y > 0 ? 1 : 2;
  const end = Math.abs(y) > 1.10 * depth ? side : 0;
  return Math.abs(x) > .76 * depth ? end | (side << (x > 0 ? 2 : 4)) : end;
}

// Collect the cabin into one geometry. The eye never leaves the seat, so
// faces that turn away from it through the whole travel of the wheel are
// dropped before upload.
function workshop(palette) {
  const parts = [];
  function add(skin, geometry, { rig = STILL, twin = true, shade, seam, axis } = {}) {
    if (!geometry.index) {
      geometry.setIndex(Array.from({ length: geometry.attributes.position.count }, (_, i) => i));
    }
    parts.push({ skin: palette[skin], geometry, rig, twin, shade, seam, axis });
  }
  function grid(skin, rows, options = {}) {
    const wide = rows[0].length, index = [];
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(rows.flat().flatMap(p => p.isVector3 ? p.toArray() : p), 3));
    for (let i = 0; i < rows.length - 1; i++) {
      for (let j = 0; j < wide - 1; j++) {
        const k = i * wide + j;
        index.push(k, k + 1, k + wide, k + wide, k + 1, k + wide + 1);
      }
    }
    geometry.setIndex(index);
    if (!options.outward) turnToEye(geometry);
    geometry.computeVertexNormals();
    if (options.loop) weld(geometry, rows.length, wide);
    add(skin, geometry, options);
  }
  // A smooth skin between two edges. Each step is a share of the way across
  // and a depth, so a separate call makes a crease.
  function sheet(skin, a, b, steps, options) {
    grid(skin, steps.map(([t, z]) => a.map((p, i) => sight(lerp(p.x, b[i].x, t), lerp(p.y, b[i].y, t), z))), options);
  }
  function bead(skin, path, radius, options = {}) {
    const track = new THREE.CatmullRomCurve3(vectors(path), Boolean(options.closed), 'centripetal');
    const steps = options.steps ?? (path.length > 24 ? path.length : path.length * 4);
    add(skin, new THREE.TubeGeometry(track, steps, radius, options.sides ?? 7, Boolean(options.closed)), options);
  }
  function polygon(skin, points, z, options) {
    const shape = new THREE.Shape(points.map(p => new THREE.Vector2(p.x ?? p[0], p.y ?? p[1])));
    const geometry = new THREE.ShapeGeometry(shape, 1);
    place(geometry, (x, y) => sight(x, y, z));
    add(skin, geometry, options);
  }
  function plaque(skin, points, front, thick, bevel, options) {
    const shape = new THREE.Shape(points.map(p => new THREE.Vector2(p.x ?? p[0], p.y ?? p[1])));
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: thick, bevelEnabled: true, bevelSegments: 2, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel,
    });
    const project = options?.project ?? sight;
    place(geometry, (x, y, z) => project(x, y, front - thick - bevel + z));
    geometry.computeVertexNormals();
    add(skin, geometry, options);
  }
  // Turned parts. The profile lists radius and height above the panel.
  function lathe(skin, x, y, z, profile, options = {}) {
    const geometry = new THREE.LatheGeometry(profile.map(([r, h]) => new THREE.Vector2(r, h)), options.sides ?? 48);
    geometry.rotateX(Math.PI / 2);
    if (options.knurl) {
      const p = geometry.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const k = 1 + (Math.floor(i / profile.length) % 2 ? options.knurl : 0);
        p.setXY(i, p.getX(i) * k, p.getY(i) * k);
      }
      geometry.computeVertexNormals();
    }
    const k = (EYE - z) / EYE;
    geometry.translate(x * k, y * k, z);
    // Texture space is centred on the axis for the turned finish.
    add(skin, geometry, { ...options, axis: [x * k, y * k] });
  }

  function finish() {
    const list = parts.flatMap(part => part.twin ? [part, { ...part, port: true }] : [part]);
    const vertices = list.reduce((n, { geometry }) => n + geometry.attributes.position.count, 0);
    const out = {
      position: new Float32Array(vertices * 3), normal: new Float32Array(vertices * 3), uv: new Float32Array(vertices * 2),
      color: new Float32Array(vertices * 3), finish: new Float32Array(vertices * 4), rig: new Float32Array(vertices * 4),
    };
    const outside = new Uint8Array(vertices);
    const index = [], colour = new THREE.Color();
    let base = 0;
    for (const { skin, geometry, rig, port, shade, seam, axis } of list) {
      const { position, normal } = geometry.attributes, flip = port ? -1 : 1;
      colour.set(skin[0]);
      const fluid = rig.length > 4;
      for (let i = 0; i < position.count; i++) {
        const k = base + i, x = position.getX(i), y = position.getY(i), z = position.getZ(i);
        const k2 = k * 2, k3 = k * 3, k4 = k * 4, tone = shade ? shade[i] : 1;
        out.position[k3] = x * flip; out.position[k3 + 1] = y; out.position[k3 + 2] = z;
        out.normal[k3] = normal.getX(i) * flip; out.normal[k3 + 1] = normal.getY(i); out.normal[k3 + 2] = normal.getZ(i);
        // One continuous hide runs across adjacent panels, laid out along the
        // sight lines so that no surface shows a stretched grain.
        if (rig === STILL) outside[k] = outsideCabin(x * flip, y, EYE - z);
        const grain = EYE / (EYE - z) / 95;
        out.uv[k2] = axis ? (x - axis[0]) / 20 : x * flip * grain;
        out.uv[k2 + 1] = axis ? (y - axis[1]) / 20 : y * grain;
        out.color[k3] = colour.r * tone; out.color[k3 + 1] = colour.g * tone; out.color[k3 + 2] = colour.b * tone;
        out.finish[k4] = skin[1]; out.finish[k4 + 1] = skin[2]; out.finish[k4 + 2] = skin[3]; out.finish[k4 + 3] = seam ? seam[i] : 99;
        for (let n = 0; n < 4; n++) out.rig[k4 + n] = rig[fluid ? i * 4 + n : n];
      }
      const order = geometry.index.array;
      for (let i = 0; i < order.length; i += 3) {
        const a = base + order[i], b = base + order[i + (port ? 2 : 1)], c = base + order[i + (port ? 1 : 2)];
        if (outside[a] & outside[b] & outside[c]) continue;
        if (seen(out, a, b, c)) index.push(a, b, c);
      }
      base += position.count;
    }
    for (const { geometry } of parts) geometry.dispose();
    const geometry = new THREE.BufferGeometry();
    for (const [name, array] of Object.entries(out)) {
      geometry.setAttribute(name, new THREE.BufferAttribute(array, array.length / vertices));
    }
    geometry.setIndex(index);
    return geometry;
  }
  return { add, grid, sheet, bead, polygon, plaque, lathe, finish };
}

function place(geometry, map) {
  const p = geometry.attributes.position;
  for (let i = 0; i < p.count; i++) p.setXYZ(i, ...map(p.getX(i), p.getY(i), p.getZ(i)));
}

// Twice the area of a triangle as the eye sees it; negative from behind.
function facing(ax, ay, az, bx, by, bz, cx, cy, cz) {
  const ux = bx - ax, uy = by - ay, uz = bz - az, vx = cx - ax, vy = cy - ay, vz = cz - az;
  return (uy * vz - uz * vy) * -ax + (uz * vx - ux * vz) * -ay + (ux * vy - uy * vx) * (EYE - az);
}
const corner = new Float64Array(9);
function seen({ position: p, rig }, a, b, c) {
  const i = a * 3, j = b * 3, k = c * 3;
  if (facing(p[i], p[i + 1], p[i + 2], p[j], p[j + 1], p[j + 2], p[k], p[k + 1], p[k + 2]) > 0) return true;
  if (!rig[a * 4 + 3] && !rig[c * 4 + 3]) return false;
  for (let turn = -.25; turn < .3; turn += .5) {
    for (let n = 0; n < 3; n++) {
      const v = n === 0 ? a : n === 1 ? b : c, angle = turn * rig[v * 4 + 3], cos = Math.cos(angle), sin = Math.sin(angle);
      const ox = rig[v * 4], oy = rig[v * 4 + 1], x = p[v * 3] - ox, y = p[v * 3 + 1] - oy;
      corner[n * 3] = ox + x * cos - y * sin;
      corner[n * 3 + 1] = oy + x * sin + y * cos;
      corner[n * 3 + 2] = p[v * 3 + 2];
    }
    if (facing(corner[0], corner[1], corner[2], corner[3], corner[4], corner[5], corner[6], corner[7], corner[8]) > 0) return true;
  }
  return false;
}
function turnToEye(geometry) {
  const p = geometry.attributes.position.array, order = geometry.index.array;
  let sum = 0;
  for (let i = 0; i < order.length; i += 3) {
    const a = order[i] * 3, b = order[i + 1] * 3, c = order[i + 2] * 3;
    sum += facing(p[a], p[a + 1], p[a + 2], p[b], p[b + 1], p[b + 2], p[c], p[c + 1], p[c + 2]);
  }
  if (sum < 0) for (let i = 0; i < order.length; i += 3) [order[i], order[i+1]] = [order[i+1], order[i]];
}
function weld(geometry, rows, wide) {
  const n = geometry.attributes.normal;
  for (let i = 0; i < rows; i++) {
    const a = i * wide, b = a + wide - 1;
    const x = n.getX(a) + n.getX(b), y = n.getY(a) + n.getY(b), z = n.getZ(a) + n.getZ(b), l = Math.hypot(x, y, z) || 1;
    n.setXYZ(a, x / l, y / l, z / l);
    n.setXYZ(b, x / l, y / l, z / l);
  }
}

// Red is pebbled grain, green the crackled joints of the pale leather, blue
// a woven thread and alpha the pyrite scattered through the lapis.
function hideMap() {
  const size = 256, cells = 9, data = new Uint8Array(size * size * 4);
  let seed = 314;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const scatter = n => Array.from({ length: n * n }, () => [random(), random()]);
  const coarse = scatter(cells), fine = scatter(40);
  function edges(points, n, x, y) {
    const u = x * n / size, v = y * n / size, cx = Math.floor(u), cy = Math.floor(v);
    let near = 9, next = 9;
    for (let j = -1; j <= 1; j++) {
      for (let i = -1; i <= 1; i++) {
        const [px, py] = points[((cy + j + n) % n) * n + (cx + i + n) % n];
        const dx = cx + i + px - u, dy = cy + j + py - v, d = Math.sqrt(dx * dx + dy * dy);
        if (d < near) { next = near; near = d; } else if (d < next) next = d;
      }
    }
    return next - near;
  }
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      data[i] = 255 * smoothstep(edges(fine, 40, x, y), 0, .5);
      data[i+1] = 255 * smoothstep(edges(coarse, cells, x, y), .01, .06);
      data[i+2] = 128 + 90 * Math.sin(x * TAU / 8) * Math.cos(y * TAU / 8) + 36 * (random() - .5);
      data[i+3] = random() > .994 ? 255 : 0;
    }
  }
  const map = new THREE.DataTexture(data, size, size);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.magFilter = THREE.LinearFilter;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.anisotropy = 4;
  map.generateMipmaps = true;
  map.needsUpdate = true;
  return map;
}

const rigging = /* glsl */`
  attribute vec4 rig;
  uniform float turns[6];
  vec2 swing(vec2 p) {
    float a = turns[int(rig.z + .5)] * rig.w, c = cos(a), s = sin(a);
    return vec2(c * p.x - s * p.y, s * p.x + c * p.y);
  }`;

// The dials light the leather around them. The outside world rolls across the
// polished edges, while the reflection of the console stays with the seat.
function upholstery(uniforms, lunar) {
  const material = new THREE.MeshStandardMaterial({ vertexColors: true, envMapIntensity: .55 });
  material.defines.USE_UV = '';
  if (lunar) material.defines.LUNAR_CABIN = 1;
  material.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        ${rigging}
        attribute vec4 finish;
        varying vec4 vFinish;
        varying vec4 vPlace;`)
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
        objectNormal.xy = swing(objectNormal.xy);`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        transformed.xy = rig.xy + swing(transformed.xy - rig.xy);
        vFinish = finish;
        vPlace = vec4(position, rig.w);`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', /* glsl */`#include <common>
        uniform sampler2D hide;
        uniform vec3 lampColour;
        uniform vec3 sunDirection, rimTint, beaconTint;
        uniform vec4 skyline;
        uniform vec4 beacon;
        varying vec4 vFinish;
        varying vec4 vPlace;
        // The shared room environment, fitted to its two softest levels. The cabin
        // covers half the screen, where looking it up per pixel is the largest cost.
        float room(vec3 d) {
          return max(.35, 1.04 + .02 * d.x + .706 * d.y + .439 * d.z + .297 * d.y * d.y - .48 * d.x * d.x);
        }
        // As in the sky shader, take a direction through the rotating seat
        // without translating it. Keep the aperture itself in view space.
        vec3 sunrise(vec3 r, float rough) {
          vec3 d = r * mat3(viewMatrix);
          float elevation = dot(skyline, vec4(d, 1.));
          float ahead = clamp(.3 - 2. * r.z, 0., 1.);
          float west = clamp(.32 - .91 * d.x, 0., 1.);
          float lobe = exp((dot(d, sunDirection) - 1.) * mix(150., 10., rough));
          float limb = exp(-abs(elevation) * mix(28., 7., rough));
          float sky = clamp(.07 + .35 * elevation, 0., .22);
          float passing = exp((dot(vec3(abs(d.x), d.y, d.z), beacon.xyz) - 1.) * mix(90., 12., rough)) * beacon.w;
          vec3 panel = lampColour * max(0., .16 - abs(r.y + .36));
          return rimTint * lobe * mix(9., 3.4, rough) + beaconTint * (4.6 * passing) +
            mix(panel, (limb + sky) * mix(vec3(.1, .3, .78), rimTint, west), ahead);
        }`)
      .replace('#include <color_fragment>', /* glsl */`#include <color_fragment>
        float kind = floor(vFinish.z + .5);
        vec4 grain = texture2D(hide, vUv * .92);
        float rise = 0., sheen = vFinish.y, metal = vFinish.x;
        if (kind == 1.) {
          rise = grain.r * .14;
          diffuseColor.rgb *= .84 + .2 * grain.r;
          sheen += .1 * (1. - grain.r);
        } else if (kind == 2.) {
          vec4 broad = texture2D(hide, vUv * .52);
          rise = broad.g * .4 + grain.r * .05;
          diffuseColor.rgb *= mix(vec3(.52, .42, .35), vec3(1.), broad.g) * (.93 + .09 * grain.r);
          sheen += .22 * (1. - broad.g);
        } else if (kind == 3.) {
          // Concentric tool marks spread the highlight into opposed fans.
          float a = atan(vUv.y, vUv.x), r = length(vUv);
          float fan = .5 + .5 * cos(2. * a + 1.1);
          diffuseColor.rgb *= .62 + .75 * fan * fan + .05 * sin(r * 150.) * step(fwidth(r) * 150., 2.);
        } else if (kind == 4.) {
          vec4 cloud = texture2D(hide, vUv * .13 + .2);
          float vein = (1. - texture2D(hide, vUv * .31 + .06 * cloud.r).g) * cloud.r;
          diffuseColor.rgb *= .6 + .45 * cloud.r + .2 * grain.r;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.62, .4, .14), max(smoothstep(.15, .5, grain.a) * .7, vein * .3));
        } else if (kind == 7.) {
          float worn = texture2D(hide, vUv * vec2(.05, 1.1)).r * .6 + texture2D(hide, vUv * vec2(.03, .31) + .4).r * .4;
          sheen += .22 * (.62 - worn);
          diffuseColor.rgb *= .72 + .4 * worn;
          rise = .035 * worn;
        } else if (kind == 5.) {
          float s = vFinish.w, px = fwidth(s) + .0001;
          grain = texture2D(hide, vUv * 1.7);
          float pale = smoothstep(-px, px, s);
          #ifdef LUNAR_CABIN
            diffuseColor.rgb *= mix(vec3(.026, .03, .032), vec3(.7, .71, .66), pale) * (.8 + .28 * grain.r);
          #else
            diffuseColor.rgb *= mix(vec3(.012, .012, .017), vec3(.5, .4, .3), pale) * (.8 + .28 * grain.r);
          #endif
          float stitch = step(.38, fract((vUv.x + vUv.y) * 17.)) * (1. - smoothstep(.45, .45 + px, abs(s - 4.6)));
          float cord = 1. - smoothstep(1.25, 1.25 + px, abs(s));
          #ifdef LUNAR_CABIN
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.18, .2, .19) * vColor, max(cord, stitch * .7));
          #else
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.62, .37, .13) * vColor, max(cord, stitch * .7));
            metal = .72 * cord;
            sheen = mix(sheen, .32, cord);
          #endif
          rise = grain.r * mix(.24, .12, pale) + .9 * (1. - smoothstep(0., 2.4, abs(s))) + .25 * smoothstep(1.2, 4., abs(s));
        } else if (kind == 6.) {
          float s = vFinish.w, px = fwidth(s) + .0001;
          rise = grain.b * .12;
          diffuseColor.rgb *= .82 + .32 * grain.b;
          float cord = 1. - smoothstep(1., 1. + px, abs(abs(s) - 3.4));
          #ifdef LUNAR_CABIN
            diffuseColor.rgb *= 1. - .4 * cord;
          #else
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.62, .37, .13), cord);
            metal = mix(metal, .7, cord);
          #endif
          rise += cord * .5;
        }`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(sheen, .08, 1.);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = metal;')
      .replace('#include <normal_fragment_maps>', /* glsl */`
        {
          vec3 sx = dFdx(-vViewPosition) * 1000., sy = dFdy(-vViewPosition) * 1000.;
          vec3 across = cross(sy, normal), down = cross(normal, sx);
          float det = dot(sx, across);
          vec3 slope = sign(det) * (dFdx(rise) * across + dFdy(rise) * down);
          normal = normalize(abs(det) * normal - slope * 1.15);
        }`)
      .replace('#include <lights_fragment_maps>', /* glsl */`
        #ifdef USE_ENVMAP
          iblIrradiance += PI * envMapIntensity * room(geometryNormal);
          radiance += envMapIntensity * room(reflect(-geometryViewDir, geometryNormal));
        #endif`)
      .replace('#include <aomap_fragment>', /* glsl */`
        // Daylight comes in over the glareshield, so faces turned towards the
        // seat stand in the shade of the cabin and the footwell is dark.
        float exposed = mix(.2, 1.05, smoothstep(-.3, .85, normal.y - .25 * normal.x));
        exposed *= vPlace.w == 0. ? mix(.42, 1., smoothstep(-460., -150., vPlace.y)) : 1.;
        reflectedLight.indirectDiffuse *= exposed;
        reflectedLight.indirectSpecular *= exposed;
        // Low sun skims the glareshield as a warm sheen. It never reaches the
        // throats of the dials, which take their light from the face below.
        #ifdef LUNAR_CABIN
          if (kind == 7.) reflectedLight.directSpecular *= .45;
        #else
          if (kind == 7.) reflectedLight.directSpecular *= vec3(.62, .4, .24);
        #endif
        reflectedLight.directSpecular *= 1. - throat;
        reflectedLight.indirectSpecular *= 1. - throat;`)
      .replace('#include <emissivemap_fragment>', /* glsl */`
        vec3 toEye = normalize(vViewPosition);
        vec3 bounce = reflect(-toEye, normal);
        vec3 tint = mix(vec3(.045), diffuseColor.rgb, metalnessFactor);
        float graze = pow(1. - clamp(dot(normal, toEye), 0., 1.), 5.);
        totalEmissiveRadiance += sunrise(bounce, roughnessFactor) * (tint + (1. - tint) * graze * (1. - roughnessFactor) * .32);
        float throat = step(.9, vFinish.y);
        totalEmissiveRadiance += throat * vec3(.05, .026, .009) * (1. - smoothstep(0., 16., vPlace.z));
        if (vPlace.w == 0. && vPlace.z < 30. && throat == 0.) {
          vec2 p = vec2(abs(vPlace.x), vPlace.y);
          float light = exp(-max(0., length(vPlace.xy - vec2(0., -206.)) - 64.) * .1) * .8;
          light += exp(-max(0., length(p - vec2(149., -214.)) - 52.) * .1) * .7;
          light += exp(-max(0., length(p - vec2(295., -228.)) - 29.) * .12) * .6;
          vec3 lit = (diffuseColor.rgb + .006) * (1. - .86 * metalnessFactor);
          totalEmissiveRadiance += lit * vec3(1., .5, .17) * light * 1.7;
          float row = max(0., length(vec2(max(0., abs(p.x - 403.) - 28.), p.y + 322.)) - 9.);
          totalEmissiveRadiance += (lit + .004) * lampColour * exp(-row * .11) * 2.6;
        }`);
  };
  return material;
}

// A faceted wind rose. Opposite faces of every point differ in tone as well
// as angle, so the relief reads on cloth and in flat light.
function rose(shop, skin, radius, height, place, rig) {
  const points = [], shade = [];
  for (let i = 0; i < 8; i++) {
    const a = i * TAU / 8 + Math.PI / 2, long = radius * (i % 2 ? .62 : 1);
    const spot = (angle, r, h) => place(r * Math.cos(angle), r * Math.sin(angle), h);
    const top = spot(0, 0, height), tip = spot(a, long, height * .1);
    const right = spot(a - TAU / 16, radius * .25, height * .1), left = spot(a + TAU / 16, radius * .25, height * .1);
    points.push(...top, ...right, ...tip, ...top, ...tip, ...left);
    shade.push(.5, .5, .5, 1.1, 1.1, 1.1);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  geometry.computeVertexNormals();
  shop.add(skin, geometry, { rig, shade, twin: rig !== WHEEL });
}

// Lip and arch frame the view of the runway. Nothing may rise above the lip
// or stand inboard of the arch.
// Matched stations let the shield follow the three round instrument housings
// without pinching the strip of leather between their crests.
const lip = [[0,-104],[34,-109],[78,-125],[112,-122],[151,-119],[208,-130],[292,-142],[350,-147],[397,-149],[448,-150],[560,-159],[660,-176],[770,-201],[900,-235],[1170,-310],[1890,-360]];
const arch = [[514,-173],[588,-163],[636,-139],[689,-74],[749,78],[813,294],[880,558],[985,1010]];
const browTop = [[0,-118],[34,-124],[78,-142],[112,-139],[151,-136],[208,-148],[292,-159],[350,-174],[395,-195],[448,-232],[560,-250],[660,-266],[770,-300],[900,-362],[1070,-442],[1300,-560]];
const browFoot = [[0,-130],[34,-137],[78,-155],[112,-152],[151,-149],[208,-161],[292,-173],[344,-188],[388,-210],[442,-247],[545,-264],[628,-282],[700,-324],[775,-412],[880,-565],[1010,-800]];
const knee = [[0,-297],[70,-298],[200,-300],[252,-306],[330,-356],[420,-372],[490,-402],[560,-472],[640,-600],[800,-960]];
const quarter = [[1062,1010],[954,558],[884,294],[816,78],[766,-46],[750,-96],[757,-138],[788,-176],[846,-201],[930,-219],[1170,-292],[1890,-345]];

function demister({ sheet, polygon, lathe }) {
  // A bridge clamps the shielding down between the flight instruments and
  // the air outlet. Its flared foot seats against the padded edge below.
  const inner = curve([[388,-153],[398,-179],[407,-208]], 6);
  const outer = curve([[410,-155],[423,-184],[444,-226]], 6);
  sheet('roll', inner, outer, [[0,-25],[.12,-9],[.84,-7],[1,-26]]);
  sheet('bronze', inner, outer, [[.13,-8],[.2,-4],[.82,-4],[.88,-8]]);
  sheet('lapis', inner, outer, [[.22,-4],[.36,-1],[.7,-1],[.8,-4]]);
  lathe('gilt', 418, -199, 0, [[8,-2],[7,3],[5,3],[4,1],[0,1]], { sides: 12 });

  // Two folded vanes share a shadowed throat. Their upper edges catch the
  // same approaching pairs of lamps as the shield, even on low settings.
  const throat = [[438,-181],[454,-176],[641,-205],[662,-221],[650,-239],[633,-240],[468,-213],[453,-207]];
  polygon('bronze', throat, -16);
  polygon('black', [[442,-182],[455,-178],[640,-207],[659,-221],[649,-236],[633,-237],[469,-211],[455,-205]], -14);
  for (const [dy, left, right, tip] of [[0, 443, 649, 659], [-11, 449, 657, 651]]) {
    const back = curve([[left, -185 + dy], [535, -197 + dy], [right, -214 + dy]], 4);
    const front = curve([[left + 4, -192 + dy], [535, -204 + dy], [tip, -222 + dy]], 4);
    sheet('deck', back, front, [[0,-13],[.56,-6],[.8,-5],[1,-12]]);
    sheet('bronze', back, front, [[.55,-5],[.76,-4]]);
  }
}

// A folded glare shield sits over the removable instrument trays. Its top
// and the two straight glazing posts stay outside the original sight lines.
function lunarCabin({ sheet, polygon, plaque, lathe }) {
  const edge = vectors([[0,-113],[48,-113],[76,-129],[212,-132],[243,-146],[346,-150],
    [412,-156],[626,-175],[736,-208],[950,-260],[1170,-321],[1890,-366]]);
  const lip = edge.map(p => new THREE.Vector3(p.x, p.y - (p.x < 390 ? 13 : 19)));
  const foot = vectors([[0,-294],[222,-294],[327,-348],[502,-378],[699,-476],[1080,-850],[1890,-1020]]);
  sheet('deck', edge, lip, [[0,-108],[.56,-49],[.7,-20]]);
  sheet('roll', edge, lip, [[.7,-20],[.77,-3],[.91,4],[1,2]]);
  polygon('fascia', [...lip, ...foot.slice().reverse()], -3);
  polygon('well', [...foot, [1890,-1400], [0,-1400]], -46);
  sheet('roll', foot, offset(foot, 11), [[0,-3],[.32,6],[.8,6],[1,-12]]);
  plaque('deck', [[72,-319],[182,-319],[190,-328],[190,-882],[72,-882]], -30, 6, 2);
  for (const y of [-341,-365,-389]) polygon('black', [[85,y],[176,y],[176,y-10],[85,y-10]], -28);

  // A bonded black seal and a box section carry the two panes. The narrow
  // exposed flange turns into a broad mounting shoe below the window.
  const post = vectors([[660,-212],[710,-107],[773,95],[849,362],[1022,1010]]);
  const flange = offset(post, 52);
  sheet('roll', post, flange, [[0,-130],[.16,-70],[.28,-58],[1,-64]]);
  sheet('enamel', post, flange, [[.22,-57],[.34,-29],[.8,-29],[.89,-52]]);
  plaque('graphite', [[639,-203],[700,-131],[717,-110],[747,-110],[847,-243]], -21, 6, 3);
  for (const [x,y] of [[716,-133],[752,-170]]) {
    lathe('gilt', x, y, -21, [[9,0],[9,4],[6,4],[5,1],[0,1]], { sides: 6 });
  }

  // Bolted brake and load trays flank the black attitude instrument.
  plaque('graphite', [[78,-151],[207,-151],[222,-166],[222,-275],[213,-284],[78,-284]], -.5, 4, 2);
  for (const [x,y] of [[88,-163],[208,-166],[88,-272],[208,-272],[242,-267],[331,-264]]) {
    lathe('gilt', x, y, 0, [[4.5,0],[4.5,1.8],[2.5,1.8],[2,.5],[0,.5]], { sides: 10 });
  }
  // The outboard fairing surrounds a recessed defroster outlet. One short
  // patch of safety paint identifies the removable starboard cover.
  const fairing = [[407,-188],[628,-209],[770,-241],[1040,-312],[1040,-697],[780,-511],[640,-368],[580,-283],[431,-269],[407,-245]];
  plaque('enamel', fairing, 2, 6, 3);
  plaque('roll', [[433,-201],[633,-221],[669,-239],[658,-258],[456,-238],[433,-225]], 4, 4, 2);
  for (const dy of [0,-11]) {
    polygon('deck', [[447,-208+dy],[630,-227+dy],[645,-232+dy],[450,-213+dy]], 5);
  }
  polygon('safety', [[680,-229],[712,-236],[712,-267],[680,-260]], 3, { twin: false });
  for (const [x,y] of [[420,-207],[425,-243],[603,-273],[735,-272],[784,-347]]) {
    lathe('graphite', x, y, 2, [[6,0],[5,2],[3,2],[2,1],[0,1]], { sides: 12 });
  }
}

function cabin(shop) {
  const { sheet, bead, polygon, plaque, lathe } = shop;
  const edge = half(lip, 75), top = half(browTop, 75), foot = half(browFoot, 75), well = half(knee, 60);

  // Glareshield: a rolled lip, then a polished inlay running up to the hide.
  const inlay = edge.map((p, i) => p.clone().lerp(top[i], .34)), sill = edge.map((p, i) => p.clone().lerp(top[i], .86));
  sheet('roll', edge, inlay, [[-.02, -128], [.25, -112], [.7, -104], [1, -108]]);
  sheet('deck', inlay, sill, [[0, -106], [1, -20]]);
  sheet('roll', sill, top, [[0, -20], [.4, -8], [1, -10]]);
  bead('gilt', depth(edge, -122), 2.6);
  bead('bronze', depth(inlay, -105), 1.7, { sides: 5 });
  bead('bronze', depth(sill, -18), 1.3, { sides: 5 });
  demister(shop);

  // The hide runs across the whole dash between piped edges.
  sheet('ivory', top, foot, [[0, -8], [.1, 2], [.3, 8], [.6, 10], [.85, 6], [1, -2]]);
  bead('gilt', depth(top, -4), 1.9);
  bead('gilt', depth(foot, 3), 2.3);
  sheet('black', foot, offset(foot, 7), [[0, 0], [1, 0]]);
  bead('bronze', depth(offset(foot, 8), 1), 1.4, { sides: 5 });
  polygon('fascia', [...foot, ...well.slice().reverse()], -.5);
  sheet('roll', offset(well, -5), offset(well, 5), [[0, 0], [.3, 7], [.7, 6], [1, -6]]);
  bead('bronze', depth(offset(well, -7), 1), 1, { sides: 5 });
  polygon('well', [...well, new THREE.Vector3(800, -1400), new THREE.Vector3(0, -1400)], -46);
  for (const x of [96, 142, 188]) plaque('black', [[x, -318], [x + 30, -319], [x + 34, -900], [x + 2, -900]], -30, 8, 2);

  // Windscreen post: gold edge, pale hide, dark channel, gold edge. Its foot
  // sinks behind the glareshield, so the two rolled edges meet cleanly.
  const post = curve(arch, 56), side = curve(quarter, 72), root = 25;
  const sunk = z => t => lerp(-160, z, smoothstep(t, .13, .38));
  polygon('fascia', [...post, ...side.slice(0, 50), new THREE.Vector3(900, -232), new THREE.Vector3(690, -186), new THREE.Vector3(534, -159)], -150);
  bead('gilt', depth(offset(post, 1.6), sunk(-26)), 2.7);
  bead('bronze', depth(offset(post, 6), sunk(-29)), 2);
  const hem = offset(post, 5).slice(root), seam = offset(post, 28).slice(root);
  sheet('ivory', hem, seam, [[0, -30], [.12, -20], [.45, -14], [.8, -17], [1, -26]]);
  bead('bronze', depth(seam, -23), 2.2);
  bead('gold', depth([hem[0], hem[0].clone().lerp(seam[0], .5), seam[0]], -16), 2, { steps: 8 });
  bead('gold', depth(offset(post, 34).slice(root), -30), 1.2);
  sheet('gold', side, offset(side, 15), [[0, -34], [.15, -22], [.5, -18], [.85, -24], [1, -34]]);
  bead('gilt', depth(offset(side, 1), -24), 2.4);
  bead('bronze', depth(offset(side, 18), -30), 2.6);
  const gusset = [...offset(post, 11).slice(9, 21), new THREE.Vector3(683, -128), new THREE.Vector3(677, -171), new THREE.Vector3(628, -162)];
  plaque('lapis', gusset, -26, 5, 2);
  bead('gold', depth(gusset, -25), 1.9, { closed: true, steps: 45, sides: 6 });
  lathe('bronze', 664, -148, -25, [[13,-2],[12,4],[8,5],[7,1],[0,1]], { sides: 24 });
  lathe('gilt', 664, -148, -24, [[7,0],[6,5],[0,5]], { sides: 6 });

  // Fascia modules, screws and the lower lapis panels.
  const plate = (x0, x1, y0, y1, r = 9) => [[x0+r,y0],[x1-r,y0],[x1,y0+r],[x1,y1-r],[x1-r,y1],[x0+r,y1],[x0,y1-r],[x0,y0+r]];
  bead('black', plate(81, 217, -286, -157).map(([x, y]) => [x, y, .4]), 1.5, { closed: true, steps: 64, sides: 5 });
  bead('bronze', [[74, -290, .4], [222, -291, .4], [330, -290, .4]], .8, { sides: 5 });
  for (const [x, y] of [[70,-174],[70,-262],[92,-173],[206,-177],[92,-275],[206,-275],[326,-262],[470,-272],[646,-300]]) screw(x, y);
  function screw(x, y) {
    lathe('bronze', x, y, 0, [[5, 0], [4.6, 1.8], [3.4, 2.2], [3.1, 1.2], [0, 1.2]], { sides: 14 });
  }
  const lower = [[552,-386],[610,-395],[668,-422],[730,-468],[820,-560],[664,-560],[602,-474],[546,-398]];
  plaque('lapis', lower, 5, 6, 3);
  bead('gold', lower.map(([x, y]) => [x, y, 4]), 2.6, { closed: true, steps: 64 });
  rose(shop, 'gilt', 17, 4, (x, y, h) => sight(640 + x, -440 + y, 6 + h), STILL);
}

function instruments({ plaque, bead, lathe, grid }, lunar) {
  // Annunciator and trim panel.
  const panel = lunar
    ? [[341,-292],[570,-292],[617,-358],[617,-379],[351,-353],[341,-343]]
    : [[356,-292],[560,-289],[574,-296],[628,-370],[620,-380],[596,-379],[460,-360],[362,-347],[340,-328],[340,-308]];
  plaque('fascia', panel, 5, 5, 2);
  if (!lunar) bead('gold', panel.map(([x, y]) => [x, y, 5]), 2.2, { closed: true, steps: 72 });
  bead('black', [[449, -295, 5.2], [462, -357, 5.2]], 1.2, { sides: 5 });
  for (const x of [374, 403, 432]) lathe('gold', x, -322, 5, [[13, 0], [12.4, 4], [10.6, 5.6], [9.2, 4.4], [9, 0]], { sides: 32 });
  for (const [x, y, z] of [[368,-251,0],[493,-318,5],[555,-331,5]]) {
    lathe('black', x, y, z, [[25, 0], [24, 2.4], [0, 2.6]], { sides: 36 });
    lathe('bronze', x, y, z, [[21.5, 2], [20.5, 13], [18.6, 15.5]], { sides: 72, knurl: .035 });
    lathe('gilt', x, y, z, [[18.6, 15.2], [18, 17.4], [16.4, 17.8], [16, 16.8]], { sides: 40 });
    lathe('turned', x, y, z, [[16, 16.8], [0, 17]], { sides: 40 });
    grid('black', [[[x - 1.2, y + 7, z + 17.4], [x + 1.2, y + 7, z + 17.4]], [[x - 1.2, y + 15, z + 17.4], [x + 1.2, y + 15, z + 17.4]]]);
  }

  // Bezels stand proud of the panel and fall back to a sunken dial.
  for (const [x, y, r, twin] of [[0,-206,61,false],[149,-214,48,true],[293,-226,25,true]]) {
    const w = r > 30 ? 1 : .7, options = { sides: r > 30 ? 72 : 40, twin };
    lathe('black', x, y, 0, [[r + 13 * w, 0], [r + 11 * w, 3 * w], [r + 8.5 * w, 3.4 * w]], options);
    lathe('bronze', x, y, 0, [[r + 9 * w, 3 * w], [r + 7.6 * w, 13 * w]], options);
    lathe('gilt', x, y, 0, [[r + 7.6 * w, 13 * w], [r + 6 * w, 16 * w], [r + 3.4 * w, 16.6 * w], [r + 1.4 * w, 14.6 * w]], options);
    lathe('pit', x, y, 0, [[r + 1.4 * w, 14.6 * w], [r - .4, 1.2]], options);
  }
  for (const x of [-149, 149]) {
    lathe('gilt', x, -214, 0, [[5, 3], [5, 9], [3.6, 11], [0, 11.4]], { sides: 20, twin: false });
  }
}

const mix = (a, b, k) => {
  const h = k - Math.abs(a - b), low = a < b ? a : b;
  return h > 0 ? low - h * h / k * .25 : low;
};

// The glove is one distance field, so fingers, palm and gauntlet meet in real
// creases, and it is measured from the grip it holds: fingers pass behind the
// horn and return inboard, the thumb closes across the front.
const GRIP = { x: 283, y: 14, radius: 22, along: [-.25, .968], out: [.968, .25] };
const forearm = [[336,-34,56],[366,-68,82],[404,-108,118],[478,-184,196],[640,-352,330]].map(p => held(...p));

function glove() {
  const around = (row, angle, r) => {
    const a = angle * Math.PI / 180, u = Math.cos(a) * r;
    return [GRIP.x + GRIP.along[0] * row + GRIP.out[0] * u, GRIP.y + GRIP.along[1] * row + GRIP.out[1] * u, Math.sin(a) * r];
  };
  const chain = points => {
    const list = [];
    for (let i = 0; i < points.length - 1; i++) list.push([...points[i], ...points[i + 1]]);
    return list;
  };
  const wrist = forearm[0].toArray(), collar = forearm[1].toArray();
  const palm = [], fingers = [];
  const rows = [[31, 12.4], [9.5, 12.8], [-12, 12.2], [-32, 10.6]];
  for (const [row, r] of rows) {
    const wrap = GRIP.radius + r - 1.4, slant = row * .12;
    const knuckle = around(row + slant, 6, wrap + 9);
    fingers.push(chain([
      [...knuckle, r + 1.6], [...around(row, -42, wrap + 5), r + .6], [...around(row - 1, -92, wrap), r - .2],
      [...around(row - 3, -140, wrap), r + .5], [...around(row - 4, -180, wrap - .5), r - .6], [...around(row - 5, -214, wrap - 1), r - 1.4],
    ]));
    palm.push([...knuckle, r + 3.5, lerp(wrist[0], knuckle[0], .12), lerp(wrist[1], knuckle[1], .25), wrist[2] - 6, 27]);
  }
  palm.push([...wrist, 33, ...collar, 41]);
  const [heel, base, joint, bend, tip] = [[326,-26,50], [306,4,45], [276,31,41], [252,39,36], [232,37,23]];
  const thumb = chain([[...heel, 24], [...base, 19.5], [...joint, 17], [...bend, 15], [...tip, 14.2]]);

  // A tapered rod as start, direction, inverse square length and radii. This
  // is evaluated a few hundred thousand times while the cabin is built.
  const tapers = list => list.map(([ax, ay, az, ar, bx, by, bz, br]) => {
    const ux = bx - ax, uy = by - ay, uz = bz - az;
    return { ax, ay, az, ar, ux, uy, uz, k: 1 / (ux * ux + uy * uy + uz * uz), dr: br - ar };
  });
  const rod = (p, x, y, z) => {
    const px = x - p.ax, py = y - p.ay, pz = z - p.az;
    let t = (px * p.ux + py * p.uy + pz * p.uz) * p.k;
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    const dx = px - p.ux * t, dy = py - p.uy * t, dz = pz - p.uz * t;
    return Math.sqrt(dx * dx + dy * dy + dz * dz) - p.ar - p.dr * t;
  };
  const palms = tapers(palm), thumbRods = tapers(thumb), fingerRods = fingers.map(tapers);
  const cut = forearm[1].clone().sub(forearm[0]).normalize();
  const end = cut.dot(forearm[1]) + 6;
  return (x, y, z) => {
    let hand = 1e3, thumbs = 1e3, digits = 1e3;
    for (const part of palms) hand = mix(hand, rod(part, x, y, z), 11);
    // Leather gathers across the wrist, where the hand bends back.
    const along = cut.x * x + cut.y * y + cut.z * z - end;
    if (along > -56) hand += 1.5 * smoothstep(along, -56, -36) * Math.sin(along * .52 + Math.sin(y * .06) * 1.3);
    for (const part of thumbRods) thumbs = mix(thumbs, rod(part, x, y, z), 5);
    // A finger stays within a few millimetres of its own row on the grip.
    const row = (x - GRIP.x) * GRIP.along[0] + (y - GRIP.y) * GRIP.along[1], best = Math.min(hand, thumbs);
    for (let i = 0; i < 4; i++) {
      if (Math.abs(row - rows[i][0]) - rows[i][1] - 14 > best) continue;
      const finger = fingerRods[i];
      let digit = 1e3;
      for (const part of finger) digit = mix(digit, rod(part, x, y, z), 4);
      digits = mix(digits, digit, 1.6);
    }
    return Math.max(mix(mix(hand, digits, 4.5), mix(hand, thumbs, 12), 1), along);
  };
}

// Naive surface nets: one vertex per cell the surface passes through, then
// drawn on to the surface along its own gradient.
function skinned(field, [x0, y0, z0], [x1, y1, z1], cell) {
  const nx = Math.ceil((x1 - x0) / cell) + 1, ny = Math.ceil((y1 - y0) / cell) + 1, nz = Math.ceil((z1 - z0) / cell) + 1;
  const value = new Float32Array(nx * ny * nz), id = new Int32Array(nx * ny * nz).fill(-1);
  const block = 4, far = block * cell * .9 + 7, stride = [1, nx, nx * ny];
  for (let k = 0; k < nz; k += block) for (let j = 0; j < ny; j += block) for (let i = 0; i < nx; i += block) {
    const mid = (block - 1) / 2 * cell, d = field(x0 + i * cell + mid, y0 + j * cell + mid, z0 + k * cell + mid);
    const skip = Math.abs(d) > far;
    for (let c = k; c < Math.min(k + block, nz); c++) for (let b = j; b < Math.min(j + block, ny); b++) {
      for (let a = i; a < Math.min(i + block, nx); a++) {
        value[a + nx * (b + ny * c)] = skip ? d : field(x0 + a * cell, y0 + b * cell, z0 + c * cell);
      }
    }
  }
  const position = [], normal = [], index = [], e = 1.1;
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const base = i + nx * (j + ny * k);
    let below = 0;
    for (let m = 0; m < 8; m++) if (value[base + (m & 1) + nx * (m >> 1 & 1) + nx * ny * (m >> 2)] < 0) below++;
    if (below === 0 || below === 8) continue;
    // Average of the crossings on the twelve edges of the cell.
    const sum = [0, 0, 0];
    let n = 0;
    for (let axis = 0; axis < 3; axis++) for (let m = 0; m < 4; m++) {
      const u = (axis + 1) % 3, v = (axis + 2) % 3;
      const from = base + (m & 1) * stride[u] + (m >> 1) * stride[v], p = value[from], q = value[from + stride[axis]];
      if ((p < 0) === (q < 0)) continue;
      sum[axis] += p / (p - q); sum[u] += m & 1; sum[v] += m >> 1;
      n++;
    }
    const [x, y, z] = sum;
    let px = x0 + (i + x / n) * cell, py = y0 + (j + y / n) * cell, pz = z0 + (k + z / n) * cell;
    let gx = 0, gy = 0, gz = 0;
    for (let pass = 0; pass < 2; pass++) {
      const a = field(px + e, py - e, pz - e), b = field(px - e, py - e, pz + e);
      const c = field(px - e, py + e, pz - e), d = field(px + e, py + e, pz + e);
      gx = a - b - c + d; gy = c + d - a - b; gz = b + d - a - c;
      const l = Math.sqrt(gx * gx + gy * gy + gz * gz) || 1;
      gx /= l; gy /= l; gz /= l;
      if (pass) break;
      const step = clamp((a + b + c + d) / 4, -cell, cell) * .8;
      px -= gx * step; py -= gy * step; pz -= gz * step;
    }
    id[base] = position.length / 3;
    position.push(px, py, pz);
    normal.push(gx, gy, gz);
  }
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const base = i + nx * (j + ny * k), inside = value[base] < 0;
    for (let axis = 0; axis < 3; axis++) {
      if (inside === value[base + stride[axis]] < 0) continue;
      const step = stride[(axis + 1) % 3], over = stride[(axis + 2) % 3];
      const a = id[base], b = id[base - step], c = id[base - step - over], d = id[base - over];
      if (inside) index.push(a, b, c, a, c, d);
      else index.push(a, c, b, a, d, c);
    }
  }
  return { position, normal, index };
}

// Distance inside a closed outline drawn on the plate; negative outside.
function within(outline, x, y) {
  let near = 1e6, inside = false;
  for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) {
    const [ax, ay] = outline[i], [bx, by] = outline[j], ux = bx - ax, uy = by - ay;
    const t = clamp(((x - ax) * ux + (y - ay) * uy) / (ux * ux + uy * uy), 0, 1);
    near = Math.min(near, Math.hypot(x - ax - ux * t, y - ay - uy * t));
    if ((ay > y) !== (by > y) && x < ux * (y - ay) / uy + ax) inside = !inside;
  }
  return inside ? near : -near;
}

function pilot(shop, lunar) {
  const hand = glove();
  // The pale panel over the back of the hand, as seen from the seat.
  const back = [[288,44],[312,36],[336,16],[360,1],[392,-12],[470,-30],[440,-150],[286,-150],[296,-92],[309,-44],[307,-8],[297,20]];
  // A matching band is let into the thumb.
  const band = [[272,92],[250,92],[242,-8],[266,-8]];
  const mesh = skinned(hand, [206, -100, -52], [396, 92, 124], 3.9);
  const count = mesh.position.length / 3, shade = new Float32Array(count), seam = new Float32Array(count);
  const place = [];
  for (let i = 0; i < count; i++) {
    const x = mesh.position[i * 3], y = mesh.position[i * 3 + 1], z = mesh.position[i * 3 + 2];
    const u = mesh.normal[i * 3], v = mesh.normal[i * 3 + 1], w = mesh.normal[i * 3 + 2];
    const k = EYE / (EYE - z);
    seam[i] = Math.max(within(back, x * k, (y + HUB) * k - HUB), z > 34 ? within(band, x * k, (y + HUB) * k - HUB) : -99);
    // Folds and the hollow of the grip hold their own shade.
    const open = clamp(Math.min(hand(x + u * 9, y + v * 9, z + w * 9), horn(x + u * 9, y + v * 9, z + w * 9) + 3) / 9, 0, 1);
    shade[i] = .26 + .8 * open;
    place.push(...reach([x, y, z]));
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(place, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(mesh.normal, 3));
  geometry.setIndex(mesh.index);
  shop.add('glove', geometry, { rig: WHEEL, shade, seam });

  // Cuff and sleeve follow the forearm. The elbow rests outside the frame, so
  // the wheel turns the wrist fully and the elbow hardly at all.
  const line = new THREE.CatmullRomCurve3(forearm, false, 'centripetal');
  const length = line.getLength(), start = .25;
  const frame = s => {
    const t = clamp(start + s, 0, 1), centre = line.getPoint(t), tangent = line.getTangent(t);
    const up = new THREE.Vector3(-.12, .8, .6).addScaledVector(tangent, -tangent.dot(new THREE.Vector3(-.12, .8, .6))).normalize();
    return { centre, tangent, up, across: new THREE.Vector3().crossVectors(tangent, up) };
  };
  const spot = ({ centre, up, across }, angle, r) => centre.clone().addScaledVector(up, Math.cos(angle) * r).addScaledVector(across, Math.sin(angle) * r);
  const follow = s => 1 - .72 * smoothstep(s, .38, .75);
  function tube(skin, sections, radius, columns, hollow) {
    const rows = [], seams = [], rigs = [], shade = [];
    for (const s of sections) {
      const f = frame(s);
      rows.push(Array.from({ length: columns + 1 }, (_, j) => {
        const angle = j / columns * TAU, r = radius(s, angle);
        const turn = Math.atan2(Math.sin(angle - .62), Math.cos(angle - .62));
        seams.push(hollow ? turn * r + 5 * Math.sin(s * 11) : 99);
        shade.push(hollow ? hollow(s, angle) : 1);
        rigs.push(0, HUB * YOKE, 1, follow(s));
        return reach(spot(f, angle, r).toArray());
      }));
    }
    shop.grid(skin, rows, { outward: true, loop: true, rig: new Float32Array(rigs), seam: seams, shade });
  }
  const span = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => lerp(a, b, i / n));
  const HEM = .31, cuff = s => 43.5 + 40 * s;
  tube('cuff', span(-.012, HEM + .01, 8), s => cuff(s) + 1.1 * Math.sin(Math.PI * clamp(s / HEM, 0, 1)), 44);
  for (const s of lunar ? [0] : [0, HEM]) {
    const f = frame(s);
    shop.bead('gold', Array.from({ length: 36 }, (_, j) => reach(spot(f, j / 36 * TAU, cuff(s) + 1).toArray())), 1.9, { closed: true, steps: 60, rig: WHEEL });
  }
  if (lunar) {
    tube('safety', [HEM - .064, HEM - .06, HEM - .01, HEM], s => cuff(s) + 2, 44);
  } else {
    rose(shop, 'gilt', 23, 1.6, (x, y, h) => {
      const s = HEM * .5 - y / length, f = frame(s);
      return reach(spot(f, .1 - x / 49, cuff(s) + 1.3 + h).toArray());
    }, WHEEL);
  }
  const fold = (s, angle) => {
    // Long creases run round the arm on two slants and break each other up.
    const run = (s - HEM) * 34;
    return 3 * Math.sin(run * .72 + 2 * angle) * Math.sin(run * .31 + angle + .8) + 2.3 * Math.sin(run * 1.5 - 3 * angle + 1.2 * Math.sin(angle)) + 1.4 * Math.sin(run * 2.6 + angle);
  };
  tube('sleeve', span(HEM, .8, 36), (s, angle) => {
    const loose = smoothstep(s, HEM, HEM + .08);
    return cuff(HEM) - 1.5 + 7 * loose + 40 * (s - HEM) + loose * fold(s, angle);
  }, 56, (s, angle) => clamp(.74 + .06 * fold(s, angle), .34, 1.15));
}

// The wheel is one swept grip: pale hide in front, lapis along the inside,
// piped where they meet.
const spoke = [[34,-16],[70,-25],[110,-29],[160,-32],[210,-38],[250,-47],[276,-44],[289,-24],[287,2],[279,32],[270,58],[264,76]];
const girth = [15,15,15.5,16,17,20,24,25,23,22,22,21.5];
const rim = curve(spoke, 88);
function horn(x, y, z) {
  let near = 1e3;
  for (let i = 0; i < rim.length; i += 2) {
    const j = i / (rim.length - 1) * (girth.length - 1), k = Math.min(Math.floor(j), girth.length - 2);
    const dx = x - rim[i].x, dy = y - rim[i].y, dz = z * 1.12;
    near = Math.min(near, Math.sqrt(dx * dx + dy * dy + dz * dz) - lerp(girth[k], girth[k + 1], j - k));
  }
  return near;
}

// The lander's cast spar terminates inside the same grips as the trainer.
// Keep its fittings in wheel space so they turn rigidly with both hands.
function lunarYoke(shop) {
  const project = (x, y, z) => reach([x, y, z]);
  const casting = (skin, points, front, thickness, bevel, twin = true) =>
    shop.plaque(skin, points, front, thickness, bevel, { project, twin, rig: WHEEL });
  casting('enamel', [[22,-11],[138,-12],[181,-21],[200,-32],[200,-43],[181,-50],[131,-49],[22,-49]], 12, 24, 3);
  casting('graphite', [[53,-21],[136,-21],[164,-27],[168,-38],[53,-38]], 13, 3, 1);
  casting('deck', [[-41,30],[41,30],[54,17],[54,-49],[38,-65],[-38,-65],[-54,-49],[-54,17]], 21, 37, 4, false);
  casting('roll', [[-36,21],[36,21],[44,13],[44,-44],[33,-55],[-33,-55],[-44,-44],[-44,13]], 24, 4, 2, false);
  casting('safety', [[-5,19],[5,19],[5,-1],[-5,-1]], 25, 2, .5, false);
  for (const y of [9,-42]) {
    casting('gilt', [[25,y+5],[32,y+5],[35,y],[32,y-5],[25,y-5],[22,y]], 27, 4, 1);
  }
}

function wheel(shop, lunar) {
  const hand = glove(), last = rim.length - 1;
  const ring = i => {
    const a = rim[Math.max(0, i - 1)], b = rim[Math.min(last, i + 1)], l = Math.hypot(b.x - a.x, b.y - a.y);
    const j = i / last * (girth.length - 1), k = Math.min(Math.floor(j), girth.length - 2), r = lerp(girth[k], girth[k + 1], j - k);
    return (angle, lift = 0) => {
      const u = Math.cos(angle) * (r + lift), w = Math.sin(angle) * (r + lift) / 1.12;
      return [rim[i].x - (b.y - a.y) / l * u, rim[i].y + (b.x - a.x) / l * u, w];
    };
  };
  const touch = ([x, y, z]) => x < 200 ? 1 : .3 + .7 * clamp(hand(x, y, z) / 13, 0, 1);
  const parting = i => lerp(.5, 1.12, smoothstep(i / last, .5, .78));
  function strip(skin, from, to, first, second, columns) {
    const rows = [], shade = [];
    for (let i = from; i <= to; i++) {
      const spot = ring(i);
      rows.push(Array.from({ length: columns + 1 }, (_, j) => {
        const p = spot(lerp(first(i), second(i), j / columns));
        shade.push(touch(p));
        return reach(p);
      }));
    }
    shop.grid(skin, rows, { outward: true, rig: WHEEL, shade });
  }
  const seat = lunar ? 29 : 17, outer = () => 3.5;
  if (!lunar) strip('lapis', 0, seat, () => -.7, () => 3.9, 20);
  strip(lunar ? 'graphite' : 'lapis', seat, last, () => -1.1, parting, 12);
  strip(lunar ? 'roll' : 'ivory', seat, last, parting, outer, 16);
  strip('roll', seat, last, outer, () => 4.4, 4);
  if (!lunar) {
    const pipe = (angle, from = seat) => Array.from({ length: last - from + 1 }, (_, i) => reach(ring(i + from)(angle(i + from), .4)));
    shop.bead('gilt', pipe(parting), 1.25, { rig: WHEEL, sides: 6 });
    shop.bead('gilt', pipe(outer), 1.35, { rig: WHEEL, sides: 6 });
  }
  shop.bead('gold', Array.from({ length: 15 }, (_, j) => reach(ring(seat)(lerp(-.7, 3.9, j / 14), .6))), 1.5, { rig: WHEEL, steps: 28 });

  // A low thumb switch on the lander, a domed cap on the trainer.
  const foot = rim[last], tilt = new THREE.Vector3(-.24, .92, .3).normalize();
  const stand = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), tilt);
  const cap = lunar ? [
    ['graphite', [[22,-10],[23,-8],[23,8],[21,10],[16,10],[15,8]]],
    ['safety', [[15,8],[15,11],[13,13],[0,13]]],
  ] : [
    ['gold', [[22.6, -12], [23.4, -9], [23, -6], [25.4, 6], [26, 9], [24.8, 12], [21, 12.8], [20, 12]]],
    ['lapis', [[20, 12], [17, 14.6], [11, 16.6], [0, 17.6]]],
  ];
  for (const [skin, profile] of cap) {
    const geometry = new THREE.LatheGeometry(profile.map(p => new THREE.Vector2(...p)), 40).applyQuaternion(stand);
    place(geometry, (x, y, z) => reach([x + foot.x, y + foot.y, z]));
    shop.add(skin, geometry, { rig: WHEEL });
  }

  if (lunar) lunarYoke(shop);
  else stationHub(shop);
  const column = [[30, -40], [25, -110], [34, -260], [40, -900]].map(([x, y]) => new THREE.Vector3(x, y));
  const spine = column.map(p => new THREE.Vector3(0, p.y));
  shop.grid('graphite', [0, .55, .85, 1].map((t, i) => column.map((p, j) => reach([lerp(spine[j].x, p.x, t), p.y, [-6, -8, -14, -30][i]]))));
}

function stationHub(shop) {
  const boss = EYE * (1 - YOKE), centre = { rig: WHEEL, twin: false, sides: 48 };
  shop.lathe('lapis', 0, HUB, boss, [[43, -14], [42, 3], [39, 8], [37, 9]], centre);
  shop.lathe('gilt', 0, HUB, boss, [[37.6, 8], [37, 12], [34.4, 13.6], [31.6, 12.4], [31, 9.6]], centre);
  shop.lathe('bronze', 0, HUB, boss, [[31, 9.6], [29.6, 11], [28.6, 9.4]], centre);
  const seatY = HUB * YOKE;
  shop.add('lapis', compassSeat().translate(0, seatY, boss), { ...centre, axis: [0, seatY] });
  rose(shop, 'gilt', 25, 6.5, (x, y, h) => sight(0, HUB, boss).map((v, i) => v + [x, y, 10 + h][i]), WHEEL);
}

// Dials are drawn once into four quarters of a single sheet.
const faces = { attitude: [0, 0], trim: [1, 0], brake: [0, 1], load: [1, 1] };
function dialSheet(lunar) {
  const size = 512, canvas = document.createElement('canvas');
  canvas.width = canvas.height = size * 2;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error(tr('Cockpit instruments require Canvas 2D.'));
  function ramp(inner, outer, stops, x = 0, y = 0) {
    const fill = ctx.createRadialGradient(x, y, inner, 0, 0, outer);
    stops.forEach(([at, colour]) => fill.addColorStop(at, colour));
    return fill;
  }
  function ticks(count, skip, long, major) {
    for (let i = 0; i < count; i++) {
      if (skip(i)) continue;
      const heavy = i % major === 0;
      ctx.save();
      ctx.rotate(i * TAU / count);
      ctx.fillStyle = heavy ? majorTick : minorTick;
      ctx.fillRect(heavy ? -3.5 : -1.7, -236, heavy ? 7 : 3.4, heavy ? long : long * .48);
      ctx.restore();
    }
  }
  const majorTick = lunar ? '#f3f2e9' : '#ffd998', minorTick = lunar ? '#b6caca' : '#c98f4a';
  for (const [kind, [column, row]] of Object.entries(faces)) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(column * size, row * size, size, size);
    ctx.clip();
    ctx.translate((column + .5) * size, (row + .5) * size);
    ctx.fillStyle = ramp(10, 256, [[0, '#22303f'], [.55, '#131d2b'], [1, '#070b13']]);
    ctx.fillRect(-256, -256, 512, 512);
    if (kind === 'attitude') {
      const sky = ctx.createLinearGradient(0, -256, 0, 0);
      [[0, '#0d2f63'], [.45, '#2468a8'], [.82, '#7db4d4'], [1, '#ffd9a0']].forEach(([at, colour]) => sky.addColorStop(at, colour));
      ctx.fillStyle = sky;
      ctx.fillRect(-256, -256, 512, 256);
      const ground = ctx.createLinearGradient(0, 0, 0, 256);
      [[0, '#6a4424'], [.2, '#33251d'], [1, '#0c0c12']].forEach(([at, colour]) => ground.addColorStop(at, colour));
      ctx.fillStyle = ground;
      ctx.fillRect(-256, 0, 512, 256);
      ctx.fillStyle = '#ffe2ae';
      ctx.fillRect(-256, -3, 512, 6);
      ctx.fillStyle = '#fbf3dc';
      for (let i = -3; i <= 3; i++) if (i) ctx.fillRect(i % 2 ? -22 : -46, 46 * i - 2, i % 2 ? 44 : 92, 4);
      ctx.strokeStyle = '#0a1220d0';
      ctx.lineWidth = 46;
      ctx.beginPath();
      ctx.arc(0, 0, 235, 0, TAU);
      ctx.stroke();
      ticks(36, () => false, 30, 3);
    } else if (kind === 'trim') {
      ctx.shadowBlur = 22;
      ctx.shadowColor = '#ff7a1e';
      ctx.strokeStyle = ctx.fillStyle = '#ffc46a';
      ctx.lineWidth = 16;
      ctx.beginPath();
      ctx.arc(0, -6, 138, Math.PI, TAU);
      ctx.stroke();
      ctx.fillRect(-196, -10, 118, 9);
      ctx.fillRect(78, -10, 118, 9);
      ctx.beginPath();
      for (const [x, y] of [[0,22],[-46,96],[-13,82],[-13,150],[13,150],[13,82],[46,96]]) ctx.lineTo(x, y);
      ctx.fill();
    } else {
      ticks(60, i => i > 25 && i < 35, 32, 5);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = majorTick;
      ctx.font = '600 37px ui-monospace, Menlo, monospace';
      for (let i = 0; i <= 10; i++) {
        const angle = (i * 5 - 25) * TAU / 60;
        ctx.fillText(String(i * (kind === 'brake' ? 10 : 1)), 172 * Math.sin(angle), -172 * Math.cos(angle));
      }
      ctx.fillStyle = lunar ? '#a3dee4' : '#e0ad66';
      ctx.font = '600 30px ui-monospace, Menlo, monospace';
      // Keep the brake caption between the 0 and 100 tick labels.
      if (kind === 'brake' && locale !== 'en') ctx.fillText(tr('BRK %'), 0, 128, 108);
      else ctx.fillText(kind === 'brake' ? 'BRK %' : 'G', 0, 128);
    }
    ctx.restore();
  }
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

// Dials, needles and lamps emit display light, so their amber keeps its hue.
function illuminated(uniforms, lunar) {
  const position = [], face = [], color = [], rig = [], index = [];
  const vertex = (p, colour, turn, u = -9, v = -9, quarter = 0) => {
    position.push(...p);
    color.push(...colour);
    rig.push(...turn);
    face.push(u, v, quarter);
    return position.length / 3 - 1;
  };
  const fan = (points, middle, colour, turn, centre = colour) => {
    const hub = vertex(middle, centre, turn), first = points.map(p => vertex(p, colour, turn))[0];
    points.forEach((_, i) => index.push(hub, first + i, first + (i + 1) % points.length));
  };
  function dial(kind, x, y, r, turn) {
    const quarter = Object.keys(faces).indexOf(kind), hub = vertex([x, y, 1.6], [1, 1, 1], turn, 0, 0, quarter);
    for (let i = 0; i <= 64; i++) {
      const a = i / 64 * TAU;
      vertex([x + r * Math.cos(a), y + r * Math.sin(a), 1.6], [1, 1, 1], turn, Math.cos(a), Math.sin(a), quarter);
      if (i) index.push(hub, hub + i, hub + i + 1);
    }
  }
  dial('attitude', 0, -206, 61.5, [0, -206, CARD, 1]);
  dial('brake', -149, -214, 48.5, [-149, -214, BRAKE, 0]);
  dial('load', 149, -214, 48.5, [149, -214, LOAD, 0]);
  for (const x of [-293, 293]) dial('trim', x, -226, 25.5, STILL);
  const amber = [1, .62, .2], pale = [1, .82, .5];
  for (const [x, turn] of [[-149, BRAKE], [149, LOAD]]) {
    const [cx, cy] = sight(x, -214, 7), rest = [cx, cy, turn, 1], at = (u, v) => [cx + u, cy + v, 7];
    fan([at(1.9, 0), at(.8, 38), at(0, 42), at(-.8, 38), at(-1.9, 0), at(-1.5, -13), at(1.5, -13)], at(0, 2), amber, rest, pale);
  }
  // Fixed aircraft and bank index stand in front of the moving card.
  for (const side of [-1, 1]) {
    const wing = [[side * 12, -204.8], [side * 40, -204.8], [side * 40, -207.2], [side * 14.5, -207.2], [side * 9, -213], [side * 8, -211]];
    fan((side > 0 ? wing.reverse() : wing).map(p => sight(...p, 7)), sight(side * 14, -206, 7), pale, STILL);
  }
  fan([[3, -206, 7], [0, -203, 7], [-3, -206, 7], [0, -209, 7]], [0, -206, 7], pale, STILL);
  fan([[0, -160, 7], [-5.5, -149.5, 7], [5.5, -149.5, 7]], [0, -153, 7], pale, STILL);
  for (const side of [-1, 1]) for (const x of [374, 403, 432]) {
    const lens = Array.from({ length: 24 }, (_, i) => sight(side * x + 9.4 * Math.cos(i / 24 * TAU), -322 + 9.4 * Math.sin(i / 24 * TAU), 7));
    fan(lens, sight(side * x - 1.5, -320.5, 10), [.62, .44, .3], [0, 0, LAMP, 0], [1, 1, 1]);
  }
  const geometry = new THREE.BufferGeometry();
  for (const [name, list, size] of [['position', position, 3], ['face', face, 3], ['color', color, 3], ['rig', rig, 4]]) {
    geometry.setAttribute(name, new THREE.Float32BufferAttribute(list, size));
  }
  geometry.setIndex(index);
  const material = new THREE.ShaderMaterial({
    uniforms: { ...uniforms, sheet: { value: dialSheet(lunar) } },
    vertexShader: /* glsl */`
      ${rigging}
      attribute vec3 face, color;
      varying vec3 vFace, vTint;
      varying vec2 vChannel;
      void main() {
        vFace = face;
        vTint = color;
        vChannel = vec2(rig.z, rig.w);
        vec3 p = vec3(rig.xy + swing(position.xy - rig.xy), position.z);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
      }`,
    fragmentShader: /* glsl */`
      uniform sampler2D sheet;
      uniform float turns[6];
      uniform vec3 lampColour;
      varying vec3 vFace, vTint;
      varying vec2 vChannel;
      void main() {
        vec3 light = vTint;
        if (vFace.x > -5.) {
          float quarter = floor(vFace.z + .5);
          vec2 cell = vec2(mod(quarter, 2.), floor(quarter / 2.));
          vec2 at = vFace.xy * .5 * vec2(1., -1.) + .5;
          light *= texture2D(sheet, vec2((cell.x + at.x) * .5, 1. - (cell.y + at.y) * .5)).rgb;
          // The bezel and the raised needle shade the sunken face.
          vec2 p = vFace.xy;
          float turn = turns[int(vChannel.x + .5)];
          if (vChannel.x > 1.5 && vChannel.x < 2.5) p = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * p;
          light *= mix(.34, 1., smoothstep(0., .3, 1. - length(p + vec2(-.05, .12))));
          if (vChannel.x > 2.5) {
            vec2 q = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * (p - vec2(.035, -.07));
            light *= 1. - .6 * (1. - smoothstep(.02, .07, abs(q.x))) * step(-.27, q.y) * step(q.y, .86);
          }
        } else if (vChannel.x > 4.5) light *= lampColour;
        gl_FragColor = vec4(light, 1.);
        #include <colorspace_fragment>
      }`,
  });
  return new THREE.Mesh(geometry, material);
}

// Shallow domes over every dial, catching the canopy and the sunrise.
function glazing({ beacon, beaconTint, skyline, rimTint, sunDirection }) {
  const position = [], face = [], index = [];
  for (const [x, y, r] of [[0,-206,62],[-149,-214,49],[149,-214,49],[-293,-226,25.6],[293,-226,25.6]]) {
    const hub = position.length / 3;
    position.push(x, y, 13);
    face.push(0, 0);
    for (let i = 0; i <= 48; i++) {
      const a = i / 48 * TAU;
      position.push(x + r * Math.cos(a), y + r * Math.sin(a), 12);
      face.push(Math.cos(a), Math.sin(a));
      if (i) index.push(hub, hub + i, hub + i + 1);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  geometry.setAttribute('face', new THREE.Float32BufferAttribute(face, 2));
  geometry.setIndex(index);
  return new THREE.Mesh(geometry, new THREE.ShaderMaterial({
    uniforms: { beacon, beaconTint, skyline, rimTint, sunDirection },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */`
      attribute vec2 face;
      uniform vec4 skyline;
      uniform vec3 sunDirection;
      varying vec4 vFace;
      void main() {
        // The curved glass compresses the view into its upper crescent.
        // Offset the bearing for each dial instead of repeating the same sky.
        vec3 ray = normalize(vec3(.65 * face.x + position.x / ${EYE.toFixed(1)}, .8 * (face.y - .55), -1.));
        vec3 d = ray * mat3(viewMatrix);
        vFace = vec4(face, dot(skyline, vec4(d, 1.)), dot(d, sunDirection));
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: /* glsl */`
      uniform vec4 beacon;
      uniform vec3 rimTint, beaconTint;
      varying vec4 vFace;
      void main() {
        float r = length(vFace.xy);
        float pane = (1. - smoothstep(.86, .93, r)) * smoothstep(.53, .63, vFace.y + .32 * vFace.x * vFace.x);
        float limb = max(0., 1. - 17. * abs(vFace.z));
        float sunward = clamp(4. * vFace.w - 3., 0., 1.);
        float rim = smoothstep(.86, 1., r);
        vec3 light = mix(vec3(.05, .12, .24), .48 * rimTint, sunward) * (pane * (.29 + .42 * limb) + rim * .5);
        // The paired runway reflections travel apart on the upper bevel.
        // Keep them outside the dial scale and tied to the cabin light clock.
        float separation = .57 + .5 * beacon.z;
        float glint = 1. - smoothstep(.015, .14, abs(abs(vFace.x) - separation));
        light += beaconTint * .46 * glint * rim * step(.3, vFace.y) * beacon.w;
        gl_FragColor = vec4(light, 1.);
      }`,
  }));
}

export function createCockpit(camera, lunar = false) {
  const group = new THREE.Group();
  group.name = 'Replay trainer cockpit';
  group.scale.setScalar(.001);
  group.position.z = -EYE / 1000;
  const turns = new Float32Array(6), lampColour = new THREE.Color(), beacon = new THREE.Vector4(0, 0, -1, 0);
  // Earth's tangent plane in direction space matches sky.js. On the Moon
  // use the mean elevation of the crater rim from the environment probe.
  const skyline = lunar ? new THREE.Vector4(0, 1, 0, -.09) : new THREE.Vector4(0, .90166, .43244, .33909);
  const ice = new THREE.Color(.32, .76, 1), amber = new THREE.Color(1, .5, .15);
  const uniforms = {
    turns: { value: turns }, lampColour: { value: lampColour }, hide: { value: hideMap() },
    beacon: { value: beacon }, beaconTint: { value: amber }, skyline: { value: skyline },
    sunDirection: { value: lunar ? lunarSunDirection : sunAt(.5) },
    rimTint: { value: lunar ? new THREE.Color(.8, .86, .96) : new THREE.Color(1, .46, .16) },
  };
  // Centres of the twin bars in lunar-approach.js. The first gate is raised
  // above the other eight and marks the start of the amber braking deck.
  const markers = lunar ? { x: 6.49, y: -1.38, first: 43.34, pitch: 10, pairs: 9 } : { ...MARKERS, y: -2.96 };
  // The outer rail lamp sits in the brighter threshold's reflection and the
  // innermost lies beyond the stop. Only the four between them pass the eye.
  const rail = { x: 6.58, first: 13.03, pitch: 7.03, pairs: 4 };
  const shop = workshop(lunar ? lunarSkins : skins);
  if (lunar) lunarCabin(shop);
  else cabin(shop);
  instruments(shop, lunar);
  wheel(shop, lunar);
  pilot(shop, lunar);
  const body = new THREE.Mesh(shop.finish(), upholstery(uniforms, lunar));
  body.name = 'Cabin, wheel and pilot';
  const lit = illuminated(uniforms, lunar), glass = glazing(uniforms);
  lit.name = 'Dials and lamps';
  glass.name = 'Dial glass';
  group.add(body, lit, glass);
  // The cabin always surrounds the eye.
  for (const mesh of group.children) mesh.frustumCulled = false;
  camera.add(group);

  let last = 0, brake = null;
  function update(time, bank, active) {
    const roll = clamp(bank, -1, 1), full = TAU * 25 / 60;
    const target = active ? -full : full, passed = time - last;
    last = time;
    // The needle sweeps to its stop, or stands on it when the clock is held.
    brake = brake === null || passed <= 0 ? target : lerp(target, brake, Math.exp(-14 * passed));
    turns[1] = -.245 * roll;
    turns[CARD] = .38 * roll;
    turns[BRAKE] = brake;
    turns[LOAD] = 2.09 - .78 * Math.abs(roll) + (active ? .024 * Math.sin(time * 4) : 0);
    if (active) lampColour.setRGB(1, .66, .2);
    else lampColour.setRGB(.34, .1, .015);

    // Fade between passing pairs. On the braking deck the smaller amber
    // lamps climb the same 1:10 slope as the rail in lunar-approach.js.
    const { y, z } = camera.position;
    const onRail = lunar && z < markers.first - markers.pitch * .5;
    const row = onRail ? rail : markers;
    const lead = (z - row.first) / row.pitch, pair = Math.round(lead);
    if (!time || pair < 0 || pair >= row.pairs) {
      beacon.set(0, 0, -1, 0);
      return;
    }
    const near = Math.cos(Math.PI * (lead - pair)), at = row.first + pair * row.pitch;
    const threshold = lunar && !onRail && pair === 0;
    uniforms.beaconTint.value = lunar && !onRail && !threshold ? ice : amber;
    const height = onRail ? 2.317 - .1 * (at - 6) : threshold ? .45 : row.y;
    beacon.set(threshold ? 6.275 : row.x, height - y, at - z, 0).normalize();
    beacon.w = near * near * (onRail ? .2 : 1);
  }
  update(0, 0, false);
  return { update };
}
