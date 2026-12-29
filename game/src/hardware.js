// Fittings shared by the recorder, orrery, pumps and rover. Every size is in
// metres, and every device faces +z in its own frame.
import * as THREE from 'three';
import { locale, tr } from './locale.js';
import { keyBezel } from './key-bezel.js';
import { frieze } from './girih.js';

const PI = Math.PI;
const EM = 40;
export const RAKE = .54;
export const ink = { brass: '#ffce7c', ivory: '#e9dfc8', dark: '#0b1a28' };

// Colour, metalness, roughness, brushed grain, glaze, own light.
export const finishes = {
  graphite: [0x081624, 0, .5, .12], shadow: [0x010204, 0, .9], enamel: [0x0e2940, 0, .36],
  trim: [0xf0b45e, 1, .3, .16], alloy: [0x465462, .85, .38, .3], ceramic: [0xa3977e, 0, .36],
  hose: [0x10141a, 0, .7],
};
// Engraving keeps a faint light of its own so it can be read in a dark bay.
export const engraved = [0xffffff, 0, .5, 0, 1, .16];

export const round = (w, h, r, n = 3, x = 0, y = 0) => [[1, 1], [-1, 1], [-1, -1], [1, -1]].flatMap(([sx, sy], q) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = (q + i / n) * PI / 2;
    return [x + sx * (w / 2 - r) + r * Math.cos(a), y + sy * (h / 2 - r) + r * Math.sin(a)];
  }));
// A work plane that leans back from vertical.
export const tilt = (y, z, lean = 0, x = 0) => new THREE.Matrix4().makeRotationX(-lean).setPosition(x, y, z);

// The side of a device, seen square on from outside. `side` is -1 or 1.
export const flank = (side, x, y, z) => new THREE.Matrix4().makeRotationY(side * PI / 2).setPosition(side * x, y, z);

const font = (size, weight = 600) => `${weight} ${size.toFixed(1)}px Outfit, system-ui, sans-serif`;

// The same captions appear in the wiring puzzle. Only the engraving is uppercase.
const legends = {
  BATTERY: 'battery', LAB: 'Lab', 'BACKUP POWER': 'Backup power', 'ENGAGE POWER': 'Engage power',
};

// One printed sheet holds every label of a prop. The cells are fixed, so a face
// that loads late repaints them without moving any geometry.
export function createSheet(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d'), art = {}, cells = [];
  function cell(name, x, y, w, h, draw, em = h) {
    art[name] = [x / width, 1 - (y + h) / height, (x + w) / width, 1 - y / height, w / em, h / em];
    cells.push([x, y, w, h, draw]);
  }
  function text(value, x, y, size, colour, { align = 'center', weight = 600, tracking = .08, room = 2 * x } = {}) {
    ctx.font = font(size, weight);
    ctx.textAlign = align;
    ctx.fillStyle = colour;
    // Keep the atlas cells and UVs in their original positions. Paint the
    // translation within the existing cell, leaving room for vowel marks.
    if (locale !== 'en') {
      const caption = tr(legends[value] ?? value).toLocaleUpperCase(locale);
      ctx.letterSpacing = '0px';
      ctx.textBaseline = 'middle';
      ctx.direction = locale === 'ar' ? 'rtl' : 'ltr';
      ctx.fillText(caption, x, y, room - 4);
      return;
    }
    ctx.letterSpacing = tracking * size + 'px';
    ctx.fillText(value, x + (align === 'center' ? tracking * size / 2 : 0), y + size * .35);
    ctx.letterSpacing = '0px';
  }
  // Words flow in rows from `y`. A leading < sets the word from its left edge.
  function words(list, y, colour = ink.ivory) {
    let x = 0;
    for (const name of list) {
      const left = name[0] === '<', value = left ? name.slice(1) : name;
      const w = Math.ceil(value.length * EM * .82 + 16);
      if (x + w > width) { x = 0; y += 54; }
      cell(name, x, y, w, 48, () => text(value, left ? 0 : w / 2, 24, EM, colour,
        { align: left ? 'left' : 'center', room: w }), EM);
      x += w + 6;
    }
  }
  // Cells every device needs: the girih band, a crossed screw head and the
  // corners of an engraved outline.
  function stock(y) {
    cell('band', 0, y, 1024, 40, (w, h) => {
      const count = Math.round(w / h);
      ctx.translate(w / 2, h / 2);
      ctx.strokeStyle = ink.brass;
      ctx.lineWidth = 2;
      for (const { points, closed } of frieze(count, w / count, 1.18)) {
        ctx.beginPath();
        points.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b));
        if (closed) ctx.closePath();
        ctx.stroke();
      }
    });
    cell('screw', 0, y + 46, 24, 24, w => {
      ctx.fillStyle = '#7d8b97';
      ctx.beginPath();
      ctx.arc(w / 2, w / 2, w / 2 - 1, 0, 2 * PI);
      ctx.fill();
      ctx.fillStyle = '#050a10';
      ctx.fillRect(w * .2, w / 2 - 2, w * .6, 4);
      ctx.fillRect(w / 2 - 2, w * .2, 4, w * .6);
    });
    cell('frame', 34, y + 46, 28, 28, w => {
      ctx.strokeStyle = '#71879a';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(2, 2, w - 4, w - 4, 11);
      ctx.stroke();
    });
  }
  function print() {
    const sheet = new THREE.CanvasTexture(canvas);
    sheet.colorSpace = THREE.SRGBColorSpace;
    sheet.anisotropy = 8;
    const paint = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      for (const [x, y, w, h, draw] of cells) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(x, y, w, h);
        ctx.clip();
        ctx.translate(x, y);
        draw(w, h);
        ctx.restore();
      }
      sheet.needsUpdate = true;
    };
    paint();
    // Canvas text ignores a face that is still loading, so draw again after it.
    document.fonts?.load(font(EM))?.then(paint, () => {});
    return sheet;
  }
  return { ctx, art, cell, text, words, stock, print };
}

