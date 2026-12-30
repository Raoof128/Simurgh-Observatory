import { glyph } from './glyphs.js';
import { tr } from './locale.js';

const pages = [
  {
    source: 'Docking log', place: 'plane',
    title: 'Welcome back, engineer.',
    body: 'The clamps close around your ship. Through the glass, the Observatory’s twin wings are perfectly still. The next shift is already calling.',
  },
  {
    source: 'Control', place: 'main',
    title: 'One dispatch left.',
    body: 'Control cancelled report A, but A still holds the last slot. The crew need report B to check their life support. Find out why the slot never cleared.',
  },
  {
    source: 'Lunar data centre', place: 'core',
    title: '“Please save C.”',
    body: 'Vesper, the caretaker on the Moon, wants to send a family recording. You recognise your mother’s footsteps. Nobody authorised the transmission.',
    order: 'Meet Vega at the main console.',
  },
];

const turn = 2 * Math.PI;

// A single brass sight carries the three signals. All drawing is decorative.
// The readable story and the way into the station remain available without it.
function drawSight(ctx, radius, page, time) {
  ctx.save();
  ctx.scale(radius, radius);
  const gold = '#edbf77', paper = '#fff2d2', ice = '#9be8e8';
  function arc(r, from, to, ink, width = 1) {
    ctx.strokeStyle = ink;
    ctx.lineWidth = width / radius;
    ctx.beginPath();
    ctx.arc(0, 0, r, from, to);
    ctx.stroke();
  }
  function line(x, y, u, v, ink, width = 1) {
    ctx.strokeStyle = ink;
    ctx.lineWidth = width / radius;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(u, v);
    ctx.stroke();
  }
  arc(.99, 0, turn, '#8f876d75');
  arc(.88, 0, turn, '#d5b67f75');
  for (let i = 0; i < 120; i++) {
    const a = i * turn / 120;
    const x = Math.cos(a), y = Math.sin(a);
    const r = i % 10 === 0 ? .89 : i % 5 === 0 ? .93 : .96;
    line(r * x, r * y, .98 * x, .98 * y, i % 5 ? '#c5ac735c' : gold);
  }
  const start = -turn / 4;
  for (let i = 0; i < pages.length; i++) {
    const a = start + i * turn / pages.length;
    arc(1.026, a + .05, a + turn / pages.length - .05, i === page ? paper : '#b79e7055', 2);
  }
  // The three reports keep their own shape and letter wherever they appear.
  function report(letter, x, y, size, ink) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = '#071827';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.2 / radius;
    ctx.beginPath();
    if (letter === 'A') ctx.rect(-size, -size, 2 * size, 2 * size);
    else if (letter === 'B') ctx.arc(0, 0, 1.1 * size, 0, turn);
    else for (let i = 0; i < 4; i++) ctx.lineTo(1.42 * size * Math.cos(i * turn / 4), 1.42 * size * Math.sin(i * turn / 4));
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    if (letter === 'C') {
      ctx.clip();
      for (let i = -4; i <= 4; i++) if (i) line(i * .3 * size - size, size, i * .3 * size + size, -size, ink + '59');
    }
    ctx.fillStyle = ink;
    ctx.font = '600 ' + 1.25 * size + 'px Outfit, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(letter, 0, .07 * size);
    ctx.restore();
  }
  if (page === 0) {
    // Seven feathers per wing pick up the Observatory's stepped silhouette.
    for (const sign of [-1, 1]) {
      for (let i = 0; i < 7; i++) {
        const reach = sign * (.75 - .063 * i);
        const y = -.37 + i * .138;
        const heel = -.105 + i * .048;
        line(sign * .13, heel, reach, y, i === 0 ? paper : gold, 2.4);
        line(reach, y, reach * .78, y + .071, gold, 1.5);
        line(reach * .78, y + .071, sign * .13, heel, '#d6ac68a3');
      }
    }
    line(0, -.65, 0, .67, '#b29a6b88');
    arc(.155, 0, turn, gold, 2.5);
    arc(.094, 0, turn, ice, 3);
    arc(.044, 0, turn, paper, 3);
  } else if (page === 1) {
    // One slot. A is cancelled and still sits in it. B waits outside.
    for (const s of [-1, 1]) {
      line(-.02, s * .27, .54, s * .27, paper, 3);
      line(.54, s * .27, .54, s * .13, paper, 3);
    }
    line(-.02, -.27, -.02, .27, '#fff2d255', 1.5);
    report('A', .26, 0, .17, gold);
    report('B', -.5, 0, .15, ice);
    for (let i = 0; i < 3; i++) {
      const x = -.27 + i * .075;
      line(x, -.045, x + .035, 0, ice, 2);
      line(x + .035, 0, x, .045, ice, 2);
    }
    for (let i = 0; i < 4; i++) line(.61 + i * .06, 0, .64 + i * .06, 0, '#fff2d288', 1.5);
  } else {
    // The crescent and the cadence of two short groups of footsteps.
    const moon = new Path2D();
    moon.arc(0, -.24, .4, 0, turn);
    moon.moveTo(.54, -.31);
    moon.arc(.14, -.31, .4, 0, turn);
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, -.24, .4, 0, turn);
    ctx.clip();
    ctx.fillStyle = '#eee0bc';
    ctx.fill(moon, 'evenodd');
    ctx.restore();
    report('C', .11, -.27, .13, '#ff9e73');
    for (let i = -48; i <= 48; i++) {
      const x = i * .014;
      const peak = Math.exp(-Math.abs((Math.abs(i) - 5) % 16 - 2) * .39);
      const h = .009 + peak * (.095 + .065 * Math.sin(i * 73));
      line(x, .42 - h, x, .42 + h, '#ff9e73', 1.6);
    }
  }
  const pointer = start + .17 + time * .042 + page * turn / 3;
  arc(.824, pointer, pointer + .16, ice, 2);
  ctx.restore();
}

