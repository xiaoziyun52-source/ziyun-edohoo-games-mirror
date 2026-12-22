// Night uses the same skinned meshes and scrolling instances as daylight. Shading is
// in display-referred RGB, with a separate finish pass so ink never enters the night sky.
import * as THREE from 'three';
import { createEyes, createFinish, searchlight } from './night-combat.js';
import { createWeather, wetSurface } from './night-weather.js';
import { createBreakers, fixtures, lighting, shafts } from './night-lights.js';
import { ARC } from './config.js';
import { CAST_VERTEX_PARS, CAST_VERTEX, CAST_FRAGMENT_PARS, seeded } from './render.js';

// Periodic turbulence, coarse relief and fine grain share a mip chain.
function weatherMap() {
  const n = 512, random = seeded(71), data = new Uint8Array(n * n * 4);
  const noise = Float32Array.from({ length: n * n }, random);
  const smooth = x => x * x * (3 - 2 * x);
  function sample(x, y, period) {
    const size = n / period, i = Math.floor(x / size), j = Math.floor(y / size);
    const a = smooth(x / size - i), b = smooth(y / size - j);
    const l = i, r = (i + 1) % period, t = j * n, u = ((j + 1) % period) * n;
    return (noise[t + l] * (1 - a) + noise[t + r] * a) * (1 - b)
      + (noise[u + l] * (1 - a) + noise[u + r] * a) * b;
  }
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const k = y * n + x;
    let cloud = 0, weight = 0.38;
    for (let p = 4; p <= n; p *= 2) {
      cloud += weight * sample(x, y, p);
      weight *= 0.63;
    }
    data[k * 4] = Math.min(255, cloud * 255);
    data[k * 4 + 1] = sample(x, y, 32) * 255;
    data[k * 4 + 2] = noise[k] * 255;
    data[k * 4 + 3] = random() * 255;
  }
  const texture = new THREE.DataTexture(data, n, n);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

const atmosphere = `
  uniform sampler2D weather, horizon;
  uniform float clockTime, scroll, skyAspect, showSky;
  uniform vec4 arc;
  float cloud(vec2 uv) { return texture2D(weather, uv).r; }
  vec3 distanceColour(vec3 d) {
    vec2 uv = vec2(atan(d.x, -d.z), d.y);
    vec2 q = uv * vec2(1.55, 1.85) + vec2(clockTime * .003, .62);
    float wind = cloud(q * .77);
    float vapour = cloud(q + vec2(wind * .18, wind * .29));
    float storm = smoothstep(.31,.79, vapour * .78 + .22 * cloud(q * 3.));
    float low = 1. - smoothstep(-.015,.46,d.y);
    vec3 air = vec3(.006,.014,.022) + vec3(.065,.117,.155) * low * (.24 + 2.8 * storm);
    float wisp = cloud(q*vec2(1.6,2.4)+vec2(wind*.22,wind*.49+uv.x*.84));
    air += vec3(.077,.136,.18)*smoothstep(.47,.77,wisp)*smoothstep(.0,.14,d.y)*(1.-smoothstep(.2,.42,d.y));
    // Use the existing cylindrical panorama as an ink density field. The paper
    // is transparent to the clouds, even along the top of the arch.
    vec2 o = cameraPosition.xz - arc.xy;
    float a = max(dot(d.xz,d.xz),.0001), b = dot(o,d.xz);
    vec3 p = cameraPosition + d * (sqrt(b*b + a*(arc.z*arc.z-dot(o,o))) - b) / a;
    vec2 st = vec2(.5 + atan(p.x-arc.x,arc.y-p.z)/arc.w, (p.y - ${ARC.base.toFixed(1)})/(arc.z*arc.w*skyAspect));
    float density = 1. - texture2D(horizon,clamp(st,0.,1.)).r;
    float city = smoothstep(.025,.42,density) * smoothstep(0.,.12,min(st.x,1.-st.x)) * showSky;
    air *= 1. - city * .76 * smoothstep(.01,.14,d.y);
    return air + vec3(.046,.08,.104) * low * (1. - smoothstep(-.08,.09,d.y)) * (.3+storm);
  }
`;

