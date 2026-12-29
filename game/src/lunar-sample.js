import { tiledTexture } from './lunar-finish.js';
import { soil, alloy } from './lunar-texels.js';

// Keep file:// loading synchronous. Each world owns its texture so releasing
// an old mission cannot leave the new mission with a disposed GPU resource.
function unpack([size, scale, payload], name) {
  const pairs = atob(payload);
  if (pairs.length !== 2 * size * size) throw new Error('Incomplete surface map for ' + name);
  const pixels = new Uint8Array(size * size * 4);
  for (let i = 0, p = 0; i < pairs.length; i += 2, p += 4) {
    const slope = pairs.charCodeAt(i), finish = pairs.charCodeAt(i + 1);
    pixels[p] = 128 + ((slope >> 4) - 8) * scale;
    pixels[p + 1] = 128 + ((slope & 15) - 8) * scale;
    pixels[p + 2] = (finish >> 4) * 17;
    pixels[p + 3] = (finish & 15) * 17;
  }
  const map = tiledTexture(pixels, size);
  map.name = name;
  return map;
}

export const makeSoilTexture = () => unpack(soil, 'Ejecta slope, occlusion and height');
export const makeAlloyTexture = () => unpack(alloy, 'Plate slope, roughness and grain');
