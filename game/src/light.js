import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Layer 0 is the player's view. The deck mirror and the two halves of the
// shadow map select their own objects, so no pass redraws another's detail.
export const MIRROR = 1, FIXED = 2, MOVING = 3, WARM = 4;
// Shadows sweep in steps of about two centimetres at the far end of the deck.
const SWEEP = .002;
// All sunlight in the hall passes one opening. Fit the shadow map to it, seen
// along the beam. Only the height of that view changes as the Sun climbs.
export function beam(elevation, out = {}) {
  out.left = -10.4;
  out.right = 3.24;
  out.bottom = -.52 - 9 * elevation;
  out.top = 5.79 - 5.04 * elevation;
  return out;
}

// A low Sun stretches each texel of the shadow map several times along the
// deck. The stock filter leaves those steps in every edge. This one averages
// four texels each way, so a step of one is lost in the penumbra.
export function soften(chunk) {
  const from = chunk.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )', chunk.indexOf('float getShadow(')) + 40;
  const to = chunk.indexOf('#elif defined( SHADOWMAP_TYPE_VSM )', from);
  if (from < 40 || to < 0) return chunk;
  return (chunk.slice(0, from) + /* glsl */`
      vec2 spot = shadowCoord.xy * shadowMapSize - .5, corner = floor( spot ), t = spot - corner;
      shadow = 0.;
      for ( int j = 0; j < 5; j ++ ) for ( int i = 0; i < 5; i ++ ) {
        vec2 share = vec2( i == 0 ? 1. - t.x : i == 4 ? t.x : 1., j == 0 ? 1. - t.y : j == 4 ? t.y : 1. );
        shadow += share.x * share.y * texture2DCompare( shadowMap, ( corner + vec2( i, j ) - 1.5 ) / shadowMapSize, shadowCoord.z );
      }
      shadow /= 16.;
    ` + chunk.slice(to)).replace('if ( frustumTest ) {', `
    #ifdef SHADOWMAP_TYPE_PCF_SOFT
      // Nothing beyond the edge of the beam sees the Sun.
      if ( ! inFrustum ) return 1. - shadowIntensity;
    #endif
    if ( frustumTest ) {`);
}
THREE.ShaderChunk.shadowmap_pars_fragment = soften(THREE.ShaderChunk.shadowmap_pars_fragment);

// Each row holds linear values for Earth's shadow, the opening limb and the
// full sunrise. The middle column is the approved look of the arrival shot.
const keys = {
  // Once clear of the limb the direct beam loses some red. Keep its
  // luminance steady while letting blue Earth light into the shadow side.
  sun: [[.21, .525, 1], [1, .539, .223], [1, .5, .18]],
  power: [.66, 2.15, 7.4],
  elevation: [.42, .2892, .19],
  sky: [[.16, .405, 1.08], [.497, .694, 1], [.625, .739, .965]],
  ground: [[.046, .1, .27], [.188, .087, .037], [.95, .39, .135]],
  fill: [.5, .57, 1.16],
  tilt: [.1, 0, .56],
  mirror: [.2, .32, .48],
  desk: [9, 13, 9],
  beacon: [12, 9.6, 4.8],
  bay: [30, 42, 48],
  exposure: [1.18, 1.22, 1.34],
  shafts: [0, .45, 1],
};

export function createLook() {
  return {
    sun: [0, 0, 0], sky: [0, 0, 0], ground: [0, 0, 0], power: 0, elevation: 0, fill: 0, tilt: 0,
    mirror: 0, desk: 0, beacon: 0, bay: 0, alarm: 0, exposure: 0, shafts: 0,
  };
}

