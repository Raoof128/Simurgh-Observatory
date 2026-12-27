import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { createOptics } from './optics.js';
import { createDock } from './dock.js';
import { createRoom } from './room.js';
import { createSky } from './sky.js';
import { createHangar } from './hangar.js';
import { createTerminals } from './terminals.js';
import { createInstrument } from './instrument.js';
import { createLock } from './lock.js';
import { createVega } from './vega.js';
import { createFloor } from './floor.js';
import { createExhibits } from './exhibits.js';
import { createHands } from './hands.js';
import { createFlock } from './flock.js';
import { clear, createFollower } from './motion.js';
import { createMood } from './mood.js';
import { coverLens, frameLens } from './cutaway.js';

function reflections(renderer, lowQuality) {
  const room = new RoomEnvironment();
  const generator = new THREE.PMREMGenerator(renderer);
  try {
    return generator.fromScene(room, .03, .1, 100, { size: lowQuality ? 64 : 128 });
  } finally {
    generator.dispose();
    room.dispose();
  }
}

function illuminate(scene) {
  const sun = new THREE.DirectionalLight(0xffc282, 2.15);
  sun.position.set(-5.55, 3.4, -10);
  scene.add(sun, new THREE.HemisphereLight(0xbbd9ff, 0x785336, .57));

  sun.castShadow = true;
  sun.shadow.mapSize.set(1536, 1536);
  sun.shadow.normalBias = .025;
  sun.shadow.bias = -.00024;
  Object.assign(sun.shadow.camera, { left: -11, right: 11, bottom: -8, top: 8, near: .1, far: 33 });
  sun.shadow.camera.updateProjectionMatrix();

  function lamp(color, intensity, range, x, y, z) {
    const light = new THREE.PointLight(color, intensity, range);
    light.position.set(x, y, z);
    scene.add(light);
  }
  lamp(0xffb86c, 13, 7, 2.65, 3.15, 1.35);
  lamp(0x4fcfff, 12, 6, -.35, 1.1, -1.0);
  lamp(0xffc984, 42, 11, -2.6, 5.3, 7.5);
}

export function releaseScene(scene) {
  const resources = new Set();
  scene.traverse(object => {
    if (object.shadow) resources.add(object.shadow);
    if (object.geometry) resources.add(object.geometry);
    if (object.isInstancedMesh) resources.add(object);
    if (!object.material) return;
    const materials = Array.isArray(object.material) ? object.material : [object.material];
    for (const material of materials) {
      if (resources.has(material)) continue;
      resources.add(material);
      for (const value of Object.values(material)) {
        if (value?.isTexture) resources.add(value);
      }
      for (const uniform of Object.values(material.uniforms ?? {})) {
        if (uniform.value?.isTexture) resources.add(uniform.value);
      }
    }
  });
  for (const resource of resources) resource.dispose();
  scene.environment = null;
  scene.clear();
}

