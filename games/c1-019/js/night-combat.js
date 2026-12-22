import * as THREE from 'three';
import { SPIDER } from './config.js';
import { wetSurface } from './night-weather.js';

export const searchlight = `
  uniform vec3 origin, axis, impact;
  uniform float firing;
  float beamAt(vec3 delta) {
    float along = dot(delta,axis);
    vec3 radial = delta-axis*along;
    float width = 1.1+.36*max(0.,along);
    float r = dot(radial,radial)/(width*width);
    return smoothstep(0.,1.,along)*(1.-smoothstep(.03,1.,r))/(1.+along*along*.00049);
  }
  float pulse(vec3 p) {
    vec3 line = impact-origin;
    float t = clamp(dot(p-origin,line)/max(dot(line,line),.01),0.,1.);
    vec3 off = p-origin-t*line;
    vec3 end = p-impact;
    return firing*(.68/(1.+dot(off,off)*.29)+1.78/(1.+dot(end,end)*.21));
  }
`;

// Pupil locations are read directly from the posed bones. Two instanced
// batches cover every visible eye and its broken reflection, even in a swarm.
export function createEyes(uniforms, swarm, extras) {
  const positions = new THREE.InstancedBufferAttribute(new Float32Array(SPIDER.maxLive*3),3);
  positions.setUsage(THREE.DynamicDrawUsage);
  function batch(mirror) {
    const geometry = new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(2,2));
    geometry.setAttribute('source',positions);
    const mesh = new THREE.Mesh(geometry,new THREE.ShaderMaterial({
      uniforms, transparent:true, depthWrite:false, blending:THREE.AdditiveBlending,
      vertexShader: `
        attribute vec3 source;
        varying vec3 centre, point;
        varying vec2 offset;
        void main() {
          centre = source;
          offset = position.xy;
          ${mirror ? `

            float t = cameraPosition.y/(cameraPosition.y+max(.05,source.y));
            vec2 ray = source.xz-cameraPosition.xz;
            point = vec3(0.,.043,0.);
            point.xz = cameraPosition.xz + ray*min(1.02,t+offset.y*.28);
            point.x += offset.x*1.9;
            gl_Position = projectionMatrix*viewMatrix*vec4(point,1.);
          ` : `
            vec4 eye = viewMatrix*vec4(source,1.);
            eye.z += .49;
            eye.xy += offset*max(1.55,-eye.z*.019);
            gl_Position = projectionMatrix*eye;
          `}
        }`,
      fragmentShader: `
        uniform float scroll;
        uniform sampler2D weather;
        varying vec3 centre, point;
        varying vec2 offset;
        ${wetSurface}
        void main() {
          float visible = 1.-smoothstep(86.,158.,-centre.z);
          ${mirror ? `
            vec4 wet = wetness(point.xz+vec2(0.,scroll),1.);
            float strength = reflection(centre,point,wet.xy*.44,.24);
            gl_FragColor = vec4(vec3(.85,.105,.072)*visible*strength*wet.z*.34*(1.-smoothstep(.4,1.,abs(offset.y)))
              * (1.-smoothstep(5.,13.,centre.y)),1.);
          ` : `
            float r = length(offset);
            vec3 red = vec3(1.,.035,.018) * (1.25*exp(-r*6.5) + .84*(1.-smoothstep(.10,.21,r)));
            red += vec3(1.,.82,.66)*(1.-smoothstep(.01,.10,r));
            gl_FragColor = vec4(red * visible,1.);
          `}
        }`,
    }));
    mesh.frustumCulled = false;
    extras.add(mesh);
    return geometry;
  }
  const eyes = batch(false), reflections = batch(true), p = new THREE.Vector3();
  return () => {
    let count = 0;
    for (const sp of swarm.pool) {
      if (!sp.active) continue;
      p.copy(swarm.offsets.eye).applyMatrix4(sp.bones.pupil.matrixWorld);
      positions.setXYZ(count++,p.x,p.y,p.z);
    }
    positions.needsUpdate = true;
    eyes.instanceCount = reflections.instanceCount = count;
  };
}

