'use strict';

const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const THREE = require('three');
const { OBB } = require('three/addons/math/OBB.js');
const { createLunarTerrain } = require('../game/src/lunar-terrain.js');
const { createLunarHabitat } = require('../game/src/lunar-habitat.js');
const { createLunarApproach } = require('../game/src/lunar-approach.js');
const { createLunarEnvironment } = require('../game/src/lunar-environment.js');
const { applyFootprint, castHabitat } = require('../game/src/lunar-footprint.js');
const { baseFootprint, horizonSlopes } = require('../game/src/lunar-bake.js');
const { earthDirection, earthRadius, lunarSunDirection } = require('../game/src/lunar-light.js');
const { lunarStops } = require('../game/src/lunar-motion.js');
const { littrow, hadley, setDeckVisibility, traceRim } = require('../game/src/lunar-relief.js');
const { releaseScene } = require('../game/src/world.js');

const scene = new THREE.Scene();
createLunarTerrain(scene);
createLunarHabitat(scene);
const flight = new THREE.Scene();
const approach = createLunarApproach(flight, true);
after(() => { releaseScene(scene); releaseScene(flight); });
const ground = scene.getObjectByName('Ejecta plain and crater rim');
const base = scene.getObjectByName('Lunar data centre');
const deck = base.getObjectByName('Dust-scored service deck');
const cladding = flight.getObjectByName('Vault cladding and conduits');
const shadow = ground.material.uniforms.shadows.value;
const stoneMask = shadow.image.data.slice();
const normal = deck.material.normalMap.image.data;
const blankDeck = normal.slice();
castHabitat(scene, ground, shadow);

test('the stored base shadows match a fresh projection at every dust and deck texel', () => {
  const dust = Buffer.from(shadow.image.data), plate = Buffer.from(normal);
  shadow.image.data.set(stoneMask);
  normal.set(blankDeck);
  assert.ok(!dust.equals(stoneMask) && !plate.equals(blankDeck));
  assert.ok(applyFootprint(scene, ground, shadow, baseFootprint), 'stale footprint, run the shading tool');
  assert.ok(dust.equals(shadow.image.data));
  assert.ok(plate.equals(normal));
});

test('a moved caster or malformed last channel leaves both receiving textures untouched', () => {
  const dust = Buffer.from(shadow.image.data), plate = Buffer.from(normal);
  const caster = base.children.find(m => m.isInstancedMesh && m.castShadow && m.visible);
  const matrix = caster.instanceMatrix.array, x = matrix[12];
  try {
    shadow.image.data.set(stoneMask);
    normal.set(blankDeck);
    matrix[12] += .02;
    assert.equal(applyFootprint(scene, ground, shadow, baseFootprint), false);
    matrix[12] = x;
    for (const plates of ['', '!', 'AAAA', 'AAE=', 'AQM=', baseFootprint.plates.slice(4)]) {
      assert.equal(applyFootprint(scene, ground, shadow, { ...baseFootprint, plates }), false);
    }
    assert.ok(Buffer.from(stoneMask).equals(shadow.image.data));
    assert.ok(Buffer.from(blankDeck).equals(normal));
  } finally {
    matrix[12] = x;
    shadow.image.data.set(dust);
    normal.set(plate);
  }
});

test('the terrain bake matches the whole deck and does not clip an outside camera or a survey ray', async t => {
  const { deckVisibility } = await import('../tools/atelier/visibility.mjs');
  const geometry = ground.geometry.clone();
  t.after(() => geometry.dispose());
  const mesh = new THREE.Mesh(geometry, ground.material);
  const { visibility } = baseFootprint;
  assert.deepEqual(deckVisibility(geometry, deck), visibility, 'rebuild the deck visibility mask');
  assert.ok(visibility.count < geometry.index.count / 3 * .7);
  assert.ok(setDeckVisibility(mesh, visibility));
  const camera = new THREE.PerspectiveCamera(), rig = new THREE.Group();
  rig.add(camera);
  camera.position.y = 1.6;
  for (const [x, z, y, clipped] of [
    [0, 12, 0, true], [-13.68, -12.68, 0, true], [13.68, 15.68, 0, true],
    [0, 0, 5, false], [16, 0, 0, false], [0, -16, 0, false], [0, 0, -2, false],
  ]) {
    rig.position.set(x, y, z);
    rig.updateMatrixWorld();
    mesh.onBeforeRender(null, null, camera);
    assert.equal(geometry.drawRange.count, clipped ? visibility.count * 3 : Infinity);
    mesh.onAfterRender();
    assert.equal(geometry.drawRange.count, Infinity);
    const survey = new THREE.Raycaster(new THREE.Vector3(0, 5, 0), new THREE.Vector3(0, -1, 0));
    const [point] = survey.intersectObject(mesh, false);
    assert.ok(Math.abs(point.point.y + .115) < 1e-5);
  }
  assert.deepEqual(traceRim(geometry), horizonSlopes);
});

