import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { MIRROR, WARM, shaftFade } from './light.js';

// A small reflection buffer preserves the direction of lights on the deck.
// Its mipmaps supply the brushed scatter, longer along the grain than across.
function deckReflection(scene) {
  const mirror = new Reflector(new THREE.PlaneGeometry(16, 22), {
    textureWidth: 1, textureHeight: 1, multisample: 0, clipBias: .0025,
    shader: {
      ...Reflector.ReflectorShader,
      fragmentShader: /* glsl */`
        uniform sampler2D tDiffuse;
        varying vec4 vUv;
        void main() {
          vec2 uv = vUv.xy / vUv.w;
          float far = smoothstep(0., 9., vUv.w);
          float reach = mix(.021, .034, far);
          vec3 color = textureLod(tDiffuse, uv, 1.6).rgb * .2;
          for (int i = 1; i <= 4; i++) {
            float k = float(i);
            vec2 shift = vec2(.0016, reach) * k;
            float weight = .164 - .026 * k;
            float level = 1.6 + .42 * k;
            color += weight * (textureLod(tDiffuse, uv + shift, level).rgb + textureLod(tDiffuse, uv - shift, level).rgb);
          }
          gl_FragColor = vec4(min(color, vec3(3.2)), .115 + .17 * far);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    },
  });
  mirror.rotation.x = -Math.PI / 2;
  mirror.position.set(0, .0005, 3);
  mirror.material.depthWrite = false;
  mirror.material.transparent = true;
  mirror.material.blending = THREE.AdditiveBlending;
  mirror.renderOrder = -10;
  const { texture } = mirror.getRenderTarget();
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  // Filling the buffer from inside the main pass would nest one render in
  // another: every material looks up its program twice and the multisampled
  // target is stored and reloaded. Draw it first instead.
  const reflect = mirror.onBeforeRender;
  mirror.onBeforeRender = () => {};
  mirror.camera.layers.set(MIRROR);
  scene.add(mirror);
  return { mesh: mirror, reflect: (renderer, camera) => reflect.call(mirror, renderer, scene, camera) };
}

const vertexShader = /* glsl */`
  varying vec2 st;
  void main() {
    st = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`;

const pass = (uniforms, fragmentShader) => new THREE.ShaderMaterial({
  vertexShader, fragmentShader, uniforms, depthTest: false, depthWrite: false, blending: THREE.NoBlending,
});

export function createOptics(renderer, scene) {
  if (!renderer.extensions.has('EXT_color_buffer_float')) return null;
  const { mesh: mirror, reflect } = deckReflection(scene);
  const dome = scene.getObjectByName('Orbital sunrise')?.material;
  // Alpha says how solid the room is. Light added over the sky covers nothing.
  scene.traverse(({ material }) => {
    if (material?.blending !== THREE.AdditiveBlending) return;
    material.blending = THREE.CustomBlending;
    material.blendSrc = material.premultipliedAlpha ? THREE.OneFactor : THREE.SrcAlphaFactor;
    material.blendDst = material.blendDstAlpha = THREE.OneFactor;
    material.blendSrcAlpha = THREE.ZeroFactor;
  });
  const view = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const size = new THREE.Vector2();
  const extract = pass({ src: { value: null }, texel: { value: new THREE.Vector2() } }, /* glsl */`
    varying vec2 st;
    uniform vec2 texel;
    uniform sampler2D src;
    // Compress the range so a thin lamp cannot bloom wider than the wings.
    vec4 light(vec2 offset) {
      vec4 c = texture2D(src, st + offset * texel);
      // The blur would spread one invalid pixel into a black square. Compare
      // the bits, because a compiler may assume that no value is invalid.
      uvec3 bits = floatBitsToUint(c.rgb) & 0x7f800000u;
      if (max(max(bits.r, bits.g), bits.b) == 0x7f800000u) return vec4(0.);
      float peak = max(max(c.r, c.g), c.b);
      return vec4(c.rgb * smoothstep(.62, 1.7, peak) / (1. + .52 * peak), 1. - min(c.a, 1.));
    }
    void main() {
      gl_FragColor = .5 * light(vec2(0.)) + .125 * (light(vec2(1.4)) + light(vec2(-1.4))
        + light(vec2(1.4, -1.4)) + light(vec2(-1.4, 1.4)));
    }`);
  const blur = pass({ src: { value: null }, texel: { value: new THREE.Vector2() } }, /* glsl */`
    varying vec2 st;
    uniform vec2 texel;
    uniform sampler2D src;
    void main() {
      // Paired linear taps approximate a separable nine-sample Gaussian.
      vec3 sum = texture2D(src, st).rgb * .22703;
      sum += (texture2D(src, st + 1.3846 * texel).rgb + texture2D(src, st - 1.3846 * texel).rgb) * .316216;
      sum += (texture2D(src, st + 3.2308 * texel).rgb + texture2D(src, st - 3.2308 * texel).rgb) * .07027;
      gl_FragColor = vec4(sum, 1.);
    }`);
  // March from each point toward the Sun and count open sky near it. The
  // second pass fills the gaps between the first pass's samples. `lens` turns
  // screen distance into view angle, so a tall narrow view is not veiled.
  const shafts = pass({
    src: { value: null }, sun: { value: new THREE.Vector2() }, lens: { value: new THREE.Vector2() }, refine: { value: false },
  }, /* glsl */`
    varying vec2 st;
    uniform sampler2D src;
    uniform vec2 sun;
    uniform vec2 lens;
    uniform bool refine;
    void main() {
      vec2 path = sun - st;
      float sum = 0.;
      if (refine) {
        for (int i = 0; i < 9; i++) sum += texture2D(src, st + path * float(i) / 108.).r;
        gl_FragColor = vec4(vec3(sum / 9.), 1.);
        return;
      }
      for (int i = 0; i < 12; i++) {
        vec2 p = st + path * (float(i) + .5) / 12.;
        vec2 d = (p - sun) * lens;
        sum += texture2D(src, p).a * exp(-44. * dot(d, d));
      }
      gl_FragColor = vec4(vec3(sum / 12. * exp(-1.7 * length(path * lens))), 1.);
    }`);
  const finish = pass({
    source: { value: null }, haze: { value: null }, rays: { value: null }, beam: { value: new THREE.Color() },
  }, /* glsl */`
    varying vec2 st;
    uniform sampler2D source, haze, rays;
    uniform vec3 beam;
    float grain(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
    void main() {
      vec2 d = st - .5;
      float aperture = 1. - .56 * dot(d, d);
      vec4 scene = texture2D(source, st);
      vec3 lit = scene.rgb + .42 * texture2D(haze, st).rgb;
      // Air scatters inside the room. Keep the sky behind it nearly clean.
      lit += beam * texture2D(rays, st).r * mix(.06, 1., min(scene.a, 1.));
      gl_FragColor = vec4(lit * aperture, 1.);
      #include <tonemapping_fragment>
      // A gentle contrast and chroma lift that leaves black and white in place.
      vec3 c = gl_FragColor.rgb;
      float luma = dot(c, vec3(.2126, .7152, .0722));
      c = max(mix(vec3(luma), c, 1.1), 0.);
      gl_FragColor.rgb = mix(c, c * c * (3. - 2. * c), .16 * (1. - luma));
      #include <colorspace_fragment>
      gl_FragColor.rgb += (grain(gl_FragCoord.xy) + grain(gl_FragCoord.yx + 47.) - 1.) / 255.;
    }`);
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), extract);
  quad.frustumCulled = false;
  const eye = new THREE.Vector3(), ahead = new THREE.Vector3(), mark = new THREE.Vector4();

  // Targets exist only while High is drawing.
  let targets = null;
  function allocate() {
    const target = (depthBuffer = false) => new THREE.WebGLRenderTarget(1, 1, {
      type: THREE.HalfFloatType, depthBuffer, samples: depthBuffer ? 4 : 0,
    });
    targets = { hdr: target(true), a: target(), b: target(), c: target() };
    finish.uniforms.source.value = targets.hdr.texture;
    finish.uniforms.haze.value = targets.a.texture;
    finish.uniforms.rays.value = targets.c.texture;
    resize();
  }
  function release() {
    if (targets) for (const target of Object.values(targets)) target.dispose();
    targets = null;
    mirror.getRenderTarget().dispose();
  }
  function resize() {
    if (!targets) return;
    renderer.getDrawingBufferSize(size);
    targets.hdr.setSize(size.x, size.y);
    const w = Math.max(1, Math.ceil(size.x / 4)), h = Math.max(1, Math.ceil(size.y / 4));
    for (const name of ['a', 'b', 'c']) targets[name].setSize(w, h);
    mirror.getRenderTarget().setSize(Math.min(Math.ceil(w * 1.34), 640), Math.min(Math.ceil(h * 1.34), 480));
  }
  function run(material, src, dst) {
    quad.material = material;
    material.uniforms.src.value = src.texture;
    renderer.setRenderTarget(dst);
    renderer.render(quad, view);
  }
  // Strength of the shafts for this camera, with the Sun's place on screen.
  function aim(camera, sun, strength) {
    if (!(strength > 0)) return 0;
    eye.setFromMatrixPosition(camera.matrixWorld);
    camera.getWorldDirection(ahead);
    const facing = ahead.dot(sun);
    if (facing <= .12) return 0;
    mark.set(eye.x + sun.x * 30, eye.y + sun.y * 30, eye.z + sun.z * 30, 1)
      .applyMatrix4(camera.matrixWorldInverse).applyMatrix4(camera.projectionMatrix);
    const x = mark.x / mark.w, y = mark.y / mark.w;
    shafts.uniforms.sun.value.set(.5 + .5 * x, .5 + .5 * y);
    return strength * shaftFade(x, y, facing);
  }
  // The sky leaves a hole in the alpha channel, which the shafts read as light.
  function pierce(open) {
    if (!dome) return;
    dome.blending = open ? THREE.CustomBlending : THREE.NormalBlending;
    dome.blendSrc = THREE.OneFactor;
    dome.blendDst = dome.blendSrcAlpha = dome.blendDstAlpha = THREE.ZeroFactor;
  }
  function draw(camera, low, look, sun) {
    mirror.visible = !low;
    if (low) return renderer.render(scene, camera);
    if (!targets) allocate();
    const { hdr, a, b, c } = targets;
    reflect(renderer, camera);
    pierce(true);
    renderer.setRenderTarget(hdr);
    renderer.render(scene, camera);
    pierce(false);
    extract.uniforms.texel.value.set(1 / size.x, 1 / size.y);
    run(extract, hdr, a);
    const strength = aim(camera, sun, look.shafts);
    finish.uniforms.beam.value.setRGB(1, .5, .16).multiplyScalar(strength * .17);
    if (strength > .002) {
      const { elements } = camera.projectionMatrix;
      shafts.uniforms.lens.value.set(2 / elements[0], 2 / elements[5]);
      shafts.uniforms.refine.value = false;
      run(shafts, a, b);
      shafts.uniforms.refine.value = true;
      run(shafts, b, c);
    }
    blur.uniforms.texel.value.set(1.15 / a.width, 0);
    run(blur, a, b);
    blur.uniforms.texel.value.set(0, 1.15 / a.height);
    run(blur, b, a);
    quad.material = finish;
    renderer.setRenderTarget(null);
    renderer.render(quad, view);
  }
  // Start every shader of a frame at once. The browser builds them together.
  function compile(camera, low) {
    if (low) return renderer.compile(scene, camera);
    if (!targets) allocate();
    const previous = renderer.getRenderTarget();
    try {
      renderer.setRenderTarget(targets.hdr);
      renderer.compile(scene, camera);
      for (const material of [extract, blur, shafts]) {
        quad.material = material;
        renderer.compile(quad, view);
      }
      renderer.setRenderTarget(null);
      quad.material = finish;
      renderer.compile(quad, view);
    } finally {
      renderer.setRenderTarget(previous);
    }
  }
  // Draw a few meshes into one pixel, whether or not they are in view. Their
  // geometry, textures and pipeline are then ready before anyone looks there.
  function rehearse(camera, low, meshes) {
    const target = low ? null : targets.hdr;
    const previous = renderer.getRenderTarget(), corner = new THREE.Vector4();
    if (target) corner.copy(target.viewport);
    else renderer.getViewport(corner);
    const { mask } = camera.layers, hidden = [];
    const saved = meshes.map(mesh => ({ mesh, mask: mesh.layers.mask, culled: mesh.frustumCulled }));
    try {
      for (const mesh of meshes) {
        for (let object = mesh; object; object = object.parent) {
          if (!object.visible) hidden.push(object);
          object.visible = true;
        }
        mesh.layers.enable(WARM);
        mesh.frustumCulled = false;
      }
      camera.layers.set(WARM);
      if (target) target.viewport.set(0, 0, 1, 1);
      else renderer.setViewport(0, 0, 1, 1);
      renderer.setRenderTarget(target);
      renderer.render(scene, camera);
    } finally {
      // Play can continue after a failed warm-up, using this same camera.
      camera.layers.mask = mask;
      for (const { mesh, mask, culled } of saved) {
        mesh.layers.mask = mask;
        mesh.frustumCulled = culled;
      }
      for (const object of hidden) object.visible = false;
      if (target) target.viewport.copy(corner);
      else renderer.setViewport(corner);
      renderer.setRenderTarget(previous);
    }
  }
  function dispose() {
    release();
    mirror.removeFromParent();
    mirror.dispose();
    for (const item of [mirror.geometry, quad.geometry, extract, blur, shafts, finish]) item.dispose();
  }
  return { draw, compile, rehearse, resize, release, dispose };
}
