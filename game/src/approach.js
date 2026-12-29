import * as THREE from 'three';
import { createInstrument } from './instrument.js';

const sides = [-1, 1];
const DECK = -3, LIP = 38, ROWS = 24, PITCH = LIP / ROWS;
// Pairs of lights standing out along the approach, in metres.
export const MARKERS = { x: 4.435, first: LIP + 6, pitch: 5.6, pairs: 19 };
const FIRST_ARCH = -2.5, ARCHES = 2.95, AFT = -16, ROSE_Y = 1.15;

// colour, metalness, roughness, plates per metre, share of lit cabins
const tones = {
  shadow: [0x05080e, .3, .62, 0, 0], hull: [0x1b212b, .46, .44, .42, 0],
  slate: [0x2a313d, .5, .4, .3, 0], cabins: [0x191f29, .44, .47, .42, .3],
  city: [0x151c27, .42, .5, .5, .44], keel: [0x121923, .42, .52, .32, .16],
  deck: [0x11161f, .5, .4, .5, 0], steel: [0x3c4757, .62, .36, 0, 0],
  lapis: [0x0b2a66, .42, .26, 0, 0], brass: [0xe0a45c, .76, .27, 0, 0],
  bronze: [0x92532d, .68, .33, 0, 0], ivory: [0xe9dcc2, .22, .38, 0, 0],
};
// Emitters are given as displayed light. Filmic tone mapping would bleach amber.
const amber = [1, .53, .16], candle = [.86, .34, .07], ice = [.3, .8, 1], flame = [1, .4, .09];

// Every rigid part of the berth is baked into a single draw. Finish and light
// travel with the vertices, so a new material never costs another call.
function fabric(names) {
  const parts = [];
  let vertices = 0, elements = 0;
  function push(geometry, streams) {
    const count = geometry.attributes.position.count;
    parts.push({ geometry, streams });
    vertices += count;
    elements += geometry.index?.count ?? count;
  }
  function build() {
    const merged = new THREE.BufferGeometry();
    const indices = vertices > 65535 ? new Uint32Array(elements) : new Uint16Array(elements);
    const arrays = { position: new Float32Array(vertices * 3), normal: new Float32Array(vertices * 3) };
    for (const [name, size] of Object.entries(names)) arrays[name] = new Float32Array(vertices * size);
    let offset = 0, element = 0;
    for (const { geometry, streams } of parts) {
      const n = geometry.attributes.position.count;
      arrays.position.set(geometry.attributes.position.array, offset * 3);
      arrays.normal.set(geometry.attributes.normal.array, offset * 3);
      for (const [name, size] of Object.entries(names)) {
        const value = streams[name];
        if (value.length === size) for (let i = 0; i < n; i++) arrays[name].set(value, (offset + i) * size);
        else arrays[name].set(value, offset * size);
      }
      const index = geometry.index?.array;
      for (let i = 0; i < (index?.length ?? n); i++) indices[element++] = offset + (index ? index[i] : i);
      offset += n;
      geometry.dispose();
    }
    merged.setIndex(new THREE.BufferAttribute(indices, 1));
    for (const [name, array] of Object.entries(arrays)) {
      merged.setAttribute(name, new THREE.BufferAttribute(array, array.length / vertices));
    }
    parts.length = 0;
    return merged;
  }
  return { push, build };
}

// Plate joints, occupied cabins and the light spilled by the berth are worked
// out from position. They cost no triangles and settle to an average tone
// before they become too fine to resolve.
const litSurface = /* glsl */`
  varying vec3 vAt;
  varying vec3 vOut;
  varying vec4 vFinish;
  varying vec3 vWash;
  const vec3 lampLight = vec3(1., .37, .075);
  float chance(vec2 p) { return fract(sin(p.x * 41.37 + p.y * 289.13) * 9173.71); }
  float archLight(float z, float spread) {
    float gap = abs(fract((z - ${FIRST_ARCH.toFixed(2)}) / ${ARCHES.toFixed(2)} + .5) - .5) * ${ARCHES.toFixed(2)};
    return exp(-gap * gap / (spread * spread));
  }`;

const hullColour = /* glsl */`
  vec3 facing = abs(vOut);
  float footprint = max(length(dFdx(vAt)), length(dFdy(vAt)));
  float plateTone = .5, joint = 0.;
  vec3 cabinLight = vec3(0.);
  if (vFinish.z > 0.) {
    vec2 q = facing.y > max(facing.x, facing.z) ? vAt.xz : facing.x > facing.z ? vAt.zy : vAt.xy;
    q *= vFinish.z * vec2(.58, 1.);
    float px = footprint * vFinish.z;
    float course = floor(q.y);
    q.x += .5 * mod(course, 2.) + .31 * chance(vec2(course, 7.));
    vec2 cell = floor(q);
    float split = step(.58, chance(cell + 3.1));
    q.x *= 1. + split;
    cell = floor(q) + split * 57.;
    vec2 inset = .5 - abs(fract(q) - .5);
    inset.x /= 1. + split;
    float edge = min(inset.x * 1.7, inset.y);
    joint = (1. - smoothstep(.012, .012 + px, edge)) * min(1., .05 / max(px, .0001));
    float settle = 1. - smoothstep(.22, .8, px);
    plateTone = mix(.5, chance(cell), settle);
    float lip = (1. - smoothstep(.03, .03 + px, edge)) * min(1., .05 / max(px, .0001)) - joint;
    diffuseColor.rgb *= (.8 + .4 * plateTone) * (1. - .72 * joint) + .22 * max(0., lip);
  }
  if (vFinish.w > 0. && facing.y < .5) {
    vec2 q = vec2(facing.x > facing.z ? vAt.z : vAt.x, vAt.y + .1) / vec2(.52, 1.5);
    float px = footprint / .52;
    vec2 cell = floor(q);
    float occupied = step(1. - vFinish.w, chance(vec2(floor(cell.x / 6.), cell.y)));
    vec2 pane = abs(fract(q) - .5);
    float glass = (1. - smoothstep(.29 - px * .5, .29 + px * .5, pane.x)) *
      (1. - smoothstep(.13 - px * .18, .13 + px * .18, pane.y));
    float far = smoothstep(.45, 1.3, px);
    glass = mix(glass, .14, far);
    float warmth = mix(.35 + .95 * chance(cell + 11.), .8, far);
    diffuseColor.rgb *= 1. - .8 * glass;
    cabinLight = glass * occupied * warmth * vec3(1.9, .64, .085);
  }`;

