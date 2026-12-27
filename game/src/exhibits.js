import * as THREE from 'three';
import { createKit, createPalette, createSheet, createSurface, createTurningDepth, map, range, spline } from './hangar.js';
import { tautLine } from './path.js';

const PI = Math.PI;
const { lerp, clamp, smoothstep } = THREE.MathUtils;

const finishes = {
  ivory: [0xe6d8be, 0, .34, 0, .3], navy: [0x0b2147, .15, .4, 0, .3], gold: [0xe3a357, .8, .27, .2],
  polished: [0xffe0a8, .9, .15, .1], bronze: [0x935732, .74, .38, .32], silver: [0xc6cad0, .88, .25, .45],
  steel: [0x505866, .72, .38, .38], dark: [0x18202c, .45, .5, .3], void: [0x030508, 0, .9],
  orange: [0xe4571a, .05, .34, 0, .3], tape: [0x5a2c18, .1, .3, .75], cream: [0xe9d8b4, 0, .6, 0, 0, .3],
  rubber: [0x171a20, 0, .82], strip: [0xff9a3e, 0, .4, 0, 0, 1.6], lens: [0xffd9a0, 0, .4, 0, 0, 1.7],
  star: [0xffb765, 0, .4, 0, 0, 1.25], core: [0xffe2b4, 0, .4, 0, 0, 2.1], rust: [0xb5623c, .1, .5, .3], clay: [0xd99f6b, .1, .5, .3],
  sea: [0x2f7ea6, .1, .34, .2], ice: [0xd8ecec, .05, .4, .2], sand: [0xe2bd84, .1, .45, .2], dusk: [0x9a6a4c, .1, .45, .2],
};

function plaque(sheet, title, subtitle) {
  const { ctx, cell, text } = sheet;
  cell('title', 0, 0, 1024, 170, (w, h) => {
    ctx.fillStyle = '#071427';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#b98144';
    ctx.lineWidth = 3;
    ctx.strokeRect(9, 9, w - 18, h - 18);
    text(title, w / 2, h * .39, 58, '#f5e6c8', 600, 5);
    text(subtitle, w / 2, h * .75, 27, '#a9d6e2', 600, 3);
  });
}

// Both cases are built against the wall, with +z pointing into the room.
function cabinet(kit, veil, art) {
  kit.block('dark', 0, 1.48, .17, 2.82, 2.96, .34, .03, { shade: .5 });
  kit.block('dark', 0, .12, .52, 2.6, .24, 1.0, .03, { shade: .3 });
  kit.block('bronze', 0, .215, .55, 2.71, .035, 1.05, .008);
  kit.block('navy', 0, .435, .555, 2.72, .4, 1.04, .03, { shade: .75 });
  kit.block('steel', 0, .7, .575, 2.84, .11, 1.12, .025);
  kit.block('gold', 0, .757, .575, 2.83, .012, 1.11, .004);
  kit.block('dark', 0, .762, .57, 2.79, .01, 1.07, 0);
  kit.block('strip', 0, .64, 1.09, 2.5, .012, .012, 0, { lamp: 0 });
  kit.block('gold', 0, .43, 1.08, 1.9, .33, .03, .01);
  veil.add('sign', new THREE.PlaneGeometry(1.84, .3055), { at: [0, .43, 1.0965] });
  map(veil, ...art.title);

  // Hood. Its underside carries the lamp that lights the work below.
  kit.plate('navy', [[.34, 2.6], [.34, 2.94], [.8, 2.94], [1.0, 2.86], [1.0, 2.72], [.9, 2.6]], 2.84, .014, { plane: 'zy' });
  kit.block('gold', 0, 2.735, 1.004, 2.72, .014, .012, 0);
  kit.block('gold', 0, 2.845, 1.004, 2.72, .014, .012, 0);
  for (let j = -2; j <= 2; j++) kit.block('strip', j * .53, 2.79, 1.004, .4, .02, .012, 0, { lamp: 0 });
  kit.block('lens', 0, 2.598, .66, 1.7, .012, .06, 0, { lamp: 0 });

  kit.both(() => {
    kit.block('steel', 1.31, 1.68, .52, .19, 1.86, .46, .03, { shade: .7 });
    kit.block('gold', 1.216, 1.68, .72, .012, 1.8, .05, 0);
    kit.block('gold', 1.31, 1.68, .752, .14, 1.74, .02, .005);
    kit.block('navy', 1.31, 1.68, .76, .112, 1.7, .02, .004);
    kit.block('strip', 1.31, 1.68, .771, .008, .62, .008, 0, { lamp: 0 });
    for (const y of [1.34, 2.02]) kit.block('gold', 1.31, y, .772, .05, .014, .012, 0);
    for (const y of [.94, 2.42]) kit.plate('gold', star(.045), .012, .004, { at: [1.31, y, .775] });
    for (let j = -2; j <= 2; j++) kit.block('void', 1.13, .43 + j * .05, 1.077, .22, .02, .01, 0);
  });
}

