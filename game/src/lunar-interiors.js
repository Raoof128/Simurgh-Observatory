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
const bone = 0xe0dfd6, panel = 0xb7b9b6, alloy = 0x8a9091;
const charcoal = 0x2e3336, ceramic = 0x121619, vermilion = 0xc44728;

const vertexShader = /* glsl */ `
  attribute float bay;
  uniform float power;
  varying vec4 circuit;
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
    // Mirror the protected lamp away from the service cover at each end.
    circuit = vec4(bay * .57, step(.5, fract(bay * .41 + .19)), voltage, sign(instanceMatrix[3].x));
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
  varying vec4 circuit;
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
  // Only this path adds the moving pump behind the glass.
  #if defined(USE_SHADOWMAP) && !defined(TONE_MAPPING)
    varying vec2 rotor;

    vec3 airPump(vec3 room, vec2 mouth, vec2 slope, float pixel, float light) {
      // Closest approach to the cylindrical shroud along the sightline.
      // Reuse that depth for the projecting spindle inside the intake.
      float approach = -dot(mouth, slope) / max(.0001, dot(slope, slope));
      float barrel = length(mouth + slope * clamp(approach, 0., .32));
      vec3 enamel = mix(vec3(.016, .019, .021), vec3(.43, .426, .385), light);
      vec3 seal = mix(vec3(.006), vec3(.052, .054, .05), light);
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
      vec3 bearing = vec3(.54, .19, .04);
      vec3 paddle = enamel * (.052 + .12 * top + .33 * smoothstep(-.12, .13, blade));
      paddle += bearing * max(0., .21 - .54 * r);
      vec3 duct = vec3(.003, .007, .013) + paddle * vane;
      duct = mix(duct, enamel * (.35 - .31 * top), smoothstep(.448 - pixel, .448 + pixel, r));

      // The amber bearing cap stays lit on the protected air circuit.
      float axle = length(mouth + slope * clamp(approach, .038, .16));
      float cap = length(mouth + .038 * slope);
      duct = mix(duct, seal, 1. - smoothstep(.141 - pixel, .141 + pixel, axle));
      duct = mix(duct, seal + bearing, 1. - smoothstep(.047 - pixel, .047 + pixel, cap));
      vec3 lip = mix(seal, enamel * (.22 + .78 * top), smoothstep(.515 - pixel, .515 + pixel, radius));
      vec3 face = mix(duct, lip, smoothstep(.486 - pixel, .486 + pixel, radius));
      vec3 shell = enamel * (.062 + .19 * top);
      face = mix(face, shell, smoothstep(.613 - pixel, .613 + pixel, radius));
      return mix(face, room, smoothstep(.62 - pixel, .62 + pixel, barrel));
    }
  #endif

  // Only the live service column exposes its drawers. Closed cabinets
  // shield adjacent drives, leaving an uninterrupted face in the wash.
  vec3 drives(vec2 p, vec3 tint, float pixel) {
    vec2 pitch = vec2(.95, .305);
    vec2 lane = p / pitch;
    vec2 cell = (fract(lane) - .5) * pitch;
    float wash = .11 + .89 * smoothstep(.21, 2.1, p.y);
    float code = fract(dot(floor(lane), vec2(.37, .61)) + circuit.x);
    float drawer = band(cell.y, .135, pixel) * band(cell.x, .408, pixel);
    float vent = band(cell.x - .093, .225, pixel) * band(cell.y, .067, pixel);
    vec3 rack = vec3(.006, .008, .009) + tint * wash * .082 * drawer * (1. - .9 * vent);
    float led = band(cell.x + .302, .036, pixel) * band(cell.y, .015, pixel);
    // The data lamps die before the ceiling strips finish dimming.
    float activity = circuit.z * (.64 + .19 * sin(clockTime * 1.28 + code * 13.));
    vec3 status = mix(vec3(.12, .77, .88), vec3(1., .41, .079), step(.79, code));
    rack += led * activity * status * 2.2;
    float door = band(cell.x, .456, pixel) * band(p.y - 1.15, .76, pixel);
    float pull = band(cell.x + .327, .033, pixel) * band(p.y - 1.02, .156, pixel);
    vec3 cover = tint * (.015 + .36 * door * wash * (1. - .92 * pull));
    float closed = step(.57, fract(.39 * floor(lane.x) + circuit.x));
    return mix(rack, cover, closed);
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
    vec3 lamp = mix(vec3(.86, .93, .94), vec3(1., .89, .74), warm);
    float inset = smoothstep(0., .23, hit.z);
    float falloff = 1. - .58 * smoothstep(.48, limits.z, hit.z);
    vec3 lit;
    if (exitTime.y <= min(exitTime.x, exitTime.z)) {
      float joint = band(hit.z - 1.74, .026, pixel);
      if (ray.y > 0.) {
        // Route the dark cable tray to the pump side, clear of the
        // flush diffuser over the service aisle.
        float across = hit.x * (1. - 2. * warm);
        float tray = band(across + .95, .39, pixel);
        float cable = band(abs(across + .95) - .18, .065, pixel);
        float strip = band(across - .47, .14, pixel) * band(hit.z - 1.21, .86, pixel);
        float pool = 1. / (1. + 11. * (across - .47) * (across - .47));
        lit = lamp * (.085 + .21 * pool) * (1. - .78 * joint);
        lit = mix(lit, vec3(.009 + .036 * cable), tray) + lamp * 1.44 * strip;
      } else {
        float track = band(abs(hit.x) - .79, .028, pixel);
        lit = lamp * (.071 + .064 * track) * (1. - joint * .56);
      }
    } else {
      bool rear = exitTime.z <= exitTime.x;
      float across = rear ? hit.x + limits.x : hit.z;
      lit = drives(vec2(across, hit.y + limits.y), lamp, pixel);
      float coving = band(hit.y - .90, .026, pixel);
      float duct = band(hit.y + .74, .10, pixel);
      lit = mix(lit, lamp * .65, coving);
      lit = mix(lit, vec3(.013, .015, .016), duct);
      // Occlusion where a cabinet meets the return wall and plinth.
      float corner = rear ? limits.x - abs(hit.x) : limits.z - hit.z;
      lit *= .35 + .65 * smoothstep(0., .30, min(corner, hit.y + limits.y));
    }
    lit *= inset * falloff;
    // A physical service rail stands partway down the virtual aisle. At
    // grazing angles the ray can hit the side wall before reaching it.
    vec3 crossSection = entry + ray * (.81 / max(.001, ray.z));
    float post = crossSection.x + mix(1.27, -1.27, warm);
    float mullion = band(post, .121, pixel);
    float rail = band(crossSection.y + .49, .068, pixel);
    float edge = band(crossSection.y + .438, .015, pixel);
    // The protected air circuit keeps a narrow amber service light after
    // shutdown. Earthshine still silhouettes the unpowered rail.
    vec3 cold = vec3(.004, .006, .008);
    float recess = smoothstep(0., .18, min(1.83 - abs(opening.x), .84 - abs(opening.y)));
    float lightLevel = circuit.z * (.17 + .83 * recess);
    vec3 color = mix(cold, lit, lightLevel);
    float glassPixel = max(.001, .5 * length(fwidth(opening)));
    #if defined(USE_SHADOWMAP) && !defined(TONE_MAPPING)
      // One warm pump bay per gallery. The service rail carries its weight
      // and crosses the lower edge of the housing in front of the blades.
      if (warm > .5 && hit.z >= .81) {
        vec2 slope = ray.xy / max(.001, ray.z);
        // Scale the entire pump profile to a 580 mm service unit. The
        // slope is dimensionless and stays fixed under uniform scaling.
        const float scale = 1.24 / .58;
        vec2 mouth = crossSection.xy + .06 * slope - vec2(.535, -.171);
        color = airPump(color, mouth * scale, slope, glassPixel * scale, lightLevel);
      }
    #endif
    vec3 ceramic = cold * .5 + lamp * (.018 + .27 * edge) * lightLevel;
    color = mix(color, ceramic, max(mullion, rail) * step(.81, hit.z));
    float safety = band(opening.x + circuit.w * 1.39, .16, glassPixel)
                 * band(opening.y + .73, .022, glassPixel);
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
    function trim(color, cx, cy, cz, w, h, d, turn = 0) {
      part.position.set(cx, cy, cz);
      part.rotation.z = turn;
      part.scale.set(w, h, d);
      part.updateMatrix();
      frames.push([color, part.matrix.clone().premultiply(pose)]);
    }
    const width = count * pitch;
    if (yaw === 0) {
      // Carry the outer room on a cantilever. Its leg sits behind the
      // coolant return and the knee clears the west hangar approach by
      // more than four metres above deck level.
      const tip = -width / 2, leg = -.21, span = leg - tip;
      trim(charcoal, leg, -7.59, -1.4, 1.14, 1.24, 1.12);
      trim(alloy, leg, -6.93, -1.4, .977, .123, 1.03);
      trim(ceramic, leg, -4.405, -1.4, .73, 5.04, .855);
      trim(panel, leg - .12, -4.411, -.952, .44, 4.82, .066);
      trim(charcoal, leg, -1.66, -1.4, .86, .635, 1.05);
      for (const depth of [-1.4, -.48]) {
        trim(alloy, tip + span / 2, -1.204, depth, span + .29, .334, .43);
      }
      trim(charcoal, tip, -1.69, -.94, .38, .68, 1.34);
      trim(panel, tip + span / 2, -2.27, -1.4, Math.hypot(span, 2.10),
        .31, .34, -Math.atan2(2.10, span));
    }
    trim(charcoal, 0, 0, -.84, width, 2.13, 2.75);
    trim(ceramic, 0, 0, .56, width, 1.94, .056);
    trim(ceramic, 0, -.961, .57, width, .198, .32);
    // The access end faces the landing pad on both long galleries.
    // Fold its removable cover around the corner, leaving the other
    // end of the glass shaded by a single cantilevered sun hood.
    const hand = yaw < 0 ? 1 : -1;
    const end = hand * width / 2;
    const cover = yaw === 0 ? .89 : yaw < 0 ? 1.41 : 1.14;
    trim(bone, end - hand * cover / 2, -.005, .72, cover, 2.09, .42);
    trim(panel, end + hand * .083, -.005, -.65, .166, 2.09, 3.11);
    trim(charcoal, end + hand * .165, -.12, -.935, .05, 1.31, 1.82);
    trim(alloy, end + hand * .178, -.15, -.84, .058, 1.15, 1.55);
    trim(ceramic, end - hand * .32, .47, .943, .39, .125, .035);
    trim(vermilion, end - hand * .32, .45, .97, .275, .072, .04);
    const span = width - cover - .04;
    trim(bone, hand * (span - width) / 2, .95, .77, span, .2, .59);
    // A junction box below the sill feeds the exposed cable tray.
    trim(ceramic, 0, -1.191, .085, width - .05, .28, .89);
    trim(panel, end - hand * .94, -1.234, .293, 1.51, .39, .702);
    trim(vermilion, end - hand * 1.53, -1.234, .65, .078, .29, .022);
    for (let i = 0; i <= count; i++) {
      const joint = i * pitch - width / 2;
      trim(charcoal, joint, -1.49, -.48, .26, 1, .47);
      if (i > 0 && i < count) trim(alloy, joint, 0, .62, .12, 1.75, .19);
    }
    for (let i = 0; i < count; i++) {
      const dx = (i - (count - 1) / 2) * pitch;
      part.matrix.makeTranslation(dx, 0, .60);
      panes.setMatrixAt(index++, part.matrix.premultiply(pose));
    }
  }
  const hull = new THREE.InstancedMesh(new THREE.BoxGeometry(),
    new THREE.MeshStandardMaterial({ metalness: .28, roughness: .66 }), frames.length);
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
