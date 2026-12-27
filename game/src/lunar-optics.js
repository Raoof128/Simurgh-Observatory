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

function screenMaterial(fragmentShader, uniforms) {
  return new THREE.ShaderMaterial({
    vertexShader, fragmentShader, uniforms, depthTest: false, depthWrite: false,
  });
}

function bloomChain(renderer) {
  const view = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const size = new THREE.Vector2();
  const options = { type: THREE.HalfFloatType, depthBuffer: false };
  // Floating-point colour support alone doesn't guarantee multisampling
  // for RGBA16F. Use the lowest advertised level up to 4x for fine cables.
  const gl = renderer.getContext?.();
  const supported = format => gl.getInternalformatParameter(gl.RENDERBUFFER, format, gl.SAMPLES);
  const color = gl && supported(gl.RGBA16F);
  const depth = gl && supported(gl.DEPTH_COMPONENT24);
  const samples = [2, 4].find(n => color?.includes(n) && depth?.includes(n));
  const main = new THREE.WebGLRenderTarget(1, 1, { ...options, depthBuffer: true, samples: samples || 0 });
  const near = new THREE.WebGLRenderTarget(1, 1, options);
  const far = new THREE.WebGLRenderTarget(1, 1, options);
  const threshold = screenMaterial(/* glsl */ `
    uniform sampler2D original;
    uniform vec2 texel;
    varying vec2 coord;
    vec3 highlight(vec2 offset) {
      // Peak-channel threshold keeps the red battery contacts visible even
      // when their photometric luminance is below that of a white panel.
      vec3 c = max(texture2D(original, coord + offset * texel).rgb, vec3(0.));
      float peak = max(max(c.r, c.g), c.b);
      return min(c, vec3(5.)) * smoothstep(1.04, 2.1, peak);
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
      gl_FragColor = vec4(center * .227028 + taps(1.384615) * .316216 + taps(3.230769) * .07027, 1.);
    }
  `, { source: { value: null }, delta: { value: new THREE.Vector2() } });
  const composite = screenMaterial(/* glsl */ `
    uniform sampler2D original, scatter;
    varying vec2 coord;
    void main() {
      vec3 lit = texture2D(original, coord).rgb + .16 * texture2D(scatter, coord).rgb;
      gl_FragColor = vec4(lit, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `, { original: { value: main.texture }, scatter: { value: near.texture } });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), threshold);
  quad.frustumCulled = false;

  function pass(material, destination) {
    quad.material = material;
    renderer.setRenderTarget(destination);
    renderer.render(quad, view);
  }
  function draw(scene, camera) {
    renderer.getDrawingBufferSize(size);
    const width = Math.max(1, Math.ceil(size.x / 4));
    const height = Math.max(1, Math.ceil(size.y / 4));
    main.setSize(size.x, size.y);
    near.setSize(width, height);
    far.setSize(width, height);
    const previous = renderer.getRenderTarget();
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
      pass(composite, previous);
    } finally {
      if (renderer.getRenderTarget() !== previous) renderer.setRenderTarget(previous);
    }
  }
  function compile(scene, camera) {
    const previous = renderer.getRenderTarget();
    try {
      renderer.setRenderTarget(main);
      renderer.compile(scene, camera);
      for (const [material, target] of [[threshold, near], [spread, far], [composite, previous]]) {
        quad.material = material;
        renderer.setRenderTarget(target);
        renderer.compile(quad, view);
      }
    } finally {
      renderer.setRenderTarget(previous);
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
    if (low) release();
    else if (!chain && renderer.extensions?.has('EXT_color_buffer_float')) chain = bloomChain(renderer);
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
