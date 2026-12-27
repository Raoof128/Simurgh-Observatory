import { stations, available } from './stations.js';
import { logs } from './logs.js';

// SVG coordinates are deck metres, with the window at negative Z. The side and
// height only place the callout. Each pin uses the station's actual facing point.
const labels = [
  ['rail', -1, -6.9],
  ['gate', -1, -2.45],
  ['archive', 1, -4.9],
  ['recorder', -1, 2],
  ['main', 1, 4],
  ['orrery', 1, -.45],
  ['fuel', -1, 6.45],
  ['plane', -1, 10.9],
  ['rover', 1, 8.45],
];

// Only fixed drawing instructions enter this template. All game-state labels
// are created as text nodes, and the native buttons own all travel actions.
const engraving = `
  <svg viewBox="-20 -9 40 24" aria-hidden="true" fill="none"
       stroke-linejoin="round" stroke-linecap="round" stroke-width=".055">
    <defs>
      <pattern id="deck-grid" patternUnits="userSpaceOnUse" width="1" height="1">
        <path d="M0 1V0H1" stroke="#4085a5" stroke-opacity=".24"/>
      </pattern>
      <pattern id="deck-hatch" patternUnits="userSpaceOnUse" width=".45" height=".45">
        <path d="M0 .45 .45 0" stroke="#f27455" stroke-width=".19"/>
      </pattern>
      <g id="deck-side">
        <path d="M0-7.72H6.95L8.36-6.31V3.6L8.1 4.1V13L7 14.1H0" stroke="#94744b"/>
        <path d="M0-7.35H7L8-6.35V3.6L7.75 4.2V12.9L6.9 13.75H0" stroke="#e6b66d" stroke-width=".1"/>
        <path d="M8-5.7H7.7V-3.7H8M7.75 4.85H7.5V12.6L6.6 13.5H3" stroke="#4086ab"/>
        <path d="M.85-7.34H6.92" stroke="#88ecff" stroke-width=".15"/>
        <path d="M1.2-7.1H6.8L7.75-6.15M1.2-6.96H6.68" stroke="#5b99ae"/>
        <path d="M3.1-5.56H4.9V-5H3.1ZM4.5 3.6H8V4.2H4.5Z" fill="#30516a" stroke="#a5c5ce"/>
        <path d="M4.8 3.91H7.65M5.8 3.6V4.2M6.7 3.6V4.2" stroke="#9a815e"/>
        <path d="M7.6-2.5H7L6.8-2.3V.3L7 .5H7.6Z" stroke="#ad9264" fill="#183242"/>
        <path d="M7.1-2.23H7.35V.23H7.1ZM7-1.96H7.55M7-.05H7.55" stroke="#75a6b9"/>
        <path d="M1.65-1.6H4.95L5.65-.9V1.2L4.92 1.93H3L2.45 2.48V4.6L1.7 5.35V8.55
          M4.95-1.6V-3.6L5.7-4.35V-6M2.1 10H6V12.72H3.7" stroke="#578499" opacity=".55"/>
        <path d="M-0 8.65C1.9 8.34 4.97 10.13 5 11.17Q4.98 12.15 .45 12.21Z"
              stroke="#c5b593" fill="#1c425d"/>
        <path d="M1 9C2.5 9.65 4.62 10.14 4.75 11.25Q4 11.9 1 11.95
          M1 10.98Q3.6 11.7 4.51 11.25M2.8 9.78V11.98M1.58 9.45V12" stroke="#8eb3c2"/>
        <path d="M1.5 12H2.76M4.74 11.1H4.94" stroke="#ffd288" stroke-width=".11"/>
      </g>
    </defs>

    <path d="M-7-7.35H7L8-6.35V3.6L7.75 4.2V12.9L6.9 13.75H-6.9L-7.75 12.9V4.2L-8 3.6V-6.35Z"
          fill="#0c2436"/>
    <path d="M-8-3.7V-6.35L-7-7.35H7L8-6.35V-3.7Z" fill="#15384b"/>
    <path d="M-7.75 4.2H7.75V12.9L6.9 13.75H-6.9L-7.75 12.9Z" fill="#091c2b"/>
    <path d="M-8.4-7.75H8.4V14.1H-8.4Z" fill="url(#deck-grid)"/>
    <path d="M-8-3.7H8M-4.5 3.9H4.5" stroke="#8399a3" stroke-dasharray=".28 .23"/>
    <use href="#deck-side"/>
    <use href="#deck-side" transform="scale(-1 1)"/>

    <g transform="translate(0 -1.6)" stroke="#deb16c">
      <circle r="1.6" fill="#173953" stroke-width=".1"/>
      <circle r="1.83" stroke-dasharray=".045 .115" stroke-width=".13"/>
      <circle r="1.32" stroke="#6ebaeb"/>
      <path d="M0-1.18 .19-.48 .8-.8 .48-.19 1.18 0 .48.19 .8.8 .19.48 0 1.18
        -.19.48-.8.8-.48.19-1.18 0-.48-.19-.8-.8-.19-.48Z" fill="#a77e44"/>
      <circle r=".23" fill="#ffdf93"/>
      <path d="M-.9 1.04H.9V1.6H-.9Z" fill="#102533"/>
    </g>
    <g stroke="#99b9c8" fill="#172f43">
      <rect x="-6.8" y="5.9" width="1.6" height="1.4" rx=".08"/>
      <path d="M-6.57 6.12H-5.43V6.98H-6.57ZM-6.4 7.3V7.57H-5.6V7.3"/>
      <rect x="3.8" y="5.85" width="1.6" height="1.3" rx=".31"/>
      <path d="M4.05 6.35H5.15V6.95H4.05ZM3.81 6.14V6.9M5.39 6.14V6.9" stroke-width=".13"/>
    </g>
    <path d="M0 6.61Q1.4 7.72 1.18 11.14Q1.12 12.33 0 13.26Q-1.12 12.33-1.18 11.14
      Q-1.4 7.72 0 6.61Z" fill="#203b52" stroke="#e4ca98" stroke-width=".08"/>
    <path d="M0 7Q1.05 7.84 .85 9Q0 9.67-.85 9Q-1.05 7.84 0 7Z" stroke="#9ccad7" fill="#0b1828"/>
    <path d="M-.62 9.4Q-.28 11.28 0 12.99Q.28 11.28 .62 9.4M-.73 8.09Q0 7.65 .73 8.09"
          stroke="#d6a85f"/>
    <path d="M-.9 9.71V10.87M.9 9.71V10.87" stroke="#acf5ff" stroke-dasharray=".28 .14" stroke-width=".13"/>
    <g class="chart-scale" stroke="#ab8c5c">
      <path d="M13 12V12.35H18V12M14 12.15V12.35M15 12.15V12.35M16 12.15V12.35M17 12.15V12.35"/>
      <text x="15.5" y="11.65" fill="#beae8b" stroke="none" text-anchor="middle" font-size=".55" letter-spacing=".12">5 M</text>
    </g>
  </svg>`;

