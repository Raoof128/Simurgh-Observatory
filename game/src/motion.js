// World-space metres. Expand each footprint once so the sweep can use a point.
const radius = .32;
const dais = 1.6 + radius;
const gap = 1e-6;
const boxes = [];
function box(left, right, near, far) {
  boxes.push({ l: left-radius, r: right+radius, n: near-radius, f: far+radius });
}

box(-.9,.9,-.56,0);
for (const s of [-1,1]) {
  box(4*s-.9,4*s+.9,-5.56,-5);
  box(7.4*s-.6,7.4*s+.6,-2.5,.5);
  box(6.25*s-1.75,6.25*s+1.75,3.6,4.2);
}
box(-1.3,1.3,6.6,13.35);
box(-3.15,3.15,8.65,12.45);
box(-5,5,9.7,12.1);
box(3.8,5.4,5.85,7.15);
box(-6.8,-5.2,5.9,7.3);
box(-10,-7.75,4,15);
box(7.75,10,4,15);
const fixed = boxes.length;
const locks = { port: false, starboard: false };
let graph;

export function setLock(id, locked) {
  if (id !== 'port' && id !== 'starboard') throw new RangeError('Unknown gate');
  if (locks[id] === !!locked) return;
  locks[id] = !!locked;
  boxes.length = fixed;
  if (locks.port || locks.starboard) {
    box(locks.port ? -8 : 1.7, locks.starboard ? 8 : -1.7, -3.7, -3.7);
  }
  graph = undefined;
}

// First time of contact along the entire segment, including fast diagonal moves.
// The optional normal is caller-owned so visibility checks allocate nothing.
const west = -8+radius, east = 8-radius, north = -7.35+radius, south = 13.75-radius;
function sweep(x,z,dx,dz,normal) {
  let hit = Infinity, nx = 0, nz = 0;
  if (x < west || x > east || z < north || z > south) return 0;
  if (dx) {
    hit = ((dx > 0 ? east : west)-x)/dx;
    nx = -Math.sign(dx);
  }
  if (dz) {
    const t = ((dz > 0 ? south : north)-z)/dz;
    if (t < hit) { hit = t; nx = 0; nz = -Math.sign(dz); }
  }
  for (let i=0; i<boxes.length; i++) {
    const {l,r,n,f} = boxes[i];
    if ((!dx && (x <= l || x >= r)) || (!dz && (z <= n || z >= f))) continue;
    const tx = dx ? ((dx > 0 ? l : r)-x)/dx : -Infinity;
    const tz = dz ? ((dz > 0 ? n : f)-z)/dz : -Infinity;
    const endX = dx ? ((dx > 0 ? r : l)-x)/dx : Infinity;
    const endZ = dz ? ((dz > 0 ? f : n)-z)/dz : Infinity;
    const t = Math.max(tx,tz);
    if (t >= hit || Math.min(endX,endZ) <= Math.max(t,0)) continue;
    hit = Math.max(0,t);
    nx = tx >= tz ? -Math.sign(dx) : 0;
    nz = tx < tz ? -Math.sign(dz) : 0;
  }
  const cz = z+1.6;
  const c = x*x + cz*cz - dais*dais;
  if (c < -1e-10) return 0;
  const b = x*dx + cz*dz;
  const a = dx*dx + dz*dz;
  const disc = b*b-a*c;
  if (b < 0 && disc > 0) {
    const t = Math.max(0,c/(-b+Math.sqrt(disc)));
    if (t < hit) { hit = t; nx = (x+t*dx)/dais; nz = (cz+t*dz)/dais; }
  }
  if (normal) { normal.x = nx; normal.z = nz; }
  return hit;
}

export function clear(a,b) {
  const dx = b.x-a.x, dz = b.z-a.z;
  return Number.isFinite(dx) && Number.isFinite(dz) && sweep(a.x,a.z,dx,dz) >= 1;
}

function escapeLock(p) {
  const wall = boxes[fixed];
  if (!wall || p.x <= wall.l || p.x >= wall.r || p.z <= wall.n || p.z >= wall.f) return;
  // If the wall closes on someone, prefer the nearer face unless it meets the dais.
  p.z = p.z < -3.7 || sweep(p.x,wall.f+gap,0,0) === 0 ? wall.n-gap : wall.f+gap;
}

