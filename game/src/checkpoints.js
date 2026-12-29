// The local selector accepts a name from this list. No game state, commands or
// coordinates come from the URL. The caller verifies the archive before entry.
function group(group, rows, defaults) {
  return rows.map(([id, name, hint, spot = null, options]) => Object.freeze({
    id, group, name, hint, spot, open: !!spot, moon: false, action: null, ...defaults, ...options,
  }));
}

export const checkpoints = Object.freeze([
  ...group('Intro', [
    ['title', 'Title screen', 'Choose a language and start a fresh shift.'],
    ['film', 'Opening film', 'Hear Control’s call for help before you take the controls.'],
    ['station-flight', 'Station approach', 'Take the pilot’s seat and dock at the observatory.'],
    ['briefing', 'Star briefing', 'Read the three messages waiting for you at the dock.'],
  ]),
  ...group('Observatory', [
    ['station', 'On the deck', 'Look around the observatory with Vega at your side.'],
    ['main', 'Main console', 'Check which reports Control cleared for dispatch.', 'main'],
    ['pair', 'The extra report', 'Both inboxes received A and B. Try sending C.', 'main'],
    ['queue', 'Timing trial', 'Choose whether to cancel A before or after release.', 'main'],
  ]),
  ...group('Lockdowns', [
    ['recorder', 'Flight recorder', 'Find the order that matches Control’s seal.', 'recorder'],
    ['rover', 'Rover circuit', 'Power the lab without giving Vesper a live connection.', 'rover'],
    ['gate', 'Gate prediction', 'Which wing will make room for B after the cancellation?', 'gate'],
    ['trace', 'Gate records', 'Step through both records and watch who holds the slot.', 'gate'],
    ['proof', 'Receiver archive', 'Match the two receipts to the decisions at the Gate.', 'archive'],
    ['rail', 'Window intercom', 'Hear Vesper’s offer at the sealed crossing.', 'rail'],
    ['dispatch', 'Final dispatch', 'Back at Main, choose an order for the next shift.', 'main'],
  ]),
  ...group('Outcomes', [
    ['ignore', 'Station lost', 'See what Vesper does with the engineer’s credential.', 'main', { action: 'IGNORE' }],
    ['halt', 'Dispatch halted', 'Stop every delivery and see what the crew loses.', 'main', { action: 'SHUTDOWN' }],
    ['solved', 'Handover complete', 'Check the receipt for B before you leave the station.', 'main', { action: 'ISOLATE' }],
  ]),
  ...group('Departure', [
    ['drills', 'Receiver drills', 'Try all three exercises on the training channel.', 'archive', { open: false }],
    ['logs', 'Engineer’s journal', 'Read all four flight logs and the station epilogue.', 'main', { open: false }],
    ['plane', 'Aircraft', 'Visit the hangar and get ready to fly to the Moon.', 'plane'],
    ['moon-flight', 'Lunar approach', 'Take the controls for the crossing to Vesper’s base.', 'plane'],
  ]),
  ...group('Moon', [
    ['moon', 'Landing pad', 'Step out onto the lunar deck and find the relay.'],
    ['relay', 'Uplink relay', 'Cut Vesper’s link while the air pumps keep running.', 'relay'],
    ['witness', 'Witness recorders', 'Find two independent readings from the same cycle.', 'witness'],
    ['core', 'Vesper core', 'Talk to Vesper and preserve the crew’s recordings.', 'core'],
    ['battery', 'Battery latch', 'The latch is open. Hear what Vesper has left to say.', 'core'],
    ['ending', 'The last message', 'Open the final recording from cold storage.', 'core', { open: false }],
  ], { moon: true }),
]);

// The task controller replays these through stepLunarTask when it resets.
const witness = ['L_LOCAL', 'L_UPLINK', 'L_RELAY'];
const core = [...witness, 'L_AMBER', 'L_TEAL', 'L_RELEASE'];
const battery = [...core, 'L_SEAL', 'L_VAULT', 'L_TRIP'];
const lunarActions = { witness, core, battery, ending: [...battery, 'L_STOP'] };

export function prepareCheckpoint(id, { model, shift, circuit }) {
  const point = checkpoints.find(entry => entry.id === id);
  if (!point) throw new RangeError('Unknown checkpoint');

  shift.reset();
  circuit.reset();
  const { spot, open, moon, action } = point;
  const result = {
    state: model.initial(), breach: '', crossed: false, spot, open, moon, action,
    logs: id === 'logs' ? ['rail', 'orrery', 'plane', 'fuel'] : moon ? ['plane'] : [],
    lunarActions: [...(lunarActions[id] ?? [])],
  };
  function play(...actions) {
    for (const command of actions) {
      const before = result.state;
      const after = model.step(before, command);
      if (after === before) throw new Error('Invalid checkpoint transition');
      shift.transition(before, command, after);
      result.state = after;
    }
  }

  if ((!spot && !moon) || id === 'main') return result;
  play('USE', 'PAIR');
  if (id === 'pair') return result;
  play('EXTRA', 'QUEUE');
  if (id === 'queue') return result;
  play('WITHDRAW', 'ARCHIVE');
  result.breach = 'recorder';
  if (id === 'recorder') return result;
  shift.notice('RECOVER');
  result.breach = 'rover';
  if (id === 'rover') return result;

  // Turn the same tiles as a pilot so the board and journal agree on power.
  for (const tile of [2, 4, 8, 8]) circuit.turn(tile);
  const { online, rogue } = circuit.snapshot();
  if (!online || rogue) throw new Error('Checkpoint could not power the lab safely');
  shift.notice('POWER');
  result.breach = '';
  if (id === 'gate') return result;
  play('UNSURE');
  if (id === 'trace') return result;
  play(...Array(model.last(1)).fill('STEP'), 'CHECK');
  if (id === 'proof') return result;
  play('BRIGHT', 'DENIED', 'FILE');
  result.breach = 'rail';
  if (id === 'rail') return result;
  shift.notice('LATCH');
  result.crossed = true;
  result.breach = '';

  // The live dispatcher plays each outcome once, including the station attack.
  if (id !== 'dispatch' && !action) play('ISOLATE');
  return result;
}
