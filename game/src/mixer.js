export const channels = Object.freeze({ voice: 'Voice', music: 'Music', effects: 'Effects', ambience: 'Ambience' });

// The settings are rebuilt each time. Read the session mix without changing
// the master sound switch or starting any players while the game is paused.
export function createMixer(parent, audio, changed) {
  const levels = audio.levels();
  const mixer = document.createElement('details');
  mixer.className = 'audio-mixer';
  mixer.open = true;
  const summary = document.createElement('summary');
  summary.textContent = 'Levels';
  mixer.append(summary);

  const reset = document.createElement('button');
  reset.type = 'button';
  reset.textContent = 'Reset';
  reset.setAttribute('aria-label', 'Reset audio levels');

  for (const [key, name] of Object.entries(channels)) {
    const label = document.createElement('label');
    const slider = document.createElement('input');
    slider.type = 'range';
    slider.name = key;
    slider.min = '0';
    slider.max = '100';
    slider.step = '1';
    slider.value = String(Math.round((levels[key] ?? 1) * 100));
    const reading = document.createElement('span');
    reading.setAttribute('aria-hidden', 'true');

    function display() {
      const percent = slider.value + '%';
      slider.setAttribute('aria-valuetext', percent);
      slider.style.setProperty('--level', percent);
      reading.textContent = percent;
    }
    function apply() {
      audio.setLevel(key, slider.valueAsNumber / 100);
      display();
    }
    display();
    slider.addEventListener('input', apply);
    // A drag ends in one change event, so storage is written once per move.
    slider.addEventListener('change', () => changed?.(audio.levels()));
    reset.addEventListener('click', () => {
      slider.value = slider.max;
      apply();
    });
    label.append(name, slider, reading);
    mixer.append(label);
  }
  reset.addEventListener('click', () => changed?.(audio.levels()));
  mixer.append(reset);
  parent.append(mixer);
}
