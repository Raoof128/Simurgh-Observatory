import * as THREE from 'three';

const vertexShader = /* glsl */ `
  varying vec2 plate;
  varying vec3 toEye;
  void main() {
    vec4 view = modelViewMatrix * vec4(position, 1.);
    // The disc is rigid. Its local XY coordinates are metres, shared with
    // the pupil and the eight leaves that physically close in front of it.
    plate = position.xy;
    toEye = -view.xyz * mat3(modelViewMatrix);
    gl_Position = projectionMatrix * view;
  }
`;

const fragmentShader = /* glsl */ `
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

  void main() {
    vec3 eye = normalize(toEye);
    vec2 ripple = sin(plate.yx * vec2(39., 31.) + plate.xy * vec2(7., -8.));
    vec3 glass = normalize(vec3(plate * .62 + flex * ripple, 1.));
    vec3 ray = refract(-eye, glass, .66);
    // The emitter is recessed behind the curved cover. Refraction shifts
    // the glass highlight independently of the machined carrier below it.
    vec2 q = plate + .041 * ray.xy / max(.3, -ray.z);
    float r = length(q);
    float pixel = max(.00015, .5 * fwidth(r));
    float fine = 1. - smoothstep(.006, .021, pixel);
    float angle = atan(q.y, abs(q.x) + .00001);
    float facet = abs(fract(angle * (24. / 6.2831853) + .5) - .5);
    float depth = smoothstep(.32, .46, r) * (1. - smoothstep(.58, .92, r));
    float edge = 1. - smoothstep(.005, .055, facet);
    float polish = .5 + .5 * cos(650. * r);
    float seat = ring(r, .349, .019, pixel) + ring(r, .505, .016, pixel);
    // The open leaves still obscure most of the plate beyond 0.50 m.
    // Set the scale just outside the wire, with a long mark every fourth tick.
    float tickStart = .466 - .021 * smoothstep(.84, .99, cos(angle * 24.));
    float ticks = smoothstep(tickStart, tickStart + .006, r) * (1. - smoothstep(.485, .492, r));
    ticks *= fine * smoothstep(.65, .96, cos(angle * 96.));
    vec3 metal = vec3(.029, .048, .063) * (.24 + depth * (.54 + facet));
    metal += vec3(.11, .067, .032) * seat * (.64 + .36 * fine * polish);
    metal += vec3(.16, .19, .21) * (ticks + .28 * fine * edge * depth);

    float wire = ring(r, .415, .018, pixel);
    float inner = ring(r, .37, .004, pixel);
    float outer = ring(r, .497, .005, pixel);
    float cavity = ring(r, .42, .125, pixel);
    float vane = mix(.55, .12 + 1.72 * facet, fine);
    vec3 light = vec3(3.48, .28, .046) * wire;
    light += vec3(1.5, .075, .009) * (inner + outer * vane);
    light += vec3(.71, .018, .006) * cavity * vane;
    light += vec3(.38, .035, .01) * depth * (ticks + fine * edge);

    // Two grazing reflections in the cover survive loss of electrical
    // power. Only the red optical path is coupled to the battery.
    vec3 reflected = reflect(-eye, glass);
    float grazing = 1. - clamp(dot(glass, eye), 0., 1.);
    float fresnel = .04 + .96 * pow(grazing, 5.);
    float strip = 1. - smoothstep(.018, .06, abs(reflected.y + .18 * reflected.x - .64));
    float rim = smoothstep(.62, .99, -reflected.x);
    vec3 sheen = vec3(.51, .73, .88) * (.11 + strip * 1.45 + rim * .72) * fresnel;
    vec3 radiance = sheen + (metal + light * power) * (1. - fresnel);
    gl_FragColor = vec4(min(radiance, vec3(4.)), 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function createVesperLens() {
  const uniforms = { power: { value: 1 }, flex: { value: new THREE.Vector2() } };
  const material = new THREE.ShaderMaterial({
    name: 'Vesper • optical carrier', uniforms, vertexShader, fragmentShader,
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
  return { material, update };
}
