import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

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
  texture.needsUpdate = true;
  return texture;
}

// Static shell. All measurements are in metres. The window is an actual opening.
export function createRoom(scene) {
  const shell = new THREE.Group();
  shell.name = 'Perch • observation gallery';
  const batches = new Map();
  const grain = brushedMetal();
  function finish(color, metalness, roughness, glow = 0) {
    const material = new THREE.MeshStandardMaterial({
      color, metalness, roughness, vertexColors: true,
      emissive: glow ? color : 0, emissiveIntensity: glow,
    });
    if (metalness > .35) {
      material.roughnessMap = material.bumpMap = grain;
      material.bumpScale = .018;
    }
    batches.set(material, []);
    return material;
  }
  const recess = finish(0x050a12, .32, .69);
  const graphite = finish(0x101927, .48, .6);
  const steel = finish(0x273749, .56, .49);
  const enamel = finish(0x0a2244, .39, .4);
  const brass = finish(0xe2a24b, .65, .31, .052);
  const bronze = finish(0x95532a, .62, .43);
  const inlay = finish(0xffa236, .57, .32, .78);
  const rim = finish(0xff8d2d, .25, .31, 1.95);
  const amber = finish(0xffa13b, .17, .32, 5.1);
  const ice = finish(0x7bdce6, .15, .35, 1.3);
  const up = new THREE.Vector3(0, 1, 0);
  const frame = new THREE.Matrix4();

  // Bake panel-edge occlusion into the vertices.
  function add(mat, geometry, x, y, z, rotation, shade) {
    const g = geometry.index ? geometry.toNonIndexed() : geometry;
    if (g !== geometry) geometry.dispose();
    const p = g.attributes.position;
    const colors = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      const c = shade ? shade(p.getX(i), p.getY(i), p.getZ(i)) : 1;
      colors.fill(c, 3 * i, 3 * i + 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    if (rotation) g.applyQuaternion(rotation);
    g.translate(x, y, z).applyMatrix4(frame);
    batches.get(mat).push(g);
  }

  function box(mat, x, y, z, w, h, d, shaded = false) {
    const fade = (a, b) => .42 + .58 * (1 - (2 * a / w) ** 4) * (1 - (2 * b / h) ** 4);
    const panel = new THREE.BoxGeometry(w, h, d, shaded ? 4 : 1, shaded ? 4 : 1);
    if (mat.roughnessMap) {
      const { uv, normal } = panel.attributes;
      for (let i = 0; i < uv.count; i++) {
        const u = normal.getX(i) ? d : w;
        const v = normal.getY(i) ? d : h;
        uv.setXY(i, x + uv.getX(i) * u, y + z + uv.getY(i) * v);
      }
    }
    add(mat, panel, x, y, z, null, shaded ? fade : null);
  }

  function rod(mat, a, b, r, sides = 10) {
    const start = new THREE.Vector3(...a);
    const delta = new THREE.Vector3(...b).sub(start);
    const mid = start.addScaledVector(delta, .5);
    const length = delta.length();
    const cylinder = new THREE.CylinderGeometry(r, r, length, sides);
    // Brushing follows the long axis, even on the fifteen-metre handrail.
    const uv = cylinder.attributes.uv;
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, uv.getY(i) * length, uv.getX(i) * Math.max(1, Math.round(r * Math.PI * 2)));
    }
    add(mat, cylinder, mid.x, mid.y, mid.z,
      new THREE.Quaternion().setFromUnitVectors(up, delta.normalize()));
  }

  function stud(x, y, z, radius = .025) {
    rod(recess, [x,y,z-.005], [x,y,z+.008], radius * 1.42, 8);
    rod(brass, [x,y,z+.006], [x,y,z+.017], radius, 6);
  }

  // Sweep a single moulding around the opening. Adjacent strips share the
  // same path samples, with smooth shoulders and hard edges at each chamfer.
  function rib(z, x, y, radius, depth, windowFrame = false) {
    const path = [[-x, 0, -1, 0]];
    const steps = 20;
    for (const side of [-1, 1]) {
      for (let i = 0; i <= steps; i++) {
        const a = (1 - side) * Math.PI / 4 + (1 - i / steps) * Math.PI / 2;
        path.push([side * x, y, Math.cos(a), Math.sin(a)]);
      }
    }
    path.push([x, 0, 1, 0]);
    const half = depth / 2;
    // The throat has a dark centre and two light guides. The face carries
    // a rolled gold lip, a second pinstripe and a recessed blue fascia.
    const profile = [
      [graphite, .004, half * .3], [bronze, -.01, half * .38],
      [inlay, -.013, half * .5], [brass, -.007, half * .6],
      [recess, -.007, half * .81], [bronze, -.021, half * .88],
      [brass, -.024, half - .003], [inlay, -.019, half + .009],
      [brass, -.009, half + .016], [bronze, .009, half + .015],
      [recess, .019, half + .002], [windowFrame ? rim : inlay, .044, half + .002],
      [brass, .055, half + .018], [steel, .069, half + .026],
      [enamel, .178, half + .026], [steel, .19, half + .019],
      [brass, .201, half + .032], [inlay, .218, half + .032],
      [bronze, .231, half + .019], [graphite, .26, half - .005],
      [graphite, .26, 0],
    ];
    for (const face of [-1, 1]) {
      let r = .004, d = 0;
      for (const [mat, nextR, nextD] of profile) {
        const positions = [], normals = [], uv = [], indices = [];
        const dr = nextR - r, dd = nextD - d;
        const width = Math.hypot(dr, dd);
        let distance = 0;
        for (const [cx, cy, nx, ny] of path) {
          const i = positions.length / 3;
          const px = cx + (radius + r) * nx, py = cy + (radius + r) * ny;
          if (i) {
            distance += Math.hypot(px - positions[i * 3 - 6], py - positions[i * 3 - 5]);
            if (face > 0) indices.push(i-2, i, i+1, i-2, i+1, i-1);
            else indices.push(i-2, i+1, i, i-2, i-1, i+1);
          }
          positions.push(px, py, face * d,
            px + dr * nx, py + dr * ny, face * nextD);
          const normal = [-nx * dd / width, -ny * dd / width, face * dr / width];
          normals.push(...normal, ...normal);
          uv.push(distance, 0, distance, width);
        }
        const strip = new THREE.BufferGeometry();
        strip.setIndex(indices);
        strip.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        strip.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
        strip.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
        add(mat, strip, 0, 0, z);
        r = nextR;
        d = nextD;
      }
    }
  }

  // Window throat and sill.
  function corners(x,y,z,r) {
    const shape = new THREE.Shape();
    const span = r+.25;
    shape.moveTo(r,0);
    shape.lineTo(span,0);
    shape.lineTo(span,span);
    shape.lineTo(0,span);
    shape.absarc(0,0,r,Math.PI/2,0,true);
    for (const side of [-1,1]) {
      const plate = new THREE.ExtrudeGeometry(shape,{depth:.16,bevelEnabled:false});
      add(graphite,plate,side*x,y,z-side*.08,
        new THREE.Quaternion().setFromAxisAngle(up,side===1 ? 0 : Math.PI));
    }
  }
  corners(6.82,5.02,-7.98,.99);
  rib(-7.84, 6.82, 5.02, .98, .46, true);
  box(recess, 0, 6.275, -7.98, 16.1, .095, .16);
  box(graphite,0,.142,-7.84,16,.284,.54);
  box(steel,0,.289,-7.84,15.68,.052,.59);
  box(brass,0,.303,-7.533,15.6,.022,.032);
  for (let i = -6; i <= 6; i++) {
    const x = i * 1.18;
    box(recess,x,.137,-7.56,1.156,.195,.05);
    box(steel,x,.138,-7.525,1.105,.158,.038,true);
    box(bronze,x,.14,-7.499,.314,.084,.025);
    box(amber,x,.14,-7.481,.264,.038,.013);
    for (const side of [-1,1]) stud(x+side*.48,.135,-7.503,.018);
  }

  // Structural vault and outer liner. The deep ribs are above exhibit height.
  box(recess,0,6.39,-2,16.26,.18,12.25);
  for (let i = 0; i < 6; i++) {
    const z = -7 + i*2;
    for (let j = -3; j <= 3; j++) {
      const x = j*2.18;
      box(graphite,x,6.297,z,2.153,.065,1.974);
      box(steel,x,6.249,z,2.04,.037,1.84);
      box(graphite,x,6.22,z,2.008,.034,1.806);
      if (Math.abs(j) === 2) {
        box(recess,x,6.18,z,.31,.061,1.8);
        box(brass,x,6.143,z,.178,.026,1.56);
        box(recess,x,6.12,z,.128,.023,1.49);
        box(rim,x,6.107,z,.05,.014,1.16);
      }
    }
  }
  for (const side of [-1,1]) {
    for (const x of [1.09,3.27,5.45]) {
      box(recess,x*side,6.19,-2,.143,.14,12);
      box(brass,x*side,6.11,-2,.032,.03,12);
      box(bronze,(x+.052)*side,6.115,-2,.016,.02,12);
    }
  }
  for (const z of [-3.74,1.82,3.68]) {
    rib(z,6.46,4.71,1.295,.31);
    for (const side of [-1,1]) {
      for (const y of [.44,1.05,2.94,3.42,4.24,4.71]) {
        stud(side*7.875,y,z+.181);
      }
      box(bronze,side*7.73,2.29,z,.073,1.16,.15);
      box(amber,side*7.685,2.29,z,.026,1.034,.066);
    }
  }

  // Mitred, ridged ribbons keep the lattice joints watertight. Only the two
  // visible facets are needed since the backs sit flush against the casing.
  function trace(mat, points, z, width, closed = false) {
    const count = points.length;
    const positions = [], uv = [];
    function perpendicular(i) {
      const a = points[(i + count) % count], b = points[(i + 1) % count];
      return new THREE.Vector2(a[1] - b[1], b[0] - a[0]).normalize();
    }
    const joints = points.map(([x, y], i) => {
      const before = perpendicular(!closed && !i ? 0 : i - 1);
      const after = perpendicular(!closed && i === count - 1 ? i - 1 : i);
      const offset = before.add(after).normalize();
      offset.multiplyScalar(width / Math.max(.4, offset.dot(after)));
      return [[x - offset.x, y - offset.y, 0], [x, y, .72 * width],
        [x + offset.x, y + offset.y, 0]];
    });
    for (let i = 0; i < (closed ? count : count - 1); i++) {
      const a = joints[i], b = joints[(i + 1) % count];
      for (let k = 0; k < 2; k++) {
        for (const v of [a[k], b[k], b[k+1], a[k], b[k+1], a[k+1]]) {
          positions.push(...v);
          uv.push(v[0], v[1]);
        }
      }
    }
    const strip = new THREE.BufferGeometry();
    strip.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    strip.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    strip.computeVertexNormals();
    add(mat, strip, 0, 0, z);
  }

  function star(mat, x, y, z, rx, ry, gauge) {
    const points = Array.from({ length: 16 }, (_, i) => {
      const t = i * Math.PI / 8;
      const scale = i % 2 ? .7654 : 1;
      return [x + rx * scale * Math.cos(t), y + ry * scale * Math.sin(t)];
    });
    trace(mat, points, z, gauge, true);
  }

  function crown(z) {
    const edge = [[0,5.78], [.23,5.841], [1.76,5.841], [1.84,5.895],
      [2.68,5.895], [1.69,6.204]];
    const outline = edge.concat(edge.slice(1).reverse().map(([x,y]) => [-x,y]));
    const plate = new THREE.Shape(outline.map(([x,y]) => new THREE.Vector2(x,y)));
    add(enamel, new THREE.ExtrudeGeometry(plate, {
      depth: .085, bevelSize: .015, bevelThickness: .014, bevelSegments: 2,
    }), 0, 0, z - .07);
    trace(inlay, outline, z + .03, .024, true);
    star(inlay, 0, 6.008, z + .035, .55, .177, .021);
    for (const side of [-1, 1]) {
      star(inlay, side * 1.32, 6.02, z + .035, .54, .151, .02);
      for (const sign of [-1, 1]) {
        const link = [[.49,.173], [.49,.084], [.66,0], [.83,.084], [.83,.173]];
        trace(brass, link.map(([x,y]) => [side*x,6.02+sign*y]), z+.034, .021);
      }
      trace(brass, [[side*1.88,5.9],[side*1.88,5.97],[side*2.21,6.04]], z+.034, .017);
      for (const x of [3.78,5.95]) {
        box(bronze,side*x,6.011,z,.71,.13,.14);
        box(recess,side*x,6.011,z+.071,.62,.094,.018);
        box(amber,side*x,6.011,z+.084,.498,.042,.021);
      }
      for (const y of [1.18, 2.62, 4.1]) {
        const x = side * 7.917;
        rod(bronze, [x,y,-7.59], [x,y,-7.555], .101, 20);
        rod(enamel, [x,y,-7.554], [x,y,-7.546], .082, 20);
        star(inlay, x, y, -7.545, .069, .069, .006);
      }
    }
  }
  crown(-7.51);

  // Keep the structural backing behind the two exhibits. Outside the opening
  // a short, sealed transfer tube gives the porthole genuine parallax.
  function transferTube(side) {
    const cy = 1.52;
    const center = -5.73 * side;
    const flange = new THREE.Shape();
    flange.moveTo(-1.6,-1.52);
    flange.lineTo(1.6,-1.52);
    flange.lineTo(1.6,1.6);
    flange.lineTo(-1.6,1.6);
    flange.closePath();
    // Let the face triangulator close the ring once. Sampling both ends of a
    // full arc leaves coincident vertices after conversion to Float32.
    const opening = new THREE.Path(Array.from({ length: 64 }, (_, i) => {
      const a = -i * Math.PI / 32;
      return new THREE.Vector2(1.335 * Math.cos(a), 1.335 * Math.sin(a));
    }));
    flange.holes.push(opening);
    add(graphite,new THREE.ShapeGeometry(flange,32),center,cy,.012);
    box(recess,center,cy,-1.08,3.56,3.26,.12);
    rod(graphite,[center,cy,-1.06],[center,cy,-.995],1.3,64);
    box(recess,center,cy,-.976,.052,2.48,.05);
    for (const sign of [-1,1]) {
      box(bronze,center+sign*.08,cy,-.935,.084,2.22,.05);
      box(rim,center+sign*.08,cy,-.904,.023,1.33,.018);
      const path = [[.23, .92],[.23, .6],[.56, .27],[.56,-.27],[.23,-.6],[.23,-.92]];
      trace(bronze, path.map(([x,y]) => [center + sign*x, cy+y]), -.994, .025);
      for (const depth of [-.69,-.43,-.21]) {
        box(bronze,center+sign*1.315,cy,depth,.077,.57,.095);
        box(amber,center+sign*1.271,cy,depth,.019,.409,.044);
      }
    }
    const tunnel = new THREE.CylinderGeometry(1.345,1.345,1.11,48,1,true);
    tunnel.scale(-1,1,1);
    // Invert the winding and the normals to shade the inside of the cylinder.
    const normal = tunnel.attributes.normal;
    for (let i=0; i<normal.count; i++) normal.setXYZ(i,-normal.getX(i),-normal.getY(i),-normal.getZ(i));
    add(graphite,tunnel,center,cy,-.47,new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),Math.PI/2));
    for (const [z,r,t,m] of [
      [-.91,1.272,.078,steel],[-.83,1.244,.018,rim],
      [-.61,1.307,.053,bronze],[-.36,1.31,.05,brass],[-.13,1.33,.022,inlay],
      [.02,1.45,.159,graphite],[.094,1.57,.017,inlay],[.126,1.475,.057,brass],
      [.155,1.38,.063,enamel],[.199,1.354,.021,rim],[.12,1.312,.047,bronze],
      [.083,1.288,.016,amber],
    ]) add(m,new THREE.TorusGeometry(r,t,8,64),center,cy,z);
    for (let i=0;i<24;i++) {
      const t=i*Math.PI/12;
      stud(center+1.459*Math.cos(t),cy+1.459*Math.sin(t),.182,.032);
    }
  }

  for (const side of [-1,1]) {
    // Local +Z faces the gallery. Reverse bay order on the port wall.
    frame.makeRotationY(-side*Math.PI/2).setPosition(side*8,0,0);
    box(recess,-7.6*side,3.15,-.12,.8,6.3,.24);
    box(recess,-.13*side,3.15,-.12,8.26,6.3,.24);
    box(recess,-5.73*side,4.635,-.12,2.96,3.33,.24);
    box(recess,-5.73*side,.052,-.12,2.96,.104,.24);
    transferTube(side);
    for (let i=0;i<5;i++) {
      const x = (-3.38 + i*1.635)*side;
      for (const [y,h] of [[.36,.68],[1.954,2.46],[3.69,.938],[5.22,2.06]]) {
        box(y===1.954 ? enamel : graphite,x,y,.032,1.607,h,.06,true);
        for (const sign of [-1,1]) stud(x+sign*.733,y+h*.5-.077,.062,.018);
      }
      for (let slot=0;slot<7;slot++) {
        box(recess,x,3.435+slot*.085,.071,1.258,.047,.025);
      }
      box(brass,x,.68,.081,1.58,.022,.043);
      for (const sign of [-1,1]) {
        const edge = [[.65,2.99],[.65,2.36],[.51,2.22],[.51,1.69],[.65,1.55],[.65,.84]];
        trace(bronze,edge.map(([u,v]) => [x+sign*u,v]),.063,.014);
      }
      box(recess,x,.319,.082,.8,.14,.04);
      box(amber,x,.319,.114,.615,.049,.032);
    }
    for (const y of [3.18,4.22,4.37,5.65]) {
      box(graphite,-2*side,y,.083,12,.128,.177);
      box(y===4.37 ? inlay : brass,-2*side,y,.18,12,.031,.029);
    }
    for (let i=0;i<8;i++) {
      const x = (-7.25+i*1.5)*side;
      box(enamel,x,4.98,.093,1.454,1.02,.144,true);
      box(bronze,x,4.55,.18,1.36,.071,.064);
      box(inlay,x,4.545,.222,.64,.019,.027);
      star(brass, x, 5.03, .166, .37, .347, .013);
      for (const sign of [-1,1]) {
        const braid = [[.716,.17],[.58,.17],[.41,0],[.58,-.17],[.716,-.17]];
        trace(bronze, braid.map(([u,v]) => [x+sign*u,5.03+v]), .166,.016);
      }
    }
  }
  frame.identity();

  // The hangar threshold stays open across the entire nine metre span.
  box(graphite,0,5.914,4,16,.828,.33);
  for (const s of [-1,1]) {
    box(recess,s*6.25,2.75,4,3.5,5.5,.33);
    for (let i=0; i<3; i++) {
      const x = s*(5.25 + i*1.07);
      box(steel,x,2.742,3.796,1.049,5.457,.089,true);
      box(enamel,x,2.82,3.721,.916,4.76,.086,true);
      box(brass,x,.467,3.659,.896,.043,.039);
      for (let j=0; j<9; j++) box(recess,x,4.21+j*.089,3.661,.747,.049,.053);
      box(recess,x,2.8,3.656,.14,1.56,.048);
      box(amber,x,2.8,3.62,.054,1.308,.038);
    }
  }
  corners(3.94,4.94,4,.57);
  rib(4,3.94,4.94,.584,.49);
  for (let i=-4; i<=4; i++) {
    box(recess,i*.87,5.995,3.8,.837,.24,.109);
    box(i===0 ? amber : ice,i*.87,5.995,3.73,.61,.033,.042);
  }

  // Thin rails leave the horizon visible from standing eye height.
  for (const [height,radius,mat] of [[.99,.038,brass],[.923,.016,bronze],[.48,.017,steel]]) {
    rod(mat,[-7.78,height,-7.35],[7.78,height,-7.35],radius,24);
  }
  for (let i=-5;i<=5;i++) {
    const x = i*1.516;
    rod(graphite,[x,0,-7.35],[x,.982,-7.35],.035);
    for (const [y,h,r,mat] of [[0,.035,.116,recess],[.035,.11,.073,steel],[.145,.026,.075,brass],[.86,.11,.047,bronze]]) {
      rod(mat,[x,y,-7.35],[x,y+h,-7.35],r,12);
    }
    rod(bronze,[x-.058,.99,-7.35],[x+.058,.99,-7.35],.048,18);
    for (const s of [-1,1]) {
      rod(brass,[x+s*.046,.99,-7.35],[x+s*.067,.99,-7.35],.052,20);
    }
  }

  for (const [material,parts] of batches) {
    const geometry = mergeGeometries(parts);
    const mesh = new THREE.Mesh(geometry,material);
    mesh.name = 'Gallery • ' + material.color.getHexString();
    shell.add(mesh);
    for (const part of parts) part.dispose();
  }
  scene.add(shell);
  return shell;
}
