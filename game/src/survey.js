import { PerspectiveCamera } from 'three';
import { tr } from './locale.js';

// Take the view from the pilot's eyes. Only the spare camera can turn, never
// the player, Vega, the clock or the pointer-lock controls. The same renderer
// still supplies the shadows, floor reflections and the player's detail level.
export function surveyCamera(camera, companion, draw) {
  let lens;
  return ({ yaw, pitch, zoom, vega }) => {
    // Camera.clone in r180 always recurses, even when passed false. Copy
    // explicitly so the spare camera never owns a second set of hands.
    lens ??= new PerspectiveCamera().copy(camera, false);
    lens.position.copy(camera.position);
    lens.rotation.set(pitch, yaw, 0, 'YXZ');
    lens.aspect = camera.aspect;
    lens.fov = camera.fov;
    lens.zoom = zoom;
    lens.updateProjectionMatrix();
    lens.updateMatrixWorld();
    const hands = camera.visible, figure = companion.visible;
    try {
      camera.visible = false;
      companion.visible = figure && vega;
      draw(lens);
    } finally {
      camera.visible = hands;
      companion.visible = figure;
    }
  };
}

export function surveyAim(yaw, pitch) {
  const start = { yaw, pitch, zoom: 1, vega: false };
  const view = { ...start };
  const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
  return {
    view,
    pan(dx, dy) {
      if (!Number.isFinite(dx) || !Number.isFinite(dy)) return;
      view.yaw = (view.yaw + dx / view.zoom) % (2 * Math.PI);
      view.pitch = clamp(view.pitch + dy / view.zoom, -1.55, 1.55);
    },
    zoom(delta) {
      if (Number.isFinite(delta)) view.zoom = clamp(Math.round((view.zoom + delta) * 10) / 10, 1, 4);
    },
    reset() { Object.assign(view, start); },
  };
}

// The drawing buffer is discarded after presentation. Redraw on the click
// and read it in this task. No permanent buffer, HUD capture or network IO.
function saveView(canvas, draw, name, save, hint, guidance) {
  hint.textContent = guidance;
  const failed = () => {
    if (!save.isConnected) return;
    save.disabled = false;
    hint.textContent = tr('Couldn’t save this view. Try a screenshot with the controls hidden.');
  };
  try {
    draw();
    canvas.toBlob(blob => {
      // A save already requested by the pilot can finish after the lens closes.
      if (!blob) return failed();
      try {
        const file = document.createElement('a');
        file.href = URL.createObjectURL(blob);
        setTimeout(() => URL.revokeObjectURL(file.href), 5000);
        file.download = name + '.png';
        file.click();
        if (save.isConnected) save.disabled = false;
      } catch { failed(); }
    }, 'image/png');
  } catch { failed(); }
}

