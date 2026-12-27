import { stations } from './stations.js';

// The last Step reveals the evidence. Only CHECK changes the destination.
export function readyToCheck(state, model = globalThis.SimGame) {
  return state.scene === 'trace' && state.row === 1 && state.index === model.last(1);
}

// Pair each active location with a specific operation and a reason to do it.
export function briefing(state, breach, target, found) {
  const stage = (slot, goal, detail) => [slot + '   /   ' + stations[target].name, goal, detail];
  if (breach === 'recorder') return stage('02', 'Recover the signed order', 'Match the flight recorder to Control’s last seal.');
  if (breach === 'rover') return stage('03', 'Power the lab', 'Use the rover battery. Keep Vesper off the circuit.');
  if (breach === 'rail') return stage('06', 'Open the return crossing', 'Answer Vesper at the window intercom.');
  switch (state.scene) {
    case 'gate': return stage('04', 'Predict the delivery', 'Which gate will make room for report B?');
    case 'trace': return readyToCheck(state)
      ? stage('04', 'Check receivers', 'Use the Gate console to open the archive.')
      : stage('04', 'Trace the cancellation', 'Compare both gates in the middle timing trial.');
    case 'proof': return stage('05', 'Verify both inboxes', 'Match the receipts to the two decisions at event five.');
    case 'contain': case 'outcome':
      return stage('07', 'Recover the last slot', 'Stop the cancelled report and keep B moving.');
    case 'solved':
      return target ? stage('Log ' + (found.size + 1).toString().padStart(2, '0'), 'Read the flight logs',
        found.size + ' of 4 recovered. Follow the story of the missing recording.') :
        ['Shift complete', 'All four logs recovered', 'Open the log to revisit the final recording.'];
    case 'deck': return stage('01', 'Inspect the two reports', 'Find out what the courier was allowed to send.');
    case 'approved': case 'pair': case 'extra':
      return stage('01', 'Test the courier’s orders', 'Use the training inboxes at Main.');
    default: return stage('01', 'Check the timing', 'Try cancelling A before and after release.');
  }
}
export function interaction(id, target, breach) {
  if (!id) return '';
  if (id === 'main' && id === target) return 'Use console';
  if (id === 'rail' && breach === 'rail') return 'Answer intercom';
  if (id === 'rover' && breach === id) return 'Wire the rover';
  if (id === 'recorder' && breach === id) return 'Check recorder';
  return stations[id].name;
}
