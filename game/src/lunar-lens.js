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

  // A sunward glint on both pieces of glass. The two curved faces catch it
  // at different angles. Keep this passive reflection after power is lost.
  vec3 coatedGlass(vec3 ray, vec3 glass, vec3 transmitted) {
    vec2 delta = ray.xy - vec2(-.83, .27);
    vec2 size = vec2(.05, .034);
    vec2 width = max(size, .5 * fwidth(delta));
    vec2 spot = delta / width;
    float sun = exp(-dot(spot, spot)) * (size.x * size.y) / (width.x * width.y);
    float skylight = smoothstep(.36, .96, ray.y - .28 * ray.x);
    float edge = 1. - clamp(dot(ray, glass), 0., 1.);
    float fresnel = .04 + .96 * pow(edge, 5.);
    vec3 reflected = smoothstep(.04, .41, ray.z) *
      (vec3(.17, .195, .21) * skylight + vec3(43., 38., 29.) * sun);
    return mix(transmitted, reflected, fresnel);
  }
`;

const fragmentShader = opticalSurface + /* glsl */ `
  vec3 emitter(vec2 p, float r, float pixel) {
    // The shutters leave a final gap 80 degrees round from the right.
    // Distance from the tangent gives a seamless falloff along the arc.
    float offset = max(0., r - dot(p, vec2(.173648, .984808)));
    float limb = clamp(1. - 1.2 * offset, 0., 1.);
    float bead = exp(-320. * offset);

    // The leaves cover the ring at about 68% charge. Cool it from below
    // before then so the blades pinch out the last ivory point.
    float reserve = power * power;
    float edge = 1.5 * (1. - reserve * reserve);
    float exposed = smoothstep(edge - .28, edge, limb);

    // One hot filament. The shade cuts the scatter sharply on the inner
    // side, leaving a softer red penumbra across the outer wall. This
    // local falloff is visible even without the HDR bloom pass.
    float d = r - .415;
    float halo = exp(-max(34. * d, -66. * d));
    float filament = ring(r, .415, .009 + .005 * limb, pixel);
    float point = ring(r, .415, .018, pixel) * bead;
    vec3 heat = vec3(3.78, .052 + .165 * limb * limb, .006) * filament;
    heat += vec3(1.07, .025, .003) * halo * (.79 + .35 * limb);
    heat += vec3(1.4, 2.96, 1.72) * point;
    return exposed * heat;
  }

  void main() {
    vec3 eye = normalize(toEye);
    vec3 glass = normalize(vec3(plate * .72 + flex, 1.));
    vec3 ray = refract(-eye, glass, .66);
    vec2 slope = ray.xy / max(.3, -ray.z);
    // Seat the wire just behind the cover so the open lower blades clear
    // its refracted centreline from the battery extraction camera.
    vec2 wire = plate + .014 * slope;
    float radius = length(wire);
    float pixel = max(.00015, .5 * fwidth(radius));

    // A sliver of ground light on the far wall moves independently of
    // the filament. The near rim occludes it at oblique viewing angles.
    vec2 back = plate + .105 * slope;
    float depth = length(back);
    float footprint = max(.00015, .5 * fwidth(depth));
    float bounce = smoothstep(.18, .47, -.94 * back.y + .34 * back.x);
    float rim = ring(depth, .469, .004, footprint) * bounce;
    vec3 well = vec3(.0015, .0018, .002) + vec3(.08, .079, .074) * rim;
    vec3 light = emitter(wire, radius, pixel);
    vec3 radiance = coatedGlass(reflect(-eye, glass), glass, well + power * light);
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
    float z = sqrt(max(.0004, .09 - r * r));
    float opening = smoothstep(.62, .985, power);
    vec2 drive = flex * opening;
    vec3 glass = normalize(vec3(.103 * plate + .42 * drive, z));
    vec3 ray = refract(-eye, glass, .66);
    vec2 slope = ray.xy / max(.3, -ray.z);

    // The stop contracts ahead of the physical shutters. A little light
    // can still skim the lower face of the blades while they close.
    vec2 focus = plate + .091 * slope - vec2(4., 2.5) * drive;
    float turn = .37 * (1. - opening) + 7. * drive.x;
    vec2 fold = abs(focus + turn * vec2(-focus.y, focus.x));
    float octagon = max(max(fold.x, fold.y), .707107 * (fold.x + fold.y));
    float stop = mix(.034, .157, opening) + 1.8 * drive.y;
    float edge = octagon * inversesqrt(1. + turn * turn) - stop;
    float pixel = max(.00015, .5 * fwidth(edge));
    float visible = 1. - smoothstep(-pixel, pixel, edge);
    float below = smoothstep(.04, .19, -.89 * focus.y + .45 * focus.x);
    float lowerLip = ring(edge, .004, .004, pixel) * below;
    vec3 interior = vec3(.00065, .00075, .0009);
    interior += vec3(.009, .011, .012) * (1. - visible) * below;
    interior += vec3(.061, .059, .054) * lowerLip;

    // The back element returns only a crescent of the filament. Offset it
    // well behind the stop so the dark opening eclipses it as we move.
    vec2 target = focus + .129 * slope;
    float depth = length(target);
    float footprint = max(.00015, .5 * fwidth(depth));
    float arc = smoothstep(.036, .099, -.62 * target.x - .78 * target.y);
    float caustic = ring(depth, .103, .005, footprint);
    float scatter = exp(-51. * abs(depth - .103));
    vec3 ember = vec3(.84, .068, .009) * caustic + vec3(.14, .007, .001) * scatter;
    interior += ember * arc * visible * opening;

    // A narrow reflection sweeps across the front, in the opposite
    // direction to the refracted image. Let the black centre stay clear.
    vec3 reflected = reflect(-eye, glass);
    float line = reflected.y + .13 * reflected.x;
    float span = max(.00015, .5 * fwidth(line));
    float glint = ring(line, .606, .011, span)
      * (1. - smoothstep(.015, .23, abs(reflected.x + .23)));
    vec3 coating = coatedGlass(reflected, glass, interior);
    coating += vec3(.68, .69, .64) * glint * smoothstep(.15, .61, reflected.z);
    gl_FragColor = vec4(min(coating, vec3(4.)), 1.);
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