const star = (r, inner = .765) => range(0, 16, 16).slice(0, -1).map(i => {
  const a = i * PI / 8, k = r * (i % 2 ? inner : 1);
  return [k * Math.cos(a), k * Math.sin(a)];
});

function recorder(kit, veil, art) {
  kit.bake = (p, n) => {
    const depth = smoothstep(p.z, .42, .74);
    return [(.35 + .65 * smoothstep(p.y, .1, 1.1)) * lerp(.62, 1, depth) * (.7 + .3 * smoothstep(n.y, -1, .2)), smoothstep(p.y, .5, .8)];
  };
  cabinet(kit, veil, art);

  // Flight-recorder orange, drawn around the whole transport on rubber mounts.
  const [x1, y0, y1] = [1.14, .795, 2.36];
  kit.block('orange', 0, (y0 + y1) / 2, .44, 2 * x1, y1 - y0, .13, .03);
  const loop = [[-x1, y0], [x1, y0], [x1, y1], [-x1, y1], [-x1, y0], [x1, y0]];
  kit.beam(loop.slice(0, 5), [[0, .5, 'orange'], [0, .56, 'orange'], [-.012, .572, 'orange'], [-.06, .572, 'orange'], [-.066, .56, 'orange'], [-.066, .5]]);
  for (const x of [-1, 1]) for (const y of [y0 + .033, y1 - .033]) {
    kit.lathe('rubber', [[.052, 0], [.052, .014], [.044, .02]], 16, { at: [x * (x1 - .033), y, .568], axis: [0, 0, 1] });
    kit.lathe('silver', [[.03, 0], [.03, .026], [.024, .03], [0, .03]], 6, { at: [x * (x1 - .033), y, .568], axis: [0, 0, 1] });
  }
  kit.block('navy', 0, 1.83, .51, 2.14, .92, .04, .006);
  kit.block('ivory', 0, 1.085, .525, 2.14, .5, .05, .008);
  kit.block('gold', 0, 1.342, .53, 2.14, .012, .056, 0);

  // The tape is one unbroken line: supply, guide, tension arm, three heads,
  // capstan, guide, take-up.
  const reels = [[-.5, 1.8, .272], [.5, 1.8, .19]];
  const rounds = [[...reels[0], 1], [-.82, 1.13, .042, 1], [-.5, 1.116, .036, -1], [-.23, 1.065, .095, -1], [0, 1.062, .1, -1],
    [.23, 1.061, .095, -1], [.47, 1.14, .02, 1], [.82, 1.13, .042, 1], [...reels[1], 1]];
  const line = tautLine(rounds);
  kit.beam(line, [[.0025, .625, 'tape'], [.0025, .69, 'tape'], [-.0025, .69, 'tape'], [-.0025, .625, 'tape'], [.0025, .625]]);

  for (const [i, [x, y, r]] of reels.entries()) {
    const front = (z, name, profile, sides = 40, options) => kit.lathe(name, profile, sides, { at: [x, y, z], axis: [0, 0, 1], ...options });
    kit.axle = i + 1;
    front(.6, 'silver', [[.372, 0], [.378, .003], [.372, .008], [0, .008]], 56, { shade: .6 });
    front(.612, 'tape', [[r, 0], [r, .072], [r - .004, .075]], 48);
    for (const [a, b, shade] of [[1, .84, .9], [.84, .8, .55], [.8, .62, .85], [.62, .585, .5], [.585, 0, .8]]) {
      const inner = Math.max(.09, lerp(.09, r - .004, b)), outer = lerp(.09, r - .004, a);
      if (outer > inner) front(.687, 'tape', [[outer, 0], [inner, 0]], 48, { shade });
    }
    // Open flange: a broad rim and three flared spokes over the spooled tape.
    front(.7, 'silver', [[.378, -.004], [.38, 0], [.376, .005], [.333, .005], [.33, 0]], 56);
    front(.7, 'silver', [[.125, 0], [.123, .005], [.05, .005]], 32);
    for (let k = 0; k < 3; k++) {
      const side = (t, s) => { const d = lerp(.112, .338, t), a = s * (.17 + .8 * (1 - t) ** 4 + .42 * t ** 5); return [d * Math.cos(a), d * Math.sin(a)]; };
      const outline = [...range(0, 1, 9).map(t => side(t, -1)), ...range(1, 0, 9).map(t => side(t, 1))];
      kit.plate('silver', outline, .006, 0, { at: [x, y, .7015], spin: [0, 0, k * 2 * PI / 3 + .4 + i] });
      const a = k * 2 * PI / 3 + .4 + i;
      kit.bolt('gold', [x + .088 * Math.cos(a), y + .088 * Math.sin(a), .705], .011, .006, [0, 0, 1]);
    }
    front(.7, 'gold', [[.062, 0], [.062, .02], [.056, .026], [.03, .026]], 28);
    front(.72, 'dark', [[.032, 0], [.032, .022], [.026, .028], [0, .028]], 20);
    for (let k = 0; k < 3; k++) {
      const a = k * 2 * PI / 3 + i;
      kit.block('gold', x + .036 * Math.cos(a), y + .036 * Math.sin(a), .732, .05, .017, .016, .004, { spin: [0, 0, a] });
    }
    kit.axle = 0;
  }

  // Rollers and guides stand off the deck on turned posts.
  for (const [axle, [x, y, r]] of [[3, rounds[1]], [4, rounds[2]], [6, rounds[7]], [5, [.47, 1.0695, .0485]]]) {
    kit.lathe('gold', [[r + .016, 0], [r + .016, .012], [r + .008, .018]], 22, { at: [x, y, .55], axis: [0, 0, 1] });
    kit.axle = axle;
    const pinch = axle === 5;
    kit.lathe(pinch ? 'rubber' : 'silver', [[r - .0015, .06], [r - .0015, .146]], 24, { at: [x, y, .55], axis: [0, 0, 1] });
    kit.lathe('gold', [[r + .013, .142], [r + .013, .148], [r + .006, .154], [r * .45, .154]], 24, { at: [x, y, .55], axis: [0, 0, 1] });
    kit.lathe('dark', [[r * .5, .15], [0, .15]], 14, { at: [x, y, .55], axis: [0, 0, 1] });
    for (let k = 0; k < 3; k++) kit.lathe('void', [[r * .16, 0], [0, 0]], 8, { at: [x + r * .72 * Math.cos(k * 2.0944), y + r * .72 * Math.sin(k * 2.0944), .7045], axis: [0, 0, 1] });
    kit.axle = 0;
  }
  kit.plate('steel', [[-.52, 1.1], [-.48, 1.1], [-.475, .97], [-.525, .97]], .014, .003, { at: [0, 0, .588] });
  kit.lathe('gold', [[.034, 0], [.034, .02], [.026, .028], [0, .028]], 18, { at: [-.5, .965, .57], axis: [0, 0, 1] });
  kit.rod('silver', [.47, 1.14, .55], [.47, 1.14, .72], .0185, 16);
  kit.lathe('gold', [[.034, 0], [.034, .012], [.024, .02]], 18, { at: [.47, 1.14, .55], axis: [0, 0, 1] });
  // Curved pole faces under the tape, screened on either side.
  for (const [i, [x, y, r]] of rounds.slice(3, 6).entries()) {
    const top = range(PI / 2 + .62, PI / 2 - .62, 8).map(a => [x + (r - .0025) * Math.cos(a), y + (r - .0025) * Math.sin(a)]);
    kit.plate('steel', [...top, [x + .058, 1.03], [x - .058, 1.03]], .14, .003, { at: [0, 0, .62] });
    kit.plate('silver', [...top.map(([a, b]) => [lerp(x, a, .8), b - .012]), [x + .042, 1.042], [x - .042, 1.042]], .012, .003, { at: [0, 0, .694] });
    kit.block('void', x, y + r - .02, .701, .004, .028, .004, 0);
    kit.bolt('gold', [x, 1.057, .7], .009, .005, [0, 0, 1]);
    kit.hose('rubber', [[x, 1.03, .62], [x, 1.0, .63], [x + .02, .975, .6], [x + .03, .965, .55]], .007, { steps: 8, sides: 5 });
    if (i < 2) kit.block('gold', x + .115, 1.07, .6, .012, .09, .1, .003);
  }

  // Five keys with raised marks, a level meter and a selector.
  for (let i = 0; i < 5; i++) {
    const x = (i - 2) * .125, down = i === 2 ? .012 : 0;
    kit.block('void', x, .885, .551, .112, .078, .006, 0);
    kit.block(i === 4 ? 'orange' : 'cream', x, .885, .574 - down, .1, .066, .046, .01, { shade: .75 });
    const z = .5985 - down, mark = (points, dx = 0) => kit.plate('dark', points.map(([a, b]) => [x + dx + a, .885 + b]), .003, 0, { at: [0, 0, z] });
    const arrow = s => [[-s * .009, -.014], [s * .013, 0], [-s * .009, .014]];
    if (i === 0) { mark(arrow(-1), -.01); mark(arrow(-1), .012); }
    if (i === 1) mark([[-.012, -.012], [.012, -.012], [.012, .012], [-.012, .012]]);
    if (i === 2) mark(arrow(1));
    if (i === 3) { mark(arrow(1), -.012); mark(arrow(1), .01); }
    if (i === 4) mark(range(0, 2 * PI, 12).slice(0, -1).map(a => [.012 * Math.cos(a), .012 * Math.sin(a)]));
  }
  kit.block('gold', -.78, .915, .556, .3, .17, .016, .006);
  kit.block('void', -.78, .915, .56, .276, .146, .014, 0);
  kit.block('cream', -.78, .915, .562, .264, .134, .012, 0, { shade: .8 });
  for (let i = 0; i <= 10; i++) {
    const a = lerp(2.35, .79, i / 10), r = .118;
    kit.block(i > 7 ? 'orange' : 'dark', -.78 + r * Math.cos(a), .856 + r * Math.sin(a), .569, i > 7 ? .007 : .003, i % 5 ? .012 : .02, .002, 0, { spin: [0, 0, a - PI / 2] });
  }
  kit.rod('void', [-.78, .856, .571], [-.838, .958, .571], .0018, 4);
  veil.block('glass', -.78, .915, .575, .27, .14, .004, 0, { lamp: .05 });
  kit.lathe('gold', [[.075, 0], [.075, .008], [.066, .014]], 28, { at: [.8, .915, .55], axis: [0, 0, 1] });
  kit.lathe('dark', [[.056, .01], [.054, .04], [.046, .05], [0, .05]], 14, { at: [.8, .915, .55], axis: [0, 0, 1] });
  kit.block('cream', .8 + .019, .915 + .024, .601, .006, .05, .004, 0, { spin: [0, 0, -.66] });

  // A curved clear cover on a brass spine, hinged at the top.
  const [rise, bulge] = [[1.352, 1.356, 1.372, 1.42, 1.6, 1.85, 2.1, 2.22, 2.278], [.572, .66, .74, .774, .79, .796, .778, .715, .585]].map(v => spline(range(0, 1, 8), v));
  const lid = t => [rise(t), bulge(t)], arch = range(0, 1, 16);
  veil.patch('glass', (x, t) => { const [y, z] = lid(t); return [x, y, z]; }, range(-1.05, 1.05, 1), arch, { lamp: .035 });
  for (const x of [-1.05, 1.05]) {
    veil.patch('glass', (t, u) => { const [y, z] = lid(t); return [x, y, lerp(.545, z, u)]; }, arch, 1, { flip: x < 0, lamp: .05 });
    kit.hose('gold', arch.map(t => { const [y, z] = lid(t); return [x, y, z]; }), .011, { steps: 26, sides: 6 });
  }
  kit.rod('gold', [-1.05, 1.352, .572], [1.05, 1.352, .572], .013, 8);
  kit.rod('bronze', [-1.05, 2.278, .56], [1.05, 2.278, .56], .017, 8);
  for (const x of [-.78, 0, .78]) kit.block('gold', x, 2.278, .562, .12, .05, .044, .01);
  // Over-centre latches: lever, pivot and hook read as separate parts.
  for (const x of [-.66, .66]) {
    kit.block('steel', x, 1.275, .557, .085, .075, .014, .004);
    kit.block('gold', x, 1.287, .578, .062, .034, .03, .008);
    kit.plate('ivory', [[-.022, 0], [.022, 0], [.03, -.052], [.02, -.064], [-.02, -.064], [-.03, -.052]], .014, .004, { at: [x, 1.28, .6], spin: [.24, 0, 0] });
    kit.hose('silver', [[x - .024, 1.289, .594], [x - .024, 1.332, .594], [x, 1.344, .59], [x + .024, 1.332, .594], [x + .024, 1.289, .594]], .0045, { steps: 14, sides: 5 });
    kit.rod('bronze', [x - .04, 1.287, .592], [x + .04, 1.287, .592], .008, 8);
    for (const t of [-.03, .03]) kit.bolt('silver', [x + t, 1.251, .564], .007, .004, [0, 0, 1]);
  }

  // The seal bridges cover and body. Lifting either one would tear it.
  const strap = spline(range(0, 1, 6), [1.236, 1.3, 1.343, 1.349, 1.366, 1.42, 1.512]);
  const proud = spline(range(0, 1, 6), [.5535, .5545, .576, .66, .744, .7765, .786]);
  const band = lift => (u, t) => [lerp(-.25, .25, u), strap(t) - .7 * lift * smoothstep(t, .2, .4) * (1 - smoothstep(t, .6, .8)), proud(t) + lift];
  const steps = [0, 1 / 6, .26, .32, .4, .5, .58, .64, .7, .77, 5 / 6, 1];
  kit.patch('orange', band(.002), 1, steps, { flip: true });
  veil.patch('sign', (u, t) => [lerp(-.242, .242, u), lerp(1.418, 1.5085, t), lerp(.7795, .7893, t)], 1, 1, { flip: true,
    uv: (u, t) => [lerp(art.seal[0], art.seal[2], u), lerp(art.seal[1], art.seal[3], t)] });
  kit.hose('silver', [[.25, 1.44, .784], [.3, 1.405, .79], [.33, 1.33, .74], [.322, 1.25, .62], [.31, 1.235, .575]], .0025, { steps: 12, sides: 4 });
  kit.lathe('bronze', [[.024, -.004], [.026, 0], [.024, .004], [0, .004]], 16, { at: [.31, 1.215, .572], axis: [.1, .1, 1] });
  kit.lathe('bronze', [[.016, .004], [.014, .007], [.011, .004]], 14, { at: [.31, 1.215, .572], axis: [.1, .1, 1] });

  // Headphones, still plugged in and set down where the listener stood.
  const y = .772, ear = [[-.72, .93], [-.53, .985]];
  kit.hose('steel', [[-.72, y + .035, .93], [-.755, y + .03, .83], [-.7, y + .026, .73], [-.58, y + .026, .725], [-.495, y + .03, .81], [-.5, y + .035, .93], [-.53, y + .035, .985]], .007, { steps: 26, sides: 5 });
  kit.hose('rubber', [[-.745, y + .032, .79], [-.7, y + .028, .728], [-.58, y + .028, .723], [-.51, y + .032, .77]], .0125, { steps: 14, sides: 6 });
  for (const [x, z] of ear) {
    kit.lathe('rubber', [[.034, 0], [.052, .004], [.055, .014], [.048, .022]], 20, { at: [x, y - .004, z] });
    kit.lathe('cream', [[.05, .02], [.05, .034], [.04, .044], [0, .046]], 20, { at: [x, y - .004, z], shade: .7 });
    kit.lathe('gold', [[.022, .044], [.02, .049], [0, .049]], 14, { at: [x, y - .004, z] });
  }
  kit.hose('rubber', [[-.53, y + .008, 1.03], [-.45, y, 1.05], [-.36, y, .95], [-.42, y, .84], [-.3, y, .76], [-.2, y + .002, .7], [-.13, y + .03, .62], [-.13, .82, .582]], .0042, { steps: 40, sides: 4 });
  kit.lathe('gold', [[.011, 0], [.011, .02], [.006, .026]], 10, { at: [-.13, .82, .572], axis: [0, 0, 1] });
  kit.bake = null;
}