export function showStarBrief(host, motion, reduced, finish, behind) {
  const events = new AbortController();
  const { signal } = events;
  let page = 0, frame = 0, last = 0, elapsed = 0;
  host.replaceChildren();
  host.hidden = false;
  host.setAttribute('aria-label', tr('Arrival briefing'));
  // The deck is already there behind the story. Nothing can reach it yet.
  if (behind) behind.inert = true;
  function add(parent, tag, name, text = '') {
    const node = document.createElement(tag);
    node.className = name;
    node.textContent = text;
    parent.append(node);
    return node;
  }
  const canvas = add(host, 'canvas', 'brief-sky');
  canvas.setAttribute('aria-hidden', 'true');
  const ctx = canvas.getContext('2d');
  const stage = add(host, 'div', 'brief-stage');
  const sight = add(stage, 'div', 'brief-sight');
  sight.hidden = !ctx;
  const script = add(stage, 'div', 'brief-script');
  script.setAttribute('aria-live', 'polite');
  script.setAttribute('aria-atomic', 'true');
  script.setAttribute('role', 'region');
  script.setAttribute('aria-label', tr('Dispatch story'));
  script.id = 'brief-story';
  const source = add(script, 'div', 'brief-source');
  const mark = add(source, 'span', 'brief-mark');
  const origin = add(source, 'span', '');
  const steps = add(source, 'span', 'brief-steps');
  steps.setAttribute('role', 'img');
  for (let i = 0; i < pages.length; i++) add(steps, 'i', '');
  const heading = add(script, 'h2', 'brief-heading');
  const body = add(script, 'p', 'brief-story');
  const order = add(script, 'p', 'brief-order');
  const controls = add(host, 'nav', 'brief-controls');
  controls.setAttribute('aria-label', tr('Briefing controls'));
  const back = add(controls, 'button', 'brief-back', tr('Go back'));
  const next = add(controls, 'button', 'brief-next prime', tr('Next'));
  next.setAttribute('aria-describedby', script.id);
  const enter = add(controls, 'button', 'brief-enter', tr('Enter station'));
  enter.id = 'brief-finish';
  for (const button of [back, next, enter]) button.type = 'button';

  const stars = Array.from({ length: 840 }, (_, i) => ({
    x: (i * .61803399) % 1,
    y: (i * .41421356) % 1,
    depth: .2 + .8 * ((i * .292893) % 1),
  }));
  let width, height, density, radius, cx, cy;
  function paint() {
    if (!ctx || !width || !height) return;
    ctx.setTransform(density, 0, 0, density, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const count = Math.min(stars.length, Math.ceil(width * height / 1330));
    for (let i = 0; i < count; i++) {
      const star = stars[i];
      const x = (star.x * width + elapsed * star.depth * 2.2) % width;
      const y = (star.y * height + elapsed * star.depth * .43) % height;
      const size = .38 + 1.22 * star.depth;
      ctx.globalAlpha = .12 + .64 * star.depth ** 3;
      ctx.fillStyle = i % 7 ? '#c7e0f2' : '#ffdb99';
      ctx.fillRect(x, y, size, size);
    }
    ctx.globalAlpha = 1;
    if (radius > 0) {
      ctx.save();
      ctx.translate(cx, cy);
      drawSight(ctx, radius, page, elapsed);
      ctx.restore();
    }
  }
  function layout() {
    // With large system type, let keyboard users scroll the story separately
    // while all three navigation controls remain in reach.
    script.tabIndex = script.scrollHeight > script.clientHeight ? 0 : -1;
    const outer = host.getBoundingClientRect();
    const dial = sight.getBoundingClientRect();
    width = outer.width;
    height = outer.height;
    density = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(2200000 / Math.max(1, width * height)));
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    radius = Math.min(dial.width, dial.height) * .47;
    cx = dial.left - outer.left + dial.width / 2;
    cy = dial.top - outer.top + dial.height / 2;
    paint();
  }
  function tick(now) {
    if (signal.aborted) return;
    if (now - last >= 1000 / 30) {
      elapsed += Math.min(.08, (now - last) / 1000);
      last = now;
      paint();
    }
    frame = requestAnimationFrame(tick);
  }
  function display(index) {
    if (index < 0 || index >= pages.length) return;
    page = index;
    const item = pages[page];
    mark.replaceChildren(glyph(item.place));
    origin.textContent = tr(item.source);
    steps.setAttribute('aria-label', tr('Page {0} of {1}', page + 1, pages.length));
    [...steps.children].forEach((step, i) => step.classList.toggle('on', i === page));
    heading.textContent = tr(item.title);
    body.textContent = tr(item.body);
    order.textContent = item.order ? tr(item.order) : '';
    order.hidden = !item.order;
    const focused = document.activeElement;
    back.disabled = page === 0;
    next.hidden = page === pages.length - 1;
    // The last page has one way on, so the way in becomes the main button.
    enter.classList.toggle('prime', next.hidden);
    script.scrollTop = 0;
    if (focused === next && next.hidden) enter.focus();
    if (focused === back && back.disabled) next.focus();
    layout();
  }
  function cleanup() {
    if (signal.aborted) return;
    events.abort();
    cancelAnimationFrame(frame);
    host.hidden = true;
    host.replaceChildren();
    if (behind) behind.inert = false;
  }
  enter.addEventListener('click', () => { cleanup(); finish(); }, { signal, once: true });
  back.addEventListener('click', () => display(page - 1), { signal });
  next.addEventListener('click', () => display(page + 1), { signal });
  host.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return;
    if (event.repeat && ['Enter', ' ', 'ArrowRight', 'ArrowLeft'].includes(event.key)) {
      event.preventDefault();
    } else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      display(page + (event.key === 'ArrowRight' ? 1 : -1));
    }
  }, { signal });
  window.addEventListener('resize', layout, { signal });
  display(0);
  next.focus({ preventScroll: true });
  function syncMotion() {
    // Keep the current page and star positions when the OS preference changes.
    if (reduced()) {
      cancelAnimationFrame(frame);
      frame = 0;
    } else if (ctx && !frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  motion.addEventListener('change', syncMotion, { signal });
  syncMotion();
  return cleanup;
}
