import * as THREE from 'three';
import { lunarSunDirection as sun, earthDirection as earth, earthRadius } from './lunar-light.js';

// A 64-pixel cube face resolves the main breaks in the galleries on brushed
// metal. Reflect only permanent fixtures. The task lamps and the red eye
// have their own live sources and must disappear on power loss.
function panorama() {
  const width = 256, height = width / 2;
  const pixels = new Uint16Array(width * height * 4);
  const { toHalfFloat } = THREE.DataUtils;
  const { smoothstep } = THREE.MathUtils;
  const ray = new THREE.Vector3();
  const color = new THREE.Vector3();
  const gold = new THREE.Vector3(1, .855, .67);
  const blue = new THREE.Vector3(.58, .785, 1);
  const opaque = toHalfFloat(1);
  const phase = earth.dot(sun);
  // Blend the limb across one texel on either side of the sky's disc.
  const step = Math.PI / height;
  const outer = 1 - .5 * (earthRadius + step) ** 2;
  const inner = 1 - .5 * (earthRadius - step) ** 2;
  for (let i = 0; i < width; i++) {
    // Invert Three's equirectUv at texel centres. Row zero points down.
    const angle = (i + .5 - width / 2) * step;
    const x = Math.cos(angle), z = Math.sin(angle);
    const horizon = .09 + .054 * Math.max(0, z)
      + .051 * Math.sin(angle * 13) + .024 * Math.cos(angle * 29);

    // Project the permanent strips from the cross-track at (0, 1.6, 4.15).
    // This leaves a notch for the Sun and the north-east roof open to Earth.
    // Texel centres miss the cardinal axes, so these planes have finite hits.
    const deckZ = 4.15, east = Math.abs(x);
    const sideDistance = 14.88 / east, tankDistance = 16.8 / east;
    const frontDistance = (-14.4 - deckZ) / z;
    const sideZ = deckZ + sideDistance * z + 4;
    const tankZ = deckZ + tankDistance * z - 7;
    const frontX = east * frontDistance - 9.1;
    const gallery = x < 0 && Math.abs(frontX - 3.96) < 3.96;
    const side = Math.abs(sideZ) < 6.36, front = Math.abs(frontX) < 3.975;
    const tanks = Math.abs(tankZ) < 4.2;
    const distance = front ? frontDistance : side ? sideDistance : tankDistance;
    const cap = front ? 6 : side ? 4.37 : 3.2;
    const roof = side ? 6.78 : tanks ? 4.87 : cap + .9;
    // Two north bays share a central jamb. The side galleries have three.
    const across = front ? frontX : side ? sideZ : tankZ;
    const pitch = tanks ? 2.4 : 3.96;
    const bay = across / pitch + (front ? .5 : 0);
    const pane = 1 - smoothstep(Math.abs(bay - Math.round(bay)), .34, .5);

    for (let j = 0; j < height; j++) {
      const elevation = (j + .5 - height / 2) * step;
      const y = Math.sin(elevation), radius = Math.cos(elevation);
      ray.set(x * radius, y, z * radius);
      const sunlight = ray.dot(sun);
      const h = front || side || tanks ? 1.6 + distance * y / radius : -1;
      const galleryHeight = gallery ? 1.6 + frontDistance * y / radius : -1;

      // The west gallery overhangs the bank by one bay. Reflect its hull,
      // without baking the switched room lights into the unpowered scene.
      if (galleryHeight > 6.5 && galleryHeight < 8.6) {
        color.set(.062, .079, .097);
      } else if (h > 0 && h < roof) {
        color.set(.032, .045, .058);
        const edge = Math.abs(h - cap);
        const rim = 1 - smoothstep(edge, .62, 1.13);
        const foot = 1 - smoothstep(h, .55, 1);
        // Separate a slim overhead softbox from the hull. Its streak rolls
        // across turned metal while the broad lower bounce lights paint.
        const slit = 1 - smoothstep(edge, .045, .25);
        color.addScaledVector(gold, (.46 * rim + 5.8 * slit) * pane);
        color.addScaledVector(blue, .54 * foot * pane);
      } else if (y < horizon) {
        // The sunward faces of the far rim are seen opposite the Sun.
        const facing = Math.max(0, -sunlight);
        const albedo = .13 + .27 * Math.abs(y) + .24 * facing;
        // Cool the reflected lee slopes and warm the exposed ridges. The
        // tint has near-zero linear sRGB luminance, preserving the fill
        // under the landing rails and in the unpowered battery recess.
        const warmth = .065 * (facing - .4);
        color.set(albedo + warmth, .98 * albedo - .1 * warmth, .95 * albedo - 1.95 * warmth);
      } else {
        color.set(.002, .004, .009);
        const alignment = ray.dot(earth);
        if (alignment > outer) {
          // At this resolution the bright limb and night side survive the
          // filter. Project the solar direction onto the face of the disc.
          const disc = smoothstep(alignment, outer, inner);
          const day = smoothstep((sunlight - phase) / earthRadius, -.18, .38);
          color.addScaledVector(blue, disc * (.48 + 5.5 * day));
        }
      }
      // Outside this cone the glint falls below half-float precision.
      if (sunlight > .976) color.addScaledVector(gold, 61 * Math.exp((sunlight - 1) * 1360));
      const p = (j * width + i) * 4;
      pixels[p] = toHalfFloat(color.x);
      pixels[p + 1] = toHalfFloat(color.y);
      pixels[p + 2] = toHalfFloat(color.z);
      pixels[p + 3] = opaque;
    }
  }
  const image = new THREE.DataTexture(pixels, width, height, THREE.RGBAFormat, THREE.HalfFloatType);
  image.colorSpace = THREE.LinearSRGBColorSpace;
  image.mapping = THREE.EquirectangularReflectionMapping;
  image.wrapS = THREE.RepeatWrapping;
  image.minFilter = image.magFilter = THREE.LinearFilter;
  image.needsUpdate = true;
  return image;
}

// The caller owns the returned render target. Unsupported renderers can
// keep using the station's shared environment.
export function createLunarEnvironment(renderer) {
  if (!renderer?.isWebGLRenderer || !renderer.extensions?.has?.('EXT_color_buffer_float')) return null;
  const previous = renderer.getRenderTarget();
  const face = renderer.getActiveCubeFace(), mip = renderer.getActiveMipmapLevel();
  const xr = renderer.xr.enabled, clear = renderer.autoClear;
  let image, generator, output;
  try {
    image = panorama();
    // Three r180 binds the caller-owned cube first. It only disposes its
    // scratch cube on failure. Track the first binding locally so a failed
    // blur cannot strand the output or change the shared renderer's methods.
    const tracked = new Proxy(renderer, {
      get(target, key) {
        if (key === 'setRenderTarget') return (next, ...args) => {
          if (next !== previous) output ??= next;
          target.setRenderTarget(next, ...args);
        };
        const value = target[key];
        return typeof value === 'function' ? value.bind(target) : value;
      },
    });
    generator = new THREE.PMREMGenerator(tracked);
    return generator.fromEquirectangular(image);
  } catch (error) {
    output?.dispose();
    throw error;
  } finally {
    // PMREM normally restores these itself, but a failed compile can
    // interrupt the blur pass with an internal framebuffer still bound.
    renderer.autoClear = clear;
    renderer.xr.enabled = xr;
    renderer.setRenderTarget(previous, face, mip);
    generator?.dispose();
    image?.dispose();
  }
}
