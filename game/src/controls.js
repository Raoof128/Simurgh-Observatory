// Held keys and fingers have separate lifetimes. Releasing one input must
// never cancel another finger or a hardware key on the same direction.
export function createControls(canvas, { active, look, use, interact, map, guide, pause, journal, survey, mouseHint }) {
  const keys = new Map();
  const fingers = new Map();
  const taps = new Map();
  let frame = 0;
  const held = new Set([
    'KeyW', 'KeyA', 'KeyS', 'KeyD', 'ShiftLeft', 'ShiftRight',
    'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
  ]);
  const shortcuts = new Map([
    ['KeyE', use], ['KeyL', journal], ['KeyM', map], ['KeyV', guide], ['Escape', pause], ['KeyF', toggleMouse],
  ]);
  if (survey) shortcuts.set('KeyP', survey);
  let drag = null;
  let mouseInput = matchMedia('(pointer: fine)').matches;
  let keyboardInput = true;
  let mouseLook = true, captured = false, denied = false;
  let pending = null, lastMouse = null, resumeAfterExit = false;

  const locked = () => document.pointerLockElement === canvas;
  const ready = () => active() && !document.hidden && document.hasFocus();
  const tracking = () => mouseInput && mouseLook && ready();

  function unlock() {
    resumeAfterExit = false;
    // Legacy lock events have no request ID. Wait for the cancelled request
    // to finish so its error cannot be attributed to a newer request.
    if (pending?.failed) {
      pending.cancelled = true;
      pending.retry = false;
    } else pending = null;
    lastMouse = null;
    // Forget ownership before exiting. Only a browser-initiated release
    // (typically Escape) should pause the game.
    captured = false;
    if (locked()) {
      try { document.exitPointerLock(); } catch { /* The browser can release first. */ }
    }
  }

  function reset() {
    keys.clear();
    fingers.clear();
    taps.clear();
    drag = null;
    unlock();
  }

  function resume() {
    lastMouse = null;
    if (!tracking() || denied || !canvas.requestPointerLock) return;
    if (pending) {
      if (pending.cancelled) pending.retry = true;
      return;
    }
    // A quick resume can precede the browser's asynchronous exit. Wait for
    // that release instead of mistaking the old lock for a working one.
    if (document.pointerLockElement) {
      resumeAfterExit = locked() && !captured;
      return;
    }
    resumeAfterExit = false;
    const request = {};
    pending = request;
    // Denial leaves ordinary mouse movement available. Retry only when the
    // player explicitly asks, never on every menu close or mouse movement.
    function fallback() {
      if (pending !== request) return;
      pending = null;
      denied = true;
    }
    try {
      const result = canvas.requestPointerLock();
      if (result) result.catch(fallback);
      else request.failed = fallback; // Older engines only dispatch an event.
    } catch {
      fallback();
    }
  }

  function toggleMouse() {
    mouseLook = !mouseLook;
    mouseHint(mouseLook);
    if (!mouseLook) return unlock();
    mouseInput = true;
    denied = false;
    canvas.focus({ preventScroll: true });
    resume();
  }

  document.addEventListener('pointerlockerror', () => {
    if (!pending?.cancelled) return pending?.failed?.();
    const retry = pending.retry;
    pending = null;
    if (retry) resume();
  });
  document.addEventListener('pointerlockchange', () => {
    lastMouse = null;
    if (locked()) {
      const wanted = captured || (pending && (!pending.cancelled || pending.retry));
      pending = null;
      if (!wanted || !tracking()) return unlock();
      drag = null;
      captured = true;
    } else if (captured) {
      captured = false;
      if (ready()) pause();
    } else if (resumeAfterExit) {
      resumeAfterExit = false;
      resume();
    }
  });

  // A short press can fall entirely between two movement updates. Only
  // recover it if no frame has sampled it, including under another hold.
  function recoverTap(press, event) {
    if (press.frame !== frame || !ready()) return;
    const duration = (event.timeStamp - press.start) / 1000;
    if (Number.isFinite(duration) && duration > 0) {
      taps.set(press.code, Math.max(taps.get(press.code) || 0, Math.min(duration, .1)));
    }
  }

  window.addEventListener('keydown', event => {
    // The title can disappear before the cockpit finishes loading. Remember
    // what the pilot used, even when walking controls are inactive.
    if (!event.metaKey && !event.ctrlKey && !event.altKey && !event.isComposing) keyboardInput = true;
    // macOS may swallow keyup for keys released while Command is down.
    // Drop keyboard holds only, leaving concurrent touches undisturbed.
    if (event.metaKey) return keys.clear();
    if (!ready() || event.defaultPrevented || event.isComposing ||
        event.ctrlKey || event.altKey ||
        event.target.isContentEditable || event.target.closest?.('input, textarea, select, dialog')) return;
    if (event.repeat) return;
    if (held.has(event.code)) {
      keys.set(event.code, { code: event.code, start: event.timeStamp, frame });
      // Preserve normal Shift+Tab focus navigation.
      if (!event.code.startsWith('Shift')) event.preventDefault();
    } else if (shortcuts.has(event.code)) {
      event.preventDefault();
      shortcuts.get(event.code)();
    }
  });
  window.addEventListener('keyup', event => {
    const press = keys.get(event.code);
    if (!press) return;
    keys.delete(event.code);
    if (!event.code.startsWith('Shift') && !event.metaKey && !event.ctrlKey && !event.altKey &&
        !event.isComposing && !event.defaultPrevented) recoverTap(press, event);
  });
  window.addEventListener('blur', reset);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) reset();
  });

  // Track the actual device used to enter a deck, including on a laptop
  // that has both a touchscreen and a trackpad.
  window.addEventListener('pointerdown', event => {
    keyboardInput = false;
    mouseInput = event.pointerType === 'mouse';
    if (!mouseInput) unlock();
  }, true);

  function startPointer(event) {
    if (!active() || event.button !== 0) return;
    const target = event.currentTarget;
    if (target === canvas) {
      if (event.pointerType === 'mouse') {
        event.preventDefault();
        if (locked() && captured) {
          if (tracking()) interact();
          return;
        }
        canvas.focus({ preventScroll: true });
        if (!mouseLook) return toggleMouse();
        denied = false;
        resume();
        return;
      }
      // The window handler already requested release of our mouse lock.
      // Keep the first contact while pointermove waits for that release.
      if (drag || (document.pointerLockElement && !locked())) return;
      if (!Number.isFinite(event.clientX) || !Number.isFinite(event.clientY)) return;
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
      canvas.focus({ preventScroll: true });
    } else {
      if (!ready()) return;
      fingers.set(event.pointerId, { code: target.dataset.walk, start: event.timeStamp, frame });
    }
    event.preventDefault();
    try { target.setPointerCapture(event.pointerId); } catch { /* Window events still track mouse input. */ }
  }

  function swipe(event) {
    if (!drag || event.pointerId !== drag.id || !active() || document.pointerLockElement) return;
    const dx = drag.x - event.clientX, dy = drag.y - event.clientY;
    if (!Number.isFinite(dx) || !Number.isFinite(dy) || (!dx && !dy)) return;
    const scale = event.pointerType === 'touch' ? .006 : .004;
    drag.x = event.clientX;
    drag.y = event.clientY;
    look(dx * scale, dy * scale);
  }

  function endPointer(event) {
    if (drag && event.pointerId === drag.id) {
      // A fast swipe can finish beyond the last delivered move, or have none.
      if (event.type === 'pointerup') swipe(event);
      drag = null;
    }
    const finger = fingers.get(event.pointerId);
    if (!finger) return;
    fingers.delete(event.pointerId);
    if (event.type === 'pointerup') recoverTap(finger, event);
  }

  canvas.addEventListener('pointerdown', startPointer);
  for (const button of document.querySelectorAll('#pad [data-walk]')) {
    button.addEventListener('pointerdown', startPointer);
    button.addEventListener('click', event => {
      // Keyboard and assistive clicks have no held pointer. Give each a
      // short step without repeating a touch or mouse press on release.
      if (event.detail === 0 && ready()) taps.set(button.dataset.walk, .1);
    });
  }
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    window.addEventListener(name, endPointer, true);
  }
  window.addEventListener('pointermove', swipe);
  function turnMouse(dx, dy) {
    if (!Number.isFinite(dx) || !Number.isFinite(dy) || (!dx && !dy)) return;
    look(-dx * .0023, -dy * .0023);
  }
  // Keep the fallback on the canvas so travelling to a HUD control never
  // bridges two positions across a button, a window edge or an open panel.
  canvas.addEventListener('pointerleave', () => { lastMouse = null; });
  canvas.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || document.pointerLockElement || !tracking() || drag) return;
    if (lastMouse) turnMouse(event.clientX - lastMouse.x, event.clientY - lastMouse.y);
    lastMouse = { x: event.clientX, y: event.clientY };
  });
  // Locked mousemove is relative and continues beyond the display edge.
  document.addEventListener('mousemove', event => {
    if (captured && locked() && tracking()) turnMouse(event.movementX, event.movementY);
  });

  function keyLevel(code, step) {
    const pressed = keys.has(code);
    if (!taps.size) return pressed ? 1 : 0;
    const remaining = taps.get(code);
    if (!remaining) return pressed ? 1 : 0;
    if (remaining - step < 1e-9) taps.delete(code);
    else taps.set(code, remaining - step);
    return pressed ? 1 : Math.min(1, remaining / step);
  }

  function direction(code, step) {
    const level = keyLevel(code, step);
    if (fingers.size) for (const finger of fingers.values()) if (finger.code === code) return 1;
    return level;
  }

  function update(dt, yaw) {
    if (!active() || !Number.isFinite(dt) || !Number.isFinite(yaw) || dt <= 0) return { dx: 0, dz: 0 };
    frame++;
    const step = Math.min(dt, .1);
    const turn = (keyLevel('ArrowLeft', step) - keyLevel('ArrowRight', step)) * step * 2.1;
    const tilt = (keyLevel('ArrowUp', step) - keyLevel('ArrowDown', step)) * step * 1.5;
    if (turn || tilt) look(turn, tilt);
    const forward = direction('KeyW', step) - direction('KeyS', step);
    const right = direction('KeyD', step) - direction('KeyA', step);
    if (!forward && !right) return { dx: 0, dz: 0 };
    const speed = keys.has('ShiftLeft') || keys.has('ShiftRight') ? 4.6 : 2.8;
    const stride = step * speed / Math.max(1, Math.hypot(forward, right));
    const sin = Math.sin(yaw + turn), cos = Math.cos(yaw + turn);
    return {
      dx: (right * cos - forward * sin) * stride,
      dz: (-right * sin - forward * cos) * stride,
    };
  }

  return { reset, resume, update, usingKeyboard: () => keyboardInput };
}
