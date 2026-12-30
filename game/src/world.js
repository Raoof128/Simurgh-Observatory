import * as THREE from 'three';
import { drawingRatio } from './detail.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { createOptics } from './optics.js';
import { createDock } from './dock.js';
import { createRoom } from './room.js';
import { createSky } from './sky.js';
import { createHorizon } from './horizon.js';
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
import { MIRROR, createLight, createShadows, createVisibility } from './light.js';
import { surveyCamera } from './survey.js';
import { coverLens, frameLens } from './cutaway.js';
import { built } from './warm.js';

const EXPOSURE = 1.22;

function reflections(renderer) {
  // PMREM writes an RGBA16F target even when post-processing is off.
  if (!renderer.extensions.has('EXT_color_buffer_float') &&
      !renderer.extensions.has('EXT_color_buffer_half_float')) return null;
  const room = new RoomEnvironment();
  const generator = new THREE.PMREMGenerator(renderer);
  try {
    return generator.fromScene(room, .03, .1, 100, { size: 128 });
  } finally {
    generator.dispose();
    room.dispose();
  }
}

export function releaseScene(scene) {
  const resources = new Set();
  function collectMaterial(material) {
    if (!material || resources.has(material)) return;
    resources.add(material);
    for (const value of Object.values(material)) {
      if (value?.isTexture) resources.add(value);
    }
    for (const uniform of Object.values(material.uniforms ?? {})) {
      if (uniform.value?.isTexture) resources.add(uniform.value);
    }
  }
  scene.traverse(object => {
    if (object.shadow) resources.add(object.shadow);
    // BatchedMesh disposes its geometry together with its matrix textures.
    if (object.isBatchedMesh) resources.add(object);
    else if (object.geometry) resources.add(object.geometry);
    if (object.isInstancedMesh) resources.add(object);
    if (Array.isArray(object.material)) object.material.forEach(collectMaterial);
    else collectMaterial(object.material);
    collectMaterial(object.customDepthMaterial);
  });
  for (const resource of resources) resource.dispose();
  scene.environment = null;
  scene.clear();
}

// Where Vega waits. A narrow view places the guide further ahead, inside the
// right edge and clear of the Main display. `lean` turns the follower's fixed
// shoulder offset onto the same spot.
const SHOULDER = 1.04;
export function framing(aspect, fov) {
  if (aspect >= 1) return { aspect, offset: SHOULDER, lead: 1.52, lean: 0 };
  const half = Math.tan(fov * Math.PI / 360) * aspect;
  const lead = THREE.MathUtils.clamp(1.31 / half, 1.52, 2.87);
  const offset = Math.min(SHOULDER, .7 * half * lead);
  return { aspect, offset, lead, lean: Math.atan2(SHOULDER, lead) - Math.atan2(offset, lead) };
}

export function createDeckFollower(root) {
  const follow = createFollower(root);
  return (step, player, yaw, talking, frame) => {
    const p = root.position;
    const side = Math.sign((p.x - player.x) * Math.cos(yaw) - (p.z - player.z) * Math.sin(yaw)) || 1;
    return follow(step, player, yaw + side * frame.lean, talking, frame.aspect, frame.lead);
  };
}

