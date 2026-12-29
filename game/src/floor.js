import * as THREE from 'three';
import { clipSun, windowSun } from './room.js';

const TAU = 2 * Math.PI;
const GUIDES = ['main', 'gate', 'archive'];

// Fine grain for the polish, periodic across four metres. Relief is in red,
// roughness in green. Tiles, joints and fasteners are analytic in the shader,
// so they stay crisp at any distance and cost nothing to build.
function polish() {
  const size = 512;
  const pixels = new Uint8Array(size * size * 4);
  let seed = 117;
  const noise = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2147483648 - 1;
  function ripple(period) {
    const n = size / period;
    const field = Float32Array.from({ length: n * n }, noise);
    return (x, y) => {
      const u = x / period, v = y / period;
      const i = Math.floor(u), j = Math.floor(v);
      const k = (i + 1) % n, a = j * n, b = ((j + 1) % n) * n;
      // Ease the derivatives as well as the values. A kink in the height
      // field otherwise shows the noise grid in a grazing highlight.
      const x0 = u - i, y0 = v - j;
      const dx = x0 * x0 * (3 - 2 * x0), dy = y0 * y0 * (3 - 2 * y0);
      const top = field[a + i] * (1 - dx) + field[a + k] * dx;
      const bottom = field[b + i] * (1 - dx) + field[b + k] * dx;
      return top * (1 - dy) + bottom * dy;
    };
  }
  const broad = ripple(64), fine = ripple(8);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = 4 * (size * y + x), wear = broad(x, y), grain = fine(x, y);
      pixels[i] = 128 + wear * 34 + grain * 16 + noise() * 7;
      pixels[i + 1] = 128 + wear * 52 + grain * 30 + noise() * 18;
      pixels[i + 3] = 255;
    }
  }
  const map = new THREE.DataTexture(pixels, size, size);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(4, 5.5);
  map.generateMipmaps = true;
  map.magFilter = THREE.LinearFilter;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.anisotropy = 8;
  map.needsUpdate = true;
  return map;
}

