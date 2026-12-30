import { tr } from './locale.js';

// The trace shows the station's real instrument, not a second diagram of it.
// Each settled frame is copied from the WebGL canvas straight after it renders,
// so the drawing buffer never needs to be preserved.
export function createCutaway() {
  const figure = document.createElement('figure');
  const canvas = document.createElement('canvas');
  const words = document.createElement('p');
  const lines = [document.createElement('span'), document.createElement('span')];
  const context = canvas.getContext('2d', { alpha: false });
  figure.className = 'mission-cutaway';
  figure.hidden = true;
  canvas.setAttribute('aria-hidden', 'true');
  figure.append(canvas);
  words.className = 'mission-words';
  words.setAttribute('role', 'status');
  // Each span is a complete reading. A finished wing should stay quiet as its neighbour advances.
  words.setAttribute('aria-atomic', 'false');
  words.append(lines[0], document.createElement('br'), lines[1]);

  // Mount the empty status with the prediction. Replacing only the console keeps
  // both readings connected across steps, rewinds and changes of screen size.
  function mount(container, previous, panel) {
    if (previous && words.parentNode === container) previous.replaceWith(panel);
    else container.replaceChildren(panel, words);
  }
  function clear() {
    for (const line of lines) if (line.textContent) line.textContent = '';
  }
  function describe(lanes, spent) {
    lanes.forEach((lane, side) => {
      const text = reading(lane, side, spent[side]);
      if (lines[side].textContent !== text) lines[side].textContent = text;
    });
  }
  function draw(world, time, dt, still) {
    if (!context || !world.inspect) return;
    figure.hidden = false;
    const width = canvas.clientWidth, height = canvas.clientHeight;
    if (!width || !height) return;
    // A low-detail drawing buffer can be smaller than the Retina inset.
    // Copy at most one sample per source pixel and leave display scaling to CSS.
    const source = world.renderer.domElement;
    if (!source.width || !source.height) return;
    const density = Math.min(2, window.devicePixelRatio || 1, source.width / width, source.height / height);
    const w = Math.max(1, Math.round(width * density)), h = Math.max(1, Math.round(height * density));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const crop = world.inspect(time, dt, still, w / h);
    context.drawImage(source, crop.x, crop.y, crop.width, crop.height, 0, 0, w, h);
  }
  return {
    figure: context ? figure : null, mount, clear, describe, draw,
    get mounted() { return !!context && figure.isConnected; },
  };
}

export function reading(lane, side, spent = false) {
  const slot = lane.slot === 'Free' ? tr('Slot free')
    : tr(spent ? 'Slot spent on {0}' : 'Slot kept by {0}', lane.slot);
  const host = tr('{0} #{1}  {2}. {3}.', tr(side ? 'Right' : 'Left'), lane.seq, tr(lane.label), slot);
  // Late observes A one step before the inbox is revealed. Only the receipt proves the count.
  const receipt = lane.receipt === 'A' ? tr('Arrival recorded. A ×1.')
    : lane.receipt === 'B' ? tr('Arrival recorded. B ×1.')
    : tr('Receiver ·') + ' ' + tr(lane.receipt === 'Empty' ? 'Empty' : 'Pending');
  return host + ' ' + receipt;
}

// Give each receiver 2.5% clearance from the brass frame, including when the
// lids swing open. Keep the fixed vertical framing on wider screens.
export function coverLens({ fov, span }, range, shape) {
  return Math.max(fov, Math.atan(span / (2 * range * shape * .95)) * 360 / Math.PI);
}

// Vertical field of view for the whole canvas so that a centred crop with the
// requested shape frames exactly what the lens describes.
export function frameLens(fov, canvasAspect, shape) {
  const visible = Math.min(1, canvasAspect / shape);
  const height = Math.tan(fov * Math.PI / 360) / visible;
  return { fov: Math.atan(height) * 360 / Math.PI, visible };
}
