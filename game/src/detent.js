import { report } from './report.js';

// The display reads each host's own prefix. In Late an observation is visible
// a step before the final inbox arrays. Those are deliberately separate facts.
export function detentPose(lane, visibleEvents) {
  const prefix = visibleEvents.filter(event => event.seq <= lane.seq);
  const event = prefix.at(-1);
  const observed = prefix.find(item => item.kind === 'outcome' && item.status === 'observed')?.key || '';
  const released = prefix.some(item => item.kind === 'released');
  const state = observed ? 'observed' : released ? 'spent' : lane.slot === 'Free' ? 'free' : 'held';
  const mark = state === 'free' ? 'Slot free' : state === 'held' ? 'Slot held' : 'Slot spent';
  return { state, event, mark, observed };
}

export function detentMotion(pose, animate) {
  if (!animate) return 'none';
  switch (pose.event.kind) {
    case 'blocked': return 'hold';
    case 'retired': return 'retract';
    case 'reserved': return 'reserve';
    case 'released': return 'release';
    case 'outcome': return pose.observed ? 'seat' : 'none';
    default: return 'none';
  }
}

// The one line a player reads first. "Arrived" waits for the receiver's own
// record. Until then an observation is only what the host saw.
export function laneVerdict(lane, visibleEvents) {
  const { state, observed } = detentPose(lane, visibleEvents);
  if (state === 'free') return { key: '', text: 'Slot free' };
  if (state === 'held') return { key: lane.slot, text: lane.slot === 'A' ? 'holds the slot' : 'takes the slot' };
  if (state === 'spent') return { key: lane.slot, text: 'released' };
  return { key: observed, text: lane.receipt === observed ? 'arrived' : 'observed' };
}

// The report that was turned away last, in the word its own event recorded.
export function laneStopped(lane, visibleEvents) {
  const verbs = { cancel: 'cancelled', blocked: 'blocked', denied: 'denied', retired: 'retired' };
  const event = visibleEvents.filter(item => item.seq <= lane.seq && Object.hasOwn(verbs, item.kind)).at(-1);
  return event ? { key: event.key, text: verbs[event.kind] } : null;
}

function draw(parent, tag, attrs) {
  const element = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, value);
  parent?.append(element);
  return element;
}
function drawing(id, top = 0) {
  const svg = draw(null, 'svg', { viewBox: '0 ' + top + ' 200 ' + (200 - top), 'aria-hidden': 'true', focusable: 'false' });
  const defs = draw(svg, 'defs', {});
  const metal = (name, stops) => {
    const shade = draw(defs, 'linearGradient', { id: id + '-' + name, x1: 0, y1: 0, x2: .3, y2: 1 });
    stops.forEach((colour, i) => draw(shade, 'stop', { offset: i / (stops.length - 1), 'stop-color': colour }));
    return 'url(#' + id + '-' + name + ')';
  };
  return {
    svg,
    brass: metal('brass', ['#fff0c4', '#e9b868', '#a56a33', '#e2ab60']),
    steel: metal('steel', ['#3d6d86', '#1b3f56', '#0c2032']),
    path: (d, fill, stroke = 'none', width = 1, parent = svg) =>
      draw(parent, 'path', { d, fill, stroke, 'stroke-width': width, 'stroke-linejoin': 'round' }),
  };
}

const faces = { A: ['#ffce7c', '#fff0c4'], B: ['#9cf0ed', '#e4fffd'], C: ['#ff9e73', '#ffd9c4'] };
// Cut the same three outlines as the printed marks, at the size of the seat.
function piece(parent, key, x, y, r, style) {
  const [fill, edge] = faces[key];
  const group = draw(parent, 'g', { class: style });
  const attrs = { fill, stroke: edge, 'stroke-width': 3 };
  if (key === 'B') draw(group, 'circle', { cx: x, cy: y, r, ...attrs });
  else if (key === 'A') draw(group, 'rect', { x: x - r, y: y - r, width: 2 * r, height: 2 * r, rx: 5, ...attrs });
  else draw(group, 'path', { d: `M${x} ${y - r * 1.2}l${r * 1.2} ${r * 1.2}l${-r * 1.2} ${r * 1.2}l${-r * 1.2} ${-r * 1.2}Z`, ...attrs });
  const letter = draw(group, 'text', {
    x, y: y + r * .47, 'text-anchor': 'middle', 'font-size': r * 1.34, 'font-weight': 700, fill: '#101820',
  });
  letter.textContent = key;
  return group;
}

