import * as THREE from 'three';
import { LAMP_BAYS, outageRemaining } from './lamp-cycle.js';
import { TILE } from './config.js';

// Lens centres in one GLB bay, below each metal hood. The two rows are
// staggered and the lower row isn't spaced evenly.
export const fixtures = [
  new THREE.Vector3(-20.15,25.35,19.45), new THREE.Vector3(-20.15,25.39,-14.47),
  new THREE.Vector3(28,40.19,24), new THREE.Vector3(29,39.91,-8),
];

// Surface lighting, shafts, rain, reflections and the electrical crackle
// all use the very same switch. Index by ground z so it travels with the bay.
export function createBreakers() {
  const power = new Float32Array(LAMP_BAYS * fixtures.length).fill(1);
  function update(time, scroll, onCut) {
    const middle = Math.round(scroll / TILE);
    for (let offset = -LAMP_BAYS / 2; offset < LAMP_BAYS / 2; offset++) {
      const bay = middle + offset;
      const slot = THREE.MathUtils.euclideanModulo(bay, LAMP_BAYS);
      for (let i = 0; i < fixtures.length; i++) {
        const k = slot * fixtures.length + i;
        const outage = outageRemaining(time, slot, i);
        if (outage && power[k]) {
          const { x, y, z } = fixtures[i];
          onCut(x, y, z + bay * TILE - scroll, k, outage);
        }
        power[k] = Number(!outage);
      }
    }
  }
  return { power, update };
}

export const lighting = `
  uniform vec3 lamp[4];
  const float bay = ${TILE.toFixed(1)};
  const vec3 sodium = vec3(1.,.56,.218);
  uniform vec4 lampPower[${LAMP_BAYS}];
  float powerAt(float z, int fixture) {
    int slot = int(mod(floor(z / bay + .5), ${LAMP_BAYS.toFixed(1)}));
    return lampPower[slot][fixture];
  }
  vec3 closestLamp(vec3 l, float z) {
    l.z += bay * floor(.5 + (z + scroll - l.z)/bay) - scroll;
    return l;
  }
  vec3 lightSurface(vec3 p, vec3 n, vec3 v, float paint, vec3 l, int fixture) {
    vec3 delta = l - p;
    float range = length(delta);
    vec3 toLamp = delta / max(range,.01);
    float downward = max(toLamp.y,0.);
    float cone = smoothstep(.48,.94,downward);
    float lambert = max(dot(n,toLamp),0.);
    float gleam = pow(max(dot(n,normalize(v+toLamp)),0.),52.);
    float pool = (.055+.945*cone) * (1. / (1.+range*range*.005));
    // Little light gets through the elevated deck from the lamps above it.
    if (l.x > 0. && p.y < 26.) pool *= .07;
    float spill = pool * (.08 + .92 * lambert) * (.13 + paint*.87);
    return sodium * powerAt(l.z+scroll,fixture) * (spill*1.13 + gleam*pool*3.9);
  }
`;

// Camera-facing vertical slices through each light shaft. The geometry is
// depth-tested against the street, and tapers to the fixture in world units.
export function shafts(uniforms) {
  const geometry = new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(2,2));
  geometry.instanceCount = fixtures.length * 4;
  const material = new THREE.ShaderMaterial({
    uniforms, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
    vertexShader: `
      uniform float clockTime, scroll;
      ${lighting}
      varying vec2 offset;
      varying float brightness;
      void main() {
        vec3 l = lamp[gl_InstanceID % 4];
        float z = l.z - scroll;
        l.z = mod(z+188.,bay)-188. + float(gl_InstanceID / 4)*bay;
        brightness = powerAt(l.z+scroll, gl_InstanceID % 4) * (1.-smoothstep(64.,164.,-l.z));
        offset = vec2(position.x*12.,position.y*18.-9.);
        vec3 right = normalize(vec3(cameraPosition.z-l.z,0.,l.x-cameraPosition.x));
        vec3 p = l + right*offset.x + vec3(0.,offset.y,0.);
        gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
      }`,
    fragmentShader: `
      uniform sampler2D weather;
      uniform float clockTime;
      varying vec2 offset;
      varying float brightness;
      void main() {
        float h = max(-offset.y,0.);
        float axis = offset.x / (1.1 + h*.45);
        float plume = (1.-smoothstep(.0,1.,abs(axis))) * smoothstep(-.25,.4,-offset.y)
          * (1.-smoothstep(0.,24.,h)) / (1.+h*.12);
        float mist = texture2D(weather,offset*.047+vec2(clockTime*.02,0.)).r;
        float rays = texture2D(weather,vec2(axis*.24,h*.003)).g;
        float r = length(offset);
        float flare = .48*exp(-r*.48) + .25*exp(-abs(offset.y)*6.-abs(offset.x)*.51);
        float bulb = 1.-smoothstep(.55,1.,length(offset*vec2(1.03,4.5)));
        vec3 c = vec3(1.,.47,.14)*(plume*(.12+mist*.48+rays*.19)+flare);
        gl_FragColor = vec4((c + vec3(1.6,1.32,.85)*bulb)*brightness,1.);
      }`,
  });
  const mesh = new THREE.Mesh(geometry,material);
  mesh.frustumCulled = false;
  return mesh;
}
