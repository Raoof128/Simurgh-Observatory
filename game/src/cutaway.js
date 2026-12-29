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
  // If the browser cannot supply a canvas, collapse the picture's column but
  // keep its live reading outside the hidden subtree.
  const picture = context ? figure : canvas;
  picture.className = 'mission-cutaway';
  picture.hidden = true;
  if (!context) figure.className = 'mission-words';
  canvas.setAttribute('aria-hidden', 'true');
  words.className = 'mission-words';
  words.setAttribute('role', 'status');
  words.append(lines[0], document.createElement('br'), lines[1]);
  figure.append(canvas, words);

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
  // A small screen has no room for the picture. A step is still read aloud there.
  function view(small) {
    if (small) return words;
    if (!figure.contains?.(words)) figure.append(words);
    return figure;
  }
  return { figure, view, describe, draw, get mounted() { return !!context && figure.isConnected; } };
}

export function reading(lane, side, spent = false) {
  const slot = lane.slot === 'Free' ? tr('Slot free')
    : tr(spent ? 'Slot spent on {0}' : 'Slot kept by {0}', lane.slot);
  return tr('{0} #{1}  {2}. {3}.', tr(side ? 'Right' : 'Left'), lane.seq, tr(lane.label), slot);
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
