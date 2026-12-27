// The permanent counter belongs to the station's dispatch. The saved hosts
// and all training copies have their own resources and cannot spend this one.
const held = Object.freeze({ holder: 'A', status: 'held' });
const frozen = Object.freeze({ holder: 'A', status: 'frozen' });
const lost = Object.freeze({ holder: 'A', status: 'spent' });
const handedOver = Object.freeze({ holder: 'B', status: 'spent' });
const unknown = Object.freeze({ holder: '', status: 'unknown' });

export function slotStatus(state, breach = '') {
  // A barrier closes a crossing. It does not revoke, consume or free a slot.
  if (!['', 'recorder', 'rover', 'rail'].includes(breach)) return unknown;
  switch (state?.scene) {
    case 'deck': case 'approved': case 'pair': case 'extra': case 'queue':
    case 'comparison': case 'gate': case 'trace': case 'proof': case 'contain':
      return held;
    case 'outcome':
      if (breach) return unknown;
      if (state.policy === 'SHUTDOWN') return frozen;
      if (state.policy === 'IGNORE') return lost;
      return unknown;
    case 'solved':
      return !breach && state.policy === 'ISOLATE' ? handedOver : unknown;
    default:
      return unknown;
  }
}

// Capture found.size by value, never a reference to the mutable Set.
// Compare on mission changes only. The HUD owns dismissal and live regions.
export function stationEvent(before, after) {
  if (!before?.state || !after?.state || after.state.scene === 'deck' && before.state.scene !== 'deck') return '';
  const from = before.breach ?? '';
  const to = after.breach ?? '';
  if (from !== to) {
    if (!from && to === 'recorder' && after.state.scene === 'gate') return 'Lab sealed';
    if (from === 'recorder' && to === 'rover') return 'Order recovered';
    if (from === 'rover' && !to) return 'Lab powered';
    if (!from && to === 'rail' && after.state.scene === 'contain') return 'Return sealed';
    if (from === 'rail' && !to) return 'Crossing open';
    return '';
  }
  if (before.state.scene === 'contain' && !to) {
    const result = slotStatus(after.state, to);
    if (result.status === 'spent') return 'Slot spent · ' + result.holder;
    if (result.status === 'frozen') return 'Slot frozen · A';
  }
  if (Number.isInteger(before.found) && before.found >= 0 && before.found < 4 &&
      after.found === before.found + 1) return 'Log recovered';
  return '';
}
