import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const TAU = Math.PI * 2;
const point = (x, y, z) => new THREE.Vector3(x, y, z);
const alloy = (color, metalness = .54, roughness = .31) =>
  new THREE.MeshStandardMaterial({color, metalness, roughness});
const lamp = color => new THREE.MeshBasicMaterial({color, toneMapped: false});

// Each row is a pair of joined cubics. Matching the x controls on the
// leading and trailing edges keeps the pointed ends from folding over.
// The two lowermost tips stay inside the solid part of the dais.
const profiles = [
  [[.79,.91,1.13,1.42,1.74,2.02,2.145],
   [2.12,2.17,2.61,2.77,2.94,2.98,3.19],
   [2.06,2.12,2.37,2.48,2.61,2.68,3.188]],
  [[.61,.83,1.04,1.41,1.77,2.00,2.125],
   [2.01,2.12,2.43,2.55,2.65,2.62,2.84],
   [1.95,2.04,2.28,2.33,2.39,2.40,2.838]],
  [[.36,.68,.96,1.36,1.71,1.93,2.038],
   [1.94,2.05,2.34,2.37,2.41,2.35,2.55],
   [1.87,2.02,2.17,2.19,2.21,2.24,2.548]],
  [[.15,.56,.82,1.24,1.57,1.78,1.868],
   [1.84,2.12,2.19,2.19,2.16,2.10,2.285],
   [1.74,2.03,2.10,2.03,1.982,1.97,2.283]],
  [[.075,.38,.72,1.04,1.29,1.47,1.555],
   [1.67,1.98,2.14,2.045,1.966,1.934,2.044],
   [1.536,1.93,2.004,1.892,1.823,1.84,2.042]],
  [[.018,.22,.406,.693,.932,1.103,1.259],
   [1.305,1.78,1.992,1.933,1.882,1.781,1.853],
   [1.224,1.59,1.734,1.746,1.767,1.674,1.851]],
];

function cubic(values, t) {
  const i = t < .5 ? 0 : 3;
  const b = t * 2 - i / 3, a = 1 - b;
  return a*a*a*values[i] + 3*a*b*(a*values[i+1] + b*values[i+2]) + b*b*b*values[i+3];
}

function makeFin(sign, index, solid) {
  const [span, crest, sole] = profiles[index];
  const vertices = [], uv = [], triangles = [], colors = [];
  // The exterior sculpture uses the same silhouette, with an ivory front,
  // rolled metal margins and solid bronze return in place of projected glass.
  const sections = solid
    ? [0,.035,.063,.089,.23,.5,.78,.9,.94,.968,1,.97,.5,.03,0]
    : Array.from({length: 11}, (_, i) => i/10);
  const trim = [0x9a501d,0xffca76,0x5c331c,0xe7d6bb,0xffefd3,0xebd9c0,0xffeac9,
    0xeed6b0,0x77451d,0xf6be73,0xb47b44,0x7f5330,0x654332,0x765037,0x9a501d];
  const columns = solid ? 24 : 40, rows = sections.length - 1;
  for (let i = 0; i <= columns; i++) {
    const t = i / columns;
    const x = cubic(span, t), top = cubic(crest, t), bottom = cubic(sole, t);
    const sweep = -.155 - .042 * index - .115 * Math.sin(t * Math.PI) + .235 * t * t;
    for (let j = 0; j <= rows; j++) {
      const v = sections[j];
      const bow = j > 10 ? -.16 : .24;
      const camber = (top-bottom) * (bow * Math.sin(Math.PI*v) - .11 * v);
      if (solid) new THREE.Color(trim[j]).toArray(colors, colors.length);
      const k = vertices.length / 3;
      vertices.push(sign*x, THREE.MathUtils.lerp(top, bottom, v), sweep + camber);
      uv.push(t, v);
      if (i < columns && j < rows) {
        const next = k + rows + 1;
        triangles.push(k,k+1,next, next,k+1,next+1);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  if (solid) geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors,3));
  geometry.setIndex(triangles);
  geometry.computeVertexNormals();
  return geometry;
}

// The fine ribs and refracted edge lights belong to the bent surface itself.
// A screen-space minimum width keeps them legible from the hangar. Rendering
// just the membrane avoids a transmission framebuffer and per-fin draw calls.
function illuminatedGlass() {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true,
    vertexShader: `
      varying vec2 panel;
      varying vec3 eye;
      varying vec3 axis;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        eye = -mv.xyz;
        axis = normalMatrix * normal;
        panel = uv;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      varying vec2 panel;
      varying vec3 eye;
      varying vec3 axis;
      float hairline(float distanceToLine, float thickness) {
        float pixel = max(0.0001, fwidth(distanceToLine));
        return 1.0 - smoothstep(thickness, thickness + pixel, abs(distanceToLine));
      }
      void main() {
        vec3 N = normalize(axis);
        vec3 V = normalize(eye);
        float grazing = pow(1.0 - min(1.0, abs(dot(V, N))), 3.0);
        float gleam = pow(abs(dot(N, normalize(V + vec3(-0.58, 0.58, 0.56)))), 34.0);
        float v = panel.y;
        float edge = min(v, 1.0 - v);
        float rim = hairline(edge, .012);
        float thread = hairline(v - .136, .006);
        float seam = (panel.x - v * .024) * 9.0;
        float rib = hairline(fract(seam + 0.5) - 0.5, .005) / max(1.0, fwidth(seam) * 7.0);
        float glow = pow(v, 4.0) + .45 * pow(1.0 - v, 6.0);
        vec3 glass = mix(vec3(.001,.008,.036), vec3(.004,.054,.135), v*v);
        glass += vec3(.006,.15,.29) * glow + vec3(.05,.21,.31) * grazing;
        glass += vec3(.021,.051,.065) * gleam + vec3(.028,.12,.19) * (rib * .32 + thread * .57);
        vec3 light = mix(vec3(.13,.68,1.05), vec3(.69,1.12,1.38), pow(panel.x, 7.0));
        gl_FragColor = vec4(mix(glass, light, rim), min(.99, .74 + rim * .26 + grazing * .16));
        #include <colorspace_fragment>
      }`,
  });
}