function wheel(teeth, r, depth = .0085) {
  const p = 2 * PI / teeth;
  return range(0, teeth, teeth).slice(0, -1).flatMap(i => [[-.34, -depth], [-.15, depth * .8], [.15, depth * .8], [.34, -depth]]
    .map(([a, d]) => [(r + d) * Math.cos((i + a) * p), (r + d) * Math.sin((i + a) * p)]));
}

const centre = 1.53, plane = .8;
const orbits = [
  { r: .25, z: .725, size: .03, speed: .65, phase: .95, bands: ['rust', 'clay', 'rust', 'clay', 'rust'] },
  { r: .37, z: .69, size: .046, speed: .39, phase: 2.45, bands: ['ice', 'sea', 'sea', 'sea', 'ice'], moon: .078 },
  { r: .49, z: .655, size: .038, speed: .21, phase: 5.6, bands: ['ice', 'dusk', 'clay', 'dusk', 'rust'] },
  { r: .605, z: .62, size: .06, speed: .13, phase: 4.05, bands: ['dusk', 'sand', 'ivory', 'dusk', 'sand', 'ivory', 'dusk'], ring: true },
];
const gears = [{ teeth: 40, r: .17 }, { teeth: 16, r: .068, at: 3.7 }, { teeth: 24, r: .102, at: 5.95 }];
for (const g of gears) {
  const reach = g.at ? gears[0].r + g.r : 0;
  g.x = reach * Math.cos(g.at || 0);
  g.y = centre + reach * Math.sin(g.at || 0);
}

