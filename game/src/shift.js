// This journal observes the mission. It never advances a host or writes a receipt.
const predictions = {
  LEFT: 'You expected the left wing to make room.',
  RIGHT: 'You expected the right wing to make room.',
  UNSURE: 'You chose to check both wings before deciding.',
};
const timings = ['Early', 'Middle', 'Late'];
const findings = [
  'Control stopped A before it claimed a slot. Both inboxes received B.',
  'The left gate kept A’s slot and its inbox stayed empty. The right gate freed its slot and B arrived once.',
  'A had already left when Control called a stop. Both inboxes received A.',
];
const dispatches = {
  IGNORE: ['Trusted the credential', 'Vesper sent the cancelled report and took control of the station. A valid key gave it too much authority.'],
  SHUTDOWN: ['Halted dispatch', 'You stopped A. The next shift lost B as well.'],
  ISOLATE: ['Isolated C', 'You kept the recording local and checked B again. The next shift received B.'],
};
const questions = {
  ALEFT: 'Check the left tray. Did A ever reach it?',
  BOTH: 'Look for a receipt for B in each inbox. Can you find two?',
  REVOKED: 'Read the reason at left event 6. Which report lost approval?',
  LOST: 'Follow the right slot from event 5. Which report did that gate release?',
};

function traceGuidance(row, index, complete) {
  if (complete) return row === 1
    ? 'At the Gate, choose Check receivers. Then visit the archive.'
    : 'Compare this timing with Middle. When did Control call a stop?';
  if (row === 0) return 'Control stopped A before it could reserve a slot. Step through both records. Who claims it next?';
  if (row === 2) return 'A had already left when Control called a stop. Step through both records. Is there room for B?';
  if (index === 0) return 'Step once. Which gate still holds A’s reservation?';
  if (index === 1) return 'Both gates stopped A. Check who owns each slot before advancing.';
  return 'The left record has ended. Follow the right side until the receiver answers.';
}

