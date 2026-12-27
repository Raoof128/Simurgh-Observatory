import * as THREE from 'three';
import * as maps from './earth.js';

// The orbit is fixed, so the sky depends on direction alone. Land, water, city
// lights and cloud amount come from NASA maps, already drawn in the panorama's
// own projection. The cloud deck is marched once through a height field into
// unlit terms: how much cloud covers each direction and how much light reaches
// it from a low and a high Sun. Every later frame relights those terms.

// Lengths are in units of 26 km, so the station flies 400 km up. The limb is
// where dot(direction, down) equals TANGENT.
export const geometry = /* glsl */ `
  const float RADIUS = 245.04, HEIGHT = 15.43, ORBIT = RADIUS + HEIGHT;
  const float TANGENT = .33909, THETA = 1.22485, SPREAD = 1.45, BACK = .17;

  // Length of a ray from the station to a shell above the ground.
  float reachShell(float along, float shell) {
    float a = ORBIT * along, r = RADIUS + shell;
    return a - sqrt(max(0., a * a - (ORBIT * ORBIT - r * r)));
  }
  // Panorama position of a point on the ground, given its bearing and arc.
  vec2 locate(vec2 heading, float arc) {
    float a = arc / RADIUS;
    float u = 1. - atan(RADIUS * sin(a), ORBIT - RADIUS * cos(a)) / THETA;
    vec2 q = heading * (1. - u * (SPREAD + (1. - SPREAD) * u));
    return vec2(.5 + .5 * q.x, (q.y + BACK) / (1. + BACK));
  }
`;

const panoramaFrame = /* glsl */ `
  uniform float extent;
  // Invert the angular spacing used when the panorama is read.
  bool direction(out vec2 heading, out float along, out float flatness) {
    vec2 q = (gl_FragCoord.xy - extent * vec2(1., BACK)) / extent;
    float r = length(q), s = 1. - min(r, 1.);
    heading = q / max(r, .00001);
    float u = (sqrt(SPREAD * SPREAD + 4. * (1. - SPREAD) * s) - SPREAD) / (2. * (1. - SPREAD));
    float theta = THETA * (1. - u);
    along = max(cos(theta), TANGENT + .00001);
    flatness = sin(theta);
    return r < 1.02;
  }
  // Ground position below a direction, as a bearing times an arc length.
  float arcTo(float along, float flatness) {
    float t = reachShell(along, 0.);
    return RADIUS * atan(t * flatness, ORBIT - t * along);
  }
`;

const plainNoise = /* glsl */ `
  uvec2 scramble(uvec2 v) {
    v = v * 1664525u + 1013904223u;
    v.x += v.y * 1664525u; v.y += v.x * 1664525u;
    v ^= v >> 16u;
    v.x += v.y * 1664525u; v.y += v.x * 1664525u;
    return v ^ (v >> 16u);
  }
  vec2 random2(vec2 p) { return vec2(scramble(uvec2(ivec2(p) + 40000)) >> 8u) / 16777216.; }
  float smoothNoise(vec2 p) {
    vec2 i = floor(p), f = fract(p), w = f * f * f * (f * (f * 6. - 15.) + 10.);
    vec4 c;
    for (int k = 0; k < 4; k++) {
      vec2 o = vec2(k & 1, k >> 1);
      c[k] = dot(random2(i + o) * 2. - 1., f - o);
    }
    return mix(mix(c.x, c.y, w.x), mix(c.z, c.w, w.x), w.y);
  }
  float cells(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    float nearest = 1.;
    for (int k = 0; k < 9; k++) {
      vec2 o = vec2(k % 3, k / 3) - 1.;
      vec2 v = o + random2(i + o + 91.) - f;
      nearest = min(nearest, dot(v, v));
    }
    return 1. - sqrt(nearest);
  }
`;

// Adds the detail below the map's resolution, then guesses a cloud-top height.
const deckShader = /* glsl */ `
  uniform sampler2D cover;
  ${geometry}
  ${panoramaFrame}
  ${plainNoise}
  void main() {
    vec2 heading;
    float along, flatness;
    gl_FragColor = vec4(0.);
    if (!direction(heading, along, flatness)) return;
    float arc = arcTo(along, flatness);
    vec2 g = heading * arc, uv = locate(heading, arc);
    float amount = max(0., texture2D(cover, uv).r * 1.10 - .10), mass = textureLod(cover, uv, 4.).r;
    float footprint = max(length(dFdx(g)), length(dFdy(g)));
    vec2 p = g + .12 * vec2(smoothNoise(g * 3.1), smoothNoise(g * 3.1 + 57.));
    float detail = 0., size = .30, gain = .46;
    for (int i = 0; i < 5; i++) {
      float fine = smoothNoise(p / size + 13.) * 1.5 + (cells(p / size) - .52) * .12;
      detail += gain * fine * smoothstep(1., .35, footprint / size);
      size *= .52;
      gain *= .74;
    }
    float ragged = sqrt(max(0., amount * (1. - amount)));
    float solid = smoothstep(.06, .98, amount + .40 * ragged * detail);
    // Veils stay thin enough to show the ground, decks close up.
    float a = mix(amount * (1. + .5 * detail), solid, smoothstep(.10, .45, amount));
    a = clamp(a, 0., 1.) * smoothstep(.015, .06, amount);
    // Thick cloud keeps a rolling top, thin cloud lies flat and low.
    float top = .016 + .040 * a * a * max(.3, 1. + 1.2 * detail) + .07 * smoothstep(.35, .9, mass) * a;
    gl_FragColor = vec4(a, clamp(top * 2.5, 0., 1.), 0., 1.);
  }
`;

