'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const THREE = require('three');
const { surveyCamera, surveyAim, openSurvey } = require('../game/src/survey.js');

test('a requested PNG survives closing the lens and a retry replaces the warning', t => {
  const downloads = [];
  class Element extends EventTarget {
    children = [];
    isConnected = true;
    append(item) { this.children.push(item); }
    setAttribute() {}
    removeAttribute() {}
    click() {
      if (this.download) downloads.push(this.download);
      else this.dispatchEvent(new Event('click'));
    }
  }
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'document');
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, 'document', previous);
    else delete globalThis.document;
  });
  globalThis.document = { createElement: () => new Element() };
  t.mock.method(globalThis, 'setTimeout', fn => { fn(); });
  const panel = new Element(), content = new Element();
  let encoded;
  const canvas = { toBlob(callback) { encoded = callback; } };
  const lens = openSurvey({
    panel, content, canvas, yaw: 0, pitch: 0, name: 'Simurgh-Moon',
    draw() {}, changed() {}, close() {},
  });
  const [hint, group] = content.children[1].children;
  const save = group.children.at(-1);
  const guidance = hint.textContent;
  save.click();
  encoded(null);
  assert.equal(save.disabled, false);
  assert.notEqual(hint.textContent, guidance);
  save.click();
  encoded(new Blob());
  assert.equal(hint.textContent, guidance);
  assert.equal(save.disabled, false);
  save.click();
  lens.dispose();
  save.isConnected = false;
  encoded(new Blob());
  assert.deepEqual(downloads, ['Simurgh-Moon.png', 'Simurgh-Moon.png']);
});

test('the lens moves independently, slows at high zoom and resets to the exact pilot pose', () => {
  const aim = surveyAim(.64, -.07);
  const start = { ...aim.view };
  aim.zoom(50);
  aim.pan(.4, -.4);
  assert.equal(aim.view.zoom, 4);
  assert.ok(Math.abs(aim.view.yaw - .74) < 1e-9);
  assert.equal(aim.view.pitch, -.17);
  aim.pan(25, 25);
  assert.ok(Math.abs(aim.view.yaw) < 2 * Math.PI);
  assert.equal(aim.view.pitch, 1.55);
  aim.zoom(-8);
  aim.pan(0, -20);
  assert.equal(aim.view.zoom, 1);
  assert.equal(aim.view.pitch, -1.55);
  const held = { ...aim.view };
  for (const bad of [NaN, Infinity, -Infinity, undefined]) {
    aim.zoom(bad);
    aim.pan(bad, 2);
    aim.pan(2, bad);
  }
  assert.deepEqual(aim.view, held);
  aim.view.vega = true;
  aim.reset();
  assert.deepEqual(aim.view, start);
});

test('a rotated survey retains the same eye, perspective, clipping and direction after resize', () => {
  const pilot = new THREE.PerspectiveCamera(61, 1.8, .035, 300);
  pilot.position.set(4, 1.6, -4);
  pilot.add(new THREE.Group());
  const vega = new THREE.Group();
  const { view } = surveyAim(.7, .18);
  view.zoom = 3.2;
  let first;
  const survey = surveyCamera(pilot, vega, current => {
    assert.notEqual(current, pilot);
    first ??= current;
    assert.equal(current, first);
    assert.equal(current.children.length, 0);
    assert.equal(pilot.visible, false);
    assert.equal(vega.visible, view.vega);
    assert.ok(current.position.equals(pilot.position));
    assert.equal(current.near, pilot.near);
    assert.equal(current.far, pilot.far);
    for (const i of [0, 5]) {
      assert.ok(Math.abs(current.projectionMatrix.elements[i] -
        view.zoom * pilot.projectionMatrix.elements[i]) < 1e-6);
    }
    const center = new THREE.Vector3(0, 0, -4)
      .applyEuler(new THREE.Euler(view.pitch, view.yaw, 0, 'YXZ')).add(pilot.position).project(current);
    assert.ok(Math.abs(center.x) + Math.abs(center.y) < 1e-6);
  });
  survey(view);
  view.vega = true;
  pilot.aspect = .46;
  pilot.fov = 90;
  pilot.updateProjectionMatrix();
  survey(view);
  assert.equal(pilot.visible && vega.visible, true);
  assert.equal(pilot.children.length, 1);
  assert.equal(pilot.zoom, 1);
  assert.equal(pilot.rotation.y, 0);
});

test('the pilot and companion recover their prior visibility even if a lens draw fails', () => {
  const pilot = new THREE.PerspectiveCamera(), vega = new THREE.Group();
  const survey = surveyCamera(pilot, vega, () => { throw new Error('renderer interrupted'); });
  for (const visible of [false, true]) {
    pilot.visible = visible;
    vega.visible = !visible;
    assert.throws(() => survey(surveyAim(0, 0).view), /renderer interrupted/);
    assert.equal(pilot.visible, visible);
    assert.equal(vega.visible, !visible);
  }
});
