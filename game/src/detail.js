// A compact, high-density touch display has room for a sharper image inside
// the existing desktop budget. Use CSS area so rotating the phone is neutral.
export function compactDisplay(width, height, density) {
  return Number.isFinite(width) && Number.isFinite(height) && width > 0 && height > 0 &&
    Math.min(width, height) <= 600 && width * height <= 500000 &&
    Number.isFinite(density) && density >= 2;
}

export function drawingRatio(width, height, density, low, touch) {
  const sharp = touch && compactDisplay(width, height, density);
  const pixels = low ? 640000 : sharp ? 1500000 : 2160000;
  const native = Number.isFinite(density) && density > 0 ? density : 1;
  return Math.min(Math.max(native, low ? 1 : 1.18), low ? 1 : sharp ? 2 : 1.65,
    Math.sqrt(pixels / (width * height)));
}

// Only consecutive frames of active play count. A pause, hidden tab, resize or
// initial shader compilation must not turn a short interruption into a verdict.
export function detailMonitor() {
  let previous, warm, until, frames, slow, windows;
  let changed = false;
  return now => {
    if (changed) return false;
    if (!Number.isFinite(now) || previous === undefined || now <= previous || now - previous > 1000) {
      previous = Number.isFinite(now) ? now : undefined;
      warm = now + 2000;
      until = warm + 2000;
      frames = slow = windows = 0;
      return false;
    }
    const interval = now - previous;
    previous = now;
    if (now < warm) return false;
    frames++;
    if (interval > 42) slow++;
    if (now < until) return false;
    windows = slow > frames / 4 ? windows + 1 : 0;
    frames = slow = 0;
    until = now + 2000;
    changed = windows >= 2;
    return changed;
  };
}
