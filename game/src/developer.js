// Bundled only in dev.html. Never interpret arbitrary state or script from the URL.
import { checkpoints } from './checkpoints.js';
export { prepareCheckpoint } from './checkpoints.js';

function element(parent, tag, name, text) {
  const item = document.createElement(tag);
  if (name) item.className = 'dev-' + name;
  if (text) item.textContent = text;
  parent.append(item);
  return item;
}

function check(parent, name, text) {
  const label = element(parent, 'label', 'option');
  const box = element(label, 'input');
  box.type = 'checkbox';
  box.id = 'dev-' + name;
  label.append(text);
  return box;
}

export function previewFor(point) {
  const views = {
    title: 'station', film: 'station-flight', briefing: 'rail', 'moon-flight': 'moon-flight',
    logs: 'rail', ignore: 'rail', drills: 'proof', proof: 'proof',
  };
  return views[point.id] || point.spot || point.id;
}

const digits = number => String(number).padStart(2, '0');

function describe(info) {
  if (!['play', 'paused'].includes(info.mode)) {
    return info.mode === 'replay' ? 'Flight · ' + info.phase : info.mode;
  }
  return [info.area, info.phase, info.near && 'Near ' + info.near, info.logs + '/4 logs'].filter(Boolean).join(' · ');
}

