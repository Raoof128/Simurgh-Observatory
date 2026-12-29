import * as THREE from 'three';

const vertexShader = /* glsl */ `
  varying vec2 plate;
  varying vec3 toEye;
  void main() {
    vec4 view = modelViewMatrix * vec4(position, 1.);
    // Both covers use the same XY metres. The pupil is a flattened sphere,
    // so remove its axial scale when expressing the view in lens space.
    plate = position.xy;
    toEye = -view.xyz * mat3(modelViewMatrix);
    toEye.z = dot(-view.xyz, normalize(modelViewMatrix[2].xyz));
    gl_Position = projectionMatrix * view;
  }
`;

const opticalSurface = /* glsl */ `
  varying vec2 plate;
  varying vec3 toEye;
  uniform float power;
  uniform vec2 flex;

  // Pixel coverage of a narrow annulus. At the landing pad the filament
  // can be thinner than a pixel, but its energy should remain continuous.
  float ring(float r, float centre, float halfWidth, float pixel) {
    float d = abs(r - centre);
    float span = max(halfWidth, pixel);
    return halfWidth / span * (1. - smoothstep(span - pixel, span + pixel, d));
  }

  float railHeight(vec2 p) {
    return p.y + .18 * p.x;
  }
`;

const fragmentShader = opticalSurface + /* glsl */ `
  // A twelve-spoke carrier with opposing cuts like a rose engine engraving.
  // Fade each scale at its own pixel footprint to avoid a crawling dial
  // when the pilot walks toward the core.
  vec3 carrier(vec2 p, float pixel) {
    float r = length(p);
    float a = atan(p.y, abs(p.x) + .00001);
    float fine = 1. - smoothstep(.005, .015, pixel);
    float division = cos(12. * a);
    float spoke = smoothstep(.78, .98, division);
    // The pupil collar faces out, the lip of the recess faces in. Shade
    // opposite sides of their bevels under the same tilted service rail.
    float tilt = clamp(1.94 * railHeight(p), -1., 1.);
    float collar = ring(r, .343, .013, pixel);
    float lip = ring(r, .508, .012, pixel);
    float seat = collar * (1. - .36 * fine * (1. - tilt))
               + lip * (1. - .36 * fine * (1. + tilt));
    float cut = division * division;
    float chasing = ring(r, .356 + .022 * cut, .003, pixel)
                  + ring(r, .378 - .022 * cut, .003, pixel);
    float marks = ring(r, .477 - .009 * spoke, .01 + .009 * spoke, pixel);
    float ticks = marks * smoothstep(.56, .91, cos(a * 72.));
    float polish = .68 + .32 * cos(320. * r) * (1. - smoothstep(.003, .008, pixel));
    // The upper overhang casts a soft crescent on the recessed lapis.
    // Keep it on the refracted plate, behind both the winding and glass.
    float shade = smoothstep(.495, .595, r + .05 * tilt);
    vec3 indigo = vec3(.009, .022, .049) * (.58 + cut * .42) * (1. - .78 * fine * shade);
    vec3 bronze = vec3(.25, .128, .046) * (seat * polish + fine * chasing);
    return indigo + bronze + vec3(.45, .31, .16) * ticks * fine;
  }

  vec3 emitter(vec2 p, float r, float pixel) {
    // Outside the jacket even the widest filtered wire contributes nothing.
    if (r < .35 - 2. * pixel || r > .50 + 2. * pixel) return vec3(0.);

    // From the drawer the leaves cover the lower rim first. The last gap
    // sits 80 degrees round from the right, just clear of the top ferrule.
    // Use distance from that tangent so the bright bead has no angular seam.
    float offset = r - dot(p, vec2(.173648, .984808));
    float limb = clamp(1. - 1.2 * offset, 0., 1.);
    float bead = 1. - smoothstep(0., .024, offset);

    // The ring is already behind the shutters at about 68% charge. Use
    // that first part of the battery fade to cool it from below, leaving
    // the ivory arc for the blades to pinch out. No independent clock.
    float reserve = power * power;
    float edge = 1.5 * (1. - reserve * reserve);
    float exposed = smoothstep(edge - .28, edge, limb);
    float a = atan(p.y, abs(p.x) + .00001);
    float fine = 1. - smoothstep(.006, .018, pixel);
    float coil = cos(48. * a + 52. * (r - .415)) * fine;
    float clampShadow = smoothstep(.89, .995, cos(12. * a)) * fine;
    float wire = ring(r, .415, .014 + .011 * limb, pixel);
    float strand = ring(r, .415 + .005 * coil, .005 + .008 * bead, pixel);
    // Leave a dark reveal between the winding and the pupil collar.
    float returnWire = ring(r, .463, .004, pixel);
    float bed = ring(r, .425, .071, pixel);
    vec3 heat = vec3(2.86, .115, .022) * wire * (1. + .14 * coil);
    heat += mix(vec3(1.94, .52, .09), vec3(2., 2.1, 1.18), bead) * strand;
    heat += vec3(1.86, .107, .014) * returnWire;
    return exposed * (heat * (1. - .7 * clampShadow) + vec3(.36, .016, .004) * bed);
  }

  void main() {
    vec3 eye = normalize(toEye);
    vec2 ripple = sin(plate.yx * vec2(39., 31.) + plate.xy * vec2(7., -8.));
    vec3 glass = normalize(vec3(plate * .72 + flex * ripple, 1.));
    vec3 ray = refract(-eye, glass, .66);
    // Trace the same ray to two depths. The winding slides across the
    // engraved plate as the pilot walks past, even with motion disabled.
    vec2 slope = ray.xy / max(.3, -ray.z);
    // Seat the wire close to the front glass so the open lower blades
    // clear its refracted centreline from the battery extraction camera.
    vec2 wire = plate + .014 * slope;
    vec2 base = plate + .078 * slope;
    float radius = length(wire);
    float pixel = max(.00015, .5 * fwidth(radius));
    vec3 metal = carrier(base, pixel);
    vec3 light = emitter(wire, radius, pixel);

    // Analytic reflections of the service rails and a second, displaced
    // return from the back of the coating. Both remain on unpowered glass.
    vec3 reflected = reflect(-eye, glass);
    float grazing = 1. - clamp(dot(glass, eye), 0., 1.);
    float fresnel = .04 + .96 * pow(grazing, 5.);
    float y = railHeight(reflected.xy);
    float rail = ring(y, .68, .024, pixel * 1.5);
    float ghost = ring(y, .62, .008, pixel * 1.5);
    float rim = smoothstep(.5, .95, -reflected.x);
    vec3 film = mix(vec3(.26,.57,.95), vec3(.62,.38,.89), smoothstep(.03,.36,grazing));
    vec3 sheen = film * (.12 + .84 * rim + .68 * ghost);
    sheen += vec3(.82, .94, 1.) * rail * (1. - smoothstep(.21, .61, abs(reflected.x)));
    vec2 glint = (reflected.xy - vec2(-.43, .76)) * vec2(9., 24.);
    sheen += vec3(3.9, 2.47, 1.18) * exp(-dot(glint, glint)) * max(0., reflected.z);
    sheen *= fresnel;
    vec3 radiance = sheen + (metal + light * power) * (1. - fresnel);
    gl_FragColor = vec4(min(radiance, vec3(4.)), 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const pupilShader = opticalSurface + /* glsl */ `
  void main() {
    // Resolve the curve of the 300 mm radius glass between mesh vertices.
    // The outside of the dome is only 30.9 mm proud of its mounting ring.
    vec3 eye = normalize(toEye);
    float r = length(plate);
    float pixel = max(.00015, .5 * fwidth(r));
    float z = sqrt(max(.0004, .09 - r * r));
    float opening = smoothstep(.62, .985, power);
    vec2 drive = flex * opening;
    vec3 glass = normalize(vec3(.103 * plate + .42 * drive, z));
    vec3 ray = refract(-eye, glass, .66);
    vec2 slope = ray.xy / max(.3, -ray.z);

    // A floating focus group behind the fixed retaining ring. The same
    // movement that flexes the cover steers the inner stop a few degrees.
    // Loss of power turns the blades into the light before the outer seal.
    vec2 focus = plate + .091 * slope - vec2(4., 2.5) * drive;
    float turn = .37 * (1. - opening) + 7. * drive.x;
    vec2 fold = abs(focus + turn * vec2(-focus.y, focus.x));
    float octagon = max(max(fold.x, fold.y), .707107 * (fold.x + fold.y));
    float stop = mix(.034, .157, opening) + 1.8 * drive.y;
    float edge = octagon * inversesqrt(1. + turn * turn) - stop;
    float lip = ring(edge, .007, .006, pixel);
    float lower = 1. - smoothstep(-.21, .14, railHeight(focus));
    float clearance = 1. - smoothstep(.19, .271, length(plate + .033 * slope));
    vec3 blades = vec3(.014, .044, .081) * (.24 + .76 * lower);
    blades += vec3(.092, .21, .30) * lip * (.18 + .82 * lower);
    vec3 interior = vec3(.001, .002, .005)
      + blades * clearance * smoothstep(-pixel, pixel, edge);

    // Warm light from the winding catches the lower seat. Keep the blue
    // reflection on the front surface so it slips across the stop as the
    // pilot moves. The sharp return dies away at the edge of the canopy.
    float below = 1. - smoothstep(-.27, -.03, railHeight(plate));
    interior += vec3(.38, .049, .013) * ring(r, .271, .009, pixel) * below * opening;
    vec3 reflected = reflect(-eye, glass);
    float y = railHeight(reflected.xy);
    float railPixel = max(.00015, .5 * fwidth(y));
    float rail = ring(y, .55, .022, railPixel) + .45 * ring(y, .62, .006, railPixel);
    float frame = 1. - smoothstep(.04, .25, abs(reflected.x + .13));
    vec2 glint = (reflected.xy - vec2(-.17, .58)) * vec2(23., 34.);
    vec3 coating = vec3(.044, .094, .18) * rail * frame;
    coating += vec3(1.22, 1.18, 1.06) * exp(-dot(glint, glint));
    vec3 radiance = interior + coating * smoothstep(.1, .63, reflected.z);
    gl_FragColor = vec4(radiance, 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function createVesperLens() {
  const uniforms = { power: { value: 1 }, flex: { value: new THREE.Vector2() } };
  const material = new THREE.ShaderMaterial({
    name: 'Vesper • optical carrier', uniforms, vertexShader, fragmentShader,
  });
  const pupil = new THREE.ShaderMaterial({
    name: 'Vesper • recessed objective', uniforms, vertexShader, fragmentShader: pupilShader,
  });
  function update(time, power, reduced) {
    const charge = Number.isFinite(power) ? THREE.MathUtils.clamp(power, 0, 1) : 0;
    uniforms.power.value = charge;
    const slope = uniforms.flex.value;
    if (!charge || reduced || !Number.isFinite(time)) {
      slope.set(0, 0);
      return;
    }
    // A minute flex of the cover shifts its reflection, never its brightness.
    const phase = (time % 12) * Math.PI / 6;
    slope.set(Math.sin(phase), Math.sin(phase * 2)).multiplyScalar(.004 * charge);
  }
  return { material, pupil, update };
}
