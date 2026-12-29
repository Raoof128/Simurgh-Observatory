import * as THREE from 'three';

// A full-resolution linear view and two quarter-size buffers. The HUD stays
// in the DOM so the player can still read the interlocks against a hot lamp.
const vertexShader = /* glsl */ `
  varying vec2 coord;
  void main() {
    coord = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`;

// A bad channel must neither spread through the blur nor reach AgX. Positive
// finite floats sort below +Inf as unsigned bits, negatives set the high bit.
const readLight = /* glsl */ `
  uniform sampler2D original;
  vec3 readLight(vec2 uv) {
    vec3 c = texture2D(original, uv).rgb;
    return mix(vec3(0.), c, lessThan(floatBitsToUint(c), uvec3(0x7f800000u)));
  }
`;

function screenMaterial(fragmentShader, uniforms) {
  return new THREE.ShaderMaterial({
    vertexShader, fragmentShader, uniforms, depthTest: false, depthWrite: false,
  });
}

function sampleCount(renderer) {
  // Float colour support doesn't guarantee multisampling for RGBA16F.
  // Prefer the lowest common level up to 4x for fine cables.
  try {
    const gl = renderer.getContext?.();
    if (!gl?.getInternalformatParameter) return 0;
    const supported = format => gl.getInternalformatParameter(gl.RENDERBUFFER, format, gl.SAMPLES);
    const color = supported(gl.RGBA16F);
    const depth = supported(gl.DEPTH_COMPONENT24);
    return [2, 4].find(n => color?.includes(n) && depth?.includes(n)) ?? 0;
  } catch {
    // The format query is optional. Single-sample HDR still works without it.
    return 0;
  }
}

