'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const THREE = require('three');
const { surveyCamera, surveyAim, openSurvey } = require('../game/src/survey.js');

function lensPage(t) {
  const downloads = [];
  class Element extends EventTarget {
    children = [];
    attributes = new Set();
    isConnected = true;
    append(item) { this.children.push(item); }
    setAttribute(name) { this.attributes.add(name); }
    removeAttribute(name) { this.attributes.delete(name); }
    hasAttribute(name) { return this.attributes.has(name); }
    toggleAttribute(name, on) { on ? this.setAttribute(name) : this.removeAttribute(name); }
    querySelector() { return this; }
    focus() { document.activeElement = this; }
    setPointerCapture() {}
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
  return { panel: new Element(), content: new Element(), downloads };
}

test('a requested PNG survives closing the lens and a retry replaces the warning', t => {
  const { panel, content, downloads } = lensPage(t);
  t.mock.method(globalThis, 'setTimeout', fn => { fn(); });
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

test('the lens keeps keyboard focus when Save or a zoom limit disables a control', t => {
  const { panel, content } = lensPage(t);
  let encoded;
  const lens = openSurvey({
    panel, content, canvas: { toBlob(done) { encoded = done; } },
    yaw: 0, pitch: 0, name: 'Simurgh-Moon', draw() {}, changed() {}, close() {},
  });
  const [minus, reset, plus, , save] = content.children[1].children[1].children;
  save.focus();
  save.click();
  assert.equal(save.disabled, true);
  assert.equal(document.activeElement, panel);
  reset.focus();
  encoded(null);
  assert.equal(document.activeElement, reset, 'a late encoder callback must not steal focus');
  plus.focus();
  for (let i = 0; i < 5; i++) plus.click();
  assert.equal(document.activeElement, plus);
  plus.click();
  assert.equal(plus.disabled, true);
  assert.equal(document.activeElement, panel);
  minus.focus();
  for (let i = 0; i < 6; i++) minus.click();
  assert.equal(minus.disabled, true);
  assert.equal(document.activeElement, panel);
  lens.dispose();
});

test('a survey swipe includes the last displacement once even with no move event', t => {
  const { panel, content } = lensPage(t);
  let view, changes = 0;
  const lens = openSurvey({
    panel, content, yaw: 0, pitch: 0,
    draw(value) { view = value; }, changed() { changes++; },
  });
  t.after(() => lens.dispose());
  lens.render();
  const surface = Object.assign(content.children[0], { clientWidth: 500, clientHeight: 400 });
  const pointer = (type, x, y = 20, id = 1) => surface.dispatchEvent(Object.assign(new Event(type), {
    clientX: x, clientY: y, pointerId: id, pointerType: 'touch', isPrimary: id === 1, button: 0,
  }));
  pointer('pointerdown', 10);
  pointer('pointerup', 110);
  assert.ok(Math.abs(view.yaw - .35) < 1e-9);
  assert.equal(panel.hasAttribute('data-clear'), false);
  pointer('lostpointercapture', 0);
  pointer('pointerdown', 110);
  pointer('pointermove', 60);
  pointer('pointerup', 10, 40);
  assert.ok(Math.abs(view.yaw) < 1e-9 && Math.abs(view.pitch - .07) < 1e-9);

  pointer('pointerdown', 10);
  pointer('pointerup', 100, 20, 2);
  pointer('pointermove', 14);
  const before = changes;
  pointer('pointerup', 14);
  assert.equal(changes, before);
  assert.ok(Math.abs(view.yaw - .014) < 1e-9);
  for (const event of ['pointercancel', 'lostpointercapture']) {
    pointer('pointerdown', 10);
    pointer(event, 120);
    pointer('pointerup', 120);
  }
  pointer('pointerdown', 10);
  pointer('pointermove', NaN);
  pointer('pointerup', Infinity);
  const capture = t.mock.method(surface, 'setPointerCapture', () => { throw new Error('Inactive pointer'); });
  pointer('pointerdown', 10);
  pointer('pointerup', 120);
  capture.mock.restore();
  assert.equal(changes, before);
  assert.equal(panel.hasAttribute('data-clear'), false);
  pointer('pointerdown', 10);
  pointer('pointerup', 13);
  assert.equal(panel.hasAttribute('data-clear'), true);
  pointer('pointerdown', 10);
  pointer('pointerup', 10);
  assert.equal(panel.hasAttribute('data-clear'), false);
  assert.equal(changes, before);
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
