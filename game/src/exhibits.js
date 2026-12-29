import * as THREE from 'three';
import { RAKE, createHardware, createSheet, engraved, finishes, flank, ink, round, tilt } from './hardware.js';
import { createKit, createPalette, createSurface, createTurningDepth, range } from './hangar.js';
import { tautLine } from './path.js';

const PI = Math.PI;
const { lerp, smoothstep } = THREE.MathUtils;

// The seal die and the orrery's lamp bezel share a twelve-point sun.
const sun = (tip, root) => Array.from({ length: 24 }, (_, i) => {
  const a = i * PI / 12, r = i % 2 ? root : tip;
  return [r * Math.cos(a), r * Math.sin(a)];
});

// The two wall instruments stand on one casting: plinth, vented trunk and a
// raked working edge with the key at its centre.
function stand(kit, tools, w, title) {
  const { foot, hull, inlet, mirrored, panel, rest, vent, within } = tools;
  foot(w - .3, .02, .86, .6);
  mirrored(s => within(flank(s, w / 2 - .15, .33, .42), () => panel(.27, .4, { edge: 'alloy' })));
  within(flank(1, w / 2 - .15, .2, .1), inlet);
  within(tilt(.33, .905, Math.atan(1 / 6)), () => vent(w - .44, .36, { title, top: .05, em: .046, y: -.005 }));
  hull([[.02, .615], [1.0, .615], [1.07, .68], [1.07, .7], [.93, .933], [.02, .933]], w);
  rest(.4, .655, 1.052);
}
const edge = tilt(.8165, 1, RAKE);

const [gap, axis] = [.43, 1.74];
// Both reels under one skin. The outline alone says what the machine is.
function lobes(r, low, n = 26) {
  const inner = r > gap ? Math.acos(gap / r) : 0, arc = (x, from, to) => range(from, to, n).map(a => [x + r * Math.cos(a), axis + r * Math.sin(a)]);
  const right = arc(gap, 0, PI - inner), left = arc(-gap, inner, PI);
  return [[-gap - r, low], [gap + r, low], ...right, ...(inner ? left.slice(1) : left)];
}

