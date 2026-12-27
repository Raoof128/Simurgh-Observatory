const test = require('node:test');
const assert = require('node:assert/strict');

function page() {
  const node = name => ({
    name, attributes: {}, children: [],
    setAttribute(key, value) { this.attributes[key] = value; },
    append(...items) { this.children.push(...items); },
  });
  return { createElementNS: (space, name) => node(name) };
}

test('every station and lunar console has its own mark', async () => {
  const { glyph, places } = await import('../game/src/glyphs.js');
  const { stations } = await import('../game/src/stations.js');
  const { lunarStops } = await import('../game/src/lunar-motion.js');
  const wanted = [...Object.keys(stations), ...Object.keys(lunarStops)];
  assert.deepEqual([...places].sort(), wanted.sort());
  const drawings = places.map(place => glyph(place, page()).children.map(path => path.attributes.d).join());
  assert.equal(new Set(drawings).size, places.length);
});

test('a mark is decoration and an unknown place has none', async () => {
  const { glyph } = await import('../game/src/glyphs.js');
  assert.equal(glyph('gate', page()).attributes['aria-hidden'], 'true');
  assert.equal(glyph('toString', page()), null);
  assert.equal(glyph(undefined, page()), null);
});