const hullLight = /* glsl */`
  vec3 warm = vec3(0.);
  vec3 up = normalize(vOut);
  // Wall washers climb each terrace in scallops.
  if (vWash.y > 0.) {
    float height = max(0., vAt.y - vWash.x);
    float along = facing.x > facing.z ? vAt.z : vAt.x;
    float beam = .3 + .7 * pow(abs(cos(along * .748)), 5. / (1. + height * .5));
    warm += lampLight * vWash.y * exp(-height * .46) * beam * (1. - facing.y * facing.y);
  }
  float bay = (1. - smoothstep(8.7, 9.3, abs(vAt.x))) * (1. - smoothstep(5.1, 5.6, vAt.y));
  float within = bay * (1. - smoothstep(-.6, 1., vAt.z));
  float strips = archLight(vAt.z, .55);
  if (up.y > .7) {
    float side = 8.2 - abs(vAt.x);
    warm += lampLight * within * (.12 + .9 * strips / (1. + side * side * .2) + .6 / (1. + side * side * .5));
    // The threshold catches the light that leaves the mouth.
    warm += lampLight * bay * step(-3.4, vAt.y) * smoothstep(-.5, 1.5, vAt.z) * .42 * exp(-max(0., vAt.z) * .13);
    float dx = abs(abs(vAt.x) - 4.435);
    float dz = abs(fract(vAt.z / ${PITCH.toFixed(5)}) - .5) * ${PITCH.toFixed(5)};
    float runway = step(0., vAt.z) * step(vAt.z, ${LIP.toFixed(1)}) * step(-3.4, vAt.y) * step(vAt.y, -2.6);
    warm += lampLight * runway * 1.15 * exp(-(dx * dx * 1.1 + dz * dz * .55));
  } else {
    float toward = .5 + .5 * dot(up, normalize(vec3(-vAt.x, 1.5 - vAt.y, 0.) + .001));
    warm += lampLight * within * (.05 + .95 * strips) * (.25 + .75 * toward);
  }
  if (vWash.z > 0.) {
    // The honed deck mirrors the arches. Follow the ray to the first of the
    // jamb, sloped roof and ceiling planes, all of which bound a convex bay.
    vec3 ray = normalize(vAt - cameraPosition);
    ray.y = max(.004, abs(ray.y));
    ray.x += (plateTone - .5) * .02 + .0002;
    float x = vAt.x * sign(ray.x), run = max(abs(ray.x), .00001);
    float t = min((8. - x) / run, (4. - vAt.y) / ray.y);
    t = min(t, (7.28 - x - 1.749 * (vAt.y - 1.05)) / (run + 1.749 * ray.y));
    float z = vAt.z + ray.z * t;
    float grazing = pow(1. - ray.y, 5.);
    float soft = .2 + .055 * t;
    float lines = archLight(z, soft) * .24 / soft * (1. - smoothstep(-.4, .4, z)) * smoothstep(-16.4, -15., z);
    vec3 aft = vAt + ray * ((${AFT.toFixed(1)} - vAt.z) / min(ray.z, -.001));
    vec2 offset = aft.xy - vec2(0., ${ROSE_Y.toFixed(2)});
    float gate = step(z, ${AFT.toFixed(1)}) * exp(-dot(offset, offset) * .11);
    float mirror = (.045 + .8 * grazing) * vWash.z * (1. - .8 * joint);
    totalEmissiveRadiance += vec3(2.6, .92, .16) * mirror * (lines + gate * .3) / (1. + max(0., vAt.z) * .09);
  }
  totalEmissiveRadiance += (diffuseColor.rgb + .012) * warm * 2.6 + cabinLight;`;

// Let the orbital sky show through the vanes. Depth writes keep the opaque
// receivers in front, and a single pass avoids tinting the sky twice through
// the bronze return on the back of each feather.
function floodlight(material) {
  const finish = material.onBeforeCompile, key = material.customProgramCacheKey();
  material.transparent = true;
  material.forceSinglePass = true;
  material.onBeforeCompile = function (shader, renderer) {
    finish.call(this, shader, renderer);
    shader.vertexShader = shader.vertexShader
      .replace('void main() {', 'varying vec3 vAloft;\nvarying vec3 vAloftOut;\nvoid main() {')
      .replace('#include <project_vertex>', `#include <project_vertex>
        vAloft = (modelMatrix * vec4(transformed, 1.)).xyz;
        vAloftOut = mat3(modelMatrix) * objectNormal;`);
    shader.fragmentShader = shader.fragmentShader
      .replace('void main() {', 'varying vec3 vAloft;\nvarying vec3 vAloftOut;\nvoid main() {')
      .replace('#include <emissivemap_fragment>', /* glsl */`#include <emissivemap_fragment>
        if (kind > 2.5) {
          // The instrument supplies the carved shaft and barbs. Its panel
          // coordinates run from socket to tip and across the rolled edges.
          if (!gl_FrontFacing) discard;
          vec2 blade = clamp(vPanel, 0., 1.);
          float edge = min(blade.y, 1. - blade.y);
          float rim = clamp(1.25 - edge / clamp(pxMetal, .044, .33), 0., 1.);
          float bleed = max(0., 1. - 4. * edge);
          float sun = smoothstep(19., 54., -vAloft.x);
          vec3 glint = mix(vec3(.085, .68, 1.45), vec3(2.3, 1.08, .33), sun);
          diffuseColor.rgb *= vec3(.014, .12, .34);
          diffuseColor.a = mix(.82 - .23 * blade.x, 1., rim);
          totalEmissiveRadiance += vec3(.002, .023, .075) * (.65 + blade.x);
          totalEmissiveRadiance += glint * (.09 * bleed * bleed + rim * rim * (1. - .47 * blade.y));
        } else {
          // Brass and enamel pick up the four lamps below the receivers.
          vec3 plume = normalize(vAloftOut) * (gl_FrontFacing ? 1. : -1.);
          float flood = 0.;
          for (int i = 0; i < 4; i++) {
            vec3 lamp = i < 2 ? vec3(11., 7., -9.) : vec3(33., 2., -10.);
            if (i == 1 || i == 3) lamp.x = -lamp.x;
            vec3 ray = lamp - vAloft;
            float reach = dot(ray, ray);
            flood += max(0., .1 + dot(plume, ray) / sqrt(reach)) / (1. + reach * .0125);
          }
          diffuseColor.rgb *= mix(.48, .28, smoothstep(0., 32., vAloft.y));
          totalEmissiveRadiance += diffuseColor.rgb * vec3(1., .54, .22) * flood * 9.6;
        }`);
  };
  material.customProgramCacheKey = () => 'floodlit ' + key;
  material.needsUpdate = true;
}

