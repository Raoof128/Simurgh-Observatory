const test = require('node:test');
const assert = require('node:assert/strict');
const load = () => import('../game/src/light.js');

test('the approved opening shot keeps its light levels', async () => {
  const { lookFor } = await load();
  const look = lookFor(.5, 0);
  assert.equal(look.power, 2.15);
  assert.equal(look.fill, .57);
  assert.equal(look.exposure, 1.22);
  assert.equal(look.alarm, 0);
});

test('light changes without steps from night to sunrise', async () => {
  const { lookFor } = await load();
  let last = { ...lookFor(0, 0) };
  for (let i = 1; i <= 400; i++) {
    const look = lookFor(i / 400, 0);
    for (const key of ['power', 'fill', 'exposure', 'shafts', 'elevation', 'bay']) {
      const range = Math.abs(lookFor(1, 0)[key] - lookFor(0, 0)[key]) + .2;
      assert.ok(Math.abs(look[key] - last[key]) < .02 * range + .05, key);
    }
    assert.ok(look.shafts >= last.shafts && look.power >= last.power);
    last = { ...look };
  }
  assert.equal(last.shafts, 1);
});

test('lockdown reads as darker overall, not only as a colour', async () => {
  const { lookFor } = await load();
  const calm = lookFor(0, 0), held = lookFor(0, 1);
  for (const key of ['power', 'fill', 'mirror', 'desk', 'bay']) assert.ok(held[key] < calm[key], key);
  assert.ok(held.alarm > 0);
  assert.equal(held.shafts, 0);
});

test('shafts fade to nothing before the Sun leaves the usable view', async () => {
  const { shaftFade } = await load();
  assert.equal(shaftFade(0, 0, 1), 1);
  assert.equal(shaftFade(.9, .2, .8), 1);
  assert.equal(shaftFade(2, 0, .6), 0);
  assert.equal(shaftFade(0, 0, .1), 0);
  let last = 1;
  for (let x = 0; x < 3; x += .02) {
    const fade = shaftFade(x, 0, .9);
    assert.ok(fade <= last && last - fade < .06);
    last = fade;
  }
});

test('the shadow map takes in the whole window at every height of the Sun', async () => {
  const { beam, lookFor } = await load();
  const { sunAt } = await import('../game/src/sky.js');
  for (let dawn = 0; dawn <= 1; dawn += .05) {
    const { x, z } = sunAt(dawn), flat = Math.hypot(x, z), { elevation } = lookFor(dawn, 0);
    const rise = Math.sin(elevation), run = Math.cos(elevation);
    const { left, right, bottom, top } = beam(elevation);
    // Corners of the glass, bowed as the hall draws it.
    for (const [px, py] of [[-7.42, 2.94], [7.42, 2.94], [-5.82, .31], [5.82, .31], [-5.82, 5.57], [5.82, 5.57], [0, 5.57], [0, .31]]) {
      const y = py - .0104 * px * px, along = (px * x + -7.38 * z) / flat;
      const across = (px * z + 7.38 * x) / flat, up = y * run - along * rise;
      assert.ok(across > left && across < right, `across at ${dawn}`);
      assert.ok(up > bottom && up < top, `up at ${dawn}: ${up}`);
    }
  }
});

test('the wide shadow filter still finds its place in the stock shader', async () => {
  const { soften } = await load();
  const { ShaderChunk } = await import('three');
  assert.match(ShaderChunk.shadowmap_pars_fragment, /shadow \/= 16\./);
  assert.match(ShaderChunk.shadowmap_pars_fragment, /if \( ! inFrustum \) return/);
  assert.equal(soften('no filter here'), 'no filter here');
});

test('Vega stands whole inside a narrow view and beside its centre', async () => {
  const { framing } = await import('../game/src/world.js');
  const wide = framing(1.78, 61);
  assert.deepEqual([wide.offset, wide.lead, wide.lean], [1.04, 1.52, 0]);
  for (let aspect = .42; aspect < 1; aspect += .02) {
    const fov = Math.min(90, 61 + (1.6 - aspect) * 25);
    const edge = Math.tan(fov * Math.PI / 360) * aspect;
    const { offset, lead, lean } = framing(aspect, fov);
    assert.ok((offset + .33) / lead < edge, `right edge at ${aspect}`);
    assert.ok((offset - .33) / lead > .35 * edge, `centre at ${aspect}`);
    // The follower keeps a fixed shoulder offset, turned by `lean`.
    assert.ok(Math.abs(Math.tan(Math.atan2(1.04, lead) - lean) - offset / lead) < 1e-9);
  }
});
