// Held keys and fingers have separate lifetimes. Releasing one input must
// never cancel another finger or a hardware key on the same direction.
export function createControls(canvas, { active, look, use, interact, map, guide, pause, journal, mouseHint }) {
  const keys = new Set();
  const fingers = new Map();
  const held = new Set([
    'KeyW', 'KeyA', 'KeyS', 'KeyD', 'ShiftLeft', 'ShiftRight',
    'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
  ]);
  const shortcuts = new Map([
    ['KeyE', use], ['KeyL', journal], ['KeyM', map], ['KeyV', guide], ['Escape', pause], ['KeyF', toggleMouse],
  ]);
  let drag = null;
  let mouseInput = matchMedia('(pointer: fine)').matches;
  let mouseLook = true, captured = false, denied = false;
  let pending = null, lastMouse = null;

  const locked = () => document.pointerLockElement === canvas;
  const ready = () => active() && !document.hidden && document.hasFocus();
  const tracking = () => mouseInput && mouseLook && ready();

  function unlock() {
    // Forget ownership before exiting. Only a browser-initiated release
    // (typically Escape) should pause the game.
    pending = lastMouse = null;
    captured = false;
    if (locked()) {
      try { document.exitPointerLock(); } catch { /* The browser can release first. */ }
    }
  }

  function reset() {
    keys.clear();
    fingers.clear();
    drag = null;
    unlock();
  }

  function resume() {
    lastMouse = null;
    if (!tracking() || pending || denied || !canvas.requestPointerLock || document.pointerLockElement) return;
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

  document.addEventListener('pointerlockerror', () => pending?.failed?.());
  document.addEventListener('pointerlockchange', () => {
    lastMouse = null;
    if (locked()) {
      if ((!pending && !captured) || !tracking()) return unlock();
      pending = drag = null;
      captured = true;
    } else if (captured) {
      captured = false;
      if (ready()) pause();
    }
  });

  window.addEventListener('keydown', event => {
    if (!active() || event.defaultPrevented || event.isComposing ||
        event.ctrlKey || event.metaKey || event.altKey ||
        event.target.isContentEditable || event.target.closest?.('input, textarea, select, dialog')) return;
    if (event.repeat) return;
    if (held.has(event.code)) {
      keys.add(event.code);
      // Preserve normal Shift+Tab focus navigation.
      if (!event.code.startsWith('Shift')) event.preventDefault();
    } else if (shortcuts.has(event.code)) {
      event.preventDefault();
      shortcuts.get(event.code)();
    }
  });
  window.addEventListener('keyup', event => keys.delete(event.code));
  window.addEventListener('blur', reset);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) reset();
  });

  // Track the actual device used to enter a deck, including on a laptop
  // that has both a touchscreen and a trackpad.
  window.addEventListener('pointerdown', event => {
    mouseInput = event.pointerType === 'mouse';
    if (!mouseInput) unlock();
  }, true);

  function startPointer(event) {
    if (!active() || event.button !== 0) return;
    const target = event.currentTarget;
    if (target === canvas) {
      if (event.pointerType === 'mouse') {
        event.preventDefault();
        if (locked()) {
          if (captured && tracking()) interact();
          return;
        }
        canvas.focus({ preventScroll: true });
        if (!mouseLook) return toggleMouse();
        denied = false;
        resume();
        return;
      }
      if (drag || document.pointerLockElement) return;
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
      canvas.focus({ preventScroll: true });
    } else {
      fingers.set(event.pointerId, target.dataset.walk);
    }
    event.preventDefault();
    try { target.setPointerCapture(event.pointerId); } catch { /* Window events still track mouse input. */ }
  }

  function endPointer(event) {
    fingers.delete(event.pointerId);
    if (event.pointerId === drag?.id) drag = null;
  }

  canvas.addEventListener('pointerdown', startPointer);
  for (const button of document.querySelectorAll('#pad [data-walk]')) {
    button.addEventListener('pointerdown', startPointer);
  }
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    window.addEventListener(name, endPointer, true);
  }
  window.addEventListener('pointermove', event => {
    if (!drag || event.pointerId !== drag.id || !active() || document.pointerLockElement) return;
    const scale = event.pointerType === 'touch' ? .006 : .004;
    look((drag.x - event.clientX) * scale, (drag.y - event.clientY) * scale);
    drag.x = event.clientX;
    drag.y = event.clientY;
  });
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

  function down(code) {
    if (keys.has(code)) return 1;
    for (const key of fingers.values()) if (key === code) return 1;
    return 0;
  }

  function update(dt, yaw) {
    if (!active() || !Number.isFinite(dt) || !Number.isFinite(yaw) || dt <= 0) return { dx: 0, dz: 0 };
    const step = Math.min(dt, .1);
    const turn = (down('ArrowLeft') - down('ArrowRight')) * step * 2.1;
    const tilt = (down('ArrowUp') - down('ArrowDown')) * step * 1.5;
    if (turn || tilt) look(turn, tilt);
    const forward = down('KeyW') - down('KeyS');
    const right = down('KeyD') - down('KeyA');
    if (!forward && !right) return { dx: 0, dz: 0 };
    const speed = down('ShiftLeft') || down('ShiftRight') ? 4.6 : 2.8;
    const stride = step * speed / Math.max(1, Math.hypot(forward, right));
    const sin = Math.sin(yaw + turn), cos = Math.cos(yaw + turn);
    return {
      dx: (right * cos - forward * sin) * stride,
      dz: (-right * sin - forward * cos) * stride,
    };
  }

  return { reset, resume, update };
}