function orrery(kit, veil, art) {
  kit.bake = (p, n) => {
    const r = Math.hypot(p.x, p.y - centre);
    return [(.35 + .65 * smoothstep(p.y, .1, 1)) * (r < .8 && p.z < .6 ? .62 : 1) * (.7 + .3 * smoothstep(n.y, -1, .2)), p.y < .6 ? 0 : 1];
  };
  cabinet(kit, veil, art);
  kit.block('navy', 0, 1.6, .46, 2.36, 1.68, .08, .01);
  const front = (z, name, profile, sides, options) => kit.lathe(name, profile, sides, { at: [0, centre, z], axis: [0, 0, 1], ...options });
  const frame = [[-1.13, .82], [1.13, .82], [1.13, 2.4], [-1.13, 2.4], [-1.13, .82]];
  kit.beam(frame, [[0, .5, 'gold'], [-.004, .512, 'gold'], [-.018, .512, 'gold'], [-.022, .5]]);
  for (const x of [-1, 1]) for (const y of [.94, 2.28]) {
    kit.plate('gold', star(.075), .014, .004, { at: [x, y, .505] });
    kit.plate('navy', star(.05), .012, .002, { at: [x, y, .511], spin: [0, 0, PI / 8] });
    kit.bolt('polished', [x, y, .516], .012, .006, [0, 0, 1]);
  }

  // The groove worn round the model by one small dragging foot.
  veil.add('ink', new THREE.PlaneGeometry(2.4, .5).rotateX(-PI / 2), { at: [0, .7685, .85] });
  map(veil, ...art.laps);

  // Dished chart, engraved ivory scale and a rolled bezel.
  front(.5, 'navy', [[.7, .02], [.4, .012], [0, .008]], 64);
  front(.5, 'ivory', [[.765, .023], [.7, .023]], 72);
  front(.5, 'gold', [[.704, .022], [.7, .029], [.696, .022]], 72);
  front(.5, 'gold', [[.812, 0], [.812, .035], [.803, .052], [.786, .056], [.77, .046], [.764, .022]], 72);
  front(.5, 'bronze', [[.84, 0], [.834, .014], [.81, .018]], 72);
  for (let i = 0; i < 16; i++) kit.bolt('polished', [.823 * Math.sin((i + .5) * PI / 8), centre + .823 * Math.cos((i + .5) * PI / 8), .516], .008, .005, [0, 0, 1]);
  veil.add('ink', new THREE.CircleGeometry(.764, 64), { at: [0, centre, .5265] });
  map(veil, ...art.dial);

  // Gear train. The spindle wheel drives two idlers that really mesh with it.
  gears.forEach((g, i) => {
    kit.axle = orbits.length + 1 + i;
    kit.plate(i ? 'bronze' : 'gold', wheel(g.teeth, g.r), .02, 0, { at: [g.x, g.y, .553] });
    kit.lathe(i ? 'gold' : 'bronze', [[g.r * .78, 0], [g.r * .76, .004], [g.r * .5, .004], [g.r * .48, 0]], 32, { at: [g.x, g.y, .563], axis: [0, 0, 1] });
    for (let k = 0; k < 5; k++) kit.lathe('void', [[g.r * .1, 0], [0, 0]], 10, { at: [g.x + g.r * .63 * Math.cos(k * 1.2566), g.y + g.r * .63 * Math.sin(k * 1.2566), .5675], axis: [0, 0, 1] });
    kit.axle = 0;
    if (i) kit.lathe('polished', [[g.r * .26, 0], [g.r * .26, .012], [g.r * .16, .02], [0, .02]], 14, { at: [g.x, g.y, .56], axis: [0, 0, 1] });
  });
  front(.56, 'gold', [[.052, 0], [.052, .035], [.044, .042], [.03, .044], [.03, .2]], 24);

  orbits.forEach(({ r, z, size, bands, moon, ring }, i) => {
    kit.axle = i + 1;
    kit.lathe('gold', [[.042, -.012], [.046, -.008], [.046, .008], [.042, .012], [.03, .012]], 24, { at: [0, centre, z], axis: [0, 0, 1] });
    kit.hose('gold', [[.03, centre, z], [r * .5, centre, z], [r - .035, centre, z], [r - .008, centre, z + .012], [r, centre, z + .04], [r, centre, plane - size * .8]], .0052, { steps: 18, sides: 6 });
    kit.rod('bronze', [-.03, centre, z], [-.13 - .02 * i, centre, z], .0042, 6);
    kit.lathe('polished', [[0, -.018], [.015, -.016], [.019, 0], [.015, .016], [0, .018]], 12, { at: [-.13 - .02 * i, centre, z], axis: [1, 0, 0] });
    const tilt = new THREE.Vector3(.36, .9, .24).normalize(), side = new THREE.Vector3(0, 0, 1).cross(tilt).normalize(), out = tilt.clone().cross(side);
    const globe = (at, radius, names, sides) => {
      const n = (a, b) => side.clone().multiplyScalar(Math.cos(a) * Math.cos(b)).addScaledVector(out, Math.sin(a) * Math.cos(b)).addScaledVector(tilt, Math.sin(b)).toArray();
      names.forEach((name, k) => {
        const lat = t => -PI / 2 + PI * (k + t) / names.length;
        kit.patch(name, (a, t) => n(a, lat(t)).map((v, j) => at[j] + radius * v), range(0, 2 * PI, sides), names.length > 5 ? 2 : 3,
          { normal: (a, t) => n(a, lat(t)), flip: true, shade: .16, uv: (a, t) => [a * radius, 3 * radius * lat(t)] });
      });
    };
    globe([r, centre, plane], size, bands, 26);
    if (moon) {
      globe([r + moon * .8, centre + moon * .6, plane], .011, ['ice'], 12);
      kit.hose('bronze', [[r + size * .7, centre + size * .55, plane], [r + moon * .8, centre + moon * .6, plane]], .0022, { steps: 2, sides: 4 });
    }
    if (ring) kit.lathe('sand', [[size * 1.34, 0], [size * 1.6, .0012], [size * 1.62, 0], [size * 1.6, -.0012], [size * 1.34, 0]], 48, { at: [r, centre, plane], axis: tilt.toArray(), shade: .5 });
    if (ring) kit.lathe('gold', [[size * 1.68, -.001], [size * 1.8, 0], [size * 1.68, .001]], 48, { at: [r, centre, plane], axis: tilt.toArray(), shade: .5 });
    kit.axle = 0;
  });

  // The lamp at the centre is the only light the planets have.
  kit.plate('gold', star(.125, .56), .008, .002, { at: [0, centre, .752] });
  front(.755, 'gold', [[.05, 0], [.062, .012], [.066, .03], [.06, .034]], 28);
  const glow = (a, b) => [Math.cos(a) * Math.cos(b), Math.sin(a) * Math.cos(b), Math.sin(b)];
  for (const [name, from, to] of [['star', -.5, 1.05], ['core', 1.05, PI / 2]]) {
    kit.patch(name, (a, b) => glow(a, b).map((v, i) => .055 * v + [0, centre, plane][i]), range(0, 2 * PI, 28), range(from, to, 5), { normal: glow, flip: true, lamp: 0 });
  }
  // A guard of thin brass meridians gives the bare lamp a shape.
  for (let k = 0; k < 4; k++) {
    const a = k * PI / 4 + PI / 8;
    kit.hose('bronze', range(-.45, PI + .45, 12).map(b => glow(a, b).map((v, i) => .0625 * v + [0, centre, plane][i])), .0024, { steps: 18, sides: 4, shade: .7 });
  }
  front(plane + .06, 'polished', [[.012, 0], [.011, .005], [0, .008]], 12);

  // A hand crank, bright where it has been turned the most.
  kit.block('steel', .86, .885, .56, .2, .16, .16, .016);
  kit.block('gold', .86, .885, .642, .16, .12, .008, .003);
  kit.lathe('gold', [[.04, 0], [.04, .016], [.03, .026], [.016, .026], [.016, .05]], 20, { at: [.86, .885, .644], axis: [0, 0, 1] });
  kit.plate('bronze', [[-.018, -.02], [.018, -.02], [.013, .1], [-.013, .1]], .012, .003, { at: [.86, .885, .69], spin: [0, 0, .7] });
  const knob = [.86 - .09 * Math.sin(.7), .885 + .09 * Math.cos(.7), .694];
  kit.lathe('polished', [[.008, 0], [.012, .01], [.021, .028], [.022, .044], [.015, .058], [0, .062]], 16, { at: knob, axis: [0, 0, 1] });
  kit.rod('gold', [.78, .915, .56], [.56, .985, .535], .013, 10);
  kit.bake = null;
}

