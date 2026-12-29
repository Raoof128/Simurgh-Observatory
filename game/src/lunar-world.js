import * as THREE from 'three';
import { applyFootprint, castHabitat } from './lunar-footprint.js';
import { setDeckVisibility } from './lunar-relief.js';
import { baseFootprint } from './lunar-bake.js';
import { createLunarEnvironment } from './lunar-environment.js';
import { createHands } from './hands.js';
import { createVega } from './vega.js';
import { createLunarEscort } from './lunar-motion.js';
import { createLunarTerrain } from './lunar-terrain.js';
import { addRegolith } from './lunar-regolith.js';
import { createLunarHabitat } from './lunar-habitat.js';
import { createLunarLight } from './lunar-light.js';
import { createLunarOptics } from './lunar-optics.js';
import { built } from './warm.js';
import { releaseScene } from './world.js';
import { surveyCamera } from './survey.js';

export function createLunarWorld(renderer, environment, low = false, lendGloves) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(69, 1, .035, 300);
  const point = new THREE.Vector3();
  let reflection, hands;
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
    // Match the rounded drawing buffer and viewport after rotating on Low.
    if (!renderer.getRenderTarget?.()) renderer.setRenderTarget?.(null);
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
    hands?.release?.();
    optics.dispose();
    scene.environment = null;
    reflection?.dispose();
    releaseScene(scene);
  }

  try {
    reflection = createLunarEnvironment(renderer);
    scene.environment = reflection?.texture ?? environment;
    scene.environmentIntensity = reflection ? .42 : .19;
    resize();
    const terrain = createLunarTerrain(scene);
    const habitat = createLunarHabitat(scene);
    const ground = scene.getObjectByName('Ejecta plain and crater rim');
    const mask = ground.material.uniforms.shadows.value;
    if (applyFootprint(scene, ground, mask, baseFootprint)) {
      setDeckVisibility(ground, baseFootprint.visibility);
    } else {
      castHabitat(scene, ground, mask);
    }
    const surfaceHeight = addRegolith(scene, low);
    const vega = createVega(scene);
    const escort = createLunarEscort(vega.root);
    const feet = vega.root.position;
    const mood = { alert: 0, lunar: true, dawn: .35 };
    // A standalone scene (for example the lighting studio) has its own pair.
    hands = lendGloves ? lendGloves(camera) : createHands(camera);
    vega.root.traverse(mesh => {
      if (mesh.isMesh && mesh.material?.isMeshStandardMaterial && !mesh.material.transparent) {
        mesh.castShadow = mesh.receiveShadow = true;
      }
    });

    function resetVega(player, yaw) {
      if (disposed) return;
      hands.reset();
      escort.reset(player, yaw, camera.aspect);
      feet.y = surfaceHeight(feet.x, feet.z);
    }
    resetVega(camera.position, 0);
    camera.updateMatrixWorld();

    function render(time, dt, player, yaw, pitch, speed, phase, reduced, extraction = false) {
      if (disposed) return;
      const step = Number.isFinite(dt) ? THREE.MathUtils.clamp(dt, 0, .1) : 0;
      // Frame the drawer and the iris even when the engineer opened the panel
      // from the side. The pilot's physical position and aim stay untouched.
      if (extraction) {
        camera.position.set(0, 1.6, -3.55);
        camera.rotation.set(.198, 0, 0, 'YXZ');
      } else {
        // Hold a level view with reduced motion. On foot, average the
        // slope across the pilot’s stance to avoid tracking each pebble.
        const { x, z } = player;
        const rise = reduced ? 0 : .25 * (surfaceHeight(x - .16, z) + surfaceHeight(x + .16, z)
          + surfaceHeight(x, z - .16) + surfaceHeight(x, z + .16));
        camera.position.set(x, 1.6 + rise, z);
        camera.rotation.set(pitch, yaw, 0, 'YXZ');
      }
      vega.root.visible = !extraction;
      const gait = escort(step, player, yaw, camera.aspect);
      feet.y = surfaceHeight(feet.x, feet.z);
      // Her ears fold and her hands draw in as the witness account comes
      // through. The animation rig eases into each pose without a cut.
      mood.alert = phase === 'relay' ? .38 : phase === 'witness' ? .68 : phase === 'core' ? .81 : .53;
      vega.animate(reduced ? 0 : time, step, gait, false, mood, camera.position);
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

    const survey = surveyCamera(camera, vega.root, view => {
      if (!disposed) optics.draw(scene, view);
    });
    return { ready, resetVega, render, survey, resize, project, dispose };
  } catch (error) {
    dispose();
    throw error;
  }
}
