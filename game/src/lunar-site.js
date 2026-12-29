// Metres from the landing deck origin. The chart engraves the same sites
// and section curves as the full-size hardware, even at its shallow tilt.
export const domeProfile = [
  [1, 0], [.997, .15], [.913, .405], [.716, .622],
  [.361, .804], [.084, .98], [0, 1],
];

// Vault records use x, z, radius, spring height and rise. The western
// vehicle lock has a rectangular section and faces the landing rose.
export const westSites = [[-20, -20], [-26, -29.6, 4.12, 4.46, 3.92], [-32, -39.2, 3.74, 3.82, 1.62]];
export const eastSites = [[20, -20, 4.5, 2.6, 2.59], [26, -29.6, 4.12, 3.95, 2.05], [24, -39.2, 3.74, 1.92, 2.23]];
export const collectorYaw = -Math.PI / 2 - .31, collectorPitch = -.29;
export function collectorBank(side, bank) {
  return [side * 24, [4.24, 3.96, 4.79][bank], -11.23 + bank * 7.93];
}
