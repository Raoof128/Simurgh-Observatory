import * as THREE from 'three';
import { createSky } from './sky.js';
import { createCockpit } from './cockpit.js';
import { createApproach } from './approach.js';
import { releaseScene } from './world.js';

const { clamp, damp } = THREE.MathUtils;
const DISTANCE = 139, BRAKE_AT = 30, CRUISE = 6.9, LIMIT = 3.5;
const bindings = new Map([
  ['KeyA', 'left'], ['ArrowLeft', 'left'], ['KeyD', 'right'], ['ArrowRight', 'right'],
  ['KeyW', 'up'], ['ArrowUp', 'up'], ['KeyS', 'down'], ['ArrowDown', 'down'], ['Space', 'brake'],
]);

function initialFlight() {
  return { x: 0, y: 0, vx: 0, vy: 0, speed: CRUISE, range: DISTANCE, braking: false };
}

// Repeatable drift along the route lets the pilot learn each correction.
// Thrusters damp residual velocity when released, but retain position.
function advance(flight, dt, side, lift, brake) {
  const f = flight;
  const progress = clamp((DISTANCE - f.range) / 120, 0, 1);
  const drift = Math.sin(3 * Math.PI * progress);
  const heave = Math.sin(2 * Math.PI * progress);
  f.vx = damp(f.vx, side * 2.75 + drift * .94, 6, dt);
  f.vy = damp(f.vy, lift * 1.8 - heave * .56, 6, dt);
  f.x = clamp(f.x + f.vx * dt, -3.8, 3.8);
  f.y = clamp(f.y + f.vy * dt, -1.9, 1.9);

  // Wheel brakes engage only once the landing gear reaches the runway.
  f.braking = f.range <= BRAKE_AT && brake;
  const speed = clamp(f.speed + (f.braking ? -1.6 : .85) * dt, 2.7, CRUISE);
  f.range = Math.max(0, f.range - (f.speed + speed) * .5 * dt);
  f.speed = speed;
}

function guidance(root) {
  function add(tag, className, text = '', parent = root) {
    const node = document.createElement(tag);
    node.className = className;
    node.textContent = text;
    if (tag === 'button') node.type = 'button';
    parent.append(node);
    return node;
  }
  const exit = add('button', 'flight-exit', 'Return to deck ');
  add('kbd', '', 'Esc', exit);
  exit.setAttribute('aria-keyshortcuts', 'Escape');
  const meter = add('div', 'flight-meter');
  const dial = add('div', 'flight-dial', '', meter);
  dial.setAttribute('aria-hidden', 'true');
  const ring = add('div', 'flight-ring', '', dial);
  const wings = add('span', 'flight-wings', '', ring);
  const data = add('div', 'flight-data', '', meter);
  add('span', '', 'To dock', data);
  const range = add('strong', '', '', data);
  add('span', '', 'Speed', data);
  const speed = add('strong', '', '', data);
  const course = add('div', 'flight-course', '', meter);
  course.setAttribute('role', 'status');
  const brake = add('div', 'flight-brake', '', meter);
  brake.setAttribute('role', 'status');

  const controls = add('div', 'flight-controls');
  const hints = add('div', 'flight-keys', '', controls);
  add('kbd', '', 'WASD', hints);
  hints.append(' or arrows to steer     /     Hold ');
  add('kbd', '', 'Space', hints);
  hints.append(' to brake');
  const pad = add('div', 'flight-pad', '', controls);
  const buttons = [];
  for (const [id, label] of [['up', '↑'], ['left', '←'], ['down', '↓'], ['right', '→'], ['brake', 'Brake']]) {
    const button = add('button', '', label, id === 'brake' ? controls : pad);
    button.dataset.fly = id;
    button.setAttribute('aria-label', id === 'brake' ? 'Hold to brake' : 'Steer ' + id);
    buttons.push(button);
  }

  const panel = add('div', 'flight-panel');
  const message = add('div', 'flight-message', '', panel);
  message.setAttribute('role', 'status');
  const heading = add('h2', '', '', message);
  const body = add('p', '', '', message);
  const action = add('button', 'prime', '', panel);
  action.setAttribute('aria-describedby', 'flight-instructions');
  body.id = 'flight-instructions';
  return { exit, meter, wings, range, speed, course, brake, controls, buttons, panel, heading, body, action };
}

function setText(node, text) {
  if (node.textContent !== text) node.textContent = text;
}