function recorder(kit, veil, art) {
  const tools = createHardware(kit, veil, art), { group, hull, key, latch, mark, mirrored, panel, selector, within } = tools;
  let anchor;
  kit.bake = (p, n) => [(.45 + .55 * smoothstep(p.y, .1, .9)) * (.72 + .28 * smoothstep(n.y, -1, .1)), smoothstep(p.y, .35, .7)];
  stand(kit, tools, 2.1, 'FLIGHT RECORDER');
  within(edge, () => {
    const face = panel(1.9, .226);
    anchor = key(0, .016, face);
    group(.56, .108, 'TAPE', { x: -.55, y: .008, z: face });
    selector(['03:08', '03:14', '03:16'], { x: -.55, y: .004, z: face });
    group(.56, .108, 'SEAL', { x: .55, y: .008, z: face });
    kit.slab('ceramic', round(.53, .046, .003, 1), .0012, { bevel: 0, at: [.55, -.012, face] });
    mark('seal', .034, .55, -.012, face + .0012);
  });
  hull([[.02, .935], [.8, .935], [.8, .985], [.02, .985]], 1.8);
  tools.band(1.74, .96, .8);

  // Flight-recorder orange. The deck lies in a recess behind one flat cover.
  const skin = lobes(.442, .987), well = lobes(.366, 1.07), back = .57, front = .745;
  kit.loft('orange', skin, [[0, .06], [0, front - .006], [-.006, front]]);
  kit.sheet('orange', skin, front, { offset: -.006, holes: [well] });
  kit.loft('graphite', well, [[0, front], [0, back]], { shade: .6 });
  kit.sheet('graphite', well, back, { shade: .8 });
  mark('skin', .044, 0, 1.028, front, { slot: 'ink' });
  mirrored(s => {
    latch(s * .7, 1.036, front, PI / 2);
    for (const y of [1.2, 1.45]) mark('screw', .0085, s * .834, y, front);
    // A carrying handle sunk in each flank.
    within(flank(s, .872, 1.36, .36), () => {
      kit.sheet('shadow', round(.34, .1, .018), .0008);
      kit.loft('trim', round(.34, .1, .018), [[0, .0008], [0, .004], [-.004, .004]]);
      mirrored(t => kit.block('alloy', t * .12, 0, .012, .02, .03, .024, 0));
      kit.slab('ceramic', round(.28, .026, .006, 2), .016, { at: [0, 0, .014] });
    });
  });

  // The tape is one unbroken line: supply, guide, tension arm, three heads,
  // capstan, guide, take-up.
  const reels = [[-gap, axis, .245], [gap, axis, .17]];
  const rounds = [[...reels[0], 1], [-.69, 1.17, .034, 1], [-.42, 1.158, .03, -1], [-.2, 1.115, .08, -1], [0, 1.112, .085, -1],
    [.2, 1.111, .08, -1], [.4, 1.178, .018, 1], [.69, 1.17, .034, 1], [...reels[1], 1]];
  kit.beam(tautLine(rounds), [[.0025, .625, 'tape'], [.0025, .69, 'tape'], [-.0025, .69, 'tape'], [-.0025, .625, 'tape'], [.0025, .625]]);

  for (const [i, [x, y, r]] of reels.entries()) {
    const face = (z, name, profile, sides = 48, options) => kit.lathe(name, profile, sides, { at: [x, y, z], axis: [0, 0, 1], ...options });
    kit.axle = i + 1;
    face(.612, 'enamel', [[.332, 0], [0, 0]], 48, { shade: .6 });
    face(.612, 'tape', [[r, 0], [r, .074], [.07, .074]]);
    // Dished flanges catch a narrow highlight. Sweep the windows and index
    // back from the direction of travel so the winding speed reads at a glance.
    face(.697, 'aluminium', [[.334, 0], [.334, .004], [.328, .009], [.308, .007], [.302, 0]], 56);
    face(.697, 'aluminium', [[.086, 0], [.086, .005], [.079, .009], [.04, .007]], 32);
    const arm = [[.078, -.024], [.16, -.006], [.231, -.004], [.312, -.038],
      [.312, .038], [.232, .061], [.161, .048], [.078, .025]];
    const slot = [[.118, .003], [.22, .006], [.242, .026], [.218, .046], [.118, .023], [.107, .012]];
    for (let k = 0; k < 3; k++) {
      const a = k * 2 * PI / 3 + .4 + i, spoke = { at: [x, y, .697], spin: [0, 0, a] };
      kit.slab('aluminium', arm, .006, { ...spoke, bevel: .002, holes: [slot] });
      kit.loft('alloy', slot, [[0, .006], [0, 0]], spoke);
      if (!k) {
        // The dark border keeps the index visible in the flange's reflection.
        kit.sheet('enamel', [[.246, -.003], [.28, -.018], [.3, .003], [.281, .043], [.246, .053], [.264, .016]], .0067, spoke);
        kit.sheet('ceramic', [[.256, -.001], [.278, -.011], [.294, .005], [.277, .038], [.256, .044], [.271, .015]], .0074, spoke);
      }
      kit.lathe('shadow', [[.0055, 0], [0, 0]], 6, { at: [x + .064 * Math.cos(a), y + .064 * Math.sin(a), .706], axis: [0, 0, 1] });
    }
    face(.7, 'trim', [[.04, 0], [.04, .016], [.037, .019], [.027, .019]], 28);
    face(.7, 'graphite', [[.027, .012], [0, .012]], 16);
    for (let k = 0; k < 3; k++) kit.slab('alloy', round(.022, .007, .002, 1, .014), .004, { bevel: 0, at: [x, y, .712], spin: [0, 0, k * 2 * PI / 3 + i] });
    kit.axle = 0;
  }
  // Rollers and guides stand off the deck on turned posts.
  for (const [axle, [x, y, r]] of [[3, rounds[1]], [4, rounds[2]], [6, rounds[7]], [5, [.4, 1.1175, .0405]]]) {
    const turn = (name, profile, sides = 24) => kit.lathe(name, profile, sides, { at: [x, y, back], axis: [0, 0, 1] });
    turn('graphite', [[r + .012, 0], [r + .012, .04], [r + .008, .044], [r - .002, .044]]);
    kit.axle = axle;
    turn(axle === 5 ? 'hose' : 'alloy', [[r - .0015, .044], [r - .0015, .13]]);
    turn('alloy', [[r + .008, .126], [r + .008, .132], [r + .006, .134], [r * .5, .134]]);
    turn('shadow', [[r * .5, .131], [0, .131]], 14);
    for (let k = 0; k < 3; k++) kit.lathe('shadow', [[r * .14, 0], [0, 0]], 8, { at: [x + r * .76 * Math.cos(k * 2.0944), y + r * .76 * Math.sin(k * 2.0944), back + .1345], axis: [0, 0, 1] });
    kit.axle = 0;
  }
  kit.rod('alloy', [.4, 1.178, back], [.4, 1.178, .705], .0165, 14);
  // Curved pole faces under the tape. One bridge carries all three.
  for (const [x, y, r] of rounds.slice(3, 6)) {
    const top = range(PI / 2 + .62, PI / 2 - .62, 8).map(a => [x + (r - .0025) * Math.cos(a), y + (r - .0025) * Math.sin(a)]);
    kit.slab('alloy', [...top, [x + .048, 1.1], [x - .048, 1.1]], .108, { bevel: .003, at: [0, 0, .594] });
    kit.sheet('shadow', round(.004, .026, .001, 1, x, y + r - .019), .7028);
  }
  kit.slab('graphite', round(.62, .032, .006, 2, 0, 1.092), .124, { edge: 'trim', at: [0, 0, back] });

  // The cover stays shut under a paper seal that bridges glass and skin.
  kit.loft('trim', well, [[.004, front + .0006], [-.0045, front + .0006]]);
  mirrored(s => tools.hinge(s * .832, axis - .02, front, .09));
  veil.add('glass', new THREE.ShapeGeometry(new THREE.Shape(well.map(([x, y]) => new THREE.Vector2(x, y)))), { at: [0, 0, front + .0004], lamp: .05 });
  mirrored(s => {
    const x = s * .42, turn = s < 0 ? .046 : -.075;
    kit.slab('ceramic', round(.05, .1, .002, 1), .0014, { bevel: 0, at: [x, 1.07, front + .0006], spin: [0, 0, turn] });
    mark('stamp', .044, x, 1.07, front + .002, { slot: 'ink', turn });
  });
  kit.bake = null;
  return anchor;
}

