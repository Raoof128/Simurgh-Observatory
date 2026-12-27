const { test } = require('node:test');
const assert = require('node:assert/strict');
const { Group, Vector3 } = require('three');
const { clear, move, createFollower, setLock } = require('../game/src/motion.js');

const point = (x,z) => new Vector3(x,1.6,z);

test('spawn, approach lines, stations and inspection points are accessible', () => {
  const main = point(0,1.45);
  assert.ok(clear(point(0,3.35),main));
  for (const side of [-1,1]) {
    const aisle = point(side*2.6,.8);
    assert.ok(clear(main,aisle));
    assert.ok(clear(aisle,point(side*4,-4.22)));
    assert.ok(clear(aisle,point(side*5.75,-1)));
    assert.ok(clear(point(side*2.6,-4.22),point(0,-6.1)));
  }
  for (const target of [point(4.6,4.85),point(-6,5)]) {
    assert.ok(clear(point(0,5.4),target));
  }
});

test('sweeps stop at solid objects and slide along walls without changing height', () => {
  for (const [x,z,dx,dz,expected] of [
    [0,3.35,0,-30,.32], [4,1,0,-30,-4.68], [0,-6,0,30,-3.52],
    [0,3.35,0,30,6.28], [4.6,4.85,0,5,5.53], [-6,5,0,5,5.58],
    [4,8,0,10,9.38], [2,8,0,10,8.33], [0,-6,0,-20,-7.03],
    [6,2,0,10,3.28], [6,8,0,10,13.43],
  ]) {
    const pos = point(x,z);
    assert.equal(clear(pos,point(x+dx,z+dz)),false);
    move(pos,dx,dz);
    assert.ok(Math.abs(pos.z-expected)<1e-5, JSON.stringify(pos));
    assert.equal(pos.y,1.6);
    assert.ok(clear(pos,pos));
  }
  const pos = point(6,-2);
  move(pos,2,1.5);
  assert.ok(Math.abs(pos.x-6.48)<1e-5 && Math.abs(pos.z+.5)<1e-5);
  move(pos,NaN,2);
  assert.ok(clear(pos,pos));
});

test('locks are independent, join over the dais and release cleanly', () => {
  const crosses = x => clear(point(x,-3),point(x,-4.22));
  try {
    setLock('port',true);
    assert.equal(crosses(-4),false);
    assert.equal(crosses(4),true);
    setLock('starboard',true);
    for (let i=-75;i<=75;i++) {
      const p = point(i/10,-3.7);
      assert.equal(clear(p,p),false);
      move(p,0,0);
      assert.ok(clear(p,p));
    }
    setLock('port',false);
    assert.equal(crosses(-4),true);
    assert.equal(crosses(4),false);
  } finally {
    setLock('port',false);
    setLock('starboard',false);
  }
  assert.equal(crosses(4),true);
});

function follower() {
  const root = new Group();
  const pos = root.position.set(1.35,0,2);
  const update = createFollower(root);
  function step(player,yaw=0,talking=false) {
    const old = pos.clone();
    const speed = update(1/60,player,yaw,talking);
    assert.ok(speed>=0 && speed<=4.6);
    assert.ok(Math.abs(old.distanceTo(pos)*60-speed)<1e-8);
    assert.ok(clear(old,pos));
    return speed;
  }
  return {root,pos,step};
}

test('Vega greets, walks in step, and settles facing the player', () => {
  const {root,pos,step} = follower();
  const player = point(0,3.35);
  for (let i=0;i<120;i++) step(player);
  assert.ok(pos.x>.95 && pos.x<1.15 && pos.z>2 && pos.z<2.35);
  for (let i=0;i<60;i++) {
    move(player,0,-.03);
    step(player);
  }
  assert.ok(player.z-pos.z>.65 && pos.x>.65);
  for (let i=0;i<180;i++) step(player,0,true);
  assert.equal(step(player,0,true),0);
  assert.ok(pos.x>.9 && pos.z>.32);
  const facing = new Vector3(Math.sin(root.rotation.y),0,Math.cos(root.rotation.y));
  assert.ok(facing.dot(player.clone().sub(pos).setY(0).normalize())>.999);
});

test('Vega follows around obstacles and replans after a sealed passage reopens', () => {
  const {pos,step} = follower();
  const gate = point(-4,-4.22);
  try {
    setLock('port',true);
    setLock('starboard',true);
    for (let i=0;i<60;i++) step(gate);
    assert.ok(pos.z>-3.38);
  } finally {
    setLock('port',false);
    setLock('starboard',false);
  }
  for (const target of [gate,point(4,-4.22),point(0,-6.1),point(0,1.45),
    point(-6,5),point(6,13),point(-6,13),point(4.6,4.85),point(0,3.35)]) {
    for (let i=0;i<720;i++) step(target);
    assert.ok(clear(pos,target) && Math.hypot(pos.x-target.x,pos.z-target.z)<1.8,
      JSON.stringify({pos,target}));
    assert.equal(step(target),0);
  }
});