function chart(sheet) {
  const { ctx, cell } = sheet, scale = 512 / .764;
  cell('dial', 0, 176, 1024, 1024, w => {
    ctx.translate(w / 2, w / 2);
    const ring = (r, width, colour, from = 0, to = 2 * PI, dx = 0, dy = 0) => {
      ctx.lineWidth = width;
      ctx.strokeStyle = colour;
      ctx.beginPath();
      ctx.arc(dx, dy, r * scale, from, to);
      ctx.stroke();
    };
    // Fixed star positions leave the game's random sequence untouched.
    for (let i = 0; i < 260; i++) {
      const a = i * 2.399963, r = 462 * Math.sqrt((i + 1) / 260);
      ctx.fillStyle = i % 4 ? '#7fa9c890' : '#ffe0ae';
      ctx.beginPath();
      ctx.arc(r * Math.cos(a), r * Math.sin(a), i % 11 === 0 ? 2.7 : 1.4, 0, 2 * PI);
      ctx.fill();
    }
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = '#6f93b455';
    for (let i = 0; i < 24; i++) {
      ctx.beginPath();
      ctx.moveTo(0, -150);
      ctx.lineTo(0, -462);
      ctx.stroke();
      ctx.rotate(PI / 12);
    }
    for (const { r } of orbits) {
      ring(r, 7, '#0106104d');
      ring(r, 3, '#d9a05e');
    }
    // The worn track keeps a dark margin, so it reads by brightness and width.
    const worn = orbits[2].r;
    ring(worn, 19, '#04080fb0');
    ring(worn, 16, '#7d5028');
    for (let i = 0; i < 6; i++) {
      const a = i * 1.9, off = 1.6;
      for (let k = 0; k < 5; k++) {
        const from = a + k * 1.2566, to = from + 1.2566 - .05 - .09 * ((i * 3 + k * 2) % 5) / 5;
        ring(worn + (i - 2.5) * .0035, i % 3 ? 1.3 : 1.9, i % 2 ? '#fff0cc' : '#e9b878', from, to, off * Math.cos(a), off * Math.sin(a));
      }
    }
    for (let i = 0; i < 120; i++) {
      const major = i % 10 === 0;
      ctx.lineWidth = major ? 4 : 2;
      ctx.strokeStyle = '#4a3017';
      ctx.beginPath();
      ctx.moveTo(0, -.758 * scale);
      ctx.lineTo(0, -(major ? .712 : i % 5 ? .738 : .728) * scale);
      ctx.stroke();
      ctx.rotate(PI / 60);
    }
  });
}

