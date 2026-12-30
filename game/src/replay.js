import * as THREE from 'three';
import { tr } from './locale.js';
import { createLunarEnvironment } from './lunar-environment.js';
import { createSky } from './sky.js';
import { createCockpit, flightFov } from './cockpit.js';
import { createApproach } from './approach.js';
import { lunarSun } from './lunar-light.js';
import { createLunarApproach } from './lunar-approach.js';
import { built } from './warm.js';
import { releaseScene } from './world.js';

const { clamp, damp } = THREE.MathUtils;
const DISTANCE = 139;
// Subtracting thousands of steps from 139 m accumulates more roundoff than
// speed or normalized alignment. Only snap at an actual decision boundary.
const RANGE_ROUNDOFF = 4e-11;
function snapBoundary(value, boundary, tolerance = 1e-12) {
  return Math.abs(value - boundary) <= tolerance ? boundary : value;
}

const routes = {
  station: {
    name: 'Observatory', cruise: 7.8, brakeAt: 30,
    limit: 3.5, crawl: 3, deceleration: 2.2, width: 1.2, height: .78,
    clearance: 'Enter observatory',
  },
  moon: {
    name: 'Lunar base', cruise: 8.6, brakeAt: 34,
    limit: 3, crawl: 2.55, deceleration: 2.05, width: 1.05, height: .72,
    clearance: 'Enter lunar base',
  },
};
const bindings = new Map([
  ['KeyA', 'left'], ['ArrowLeft', 'left'], ['KeyD', 'right'], ['ArrowRight', 'right'],
  ['KeyW', 'up'], ['ArrowUp', 'up'], ['KeyS', 'down'], ['ArrowDown', 'down'], ['Space', 'brake'],
]);
const activationKeys = new Set(['Space', 'Enter', 'NumpadEnter']);

export function initialFlight(destination = 'station', assisted = false) {
  if (typeof destination !== 'string' || !Object.hasOwn(routes, destination)) {
    throw new RangeError('Unknown flight destination');
  }
  const lunar = destination === 'moon';
  return {
    destination, assisted: assisted === true, x: lunar ? 2.1 : -1.35, y: lunar ? -.62 : .24,
    vx: 0, vy: 0, speed: routes[destination].cruise, range: DISTANCE, braking: false,
  };
}

// The dial, guidance and terminal result use a single elliptical clearance
// envelope. An overspeed arrival is unsafe even with an exact centreline.
export function flightFix(f) {
  const route = routes[f.destination];
  const x = f.x / route.width, y = f.y / route.height;
  const aligned = snapBoundary(Math.hypot(x, y), 1) <= 1;
  const speed = snapBoundary(f.speed, route.limit);
  const safe = speed <= route.limit;
  const steer = Math.abs(x) >= Math.abs(y)
    ? (x > 0 ? 'Steer left' : 'Steer right')
    : (y > 0 ? 'Steer down' : 'Steer up');
  return {
    x, y, aligned, safe,
    // Round actual overspeed up while keeping an exact limit on the notch.
    speedTenths: Math.ceil(speed * 10),
    course: aligned ? 'Aligned' : steer,
    docked: f.range === 0 && aligned && safe,
  };
}

function axis(value) {
  return Number.isFinite(value) ? clamp(value, -1, 1) : 0;
}

