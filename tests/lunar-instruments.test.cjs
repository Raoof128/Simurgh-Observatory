'use strict';

const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { Scene, Vector3, Raycaster } = require('three');
const { createLunarHabitat } = require('../game/src/lunar-habitat.js');
const { machineShade } = require('../game/src/lunar-machine-bake.js');
const { layoutId } = require('../game/src/lunar-shade.js');
const { releaseScene } = require('../game/src/world.js');

const scene = new Scene();
const base = createLunarHabitat(scene);
const root = scene.getObjectByName('Lunar data centre');
const part = (name) => root.getObjectByName(name);
after(() => releaseScene(scene));

test('every machined assembly matches its packed vertex shade and has finite geometry', () => {
  const machines = [];
  root.traverse((mesh) => {
    if (mesh.material?.name === 'Lunar ceramic and turned metals') machines.push(mesh);
  });
  assert.deepEqual(machines.map((m) => m.name).sort(), Object.keys(machineShade).sort());
  assert.equal(machines.length, 6);
  for (const { geometry, name } of machines) {
    const { position, normal, shelter, color, uv } = geometry.attributes;
    assert.equal(machineShade[name].layout, layoutId(position.array), name + ' needs a new lighting bake');
    for (const attr of [position, normal, shelter, color, uv]) {
      assert.equal(attr.count, position.count);
      assert.ok(attr.array.every(Number.isFinite), name);
    }
    assert.ok(shelter.normalized && shelter.array.some((v) => v > 0) && shelter.array.some((v) => v === 0));
    assert.ok(geometry.index.array.every((i) => i < position.count));
    const a = new Vector3(),
      b = new Vector3(),
      c = new Vector3();
    const ids = geometry.index.array;
    for (let i = 0; i < ids.length; i += 3) {
      a.fromBufferAttribute(position, ids[i]);
      b.fromBufferAttribute(position, ids[i + 1]).sub(a);
      c.fromBufferAttribute(position, ids[i + 2]).sub(a);
      assert.ok(b.cross(c).lengthSq() > 0, name + ' collapsed triangle ' + i / 3);
    }
  }
});

test('the recessed glass remains the first visible surface inside each bezel', () => {
  base.update(0, 'relay');
  scene.updateMatrixWorld(true);
  const ray = new Raycaster();
  for (const [name, x, y, z, offset] of [
    ['Relay oscilloscope', -8, 1.456, 2.566, 0],
    ['Witness objectives', 8, 1.469, 2.855, -0.776],
    ['Witness objectives', 8, 1.469, 2.855, 0.776],
    ['Vesper lens', 0, 3.82, -8.396, 0.44],
  ]) {
    for (const side of [-0.65, 0, 0.65]) {
      const eye = new Vector3(x + side, 1.6, x ? 5.08 : -3.55);
      const target = new Vector3(x + offset, y, z);
      ray.far = eye.distanceTo(target) + 0.01;
      ray.set(eye, target.sub(eye).normalize());
      assert.equal(ray.intersectObject(root, true)[0]?.object.name, name);
    }
  }
});

test('the live scope follows relay state, reduced motion and the shared power cutoff', () => {
  const scope = part('Relay oscilloscope').material.uniforms;
  assert.equal(scope.power, part('Witness objectives').material.uniforms.power);
  base.update(1, 'relay');
  assert.equal(scope.linked.value, 0);
  const active = scope.sweep.value;
  base.update(2, 'witness');
  assert.equal(scope.linked.value, 1);
  assert.notEqual(scope.sweep.value, active);
  base.update(3, 'core', true);
  const still = scope.sweep.value;
  base.update(4, 'core', true);
  assert.equal(scope.sweep.value, still);
  base.update(5, 'secure');
  const fade = base.update(5.8, 'secure');
  assert.equal(scope.power.value, fade.power);
  assert.ok(fade.power > 0 && fade.power < 1);
  base.update(7, 'secure');
  assert.equal(scope.power.value, 0);
  base.update(8, 'relay');
  assert.equal(scope.power.value, 1);
  assert.equal(scope.linked.value, 0);
});

test('the cartridge follows the moving grip and the fixed socket clears the corridor', () => {
  const casing = part('Vesper cartridge'),
    armature = part('Vesper armature');
  assert.equal(casing.parent, part('Vesper removable battery'));
  base.update(0, 'core');
  scene.updateMatrixWorld(true);
  const seated = casing.matrixWorld.clone(),
    fixed = armature.matrixWorld.clone();
  const p = new Vector3(),
    position = casing.geometry.attributes.position;
  for (let i = 0; i <= 16; i++) {
    base.update(1 + i / 20, 'secure');
    scene.updateMatrixWorld(true);
    assert.ok(armature.matrixWorld.equals(fixed));
    for (let v = 0; v < position.count; v++) {
      p.fromBufferAttribute(position, v).applyMatrix4(casing.matrixWorld);
      assert.ok(Math.abs(p.x) < 0.81 && p.y > 0.39 && p.z < -7.85 && p.z > -10.15);
    }
  }
  assert.ok(casing.matrixWorld.elements[14] > seated.elements[14]);
  base.update(3, 'relay');
  scene.updateMatrixWorld(true);
  assert.ok(casing.matrixWorld.equals(seated));
});