const cloudShader = /* glsl */ `
  uniform sampler2D deck;
  ${geometry}
  ${panoramaFrame}
  // Light rakes in along the Sun's own bearing, so shadows fall toward the station.
  const vec2 SUNWARD = vec2(-.5153, .8570);
  const float TOP = .32;

  // Extinction at a height above the ground.
  float density(vec2 g, float z, float lod) {
    float arc = length(g);
    vec2 v = textureLod(deck, locate(g / max(arc, .0001), arc), lod).rg;
    float top = v.g * .4 + .004;
    return -log(1. - .97 * v.r) * 1.25 / top * smoothstep(top, top * .62, z);
  }
  float toward(vec2 g, float z, float slope) {
    float depth = 0., s = .02, stride = .03;
    for (int i = 0; i < 8; i++) {
      float h = z + s * slope;
      if (h > TOP) break;
      depth += density(g + SUNWARD * s, h, float(i) * .5) * stride;
      stride *= 1.75;
      s += stride * .8;
    }
    return depth;
  }

  void main() {
    vec2 heading;
    float along, flatness;
    gl_FragColor = vec4(0., 1., 1., 0.);
    if (!direction(heading, along, flatness)) return;
    float start = reachShell(along, TOP), finish = reachShell(along, 0.);
    float stride = (finish - start) / float(STEPS);
    float jitter = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
    float clear = 1.;
    vec3 light = vec3(0.);
    // The last step is the surface, which receives the shadow of everything above.
    for (int i = 0; i <= STEPS; i++) {
      bool sea = i == STEPS;
      float t = sea ? finish : start + stride * (float(i) + jitter);
      float across = t * flatness, down = ORBIT - t * along;
      float z = sea ? .002 : length(vec2(across, down)) - RADIUS;
      vec2 g = heading * RADIUS * atan(across, down);
      float d = sea ? 0. : density(g, z, 0.);
      if (!sea && d < .02) continue;
      vec2 deep = vec2(toward(g, z, .085), toward(g, z, .30));
      if (sea) {
        light.xy += clear * (.10 + .90 * exp(-deep * .7));
      } else {
        float kept = exp(-d * stride);
        float above = density(g, z + .03, 1.) * .05;
        vec2 reached = .86 * exp(-deep * .55) + .14 * exp(-deep * .08);
        light += clear * (1. - kept) * vec3(reached, .42 + .58 * exp(-above));
        clear *= kept;
        if (clear < .01) break;
      }
    }
    gl_FragColor = clamp(vec4(1. - clear, light) + (jitter - .5) / 255., 0., 1.);
  }
`;

// Packs land colour with one channel that is water texture below .2 and city light above .6.
const surfaceShader = /* glsl */ `
  uniform sampler2D land, coast, lights;
  ${geometry}
  ${panoramaFrame}
  ${plainNoise}
  void main() {
    vec2 heading;
    float along, flatness;
    gl_FragColor = vec4(0.);
    if (!direction(heading, along, flatness)) return;
    float arc = arcTo(along, flatness);
    vec2 g = heading * arc, uv = locate(heading, arc);
    float footprint = max(length(dFdx(g)), length(dFdy(g)));
    // Wind roughens the sea in long streaks between calmer slicks.
    vec2 w = mat2(.86, .51, -.51, .86) * g + .5 * vec2(smoothNoise(g * .5), smoothNoise(g * .5 + 31.));
    float wind = .5 + .75 * smoothNoise(w * vec2(.22, .5)) + .5 * smoothNoise(w * vec2(.7, 1.9) + 7.);
    wind += .42 * smoothNoise(w * vec2(2.2, 5.6) + 19.) * smoothstep(.5, .1, footprint);
    wind += .4 * smoothNoise(w * vec2(7., 15.) + 3.) * smoothstep(.12, .03, footprint);
    float dry = smoothstep(.02, .98, texture2D(coast, uv).r);
    float lamp = texture2D(lights, uv).r;
    gl_FragColor = vec4(texture2D(land, uv).rgb, mix(clamp(wind, 0., 1.) * .2, .6 + .4 * lamp, dry));
  }
`;