const vertexShader = `
  ${CAST_VERTEX_PARS}
  #include <skinning_pars_vertex>
  varying vec3 world, face;
  varying vec2 coord;
  #ifdef DRONE
    varying vec3 hull;
  #endif
  void main() {
    #include <beginnormal_vertex>
    #include <skinbase_vertex>
    #include <skinnormal_vertex>
    #include <defaultnormal_vertex>
    #include <begin_vertex>
    #include <skinning_vertex>
    vec4 local = vec4(transformed,1.);
    #ifdef USE_INSTANCING
      local = instanceMatrix * local;
    #endif
    vec4 worldPosition = modelMatrix * local;
    ${CAST_VERTEX}
    world = worldPosition.xyz;
    face = transformNormalByInverseViewMatrix(transformedNormal, viewMatrix);
    coord = uv;
    #ifdef DRONE
      hull = position;
    #endif
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }`;

const fragmentShader = `
  ${CAST_FRAGMENT_PARS}
  ${atmosphere}
  ${lighting}
  ${wetSurface}
  ${searchlight}
  uniform sampler2D albedo;
  #ifdef ROAD
    uniform sampler2D contact;
    uniform vec4 contactUV;
  #endif
  varying vec3 world, face;
  varying vec2 coord;
  #ifdef DRONE
    varying vec3 hull;
  #endif
  void main() {
    vec3 v = normalize(cameraPosition - world);
    float fog = smoothstep(22.,146.,-world.z);
    if (fog >= 1.) { gl_FragColor = vec4(distanceColour(-v),1.); return; }
    vec3 n = normalize(face) * (gl_FrontFacing ? 1. : -1.);
    vec2 ground = world.xz + vec2(0.,scroll);
    #ifdef ROAD
      float paint = texture2D(albedo,ground/16.).r;
    #elif defined(WRECKAGE)
      float paint = coord.x;
    #elif defined(WINDOW)
      float paint = .015;
    #else
      float paint = texture2D(albedo,coord).r;
    #endif
    float rim = pow(max(0.,1.-abs(dot(v,n))),3.);
    vec3 key = normalize(vec3(.16,.41,-1.));
    float shade = getShadowMask();
    float diffuse = max(dot(n,key),0.) * shade;
    vec3 c = vec3(.043,.072,.094) * (.36 + .64*max(0.,n.y)) + vec3(.11,.185,.24)*diffuse;
    c *= .19 + .81 * paint;
    #ifndef ROAD
      c += vec3(.13,.215,.27)*rim*(.22+.78*diffuse)*paint;
    #endif
    for (int i=0; i<4; ++i) {
      vec3 l = closestLamp(lamp[i],world.z);
      c += lightSurface(world,n,v,paint,l,i);
    }
    vec3 toSource = origin-world;
    float spot = beamAt(-toSource);
    float facing = max(0.,dot(n,normalize(toSource)));
    float flash = pulse(world);
    #if defined(DRONE) || defined(SPIDER) || defined(DEBRIS)
      float scrape = texture2D(weather,coord*14.).b;
      float metal = (.19+.81*paint)*(.62+.64*scrape);
      vec3 glint = vec3(.51,.77,.94)*pow(max(0.,dot(n,normalize(key+v))),28.);
      vec3 cold = vec3(.47,.76,.93)*rim*(.24+.76*max(n.x,n.y));
      #ifdef DRONE
        vec3 fill = vec3(.22,.31,.38)*(.38+.62*max(0.,n.y+.25*n.x));
        vec3 warm = sodium*pow(max(0.,-n.x),4.)*.48;
        c += metal*(fill+.49*glint+.63*cold+warm);
        // Backpack service lamps, in the rest coordinates of the skinned shell.
        vec2 light = vec2(abs(hull.x)-.365,hull.y-1.71);
        float r = length(light);
        vec3 led = hull.x>0. ? vec3(1.,.38,.04) : vec3(.02,.91,1.);
        c += (led*(.51*exp(-r*9.)+1.1*(1.-smoothstep(.062,.087,r)))
          + vec3(1.,.94,.79)*(1.-smoothstep(.012,.058,r)))*(1.-smoothstep(-.69,-.5,hull.z));
      #else
        c = c*.47 + metal*(glint+cold+.016);
      #endif
    #endif
    #ifdef ROAD
      vec4 wet = wetness(ground,paint);
      c *= .26 + .2 * wet.z;
      float streaks = 0.;
      for (int i=0; i<4; ++i) {
        vec3 l = closestLamp(lamp[i],world.z - (cameraPosition.z-world.z)*1.35);
        for (int j=-1; j<=1; j++) {
          vec3 s = l+vec3(0.,0.,bay*float(j));
          streaks += reflection(s,world,wet.xy,wet.w)*powerAt(s.z+scroll,i)
            * (1.-smoothstep(105.,204.,-s.z)) * (i<2 ? 1. : .25);
        }
      }
      c += vec3(1.,.65,.33) * streaks * wet.z * .87;
      float steel = exp(-.022*pow(abs(world.x+wet.x-1.),2.));
      c += vec3(.15,.31,.42)*wet.z*steel*shade*(.4+smoothstep(4.,50.,-world.z));
      // The drone can illuminate asphalt in the viaduct's moon shadow.
      c += vec3(.32,.61,.82)*spot*(.16+wet.z*.56)*(.74+.26*shade);
      c += vec3(.19,.51,.65)*firing*wet.z*reflection(impact,world,wet.xy,wet.w);
      c += vec3(.15,.41,.55)*flash*(.18+.76*wet.z);
      c *= 1. - .93*texture2D(contact,ground*contactUV.xy+contactUV.zw).r;
    #else
      c += vec3(.47,.76,.97)*spot*(.048+.43*facing)*paint;
      c += vec3(.27,.65,.79)*flash*(.31+paint*.69);
    #endif
    #ifdef WRECKAGE
      vec2 st = ground + vec2(.47,.82)*world.y;
      vec3 wear = texture2D(weather,st*.083).rgb;
      float chip = texture2D(weather,st*.39).b;
      float wet = smoothstep(.23,.9,wear.g*.53+chip*.58);
      float metal = min(1.,coord.y);
      float gloss = pow(max(0.,dot(n,normalize(key+v))),24.);
      c *= mix(.38+.48*wear.r+.45*chip,.9+.16*chip,step(1.5,coord.y)) * (.44+.56*smoothstep(.0,.66,world.y));
      float fill = (.38+.62*max(0.,n.z-.38*n.x))*(.49+.76*wear.b+.54*chip);
      c += vec3(.28,.42,.52)*paint*(mix(wet,.44,step(1.5,coord.y))+.16)*(.24*max(0.,n.y)+metal*(.91*rim+1.6*gloss));
      c += vec3(.20,.26,.31)*(.055+paint)*mix(fill,.72,step(1.5,coord.y))*(.51+.67*metal);
      if (coord.y > 1.5) {
        float scratch = texture2D(weather,vec2((ground.x-ground.y)*.09,world.y*.96)).g;
        float grime = smoothstep(.18,.68,wear.r*wear.g+.28*chip);
        c *= .58+.42*scratch+.19*grime;
        float streak = texture2D(weather,vec2((ground.x+ground.y)*.31,world.y*.029)).b;
        c *= .69+.41*streak+.11*chip;
        c += vec3(.19,.24,.27)*(.31+.26*grime)*max(0.,n.z+.23*n.y);
      } else if (paint < .03 && n.y > .12) {
        c += vec3(.057,.107,.14)*(.16+.86*wear.g)*max(.0,n.y);
      }
      if (coord.y > 2.5) c = vec3(.83,1.05,1.14)*(.82+.34*chip);
    #endif
    #ifdef WINDOW
      if (abs(world.x)>42. && world.y>1.) {
        vec2 grid = vec2(ground.y,world.y)*vec2(.82,.58);
        vec2 pane = floor(grid);
        float chance = texture2D(weather,(floor(pane/vec2(3.,2.))+.5)/512.).b;
        float bars = smoothstep(.0,.09,min(fract(grid.x),fract(grid.y)));
        c += sodium * bars * step(.74,chance) * (.14+.33*texture2D(weather,(pane+.5)/512.).a);
      }
    #endif
    #ifdef STREET
      vec2 wall = vec2(ground.y+ground.x,world.y);
      vec4 patina = texture2D(weather,wall*vec2(.12,.015));
      float fleck = texture2D(weather,vec2(ground.x+world.y,ground.y)*.18,-.9).b;
      float shine = smoothstep(.31,.86,fleck*.56+patina.g*.30+patina.r*.23);
      c *= .41 + .66*shine + .19*patina.r;
      float grazing = pow(max(0.,1.-abs(dot(n,v))),4.);
      float edge = max(0.,n.y)*.42 + grazing*.7 + max(0.,-n.x)*.28;
      c += vec3(.19,.32,.42)*edge*paint*shine*shine*(.34+shade);
      // Warm light leaking through gaps under the viaduct.
      float leak = max(-n.x,.38*n.z) * exp(-.026*pow(abs(mod(ground.y+14.,32.)-16.),2.));
      leak *= .44+1.23*shine;
      c += sodium*paint*leak*.68*smoothstep(22.,28.,world.x)*(1.-smoothstep(14.,23.,world.y));
      float wetRoof = smoothstep(4.,7.,world.y)*(1.-smoothstep(8.,9.,world.y))*step(world.x,-19.);
      c += sodium*wetRoof*paint*max(0.,n.y)*(.14+.78*shine*shine);
      float deck = smoothstep(18.,26.,world.y)*(1.-smoothstep(28.5,29.,world.y));
      float lip = smoothstep(26.,28.5,world.y);
      c += vec3(.32,.53,.69)*paint*deck*(.21+1.46*shine*shine)*(max(n.y,0.)+.52*max(-n.x,0.)*lip);
      float rubble = smoothstep(18.,22.,world.x)*(1.-smoothstep(25.,37.,world.x));
      c += vec3(.17,.31,.45)*rubble*paint*(.10+shine*shine)*max(0.,n.y-n.x*.55);
      c += vec3(.12,.21,.29)*paint*max(n.y,0.)*smoothstep(26.,32.,world.y);
    #endif
    if (fog > 0.) c = mix(c,distanceColour(-v),fog);
    gl_FragColor = vec4(c,1.);
  }`;

