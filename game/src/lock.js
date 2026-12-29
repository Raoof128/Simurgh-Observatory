import * as THREE from 'three';
import { locale, tr } from './locale.js';
import { createFinish, createRig, galleryLight, paint, paints } from './vega.js';

const { clamp, damp, lerp, smoothstep } = THREE.MathUtils;
const TOP = 6.12, SILL = .13, REACH = 7.96, ROWS = 9;
const OUTSIDE = 3.14, INSIDE = 2.66;

const ember = paint(0xff5a14, .4, 0, 0, 1.7);

// One timeline keeps the interlocks in order even when the drive reverses.
// The hoist brakes at both ends. Only a falling rail bounces on the sill.
export const SEAL = 1.5;
const span = (t, from, to) => clamp((t - from) / (to - from), 0, 1);
export function sealPose(travel, pose = {}, release = 0) {
  const t = clamp(travel, 0, SEAL), stroke = span(t, .08, .80);
  // Take the weight before the bolts lift. Blend the two travel curves so
  // reversing mid-stroke never jumps straight to a different rail height.
  const hoist = clamp(release * 1.25, 0, 1);
  const fall = stroke * stroke * (1 + 2 * hoist * (1 - stroke));
  const bounce = span(t, .80, 1.02), impulse = (1 - bounce) * (1 - hoist);
  pose.clamp = smoothstep(t, 0, .16);
  pose.rail = lerp(TOP - .1, SILL, fall) + .055 * Math.sin(Math.PI * bounce) * impulse;
  pose.slack = .035 * Math.sin(Math.PI * Math.min(1, bounce * 1.6)) * impulse;
  pose.bolts = span(t, .80, .92) ** 2;
  // The two keys hit their stops on the heavy 1.08 s clack in the lockdown cue.
  pose.cam = smoothstep(t, .90, 1.08);
  pose.power = smoothstep(t, .68, 1.16);
  pose.lids = smoothstep(t, .92, 1.34);
  pose.iris = smoothstep(t, .98, 1.36);
  pose.gaze = smoothstep(t, 1.16, SEAL);
  pose.notice = smoothstep(t, .86, 1.16);
  return pose;
}

