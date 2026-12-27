const channels = { voice: 'Voice', music: 'Music', effects: 'Effects', ambience: 'Ambience' };

// The pause panel is rebuilt each time. Read the session mix without changing
// the master sound switch or starting any players while the game is paused.
export function createMixer(parent, audio) {
  const levels = audio.levels();
  const mixer = document.createElement('details');
  mixer.className = 'audio-mixer';
  const summary = document.createElement('summary');
  summary.textContent = 'Audio mixer';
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
    reset.addEventListener('click', () => {
      slider.value = slider.max;
      apply();
    });
    label.append(name, slider, reading);
    mixer.append(label);
  }
  mixer.append(reset);
  parent.append(mixer);
}