test('a damaged visibility record leaves the full terrain and its render hooks intact', t => {
  const geometry = ground.geometry.clone();
  t.after(() => geometry.dispose());
  const mesh = new THREE.Mesh(geometry, ground.material);
  const before = mesh.onBeforeRender, after = mesh.onAfterRender;
  const v = baseFootprint.visibility;
  for (const patch of [{ count: v.count + 1 }, { data: v.data.slice(4) }, { data: '!' + v.data.slice(1) },
    { x: NaN }, { half: 0 }, { ceiling: -1 }]) {
    assert.equal(setDeckVisibility(mesh, { ...v, ...patch }), false);
  }
  assert.equal(mesh.onBeforeRender, before);
  assert.equal(mesh.onAfterRender, after);
  assert.deepEqual(geometry.index.array, ground.geometry.index.array);
});

test('each engraved ridge height lies on the skyline seen from the landing rose', () => {
  assert.deepEqual(traceRim(ground.geometry), horizonSlopes, 'regenerate the map with the lighting bake');
  assert.equal(horizonSlopes.length, 113);
  const sight = new THREE.Raycaster(new THREE.Vector3(0, 1.6, 12));
  const visible = (x, slope) => {
    sight.ray.direction.set(x / 28, slope / 1000, -1).normalize();
    return sight.intersectObject(ground, false).length === 0;
  };
  for (const [i, slope] of horizonSlopes.entries()) {
    const x = i - 56;
    assert.ok(visible(x, slope + 1), 'map omits rock at ' + x);
    assert.ok(!visible(x, slope - 1), 'map adds rock at ' + x);
  }
});

test('the relief tiles keep the surveyed summit, trough and stepped eastern shelf', () => {
  for (const sample of [littrow, hadley]) {
    const cells = Array.from({ length: 41 * 41 }, (_, i) => sample(i % 41, Math.floor(i / 41)));
    assert.equal(Math.min(...cells), 0);
    assert.equal(Math.max(...cells), 1);
    assert.ok(Math.abs(sample(.5, 0) - (cells[0] + cells[1]) / 2) <= Number.EPSILON);
    assert.equal(sample(40, 40), cells.at(-1));
  }
  const row = Array.from({ length: 41 }, (_, i) => littrow(i, 20));
  assert.equal(row.indexOf(Math.max(...row)), 13);
  assert.equal(row.indexOf(Math.min(...row)), 27);
  assert.ok(row[35] > row[27] + .39 && row[35] < row[13]);
  assert.ok(hadley(35, 20) > hadley(5, 20) + .68);
});

test('the near and far ridges leave the lunar sky discs clear at every stop', () => {
  const right = new THREE.Vector3(), up = new THREE.Vector3(), beam = new THREE.Raycaster();
  for (const [axis, radius] of [[earthDirection, earthRadius], [lunarSunDirection, .009]]) {
    right.crossVectors(axis, THREE.Object3D.DEFAULT_UP).normalize();
    up.crossVectors(right, axis);
    const slopes = Array.from({ length: 16 }, (_, i) => {
      const angle = i * Math.PI / 8;
      return axis.clone().addScaledVector(right, (radius + .01) * Math.cos(angle))
        .addScaledVector(up, (radius + .01) * Math.sin(angle)).normalize();
    });
    for (const { x, z } of [{ x: 0, z: 12 }, ...Object.values(lunarStops)]) {
      beam.ray.origin.set(x, 1.6, z);
      for (const aim of [axis, ...slopes]) {
        beam.ray.direction.copy(aim);
        assert.equal(beam.intersectObject(ground, false).length, 0, 'Obstruction at ' + x + ', ' + z);
      }
    }
  }
});