const normal = {x:0,z:0};
export function move(pos,dx,dz) {
  if (!Number.isFinite(dx) || !Number.isFinite(dz)) return;
  escapeLock(pos);
  for (let i=0; i<4; i++) {
    const length = Math.hypot(dx,dz);
    if (length < 1e-9 || !Number.isFinite(length)) break;
    const hit = sweep(pos.x,pos.z,dx,dz,normal);
    const t = hit >= 1 ? 1 : Math.max(0,hit-gap/length);
    pos.x += dx*t;
    pos.z += dz*t;
    if (t === 1) break;
    // Discard the inward component, retaining the remaining tangential motion.
    const inward = dx*normal.x + dz*normal.z;
    dx = (dx-normal.x*inward)*(1-t);
    dz = (dz-normal.z*inward)*(1-t);
  }
}

function distance(a,b) { return Math.hypot(a.x-b.x,a.z-b.z); }

// Small visibility graph shared by followers. A ring outside the dais keeps
// adjacent chords walkable. Rebuild only on demand after a lock change.
function buildGraph() {
  const nodes = [];
  function add(x,z) {
    const point = {x,z,edges:[]};
    if (!clear(point,point)) return;
    for (const other of nodes) {
      if (!clear(point,other)) continue;
      const length = distance(point,other);
      point.edges.push({other,length});
      other.edges.push({other:point,length});
    }
    nodes.push(point);
  }
  for (const {l,r,n,f} of boxes) {
    for (const x of [l-.065,r+.065]) for (const z of [n-.065,f+.065]) add(x,z);
  }
  for (let i=0; i<24; i++) {
    const angle = i*Math.PI/12;
    add(2*Math.cos(angle),2*Math.sin(angle)-1.6);
  }
  return nodes;
}

// Run Dijkstra backwards from the goal, returning just the first visible bend.
function route(start,goal,player) {
  if (clear(start,goal)) return goal;
  const nodes = graph ??= buildGraph();
  for (const node of nodes) {
    node.cost = clear(node,goal) ? distance(node,goal) : Infinity;
    // An intermediate bend must not put Vega inside the pilot.
    node.done = distance(node,player) < 2 * radius;
  }
  let next = null, best = Infinity;
  for (;;) {
    let current, min = best;
    for (const node of nodes) {
      if (!node.done && node.cost < min) { current = node; min = node.cost; }
    }
    if (!current) return next;
    current.done = true;
    const total = min + distance(start,current);
    if (total < best && clear(start,current)) { best = total; next = current; }
    for (const edge of current.edges) {
      edge.other.cost = Math.min(edge.other.cost,min+edge.length);
    }
  }
}

// Walk alongside the engineer. Try a shallower shoulder near consoles
// and a forward diagonal in aisles too narrow for two abreast.
const shoulders = [
  [1.04, null], [1.04, 1.04], [.88, .91], [.84, .65], [1.04, .38],
  [.65, 1.05], [.62, .85], [.72, .28], [.46, .83],
  [.7, .06], [.37, .71], [.32, .61],
];
// At a wall even the shallowest forward step may be blocked. Only consider
// side or rear positions once both forward shoulders have been exhausted.
const positions = shoulders.concat([[.75, 0], [.65, -.38], [.35, -.68], [0, -.75]]);
const angleDelta = a => Math.atan2(Math.sin(a), Math.cos(a));

// Check both footprints at the closest point inside a pilot-relative segment.
function crossesPilot(x, z, u, v) {
  const dx = u - x, dz = v - z;
  const along = -(x * dx + z * dz), length2 = dx * dx + dz * dz;
  const cross = x * dz - z * dx;
  return along > 0 && along < length2 && cross * cross < 4 * radius * radius * length2;
}

