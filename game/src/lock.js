import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const HEIGHT = 6.3;
const TAU = Math.PI * 2;

// World-sized lines keep their spacing as the field unrolls. Filter at distance
// so the thin grid doesn't shimmer when the player crosses the hangar.
function scanField() {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true,
    uniforms: { clock: { value: 0 }, flash: { value: 0 } },
    vertexShader: `
      varying vec2 p;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.);
        p = world.xy;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,
    fragmentShader: `
      varying vec2 p;
      uniform float clock, flash;
      void main() {
        vec2 dist = abs(fract(p * 2. + .5) - .5) * .5;
        vec2 lines = 1. - smoothstep(vec2(.002), .004 + fwidth(p), dist);
        float grid = max(lines.x, lines.y);
        float crosshair = (lines.x + lines.y) * (1. - smoothstep(.018, .038, length(dist)));
        float wave = fract((p.y + clock * 1.35) / 3.15);
        float scan = exp(-wave * 26.);
        float edge = min(p.y, 6.3 - p.y);
        float trim = 1. - smoothstep(.035, .046, abs(edge - .255));
        float chase = pow(.5 + .5*cos(4.*abs(p.x) - clock*7.), 5.);
        float stripe = step(.5, fract(3.*(abs(p.x) + edge))) *
                       (1. - smoothstep(.043, .05, abs(edge - .37)));
        // Quiet area behind the optic keeps the scan from bisecting its silhouette.
        float radius = length(p - vec2(0., 3.38));
        float hot = (.35*grid + .46*crosshair + .42*scan) * smoothstep(.54, 1.05, radius);
        hot += .18*flash + .35*exp(-12.*abs(radius - .49));
        vec3 rgb = vec3(.15, .002, .009) + vec3(1.34, .056, .014)*hot;
        rgb += vec3(1.7, .39, .028) * (trim*(.46 + chase) + stripe*.56);
        gl_FragColor = vec4(rgb, min(.97, .17 + hot*.65 + trim*.75 + stripe*.51));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
}

function noticeMaterial() {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not draw lockdown notice');
  ctx.fillStyle = '#060e1a';
  ctx.fillRect(0, 0, 768, 320);
  ctx.fillStyle = '#ed4325';
  ctx.fillRect(0, 0, 768, 10);
  ctx.fillRect(0, 310, 768, 10);
  ctx.fillStyle = '#ffad57';
  ctx.lineWidth = 11;
  ctx.lineJoin = 'round';
  ctx.strokeStyle = ctx.fillStyle;
  ctx.beginPath();
  ctx.moveTo(98, 37);
  ctx.lineTo(158, 140);
  ctx.lineTo(38, 140);
  ctx.closePath();
  ctx.stroke();
  ctx.fillRect(91, 76, 14, 29);
  ctx.fillRect(91, 112, 14, 13);
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';
  ctx.font = 'bold 119px Arial, sans-serif';
  ctx.fillText('VESPER', 458, 99, 540);
  ctx.fillStyle = '#ffebcd';
  ctx.fillText('LAB SEALED', 384, 239, 708);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return new THREE.MeshBasicMaterial({ map, toneMapped: false });
}

// A curved sapphire cover over a recessed red iris. The reflected lamp moves
// with the viewing angle while the pupil can turn beneath it independently.
function lensMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: { gaze: { value: 0 }, flash: { value: 0 } },
    vertexShader: `
      varying vec2 disc;
      varying vec3 axis, viewDir;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.);
        disc = position.xy / .24;
        axis = normalMatrix * normal;
        viewDir = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform float gaze, flash;
      varying vec2 disc;
      varying vec3 axis, viewDir;
      void main() {
        vec3 n = normalize(axis), v = normalize(viewDir);
        vec2 q = disc - vec2(gaze, 0.);
        float radius = length(disc);
        float pupil = length(q * vec2(3.7 + .7*flash, 1.4));
        float width = max(.008, fwidth(pupil));
        float edge = smoothstep(1.-width, 1.+width, pupil);
        float fire = exp(-4.*abs(pupil - 1.));
        float azimuth = atan(q.y, q.x + .00001);
        float strands = cos(azimuth*46. + 1.8*sin(azimuth*17.) + radius*6.);
        strands *= 1. - smoothstep(.035, .13, fwidth(azimuth));
        float ring = exp(-49.*abs(radius - .824));
        float shade = (1. - smoothstep(.52, .99, radius)) * (.88 - .4*disc.y);
        vec3 iris = vec3(.91, .022, .006) * (1. + .22*strands) * shade;
        iris += vec3(1.7, .32, .018) * (fire + .59*ring);
        vec3 rgb = vec3(.003, .006, .014) + iris * edge * (1. + .49*flash);
        vec3 h = normalize(v + vec3(-.57, .57, .74));
        float spot = clamp(dot(n, h), 0., 1.);
        rgb += vec3(.42, .64, .85) * pow(1. - clamp(dot(n, v), 0., 1.), 3.);
        rgb += vec3(.21,.24,.32)*pow(spot, 39.) + vec3(2.,1.68,1.28)*pow(spot, 440.);
        gl_FragColor = vec4(rgb, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
}

// Sweep each leaf past the next one. The lip sits above the following
// leaf and catches the room lights as the shutter turns.
function shutter() {
  const leaves = [];
  const count = 10, pitch = TAU / count;
  for (let i = 0; i < count; i++) {
    const leaf = new THREE.PlaneGeometry(1, 1, 8, 12);
    const pos = leaf.attributes.position;
    for (let j = 0; j < pos.count; j++) {
      const u = pos.getX(j) + .5, v = pos.getY(j) + .5;
      const angle = pitch * (i - 1.025 * u) + .78 * (1 - v) ** 2;
      const radius = .253 + .146 * v;
      const z = .047 + .037 * v + .024 * u + .006 * Math.sin(Math.PI * u);
      pos.setXYZ(j, radius * Math.cos(angle), radius * Math.sin(angle), z);
    }
    leaf.computeVertexNormals();
    leaves.push(leaf);
  }
  return mergeGeometries(leaves);
}

export function createLock(scene) {
  const root = new THREE.Group();
  root.name = 'Vesper lockdown';
  root.position.z = -3.7;
  root.visible = false;
  scene.add(root);

  function mesh(parent, shape, material, x = 0, y = 0, z = 0) {
    const object = new THREE.Mesh(shape, material);
    object.position.set(x, y, z);
    parent.add(object);
    return object;
  }

  const steel = new THREE.MeshStandardMaterial({ color: 0x213c5a, metalness: .63, roughness: .26 });
  const black = new THREE.MeshStandardMaterial({ color: 0x040b18, metalness: .49, roughness: .28 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xdda15c, metalness: .69, roughness: .24 });
  const red = new THREE.MeshStandardMaterial({ color: 0x4c0706, emissive: 0xff270a });
  const amber = new THREE.MeshBasicMaterial({ color: 0xffb644, toneMapped: false });
  const field = mesh(root, new THREE.PlaneGeometry(16, HEIGHT), scanField(), 0, 0, -.05);
  const rail = new THREE.Group();
  root.add(rail);
  mesh(rail, new THREE.BoxGeometry(16, .18, .092), black);
  mesh(rail, new THREE.BoxGeometry(16, .018, .008), red, 0, -.06, .05);
  mesh(rail, new THREE.BoxGeometry(16, .014, .01), gold, 0, .079, .05);
  const panels = [], markers = [];
  for (let i = -8; i < 8; i++) {
    panels.push(new THREE.BoxGeometry(.976, .094, .01).translate(i + .5, .022, .051));
    for (let j = 0; j < 3; j++) {
      markers.push(new THREE.BoxGeometry(.044, .06, .004)
        .rotateZ(Math.sign(i + .5) * .44).translate(i + .41 + j * .09, .022, .058));
    }
  }
  mesh(rail, mergeGeometries(panels), steel);
  mesh(rail, mergeGeometries(markers), amber);
  const lintel = rail.clone();
  root.add(lintel);

  // Keep the warning clear of the lower feathers at the main console.
  const sign = new THREE.Group();
  mesh(sign, new RoundedBoxGeometry(1.4, .63, .072, 2, .036), gold);
  mesh(sign, new THREE.PlaneGeometry(1.348, .571), noticeMaterial(), 0, 0, .037);
  sign.position.set(-4.17, .86, 0);
  const second = sign.clone();
  second.position.x = -sign.position.x;
  root.add(sign, second);

  const eye = new THREE.Group();
  root.add(eye);
  const housing = [
    [0, -.038], [.461, -.038], [.492, -.02], [.51, .038], [.501, .08],
    [.404, .082], [.392, .031], [0, .031]
  ].map(([r, z]) => new THREE.Vector2(r, z));
  mesh(eye, new THREE.LatheGeometry(housing, 80), black).rotation.x = Math.PI / 2;
  mesh(eye, new THREE.RingGeometry(.4, .495, 80), steel, 0, 0, .083);
  const rims = [
    [.499, .017, .081], [.443, .007, .087], [.407, .016, .105],
    [.25, .01, .084], [.235, .005, .093]
  ].map(([r, tube, z]) => new THREE.TorusGeometry(r, tube, 8, 80).translate(0, 0, z));
  mesh(eye, mergeGeometries(rims), gold);
  mesh(eye, new THREE.TorusGeometry(.423, .007, 6, 80), red, 0, 0, .094);
  mesh(eye, new THREE.CylinderGeometry(.238, .248, .05, 64, 1, true), black, 0, 0, .077)
    .rotation.x = Math.PI / 2;
  const rotor = new THREE.Group();
  eye.add(rotor);
  const ticks = [], bolts = [];
  for (let i = 0; i < 12; i++) {
    const a = i * TAU / 12;
    ticks.push(new THREE.TorusGeometry(.471, .008, 6, 9, .29).rotateZ(a + .117));
    bolts.push(new THREE.OctahedronGeometry(.021).translate(.47, 0, 0).rotateZ(a));
  }
  mesh(eye, mergeGeometries(ticks), amber, 0, 0, .087);
  mesh(eye, mergeGeometries(bolts), gold, 0, 0, .088);
  mesh(rotor, shutter(), steel);
  const dome = new THREE.SphereGeometry(.24, 64, 20, 0, TAU, 0, Math.PI / 2);
  dome.rotateX(Math.PI / 2).scale(1, 1, .52);
  const lens = mesh(eye, dome, lensMaterial(), 0, 0, .077);

  let travel = 0;
  function update(time, dt, locked) {
    travel = THREE.MathUtils.clamp(travel + (locked ? 1.18 : -1.48) * dt, 0, 1);
    root.visible = travel > 0;
    if (!root.visible) return;
    const amount = THREE.MathUtils.smootherstep(travel, 0, 1);
    const opening = HEIGHT * (1 - amount);
    const extension = Math.min(1, HEIGHT * amount / .36);
    rail.scale.y = lintel.scale.y = extension;
    rail.position.y = opening + .09 * extension;
    lintel.position.y = HEIGHT - .09 * extension;
    field.position.y = HEIGHT - HEIGHT * amount / 2;
    field.scale.y = amount;
    const reveal = THREE.MathUtils.smoothstep(amount, .82, 1);
    sign.visible = second.visible = reveal > 0;
    sign.scale.y = second.scale.y = reveal;
    eye.position.y = 3.38 + .047 * Math.sin(time * 1.8);
    eye.scale.setScalar(THREE.MathUtils.smoothstep(amount, .52, .77));
    eye.visible = amount > .52;
    rotor.rotation.z = time * .17 + (1 - amount) * 3;
    const flash = .15 * (1 + Math.cos(4 * time)) + (1 - reveal) * Math.pow(Math.cos(10 * travel), 4);
    lens.material.uniforms.gaze.value = .21 * Math.tanh(2.9 * Math.sin(time * 1.36));
    lens.material.uniforms.flash.value = flash;
    red.emissiveIntensity = 1.05 + flash * 1.65;
    field.material.uniforms.clock.value = time;
    field.material.uniforms.flash.value = flash;
  }
  function faceLab(inside) {
    root.rotation.y = inside ? Math.PI : 0;
  }
  return { update, faceLab };
}