// The two final approaches have different closing speeds and lateral drift.
// Positional error persists after a correction. Assist steers the same vehicle
// and brakes in the same capture zone, without snapping to the pad.
export function advanceFlight(f, seconds, side = 0, lift = 0, brake = false) {
  if (!(seconds > 0) || !Number.isFinite(seconds) || !f.range) return;
  const route = routes[f.destination], lunar = f.destination === 'moon';
  const duration = Math.min(seconds, .1);
  const count = Math.ceil(duration * 120), step = duration / count;
  const roll = axis(side), pitch = axis(lift);
  for (let i = 0; i < count && f.range > 0; i++) {
    const u = clamp((DISTANCE - f.range) / (DISTANCE - route.brakeAt), 0, 1);
    const drift = lunar ? -.96 * Math.sin(3 * Math.PI * u) : .95 * Math.sin(3 * Math.PI * u);
    const heave = lunar ? -.62 * Math.sin(3 * Math.PI * u) : -.48 * Math.sin(2 * Math.PI * u);
    const steer = f.assisted ? axis((-1.45 * f.x - .2 * f.vx - drift) / 2.75) : roll;
    const climb = f.assisted ? axis((-1.45 * f.y - .2 * f.vy - heave) / 1.8) : pitch;
    f.braking = f.range <= route.brakeAt && (f.assisted || brake === true);
    let speed = clamp(f.speed + (f.braking ? -route.deceleration : .85) * step, route.crawl, route.cruise);
    const distance = (f.speed + speed) * .5 * step;
    let dt = step;
    const remaining = f.range - distance;
    const contact = remaining <= RANGE_ROUNDOFF;
    if (contact) {
      // Stop every axis at contact. A full final step would let the pilot
      // brake or steer across a clearance boundary after crossing the pad.
      const acceleration = (speed - f.speed) / step;
      speed = Math.sqrt(f.speed ** 2 + 2 * acceleration * f.range);
      dt = 2 * f.range / (f.speed + speed);
    }
    const tx = steer * 2.75 + drift, ty = climb * 1.8 + heave;
    const vx = damp(f.vx, tx, 6, dt), vy = damp(f.vy, ty, 6, dt);
    // Integrate exponential damping up to contact. Using the final velocity
    // for the entire step can turn the same correction into a miss at 60 Hz.
    f.x = clamp(f.x + tx * dt + (f.vx - vx) / 6, -3.8, 3.8);
    f.y = clamp(f.y + ty * dt + (f.vy - vy) / 6, -1.9, 1.9);
    f.vx = vx;
    f.vy = vy;
    f.range = contact ? 0 : snapBoundary(remaining, route.brakeAt, RANGE_ROUNDOFF);
    f.speed = speed;
  }
}

function guidance(root, route) {
  function add(tag, className, text = '', parent = root) {
    const node = document.createElement(tag);
    node.className = className;
    node.textContent = text;
    if (tag === 'button') node.type = 'button';
    parent.append(node);
    return node;
  }
  root.setAttribute('aria-label', tr('{0} flight controls', tr(route.name)));
  const pause = add('button', 'flight-pause', tr('Pause'));
  pause.dataset.flight = 'pause';
  pause.setAttribute('aria-keyshortcuts', 'Escape');
  add('kbd', '', 'Esc', pause);

  const meter = add('div', 'flight-meter');
  const data = add('div', 'flight-data', '', meter);
  // Range and speed read the same way: a figure, a bar with one notch, a call.
  function gauge(name, label, unit, notch) {
    const box = add('div', 'flight-gauge flight-' + name, '', data);
    add('span', '', tr(label), box);
    const reading = add('strong', '', '', box);
    const figure = add('b', '', '', reading);
    reading.append(' ' + tr(unit));
    const track = add('div', 'flight-track', '', box);
    track.setAttribute('aria-hidden', 'true');
    track.style.setProperty('--notch', 100 * notch + '%');
    return { figure, fill: add('div', 'flight-progress', '', track), call: add('div', 'flight-call', '', box) };
  }
  const range = gauge('range', 'To dock', 'm', 1 - route.brakeAt / DISTANCE);
  const speed = gauge('speed', 'Speed', 'm/s', route.limit / route.cruise);
  const brake = range.call;
  brake.classList.add('flight-brake');
  brake.setAttribute('role', 'status');
  const dial = add('div', 'flight-dial', '', meter);
  dial.setAttribute('aria-hidden', 'true');
  const ring = add('div', 'flight-ring', '', dial);
  const wings = add('span', 'flight-wings', '', ring);
  add('i', 'flight-steer', '', dial);
  const course = add('div', 'flight-course', '', meter);
  course.setAttribute('role', 'status');

  const controls = add('div', 'flight-controls');
  const hints = add('div', 'flight-keys', '', controls);
  for (const [key, use] of [['WASD', 'or arrows to steer'], ['Space', 'Hold to brake']]) {
    const hint = add('span', '', '', hints);
    add('kbd', '', key, hint);
    hint.append(' ' + tr(use));
  }
  const pad = add('div', 'flight-pad', '', controls);
  const buttons = [];
  for (const [id, label] of [['up', '↑'], ['left', '←'], ['down', '↓'], ['right', '→'], ['brake', 'Brake']]) {
    const button = add('button', '', id === 'brake' ? tr(label) : label, id === 'brake' ? controls : pad);
    button.dataset.fly = id;
    button.setAttribute('aria-label', tr(id === 'brake' ? 'Hold to brake' : 'Steer ' + id));
    buttons.push(button);
  }
  const manual = add('button', 'flight-manual', tr('Flight assist is on.') + ' ');
  manual.dataset.flight = 'manual';
  add('b', '', tr('Take control'), manual);

  const panel = add('div', 'flight-panel');
  add('div', 'flight-seal', '', panel).setAttribute('aria-hidden', 'true');
  const message = add('div', 'flight-message', '', panel);
  message.setAttribute('role', 'status');
  const heading = add('h2', '', '', message);
  const checks = add('ul', 'flight-checks', '', message);
  const verdicts = [add('li', '', '', checks), add('li', '', '', checks)];
  const body = add('p', '', '', message);
  const commands = add('div', 'flight-commands', '', panel);
  const action = add('button', 'prime', '', commands);
  const assist = add('button', 'flight-assist', tr('Flight assist'), commands);
  assist.dataset.flight = 'assist';
  action.setAttribute('aria-describedby', 'flight-instructions');
  body.id = 'flight-instructions';
  return { pause, meter, wings, range, speed, course, brake, controls, buttons, manual,
    panel, heading, checks, verdicts, body, action, assist };
}