test('in the tight wing aisle Vega steps diagonally ahead', () => {
  const {pos,step} = follower();
  const player = point(-4.58,12.93);
  const yaw = 1.35;
  for (let i=0;i<600;i++) step(player,yaw);
  assert.ok(clear(pos,player));
  const forward = -(pos.x-player.x)*Math.sin(yaw)-(pos.z-player.z)*Math.cos(yaw);
  assert.ok(forward > .55);
  assert.equal(step(player,yaw),0);
});

test('looking at Vega plants her feet instead of pulling her around the player', () => {
  for (const aspect of [.46, 1.78]) {
    const root = new Group();
    const p = point(0, 3.35);
    root.position.set(1.04, 0, 2);
    const update = createFollower(root);
    for (let i = 0; i < 120; i++) update(1/60, p, 0, false, aspect);
    const initial = root.position.clone();
    const yaw = Math.atan2(p.x - initial.x, p.z - initial.z);
    for (let i = 1; i <= 240; i++) update(1/60, p, yaw * Math.min(1, i/30), i > 40, aspect);
    assert.ok(root.position.distanceTo(initial) < .055);
    assert.equal(root.userData.pilot.looking, true);
  }
});

test('shoulder stays ahead through a straight walk and sprint, even at 30 Hz', () => {
  for (const hz of [30, 60, 120]) for (const aspect of [.46, 1.78]) {
    const root = new Group(), player = point(3, 4.8);
    root.position.set(3 + (aspect < 1 ? .48 : 1.04), 0, 3.3);
    const follow = createFollower(root);
    for (let i = 0; i < hz; i++) follow(1/hz, player, 0, false, aspect);
    for (let i = 0; i < hz * 1.5; i++) {
      move(player, 0, -(i < hz/2 ? 2.8 : 4.6)/hz);
      follow(1/hz, player, 0, false, aspect);
      const offset = root.position.x - player.x;
      const lead = player.z - root.position.z;
      assert.ok(lead > .75 && offset >= .38 && offset < lead * (aspect < 1 ? .47 : 1.05),
        JSON.stringify({hz,aspect,offset,lead}));
      assert.ok(clear(root.position, player));
    }
  }
});

test('the station keeps Vega in portrait while switching from idle to walking and sprinting', async () => {
  const { createDeckFollower, framing } = await import('../game/src/world.js');
  for (const aspect of [.42, .46, 9 / 16, .65, 1.78]) for (const hz of [30, 60, 120]) {
    const fov = Math.min(90, Math.max(61, 61 + (1.6 - aspect) * 25));
    const frame = framing(aspect, fov);
    const edge = Math.tan(fov * Math.PI / 360) * aspect;
    const root = new Group(), player = point(3, 4.8);
    root.position.set(player.x + frame.offset, 0, player.z - frame.lead);
    const follow = createDeckFollower(root);
    for (let i = 0; i < hz; i++) follow(1 / hz, player, 0, false, frame);
    assert.ok(Math.abs(root.position.x - player.x - frame.offset) < .06);
    assert.ok(Math.abs(player.z - root.position.z - frame.lead) < .1);
    for (let i = 0; i < hz * 1.5; i++) {
      move(player, 0, -(i < hz / 2 ? 2.8 : 4.6) / hz);
      follow(1 / hz, player, 0, false, frame);
      const offset = root.position.x - player.x;
      const lead = player.z - root.position.z;
      assert.ok(offset > 0 && offset < lead * edge, JSON.stringify({ aspect, hz, i, offset, lead }));
      assert.ok(clear(root.position, player));
    }
    // Looking straight ahead on a narrow screen must not trigger a glance
    // that pins Vega to the closer walking position when the player stops.
    for (let i = 0; i < 2 * hz; i++) follow(1 / hz, player, 0, false, frame);
    assert.ok(Math.abs(root.position.x - player.x - frame.offset) < .06);
    assert.ok(Math.abs(player.z - root.position.z - frame.lead) < .1);
    assert.equal(root.userData.pilot.looking, false);
    const yaw = Math.atan2(player.x - root.position.x, player.z - root.position.z);
    follow(1 / hz, player, yaw, true, frame);
    assert.equal(root.userData.pilot.looking, true);
  }
});

test('Vega steps aside when the player strafes into her at Main', () => {
  for (const side of [-1, 1]) {
    const root = new Group(), player = point(0, 3.35);
    root.position.set(side * 1.04, 0, 1.83);
    const follow = createFollower(root);
    for (let i = 0; i < 465; i++) {
      if (i >= 60 && i < 150) move(player, 0, -2.8 / 60);
      if (i >= 150 && i < 165) move(player, side * 2.8 / 60, 0);
      const old = root.position.clone();
      const speed = follow(1 / 60, player, 0, false, 1.78, 1.52);
      assert.ok(speed <= 4.6 && clear(old, root.position));
      if (i >= 225) {
        const d = Math.hypot(player.x - root.position.x, player.z - root.position.z);
        assert.ok(d > .64 && d < 1.9, JSON.stringify({ side, i, d }));
        assert.ok(clear(player, root.position));
      }
    }
  }
});