function draw(parent, tag, attrs) {
  const el = document.createElementNS(parent.namespaceURI, tag);
  for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, value);
  parent.append(el);
  return el;
}

function stationStatus(id, locked, target, near, found) {
  if (locked) return 'Sealed';
  if (id === target) return id === near ? 'Objective · Here' : 'Objective';
  if (id === near) return 'You are here';
  if (found.has(id)) return id === 'plane' ? 'Fly · Log read' : 'Log read';
  if (id === 'plane') return 'Fly + log';
  return logs[id] ? 'Flight log' : stations[id].lab ? 'Lab' : id === 'rover' ? 'Hangar' : 'Gallery';
}

export function renderChart(content, { player, yaw, target, near, found, breach, jump }) {
  const chart = document.createElement('div');
  chart.className = 'deck-chart';
  const face = document.createElement('div');
  face.className = 'chart-face';
  face.innerHTML = engraving;
  const svg = face.querySelector('svg');
  if (breach) {
    draw(svg, 'rect', { x: -8, y: -3.89, width: 16, height: .38,
      fill: 'url(#deck-hatch)', stroke: '#ff946e' });
  }

  const index = document.createElement('div');
  index.className = 'chart-index';
  labels.forEach(([id, side, y], i) => {
    const { name, fx, fz } = stations[id];
    const item = document.createElement('button');
    item.type = 'button';
    item.dataset.jump = id;
    item.disabled = !available(id, breach);
    const state = item.disabled ? 'sealed' : id === target ? 'target' : id === near ? 'here' : '';
    item.className = (side < 0 ? 'port ' : 'starboard ') + state;
    item.style.top = ((y + 9) / 24 * 100) + '%';
    const number = document.createElement('span');
    number.textContent = String(i + 1).padStart(2, '0');
    number.setAttribute('aria-hidden', 'true');
    const caption = document.createElement('small');
    caption.textContent = stationStatus(id, item.disabled, target, near, found);
    item.append(number, name, caption);
    item.addEventListener('click', () => jump(id));
    index.append(item);

    const pin = draw(svg, 'g', { class: 'chart-pin ' + state });
    const bend = side * Math.max(2, 8.85 - Math.abs(y - fz));
    draw(pin, 'path', { class: 'chart-leader', d: `M${fx} ${fz}H${bend}L${side * 8.85} ${y}H${side * 10.4}` });
    draw(pin, 'circle', { cx: fx, cy: fz, r: .65 });
    draw(pin, 'text', { x: fx, y: fz + .24, 'text-anchor': 'middle' }).textContent = i + 1;
    if (!item.disabled) {
      // The map pin is a larger pointer target for the same keyboard-accessible button.
      draw(pin, 'circle', { cx: fx, cy: fz, r: 1.18, fill: 'transparent', stroke: 'none' });
      pin.addEventListener('click', () => item.click());
      item.onfocus = item.onpointerenter = () => pin.classList.add('lit');
      item.onblur = item.onpointerleave = () => pin.classList.remove('lit');
    }
  });

  // Three's camera turns toward negative X for positive yaw, opposite SVG rotation.
  draw(svg, 'path', {
    class: 'chart-position', transform: `translate(${player.x} ${player.z}) rotate(${-yaw * 180 / Math.PI})`,
    d: 'M0-.69 .46.51 0 .27-.46.51Z', stroke: '#03121b', 'stroke-width': .09,
  });
  const key = document.createElement('div');
  key.className = 'chart-key';
  const you = document.createElement('span');
  you.textContent = 'You';
  const hint = document.createElement('span');
  hint.textContent = breach ? 'Lab crossing sealed' : 'Choose a station to move there.';
  if (breach) hint.className = 'sealed';
  key.append(you, hint);
  chart.append(face, index, key);
  content.replaceChildren(chart);
}