// One pure function turns the shared mood into every light level in the room.
export function lookFor(dawn, alert, out = createLook()) {
  const t = Number.isFinite(dawn) ? 2 * THREE.MathUtils.clamp(dawn, 0, 1) : 1;
  const k = t < 1 ? 0 : 1, s = THREE.MathUtils.smoothstep(t, k, k + 1);
  for (const name in keys) {
    const left = keys[name][k], right = keys[name][k + 1];
    if (Array.isArray(left)) {
      for (let i = 0; i < 3; i++) out[name][i] = left[i] + (right[i] - left[i]) * s;
    } else out[name] = left + (right - left) * s;
  }
  const a = Number.isFinite(alert) ? THREE.MathUtils.clamp(alert, 0, 1) : 0;
  // Lockdown is told by where the light sits and how dark the vault becomes.
  // Its colour only confirms that.
  out.power *= 1 - .35 * a;
  out.fill *= 1 - .4 * a;
  out.tilt += .55 * a;
  out.mirror *= 1 - .3 * a;
  out.bay *= 1 - .5 * a;
  out.shafts *= 1 - a;
  // Both dimmers reach zero with zero slope as the overhead task light
  // gives way to the warning light beneath the instrument.
  out.desk *= 1 - THREE.MathUtils.smoothstep(a, 0, .4);
  out.alarm = 26 * THREE.MathUtils.smoothstep(a, .4, 1);
  return out;
}

// How much of the shafts to draw for a Sun at clip position x, y with cosine
// `facing` to the view. It reaches zero before the Sun passes behind the eye.
export function shaftFade(x, y, facing) {
  const ramp = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
  return ramp(.12, .5, facing) * (1 - ramp(1, 1.5, Math.max(Math.abs(x), Math.abs(y))));
}

export function createLight(scene) {
  const sun = new THREE.DirectionalLight();
  const fill = new THREE.HemisphereLight();
  sun.castShadow = true;
  sun.shadow.autoUpdate = false;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.normalBias = .025;
  sun.shadow.bias = -.0002;
  Object.assign(sun.shadow.camera, { near: .1, far: 40 });
  function lamp(color, range, x, y, z) {
    const light = new THREE.PointLight(color, 0, range);
    light.position.set(x, y, z);
    scene.add(light);
    return light;
  }
  scene.add(sun, fill, shutter());
  // Rake the key and the starboard receiver from above. The cooler bounce
  // sits behind the tilted display, facing the wing roots across the dais.
  // Keep its reach short so the aisle stays dark around the control plinth.
  const desk = lamp(0xffb86c, 7, 2.16, 3.46, 1.15);
  const beacon = lamp(0x75d3ff, 3.9, -.31, 1.27, -.86);
  const bay = lamp(0xffc984, 11, -2.6, 5.3, 7.5);
  // Every pass must see the same lights. A different set rebuilds materials.
  for (const light of [sun, fill, desk, beacon, bay]) light.layers.enableAll();

  const look = createLook(), wanted = new THREE.Vector3();
  const warm = desk.color.clone(), alarm = new THREE.Color(1, .115, .03);
  const home = desk.position.clone(), low = new THREE.Vector3(0, .8, -2.95);
  function update(mood, visible) {
    lookFor(mood.dawn, mood.alert, look);
    const flat = Math.hypot(visible.x, visible.z) || 1;
    // Light the deck from higher than the visible Sun, on the same bearing.
    const rise = Math.sin(look.elevation), reach = Math.cos(look.elevation) / flat;
    wanted.set(visible.x * reach, rise, visible.z * reach).multiplyScalar(16.4);
    if (sun.position.distanceTo(wanted) > SWEEP * 16.4) {
      sun.position.copy(wanted);
      beam(look.elevation, sun.shadow.camera).updateProjectionMatrix();
    }
    sun.color.fromArray(look.sun);
    sun.intensity = look.power;
    // The starboard gallery catches the port Sun. As daylight takes over
    // or the ceiling lamps cut out, its cool return grazes the opposite
    // edge of the enamel. Three normalizes this axis in view space.
    fill.position.set(look.tilt, 1, -.6 * look.tilt);
    fill.color.fromArray(look.sky);
    fill.groundColor.fromArray(look.ground);
    fill.intensity = look.fill;
    scene.environmentIntensity = look.mirror;
    beacon.intensity = look.beacon;
    bay.intensity = look.bay;
    // One lamp serves two roles. It changes place only while it is dark.
    const siren = look.alarm > 0;
    desk.position.copy(siren ? low : home);
    desk.color.copy(siren ? alarm : warm);
    desk.intensity = siren ? look.alarm : look.desk;
    return look;
  }
  return { sun, update };
}

