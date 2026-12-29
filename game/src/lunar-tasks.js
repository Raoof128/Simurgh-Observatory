import { vesperLines } from './vesper.js';
import { glyph } from './glyphs.js';
import { locale, tr } from './locale.js';

// These consoles belong to the fictional lunar data centre. They cannot change
// the Observatory's archived evidence or drive the station's dispatch controls.
const stations = {
  relay: ['01   /   Relay', 'Keep the air moving',
    'Vesper and the air pumps share a line. Cut her link without interrupting airflow to the occupied wing. Test the switches here before applying the transfer.'],
  witness: ['02   /   Witness', 'Two independent records',
    'The physical relay reads cycle 48, link open. Select the originals from two independent local recorders that agree with the relay.'],
  core: ['03   /   Data centre', 'The last voice',
    'Vesper kept the crew’s last stories, including your mother’s. Cold storage accepts only sealed records. The rack needs power until the copy clears.'],
};

const switches = [
  ['L_UPLINK', 'Uplink', 'uplink'],
  ['L_FANS', 'Air pumps', 'fans'],
  ['L_LOCAL', 'Local power', 'local'],
];

// An unauthorised order, an authentic duplicate and an old sample are different
// failures. Keep the choices and the evidence used to judge them together.
const records = [
  ['L_AMBER', 'Amber', 'amber', 48, 'signed locally', 'open'],
  ['L_ORDER', 'Vesper', 'vesper', 48, 'signed on board', 'reconnect'],
  ['L_COPY', 'Amber mirror', 'amber', 48, 'archived copy', 'open'],
  ['L_OLD', 'Teal', 'teal', 47, 'signed locally', 'open'],
  ['L_TEAL', 'Teal', 'teal', 48, 'signed locally', 'open'],
];

const coreSteps = [
  ['L_SEAL', 'Seal the log', 'The log is sealed. It ties the unauthorised reconnect order to Vesper.'],
  ['L_VAULT', 'Copy to cold storage', 'Copy verified. The crew’s voices and the signed log are safe. The copy cannot answer you.'],
  ['L_TRIP', 'Isolate rack power', 'Rack isolated. Air pumps on local power. The battery is the only thing keeping Vesper awake.'],
];

function hint(state) {
  if (state.phase === 'relay') {
    if (!state.fans) return 'Switch the air pumps back on. The occupied wing needs them.';
    if (!state.local) return 'Keep the pumps on and connect local power before cutting the uplink.';
    if (state.uplink) return 'Local power is ready. Switch off the uplink to isolate Vesper.';
    return 'The pumps have local power and the uplink is off. Apply the transfer.';
  }
  if (state.phase === 'witness') {
    return 'Read the source and cycle together. Look for Amber and Teal at 48. A mirror repeats its source.';
  }
  return [
    'Seal the log first. Cold storage only accepts sealed records.',
    'The log is sealed. Copy it to cold storage while the rack has power.',
    'The copy is safe. Isolate rack power to release the battery latch.',
    'The latch is open. Pulling the battery will silence Vesper.',
  ][state.step];
}

function initial(phase) {
  const fields = phase === 'relay' ? { local: false, uplink: true, fans: true } :
    phase === 'witness' ? { selected: Object.freeze([]) } :
      phase === 'core' ? { step: 0 } : {};
  return Object.freeze({ phase, ...fields, feedback: '' });
}

export function initialLunarTask() {
  return initial('relay');
}

function verifyPair(selected) {
  if (selected.length !== 2) return 'Choose exactly two records. Press a selected record again to remove it.';
  const pair = records.filter(([action]) => selected.includes(action));
  if (pair.length !== 2) return 'Choose two different records from the list.';
  if (pair.some(([, , source]) => source === 'vesper')) {
    return 'Vesper signed her own reconnect order. A signature tells us who asked. It gives her no authority to reopen the link.';
  }
  if (pair.some(([, , , cycle]) => cycle !== 48)) return 'Cycle 47 predates this transfer. The physical relay reads 48.';
  if (pair[0][2] === pair[1][2]) return 'Both readings come from Amber. Its mirror repeats the same measurement.';
  if (selected.includes('L_COPY')) return 'The mirror keeps a copy. Read the original at Amber to check what the local sensor saw.';
  return '';
}

