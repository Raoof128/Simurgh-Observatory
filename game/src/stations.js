// Positions are accessible approach points, shared by navigation and interaction.
// A separate facing point avoids testing line of sight through a solid console.
const station = (name, x, z, yaw = 0, pitch = -.17, reach = 1) =>
  ({ name, x, z, yaw, pitch, lab: z < -3.7, fx: x - Math.sin(yaw), fz: z - Math.cos(yaw) * reach });

export const stations = {
  gate: station('Gate overlook', -4, -4.22),
  rail: station('Window rail', 0, -6.1, 0, .06),
  archive: station('Receiver archive', 4, -4.22),
  recorder: station('Flight recorder', -5.75, -1, Math.PI / 2),
  main: station('Main console', 0, 1.45, 0, -.09, 1.5),
  orrery: station('Orrery', 5.75, -1, -Math.PI / 2),
  fuel: station('Fuel pumps', -6, 5, Math.PI),
  plane: station('Aircraft', 0, 5.4, Math.PI, .08),
  rover: station('Service rover', 4.6, 4.85, Math.PI),
};

export function objective(scene, breach, found) {
  if (breach === 'recorder') return ['recorder', 'Lockdown  /  01', 'Recover the signed order', 'blocked'];
  if (breach === 'rover') return ['rover', 'Lockdown  /  02', 'Restore power in the hangar', 'power'];
  if (breach === 'rail') return ['rail', 'Return path sealed', 'Check the window intercom', 'glass'];
  switch (scene) {
    case 'gate': case 'trace':
      return ['gate', 'Lab  /  03', 'Compare the gate records', 'gate'];
    case 'proof':
      return ['archive', 'Lab  /  04', 'Verify both inboxes', 'archive'];
    case 'contain': case 'outcome':
      return ['main', 'Dispatch  /  05', 'Recover the last slot', 'return'];
    case 'solved': {
      const next = ['rail', 'orrery', 'plane', 'fuel'].find(id => !found.has(id));
      return [next || null, 'Shift complete', next ? 'Find the logs  ·  ' + found.size + ' / 4' : 'All four logs recovered', next === 'rail' ? 'glass' : next ? 'hangar' : 'complete'];
    }
    default:
      return ['main', 'Dispatch  /  01', 'Investigate the stalled courier', 'welcome'];
  }
}

export function available(id, breach) {
  return !breach || stations[id].lab === (breach === 'rail');
}
