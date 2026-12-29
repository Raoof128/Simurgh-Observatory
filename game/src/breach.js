import { createCircuit } from './circuit.js';
import { tr } from './locale.js';

function add(parent, tag, name, text = '') {
  const element = document.createElement(tag);
  element.className = 'breach-' + name;
  element.textContent = text;
  parent.append(element);
  return element;
}

function button(parent, name, label, click) {
  const control = add(parent, 'button', name, label);
  control.type = 'button';
  // The final Undo returns focus to a tile while Enter may still be held.
  control.addEventListener('keydown', event => {
    if (event.repeat && (event.key === 'Enter' || event.key === ' ')) event.preventDefault();
  });
  control.addEventListener('click', click);
  return control;
}

const seal = { signer: 'Control 07', revision: 18, scope: 'A + B' };
const records = [
  { time: '03:08', signer: 'Control 07', revision: 17, scope: 'A + B' },
  { time: '03:14', signer: 'Control 07', revision: 18, scope: 'A + B' },
  { time: '03:16', signer: 'Vesper', revision: 19, scope: 'A + B + C' },
];

function recorder(panel, report, guard) {
  const trustedSigner = tr(seal.signer);
  add(panel, 'h3', 'heading', tr('Recover the signed order'));
  add(panel, 'p', 'copy', tr('Vesper added C at the owner’s request just before lockdown. Match the signature, revision and assigned slots to the seal stored on tape.'));
  add(panel, 'p', 'seal', tr('Trusted seal  /  {0}  ·  Rev {1}  ·  {2}', trustedSigner, seal.revision, seal.scope));
  const list = add(panel, 'div', 'records');
  let selected, lastIssue;
  function select(index) {
    selected = records[index];
    choices.forEach((item, i) => item.setAttribute('aria-pressed', String(i === index)));
    report(selected ? tr('Tape {0} selected. Check it against the seal.', selected.time) : tr('Select a record to compare.'));
  }
  const choices = records.map((record, index) => {
    const item = button(list, 'record', '', guard(() => select(index)));
    item.dataset.record = String(index);
    add(item, 'span', 'time', record.time);
    add(item, 'strong', 'signer', record.signer === seal.signer ? trustedSigner : record.signer);
    add(item, 'span', 'revision', tr('Rev {0}', record.revision));
    add(item, 'span', 'scope', record.scope);
    return item;
  });
  function reset() {
    lastIssue = '';
    select(-1);
  }
  return {
    start: reset,
    reset,
    hint() {
      if (lastIssue === 'SIGNER') {
        return tr('Who had authority to change the order? Check the signer before the timestamp.');
      }
      if (lastIssue === 'STALE') {
        return tr('Control signed more than one order. Which revision does the seal still recognise?');
      }
      return tr('Read the seal first. Compare who signed, which revision is current and what it covers.');
    },
    check() {
      if (!selected) return { message: tr('Select one of the three records first.') };
      if (selected.signer !== seal.signer) {
        lastIssue = 'SIGNER';
        return { event: lastIssue, message: tr('Signer mismatch. Vesper can carry an order. Only Control can add C.') };
      }
      if (selected.revision !== seal.revision) {
        lastIssue = 'STALE';
        return { event: lastIssue, message: tr('This copy is out of date. Control signed it, then revised the order.') };
      }
      if (selected.scope !== seal.scope) return { message: tr('The assigned slots differ from the seal.') };
      return null;
    },
  };
}

// Four bits represent north, east, south and west. Opposing contacts must both exist.
const directions = ['north', 'east', 'south', 'west'];