export function createWorld(canvas, lowQuality = false) {
  const renderer = new THREE.WebGLRenderer({
    canvas, antialias: !lowQuality, powerPreference: 'high-performance',
  });
  renderer.toneMapping = THREE.AgXToneMapping;
  renderer.toneMappingExposure = 1.22;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(69, 1, .035, 48);
  camera.position.set(0, 1.6, 3.35);
  scene.add(camera);
  let environment, optics, disposed = false;

  function dispose() {
    if (disposed) return;
    disposed = true;
    optics?.dispose();
    releaseScene(scene);
    environment?.dispose();
    renderer.dispose();
  }

  function resize(low = lowQuality) {
    lowQuality = low;
    const width = Math.max(1, window.innerWidth);
    const height = Math.max(1, window.innerHeight);
    // Bound fragment cost on Retina displays and software WebGL.
    const pixels = low ? 640000 : 2160000;
    const ratio = Math.min(Math.max(window.devicePixelRatio || 1, low ? 1 : 1.18), low ? 1 : 1.65,
      Math.sqrt(pixels / (width * height)));
    renderer.setDrawingBufferSize(width, height, ratio);
    camera.aspect = width / height;
    camera.fov = THREE.MathUtils.clamp(61 + (1.6 - camera.aspect) * 25, 61, 90);
    camera.updateProjectionMatrix();
    renderer.shadowMap.enabled = !low;
    optics?.resize();
  }

  try {
    resize();
    environment = reflections(renderer, lowQuality);
    scene.environment = environment.texture;
    scene.environmentIntensity = .32;
    illuminate(scene);
    const room = createRoom(scene);
    const sky = createSky(scene);
    const floor = createFloor(scene);
    const startOfProps = scene.children.length;
    const hangar = createHangar(scene);
    const terminals = createTerminals(scene);
    const dock = createDock(scene);
    const instrument = createInstrument(scene);
    const lock = createLock(scene);
    const exhibits = createExhibits(scene);
    const vega = createVega(scene);
    // The pressure shell encloses the sun. Only opaque props cast into the bay.
    for (const prop of scene.children.slice(startOfProps)) {
      prop.traverse(mesh => {
        if (mesh.isMesh && mesh.material?.isMeshStandardMaterial && !mesh.material.transparent) {
          mesh.castShadow = true;
        }
      });
    }
    scene.traverse(mesh => {
      if (mesh.material?.isMeshStandardMaterial) mesh.receiveShadow = true;
    });
    const flock = createFlock(scene, instrument.perches);
    optics = createOptics(renderer, scene);
    const hands = createHands(camera);
    const mood = createMood();
    let follow, state = { scene: 'deck' }, lanes = [], locked = false;

    function resetVega(player, yaw) {
      hands.reset();
      const p = vega.root.position;
      const cos = Math.cos(yaw), sin = Math.sin(yaw);
      // Prefer the same shoulder and lead as the idle follower. A clear
      // segment keeps both characters on the same side of the lock.
      function place(right, ahead) {
        const x = player.x + right * cos - ahead * sin;
        const z = player.z - right * sin - ahead * cos;
        if (!clear(player, { x, z })) return false;
        p.set(x, 0, z);
        return true;
      }
      const offset = Math.min(1.04, camera.aspect * 1.05);
      const lead = camera.aspect < 1 ? 1.57 : 1.52;
      if (!place(offset, lead) && !place(-offset, lead)) {
        // Narrow aisles can be oblique to the player's view after a jump.
        search: for (const distance of [1.05, .78, .62]) {
          for (let i = 0; i < 24; i++) {
            const angle = i * Math.PI / 12;
            if (place(distance * Math.cos(angle), -distance * Math.sin(angle))) break search;
          }
        }
      }
      vega.root.rotation.y = Math.atan2(player.x - p.x, player.z - p.z);
      follow = createFollower(vega.root);
    }
    resetVega(camera.position, 0);

    function configure(nextState, nextLanes, targetId, isLocked) {
      state = nextState;
      lanes = nextLanes;
      locked = Boolean(isLocked);
      if (locked) lock.faceLab(state.scene === 'contain');
      floor.setTarget(targetId ?? null);
      terminals.update(state, lanes, targetId ?? null);
    }

    // Send the finger to the key. True means it will land, so a panel can wait
    // for it. Without a hand on the way, the console answers alone.
    function interact(id, reduced) {
      const landing = !reduced && hands.use(terminals.anchors[id]);
      return terminals.press(id, landing, reduced) && landing;
    }

    function advance(time, step, reduced) {
      const ambient = reduced ? 0 : time;
      const light = mood.update(step, state.scene, locked, reduced);
      sky.update(ambient, light);
      room.update?.(ambient, light);
      floor.update?.(ambient, light);
      dock.update(ambient, light);
      hangar.update(ambient, light);
      exhibits.update(ambient, light);
      instrument.update(time, state, lanes, light, reduced);
      flock.update(time, step, light, reduced);
      lock.update(ambient, reduced ? 1 : step, locked, light);
    }
    function render(time, dt, player, yaw, pitch, speed, talking, reduced) {
      if (disposed) return;
      const step = THREE.MathUtils.clamp(dt, 0, .1);
      camera.position.set(player.x, 1.6, player.z);
      camera.rotation.set(pitch, yaw, 0, 'YXZ');
      const gait = follow(step, player, yaw, talking, camera.aspect, 1.52);
      vega.animate(time, step, gait, talking);
      hands.update(time, step, reduced ? 0 : speed, true);
      terminals.tick(step);
      advance(time, step, reduced);
      optics.draw(camera, lowQuality);
    }

    // A fixed inspection lens on both receivers. It returns the part of the
    // drawing buffer that has the requested shape. The player never moves.
    const { lens } = instrument;
    const range = new THREE.Vector3(...lens.eye).distanceTo(new THREE.Vector3(...lens.look));
    const inspector = new THREE.PerspectiveCamera(lens.fov, 1, .1, 48);
    inspector.position.set(...lens.eye);
    inspector.lookAt(...lens.look);
    function inspect(time, dt, reduced, shape) {
      const { width, height } = canvas;
      const frame = frameLens(coverLens(lens, range, shape), width / height, shape);
      inspector.aspect = width / height;
      inspector.fov = frame.fov;
      inspector.updateProjectionMatrix();
      inspector.updateMatrixWorld();
      if (!disposed) {
        const step = THREE.MathUtils.clamp(dt, 0, .1);
        // A press that began before the panel opened still runs to its end.
        hands.update(time, step, 0, true);
        terminals.tick(step);
        advance(time, step, reduced);
        const figure = vega.root.visible, props = camera.visible;
        vega.root.visible = camera.visible = false;
        optics.draw(inspector, lowQuality);
        vega.root.visible = figure;
        camera.visible = props;
      }
      const cropHeight = height * frame.visible, cropWidth = Math.min(width, cropHeight * shape);
      return { x: (width - cropWidth) / 2, y: (height - cropHeight) / 2, width: cropWidth, height: cropHeight };
    }

    const settled = () => mood.settled(state.scene, locked) && instrument.settled() && flock.settled();
    return { render, inspect, configure, snapMood: mood.snap, settled, resize, interact, dispose, renderer, camera, resetVega, environment: environment.texture };
  } catch (error) {
    dispose();
    throw error;
  }
}