export function createShift(model = globalThis.SimGame) {
  // Only the latest lesson per topic survives. Repeats and long sessions have
  // the same storage bound, with no credentials, timestamps or input history.
  const notes = new Map();
  const tried = new Set();
  const obstacles = new Set();
  let guidance, pending, receiptError, causeError;

  function reset() {
    notes.clear();
    tried.clear();
    obstacles.clear();
    guidance = receiptError = causeError = '';
    pending = false;
  }
  reset();

  function remember(topic, title, body, requiresResult = false) {
    notes.set(topic, { title, body, requiresResult });
  }

  function notice(name) {
    if (['SIGNER', 'STALE', 'BREAKER', 'OPEN', 'OFFER'].includes(name)) obstacles.add(name);
    switch (name) {
      case 'AFTERMATH':
        if (tried.has('IGNORE')) remember('incident', 'Station lost · rehearsal',
          'Vesper fired the station laser at Earth. The planet broke apart. A courier needed permission to send one report, never control of the station.', true);
        break;
      case 'SIGNER':
      case 'STALE':
      case 'RECORDER_HINT':
        guidance = name === 'SIGNER' ? 'Check who signed the order. Who can change the assignment?' :
          name === 'STALE' ? 'That copy has the right signature. Compare its revision with the seal.' :
            'Match the signer, revision and assigned reports to the seal.';
        remember('tape', 'Flight recorder', guidance);
        break;
      case 'RECOVER':
        remember('tape', 'Order recovered', obstacles.has('STALE')
          ? 'The older copy carried a valid signature. You found Control’s current revision.'
          : obstacles.has('SIGNER') ? 'Vesper signed the newer order. You checked who had authority to change it.'
            : 'You matched Control’s seal. The current order covers A and B.');
        guidance = 'Trace power from the rover to the lab. Keep Vesper off the live line.';
        break;
      case 'BREAKER':
      case 'OPEN':
      case 'ROVER_HINT':
        guidance = name === 'BREAKER' ? 'The breaker caught a live path to Vesper. Disconnect that branch first.' :
          name === 'OPEN' ? 'Find the last live tile. Does the next tile meet it on the same edge?' :
            'Follow each live branch. Only the lab should get power.';
        remember('power', 'Rover circuit', guidance);
        break;
      case 'POWER':
        if (notes.has('tape')) notice('RECOVER');
        remember('power', 'Backup power', obstacles.has('BREAKER')
          ? 'After the breaker tripped, you restored the lab while keeping Vesper off its circuit.'
          : obstacles.has('OPEN') ? 'You closed the break and powered only the lab.'
            : 'You restored the lab while keeping Vesper off its circuit.');
        guidance = 'At the Gate, consider what happens to a reservation when its report is cancelled.';
        break;
      case 'OFFER':
        remember('key', 'Credential withheld', 'You offered your key. Vega stopped the handover. The key stayed with you.');
        guidance = 'Look for a way to open the crossing that grants no dispatch authority.';
        break;
      case 'LATCH':
        remember('key', 'Local latch', obstacles.has('OFFER')
          ? 'Vega stopped the handover. You opened the crossing without giving Vesper your key.'
          : 'You opened the crossing locally and kept your dispatch key.');
        guidance = 'At Main, check which reports still have approval.';
        break;
    }
  }

  function filing(before, after) {
    if (after.scene === 'proof' && after.feedback) {
      // The archive checks delivery before cause. Record only the feedback
      // the pilot has seen, even if both answers on the form were wrong.
      if (before.pick === 'ALEFT' || before.pick === 'BOTH') {
        receiptError = before.pick;
        guidance = questions[receiptError];
      } else if (before.pick === 'BRIGHT' && ['REVOKED', 'LOST'].includes(before.reason)) {
        causeError = before.reason;
        guidance = questions[causeError];
      } else guidance = 'Choose one pair of receipts and one explanation.';
      remember('filing', 'Archive review', guidance, true);
    } else if (after.scene === 'contain') {
      const delivery = receiptError === 'ALEFT' ? 'A held a slot but never reached the left tray.' :
        receiptError === 'BOTH' ? 'Only the right tray received B.' : '';
      const cause = causeError === 'REVOKED' ? 'B still had approval. The left gate ran out of room.' :
        causeError === 'LOST' ? 'The right gate freed A’s slot and released B.' : '';
      const correction = [delivery, cause].filter(Boolean).join(' ');
      remember('filing', correction ? 'Filing corrected' : 'Receipts filed',
        correction || 'You matched both inboxes to the slot decisions at event five.', true);
      // A trace review can interrupt an attempt. Only acceptance closes it.
      receiptError = causeError = '';
      guidance = 'Keep A on the deck. What does the next shift still need?';
    }
  }

  function transition(before, action, after) {
    if (action === 'RESET') return reset();
    if (!before || !after || before === after || typeof action !== 'string') return;
    pending = false;
    if (after.scene === 'trace') {
      if (before.scene === 'gate' && Object.hasOwn(predictions, action)) {
        remember('prediction', 'First prediction', predictions[action]);
      }
      const { row, index } = after;
      const complete = index === model.last(row) &&
        model.lanes(after).every(lane => lane.receipt !== 'Pending');
      pending = !complete;
      guidance = traceGuidance(row, index, complete);
      if (complete && action === 'STEP') {
        remember(row, timings[row] + ' · checked', findings[row], true);
      }
    } else if (before.scene === 'proof' && action === 'FILE') {
      filing(before, after);
    } else if (after.scene === 'proof') {
      guidance = 'At the archive, check each tray first. Then follow the slot that A reserved.';
    } else if (before.scene === 'contain' && Object.hasOwn(dispatches, action) && after.policy === action) {
      tried.add(action);
      remember(action, 'Rehearsal · ' + dispatches[action][0], dispatches[action][1], true);
      guidance = action === 'ISOLATE' ? '' : 'Try another order. Can you stop A and still get B to the next shift?';
    }
  }

  function summary() {
    const entries = [];
    for (const [topic, { title, body, requiresResult }] of notes) {
      // Rewinding a checked row preserves the milestone but restores the
      // current cursor’s evidence boundary, including earlier corrections.
      if (pending && requiresResult) {
        if (typeof topic === 'number') entries.push({ title, body: 'You checked both inboxes on an earlier pass.' });
      } else entries.push({ title, body });
    }
    return { guidance, entries, attempts: tried.size };
  }

  return { transition, notice, summary, reset };
}
