import * as THREE from 'three';
import { seeded } from './render.js';
import { lighting } from './night-lights.js';

// Project a source along its reflected view ray. Surface roughness spreads it
// along the direction of view, with a much narrower cross-street footprint.
export const wetSurface = `
  float reflection(vec3 source, vec3 p, vec2 distortion, float roughness) {
    vec3 ray = source - cameraPosition;
    float depth = max(1., -ray.z);
    float t = (cameraPosition.z - p.z) / depth;
    float x = cameraPosition.x + ray.x*t - p.x + distortion.x;
    float error = t * (source.y+cameraPosition.y) - cameraPosition.y + distortion.y;
    float width = .18 + t*roughness*1.75;
    float vertical = max(1.7, (source.y+cameraPosition.y)*.27);
    vec2 falloff = vec2(x/width, error/vertical);
    return exp(-dot(falloff,falloff)) * smoothstep(0.,.16,t) * (1.-smoothstep(1.,1.25,t));
  }
  vec4 wetness(vec2 uv, float paint) {
    vec4 grit = texture2D(weather, uv / vec2(12.,7.), -1.3);
    vec4 relief = texture2D(weather, uv / 24.);
    float puddle = smoothstep(.29,.72,relief.r + .17*(grit.g-.5));
    float spec = smoothstep(.31,.79,grit.b*.61 + grit.g*.29 + .23*relief.g);
    float stone = texture2D(weather,uv/vec2(6.,3.),-1.8).a;
    float water = (.10+.90*puddle) * (.11+1.89*spec) * smoothstep(.15,.85,paint) * (.42+1.16*stone);
    return vec4((vec2(grit.a,grit.b)-.5)*vec2(2.1,6.) + (grit.g-.5)*vec2(.75,2.), water, .35+grit.g);
  }
`;

export function createWeather(uniforms) {
  const random = seeded(421);
  const mist = new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(2,2));
  const vents = [];
  for (let i=0; i<16; i++) {
    const side = i%2 ? 1 : -1;
    vents.push(side*(19.6+random()*6), i*14+random()*8, random(), 1);
    vents.push((random()-.5)*42, i*14, random(), 0);
  }
  mist.instanceCount = vents.length/4;
  mist.setAttribute('vent', new THREE.InstancedBufferAttribute(new Float32Array(vents),4));
  const steam = new THREE.Mesh(mist,new THREE.ShaderMaterial({
    uniforms, transparent:true, depthWrite:false,
    vertexShader: `
      uniform float clockTime, scroll;
      attribute vec4 vent;
      varying vec2 q;
      varying vec3 point;
      varying float phase, vertical;
      void main() {
        float z = mod(vent.y-scroll+195.,224.)-195.;
        phase = vent.z;
        vertical = vent.w;
        q = position.xy;
        float height = (q.y+1.)*(vertical>.5 ? 5.+phase*6. : 1.6+phase*3.);
        float drift = sin(clockTime*.51+phase*62.)*2. + height*.27;
        point = vec3(vent.x+drift+q.x*mix(24.,7.,vertical),height-.42,z);
        gl_Position = projectionMatrix * viewMatrix * vec4(point,1.);
      }`,
    fragmentShader: `
      uniform sampler2D weather;
      uniform float clockTime, scroll;
      varying vec2 q;
      varying vec3 point;
      varying float phase, vertical;
      void main() {
        vec2 uv = q*vec2(.46,.33)+phase*31.-clockTime*mix(vec2(.037,.005),vec2(.013,.045),vertical);
        float curl = texture2D(weather,uv*.62).r;
        float cloud = texture2D(weather,uv+curl*.34).r;
        float billow = smoothstep(.37,.81,cloud+.09*texture2D(weather,uv*3.).r);
        float column = .32+.52*(q.y+1.);
        vec2 shape = vec2((q.x+.27*(curl-.5))/mix(1.,column,vertical),q.y);
        float fade = (1.-smoothstep(.0,1.,dot(shape,shape)))*smoothstep(.0,1.,point.y);
        float fog = smoothstep(24.,95.,-point.z);
        float strength = mix(.025+.24*fog,.49,vertical);
        float warm = (1.-smoothstep(-22.,-14.,point.x)) * vertical;
        vec3 colour = mix(vec3(.34,.5,.61),vec3(.76,.57,.41),warm*.73);
        gl_FragColor = vec4(colour,fade*billow*strength*smoothstep(0.,30.,-point.z)*(1.-smoothstep(126.,168.,-point.z)));
      }`,
  }));
  steam.frustumCulled = false;

  const drops = new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(1,1));
  drops.instanceCount = 14500;
  drops.setAttribute('seed',new THREE.InstancedBufferAttribute(Float32Array.from({length:drops.instanceCount*4},random),4));
  const rain = new THREE.Mesh(drops,new THREE.ShaderMaterial({
    uniforms, transparent:true, blending:THREE.AdditiveBlending, depthWrite:false,
    vertexShader: `
      uniform float clockTime, scroll;
      ${lighting}
      attribute vec4 seed;
      varying vec3 flux;
      void main() {
        vec3 p = vec3(mod(seed.x*82.+clockTime*2.3,82.)-41.,
                      mod(seed.y*46.-clockTime*(32.+seed.w*12.),46.),mod(seed.z*126.-scroll,126.)-110.);
        flux = vec3(.018,.034,.05);
        for (int i=0; i<4; i++) {
          vec3 l = closestLamp(lamp[i],p.z);
          float h = l.y-p.y;
          float d = length(p.xz-l.xz);
          float beam = (1.-smoothstep(0.,1.4+max(0.,h)*.55,d))*step(0.,h);
          flux += sodium*powerAt(l.z+scroll,i)*beam/(1.+abs(h)*.14);
        }
        flux *= (.22+.78*seed.w)*smoothstep(4.,24.,cameraPosition.z-p.z);
        p += vec3(position.x*.044-position.y*.036,position.y*(.23+seed.w*.48),0.);
        gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
      }`,
    fragmentShader: `varying vec3 flux; void main() { gl_FragColor = vec4(flux,1.); }`,
  }));
  rain.frustumCulled = false;
  return [steam,rain];
}