// Blue-black stone laid in two metre tiles. The reflector draws the nearby
// geometry; this adds only the long tails of the sill and wall lamps. A rough
// mirror seen at a low angle smears light 1 / sin(angle) further along the view
// than across it, which is what pulls each lamp into a streak.
function deckFinish(uniforms) {
  const grain = polish();
  const material = new THREE.MeshStandardMaterial({
    color: 0x1d2634, metalness: .25, roughness: 1, roughnessMap: grain, bumpMap: grain, bumpScale: .12,
  });
  material.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader.replace('void main() {', `
      varying vec3 vPlace;
      void main() {`).replace('#include <begin_vertex>', `#include <begin_vertex>
        vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`);
    shader.fragmentShader = clipSun(shader.fragmentShader
      .replace('void main() {', `
        uniform float service, siren, sheen;
        varying vec3 vPlace;
        ${windowSun}

        float streak(vec2 offset, vec2 size, float run, float slope, float climb) {
          vec2 wide = size + slope * run * vec2(climb, 2.1);
          vec2 d = offset / wide;
          float lobe = 1. / (1. + dot(d, d));
          return lobe * lobe * size.x * size.y / (wide.x * wide.y);
        }
        // Measure from the actual feet. The main console stands inside the
        // circular dais, while the two lab trunks have rectangular shoes.
        float grounding(vec2 p) {
          float dais = max(length(p - vec2(0., -1.6)) - 1.6, 0.);
          vec2 desk = max(abs(vec2(abs(p.x), p.y) - vec2(4., -5.345)) - vec2(.63, .185), 0.);
          float clearance2 = min(dais * dais, dot(desk, desk));
          // Pin the casting to the stone, then let the light return by the
          // inner edge of the scale. Keep the open aisle free of a dark halo.
          return (1. - .95 / (1. + 30. * clearance2)) * (.45 + .55 * smoothstep(0., .7, 8. - abs(p.x)));
        }

        void main() {
          // Columns of tiles break joint by half a tile.
          float column = floor((vPlace.x + 1.) * .5);
          vec2 cell = vec2((vPlace.x + 1.) * .5, vPlace.z * .5 + .5 * mod(column, 2.));
          vec2 tile = floor(cell), inside = cell - tile;
          vec2 toEdge = min(inside, 1. - inside) * 2.;
          vec2 grade = sign(.5 - inside);
          // A long foreshortened pixel can still resolve the lengthwise seam.
          vec2 span = max(fwidth(vPlace.xz), vec2(.0001));
          float texel = max(span.x, span.y);
          float detail = 1. - smoothstep(.012, .04, texel);
          vec2 seams = (1. - smoothstep(vec2(.0025), .0045 + span, toEdge)) * min(.009 / span, 1.);
          float joint = max(seams.x, seams.y);
          // Quasi-random per tile: neighbours never share a tone or a tilt.
          vec3 lot = fract(vec3(.7548777, .5698403, .8191725) * tile.x + vec3(.5698403, .3247180, .2207440) * tile.y + .5);
          float bolt = length(toEdge - .085);
      `)
      .replace('#include <color_fragment>', `
        diffuseColor.rgb *= .74 + .5 * lot.x;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.0025, .003, .005), joint);
        float cap = (1. - smoothstep(.013, .014 + texel, bolt)) * detail;
        float seat = (1. - smoothstep(.02, .021 + texel, bolt)) * detail;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.003), seat - cap);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.19, .105, .045), cap);
        float contact = grounding(vPlace.xz);`)
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = mix(metalness, .86, cap);')
      .replace('#include <roughnessmap_fragment>', `
        float worn = texture2D(roughnessMap, vRoughnessMapUv).g;
        float roughnessFactor = .17 + .16 * worn + .07 * lot.y + .5 * joint + .32 * (seat - cap);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        // Eased edges and a slight lay of each tile break long reflections.
        vec2 ease = grade * (1. - smoothstep(.003, .014, toEdge)) * .16 * detail;
        vec2 lay = (lot.yz - .5) * .013;
        normal = normalize(normal + (viewMatrix * vec4(lay.x - ease.x, 0., lay.y - ease.y, 0.)).xyz);`)
      .replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>
        // The studio environment knows nothing of this hall.
        radiance *= .22;
        irradiance *= .8;`)
      .replace('#include <opaque_fragment>', `
        vec3 eye = normalize(vPlace - cameraPosition);
        vec3 ray = reflect(eye, inverseTransformDirection(normal, viewMatrix));
        float climb = clamp(ray.y, .04, 1.);
        float slope = 1.25 * roughnessFactor * roughnessFactor;
        float wet = .05 + .95 * pow(1. - climb, 5.);

        float run = max(vPlace.z + 7.49, 0.) / max(-ray.z, .05);
        vec2 hit = vPlace.xy + ray.xy * run;
        float lamp = clamp(floor(hit.x / 1.18 + .5), -6., 6.) * 1.18;
        float warm = streak(hit - vec2(lamp, .14), vec2(.12, .022), run, slope, climb) * smoothstep(.05, .3, -ray.z);

        // Wall lamps: one in each niche beside the exhibits, one in the service bay.
        run = max(7.93 - sign(ray.x) * vPlace.x, 0.) / max(abs(ray.x), .05);
        hit = vPlace.zy + ray.zy * run;
        lamp = hit.x < -1. ? -2.96 : hit.x < 1.9 ? .96 : 2.82;
        warm += streak(hit - vec2(lamp, .29), vec2(.24, .024), run, slope, climb) * smoothstep(.05, .3, abs(ray.x));
        // Lamps in the legs of the two great ribs draw tall columns.
        lamp = hit.x < -1. ? -3.72 : 1.72;
        float tall = max(abs(hit.y - 1.56) - .56, 0.);
        warm += .5 * streak(vec2(hit.x - lamp, tall), vec2(.03, .2), run, slope, climb) * smoothstep(.05, .3, abs(ray.x));

        warm *= 1. - smoothstep(3.6, 4., vPlace.z);
        outgoingLight += vec3(1., .36, .07) * warm * wet * service * 64.;
        // Sealed threshold: its glow lies along the joint on either side.
        float line = vPlace.z + 3.72;
        outgoingLight += vec3(.5, .028, .006) * siren * (.03 + wet) / (1. + 26. * line * line);
        outgoingLight *= contact;
        #include <opaque_fragment>`), `
        // Polished stone would mirror the Sun as a white pool and turn brown
        // beneath it. Hold both down until the shift ends, then let the light
        // rake across the hall.
        reflectedLight.directDiffuse = lampWash + (reflectedLight.directDiffuse - lampWash) *
          mix(vec3(.24), vec3(1.9, .84, .24), min(1., 1.2 * sheen));
        vec3 glare = (reflectedLight.directSpecular - lampGlare) * sheen * mix(vec3(1.), vec3(1.2, .7, .3), sheen);
        reflectedLight.directSpecular = lampGlare + glare / (1. + .8 * glare.r);`);
  };
  return material;
}

// All flush metal and light in the deck, as one draw. Index from the stone
// upwards, so the raised marks and lamps win any depth ties.
function createInlays(uniforms) {
  const layers = [];

  function strip(depth, profile) {
    const vertices = [], indices = [];
    layers.push({ vertices, indices, depth, profile });
    return (x, y, z, row) => {
      const j = vertices.length / 3, prev = j - profile.length;
      vertices.push(x, y, z);
      if (row > 0 && j % profile.length !== 0) indices.push(prev - 1, j - 1, j, prev - 1, j, prev);
    };
  }

  function layer(hex, depth, { metal = .8, rough = .3, service = 0, siren = 0, guide = '', bevel = false } = {}) {
    const profile = bevel ? [-1, -.76, .76, 1] : [-1, 1];
    const color = new THREE.Color(hex), finish = [metal, rough, service / 8, siren];
    // A signed route number carries the lens edge in the same attribute.
    const route = GUIDES.indexOf(guide) + 1;
    const vertex = strip(depth, profile.map(side => ({ color, finish, guide: route * Math.sign(side) })));
    function ribbon(points, width) {
      for (let i = 0; i < points.length; i++) {
        const a = points[Math.max(0, i - 1)], b = points[Math.min(i + 1, points.length - 1)];
        const dx = b.x - a.x, dz = b.y - a.y;
        const k = .5 * width / Math.hypot(dx, dz);
        const p = points[i];
        for (const side of profile) {
          const y = depth * .001 - (bevel && Math.abs(side) === 1 ? .0007 : 0);
          vertex(p.x + side * k * dz, y, p.y - side * k * dx, i);
        }
      }
    }
    const line = (x, z, u, v, width) => ribbon([new THREE.Vector2(x, z), new THREE.Vector2(u, v)], width);
    function arc(radius, start, end, width) {
      const curve = new THREE.ArcCurve(0, -1.6, radius, start, end);
      // At the outer scale this keeps the chord error below 0.33 mm.
      ribbon(curve.getPoints(Math.ceil((end - start) * 28)), width);
    }
    return { line, arc, ribbon };
  }

  // Turn the bearing as one continuous section. The slope catches the Sun,
  // and the lapis bed keeps tile seams out of the graduations without
  // drawing the same metal several times at grazing angles.
  function scale(start, end) {
    // Radius in metres, height in mm, colour, metalness, roughness.
    const profile = [
      [1.786, 1.2, 0x04080e, .72, .61],
      [1.795, 1.6, 0x975b2a, .88, .31],
      [1.805, 1.7, 0x090f1a, .65, .54],
      [1.811, 1.7, 0x432516, .82, .40],
      [1.818, 3.0, 0xfcc879, .92, .24],
      [1.862, 3.0, 0xd4914a, .92, .29],
      [1.872, 1.6, 0x392011, .87, .39],
      [1.883, 1.4, 0x071624, .53, .54],
      [1.998, 1.4, 0x214568, .50, .41],
      [2.003, 2.9, 0xecbb70, .93, .23],
      [2.018, 2.6, 0xa96934, .86, .35],
    ].map(([radius, height, hex, metal, rough]) => ({
      radius, y: height * .001, color: new THREE.Color(hex), finish: [metal, rough, 0, 0], guide: 0,
    }));
    const vertex = strip(1, profile), steps = Math.ceil((end - start) * 28);
    for (let i = 0; i <= steps; i++) {
      const angle = start + (end - start) * i / steps;
      const x = Math.cos(angle), z = Math.sin(angle);
      for (const { radius, y } of profile) vertex(radius * x, y, radius * z - 1.6, i);
    }
  }

  function finish() {
    layers.sort((a, b) => a.depth - b.depth);
    const position = [], color = [], skin = [], guide = [], index = [];
    for (const item of layers) {
      const first = position.length / 3;
      for (const v of item.vertices) position.push(v);
      for (const i of item.indices) index.push(first + i);
      for (let i = 0; i < item.vertices.length / 3; i++) {
        const cut = item.profile[i % item.profile.length];
        color.push(cut.color.r, cut.color.g, cut.color.b);
        skin.push(...cut.finish);
        guide.push(cut.guide);
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setIndex(index);
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(color, 3));
    geometry.setAttribute('finish', new THREE.Float32BufferAttribute(skin, 4));
    geometry.setAttribute('guide', new THREE.Float32BufferAttribute(guide, 1));
    geometry.computeVertexNormals();
    const material = new THREE.MeshStandardMaterial({
      vertexColors: true, metalness: 1, roughness: 1, polygonOffset: true, polygonOffsetUnits: -4,
    });
    material.onBeforeCompile = shader => {
      Object.assign(shader.uniforms, uniforms);
      shader.vertexShader = shader.vertexShader.replace('void main() {', `
        attribute vec4 finish;
        attribute float guide;
        uniform vec3 guides[3];
        varying vec4 vFinish, vGuide;
        varying vec3 vPlace;
        void main() {
          vFinish = finish;
          vGuide = guide == 0. ? vec4(0.) : vec4(guides[int(abs(guide)) - 1], sign(guide));`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`);
      shader.fragmentShader = clipSun(shader.fragmentShader.replace('void main() {', `
        uniform float service, siren, sheen;
        varying vec4 vFinish, vGuide;
        varying vec3 vPlace;
        ${windowSun}
        void main() {`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vFinish.y;')
        .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vFinish.x;')
        .replace('#include <emissivemap_fragment>', `
          // A brighter core rolls off into smoked glass at the edges. Its
          // average output stays constant so the aisle does not gain bloom.
          totalEmissiveRadiance += vGuide.rgb * (1.24 - .72 * vGuide.a * vGuide.a);
          totalEmissiveRadiance += diffuseColor.rgb * vFinish.z * 8. * service;
          totalEmissiveRadiance += vec3(1.9, .19, .045) * vFinish.w * siren;`), `
        vec3 glare = (reflectedLight.directSpecular - lampGlare) * (.12 + sheen);
        reflectedLight.directSpecular = lampGlare + glare / (1. + .7 * glare.r);`);
    };
    const mesh = new THREE.Mesh(geometry, material);
    mesh.receiveShadow = true;
    return mesh;
  }
  return { layer, scale, finish };
}