// The first chord stays clear even at contact since .70 * cos(pi/8)
// exceeds the combined radii. Check the whole arc before committing
// so a console beside the pilot cannot trap Vega in a repeated sidestep.
const maxSpeed = 4.6, maxStepTime = .1;
const turnCos = Math.cos(Math.PI / 8), turnSin = Math.sin(Math.PI / 8);
function aroundPilot(p, target, player, separation, bend) {
  const x = p.x - player.x, z = p.z - player.z;
  const u = target.x - player.x, v = target.z - player.z;
  if (separation < gap || !crossesPilot(x, z, u, v)) {
    bend.turn = 0;
    return target;
  }
  let s = bend.turn || (x * v < z * u ? -turnSin : turnSin);
  for (let side = 0; side < 2; side++, s = -s) {
    let a = x * .70 / separation, b = z * .70 / separation;
    let px = p.x, pz = p.z;
    for (let i = 0; i < 16; i++) {
      const next = a * turnCos - b * s;
      b = a * s + b * turnCos;
      a = next;
      const bx = player.x + a, bz = player.z + b;
      if (sweep(px, pz, bx - px, bz - pz) < 1) break;
      if (!i) { bend.x = bx; bend.z = bz; }
      if (!crossesPilot(a, b, u, v) && sweep(bx, bz, target.x - bx, target.z - bz) >= 1) {
        bend.turn = s;
        return bend;
      }
      px = bx;
      pz = bz;
    }
  }
  // In a single-file aisle, leave room for one maximum step.
  return separation < 2 * radius + maxSpeed * maxStepTime ? p : target;
}

// A safe route around the pilot's latest position can still intersect a
// moving pilot. Look one maximum frame ahead in their shared moving frame.
function yieldToPilot(p, player, walkX, walkZ, dt, delta) {
  const x = p.x - player.x + walkX, z = p.z - player.z + walkZ;
  const vx = delta.x - walkX, vz = delta.z - walkZ;
  const t = Math.min(maxStepTime / dt, -(x * vx + z * vz) / (vx * vx + vz * vz || 1));
  const clearance = .70;
  if (t <= 0 || Math.hypot(x + t * vx, z + t * vz) >= clearance) return;

  // Use the tangent on Vega's side of the pilot's travel. Matching the
  // pilot's stride along its normal keeps both feet outside the safety disc.
  const length2 = x * x + z * z;
  if (length2 < gap * gap) return;
  const reach = Math.min(clearance, Math.sqrt(length2));
  const side = x * walkZ > z * walkX ? -1 : 1;
  const offset = side * Math.sqrt(Math.max(0, length2 - clearance * clearance));
  const nx = (x * reach - z * offset) / length2, nz = (z * reach + x * offset) / length2;
  const limit = maxSpeed * dt;
  const outward = Math.max(-limit, Math.min(limit, nx * walkX + nz * walkZ));
  const room = Math.sqrt(Math.max(0, limit * limit - outward * outward));
  const slide = Math.max(-room, Math.min(room, nx * delta.z - nz * delta.x));
  // Prefer the closest legal stride. At a wall try either end of the
  // tangent, and retain the original deck-safe step if both are blocked.
  for (let i = 0; i < 3; i++) {
    const along = i === 0 ? slide : i === 1 ? room : -room;
    const dx = nx * outward - nz * along, dz = nz * outward + nx * along;
    if (sweep(p.x, p.z, dx, dz) < 1) continue;
    delta.x = dx;
    delta.z = dz;
    return;
  }
}