// Building the station takes long enough to be felt, so it is written in steps.
// Between two of them the title can draw and answer.
function* assemble(canvas, lowQuality) {
  // A context cannot gain antialiasing later. Low and the flight trainer draw
  // straight to it, so they must not depend on the quality at startup.
  const renderer = new THREE.WebGLRenderer({
    canvas, antialias: true, powerPreference: 'high-performance',
  });
  renderer.toneMapping = THREE.AgXToneMapping;
  renderer.toneMappingExposure = EXPOSURE;
  // A low Sun stretches each shadow texel along the deck. This filter blends
  // between them, where the plain one leaves steps.
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.enabled = true;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(69, 1, .035, 48);
  camera.position.set(0, 1.6, 3.35);
  scene.add(camera);
  let environment, light, shadows, optics, frame, hands, preparation, disposed = false;

  function dispose() {
    if (disposed) return;
    disposed = true;
    shadows?.dispose();
    optics?.dispose();
    hands?.recall();
    releaseScene(scene);
    environment?.dispose();
    renderer.dispose();
  }

  function resize(low = lowQuality) {
    lowQuality = low;
    const width = Math.max(1, window.innerWidth);
    const height = Math.max(1, window.innerHeight);
    // Bound fragment cost on Retina displays and software WebGL.
    const ratio = drawingRatio(width, height, window.devicePixelRatio, low,
      window.matchMedia?.('(pointer:coarse)').matches === true);
    renderer.setDrawingBufferSize(width, height, ratio);
    // The canvas size is rounded down but its viewport up. Binding it again
    // makes them agree, so no quality change can stretch the view by a pixel.
    renderer.setRenderTarget(null);
    camera.aspect = width / height;
    camera.fov = THREE.MathUtils.clamp(61 + (1.6 - camera.aspect) * 25, 61, 90);
    camera.updateProjectionMatrix();
    frame = framing(camera.aspect, camera.fov);
    // The number of shadowed lights selects each material's program. Changing
    // only the renderer's flag would leave the last shadow frozen on the deck.
    if (light) light.sun.castShadow = !low;
    preparation?.resize(low);
  }

  try {
    resize();
    yield;
    environment = reflections(renderer);
    yield;
    scene.environment = environment?.texture ?? null;
    light = createLight(scene);
    const room = createRoom(scene);
    yield;
    const sky = createSky(scene);
    yield;
    const floor = createFloor(scene);
    yield;
    const startOfProps = scene.children.length;
    const hangar = createHangar(scene);
    yield;
    const terminals = createTerminals(scene);
    yield;
    const dock = createDock(scene);
    const instrument = createInstrument(scene);
    yield;
    const lock = createLock(scene);
    yield;
    const exhibits = createExhibits(scene);
    yield;
    const vega = createVega(scene);
    yield;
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
    light.sun.castShadow = !lowQuality;
    const flock = createFlock(scene, instrument.perches);
    yield;
    const horizon = createHorizon(scene, { sky, instrument });
    yield;
    optics = createOptics(renderer, scene);
    const visibility = createVisibility(scene);
    shadows = createShadows(renderer, scene, light.sun);
    // Matrices are refreshed once for all the passes of a frame.
    scene.matrixWorldAutoUpdate = false;
    hands = createHands(camera);
    const mood = createMood();
    let follow, state = { scene: 'deck' }, lanes = [], locked = false;

    function resetVega(player, yaw) {
      hands.reset();
      terminals.resetPresses();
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
      if (!place(frame.offset, frame.lead) && !place(-frame.offset, frame.lead)) {
        // Narrow aisles can be oblique to the player's view after a jump.
        search: for (const distance of [1.05, .78, .62]) {
          for (let i = 0; i < 24; i++) {
            const angle = i * Math.PI / 12;
            if (place(distance * Math.cos(angle), -distance * Math.sin(angle))) break search;
          }
        }
      }
      vega.root.rotation.y = Math.atan2(player.x - p.x, player.z - p.z);
      follow = createDeckFollower(vega.root);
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

    function positionCamera(player, yaw, pitch) {
      camera.position.set(player.x, 1.6, player.z);
      camera.rotation.set(pitch, yaw, 0, 'YXZ');
    }

    // Send the finger to the key. True means it will land, so a panel can wait
    // for it. Without a hand on the way, the console answers alone.
    function interact(id, reduced, player, yaw, pitch) {
      // A map jump and Use can both arrive before the next animation frame.
      // Test the reach from the new station, not the last rendered position.
      positionCamera(player, yaw, pitch);
      const landing = !reduced && hands.use(terminals.anchors[id]);
      return terminals.press(id, landing, reduced) && landing;
    }

    let look;
    function advance(time, step, tone, reduced) {
      const ambient = reduced ? 0 : time;
      sky.update(ambient, tone);
      horizon.update(ambient, step, tone, reduced);
      room.update?.(ambient, tone);
      floor.update?.(ambient, tone);
      dock.update(ambient, tone);
      hangar.update(ambient, tone);
      exhibits.update(ambient, tone);
      instrument.update(time, state, lanes, tone, reduced);
      flock.update(time, step, tone, reduced, Math.tan(camera.fov * Math.PI / 360) * camera.aspect);
      lock.update(ambient, reduced ? 1 : step, locked, tone);
      look = light.update(tone, sky.sun);
      scene.updateMatrixWorld();
    }
    // Choose what this view needs and refresh the shadows that it can see.
    function prepare(view) {
      const frustum = visibility.update(view, Boolean(optics) && !lowQuality);
      if (!lowQuality) shadows.draw(frustum);
    }
    function draw(view) {
      // The flight trainer borrows this renderer. Hand it back as it was.
      const previous = renderer.toneMappingExposure;
      try {
        renderer.toneMappingExposure = look.exposure;
        if (optics) optics.draw(view, lowQuality, look, sky.sun);
        else renderer.render(scene, view);
      } finally {
        renderer.toneMappingExposure = previous;
      }
    }

    function render(time, dt, player, yaw, pitch, speed, talking, reduced) {
      if (disposed) return;
      const step = THREE.MathUtils.clamp(dt, 0, .1);
      positionCamera(player, yaw, pitch);
      const gait = follow(step, player, yaw, talking, frame);
      const tone = mood.update(step, state.scene, locked, reduced);
      vega.animate(reduced ? 0 : time, step, gait, talking, tone, camera.position);
      hands.update(time, step, reduced ? 0 : speed, true);
      terminals.tick(step);
      advance(time, step, tone, reduced);
      prepare(camera);
      draw(camera);
    }
    const survey = surveyCamera(camera, vega.root, view => {
      if (disposed) return;
      prepare(view);
      draw(view);
    });
    // A fixed inspection lens on both receivers. It returns the part of the
    // drawing buffer that has the requested shape. The player never moves.
    const { lens } = instrument;
    const range = new THREE.Vector3(...lens.eye).distanceTo(new THREE.Vector3(...lens.look));
    const inspector = new THREE.PerspectiveCamera(lens.fov, 1, .1, 48);
    inspector.position.set(...lens.eye);
    inspector.lookAt(...lens.look);
    // Parts thin themselves out for cameras that are not in the scene.
    scene.add(inspector);
    function inspect(time, dt, reduced, shape) {
      const { width, height } = canvas;
      const view = frameLens(coverLens(lens, range, shape), width / height, shape);
      inspector.aspect = width / height;
      inspector.fov = view.fov;
      inspector.updateProjectionMatrix();
      if (!disposed) {
        const step = THREE.MathUtils.clamp(dt, 0, .1);
        // A press that began before the panel opened still runs to its end.
        hands.update(time, step, 0, true);
        terminals.tick(step);
        advance(time, step, mood.update(step, state.scene, locked, reduced), reduced);
        // Vega keeps casting, so stepping into this view redraws no shadow.
        prepare(inspector);
        const figure = vega.root.visible, props = camera.visible;
        vega.root.visible = camera.visible = false;
        draw(inspector);
        vega.root.visible = figure;
        camera.visible = props;
      }
      const cropHeight = height * view.visible, cropWidth = Math.min(width, cropHeight * shape);
      return { x: (width - cropWidth) / 2, y: (height - cropHeight) / 2, width: cropWidth, height: cropHeight };
    }

    // The title's own lens. `box` is the place the page keeps for the wings, so
    // the painting and the room behind it agree. The eye wanders slowly while
    // the wings hold still, and only the room beyond them turns. The shift's
    // mood is never touched, and Vega goes back to the waiting place each time.
    const crown = { x: 2.043, y: 3.12, z: -1.32 }, eye = { x: 0, y: 1.6, z: 0, looking: true };
    const welcome = { dawn: .62, alert: 0, homing: 0 };
    const scenic = new THREE.PerspectiveCamera(45, 1, .1, 48);
    scene.add(scenic);
    function backdrop(clock, dt, reduced, box) {
      if (disposed) return;
      const step = THREE.MathUtils.clamp(dt, 0, .1);
      eye.x = .3 * Math.sin(.09 * clock);
      eye.z = 3.35 + .2 * (1 - Math.cos(.063 * clock));
      const width = window.innerWidth, height = window.innerHeight;
      const reach = box.width / (2 * crown.x), focal = reach * (eye.z - crown.z);
      scenic.fov = 2 * THREE.MathUtils.radToDeg(Math.atan(height / 2 / focal));
      scenic.setViewOffset(width, height, width / 2 - eye.x * reach - (box.left + box.width / 2),
        height / 2 - (box.top + (crown.y - eye.y) * reach), width, height);
      scenic.position.set(eye.x, eye.y, eye.z);
      const { position, rotation } = vega.root, { x, y, z } = position;
      const turn = rotation.y, visible = camera.visible;
      try {
        if (width > height) position.set(1.3, 0, 1.05);
        else position.set(-1.27, 0, -.9);
        rotation.y = Math.atan2(eye.x - position.x, eye.z - position.z);
        // The first picture may be the only one, so Vega already looks up in it.
        for (let i = dt ? 1 : 40; i--;) vega.animate(clock, dt ? step : .1, 0, false, welcome, eye);
        advance(clock, step, welcome, reduced);
        look.exposure *= 1.25;
        look.shafts = .38;
        prepare(scenic);
        camera.visible = false;
        draw(scenic);
      } finally {
        // A failed live title falls back to the painting. Play can still start.
        camera.visible = visible;
        position.set(x, y, z);
        rotation.y = turn;
      }
    }

    preparation = createStationPreparation({
      renderer, scene, camera, shadows, optics, lowQuality,
      disposed: () => disposed,
      advance: () => advance(0, 0, mood.update(0, state.scene, locked, false), false),
    });
    const { ready, cancelPreparation } = preparation;
    // The crossing is one-way. Keep the room and renderer for Restart,
    // but return the station's full-size buffers before building the Moon.
    function standby() {
      if (disposed) return;
      cancelPreparation();
      shadows.free();
      optics?.release();
    }

    const settled = () => mood.settled(state.scene, locked) && instrument.settled() && flock.settled() && horizon.settled();
    return {
      ready, cancelPreparation, standby, render, survey, inspect, backdrop, configure,
      setIncursion: horizon.set, snapMood: mood.snap,
      settled, resize, interact, dispose, renderer, camera, resetVega, environment: scene.environment,
      lendGloves: hands.lend,
    };
  } catch (error) {
    dispose();
    throw error;
  }
}

// Low releases High's render targets. Even a switch back to High between
// shader polls therefore needs a new compile before the next rehearsal.
export function createStationPreparation({ renderer, scene, camera, shadows, optics, lowQuality, disposed, advance }) {
  let selection = { low: lowQuality }, prepared = null, preparing = null, rehearsal = 0;
  const pause = time => new Promise(resolve => setTimeout(resolve, time));
  function resize(low) {
    if (low !== selection.low) selection = { low };
    if (low) {
      shadows.free();
      optics?.release();
    } else optics?.resize();
  }
  function cancelPreparation() {
    rehearsal++;
    prepared = null;
  }
  async function prepareSelection(low, current, calm) {
    advance();
    if (!low) shadows.compile();
    optics.compile(camera, low);
    await built(renderer, current);
    if (!current()) return;
    const meshes = [];
    scene.traverse(object => {
      if (object.isMesh && !object.isReflector && object.layers.mask !== 1 << MIRROR) meshes.push(object);
    });
    while (meshes.length) {
      await pause(4);
      // Never take time from a flight. A panel or the title can spare it.
      while (current() && !calm()) await pause(120);
      if (!current()) return;
      optics.rehearse(camera, low, meshes.splice(-2));
    }
  }
  async function prepareAll(calm) {
    if (!optics) return;
    const ticket = rehearsal;
    const active = () => !disposed() && rehearsal === ticket;
    while (active() && prepared !== selection) {
      const attempt = selection;
      const current = () => active() && attempt === selection;
      await prepareSelection(attempt.low, current, calm);
      if (current()) {
        prepared = attempt;
        return;
      }
      // The player can launch while a quality change is pending. Wait for
      // docking before retrying, and never restart after explicit cancellation.
      while (active() && !calm()) await pause(120);
    }
  }
  const ready = (calm = () => true) => preparing ??= prepareAll(calm).finally(() => { preparing = null; });
  return { ready, resize, cancelPreparation };
}

export function createWorld(canvas, lowQuality = false) {
  const steps = assemble(canvas, lowQuality);
  let step;
  do step = steps.next(); while (!step.done);
  return step.value;
}

// The same station, one step at a time. If `wanted` stops being true on the way,
// the unfinished station releases what it had built and this rejects.
export async function openWorld(canvas, lowQuality, wanted = () => true) {
  const steps = assemble(canvas, lowQuality);
  for (;;) {
    const step = steps.next();
    if (step.done) return step.value;
    await new Promise(resolve => setTimeout(resolve, 4));
    if (!wanted()) steps.throw(new Error('The station is no longer needed'));
  }
}