function berthSurface() {
  const material = new THREE.MeshStandardMaterial({ vertexColors: true });
  material.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        attribute vec4 finish;
        attribute vec3 wash;
        varying vec3 vAt;
        varying vec3 vOut;
        varying vec4 vFinish;
        varying vec3 vWash;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vAt = position;
        vOut = normal;
        vFinish = finish;
        vWash = wash;`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>' + litSurface)
      .replace('#include <color_fragment>', '#include <color_fragment>' + hullColour)
      .replace('#include <roughnessmap_fragment>',
        'float roughnessFactor = clamp(vFinish.y + (plateTone - .5) * .22 + joint * .3, .08, 1.);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vFinish.x;')
      .replace('#include <emissivemap_fragment>', hullLight);
  };
  return material;
}

// The approach lights chase toward the berth over a constant base, so the
// line never breaks. Long galleries share one box and draw their own panes.
const pulse = /* glsl */`
  uniform float seconds;
  float swell(float phase) {
    float beat = fract(phase + seconds * .56) - .5;
    return phase < 0. ? 0. : exp(-260. * beat * beat);
  }`;

function lampMaterial(clock) {
  return new THREE.ShaderMaterial({
    uniforms: { seconds: clock },
    vertexShader: pulse + /* glsl */`
      attribute vec3 color;
      attribute vec4 beat;
      varying vec3 vLight;
      varying vec3 vPane;
      void main() {
        vLight = mix(color, vec3(1., .86, .6), .8 * swell(beat.x));
        vPane = vec3(beat.y > .5 ? position.z : position.x, position.y * 3.7 + beat.w, beat.z);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: /* glsl */`
      varying vec3 vLight;
      varying vec3 vPane;
      void main() {
        vec3 light = vLight;
        if (vPane.z > 0.) {
          float u = vPane.x / vPane.z, px = fwidth(u);
          float cell = floor(u);
          float level = fract(sin(cell * 71.7 + vPane.y * .0 + 3.) * 917.3);
          float pane = 1. - smoothstep(.36 - px * .5, .36 + px * .5, abs(fract(u) - .5));
          float dark = step(.13, level);
          light *= mix(.1 + pane * dark * (.5 + .7 * level), .56, smoothstep(.5, 1.5, px));
        }
        gl_FragColor = vec4(light, 1.);
        #include <colorspace_fragment>
      }`,
  });
}

// Small additive halos stand in for bloom, which this scene does not run.
function halos(spots, clock) {
  const geometry = new THREE.InstancedBufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute([-1,-1,0, 1,-1,0, 1,1,0, -1,1,0], 3));
  geometry.setIndex([0, 1, 2, 0, 2, 3]);
  geometry.setAttribute('spot', new THREE.InstancedBufferAttribute(new Float32Array(spots.flatMap(s => s.slice(0, 4))), 4));
  geometry.setAttribute('tint', new THREE.InstancedBufferAttribute(new Float32Array(spots.flatMap(s => s.slice(4, 8))), 4));
  geometry.instanceCount = spots.length;
  const mesh = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
    uniforms: { seconds: clock },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: pulse + /* glsl */`
      attribute vec4 spot;
      attribute vec4 tint;
      varying vec2 vAcross;
      varying vec3 vLight;
      void main() {
        vec4 eye = modelViewMatrix * vec4(spot.xyz, 1.);
        float away = -eye.z;
        float size = max(spot.w, away * .0045);
        vLight = tint.rgb * (.8 + 1.1 * swell(tint.w)) * smoothstep(size * .8, size * 5., away);
        vAcross = position.xy;
        // Bring the card in front of the lamp that carries it.
        eye.xyz *= 1. - min(.6, size) / max(away, 1.);
        eye.xy += position.xy * size;
        gl_Position = away < .5 ? vec4(2., 2., 2., 1.) : projectionMatrix * eye;
      }`,
    fragmentShader: /* glsl */`
      varying vec2 vAcross;
      varying vec3 vLight;
      void main() {
        float r = dot(vAcross, vAcross);
        if (r >= 1.) discard;
        float fall = 1. - r;
        gl_FragColor = vec4(vLight * fall * fall * (.05 + .95 * exp(-r * 14.)), 1.);
        #include <colorspace_fragment>
      }`,
  }));
  mesh.name = 'Berth halos';
  mesh.frustumCulled = false;
  mesh.renderOrder = 1002;
  return mesh;
}