function setText(node, text) {
  if (node.textContent !== text) node.textContent = text;
}

function illuminate(scene, camera, lunar, shadows) {
  const sun = lunar ? lunarSun() : new THREE.DirectionalLight(0xffd19b, 3.25);
  if (!lunar) sun.position.set(-12, 6, -7);
  if (shadows) {
    // The sun and valley are fixed. Cache just the structures and near
    // ejecta in a single sun view. The distant ridges shade themselves.
    sun.castShadow = true;
    sun.target.position.set(0, -3, 55);
    scene.add(sun.target);
    sun.position.normalize().multiplyScalar(190).add(sun.target.position);
    const { shadow } = sun;
    Object.assign(shadow.camera, {
      left: -91, right: 99, bottom: -39, top: 45, near: 1, far: 370,
    });
    shadow.camera.updateProjectionMatrix();
    shadow.mapSize.set(2048, 1024);
    shadow.bias = -.000055;
    shadow.normalBias = .043;
    shadow.intensity = .83;
    shadow.autoUpdate = false;
    shadow.needsUpdate = true;
  }
  const arch = new THREE.PointLight(0xffae58, 95, 17);
  arch.position.set(0, 3.2, 3);
  const yoke = new THREE.PointLight(0xffbd7c, .88, 2);
  yoke.position.set(-.42, .13, -.6);
  camera.add(yoke);
  const fill = lunar ? new THREE.HemisphereLight(0xa3ccff, 0xc6b3a5, .52)
    : new THREE.HemisphereLight(0xc3defc, 0x667794, 1.08);
  scene.add(camera, arch, sun, fill);
}