export function openSurvey({ panel, content, canvas, yaw, pitch, draw, name, changed, close }) {
  const aim = surveyAim(yaw, pitch), { view } = aim;
  const lifetime = new AbortController();
  const events = { signal: lifetime.signal };
  const element = (tag, parent, text = '') => {
    const el = document.createElement(tag);
    el.textContent = text;
    parent.append(el);
    return el;
  };
  const surface = element('div', content);
  surface.className = 'viewfinder';
  const strip = element('div', content);
  strip.className = 'lens-strip';
  const guidance = tr('Drag or use the arrows to look. Tap the view to hide controls.');
  const hint = element('span', strip, guidance);
  hint.setAttribute('role', 'status');
  const group = element('div', strip);
  const command = (text, label, act) => {
    const button = element('button', group, text);
    button.type = 'button';
    button.title = tr(label);
    button.setAttribute('aria-label', button.title);
    button.addEventListener('click', act, events);
    return button;
  };
  // Browsers move focus to the page when a focused button becomes disabled.
  // Keep the next arrow, zoom or close command inside this dialog.
  function disable(button, value) {
    if (value && document.activeElement === button) {
      panel.querySelector('#heading').focus({ preventScroll: true });
    }
    button.disabled = value;
  }
  const render = () => draw(view);
  const minus = command('−', 'Zoom out', () => zoom(-.5));
  const reset = command('', 'Reset view', () => { aim.reset(); refresh(); });
  const plus = command('+', 'Zoom in', () => zoom(.5));
  const figure = command('Vega', 'Show Vega', () => { view.vega = !view.vega; refresh(); });
  const save = command(tr('Save PNG'), 'Save PNG', () => {
    disable(save, true);
    saveView(canvas, render, name, save, hint, guidance);
  });
  save.className = 'prime';
  function refresh() {
    disable(minus, view.zoom === 1);
    disable(plus, view.zoom === 4);
    reset.textContent = view.zoom.toFixed(1) + '×';
    reset.setAttribute('aria-label', tr('Reset view, zoom {0}', reset.textContent));
    figure.setAttribute('aria-pressed', String(view.vega));
    changed();
  }
  function zoom(delta) { aim.zoom(delta); refresh(); }
  function hide(value) {
    panel.toggleAttribute('data-clear', value);
    // Keep keyboard commands in the dialog when the active button disappears.
    panel.querySelector('#heading').focus({ preventScroll: true });
  }
  const toggle = () => hide(!panel.hasAttribute('data-clear'));
  const directions = { ArrowRight: [-.07, 0], ArrowLeft: [.07, 0], ArrowUp: [0, .07], ArrowDown: [0, -.07] };
  panel.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
    if (event.key === 'Tab') {
      if (panel.hasAttribute('data-clear')) hide(false);
      return;
    }
    if (event.code === 'KeyP' || event.code === 'KeyH') {
      if (!event.repeat) event.code === 'KeyP' ? close() : toggle();
    } else if (Object.prototype.hasOwnProperty.call(directions, event.key)) {
      aim.pan(...directions[event.key]);
      changed();
    } else if (event.key === '+' || event.key === '=') zoom(.5);
    else if (event.key === '-') zoom(-.5);
    else if (event.key === 'Home' || event.key === '0') reset.click();
    else return;
    event.preventDefault();
  }, events);
  surface.addEventListener('wheel', event => {
    if (event.ctrlKey || event.metaKey || !event.deltaY) return;
    event.preventDefault();
    zoom(-Math.sign(event.deltaY) * .2);
  }, { ...events, passive: false });
  let drag;
  const hasPoint = event => Number.isFinite(event.clientX) && Number.isFinite(event.clientY);
  surface.addEventListener('pointerdown', event => {
    if (drag || !event.isPrimary || event.button !== 0 || !hasPoint(event)) return;
    try { surface.setPointerCapture(event.pointerId); } catch { return; }
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
  }, events);
  function pan(event) {
    if (!drag || event.pointerId !== drag.id || !hasPoint(event)) return;
    const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
    if (!dx && !dy) return;
    if (!drag.moved && Math.hypot(dx, dy) < 4) return;
    drag.moved = true;
    drag.x = event.clientX;
    drag.y = event.clientY;
    const unit = 1.4 / Math.max(1, Math.min(surface.clientHeight, surface.clientWidth));
    aim.pan(dx * unit, dy * unit);
    changed();
  }
  surface.addEventListener('pointermove', pan, events);
  surface.addEventListener('pointerup', event => {
    if (!drag || event.pointerId !== drag.id) return;
    // A quick swipe can finish beyond the last move, or deliver no move at all.
    pan(event);
    const tap = !drag.moved && hasPoint(event);
    drag = null;
    if (tap) toggle();
  }, events);
  for (const end of ['lostpointercapture', 'pointercancel']) {
    surface.addEventListener(end, event => { if (event.pointerId === drag?.id) drag = null; }, events);
  }
  refresh();
  return {
    render,
    dispose() {
      lifetime.abort();
      panel.removeAttribute('data-clear');
    },
  };
}