// Ice crystals are fixed in space and wrap around the pilot. Their trails
// are measured from the camera's own travel, so a paused craft leaves none
// and a stopped clock hides them altogether.
function crystals(clock) {
  const count = 340, motes = new Float32Array(count * 4);
  let seed = 9281;
  for (let i = 0; i < motes.length; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    motes[i] = seed / 4294967296;
  }
  const geometry = new THREE.InstancedBufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute([-1,0,0, 1,0,0, 1,1,0, -1,1,0], 3));
  geometry.setIndex([0, 1, 2, 0, 2, 3]);
  geometry.setAttribute('mote', new THREE.InstancedBufferAttribute(motes, 4));
  geometry.instanceCount = count;
  const uniforms = {
    eye: { value: new THREE.Vector3() }, trail: { value: 0 }, strength: { value: 0 },
    pixel: { value: new THREE.Vector2(1, 1) },
  };
  const mesh = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */`
      uniform vec3 eye;
      uniform vec2 pixel;
      uniform float trail, strength;
      attribute vec4 mote;
      varying vec3 vLight;
      varying vec2 vAcross;
      void main() {
        vec3 box = vec3(34., 20., 64.);
        vec3 at = eye + (fract(mote.xyz - eye / box) - vec3(.5, .5, .97)) * box;
        vec4 head = projectionMatrix * viewMatrix * vec4(at, 1.);
        vec4 tail = projectionMatrix * viewMatrix * vec4(at - vec3(0., 0., trail), 1.);
        vec2 path = (head.xy / head.w - tail.xy / tail.w) / pixel;
        float reach = length(path);
        path = reach > .01 ? path / reach : vec2(0., 1.);
        vec4 p = mix(tail, head, position.y);
        float size = .5 + .6 * mote.w;
        p.xy += (vec2(path.y, -path.x) * position.x + path * (position.y * 2. - 1.)) * size * pixel * p.w;
        float near = smoothstep(2.4, 6., head.w) * (1. - smoothstep(30., 58., head.w));
        vLight = mix(vec3(.62, .8, 1.), vec3(1., .72, .42), step(.5, mote.x)) *
          strength * near * (.1 + .5 * mote.w * mote.w) / (1. + reach * .03);
        vAcross = vec2(position.x, position.y);
        gl_Position = head.w < 2.4 ? vec4(2., 2., 2., 1.) : p;
      }`,
    fragmentShader: /* glsl */`
      varying vec3 vLight;
      varying vec2 vAcross;
      void main() {
        gl_FragColor = vec4(vLight * (1. - vAcross.x * vAcross.x) * (.25 + .75 * vAcross.y), 1.);
        #include <colorspace_fragment>
      }`,
  }));
  mesh.name = 'Ice crystals';
  mesh.frustumCulled = false;
  mesh.renderOrder = 1003;
  let last = 0, z = 0;
  mesh.onBeforeRender = (renderer, scene, camera) => {
    const now = clock.value, step = now - last;
    uniforms.eye.value.setFromMatrixPosition(camera.matrixWorld);
    const canvas = renderer.domElement;
    uniforms.pixel.value.set(2 / Math.max(1, canvas.width), 2 / Math.max(1, canvas.height));
    if (step > 0 && step < .5) {
      const speed = Math.max(0, z - uniforms.eye.value.z) / step;
      uniforms.trail.value += (Math.min(.42, speed * .05) - uniforms.trail.value) * Math.min(1, step * 6);
    } else if (step) uniforms.trail.value = 0;
    // Clear of the crystals before the runway.
    uniforms.strength.value = now > 0 ? THREE.MathUtils.smoothstep(uniforms.eye.value.z, LIP + 8, LIP + 34) : 0;
    last = now;
    z = uniforms.eye.value.z;
    mesh.material.uniformsNeedUpdate = true;
  };
  return mesh;
}

// The clear opening is fixed by the flight model. Everything else nests
// around it, so each profile is the same path moved outward by d metres.
function opening(d) {
  const half = [[8+d, -3.06], [8+d, -.28], [7.86+d*.96, .47], [7.28+d*.86, 1.05],
    [2.4+d*.36, 3.84+d*.92], [2.1+d*.33, 3.97+d], [1.75+d*.3, 4+d]];
  return [...half.map(([x, y]) => [-x, y]), ...half.reverse()];
}
const hood = (d = 0) => {
  const half = [[13.5+d, -4.4], [13.2+d, -2.3], [10+d*.9, 5.1+d*.3], [8.35+d*.6, 6.75+d]];
  return [...half.map(([x, y]) => [-x, y]), ...half.reverse()];
};

function octagram(radius, rim = .84) {
  const points = r => Array.from({ length: 16 }, (_, i) => {
    const a = (i + 1) * Math.PI / 8, d = i % 2 ? r * .76537 : r;
    return new THREE.Vector2(Math.cos(a) * d, Math.sin(a) * d);
  });
  const shape = new THREE.Shape(points(radius));
  if (rim) shape.holes.push(new THREE.Path(points(radius * rim).reverse()));
  return shape;
}

// Shear the outboard decks as a unit. A curved bend would pull long, flat
// gallery fronts away from their shorter ribs and lamps between vertices.
function sweep(v) {
  const reach = Math.abs(v.x) - 23;
  v.z -= reach * .36;
  v.y -= reach * .016;
}