function wheel(teeth, r, depth = .0085) {
  const p = 2 * PI / teeth;
  return range(0, teeth, teeth).slice(0, -1).flatMap(i => [[-.34, -depth], [-.15, depth * .8], [.15, depth * .8], [.34, -depth]]
    .map(([a, d]) => [(r + d) * Math.cos((i + a) * p), (r + d) * Math.sin((i + a) * p)]));
}

// Leave the outer planet's tilted ring clear of the .985 m plinth at nadir.
const centre = 1.605, plane = .77;
const orbits = [
  { r: .235, z: .7, size: .028, speed: .65, phase: .95 },
  { r: .335, z: .672, size: .042, speed: .39, phase: 2.45, moon: .068 },
  { r: .44, z: .644, size: .035, speed: .21, phase: 5.6 },
  { r: .54, z: .616, size: .052, speed: .13, phase: 4.05, ring: true },
];
const gears = [{ teeth: 40, r: .15 }, { teeth: 16, r: .06, at: 3.7 }, { teeth: 24, r: .09, at: 5.95 }];
for (const g of gears) {
  const reach = g.at ? gears[0].r + g.r : 0;
  g.x = reach * Math.cos(g.at || 0);
  g.y = centre + reach * Math.sin(g.at || 0);
}
const field = .6;