test('the east apron stays below the five lit bays and seats all eight posts', () => {
  const down = new THREE.Raycaster(new THREE.Vector3(), new THREE.Vector3(0, -1, 0));
  const m = new THREE.Matrix4(), p = new THREE.Vector3();
  let lamps = 0, posts = 0;
  for (const mesh of base.children) {
    if (!mesh.isInstancedMesh || mesh.geometry.type !== 'BoxGeometry') continue;
    for (let i = 0; i < mesh.count; i++) {
      mesh.getMatrixAt(i, m);
      const e = m.elements, r = Math.hypot(e[12] - 24, e[14] + 39.2);
      const lamp = Math.abs(r - 3.82) < .01 && Math.abs(e[5] - .18) < .001;
      const post = Math.abs(r - 3.74) < .01 && e[5] > 5;
      if (!lamp && !post) continue;
      if (lamp) lamps++;
      else posts++;
      for (const u of [-.5, 0, .5]) for (const v of [-.5, .5]) {
        p.set(u, -.5, v).applyMatrix4(m);
        down.ray.origin.set(p.x, 32, p.z);
        const [hit] = down.intersectObject(ground, false);
        assert.ok(hit);
        const height = hit.point.y;
        if (lamp) assert.ok(height < p.y, 'buried lamp');
        if (post) assert.ok(height > p.y && height < p.y + e[5], 'unseated post');
      }
    }
  }
  assert.deepEqual([lamps, posts], [5, 8]);
});

test('the vehicle lane stays clear and every tread is seated on its own track', () => {
  const yaw = Math.atan2(20, 32), slope = Math.atan2(1.3, 3.6);
  const toBay = new THREE.Matrix4().makeRotationY(-yaw)
    .multiply(new THREE.Matrix4().makeTranslation(20, 0, 20));
  const toRamp = new THREE.Matrix4().makeRotationX(-slope)
    .multiply(new THREE.Matrix4().makeTranslation(0, .055, -3.94));
  // A 4.45 m load plus 10 cm clearance per side, to two metres past the toe.
  const lane = new OBB(new THREE.Vector3(0, 1.98, 5.215), new THREE.Vector3(2.325, 1.98, 2.525));
  const matrix = new THREE.Matrix4(), part = new OBB(), rotation = new THREE.Matrix4();
  const count = { base: 0, strip: 0, track: 0, tread: 0 };
  scene.updateMatrixWorld(true);
  base.traverse(mesh => {
    if (!mesh.isInstancedMesh || mesh.geometry.type !== 'BoxGeometry') return;
    for (let i = 0; i < mesh.count; i++) {
      mesh.getMatrixAt(i, matrix);
      matrix.premultiply(mesh.matrixWorld).premultiply(toBay);
      part.center.setFromMatrixPosition(matrix);
      part.halfSize.setFromMatrixScale(matrix).multiplyScalar(.5);
      part.rotation.setFromMatrix4(rotation.extractRotation(matrix));
      const { x, y, z } = part.center;
      const hit = lane.intersectsOBB(part);
      if (Math.abs(x) > 2.225 || y > 1 || z < 2.1 || z > 5.8) {
        assert.ok(!hit, 'obstruction at ' + part.center.toArray());
        continue;
      }
      matrix.premultiply(toRamp);
      const e = matrix.elements;
      // Nothing besides the shallow floor assembly may enter this envelope.
      assert.ok([e[1], e[2], e[4], e[6], e[8], e[9]].every(n => Math.abs(n) < .00001));
      assert.ok(Math.abs(x) + e[0] / 2 <= 2.22501 && Math.abs(e[14]) + e[10] / 2 <= 1.914);
      const lower = e[13] - e[5] / 2, upper = e[13] + e[5] / 2;
      assert.ok(upper <= .15501);
      if (e[10] < .2) {
        assert.ok(Math.abs(Math.abs(x) - 1.39) + e[0] / 2 <= .205);
        assert.ok(Math.abs(lower - .1245) < .00001 && Math.abs(upper - .1495) < .00001);
        count.tread++;
      } else if (Math.abs(x) < .01) {
        assert.ok(Math.abs(upper - .11) < .00001);
        count.base++;
      } else {
        assert.ok(lower < .11);
        if (Math.abs(x) > 2) count.strip++;
        else {
          assert.ok(Math.abs(upper - .1345) < .00001);
          count.track++;
        }
      }
    }
  });
  assert.deepEqual(count, { base: 1, strip: 2, track: 2, tread: 22 });
});

test('both baked metal batches match their transforms, with exposed and sheltered corners', () => {
  const metal = base.children.find(mesh => mesh.material?.normalMap && mesh.geometry.type === 'BoxGeometry');
  for (const mesh of [metal, cladding]) {
    for (const key of ['shelter0', 'shelter1']) {
      const attribute = mesh.geometry.getAttribute(key);
      assert.ok(attribute?.isInstancedBufferAttribute);
      assert.equal(attribute.count, mesh.count);
      assert.equal(attribute.array.byteLength, 6 * mesh.count);
      assert.ok(attribute.array.some(word => word === 0));
      assert.ok(attribute.array.some(word => word === 65535));
    }
  }
});