// Six laps, none of them quite round. The foot lifts now and then.
function laps({ ctx, cell }) {
  cell('laps', 0, 1204, 1024, 213, (w, h) => {
    ctx.lineCap = 'round';
    for (const [width, colour] of [[46, '#8d97a20c'], [30, '#a7adb312'], [14, '#c9c4b814']]) {
      ctx.lineWidth = width;
      ctx.strokeStyle = colour;
      ctx.beginPath();
      ctx.ellipse(w / 2, -4, 466, 172, 0, 0, PI);
      ctx.stroke();
    }
    for (let i = 0; i < 6; i++) for (let k = 0; k < 4; k++) {
      const from = .04 + k * .78 + .16 * Math.sin(5 * i + k), to = from + .74 - .22 * ((i * 5 + k * 3) % 7) / 7;
      const x = w / 2 + 5 * Math.sin(2.1 * i), a = 455 + 4.5 * i + 3 * Math.sin(1.7 * i), b = 158 + 6 * i + 4 * Math.sin(2.6 * i);
      ctx.lineWidth = 1.2 + .7 * ((i + k) % 3 === 0);
      ctx.strokeStyle = ['#c9cdd258', '#e8dcc478', '#9aa3ad40'][(i + 2 * k) % 3];
      ctx.beginPath();
      ctx.ellipse(x, -4, a, b, 0, from, to);
      ctx.stroke();
    }
  });
}

