import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { locale, tr } from './locale.js';

// All three fixed legends share one draw. The release handle uses a
// separate mesh in drawer coordinates, with the same atlas and finish.
const width = 768, height = 128;
const legends = ['01 RELAY', '02 WITNESS', '03 VESPER', 'battery'];

function print(ctx, text, left, span, size, rtl = false) {
  ctx.font = '700 ' + size + 'px "Helvetica Neue", Arial, system-ui, sans-serif';
  ctx.direction = rtl ? 'rtl' : 'ltr';
  const metrics = ctx.measureText(text);
  const top = metrics.actualBoundingBoxAscent ?? 92;
  const bottom = metrics.actualBoundingBoxDescent ?? 16;
  const length = Math.max(metrics.width,
    (metrics.actualBoundingBoxLeft ?? 0) + (metrics.actualBoundingBoxRight ?? 0));
  if (!(length > 0) || !(top + bottom > 0)) return false;
  const fit = Math.min(1, span / length, (height - 42) / (top + bottom));
  ctx.save();
  ctx.translate(left + span / 2, height / 2);
  ctx.scale(fit, fit);
  ctx.fillText(text, 0, (top - bottom) / 2);
  ctx.restore();
  return true;
}

function artwork() {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = legends.length * height;
  canvas.lang = locale;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  const rtl = locale === 'ar';
  for (const [i, key] of legends.entries()) {
    const battery = key === 'battery';
    const label = i === 2 ? key : tr(key).toLocaleUpperCase(locale);
    const word = battery ? label : label.replace(/^0[1-3]\s+/, '');
    if (!word) return null;
    ctx.save();
    ctx.translate(0, i * height);
    ctx.fillStyle = '#e0dfd6';
    ctx.fillRect(0, 0, width, height);
    if (!battery) {
      // A fixed-width station number stays readable from the landing pad,
      // independently of the fit or reading direction of the station name.
      const x = rtl ? width - 163 : 0;
      ctx.fillStyle = i === 2 ? '#ae351f' : '#24292b';
      ctx.fillRect(x, 0, 163, height);
      ctx.fillStyle = '#fffdf3';
      if (!print(ctx, key.slice(0, 2), x + 9, 145, 100)) return null;
      ctx.fillStyle = '#b73d1d';
      ctx.fillRect(rtl ? x - 11 : x + 163, 0, 11, height);
    }
    ctx.fillStyle = '#161a1b';
    const span = battery ? width - 44 : width - 216;
    if (!print(ctx, word, battery || rtl ? 22 : 194, span, 102, rtl)) return null;
    ctx.restore();
  }
  return canvas;
}

function plate(x, row, moving = false) {
  // Enclose the die-cut strokes from every viewing angle. The back is
  // recessed into the machined plate, the front clears the ink by 7.5 mm.
  const piece = moving
    ? new THREE.BoxGeometry(1.092, .205, .018)
    : new THREE.BoxGeometry(2.04, .34, .018);
  const { normal, uv } = piece.attributes;
  for (let i = 0; i < uv.count; i++) {
    if (normal.getZ(i) > .5) uv.setY(i, (legends.length - 1 - row + uv.getY(i)) / legends.length);
    else uv.setXY(i, .006, 1 - (row + .05) / legends.length);
  }
  return moving ? piece.translate(x, .15, .343) : piece.translate(x, 2.055, row === 2 ? -8.295 : 2.705);
}

// Keep the fabrication batch byte-for-byte intact for the shelter and terrain
// bakes. The world owns the map through material.map and frees it on restart.
export function addLunarInscriptions(root, drawer) {
  if (typeof document === 'undefined') return;
  let canvas;
  try {
    canvas = artwork();
  } catch {
    // Standalone studios without text metrics can still use the metal stencil.
    return;
  }
  if (!canvas) return;
  const pieces = [plate(-8, 0), plate(8, 1), plate(0, 2)];
  const geometry = mergeGeometries(pieces);
  for (const piece of pieces) piece.dispose();
  if (!geometry) return;
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  const paint = new THREE.MeshStandardMaterial({ map, roughness: .64, metalness: .12 });
  const plaques = new THREE.Mesh(geometry, paint);
  plaques.name = 'Lunar console inscriptions';
  plaques.receiveShadow = true;
  root.add(plaques);
  const battery = new THREE.Mesh(plate(.102, 3, true), paint);
  battery.name = 'Battery inscription';
  battery.receiveShadow = true;
  drawer.add(battery);
}