function rover(panel, report, guard, circuit) {
  add(panel, 'h3', 'heading', tr('Restore backup power'));
  add(panel, 'p', 'copy', tr('Route the rover battery to the lab. Keep Vesper off the circuit. Click a tile or press Enter to turn it clockwise.'));
  const rack = add(panel, 'div', 'rack');
  add(rack, 'strong', 'battery', tr('Battery →'));
  const grid = add(rack, 'div', 'grid');
  grid.setAttribute('role', 'group');
  grid.setAttribute('aria-label', tr('Power routing. Use arrows to move and Enter or Space to rotate.'));
  const port = add(rack, 'strong', 'port', tr('← Vesper'));
  const lab = add(rack, 'strong', 'lab', tr('← Lab'));
  const sources = { 0: tr('battery'), 2: 'Vesper', 8: tr('lab') };
  const contacts = directions.map(direction => tr(direction));
  const tiles = circuit.snapshot().masks.map((_, i) => {
    const tile = button(grid, 'tile', '', guard(() => {
      if (circuit.turn(i)) draw(null, 'detent');
    }));
    tile.dataset.tile = String(i);
    directions.forEach(direction => add(tile, 'span', direction));
    tile.addEventListener('keydown', guard(event => {
      if (event.defaultPrevented || event.isComposing || event.ctrlKey || event.altKey ||
          event.metaKey || event.shiftKey) return;
      const step = { ArrowUp: -3, ArrowRight: 1, ArrowDown: 3, ArrowLeft: -1 }[event.key];
      if (!step) return;
      event.preventDefault();
      if ((step === 1 && i % 3 === 2) || (step === -1 && i % 3 === 0)) return;
      tiles[i + step]?.focus();
    }));
    return tile;
  });

  function draw(beforeUndo, sound) {
    const { masks, live, rogue, online, canUndo } = circuit.snapshot();
    const undo = panel.querySelector('[data-action="undo"]');
    port.classList.toggle('breach-danger', rogue);
    lab.classList.toggle('breach-live', online);
    tiles.forEach((tile, i) => {
      const ends = contacts.filter((direction, d) => {
        const connected = !!(masks[i] & (1 << d));
        tile.children[d].hidden = !connected;
        return connected;
      });
      tile.classList.toggle('breach-live', live.has(i));
      tile.setAttribute('aria-label', [
        tr('Row {0}, column {1}', 1 + Math.floor(i / 3), 1 + i % 3),
        sources[i], ends.join(tr(' and ')),
        tr(live.has(i) ? 'powered' : 'unpowered'), tr('Rotate clockwise'),
      ].filter(Boolean).join(', '));
    });
    // Keep focus on Undo for consecutive turns. On the final turn, return to
    // the restored tile with its updated accessible name before disabling Undo.
    if (beforeUndo && !canUndo && document.activeElement === undo) {
      tiles[masks.findIndex((mask, i) => mask !== beforeUndo[i])]?.focus();
    }
    undo.disabled = !canUndo;
    const labStatus = tr(online ? 'Lab connected' : 'Lab offline');
    const portStatus = tr(rogue ? 'Vesper connected' : 'Vesper isolated');
    report(labStatus + '  ·  ' + portStatus, sound);
  }

  return {
    // The shift owns the circuit. Opening another panel must not discard a repair.
    start: draw,
    reset() { circuit.reset(); draw(); },
    undo() {
      const before = circuit.snapshot().masks;
      if (circuit.undo()) draw(before);
    },
    hint: () => circuit.hint(),
    check() {
      const { rogue, online, live } = circuit.snapshot();
      if (rogue) return { event: 'BREAKER', message: tr('Breaker tripped. Disconnect Vesper before switching on.') };
      // The last elbow can be powered while it points away from the lab.
      if (!online && live.has(8)) return { event: 'OPEN', message: tr('Aim the bend up and right to feed the lab.') };
      if (!online) return { event: 'OPEN', message: tr('Open circuit. Follow the battery line to its first unpowered tile.') };
      return null;
    },
  };
}

export function renderBreach(container, id, onSuccess, cue, { circuit = createCircuit(), onEvent = () => {} } = {}) {
  if (id !== 'recorder' && id !== 'rover') throw new RangeError('Unknown breach panel');
  container.replaceChildren();
  const panel = add(container, 'section', 'panel');
  let done = false;
  // A detached panel may still have a queued input. Never let it edit the next visit.
  const guard = run => event => {
    if (!done && panel.parentNode === container) run(event);
  };
  const report = (message, sound = 'press') => {
    if (done) return;
    status.textContent = message;
    status.classList.toggle('breach-danger', sound === 'error');
    cue(sound);
  };
  const puzzle = id === 'recorder' ? recorder(panel, report, guard) : rover(panel, report, guard, circuit);
  const status = add(panel, 'p', 'status');
  status.setAttribute('role', 'status');
  const actions = add(panel, 'div', 'actions');
  function hint() {
    onEvent(id === 'recorder' ? 'RECORDER_HINT' : 'ROVER_HINT');
    report(puzzle.hint());
  }
  function confirm() {
    const failure = puzzle.check();
    if (failure) {
      if (failure.event) onEvent(failure.event);
      return report(failure.message, 'error');
    }
    done = true;
    cue('success');
    onSuccess();
  }
  function action(name, label, run) {
    button(actions, name, tr(label), guard(run)).dataset.action = name;
  }
  action('hint', 'Hint', hint);
  if (puzzle.undo) {
    actions.style.gridTemplateColumns = 'repeat(2, minmax(0, 1fr))';
    action('undo', 'Undo', puzzle.undo);
  }
  action('reset', 'Reset', puzzle.reset);
  action('confirm', id === 'recorder' ? 'Recover order' : 'Engage power', confirm);
  puzzle.start();
}
