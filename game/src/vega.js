import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const PI = Math.PI;
const ivory = 0xe0ceb3, blue = 0x0e274d, steel = 0x273c53, ink = 0x07131f, gold = 0xd28a3f;

// A repeating pair of ogees and tiny rosettes, inlaid into the crown and bib.
// Mipmaps let the fine wirework fade out cleanly at the far end of the deck.
function inlay() {
  const size = 128;
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x + .5) / size, v = (y + .5) / size;
      const curve = .5 - .25 * Math.cos(2 * PI * v);
      const line = Math.abs(Math.abs(2 * u - 1) - curve);
      const stud = Math.hypot(Math.abs(2 * u - 1) - .25, 2 * Math.min(v, 1 - v));
      const grain = 3 * Math.sin(x * 419 + y * 31) * Math.cos(y * 19 - x * 37);
      const i = 4 * (x + y * size);
      const k = stud < .042 ? 1 : .65 * (1 - THREE.MathUtils.smoothstep(line, .006, .025));
      data[i] = 12 + 147 * k + grain;
      data[i + 1] = 37 + 68 * k + grain;
      data[i + 2] = 78 - 24 * k + grain;
      data[i + 3] = 255;
    }
  }
  const map = new THREE.DataTexture(data, size, size);
  map.colorSpace = THREE.SRGBColorSpace;
  map.magFilter = THREE.LinearFilter;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.generateMipmaps = true;
  map.wrapT = map.wrapS = THREE.RepeatWrapping;
  map.needsUpdate = true;
  return map;
}

// One vertex-coloured mesh per moving assembly, with separate optics and lamps.
function rigid(parent, name, x, y, z) {
  const node = new THREE.Group();
  node.name = name;
  node.position.set(x, y, z);
  parent.add(node);
  return node;
}

