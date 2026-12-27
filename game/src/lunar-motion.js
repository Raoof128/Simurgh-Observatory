// All distances are metres. The consoles face +Z and the pilot looks down
// -Z at yaw zero. Keep the deck independent of the Observatory's moving locks.
const radius = .32, halfWidth = 1.65, halfDepth = 1.15;
const left = -14 + radius, right = 14 - radius;
const back = -13 + radius, front = 16 - radius;
const gap = 1e-6;
const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
const finite = p => Number.isFinite(p?.x) && Number.isFinite(p?.z);
const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const stop = (name, x, z) => Object.freeze({
  name, x, z: z + 2.45, fx: x, fz: z + halfDepth, yaw: 0, pitch: -.18,
});

export const lunarStops = Object.freeze({
  relay: stop('Uplink relay', -8, 2),
  witness: stop('Witness recorders', 8, 2),
  core: stop('Vesper core', 0, -9),
});

const racks = Object.entries(lunarStops).map(([id, { fx, fz }]) => ({
  id, x: fx, l: fx - halfWidth, r: fx + halfWidth, n: fz - 2 * halfDepth, f: fz,
}));

function onDeck(p) {
  if (!finite(p) || p.x < left || p.x > right || p.z < back || p.z > front) return false;
  for (const b of racks) {
    const x = p.x - clamp(p.x, b.l, b.r), z = p.z - clamp(p.z, b.n, b.f);
    if (x * x + z * z < radius * radius - 1e-10) return false;
  }
  return true;
}

// Sweep the pilot's circular footprint, including the rounded rack corners.
// Testing only the endpoint would allow a long frame to skip an entire rack.
function sweep(p, dx, dz, normal) {
  const a = dx * dx + dz * dz;
  if (!a) return Infinity;
  let hit = Infinity;
  function contact(t, nx, nz) {
    if (t >= -1e-10 && t < hit) {
      hit = Math.max(0, t);
      if (normal) { normal.x = nx; normal.z = nz; }
    }
  }
  if (dx) contact(((dx > 0 ? right : left) - p.x) / dx, -Math.sign(dx), 0);
  if (dz) contact(((dz > 0 ? front : back) - p.z) / dz, 0, -Math.sign(dz));
  for (const b of racks) {
    if (Math.max(p.x, p.x + dx) < b.l - radius || Math.min(p.x, p.x + dx) > b.r + radius ||
        Math.max(p.z, p.z + dz) < b.n - radius || Math.min(p.z, p.z + dz) > b.f + radius) continue;
    if (dx) {
      const t = ((dx > 0 ? b.l - radius : b.r + radius) - p.x) / dx;
      const z = p.z + dz * t;
      if (z >= b.n && z <= b.f) contact(t, -Math.sign(dx), 0);
    }
    if (dz) {
      const t = ((dz > 0 ? b.n - radius : b.f + radius) - p.z) / dz;
      const x = p.x + dx * t;
      if (x >= b.l && x <= b.r) contact(t, 0, -Math.sign(dz));
    }
    for (const cx of [b.l, b.r]) for (const cz of [b.n, b.f]) {
      const x = p.x - cx, z = p.z - cz;
      const dot = dx * x + dz * z;
      const c = x * x + z * z - radius * radius, disc = dot * dot - a * c;
      // The discriminant divided by a is squared penetration. A tangent
      // at the side of a rack must remain clear despite roundoff.
      if (dot >= 0 || disc <= 1e-11 * a) continue;
      // This form of the near root remains accurate at very small separations.
      const t = c / (-dot + Math.sqrt(disc));
      contact(t, (x + t * dx) / radius, (z + t * dz) / radius);
    }
  }
  return hit;
}

export function clearOnMoon(a, b) {
  return onDeck(a) && onDeck(b) && sweep(a, b.x - a.x, b.z - a.z) >= 1 - 1e-10;
}

export function moveOnMoon(player, dx, dz) {
  if (!onDeck(player) || !Number.isFinite(dx) || !Number.isFinite(dz)) return;
  const normal = { x: 0, z: 0 };
  // A fixed upper bound also prevents unbounded work at an exact corner.
  for (let pass = 0; pass < 4; pass++) {
    const length = Math.hypot(dx, dz);
    if (length < 1e-9 || !Number.isFinite(length)) break;
    if (length > 64) { dx *= 64 / length; dz *= 64 / length; }
    const hit = sweep(player, dx, dz, normal);
    const t = hit >= 1 ? 1 : Math.max(0, hit - gap / Math.min(64, length));
    player.x = clamp(player.x + dx * t, left, right);
    player.z = clamp(player.z + dz * t, back, front);
    if (t === 1) break;
    const inward = dx * normal.x + dz * normal.z;
    dx = (dx - normal.x * inward) * (1 - t);
    dz = (dz - normal.z * inward) * (1 - t);
  }
}

export function nearOnMoon(player, yaw) {
  if (!onDeck(player) || !Number.isFinite(yaw)) return null;
  for (const b of racks) {
    // Reach the panel from its front, including either end of the face.
    const dx = clamp(player.x, b.x - 1.1, b.x + 1.1) - player.x;
    const dz = b.f - player.z, d = Math.hypot(dx, dz);
    if (dz < 0 && d <= 2.2 && -Math.sin(yaw) * dx - Math.cos(yaw) * dz >= .4 * d) return b.id;
  }
  return null;
}