const vertexShader = /* glsl */ `
  varying vec3 ray;
  void main() {
    // Reconstruct the world direction without camera translation or a far-plane scale.
    vec2 xy = (position.xy + projectionMatrix[2].xy) /
              vec2(projectionMatrix[0].x, projectionMatrix[1].y);
    ray = vec3(xy, -1.0) * mat3(viewMatrix);
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`;

// Where the station's laser lands, on the turning Earth. The point keeps to the
// open glass beside the spine and follows a path of open sea, never within
// 120 km of a coast or a town. It crosses the ground too slowly to be seen.
export function landingAt(turn, target = new THREE.Vector2()) {
  const bearing = -.26 - (turn > 0 ? turn : .4 * turn), arc = 36 - 80 * THREE.MathUtils.clamp(turn, 0, .1);
  return target.set(Math.sin(bearing), Math.cos(bearing)).multiplyScalar(arc);
}

// The second world hangs from a tilted axis, so the gap closes toward the Sun
// and widens away from it. Both limbs break along ragged shelves.
export const second = /* glsl */ `
  const vec3 AXIS = vec3(-.167594, .985856, 0.), ACROSS = vec3(.985856, .167594, 0.);
  // It looms early and then slows, as large things do.
  float edgeOf(float approach) { return sin(mix(.74, .205, 1. - pow(1. - approach, 2.6))) * AXIS.y; }
  float shelf(float x) {
    float i = floor(x);
    vec2 r = fract(sin(vec2(i, i + 1.) * 12.9898 + 4.1) * 43758.5453);
    return mix(r.x, r.y, smoothstep(.34, .66, x - i));
  }
  float parted(float x, float seed) { return smoothstep(.53, .43, abs(x + .07 * (shelf(x * 9. + seed) - .5))); }
  float torn(float x, float seed) {
    return parted(x, seed) * (.040 + .070 * shelf(x * 6.3 + seed) + .018 * shelf(x * 23. + seed));
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D clouds, surface;
  uniform float seconds, night, turn;
  uniform vec3 sun;
  uniform vec3 strike;
  varying vec3 ray;
  ${geometry}
  const vec3 DOWN = vec3(0., -.90166, -.43244), AHEAD = vec3(0., .43244, -.90166);
  #ifdef STRAINED
    uniform float approach, rift, blast, crack;
    uniform vec2 landing;
    ${second}
  #endif

  vec3 hash(vec3 p) {
    p = fract(p * vec3(.1031, .1030, .0973));
    p += dot(p, p.yxz + 33.33);
    return fract((p.xxy + p.yxx) * p.zyx);
  }
  float wave(float x) {
    float i = floor(x), f = fract(x);
    f *= f * (3. - 2. * f);
    vec2 r = fract(sin(vec2(i, i + 1.) * 12.9898) * 43758.5453);
    return mix(r.x, r.y, f);
  }

  vec3 stars(vec3 d, float pixel) {
    // Stereographic coordinates keep points round even near the edge of the glass.
    float scale = 104. / (1. + abs(d.z));
    vec2 p = d.xy * scale;
    vec3 r = hash(vec3(floor(p), sign(d.z) * 71.));
    // Night adapts the eye to a faint band of smaller stars.
    float band = dot(d, vec3(.61, -.69, .39));
    float least = .905 - .2 * night * exp(-band * band * 14.);
    if (r.z < least) return vec3(0.);
    vec2 off = fract(p) - (.1 + .8 * r.xy);
    float power = pow(r.z, 92.);
    float size = scale * max(pixel, .0008) * (.43 + .18 * power);
    float radius = dot(off,off) / (size * size);
    vec3 tint = mix(vec3(.55,.78,1.),vec3(1.,.89,.74),r.y);
    return tint * (.019 * (1. + 1.4 * night) * smoothstep(least, least + .02, r.z) + 1.38 * power) *
           (exp(-radius) + .009 * power * exp(-.19 * radius));
  }

  vec3 crescent(vec3 sky, vec3 d, float pixel) {
    vec3 moon = normalize(vec3(.49,.295,-1.));
    vec3 delta = (d - moon) / .012;
    float radius = length(delta);
    float aa = pixel * 48.;
    if (radius >= 1. + aa) return sky;
    // The elliptic terminator turns with the Sun in the Moon's tangent plane.
    vec3 toward = normalize(sun - moon * dot(moon, sun));
    float x = dot(delta, toward);
    float y = dot(delta, cross(moon, toward));
    float limb = 1. - smoothstep(1. - aa, 1. + aa, radius);
    float phase = .76 * sqrt(max(0., 1. - y * y));
    float lit = smoothstep(phase - aa, phase + aa, x);
    return mix(sky, vec3(.003,.004,.006) + vec3(.74,.56,.40) * lit * max(x,0.), limb);
  }

  vec3 aurora(vec2 dir, float lift) {
    float x = atan(dir.x, dir.y);
    vec3 sum = vec3(0.);
    for (int i = 0; i < 2; i++) {
      float n = float(i);
      float sway = seconds * (.014 + .005 * n) + n * 40.;
      // Pleats along the ribbon bunch its rays where the curtain folds.
      float pleat = .018 * sin(x * 23. + sway * 1.9) + .035 * sin(x * 9. - sway);
      float base = .058 + .022 * n + .026 * sin(x * 2.6 + .7 + n * 2.4 + sway * .7) + .5 * pleat * (.4 + .3 * sin(x * 4. + n));
      float rays = mix(wave((x + pleat) * 46. + sway), wave((x + pleat * 1.6) * 140. - sway * 2.), .42);
      float drift = wave(x * 4.1 + n * 9. + sway * .5);
      float tall = .010 + .040 * rays * drift;
      float y = lift - base;
      float body = y < 0. ? exp(y * 420.) : .55 * exp(-y / tall) + .45 * exp(-y / (tall * .3));
      float fade = smoothstep(-.42, -.02, x) * smoothstep(1.35, .8, x) * (.12 + .88 * smoothstep(.05, .75, drift));
      vec3 hue = mix(vec3(.03, .42, .19), vec3(.03, .07, .17), smoothstep(.0, .07, y));
      sum += hue * body * (.35 + .9 * rays * rays) * fade * (1. - .55 * n);
    }
    return sum;
  }

  void main() {
    vec3 d = normalize(ray);
    float pixel = max(length(dFdx(d)), length(dFdy(d)));
    float along = dot(d, DOWN);
    float depth = along - TANGENT;
    vec2 level = vec2(d.x, dot(d, AHEAD));
    float flatness = max(length(level), .00001);
    vec2 dir = level / flatness;
    vec2 noon = normalize(vec2(sun.x, dot(sun, AHEAD)));
    // Sun height above the limb in radians.
    float height = TANGENT - dot(sun, DOWN);
    float day = smoothstep(-.07, .015, height);
    float gold = smoothstep(.0, .13, height);
    float r = length(d - sun);
    float beside = 1. - dot(dir, noon);
    float aa = max(.0004, .62 * pixel);
    float seen = smoothstep(-.011, .011, height);
    #ifdef STRAINED
      float bearing = atan(dir.x, dir.y);
      float bite = rift * torn(bearing, 3.), sunk = depth;
      float whole = 1. - smoothstep(.0, .016, bite);
      // The heat of the break is gone by the time everything holds still.
      float ember = 1. - smoothstep(.55, 1., rift);
      depth -= bite;
    #endif
    vec3 color = vec3(.0012, .0021, .0038);

    if (depth < aa) {
      color += stars(d, pixel) * smoothstep(.0, .03, -depth) * (1. - .75 * exp(-r * 4.) * day);
      #ifndef STRAINED
        color = crescent(color, d, pixel);
      #endif
      if (night > .001 && depth > -.4) color += night * aurora(dir, -depth);
      if (r < .34) {
        vec2 v = d.xy - sun.xy;
        float a = atan(v.y, v.x + .000001);
        float rays = .5 + .3 * cos(21. * a) + .2 * cos(37. * a);
        color += seen * vec3(1., .208, .016) * (2.8 + 5.3 * rays * rays) * exp(-r * 48.);
      }
      color += vec3(13., 10., 6.) * (1. - smoothstep(.011 - aa, .011 + aa, r));
    }

    if (depth > -aa) {
      float low = max(along, TANGENT + .00001);
      float t = reachShell(low, 0.);
      float bend = atan(t * flatness, ORBIT - t * low);
      float c = cos(turn), s = sin(turn);
      vec2 east = mat2(c, s, -s, c) * dir;
      vec2 uv = locate(east, bend * RADIUS);
      vec4 cloud = texture2D(clouds, uv, -.6);
      vec4 ground = texture2D(surface, uv, -.6);
      float dry = smoothstep(.2, .6, ground.a);

      // Local upright, and how high the Sun stands there. The true angles are
      // twilight for most of the view, so a raised Sun lights the picture.
      vec3 up = sin(bend) * vec3(dir.x, AHEAD.yz * dir.y) - cos(bend) * DOWN;
      float facing = max(-dot(d, up), .015);
      float stand = dot(sun, up);
      float bright = day * mix(.13, 1., smoothstep(-.36, .03, stand)) * mix(.80, 1.10, gold);
      #ifdef STRAINED
        // The other world takes the daylight away, and the towns come on.
        bright *= mix(1., .11, approach);
      #endif
      // Only the ground close to the Sun's bearing sees it through deep air.
      float warm = exp(-r * r * mix(6.8, 2.7, gold));
      vec3 beam = mix(vec3(.84, .84, .82), vec3(2.35, 1.42, .68), smoothstep(.04, .6, warm));
      beam = mix(beam, vec3(4.6, 2.05, .56), smoothstep(.55, 1., warm)) * bright;
      vec3 skylight = mix(vec3(.0035, .0060, .0125), vec3(.040, .062, .098), day * (.22 + .78 * bright));
      float lit = mix(cloud.g, cloud.b, gold * .38);

      vec3 paint = pow(ground.rgb, vec3(1.8));
      float ripple = clamp(ground.a / .2, 0., 1.);
      vec3 water = (mix(paint, vec3(dot(paint, vec3(.3, .5, .2))), .35) * .34 + vec3(.002, .005, .008)) * (.8 + .4 * ripple);
      vec3 base = mix(water * (skylight * 7. + beam * .30), paint * (vec3(dot(skylight, vec3(.33))) * .9 + beam * .46 * lit), dry);

      // The glitter path is the Sun mirrored in wind-tilted facets.
      vec3 raised = normalize(sun + up * mix(.16, .10, gold));
      vec3 facet = normalize(raised - d);
      float tilt = max(dot(facet, up), .05);
      float slope = 1. / (tilt * tilt) - 1.;
      float rough = mix(.032, .060, ripple);
      float glint = exp(-slope / rough) / rough;
      float fresnel = .02 + .98 * pow(1. - max(dot(-d, facet), 0.), 5.);
      float mirror = glint * fresnel * .24;
      base += (1. - dry) * day * mix(vec3(1.5, 1.16, .80), vec3(3.4, 1.80, .70), smoothstep(.1, .9, warm)) * mirror / (1. + 1.3 * mirror) * lit * lit * (.7 + .6 * ripple);

      float lamps = max(0., ground.a * 2.5 - 1.5);
      #ifdef STRAINED
        // The front crosses the land once and puts its towns out.
        float away = length(east * bend * RADIUS - landing), front = 78. * crack;
        lamps *= smoothstep(front - 5., front + 1., away);
      #endif
      base += vec3(2.1, 1.32, .64) * lamps * lamps * mix(.85, .0, smoothstep(.02, .38, bright));

      vec3 earth = base * (1. - cloud.r) + cloud.r * beam * lit * .92 + skylight * cloud.a * 1.5;
      // Thin edges in front of the Sun carry its light forward.
      earth += beam * cloud.r * (1. - cloud.r) * warm * warm;
      if (night > .001) {
        // Cities warm the underside of the deck and lightning swells inside it.
        float under = max(0., texture2D(surface, uv, 2.).a * 2.5 - 1.5);
        earth += night * vec3(.30, .16, .06) * under * under * cloud.r;
        vec2 near = (east * bend * RADIUS - strike.xy) / vec2(2.6, 2.2);
        earth += night * strike.z * vec3(.045, .064, .13) * exp(-dot(near, near)) * cloud.a * (.25 + cloud.a);
      }

      #ifdef STRAINED
        earth *= mix(1., .55, approach);
        float ring = (away - front) / (.55 + .035 * front);
        float passed = smoothstep(front + .5, front - 6., away) * step(.0001, crack);
        earth *= 1. - .45 * passed;
        earth += vec3(1.9, .72, .20) * exp(-ring * ring) * (.10 + cloud.r * cloud.b)
          * smoothstep(0., .06, crack) * (1. - smoothstep(.45, .95, crack));
        earth += blast * (vec3(9., 6.4, 4.) * exp(-away * away * 3.2) + vec3(.95, .55, .28) * exp(-away * away * .030) * (.22 + cloud.a));
        earth += ember * vec3(2.4, .95, .26) * exp(-away * away * .5) * smoothstep(.02, .2, crack);
        // The break shows the crust in section, with heat low in the wall.
        float deep = (.006 + .030 * shelf(bearing * 13.) * shelf(bearing * 41.)) * smoothstep(.004, .03, bite);
        float cut = smoothstep(deep, deep * .8 - .0004, depth);
        float bed = shelf(bearing * 130. + shelf(depth * 420.) * 3.), hot = smoothstep(.45, .95, shelf(bearing * 17. + 5.));
        vec3 wall = mix(vec3(.005, .004, .004), vec3(.022, .016, .012), bed) * (.5 + 2. * warm);
        wall += vec3(.95, .25, .038) * pow(clamp(depth / max(deep, .0001), 0., 1.), 3.) * hot * (.4 + .6 * bed) * .5 * ember;
        earth = mix(earth, wall, cut);
      #endif

      // Air between the station and the ground scatters blue in and takes it out of the beam.
      vec3 thin = exp(-vec3(.062, .098, .170) * mix(.8, 1.1, day) / facing);
      vec3 air = mix(vec3(.32, .45, .63), vec3(1.5, .90, .46), smoothstep(.25, .95, warm)) * (.05 + .55 * bright) * day;
      earth = earth * thin + air * (1. - thin) + night * vec3(.0006, .0016, .0034);
      color = mix(color, earth, smoothstep(-aa, aa, depth));
    }

    // Air seen edge-on. Density falls with height, so low air saturates to white
    // while only the blue survives higher up, and all of it fades into black.
    float lift = (ORBIT * min(flatness, 1.) - RADIUS) * 26.;
    if (along < TANGENT + .02 && along > -.2) {
      float high = max(depth > 0. ? 0. : lift, 0.);
      #ifdef STRAINED
        high *= mix(1., 2.6, approach);
      #endif
      vec3 column = vec3(.55, 1.35, 3.3) * exp(-high / 8.5);
      vec3 path = 1. - exp(-column);
      float reach = smoothstep(-.17, .02, height - .12 * beside);
      float blaze = exp(-beside * mix(17., 11., gold));
      vec3 through = mix(vec3(1.), vec3(1., .42, .10), blaze * exp(-high / 7.) * mix(1., .6, gold));
      float power = reach * mix(.06, 1., exp(-beside * mix(5., 3., gold))) * mix(1., .30, night);
      float edge = depth > 0. ? exp(-depth * 260.) : 1.;
      #ifdef STRAINED
        power *= whole * mix(1., .34, approach);
      #endif
      color += power * (.55 + 2.1 * blaze) * path * through * edge * vec3(.80, .94, 1.12);
    }
    #ifdef STRAINED
      float edge = edgeOf(approach), far = RADIUS / sqrt(1. - edge * edge);
      float over = dot(d, AXIS);
      vec2 flank = vec2(dot(d, ACROSS), -d.z);
      float wide = max(length(flank), .00001);
      flank /= wide;
      float apart = 1. - dot(flank, normalize(vec2(dot(sun, ACROSS), -sun.z)));
      float reach = atan(flank.x, flank.y) + .03, gash = rift * torn(reach, 17.);
      float under = over - edge - gash;

      // The last daylight is squeezed between the two limbs and hugs them both.
      // What outlives the break is one low glow behind the dark shapes.
      vec2 gap = max(vec2(-depth, -under), 0.);
      float sliver = (exp(-gap.x * 64.) + .5 * exp(-gap.y * 64.)) * exp(-(gap.x + gap.y) * 9. - beside * 3.);
      color += step(depth, 0.) * (approach * approach * (1. - rift) * vec3(1.20, .94, .70) * sliver
        + rift * vec3(.30, .180, .092) * exp(-r * 9.5));
      vec2 raw = vec2(smoothstep(.0, .03, bite), smoothstep(.0, .03, gash));
      // The glow leaves a smooth line, or every ledge would throw a streak.
      vec2 off = max(rift * .085 * vec2(parted(bearing, 3.), parted(reach, 17.)) - vec2(sunk, over - edge), 0.);
      color += ember * step(depth, 0.) * (vec3(.092, .025, .0045) * raw.x * exp(-off.x * 38.) + vec3(.034, .010, .0025) * raw.y * exp(-off.y * 44.));

      if (under > -aa) {
        float low = max(over, edge + .00001), a = far * low;
        float t = a - sqrt(max(0., a * a - (far * far - RADIUS * RADIUS)));
        float bend = atan(t * wide, far - t * low);
        vec3 up = sin(bend) * (ACROSS * flank.x - vec3(0., 0., flank.y)) - cos(bend) * AXIS;
        // It is a mirror of the ground below, read out to its own horizon.
        vec2 uv = locate(vec2(-flank.x, flank.y), 83. * bend / acos(RADIUS / far));
        vec4 cloud = texture2D(clouds, uv, -.4), ground = texture2D(surface, uv, -.4);
        float dry = smoothstep(.2, .6, ground.a), lamps = max(0., ground.a * 2.5 - 1.5);
        float dawnside = smoothstep(-.06, .20, dot(sun, up)) * exp(-apart * 3.2);
        vec3 paint = mix(vec3(.010, .016, .026), pow(ground.rgb, vec3(1.8)) * .5, dry);
        paint = mix(paint, vec3(.62) * mix(.35, 1., cloud.g), cloud.r);
        vec3 twin = paint * (vec3(.085, .060, .040) * dawnside + vec3(.0040, .0056, .0084));
        twin += vec3(1.7, 1.02, .48) * lamps * lamps * .34 * (1. - cloud.r) * (1. - rift);
        float deep = (.005 + .028 * shelf(reach * 11.) * shelf(reach * 37.)) * smoothstep(.004, .03, gash);
        float cut = smoothstep(deep, deep * .8 - .0004, under), bed = shelf(reach * 120. + shelf(under * 420.) * 3.);
        float hot = smoothstep(.5, .95, shelf(reach * 15. + 2.)) * pow(clamp(under / max(deep, .0001), 0., 1.), 3.);
        twin = mix(twin, mix(vec3(.004), vec3(.014, .011, .010), bed) + vec3(.34, .09, .014) * hot * .5 * ember, cut);
        color = mix(color, twin, smoothstep(-aa, aa, under));
      }
      if (over > edge - .06) {
        float high = max((far * min(wide, 1.) - RADIUS) * 26., 0.) * step(under, 0.);
        vec3 path = 1. - exp(-vec3(.9, 1.1, 1.4) * exp(-high / 2.4));
        float rim = .16 + .22 * exp(-apart * 4.);
        color += approach * rim * (1. - raw.y) * path * (under > 0. ? exp(-under * 520.) : 1.) * vec3(.98, .94, .90);
      }
    #endif
    float glow = smoothstep(-.09, .0, height);
    color += seen * vec3(3.8, 1.72, .32) * exp(-r * 76.) + glow * vec3(.15, .055, .018) * exp(-r * 13.);

    // Airglow: a faint shell near 95 km seen edge-on.
    float skin = (lift - 95.) / 7.;
    if (depth < 0. && along > 0.) color += night * vec3(.0095, .0125, .0048) * (exp(-skin * skin) + .30 * exp(min(skin, 0.) * .20) * smoothstep(.6, -.6, skin));

    #ifdef STRAINED
      // Two tones are left. Dark things turn to steel and only light keeps gold.
      float value = dot(color, vec3(.27, .60, .13));
      float heat = smoothstep(-.12, .42, (color.r - color.b) / max(color.r + color.b, .0001));
      heat *= smoothstep(.004, .09, value);
      color = mix(color, value * mix(vec3(.84, 1.00, 1.28), vec3(1.42, .93, .50), heat), .84 * approach);
    #endif

    float dither = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) - .5;
    color = max(vec3(0.), color + dither * (color * .018 + .00012));
    gl_FragColor = vec4(color,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const fullScreen = /* glsl */ `void main() { gl_Position = vec4(position.xy, 0., 1.); }`;

// Decoding starts with the script, well before the first frame needs the maps.
const pictures = typeof Image === 'undefined' ? null : Object.entries(maps).map(([name, source]) => {
  const image = new Image();
  image.src = source;
  return [name, image];
});
const decoded = () => pictures.every(([, image]) => image.complete);

function bake(renderer, extent, steps) {
  const scene = new THREE.Scene(), camera = new THREE.Camera();
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  quad.frustumCulled = false;
  scene.add(quad);
  // This runs inside another render, possibly a reflection. Leave it no trace.
  const target = renderer.getRenderTarget(), face = renderer.getActiveCubeFace();
  const level = renderer.getActiveMipmapLevel(), shadows = renderer.shadowMap.autoUpdate;
  const temporary = [quad.geometry];
  const mipped = {
    depthBuffer: false, type: THREE.UnsignedByteType,
    minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter,
  };
  function shader(fragment, uniforms, defines = {}) {
    const material = new THREE.ShaderMaterial({
      vertexShader: fullScreen, fragmentShader: fragment, uniforms, defines, depthTest: false, depthWrite: false,
    });
    temporary.push(material);
    return material;
  }
  // Only the final pass over a target needs to refresh its smaller levels.
  function draw(into, material, last = true) {
    quad.material = material;
    into.texture.generateMipmaps = last;
    renderer.setRenderTarget(into);
    renderer.render(scene, camera);
  }
  function panorama(size, format = THREE.RGBAFormat) {
    return new THREE.WebGLRenderTarget(size * 2, Math.round(size * 1.17), { ...mipped, format });
  }

  let surface, clouds;
  try {
    const sources = {};
    for (const [name, image] of pictures) {
      const map = new THREE.Texture(image.naturalWidth ? image : null);
      if (name !== 'land') map.format = THREE.RedFormat;
      map.needsUpdate = Boolean(image.naturalWidth);
      sources[name] = { value: map };
      temporary.push(map);
    }
    const wide = { value: extent }, narrow = { value: Math.min(800, extent) };
    const deck = panorama(extent, THREE.RGFormat);
    temporary.push(deck);
    surface = panorama(narrow.value);
    clouds = panorama(extent);
    renderer.shadowMap.autoUpdate = false;
    try {
      draw(surface, shader(surfaceShader, { land: sources.land, coast: sources.coast, lights: sources.lights, extent: narrow }));
      draw(deck, shader(deckShader, { cover: sources.cover, extent: wide }));
      const march = shader(cloudShader, { deck: { value: deck.texture }, extent: wide }, { STEPS: steps });
      // Strips keep each submission short on slower graphics hardware.
      const strips = 8, { width, height } = clouds;
      clouds.scissorTest = true;
      for (let i = 0; i < strips; i++) {
        const from = Math.floor(height * i / strips);
        clouds.scissor.set(0, from, width, Math.floor(height * (i + 1) / strips) - from);
        draw(clouds, march, i === strips - 1);
        renderer.getContext().flush();
      }
    } finally {
      renderer.shadowMap.autoUpdate = shadows;
      renderer.setRenderTarget(target, face, level);
    }
    return { clouds, surface, extent, users: 0 };
  } catch (error) {
    // Only a completed pair can be owned and released by the orbit cache.
    clouds?.dispose();
    surface?.dispose();
    throw error;
  } finally {
    for (const item of temporary) item.dispose();
  }
}

// The station and the flight simulator look out on the same orbit.
const orbits = new WeakMap();

function release(renderer) {
  const orbit = orbits.get(renderer);
  if (!orbit || --orbit.users > 0) return;
  orbit.clouds.dispose();
  orbit.surface.dispose();
  orbits.delete(renderer);
}

// The Sun keeps its bearing and only climbs. At .5 it rests on the limb.
export function sunAt(dawn, target = new THREE.Vector3()) {
  return target.set(-.555, .049 + .3 * (dawn - .5), -1).normalize();
}

// Distant lightning, one slow swell at a time. It takes about a second to
// brighten and longer to fade, so it can never read as a flash.
const cells = [[-2, 26], [16, 38], [-12, 48], [9, 22], [4, 58]];
export function lightning(time, target = new THREE.Vector3()) {
  const beat = 9.5, turn = Math.floor(time / beat), t = time - turn * beat;
  const swell = THREE.MathUtils.smoothstep(t, 2, 3.3) * (1 - THREE.MathUtils.smoothstep(t, 3.3, 6.6));
  const [x, y] = cells[((turn * 2) % cells.length + cells.length) % cells.length];
  return target.set(x, y, swell);
}

export function createSky(scene) {
  const sun = sunAt(.5);
  const uniforms = {
    clouds: { value: null }, surface: { value: null }, seconds: { value: 0 },
    night: { value: 0 }, turn: { value: 0 }, sun: { value: sun }, strike: { value: new THREE.Vector3() },
  };
  const material = new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader, depthWrite: false });
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  sky.name = 'Orbital sunrise';
  sky.frustumCulled = false;
  // Opaque room geometry rejects hidden sky fragments before shading.
  sky.renderOrder = 1000;
  const buffer = new THREE.Vector2();
  let owner;
  sky.onBeforeRender = renderer => {
    if (!decoded()) return;
    renderer.getDrawingBufferSize(buffer);
    const extent = buffer.x * buffer.y > 700000 ? 1120 : 704;
    let orbit = orbits.get(renderer);
    // The other camera may have replaced both targets on a larger viewport.
    if (owner === renderer && orbit?.extent >= extent &&
        uniforms.clouds.value === orbit.clouds.texture &&
        uniforms.surface.value === orbit.surface.texture) return;
    if (!orbit || orbit.extent < extent) {
      const finer = bake(renderer, extent, extent > 704 ? 56 : 36);
      if (orbit) {
        orbit.clouds.dispose();
        orbit.surface.dispose();
        finer.users = orbit.users;
      }
      orbits.set(renderer, orbit = finer);
    }
    if (!owner) orbit.users++;
    owner = renderer;
    uniforms.clouds.value = orbit.clouds.texture;
    uniforms.surface.value = orbit.surface.texture;
  };
  material.addEventListener('dispose', () => {
    if (owner) release(owner);
    owner = null;
  });
  scene.add(sky);

  // The same sky under a second world. It is a separate program, so the
  // ordinary sunrise keeps its own shader and never pays for the takeover.
  function strain() {
    const own = {
      sun: { value: sunAt(.5) }, night: { value: 0 }, landing: { value: landingAt(0) },
      approach: { value: 0 }, rift: { value: 0 }, blast: { value: 0 }, crack: { value: 0 },
    };
    const dome = new THREE.Mesh(sky.geometry, new THREE.ShaderMaterial({
      uniforms: { ...uniforms, ...own }, vertexShader, fragmentShader, defines: { STRAINED: 1 }, depthWrite: false,
    }));
    // Some passes read zero alpha as open sky, and others show it on the page.
    // The ordinary sky is told which, so follow it.
    function follow({ material }) {
      const { blending, blendSrc, blendDst, blendSrcAlpha, blendDstAlpha } = sky.material;
      Object.assign(material, { blending, blendSrc, blendDst, blendSrcAlpha, blendDstAlpha });
    }
    dome.name = 'Two horizons';
    dome.frustumCulled = dome.visible = false;
    dome.renderOrder = sky.renderOrder;
    dome.onBeforeRender = renderer => {
      sky.onBeforeRender(renderer);
      follow(dome);
    };
    scene.add(dome);
    return { dome, uniforms: own, shared: uniforms, follow, show(on) { dome.visible = on; sky.visible = !on; } };
  }

  function update(time, mood) {
    const dawn = Number.isFinite(mood?.dawn) ? THREE.MathUtils.clamp(mood.dawn, 0, 1) : .5;
    if (Number.isFinite(time)) {
      uniforms.seconds.value = time;
      // Earth turns under the station without changing any line of sight, so
      // the baked parallax stays exact. The swing keeps the seam behind it.
      uniforms.turn.value = .2 * Math.sin(time * .0024);
      lightning(time, uniforms.strike.value);
    }
    uniforms.night.value = 1 - THREE.MathUtils.smoothstep(dawn, .08, .4);
    sunAt(dawn, sun);
  }
  return { update, sun, strain };
}
