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
  // Land within reach with the enamel title clear of the compass.
  name, x, z: z + 3.08, fx: x, fz: z + halfDepth, yaw: 0, pitch: -.035,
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
  const face = 1.1, reach = 2.2 + 1e-10;
  for (const b of racks) {
    const x = player.x - b.x, z = player.z - b.f;
    // Measure reach at the lip, but allow aim anywhere on the recessed face.
    // A close pilot looking at the centre can be well off the nearest switch.
    if (z <= 0 || z > reach) continue;
    const beyond = Math.max(0, Math.abs(x) - face);
    if (beyond * beyond + z * z > reach * reach) continue;
    // Leave just under half a portrait view on either side of the controls.
    const heading = Math.atan2(Math.sin(yaw), Math.cos(yaw));
    if (heading >= Math.atan2(x - face, z + .2) - .4 &&
        heading <= Math.atan2(x + face, z + .2) + .4) return b.id;
  }
  return null;
}

const corners = [];
for (const b of racks) {
  for (const x of [b.l - .4, b.r + .4]) {
    for (const z of [b.n - .4, b.f + .4]) corners.push({ x, z });
  }
}

const clearance = .62;
function passesPilot(a, b, player, separation) {
  const x = b.x - a.x, z = b.z - a.z;
  const t = clamp(((player.x - a.x) * x + (player.z - a.z) * z) / (x * x + z * z || 1), 0, 1);
  return Math.hypot(a.x + t * x - player.x, a.z + t * z - player.z) < separation;
}

const ring = Array.from({ length: 8 }, (_, i) => ({
  x: .78 * Math.cos(Math.PI * i / 4), z: .78 * Math.sin(Math.PI * i / 4),
}));

function routeBuffers(p, goal) {
  // Keep the same nodes and search buffers for the whole walk.
  const points = [p, goal, ...corners, ...ring.map(() => ({ x: 0, z: 0 }))];
  return {
    points, cost: new Float64Array(points.length),
    done: new Uint8Array(points.length), first: new Array(points.length),
  };
}

