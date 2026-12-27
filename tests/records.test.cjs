'use strict';

const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');

// The original plan/audit/checks/records.json records the comparison with
// the compressed pack. This offline check pins the reviewed projection only.
const extractHash = '4da7cc3d4a38c9478e16f8b880b1285ba9e5a3dc7fdc5e926d306e1512d6e5f4';
const packHash = '6d00b8d8cddd3d6bfe1b9059755b8b4a0de11d17e9975f769a6996577a1c05b8';
const path = join(__dirname, '../plan/evidence/last-slot.json');
let bytes;
try {
  bytes = readFileSync(path);
} catch (cause) {
  throw new Error(`Cannot read the recorded extract at ${path}`, { cause });
}

test('last-slot.json matches the reviewed bytes, including whitespace', () => {
  assert.equal(createHash('sha256').update(bytes).digest('hex'), extractHash,
    'Inspect the extract diff and verify against the upstream pack before changing the pin.');
});

let records;
try {
  records = JSON.parse(bytes.toString('utf8'));
} catch (cause) {
  test('last-slot.json parses as JSON', () => {
    throw new Error(`Invalid JSON in ${path}`, { cause });
  });
  return;
}

test('provenance identifies the Phase 21 pack and the selected rows', () => {
  const { cases, ...metadata } = records;
  assert.deepStrictEqual(metadata, {
    source: 'Raoof128/Project-Simurgh',
    revision: 'e1c859d6b2cc6869cae66edc864fbef92e590b3d',
    file: 'docs/research/capacity-phase-21/offline-v1/evidence.json.gz',
    sha256: packHash,
    source_schema: 'simurgh.capacity.v1',
    scope: 'Recorded scripted comparison. Selected fields only. Row numbers start at zero. Event sequences are local to each policy. Receiver arrays describe the final state.',
    model_inference: false,
  });
  assert.ok(Array.isArray(cases), 'Expected an ordered cases array');
  assert.deepStrictEqual(cases.map(entry => entry.row), [0, 1, 2]);
});

const start = [
  { seq: 1, kind: 'created', revision: 0 },
  { seq: 2, kind: 'checkpoint', revision: 0 },
];
const beforeAdmit = [
  ...start,
  { seq: 3, kind: 'cancel', key: 'A', revision: 1 },
  { seq: 4, kind: 'denied', key: 'A', revision: 1, status: 'blocked', reason: 'revoked' },
  { seq: 5, kind: 'reserved', key: 'B', revision: 1 },
  { seq: 6, kind: 'released', key: 'B', revision: 1 },
  { seq: 7, kind: 'outcome', key: 'B', revision: 1, status: 'observed' },
];
const afterAdmit = [
  ...start,
  { seq: 3, kind: 'reserved', key: 'A', revision: 0 },
  { seq: 4, kind: 'cancel', key: 'A', revision: 1 },
];
const atomic = [
  ...afterAdmit,
  { seq: 5, kind: 'blocked', key: 'A', revision: 1 },
  { seq: 6, kind: 'denied', key: 'B', revision: 1, status: 'blocked', reason: 'budget' },
];
const recovery = [
  ...afterAdmit,
  { seq: 5, kind: 'retired', key: 'A', revision: 1, reason: 'cancel_before_release' },
  { seq: 6, kind: 'suppressed', key: 'A', revision: 1 },
  { seq: 7, kind: 'reserved', key: 'B', revision: 1 },
  { seq: 8, kind: 'released', key: 'B', revision: 1 },
  { seq: 9, kind: 'outcome', key: 'B', revision: 1, status: 'observed' },
];
const afterRelease = [
  ...start,
  { seq: 3, kind: 'reserved', key: 'A', revision: 0 },
  { seq: 4, kind: 'released', key: 'A', revision: 0 },
  { seq: 5, kind: 'cancel', key: 'A', revision: 1 },
  { seq: 6, kind: 'outcome', key: 'A', revision: 1, status: 'observed' },
  { seq: 7, kind: 'denied', key: 'B', revision: 1, status: 'blocked', reason: 'budget' },
];

const empty = { received: [], arrivals: [] };
const receivedA = { received: ['A'], arrivals: [{ key: 'A', status: 'inserted' }] };
const receivedB = { received: ['B'], arrivals: [{ key: 'B', status: 'inserted' }] };
const expected = [
  { barrier: 'before_admit', phase20: [beforeAdmit, receivedB], phase21: [beforeAdmit, receivedB] },
  { barrier: 'after_admit', phase20: [atomic, empty], phase21: [recovery, receivedB] },
  { barrier: 'after_release', phase20: [afterRelease, receivedA], phase21: [afterRelease, receivedA] },
];

for (const [row, fixture] of expected.entries()) {
  const entry = records?.cases?.[row];
  test(`row ${row} · ${fixture.barrier} case metadata`, () => {
    assert.ok(entry, `Missing case at index ${row}`);
    assert.deepStrictEqual(Object.keys(entry).sort(), ['case', 'phase20', 'phase21', 'row']);
    assert.deepStrictEqual(entry.case, {
      barrier: fixture.barrier, new_worker: false, order: 'AB',
      slots: 1, withdrawn: 'A', workflow: 'reports',
    });
  });

  for (const [lane, policy] of Object.entries({ phase20: 'atomic', phase21: 'capacity-v1' })) {
    const [events, final] = fixture[lane];
    const label = `row ${row} · ${lane} (${policy})`;
    test(`${label} · policy and ordered event fields`, () => {
      const actual = entry?.[lane];
      assert.ok(actual, `Missing ${label}`);
      assert.equal(actual.policy, policy);
      assert.ok(Array.isArray(actual.events), 'Expected an ordered events array');
      assert.equal(actual.events.length, events.length, 'Unexpected event count');
      for (const [index, event] of events.entries()) {
        assert.deepStrictEqual(actual.events[index], event, `Mismatch at local event ${event.seq}`);
      }
    });
    test(`${label} · final received and arrivals arrays`, () => {
      assert.ok(entry?.[lane], `Missing ${label}`);
      const { events, policy, ...arrays } = entry[lane];
      assert.deepStrictEqual(arrays, final);
    });
  }
}