// These paint their lamps into one shared material, so nothing marks them as lit.
const LAMPED = ['Hangar aircraft', 'Hangar frames'];

// Only light sources survive the deck's blur. Everything else is a silhouette.
function glows(material) {
  if (Array.isArray(material)) return material.some(glows);
  if (material.isShaderMaterial || material.isMeshBasicMaterial) return true;
  const { emissive, emissiveIntensity } = material;
  return Boolean(emissive) && Math.max(emissive.r, emissive.g, emissive.b) * emissiveIntensity > .4;
}

// Walls, vault, plinths and desks that hide the sky from the deck mirror.
function silhouettes() {
  const parts = [];
  const box = (x, y, z, w, h, d) => parts.push(new THREE.BoxGeometry(w, h, d).translate(x, y, z));
  for (const s of [-1, 1]) {
    box(8.13 * s, 3.2, -2, .2, 6.6, 12.4);
    box(8.13 * s, 3.2, 9, .2, 6.6, 10);
    box(6.3 * s, 2.8, 4.05, 3.4, 5.6, .16);
    box(4 * s, .5, -5.32, 1.5, .98, .4);
    box(7.72 * s, 5.95, -7.98, .6, .7, .12);
  }
  box(0, 6.45, 3, 16.4, .2, 22.2);
  box(0, 6.3, -7.98, 16.2, .5, .12);
  box(0, .13, -7.9, 16.2, .28, .5);
  box(0, 5.95, 4.05, 16, .8, .16);
  box(0, 3.2, 14.1, 16.4, 6.6, .2);
  box(0, .5, -.29, 1.5, .98, .42);
  parts.push(new THREE.CylinderGeometry(1.5, 1.5, .37, 40).translate(0, .19, -1.6));
  const mesh = new THREE.Mesh(mergeGeometries(parts), new THREE.MeshBasicMaterial({ color: 0x05080d }));
  for (const part of parts) part.dispose();
  mesh.name = 'Deck mirror • silhouettes';
  mesh.layers.set(MIRROR);
  return mesh;
}

// Daylight enters by the window alone. The hall trims its own sunlight against
// the glass with a soft edge, so this opening is a little wider than the real
// one and only stops the Sun reaching props through the walls.
function shutter() {
  const wall = new THREE.Shape(), glass = new THREE.Path();
  wall.moveTo(-24, -9).lineTo(24, -9).lineTo(24, 12).lineTo(-24, 12);
  for (let i = 0; i < 48; i++) {
    const a = -2 * Math.PI * (i + .5) / 48, c = Math.cos(a), d = Math.sin(a);
    const x = 5.82 * Math.sign(c) + 1.9 * c;
    glass[i ? 'lineTo' : 'moveTo'](x, 2.94 + 1.03 * Math.sign(d) + 1.9 * d - .0104 * x * x);
  }
  glass.closePath();
  wall.holes.push(glass);
  // The second wall stands between the hall and the bay.
  const bay = new THREE.Shape(), door = new THREE.Path();
  bay.moveTo(-12, -4).lineTo(12, -4).lineTo(12, 9).lineTo(-12, 9);
  door.moveTo(-4.6, -1).lineTo(-4.6, 5.6).lineTo(4.6, 5.6).lineTo(4.6, -1).closePath();
  bay.holes.push(door);
  const parts = [new THREE.ShapeGeometry(wall).translate(0, 0, -7.38), new THREE.ShapeGeometry(bay).translate(0, 0, 4.05)];
  const mesh = new THREE.Mesh(mergeGeometries(parts), new THREE.MeshBasicMaterial());
  for (const part of parts) part.dispose();
  mesh.name = 'Daylight shutter';
  mesh.layers.set(FIXED);
  mesh.castShadow = true;
  return mesh;
}