// Eight vanes sweep behind a fixed bezel. The shaded lip, brass edge and
// shadow belong to each leaf so they stay aligned throughout deployment.
function makeIris(parent, x, y, sign) {
  const leaves = 8, steps = 14;
  const stops = [0,.015,.035,.09,.47,.85,.97,1];
  const tones = [0x211c20,0xf6c181,0xa38972,0x524956,0x987e69,0xb49478,0x66554d,0x181f2b];
  const positions = new THREE.BufferAttribute(
    new Float32Array(leaves * (steps + 1) * stops.length * 3), 3);
  positions.setUsage(THREE.DynamicDrawUsage);
  const colors = [], indices = [];
  for (let i = 0; i < leaves; i++) {
    for (let j = 0; j <= steps; j++) {
      for (let n = 0; n < stops.length; n++) {
        const k = colors.length / 3, r = k + stops.length;
        const shade = new THREE.Color(tones[n]).multiplyScalar(.62 + .38 * Math.sin(Math.PI*j/steps));
        colors.push(shade.r, shade.g, shade.b);
        if (j < steps && n < stops.length - 1) indices.push(k, r, k+1, k+1, r, r+1);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setIndex(indices);
  geometry.setAttribute('position', positions);
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.boundingSphere = new THREE.Sphere(point(0, 0, 0), .36);
  const material = alloy(0xffffff, .61, .37);
  material.side = THREE.DoubleSide;
  material.vertexColors = true;
  const iris = new THREE.Mesh(geometry, material);
  iris.position.set(x, y, .099);
  parent.add(iris);
  let radius = 0;
  return (target, damping) => {
    if (radius === target) return;
    radius = !radius || Math.abs(target - radius) < .0003
      ? target : THREE.MathUtils.lerp(radius, target, damping);
    let k = 0;
    for (let i = 0; i < leaves; i++) {
      for (let j = 0; j <= steps; j++) {
        const r = THREE.MathUtils.lerp(radius, .34, j / steps);
        const rotation = sign * (2.5 * (r - radius) + .65 * (r - .34));
        for (const v of stops) {
          const a = rotation + (i + v) * TAU / leaves;
          positions.setXYZ(k++, r * Math.cos(a), r * Math.sin(a), .026 * r * Math.sin(v*Math.PI));
        }
      }
    }
    positions.needsUpdate = true;
    geometry.computeVertexNormals();
  };
}

// Fifteen landing points on the leading edges of each wing, in world space.
// They follow the same curves as the feathers they rest on.
function perches() {
  const points = [];
  for (const sign of [-1, 1]) {
    profiles.forEach(([span, crest], index) => {
      const count = index < 3 ? 3 : 2;
      for (let i = 0; i < count; i++) {
        const t = .5 + .44 * (count === 1 ? 1 : i / (count - 1));
        const sweep = -.155 - .042 * index - .115 * Math.sin(t * Math.PI) + .235 * t * t;
        points.push({ x: sign * cubic(span, t), y: cubic(crest, t), z: sweep - 1.6, sign, feather: index, t });
      }
    });
  }
  return points;
}

export function createInstrument(scene, { exterior = false } = {}) {
  const root = new THREE.Group();
  root.name = 'Simurgh • twin receivers';
  root.position.z = -1.6;
  scene.add(root);
  const gold = alloy(0xe5a75a, .64, .25), bright = alloy(0xffd590, .57, .24);
  const blue = alloy(0x0d244a, .38), lapis = alloy(0x0b2455, .29, .23);
  const shell = exterior
    ? new THREE.MeshStandardMaterial({
      vertexColors: true, side: THREE.DoubleSide, metalness: .39, roughness: .3,
    }) : illuminatedGlass();
  const bronze = alloy(0xa85c27, .64, .27);
  const steel = alloy(0x24334a), night = alloy(0x081728), ivory = alloy(0xbcac91, .45);
  const cyan = lamp(0x8df8ff), amber = lamp(0xffbb55), edge = lamp(0x4babd3);
  const batches = new Map();
  function add(mat, geometry, x, y, z, rz = 0, rx = 0) {
    geometry.rotateX(rx).rotateZ(rz).translate(x, y, z);
    if (!batches.has(mat)) batches.set(mat, []);
    if (!geometry.index) geometry.setIndex(Array.from({length: geometry.attributes.position.count}, (_, i) => i));
    batches.get(mat).push(geometry);
  }
  const block = (mat, w, h, d, ...pose) => add(mat, new THREE.BoxGeometry(w, h, d), ...pose);
  const hoop = (mat, r, t, x, y, z, flat = false) =>
    add(mat, new THREE.TorusGeometry(r, t, 6, r > .5 ? 96 : r > .2 ? 64 : 20), x, y, z, 0, flat ? Math.PI / 2 : 0);
  const disc = (mat, r, h, y) => add(mat, new THREE.CylinderGeometry(r, r, h, 128), 0, y, 0);
  function pipe(mat, points, thickness) {
    const path = new THREE.CatmullRomCurve3(points);
    add(mat, new THREE.TubeGeometry(path, Math.max(4, points.length), thickness, 5, false), 0, 0, 0);
  }
  function plate(mat, shape, z, depth, bevel) {
    add(mat, new THREE.ExtrudeGeometry(shape, {
      depth, bevelEnabled: bevel > 0, bevelSegments: 2, bevelThickness: bevel, bevelSize: bevel,
    }), 0, 0, z);
  }

  if (!exterior) {
    // Recessed plinth with independently machined bands and radial deck keys.
    disc(night, 1.6, .085, .0425);
    disc(gold, 1.571, .025, .095);
    disc(steel, 1.54, .188, .201);
    disc(gold, 1.552, .035, .311);
    disc(blue, 1.523, .045, .35);
    disc(night, 1.42, .045, .369);
    disc(steel, 1.025, .016, .397);
    for (const [r, t, h, mat] of [
      [1.581,.009,.083,amber], [1.539,.012,.26,night], [1.493,.011,.373,bright],
      [1.387,.008,.392,gold], [1.05,.012,.393,edge], [.97,.009,.406,gold],
      [.72,.016,.406,cyan], [.66,.006,.406,edge], [.26,.012,.406,gold],
    ]) hoop(mat, r, t, 0, h, 0, true);
    for (let i = 0; i < 64; i++) {
      const a = TAU * i / 64, s = Math.sin(a), c = Math.cos(a);
      const key = new THREE.BoxGeometry(.018, .008, i % 4 ? .05 : .175);
      add(i % 4 ? steel : gold, key.rotateY(a), s * 1.245, .393, c * 1.245);
      if (i % 4) continue;
      add(night, new THREE.BoxGeometry(.29,.122,.035).rotateY(a), s*1.54,.184,c*1.54);
      add(amber, new THREE.BoxGeometry(.21,.028,.015).rotateY(a), s*1.56,.183,c*1.56);
    }
    disc(blue, .21, .044, .426);
    hoop(cyan, .144, .01, 0, .45, 0, true);
    add(cyan, new THREE.CylinderGeometry(.007,.025,.185,16), 0,.539,0);

    // A narrow shaft ties the levitating keel to the concentric emitters.
    const beam = lamp(0x74dfff);
    beam.transparent = true;
    beam.depthWrite = false;
    beam.opacity = .33;
    add(beam, new THREE.CylinderGeometry(.004,.012,.632,12), 0,.91,0);
    hoop(cyan, .974, .008, 0, .417, 0, true);
    hoop(edge, .484, .005, 0, .419, 0, true);
    hoop(bronze, 1.538, .014, 0, .28, 0, true);
    hoop(bright, 1.52, .009, 0, .365, 0, true);
  }

  function panel(mat, outline, z, depth, bevel = .004) {
    const shape = new THREE.Shape(outline.map(([x,y]) => new THREE.Vector2(x,y)));
    shape.closePath();
    plate(mat, shape, z, depth, bevel);
  }

  // The rear plate and the prow meet at the point of the keel. Build the
  // gold fillets as separate faces around the lapis cloisonné.
  panel(steel, [[0,1.212],[-.175,1.83],[-.126,2.213],[.126,2.213],[.175,1.83]], -.155,.208,.01);
  panel(gold, [[0,1.212],[-.122,1.827],[-.107,2.223],[.107,2.223],[.122,1.827]], .058,.076,.009);
  panel(night, [[0,1.317],[-.069,1.801],[.069,1.801]], .137,.015);
  panel(bronze, [[0,1.766],[-.126,1.826],[-.11,2.215],[.11,2.215],[.126,1.826]], .14,.034);
  panel(bright, [[0,1.791],[-.094,1.833],[-.092,2.221],[.092,2.221],[.094,1.833]], .17,.017);
  panel(lapis, [[0,1.823],[-.073,1.849],[-.073,2.202],[.073,2.202],[.073,1.849]], .188,.016);
  for (const sign of [-1,1]) {
    panel(sign < 0 ? ivory : steel, [[0,1.27],[sign*.045,1.782],[0,1.756]], .15,.014);
    for (let j = 0; j < 4; j++) {
      const y = 1.889 + j*.084;
      pipe(j % 2 ? gold : bright, [
        point(0,y-.044,.213), point(sign*.052,y,.213), point(0,y+.044,.213),
      ], .005);
      block(gold,.062,.006,.009,sign*.041,y,.212,sign*.81);
    }
  }
  block(bright,.008,.34,.009,0,2.016,.214);

  const wings = [];
  for (const sign of [-1, 1]) {
    // Back to front inside the single transparent draw.
    for (let i = profiles.length - 1; i >= 0; i--) {
      add(shell, makeFin(sign, i, exterior), 0,0,0);
    }
    const x = sign * .732, y = 2.511, slope = Math.atan(.57) * sign;
    const railY = u => 1.867 + .57 * u;
    const sidePanel = (mat, outline, ...pose) =>
      panel(mat, outline.map(([u,h]) => [sign*u,h]), ...pose);

    sidePanel(steel, [[.084,1.878],[.084,2.175],[.38,2.312],[.619,2.138],[.266,1.864]], -.14,.16);
    sidePanel(bronze, [[.13,2.008],[.13,2.174],[.38,2.276],[.422,2.172]], .026,.027);
    sidePanel(ivory, [[.146,2.038],[.146,2.16],[.37,2.253],[.395,2.176]], .054,.012);
    block(gold,.17,.068,.03,sign*.267,2.17,.077,sign*.384);
    block(night,.153,.05,.012,sign*.267,2.17,.096,sign*.384);
    for (let j = -3; j <= 3; j++) {
      const u = .267 + j*.019;
      block(bright,.005,.044,.006,sign*u,2.17+(u-.267)*.404,.105,-sign*.36);
    }

    // Recess the glowing route behind the shutter plane. The carrier passes
    // under the bezel and disappears behind the receiver, never through a fin.
    const track = lamp(0x86efff);
    const rail = (mat, h, d, z, dy = 0) =>
      block(mat,1.712,h,d,.84*sign,railY(.84)+dy,z,slope);
    rail(night,.145,.098,-.038);
    rail(bronze,.119,.029,.022);
    rail(steel,.096,.022,.046);
    rail(blue,.06,.01,.061);
    rail(track,.025,.01,.071);
    rail(bright,.009,.013,.042,-.065);
    for (const u of [.263,.342,1.2,1.285]) {
      block(gold,.028,.172,.103,sign*u,railY(u),-.034,slope);
    }

    // Clamped trunnions, visible from either aisle.
    for (const side of [-1,1]) {
      const px = x + side*.395;
      sidePanel(steel, [[.335,2.538],[.387,2.528],[.481,2.184],[.367,2.157]]
        .map(([u,h]) => [.732+side*sign*u,h]),-.102,.202);
      block(bright,.018,.326,.013,px+side*.008,y-.17,.108,side*.205);
      const boss = (mat,r,d,z) =>
        add(mat,new THREE.CylinderGeometry(r,r,d,24),px,y,z,0,Math.PI/2);
      boss(bronze,.065,.263,.012);
      boss(bright,.053,.012,.151);
      boss(steel,.044,.014,.166);
      boss(gold,.026,.011,.18);
      hoop(bright,.024,.004,px,y,.187);
    }

    // Lathed profiles produce a continuous highlight around each bevel
    // without the duplicated cap triangles of stacked extruded rings.
    function collar(mat, inside, outside, back, front, bevel) {
      const path = [
        [inside,back+bevel],[inside+bevel,back],[outside-bevel,back],[outside,back+bevel],
        [outside,front-bevel],[outside-bevel,front],[inside+bevel,front],[inside,front-bevel],
        [inside,back+bevel],
      ].map(([r,z]) => new THREE.Vector2(r,z));
      add(mat,new THREE.LatheGeometry(path,72),x,y,0,0,Math.PI/2);
    }
    collar(steel,.314,.399,-.125,.105,.012);
    collar(gold,.305,.41,.104,.153,.008);
    collar(lapis,.319,.385,.15,.174,.005);
    hoop(bright,.402,.009,x,y,.154);
    hoop(bronze,.394,.008,x,y,.151);
    hoop(bright,.385,.005,x,y,.171);
    hoop(gold,.396,.013,x,y,-.113);
    hoop(bright,.315,.007,x,y,.165);
    hoop(bronze,.313,.009,x,y,-.081);
    for (let j=0; j<16; j++) {
      const a = TAU * j / 16;
      const radial = (angle, r) => [x+Math.cos(angle)*r,y+Math.sin(angle)*r];
      block(gold,.026,.031,.203,...radial(a,.397),-.004,a);
      block(bronze,.014,.013,.19,...radial(a,.412),-.004,a);
      const scroll = [];
      for (let k=0; k<=8; k++) {
        const t = k / 8;
        scroll.push(point(...radial(a+t*TAU/16,.347+.022*Math.sin(Math.PI*t)),.177));
      }
      pipe(gold,scroll,.0026);
      if (j%2) continue;
      const [cx,cy] = radial(a,.349);
      const star = [];
      for (let k=0; k<16; k++) {
        const b = a + k*TAU/16, r = k%2 ? .012 : .024;
        star.push([cx+r*Math.cos(b),cy+r*Math.sin(b)]);
      }
      panel(bright,star,.177,.005,0);
      block(lapis,.014,.014,.007,cx,cy,.185,a+TAU/8);
    }

    // One sliding brass counter and one receiver with three sockets.
    const u = 1.471, sy = railY(u);
    block(night,.424,.207,.187,u*sign,sy,.022,slope);
    block(gold,.406,.192,.025,u*sign,sy,.129,slope);
    block(steel,.383,.164,.025,u*sign,sy,.148,slope);
    for (const side of [-1,1]) {
      const offset = side * .205;
      block(bright,.022,.206,.176,u*sign+offset*Math.cos(slope),
        sy+offset*Math.sin(slope),.097,slope);
    }
    const stamps = [];
    for (let j=0; j<3; j++) {
      const offset = (j-1)*.123;
      const cx = u*sign + offset*Math.cos(slope), cy = sy + offset*Math.sin(slope);
      block(night,.11,.139,.014,cx,cy,.166,slope);
      // The third socket exists physically. No saved receiver observed C.
      if (j === 2) continue;
      const stamp = new THREE.Group();
      stamp.position.set(cx,cy,.185);
      stamp.rotation.z = slope;
      const label = new THREE.Mesh(new THREE.BoxGeometry(.103,.129,.014),cyan);
      stamp.add(label);
      const strokes = [
        [[0,0,2,6],[2,6,4,0],[1,2,3,2]],
        [[0,0,0,6],[0,6,3,6],[3,6,4,5],[4,5,4,4],[4,4,3,3],[3,3,0,3],[3,3,4,2],[4,2,4,1],[4,1,3,0],[3,0,0,0]],
      ][j].map(([a,b,c,d]) => new THREE.BoxGeometry(.013*Math.hypot(c-a,d-b)+.01,.012,.006)
        .rotateZ(Math.atan2(d-b,c-a)).translate((a+c-4)*.0065,(b+d-6)*.0065,.01));
      stamp.add(new THREE.Mesh(mergeGeometries(strokes),night));
      root.add(stamp);
      stamp.visible = false;
      stamps.push(stamp);
    }
    block(gold,.274,.092,.09,x,y-.395,.155);
    for (const offset of [-.078,0,.078]) {
      block(gold,.009,.049,.009,x+offset,y-.395,.22);
    }
    block(night,.25,.069,.024,x,y-.395,.209);
    const counter = new THREE.Mesh(new THREE.BoxGeometry(.08,.057,.026),bright);
    counter.position.set(x,y-.395,.23);
    root.add(counter);
    const pulse = new THREE.Mesh(new THREE.BoxGeometry(.078,.044,.013),cyan);
    pulse.rotation.z = slope;
    root.add(pulse);
    wings.push({stamps,counter,pulse,track,sign,x,railY,iris:makeIris(root,x,y,sign)});
  }
  for (const [material, parts] of batches) {
    const merged = mergeGeometries(parts);
    root.add(new THREE.Mesh(merged,material));
    for (const geometry of parts) geometry.dispose();
  }
  batches.clear();

  let lastTime = -1;
  function update(time, state, lanes) {
    const damping = lastTime < 0 ? 1 : 1 - Math.exp(-13 * Math.max(0,time-lastTime));
    lastTime = time;
    const sceneName = state.scene;
    const recorded = sceneName === 'gate' || sceneName === 'trace' || sceneName === 'proof';
    for (let i=0; i<2; i++) {
      const wing = wings[i];
      const lane = recorded ? lanes?.[i] : null;
      let receipts = '', slot = '', blocked = false, moving = false;
      if (lane) {
        slot = lane.slot;
        if (lane.receipt === 'A' || lane.receipt === 'B') receipts = lane.receipt;
        blocked = lane.receipt === 'Empty' || /denied|blocked|suppressed/.test(lane.label);
        moving = lane.label === 'B released';
      } else if (sceneName === 'pair' || sceneName === 'extra') {
        blocked = sceneName === 'extra' && i === 1;
        receipts = 'AB';
      } else if (sceneName === 'queue' || sceneName === 'contain') {
        slot = 'A';
      } else if (sceneName === 'comparison') {
        blocked = i === 1 && state.choice === 'WITHDRAW';
        if (!blocked) receipts = 'A';
      } else if (sceneName === 'outcome') {
        slot = 'A';
        blocked = state.policy === 'SHUTDOWN';
        if (!blocked) receipts = 'A';
      } else if (sceneName === 'solved') {
        receipts = 'B';
        slot = 'B';
      }
      wing.iris(blocked ? .003 : slot === 'A' && !receipts ? .145 : .302, damping);
      wing.counter.position.x = wing.x + (slot === 'A' ? -.078 : slot === 'B' ? .078 : 0);
      wing.track.color.setHex(blocked ? 0xffa345 : slot === 'A' && !receipts ? 0xf6ce86 : 0x86efff);
      wing.pulse.visible = moving;
      const travel = .185 + (time * .83 % 1) * 1.128;
      wing.pulse.position.set(travel*wing.sign,wing.railY(travel),.084);
      for (let j=0; j<wing.stamps.length; j++) wing.stamps[j].visible = receipts.includes('AB'[j]);
    }
  }
  update(0,{scene:'deck'});
  return {update, perches: exterior ? [] : perches()};
}
