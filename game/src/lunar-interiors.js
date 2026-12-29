import * as THREE from 'three';
import { lunarEarthGLSL } from './lunar-terrain.js';
import { earthRadius, lunarSunDirection } from './lunar-light.js';

// The galleries sit above the coolant trunks, on the far side of the rails.
// Leave the north-east bank uncovered to frame Earth from the arrival pad.
const galleries = [
  [-15.45, 5.72, -4, Math.PI / 2, 3],
  [15.45, 5.72, -4, -Math.PI / 2, 3],
  // Offset the port gallery one bay to reveal the outer radiator pair.
  [-13.06, 7.57, -14.99, 0, 2],
];
const pitch = 3.96;
const glassWidth = 3.66, glassHeight = 1.68;

const vertexShader = /* glsl */ `
  attribute float bay;
  uniform float power;
  varying vec3 circuit;
  varying vec2 opening;
  varying vec3 sight;
  varying vec3 earth;
  varying vec3 solar;
  #ifdef USE_SHADOWMAP
    uniform float clockTime;
    varying vec2 rotor;
  #endif
  uniform vec3 sunlight;
  ${lunarEarthGLSL}
  void main() {
    mat4 basis = modelMatrix * instanceMatrix;
    vec4 world = basis * vec4(position, 1.);
    // Units are metres. The panes use rigid transforms, so transposing the
    // rotation converts the camera ray to each bay's own coordinate system.
    sight = (world.xyz - cameraPosition) * mat3(basis);
    earth = lunarEarth() * mat3(basis);
    solar = sunlight * mat3(basis);
    opening = position.xy;
    // Power drops first above the core and runs out along both trunks in
    // lockstep. Derive this once per vertex from the shared battery fade.
    float delay = .52 * smoothstep(-14.39, 0., instanceMatrix[3].z);
    float voltage = smoothstep(.52 - delay, 1. - delay, power);
    circuit = vec3(bay * .57, step(.5, fract(bay * .41 + .19)), voltage);
    #ifdef USE_SHADOWMAP
      // The relay transfers the pumps before isolation. Their speed follows
      // the motion clock only, never the voltage on Vesper's storage bus.
      float angle = clockTime * 1.14 + circuit.x;
      rotor = vec2(cos(angle), sin(angle));
    #endif
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 limits;
  uniform float clockTime;
  varying vec3 circuit;
  varying vec2 opening;
  varying vec3 sight;
  varying vec3 earth;
  varying vec3 solar;

  float band(float distanceFromCentre, float width, float pixel) {
    // Preserve the flux of a narrow diode as it recedes below a pixel.
    float span = max(width, pixel);
    return (width / span) * (1. - smoothstep(span - pixel, span + pixel, abs(distanceFromCentre)));
  }

  // The High path renders a shadowed linear scene before the output pass.
  // Low and direct-to-screen fallback keep the original glass shader.
  #if defined(USE_SHADOWMAP) && !defined(TONE_MAPPING)
    varying vec2 rotor;

    vec3 airPump(vec3 room, vec2 mouth, vec2 slope, float pixel, float light) {
      // Closest approach to the cylindrical shroud along the sightline.
      // Reuse that depth for the projecting spindle inside the intake.
      float approach = -dot(mouth, slope) / max(.0001, dot(slope, slope));
      float barrel = length(mouth + slope * clamp(approach, 0., .32));
      vec3 enamel = mix(vec3(.021, .038, .058), vec3(.54, .51, .40), light);
      vec3 brass = mix(vec3(.049, .029, .014), vec3(.58, .25, .078), light);
      vec2 foot = mouth + .12 * slope;
      float seat = band(abs(foot.x) + .44 * foot.y - .274, .068, pixel)
                 * band(foot.y + .49, .161, pixel);
      room = mix(room, enamel * .57, seat);
      if (barrel > .62 + pixel) return room;

      // The ceramic lip occludes the blade tips at a different depth
      // from the drum. The exposed return is darkest under the overhang.
      float radius = length(mouth);
      vec2 p = mouth + .16 * slope;
      float r = length(p);
      vec2 local = vec2(dot(p, rotor), dot(p, vec2(-rotor.y, rotor.x)));
      // Preserve the leading and trailing edges when folding the four
      // vanes so the highlight travels with the pitch of each blade.
      vec2 sweep = local + (1.05 * r) * vec2(local.y, -local.x);
      float blade = abs(sweep.x) > abs(sweep.y) ? sweep.y * sign(sweep.x) : -sweep.x * sign(sweep.y);
      float vane = 1. - smoothstep(-pixel, pixel, abs(blade) - .41 * r);
      float top = clamp(.51 + .83 * mouth.y - .31 * mouth.x, .0, 1.);
      vec3 bearing = vec3(.57, .18, .032);
      vec3 paddle = enamel * (.095 + .25 * top + .61 * smoothstep(-.12, .13, blade));
      paddle += bearing * max(0., .21 - .54 * r);
      vec3 duct = vec3(.003, .007, .013) + paddle * vane;
      duct = mix(duct, enamel * (.35 - .31 * top), smoothstep(.448 - pixel, .448 + pixel, r));

      // The amber bearing cap stays lit on the protected air circuit.
      float axle = length(mouth + slope * clamp(approach, .038, .16));
      float cap = length(mouth + .038 * slope);
      duct = mix(duct, brass * .29, 1. - smoothstep(.141 - pixel, .141 + pixel, axle));
      duct = mix(duct, brass + bearing, 1. - smoothstep(.096 - pixel, .096 + pixel, cap));
      vec3 lip = enamel * (.28 + .72 * top) + brass * band(radius - .57, .02, pixel);
      vec3 face = mix(duct, lip, smoothstep(.486 - pixel, .486 + pixel, radius));
      vec3 shell = enamel * (.062 + .19 * top) + brass * band(barrel - .592, .025, pixel);
      face = mix(face, shell, smoothstep(.613 - pixel, .613 + pixel, radius));
      return mix(face, room, smoothstep(.62 - pixel, .62 + pixel, barrel));
    }
  #endif

  // Recessed cold aisles. The slot seams, data lamps and long lock rails
  // share a coordinate system, including when the ray turns onto a side wall.
  vec3 drives(vec2 p, vec3 tint, float pixel) {
    vec2 lane = p / vec2(.76, .235);
    vec2 cell = (fract(lane) - .5) * vec2(.76, .235);
    float rail = band(abs(cell.x) - .35, .024, pixel);
    float module = band(cell.y, .092, pixel) * band(cell.x, .31, pixel);
    float vent = band(cell.x - .069, .17, pixel) * band(cell.y, .053, pixel);
    float bevel = band(cell.y - .073, .012, pixel) * band(cell.x, .30, pixel);
    float led = band(cell.x + .20, .057, pixel) * band(cell.y, .024, pixel);
    float code = fract(dot(floor(lane), vec2(.37, .61)) + circuit.x);
    // The data lamps die before the ceiling strips finish dimming.
    float activity = circuit.z * (.64 + .19 * sin(clockTime * 1.28 + code * 13.));
    float wash = smoothstep(.3, 2., p.y);
    vec3 plate = vec3(.008, .014, .023) + vec3(.023, .041, .068) * module * (1. - .94 * vent);
    plate += tint * (.023 + .26 * wash) * (bevel + .51 * rail + .17 * module);
    plate += vec3(.11, .049, .016) * rail * wash;
    vec3 status = mix(vec3(.07, .78, 1.), vec3(1., .35, .048), step(.73, code));
    return plate + led * activity * status * 3.3;
  }

  void main() {
    // Each ray starts INSIDE the room, on its glazing. Take the nearest
    // positive exit through a wall, the ceiling, the floor or the far rack.
    vec3 ray = normalize(vec3(sight.xy, -sight.z));
    vec3 entry = vec3(opening, 0.);
    vec3 exitTime = (limits - sign(ray) * entry) / max(abs(ray), vec3(.00001));
    float depth = min(exitTime.z, min(exitTime.x, exitTime.y));
    vec3 hit = entry + depth * ray;
    float pixel = clamp(.60 * length(fwidth(hit)), .001, .14);
    float warm = circuit.y;
    vec3 lamp = mix(vec3(.21, .72, 1.), vec3(1., .53, .17), warm);
    float inset = smoothstep(0., .23, hit.z);
    float falloff = 1. - .58 * smoothstep(.48, limits.z, hit.z);
    vec3 lit;
    if (exitTime.y <= min(exitTime.x, exitTime.z)) {
      float railDistance = abs(hit.x) - 1.18;
      float strip = band(railDistance, .061, pixel);
      float baffle = band(fract(hit.z * 1.5) - .5, .065, pixel * 1.5);
      if (ray.y > 0.) {
        // The two suspended bars share a central ladder of copper busways.
        float tray = band(hit.x, .49, pixel);
        float wire = band(abs(abs(hit.x) - .26) - .105, .042, pixel);
        float pool = 1. / (1. + 25. * railDistance * railDistance);
        lit = vec3(.02, .033, .052) * (1. - .81 * tray);
        lit += vec3(.26, .092, .025) * wire;
        lit += lamp * (.18 * pool + 2.45 * strip);
        lit = mix(lit, vec3(.015, .022, .032), baffle);
      } else {
        float track = band(abs(hit.x) - .79, .028, pixel);
        lit = vec3(.033, .052, .072) * (1. - baffle * .56);
        lit += lamp * (.19 * strip + .53 * track);
      }
    } else {
      bool rear = exitTime.z <= exitTime.x;
      float across = rear ? hit.x + limits.x : hit.z;
      lit = drives(vec2(across, hit.y + limits.y), lamp, pixel);
      float coving = band(hit.y - .90, .069, pixel);
      float duct = band(hit.y + .74, .10, pixel);
      lit = mix(lit, lamp * 1.68, coving);
      lit = mix(lit, vec3(.015, .029, .042), duct);
      // Occlusion where a cabinet meets the return wall and plinth.
      float corner = rear ? limits.x - abs(hit.x) : limits.z - hit.z;
      lit *= .35 + .65 * smoothstep(0., .30, min(corner, hit.y + limits.y));
    }
    lit *= inset * falloff;
    // A physical service rail stands partway down the virtual aisle. At
    // grazing angles the ray can hit the side wall before reaching it.
    vec3 crossSection = entry + ray * (.81 / max(.001, ray.z));
    float post = crossSection.x + mix(.72, -.72, warm);
    float mullion = band(post, .081, pixel);
    float rail = band(crossSection.y + .42, .045, pixel);
    float trim = band(post + .065, .012, pixel) + band(crossSection.y + .39, .012, pixel);
    // The protected air circuit keeps a narrow amber service light after
    // shutdown. Earthshine still silhouettes the unpowered rail.
    vec3 cold = vec3(.004, .009, .019);
    float recess = smoothstep(0., .18, min(1.83 - abs(opening.x), .84 - abs(opening.y)));
    float lightLevel = circuit.z * (.17 + .83 * recess);
    vec3 color = mix(cold, lit, lightLevel);
    float glassPixel = max(.001, .5 * length(fwidth(opening)));
    #if defined(USE_SHADOWMAP) && !defined(TONE_MAPPING)
      // One warm pump bay per gallery. The service rail carries its weight
      // and crosses the lower edge of the housing in front of the blades.
      if (warm > .5 && hit.z >= .81) {
        vec2 slope = ray.xy / max(.001, ray.z);
        vec2 mouth = crossSection.xy + .06 * slope - vec2(.06, .19);
        color = airPump(color, mouth, slope, glassPixel, lightLevel);
      }
    #endif
    vec3 bronze = vec3(.002, .004, .007) + trim * vec3(.43, .20, .061) * (.065 + .935 * lightLevel);
    color = mix(color, bronze, max(mullion, rail) * step(.81, hit.z));
    float safety = band(opening.x + 1.39, .16, glassPixel) * band(opening.y + .73, .022, glassPixel);
    color += vec3(.86, .32, .055) * safety;
    // The same Z reversal that takes us into the virtual aisle is the
    // mirror ray out of a flat pane. Both glints remain when power fails.
    float fresnel = .04 + .96 * pow(1. - clamp(ray.z, 0., 1.), 5.);
    vec3 disc = (ray - earth) / ${earthRadius};
    float radius = length(disc);
    float day = smoothstep(-.18, .38, dot(disc, solar));
    float reflectedEarth = (1. - smoothstep(.84, 1.16, radius)) * (.14 + day);
    float reflectedSun = 1. - smoothstep(.0, .041, length(ray - solar));
    vec3 sky = vec3(.009, .016, .032);
    sky += vec3(.12, .57, 1.1) * reflectedEarth;
    sky += vec3(4., 3.42, 2.41) * reflectedSun;
    color = mix(color, sky, fresnel);
    gl_FragColor = vec4(color, 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function createLunarInteriors(parent) {
  const rooms = galleries.reduce((total, row) => total + row[4], 0);
  const power = { value: 1 }, clockTime = { value: 0 };
  const glass = new THREE.PlaneGeometry(glassWidth, glassHeight);
  const ids = Float32Array.from({ length: rooms }, (_, i) => i);
  glass.setAttribute('bay', new THREE.InstancedBufferAttribute(ids, 1));
  const material = new THREE.ShaderMaterial({
    vertexShader, fragmentShader,
    uniforms: {
      limits: { value: new THREE.Vector3(1.90, 1.034, 2.65) },
      sunlight: { value: lunarSunDirection }, power, clockTime,
    },
  });
  const panes = new THREE.InstancedMesh(glass, material, rooms);
  panes.name = 'Cold aisle observation glass';
  const frames = [];
  const part = new THREE.Object3D();
  let index = 0;
  for (const [x, y, z, yaw, count] of galleries) {
    const pose = new THREE.Matrix4().makeRotationY(yaw).setPosition(x, y, z);
    function trim(paint, cx, cy, cz, w, h, d, turn = 0) {
      part.position.set(cx, cy, cz);
      part.rotation.z = turn;
      part.scale.set(w, h, d);
      part.updateMatrix();
      frames.push([paint, part.matrix.clone().premultiply(pose)]);
    }
    // Shared jambs carry the continuous pressure shell onto the coolant
    // deck. Reuse the saved instances for the two exposed return grilles.
    const width = count * pitch;
    if (yaw === 0) {
      // Carry the outer room on a cantilever. Its leg sits behind the
      // coolant return and the knee clears the west hangar approach by
      // more than four metres above deck level.
      const tip = -width / 2, leg = -.21, span = leg - tip;
      trim(0x283a50, leg, -7.59, -1.4, 1.14, 1.24, 1.12);
      trim(0xad7646, leg, -6.93, -1.4, .977, .123, 1.03);
      trim(0x405674, leg, -4.405, -1.4, .633, 5.04, .855);
      trim(0xb7c0bd, leg, -4.411, -.952, .212, 4.82, .066);
      trim(0x17334e, leg, -1.66, -1.4, .86, .635, 1.05);
      for (const depth of [-1.4, -.48]) {
        trim(0x516479, tip + span / 2, -1.204, depth, span + .29, .334, .43);
      }
      trim(0x17334e, tip, -1.69, -.94, .38, .68, 1.34);
      trim(0xd2d1bd, tip + span / 2, -2.27, -1.4, Math.hypot(span, 2.10),
        .237, .34, -Math.atan2(2.10, span));
    }
    trim(0x17334e, 0, 0, -.84, width, 2.13, 2.75);
    trim(0x0c1823, 0, 0, .56, width - .10, 1.82, .056);
    for (const side of [-1, 1]) {
      trim(0xb28751, 0, side * .95, .62, width, .087, .29);
      const end = side * width / 2;
      trim(0x091623, end + side * .03, 0, -.84, .08, 1.75, 2.36);
      for (let i = 0; i < 4; i++) {
        trim(0x8195a4, end + side * .095, (i - 1.5) * .39, -.84, .23, .11, 2.10, -side * .52);
      }
    }
    for (let i = 0; i <= count; i++) {
      const joint = i * pitch - width / 2;
      trim(0x435261, joint, -1.49, -.48, .25, 1, .47);
      trim(0x526778, joint, 0, .62, .205, 2.10, .34);
    }
    for (let i = 0; i < count; i++) {
      const dx = (i - (count - 1) / 2) * pitch;
      part.matrix.makeTranslation(dx, 0, .60);
      panes.setMatrixAt(index++, part.matrix.premultiply(pose));
      // Each pair of ceramic knees lands on the jambs, just proud of the glass.
      for (const side of [-1, 1]) {
        trim(0xe3dfcb, dx + side * 1.68, .65, .65, .79, .156, .19, -side * Math.PI / 4);
      }
    }
  }
  const hull = new THREE.InstancedMesh(new THREE.BoxGeometry(),
    new THREE.MeshStandardMaterial({ metalness: .48, roughness: .56 }), frames.length);
  hull.name = 'Cold aisle pressure hulls';
  hull.castShadow = hull.receiveShadow = true;
  const tint = new THREE.Color();
  frames.forEach(([paint, pose], i) => {
    hull.setMatrixAt(i, pose);
    hull.setColorAt(i, tint.setHex(paint));
  });
  parent.add(hull, panes);

  let cutoff, previous;
  return {
    update(time, phase, reduced = false) {
      const t = Number.isFinite(time) ? Math.max(0, time) : 0;
      clockTime.value = reduced ? 0 : t;
      if (phase !== 'secure') cutoff = undefined;
      else if (reduced || !previous) cutoff = t - 2;
      else cutoff ??= t;
      previous = phase;
      power.value = cutoff === undefined ? 1 :
        reduced ? 0 : 1 - THREE.MathUtils.smoothstep(t - cutoff, .29, 1.42);
    },
  };
}