export function createVega(scene) {
  const root = rigid(scene, 'Vega', 0, 0, 0);
  const enamel = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: .41, roughness: .29 });
  const royal = new THREE.MeshStandardMaterial({ map: inlay(), metalness: .29, roughness: .26 });
  const brass = new THREE.MeshStandardMaterial({ color: 0xf2a34e, metalness: .73, roughness: .23 });
  const glass = new THREE.MeshStandardMaterial({ color: 0x031020, metalness: .48, roughness: .16 });
  const cyan = new THREE.MeshStandardMaterial({ color: 0x0d5266, emissive: 0x39e9ff, emissiveIntensity: 1.85 });
  const optic = new THREE.MeshBasicMaterial({ vertexColors: true });
  const amber = new THREE.MeshStandardMaterial({ color: 0x9b4916, emissive: 0xff921e });
  const signal = new THREE.MeshStandardMaterial({ color: 0xe8a355, emissive: 0xff8b14 });
  const pending = new Map();

  function part(node, geo, color, x, y, z, rx = 0, ry = 0, rz = 0) {
    if (geo.index) {
      const flat = geo.toNonIndexed();
      geo.dispose();
      geo = flat;
    }
    const mat = color.isMaterial ? color : enamel;
    if (!mat.map) geo.deleteAttribute('uv');
    geo.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x, y, z);
    if (mat === enamel) {
      const rgb = new THREE.Color(color);
      const values = new Float32Array(geo.attributes.position.count * 3);
      for (let i = 0; i < values.length; i += 3) rgb.toArray(values, i);
      geo.setAttribute('color', new THREE.BufferAttribute(values, 3));
    }
    if (!pending.has(node)) pending.set(node, new Map());
    const batches = pending.get(node);
    if (!batches.has(mat)) batches.set(mat, []);
    batches.get(mat).push(geo);
  }
  function box(node, color, x, y, z, w, h, d, r, ...angles) {
    const geo = new RoundedBoxGeometry(w, h, d, r > .075 ? 5 : r > .04 ? 3 : r > .01 ? 2 : 1, r);
    if (color === royal) {
      const uv = geo.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 3, uv.getY(i) * 2);
    }
    part(node, geo, color, x, y, z, ...angles);
  }
  function drum(node, color, x, y, z, top, bottom, h, axis = 'y') {
    const segments = top < .012 ? 8 : top < .07 ? 16 : 32;
    part(node, new THREE.CylinderGeometry(top, bottom, h, segments), color, x, y, z,
      axis === 'z' ? PI / 2 : 0, 0, axis === 'x' ? -PI / 2 : 0);
  }
  function bead(node, color, x, y, z, radius, gauge, axis = 'x') {
    part(node, new THREE.TorusGeometry(radius, gauge, 6, radius > .06 ? 36 : 24),
      color, x, y, z, 0, axis === 'x' ? PI / 2 : 0);
  }
  // Follow the shell's rounded corners with a turned profile. Each section
  // specifies distance along the head and offset from its perimeter.
  function band(node, color, y, w, h, r, profile) {
    const xyz = [], uv = [], indices = [];
    const count = 9, row = 4 * count + 1;
    const arc = PI * r / 2, dx = w - 2 * r, dy = h - 2 * r;
    const perimeter = 4 * arc + 2 * (dx + dy);
    const starts = [0, arc + dx, 2 * arc + dx + dy, 3 * arc + 2 * dx + dy, perimeter];
    for (const [j, [z, offset]] of profile.entries()) {
      for (let i = 0; i < row; i++) {
        const quadrant = Math.floor(i / count);
        const fraction = (i % count) / (count - 1);
        const a = (quadrant + fraction) * PI / 2;
        const cx = (quadrant === 1 || quadrant === 2 ? -1 : 1) * (w / 2 - r);
        const cy = (quadrant % 4 < 2 ? 1 : -1) * (h / 2 - r);
        xyz.push(cx + (r + offset) * Math.cos(a), cy + (r + offset) * Math.sin(a), z);
        uv.push(14 * (starts[quadrant] + arc * fraction) / perimeter, j / (profile.length - 1));
        if (i && j) {
          const end = j * row + i;
          indices.push(end - row - 1, end - row, end, end - row - 1, end, end - 1);
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setIndex(indices);
    geo.setAttribute('position', new THREE.Float32BufferAttribute(xyz, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.computeVertexNormals();
    part(node, geo, color, 0, y, 0);
  }
  function star(node, y, z, size, color) {
    const outline = new THREE.Shape();
    for (let i = 0; i < 16; i++) {
      const a = i * PI / 8, r = i % 2 ? size * .58 : size;
      outline[i ? 'lineTo' : 'moveTo'](Math.sin(a) * r, Math.cos(a) * r);
    }
    outline.closePath();
    part(node, new THREE.ShapeGeometry(outline), color, 0, y, z);
  }

  const body = rigid(root, 'Pelvis', 0, .59, 0);
  const torso = rigid(body, 'Breathing chassis', 0, .085, 0);
  box(body, blue, 0, .012, 0, .325, .138, .214, .06);
  box(body, steel, 0, .023, 0, .332, .032, .22, .015);
  box(body, gold, 0, .024, .111, .072, .03, .009, .004);
  drum(body, ink, 0, .095, 0, .111, .121, .08);
  drum(body, gold, 0, .097, 0, .118, .118, .014);
  box(torso, ivory, 0, .167, 0, .39, .274, .278, .094);
  box(torso, royal, 0, .175, .094, .283, .235, .114, .055);
  band(torso, brass, .175, .283, .235, .055, [[.092,-.003],[.099,.003],[.108,.003],[.114,-.004]]);
  box(torso, steel, 0, .167, -.112, .253, .213, .103, .046);
  for (let i = 0; i < 4; i++) {
    box(torso, ink, 0, .118 + i * .031, -.164, .146, .013, .01, .004);
  }
  drum(torso, ink, 0, .198, .15, .061, .061, .012, 'z');
  bead(torso, brass, 0, .198, .156, .056, .0045, 'z');
  star(torso, .198, .157, .051, brass);
  star(torso, .198, .158, .031, blue);
  star(torso, .198, .159, .018, cyan);
  // Stroked lettering stays crisp without fonts, texture requests or a DOM.
  const letters = [
    [[0,1,.5,0],[.5,0,1,1]],
    [[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],
    [[1,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,1,.47],[1,.47,.56,.47]],
    [[0,0,.5,1],[.5,1,1,0],[.19,.39,.81,.39]],
  ];
  letters.forEach((letter, i) => {
    for (const [a,b,c,d] of letter) {
      const dx = (c-a)*.022, dy = (d-b)*.028;
      part(torso, new THREE.BoxGeometry(Math.hypot(dx,dy)+.003, .0045, .003), ivory,
        (i-1.5)*.035 + (a+c-1)*.011, .098 + (b+d)*.014, .152, 0, 0, Math.atan2(dy,dx));
    }
  });
  drum(torso, steel, 0, .313, 0, .093, .111, .071);
  drum(torso, gold, 0, .307, 0, .105, .105, .015);

  const head = rigid(torso, 'Gimbal', 0, .342, 0);
  box(head, ivory, 0, .151, -.01, .521, .352, .398, .128);
  band(head, royal, .151, .521, .352, .128, [[-.077,.003],[.027,.003]]);
  for (const z of [-.077, .027]) {
    band(head, brass, .151, .521, .352, .128,
      [[z-.005,-.001],[z-.003,.006],[z+.003,.006],[z+.005,-.001]]);
  }
  // A dark gasket under the gold rim separates the visor from the ceramic.
  band(head, blue, .151, .484, .274, .072,
    [[.05,-.004],[.094,.008],[.14,.011],[.167,.006],[.19,-.019]]);
  band(head, brass, .151, .484, .274, .072,
    [[.139,.009],[.148,.014],[.169,.012],[.185,.004],[.202,-.008],[.205,-.023],[.2,-.038]]);
  box(head, glass, 0, .151, .157, .473, .262, .116, .057);
  box(head, blue, 0, .15, -.195, .225, .095, .04, .019);
  box(head, cyan, 0, .151, -.216, .114, .009, .006, .003);
  const eyes = rigid(head, 'Eyes', 0, .166, .215);
  const voice = rigid(head, 'Transmitter', 0, .075, .215);
  const bars = [];
  for (let i = 0; i <= 3; i++) {
    const row = rigid(voice, 'Voice lamps', 0, .0012*i*i, 0);
    for (const sign of i ? [-1, 1] : [1]) {
      box(row, signal, sign*.012*i, 0, 0, .008, .007, .005, .0025);
    }
    bars.push(row);
  }

  // The aerial folds back against the receiver while running. Its pivot is
  // behind the side cap so it stays outside the shell throughout its travel.
  const aerial = rigid(head, 'Aerial', .265, .171, -.068);
  drum(aerial, steel, 0, .073, 0, .006, .012, .151);
  drum(aerial, gold, 0, .09, 0, .012, .013, .024);
  drum(aerial, gold, 0, .144, 0, .015, .008, .019);
  part(aerial, new THREE.SphereGeometry(.015, 14, 10), signal, 0, .159, 0);

  const sides = [];
  const link = .277;
  for (const s of [-1, 1]) {
    const eye = rigid(eyes, 'Optic', s*.091, 0, 0);
    // The rounded caps extend down into the visor so there is no gap in profile.
    const lens = new THREE.CapsuleGeometry(.025, .041, 6, 20, 6);
    const vertices = lens.attributes.position;
    const glow = new THREE.BufferAttribute(new Float32Array(vertices.count * 3), 3);
    for (let i = 0; i < vertices.count; i++) {
      const edge = Math.max(0, vertices.getZ(i) / .025);
      const core = edge ** 2 * (1 + 6 * vertices.getY(i));
      glow.setXYZ(i, .012 + .66 * core ** 3, .29 + 2.2 * core, .56 + 2.9 * core);
    }
    lens.setAttribute('color', glow);
    lens.scale(1, 1, .33);
    part(eye, lens, optic, 0, 0, 0);
    drum(head, steel, s*.25, .146, -.025, .105, .105, .052, 'x');
    drum(head, blue, s*.28, .146, -.025, .096, .096, .014, 'x');
    bead(head, brass, s*.281, .146, -.025, .096, .0075);
    bead(head, brass, s*.288, .146, -.025, .071, .003);
    drum(head, ink, s*.29, .146, -.025, .065, .065, .012, 'x');
    bead(head, brass, s*.294, .146, -.025, .055, .005);
    drum(head, brass, s*.297, .146, -.025, .031, .031, .01, 'x');
    drum(head, amber, s*.302, .146, -.025, .021, .021, .004, 'x');
    for (let i = 0; i < 8; i++) {
      const a = i * PI / 4;
      drum(head, brass, s*.288, .146 + .081 * Math.sin(a), -.025 + .081 * Math.cos(a),
        .0045, .0045, .005, 'x');
    }
    for (let i = -1; i <= 1; i++) {
      box(head, steel, s*.147+i*.018, .124, -.207, .009, .04, .009, .004, 0, 0, s*.26);
    }

    const arm = rigid(torso, 'Shoulder', s*.229, .222, 0);
    const elbow = rigid(arm, 'Elbow', 0, -.221, 0);
    drum(arm, steel, 0, 0, 0, .068, .068, .133, 'x');
    box(arm, blue, s*.02, .003, 0, .124, .148, .167, .057);
    drum(arm, gold, s*.081, .006, 0, .042, .042, .012, 'x');
    drum(arm, blue, s*.088, .006, 0, .032, .032, .009, 'x');
    drum(arm, gold, s*.093, .006, 0, .015, .015, .005, 'x');
    box(arm, gold, s*.022, 0, .083, .045, .009, .004, .002);
    drum(arm, blue, 0, -.128, 0, .054, .039, .148);
    drum(arm, gold, 0, -.172, 0, .05, .049, .014);
    drum(elbow, steel, 0, 0, 0, .049, .049, .105, 'x');
    drum(elbow, ink, s*.053, 0, 0, .032, .032, .009, 'x');
    box(elbow, ivory, 0, -.11, 0, .114, .151, .126, .042);
    box(elbow, blue, s*.056, -.11, 0, .008, .083, .038, .004);
    box(elbow, gold, s*.061, -.11, 0, .004, .059, .008, .002);
    drum(elbow, blue, 0, -.18, 0, .055, .05, .034);
    drum(elbow, gold, 0, -.196, 0, .05, .05, .009);
    const hand = rigid(elbow, 'Gripper', 0, -.202, 0);
    box(hand, steel, 0, -.038, 0, .071, .075, .097, .026);
    box(hand, blue, s*.027, -.038, 0, .036, .065, .093, .017);
    for (let i = -1; i <= 1; i++) {
      box(hand, ivory, -s*.008, -.084, i*.031, .046, .058, .026, .012, 0, 0, -s*.28);
    }
    box(hand, ivory, -s*.035, -.047, .045, .031, .061, .032, .014, -.43);

    const thigh = rigid(body, 'Hip', s*.099, 0, 0);
    const knee = rigid(thigh, 'Knee', 0, -link, 0);
    const foot = rigid(knee, 'Ankle', 0, -link, 0);
    drum(thigh, steel, 0, -.139, 0, .059, .055, .272);
    box(thigh, ivory, 0, -.143, 0, .141, .171, .154, .052);
    drum(thigh, gold, 0, -.215, 0, .066, .066, .014);
    drum(knee, ink, 0, 0, 0, .066, .066, .135, 'x');
    drum(knee, gold, s*.069, 0, 0, .045, .045, .008, 'x');
    drum(knee, steel, s*.074, 0, 0, .035, .035, .01, 'x');
    box(knee, blue, 0, -.022, .047, .119, .107, .07, .034);
    drum(knee, steel, 0, -.166, 0, .059, .049, .219);
    box(knee, ivory, 0, -.144, 0, .143, .176, .148, .042);
    box(knee, blue, 0, -.147, .072, .048, .118, .013, .006);
    box(knee, gold, 0, -.147, .08, .007, .098, .004, .002);
    drum(knee, gold, 0, -.226, 0, .066, .065, .016);
    box(foot, ink, 0, -.071, .036, .17, .038, .264, .018);
    box(foot, blue, 0, -.039, .036, .17, .055, .26, .026);
    box(foot, blue, 0, -.012, .029, .164, .093, .236, .045);
    box(foot, gold, 0, -.044, .037, .172, .009, .209, .004);
    box(foot, gold, 0, -.033, .163, .072, .011, .008, .004);
    sides.push({ s, eye, arm, elbow, hand, thigh, knee, foot });
  }

  for (const [node, batches] of pending) {
    for (const [mat, parts] of batches) {
      const geometry = mergeGeometries(parts);
      node.add(new THREE.Mesh(geometry, mat));
      for (const geo of parts) geo.dispose();
    }
  }
  pending.clear();
  const shade = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    vertexShader: 'varying vec2 v; void main(){ v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'varying vec2 v; void main(){ gl_FragColor=vec4(.006,.014,.026,.42*(1.-smoothstep(.0,.5,length(v)))); }',
  }));
  shade.rotation.x = -PI/2;
  shade.position.y = .003;
  shade.scale.set(1.07, .82, 1);
  root.add(shade);
  for (const side of sides) {
    side.contact = shade.clone();
    side.contact.position.x = side.s * .099;
    root.add(side.contact);
  }

  // The boots keep their travel direction. Let the chassis share a side
  // glance so the gimbal never has to spin all the way round.
  head.rotation.order = 'YXZ';
  head.rotation.x = -.225;
  const aim = new THREE.Vector3(), inverse = new THREE.Quaternion();
  let twist = 0, attention = 0;

  function turn(angle, target, step) {
    const delta = (target - angle) * (1 - Math.exp(-14 * step));
    return angle + THREE.MathUtils.clamp(delta, -5.5 * step, 5.5 * step);
  }

  let cycle = 0, stride = 0, duty = .5, speech = 0, inflection = 0;
  function animate(time, dt, speed, talking, mood, viewer) {
    const v = THREE.MathUtils.clamp(speed, 0, 4.6);
    const step = THREE.MathUtils.clamp(dt, 0, .1);
    const cadence = .87 + .43*v;
    // Shorter support time at running speed lets both feet leave the deck.
    const support = Math.min(.5, .416*cadence/Math.max(v,.001));
    duty = THREE.MathUtils.damp(duty, support, 19, step);
    cycle = (cycle + step*cadence*Math.min(1, v*6)) % 1;
    stride = THREE.MathUtils.damp(stride, v*support/cadence, 19, step);
    speech = THREE.MathUtils.damp(speech, talking ? 1 : 0, 10, step);
    // Speech arrives as a gate, so let the mouth follow a quick syllable rhythm
    // and the eyes, hand and aerial settle more slowly after each phrase.
    const pulse = speech*(.53+.29*Math.sin(24*time)+.18*Math.sin(33*time));
    inflection = THREE.MathUtils.damp(inflection, pulse, 6, step);
    const moving = stride/.416, phase = 2*PI*(cycle + (.5-duty)/2);
    const swing = Math.cos(phase), lift = Math.sin(phase);
    const breath = Math.sin(2.38*time);
    // Crouch through the longer return arc at speed to keep both leg targets
    // inside the two links' reach, including the overshoot after toe-off.
    body.position.y = .59 + .004*breath + moving*(.005-.013*Math.cos(phase*2)-.092*(.5-duty));
    torso.position.x = .014*lift*moving;
    const pilot = root.userData.pilot;
    const target = viewer ?? pilot;
    const looking = (target?.looking ?? pilot?.looking ?? !!viewer) === true &&
      Number.isFinite(target?.x) && Number.isFinite(target.y) && Number.isFinite(target.z);
    let bearing = 0;
    if (looking) {
      body.worldToLocal(aim.copy(target)).sub(torso.position);
      bearing = Math.atan2(aim.x, aim.z);
    }
    attention = THREE.MathUtils.damp(attention, looking ? 1 : 0, 14, step);
    twist = THREE.MathUtils.damp(twist, THREE.MathUtils.clamp(.28*bearing, -.45, .45), 8, step);
    torso.rotation.y = twist + .103*swing*moving;
    torso.rotation.x = .09*moving;
    let yaw = -.75*torso.rotation.y + (.058+.047*speech)*Math.sin(1.85*time);
    let pitch = -.225 - torso.rotation.x + .11*moving + .024*breath +
      speech*(.049*Math.sin(time*8)+.031*Math.sin(time*4.3));
    if (looking) {
      // Work in the moving chassis frame. The optics sit above the pivot,
      // so aim their forward axis at eye height even at arm's length.
      aim.applyQuaternion(inverse.copy(torso.quaternion).invert()).sub(head.position);
      const elevation = Math.atan2(aim.y, Math.hypot(aim.x, aim.z));
      const offset = Math.asin(eyes.position.y / Math.max(.4, aim.length()));
      yaw = THREE.MathUtils.clamp(Math.atan2(aim.x, aim.z), -1.35, 1.35);
      pitch = THREE.MathUtils.clamp(offset - elevation, -.8, .45);
    }
    head.rotation.y = turn(head.rotation.y, yaw, step);
    head.rotation.x = turn(head.rotation.x, pitch, step);
    head.rotation.z = .025*Math.cos(time*1.7) + .078*speech*Math.sin(time*3);
    aerial.rotation.x = -.54-.43*moving+.53*inflection+.047*breath+.09*lift*moving;
    aerial.rotation.z = -.082+.048*speech*Math.sin(time*8);
    const blink = Math.min(Math.abs(time%4.91-3.71), Math.abs(time%10.1-2.33));
    eyes.scale.y = .086 + .914*THREE.MathUtils.smoothstep(blink, .017, .108);
    eyes.position.x = .009*Math.tanh(3*Math.sin(time*1.61))*(1-.68*speech)*(1-attention);
    eyes.position.y = .166+.007*inflection+.003*breath;
    amber.emissiveIntensity = .94+1.4*inflection;
    signal.emissiveIntensity = 1.2+2.3*pulse;
    for (let i = 0; i < bars.length; i++) {
      bars[i].scale.y = 1 + (4-i)*pulse*(.73+.26*Math.sin(time*23-i*1.3));
    }

    for (const { s, eye, arm, elbow, hand, thigh, knee, foot, contact } of sides) {
      const emphasis = speech*Math.sin(time*3.1+s*.75);
      eye.position.y = .004*emphasis;
      eye.rotation.z = -s*(.056+.13*inflection)+.072*emphasis;
      eye.scale.y = 1-.1*moving+.12*inflection+.096*emphasis;
      const p = (cycle + (s < 0 ? .5 : 0)) % 1;
      const u = Math.max(0, (p-duty)/(1-duty));
      // Cubic return matches stance velocity at toe-off and touchdown.
      const z = stride*(.5 - p/duty + u*u*(3-2*u)/duty);
      const arc = Math.sin(PI*u)**2;
      const down = body.position.y - .09 - .109*moving*arc;
      const halfBend = Math.acos(Math.min(1, Math.hypot(down,z)/(2*link)));
      thigh.rotation.x = -Math.atan2(z,down) - halfBend;
      knee.rotation.x = 2*halfBend;
      foot.rotation.x = -thigh.rotation.x - knee.rotation.x + .21*arc*moving*(1-2*u);
      const spread = 1-.65*arc*moving;
      contact.scale.set(.34*spread, .49*spread, 1);
      contact.position.z = z+.036;
      const gesture = speech*(1-moving)*(s > 0 ? 1 : .38);
      arm.rotation.z = s*(.099+.039*moving+.062*gesture);
      arm.rotation.x = .112+.49*s*swing*moving-.23*gesture+.017*breath;
      elbow.rotation.x = -.29-.32*moving-gesture*(.77+.175*Math.cos(time*5));
      hand.rotation.z = -s*(.092+.131*gesture);
      hand.rotation.y = s*gesture*(.52+.17*Math.sin(time*4));
      hand.rotation.x = gesture*(.2*Math.sin(time*6)-.18*inflection);
    }
  }
  animate(0,0,0,false);
  return { root, animate };
}
