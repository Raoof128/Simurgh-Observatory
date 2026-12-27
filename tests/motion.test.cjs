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
  assert.ok(Math.abs(pos.z-player.z)<.3 && pos.x>.9);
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

test('in the tight wing aisle Vega takes a trailing position off camera', () => {
  const {pos,step} = follower();
  const player = point(-4.58,12.93);
  const yaw = 1.35;
  for (let i=0;i<600;i++) step(player,yaw);
  assert.ok(clear(pos,player));
  const forward = -(pos.x-player.x)*Math.sin(yaw)-(pos.z-player.z)*Math.cos(yaw);
  assert.ok(forward<0);
  assert.equal(step(player,yaw),0);
});
