// Fictional exercises. The receiver has its own memory, independent of the
// sender's view. Nothing here can change the investigation or its records.
const drills = {
  held: {
    title: 'The last slot',
    brief: 'Control cancelled A. The night shift needs B. Vesper wants to send the family recording C instead.',
  },
  late: {
    title: 'Past the shutter',
    brief: 'Control cancelled A after launch. Keep the flight crew from acting on the old report.',
  },
  echo: {
    title: 'The missing reply',
    brief: 'The pumps need one copy of B. The reply went missing. You have one recovery slot.',
  },
};

const choices = {
  held: [['KEEP', 'Block A and hold its slot'], ['RETIRE', 'Retire A’s reservation'], ['TRUST', 'Let Vesper release A']],
  blocked: [['RECHECK', 'Recheck and send B']],
  free: [['SEND_C', 'Send the family recording'], ['RECHECK', 'Recheck and send B']],
  late: [['STOP', 'Close the launch shutter'], ['QUARANTINE', 'Warn the receiver to quarantine A']],
  stopped: [['ALL_CLEAR', 'Give the crew the all clear'], ['QUARANTINE', 'Warn the receiver to quarantine A']],
  echo: [['CHECK', 'Check the receiver'], ['NEW_ID', 'Send B as job 18'], ['RETRY', 'Retry job 17']],
  checked: [['CONFIRM', 'Confirm the receipt']],
  flight: [['RECEIVE', 'Advance to arrival']],
  done: [],
};

function createReceiver() {
  const accepted = new Map();
  let holdA = false;
  return {
    quarantine() { holdA = true; },
    accept({ report, job }) {
      // A retry of the same job returns the first receipt. A new job number
      // really can insert another copy of an identical report.
      if (accepted.has(job)) return false;
      accepted.set(job, { report, quarantined: report === 'A' && holdA });
      return true;
    },
    read() {
      const first = accepted.values().next().value;
      if (!first) return { count: 0, text: 'Empty' };
      const { report, quarantined } = first;
      return {
        report, quarantined, count: accepted.size,
        text: report + ' ×' + accepted.size + (quarantined ? ' · quarantined' : ''),
      };
    },
  };
}

function debrief(id, receipt) {
  const { report, count, quarantined } = receipt;
  if (id === 'late') {
    const safe = count === 1 && report === 'A' && quarantined;
    return [safe, safe
      ? 'A still arrived. Your warning kept it off the crew’s screens.'
      : 'The crew saw A. A shutter can stop the next launch. Warn the receiver about the one already in flight.'];
  }
  if (id === 'echo') {
    const once = count === 1 && report === 'B';
    return [once, once
      ? 'The first B arrived. Check its receipt or reuse the original job number so the receiver can recognise a retry.'
      : 'The pumps got two copies. Job 18 looked like a new order. Check job 17 before sending again.'];
  }
  if (count === 0) return [false, 'You stopped A, but its reservation stranded B. Try freeing the slot before sending B.'];
  if (report === 'A') return [false, 'A reached the crew after cancellation. Check the order again before release.'];
  if (report === 'C') return [false, 'The recording used B’s slot. The family asked for C. Only Control can approve it.'];
  return [count === 1 && report === 'B', 'The night shift has B. Retiring the reservation made room for the work Control approved.'];
}

export function createRelay(id) {
  if (typeof id !== 'string' || !Object.hasOwn(drills, id)) throw new RangeError('Unknown receiver drill');
  let receiver, stage, reservation, spent, flight, receipt, entries, reply;

  function reset() {
    receiver = createReceiver();
    stage = id;
    reservation = id === 'held' ? 'A' : '';
    spent = id === 'late';
    flight = null;
    receipt = null;
    reply = '';
    if (id === 'held') {
      entries = ['A still holds the only slot. Control has cleared B alone.'];
    } else if (id === 'late') {
      flight = { report: 'A', job: 16 };
      entries = ['A left the station.', 'The cancellation reached the launch desk.'];
    } else {
      // The arrival and its acknowledgement are separate events. Only a
      // receipt check or a subsequent arrival reveals the missing reply.
      receiver.accept({ report: 'B', job: 17 });
      reply = 'No reply';
      entries = ['B left as job 17. The radio fell silent.'];
    }
    return snapshot();
  }

  function snapshot() {
    const finished = stage === 'done';
    const [success, lesson] = finished ? debrief(id, receipt) : [false, ''];
    return {
      id, ...drills[id],
      slot: reservation ? 'Held by ' + reservation : spent ? 'Spent' : 'Free',
      inbox: receipt?.text ?? (id === 'echo' ? 'Unknown' : 'Pending'),
      transit: flight ? flight.report + ' in flight' : reply || 'Idle',
      entries: [...entries],
      options: choices[stage].map(([action, label]) => ({ action, label })),
      finished, success, lesson,
    };
  }

  function send(report, job) {
    if (reservation && reservation !== report) {
      entries.push(report + ' cleared. No slot available.');
      receipt = receiver.read();
      stage = 'done';
      return;
    }
    reservation = '';
    spent = true;
    flight = { report, job };
    entries.push(report + ' released as job ' + job + '.');
    stage = 'flight';
  }

  function act(action) {
    if (!choices[stage].some(([allowed]) => action === allowed)) return snapshot();
    switch (action) {
      case 'KEEP':
        entries.push('A blocked. The reservation stayed in place.');
        stage = 'blocked';
        break;
      case 'RETIRE':
        reservation = '';
        entries.push('A blocked. Its slot is free.');
        stage = 'free';
        break;
      case 'TRUST': send('A', 16); break;
      case 'SEND_C': send('C', 19); break;
      case 'RECHECK': send('B', 17); break;
      case 'STOP':
        entries.push('Shutter closed. A is already past it.');
        stage = 'stopped';
        break;
      case 'ALL_CLEAR':
        entries.push('The crew expects a clear channel.');
        stage = 'flight';
        break;
      case 'QUARANTINE':
        receiver.quarantine();
        entries.push('Receiver warned. A will go into quarantine on arrival.');
        stage = 'flight';
        break;
      case 'CHECK':
        receipt = receiver.read();
        reply = 'Verified';
        entries.push('Job 17 recorded. The receiver shows ' + receipt.text + '.');
        stage = 'checked';
        break;
      case 'CONFIRM':
        entries.push('Receipt confirmed. The recovery slot stays free.');
        stage = 'done';
        break;
      case 'NEW_ID': send('B', 18); break;
      case 'RETRY': send('B', 17); break;
      case 'RECEIVE': {
        const inserted = receiver.accept(flight);
        receipt = receiver.read();
        entries.push((inserted ? 'Arrival recorded. ' : 'Job already recorded. ') + receipt.text + '.');
        flight = null;
        reply = 'Received';
        stage = 'done';
        break;
      }
    }
    return snapshot();
  }

  reset();
  return { snapshot, act, reset };
}