export function createNight(R, street, drone, swarm, asphalt, skyline) {
  const { scene, camera, sun } = R;
  const breakers = createBreakers();
  const uniforms = {
    lampPower: { value: breakers.power },
    contact: { value: street.wreckage.contact }, contactUV: { value: street.wreckage.contactUV },
    origin: { value: new THREE.Vector3() }, axis: { value: new THREE.Vector3() },
    impact: { value: new THREE.Vector3() }, firing: { value: 0 },
    lamp: { value: fixtures }, clockTime: { value: 0 }, scroll: { value: 0 }, weather: { value: weatherMap() },
    horizon: { value: skyline }, skyAspect: { value: skyline.image.height / skyline.image.width },
    arc: { value: new THREE.Vector4(ARC.x, ARC.z, ARC.radius, ARC.span) }, showSky: { value: 1 },
  };
  const swaps = [], materials = new Map();
  function bind(mesh, kind) {
    const day = mesh.material;
    if (!materials.has(day)) {
      const map = mesh === street.floor ? asphalt : day.map;
      const night = new THREE.ShaderMaterial({
        vertexShader, fragmentShader, lights: true, side: day.side,
        defines: { [map || kind === 'WRECKAGE' ? kind : 'WINDOW']: 1 },
        uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.lights), ...uniforms, albedo: { value: map } },
        polygonOffset: day.polygonOffset, polygonOffsetFactor: day.polygonOffsetFactor, polygonOffsetUnits: day.polygonOffsetUnits,
      });
      materials.set(day, night);
    }
    swaps.push({ mesh, day, night: materials.get(day) });
  }
  bind(street.floor, 'ROAD');
  for (const mesh of street.parts) bind(mesh, 'STREET');
  for (const mesh of street.wreckage.meshes) bind(mesh, 'WRECKAGE');
  for (const mesh of drone.meshes) bind(mesh, 'DRONE');
  for (const sp of swarm.pool) bind(sp.mesh, 'SPIDER');
  for (const type of Object.values(swarm.gibTypes)) bind(type.mesh, 'DEBRIS');

  const extras = new THREE.Group();
  scene.add(extras);
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(2,2), new THREE.ShaderMaterial({
    uniforms: { ...uniforms, inverseProjection: { value: camera.projectionMatrixInverse } },
    vertexShader: `
      uniform mat4 inverseProjection;
      varying vec3 direction;
      void main() {
        gl_Position = vec4(position.xy,1.,1.);
        direction = (inverseProjection * gl_Position).xyz * mat3(viewMatrix);
      }`,
    fragmentShader: `
      ${atmosphere}
      varying vec3 direction;
      void main() { gl_FragColor = vec4(distanceColour(normalize(direction)),1.); }`,
    depthWrite: false,
  }));
  sky.frustumCulled = false;
  sky.renderOrder = 5;
  extras.add(sky, shafts(uniforms), ...createWeather(uniforms));

  const moon = new THREE.DirectionalLight(0x94d6ff);
  moon.target.position.set(0,0,-48);
  moon.position.copy(moon.target.position).add(new THREE.Vector3(32,82,-200));
  moon.castShadow = true;
  moon.shadow.mapSize.set(1536,1536);
  Object.assign(moon.shadow.camera, { left:-52, right:52, bottom:-36, top:45, near:90, far:350 });
  moon.shadow.camera.updateProjectionMatrix();
  moon.shadow.bias = -.00018;
  moon.shadow.normalBias = .053;
  extras.add(moon, moon.target);

  function setEnabled(on) {
    R.state.night = on;
    for (const pair of swaps) pair.mesh.material = on ? pair.night : pair.day;
    sun.visible = !on;
    extras.visible = on;
    document.documentElement.classList.toggle('night',on);
    document.getElementById('lighting').setAttribute('aria-pressed', String(on));
  }
  const updateEyes = createEyes(uniforms,swarm,extras);
  const draw = createFinish(uniforms,camera);
  function lightBeam(end, strength) {
    if (strength < uniforms.firing.value) return;
    uniforms.firing.value = strength;
    uniforms.impact.value.copy(end);
  }
  function begin() { uniforms.firing.value = 0; }
  function update(ctx, aim, onCut) {
    breakers.update(ctx.clock.time, ctx.scroll, onCut);
    updateEyes();
    const source = uniforms.origin.value.copy(drone.muzzle.centre).applyMatrix4(drone.bones.gun_turret.matrixWorld);
    uniforms.axis.value.subVectors(aim,source).normalize();
    uniforms.clockTime.value = ctx.clock.time;
    uniforms.scroll.value = ctx.scroll;
    uniforms.showSky.value = Number(R.state.skyline);
  }
  setEnabled(true);
  return { setEnabled, update, begin, lightBeam, draw, power: breakers.power };
}