// Integrate scattering along the view ray up to the actual scene depth.
// Stratified sampling breaks up visible rings as the searchlight sweeps.
export function createFinish(uniforms, camera) {
  const target = new THREE.WebGLRenderTarget(1,1);
  target.depthTexture = new THREE.DepthTexture(1,1);
  const screen = new THREE.Scene();
  // Isolate small bright sources before filtering, so broad blue haze stays dark.
  const highlights = new THREE.WebGLRenderTarget(1,1,{depthBuffer:false});
  const vertexShader = `
    varying vec2 st;
    void main() { st=uv; gl_Position=vec4(position.xy,0.,1.); }`;
  const pixel = {value:new THREE.Vector2()};
  const bright = new THREE.ShaderMaterial({
    uniforms: { colour:{value:target.texture}, pixel }, vertexShader,
    fragmentShader: `
      uniform sampler2D colour;
      uniform vec2 pixel;
      varying vec2 st;
      vec3 extract(vec2 dir) {
        vec3 c = texture2D(colour,st+pixel*dir).rgb;
        return c*smoothstep(.39,.97,max(c.r,max(c.g,c.b)));
      }
      void main() {
        vec3 sum = extract(vec2(-1,-1))+extract(vec2(-1,1))+extract(vec2(1,-1))+extract(vec2(1,1));
        gl_FragColor = vec4(sum*.25,1.);
      }`, depthTest:false, depthWrite:false,
  });
  const material = new THREE.ShaderMaterial({
    uniforms: { ...uniforms, colour: {value:target.texture}, depths: {value:target.depthTexture},
      inverseProjection: {value:camera.projectionMatrixInverse}, pixel, bloom:{value:highlights.texture} },
    vertexShader,
    fragmentShader: `
      ${searchlight}
      uniform sampler2D colour, depths, weather, bloom;
      uniform mat4 inverseProjection;
      uniform vec2 pixel;
      varying vec2 st;
      void main() {
        vec3 c = texture2D(colour,st).rgb;
        vec4 p = inverseProjection*vec4(st*2.-1.,texture2D(depths,st).r*2.-1.,1.);
        vec3 ray = (p.xyz/p.w)*mat3(viewMatrix);
        float dist = min(length(ray),118.);
        vec3 stepRay = normalize(ray)*(dist/12.);
        float jitter = texture2D(weather,gl_FragCoord.xy/512.).a;
        vec3 delta = cameraPosition-origin + stepRay*jitter;
        float fog = 0.;
        for (int i=0;i<12;i++) {
          fog += beamAt(delta);
          delta += stepRay;
        }
        c += vec3(.32,.63,.84)*fog*dist*.00039;
        vec3 glow = texture2D(bloom,st).rgb*.14;
        for (int i=0;i<8;i++) {
          float angle = float(i)*.78539816;
          vec2 deltaUV = pixel*vec2(cos(angle),sin(angle));
          glow += texture2D(bloom,st+deltaUV*4.).rgb*.041;
          glow += texture2D(bloom,st+deltaUV*9.).rgb*.021;
        }
        vec2 lens = st-.5;
        float vignette = 1.-.26*dot(lens,lens);
        c = (c + .57*glow)*vignette;
        // Grade by luminance. Separate curves on R, G and B exaggerate
        // the blue cast on steel and turn sodium reflections orange.
        float luma = dot(c,vec3(.2126,.7152,.0722));
        float peak = max(c.r,max(c.g,c.b));
        float warm = smoothstep(.02,.38,c.r-c.b);
        float accent = smoothstep(.54,.94,peak);
        float chroma = .51 + .12*warm + .19*accent;
        c = mix(vec3(luma),c,chroma);
        // Roll off bright spill without lifting the blacks or clipping the beams.
        c *= 1.04 / (1. + .15*max(0.,peak-.38));
        gl_FragColor = vec4(c+(jitter-.5)*.009,1.);
      }`,
    depthTest:false, depthWrite:false,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2,2),material);
  quad.frustumCulled = false;
  screen.add(quad);
  return (renderer, scene) => {
    const {width,height} = renderer.domElement;
    target.setSize(width,height);
    highlights.setSize(Math.ceil(width/4),Math.ceil(height/4));
    pixel.value.set(1/width,1/height);
    renderer.setRenderTarget(target);
    renderer.setClearColor(0x030709,1);
    renderer.render(scene,camera);
    quad.material = bright;
    renderer.setRenderTarget(highlights);
    renderer.render(screen,camera);
    quad.material = material;
    renderer.setRenderTarget(null);
    renderer.render(screen,camera);
  };
}