function nextBend(route, player) {
  const { points, cost, done, first } = route;
  const p = points[0], goal = points[1];
  if (p.x === goal.x && p.z === goal.z) return goal;
  // If the pilot enters Vega's space, the first leg can lead back out
  // but must never cut any closer. Later legs need the full clearance.
  const separation = Math.min(clearance, distance(p, player));
  const visible = (a, b) => !passesPilot(a, b, player, a === p ? separation - 1e-8 : clearance) &&
    clearOnMoon(a, b);
  if (visible(p, goal)) return goal;
  // Eight bends let Vega walk around the pilot when switching shoulders.
  done.fill(0);
  for (let i = 0; i < ring.length; i++) {
    const index = 2 + corners.length + i, bend = points[index];
    bend.x = player.x + ring[i].x;
    bend.z = player.z + ring[i].z;
    if (!onDeck(bend)) done[index] = 1;
  }
  cost.fill(Infinity);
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

const fallback = [[.91, .46], [.88, 0], [.66, .1], [.7, -.45], [.4, -.78]];
const portrait = [[.46, 1.55], [.36, .9], ...fallback];
const landscape = [[.91, 1.3], [.65, .89], ...fallback];

function framingFor(aspect, current = landscape) {
  if (!Number.isFinite(aspect) || aspect <= 0) return current;
  return aspect < 1 ? portrait : landscape;
}

function shoulder(player, heading, offsets, goal) {
  const sin = Math.sin(heading), cos = Math.cos(heading);
  for (const [lateral, ahead] of offsets) {
    for (let i = 0; i < 2; i++) {
      const sign = i ? -goal.side : goal.side;
      goal.x = player.x + sign * lateral * cos - ahead * sin;
      goal.z = player.z - sign * lateral * sin - ahead * cos;
      if (clearOnMoon(player, goal)) {
        goal.side = sign;
        return;
      }
    }
  }
  // In a deck corner facing outward, a point inward is the only safe option.
  goal.x = player.x - Math.sign(player.x);
  goal.z = player.z - Math.sign(player.z);
}

// Project both strides onto the line joining the previous footprints.
// Staying on the same side of the tangent keeps the entire stride clear
// when the pilot and Vega move toward one another between frames.
function sidestep(p, player, x, z, stride, delta) {
  const previous = Math.hypot(x, z);
  if (previous < 1e-6) return;
  const nx = x / previous, nz = z / previous;
  const need = clearance - (p.x - player.x) * nx - (p.z - player.z) * nz;
  if (need <= delta.x * nx + delta.z * nz || need > stride) return;
  // Spend the remaining stride walking around. Try both sides at a rack.
  let side = Math.sqrt(Math.max(0, stride * stride - need * need));
  if (delta.z * nx < delta.x * nz) side = -side;
  for (let i = 0; i < 2; i++, side = -side) {
    const dx = nx * need - nz * side, dz = nz * need + nx * side;
    if (sweep(p, dx, dz) >= 1) {
      delta.x = dx;
      delta.z = dz;
      return;
    }
  }
}

export function createLunarEscort(root) {
  const p = root.position;
  const pilot = { x: 0, y: 1.6, z: 0, looking: false };
  root.userData ??= {};
  root.userData.pilot = pilot;
  const goal = { x: 0, z: 0, side: 1 };
  const ahead = { x: 0, z: 0 }, delta = { x: 0, z: 0 };
  const route = routeBuffers(p, goal);
  let offsets, heading;

  function attend(player, yaw) {
    pilot.x = player.x;
    pilot.z = player.z;
    const d = distance(p, player);
    const dot = (player.x - p.x) * Math.sin(yaw) + (player.z - p.z) * Math.cos(yaw);
    pilot.looking = d > .01 && dot > (pilot.looking ? .93 : .975) * d && clearOnMoon(p, player);
  }

  function reset(player, yaw, aspect) {
    if (!onDeck(player) || !Number.isFinite(yaw)) return;
    heading = yaw;
    offsets = framingFor(aspect);
    goal.side = 1;
    shoulder(player, yaw, offsets, goal);
    p.x = goal.x;
    p.y = 0;
    p.z = goal.z;
    root.rotation.y = Math.atan2(player.x - p.x, player.z - p.z);
    pilot.looking = false;
    attend(player, yaw);
  }

  function update(dt, player, yaw, aspect) {
    if (!onDeck(player) || !Number.isFinite(yaw) || !Number.isFinite(dt) || dt <= 0) return 0;
    if (!offsets) { reset(player, yaw, aspect); return 0; }
    const step = Math.min(dt, .1);
    // Keep the shoulder fixed in world space on a head turn. Otherwise the
    // pilot can never meet Vega's gaze, as the target always turns away.
    const dx = player.x - pilot.x, dz = player.z - pilot.z;
    const walked = Math.hypot(dx, dz), moved = walked > 1e-6;
    const framing = framingFor(aspect, offsets);
    if (moved || offsets !== framing) {
      attend(player, yaw);
      // A phone can rotate while the pilot stands still. Walk into the
      // new frame once eye contact ends, without chasing the camera.
      if (!pilot.looking) {
        if (moved) heading = yaw;
        offsets = framing;
      }
      if (moved || !pilot.looking) shoulder(player, heading, offsets, goal);
    }
    // Anticipate a closing sprint before Vega gets pinned against a rack.
    // Leave the shoulder reachable and ignore map jumps.
    let obstacle = player;
    const separation = moved ? distance(p, player) : Infinity;
    if (separation < 1.4 && walked <= 4.6 * step + 1e-8) {
      const lead = Math.min(.13 / step, (distance(goal, player) - clearance) / walked);
      ahead.x = player.x + dx * lead;
      ahead.z = player.z + dz * lead;
      if (distance(p, ahead) < separation) obstacle = ahead;
    }
    const bend = nextBend(route, obstacle), d = distance(p, bend);
    const stride = 5.4 * step, scale = d <= stride ? 1 : stride / d;
    delta.x = (bend.x - p.x) * scale;
    delta.z = (bend.z - p.z) * scale;
    if (separation < clearance + stride) {
      sidestep(p, player, p.x - player.x + dx, p.z - player.z + dz, stride, delta);
    }
    p.x += delta.x;
    p.z += delta.z;
    attend(player, yaw);
    const speed = Math.hypot(delta.x, delta.z) / step;
    const face = pilot.looking || speed < .6
      ? Math.atan2(player.x - p.x, player.z - p.z) : Math.atan2(delta.x, delta.z);
    const turn = face - root.rotation.y;
    root.rotation.y += Math.atan2(Math.sin(turn), Math.cos(turn)) * (1 - Math.exp(-9 * step));
    return speed;
  }
  update.reset = reset;
  return update;
}
