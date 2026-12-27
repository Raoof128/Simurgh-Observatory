import * as THREE from 'three';
import { createHands } from './hands.js';
import { createVega } from './vega.js';
import { createLunarEscort } from './lunar-motion.js';
import { createLunarTerrain } from './lunar-terrain.js';
import { createLunarHabitat } from './lunar-habitat.js';
import { createLunarLight } from './lunar-light.js';
import { createLunarOptics } from './lunar-optics.js';
import { built } from './warm.js';
import { releaseScene } from './world.js';

export function createLunarWorld(renderer, environment, low = false) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(69, 1, .035, 300);
  const point = new THREE.Vector3();
  scene.environment = environment;
  scene.environmentIntensity = .24;
  scene.add(camera);
  camera.position.set(0, 1.6, 12);
  let disposed = false;
  const shadowEnabled = renderer.shadowMap.enabled;
  const shadowType = renderer.shadowMap.type;
  const lights = createLunarLight(scene);
  const optics = createLunarOptics(renderer);

  function resize(nextLow = low) {
    if (disposed) return;
    low = nextLow;
    // Match the station's pixel budget even after a phone rotates in flight.
    const width = Math.max(1, window.innerWidth);
    const height = Math.max(1, window.innerHeight);
    const pixelLimit = low ? 640000 : 2160000;
    const ratio = Math.min(Math.max(window.devicePixelRatio || 1, low ? 1 : 1.18),
      low ? 1 : 1.65, Math.sqrt(pixelLimit / (width * height)));
    renderer.setDrawingBufferSize(width, height, ratio);
    // The station's custom soft filter assumes all daylight enters through
    // a window. The open lunar deck needs ordinary directional shadows.
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.shadowMap.enabled = !low;
    lights.quality(low);
    optics.quality(low);
    camera.aspect = width / height;
    camera.fov = THREE.MathUtils.clamp(61 + (1.6 - camera.aspect) * 25, 61, 90);
    camera.updateProjectionMatrix();
  }

  function project(x, y, z, out) {
    if (disposed) return false;
    point.set(x, y, z).project(camera);
    out.x = point.x;
    out.y = point.y;
    out.z = point.z;
    return Math.abs(point.x) <= 1 && Math.abs(point.y) <= 1 && Math.abs(point.z) <= 1;
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    // The station owns the renderer and its environment across shift restarts.
    renderer.shadowMap.enabled = shadowEnabled;
    renderer.shadowMap.type = shadowType;
    optics.dispose();
    scene.environment = null;
    releaseScene(scene);
  }

  try {
    resize();
    const terrain = createLunarTerrain(scene);
    const habitat = createLunarHabitat(scene);
    const vega = createVega(scene);
    const escort = createLunarEscort(vega.root);
    const hands = createHands(camera);
    vega.root.traverse(mesh => {
      if (mesh.isMesh && mesh.material?.isMeshStandardMaterial && !mesh.material.transparent) {
        mesh.castShadow = mesh.receiveShadow = true;
      }
    });

    function resetVega(player, yaw) {
      if (disposed) return;
      hands.reset();
      escort.reset(player, yaw, camera.aspect);
    }
    resetVega(camera.position, 0);
    camera.updateMatrixWorld();

    function render(time, dt, player, yaw, pitch, speed, phase, reduced, extraction = false) {
      if (disposed) return;
      const step = Number.isFinite(dt) ? THREE.MathUtils.clamp(dt, 0, .1) : 0;
      // Frame the drawer and the iris even when the engineer opened the panel
      // from the side. The pilot's physical position and aim stay untouched.
      if (extraction) {
        camera.position.set(0, 1.6, -4.2);
        camera.rotation.set(.18, 0, 0, 'YXZ');
      } else {
        camera.position.set(player.x, 1.6, player.z);
        camera.rotation.set(pitch, yaw, 0, 'YXZ');
      }
      vega.root.visible = !extraction;
      const gait = escort(step, player, yaw, camera.aspect);
      vega.animate(time, step, gait, false, undefined, camera.position);
      hands.update(time, step, reduced ? 0 : speed, !extraction);
      terrain.update(time, reduced);
      const { power, pulse } = habitat.update(time, phase, reduced);
      lights.update(phase, power, pulse);
      optics.draw(scene, camera);
    }

    async function ready() {
      optics.compile(scene, camera);
      await built(renderer, () => !disposed);
    }

    return { ready, resetVega, render, resize, project, dispose };
  } catch (error) {
    dispose();
    throw error;
  }
}
