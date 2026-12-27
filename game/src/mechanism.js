// What the instrument may claim, and how it moves between claims.
//
// present() is a pure mapping from the investigation to three hosts: the two
// saved wings and the central spine. A wing in evidence mode reads only its own
// lane from the model, up to that lane's cursor. An unfamiliar record leaves
// the wing idle rather than guessing.
//
//   held       report latched on the rail while its slot is reserved
//   retired    report lifted off the rail, its reservation given back
//   releasing  report sent through the gate, with no receiver record open yet
//   blocked    report the closed gate last refused
//   receipt    '' none kept, 'Pending', 'Empty', or the letters on file
//   counter    slot charge: '' no claim, 'Free', 'A' or 'B'
//   live       false once a record is filed and its rail is parked
//
// The fictional dispatch has one slot and one inbox, so it plays on the spine.
// The wings keep the filed pair, unlit, and can never borrow its result.
const nothing = {
  mode: 'idle', live: true, held: '', retired: '', releasing: '', blocked: '', receipt: '', counter: '',
};
const claim = fields => Object.freeze({ ...nothing, ...fields });
const idle = claim({});
const training = fields => claim({ mode: 'training', ...fields });
const rehearsal = fields => claim({ mode: 'rehearsal', ...fields });
const twice = host => [host, host];

const LATE = 2;
const filed = ['contain', 'outcome', 'solved'];

function evidence(lane, row, live) {
  const { label, slot } = lane;
  const receipt = ['Empty', 'A', 'B'].includes(lane.receipt) ? lane.receipt : 'Pending';
  const show = fields => claim({ mode: 'evidence', live, receipt, counter: slot, ...fields });
  // Only the Middle row gives a reservation back, and only one of its hosts.
  const retired = row === 1 ? 'A' : '';
  switch (label) {
    // Late opens after A has already left the gate. The slot is spent, not held.
    case 'A cancelled': return show(slot !== 'A' ? {} : row === LATE ? { releasing: 'A' } : { held: 'A' });
    case 'A denied · revoked': return show({ blocked: 'A' });
    case 'A blocked': return show({ held: 'A', blocked: 'A' });
    case 'A reservation retired': return show({ retired: 'A' });
    case 'A suppressed': return show({ retired: 'A', blocked: 'A' });
    case 'A observed': return show(receipt === 'A' ? {} : { releasing: 'A' });
    case 'B reserved': return show({ held: 'B', retired });
    case 'B released': return show({ releasing: 'B', retired });
    case 'B observed': return show(receipt === 'B' ? { retired } : { releasing: 'B', retired });
    case 'B denied · budget': return show({ blocked: 'B', held: row === LATE ? '' : 'A' });
    default: return idle;
  }
}

const lessons = {
  approved: twice(training({ receipt: 'Pending' })),
  pair: twice(training({ receipt: 'AB' })),
  // The ordinary copy let C through. No receiver record says where it went.
  extra: [training({ receipt: 'AB', releasing: 'C' }), training({ receipt: 'AB', blocked: 'C' })],
  queue: twice(training({ held: 'A', counter: 'A', receipt: 'Pending' })),
};
const sent = training({ receipt: 'A', counter: 'A' });
// The timing trial does not say what the stopped reservation did to capacity.
const stopped = training({ receipt: 'Empty', blocked: 'A' });

function dispatch(scene, policy) {
  if (scene === 'contain') return rehearsal({ held: 'A', counter: 'A', receipt: 'Pending' });
  if (scene === 'solved') return rehearsal({ retired: 'A', blocked: 'C', counter: 'B', receipt: 'B' });
  if (policy === 'SHUTDOWN') return rehearsal({ held: 'A', blocked: 'ABC', counter: 'A', receipt: 'Empty' });
  if (policy === 'IGNORE') return rehearsal({ blocked: 'B', counter: 'A', receipt: 'A' });
  return idle;
}

export function present(scene, state, lanes) {
  let wings = twice(idle), spine = idle;
  const fictional = filed.includes(scene);
  if (fictional || scene === 'gate' || scene === 'trace' || scene === 'proof') {
    wings = [0, 1].map(i => lanes?.[i] ? evidence(lanes[i], state?.row ?? 1, !fictional) : idle);
    if (fictional) spine = dispatch(scene, state?.policy);
  } else if (Object.hasOwn(lessons, scene)) wings = lessons[scene];
  else if (scene === 'comparison' && state?.choice) {
    wings = [sent, state.choice === 'WITHDRAW' ? stopped : sent];
  }
  return { wings, spine };
}

// One host's moving parts as numbers. Reports travel a single coordinate:
// 0 inside the spine, 1 at the detent, 2 at the receiver's mouth, 3 inside it.
export const REPORTS = 'ABC';
export const CH = { gate: 0, latch: 1, counter: 2, shown: 3, lids: 4, stamps: 7, travel: 9, clear: 12, glow: 15, dash: 16 };
const COUNT = 17;
const WAITING = .42;

