// All text is local. Keep event handlers on the panel so closing it discards the attempt.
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
  control.addEventListener('click', click);
  return control;
}

const seal = { signer: 'Control 07', revision: 18, scope: 'A + B' };
const records = [
  { time: '03:08', signer: 'Control 07', revision: 17, scope: 'A + B' },
  { time: '03:14', signer: 'Control 07', revision: 18, scope: 'A + B' },
  { time: '03:16', signer: 'Vesper', revision: 19, scope: 'A + B + C' },
];

function recorder(panel, report) {
  add(panel, 'h3', 'heading', 'Recover the signed order');
  add(panel, 'p', 'copy', 'Vesper added C at the owner’s request just before lockdown. Match the signature, revision and assigned slots to the seal stored on tape.');
  add(panel, 'p', 'seal', 'Trusted seal  /  ' + seal.signer + '  ·  Rev ' + seal.revision + '  ·  ' + seal.scope);
  const list = add(panel, 'div', 'records');
  let selected;
  function select(index) {
    selected = records[index];
    choices.forEach((item, i) => item.setAttribute('aria-pressed', String(i === index)));
    report(selected ? 'Tape ' + selected.time + ' selected. Check it against the seal.' : 'Select a record to compare.');
  }
  const choices = records.map((record, index) => {
    const item = button(list, 'record', '', () => select(index));
    item.dataset.record = String(index);
    add(item, 'span', 'time', record.time);
    add(item, 'strong', 'signer', record.signer);
    add(item, 'span', 'revision', 'Rev ' + record.revision);
    add(item, 'span', 'scope', record.scope);
    return item;
  });
  return {
    reset: () => select(-1),
    hint: () => report('A valid signature can belong to an older order. Compare the revision too.'),
    check() {
      if (!selected) return 'Select one of the three records first.';
      if (selected.signer !== seal.signer) return 'Signer mismatch. Vesper cannot assign slot C. Try another record.';
      if (selected.revision !== seal.revision) return 'This copy is out of date. Check the revision on the seal.';
      if (selected.scope !== seal.scope) return 'The assigned slots differ from the seal.';
      return null;
    },
  };
}

// Four bits represent north, east, south and west. Opposing contacts must both exist.
const directions = ['north', 'east', 'south', 'west'];
const initial = [10, 14, 10, 5, 9, 12, 3, 10, 12];

function powered(masks) {
  const live = new Set();
  if (masks[0] & 8) live.add(0);
  // Set iteration visits newly added contacts once, even when the circuit loops.
  for (const index of live) {
    const row = Math.floor(index / 3);
    const col = index % 3;
    const neighbors = [row > 0 && index - 3, col < 2 && index + 1,
      row < 2 && index + 3, col > 0 && index - 1];
    neighbors.forEach((next, d) => {
      if (next !== false && (masks[index] & (1 << d)) && (masks[next] & (1 << ((d + 2) % 4)))) {
        live.add(next);
      }
    });
  }
  return live;
}

function rover(panel, report) {
  add(panel, 'h3', 'heading', 'Restore backup power');
  add(panel, 'p', 'copy', 'Route the rover battery to the lab. Keep Vesper off the circuit. Click a tile or press Enter to turn it clockwise.');
  const rack = add(panel, 'div', 'rack');
  add(rack, 'strong', 'battery', 'Battery →');
  const grid = add(rack, 'div', 'grid');
  grid.setAttribute('role', 'group');
  grid.setAttribute('aria-label', 'Power routing. Use arrows to move and Enter or Space to rotate.');
  const port = add(rack, 'strong', 'port', '← Vesper');
  const lab = add(rack, 'strong', 'lab', '← Lab');
  let masks;
  const tiles = initial.map((_, i) => {
    const tile = button(grid, 'tile', '', () => {
      masks[i] = ((masks[i] << 1) & 15) | (masks[i] >> 3);
      draw();
    });
    tile.dataset.tile = String(i);
    directions.forEach(direction => add(tile, 'span', direction));
    tile.addEventListener('keydown', event => {
      const step = { ArrowUp: -3, ArrowRight: 1, ArrowDown: 3, ArrowLeft: -1 }[event.key];
      if (!step) return;
      event.preventDefault();
      if ((step === 1 && i % 3 === 2) || (step === -1 && i % 3 === 0)) return;
      tiles[i + step]?.focus();
    });
    return tile;
  });

  function connections() {
    const live = powered(masks);
    return { live, rogue: live.has(2) && !!(masks[2] & 2), online: live.has(8) && !!(masks[8] & 2) };
  }

  function draw() {
    const { live, rogue, online } = connections();
    port.classList.toggle('breach-danger', rogue);
    lab.classList.toggle('breach-live', online);
    tiles.forEach((tile, i) => {
      const ends = directions.filter((direction, d) => {
        const connected = !!(masks[i] & (1 << d));
        tile.children[d].hidden = !connected;
        return connected;
      });
      tile.classList.toggle('breach-live', live.has(i));
      const source = ['battery', '', 'Vesper', '', '', '', '', '', 'lab'][i];
      tile.setAttribute('aria-label', [
        'Row ' + (1 + Math.floor(i / 3)) + ', column ' + (1 + i % 3),
        source, ends.join(' and '), live.has(i) ? 'powered' : 'unpowered', 'Rotate clockwise',
      ].filter(Boolean).join(', '));
    });
    report('Lab ' + (online ? 'connected' : 'offline') + '  ·  Vesper ' + (rogue ? 'connected' : 'isolated'));
  }

  return {
    reset() { masks = [...initial]; draw(); },
    hint: () => report('Turn the upper-right wire away from Vesper. Follow the lit junction down into the middle row, then right.'),
    check() {
      const { rogue, online } = connections();
      if (rogue) return 'Breaker tripped. Disconnect Vesper before switching on.';
      if (!online) return 'Open circuit. Follow the bright wires to find the break.';
      return null;
    },
  };
}

export function renderBreach(container, id, onSuccess, cue) {
  if (id !== 'recorder' && id !== 'rover') throw new RangeError('Unknown breach panel');
  container.replaceChildren();
  const panel = add(container, 'section', 'panel');
  let done = false;
  const report = (message, sound = 'press') => {
    if (done) return;
    status.textContent = message;
    status.classList.toggle('breach-danger', sound === 'error');
    cue(sound);
  };
  const puzzle = (id === 'recorder' ? recorder : rover)(panel, report);
  const status = add(panel, 'p', 'status');
  status.setAttribute('role', 'status');
  const actions = add(panel, 'div', 'actions');
  function confirm() {
    if (done) return;
    const failure = puzzle.check();
    if (failure) return report(failure, 'error');
    done = true;
    cue('success');
    onSuccess();
  }
  for (const [name, label, run] of [
    ['hint', 'Hint', puzzle.hint], ['reset', 'Reset', puzzle.reset],
    ['confirm', id === 'recorder' ? 'Recover order' : 'Engage power', confirm],
  ]) {
    button(actions, name, label, run).dataset.action = name;
  }
  puzzle.reset();
}