test('Low deck shade follows the Sun while leaving the powered rack light independent', () => {
  const { width, height, data } = deck.material.normalMap.image;
  const hardware = base.children.filter(m => m.isMesh && m.castShadow && m.visible);
  assert.ok(hardware.some(m => !m.isInstancedMesh), 'merged chassis cast onto the deck');
  const ray = new THREE.Raycaster(new THREE.Vector3(), lunarSunDirection.clone(), .08, 130);
  let lit = 0, dark = 0;
  const sample = (x, y) => data[(y * width + x) * 4 + 3];
  for (let j = 40; j < height; j += 62) for (let i = 28; i < width; i += 64) {
    const value = sample(i, j);
    // Only check solid umbra or fully open sky, away from filtered edges.
    if ((value !== 7 && value !== 255) || [-3, 3].some(d =>
      sample(i + d, j) !== value || sample(i, j + d) !== value)) continue;
    ray.ray.origin.set(28.4 * ((i + .5) / width - .5), 0, 1.5 + 29.4 * (.5 - (j + .5) / height));
    const blocked = ray.intersectObjects(hardware, false).length > 0;
    assert.equal(blocked, value === 7, 'deck cell ' + i + ', ' + j);
    if (blocked) dark++;
    else lit++;
  }
  assert.ok(dark > 6 && lit > 2, JSON.stringify({ lit, dark }));
  const shader = { fragmentShader: THREE.ShaderLib.standard.fragmentShader, uniforms: {} };
  deck.material.onBeforeCompile(shader);
  assert.match(shader.fragmentShader, /getDirectionalLightInfo\( directionalLight, directLight \);\s*#ifndef USE_SHADOWMAP\s*directLight.color \*= texture2D\(normalMap/);
});

test('holding a late clearance or changing motion preferences never snaps the clamps', () => {
  const pose = () => cladding.instanceMatrix.array.slice();
  const drift = () => flight.getObjectByName('Earth over the lunar horizon').material.uniforms.drift.value;
  const step = (time, reduced, range = 1) => approach.update(time, { range, braking: true }, reduced, true);
  const open = pose();
  approach.update(11, { range: 1 }, false, false);
  step(11.02, false);
  const moving = pose(), sky = drift();
  assert.notDeepEqual(moving, open);
  step(11.02, false);
  assert.deepEqual(pose(), moving);
  step(12, true);
  step(102, true);
  assert.deepEqual(pose(), moving);
  step(102, false);
  assert.deepEqual(pose(), moving);
  assert.equal(drift(), sky);
  step(102.02, false);
  assert.notDeepEqual(pose(), moving);
  assert.notEqual(drift(), sky);
  step(103, true, 0);
  assert.notDeepEqual(pose(), moving);
});

test('interrupted reflection baking releases both targets and preserves the caller view', () => {
  function attempt(failAt) {
    const borrowed = {}, releases = new Map();
    let target = borrowed, face = 3, level = 2, draws = 0;
    const renderer = {
      isWebGLRenderer: true, extensions: { has: () => true }, autoClear: true, xr: { enabled: true },
      getRenderTarget: () => target, getActiveCubeFace: () => face, getActiveMipmapLevel: () => level,
      setRenderTarget(next, side = 0, mip = 0) {
        target = next;
        face = side;
        level = mip;
        if (!next || next === borrowed || releases.has(next)) return;
        releases.set(next, 0);
        next.addEventListener('dispose', () => releases.set(next, releases.get(next) + 1));
      },
      compile() {},
      render() { if (++draws === failAt) throw new Error('interrupted blur'); },
    };
    const run = () => createLunarEnvironment(renderer).dispose();
    if (failAt) assert.throws(run, /interrupted blur/);
    else run();
    assert.equal(target, borrowed);
    assert.deepEqual([face, level, renderer.autoClear, renderer.xr.enabled], [3, 2, true, true]);
    assert.equal(releases.size, failAt === 1 ? 1 : 2);
    for (const count of releases.values()) assert.equal(count, 1, 'blur pass ' + failAt);
    return draws;
  }
  const count = attempt(0);
  assert.ok(count > 1);
  for (let pass = 1; pass <= count; pass++) attempt(pass);
});