export function pose(host, out = new Float32Array(COUNT)) {
  out.fill(0);
  const final = host.receipt && host.receipt !== 'Pending';
  out[CH.gate] = host.blocked ? 0 : host.held ? WAITING : 1;
  out[CH.latch] = host.held ? 1 : 0;
  out[CH.counter] = host.counter === 'A' ? -1 : host.counter === 'B' ? 1 : 0;
  out[CH.shown] = host.counter ? 1 : 0;
  for (let i = 0; i < 3; i++) {
    const key = REPORTS[i];
    // A vacant C well is a recorded fact only in the saved receiver list.
    out[CH.lids + i] = final && (i < 2 || host.mode === 'evidence') ? 1 : 0;
    if (i < 2) out[CH.stamps + i] = final && host.receipt.includes(key) ? 1 : 0;
    const received = i < 2 && final && host.receipt.includes(key);
    out[CH.travel + i] = received ? 3 : host.releasing === key ? 2 : host.held === key || host.retired === key ? 1 : 0;
    out[CH.clear + i] = host.retired === key ? 1 : 0;
  }
  out[CH.glow] = host.live ? 1 : 0;
  out[CH.dash] = host.mode === 'training' || host.mode === 'rehearsal' ? 1 : 0;
  return out;
}

// Every channel finishes inside this many seconds of its transition.
export const SETTLE = 1.1;
const ease = t => t * t * (3 - 2 * t);

export function createMotion() {
  const from = new Float32Array(COUNT), to = new Float32Array(COUNT), values = new Float32Array(COUNT);
  const begin = new Float32Array(COUNT), end = new Float32Array(COUNT);
  let key = null, seen = null, clock = SETTLE;
  let crossing = false;

  // Order the parts so nothing passes through something shut: the gate opens
  // before a report crosses it and closes behind one that returns, a lid lifts
  // before its plate drops, and the latch falls once its report is in place.
  function schedule() {
    crossing = false;
    let arriving = false;
    for (let i = 0; i < 3; i++) {
      const a = from[CH.travel + i], b = to[CH.travel + i];
      // A change of target can leave a report partway through either gate.
      if (Math.min(a, b) < 1.9 && Math.max(a, b) > 1.1) crossing = true;
      if (Math.abs(a - b) > .01) arriving = true;
    }
    const plan = (channel, a, b) => { begin[channel] = a; end[channel] = b; };
    for (let i = 0; i < COUNT; i++) plan(i, .1, .6);
    if (crossing) plan(CH.gate, .84, 1);
    else plan(CH.gate, 0, to[CH.gate] > from[CH.gate] ? .34 : .46);
    if (to[CH.latch] > from[CH.latch]) plan(CH.latch, arriving ? .62 : .1, arriving ? 1 : .5);
    else plan(CH.latch, 0, .3);
    for (let i = 0; i < 3; i++) {
      const lifts = to[CH.lids + i] > from[CH.lids + i];
      plan(CH.lids + i, lifts ? .04 : .5, lifts ? .46 : .94);
      const inside = Math.min(from[CH.travel + i], to[CH.travel + i]) >= 1.9;
      plan(CH.travel + i, inside ? 0 : .2, inside ? .42 : .92);
      plan(CH.clear + i, .12, .84);
      if (i < 2) {
        const drops = to[CH.stamps + i] > from[CH.stamps + i];
        plan(CH.stamps + i, drops ? .46 : 0, drops ? 1 : .46);
      }
    }
  }

  function aim(host, still = false) {
    // Hosts are frozen, so the same object needs no comparison or garbage.
    if (host === seen && !(still && clock < SETTLE)) return false;
    seen = host;
    let next = '';
    for (const field in nothing) next += host[field] + '|';
    if (next === key && !(still && clock < SETTLE)) return false;
    const first = key === null;
    if (next !== key) {
      from.set(values);
      pose(host, to);
      key = next;
      clock = 0;
      schedule();
    }
    if (first || still) {
      values.set(to);
      clock = SETTLE;
    }
    return true;
  }
  // Returns true when a value changed, so resting parts cost no upload.
  function advance(dt) {
    if (clock >= SETTLE) return false;
    clock = Math.min(SETTLE, clock + Math.max(0, dt));
    const t = clock / SETTLE;
    for (let i = 0; i < COUNT; i++) {
      const p = clock >= SETTLE ? 1 : Math.min(1, Math.max(0, (t - begin[i]) / (end[i] - begin[i])));
      // Both endpoints may be shut. Open before travel and only then ease back
      // from fully open to the gate position required by the selected record.
      const start = crossing && i === CH.gate ? from[i] + (1 - from[i]) * ease(Math.min(t / .2, 1)) : from[i];
      values[i] = p === 1 ? to[i] : start + (to[i] - start) * ease(p);
    }
    return true;
  }
  return { aim, advance, values, settled: () => clock >= SETTLE };
}