// The model hangs in a yoke like an astrolabe: a graduated limb, a sunk field,
// a throne above it and a shackle to lift the whole disc by.
function orrery(kit, veil, art) {
  const tools = createHardware(kit, veil, art), { group, hull, key, mark, mirrored, panel, within } = tools;
  let anchor;
  kit.bake = (p, n) => [(.45 + .55 * smoothstep(p.y, .1, .9)) * (.72 + .28 * smoothstep(n.y, -1, .1)), smoothstep(p.y, .35, .7)];
  stand(kit, tools, 1.7, 'ORRERY');
  within(edge, () => {
    const face = panel(1.5, .226);
    anchor = key(0, .016, face, .7, 'calm');
    // The hand drive: a fluted wheel with one bright finger hole.
    group(.42, .108, 'ORBIT', { x: -.46, y: .008, z: face });
    const turn = (name, profile, sides = 28) => kit.lathe(name, profile, sides, { at: [-.4, .002, face], axis: [0, 0, 1] });
    turn('shadow', [[.046, .0006], [0, .0006]]);
    turn('alloy', [[.04, 0], [.04, .016], [.037, .019], [.03, .019], [.028, .016], [0, .016]], 20);
    turn('trim', [[.0085, .016], [.0085, .021], [.007, .0225], [0, .0225]], 14);
    kit.lathe('ceramic', [[.007, .0195], [.006, .021], [0, .021]], 12, { at: [-.4 + .0335 * Math.cos(.7), .002 + .0335 * Math.sin(.7), face], axis: [0, 0, 1] });
    // The first log is a card in its slot.
    group(.42, .108, 'LOG', { x: .46, y: .008, z: face });
    kit.sheet('shadow', round(.3, .012, .005, 2, .49, -.022), face + .0006);
    kit.slab('ceramic', round(.28, .034, .002, 1, .49, -.004), .0016, { bevel: 0, at: [0, 0, face] });
    for (const [y, long] of [[.005, .24], [-.007, .17]]) kit.sheet('shadow', round(long, .0022, .001, 1, .37 + long / 2, y), face + .0022, { shade: .9 });
  });
  hull([[.02, .935], [.8, .935], [.8, .985], [.02, .985]], 1.44);
  tools.band(1.38, .96, .8);

  // Yoke and trunnions carry the disc clear of the wall.
  mirrored(s => {
    kit.slab('graphite', [[.5, .985], [.7, .985], [.8, 1.36], [.8, centre + .06], [.785, centre + .075], [.73, centre + .075], [.715, centre + .06], [.715, 1.42]].map(([x, y]) => [s * x, y]), .17,
      { centred: true, bevel: .005, edge: 'alloy', at: [0, 0, .515] });
    const hub = (name, profile, sides = 24) => kit.lathe(name, profile, sides, { at: [s * .8, centre, .515], axis: [s, 0, 0] });
    hub('alloy', [[.058, 0], [.058, .012], [.054, .016], [.036, .016]]);
    hub('trim', [[.036, .012], [.036, .02], [.033, .022], [0, .022]], 18);
    kit.rod('alloy', [s * .69, centre, .515], [s * .75, centre, .515], .03, 16);
  });

  const front = (z, name, profile, sides = 72, options) => kit.lathe(name, profile, sides, { at: [0, centre, z], axis: [0, 0, 1], ...options });
  front(.44, 'graphite', [[0, 0], [.695, 0], [.7, .005], [.7, .135]], 72);
  front(.44, 'trim', [[.7, .135], [.695, .14]]);
  front(.44, 'graphite', [[.695, .14], [field + .003, .14]]);
  front(.44, 'trim', [[field + .003, .14], [field, .137]]);
  front(.44, 'alloy', [[field, .137], [field, .128]], 72, { shade: .6 });
  front(.568, 'sky', [[field, 0], [0, 0]]);
  veil.add('engraved', new THREE.CircleGeometry(.7, 72).applyMatrix4(new THREE.Matrix4()), { at: [0, centre, .5808] });
  aim(veil, art.dial);
  kit.slab('graphite', [[-.27, .655], [.27, .655], [.2, .735], [.2, .76], [.115, .8], [.075, .87], [-.075, .87], [-.115, .8], [-.2, .76], [-.2, .735]].map(([x, y]) => [x, centre + y]), .07,
    { centred: true, bevel: .004, edge: 'trim', at: [0, 0, .515] });
  within(tilt(centre, .5502), () => {
    for (const x of [-.135, .135]) mark('screw', .0085, x, .75, 0);
    kit.lathe('shadow', [[.022, .0006], [0, .0006]], 20, { at: [0, .82, 0], axis: [0, 0, 1] });
    kit.lathe('trim', [[.027, .0008], [.022, .0008]], 24, { at: [0, .82, 0], axis: [0, 0, 1] });
  });
  kit.hose('alloy', range(-.62, PI + .62, 12).map(a => [.062 * Math.cos(a), centre + .905 + .062 * Math.sin(a), .515]), .0075, { steps: 24, sides: 8 });

  // An eccentric ecliptic ring with its star pointers, as on the net of an
  // astrolabe. Each point marks one star of the chart.
  const [ex, ey, er] = ecliptic;
  within(tilt(centre, .5692), () => {
    const loop = r => range(0, 2 * PI, 56).slice(0, -1).map(a => [ex + r * Math.cos(a), ey + r * Math.sin(a)]);
    kit.loft('trim', loop(er), [[0, 0], [0, .005], [-.011, .005], [-.011, 0]]);
    pointers.forEach(([a, long, side]) => {
      const c = Math.cos(a), n = Math.sin(a), at = (r, t) => [ex + r * c - t * n, ey + r * n + t * c], r = side > 0 ? er - .002 : er - .009;
      kit.slab('trim', [at(r, -.013), at(r + side * long * .45, -.004), at(r + side * long, .012), at(r + side * long * .5, .008), at(r, .013)], .004, { bevel: 0 });
    });
  });

  // Gear train. The spindle wheel drives two idlers that really mesh with it.
  gears.forEach((g, i) => {
    const face = (z, name, profile, sides) => kit.lathe(name, profile, sides, { at: [g.x, g.y, z], axis: [0, 0, 1] });
    kit.axle = orbits.length + 1 + i;
    // Pierce each wheel right through to the star plate. The walls darken
    // the openings from the side, then reveal the engraving as the gears turn.
    const at = [g.x, g.y, .577], span = i ? .43 : .51;
    const holes = Array.from({ length: 5 }, (_, k) => {
      const polar = (r, a) => [r * g.r * Math.cos(a + k * 2 * PI / 5), r * g.r * Math.sin(a + k * 2 * PI / 5)];
      return [polar(.38, -.29), polar(.75, -span), polar(.82, 0), polar(.75, span), polar(.38, .29), polar(.33, 0)];
    });
    // Keep the broad brass spokes in the shadow of the lamp's star bezel.
    const shade = i ? 1 : .62;
    kit.slab(i ? 'alloy' : 'trim', wheel(g.teeth, g.r, .0075), .012, { bevel: 0, at, holes, shade, lamp: shade });
    for (const hole of holes) kit.loft('alloy', hole, [[0, .012], [0, 0]], { at, shade: .55 });
    kit.axle = 0;
    if (i) face(.589, 'trim', [[g.r * .24, 0], [g.r * .24, .008], [g.r * .2, .01], [0, .01]], 14);
  });
  front(.589, 'alloy', [[.04, 0], [.04, .012], [.037, .015], [.022, .015], [.022, .15]], 20);

  // The lamp is always to the left in each arm's rotating frame. Bake the
  // terminator into the globes so it follows the sun even without shadows.
  const casing = kit.bake;
  const sunlight = (p, n) => {
    const day = smoothstep(-n.x, -.2, .28);
    return [.42 + .58 * day, .28 + .72 * day];
  };
  const ball = (n, r) => range(-PI / 2, PI / 2, n).map(t => [Math.max(0, r * Math.cos(t)), r * Math.sin(t)]);
  orbits.forEach(({ r, z, size, moon, ring }, i) => {
    kit.axle = i + 1;
    kit.lathe('alloy', [[.032, -.01], [.034, -.008], [.034, .008], [.032, .01], [.022, .01]], 20, { at: [0, centre, z], axis: [0, 0, 1] });
    kit.block('trim', (r + .02) / 2, centre, z, r - .02, .008, .006, 0);
    kit.block('alloy', -.075 - .008 * i, centre, z, .09, .008, .006, 0);
    kit.slab('alloy', round(.03, .02, .003, 1), .014, { centred: true, bevel: .002, at: [-.12 - .016 * i, centre, z] });
    kit.lathe('trim', [[.008, -.007], [.008, .005], [.0042, .009], [.0042, plane - z - size * .9]], 10, { at: [r, centre, z], axis: [0, 0, 1] });
    // Cant the ring out of its neighbour's path at conjunction.
    const lean = ring ? [.8, .52, .46] : [.3, .92, .25], mount = { at: [r, centre, plane], axis: lean };
    kit.bake = sunlight;
    kit.lathe(moon ? 'ceramic' : 'trim', ball(10, size), 24, mount);
    for (const t of [-PI / 10, PI / 10]) {
      const radius = size * Math.cos(t) + .0002, height = size * Math.sin(t);
      kit.lathe(moon ? 'enamel' : 'shadow', [[radius, height - .0009], [radius, height + .0009]], 24, mount);
    }
    if (moon) {
      kit.lathe('ceramic', ball(8, .011), 12, { at: [r + moon * .8, centre + moon * .6, plane], axis: [0, 0, 1] });
      kit.rod('trim', [r + size * .78, centre + size * .58, plane], [r + moon * .8, centre + moon * .6, plane], .002, 5);
    }
    kit.bake = casing;
    if (ring) {
      kit.lathe('alloy', [[size * 1.36, 0], [size * 1.38, .0015], [size * 1.76, .0015], [size * 1.78, 0], [size * 1.76, -.0015], [size * 1.38, -.0015], [size * 1.36, 0]], 44, mount);
      const pin = t => [r + lean[1] * t, centre - lean[0] * t, plane];
      kit.rod('trim', pin(-size * 1.47), pin(size * 1.47), .0014, 6);
    }
    kit.axle = 0;
  });
  // The opal lamp at the centre is the only light the planets have.
  kit.slab('trim', sun(.079, .046), .009, { at: [0, centre, .741], bevel: .0015 });
  front(.735, 'trim', [[.03, 0], [.044, .012], [.046, .02], [.046, .026], [.043, .029], [.039, .029]], 28);
  kit.lathe('opal', ball(12, .04), 24, { at: [0, centre, plane], axis: [0, 0, 1], lamp: 0 });

  // Vega dragged one foot round the stand, six times.
  veil.add('dust', new THREE.PlaneGeometry(2.96, 1.68).rotateX(-PI / 2), { at: [0, .012, .84] });
  aim(veil, art.laps);
  kit.bake = null;
  return anchor;
}