// A slot is a seat with two brass jaws. They close on a booked report and stay
// open over an empty or spent seat, so its state never depends on colour.
export function drawSeat(id, state, key, leaving = '') {
  const { svg, brass, steel, path } = drawing('seat-' + id);
  svg.setAttribute('class', 'seat');
  svg.dataset.state = state;
  path('M26 3H197V174L174 197H3V26Z', steel, '#c39a5f', 3);
  path('M100 14 125 39H161V75L186 100 161 125V161H125L100 186 75 161H39V125L14 100 39 75V39H75Z', 'none', '#8fc1cf40', 2);
  path('M46 46H154V154H46Z', '#020910', '#01050a', 6);
  path('M42 42H158V158H42Z', 'none', state === 'held' ? '#c39a5f' : '#9cf0ed', 3);
  if (state === 'free') path('M62 62H138V138H62Z', 'none', '#9cf0edb0', 3).setAttribute('stroke-dasharray', '9 7.9');
  if (leaving) piece(svg, leaving, 100, 100, 46, 'seat-leaving');
  if (key && state === 'held') piece(svg, key, 100, 100, 46, 'seat-piece');
  if (key && !['held', 'free'].includes(state)) {
    // A plate closes the used seat and carries the print of the report that left.
    path('M50 50H150V150H50Z', '#74899a', '#b9c9d2', 4, draw(svg, 'g', { class: 'seat-cover' }));
    piece(svg, key, 100, 100, 37, 'seat-print');
  }
  for (const side of ['left', 'right']) {
    const jaw = draw(svg, 'g', { class: 'seat-jaw', 'data-jaw': side });
    const shape = draw(jaw, 'g', side === 'right' ? { transform: 'matrix(-1 0 0 1 200 0)' } : {});
    path('M-34 64H40L63 84V116L40 136H-34Z', brass, '#3b2410', 3, shape);
    path('M8 76V124M19 76V124M30 76V124', 'none', '#6b431d', 4, shape);
    path('M57 88V112', 'none', '#fff6da', 3, shape);
  }
  return svg;
}

// The receiver keeps its shutter down until its own final record is due.
export function drawTray(id, receipt, observed = '') {
  const { svg, brass, steel, path } = drawing('tray-' + id, 44);
  const waiting = receipt === 'Pending';
  const key = waiting ? observed : receipt === 'Empty' ? '' : receipt;
  svg.setAttribute('class', 'tray');
  path('M12 62H188V174L166 196H34L12 174Z', steel, '#7fa9b8', 3);
  path('M26 62H174V168L160 182H40L26 168Z', '#020910', '#01050a', 5);
  if (key) piece(svg, key, 100, 118, 43, 'tray-piece');
  if (waiting) {
    const shutter = draw(svg, 'g', { class: 'tray-shutter' });
    for (let y = 70; y < 170; y += 21) path('M29 ' + y + 'H171V' + (y + 15) + 'H29Z', '#24485c', '#5d8495', 1.5, shutter);
  } else if (!key) {
    path('M62 140H138', 'none', '#b4cad4', 5).setAttribute('stroke-dasharray', '14 17');
  }
  path('M4 50H70L82 62H118L130 50H196V70H4Z', brass, '#3b2410', 3);
  return svg;
}

// Between the seat and the tray. A released report waits here, visibly on its
// way, until an event says that somebody saw it arrive.
export function drawChannel(key = '') {
  const channel = document.createElement('div');
  channel.className = 'channel';
  channel.setAttribute('aria-hidden', 'true');
  channel.append(key ? report(key) : document.createElement('i'));
  return channel;
}