export function createReplay(renderer, environment, audio, onDock, still, destination = 'station',
    low = false, usingKeyboard = () => true) {
  let flight = initialFlight(destination);
  const route = routes[destination], lunar = destination === 'moon';
  const root = document.getElementById('replay');
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(64, 1, .02, 420);
  const motion = still ? null : matchMedia('(prefers-reduced-motion: reduce)');
  const reducedMotion = still ?? (() => motion.matches);
  const shadows = lunar && !low && renderer.shadowMap?.enabled;
  let sky, cockpit, approach, ui, reflection;
  try {
    if (lunar) reflection = createLunarEnvironment(renderer);
    scene.environment = reflection?.texture ?? environment;
    scene.environmentIntensity = reflection ? .72 : .46;
    illuminate(scene, camera, lunar, shadows);
    if (!lunar) sky = createSky(scene);
    approach = lunar ? createLunarApproach(scene, shadows) : createApproach(scene);
    cockpit = createCockpit(camera, lunar);
    ui = guidance(root, route);
  } catch (error) {
    releaseScene(scene);
    reflection?.dispose();
    root.replaceChildren();
    throw error;
  }

  const keys = new Map(), fingers = new Map();
  const keyTaps = new Map(), taps = new Map();
  const pending = [keyTaps, taps];
  let inputFrame = 0;
  let session, phase = 'off', delivered = false, drawable = false;
  let redrawPending = false;
  let withinClearance = false;
  let enginePower = null, brakeHeard = false;
  let lastBank = 0;

  function updateEngine() {
    let power = null;
    if (phase === 'flying') {
      const thrust = Math.min(1, Math.hypot(flight.vx / 2.75, flight.vy / 1.8));
      power = Math.round(84 * flight.speed / route.cruise + 16 * thrust) / 100;
    }
    if (power === enginePower) return;
    enginePower = power;
    audio.flight(power);
  }
  function held(name) {
    if (keyTaps.has(name) || taps.has(name)) return true;
    for (const press of keys.values()) if (press.name === name) return true;
    for (const press of fingers.values()) if (press.name === name) return true;
    return false;
  }
  function hold(name, event) {
    return { name, start: event.timeStamp, frame: inputFrame };
  }
  function recover(press, event, queue) {
    // Only a press missed by every positive step needs to be replayed.
    if (!press || press.frame !== inputFrame || document.hidden || phase !== 'flying') return;
    const duration = (event.timeStamp - press.start) / 1000;
    if (Number.isFinite(duration) && duration > 0) {
      queue.set(press.name, Math.max(queue.get(press.name) || 0, Math.min(duration, .1)));
    }
  }
  function flyInputs(step) {
    if (!step) return flight.braking;
    inputFrame++;
    let braking = false;
    // Split only at tap expirations. Each slice finishes the frame or
    // removes at least one tap, leaving all concurrent holds untouched.
    while (step > 0) {
      let duration = step;
      for (const queue of pending) {
        for (const time of queue.values()) duration = Math.min(duration, time);
      }
      const side = Number(held('right')) - Number(held('left'));
      const lift = Number(held('up')) - Number(held('down'));
      advanceFlight(flight, duration, side, lift, held('brake'));
      braking ||= flight.braking;
      for (const queue of pending) {
        for (const [name, time] of queue) {
          if (time - duration <= Number.EPSILON) queue.delete(name);
          else queue.set(name, time - duration);
        }
      }
      step -= duration;
    }
    return braking;
  }
  function clearInputs() {
    keyTaps.clear();
    taps.clear();
    keys.clear();
    fingers.clear();
    for (const button of ui.buttons) button.classList.remove('flight-held');
  }
  function change(next) {
    phase = next;
    root.classList.toggle('still', reducedMotion());
    root.dataset.phase = next;
    ui.pause.hidden = next !== 'flying';
    ui.manual.hidden = next !== 'flying' || !flight.assisted;
    ui.controls.hidden = next !== 'flying' || flight.assisted;
    ui.panel.hidden = next === 'flying';
    updateEngine();
  }
  function panel(next, title, message) {
    clearInputs();
    const docked = next === 'docked', paused = next === 'paused';
    ui.heading.textContent = tr(title);
    ui.body.textContent = message;
    ui.checks.hidden = !docked && next !== 'missed';
    ui.action.dataset.flight = docked ? 'continue' : paused ? 'resume' : 'start';
    ui.action.textContent = tr(docked ? route.clearance : paused ? 'Resume' :
      next === 'missed' ? 'Retry approach' : 'Begin approach');
    ui.assist.hidden = docked || paused;
    change(next);
    // Start each message at the top for swiping. Keyboard users need the
    // focused command in view even when the instructions fill the panel.
    ui.panel.scrollTop = 0;
    ui.action.focus({ preventScroll: !usingKeyboard() });
  }
  function pause() {
    if (phase !== 'flying') return;
    panel('paused', 'Approach paused', flight.assisted ?
      tr('Flight assist is holding your course. Resume to continue the approach.') : instructions('paused'));
    audio.stop();
  }
  function instructions(view) {
    const touch = matchMedia('(any-pointer: coarse), (max-width: 760px)').matches;
    // Assist is only offered at launch and retry. Reuse complete translated
    // guidance and control labels instead of cutting up a translated paragraph.
    if (view === 'paused') {
      return tr('Centre the wings and hold the brake from {0} m.', route.brakeAt) + ' ' +
        tr('Limit {0} m/s', route.limit) + ' · ' + tr(touch ? 'the arrows' : 'WASD or arrows') +
        ' · ' + tr('Hold') + ' ' + tr(touch ? 'Brake' : 'Space');
    }
    const prompt = touch ?
      'Use the arrows to centre the wings in the ring. At {0} m, hold Brake to slow to {1} m/s or less. Flight assist can fly this leg for you.' :
      'Use WASD or arrows to centre the wings in the ring. At {0} m, hold Space to slow to {1} m/s or less. Flight assist can fly this leg for you.';
    return tr(prompt, route.brakeAt, route.limit);
  }
  function updateView(f, time, reduced) {
    camera.position.set(f.x, .5 + f.y, 9 + f.range);
    camera.rotation.set(-.045 - (lunar ? .025 : .05) * Math.min(1, f.range / 28), 0, -lastBank * .075);
    const ambient = reduced ? 0 : time;
    sky?.update(ambient);
    if (lunar) approach.update(ambient, f, reduced, withinClearance);
    else approach.update(ambient);
    cockpit.update(ambient, lastBank, phase === 'flying' && f.braking);
  }
  function fly(assisted = false) {
    if (document.hidden || !['ready', 'missed', 'paused'].includes(phase)) return;
    if (phase !== 'paused') {
      flight = initialFlight(destination, assisted);
      brakeHeard = false;
      lastBank = 0;
      readout();
      // A blur can pause a retry before its first frame replaces the missed landing.
      updateView(flight, 0, reducedMotion());
      redrawPending = true;
    }
    audio.mode('play');
    change('flying');
    root.focus({ preventScroll: true });
  }
  function takeControl() {
    if (phase !== 'flying' || !flight.assisted) return;
    flight.assisted = false;
    change('flying');
    root.focus({ preventScroll: true });
  }
  function confirm() {
    if (phase !== 'docked') return fly();
    // Stop listeners before handing control to the next scene. A double click
    // cannot re-enter the docking callback or dispatch another transition.
    if (delivered || document.hidden) return;
    delivered = true;
    stop();
    onDock();
  }

  function readout() {
    const f = flight, fix = flightFix(f);
    // The lunar clamps follow the same speed and alignment limits as the dial.
    withinClearance = fix.aligned && fix.safe;
    const capture = f.range <= route.brakeAt;
    // Pin large errors just inside the bezel without distorting the safe ring.
    const scale = 100 / Math.max(1, Math.hypot(fix.x, fix.y) / 2.35);
    ui.wings.style.transform = 'translate(' + fix.x * scale + '%, ' + -fix.y * scale + '%)';
    ui.range.fill.style.transform = 'scaleX(' + (1 - f.range / DISTANCE) + ')';
    ui.speed.fill.style.transform = 'scaleX(' + f.speed / route.cruise + ')';
    ui.meter.classList.toggle('aligned', fix.aligned);
    ui.meter.classList.toggle('on-runway', capture);
    ui.meter.classList.toggle('safe', fix.safe);
    // The chevron in the dial points the same way as the words.
    const steer = fix.aligned ? '' : fix.course.slice(6);
    if (ui.meter.dataset.steer !== steer) ui.meter.dataset.steer = steer;
    setText(ui.range.figure, String(Math.ceil(f.range)));
    setText(ui.speed.figure, (fix.speedTenths / 10).toFixed(1));
    setText(ui.speed.call, !fix.safe ? tr('Limit {0} m/s', route.limit) :
      tr(fix.aligned ? 'Safe to dock' : 'Speed safe'));
    setText(ui.course, tr(fix.course));
    setText(ui.brake, !capture ? tr('Brake at {0} m', route.brakeAt) :
      tr(!f.range ? (fix.safe ? 'Speed safe' : 'Too fast') :
        f.assisted ? 'Braking' : f.braking ? (fix.safe ? 'Keep braking' : 'Braking') : 'Hold brake'));
    if (phase !== 'flying' || f.range > 0) return;
    const closing = ui.speed.figure.textContent;
    // The verdict describes where the wings are, opposite the steering cue.
    const position = fix.aligned ? 'Wings inside the ring' : {
      left: 'Wings right of the ring', right: 'Wings left of the ring',
      up: 'Wings below the ring', down: 'Wings above the ring',
    }[steer];
    for (const [i, [passed, text]] of [
      [fix.aligned, tr(position)],
      [fix.safe, tr(fix.safe ? '{0} m/s, safe speed' : '{0} m/s, too fast', closing)],
    ].entries()) {
      ui.verdicts[i].className = passed ? 'pass' : 'fail';
      ui.verdicts[i].textContent = text;
    }
    let feedback;
    if (fix.docked) {
      feedback = tr('Clamps locked at {0} m/s.', closing) + ' ' +
        tr(lunar ? 'Vesper’s control room is on the far side of the pad.' : 'Welcome aboard, pilot.');
    } else if (fix.aligned) {
      feedback = tr('You were aligned. Hold the brake from {0} m until docking.', route.brakeAt);
    } else if (fix.safe) {
      feedback = tr('Closing speed was safe. Keep the wings inside the ring at docking.');
    } else {
      feedback = tr('Centre the wings and hold the brake from {0} m.', route.brakeAt);
    }
    panel(fix.docked ? 'docked' : 'missed',
      fix.docked ? (lunar ? 'Lunar docking complete' : 'Docking complete') : 'Approach waved off',
      feedback);
    audio.cue(fix.docked ? 'dock' : 'error');
  }
  function keydown(event) {
    // Command can swallow keyup on macOS. Leave any active touches alone.
    if (event.metaKey) {
      keys.clear();
      keyTaps.clear();
      return;
    }
    if (event.defaultPrevented || event.ctrlKey || event.altKey || event.isComposing) return;
    if (event.code === 'Escape') {
      event.preventDefault();
      if (!event.repeat) {
        if (phase === 'paused') fly();
        else pause();
      }
    } else if (event.repeat && activationKeys.has(event.code)) {
      // Pause and contact move focus to a new button while the key may still be held.
      event.preventDefault();
    } else if (phase === 'flying' && bindings.has(event.code)) {
      // Space activates the focused control. Only the flight surface uses
      // it as a brake, otherwise pausing can silently disable assist.
      if (event.code === 'Space' && event.target?.closest?.('button')) return;
      event.preventDefault();
      if (!event.repeat) {
        takeControl();
        keys.set(event.code, hold(bindings.get(event.code), event));
      }
    }
  }
  function press(event) {
    if (phase !== 'flying' || flight.assisted || event.button !== 0) return;
    event.preventDefault();
    fingers.set(event.pointerId, hold(event.currentTarget.dataset.fly, event));
    try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* Window also tracks release. */ }
  }

  function start() {
    if (phase !== 'off' || delivered) return;
    session = new AbortController();
    const options = { signal: session.signal };
    window.addEventListener('keydown', keydown, options);
    window.addEventListener('keyup', event => {
      const press = keys.get(event.code);
      keys.delete(event.code);
      if (!event.metaKey && !event.ctrlKey && !event.altKey && !event.isComposing && !event.defaultPrevented) {
        recover(press, event, keyTaps);
      }
    }, options);
    window.addEventListener('blur', pause, options);
    document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); }, options);
    for (const button of ui.buttons) {
      button.addEventListener('pointerdown', press, options);
      // Touch can synthesize a click on the newly exposed Continue or Retry
      // button when Brake disappears under a held finger. The pointer events
      // already own the gesture. Keep keyboard and assistive clicks intact.
      button.addEventListener('touchend', event => {
        if (event.cancelable) event.preventDefault();
      }, { ...options, passive: false });
      button.addEventListener('keydown', event => {
        if (phase !== 'flying' || flight.assisted || event.defaultPrevented ||
            event.ctrlKey || event.metaKey || event.altKey || event.isComposing ||
            !activationKeys.has(event.code)) return;
        // A focused brake needs continuous pressure through touchdown.
        // Consume native activation so keyup does not send another click.
        event.preventDefault();
        if (!event.repeat) keys.set(event.code, hold(button.dataset.fly, event));
      }, options);
      button.addEventListener('click', event => {
        // Assistive clicks have no pointer or key to hold.
        if (event.detail === 0 && phase === 'flying' && !flight.assisted) {
          taps.set(button.dataset.fly, .1);
        }
      }, options);
    }
    for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      window.addEventListener(name, event => {
        const press = fingers.get(event.pointerId);
        fingers.delete(event.pointerId);
        if (event.type === 'pointerup') recover(press, event, taps);
      }, { ...options, capture: true });
    }
    ui.action.addEventListener('click', confirm, options);
    ui.assist.addEventListener('click', () => fly(true), options);
    ui.pause.addEventListener('click', pause, options);
    ui.manual.addEventListener('click', takeControl, options);
    root.tabIndex = -1;
    root.dataset.destination = destination;
    root.hidden = false;
    flight = initialFlight(destination);
    resize();
    readout();
    // The lunar cockpit warms up during launch. If precompilation fails,
    // let the renderer build on demand instead of hiding the ready view.
    ready().catch(() => { if (session) drawable = true; });
    panel('ready', lunar ? 'Vesper lunar base' : 'Observatory approach', instructions('ready'));
  }
  function resize() {
    if (phase === 'ready' || (phase === 'paused' && !flight.assisted)) setText(ui.body, instructions(phase));
    camera.aspect = Math.max(1, window.innerWidth) / Math.max(1, window.innerHeight);
    camera.fov = flightFov(camera.aspect);
    camera.updateProjectionMatrix();
    redrawPending = true;
  }
  // The gallery uses a window-specific filter which darkens anything
  // outside its beam. The valley stays sunlit beyond the local shadow.
  function draw(prepare = false) {
    const filter = renderer.shadowMap?.type;
    if (shadows) renderer.shadowMap.type = THREE.PCFShadowMap;
    try {
      if (prepare) renderer.compile(scene, camera);
      else {
        renderer.render(scene, camera);
        redrawPending = false;
      }
    } finally {
      if (shadows) renderer.shadowMap.type = filter;
    }
  }
  // Build the cockpit's shaders together. The pilot can still begin at once.
  async function ready() {
    if (drawable) return;
    draw(true);
    await built(renderer, () => phase !== 'disposed');
    drawable = true;
  }
  function frame(time, dt) {
    if (!session || document.hidden || root.hidden) return;
    if (phase === 'paused') {
      // Retry and resize can both invalidate the frozen view before the next frame.
      if (redrawPending) draw();
      return;
    }
    if (!drawable && phase !== 'flying') return;
    const f = flight;
    const step = Number.isFinite(dt) ? clamp(dt, 0, .1) : 0;
    if (phase === 'flying') {
      const before = f.range;
      for (const button of ui.buttons) button.classList.toggle('flight-held', held(button.dataset.fly));
      const braking = flyInputs(step);
      if (before > route.brakeAt && f.range <= route.brakeAt) audio.cue('guide');
      if (braking && !brakeHeard) {
        brakeHeard = true;
        audio.cue('brake');
      }
      if (f.range > 0) updateEngine();
      readout();
    }
    const reduced = reducedMotion();
    const bank = phase === 'flying' ? clamp(f.vx / 3.5, -1, 1) : 0;
    lastBank = reduced ? 0 : damp(lastBank, bank, 7, step);
    updateView(f, time, reduced);
    draw();
  }
  function stop() {
    if (!session) return;
    session.abort();
    session = null;
    clearInputs();
    root.hidden = true;
    change('off');
  }
  function dispose() {
    if (phase === 'disposed') return;
    stop();
    phase = 'disposed';
    root.replaceChildren();
    // The station can still own the orbital sky's shared render targets.
    // Their material disposal callback releases the final owner's maps.
    const skyMaps = scene.getObjectByName('Orbital sunrise')?.material.uniforms;
    for (const uniform of Object.values(skyMaps ?? {})) {
      if (uniform.value?.isRenderTargetTexture) uniform.value = null;
    }
    releaseScene(scene);
    reflection?.dispose();
  }
  return { ready, start, resize, frame, pause, stop, dispose, docked: () => phase === 'docked' };
}
