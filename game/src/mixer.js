import { tr } from './locale.js';

export const channels = Object.freeze({ voice: 'Voice', music: 'Music', effects: 'Effects', ambience: 'Ambience' });

// The settings are rebuilt each time. Read the session mix without changing
// the master sound switch or starting any players while the game is paused.
export function createMixer(parent, audio, changed) {
  const levels = audio.levels();
  const mixer = document.createElement('details');
  mixer.className = 'audio-mixer';
  mixer.open = true;
  const summary = document.createElement('summary');
  summary.textContent = tr('Levels');
  mixer.append(summary);

  const reset = document.createElement('button');
  reset.type = 'button';
  reset.textContent = tr('Reset');
  reset.setAttribute('aria-label', tr('Reset audio levels'));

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

    let displayed, pending = false;
    function display() {
      displayed = slider.value;
      const percent = displayed + '%';
      slider.setAttribute('aria-valuetext', percent);
      slider.style.setProperty('--level', percent);
      reading.textContent = percent;
    }
    function apply() {
      audio.setLevel(key, slider.valueAsNumber / 100);
      display();
      pending = true;
    }
    // A scroll or focus change can interrupt a drag before its change event.
    // Commit the visible value once, even if change arrives on its own or late.
    function finish() {
      if (slider.value !== displayed) apply();
      if (!pending) return;
      pending = false;
      changed?.(audio.levels());
    }
    display();
    slider.addEventListener('input', apply);
    for (const event of ['change', 'pointercancel', 'blur']) slider.addEventListener(event, finish);
    reset.addEventListener('click', () => {
      slider.value = slider.max;
      apply();
      pending = false;
    });
    label.append(tr(name), slider, reading);
    mixer.append(label);
  }
  reset.addEventListener('click', () => changed?.(audio.levels()));
  mixer.append(reset);
  parent.append(mixer);
}