// The renderer culls by sphere, which keeps a merged wing, hall or cabinet
// alive from almost anywhere. Test boxes for the large ones, once per frame.
export function createVisibility(scene) {
  const items = [], frustum = new THREE.Frustum(), clip = new THREE.Matrix4(), below = new THREE.Box3();
  scene.updateMatrixWorld(true);
  scene.traverse(mesh => {
    if (!mesh.isMesh || mesh.isSkinnedMesh || !mesh.layers.isEnabled(0)) return;
    if (mesh.isInstancedMesh || mesh.isBatchedMesh || !mesh.frustumCulled) {
      if (glows(mesh.material)) mesh.layers.enable(MIRROR);
      return;
    }
    const { geometry } = mesh;
    if (!geometry.boundingSphere) geometry.computeBoundingSphere();
    if (!geometry.boundingBox) geometry.computeBoundingBox();
    const box = geometry.boundingBox.clone().applyMatrix4(mesh.matrixWorld);
    const size = geometry.boundingSphere.radius * mesh.matrixWorld.getMaxScaleOnAxis();
    // Inlays and contact shading lie in the mirror's own plane.
    const mirrored = box.max.y > .06 && size > .09 && (glows(mesh.material) || LAMPED.includes(mesh.name));
    if (mirrored) mesh.layers.enable(MIRROR);
    if (size > .7) items.push({ mesh, mirrored, box, at: mesh.matrixWorld.clone() });
  });
  scene.add(silhouettes());

  function update(camera, reflecting) {
    frustum.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    for (const item of items) {
      const { mesh, box, at } = item;
      if (!at.equals(mesh.matrixWorld)) {
        at.copy(mesh.matrixWorld);
        box.copy(mesh.geometry.boundingBox).applyMatrix4(at);
      }
      if (frustum.intersectsBox(box)) mesh.layers.enable(0);
      else mesh.layers.disable(0);
      if (!item.mirrored) continue;
      below.min.set(box.min.x, -box.max.y, box.min.z);
      below.max.set(box.max.x, -box.min.y, box.max.z);
      if (reflecting && frustum.intersectsBox(below)) mesh.layers.enable(MIRROR);
      else mesh.layers.disable(MIRROR);
    }
    return frustum;
  }
  return { update };
}