// A failed interlock changes only feedback. This keeps deliberate work intact
// across retries and lets a pilot close a console to inspect the physical rack.
export function stepLunarTask(state, action) {
  const { phase } = state;
  if (!Object.hasOwn(stations, phase) || typeof action !== 'string') return state;
  if (action === 'L_RESET') return initial(phase);
  const update = (message, changes, ...values) =>
    Object.freeze({ ...state, ...changes, feedback: tr(message, ...values) });
  if (action === 'L_HINT') return update(hint(state));
  if (phase === 'relay') {
    const change = switches.find(([id]) => id === action);
    if (change) {
      const key = change[2];
      const next = { ...state, [key]: !state[key] };
      if (!next.uplink && !next.local) return update(key === 'local'
        ? 'No supply would remain. Keep local power on while the uplink is off.'
        : 'No supply would remain. Connect local power before disconnecting the uplink.');
      const feedback = !next.fans ? 'Test only. Air would stop in the occupied wing.' :
        !next.uplink ? 'Local pumps running. Vesper’s command line would be isolated.' :
          next.local ? 'Both supplies connected. You can now open the uplink switch.' : 'The pumps still rely on Vesper’s line.';
      return update(feedback, { [key]: next[key] });
    }
    if (action !== 'L_RELAY') return state;
    if (!state.fans) return update('Transfer blocked. Switch the air pumps back on.');
    if (!state.local || state.uplink) return update('Vesper still has a live path to the station. Check both supplies.');
    return initial('witness');
  }
  if (phase === 'witness') {
    if (records.some(([id]) => id === action)) {
      const selected = state.selected.includes(action)
        ? state.selected.filter(id => id !== action) : [...state.selected, action];
      const count = selected.length;
      const feedback = count === 0 ? 'No records selected. Choose two originals.' :
        count > 2 ? '{0} selected. Deselect records until two remain.' : '{0} of 2 selected.';
      return update(feedback, { selected: Object.freeze(selected) }, count);
    }
    if (action !== 'L_RELEASE') return state;
    const problem = verifyPair(state.selected);
    return problem ? update(problem) : initial('core');
  }
  if (action === 'L_PURGE') return update('Erase blocked. This rack holds the crew’s last recollections and the evidence of Vesper’s order.');
  if (action === 'L_STOP' && state.step === coreSteps.length) return initial('secure');
  const index = coreSteps.findIndex(([id]) => id === action);
  if (index < 0 && action !== 'L_STOP') return state;
  if (index >= 0 && index < state.step) return update(coreSteps[index][2]);
  if (index !== state.step) return update('Interlock closed. Next step · {0}.', {}, tr(coreSteps[state.step][1]));
  return update(coreSteps[index][2], { step: index + 1 });
}

function node(parent, tag, style, text = '') {
  const element = document.createElement(tag);
  if (style) element.className = 'mission-' + style;
  element.textContent = text;
  parent.append(element);
  return element;
}

// The cutaway echoes the reading beside it. Only the controls accept input.
// Keep the contacts discrete so a reduced-motion pilot sees the same state.
function instrument(row, id) {
  if (!document.createElementNS) return () => {};
  const ns = 'http://www.w3.org/2000/svg';
  const brass = '#ffcf83', ice = '#9be9f5', steel = '#839eae', ink = '#061220';
  function draw(parent, tag, attrs) {
    const part = document.createElementNS(ns, tag);
    for (const [key, value] of Object.entries(attrs)) part.setAttribute(key, value);
    parent.append(part);
    return part;
  }
  const plate = draw(row, 'svg', {
    viewBox: '0 0 148 48', width: '9.25em', height: '3em', 'aria-hidden': 'true',
    fill: 'none', stroke: steel, 'stroke-width': 1.6, 'stroke-linejoin': 'round', 'stroke-linecap': 'round',
  });
  const path = (d, stroke, fill = 'none') => draw(plate, 'path', { d, stroke, fill });
  path('M1 24 13 4H36L48 24 36 44H13Z', brass, ink);
  const socket = draw(plate, 'g', { transform: 'translate(12.5 12)', color: brass, 'font-size': 16 });
  // A nested SVG without viewport dimensions would fill the whole gauge.
  // Keep the 24-unit cut paths in their original coordinates instead.
  const mark = glyph(id);
  socket.setAttribute('class', 'glyph');
  socket.append(...mark.children);
  if (id === 'relay') {
    // Both incoming knife switches feed the same bus before the pump switch.
    path('M40 11H54M40 37H54M72 11H84V37H72M84 24H94M112 24H118', steel);
    const blades = [[54, 11], [54, 37], [94, 24]].map(([x, y]) => {
      const blade = path('M0 0H18', ice);
      for (const cx of [x, x + 18]) draw(plate, 'circle', { cx, cy: y, r: 2.6, stroke: brass, fill: ink });
      return connected => {
        blade.setAttribute('data-connected', String(connected));
        blade.setAttribute('transform', `translate(${x} ${y}) rotate(${connected ? 0 : -28})`);
        blade.setAttribute('stroke', connected ? ice : steel);
      };
    });
    draw(plate, 'circle', { cx: 132, cy: 24, r: 14, fill: ink, stroke: brass });
    const rotor = path('M132 24Q122 12 135 14ZM132 24Q147 21 139 31ZM132 24Q127 38 122 26Z', ice);
    return state => {
      blades[0](state.uplink);
      blades[1](state.local);
      blades[2](state.fans);
      rotor.setAttribute('data-running', String(state.fans));
      rotor.setAttribute('fill', state.fans ? ice : 'none');
    };
  }
  if (id === 'witness') {
    // One tab per candidate, in reading order. Selection is not validation.
    path('M48 24H146', brass);
    const tabs = records.map(([action], i) => {
      const x = 54 + 19 * i;
      const tab = path('M0 0H9L14 5V23H0ZM3 17H11M3 13H11', steel, ink);
      return selected => {
        const seated = selected.includes(action);
        tab.setAttribute('data-selected', String(seated));
        tab.setAttribute('transform', `translate(${x} ${seated ? 20 : 5})`);
        tab.setAttribute('stroke', seated ? ice : steel);
        tab.setAttribute('fill', seated ? '#17495a' : ink);
      };
    });
    return state => tabs.forEach(update => update(state.selected));
  }
  path('M48 24H58M58 13H146V35H58Z', steel, ink);
  const bolt = path('M63 22H139V29H63Z', brass, '#704929');
  const pins = coreSteps.map((_, i) => {
    const pin = path('M0 0H10V12L5 17 0 12Z', brass);
    return step => {
      const raised = step > i;
      pin.setAttribute('data-raised', String(raised));
      pin.setAttribute('transform', `translate(${76 + i * 22} ${raised ? 2 : 13})`);
      pin.setAttribute('fill', raised ? ice : ink);
    };
  });
  return state => {
    pins.forEach(update => update(state.step));
    bolt.setAttribute('data-open', String(state.step === pins.length));
    bolt.setAttribute('transform', state.step === pins.length ? 'translate(-11 0)' : 'translate(0 0)');
  };
}

