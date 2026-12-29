import { createRelay } from './relay.js';
import { marked } from './report.js';
import { tr } from './locale.js';

// The journal and the physical archive open the same in-memory exercise.
// There is deliberately no reference to the mission dispatcher or saved cases.
const order = ['echo', 'held', 'late'];
const questions = {
  echo: 'No acknowledgement. Did job 17 arrive?',
  held: 'Can you stop A and keep B moving?',
  late: 'How do you protect the crew after launch?',
};

// Keep the relay's snapshots in English for the receipt checks and sound cues.
function part(tag, style, text = '', ...values) {
  const element = document.createElement(tag);
  if (style) element.className = 'mission-' + style;
  element.textContent = text ? tr(text, ...values) : '';
  return element;
}

function readout(name, value, detail) {
  const card = part('div', 'card');
  const reading = part('strong', 'value');
  reading.append(...marked(tr(value)));
  card.append(part('span', 'label', name), reading, part('p', 'note', detail));
  return card;
}

export function createPractice({ content, openPanel, journal, cue }) {
  const exercises = new Map();
  const completed = new Set();
  const previous = new Map();

  function reset() {
    exercises.clear();
    completed.clear();
    previous.clear();
  }

  function visit(unlocked) {
    const available = unlocked ? order : order.slice(0, 1);

    function panel(title, updating = false) {
      // Reopening the dialog on each decision sends focus back to its heading.
      if (!updating) openPanel('Receiver drills', true);
      const root = part('section', 'console');
      root.dataset.practice = '';
      root.append(part('span', 'label', 'Training channel  /  Fictional orders'),
        part('h3', 'title', title));
      // Holding Enter across a render must never choose the next command.
      root.addEventListener('keydown', event => {
        if (event.repeat && (event.key === 'Enter' || event.key === ' ')) event.preventDefault();
      });
      content.replaceChildren(root);
      return root;
    }

    function control(text, code, run, primary = false) {
      const button = part('button', primary ? 'primary' : 'button', text);
      button.type = 'button';
      button.dataset.relay = code;
      button.addEventListener('click', () => {
        // A detached control from the previous step no longer owns the action.
        if (content.contains(button)) run();
      });
      return button;
    }

    function menu() {
      const root = panel('On the other end of the line');
      root.append(part('p', 'note', 'Try a dispatch and check what the crew actually receives. Practice leaves the flight record untouched.'));
      for (const id of available) {
        const drill = exercises.get(id) ?? createRelay(id);
        exercises.set(id, drill);
        const state = drill.snapshot();
        const group = part('div', 'card');
        const status = completed.has(id) ? 'Completed' : state.finished ? 'Review' : 'Practice';
        const start = control(state.title, 'OPEN', () => show(drill));
        start.dataset.drill = id;
        group.append(part('span', 'label', status), part('p', '', questions[id]), start);
        root.append(group);
      }
      if (!unlocked) root.append(part('p', 'note',
        'Two more drills open when the handover is complete. Reviewing the trace pauses them.'));
      root.append(control('Return to journal', 'JOURNAL', journal));
    }

    function show(drill, update, recordOpen = false) {
      const state = update ?? drill.snapshot();
      const root = panel(state.title, !!update);
      root.append(part('p', 'note', state.brief));
      const pair = part('div', 'pair');
      const receiver = readout('Receiver', state.inbox,
        state.inbox === 'Unknown' ? 'No receipt checked' :
          state.inbox === 'Pending' ? 'Awaiting a result' : 'Receipt checked');
      receiver.querySelector('strong').dataset.inbox = '';
      pair.append(readout('Launch slot', state.slot, state.transit), receiver);
      const latest = part('p', '', state.entries.at(-1));
      latest.setAttribute('role', 'status');
      root.append(pair, latest);
      if (state.finished) {
        const result = part('div', state.success ? 'card' : 'alert');
        result.id = 'practice-result';
        latest.setAttribute('aria-describedby', result.id);
        result.dataset.result = state.success ? 'safe' : 'review';
        result.append(part('strong', '', state.success ? 'Crew protected' : 'Review the dispatch'),
          part('p', '', state.lesson));
        root.append(result);
      }
      const history = part('details', 'history');
      history.open = recordOpen;
      const decisions = part('div', 'row');
      for (const { action, label } of state.options) {
        decisions.append(control(label, action, () => {
          const next = drill.act(action);
          if (next.success) completed.add(state.id);
          cue(next.finished ? (next.success ? 'success' : 'deny') :
            next.transit.endsWith('in flight') && next.transit !== state.transit ? 'send' : 'press');
          show(drill, next, history.open);
        }, state.options.length === 1));
      }
      if (decisions.childElementCount) root.append(decisions);
      const actions = part('div', 'row');
      actions.append(control(state.finished ? 'Try another approach' : 'Restart drill', 'RESET', () => {
        if (state.finished) previous.set(state.id, state.inbox);
        show(drill, drill.reset(), history.open);
      }, state.finished), control('All drills', 'MENU', menu));
      root.append(actions);
      history.append(part('summary', '', 'Dispatch record'));
      for (const entry of state.entries) history.append(part('p', 'note', entry));
      if (previous.has(state.id)) {
        history.append(part('p', 'note', 'Previous attempt · {0}', tr(previous.get(state.id))));
      }
      root.append(history);
      if (update) {
        // Read the consequence first. Tab then reaches the next choice, even
        // on a short screen where the receipt would otherwise be out of view.
        latest.tabIndex = -1;
        latest.focus({ preventScroll: true });
        latest.scrollIntoView({ block: 'center' });
      }
    }
    menu();
  }
  return { visit, reset };
}
