import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const hints = {
  deck: 'Begin rehearsal', approved: 'Inspect the pair', pair: 'Inspect extra cargo',
  extra: 'Open queue', queue: 'Choose an action', comparison: 'Compare results',
  gate: 'Predict delivery', trace: 'Inspect events', proof: 'Check receipts',
  contain: 'Choose response', outcome: 'Review response', solved: 'Mission complete',
};
const timing = ['EARLY', 'MIDDLE', 'LATE'];
const cyan = '#89f8f2';
const amber = '#ffc26d';

// One seamless tile serves the curved escutcheons on all three desks. Keeping
// the gold wire in the albedo lets mipmaps filter it at the far end of the lab.
function makeInlay() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Enamel inlay requires Canvas 2D.');
  const grain = ctx.createImageData(512, 512);
  let seed = 4889;
  for (let i = 0; i < grain.data.length; i += 4) {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    const v = (seed >>> 28) - 8;
    grain.data[i] = 12 + v;
    grain.data[i + 1] = 43 + v;
    grain.data[i + 2] = 89 + 2 * v;
    grain.data[i + 3] = 255;
  }
  ctx.putImageData(grain, 0, 0);
  ctx.lineJoin = 'round';
  ctx.shadowColor = '#000b18';
  ctx.shadowBlur = 4;
  ctx.shadowOffsetY = 3;
  for (let row = 0; row <= 2; row++) {
    for (let col = 0; col <= 2; col++) {
      ctx.save();
      ctx.translate(256 * col, 256 * row);
      ctx.strokeStyle = '#bc813f';
      ctx.lineWidth = 3.7;
      for (let side = 0; side < 2; side++) {
        ctx.scale(-1, 1);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(13, 60, 48, 59, 57, 71);
        ctx.lineTo(71, 71);
        ctx.lineTo(71, 85);
        ctx.bezierCurveTo(82, 118, 116, 118, 128, 128);
        ctx.bezierCurveTo(116, 138, 82, 138, 71, 171);
        ctx.lineTo(71, 185);
        ctx.lineTo(57, 185);
        ctx.bezierCurveTo(48, 197, 13, 196, 0, 256);
        ctx.stroke();
      }
      ctx.fillStyle = '#efbc74';
      for (let petal = 0; petal < 4; petal++) {
        ctx.beginPath();
        ctx.ellipse(10, 0, 10, 4, 0, 0, 2 * Math.PI);
        ctx.fill();
        ctx.rotate(Math.PI / 2);
      }
      ctx.restore();
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function makeDisplay(main) {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = main ? 180 : 360;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Terminal displays require Canvas 2D.');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  const material = new THREE.MeshBasicMaterial({ map: texture, toneMapped: false });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1.16, main ? .174 : .348), material);
  const field = ctx.createLinearGradient(0, 0, 0, canvas.height);
  field.addColorStop(0, '#0e2b40');
  field.addColorStop(.35, '#071c31');
  field.addColorStop(1, '#031223');

  function print(value, x, y, size, color, width) {
    ctx.fillStyle = color;
    ctx.font = 'bold ' + size + 'px Menlo, Consolas, monospace';
    ctx.fillText(value, x, y, width);
  }

  function paint(title, active, state, data) {
    const accent = active ? amber : cyan;
    const status = active ? 'ACTIVE' : 'STANDBY';
    const action = active ? hints[state.scene] : 'Awaiting link';
    ctx.fillStyle = field;
    ctx.fillRect(0, 0, 1200, canvas.height);
    ctx.fillStyle = accent;
    ctx.fillRect(0, 0, 13, canvas.height);
    if (main) {
      print(title, 40, 77, 66, '#edfaff', 285);
      print(status, 40, 146, 58, accent, 285);
      ctx.fillStyle = '#507081';
      ctx.fillRect(350, 24, 3, 132);
      print(action, 390, 121, 90, accent, 783);
      texture.needsUpdate = true;
      return;
    }
    print(title, 48, 105, 90, '#edffff', 760);
    print(status, 866, 88, 62, accent, 300);
    ctx.fillStyle = '#417081';
    ctx.fillRect(48, 138, 1100, 3);
    if (data) {
      data.forEach((lane, i) => {
        const x = 48 + 567 * i;
        print((i ? 'R' : 'L') + ' / ' + timing[state.row] + '  #' + lane.seq, x, 216, 49, cyan, 520);
        const line = title === '02 GATE' ? 'Slot ' + lane.slot : 'Rx ' + lane.receipt;
        print(line, x, 313, 79, '#e9f6f6', 516);
      });
    } else {
      print(action, 48, 245, 85, accent, 1030);
      for (let i = 0; i < 36; i++) {
        ctx.fillStyle = i % 6 ? '#396471' : accent;
        ctx.fillRect(50 + 31 * i, 305, 16, 9);
      }
    }
    texture.needsUpdate = true;
  }
  return { mesh, paint };
}

export function createTerminals(scene) {
  const alloy = (color, metalness = .45, roughness = .38) =>
    new THREE.MeshStandardMaterial({ color, metalness, roughness });
  const ceramic = alloy(0xf1dabc, .18, .25);
  const blue = alloy(0x102a51, .34, .27);
  const steel = alloy(0x263446, .55, .32);
  const brass = alloy(0xe6a552, .64, .24);
  const bronze = alloy(0x985326, .58, .33);
  const black = alloy(0x050e18, .28, .26);
  const enamel = new THREE.MeshStandardMaterial({ map: makeInlay(), metalness: .29, roughness: .28 });
  const light = (color, strength) => new THREE.MeshBasicMaterial({
    color: new THREE.Color(color).multiplyScalar(strength), toneMapped: false,
  });
  const aqua = light(cyan, 1.15);
  const gold = light(amber, 1.95);
  const warm = light(0xffab46, 1.4);
  const batches = new Map();

  // Bake stationary parts in world space. Only indicator lamps, tokens and screens change.
  function fixed(frame, geometry, material, x, y, z) {
    if (material === enamel) {
      const { position, uv } = geometry.attributes;
      for (let i = 0; i < position.count; i++) {
        uv.setXY(i, position.getX(i) / .42, position.getY(i) / .42);
      }
    }
    const part = geometry.index ? geometry.toNonIndexed() : geometry;
    if (part !== geometry) geometry.dispose();
    part.translate(x, y, z).applyMatrix4(frame);
    if (!batches.has(material)) batches.set(material, []);
    batches.get(material).push(part);
  }
  function box(frame, mat, x, y, z, w, h, d, r = 0) {
    fixed(frame, r ? new RoundedBoxGeometry(w, h, d, r > .025 ? 2 : 1, r) :
      new THREE.BoxGeometry(w, h, d), mat, x, y, z);
  }
  function dial(frame, mat, x, y, z, radius, depth) {
    const body = new THREE.CylinderGeometry(radius, radius, depth, radius > .08 ? 48 : 20);
    fixed(frame, body.rotateX(Math.PI / 2), mat, x, y, z);
  }
  function ring(frame, mat, x, y, z, radius, wire) {
    fixed(frame, new THREE.TorusGeometry(radius, wire, 6, radius > .08 ? 48 : 24), mat, x, y, z);
  }
  function moving(frame, mesh, x, y, z) {
    mesh.position.set(x, y, z);
    mesh.applyMatrix4(frame);
    scene.add(mesh);
    return mesh;
  }

  function pedestal(base) {
    box(base, black, 0, .029, 0, 1.66, .058, .546, .025);
    box(base, bronze, 0, .069, 0, 1.61, .043, .518, .018);
    box(base, warm, 0, .091, 0, 1.55, .009, .493);
    box(base, steel, 0, .13, 0, 1.57, .07, .5, .029);
    box(base, blue, 0, .44, -.042, 1.344, .607, .372, .069);
    box(base, black, 0, .421, .144, .997, .398, .034, .014);
    for (let i = 0; i < 8; i++) {
      box(base, steel, 0, .252 + i * .047, .165, .964, .018, .023, .005);
    }
    // The fluted uprights and stepped collars carry the overhanging brow.
    for (const side of [-1, 1]) {
      const x = side * .624;
      box(base, steel, x, .432, -.01, .235, .566, .444, .079);
      box(base, bronze, x, .42, .2, .134, .476, .034, .017);
      box(base, black, x, .42, .215, .091, .45, .023, .01);
      box(base, brass, x, .42, .224, .042, .424, .019, .008);
      box(base, warm, x, .452, .234, .012, .234, .004);
      for (const y of [.198, .636]) {
        box(base, brass, x, y, -.01, .245, .03, .465, .014);
      }
    }
    box(base, black, 0, .665, -.008, 1.7, .055, .452, .024);
    box(base, bronze, 0, .696, -.008, 1.743, .029, .477, .014);
    box(base, steel, 0, .733, -.023, 1.77, .065, .484, .031);
  }

  function housing(face, main) {
    const outline = new THREE.Shape();
    const low = main ? -.4 : -.298;
    outline.moveTo(-.77, low);
    outline.lineTo(.77, low);
    outline.quadraticCurveTo(.873, low, .873, low + .109);
    if (main) {
      // The recessed shoulders leave the right perch clear.
      outline.lineTo(.873, -.178);
      outline.bezierCurveTo(.873, -.015, .728, -.033, .637, .14);
      outline.bezierCurveTo(.532, .34, .464, .397, .256, .397);
      outline.lineTo(-.256, .397);
      outline.bezierCurveTo(-.464, .397, -.532, .34, -.637, .14);
      outline.bezierCurveTo(-.728, -.033, -.873, -.015, -.873, -.178);
    } else {
      outline.lineTo(.873, .142);
      outline.quadraticCurveTo(.873, .298, .716, .298);
      outline.lineTo(-.716, .298);
      outline.quadraticCurveTo(-.873, .298, -.873, .142);
    }
    outline.lineTo(-.873, low + .109);
    outline.quadraticCurveTo(-.873, low, -.77, low);
    outline.closePath();

    // Project the back of the raked casting onto a vertical plane. A uniform
    // extrusion here would either leave a hollow skirt or cross the dais.
    const shell = new THREE.ExtrudeGeometry(outline, {
      depth: .037, bevelEnabled: false, curveSegments: 9,
    });
    const { position } = shell.attributes;
    const slope = face.elements[6];
    const cosine = face.elements[5];
    for (let i = 0; i < position.count; i++) {
      const y = position.getY(i);
      const z = position.getZ(i) - .037;
      if (z < -.02) {
        const dz = -(main ? .265 : .323) - y * slope;
        position.setY(i, y + slope * dz);
        position.setZ(i, cosine * dz);
      } else {
        position.setZ(i, z);
      }
    }
    shell.computeVertexNormals();
    fixed(face, shell, steel, 0, 0, 0);
    function trim(mat, scaleX, scaleY, z, bevel) {
      const plate = new THREE.ExtrudeGeometry(outline, {
        curveSegments: 8, depth: .006, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2,
      });
      fixed(face, plate.scale(scaleX, scaleY, 1), mat, 0, 0, z);
    }
    trim(bronze, 1, 1, -.005, .018);
    trim(brass, .976, .956, .008, .01);
    trim(black, .946, .905, .019, .005);
    trim(enamel, .926, .879, .024, .003);
  }

  function wakeKey(face) {
    const y = .024;
    // Turned socket, illuminated gasket and the eight raised facets of the key.
    dial(face, black, 0, y, .041, .144, .022);
    ring(face, bronze, 0, y, .051, .133, .009);
    dial(face, bronze, 0, y, .054, .131, .025);
    ring(face, brass, 0, y, .065, .126, .006);
    dial(face, black, 0, y, .064, .108, .015);
    dial(face, bronze, 0, y, .074, .101, .013);
    ring(face, brass, 0, y, .081, .094, .002);
    const facets = [];
    for (let i = 0; i < 16; i++) {
      const a = i * Math.PI / 8;
      const r = i % 2 ? .029 : .089;
      facets.push([r * Math.sin(a), r * Math.cos(a), .082]);
    }
    const vertices = [];
    for (let i = 0; i < facets.length; i++) {
      vertices.push(0, 0, .111, ...facets[(i + 1) % facets.length], ...facets[i]);
    }
    const star = new THREE.BufferGeometry();
    star.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    star.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(vertices.length / 3 * 2), 2));
    star.computeVertexNormals();
    fixed(face, star, brass, 0, y, 0);
    return moving(face, new THREE.Mesh(new THREE.TorusGeometry(.114, .007, 8, 56), gold), 0, y, .068);
  }

  function handrail(face) {
    function grip(mat, x, r, length) {
      const cylinder = new THREE.CylinderGeometry(r, r, length, 36).rotateZ(Math.PI / 2);
      fixed(face, cylinder, mat, x, .221, .135);
    }
    grip(ceramic, 0, .053, .54);
    for (const side of [-1, 1]) {
      const x = .31 * side;
      box(face, black, x, .215, .041, .12, .166, .028, .013);
      box(face, bronze, x, .211, .088, .101, .14, .118, .033);
      grip(bronze, x, .076, .102);
      grip(brass, side * .278, .082, .022);
      grip(brass, side * .331, .077, .041);
      grip(steel, side * .263, .065, .009);
      grip(black, side * .355, .063, .017);
      grip(brass, side * .367, .058, .01);
      dial(face, bronze, x, .221, .207, .015, .015);
      dial(face, black, x, .221, .214, .007, .008);
      for (const [u, v] of [[.734, -.161], [.688, -.29], [.542, .087]]) {
        dial(face, black, u * side, v, .035, .024, .009);
        dial(face, brass, u * side, v, .042, .019, .009);
        box(face, bronze, u * side, v, .047, .025, .004, .002);
      }
    }
  }

  function perch(base) {
    // Flat top meets the guide dock at (+.69, 1.38, -.38) in world space.
    function collar(mat, y, top, bottom, height, z = -.1) {
      fixed(base, new THREE.CylinderGeometry(top, bottom, height, 36), mat, .69, y, z);
    }
    collar(steel, 1.094, .074, .114, .41, -.139);
    collar(bronze, 1.286, .141, .072, .084);
    collar(black, 1.328, .155, .155, .019);
    collar(warm, 1.339, .152, .152, .009);
    collar(brass, 1.352, .164, .16, .018);
    collar(steel, 1.37, .159, .164, .02);
  }

  function consoleBody(id, title, x, z) {
    const main = id === 'main';
    const base = new THREE.Matrix4().makeTranslation(x, 0, z);
    const face = new THREE.Matrix4().makeRotationX(-.54).setPosition(x, 1.016, z + (main ? 0 : .058));
    pedestal(base);
    housing(face, main);
    const screenY = main ? -.241 : 0;
    const height = main ? .174 : .348;
    box(face, bronze, 0, screenY, .034, 1.245, height + .079, .023, .011);
    box(face, brass, 0, screenY, .043, 1.222, height + .06, .018, .008);
    box(face, black, 0, screenY, .05, 1.207, height + .048, .021, .01);
    const display = makeDisplay(main);
    moving(face, display.mesh, 0, screenY, .061);

    let lamp;
    if (main) {
      lamp = wakeKey(face);
      handrail(face);
      perch(base);
    } else {
      lamp = moving(face, new THREE.Mesh(new THREE.BoxGeometry(.36, .013, .006), aqua),
        0, .186, .062);
      for (const side of [-1, 1]) {
        const px = side * .715;
        for (const sign of [-1, 1]) {
          dial(face, brass, px, sign * .207, .038, .012, .009);
        }
        // Twin guarded toggles on the gate, paired latch buttons on the archive.
        for (const k of [-1, 1]) {
          box(face, black, px + k * .04, .088, .043, .07, .146, .024, .01);
          if (id === 'gate') {
            dial(face, bronze, px + k * .04, .07, .065, .027, .026);
            box(face, brass, px + k * .04, .097, .083, .023, .069, .022, .006);
          } else {
            box(face, ceramic, px + k * .04, .09, .063, .052, .102, .024, .008);
          }
        }
        for (let i = 0; i < 3; i++) {
          box(face, i ? steel : brass, px, -.044 - i * .054, .047, .133, .04, .028, .007);
        }
      }
    }

    const tokens = [];
    if (!main) {
      for (const side of [-1, 1]) {
        const px = side * .406;
        box(base, steel, px, 1.305, -.169, .62, .359, .172, .038);
        box(base, blue, px, 1.373, -.136, .748, .339, .247, .075);
        box(base, bronze, px, 1.373, -.037, .719, .325, .102, .049);
        box(base, brass, px, 1.373, -.008, .704, .308, .059, .029);
        box(base, black, px, 1.373, .013, .679, .284, .031, .015);
        for (const u of [-.291, .291]) {
          for (const v of [-.1, .1]) {
            dial(base, bronze, px + u, 1.373 + v, .03, .011, .008);
          }
        }
        if (id === 'gate') {
          box(base, bronze, px, 1.373, .034, .493, .024, .014);
          box(base, aqua, px, 1.373, .042, .399, .004, .004);
          for (const offset of [-.199, 0, .199]) {
            const u = px + offset;
            dial(base, steel, u, 1.373, .04, .066, .024);
            ring(base, bronze, u, 1.373, .051, .057, .006);
            dial(base, black, u, 1.373, .052, .042, .009);
            ring(base, steel, u, 1.373, .057, .033, .003);
          }
          tokens.push(moving(base, new THREE.Mesh(
            new THREE.CylinderGeometry(.062, .073, .043, 32).rotateX(Math.PI / 2), brass),
            px, 1.373, .077));
        } else {
          box(base, steel, px, 1.377, .048, .516, .142, .056, .024);
          box(base, black, px, 1.392, .071, .457, .074, .03, .01);
          box(base, brass, px, 1.307, .064, .533, .021, .092, .007);
          box(base, bronze, px, 1.441, .078, .404, .012, .016, .005);
          box(base, aqua, px, 1.441, .087, .256, .005, .003);
          tokens.push(moving(base, new THREE.Mesh(
            new RoundedBoxGeometry(.348, .043, .105, 2, .009), ceramic), px, 1.392, .103));
        }
      }
    }

    return (state, lanes, targetId) => {
      const active = id === targetId;
      const replay = ['trace', 'proof', 'contain', 'outcome', 'solved'].includes(state.scene);
      const data = replay && id !== 'main' ? lanes : null;
      display.paint(title, active, state, data);
      lamp.material = active ? gold : aqua;
      tokens.forEach((token, i) => {
        const lane = data?.[i];
        if (id === 'gate') {
          token.visible = Boolean(lane);
          const offset = lane?.slot === 'A' ? -.199 : lane?.slot === 'B' ? .199 : 0;
          token.position.x = x + (i ? .406 : -.406) + offset;
        } else {
          token.visible = lane?.receipt === 'A' || lane?.receipt === 'B';
        }
      });
    };
  }
  const stations = [
    consoleBody('main', '01 MAIN', 0, -.28),
    consoleBody('gate', '02 GATE', -4, -5.28),
    consoleBody('archive', '03 ARCHIVE', 4, -5.28),
  ];
  for (const [material, parts] of batches) {
    scene.add(new THREE.Mesh(mergeGeometries(parts), material));
    for (const geometry of parts) geometry.dispose();
  }
  batches.clear();
  function update(state, lanes, targetId) {
    for (const station of stations) station(state, lanes, targetId);
  }
  update({ scene: 'deck' }, [], 'main');
  return { update };
}
