// The trace shows the station's real instrument, not a second diagram of it.
// Each settled frame is copied from the WebGL canvas straight after it renders,
// so the drawing buffer never needs to be preserved.
export function createCutaway() {
  const figure = document.createElement('figure');
  const canvas = document.createElement('canvas');
  const words = document.createElement('p');
  const lines = [document.createElement('span'), document.createElement('span')];
  figure.className = 'mission-cutaway';
  figure.hidden = true;
  canvas.setAttribute('aria-hidden', 'true');
  words.className = 'mission-words';
  words.setAttribute('role', 'status');
  words.append(...lines);
  figure.append(canvas, words);
  const context = canvas.getContext('2d', { alpha: false });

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
    const density = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.round(width * density), h = Math.round(height * density);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const crop = world.inspect(time, dt, still, w / h);
    context.drawImage(world.renderer.domElement, crop.x, crop.y, crop.width, crop.height, 0, 0, w, h);
  }
  // A small screen has no room for the picture. A step is still read aloud there.
  function view(small) {
    if (small) return words;
    if (!figure.contains?.(words)) figure.append(words);
    return figure;
  }
  return { figure, view, describe, draw, get mounted() { return figure.isConnected; } };
}

export function reading(lane, side, spent = false) {
  const slot = lane.slot === 'Free' ? 'Slot free' : (spent ? 'Slot spent on ' : 'Slot kept by ') + lane.slot;
  return (side ? 'Right' : 'Left') + ' #' + lane.seq + '  ' + lane.label + '. ' + slot + '.';
}

// Narrow figures widen the lens until both wing tips fit across it.
export function coverLens({ fov, span }, range, shape) {
  return Math.max(fov, Math.atan(span / (2 * range * shape)) * 360 / Math.PI);
}

// Vertical field of view for the whole canvas so that a centred crop with the
// requested shape frames exactly what the lens describes.
export function frameLens(fov, canvasAspect, shape) {
  const visible = Math.min(1, canvasAspect / shape);
  const height = Math.tan(fov * Math.PI / 360) / visible;
  return { fov: Math.atan(height) * 360 / Math.PI, visible };
}