// Fixed casters are drawn once into a base map. When something moves, the
// base is copied back over the affected area and only that area's movers are
// drawn again. Parts are sorted by watching them, so new props need no flags.
export function createShadows(renderer, scene, sun) {
  const { shadow } = sun, size = shadow.mapSize.x;
  const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.BackSide });
  const copy = new THREE.ShaderMaterial({
    depthFunc: THREE.AlwaysDepth, blending: THREE.NoBlending,
    uniforms: { base: { value: null } },
    vertexShader: 'varying vec2 st; void main() { st = uv; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: `
      #include <packing>
      varying vec2 st;
      uniform sampler2D base;
      void main() {
        gl_FragColor = texture2D(base, st);
        gl_FragDepth = unpackRGBAToDepth(gl_FragColor);
      }`,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), copy);
  quad.frustumCulled = false;
  const flat = new THREE.Camera();
  const casters = [];
  // Rises whenever the part changes shape rather than place.
  function edition(mesh) {
    const { version } = mesh.geometry.attributes.position;
    if (mesh.isBatchedMesh) return version + mesh._matricesTexture.version;
    return mesh.isInstancedMesh ? version + mesh.instanceMatrix.version : version;
  }
  scene.traverse(mesh => {
    if (!mesh.isMesh || !mesh.castShadow) return;
    const { geometry } = mesh, many = mesh.isInstancedMesh || mesh.isBatchedMesh;
    if (many) mesh.computeBoundingSphere();
    else if (!geometry.boundingSphere) geometry.computeBoundingSphere();
    casters.push({
      mesh, many, sphere: many ? mesh.boundingSphere : geometry.boundingSphere,
      at: new THREE.Matrix4(), shown: null, version: -1, moving: false, stale: false,
      now: new THREE.Vector4(), before: new THREE.Vector4(0, 0, 0, -1),
    });
  });
  let base = null, map = null;
  const from = new THREE.Vector3(), center = new THREE.Vector3(), probe = new THREE.Sphere();
  const area = new THREE.Vector4(), white = new THREE.Color(1, 1, 1), clear = new THREE.Color();
  const make = () => new THREE.WebGLRenderTarget(size, size, {
    minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter,
  });

  function shown(object) {
    for (let o = object; o; o = o.parent) if (!o.visible) return false;
    return true;
  }
  // Furthest any point of the part has travelled since it was last drawn.
  function drift({ mesh, sphere, at }) {
    const a = at.elements, b = mesh.matrixWorld.elements, { x, y, z } = sphere.center;
    let shift = 0, turn = 0;
    for (let i = 0; i < 3; i++) {
      const p = b[i] - a[i], q = b[4 + i] - a[4 + i], r = b[8 + i] - a[8 + i];
      shift += (p * x + q * y + r * z + b[12 + i] - a[12 + i]) ** 2;
      turn += p * p + q * q + r * r;
    }
    return Math.sqrt(shift) + sphere.radius * Math.sqrt(turn);
  }
  // Bounds in the shadow map as centre and half extents, from 0 to 1.
  function locate(caster, out) {
    const { mesh, sphere } = caster;
    center.copy(sphere.center).applyMatrix4(mesh.matrixWorld);
    const r = sphere.radius * mesh.matrixWorld.getMaxScaleOnAxis() + .05;
    probe.set(center, r + 1.2);
    center.applyMatrix4(shadow.matrix);
    const { left, right, bottom, top } = shadow.camera;
    return out.set(center.x, center.y, r / (right - left), r / (top - bottom));
  }
  function visible(frustum) {
    // Follow the caster's shadow a few metres down the beam as well.
    const { x, y, z } = sun.position, k = 2.6 / Math.hypot(x, y, z);
    for (let i = 0; i < 4; i++) {
      if (frustum.intersectsSphere(probe)) return true;
      probe.center.x -= x * k; probe.center.y -= y * k; probe.center.z -= z * k;
    }
    return false;
  }
  function include(box) {
    if (box.w < 0) return;
    area.x = Math.min(area.x, box.x - box.z); area.y = Math.min(area.y, box.y - box.w);
    area.z = Math.max(area.z, box.x + box.z); area.w = Math.max(area.w, box.y + box.w);
  }
  const overlaps = box => box.w >= 0 && box.x + box.z > area.x && box.x - box.z < area.z &&
    box.y + box.w > area.y && box.y - box.w < area.w;

  function submit(target, layer) {
    const { camera } = shadow, { overrideMaterial } = scene;
    camera.layers.set(layer);
    scene.overrideMaterial = depth;
    renderer.setRenderTarget(target);
    renderer.render(scene, camera);
    scene.overrideMaterial = overrideMaterial;
  }

  function draw(frustum) {
    let rebuild = false;
    if (!map) {
      base = make();
      map = shadow.map = make();
      rebuild = true;
    }
    if (rebuild || !from.equals(sun.position)) {
      from.copy(sun.position);
      shadow.updateMatrices(sun);
      rebuild = true;
    }
    for (const caster of casters) {
      const { mesh } = caster, on = shown(mesh);
      const version = edition(mesh);
      if (caster.shown === null) {
        caster.at.copy(mesh.matrixWorld);
        caster.version = version;
        caster.shown = on;
        locate(caster, caster.before);
      }
      if (caster.many && version !== caster.version) mesh.computeBoundingSphere();
      const changed = on !== caster.shown || version !== caster.version;
      caster.stale = changed || drift(caster) > (caster.moving ? .004 : 1e-5);
      if (caster.stale && !caster.moving) caster.moving = rebuild = true;
      if (caster.moving) mesh.layers.disable(FIXED);
      else if (on) mesh.layers.enable(FIXED);
    }
    area.set(rebuild ? 0 : 1, rebuild ? 0 : 1, rebuild ? 1 : 0, rebuild ? 1 : 0);
    if (!rebuild) for (const caster of casters) {
      if (!caster.stale) continue;
      locate(caster, caster.now);
      // A shadow nobody can see keeps its old pose until it comes into view.
      if (!visible(frustum)) { caster.stale = false; continue; }
      include(caster.before);
      include(caster.now);
    }
    // Redrawing part of a neighbour that has since moved would tear its shadow.
    for (let grown = !rebuild; grown;) {
      grown = false;
      for (const caster of casters) {
        if (!caster.moving || caster.stale || caster.at.equals(caster.mesh.matrixWorld)) continue;
        if (!overlaps(locate(caster, caster.now)) && !overlaps(caster.before)) continue;
        caster.stale = grown = true;
        include(caster.before);
        include(caster.now);
      }
    }
    if (area.z <= area.x || area.w <= area.y) return;

    const { autoClear } = renderer, alpha = renderer.getClearAlpha(), target = renderer.getRenderTarget();
    const { frame } = renderer.info.render;
    renderer.getClearColor(clear);
    renderer.setClearColor(white, 1);
    if (rebuild) {
      renderer.autoClear = true;
      submit(base, FIXED);
    }
    // Leave room for the filter radius around the affected texels.
    const x = Math.max(0, Math.floor(area.x * size) - 3), y = Math.max(0, Math.floor(area.y * size) - 3);
    map.scissorTest = true;
    map.scissor.set(x, y, Math.min(size, Math.ceil(area.z * size) + 3) - x, Math.min(size, Math.ceil(area.w * size) + 3) - y);
    renderer.autoClear = false;
    copy.uniforms.base.value = base.texture;
    renderer.setRenderTarget(map);
    renderer.render(quad, flat);
    // A submission the renderer skipped must not be remembered as drawn.
    const drawn = renderer.info.render.frame !== frame;
    if (!drawn) from.setScalar(NaN);
    let any = false;
    for (const caster of casters) {
      if (!drawn || !caster.moving) continue;
      const { mesh } = caster;
      locate(caster, caster.now);
      if (!overlaps(caster.now)) { mesh.layers.disable(MOVING); continue; }
      any = true;
      mesh.layers.enable(MOVING);
      caster.before.copy(caster.now);
      caster.at.copy(mesh.matrixWorld);
      caster.version = edition(mesh);
      caster.shown = shown(mesh);
    }
    if (any) submit(map, MOVING);
    renderer.setRenderTarget(target);
    renderer.setClearColor(clear, alpha);
    renderer.autoClear = autoClear;
  }
  // Start this pass's shaders beside the room's. Instances need their own.
  function compile() {
    const parts = new THREE.Group(), color = new THREE.InstancedMesh(quad.geometry, depth, 1);
    color.setColorAt(0, white);
    parts.add(new THREE.Mesh(quad.geometry, depth), new THREE.InstancedMesh(quad.geometry, depth, 1), color);
    const previous = renderer.getRenderTarget();
    const scratch = new THREE.WebGLRenderTarget(1, 1);
    try {
      renderer.setRenderTarget(scratch);
      renderer.compile(parts, shadow.camera, scene);
      renderer.compile(quad, flat);
    } finally {
      // A failed warm-up can be retried on the same renderer.
      try { renderer.setRenderTarget(previous); }
      finally { scratch.dispose(); }
    }
  }
  function free() {
    base?.dispose();
    map?.dispose();
    base = map = shadow.map = null;
  }
  function dispose() {
    free();
    for (const item of [depth, copy, quad.geometry]) item.dispose();
  }
  return { draw, compile, free, dispose };
}