export function createDeveloper({ start, suspend, resume, inspect }) {
  const params = new URLSearchParams(location.search);
  const initial = checkpoints.find(item => item.id === params.get('level'));
  let choice = initial || checkpoints.find(item => item.id === 'station');
  let session, busy = false, sampled = 0, frames = 0;
  const menu = element(document.body, 'dialog');
  menu.id = 'developer';
  menu.dir = 'ltr';
  menu.lang = 'en';
  menu.setAttribute('aria-labelledby', 'dev-title');
  const bar = element(menu, 'div', 'bar');
  const heading = element(bar, 'h2', '', 'Developer mode');
  heading.id = 'dev-title';
  const language = document.getElementById('language').cloneNode(true);
  language.id = 'dev-language';
  language.value = document.documentElement.lang;
  language.title = 'Game language · changing language reloads this menu';
  bar.append(language);
  const normal = element(bar, 'a', 'exit', 'Play normally');
  normal.href = 'index.html?lang=' + encodeURIComponent(language.value);
  const back = element(bar, 'button', 'resume', 'Resume');
  back.hidden = true;

  const body = element(menu, 'div', 'body');
  const browser = element(body, 'div', 'browser');
  const search = element(browser, 'input', 'search');
  search.type = 'search';
  search.placeholder = 'Find a level…';
  search.setAttribute('aria-label', 'Find a level');
  const list = element(browser, 'div', 'list');
  const empty = element(list, 'p', 'empty', 'No levels match. Try another name.');
  const rows = [], groups = new Map();
  for (const [index, point] of checkpoints.entries()) {
    if (!groups.has(point.group)) {
      const section = element(list, 'fieldset');
      element(section, 'legend', '', point.group);
      groups.set(point.group, section);
    }
    const row = element(groups.get(point.group), 'button', 'level');
    row.dataset.checkpoint = point.id;
    const number = digits(index + 1);
    element(row, 'span', 'number', number);
    row.append(point.name);
    row.addEventListener('click', () => choose(point));
    rows.push({ point, row, number });
  }

  const detail = element(body, 'section', 'detail');
  const picture = element(detail, 'img', 'image');
  picture.alt = '';
  const text = element(detail, 'div', 'copy');
  const name = element(text, 'h3');
  const hint = element(text, 'p');
  const options = element(text, 'div', 'options');
  const nearby = check(options, 'nearby', 'Start beside console');
  const metrics = check(options, 'metrics', 'Live stats');
  const actions = element(text, 'div', 'actions');
  const launch = element(actions, 'button', 'start');
  launch.id = 'dev-start';
  const next = element(actions, 'button', 'next', 'Next level →');
  next.title = 'Select the next starting point';
  const note = element(text, 'div', 'note');
  note.setAttribute('role', 'status');
  const foot = element(menu, 'div', 'foot');
  const status = element(foot, 'span');
  element(foot, 'span', 'keys', 'F2 or `  ·  Levels      F3  ·  Live stats');

  // A modal mission panel makes the rest of the page inert. Move the touch
  // shortcut with it so the selector stays reachable during any puzzle.
  const panel = document.getElementById('panel');
  const toggle = element(document.body, 'button', 'toggle', 'Levels');
  toggle.id = 'dev-toggle';
  toggle.lang = 'en';
  toggle.title = 'Developer mode (F2 or backquote)';
  toggle.setAttribute('aria-keyshortcuts', 'F2');
  const meter = element(document.body, 'div', 'meter');
  meter.dir = 'ltr';
  meter.lang = 'en';
  meter.hidden = true;
  function mount() {
    // Keep every puzzle button unobstructed, even on narrow touch screens.
    if (panel.open) {
      if (toggle.parentNode !== panel.querySelector('header')) document.getElementById('place').after(toggle);
      meter.hidden = true;
    } else if (toggle.parentNode !== document.body) document.body.append(toggle);
  }
  new MutationObserver(mount).observe(panel, { attributes: true, attributeFilter: ['open'] });

  function choose(point, scroll = false) {
    choice = point;
    for (const entry of rows) {
      entry.row.setAttribute('aria-pressed', String(entry.point === choice));
      if (scroll && entry.point === choice) entry.row.scrollIntoView({ block: 'nearest' });
    }
    const src = 'game/views/developer/' + previewFor(point) + '.jpg';
    if (picture.getAttribute('src') !== src) picture.src = src;
    name.textContent = point.name;
    hint.textContent = point.hint;
    launch.textContent = session === point ? 'Restart level' : 'Start here';
    nearby.parentElement.hidden = !point.open || !!point.action || point.id === 'moon-flight';
    note.textContent = session ? 'Starting a level or switching language resets this run.' : 'Choose a starting point. Play continues from there.';
    next.disabled = point === checkpoints.at(-1);
    launch.disabled = false;
  }
  function filter() {
    const query = search.value.trim().toLowerCase();
    let first;
    for (const { point, row, number } of rows) {
      row.hidden = ![point.group, point.id, point.name, point.hint, number]
        .some(word => word.toLowerCase().includes(query));
      if (!row.hidden) first ??= point;
    }
    for (const group of groups.values()) group.hidden = !group.querySelector('button:not([hidden])');
    empty.hidden = !!first;
    launch.disabled = !first;
    if (first && rows.find(entry => entry.point === choice).row.hidden) choose(first);
  }
  function open() {
    if (busy || menu.open || inspect().mode === 'loading') return;
    suspend();
    toggle.hidden = meter.hidden = true;
    search.value = '';
    filter();
    status.textContent = session ? 'Current · ' + describe(inspect()) : checkpoints.length + ' starting points';
    back.hidden = !session && inspect().mode === 'title';
    menu.showModal();
    choose(session || choice, true);
    if (matchMedia('(pointer: fine)').matches) search.focus({ preventScroll: true });
    else launch.focus({ preventScroll: true });
  }
  function close() {
    menu.close();
    toggle.hidden = false;
    sampled = frames = 0;
  }
  function returnToGame() {
    if (busy || !menu.open) return;
    close();
    resume();
  }
  async function run() {
    if (busy || launch.disabled || !menu.open) return;
    busy = true;
    const requested = choice;
    close();
    toggle.disabled = true;
    try {
      await start(requested.id, !nearby.parentElement.hidden && nearby.checked);
      session = requested;
      nearby.checked = false;
      back.hidden = false;
    } catch (error) {
      console.error('Could not load checkpoint', error);
      busy = false;
      open();
      note.textContent = 'This level could not load. Check the extracted files and reload the page.';
    } finally {
      toggle.disabled = false;
      busy = false;
      mount();
    }
  }

  language.addEventListener('change', () => {
    const query = new URLSearchParams({ lang: language.value, level: choice.id });
    location.replace('?' + query);
  });
  toggle.onclick = open;
  back.onclick = returnToGame;
  launch.onclick = run;
  next.onclick = () => {
    search.value = '';
    filter();
    choose(checkpoints[checkpoints.indexOf(choice) + 1], true);
  };
  search.oninput = filter;
  menu.addEventListener('cancel', event => { event.preventDefault(); returnToGame(); });
  menu.addEventListener('keydown', event => {
    if (event.target === language || event.isComposing) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      const visible = rows.filter(entry => !entry.row.hidden);
      const i = visible.findIndex(entry => entry.point === choice);
      if (i < 0) return;
      event.preventDefault();
      const entry = visible[(i + (event.key === 'ArrowDown' ? 1 : -1) + visible.length) % visible.length];
      choose(entry.point, true);
      if (event.target !== search) entry.row.focus({ preventScroll: true });
    } else if (event.key === 'Enter' && (event.target === search || event.target.dataset.checkpoint === choice.id)) {
      event.preventDefault();
      if (!event.repeat) run();
    }
  });
  window.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
    if (['Backquote', 'F2', 'F3'].includes(event.code)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      if (event.repeat) return;
      if (event.code === 'F3') metrics.checked = !metrics.checked;
      else if (menu.open) returnToGame();
      else open();
    }
  }, true);
  // Keep the flight shortcuts from consuming keys while typing into search.
  menu.addEventListener('keydown', event => event.stopPropagation());
  const measuring = () => metrics.checked && !menu.open && !panel.open && !busy;
  function tick(now, rendered) {
    if (!measuring()) {
      if (!meter.hidden) meter.hidden = true;
      sampled = frames = 0;
      return;
    }
    if (!sampled) {
      sampled = now;
      return;
    }
    if (rendered) frames++;
    if (now - sampled < 400) return;
    const info = inspect();
    const position = [info.x, info.z].map(value => value.toFixed(1)).join(', ');
    const rate = Math.round(frames * 1000 / (now - sampled));
    meter.textContent = [
      describe(info) + '  ·  ' + (info.qualityLow ? 'Low' : 'High'),
      'XZ ' + position + '   ·   Target ' + (info.target || '—'),
      rendered ? rate + ' fps   ·   ' + info.calls + ' calls   ·   ' + info.triangles.toLocaleString('en') + ' tris'
        : 'Idle',
    ].join('\n');
    meter.hidden = false;
    sampled = now;
    frames = 0;
  }
  document.title = 'Developer mode · ' + document.title;
  open();
  return { isOpen: () => menu.open, measuring, tick };
}