export function createFloor(scene) {
  const group = new THREE.Group();
  group.name = 'Observatory deck';
  scene.add(group);
  const uniforms = {
    service: { value: 1 }, siren: { value: 0 }, sheen: { value: .05 },
    guides: { value: GUIDES.map(() => new THREE.Color()) },
  };
  const deck = new THREE.Mesh(new THREE.PlaneGeometry(16, 22).rotateX(-Math.PI / 2), deckFinish(uniforms));
  deck.position.z = 3;
  deck.receiveShadow = true;
  group.add(deck);

  const inlays = createInlays(uniforms);
  const rim = inlays.layer(0x7a4526, 1, { rough: .34, bevel: true });
  const recess = inlays.layer(0x04070c, 2, { metal: .3, rough: .6 });
  const brass = inlays.layer(0xd08c43, 3, { metal: .92, rough: .27, bevel: true });
  const steel = inlays.layer(0x1c2836, 3, { rough: .42, bevel: true });
  const channel = inlays.layer(0x24140d, 4, { rough: .42 });
  const amber = inlays.layer(0xff9d35, 5, { metal: 0, rough: .5, service: 2.6 });
  const warning = inlays.layer(0x120605, 5, { metal: 0, rough: .7, siren: 1 });
  const main = inlays.layer(0, 6, { guide: 'main' });

  // Cut both arms as one piece, with a dark seat that keeps the tip readable
  // where the route crosses the Sun's reflection.
  function arrow(guide, x, z, halfWidth, reach) {
    const points = [new THREE.Vector2(x - halfWidth, z), new THREE.Vector2(x, z - reach),
      new THREE.Vector2(x + halfWidth, z)];
    recess.ribbon(points, .076);
    guide.ribbon(points, .044);
  }

  // A partial graduated circle follows the instrument plinth. The break at
  // the front leaves the centre aisle and its two guide rails unobstructed.
  const start = Math.PI / 2 + .34, end = Math.PI / 2 + TAU - .34;
  inlays.scale(start, end);
  for (let i = 1; i < 16; i++) {
    const a = Math.PI / 2 + i * TAU / 16;
    const halfSpan = i === 1 || i === 15 ? .04 : .065;
    amber.arc(1.84, a - halfSpan, a + halfSpan, .022);
    for (const offset of [-.042, 0, .042]) {
      const t = a + offset, r = offset ? 1.965 : 1.906;
      brass.line(r * Math.cos(t), -1.6 + r * Math.sin(t),
        1.998 * Math.cos(t), -1.6 + 1.998 * Math.sin(t), offset ? .01 : .017);
    }
  }
  // Cyan is reserved for the selected console.
  arrow(main, 0, .76, .145, .13);
  for (const s of [-1, 1]) {
    const x = s * .31;
    rim.line(x, .12, x, 4.95, .164);
    recess.line(x, .12, x, 4.95, .14);
    brass.line(x, .12, x, 4.95, .102);
    channel.line(x, .12, x, 4.95, .052);
    for (let i = 0; i < 8; i++) {
      const z = .14 + i * .6;
      amber.line(x, z, x, z + .56, .027);
      brass.line(x + s * .061, z + .565, x + s * .061, z + .595, .008);
    }
    main.line(s * .42, 1.66, s * .8, 1.66, .046);
    recess.line(s * .42, 1.66, s * .8, 1.66, .096);

    const guide = inlays.layer(0, 6, { guide: s < 0 ? 'gate' : 'archive' });
    const path = new THREE.Path();
    path.moveTo(s * .91, 1.66);
    path.bezierCurveTo(s * 2.18, 1.66, s * 2.64, 1.32, s * 2.64, .5);
    path.lineTo(s * 2.64, -2.16);
    path.bezierCurveTo(s * 2.64, -3.52, s * 4, -3.4, s * 4, -4.6);
    const points = path.getPoints(24);
    rim.ribbon(points, .112);
    recess.ribbon(points, .084);
    guide.ribbon(points, .043);
    for (const z of [.33, -1.9]) arrow(guide, s * 2.64, z, .12, .115);
    brass.line(s * 3.45, -4.63, s * 4.55, -4.63, .034);

    // Peripheral return-air trenches, broken into serviceable sections.
    for (const z of [-6, -3, 0, 3, 9, 12]) {
      const x = s * 6.95;
      rim.line(x, z - 0.96, x, z + 0.96, 0.45);
      recess.line(x, z - 0.93, x, z + 0.93, 0.39);
      for (let i = -11; i <= 11; i++) {
        const v = z + i * 0.08;
        steel.line(x - 0.193, v, x + 0.193, v, 0.04);
      }
    }
    // Paired flush lamps start at the hangar. The gallery deck stays dark so
    // the reflected streaks and the raking Sun have a quiet surface to cross.
    for (const z of [5.2, 7.8, 10.4, 13]) {
      const x = s * 3.07;
      rim.line(x, z - 0.81, x, z + 0.81, 0.21);
      recess.line(x, z - 0.78, x, z + 0.78, 0.17);
      brass.line(x, z - .68, x, z + .68, .09);
      channel.line(x, z - .66, x, z + .66, .06);
      amber.line(x, z - .64, x, z + .64, .031);
      brass.line(x, z + 0.69, x, z + 0.75, 0.105);
    }
    brass.line(s * 2.77, 4.32, s * 2.77, 13.95, 0.045);
    for (let i = 0; i < 18; i++) {
      const z = 4.5 + i * 0.5;
      brass.line(s * 2.745, z, s * (i % 4 ? 2.65 : 2.4), z, 0.034);
    }
    for (const z of [4, 8.35, 12.6]) {
      recess.line(s * 3.42, z, s * 4.38, z, 0.24);
      for (let i = 0; i < 6; i++) {
        const x = s * (3.49 + i * 0.15);
        brass.line(x, z - 0.095, x + s * 0.085, z + 0.095, 0.072);
      }
      amber.line(s * 3.45, z - 0.17, s * 4.36, z - 0.17, 0.035);
    }
  }
  // The lab threshold: a bronze seam flanked by slanted bars. They lie dark in
  // the stone until the doors seal, then burn steadily from wall to wall.
  recess.line(-7.7, -3.72, 7.7, -3.72, .46);
  brass.line(-7.7, -3.72, 7.7, -3.72, .022);
  for (const side of [-1, 1]) {
    brass.line(-7.7, -3.72 + side * .238, 7.7, -3.72 + side * .238, .014);
    for (let i = -19; i < 19; i++) {
      const x = i * .4 + .2;
      warning.line(x - .08, -3.72 + side * .06, x + .08, -3.72 + side * .2, .13);
    }
  }
  group.add(inlays.finish());

  const idle = new THREE.Color(0x334350).multiplyScalar(.55), lit = new THREE.Color(0x87efed).multiplyScalar(2);
  function setTarget(id) {
    for (let i = 0; i < GUIDES.length; i++) uniforms.guides.value[i].copy(GUIDES[i] === id ? lit : idle);
  }
  setTarget(null);

  function update(ambient, { dawn, alert }) {
    const rise = Math.max(0, 2 * dawn - 1);
    uniforms.service.value = 1 - .86 * alert - .15 * rise;
    uniforms.siren.value = alert;
    uniforms.sheen.value = .05 + .75 * rise * rise;
  }
  return { setTarget, update };
}
