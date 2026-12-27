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

function draw(parent, tag, attrs) {
  const element = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, value);
  parent?.append(element);
  return element;
}

// One calibrated silhouette per side. The brass shoe grips the booked slot,
// the moving disc represents a release, and only an observation seats it.
function machine(side, pose, slot) {
  const svg = draw(null, 'svg', { viewBox: '0 0 320 112', 'aria-hidden': 'true', focusable: 'false' });
  const defs = draw(svg, 'defs', {});
  function metal(name, stops) {
    const id = 'gate-' + side + '-' + name;
    const shade = draw(defs, 'linearGradient', { id, x1: 0, y1: 0, x2: .24, y2: 1 });
    stops.forEach((colour, i) => draw(shade, 'stop', {
      offset: i / (stops.length - 1), 'stop-color': colour,
    }));
    return 'url(#' + id + ')';
  }
  const brass = metal('brass', ['#8a4d29', '#ffe1a9', '#cc9957', '#81512e', '#dea25c']);
  const steel = metal('steel', ['#6798a7', '#20445b', '#102538', '#091823']);
  const light = '#ffdda0', ink = '#040d17', ice = '#8ee9e7';
  const path = (parent, d, fill, stroke = 'none', width = 1) =>
    draw(parent, 'path', { d, fill, stroke, 'stroke-width': width, 'stroke-linejoin': 'round' });
  const ring = (parent, cx, r, fill, stroke = 'none', width = 1) =>
    draw(parent, 'circle', { cx, cy: 56, r, fill, stroke, 'stroke-width': width });

  // The recessed guide ends short of the tray. A disc at the last stop on
  // the guide has left its host, but the receiver has yet to observe it.
  path(svg, 'M66 25H219L235 36H300V76H235L219 87H66Z', steel, '#547286');
  path(svg, 'M74 36H225V76H74Z', ink, '#020811', 3);
  path(svg, 'M96 34H222M96 78H222', 'none', brass, 3);
  path(svg, 'M116 47L125 56L116 65 M131 47L140 56L131 65', 'none', '#6e929f', 3);
  path(svg, 'M106 30H216M106 82H216', 'none', '#abc5c8').setAttribute('stroke-dasharray', '2 8');
  path(svg, 'M235 20H296L309 34V78L296 93H235L222 78V34Z', steel, brass, 3);
  path(svg, 'M239 27H293L301 36V78L293 85H239L231 78V36Z', ink, '#50758a');
  path(svg, 'M232 56V74L242 84H290L300 74V56', 'none', pose.observed ? ice : brass, 5);
  if (!pose.observed) {
    path(svg, 'M249 57H283', 'none', '#7c9ca9', 3).setAttribute('stroke-dasharray', '7 6');
  }

  ring(svg, 65, 49, steel, brass, 3);
  ring(svg, 65, 44, ink, '#0b1925', 2);
  ring(svg, 65, 40, 'none', brass, 5).setAttribute('stroke-dasharray', '2 6.38');
  ring(svg, 65, 34, '#0b2233', '#597589', 2);
  const free = pose.state === 'free';
  if (free) {
    ring(svg, 65, 25, ink, ice, 3);
    path(svg, 'M60 46L72 56L60 66', 'none', ice, 3);
  } else {
    path(svg, 'M65 27L94 56L65 85L36 56Z', ink, brass, 2);
  }

  // Draw the retreating A only for the actual retirement. It disappears
  // into its own pocket, never down the delivery rail.
  const retract = pose.event.kind === 'retired';
  if (!free || retract) {
    const token = draw(svg, 'g', { class: 'detent-token' });
    const key = free ? pose.event.key : slot;
    const colour = key === 'B' ? ice : light;
    ring(token, 65, 25, key === 'A' ? brass : '#57bcbf', colour, 2);
    ring(token, 65, 20, tokenFace(key), ink, 1.5);
    const letter = draw(token, 'text', {
      x: 65, y: 66, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 650, fill: ink,
    });
    letter.textContent = key;
  }

  const shoe = draw(svg, 'g', { class: 'detent-shoe' });
  path(shoe, 'M45 4H85L77 13V24L69 32H61L53 24V13Z', brass, light, 1.5);
  path(shoe, 'M47 5H83M57 16H73M57 21H73', 'none', ink, 2);
  path(svg, 'M45 108H85L77 99V88L69 80H61L53 88V99Z', steel, brass, 2);
  return svg;
}

function tokenFace(key) {
  return key === 'A' ? '#f4c983' : '#9ce5df';
}

export function renderDetent(wing, lane, side, events, animate) {
  const pose = detentPose(lane, events);
  const { key, kind, seq } = pose.event;
  wing.classList.add('detent');
  Object.assign(wing.dataset, {
    seq, state: pose.state, inbox: lane.receipt, motion: detentMotion(pose, animate),
  });
  const header = wing.querySelector('.mission-wing');
  const policy = header.lastChild;
  const counter = document.createElement('span');
  counter.className = 'detent-counter';
  counter.textContent = '#' + seq;
  policy.replaceWith(counter);
  const mark = document.createElement('strong');
  mark.className = 'detent-mark';
  mark.textContent = pose.mark;
  const summary = document.createElement('span');
  summary.className = 'detent-event';
  const verb = kind === 'outcome' ? pose.event.status : kind === 'cancel' ? 'cancelled' : kind;
  summary.textContent = key + ' ' + verb;
  header.after(mark, summary);
  header.after(machine(side, pose, lane.slot));

  const details = document.createElement('details');
  const heading = document.createElement('summary');
  heading.textContent = 'Events';
  const name = document.createElement('div');
  name.className = 'detent-policy';
  name.append(policy);
  details.append(heading, name, wing.querySelector('.mission-log'));
  const raw = wing.querySelector('.mission-raw');
  if (raw) details.append(raw);
  wing.append(details);
}
