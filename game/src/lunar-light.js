import * as THREE from 'three';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';

// One direction for the disc, the two baked horizon scans and direct light.
export const lunarSunDirection = Object.freeze(new THREE.Vector3(-.65, .27, -.72).normalize());

export function lunarSun() {
  const sun = new THREE.DirectionalLight(0xfff0da, 4.65);
  sun.position.copy(lunarSunDirection).multiplyScalar(48);
  return sun;
}

// Two rectangular sources account for the lens and the one active task
// light. Keeping their count fixed avoids recompiling every material on a
// puzzle transition. Low detail uses the existing small point source.
export function createLunarLight(scene) {
  const sun = lunarSun();
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.normalBias = .027;
  sun.shadow.bias = -.00012;
  Object.assign(sun.shadow.camera, {
    left: -22, right: 22, bottom: -8, top: 18, near: 1, far: 90,
  });
  sun.shadow.camera.updateProjectionMatrix();
  const bounce = new THREE.HemisphereLight(0xb7d6ff, 0xaba6a2, .46);
  const core = new THREE.PointLight(0xff512a, 7, 5);
  core.position.set(0, 2.1, -7.36);
  const optic = new THREE.RectAreaLight(0xff3820, 0, 1.38, 1.38);
  optic.position.set(0, 3.82, -8.24);
  optic.lookAt(0, 2.55, -5);
  const task = new THREE.RectAreaLight(0x67dfff, 0, 2.25, .14);
  task.name = 'Active console strip';
  optic.name = 'Vesper optical spill';
  scene.add(sun, bounce, core, optic, task);
  function quality(low) {
    sun.castShadow = !low;
    if (low && sun.shadow.map) {
      // Disabling shadows leaves the target allocated. Three recreates a null map on High.
      sun.shadow.map.dispose();
      sun.shadow.map = null;
    }
    if (!low && !THREE.UniformsLib.LTC_FLOAT_1) RectAreaLightUniformsLib.init();
    task.visible = optic.visible = !low;
    core.visible = low;
  }
  function update(phase, power, pulse) {
    core.intensity = 7 * power;
    optic.intensity = 11 * power;
    task.intensity = phase === 'secure' ? 0 : 15 * pulse;
    const x = phase === 'relay' ? -8 : phase === 'witness' ? 8 : 0;
    const z = x ? 2 : -9;
    task.position.set(x, 2.32, z + .70);
    task.lookAt(x, 0, z + 1.58);
  }
  return { quality, update };
}