const ecliptic = [0, .13, .36];
const pointers = [[.35, .07, 1], [1.05, .05, -1], [2.2, .055, -1], [2.95, .08, 1], [3.75, .06, 1], [4.4, .05, -1], [5.2, .07, 1], [5.85, .05, -1]];

// Aim the last quad or disc added at its cell in the printed sheet.
function aim(veil, [u0, v0, u1, v1]) {
  const { uv } = veil.last().attributes;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, lerp(u0, u1, uv.getX(i)), lerp(v0, v1, uv.getY(i)));
}

function chart({ ctx, cell }, top) {
  const scale = 512 / .7;
  cell('dial', 0, top, 1024, 1024, w => {
    ctx.translate(w / 2, w / 2);
    const ring = (r, width, colour, x = 0, y = 0) => {
      ctx.lineWidth = width;
      ctx.strokeStyle = colour;
      ctx.beginPath();
      ctx.arc(x * scale, -y * scale, r * scale, 0, 2 * PI);
      ctx.stroke();
    };
    const dot = (x, y, r, colour) => {
      ctx.fillStyle = colour;
      ctx.beginPath();
      ctx.arc(x * scale, -y * scale, r, 0, 2 * PI);
      ctx.fill();
    };
    // Stereographic sky plate. The eccentric ecliptic fixes the equator's
    // radius. Both families of projected circles meet at right angles.
    const [ex, ey, er] = ecliptic, equator = Math.sqrt(er * er - ey * ey);
    const latitude = PI / 12, s = Math.sin(latitude), c = Math.cos(latitude);
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, (field - .006) * scale, 0, 2 * PI);
    ctx.clip();
    ring(equator / s, 2, '#c3dfed96', 0, equator * c / s);
    ctx.clip(); // The horizon bounds the visible half of the sky.
    for (let i = 1; i < 9; i++) {
      const altitude = i * PI / 18, k = equator / (s + Math.sin(altitude));
      ring(k * Math.cos(altitude), i % 3 ? 1.2 : 1.8, '#8fb0c554', 0, k * c);
    }
    // The meridian is the limiting straight line through the pole.
    ctx.fillStyle = '#8fb0c56e';
    ctx.fillRect(-.85, -field * scale, 1.7, 2 * field * scale);
    for (let i = 1; i < 12; i++) {
      const a = i * PI / 12, r = equator / (c * Math.sin(a));
      ring(r, i % 3 ? 1.1 : 1.6, '#8fb0c542', -r * Math.cos(a), -equator * s / c);
    }
    dot(0, equator * c / (1 + s), 5, ink.ivory);
    ctx.restore();
    for (const { r } of orbits) ring(r, 2.6, ink.brass);
    ring(field - .012, 2, '#e9dfc8aa');
    for (const [a, long, side] of pointers) {
      const r = (side > 0 ? er - .002 : er - .009) + side * (long + .012);
      dot(ex + r * Math.cos(a) - .012 * Math.sin(a), ey + r * Math.sin(a) + .012 * Math.cos(a), 4.6, ink.ivory);
    }
    // The limb is graduated in degrees, with a longer stroke at five and ten.
    ctx.fillStyle = ink.ivory;
    for (let i = 0; i < 360; i++) {
      const long = i % 10 ? i % 5 ? .013 : .021 : .032;
      ctx.fillRect(i % 10 ? -.8 : -1.3, -(field + .012 + long) * scale, i % 10 ? 1.6 : 2.6, long * scale);
      ctx.rotate(PI / 180);
    }
    ring(field + .012, 1.6, '#e9dfc8cc');
    ring(.688, 1.6, '#e9dfc8cc');
    // A lunation in twelve steps replaces the outer division marks. Keep
    // the lit limb upright as the terminator crosses the disc.
    for (let i = 0; i < 12; i++) {
      const phase = i * PI / 6, cos = Math.cos(phase), r = .016 * scale;
      ctx.save();
      ctx.translate(-.666 * scale * cos, -.666 * scale * Math.sin(phase));
      if (i > 6) ctx.scale(-1, 1);
      ring(.016, 1.5, '#c3dfedb0');
      if (i) {
        ctx.beginPath();
        ctx.arc(0, 0, r, -PI / 2, PI / 2);
        if (i === 3 || i === 9) ctx.lineTo(0, -r);
        else ctx.ellipse(0, 0, r * Math.abs(cos), r, 0, PI / 2, -PI / 2, cos > 0);
        ctx.fill();
      }
      ctx.restore();
    }
  });
}

