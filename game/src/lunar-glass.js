import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { lunarSunDirection } from './lunar-light.js';

// The two long barrels and their lenses share the same pitch and yaw.
// Express both poses in the cabinet's space so the recessed glass and
// elevated optics can share one draw call.
const orientation = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(-0.173, -0.247, 0, 'YXZ'));
export const witnessOptics = [
  orientation.clone().scale(new THREE.Vector3(.724, .724, .724)).setPosition(-.523, 3.221, -.38),
  orientation.clone().setPosition(.755, 3.455, -.338),
];

// The two glasses share a clock with the power bus. Their reflections use
// the camera vector in lens space and therefore still move on reduced motion.
const vertexShader = /* glsl */ `
  varying vec2 point;
  varying vec3 sight;
  varying vec3 lensNormal;
  varying float channel;
  varying float elevated;
  void main() {
    vec4 view = modelViewMatrix * vec4(position, 1.);
    point = uv * 2. - 1.;
    elevated = step(1., position.y);
    channel = step(0., position.x);
    sight = -view.xyz * mat3(modelViewMatrix);
    lensNormal = normal;
    gl_Position = projectionMatrix * view;
  }
`;

const scope = /* glsl */ `
  varying vec2 point;
  varying vec3 sight;
  uniform float sweep;
  uniform float power;
  uniform float linked;
  float trace(float y) {
    float width = max(fwidth(y), .012);
    return 1. - smoothstep(.0, .008 + .8 * width, abs(y));
  }
  void main() {
    vec3 ray = normalize(sight);
    vec2 p = point + ray.xy * vec2(.019,.083);
    float t = p.x * .5 + .5;
    // A ruled graticule sits behind the flat cover. Fade fine subdivisions
    // before they fall below a pixel on the walk up to the relay.
    vec2 cells = p * vec2(10.,2.5);
    vec2 grid = abs(fract(cells + .5) - .5);
    float scale = 1. - smoothstep(.025,.08,max(fwidth(p.x),fwidth(p.y)));
    vec2 ink = 1. - smoothstep(vec2(.0),max(vec2(.01), fwidth(cells)),grid);
    float major = max(trace(p.x * 2.), trace(p.y));
    float tickDistance = abs(fract(cells.x*5.+.5)-.5);
    float ticks = (1.-smoothstep(0.,max(.035,fwidth(cells.x)*5.),tickDistance))
                * (1.-smoothstep(.027,.05,abs(p.y)));
    float reticle = max(ink.x,ink.y)*scale*.15 + major*.35
                  + ticks*.42*(1.-smoothstep(.2,.44,fwidth(cells.x)*5.));
    vec3 bg = vec3(.002,.006,.007) + vec3(.083,.16,.159) * reticle;
    // Show the outgoing and duplicate channels. When the two outer relays
    // throw, their peaks agree and the current trace settles to green.
    float level = .096 + .308 * pow(abs(sin(t*12.56637)),8.);
    float a = sin(t * 37.6991) * level;
    float b = mix(-a*.71,a,linked);
    float cursor = fract(sweep - t + 1.);
    float beam = exp(-cursor*8.);
    float gain = mix(.69,1.65,beam);
    float upper = p.y - .426 - a;
    float lower = p.y + .44 - b;
    vec3 signalA = vec3(.92,.67,.31) * (trace(upper) + .16*exp(-abs(upper)*22.));
    vec3 signalB = mix(vec3(.08,.91,1.),vec3(.18,.89,.50),linked)
      * (trace(lower) + .20*exp(-abs(lower)*21.));
    float edge = (1. - smoothstep(.86,.99,abs(point.y))) * (1. - smoothstep(.958,1.,abs(point.x)));
    vec3 col = (.28+.72*power)*bg + power*gain*(signalA+signalB);
    col += vec3(.021,.076,.09)*pow(beam,8.)*power;
    col *= .41 + .59*edge;
    // The front glass still reflects the overhead strip after power loss.
    float fresnel = .04 + .96 * pow(max(0.,1. - abs(ray.z)), 5.);
    float lip = point.y - .63*ray.y + .07*ray.x;
    float glass = smoothstep(.74,.81,lip) * (1.-smoothstep(.88,.93,lip));
    vec3 rail = vec3(.86,.90,.87) * (.035 + .47*glass + .16*smoothstep(.64,.94,lip));
    gl_FragColor = vec4(mix(col, rail, fresnel),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const objective = /* glsl */ `
  varying vec2 point;
  varying vec3 sight;
  varying vec3 lensNormal;
  varying float channel;
  uniform float power;
  uniform vec3 sunDirection;
  uniform mat3 toCameraFrame;
  varying float elevated;
  float arc(float r,float centre,float w) {
    float px = max(fwidth(r),.002);
    return 1. - smoothstep(w,w+px,abs(r-centre));
  }
  void main() {
    vec3 ray = normalize(sight);
    // Trace through the front element to a recessed stop. The two reflected
    // surfaces move independently of the iris when the observer steps aside.
    vec3 n = normalize(lensNormal);
    vec3 through = refract(-ray,n,.664);
    vec3 localRay = mix(through, toCameraFrame * through, elevated);
    vec2 q = point + .35*localRay.xy;
    float r = length(q);
    float d = length(point);
    vec3 light = mix(vec3(1.,.31,.049),vec3(.045,.63,1.),channel);
    float a = atan(q.y,q.x+.000001);
    float blades = fract((a+.58*r)*1.27324);
    float annulus = smoothstep(.31,.35,r)*(1.-smoothstep(.73,.8,r));
    float body = (.021+.055*blades)*annulus + .32*arc(r,.38,.009);
    float caustic = .53 * smoothstep(.13,.73,dot(q,vec2(.55,-.835))) * annulus;
    vec3 col = vec3(.001,.002,.002) + vec3(.023,.026,.027)*annulus*blades;
    col += light*power*mix(1.,.35,elevated)*(body + caustic + 1.52*arc(r,.297,.019) + .045*exp(-11.*r));
    float facing = clamp(dot(n,ray),0.,1.);
    float fresnel = .04 + .96 * pow(1. - facing, 5.);
    vec3 g = reflect(-ray,n);
    float top = g.y - .09*g.x;
    float rail = smoothstep(.26,.29,top)*(1.-smoothstep(.36,.41,top))*smoothstep(.1,.6,g.z);
    float deck = 1.-smoothstep(-.49,-.16,g.y);
    float panel = smoothstep(.38,.41,abs(g.x))*(1.-smoothstep(.65,.72,abs(g.x)));
    vec3 reflection = vec3(.82,.88,.86) * (.013 + .41*deck + (.57+.77*panel)*rail);
    // Integrate the solar highlight over the pixel footprint so a distant
    // point of light fades without flashing between adjacent samples.
    vec3 delta = g - sunDirection;
    float footprint = min(.2,length(fwidth(g)));
    float width2 = .0012 + .35*footprint*footprint;
    vec3 sun = vec3(1.,.937,.83);
    reflection += sun * (.12/width2) * exp(-dot(delta,delta)/width2);
    col *= 1.-smoothstep(.82,1.,d);
    col = mix(col, reflection, fresnel);
    vec3 localSun = mix(sunDirection, toCameraFrame * sunDirection, elevated);
    float rim = smoothstep(.74,.83,dot(point,localSun.xy));
    col += sun * (.016 + .55*rim) * arc(d,.965,.004);
    gl_FragColor = vec4(col,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function installGlass(root) {
  const uniforms = {
    sweep: { value: 0.72 },
    power: { value: 1 },
    linked: { value: 0 },
    sunDirection: { value: lunarSunDirection },
    toCameraFrame: { value: new THREE.Matrix3().setFromMatrix4(orientation).transpose() },
  };
  function mount(name, geometry, fragmentShader, x, y, z) {
    const mesh = new THREE.Mesh(geometry, new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms }));
    mesh.name = name;
    mesh.position.set(x, y, z);
    root.add(mesh);
  }
  mount('Relay oscilloscope', new THREE.PlaneGeometry(1.875, 0.441), scope, -8, 1.456, 2.566);
  function element(radius, rings) {
    const dome = new THREE.SphereGeometry(radius, 32, rings, 0, 2 * Math.PI, 0, Math.PI / 2);
    dome.rotateX(Math.PI / 2).scale(1, 1, 0.34);
    const { position, uv } = dome.attributes;
    for (let i = 0; i < position.count; i++) {
      uv.setXY(i, 0.5 + position.getX(i) / (2 * radius), 0.5 + position.getY(i) / (2 * radius));
    }
    return dome;
  }
  const glass = [-1, 1].map((s) => element(.148, 8).translate(s * .776, 0, 0));
  for (const matrix of witnessOptics) {
    glass.push(element(.49, 6).translate(0, 0, .62).applyMatrix4(matrix).translate(0, -1.469, -.855));
  }
  mount('Witness objectives', mergeGeometries(glass), objective, 8, 1.469, 2.855);
  for (const lens of glass) lens.dispose();
  return (t, stage, power, reduced) => {
    uniforms.power.value = power;
    uniforms.sweep.value = reduced ? 0.72 : (t * 0.43) % 1;
    uniforms.linked.value = stage > 0 ? 1 : 0;
  };
}