function illuminate(scene, camera) {
  const sun = new THREE.DirectionalLight(0xffd19b, 3.25);
  sun.position.set(-12, 6, -7);
  const arch = new THREE.PointLight(0xffae58, 95, 17);
  arch.position.set(0, 3.2, 3);
  const yoke = new THREE.PointLight(0xffbd7c, .88, 2);
  yoke.position.set(-.42, .13, -.6);
  camera.add(yoke);
  scene.add(camera, arch, sun, new THREE.HemisphereLight(0xc3defc, 0x667794, 1.08));
}

export function createReplay(renderer, environment, audio, exit) {
  const root = document.getElementById('replay');
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(64, 1, .02, 420);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let sky, cockpit, approach, ui;
  try {
    scene.environment = environment;
    scene.environmentIntensity = .46;
    illuminate(scene, camera);
    sky = createSky(scene);
    approach = createApproach(scene);
    cockpit = createCockpit(camera);
    ui = guidance(root);
  } catch (error) {
    releaseScene(scene);
    root.replaceChildren();
    throw error;
  }

  const keys = new Set(), fingers = new Map();
  let session, flight, phase = 'off';
  let enginePower = null, brakeHeard = false;

  function updateEngine() {
    let power = null;
    if (phase === 'flying') {
      // Leave headroom for course corrections. Quantize the load so a steady
      // approach doesn't write to the audio player on every rendered frame.
      const thrust = Math.min(1, Math.hypot(flight.vx / 2.75, flight.vy / 1.8));
      power = Math.round(84 * flight.speed / CRUISE + 16 * thrust) / 100;
    }
    if (power === enginePower) return;
    enginePower = power;
    audio.flight(power);
  }

  function held(name) {
    for (const code of keys) if (bindings.get(code) === name) return true;
    for (const id of fingers.values()) if (id === name) return true;
    return false;
  }
  function clearInputs() {
    keys.clear();
    fingers.clear();
    for (const button of ui.buttons) button.classList.remove('held');
  }

  function panel(phaseName, title, message, label) {
    phase = phaseName;
    updateEngine();
    clearInputs();
    ui.controls.hidden = true;
    ui.panel.hidden = false;
    ui.heading.textContent = title;
    ui.body.textContent = message;
    ui.action.textContent = label;
    ui.action.focus({ preventScroll: true });
  }
  function pause() {
    if (phase === 'flying') {
      panel('paused', 'Approach paused', instructions(), 'Resume');
      audio.stop();
    }
  }
  function instructions() {
    const touch = matchMedia('(any-pointer: coarse), (max-width: 760px)').matches;
    const steer = touch ? 'the arrows' : 'WASD or arrows';
    const brake = touch ? 'Brake' : 'Space';
    return 'Use ' + steer + ' to keep the wing marker inside the ring. At 30 m, hold ' +
      brake + ' until docking at ' + LIMIT + ' m/s or less.';
  }
  function fly() {
    if (document.hidden || phase === 'flying') return;
    if (phase !== 'paused') {
      flight = initialFlight();
      brakeHeard = false;
    }
    phase = 'flying';
    audio.mode('play');
    ui.panel.hidden = true;
    ui.controls.hidden = false;
    root.focus({ preventScroll: true });
    updateEngine();
  }

  function readout() {
    const f = flight;
    // The instrument normalizes the rectangular portal's different safety
    // margins. The centre dot crossing the ring is the actual pass boundary.
    const x = f.x / 1.2, y = f.y / .78;
    const aligned = Math.hypot(x, y) <= 1;
    const safe = f.speed <= LIMIT;
    const steer = Math.abs(x) >= Math.abs(y)
      ? (x > 0 ? 'Steer left' : 'Steer right')
      : (y > 0 ? 'Steer down' : 'Steer up');
    ui.wings.style.transform = 'translate(' + x * 100 + '%, ' + -y * 100 + '%)';
    ui.meter.classList.toggle('aligned', aligned);
    ui.meter.classList.toggle('on-runway', f.range <= BRAKE_AT);
    setText(ui.range, Math.ceil(f.range) + ' m');
    // Round speed up to avoid promising a safe landing just above the limit.
    setText(ui.speed, (Math.ceil(f.speed * 10) / 10).toFixed(1) + ' m/s');
    setText(ui.course, aligned ? 'Aligned' : steer);
    setText(ui.brake, f.range > BRAKE_AT ? 'Brake at 30 m' :
      f.range === 0 ? (safe ? 'Speed safe' : 'Too fast') :
        f.braking ? (safe ? 'Keep braking' : 'Braking') : 'Hold brake');
    if (phase !== 'flying' || f.range > 0) return;
    const success = aligned && safe;
    const feedback = !aligned && !safe ? 'Centre the wings and hold the brake from 30 m.' :
      !aligned ? 'Speed was good. Keep the wing marker inside the ring at docking.' :
        'You were lined up. Hold the brake from 30 m until docking.';
    panel('result', success ? 'Docking complete' : 'Approach waved off',
      success ? 'Clamps locked at ' + ui.speed.textContent + '. Welcome home, pilot.' : feedback,
      success ? 'Fly again' : 'Retry approach');
    audio.cue(success ? 'dock' : 'error');
  }

  function keydown(event) {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
    // Holding the brake across touchdown must not click the newly focused retry button.
    if (event.repeat && event.code === 'Space') {
      event.preventDefault();
    } else if (event.code === 'Escape') {
      event.preventDefault();
      if (!event.repeat) exit();
    } else if (phase === 'flying' && bindings.has(event.code)) {
      event.preventDefault();
      if (!event.repeat) keys.add(event.code);
    }
  }
  function press(event) {
    if (phase !== 'flying' || event.button !== 0) return;
    event.preventDefault();
    fingers.set(event.pointerId, event.currentTarget.dataset.fly);
    try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* Window also tracks release. */ }
  }

  function start() {
    if (phase !== 'off') return;
    session = new AbortController();
    const options = { signal: session.signal };
    window.addEventListener('keydown', keydown, options);
    window.addEventListener('keyup', event => keys.delete(event.code), options);
    window.addEventListener('blur', pause, options);
    document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); }, options);
    for (const button of ui.buttons) button.addEventListener('pointerdown', press, options);
    for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      window.addEventListener(name, event => fingers.delete(event.pointerId), { ...options, capture: true });
    }
    ui.action.addEventListener('click', fly, options);
    ui.exit.addEventListener('click', () => exit(), options);
    root.tabIndex = -1;
    root.hidden = false;
    flight = initialFlight();
    resize();
    readout();
    panel('ready', 'Final approach', instructions(), 'Begin approach');
  }
  function resize() {
    camera.aspect = Math.max(1, window.innerWidth) / Math.max(1, window.innerHeight);
    camera.fov = clamp(64 + (1.2 - camera.aspect) * 35, 64, 95);
    camera.updateProjectionMatrix();
  }
  function frame(time, dt) {
    if (!session || document.hidden || root.hidden) return;
    const f = flight;
    if (phase === 'flying') {
      const before = f.range;
      const side = held('right') - held('left'), lift = held('up') - held('down');
      const brake = held('brake');
      // Bound integration steps on slower displays and after a suspended frame.
      const step = Number.isFinite(dt) ? clamp(dt, 0, .1) : 0;
      const count = Math.ceil(step * 60);
      for (let i = 0; i < count && f.range > 0; i++) advance(f, step / count, side, lift, brake);
      if (before > BRAKE_AT && f.range <= BRAKE_AT) audio.cue('guide');
      if (f.braking && !brakeHeard) {
        brakeHeard = true;
        audio.cue('brake');
      }
      if (f.range > 0) updateEngine();
      for (const button of ui.buttons) button.classList.toggle('held', held(button.dataset.fly));
      readout();
    }
    const bank = reduced.matches || phase === 'result' ? 0 : clamp(f.vx / 3.5, -1, 1);
    camera.position.set(f.x, .5 + f.y, 9 + f.range);
    camera.rotation.set(-.045 - .05 * Math.min(1, f.range / 28), 0, -bank * .075);
    const ambient = reduced.matches ? 0 : time;
    sky.update(ambient);
    approach.update(ambient);
    cockpit.update(ambient, bank, phase === 'flying' && f.braking);
    renderer.render(scene, camera);
  }
  function stop() {
    if (!session) return;
    session.abort();
    session = null;
    clearInputs();
    root.hidden = true;
    phase = 'off';
    updateEngine();
  }
  function dispose() {
    if (phase === 'disposed') return;
    stop();
    phase = 'disposed';
    root.replaceChildren();
    releaseScene(scene);
  }
  return { start, resize, frame, stop, dispose };
}