export function createApproach(scene) {
  const station = new THREE.Group();
  station.name = 'Simurgh • inbound berth';
  scene.add(station);
  const clock = { value: 0 };
  const solids = fabric({ color: 3, finish: 4, wash: 3 });
  const lamps = fabric({ color: 3, beat: 4 });
  const spots = [];
  const colour = new THREE.Color(), vertex = new THREE.Vector3();

  function bend(geometry, path) {
    const position = geometry.attributes.position;
    for (let i = 0; i < position.count; i++) {
      path(vertex.fromBufferAttribute(position, i));
      position.setXYZ(i, vertex.x, vertex.y, vertex.z);
    }
    geometry.computeVertexNormals();
    return geometry;
  }
  function add(name, geometry, { at = [0, 0, 0], turn = 0, wash = [0, 0, 0], path } = {}) {
    const [hex, metal, rough, plates, cabins] = tones[name];
    if (turn) geometry.rotateZ(turn);
    geometry.translate(...at);
    if (path) bend(geometry, path);
    solids.push(geometry, {
      color: colour.set(hex).toArray(), finish: [metal, rough, plates, cabins], wash,
    });
  }
  const box = (name, w, h, d, x, y, z, options = {}) =>
    add(name, new THREE.BoxGeometry(w, h, d), { at: [x, y, z], ...options });
  function slab(name, points, front, depth, bevel = .1, { point, ...options } = {}) {
    const shape = new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: depth - bevel * 2, bevelEnabled: bevel > 0, bevelSize: bevel,
      bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 1,
    });
    if (point) {
      // Blades narrow from front to back as well as from side to side.
      const p = geometry.attributes.position, middle = depth / 2 - bevel, [root, tip] = point;
      for (let i = 0; i < p.count; i++) {
        const t = Math.min(1, Math.max(0, (p.getY(i) - tip) / (root - tip)));
        p.setZ(i, middle + (p.getZ(i) - middle) * (.04 + .96 * t));
      }
      geometry.computeVertexNormals();
    }
    add(name, geometry, { at: [0, 0, front - depth + bevel], ...options });
  }
  const frame = (name, inner, outer, front, depth, bevel, options) =>
    slab(name, [...inner, ...outer.slice().reverse()], front, depth, bevel, options);
  function loft(name, a, b, za, zb, options) {
    const points = [];
    for (let i = 0; i < a.length - 1; i++) {
      const p = [...a[i], za], q = [...a[i+1], za], r = [...b[i], zb], s = [...b[i+1], zb];
      // The panels twist a little, so port and starboard split alike.
      if (i * 2 < a.length - 1) points.push(...p, ...r, ...q, ...q, ...r, ...s);
      else points.push(...p, ...r, ...s, ...p, ...s, ...q);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
    geometry.computeVertexNormals();
    add(name, geometry, options);
  }
  function lamp(light, geometry, { at = [0, 0, 0], turn = 0, phase = -1, pane = 0, aft = 0, path } = {}) {
    if (turn) geometry.rotateZ(turn);
    geometry.translate(...at);
    if (path) bend(geometry, path);
    lamps.push(geometry, { color: light, beat: [phase, aft, pane, 0] });
  }
  const strip = (light, w, h, d, x, y, z, options = {}) =>
    lamp(light, new THREE.BoxGeometry(w, h, d), { at: [x, y, z], ...options });
  const glow = (x, y, z, size, light, level, phase = -1) =>
    spots.push([x, y, z, size, ...light.map(c => c * level), phase]);

  // The sculpture stands behind the hangar bulkhead at one uniform scale.
  // Its prow clears the hood and its keel returns below the pressure hull.
  const crown = new THREE.Group();
  crown.name = 'Simurgh • exterior twin receivers';
  crown.scale.setScalar(26.5);
  crown.position.set(0, -38.05, 20.4);
  station.add(crown);
  createInstrument(crown, { exterior: true });
  const lit = new Set();
  crown.traverse(({ material }) => { if (material?.isMeshStandardMaterial) lit.add(material); });
  for (const material of lit) floodlight(material);

  // A faceted hood steps down to the clear opening through one deep splay.
  frame('hull', opening(1.5), hood(), .1, 4.4, .16, { wash: [-3.6, .8, 0] });
  frame('slate', opening(1.72), hood(-.62), .42, .5, .12, { wash: [-3.6, .6, 0] });
  frame('brass', opening(1.42), opening(1.55), .5, .5, .03);
  loft('hull', opening(1.42), opening(.3), .3, -1.6);
  frame('brass', opening(.2), opening(.34), -1.5, .3, .025);
  frame('hull', opening(.7), hood(-1.2), -1.8, 15, 0);
  lamp(amber, ribbon(opening(.86), opening(.98), -.22, -.42));
  lamp(amber, ribbon(opening(.06), opening(.2), -1.46));

  // Five trusses recede at equal spacing, each with a recessed light.
  for (let i = 0; i < 5; i++) {
    const z = FIRST_ARCH - .16 - ARCHES * i;
    frame('slate', opening(.05), opening(.9), z, .62, .06);
    // Only the inner edge wraps into the throat. The outer inlay is flush.
    frame('brass', opening(0), opening(.06), z + .06, .5, 0);
    add('bronze', ribbon(opening(.42), opening(.5), z + .012));
    lamp(amber, ribbon(opening(.08), opening(.28)), { at: [0, 0, z + .07] });
    for (const side of sides) {
      slab('steel', [[7.35, -3], [8.6, -3], [8.6, -1.7], [7.85, -1.9]].map(([x, y]) => [side * x, y]), z + .14, .8, .05);
      // Pale shoes separate the arch legs when the chase lights hold still.
      box('lapis', .62, .64, .12, side * 7.92, -2.43, z + .16, { turn: side * -.38 });
      box('ivory', .17, .65, .12, side * 7.69, -2.33, z + .18, { turn: side * -.38 });
      strip(amber, .28, .07, .05, side * 8, -2.48, z + .23);
    }
  }
  for (const side of sides) {
    // A service gallery crosses the ribs at the height of a parked craft.
    box('steel', .95, .1, 15.6, side * 7.55, -.42, -8.2);
    box('brass', .05, .06, 15.6, side * 7.1, .42, -8.2);
    strip(candle, .06, .07, 15.4, side * 7.12, -.5, -8.2, { pane: 1.1, aft: 1 });
    for (let j = 0; j < 9; j++) box('bronze', .05, .84, .05, side * 7.1, 0, -.9 - j * 1.82);
  }

  // An eight-point rose window backs the bay and holds the runway's centre.
  box('hull', 17.4, 8.6, .4, 0, .7, AFT - .25);
  for (let i = -6; i <= 6; i++) if (Math.abs(i) > 2) box('slate', .34, 8, .3, i * 1.22, .6, AFT + .1);
  const rose = (name, radius, rim, depth, z) => add(name, new THREE.ExtrudeGeometry(octagram(radius, rim), {
    depth, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 1,
  }), { at: [0, ROSE_Y, z] });
  // At the start of the run the outer band spans about a pixel. Keep the
  // lapis dark between rings instead of laying a halo over the whole bay.
  lamp(amber, new THREE.ExtrudeGeometry(octagram(2.65, .87), { depth: .04, bevelEnabled: false }), { at: [0, ROSE_Y, AFT + .02] });
  rose('lapis', 2.3, 0, .05, AFT + .02);
  rose('brass', 2.26, .94, .16, AFT + .06);
  rose('brass', 1.62, .92, .12, AFT + .1);
  lamp(candle, new THREE.ExtrudeGeometry(octagram(1.42, .88), { depth: .05, bevelEnabled: false }), { at: [0, ROSE_Y, AFT + .12] });
  rose('brass', .8, .62, .1, AFT + .12);
  for (const side of sides) strip(candle, .07, 6.4, .06, side * 3.05, .5, AFT + .08);

  // Persian eight-point stars on the lintel, over an inlaid lapis course.
  slab('lapis', [[-3.5, 5.28], [3.5, 5.28], [3.1, 6.28], [-3.1, 6.28]], .5, .14, .03);
  frame('brass', [[-3.5, 5.28], [-3.1, 6.28], [3.1, 6.28], [3.5, 5.28]],
    [[-3.66, 5.2], [-3.2, 6.38], [3.2, 6.38], [3.66, 5.2]], .56, .16, .02);
  for (let j = -3; j <= 3; j++) {
    const radius = j ? .37 : .47;
    add('brass', new THREE.ExtrudeGeometry(octagram(radius, .74), {
      depth: .07, bevelEnabled: true, bevelThickness: .015, bevelSize: .015, bevelSegments: 1,
    }), { at: [j * .86, 5.78, .5] });
    strip(j ? candle : amber, .2, .2, .05, j * .86, 5.78, .52, { turn: Math.PI / 4 });
  }

  // Three terraces climb from the threshold to the wing roots. Lit cabins,
  // slanted buttresses and long galleries set the size of a person.
  const mirrored = (side, points) => points.map(([x, y]) => [side * x, y]);
  for (const side of sides) {
    const terrace = (name, points, front, depth, bevel, options) =>
      slab(name, mirrored(side, points), front, depth, bevel, options);
    const block = (name, w, h, d, x, y, z, options = {}) =>
      box(name, w, h, d, side * x, y, z, { ...options, turn: side * (options.turn ?? 0) });

    // The cheeks nest outside the fixed clear opening. The canted
    // white shoulders lead the eye down from the receivers to the mouth.
    terrace('lapis', [[3.55, 5.06], [8.94, 1.28], [9.95, -.1], [9.46, 4.7],
      [7.94, 6.06], [3.6, 6.06]], .49, .26, .06);
    terrace('ivory', [[3.62, 5.33], [6.22, 4.75], [9.21, 2.09],
      [8.91, 4.42], [7.59, 5.78], [3.76, 5.78]], .72, .4, .11);
    terrace('brass', [[4.48, 4.65], [6.18, 4.5], [9.18, 1.85],
      [9.17, 1.7], [6.14, 4.37]], .56, .11, .02);
    terrace('steel', [[9.91, -3.12], [12.23, -3.12], [10.03, 3.87], [9.77, .28]], .65, .47, .1);
    terrace('ivory', [[10.13, -2.17], [10.61, -2.17], [10.83, -.67],
      [10.07, 1.72]], .81, .32, .06);
    for (let i = 0; i < 3; i++) block('shadow', .34 + i * .055, .1, .05, 10.4, -1.72 + i * .28, .81);

    terrace('cabins', [[11, -4.4], [25.6, -4.4], [25.2, -1.7], [22.9, 3.5], [9, 3.5]], -1.5, 22, .22, { wash: [-3.3, .85, 0] });
    terrace('slate', [[9.4, 3.1], [23.4, 3.1], [22.9, 4], [9.2, 4]], -1.1, 22, .12);
    terrace('city', [[4.4, 3.4], [20.8, 3.4], [17.6, 8.1], [4.4, 8.1]], -5, 21, .2, { wash: [4, .7, 0] });
    terrace('slate', [[4, 7.8], [18.1, 7.8], [17.4, 8.6], [4, 8.6]], -4.7, 21, .12);
    terrace('cabins', [[6.4, 8.2], [15.6, 8.2], [13, 12.2], [7.4, 12.2]], -10.5, 17, .2, { wash: [8.6, .8, 0] });
    terrace('slate', [[7, 12], [13.4, 12], [12.8, 12.7], [7.3, 12.7]], -10.2, 17, .1);
    for (const [w, x, y, z] of [[13.4, 16.1, 4.06, -.98], [13.2, 10.8, 8.66, -4.58], [5.8, 10.1, 12.76, -10.1]]) {
      block('brass', w, .1, .12, x, y, z);
    }
    for (let j = 0; j < 6; j++) {
      block('slate', .5, 7, .7, 12.4 + j * 2.2, -.5, -1.4, { turn: .06 + .012 * j, wash: [-3.3, .7, 0] });
    }
    for (let j = 0; j < 5; j++) {
      block('slate', .42, 4.6, .6, 6.4 + j * 2.75, 5.8, -4.9, { turn: .05 + .05 * j, wash: [4, .6, 0] });
    }
    strip(amber, 11.4, .34, .1, side * 16.6, 2.2, -1.42, { pane: .62 });
    strip(amber, 10.2, .3, .1, side * 11.4, 7.05, -4.92, { pane: .58 });
    block('bronze', 11.6, .07, .16, 16.6, 1.92, -1.36);

    // Outboard docks, layered like primary feathers.
    const swept = { path: sweep };
    terrace('hull', [[22, -4.7], [44, -4.2], [60, -3.1], [68, -2.2], [68, -1.85], [58, -1.35], [22, -.9]], -4, 16, .2, { ...swept, wash: [-4.5, .5, 0] });
    terrace('slate', [[21, -1.2], [57, -1.62], [54, -.9], [21, -.35]], -3.6, 15, .1, swept);
    terrace('cabins', [[21, -.6], [48, -1], [46, .75], [21, 1.6]], -5.2, 12, .16, { ...swept, wash: [-.6, .5, 0] });
    terrace('slate', [[21, 1.5], [46.5, .62], [45, 1.15], [21, 2.2]], -4.9, 12, .08, swept);
    terrace('hull', [[24, 1.9], [37, 1.3], [35, 3.1], [25, 3.9]], -7, 8, .14, { ...swept, wash: [1.8, .5, 0] });
    block('hull', 2.6, 1.6, 4, 40.6, 1.7, -10, swept);
    block('slate', 1.5, 2.6, 2.4, 29.4, 4.4, -11, swept);
    block('brass', 35, .09, .14, 38.8, -1.35, -3.52, { ...swept, turn: -.0125 });
    strip(amber, 31, .3, .1, side * 38.5, -2.35, -3.95, { path: sweep, pane: .7, turn: side * .018 });
    strip(amber, 22, .26, .1, side * 34, .42, -5.14, { path: sweep, pane: .66, turn: side * -.03 });
    // Paired heat vanes rise from the ends of the two occupied decks.
    // Leave open sky between them so the split reads at 140 metres.
    terrace('slate', [[39, .7], [43, 2.3], [51, 2.7], [59, 4.2], [67, 7.8],
      [63, 4.2], [56, 1.8], [47, .12]], -8, 4, .14, swept);
    terrace('ivory', [[41, 1.22], [43.3, 2.36], [51, 2.77], [59, 4.27], [66.8, 7.79],
      [62.5, 4.96], [55.6, 2.76], [48, 1.63]], -7.78, .62, .08, swept);
    terrace('brass', [[47, .69], [55, 2.02], [61, 3.93], [55, 1.82], [47, .49]], -7.9, .22, .025, swept);
    terrace('ivory', [[51, -1.27], [54, -.8], [63, .05], [72, 2.87],
      [68, .41], [61, -1.22], [55, -1.62]], -6, 2.1, .11, swept);
    for (let j = 0; j < 7; j++) {
      const x = 25 + j * 5.2;
      block('slate', .7, 3 - j * .16, .5, x, -2.75 + j * .05, -3.8, { ...swept, wash: [-4.5, .7, 0] });
    }
    for (const x of [31, 41, 51]) {
      terrace('keel', [[x-1.8, -3.4], [x+1.8, -3.4], [x+1.2, -6], [x-1.2, -6]], -5.4, 5, .12, swept);
      strip(candle, 1.6, .12, 3, side * x, -6.03, -8, { path: sweep });
    }

    // Aprons beside the runway carry the couriers already home.
    terrace('slate', [[8.75, -4.1], [21.5, -4.1], [21.5, -3.3], [8.75, -3.3]], 9.4, 12, .12);
    terrace('keel', [[8.75, -5], [19, -5], [20.8, -4.1], [8.75, -4.1]], 8.6, 11, .1);
    block('brass', 12.7, .07, .1, 15.1, -3.32, 9.43);
    strip(amber, 11.4, .13, .1, side * 15.1, -3.72, 9.43, { pane: .95 });
    strip(candle, .1, .08, 9.6, side * 21.3, -3.24, 4.4, { pane: 1.2, aft: 1 });
    block('steel', 1.85, .24, 2.3, 14.8, -3.19, 4.6);
    block('bronze', .6, .39, 1.04, 14.8, -2.9, 4.6);
    courier(side * 14.8, -2.55, 4.6, .62, side * -.35);
    for (const [x, y, z, size] of [[12.4, -3, -.8, 1.2], [21.4, -3, -.8, 1.2], [5.2, 8.9, -5, .8], [17.2, 8.9, -5, .8]]) {
      block('steel', .56, .29, .4, x, y - .2, z);
      strip(amber, .5, .16, .3, side * x, y, z);
      glow(side * x, y, z + .3, size, flame, .3);
    }
    for (const [x, base, tip] of [[21.4, 3.9, 8.16], [8.2, 12.6, 17.3], [35, 2.5, 5.44]]) {
      block('steel', .26, tip - base, .26, x, (base + tip) / 2, -13);
      strip([1.5, 1.35, 1.1], .3, .3, .3, side * x, tip, -13);
      glow(side * x, tip, -12.6, .8, [1, .9, .72], .5);
    }
  }
  // The underside clears the 4 m arches all the way to the rose window.
  box('hull', 9.6, 3.5, 14, 0, 5.95, -14);
  slab('slate', [[-4.6, 6.6], [4.6, 6.6], [3.4, 8.5], [-3.4, 8.5]], -4.4, 12, .14, { wash: [6.8, .6, 0] });

  // The lower hull steps in toward a keel, completing the bird below deck.
  box('keel', 44, 1.2, 21, 0, -4.4, -11.5, { wash: [-5, .3, 0] });
  slab('keel', [[-21, -4.9], [21, -4.9], [15.5, -7.9], [-15.5, -7.9]], -2.4, 18, .2, { wash: [-7.8, .35, 0] });
  slab('city', [[-13, -7.7], [13, -7.7], [8, -11.2], [-8, -11.2]], -5, 13, .2, { wash: [-11, .4, 0] });
  strip(amber, 30, .22, .1, 0, -7.55, -2.36, { pane: .8 });
  strip(candle, 13.6, .2, .1, 0, -10.8, -4.96, { pane: .8 });
  const keel = (name, w, top, tip, front, depth) =>
    slab(name, [[-w, top], [0, top + 1.6], [w, top], [w * .34, top - 6], [0, tip], [-w * .34, top - 6]], front, depth, .12, { point: [-13.6, -25] });
  keel('ivory', 3.5, -10.9, -23.6, -7.4, 3.4);
  keel('brass', 1.9, -10.6, -25, -7, 4.2);
  keel('lapis', .62, -11.4, -18, -6.8, 4.6);
  for (const side of sides) {
    for (let j = 0; j < 3; j++) {
      slab(j % 2 ? 'steel' : 'ivory', mirrored(side, [[2.6 + j * 2.1, -10.6 + j * .9], [4.4 + j * 2.2, -10 + j],
        [6.9 + j * 2.5, -15.8 + j * 1.9], [3.8 + j * 2, -13.6 + j * 1.1]]), -8.2 - j * .8, .5, .1);
    }
  }

  // Dais and courier at the end of the route.
  for (const [name, radius, height, y] of [
    ['shadow', 3.2, .14, -2.93], ['brass', 3.12, .06, -2.84], ['slate', 3.03, .2, -2.72],
    ['lapis', 2.86, .1, -2.57], ['steel', 1.9, .08, -2.5],
  ]) add(name, new THREE.CylinderGeometry(radius, radius, height, 48), { at: [0, y, -12.4] });
  lamp(candle, new THREE.CylinderGeometry(3.06, 3.06, .05, 48, 1, true), { at: [0, -2.61, -12.4] });
  lamp(ice, new THREE.RingGeometry(1.95, 2.2, 48).rotateX(-Math.PI / 2), { at: [0, -2.51, -12.4] });
  courier(0, -1.6, -12.3, 1, 0);

  // Runway. Slabs, joints and pools of light are drawn by its surface.
  box('deck', 15.7, .5, 54, 0, DECK - .25, 11, { wash: [0, 0, 1] });
  box('keel', 13.6, .5, 40, 0, -3.72, 17.6);
  slab('slate', [[-8.05, -3.62], [8.05, -3.62], [8.05, -2.94], [-8.05, -2.94]], LIP + .45, .9, .14);
  strip(amber, 14.4, .15, .06, 0, -3.27, LIP + .46, { pane: .6 });
  for (const side of sides) {
    box('slate', .5, .3, 54, side * 7.72, -2.93, 11);
    box('brass', .07, .05, 54, side * 7.44, -2.965, 11);
    strip(candle, .1, .05, 53, side * 7.72, -2.765, 11, { pane: 2, aft: 1 });
    box('brass', .05, .02, 37, side * 4.09, DECK + .004, 19);
    box('brass', .05, .02, 37, side * 4.78, DECK + .004, 19);
    box('brass', .09, .02, 9.4, side * .5, DECK + .004, -5);
    box('hull', .8, .9, 38, side * 5.4, -3.95, 18.6);
    for (let j = 0; j < 4; j++) box('ivory', .5, .02, 2.6, side * (.95 + j * .86), DECK + .004, 35.6);
  }
  for (let j = 0; j < 7; j++) box('slate', 14.6, .5, .5, 0, -4.05, 4 + j * 5.4);
  for (let j = 0; j < 8; j++) box('brass', .12, .02, 1.5, 0, DECK + .004, 4 + j * 3.7);
  for (let i = 0; i < ROWS; i++) {
    const z = (i + .5) * PITCH;
    for (const side of sides) {
      box('bronze', .56, .05, .92, side * 4.435, -2.975, z);
      strip(amber, .42, .07, .78, side * 4.435, -2.935, z, { phase: i / ROWS });
      glow(side * 4.435, -2.86, z, .8, flame, .2, i / ROWS);
    }
  }
  // Free-flying markers carry the same two lines out along the approach.
  for (let i = 0; i < MARKERS.pairs; i++) {
    const z = MARKERS.first + i * MARKERS.pitch, phase = z / LIP;
    for (const side of sides) {
      const x = side * MARKERS.x;
      add('ivory', new THREE.OctahedronGeometry(1).scale(.2, .62, .34), { at: [x, -3.5, z] });
      add('brass', new THREE.OctahedronGeometry(1).scale(.5, .07, .2), { at: [x, -3.34, z] });
      strip(amber, .26, .08, .5, x, -2.96, z, { phase });
      glow(x, -2.92, z, .75, flame, .3, phase);
    }
  }

  function courier(x, y, z, scale, yaw) {
    const place = geometry => geometry.scale(scale, scale, scale).rotateY(yaw);
    const at = [x, y, z];
    add('ivory', place(new THREE.SphereGeometry(1, 14, 9).scale(.62, .34, 1.25)), { at });
    add('lapis', place(new THREE.SphereGeometry(1, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2).scale(.46, .42, .72).translate(0, .14, .2)), { at });
    add('brass', place(new THREE.OctahedronGeometry(1).scale(.2, .14, 1.9).translate(0, -.24, .2)), { at });
    for (const side of sides) {
      for (let k = 0; k < 2; k++) {
        const skin = [], edge = [], cuts = 9;
        const section = t => {
          const u = side * (.35 + (2.5 - k * .5) * t);
          const h = -.12 - k * .2 + .95 * t * t - .5 * Math.sin(t * Math.PI) * (.6 + k * .3);
          const sweepBack = -.35 - k * .4 - 1.1 * t * t, chord = (1.15 - k * .2) * (1 - t) ** .7 + .02;
          return [[u, h, sweepBack + chord], [u, h + .07 * (1 - t), sweepBack], [u, h, sweepBack - chord * .8]];
        };
        for (let i = 0; i < cuts; i++) {
          const a = section(i / cuts), b = section((i + 1) / cuts);
          for (const [p, q, r, s] of [[a[0], b[0], a[1], b[1]], [a[1], b[1], a[2], b[2]], [a[2], b[2], a[0], b[0]]]) {
            const quad = side > 0 ? [p, q, r, r, q, s] : [p, r, q, q, r, s];
            skin.push(...quad.flat());
          }
          edge.push(new THREE.Vector3(...a[0]));
        }
        edge.push(new THREE.Vector3(...section(1)[0]));
        const wing = new THREE.BufferGeometry();
        wing.setAttribute('position', new THREE.Float32BufferAttribute(skin, 3));
        wing.computeVertexNormals();
        add('ivory', place(wing), { at });
        add('brass', place(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(edge), 9, .035, 4)), { at });
      }
      lamp(ice, place(new THREE.BoxGeometry(.5, .06, .08).translate(side * .75, -.2, -1.1)), { at });
    }
  }

  const berth = new THREE.Mesh(solids.build(), berthSurface());
  berth.name = 'Berth';
  const lights = new THREE.Mesh(lamps.build(), lampMaterial(clock));
  lights.name = 'Paired approach lights';
  station.add(berth, lights, halos(spots, clock), crystals(clock));

  function update(time) {
    if (Number.isFinite(time)) clock.value = time;
  }
  return { update };
}

// A band between two matching profiles, facing the pilot. Different depths
// lay it along the splay.
function ribbon(inner, outer, near = 0, far = near) {
  const points = [];
  for (let i = 0; i < inner.length - 1; i++) {
    const [a, b, c, d] = [[...inner[i], far], [...inner[i+1], far], [...outer[i], near], [...outer[i+1], near]];
    points.push(...a, ...b, ...c, ...c, ...b, ...d);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  geometry.computeVertexNormals();
  return geometry;
}