function bloomChain(renderer) {
  const view = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const size = new THREE.Vector2();
  const options = { type: THREE.HalfFloatType, depthBuffer: false };
  const main = new THREE.WebGLRenderTarget(1, 1, {
    ...options, depthBuffer: true, samples: sampleCount(renderer),
  });
  const near = new THREE.WebGLRenderTarget(1, 1, options);
  const far = new THREE.WebGLRenderTarget(1, 1, options);
  const threshold = screenMaterial(/* glsl */ `
    ${readLight}
    uniform vec2 texel;
    varying vec2 coord;
    vec3 highlight(vec2 offset) {
      vec3 c = readLight(coord + offset * texel);
      // Preserve the cyan route through its whole pulse. This admits half
      // the red contact glow (2.8) and all of the hot filament (4.0).
      float cool = max(c.g, c.b);
      float peak = max(c.r, cool);
      float response = max(.58 * c.r, cool);
      // Roll off the Sun and metal glints with a single gain. Clipping
      // channels separately turns the warmest reflections chalk white.
      return c * (smoothstep(.79, 2.1, response) / (1. + .133 * peak));
    }
    void main() {
      vec3 result = highlight(vec2(-1.,-1.)) + highlight(vec2(1.,-1.))
                  + highlight(vec2(-1.,1.)) + highlight(vec2(1.,1.));
      gl_FragColor = vec4(result * .25, 1.);
    }
  `, { original: { value: main.texture }, texel: { value: new THREE.Vector2() } });
  const spread = screenMaterial(/* glsl */ `
    uniform sampler2D source;
    uniform vec2 delta;
    varying vec2 coord;
    vec3 taps(float r) {
      return texture2D(source, coord - r * delta).rgb + texture2D(source, coord + r * delta).rgb;
    }
    void main() {
      vec3 center = texture2D(source, coord).rgb;
      // Pair adjacent taps of a nine-point Gaussian (sigma 1.4) in hardware.
      // The tighter tail leaves the dark gaps between iris teeth visible.
      gl_FragColor = vec4(center * .285252 + taps(1.317495) * .323843 + taps(3.143599) * .033531, 1.);
    }
  `, { source: { value: null }, delta: { value: new THREE.Vector2() } });
  const composite = screenMaterial(/* glsl */ `
    ${readLight}
    uniform sampler2D scatter;
    varying vec2 coord;
    float grain(vec2 p) {
      return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715))));
    }
    void main() {
      vec3 lit = readLight(coord);
      // Keep the centre gain of a thin service strip while tightening its halo.
      float peak = max(max(lit.r, lit.g), lit.b);
      lit += texture2D(scatter, coord).rgb * (.325 / (1. + .36 * peak));
      // Match the Observatory visor's falloff, keeping the regulators
      // near the frame edge legible under the cooler lunar bounce.
      vec2 d = coord - .5;
      gl_FragColor = vec4(lit * (1. - .51 * dot(d, d)), 1.);
      #include <tonemapping_fragment>
      vec3 c = gl_FragColor.rgb;
      float luminance = dot(c, vec3(.2126, .7152, .0722));
      // Cool the unlit sides of the pressure shells. Leave high-chroma
      // instrument lamps and the pure black of the sky outside the grade.
      float spread = max(c.r, max(c.g, c.b)) - min(c.r, min(c.g, c.b));
      float neutral = 1. - smoothstep(.036, .22, spread);
      float dark = 1. - smoothstep(.035, .38, luminance);
      c = max(mix(vec3(luminance), c, 1.03 - .19 * neutral), 0.);
      c *= 1. + vec3(-.089, .032, .149) * neutral * dark;
      gl_FragColor.rgb = mix(c, c * c * (3. - 2. * c), .125 * (1. - luminance));
      #include <colorspace_fragment>
      // Break up 8-bit bands in the halo without lifting the black sky.
      // Screen-locked noise stays still when the player pauses.
      vec2 p = gl_FragCoord.xy;
      float dither = grain(p) + grain(p.yx + 47.) - 1.;
      float level = max(max(gl_FragColor.r, gl_FragColor.g), gl_FragColor.b);
      gl_FragColor.rgb += dither * smoothstep(0., .08, level) * (1. + 2.2 * (1. - level)) / 255.;
    }
  `, { original: { value: main.texture }, scatter: { value: near.texture } });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), threshold);
  quad.frustumCulled = false;

  function pass(material, destination, face, mip) {
    quad.material = material;
    renderer.setRenderTarget(destination, face, mip);
    renderer.render(quad, view);
  }
  function draw(scene, camera) {
    renderer.getDrawingBufferSize(size);
    // A hidden canvas can briefly have no pixels during orientation changes.
    if (!Number.isFinite(size.x + size.y) || size.x < 1 || size.y < 1) return;
    const width = Math.max(1, Math.ceil(size.x / 4));
    const height = Math.max(1, Math.ceil(size.y / 4));
    main.setSize(size.x, size.y);
    near.setSize(width, height);
    far.setSize(width, height);
    const previous = renderer.getRenderTarget();
    const face = previous ? renderer.getActiveCubeFace?.() : 0;
    const mip = previous ? renderer.getActiveMipmapLevel?.() : 0;
    try {
      renderer.setRenderTarget(main);
      renderer.render(scene, camera);
      threshold.uniforms.texel.value.set(1 / size.x, 1 / size.y);
      pass(threshold, near);
      spread.uniforms.source.value = near.texture;
      spread.uniforms.delta.value.set(1 / width, 0);
      pass(spread, far);
      spread.uniforms.source.value = far.texture;
      spread.uniforms.delta.value.set(0, 1 / height);
      pass(spread, near);
      // The single output transform uses the game's existing AgX exposure.
      pass(composite, previous, face, mip);
    } finally {
      if (renderer.getRenderTarget() !== previous) renderer.setRenderTarget(previous, face, mip);
    }
  }
  function compile(scene, camera) {
    const previous = renderer.getRenderTarget();
    const face = previous ? renderer.getActiveCubeFace?.() : 0;
    const mip = previous ? renderer.getActiveMipmapLevel?.() : 0;
    try {
      renderer.setRenderTarget(main);
      renderer.compile(scene, camera);
      for (const [material, target, side, level] of [
        [threshold, near], [spread, far], [composite, previous, face, mip],
      ]) {
        quad.material = material;
        renderer.setRenderTarget(target, side, level);
        renderer.compile(quad, view);
      }
    } finally {
      renderer.setRenderTarget(previous, face, mip);
    }
  }
  function dispose() {
    for (const item of [main, near, far, threshold, spread, composite, quad.geometry]) item.dispose();
  }
  return { draw, compile, dispose };
}

export function createLunarOptics(renderer) {
  let chain;
  function release() {
    chain?.dispose();
    chain = null;
  }
  function quality(low) {
    if (low || !renderer.extensions?.has?.('EXT_color_buffer_float')) release();
    else if (!chain) chain = bloomChain(renderer);
  }
  return {
    quality, dispose: release,
    compile(scene, camera) {
      if (chain) chain.compile(scene, camera);
      else renderer.compile(scene, camera);
    },
    draw(scene, camera) {
      if (chain) chain.draw(scene, camera);
      else renderer.render(scene, camera);
    },
  };
}