// One pleated sheet of smoked glass. Its folds cannot stretch, so the pleats
// flatten as the rail draws them down. Light runs along creases measured in
// metres and is filtered by the pixel footprint to keep it still at distance.
function sheetMaterial(uniforms) {
  const cloth = (TOP - SILL) / ROWS;
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true, uniforms,
    defines: { ROWS: ROWS.toFixed(1), CLOTH: cloth.toFixed(5), TOP: TOP.toFixed(3) },
    vertexShader: /* glsl */`
      uniform float rail, slack;
      varying vec2 cell;
      varying vec3 at, world;
      void main() {
        float row = position.y, drop = (TOP - rail) / ROWS, whole = CLOTH * 1.012;
        // The front knuckles stay just behind the carriage. Stow all the
        // excess glass to the rear so a fold cannot pass through the eye.
        float fold = sqrt(max(whole * whole - drop * drop, 0.)) + 2. * slack;
        float held = clamp(min(row, ROWS - row), 0., 1.);
        float zig = mod(row, 2.) - 1.;
        at = vec3(position.x, TOP - row * drop, held * (.05 + zig * fold + .018 * position.z) - .06);
        cell = vec2(position.x * 2., row);
        world = (modelMatrix * vec4(at, 1.)).xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.);
      }`,
    fragmentShader: /* glsl */`
      uniform float rail, power, relief, clock, eyeline, facing;
      varying vec2 cell;
      varying vec3 at, world;
      void main() {
        float band = floor(cell.y), v = cell.y - band;
        float lean = .5 * (mod(band, 2.) < .5 ? v : 1. - v);
        vec2 slope = vec2(cell.x - lean, cell.x + lean);
        vec3 crease = vec3(abs(fract(slope + .5) - .5) * .468, min(v, 1. - v) * CLOTH);
        vec2 sheet = vec2(cell.x * .5, cell.y * CLOTH);
        float pixel = .7 * max(length(dFdx(sheet)), length(dFdy(sheet)));
        float width = .0045 + pixel;
        vec3 wire = (1. - smoothstep(vec3(0.), vec3(width), crease)) * min(1., .011 / width);
        vec3 haze = exp(-crease * 24.);
        float thread = wire.x + wire.y + .5 * wire.z, glow = haze.x + haze.y + .4 * haze.z;

        // Every pane has its own smoke, so the sheet reads as cut glass.
        vec3 face = normalize(cross(dFdx(world), dFdy(world))), view = normalize(cameraPosition - world);
        float square = abs(dot(face, view)), sheen = pow(1. - square, 3.);
        vec2 id = floor(slope);
        float pane = fract(sin(dot(vec3(id, band), vec3(41.3, 87.7, 19.1))) * 917.7);
        vec3 bounce = reflect(-view, face * sign(dot(face, view)));
        float lamp = pow(max(0., 1. - abs(bounce.y - .5) * 1.8), 5.) * pane;

        // Opposed chevrons run from the jambs to the eye, following the
        // quarter-metre stagger of the cuts. They part at the eye on release.
        vec2 away = abs(at.xy - vec2(0., eyeline));
        float reach = away.x + (.25 / CLOTH) * away.y;
        float well = smoothstep(.42, 1.35, length(away * vec2(1.7, .92)));
        float draw = .26 + .83 * exp(-reach * .55) + .8 * exp(-max(at.y - rail, 0.) * 2.2);
        draw *= 1. + .08 * sin(reach * 1.1 + clock * .7);
        draw *= well * smoothstep(0., 1.2, power * 10.5 + reach - 9.3);
        float front = smoothstep(-.05, .05, view.z * facing);
        vec3 hot = mix(vec3(1.8, .50, .085), vec3(1.0, .84, .60), relief);
        vec3 deep = mix(vec3(.074, .0075, .0075), vec3(.05, .045, .045), relief);
        vec3 color = deep * (.3 + pane) * (.55 + .5 * square) + (deep * 2. + .012) * sheen + vec3(.16, .07, .03) * lamp;
        float cover = mix(.40, .58, pane) + .25 * sheen;
        #ifdef TONE_MAPPING
          // Without the HDR target this blends after tone mapping, which lifts dark smoke into haze.
          color *= .22;
          cover *= .86;
        #endif
        color += hot * draw * (thread * mix(.34, 1., front) + .06 * glow * mix(.25, 1., front));
        gl_FragColor = vec4(color, clamp(cover * (1. - .4 * relief) + .5 * thread * draw, 0., .96));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}

function sheetGeometry() {
  const points = [], index = [], wide = 4 * Math.ceil(REACH) + 2;
  for (let row = 0; row <= ROWS; row++) {
    for (let i = 0; i < wide; i++) {
      // Alternate rows sit half a pane to the left. The jambs trim both ends.
      const x = (i - (row % 2 ? .5 : 0)) / 2 - Math.ceil(REACH);
      points.push(clamp(x, -REACH, REACH), row, (i * 7 + row * 3) % 5 / 2 - 1);
    }
  }
  for (let row = 0; row < ROWS; row++) {
    for (let i = 1; i < wide; i++) {
      const b = row * wide + i, a = b - 1, d = b + wide, c = d - 1;
      if (row % 2) index.push(a, c, b, b, c, d); else index.push(a, c, d, a, d, b);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setIndex(index);
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  // Pleats move in the shader, so bound their full travel here.
  geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 3.1, 0), 8.6);
  return geometry;
}

// A tall lens over a deep well. The iris floats inside it and turns to whoever
// is looking, so its parallax and its gaze both come from the camera.
function lensMaterial(uniforms) {
  return new THREE.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */`
      varying vec3 p, ray, toward, vWorld, skin;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.);
        mat3 local = transpose(mat3(modelMatrix));
        p = position;
        ray = local * (w.xyz - cameraPosition);
        toward = local * (cameraPosition - modelMatrix[3].xyz);
        skin = mat3(modelMatrix) * normal;
        vWorld = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: /* glsl */`
      uniform float iris, attention, relief, clock;
      varying vec3 p, ray, toward, vWorld, skin;
      ${galleryLight}
      void main() {
        vec3 d = normalize(ray);
        vec2 slide = d.xy / max(-d.z, .25);
        vec2 look = clamp(toward.xy / max(toward.z, .6) * .24, vec2(-.075, -.27), vec2(.075, .27));
        look = mix(vec2(0., .05), look, attention);
        vec2 q = p.xy + slide * .085 - look;
        float r = length(q), size = .178 * (.35 + .65 * iris);
        float soft = max(fwidth(r), .0006);

        // Slit pupil: two arcs meeting above and below.
        float tall = size * .86, slit = (.022 + .030 * (1. - iris) + .006 * attention) * max(0., 1. - q.y * q.y / (tall * tall));
        float pupil = abs(q.x) - slit;
        float angle = atan(q.x, q.y) - .75 * (1. - iris);
        float fine = 1. - smoothstep(.05, .16, fwidth(angle));
        float strand = .5 + .5 * cos(angle * 60. + 2.4 * sin(angle * 12.) + r * 40.);
        strand = mix(.5, strand * (.55 + .45 * cos(angle * 12. + 1.7)), fine);
        float inside = 1. - smoothstep(size - soft, size + soft, r);
        vec3 hot = mix(vec3(2.3, .70, .10), vec3(1.2, .95, .62), relief), low = mix(vec3(.62, .055, .012), vec3(.3, .22, .14), relief);
        vec3 color = mix(low, hot, .15 + .55 * strand) * inside * (1.10 - .85 * smoothstep(size * .25, size, r));
        color += hot * 1.25 * exp(-max(pupil, 0.) * 95.) * inside;
        color += hot * .8 * exp(-abs(r - size * .93) * 260.);
        color *= smoothstep(-.0015, .0015 + soft, pupil + step(tall, abs(q.y)));

        // Steps in the well fall away behind the iris.
        for (int i = 1; i < 4; i++) {
          float k = float(i);
          vec2 s = p.xy + slide * (.085 - .020 * k) - look * (1. - .28 * k);
          float ring = abs(length(s * vec2(1., .80 - .07 * k)) - size * (1.12 + .27 * k));
          color += low * (.55 / k) * exp(-ring * 240.);
        }
        color += low * .10 * exp(-max(r - size, 0.) * 14.);
        color *= iris;
        color += vec3(.002, .0024, .004);

        vec3 normal = normalize(skin), view = normalize(vWorld - cameraPosition);
        float fresnel = .04 + .96 * pow(1. - clamp(-dot(normal, view), 0., 1.), 5.);
        color += gallery(vWorld, reflect(view, normal), .02, 1.) * fresnel * 2.;
        gl_FragColor = vec4(color, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}

// The game's own face may still be loading, so the plate is drawn again once it is in.
function noticeMaterial() {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not draw lockdown notice');
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  function draw() {
    ctx.fillStyle = '#06121c';
    ctx.fillRect(0, 0, 768, 320);
    ctx.fillStyle = ctx.strokeStyle = '#ff9a3c';
    ctx.lineWidth = 9;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(100, 50);
    ctx.lineTo(150, 136);
    ctx.lineTo(50, 136);
    ctx.closePath();
    ctx.stroke();
    ctx.fillRect(95, 80, 10, 28);
    ctx.fillRect(95, 114, 10, 10);
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';
    ctx.letterSpacing = '6px';
    ctx.font = '600 78px Outfit, Arial, sans-serif';
    ctx.fillText('VESPER', 186, 136, 540);
    ctx.fillStyle = '#dccfb4';
    // Keep the wordmark fixed, but leave joined scripts unspaced on the notice.
    ctx.letterSpacing = locale === 'en' ? '4px' : '0px';
    ctx.font = '600 106px Outfit, Arial, sans-serif';
    ctx.fillText(tr('Lab sealed').toLocaleUpperCase(locale), 46, 266, 676);
    map.needsUpdate = true;
  }
  draw();
  document.fonts?.load('600 106px Outfit').then(draw, () => {});
  return new THREE.MeshBasicMaterial({ map, toneMapped: false });
}

// Two arcs that meet in a point above and below.
function almond(w, h, r, k, dx, dy) {
  const points = new Float64Array(8 * k);
  for (let i = 0; i < 4 * k; i++) {
    const a = (i / (2 * k)) * Math.PI - Math.PI / 2, side = i < 2 * k ? 1 : -1;
    const u = side * Math.sin(side > 0 ? a : a - Math.PI);
    points[2 * i] = dx + side * w / 2 * (1 - u * u);
    points[2 * i + 1] = dy + h / 2 * u;
  }
  return points;
}

const MOUTH = .252, TALL = .515;

const PLATE = { x: 4.17, y: .425, w: 1.348, h: .571 };

function buildInterlock(rig, eye) {
  const { graphite, shadow, steel, lapis, ivory, brass } = paints;
  const cam = rig.joint('Interlock', eye, 0, 0, 0);
  // A fixed bearing behind the socket carries a ring of twelve keyed shoes.
  // Keep the race below the front of the casting so it never masks the pupil.
  rig.turned(eye, 'z', [
    [-.094, .556, graphite], [-.076, .592], [-.041, .592, steel],
    [-.036, .587, graphite], [-.036, .574, shadow], [-.054, .574],
    [-.054, .451, lapis], [-.044, .451, steel], [-.044, .438, graphite],
    [-.054, .426], [-.094, .426], [-.094, .556],
  ], { k: 13, caps: [false, false] });
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, c = Math.cos(a), s = Math.sin(a);
    const key = i % 6 === 0;
    // Leave 2 mm behind even the folded tips of the lids. The lit keys
    // slide beneath the stationary lugs as they reach their stops.
    const at = [.502 * c, .502 * s, 0, 0, 0, a];
    rig.sweep(cam, 'z', [
      [-.055, .090, .229, .012, graphite], [-.037, .108, .229, .012, brass],
      [-.033, .100, .221, .010, key ? lapis : ivory], [-.026, .089, .208, .009],
    ], { at, k: 2, caps: [false, true] });
    if (key) rig.block(cam, ember, [.502 * c, .502 * s, -.025, 0, 0, a], .095, .039, .012, .003);
  }
  for (const side of [-1, 1]) {
    // The retaining lip overlaps the moving shoes with clearance for the lamp.
    rig.block(eye, graphite, [side * .427, 0, .003], .101, .153, .016, .004);
    rig.block(eye, ember, [side * .458, 0, .012], .035, .021, .009);
  }
  return cam;
}

function buildSeal(rig) {
  const { graphite, shadow, steel, inlay, ivory, brass } = paints;
  const lintel = rig.joint('Lintel', null, 0, TOP, 0);
  const rail = rig.joint('Rail', null, 0, SILL, 0);
  const bolts = rig.joint('Bolts', rail, 0, 0, 0);
  const plate = rig.joint('Notice', rail, 0, .1, 0);
  const eye = rig.joint('Vesper', null, 0, OUTSIDE, 0);
  const cam = buildInterlock(rig, eye);
  const lids = [0, 1, 2].map(i => rig.joint('Lid ' + i, eye, 0, 0, 0));

  // Beams are machined in sections with a 2 mm part line. Flat faces and 45 degree
  // chamfers make a wedge toward the side they shut out.
  function beam(bone, up) {
    const profile = [[.052, -.105], [.078, -.079], [.078, -.016], [.052, .010], [.052, .046], [.034, .078], [-.042, .078], [-.060, .060], [-.060, -.105]];
    // Every corner is listed twice so that each face keeps its own flat normal.
    // Mirroring reverses the winding, so the lintel reads the profile backwards.
    const corners = profile.flatMap(corner => [corner, corner]);
    if (up < 0) corners.reverse();
    const outline = (w, h, r, k) => {
      const points = new Float64Array(8 * k);
      for (let i = 0; i < 4 * k; i++) {
        const [z, y] = corners[Math.min(i, corners.length - 1)];
        points[2 * i] = z * w; points[2 * i + 1] = up * y * h;
      }
      return points;
    };
    for (let i = -8; i < 8; i++) {
      const left = i * .995 + .001, right = left + .993;
      rig.sweep(bone, 'x', [[left, .97, .97, 0, graphite], [left + .003, 1, 1, 0], [right - .003, 1, 1, 0], [right, .97, .97, 0]],
        { k: 5, shape: outline, caps: [true, true] });
      // Fasteners sit 22 mm in from the part line. The lintel is too high to show any.
      if (up > 0) for (const x of [left + .022, right - .022]) for (const y of [-.062, -.033]) {
        rig.turned(bone, 'z', [[.0775, .0060, shadow], [.0783, .0060], [.0783, .0044, steel], [.0788, .0036]], { k: 2, at: [x, y, 0], caps: [false, true] });
      }
    }
    rig.block(bone, shadow, [0, -.012 * up, -.004], 15.94, .15, .088);
    // One thin lamp seam in a sunk channel, brass on its working edge.
    rig.block(bone, shadow, [0, .029 * up, .0518], 15.9, .016, .0014);
    rig.block(bone, ember, [0, .029 * up, .0522], 15.9, .0055, .0014);
    rig.block(bone, brass, [0, .0395 * up, .0520], 15.9, .0026, .0014);
  }
  beam(rail, 1);
  beam(lintel, -1);
  // The steel pin stays captive in a flared guide throughout the stroke.
  // Once seated its toe reaches deck level and the collar rests on the guide.
  for (let i = -7; i <= 7; i += 2) {
    const at = [i * .995, 0, -.005];
    rig.turned(rail, 'y', [
      [.045, .076, graphite], [.084, .076, ivory], [.112, .054, brass],
      [.115, .051, shadow], [.115, .025],
    ], { k: 3, at, caps: [false, false] });
    rig.turned(bolts, 'y', [
      [.030, .024, steel], [.275, .024, graphite], [.275, .048],
      [.304, .048, ember], [.315, .048, graphite], [.320, .042],
    ], { k: 4, at, caps: [false, true] });
  }
  // Tie rods stretch between the beams. They brace the far side of the sheet.
  for (const x of [-6.0, -3.98, -1.99, 1.99, 3.98, 6.0]) {
    rig.sweep(lintel, 'y', [[SILL - TOP + .08, .026, .026, .006, steel], [-.10, .026, .026, .006]], { k: 2, at: [x, 0, -.135], blend: [rail, -.10, SILL - TOP + .08] });
    for (const [bone, up] of [[lintel, -1], [rail, 1]]) rig.block(bone, graphite, [x, .085 * up, -.105], .07, .06, .10, .005);
  }
  // Each notice is a glass plate in a thin dark bezel, closed at the back.
  for (const s of [-1, 1]) {
    const { x, y, w, h } = PLATE, at = [s * x, y - .1, 0];
    rig.frame(plate, 'z', w, h, .018, [[-.018, .020, graphite], [.0085, .020], [.0115, .017], [.0115, .0025, brass], [.0090, 0, shadow], [.0030, 0]], { k: 4, at, caps: [true, false] });
    for (const dx of [-.5, .5]) rig.block(plate, graphite, [s * x + dx, -.040, -.004], .060, .100, .022, .003);
  }
  // A broad slide on the back of the eye runs up into the lintel.
  rig.sweep(eye, 'y', [[.62, .103, .064, .010, steel], [TOP - OUTSIDE - .04, .103, .064, .010]],
    { k: 2, at: [0, 0, -.066], blend: [lintel, .62, TOP - OUTSIDE - .04] });
  rig.block(lintel, graphite, [0, -.060, -.035], .179, .145, .147, .014);

  // Eye socket: an almond casting with one engraved band sunk between brass edges,
  // a thin lamp seam, then a plain funnel down to the leaves.
  const socket = [[-.105, .16, .44, 0, shadow], [-.100, .44, 1.08, 0, graphite], [-.060, .64, 1.40, 0], [-.052, .66, 1.44, 0], [-.010, .80, 1.64, 0], [.031, .834, 1.692, 0, brass],
    [.036, .824, 1.678, 0, graphite], [.036, .772, 1.604, 0, brass], [.0335, .767, 1.597, 0, shadow], [.027, .767, 1.597, 0, inlay], [.027, .695, 1.494, 0, shadow],
    [.0335, .695, 1.494, 0, brass], [.036, .690, 1.487, 0, graphite], [.036, .672, 1.461, 0, shadow], [.030, .670, 1.458, 0, ember], [.030, .660, 1.444, 0, shadow], [.036, .658, 1.441, 0, graphite],
    [.048, .632, 1.404, 0], [.048, .624, 1.392, 0], [.034, .570, 1.18, 0, steel], [.040, .558, 1.156, 0], [.038, .546, 1.13, 0, shadow], [.022, .528, 1.09, 0], [-.02, .520, 1.075, 0]];
  rig.sweep(eye, 'z', socket, { k: 9, shape: almond, caps: [true, false] });
  // The lugs share the retaining lip's rear plane, clear of the moving keys.
  for (const sx of [-1, 1]) {
    for (const [y, tilt] of [[.40, .34], [0, 0], [-.40, -.34]]) {
      const x = sx * .424 * (1 - (y / .845) ** 2);
      rig.block(eye, graphite, [x, y, .010, 0, 0, sx * -tilt], .046, .110, .030, .005);
      rig.turned(eye, 'z', [[.0245, .0075, shadow], [.0256, .0075], [.0256, .0055, steel], [.0262, .0045]], { k: 3, at: [x + sx * .010, y, 0], caps: [false, true] });
    }
  }
  // Three nested leaves on each side. Their inner edges follow a joint that is
  // scaled toward the slit; their outer edges stay with the next leaf.
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const inner = lids[i], outer = lids[i + 1] ?? eye;
      rig.sheet(4, 17, i ? steel : graphite, (column, v) => {
        const c = side > 0 ? column : 3 - column;
        const u = 2 * v - 1, x = side * MOUTH * (1 - u * u), curve = -.55 * u;
        const depth = .022 - .03 * u * u;
        const lip = i ? graphite : ember;
        return [
          { p: [x, u * TALL, depth - .014], normal: [-side, curve, .25], bone: inner, coat: lip, tone: i ? 1.5 : 1 },
          { p: [x + side * .001, u * TALL, depth], normal: [-side * .4, curve, 1], bone: inner, coat: lip, tone: i ? 1.5 : 1 },
          { p: [x + side * .012, u * TALL, depth + .001], normal: [side * .35, curve, 1], bone: inner, tone: 1.15 },
          { p: [x + side * .016 * (i === 2 ? 2 : 1), u * TALL, depth - .016], normal: [side * .6, curve, 1], bone: outer, tone: .4 },
        ][c];
      });
    }
  }
  return { lintel, rail, bolts, plate, eye, lids, cam };
}

function lensGeometry() {
  const points = [], normals = [], index = [], columns = 9, rows = 19;
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < columns; i++) {
      const u = 2 * j / (rows - 1) - 1, s = 2 * i / (columns - 1) - 1, wide = (MOUTH + .012) * (1 - u * u);
      points.push(s * wide, u * (TALL + .01), -.018 + .022 * (1 - s * s) * (1 - u * u));
      normals.push(.35 * s, .30 * u, 1);
      if (i && j) {
        const e = j * columns + i;
        index.push(e - columns - 1, e - columns, e, e - columns - 1, e, e - 1);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setIndex(index);
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  return geometry;
}

export function createLock(scene) {
  const root = new THREE.Group();
  root.name = 'Vesper lockdown';
  root.position.z = -3.7;
  scene.add(root);
  const value = v => ({ value: v });
  const shared = { limb: value(new THREE.Color(.10, .24, .62)), house: value(.5), lamp: value(1), relief: null };
  const calm = value(0), clock = value(0), rail = value(SILL), eyeline = value(OUTSIDE);
  const rig = createRig(root);
  const { lintel, rail: bar, bolts, plate: hinge, eye, lids, cam } = buildSeal(rig);
  rig.finish(createFinish(shared), new THREE.Vector3(0, 3.1, 0), 8.8);
  // Notices rise out of the rail once it has landed.
  const plates = [-1, 1].map(s => {
    const plate = new THREE.PlaneGeometry(PLATE.w, PLATE.h).translate(s * PLATE.x, PLATE.y - .1, .004), uv = plate.attributes.uv;
    return { plate, uv };
  });
  const words = new THREE.BufferGeometry();
  words.setIndex([0, 2, 1, 2, 3, 1, 4, 6, 5, 6, 7, 5]);
  words.setAttribute('position', new THREE.Float32BufferAttribute(plates.flatMap(({ plate }) => [...plate.attributes.position.array]), 3));
  words.setAttribute('uv', new THREE.Float32BufferAttribute(plates.flatMap(({ uv }) => [...uv.array]), 2));
  plates.forEach(({ plate }) => plate.dispose());
  const notice = new THREE.Mesh(words, noticeMaterial());
  hinge.add(notice);

  const sheet = sheetMaterial({ rail, clock, eyeline, relief: calm, slack: value(0), power: value(0), facing: value(1) });
  const field = new THREE.Mesh(sheetGeometry(), sheet);
  root.add(field);
  const lens = new THREE.Mesh(lensGeometry(), lensMaterial({
    limb: shared.limb, house: shared.house, clock, relief: calm, iris: value(0), attention: value(0),
  }));
  eye.add(lens);

  let travel = 0, home = OUTSIDE;
  const pose = {};
  function update(time, dt, locked) {
    // Once seated, the lens tracks in the shader. Only the glass needs time.
    if (locked && travel === SEAL && calm.value === 0 && eyeline.value === home) {
      clock.value = time;
      return;
    }
    // A whole second in one step means motion is reduced: go straight to the end.
    travel = dt >= 1 ? (locked ? SEAL : 0) : clamp(travel + (locked ? dt : -1.35 * dt), 0, SEAL);
    root.visible = travel > 0;
    if (!root.visible) {
      calm.value = 0;
      return;
    }
    calm.value = damp(calm.value, locked ? 0 : 1, dt >= 1 ? 99 : 5, dt);
    sealPose(travel, pose, calm.value);
    bar.position.y = rail.value = pose.rail;
    sheet.uniforms.slack.value = pose.slack;
    sheet.uniforms.power.value = pose.power;
    clock.value = time;
    lintel.position.y = TOP + .12 * (1 - pose.clamp);
    bolts.position.y = -.16 * pose.bolts;
    // The rail carries the eye clear of its top lip, then the slide brakes
    // over the final 60 cm while the rail continues down to the sill.
    const lift = pose.rail + .96 - home;
    eye.position.y = eyeline.value = home + (lift > .6 ? lift : Math.max(0, lift + .6) ** 2 / 2.4);
    eye.position.z = .125;
    cam.rotation.z = (1 - pose.cam) * Math.PI / 3;
    // The leading leaf gathers each nested leaf only when its lip catches.
    const opening = lerp(.012, .93, pose.lids);
    lids[0].scale.x = opening;
    lids[1].scale.x = Math.max(.37, opening + .035);
    lids[2].scale.x = Math.max(.71, opening + .070);
    lens.material.uniforms.iris.value = pose.iris;
    lens.material.uniforms.attention.value = pose.gaze;
    hinge.scale.y = Math.max(.001, pose.notice);
    notice.visible = pose.notice > 0;
    shared.lamp.value = (.25 + .75 * pose.power) * (1 - .35 * calm.value);
  }
  function faceLab(inside) {
    root.rotation.y = inside ? Math.PI : 0;
    sheet.uniforms.facing.value = inside ? -1 : 1;
    home = inside ? INSIDE : OUTSIDE;
  }
  update(0, 1, false);
  return { update, faceLab };
}
