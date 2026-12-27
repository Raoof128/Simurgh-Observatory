// The orbit keeps time with the shift. One small state drives every light that
// tells the story, so the sky, deck and instrument can never disagree.
//
//   dawn     0 in Earth's shadow, .5 with the Sun on the limb, 1 in full sunrise
//   alert    0 at rest, 1 while Vesper holds the lab doors
//   homing   seconds since B came home, held at HOMECOMING once the scene settles
//
// Mood is presentation only. It never reads or changes a saved record.
export const HOMECOMING = 16;

const dawns = {
  deck: .5, approved: .5, pair: .5, extra: .5, queue: .46, comparison: .42,
  gate: .3, trace: .3, proof: .36, contain: .44, outcome: .3, solved: 1,
};

export function moodFor(scene, locked = false) {
  if (locked) return { dawn: 0, alert: 1 };
  return { dawn: dawns[scene] ?? .5, alert: scene === 'outcome' ? .3 : 0 };
}

export function createMood() {
  const mood = { dawn: .5, alert: 0, homing: 0 };
  let fresh = true;
  const ease = (from, to, rate, dt) =>
    Math.abs(to - from) < .0005 ? to : from + (to - from) * (1 - Math.exp(-rate * dt));

  function update(dt, scene, locked, still = false) {
    const goal = moodFor(scene, locked);
    const step = Number.isFinite(dt) ? Math.max(0, dt) : 0;
    if (fresh || still) {
      mood.dawn = goal.dawn;
      mood.alert = goal.alert;
    } else {
      mood.dawn = ease(mood.dawn, goal.dawn, scene === 'solved' ? .34 : .8, step);
      mood.alert = ease(mood.alert, goal.alert, 3.2, step);
    }
    if (scene !== 'solved') mood.homing = 0;
    else mood.homing = still ? HOMECOMING : Math.min(HOMECOMING, mood.homing + step);
    fresh = false;
    return mood;
  }
  function settled(scene, locked) {
    const goal = moodFor(scene, locked);
    return mood.dawn === goal.dawn && mood.alert === goal.alert &&
      (scene !== 'solved' || mood.homing === HOMECOMING);
  }
  return { update, settled, snap() { fresh = true; } };
}
