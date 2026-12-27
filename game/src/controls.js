// Held keys and fingers have separate lifetimes. Releasing one input must
// never cancel another finger or a hardware key on the same direction.
export function createControls(canvas, { active, look, use, map, guide, pause, journal }) {
  const keys = new Set();
  const fingers = new Map();
  const held = new Set([
    'KeyW', 'KeyA', 'KeyS', 'KeyD', 'ShiftLeft', 'ShiftRight',
    'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
  ]);
  const shortcuts = new Map([
    ['KeyE', use], ['KeyL', journal], ['KeyM', map], ['KeyV', guide], ['Escape', pause], ['KeyF', toggleLock],
  ]);
  let drag = null;
  let lockWanted = false;

  function unlock() {
    lockWanted = false;
    if (document.pointerLockElement === canvas) {
      try { document.exitPointerLock(); } catch { /* The browser can release first. */ }
    }
  }

  function reset() {
    keys.clear();
    fingers.clear();
    drag = null;
    unlock();
  }

  function toggleLock() {
    if (lockWanted || document.pointerLockElement === canvas) return unlock();
    if (!canvas.requestPointerLock || document.pointerLockElement) return;
    lockWanted = true;
    try {
      // Older implementations signal errors only through pointerlockerror.
      canvas.requestPointerLock()?.catch(() => { lockWanted = false; });
    } catch {
      lockWanted = false;
    }
  }

  document.addEventListener('pointerlockerror', () => { lockWanted = false; });
  document.addEventListener('pointerlockchange', () => {
    drag = null;
    if (document.pointerLockElement !== canvas) lockWanted = false;
    else if (!lockWanted || !active()) unlock();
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

  function startPointer(event) {
    if (!active() || event.button !== 0) return;
    const target = event.currentTarget;
    if (target === canvas) {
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
  // Pointer lock guarantees mousemove, but not pointermove, on all engines.
  document.addEventListener('mousemove', event => {
    if (document.pointerLockElement === canvas && active()) {
      look(-event.movementX * .0023, -event.movementY * .0023);
    }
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

  return { reset, update };
}
