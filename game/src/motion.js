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
function route(start,goal) {
  if (clear(start,goal)) return goal;
  const nodes = graph ??= buildGraph();
  for (const node of nodes) {
    node.cost = clear(node,goal) ? distance(node,goal) : Infinity;
    node.done = false;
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

// In tight aisles a trailing companion is preferable to one in front of
// the camera. For the first choice the lead changes with gait and speech.
const shoulders = [
  [1.04,null], [1.04,.05], [1.04,-.88], [.73,.4], [.73,-.66],
  [.5,-.85], [.25,-1.05], [0,-1.15], [.6,.8], [.53,.1],
];

export function createFollower(root) {
  const p = root.position, goal = {x:0,z:0}, candidate = {x:0,z:0};
  let lastX, lastZ, moving = 0, side = 1, waypoint, refresh = 0, lastGraph;
  return function update(dt,player,yaw,talking,aspect=1.78,greeting=1.12) {
    if (!(dt > 0) || !Number.isFinite(yaw)) return 0;
    dt = Math.min(dt,.1);
    escapeLock(p);
    if (Math.hypot(player.x-lastX,player.z-lastZ) > dt*.1) moving = .24;
    else moving = Math.max(0,moving-dt);
    lastX = player.x;
    lastZ = player.z;
    const cos = Math.cos(yaw), sin = Math.sin(yaw);
    // During greetings keep Vega in a narrow portrait frustum. Leave enough
    // space at the shoulder during movement to keep the destination clear.
    const portrait = aspect < 1 && !moving;
    const lead = moving ? .12 : portrait ? 1.57 : talking ? Math.max(greeting, 1.35) : greeting;
    // Prefer the current shoulder. Try shallower or rearward positions near
    // consoles and walls, keeping the centre of the view free for interaction.
    let best = Infinity, chosen = side;
    for (let i=0; i<shoulders.length*2; i++) {
      const sign = i%2 ? -side : side;
      const rank = Math.floor(i/2);
      if (rank*.41 >= best) break;
      const lateral = sign * (portrait && !rank ? Math.min(1.04, aspect * 1.05) : shoulders[rank][0]);
      const forward = shoulders[rank][1] ?? lead;
      candidate.x = player.x + lateral*cos - forward*sin;
      candidate.z = player.z - lateral*sin - forward*cos;
      if (!clear(player,candidate)) continue;
      const cost = rank*.41 + (sign === side ? 0 : .52) + distance(p,candidate)*.3;
      if (cost < best) {
        best = cost;
        chosen = sign;
        goal.x = candidate.x;
        goal.z = candidate.z;
      }
    }
    side = chosen;
    if (best === Infinity) { goal.x = player.x; goal.z = player.z; }
    refresh -= dt;
    if (clear(p,goal)) waypoint = goal;
    else if (waypoint === goal || lastGraph !== graph || refresh <= 0 || (waypoint && distance(p,waypoint)<.02)) {
      waypoint = route(p,goal);
      refresh = .28;
      lastGraph = graph;
    }
    const d = waypoint ? distance(p,waypoint) : 0;
    const dx = waypoint ? waypoint.x-p.x : 0, dz = waypoint ? waypoint.z-p.z : 0;
    const stop = waypoint === goal && clear(p,player) ? (best === Infinity ? .95 : .065) : 0;
    let speed = 0;
    if (d > stop && clear(p,waypoint)) {
      speed = Math.min(4.6,d/dt,waypoint === goal ? d*7 : 4.6);
      p.x += dx*(speed*dt/d);
      p.z += dz*(speed*dt/d);
    }
    const face = speed > .75 ? Math.atan2(dx,dz) : Math.atan2(player.x-p.x,player.z-p.z);
    const turn = face-root.rotation.y;
    root.rotation.y += Math.atan2(Math.sin(turn),Math.cos(turn)) * (1-Math.exp(-10*dt));
    return speed;
  };
}
