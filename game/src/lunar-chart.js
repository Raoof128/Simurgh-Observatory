import { lunarStops } from './lunar-motion.js';

// The floor lights lead to the working side of each rack. The plan uses metres
// so its north, pilot heading and landing circle agree with the walkable deck.
const circuits = [
  ['relay', 'M-1.6 9.6 -8 4.65', 'Air on local power'],
  ['witness', 'M-7.6 4.15H7.6', 'Key released'],
  ['core', 'M7.93 3.95 4 3.95 .21 -6.48', 'Battery removed'],
];

const plan = `
  <svg viewBox="-17 -17 34 34.5" aria-hidden="true" fill="none" stroke-width=".09">
    <defs>
      <pattern id="luna-grid" width="2" height="2" patternUnits="userSpaceOnUse">
        <path d="M0 2V0H2" stroke="#28516a"/>
      </pattern>
      <g id="luna-servers" fill="#17364a" stroke="#80a8b8">
        <rect x="-13" y="-15.6" width="8" height="1.3"/>
        <path d="M-11.4 -15.6v1.3m1.6 0v-1.3m1.6 0v1.3m1.6 0v-1.3"/>
        <rect x="-16.1" y="-10.4" width="1.3" height="12.8"/>
        <path d="M-16.1 -8.8h1.3m0 1.6h-1.3m0 1.6h1.3m0 1.6h-1.3m0 1.6h1.3m0 1.6h-1.3m0 1.6h1.3"/>
        <path d="M-15.45 -10.4V-14.95H-13M-9 -14.3V-13M-14.8 -4H-14" fill="none"/>
      </g>
    </defs>
    <use href="#luna-servers"/>
    <use href="#luna-servers" transform="scale(-1 1)"/>
    <rect x="-14" y="-13" width="28" height="29" fill="#0c2436" stroke="#e6b66d" stroke-width=".14"/>
    <rect x="-14" y="-13" width="28" height="29" fill="url(#luna-grid)"/>
    <rect x="-13.6" y="-12.6" width="27.2" height="28.2" stroke="#968061" stroke-dasharray=".18 .32"/>
    <g stroke="#9bbdca" transform="translate(0 12)">
      <circle r="3.41" stroke-dasharray=".29 .38" stroke-width=".21"/>
      <path d="M-.94 -1.4v2.8M.94 -1.4v2.8M-.94 0H.94" stroke-width=".23"/>
    </g>
    <path d="M7 13v.55h5V13M8 13.25v.3m1 0v-.3m1 0v.3m1 0v-.3" stroke="#d5b584"/>
    <text x="9.5" y="12.5" fill="#e1cfad" text-anchor="middle" font-size="1.22">5 m</text>
  </svg>`;

function draw(parent, tag, attrs) {
  const el = document.createElementNS(parent.namespaceURI, tag);
  for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, value);
  parent.append(el);
  return el;
}

function label(parent, tag, text) {
  const el = document.createElement(tag);
  el.textContent = text;
  parent.append(el);
  return el;
}

export function renderLunarChart(content, { player, yaw, target, near, jump }) {
  const chart = document.createElement('div');
  chart.className = 'lunar-chart';
  // Only the static plan uses markup. Game text always goes into text nodes.
  chart.innerHTML = plan;
  const svg = chart.querySelector('svg');
  const index = label(chart, 'div', '');
  label(index, 'p', 'Choose a console to move there.');
  const phase = circuits.findIndex(([id]) => id === target);
  circuits.forEach(([id, path, completed], i) => {
    const { name, fx, fz } = lunarStops[id];
    const active = i === phase;
    const done = phase < 0 || i < phase;
    const status = active ? 'Objective' : done ? completed : 'Pending';
    const button = label(index, 'button', '');
    button.type = 'button';
    button.dataset.jump = id;
    if (active) button.setAttribute('aria-current', 'step');
    if (done) button.className = 'complete';
    label(button, 'span', '0' + (i + 1));
    label(button, 'strong', name);
    label(button, 'small', status + (near === id ? ' · Here' : ''));
    button.addEventListener('click', () => jump(id));

    draw(svg, 'path', { d: path, stroke: active ? '#68ebff' : done ? '#58ac9d' : '#b68452',
      'stroke-width': active ? .25 : .15, 'stroke-dasharray': active ? 'none' : '.4 .36' });
    // Keep the numbered pin on top of the housing, clear of the walk-up point.
    const pin = draw(svg, 'g', { class: 'lunar-pin ' + (active ? 'objective' : done ? 'complete' : ''),
      transform: `translate(${fx} ${fz - 1.15})` });
    draw(pin, 'rect', { x: -1.65, y: -1.15, width: 3.3, height: 2.3, rx: .18 });
    draw(pin, 'text', { 'text-anchor': 'middle', y: .6 }).textContent = i + 1;
    draw(pin, 'circle', { r: 2.55, fill: 'transparent' });
    pin.addEventListener('click', () => button.click());
    button.onfocus = button.onpointerenter = () => pin.classList.add('lit');
    button.onblur = button.onpointerleave = () => pin.classList.remove('lit');
  });
  draw(svg, 'path', {
    transform: `translate(${player.x} ${player.z}) rotate(${-yaw * 180 / Math.PI})`,
    d: 'M0 -1.12 .84 .86 0 .48 -.84 .86Z', fill: '#9cf0ed', stroke: '#04121f',
    'stroke-width': .17, 'pointer-events': 'none',
  });
  label(index, 'div', 'Your position').className = 'lunar-position';
  content.replaceChildren(chart);
}
