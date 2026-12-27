import * as THREE from 'three';

// The galleries sit above the coolant trunks, on the far side of the rails.
// Leave the north-east bank uncovered to frame Earth from the arrival pad.
const galleries = [
  [-15.45, 5.72, -4, Math.PI / 2, 3],
  [15.45, 5.72, -4, -Math.PI / 2, 3],
  [-9.1, 7.57, -14.99, 0, 2],
];
const pitch = 3.96;
const glassWidth = 3.66, glassHeight = 1.68;

const vertexShader = /* glsl */ `
  attribute float bay;
  varying float room;
  varying vec2 opening;
  varying vec3 sight;
  void main() {
    mat4 basis = modelMatrix * instanceMatrix;
    vec4 world = basis * vec4(position, 1.);
    // Units are metres. The panes use rigid transforms, so transposing the
    // rotation converts the camera ray to each bay's own coordinate system.
    sight = (world.xyz - cameraPosition) * mat3(basis);
    opening = position.xy;
    room = bay;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 limits;
  uniform float power;
  uniform float clockTime;
  varying float room;
  varying vec2 opening;
  varying vec3 sight;

  float band(float distanceFromCentre, float width, float pixel) {
    return 1. - smoothstep(width - pixel, width + pixel, abs(distanceFromCentre));
  }

  // Recessed cold aisles. The slot seams, data lamps and long lock rails
  // share a coordinate system, including when the ray turns onto a side wall.
  vec3 drives(vec2 p, vec3 tint, float pixel) {
    vec2 lane = p / vec2(.76, .235);
    vec2 cell = (fract(lane) - .5) * vec2(.76, .235);
    float rail = band(abs(cell.x) - .35, .021, pixel);
    float module = band(cell.y, .092, pixel) * band(cell.x, .31, pixel);
    float key = band(cell.x - .17, .09, pixel) * band(cell.y, .023, pixel);
    float led = band(cell.x + .20, .057, pixel) * band(cell.y, .024, pixel);
    float code = fract(dot(floor(lane), vec2(.37, .61)) + room * .57);
    float activity = .64 + .19 * sin(clockTime * 1.28 + code * 13.);
    vec3 plate = vec3(.029, .053, .077) * (1. + module + 2.2 * rail - key);
    return plate + led * activity * mix(tint, vec3(1., .47, .12), step(.78, code)) * 2.4;
  }

  void main() {
    // Each ray starts INSIDE the room, on its glazing. Take the nearest
    // positive exit through a wall, the ceiling, the floor or the far rack.
    vec3 ray = normalize(vec3(sight.xy, -sight.z));
    vec3 entry = vec3(opening, 0.);
    vec3 exitTime = (limits - sign(ray) * entry) / max(abs(ray), vec3(.00001));
    float depth = min(exitTime.z, min(exitTime.x, exitTime.y));
    vec3 hit = entry + depth * ray;
    float pixel = clamp(.60 * length(fwidth(hit)), .001, .14);
    float warm = step(.5, fract(room * .41 + .19));
    vec3 lamp = mix(vec3(.33, .74, 1.), vec3(1., .61, .25), warm);
    vec3 lit;
    if (exitTime.y <= min(exitTime.x, exitTime.z)) {
      float strip = band(abs(hit.x) - 1.18, .09, pixel);
      float baffle = band(fract(hit.z * 1.5) - .5, .055, pixel * 1.5);
      if (ray.y > 0.) {
        lit = vec3(.072, .106, .129) + lamp * (.16 + 1.8 * strip);
        lit *= 1. - .84 * baffle;
      } else {
        float track = band(abs(hit.x) - .79, .028, pixel);
        lit = vec3(.08, .12, .17) * (1. - baffle * .56);
        lit += lamp * (.19 * strip + .53 * track);
      }
    } else {
      bool rear = exitTime.z <= exitTime.x;
      float across = rear ? hit.x + limits.x : hit.z;
      lit = drives(vec2(across, hit.y + limits.y), lamp, pixel);
      float coving = band(hit.y - .90, .069, pixel);
      float duct = band(hit.y + .74, .10, pixel);
      lit = mix(lit, lamp * 1.32, coving);
      lit = mix(lit, vec3(.059, .105, .128), duct);
      lit *= rear ? 1. : .74;
    }
    // A physical service rail stands partway down the virtual aisle. At
    // grazing angles the ray can hit the side wall before reaching it.
    vec3 crossSection = entry + ray * (.81 / max(.001, ray.z));
    float mullion = band(crossSection.x + mix(.72, -.72, warm), .064, pixel);
    float rail = band(crossSection.y + .42, .038, pixel);
    lit = mix(lit, vec3(.03, .048, .066), max(mullion, rail) * step(.81, hit.z));
    // The protected air circuit keeps a narrow amber service light after
    // shutdown. Only the data-centre lighting follows the live rack.
    vec3 cold = vec3(.009, .018, .033);
    float recess = smoothstep(0., .18, min(1.83 - abs(opening.x), .84 - abs(opening.y)));
    vec3 color = mix(cold, lit, power * (.38 + .62 * recess));
    float safety = band(opening.x + 1.39, .16, pixel) * band(opening.y + .73, .022, pixel);
    color += vec3(.86, .32, .055) * safety;
    float edge = 1. - clamp(ray.z, 0., 1.);
    color += vec3(.028, .061, .102) * (.12 + edge * edge * edge);
    gl_FragColor = vec4(color, 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function createLunarInteriors(parent) {
  const rooms = galleries.reduce((total, row) => total + row[4], 0);
  const power = { value: 1 }, clockTime = { value: 0 };
  const glass = new THREE.PlaneGeometry(glassWidth, glassHeight);
  const ids = Float32Array.from({ length: rooms }, (_, i) => i);
  glass.setAttribute('bay', new THREE.InstancedBufferAttribute(ids, 1));
  const material = new THREE.ShaderMaterial({
    vertexShader, fragmentShader,
    uniforms: { limits: { value: new THREE.Vector3(1.90, 1.034, 2.65) }, power, clockTime },
  });
  const panes = new THREE.InstancedMesh(glass, material, rooms);
  panes.name = 'Cold aisle observation glass';
  const frames = [];
  const part = new THREE.Object3D();
  let index = 0;
  for (const [x, y, z, yaw, count] of galleries) {
    const pose = new THREE.Matrix4().makeRotationY(yaw).setPosition(x, y, z);
    function trim(paint, cx, cy, cz, w, h, d, turn = 0) {
      part.position.set(cx, cy, cz);
      part.rotation.z = turn;
      part.scale.set(w, h, d);
      part.updateMatrix();
      frames.push([paint, part.matrix.clone().premultiply(pose)]);
    }
    for (let i = 0; i < count; i++) {
      const dx = (i - (count - 1) / 2) * pitch;
      part.matrix.makeTranslation(dx, 0, .60);
      panes.setMatrixAt(index++, part.matrix.premultiply(pose));
      // The casing casts an actual shadow. Keep its front face behind the
      // entire pane so the virtual rear wall never clips the physical sill.
      trim(0x223240, dx, 0, -.84, 3.94, 2.13, 2.75);
      trim(0x0c1823, dx, 0, .56, 3.79, 1.82, .056);
      for (const side of [-1, 1]) {
        trim(0x89939b, dx + 1.91 * side, 0, .60, .074, 1.86, .22);
        trim(0xa0a8ab, dx, side * .958, .62, 3.94, .115, .235);
        trim(0xad6a27, dx + side * 1.72, .71, .65, .33, .091, .135, -side * .7854);
        trim(0x435261, dx + side * 1.5, -1.49, -.48, .21, 1, .47);
      }
    }
  }
  const hull = new THREE.InstancedMesh(new THREE.BoxGeometry(),
    new THREE.MeshStandardMaterial({ metalness: .48, roughness: .56 }), frames.length);
  hull.name = 'Cold aisle pressure hulls';
  hull.castShadow = hull.receiveShadow = true;
  const tint = new THREE.Color();
  frames.forEach(([paint, pose], i) => {
    hull.setMatrixAt(i, pose);
    hull.setColorAt(i, tint.setHex(paint));
  });
  parent.add(hull, panes);

  let cutoff, previous;
  return {
    update(time, phase, reduced = false) {
      const t = Number.isFinite(time) ? Math.max(0, time) : 0;
      clockTime.value = reduced ? 0 : t;
      if (phase !== 'secure') cutoff = undefined;
      else if (reduced || !previous) cutoff = t - 2;
      else cutoff ??= t;
      previous = phase;
      power.value = cutoff === undefined ? 1 :
        reduced ? 0 : 1 - THREE.MathUtils.smoothstep(t - cutoff, .29, 1.42);
    },
  };
}
