'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { latest, recordings, star, whereabouts } = require('../game/src/rack.js');
const { logs } = require('../game/src/logs.js');
const { stations, available } = require('../game/src/stations.js');

test('an empty place names the room and side the deck map draws, and nothing of the story', () => {
  assert.deepEqual(Object.fromEntries(Object.keys(logs).map(id => [id, whereabouts(id)])), {
    plane: 'In the middle of the hangar', fuel: 'Port side of the hangar',
    orrery: 'Starboard side of the gallery', rail: 'At the window, in the lab',
  });
  for (const item of recordings(new Set())) {
    assert.deepEqual(Object.keys(item).sort(), ['found', 'id', 'name', 'reachable', 'where']);
    const seen = JSON.stringify(item);
    assert.ok(!seen.includes(logs[item.id].title) && !seen.includes(logs[item.id].body));
  }
});

test('a sealed crossing and the one way flight are told apart from a place that is open', () => {
  for (const breach of ['', 'recorder', 'rover', 'rail']) {
    for (const { id, where, reachable } of recordings(new Set(), breach)) {
      assert.equal(reachable, available(id, breach));
      assert.equal(where === 'Behind the sealed crossing', !available(id, breach));
    }
  }
  for (const item of recordings(new Set(['rail']), '', true)) {
    if (item.id === 'rail') assert.equal(item.title, logs.rail.title);
    else assert.deepEqual([item.where, item.reachable], ['Left on the station', false]);
  }
});

test('found recordings carry their text unchanged and the last one found opens first', () => {
  const found = new Set(['orrery', 'plane']);
  const shelf = recordings(found);
  assert.deepEqual(shelf.map(item => item.id), Object.keys(logs));
  for (const item of shelf.filter(item => item.found)) {
    assert.deepEqual([item.title, item.body, item.name], [logs[item.id].title, logs[item.id].body, stations[item.id].name]);
  }
  assert.equal(latest(found), 'plane');
  assert.equal(latest(new Set()), null);
  assert.equal(latest(new Set(['rail', 'elsewhere'])), 'rail');
});

test('the star touches all four sides of its cell and closes on itself', () => {
  const points = star(50);
  assert.equal(points.length, 16);
  assert.equal(new Set(points.map(String)).size, 16);
  for (const [axis, sign] of [[0, 1], [0, -1], [1, 1], [1, -1]]) {
    assert.ok(points.some(point => point[axis] * sign === 50 && point[1 - axis] === 0));
  }
  const reach = points.map(([x, y]) => Math.hypot(x, y));
  reach.forEach((r, i) => assert.ok(Math.abs(r - (i % 2 ? 38.27 : 50)) < .02));
});
