import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';

// A small reflection buffer preserves the direction of lights on the deck.
// Scatter it more along the brushed metal grain than across it.
function deckReflection(scene) {
  const mirror = new Reflector(new THREE.PlaneGeometry(16, 22), {
    textureWidth: 512, textureHeight: 288, multisample: 0, clipBias: .0025,
    shader: {
      ...Reflector.ReflectorShader,
      fragmentShader: /* glsl */`
        uniform sampler2D tDiffuse;
        varying vec4 vUv;
        void main() {
          vec2 uv = vUv.xy / vUv.w;
          vec2 blur = vec2(.004, .018);
          vec3 color = texture2D(tDiffuse, uv).rgb * .20;
          for (int i = 1; i <= 3; i++) {
            vec2 shift = vec2(sin(5.2 * float(i)), float(i)) * blur;
            float weight = (.18 - .024 * float(i));
            color += weight * (texture2D(tDiffuse, uv + shift).rgb + texture2D(tDiffuse, uv - shift).rgb);
          }
          float grazing = smoothstep(0., 9., vUv.w);
          gl_FragColor = vec4(min(color, vec3(3.2)), .105 + .16 * grazing);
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
  scene.add(mirror);
  return mirror;
}

const vertexShader = /* glsl */`
  varying vec2 st;
  void main() {
    st = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`;

export function createOptics(renderer, scene) {
  if (!renderer.extensions.has('EXT_color_buffer_float')) return null;
  const mirror = deckReflection(scene);
  const target = (depthBuffer = false) => new THREE.WebGLRenderTarget(1, 1, {
    type: THREE.HalfFloatType, depthBuffer, samples: depthBuffer ? 2 : 0,
  });
  const hdr = target(true), a = target(), b = target();
  const view = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const size = new THREE.Vector2();
  const blur = new THREE.ShaderMaterial({
    vertexShader, depthTest: false, depthWrite: false,
    uniforms: { src: { value: null }, stepSize: { value: new THREE.Vector2() }, extract: { value: false } },
    fragmentShader: /* glsl */`
      varying vec2 st;
      uniform bool extract;
      uniform vec2 stepSize;
      uniform sampler2D src;
      vec3 readLight(vec2 offset) {
        vec3 c = texture2D(src, st + offset * stepSize).rgb;
        return extract ? min(c, vec3(6.)) * smoothstep(.64, 1.6, max(max(c.r,c.g), c.b)) : c;
      }
      void main() {
        if (extract) {
          vec3 sum = readLight(vec2(0.)) * 4.;
          sum += readLight(vec2(1.,1.)) + readLight(vec2(-1.,1.));
          sum += readLight(vec2(1.,-1.)) + readLight(vec2(-1.,-1.));
          gl_FragColor = vec4(sum * .125, 1.);
        } else {
          // Paired linear taps approximate a separable nine-sample Gaussian.
          vec3 sum = readLight(vec2(0.)) * .22703;
          sum += (readLight(vec2(1.3846)) + readLight(vec2(-1.3846))) * .316216;
          sum += (readLight(vec2(3.2308)) + readLight(vec2(-3.2308))) * .07027;
          gl_FragColor = vec4(sum, 1.);
        }
      }`,
  });
  const finish = new THREE.ShaderMaterial({
    vertexShader, depthTest: false, depthWrite: false,
    uniforms: { source: { value: hdr.texture }, haze: { value: a.texture } },
    fragmentShader: /* glsl */`
      varying vec2 st;
      uniform sampler2D source, haze;
      void main() {
        vec2 d = st - .5;
        float aperture = 1. - .56 * dot(d, d);
        vec3 lit = texture2D(source, st).rgb + .35 * texture2D(haze, st).rgb;
        gl_FragColor = vec4(lit * aperture, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), blur);
  quad.frustumCulled = false;
  function resize() {
    renderer.getDrawingBufferSize(size);
    hdr.setSize(size.x, size.y);
    const w = Math.max(1, Math.ceil(size.x / 4)), h = Math.max(1, Math.ceil(size.y / 4));
    a.setSize(w, h);
    b.setSize(w, h);
    mirror.getRenderTarget().setSize(Math.min(w * 2, 860), Math.min(h * 2, 640));
  }
  function filter(src, dst, dx, dy, extract) {
    blur.uniforms.src.value = src.texture;
    blur.uniforms.stepSize.value.set(dx / dst.width, dy / dst.height);
    blur.uniforms.extract.value = extract;
    renderer.setRenderTarget(dst);
    renderer.render(quad, view);
  }
  function draw(camera, low) {
    mirror.visible = !low;
    if (low) return renderer.render(scene, camera);
    renderer.setRenderTarget(hdr);
    renderer.render(scene, camera);
    quad.material = blur;
    filter(hdr, a, .35, .35, true);
    filter(a, b, 1.1, 0, false);
    filter(b, a, 0, 1.1, false);
    quad.material = finish;
    renderer.setRenderTarget(null);
    renderer.render(quad, view);
  }
  function dispose() {
    mirror.removeFromParent();
    mirror.dispose();
    for (const item of [mirror.geometry, hdr, a, b, quad.geometry, blur, finish]) item.dispose();
  }
  resize();
  return { draw, resize, dispose };
}