// Six laps, none of them quite round. The foot lifts now and then.
function laps({ ctx, cell }, top) {
  cell('laps', 0, top, 1024, 581, (w, h) => {
    ctx.lineCap = 'round';
    const k = 1024 / 2.96, arc = (rx, rz, from, to, width, colour, dx = 0) => {
      ctx.lineWidth = width;
      ctx.strokeStyle = colour;
      ctx.beginPath();
      ctx.ellipse(w / 2 + dx, 0, rx * k, rz * k, 0, from, to);
      ctx.stroke();
    };
    for (let width = 150; width > 20; width -= 13) arc(1.2, 1.36, 0, PI, width, '#b9b3a603');
    for (let i = 0; i < 6; i++) for (let j = 0; j < 7; j++) {
      const from = .02 + j * .45 + .11 * Math.sin(5 * i + j), to = from + .43 - .16 * ((i * 5 + j * 3) % 7) / 7;
      arc(1.17 + .012 * i + .01 * Math.sin(1.7 * i), 1.33 + .013 * i + .012 * Math.sin(2.6 * i), from, Math.min(PI, to), 1.5 + ((i + j) % 3 === 0),
        ['#e3dccb2c', '#f3ead448', '#bfc3c620'][(i + 2 * j) % 3], 5 * Math.sin(2.1 * i));
    }
  });
}

