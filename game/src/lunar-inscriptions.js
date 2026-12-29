import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { locale, tr } from './locale.js';

// One canvas supplies the two fixed signs and a separate inscription on
// the moving drawer. Each row has a margin for letter joins and mipmaps.
const width = 768, height = 128;
const legends = ['01 RELAY', '02 WITNESS', 'battery'];

function artwork() {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = legends.length * height;
  canvas.lang = locale;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.fillStyle = '#e3dfcb';
  ctx.fillRect(0, 0, width, height * 2);
  ctx.fillStyle = '#f3deac';
  ctx.fillRect(0, height * 2, width, height);
  ctx.fillStyle = '#080f16';
  ctx.font = 'bold 108px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.direction = locale === 'ar' ? 'rtl' : 'ltr';
  for (const [i, key] of legends.entries()) {
    const word = tr(key).toLocaleUpperCase(locale);
    if (!word || word === key && key !== 'battery') return null;
    const metrics = ctx.measureText(word);
    const top = metrics.actualBoundingBoxAscent ?? 92;
    const bottom = metrics.actualBoundingBoxDescent ?? 16;
    const span = Math.max(metrics.width,
      (metrics.actualBoundingBoxLeft ?? 0) + (metrics.actualBoundingBoxRight ?? 0));
    if (!(span > 0) || !(top + bottom > 0)) return null;
    const fit = Math.min(1, (width - 48) / span, (height - 32) / (top + bottom));
    ctx.save();
    ctx.translate(width / 2, (i + .5) * height);
    ctx.scale(fit, fit);
    ctx.fillText(word, 0, (top - bottom) / 2);
    ctx.restore();
  }
  return canvas;
}

function plate(x, row, moving = false) {
  // Enclose the die-cut strokes from every viewing angle. The back is
  // recessed into the original ivory plate, the front clears the ink by 7.5 mm.
  const piece = moving
    ? new THREE.BoxGeometry(1.092, .205, .018)
    : new THREE.BoxGeometry(2.04, .34, .018);
  const { normal, uv } = piece.attributes;
  for (let i = 0; i < uv.count; i++) {
    if (normal.getZ(i) > .5) uv.setY(i, (legends.length - 1 - row + uv.getY(i)) / legends.length);
    else uv.setXY(i, .006, 1 - (row + .05) / legends.length);
  }
  return moving ? piece.translate(x, .15, .343) : piece.translate(x, 2.055, 2.705);
}

// Keep the fabrication batch byte-for-byte intact for the shelter and terrain
// bakes. The world owns the map through material.map and frees it on restart.
export function addLunarInscriptions(root, drawer) {
  if (locale === 'en' || typeof document === 'undefined') return;
  let canvas;
  try {
    canvas = artwork();
  } catch {
    // Standalone studios without text metrics can still use the metal stencil.
    return;
  }
  if (!canvas) return;
  const pieces = [plate(-8, 0), plate(8, 1)];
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
  const battery = new THREE.Mesh(plate(.102, 2, true), paint);
  battery.name = 'Battery inscription';
  battery.receiveShadow = true;
  drawer.add(battery);
}
