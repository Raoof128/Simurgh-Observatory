// Inspection stage. Renders the shipping world factory at fixed poses with a
// controlled clock. It is never bundled into game/dist.
import * as THREE from 'three';
import { createWorld } from '../../game/src/world.js';
import { stations, objective } from '../../game/src/stations.js';
import { setLock } from '../../game/src/motion.js';

const canvas = document.querySelector('canvas');
const model = globalThis.SimGame;
let world, low = false;

function reach(actions = []) {
  return actions.reduce((state, action) => model.step(state, action), model.initial());
}
const toGate = ['USE', 'PAIR', 'EXTRA', 'QUEUE', 'WITHDRAW', 'ARCHIVE'];
const steps = count => Array(count).fill('STEP');
const toTrace = [...toGate, 'UNSURE'];
const toProof = [...toTrace, ...steps(5), 'CHECK'];
const toContain = [...toProof, 'BRIGHT', 'DENIED', 'FILE'];
export const states = {
  deck: [], queue: toGate.slice(0, 4), gate: toGate, trace: toTrace,
  middle1: [...toTrace, ...steps(1)], middle2: [...toTrace, ...steps(2)],
  middle3: [...toTrace, ...steps(3)], middle4: [...toTrace, ...steps(4)],
  middle5: [...toTrace, ...steps(5)], proof: toProof, contain: toContain,
  solved: [...toContain, 'ISOLATE'], escaped: [...toContain, 'IGNORE'],
};

function shoot(options) {
  const {
    station = null, state = 'deck', breach = '', time = 4, settle = 40,
    quality = 'high', reduced = false, talking = false, eye = null, look = null, fov = 0, vega = true,
  } = options;
  const wantLow = quality === 'low';
  world ??= createWorld(canvas, wantLow);
  if (wantLow !== low) { low = wantLow; world.resize(low); }
  const spot = station ? stations[station] : { x: 0, z: 3.35, yaw: 0, pitch: 0 };
  const player = { x: options.x ?? spot.x, z: options.z ?? spot.z };
  const yaw = options.yaw ?? spot.yaw, pitch = options.pitch ?? spot.pitch;
  const snapshot = reach(states[state]);
  setLock('port', Boolean(breach));
  setLock('starboard', Boolean(breach));
  world.configure(snapshot, model.lanes(snapshot), objective(snapshot.scene, breach, new Set())[0], Boolean(breach));
  world.resetVega(player, yaw);
  const { renderer, camera } = world;
  const scene = camera.parent;
  // Step a fixed clock so damped mechanisms reach their resting pose.
  const saved = renderer.info.autoReset;
  renderer.info.autoReset = false;
  const originals = [];
  const step = 1 / 30;
  const frame = clock => world.render(clock, step, player, yaw, pitch, 0, talking, reduced);
  // Only the last few frames are drawn. Earlier ones advance the mechanisms.
  const draw = renderer.render;
  renderer.render = () => {};
  for (let i = settle; i > 2; i--) frame(time - i * step);
  renderer.render = draw;
  const guide = scene.children.find(child => child.name?.startsWith('Vega'));
  if (guide && !vega) { guide.visible = false; originals.push([guide, 'visible', true]); }
  if (eye) {
    // Clean inspection cameras override the pose after the world positions it.
    const set = camera.updateMatrixWorld;
    camera.updateMatrixWorld = function (force) {
      camera.position.set(...eye);
      if (look) camera.lookAt(...look);
      set.call(this, force);
    };
    originals.push([camera, 'updateMatrixWorld', set]);
  }
  if (fov) { camera.fov = fov; camera.updateProjectionMatrix(); }
  frame(time - step);
  renderer.info.reset();
  const started = performance.now();
  frame(time);
  const image = options.image === false ? null : canvas.toDataURL('image/png');
  const { calls, triangles } = renderer.info.render;
  const { geometries, textures } = renderer.info.memory;
  renderer.info.autoReset = saved;
  for (const [object, key, value] of originals) object[key] = value;
  if (fov) world.resize(low);
  return {
    image, calls, triangles, geometries, textures,
    submit: Number((performance.now() - started).toFixed(2)),
    buffer: [canvas.width, canvas.height],
  };
}

// Wall-clock frame pacing with a readback fence, so queued work is included.
async function pace(options, seconds = 3) {
  shoot({ ...options, image: false });
  const spot = options.station ? stations[options.station] : { x: 0, z: 3.35, yaw: 0, pitch: 0 };
  const gl = world.renderer.getContext(), pixel = new Uint8Array(4), samples = [];
  const end = performance.now() + seconds * 1000;
  let clock = 4;
  while (performance.now() < end) {
    const begun = performance.now();
    clock += 1 / 60;
    world.render(clock, 1 / 60, spot, spot.yaw, spot.pitch, 0, false, false);
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
    samples.push(performance.now() - begun);
    if (samples.length % 20 === 0) await new Promise(resolve => setTimeout(resolve));
  }
  samples.sort((a, b) => a - b);
  const at = q => Number(samples[Math.min(samples.length - 1, Math.floor(samples.length * q))].toFixed(2));
  return { frames: samples.length, p50: at(.5), p95: at(.95), p99: at(.99), buffer: [canvas.width, canvas.height] };
}

globalThis.studio = { shoot, pace, states: Object.keys(states), THREE, get world() { return world; } };
