// A single spring-loaded quarter-turn selector. No samples or network.
import { createHash } from 'node:crypto';
import { writeFile } from 'node:fs/promises';
import { render, wav } from 'plinkfx/core';

const hz = 48000;
const layers = [
  // Light friction as the spring climbs the tooth.
  { wave: 'pink', hp: 700, bp: 2350, bpTo: 1250, lp: 5600, q: .84, a: .003, d: .014, gain: .24 },
  // The ball seats, exciting short inharmonic modes in the cap and panel.
  { wave: 'noise', at: .0077, hp: 490, bp: 3250, bpTo: 1480, lp: 6550, q: 1.04, a: .001, d: .0095, shape: -5, gain: .93 },
  { wave: 'modal', at: .0081, freq: 723, modes: [1, 1.791, 3.31, 4.72, 6.38], a: .0012, d: .031, gain: .15 },
  { wave: 'modal', at: .00865, freq: 278, modes: [1, 2.33, 3.91, 6.77], a: .0015, d: .056, gain: .083 },
  // A much quieter spring rebound and the felt-damped housing.
  { wave: 'pink', at: .02075, bp: 1800, bpTo: 1020, hp: 285, lp: 3940, q: 1.13, a: .0011, d: .013, gain: .23 },
  { wave: 'pink', at: .009, bp: 790, bpTo: 525, hp: 195, lp: 2640, q: .9, a: .0023, d: .061, shape: -4.1, gain: .08 },
];

async function main() {
  const [path, ...extra] = process.argv.slice(2);
  if (extra.length || (path !== undefined && !path.endsWith('.wav'))) {
    throw new Error('Usage: node rover-switch.mjs [new-file.wav]');
  }
  const raw = render({ layers }, { sampleRate: hz, seed: 0 });
  if (raw.length !== 2908 || !raw.every(Number.isFinite)) throw new Error('Unexpected transient');
  const peak = Math.max(...raw.map(Math.abs));
  if (!peak) throw new Error('No contact impulse');
  const bytes = Buffer.from(wav(raw.map(x => x * 10 ** (-18.5 / 20) / peak), hz));
  const hash = createHash('sha256').update(bytes).digest('hex');
  if (hash !== 'fe7c2250b1ae1b6048b6eb8f51680311e5eccc55ea28012fe8887e84937a2e31') {
    throw new Error('The waveform differs from the reference switch');
  }
  if (path) await writeFile(path, bytes, { flag: 'wx' });
  console.log('Verified rover switch, %s frames at %s Hz', raw.length, hz);
}

main().catch(error => {
  console.error('Rover switch rendering failed.', error.message);
  process.exitCode = 1;
});
