import * as THREE from 'three';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';

// A low Sun grazes the western flank of the vaults at almost 15 degrees.
// Keep the disc, both baked horizon scans and the live shadows in register.
export const lunarSunDirection = Object.freeze(new THREE.Vector3(-.896, .253, .365).normalize());

// The panorama, receiving dish and shaders use the same nominal direction.
// The apparent half-angles are in radians, at mean Earth and Sun distances.
export const earthBearing = Object.freeze({ east: .625, elevation: .385 });
export const earthDirection = Object.freeze(new THREE.Vector3(
  earthBearing.east, earthBearing.elevation, -1).normalize());
export const earthRadius = .0166;
export const solarRadius = .00465;

export function lunarSun() {
  const sun = new THREE.DirectionalLight(0xffecd2, 6.98);
  sun.position.copy(lunarSunDirection).multiplyScalar(56);
  return sun;
}

// Two rectangular sources account for the lens and the one active task
// light. Keeping their count fixed avoids recompiling every material on a
// puzzle transition. Low detail uses the existing small point source.
export function createLunarLight(scene) {
  const sun = lunarSun();
  sun.shadow.mapSize.set(3072, 3072);
  // A fraction of a texel. A larger normal offset lifts the contact
  // shadow several centimetres off the feet at this incidence angle.
  sun.shadow.normalBias = .013;
  sun.shadow.bias = -.00004;
  Object.assign(sun.shadow.camera, {
    left: -57, right: 32, bottom: -17, top: 25, near: 1, far: 106,
  });
  sun.shadow.camera.updateProjectionMatrix();
  // Cool the shaded enamel while keeping the ground bounce under the
  // rails warm enough to separate the feet from the deck.
  const bounce = new THREE.HemisphereLight(0xb6cfe1, 0xd4ccbf, .192);
  bounce.position.set(earthBearing.east, 1 + earthBearing.elevation, -1).normalize();
  const coreTint = new THREE.Color(0xff512a);
  const lowerBandY = 2.73;
  const point = new THREE.PointLight(coreTint, 8, 5);
  point.position.set(0, lowerBandY, -7.36);
  const openSize = 1.38;
  const optic = new THREE.RectAreaLight(0xff3e14, 0, openSize, openSize);
  optic.position.set(0, 3.82, -8.24);
  optic.lookAt(0, 2.55, -5);
  const task = new THREE.RectAreaLight(0xd2efff, 0, 2.31, .09);
  // A steep rake catches the recorder shoulders and top of the pack
  // while grazing the enamel lettering. All three hoods face the same way.
  const hoodOffset = .73;
  task.position.set(0, 2.32, -9 + hoodOffset);
  task.lookAt(0, 0, -7.57);
  task.name = 'Active console strip';
  optic.name = 'Vesper optical spill';
  scene.add(sun, bounce, point, optic, task);
  function quality(low) {
    sun.castShadow = !low;
    if (low && sun.shadow.map) {
      // Disabling shadows leaves the target allocated. Three recreates a null map on High.
      sun.shadow.map.dispose();
      sun.shadow.map = null;
    }
    if (!low && !THREE.UniformsLib.LTC_FLOAT_1) RectAreaLightUniformsLib.init();
    task.visible = optic.visible = !low;
    point.visible = low;
  }
  function update(phase, power, pulse) {
    const x = phase === 'relay' ? -8 : phase === 'witness' ? 8 : 0;
    const side = x !== 0;
    const z = side ? 2 : -9;
    // Keep the red reflection local until the battery is the objective.
    // Core and secure share the same gain throughout the physical cutoff.
    optic.intensity = (side ? 3.3 : 10.8) * power;
    if (optic.visible) {
      // The leaves cross the winding as charge falls from 92% to 65%.
      // Contract its reflection with the iris. The bezel still emits a
      // little light until cutoff, even after the winding is hidden.
      const aperture = THREE.MathUtils.smoothstep(power, .65, .92);
      optic.width = optic.height = THREE.MathUtils.lerp(.52, openSize, aperture);
    }
    task.intensity = phase === 'secure' ? 0 : (side ? 21 : 15) * pulse;
    task.position.set(x, 2.32, z + hoodOffset);

    // Low has one light. At the core place its brightest reflection on
    // the lower power band, clear of the nameplate and battery lettering.
    point.position.set(x, side ? 2.1 : lowerBandY, z + 1.64);
    point.color.copy(side ? task.color : coreTint);
    point.intensity = (side ? 2.8 * pulse : 8) * power;
  }
  return { quality, update };
}