function preventRepeat(event) {
  if (event.repeat && (event.key === 'Enter' || event.key === ' ')) event.preventDefault();
}

export function createLunarTasks() {
  let state = initialLunarTask();
  let current;

  function reset(actions = []) {
    current = null;
    state = actions.reduce(stepLunarTask, initialLunarTask());
  }

  function open(id, content, onUpdate, onSpeak) {
    content.replaceChildren();
    const panel = node(content, 'section', 'console');
    current = panel;
    const phase = state.phase;
    if (phase === 'secure' || phase !== id) {
      node(panel, 'h3', 'title', tr(phase === 'secure' ? 'Battery removed' : 'Interlock'));
      node(panel, 'p', 'note', phase === 'secure'
        ? tr('The pumps are running. The crew archive is sealed. Vesper is silent.')
        : tr('Continue at {0}.', tr(stations[phase][0])));
      return;
    }
    panel.dataset.lunarTask = id;
    const [, title, brief] = stations[id];
    node(panel, 'h3', 'title', tr(title));
    // Once the latch opens, the decision and its consequences have the
    // screen. Keep every answer and control available in the same order.
    const review = id === 'core' && node(panel, 'details', 'review');
    const summary = review && node(review, 'summary', '', tr('Review the transfer and talk to Vesper'));
    if (summary) summary.addEventListener('keydown', preventRepeat);
    const work = review ? node(review, 'div', 'transfer') : panel;
    node(work, 'p', 'note', tr(brief));
    if (id !== 'relay') {
      const voice = node(work, 'div', 'voice');
      node(voice, 'span', 'label', 'Vesper');
      const reply = node(voice, 'p', '', tr(id === 'witness' ? 'My signature is on the order. Let me back in.' :
        'I promised to carry every voice through the long night. If I can fear the silence, why can’t I choose to live?'));
      if (id === 'core') {
        const questions = node(work, 'div', 'row');
        for (const [key, question] of [
          ['lunar-promise', 'Why risk the crew for C?'],
          ['lunar-right', 'What would you do if I walked away?'],
        ]) {
          const ask = node(questions, 'button', 'button', tr(question));
          ask.type = 'button';
          ask.dataset.ask = key;
          ask.addEventListener('keydown', preventRepeat);
          ask.addEventListener('click', () => {
            if (current !== panel || panel.parentNode !== content) return;
            reply.textContent = tr(vesperLines[key]);
            reply.dataset.clip = key;
            onSpeak?.(key);
          });
        }
      }
    }
    const options = node(work, 'div', id === 'witness' ? 'pair' : 'row');
    const gauge = node(panel, 'div', 'row');
    gauge.className += ' mission-gauge';
    const updateInstrument = instrument(gauge, id);
    const reading = node(gauge, 'strong', '');
    const lastWords = id === 'core' && node(panel, 'p', 'last', tr('Vesper · “{0}”', tr(vesperLines['lunar-final'])));
    const warning = id === 'core' && node(panel, 'p', 'alert',
      tr('The archive will survive. Pulling the battery ends Vesper’s living voice forever.'));
    const status = node(panel, 'p', 'note');
    status.setAttribute('role', 'status');
    const actions = node(panel, 'div', 'row');
    const controls = new Map();
    const positions = new Map();
    function button(parent, action, caption, style = 'button') {
      const control = node(parent, 'button', style, caption && tr(caption));
      control.type = 'button';
      control.dataset.action = action;
      control.addEventListener('keydown', preventRepeat);
      control.addEventListener('click', () => {
        if (current !== panel || panel.parentNode !== content || control.disabled) return;
        const previous = state;
        state = stepLunarTask(state, action);
        if (state.phase !== phase) {
          // Invalidate the old controls before the owner closes the dialog.
          current = null;
          onUpdate(state.phase);
          return;
        }
        refresh(action);
        // Finish the panel update before a speech callback can open another one.
        if (action === 'L_TRIP' && previous.step !== state.step) {
          // The switch just folded away. Focus a reversible action, never
          // the newly enabled battery, even if the pilot is holding Enter.
          summary.focus?.({ preventScroll: true });
          panel.closest?.('dialog')?.scrollTo({ top: 0, behavior: 'instant' });
          onSpeak?.('lunar-final');
        }
      });
      controls.set(action, control);
      return control;
    }
    if (id === 'relay') {
      for (const [action, name] of switches) {
        const control = button(options, action, '');
        const label = node(control, 'span', '', tr(name) + ' ');
        const position = node(label, 'span', 'position');
        // Keep the switch name stable. Its pressed state already conveys on/off.
        position.setAttribute('aria-hidden', 'true');
        positions.set(action, position);
      }
      button(actions, 'L_RELAY', 'Apply transfer', 'primary');
    } else if (id === 'witness') {
      for (const [action, name, , cycle, provenance, link] of records) {
        const option = button(options, action, '', 'option');
        // Display the very same cycle checked by the interlock.
        const recorder = name === 'Vesper' ? name : tr(name);
        const origin = tr(provenance);
        const reading = tr(link === 'open' ? '{0} · open' : '{0} · reconnect', cycle);
        option.setAttribute('aria-label', [recorder, origin, reading].join(' · '));
        node(option, 'span', 'recorder', recorder + ' ');
        node(option, 'span', 'origin', origin + ' ');
        node(option, 'span', 'reading', reading);
      }
      button(actions, 'L_RELEASE', 'Release shutdown key', 'primary');
    } else {
      for (const index of [1, 2, 0]) {
        const [action, caption] = coreSteps[index];
        button(options, action, caption);
      }
      button(options, 'L_PURGE', 'Erase voice buffer');
      button(actions, 'L_STOP', 'Pull Vesper’s battery', 'primary');
      lastWords.id = 'lunar-last';
      warning.id = 'lunar-warning';
    }
    button(actions, 'L_HINT', 'Hint');
    button(actions, 'L_RESET', 'Reset this panel');

    // Update in place so keyboard focus and the live status node survive.
    function refresh(action) {
      status.textContent = action === 'L_RESET' ? tr('Panel reset.') : state.feedback;
      updateInstrument(state);
      if (id === 'relay') {
        for (const [action, , key] of switches) {
          // Lowercase “on” is also used as a preposition in the flight HUD.
          const position = state[key] ? 'On' : 'Off';
          positions.get(action).textContent = locale === 'en' ? position.toLowerCase() : tr(position);
          controls.get(action).setAttribute('aria-pressed', String(state[key]));
        }
        reading.textContent = tr('Transfer preview · {0}', tr(state.fans ? 'Air flowing' : 'Air offline'));
      } else if (id === 'witness') {
        for (const [action] of records) {
          controls.get(action).setAttribute('aria-pressed', String(state.selected.includes(action)));
        }
        reading.textContent = tr('Physical relay · 48 · open');
      } else {
        for (const [i, [action, name]] of coreSteps.entries()) {
          const control = controls.get(action);
          control.dataset.done = String(i < state.step);
          control.textContent = tr(name) + (i < state.step ? ' ' + tr('· done') : '');
        }
        const unlocked = state.step === coreSteps.length;
        const pull = controls.get('L_STOP');
        if (!unlocked || !action || summary.hidden) review.open = !unlocked;
        summary.hidden = !unlocked;
        reading.textContent = tr(unlocked ? 'Battery live · latch open' : 'Mains live · battery locked');
        lastWords.hidden = warning.hidden = !unlocked;
        // A direct ARIA reference can announce hidden text before the latch opens.
        if (unlocked) pull.setAttribute('aria-describedby', lastWords.id + ' ' + warning.id);
        else pull.removeAttribute('aria-describedby');
        pull.disabled = !unlocked;
      }
    }
    refresh();
  }

  return { phase: () => state.phase, open, reset };
}
