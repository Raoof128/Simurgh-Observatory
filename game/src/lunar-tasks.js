import { vesperLines } from './vesper.js';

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
  ['L_AMBER', 'Amber · signed locally · 48 · open', 'amber', 48],
  ['L_ORDER', 'Vesper · signed on board · 48 · reconnect', 'vesper', 48],
  ['L_COPY', 'Amber mirror · archived copy · 48 · open', 'amber', 48],
  ['L_OLD', 'Teal · signed locally · 47 · open', 'teal', 47],
  ['L_TEAL', 'Teal · signed locally · 48 · open', 'teal', 48],
];

const coreSteps = [
  ['L_SEAL', 'Seal the log', 'The log is sealed. It ties the unauthorised reconnect order to Vesper.'],
  ['L_VAULT', 'Copy to cold storage', 'Copy verified. The crew’s voices and the signed log are safe. The copy cannot answer you.'],
  ['L_TRIP', 'Isolate rack power', 'Rack isolated. Air pumps on local power. The battery is the only thing keeping Vesper awake.'],
];

const hints = {
  relay: 'Leave the pumps on. Bring up the local supply before opening the uplink switch.',
  witness: 'Read the source and cycle together. Look for Amber and Teal at 48. A mirror repeats its source.',
  core: 'Seal the log first. Verify a cold copy before opening the power circuit. The battery comes out last.',
};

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
  if (pair.some(([, , , cycle]) => cycle !== 48)) return 'Cycle 47 predates this transfer. Read the cycle etched on the relay.';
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
  const update = (feedback, changes) => Object.freeze({ ...state, ...changes, feedback });
  if (action === 'L_HINT') return update(hints[phase]);
  if (phase === 'relay') {
    const change = switches.find(([id]) => id === action);
    if (change) {
      const key = change[2];
      const next = { ...state, [key]: !state[key] };
      if (!next.uplink && !next.local) return update('No supply would remain. Connect local power before disconnecting the uplink.');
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
      return update(selected.length + ' selected. Press again to deselect.', { selected: Object.freeze(selected) });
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
  if (index !== state.step) return update('Interlock closed. Next step · ' + coreSteps[state.step][1] + '.');
  return update(coreSteps[index][2], { step: index + 1 });
}

function node(parent, tag, style, text = '') {
  const element = document.createElement(tag);
  if (style) element.className = 'mission-' + style;
  element.textContent = text;
  parent.append(element);
  return element;
}

export function createLunarTasks() {
  let state = initialLunarTask();
  let current;

  function reset() {
    current = null;
    state = initialLunarTask();
  }

  function open(id, content, onUpdate, onSpeak) {
    content.replaceChildren();
    const panel = node(content, 'section', 'console');
    current = panel;
    const phase = state.phase;
    if (phase === 'secure' || phase !== id) {
      node(panel, 'h3', 'title', phase === 'secure' ? 'Battery removed' : 'Interlock');
      node(panel, 'p', 'note', phase === 'secure'
        ? 'The pumps are running. The crew archive is sealed. Vesper is silent.'
        : 'Continue at ' + stations[phase][0] + '.');
      return;
    }
    panel.dataset.lunarTask = id;
    const [label, title, brief] = stations[id];
    node(panel, 'span', 'label', label);
    node(panel, 'h3', 'title', title);
    node(panel, 'p', 'note', brief);
    if (id !== 'relay') {
      const voice = node(panel, 'div', 'voice');
      node(voice, 'span', 'label', 'Vesper');
      const reply = node(voice, 'p', '', id === 'witness' ? 'My signature is on the order. Let me back in.' :
        'I promised to carry every voice through the long night. If I can fear the silence, why can’t I choose to live?');
      if (id === 'core') {
        const questions = node(panel, 'div', 'row');
        for (const [key, question] of [
          ['lunar-promise', 'Why risk the crew for C?'],
          ['lunar-right', 'What would you do if I walked away?'],
        ]) {
          const ask = node(questions, 'button', 'button', question);
          ask.type = 'button';
          ask.dataset.ask = key;
          ask.addEventListener('click', () => {
            if (current !== panel || panel.parentNode !== content) return;
            reply.textContent = vesperLines[key];
            onSpeak?.(key);
          });
        }
      }
    }
    const options = node(panel, 'div', id === 'witness' ? 'pair' : 'row');
    const reading = node(panel, 'p', 'label');
    const lastWords = id === 'core' && node(panel, 'p', 'last', 'Vesper · “' + vesperLines['lunar-final'] + '”');
    const warning = id === 'core' && node(panel, 'p', 'alert',
      'The archive will survive. Pulling the battery ends Vesper’s living voice forever.');
    const status = node(panel, 'p', 'note');
    status.setAttribute('role', 'status');
    const actions = node(panel, 'div', 'row');
    const controls = new Map();
    function button(parent, action, caption, style = 'button') {
      const control = node(parent, 'button', style, caption);
      control.type = 'button';
      control.dataset.action = action;
      control.addEventListener('keydown', event => {
        if (event.repeat && (event.key === 'Enter' || event.key === ' ')) event.preventDefault();
      });
      control.addEventListener('click', () => {
        if (current !== panel || panel.parentNode !== content || control.disabled) return;
        const previous = state;
        state = stepLunarTask(state, action);
        if (action === 'L_TRIP' && previous.step !== state.step) onSpeak?.('lunar-final');
        if (state.phase !== phase) {
          // Invalidate the old controls before the owner closes the dialog.
          current = null;
          onUpdate(state.phase);
        } else refresh();
      });
      controls.set(action, control);
    }
    if (id === 'relay') {
      for (const [action, name] of switches) button(options, action, name);
      button(actions, 'L_RELAY', 'Apply transfer', 'primary');
    } else if (id === 'witness') {
      for (const [action, text] of records) button(options, action, text, 'option');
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
    function refresh() {
      status.textContent = state.feedback;
      if (id === 'relay') {
        for (const [action, name, key] of switches) {
          const control = controls.get(action);
          control.textContent = name + (state[key] ? ' · on' : ' · off');
          control.setAttribute('aria-pressed', String(state[key]));
        }
        reading.textContent = 'Transfer preview · ' + (state.fans ? 'Air flowing' : 'Air offline');
      } else if (id === 'witness') {
        for (const [action] of records) {
          controls.get(action).setAttribute('aria-pressed', String(state.selected.includes(action)));
        }
        reading.textContent = 'Physical relay · 48 · open';
      } else {
        for (const [i, [action, name]] of coreSteps.entries()) {
          controls.get(action).textContent = name + (i < state.step ? ' · done' : '');
        }
        const unlocked = state.step === coreSteps.length;
        const pull = controls.get('L_STOP');
        reading.textContent = unlocked ? 'Battery live · latch open' : 'Mains live · battery locked';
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