export function createExhibits(scene) {
  const palette = createPalette({
    ...finishes, orange: [0xb8420f, 0, .42, .08], tape: [0x512e20, .1, .34, .65], sky: [0x0b2338, 0, .46],
    aluminium: [0xa4b2b9, .75, .32, .38],
    ring: [0xffab46, 0, .4, 0, 0, 1.2], calm: [0xffab46, 0, .4, 0, 0, 1.2], opal: [0xffdcae, 0, .4, 0, 0, 1.7],
  });
  const clear = createPalette({ glass: [0x0b1d2c, 0, .08], engraved, ink: [0xffffff, 0, .5, 0, 1, .06], dust: [0xffffff, 0, .7, 0, 1] });
  const lamps = [];

  function mount(side, name, build, sheet, axles, lamp) {
    const group = new THREE.Group();
    group.name = name;
    group.position.set(side * 7.96, 0, -1);
    group.rotation.y = -side * PI / 2;
    group.updateMatrixWorld();
    scene.add(group);
    const kit = createKit(palette), veil = createKit(clear);
    const anchor = build(kit, veil, sheet.art);
    anchor.point.applyMatrix4(group.matrixWorld);
    anchor.normal.transformDirection(group.matrixWorld);
    const turns = { value: axles.map(([x, y]) => new THREE.Vector4(x, y, 1, 0)) };
    const light = {
      lampAt: { value: group.localToWorld(new THREE.Vector3(...lamp.at)) },
      lampTint: { value: new THREE.Color(...lamp.tint) }, lampCone: { value: new THREE.Vector2(1, lamp.soft) },
    };
    lamps.push({ now: light.lampTint.value, full: light.lampTint.value.clone() });
    const solid = kit.take(createSurface(palette, { ...light, turns }, { satin: true, turns: axles.length }), name);
    solid.customDepthMaterial = createTurningDepth({ turns }, axles.length);
    group.add(solid, veil.take(createSurface(clear, light, { overlay: sheet.print() }), name + ' glass and labels'));
    const turn = (i, angle) => {
      turns.value[i].z = Math.cos(angle);
      turns.value[i].w = Math.sin(angle);
    };
    return { anchor, turn };
  }

  const tape = createSheet(1024, 312);
  tape.stock(0);
  tape.words(['OPEN', '<TAPE', '<SEAL', '03:08', '03:14', '03:16'], 74);
  tape.words(['FLIGHT RECORDER'], 128);
  const dark = (value, size) => (w, h) => tape.text(value, w / 2, h / 2, size, ink.dark, { weight: 700 });
  tape.cell('skin', 0, 182, 640, 60, dark('FLIGHT RECORDER', 48), 48);
  tape.cell('stamp', 648, 184, 56, 56, w => {
    const { ctx } = tape;
    ctx.translate(w / 2, w / 2);
    ctx.strokeStyle = ctx.fillStyle = ink.dark;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 24, 0, 2 * PI);
    ctx.stroke();
    ctx.beginPath();
    for (const [x, y] of sun(20, 11)) ctx.lineTo(x, y);
    ctx.fill();
  });
  tape.cell('seal', 0, 248, 1024, 60, dark('CONTROL 07  ·  REV 18  ·  A + B', 44), 60);
  const reels = [[-gap, axis], [gap, axis], [-.69, 1.17], [-.42, 1.158], [.4, 1.1175], [.69, 1.17]];
  const recording = mount(-1, 'Flight recorder', recorder, tape, reels, { at: [0, 2.3, 1.75], tint: [4.1, 3.55, 2.8], soft: .3 });

  const sky = createSheet(1024, 1736);
  sky.stock(0);
  sky.words(['OPEN', 'ORRERY', '<ORBIT', '<LOG'], 74);
  chart(sky, 128);
  laps(sky, 1155);
  const axles = [...orbits.map(() => [0, centre]), ...gears.map(g => [g.x, g.y])];
  const model = mount(1, 'Planetary orrery', orrery, sky, axles, { at: [0, 2.3, 1.75], tint: [4.1, 3.55, 2.8], soft: .3 });

  // The tape runs at one speed, so every roller turns to match its radius.
  const speed = .05, rollers = [.245, .17, .034, -.03, -.0405, .034];
  const main = gears[0].teeth, { slot, paint } = palette;
  function update(time, mood) {
    const { alert = 0 } = mood ?? {};
    rollers.forEach((r, i) => recording.turn(i, time * speed / r));
    orbits.forEach((o, i) => model.turn(i, o.phase + o.speed * time));
    gears.forEach((g, i) => {
      const drive = time * .2;
      if (!i) return model.turn(orbits.length, drive);
      // Set each idler half a tooth out so its gaps meet the wheel's teeth.
      const pitch = 2 * PI / g.teeth;
      model.turn(orbits.length + i, g.at + PI + pitch * (g.at * main / (2 * PI) + .5) - drive * main / g.teeth);
    });
    for (const { now, full } of lamps) now.copy(full).multiplyScalar(1 - .5 * alert);
    // The recorder runs on its own supply, so its key brightens as the room sinks.
    paint[slot.ring].w = lerp(1.2, 2.4, alert);
    paint[slot.calm].w = lerp(1.2, .3, alert);
    paint[slot.opal].w = lerp(1.7, .8, alert);
  }
  update(0);
  return { update, anchors: { recorder: recording.anchor, orrery: model.anchor } };
}