export function createExhibits(scene) {
  const palette = createPalette(finishes);
  const clear = createPalette({ glass: [0x12304f, .2, .06], ink: [0xffffff, .1, .5, 0, 1], sign: [0xffffff, 0, .6, 0, 1, .5] });
  const lamps = [];

  function mount(side, name, build, sheet, axles, lamp) {
    const group = new THREE.Group();
    group.name = name;
    group.position.set(side * 7.96, 0, -1);
    group.rotation.y = -side * PI / 2;
    group.updateMatrixWorld();
    scene.add(group);
    const kit = createKit(palette), veil = createKit(clear);
    build(kit, veil, sheet.art);
    const turns = { value: axles.map(([x, y]) => new THREE.Vector4(x, y, 1, 0)) };
    const light = {
      lampAt: { value: group.localToWorld(new THREE.Vector3(...lamp.at)) },
      lampTint: { value: new THREE.Color(...lamp.tint) }, lampCone: { value: new THREE.Vector2(1, lamp.soft) },
    };
    lamps.push({ now: light.lampTint.value, full: light.lampTint.value.clone() });
    const solid = kit.take(createSurface(palette, { ...light, turns }, { turns: axles.length }), name);
    solid.customDepthMaterial = createTurningDepth({ turns }, axles.length);
    group.add(solid, veil.take(createSurface(clear, light, { overlay: sheet.print() }), name + ' glass and labels'));
    return (i, angle) => {
      turns.value[i].z = Math.cos(angle);
      turns.value[i].w = Math.sin(angle);
    };
  }

  const tape = createSheet(1024, 400);
  plaque(tape, 'FLIGHT DATA RECORDER', 'PORT   /   01     MAGNETIC TAPE TRANSPORT');
  tape.cell('seal', 0, 180, 1024, 200, (w, h) => {
    const { ctx, text } = tape;
    ctx.fillStyle = '#f7e6c2';
    ctx.fillRect(16, 14, w - 32, h - 28);
    ctx.strokeStyle = '#3a1c0c';
    ctx.lineWidth = 5;
    ctx.strokeRect(28, 26, w - 56, h - 52);
    text('FLIGHT RECORDER', w / 2, h * .36, 70, '#1b2430', 700, 5);
    text('DO NOT OPEN   /   FR–01', w / 2, h * .7, 43, '#7d2c0c', 700, 4);
  });
  const reels = [[-.5, 1.8], [.5, 1.8], [-.82, 1.13], [-.5, 1.116], [.47, 1.0695], [.82, 1.13]];
  const turnReel = mount(-1, 'Flight recorder', recorder, tape, reels, { at: [0, 2.42, 1.35], tint: [2.6, 2.2, 1.65], soft: .3 });

  const sky = createSheet(1024, 1420);
  plaque(sky, 'PLANETARY ORRERY', 'STARBOARD   /   02     KINETIC SCALE MODEL');
  chart(sky);
  laps(sky);
  const axles = [...orbits.map(() => [0, centre]), ...gears.map(g => [g.x, g.y])];
  const turnSky = mount(1, 'Planetary orrery', orrery, sky, axles, { at: [0, centre, .87], tint: [.95, .77, .52], soft: .04 });

  // The tape runs at one speed, so every roller turns to match its radius.
  const speed = .05, rollers = [.272, .19, .042, -.036, -.0485, .042];
  const main = gears[0].teeth, { slot, paint } = palette;
  const lit = ['strip', 'star', 'core', 'lens'].map(name => ({ p: paint[slot[name]], full: paint[slot[name]].w }));
  function update(time, mood) {
    const { alert = 0 } = mood ?? {};
    rollers.forEach((r, i) => turnReel(i, time * speed / r));
    orbits.forEach((o, i) => turnSky(i, o.phase + o.speed * time));
    gears.forEach((g, i) => {
      const drive = time * .2;
      if (!i) return turnSky(orbits.length, drive);
      // Set each idler half a tooth out so its gaps meet the wheel's teeth.
      const pitch = 2 * PI / g.teeth;
      turnSky(orbits.length + i, g.at + PI + pitch * (g.at * main / (2 * PI) + .5) - drive * main / g.teeth);
    });
    for (const { now, full } of lamps) now.copy(full).multiplyScalar(1 - .5 * alert);
    for (const { p, full } of lit) p.w = full * (1 - .55 * alert);
  }
  update(0);
  return { update };
}