const corners = [];
for (const b of racks) {
  for (const x of [b.l - .4, b.r + .4]) {
    for (const z of [b.n - .4, b.f + .4]) corners.push({ x, z });
  }
}

function passesPilot(a, b, player) {
  const x = b.x - a.x, z = b.z - a.z;
  const t = clamp(((player.x - a.x) * x + (player.z - a.z) * z) / (x * x + z * z || 1), 0, 1);
  return Math.hypot(a.x + t * x - player.x, a.z + t * z - player.z) < .62;
}

function nextBend(p, goal, player) {
  // A person can step into Vega's space. Let her move back out in that case.
  const crowded = distance(p, player) < .62;
  const visible = (a, b) => clearOnMoon(a, b) && (crowded || !passesPilot(a, b, player));
  if (visible(p, goal)) return goal;
  // Only pay for pathfinding when switching shoulders or rounding a console.
  // Eight temporary bends let Vega walk around the pilot rather than through.
  const points = [p, goal, ...corners];
  for (let i = 0; i < 8; i++) {
    const angle = Math.PI * i / 4;
    const bend = { x: player.x + .78 * Math.cos(angle), z: player.z + .78 * Math.sin(angle) };
    if (onDeck(bend)) points.push(bend);
  }
  const cost = points.map(() => Infinity), done = [], first = [];
  cost[0] = 0;
  for (let k = 0; k < points.length; k++) {
    let best = Infinity, i = -1;
    for (let j = 0; j < points.length; j++) {
      if (!done[j] && cost[j] < best) { best = cost[j]; i = j; }
    }
    if (i < 0) break;
    if (i === 1) return first[i];
    done[i] = true;
    for (let j = 1; j < points.length; j++) {
      if (done[j]) continue;
      const candidate = best + distance(points[i], points[j]);
      if (candidate < cost[j] && visible(points[i], points[j])) {
        cost[j] = candidate;
        first[j] = first[i] ?? points[j];
      }
    }
  }
  return p;
}

function shoulder(player, heading, aspect, side) {
  const sin = Math.sin(heading), cos = Math.cos(heading);
  const narrow = aspect < 1;
  const offsets = narrow ? [[.46, 1.55], [.36, .9]] : [[.91, 1.3], [.65, .89]];
  offsets.push([.91, .46], [.88, 0], [.66, .1], [.7, -.45], [.4, -.78]);
  for (const [lateral, ahead] of offsets) {
    for (const sign of [side, -side]) {
      const x = player.x + sign * lateral * cos - ahead * sin;
      const z = player.z - sign * lateral * sin - ahead * cos;
      if (clearOnMoon(player, { x, z })) return { x, z, side: sign };
    }
  }
  // In a deck corner facing outward, a point inward is the only safe option.
  return { x: player.x - Math.sign(player.x), z: player.z - Math.sign(player.z), side };
}

export function createLunarEscort(root) {
  const p = root.position;
  const pilot = { x: 0, y: 1.6, z: 0, looking: false };
  root.userData ??= {};
  root.userData.pilot = pilot;
  let goal, heading;

  function attend(player, yaw) {
    pilot.x = player.x;
    pilot.z = player.z;
    const d = distance(p, player);
    const dot = (player.x - p.x) * Math.sin(yaw) + (player.z - p.z) * Math.cos(yaw);
    pilot.looking = d > .01 && dot > (pilot.looking ? .93 : .975) * d && clearOnMoon(p, player);
  }

  function reset(player, yaw, aspect = 1.78) {
    if (!onDeck(player) || !Number.isFinite(yaw)) return;
    heading = yaw;
    goal = shoulder(player, yaw, aspect, 1);
    p.x = goal.x;
    p.y = 0;
    p.z = goal.z;
    root.rotation.y = Math.atan2(player.x - p.x, player.z - p.z);
    pilot.looking = false;
    attend(player, yaw);
  }

  function update(dt, player, yaw, aspect = 1.78) {
    if (!onDeck(player) || !Number.isFinite(yaw) || !Number.isFinite(dt) || dt <= 0) return 0;
    if (!goal) { reset(player, yaw, aspect); return 0; }
    const step = Math.min(dt, .1);
    // Keep the shoulder fixed in world space on a head turn. Otherwise the
    // pilot can never meet Vega's gaze, as the target always turns away.
    if (distance(player, pilot) > 1e-6) {
      attend(player, yaw);
      if (!pilot.looking) heading = yaw;
      goal = shoulder(player, heading, aspect, goal.side);
    }
    const bend = nextBend(p, goal, player), d = distance(p, bend);
    const travelled = Math.min(d, 5.4 * step);
    const dx = bend.x - p.x, dz = bend.z - p.z;
    if (d > 0) {
      p.x += dx * travelled / d;
      p.z += dz * travelled / d;
    }
    attend(player, yaw);
    const speed = travelled / step;
    const face = pilot.looking || speed < .6
      ? Math.atan2(player.x - p.x, player.z - p.z) : Math.atan2(dx, dz);
    const turn = face - root.rotation.y;
    root.rotation.y += Math.atan2(Math.sin(turn), Math.cos(turn)) * (1 - Math.exp(-9 * step));
    return speed;
  }
  update.reset = reset;
  return update;
}