// `kit` takes the solid parts, `veil` the engraving and glass laid over them.
export function createHardware(kit, veil, art) {
  function within(matrix, build) {
    const solid = kit.frame.clone(), over = veil.frame.clone();
    kit.frame.multiply(matrix);
    veil.frame.multiply(matrix);
    build();
    kit.frame.copy(solid);
    veil.frame.copy(over);
  }
  const mirrored = build => [-1, 1].forEach(build);

  // Letters are sized by their em, artwork by its height.
  function mark(name, em, x, y, z, { slot = 'engraved', turn = 0, shade = 1 } = {}) {
    const [u0, v0, u1, v1, w, h] = art[name];
    const g = new THREE.PlaneGeometry(w * em, h * em), { uv } = g.attributes;
    for (let i = 0; i < 4; i++) uv.setXY(i, uv.getX(i) ? u1 : u0, uv.getY(i) ? v1 : v0);
    veil.add(slot, g, { at: [name[0] === '<' ? x + w * em / 2 : x, y, z + .0008], spin: turn ? [0, 0, turn] : null, shade });
  }
  function screws(w, h, x, y, z, inset = .017) {
    for (const u of [-1, 1]) for (const v of [-1, 1]) mark('screw', .0085, x + u * (w / 2 - inset), y + v * (h / 2 - inset), z);
  }

  // A side profile of [z, y] points, drawn across the device.
  const hull = (profile, w, { x = 0, name = 'graphite', edge = 'alloy', bevel = .005, ...options } = {}) =>
    kit.slab(name, profile, w, { plane: 'zy', centred: true, at: [x, 0, 0], edge, bevel, ...options });
  // A dark plinth takes the load, then a shadow gap lifts the casting off it.
  function foot(w, back, front, top, { x = 0, wide = .14 } = {}) {
    hull([[back - .02, 0], [front + .06, 0], [front + .06, .045], [back - .02, .045]], w + wide, { x, name: 'shadow', bevel: .006 });
    hull([[back + .01, .045], [front - .01, .045], [front - .01, .06], [back + .01, .06]], w - .02, { x, name: 'shadow', edge: 'shadow', bevel: 0 });
    hull([[back, .06], [front, .06], [front + (top - .06) / 6, top], [back, top]], w, { x });
  }

  // Face plate with a dark two millimetre gap round it. Holes show their walls.
  function panel(w, h, { x = 0, y = 0, z = 0, r = .018, depth = .009, edge = 'trim', bevel = .003, holes = [], fixed = true, name = 'graphite' } = {}) {
    const outline = round(w, h, r, 3, x, y);
    kit.loft('shadow', outline, [[.0025, z + .0008], [-.004, z + .0008]]);
    kit.slab(name, outline, depth, { edge, bevel, holes, at: [0, 0, z] });
    for (const hole of holes) {
      kit.sheet('shadow', hole, z + .001);
      kit.loft('alloy', hole, [[0, z + depth], [0, z + .001]], { shade: .7 });
    }
    if (fixed) screws(w, h, x, y, z + depth);
    return z + depth;
  }
  // Each blade spans the recess. The upper fold catches the work lamp and
  // the lower edge turns back into shadow. The walls hide both open ends.
  function vent(w, h, { x = 0, y = 0, z = 0, margin = .045, top = 0, title = null, em = .05 } = {}) {
    const n = Math.round((h - .048) / .044), mid = y - top / 2, half = w / 2 - margin;
    const hole = round(2 * half, h, .006, 2, x, mid);
    const face = panel(w, h + 2 * margin + top, { x, y, z, holes: [hole], edge: 'alloy' });
    const span = [[-half, 0], [half, 0]], shade = (u, v, d, depth) => .45 + .4 * depth / .0085;
    const fold = [[-.012, .001, 'alloy'], [-.006, .007, 'alloy'], [.006, .0085, 'alloy'],
      [.009, .0075, 'graphite'], [.011, .001]];
    for (let i = 0; i < n; i++) {
      const at = [x, mid + (i - (n - 1) / 2) * .044, z];
      kit.beam(span, fold, { at, shade });
    }
    if (title) mark(title, em, x, y + (h + margin) / 2, face);
  }
  // A thin engraved outline with one heading, set to one left edge. The line is
  // printed, so it stays whole when it is narrower than a pixel. Only the
  // corners keep the shape of their cell; the sides are drawn out between them.
  function group(w, h, title, { x = 0, y = 0, z = 0, em = .02 } = {}) {
    const g = new THREE.PlaneGeometry(w, h, 3, 3), { position, uv } = g.attributes, [u0, v0, u1, v1] = art.frame;
    for (let i = 0; i < 16; i++) {
      const column = i % 4, row = i >> 2, inset = k => k % 3 ? .007 : 0, share = k => k % 3 ? .5 : k / 3;
      position.setXY(i, (column < 2 ? -1 : 1) * (w / 2 - inset(column)), (row < 2 ? 1 : -1) * (h / 2 - inset(row)));
      uv.setXY(i, u0 + (u1 - u0) * share(column), v1 + (v0 - v1) * share(row));
    }
    veil.add('engraved', g, { at: [x, y, z + .0007] });
    if (title) mark('<' + title, em, x - w / 2 + .011, y + h / 2 - .008 - em * .5, z);
  }
  // Three named positions on one slot. The blade lies flush in the slot, because
  // no record is open while the device stands idle.
  function selector(names, { x = 0, y = 0, z = 0, pitch = .15, em = .02 } = {}) {
    kit.sheet('shadow', round(pitch * 2 + .05, .012, .0058, 2, x, y), z + .0006);
    kit.slab('trim', round(.05, .007, .001, 1, x, y), .0014, { bevel: 0, at: [0, 0, z] });
    names.forEach((name, i) => {
      const at = x + (i - 1) * pitch;
      kit.sheet('trim', round(.003, .009, .001, 1, at, y + .0155), z + .0008);
      mark(name, em, at, y - .026, z);
    });
  }

  // The twelve flats match the deck sockets. Seat the diffuser just below the
  // lip to keep the lamp visible on the pilot's oblique approach.
  function key(x, y, z, k = .7, lamp = 'ring', sides = 32) {
    const turn = (name, profile, segments = sides) =>
      kit.lathe(name, profile.map(([r, h]) => [r * k, h * k]), segments, { at: [x, y, z], axis: [0, 0, 1] });
    turn('alloy', [[.106, 0], [.106, .012]], 12);
    turn('trim', [[.106, .012], [.103, .015]], 12);
    turn('enamel', [[.103, .015], [.098, .015], [.095, .011]], 12);
    turn('shadow', [[.095, .011], [.095, .001], [.073, .001]], 12);
    turn(lamp, [[.09, .001], [.089, .0135], [.078, .0135], [.077, .001]]);
    turn('alloy', [[.0745, 0], [.0745, .015], [.056, .015]]);
    kit.add('trim', keyBezel(k), { at: [x, y, z] });
    turn('enamel', [[.057, .028], [0, .028]]);
    const position = [], normal = [], uv = [], index = [];
    const tip = i => {
      const a = i * PI / 8, r = k * (i % 2 ? .0195 : i % 4 ? .037 : .053);
      return new THREE.Vector3(r * Math.sin(a), r * Math.cos(a), .0283 * k);
    };
    for (let i = 0; i < 16; i++) {
      const points = [new THREE.Vector3(0, 0, .034 * k), tip(i + 1), tip(i)];
      const n = points[1].clone().sub(points[0]).cross(points[2].clone().sub(points[0])).normalize();
      for (const p of points) {
        position.push(...p);
        normal.push(...n);
        uv.push(p.x, p.y);
        index.push(index.length);
      }
    }
    kit.add('trim', kit.raw(position, normal, uv, index), { at: [x, y, z] });
    mark('OPEN', .02, x, y - .106 * k - .014, z);
    return { point: new THREE.Vector3(x, y, z + .034 * k).applyMatrix4(kit.frame), normal: new THREE.Vector3(0, 0, 1).transformDirection(kit.frame), travel: .0135 * k };
  }
  // Steel toggle under a hinged guard. The slot leaves the lever in sight.
  function guard(x, y, z) {
    const slot = round(.018, .05, .006, 2, 0, -.006);
    kit.slab('shadow', round(.076, .104, .006, 2), .003, { bevel: .001, at: [x, y, z] });
    kit.slab('alloy', round(.012, .03, .004, 1), .024, { bevel: .003, at: [x, y - .006, z + .003] });
    kit.slab('graphite', round(.052, .088, .006, 2), .032, { bevel: .003, edge: 'trim', holes: [slot], at: [x, y, z + .003] });
    kit.loft('shadow', slot, [[0, .032], [0, .008]], { at: [x, y, z + .003] });
    kit.sheet('shadow', slot, .008, { at: [x, y, z + .003] });
    kit.rod('alloy', [x - .036, y + .049, z + .012], [x + .036, y + .049, z + .012], .0055, 8);
    mirrored(s => kit.slab('alloy', round(.01, .018, .002, 1), .018, { bevel: .002, at: [x + s * .033, y + .049, z] }));
  }
  // Where a hand lands: one ivory bar on the front lip.
  const rest = (w, y, front, x = 0) => hull([[front - .018, y], [front - .018, y + .011], [front + .001, y + .009], [front + .005, y + .004], [front + .005, y - .012]],
    w, { x, name: 'ceramic', edge: 'ceramic', bevel: .003 });
  // The one engraved band. It is cut between whole tiles, so both ends match.
  function band(w, y, z, tall = .024) {
    const [u0, v0, u1, v1, long] = art.band, tiles = Math.round(long), unit = tall * long / tiles;
    const count = Math.floor((w - .01) / unit);
    kit.slab('enamel', round(w, tall + .008, .001, 1, 0, y), .003, { bevel: .0015, edge: 'trim', at: [0, 0, z] });
    for (let done = 0; done < count; done += tiles) {
      const n = Math.min(tiles, count - done), g = new THREE.PlaneGeometry(n * unit, tall), { uv } = g.attributes;
      for (let i = 0; i < 4; i++) uv.setXY(i, u0 + (u1 - u0) * uv.getX(i) * n / tiles, uv.getY(i) ? v1 : v0);
      veil.add('engraved', g, { at: [(done + n / 2 - count / 2) * unit, y, z + .0038] });
    }
  }
  // Quarter-turn latch and a two-leaf hinge for doors that really open.
  function latch(x, y, z, turn = 0) {
    kit.lathe('alloy', [[.014, 0], [.014, .003], [.012, .005], [0, .005]], 16, { at: [x, y, z], axis: [0, 0, 1] });
    kit.slab('alloy', round(.006, .022, .002, 1), .005, { bevel: .001, at: [x, y, z + .004], spin: [0, 0, turn] });
  }
  function hinge(x, y, z, long = .06) {
    kit.slab('alloy', round(.034, long, .003, 1), .003, { bevel: .001, at: [x, y, z] });
    kit.rod('alloy', [x, y - long / 2, z + .004], [x, y + long / 2, z + .004], .005, 8);
  }
  // The one lead a fixed device needs: a gland, then a hose down to the deck.
  function inlet() {
    kit.lathe('alloy', [[.03, 0], [.03, .012], [.025, .016], [.02, .016], [.02, .03], [.015, .034]], 16, { axis: [0, 0, 1] });
    kit.hose('hose', [[0, 0, .03], [0, -.02, .062], [0, -.1, .066], [0, -.2, .05]], .011, { steps: 8, sides: 6 });
  }
  return { within, inlet, mirrored, mark, screws, hull, foot, panel, vent, group, selector, key, guard, rest, band, latch, hinge };
}