export function createFollower(root) {
  const p = root.position, goal = { x: 0, z: 0 }, candidate = { x: 0, z: 0, turn: 0 };
  const delta = { x: 0, z: 0 };
  const pilot = (root.userData ??= {}).pilot = { x: 0, y: 1.6, z: 0, looking: false };
  let lastX, lastZ, bearing, side = 1, waypoint, refresh = 0, lastGraph;
  let walking = 0, turnedAway = 0;

  return function update(dt, player, yaw, talking, aspect = 1.78, greeting) {
    if (!(dt > 0) || !Number.isFinite(dt) || !Number.isFinite(yaw) ||
        !Number.isFinite(player?.x) || !Number.isFinite(player.z)) return 0;
    dt = Math.min(dt, maxStepTime);
    escapeLock(p);
    const walkX = player.x - (lastX ?? player.x), walkZ = player.z - (lastZ ?? player.z);
    const stride = Math.hypot(walkX, walkZ);
    lastX = pilot.x = player.x;
    lastZ = pilot.z = player.z;
    const moving = stride > dt * .1;
    walking = moving ? .22 : Math.max(0, walking - dt);
    const separation = distance(p, player);
    const toVega = Math.atan2(player.x - p.x, player.z - p.z);
    const aim = Math.abs(angleDelta(toVega - yaw));
    const visible = clear(player, p);
    // In portrait the shoulder is closer to the centre of the view. Keep
    // walking straight distinct from turning to look directly at Vega.
    const glance = (pilot.looking ? .49 : .30) * Math.min(1, Math.max(.5, aspect));
    // The widest idle offset with the portrait lead is 3.05 m away.
    pilot.looking = visible && separation < (aspect < 1 ? 3.1 : 3) && aim < glance;

    // The head can turn independently of the route. Orbiting the camera
    // here would make it impossible to look directly at the companion.
    if (bearing === undefined || stride > 1.2) {
      bearing = yaw;
      side = (p.x - player.x) * Math.cos(yaw) - (p.z - player.z) * Math.sin(yaw) < 0 ? -1 : 1;
    }
    turnedAway = aim > Math.PI / 2 && !moving ? turnedAway + dt : 0;
    if (!pilot.looking && (moving || turnedAway > .42)) {
      bearing += angleDelta(yaw - bearing) * (1 - Math.exp(-12 * dt));
    }
    const cos = Math.cos(bearing), sin = Math.sin(bearing);
    // The station frames idle greetings itself. While walking the closer
    // lead needs a narrower shoulder to stay inside a portrait view.
    const portrait = aspect < 1 && (walking || greeting == null);
    const idle = greeting ?? 1.12;
    const lead = portrait ? 1.57 : walking ? 1.17 : talking ? Math.max(idle, 1.35) : idle;
    let best = Infinity, chosen = side;
    for (let rank = 0; rank < positions.length; rank++) {
      if (rank === shoulders.length && best !== Infinity) break;
      if (rank * .32 >= best) break;
      const span = portrait && !rank ? Math.min(.92, Math.max(.4, aspect * 1.05))
        : walking && !rank ? .88 : positions[rank][0];
      for (let k = 0; k < 2; k++) {
        const sign = k ? -side : side;
        const lateral = sign * span;
        const forward = positions[rank][1] ?? lead;
        candidate.x = player.x + lateral * cos - forward * sin;
        candidate.z = player.z - lateral * sin - forward * cos;
        if (!clear(player, candidate)) continue;
        const score = rank * .32 + (k ? .68 : 0) + distance(p, candidate) * .28;
        if (score < best) {
          best = score;
          chosen = sign;
          goal.x = candidate.x;
          goal.z = candidate.z;
        }
      }
    }
    side = chosen;
    if (best === Infinity) {
      goal.x = player.x;
      goal.z = player.z;
    }
    // Plant her feet for an actual glance, including while she is speaking.
    if (pilot.looking && !moving && separation > .67 && separation < 1.72) {
      goal.x = p.x;
      goal.z = p.z;
    }
    refresh -= dt;
    if (clear(p, goal)) waypoint = goal;
    else if (waypoint === goal || lastGraph !== graph || refresh <= 0 ||
             (waypoint && (distance(p, waypoint) < .02 || distance(player, waypoint) < 2 * radius))) {
      waypoint = route(p, goal, player);
      refresh = .28;
      lastGraph = graph;
    }
    const step = waypoint && aroundPilot(p, waypoint, player, separation, candidate);
    const d = step ? distance(p, step) : 0;
    const stop = waypoint === goal && visible ? (best === Infinity ? .75 : moving ? .001 : .035) : 0;
    delta.x = delta.z = 0;
    if (d > stop && clear(p, step)) {
      // Include the engineer's pace. Pure easing lags by half a metre at a run.
      const pace = moving && stride < .55 ? stride / dt : 0;
      const speed = Math.min(maxSpeed, (d - (best === Infinity && stop ? stop : 0)) / dt,
        waypoint === goal ? d * 8 + pace : maxSpeed);
      delta.x = (step.x - p.x) * (speed * dt / d);
      delta.z = (step.z - p.z) * (speed * dt / d);
    }
    // Map jumps and lock ejections are discontinuities, not walking strides.
    if (moving && stride <= maxSpeed * dt + gap) yieldToPilot(p, player, walkX, walkZ, dt, delta);
    p.x += delta.x;
    p.z += delta.z;
    const speed = Math.min(maxSpeed, Math.hypot(delta.x, delta.z) / dt);
    const toPilot = Math.atan2(player.x - p.x, player.z - p.z);
    let face = speed > .75 ? Math.atan2(delta.x, delta.z) : toPilot;
    if (pilot.looking) {
      const delta = angleDelta(toPilot - face);
      face = toPilot - Math.max(-1.18, Math.min(1.18, delta));
    }
    root.rotation.y += angleDelta(face - root.rotation.y) * (1 - Math.exp(-10 * dt));
    return speed;
  };
}
