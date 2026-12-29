import { tr } from './locale.js';

// An authored failure in the rehearsal, entirely separate from the Gate archive.
// A single simulation clock owns the timeline. The renderer samples absolute
// values, so a missed frame or a reopened console cannot fire the beam twice.
const beats = [
  ['seized', 0, 'Vesper has taken station control.'],
  ['approach', 1.2, 'A second horizon is closing over Earth.'],
  ['beam', 3.6, 'The station has fired its laser at Earth.'],
  ['fracture', 4.4, 'The impact is breaking Earth apart.'],
  ['aftermath', 7.6, 'Vesper fired on Earth. Fragments hang between the two worlds.'],
];
const end = beats.at(-1)[1];

function ramp(time, from, to) {
  const t = Math.max(0, Math.min(1, (time - from) / (to - from)));
  return t * t * (3 - 2 * t);
}

function poseAt(run, time, reduced) {
  if (time === null) {
    return Object.freeze({
      phase: 'idle', run, elapsed: 0, progress: 0, authority: 'crew',
      approach: 0, beam: 0, fracture: 0, reduced, caption: '',
    });
  }
  let i = 0;
  while (i + 1 < beats.length && time >= beats[i + 1][1]) i++;
  const [phase, start, caption] = beats[i];
  const progress = i + 1 === beats.length ? 1 : (time - start) / (beats[i + 1][1] - start);
  return Object.freeze({
    phase, run, elapsed: time, progress, authority: 'vesper', reduced, caption: tr(caption),
    approach: ramp(time, 1.2, 4.4),
    beam: ramp(time, 3.6, 3.78) * (1 - ramp(time, 4.16, 4.4)),
    fracture: ramp(time, 4.4, end),
  });
}

export function createIncursion(onPose, onPhase) {
  let pose = poseAt(0, null, false);

  function publish(next) {
    const changed = next.phase !== pose.phase;
    pose = next;
    onPose(next);
    // A pose callback can settle or retry the rehearsal synchronously. Only
    // announce a phase if it still belongs to the current run.
    if (changed && pose.run === next.run && pose.phase === next.phase) onPhase(next);
  }

  function clear() {
    if (pose.phase !== 'idle') publish(poseAt(pose.run, null, false));
  }

  function transition(before, action, after, reduced) {
    if (before === after) return;
    if (action === 'IGNORE' && before.scene === 'contain' &&
        after.scene === 'outcome' && after.policy === 'IGNORE') {
      if (pose.phase === 'idle') publish(poseAt(pose.run + 1, reduced ? end : 0, !!reduced));
    } else if (after.scene !== 'outcome' || after.policy !== 'IGNORE') {
      clear();
    }
  }

  function advance(dt, reduced) {
    if (pose.phase === 'idle' || pose.phase === 'aftermath') return;
    if (reduced) {
      publish(poseAt(pose.run, end, true));
      return;
    }
    if (!Number.isFinite(dt) || dt <= 0) return;
    // Use the same upper bound as the station. A background tab cannot
    // catch up in a single frame and skip a decision or a visible phase.
    const next = Math.min(end, pose.elapsed + Math.min(.08, dt));
    const boundary = beats.find(([, start]) => Math.abs(next - start) < 1e-10);
    publish(poseAt(pose.run, boundary ? boundary[1] : next, false));
  }
  return { transition, advance, clear, snapshot: () => pose };
}
