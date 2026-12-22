// The hand-inked look: tones, a contour pass read from normals and depth, the skyline laid in where the mist takes
// the scene, and ink strokes for the laser. After scripts/crab_run01/dystopia_viewer.html.
import * as THREE from 'three';
import { FOG, NEAR, FAR, SUN, LIGHT, ARC, OUTLINE, FLOOR_LAYER, FX_LAYER, CAMERA, LASER } from './config.js';

const f = value => value.toFixed(3);
export const FOG_GLSL = `
  float dystopiaFog(vec3 w) {
    float ahead = smoothstep(${f(FOG.ahead[0])}, ${f(FOG.ahead[1])}, -w.z);
    float behind = smoothstep(${f(FOG.behind[0])}, ${f(FOG.behind[1])}, w.z);
    return max(ahead * ahead * (2.0 - ahead), behind);
  }`;
// Every built-in material mists by world z, and writes how much of it shows into alpha for the skyline to fill.
// viewMatrix is an orthonormal rigid camera transform [R | t; 0 | 1], so world.z = dot(mvPosition.xyz - t, R_col2)
// without a per-vertex 4x4 matrix inverse, working identically for regular, instanced and skinned meshes.
THREE.ShaderChunk.fog_pars_vertex = '#ifdef USE_FOG\n  varying float vFogZ;\n#endif';
THREE.ShaderChunk.fog_vertex = '#ifdef USE_FOG\n  vFogZ = dot(mvPosition.xyz - viewMatrix[3].xyz, viewMatrix[2].xyz);\n#endif';
THREE.ShaderChunk.fog_pars_fragment = `#ifdef USE_FOG\n  uniform vec3 fogColor;\n  varying float vFogZ;\n  ${FOG_GLSL}\n#endif`;
THREE.ShaderChunk.fog_fragment = '#ifdef USE_FOG\n  float misted = dystopiaFog(vec3(0.0, 0.0, vFogZ));\n  gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, misted);\n  gl_FragColor.a = 1.0 - misted;\n#endif';

export const CAST_VERTEX_PARS = `
  #include <common>
  #include <shadowmap_pars_vertex>`;
export const CAST_VERTEX = `#include <shadowmap_vertex>`;
export const CAST_FRAGMENT_PARS = `
  #include <common>
  #include <packing>
  #include <bsdfs>
  #include <lights_pars_begin>
  #include <shadowmap_pars_fragment>
  #include <shadowmask_pars_fragment>`;

const WHITE = new THREE.Color(1, 1, 1);

export function createRenderer(stage) {
  const renderer = new THREE.WebGLRenderer({ antialias: false, premultipliedAlpha: false, powerPreference: 'high-performance' });
  const MAX_DPR = 1.5;
  let renderScale = 1.0;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_DPR));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  // Draw calls and triangles are summed over every pass of a frame.
  renderer.info.autoReset = false;
  stage.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(WHITE, 1, 2);
  const camera = new THREE.PerspectiveCamera(CAMERA.fov, 1, NEAR, FAR);
  camera.layers.enable(FLOOR_LAYER);
  camera.layers.enable(FX_LAYER);

  const normalLook = new THREE.MeshNormalMaterial();
  // Ink outlines define every silhouette edge cleanly, so tones drops 4x MSAA to slash TBDR tile bandwidth.
  const tones = new THREE.WebGLRenderTarget(1, 1, { samples: 0 });
  const edges = new THREE.WebGLRenderTarget(1, 1, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
  edges.depthTexture = new THREE.DepthTexture(1, 1);

  const page = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: { tones: { value: tones.texture }, normals: { value: edges.texture }, depths: { value: edges.depthTexture }, skyline: { value: null },
                texel: { value: new THREE.Vector2() }, ratio: { value: renderer.getPixelRatio() }, near: { value: NEAR }, far: { value: FAR },
                skylineOn: { value: 1 }, projInv: { value: new THREE.Matrix4() }, camWorld: { value: new THREE.Matrix4() }, camPos: { value: new THREE.Vector3() },
                arc: { value: new THREE.Vector3(ARC.x, ARC.z, ARC.radius) }, arcShape: { value: new THREE.Vector3(ARC.span, ARC.base, 1) },
                outlineWeight: { value: OUTLINE.weight }, scaleByDistance: { value: 1 }, refDist: { value: 1 } },
    vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: `
      uniform sampler2D tones, normals, depths, skyline; uniform vec2 texel; uniform float ratio, near, far, skylineOn;
      uniform float outlineWeight, scaleByDistance, refDist;
      uniform mat4 projInv, camWorld; uniform vec3 camPos, arc, arcShape;
      varying vec2 vUv;
      float closeness(vec2 uv) {
        return mix(1.0 / near, 1.0 / far, texture2D(depths, uv).x);
      }
      float depthStepAt(vec2 uv, float k, float w0) {
        vec2 dx = vec2(texel.x * k, 0.0), dy = vec2(0.0, texel.y * k);
        float l = closeness(uv - dx), r = closeness(uv + dx), d = closeness(uv - dy), u = closeness(uv + dy);
        return max(abs(l + r - 2.0 * w0), abs(d + u - 2.0 * w0)) / max(max(w0, max(l, r)), max(d, u));
      }
      float creaseAt(vec2 uv, float k, vec4 n0, vec3 nv0) {
        vec2 dx = vec2(texel.x * k, 0.0), dy = vec2(0.0, texel.y * k);
        vec4 ml = texture2D(normals, uv - dx), mr = texture2D(normals, uv + dx);
        vec4 md = texture2D(normals, uv - dy), mu = texture2D(normals, uv + dy);
        float c0 = max(1.0 - dot(nv0, normalize(ml.xyz * 2.0 - 1.0)), abs(n0.a - ml.a));
        float c1 = max(1.0 - dot(nv0, normalize(mr.xyz * 2.0 - 1.0)), abs(n0.a - mr.a));
        float c2 = max(1.0 - dot(nv0, normalize(md.xyz * 2.0 - 1.0)), abs(n0.a - md.a));
        float c3 = max(1.0 - dot(nv0, normalize(mu.xyz * 2.0 - 1.0)), abs(n0.a - mu.a));
        return max(max(c0, c1), max(c2, c3));
      }
      vec3 skylineAt(vec2 uv) {
        vec4 farPoint = projInv * vec4(uv * 2.0 - 1.0, 1.0, 1.0);
        vec3 dir = normalize((camWorld * vec4(farPoint.xyz / farPoint.w, 1.0)).xyz - camPos);
        vec2 o = camPos.xz - arc.xy, d = dir.xz;
        float a = max(dot(d, d), 1e-6), b = dot(o, d), c = dot(o, o) - arc.z * arc.z;
        vec3 hit = camPos + dir * (-b + sqrt(max(b * b - a * c, 0.0))) / a;
        float bearing = atan(hit.x - arc.x, arc.y - hit.z);
        vec2 at = vec2(0.5 + bearing / arcShape.x, (hit.y - arcShape.y) / (arc.z * arcShape.x * arcShape.z));
        float inside = step(0.0, at.x) * step(at.x, 1.0) * step(0.0, at.y) * step(at.y, 1.0);
        float fade = smoothstep(0.0, 0.1, at.x) * smoothstep(1.0, 0.9, at.x) * smoothstep(1.0, 0.88, at.y);
        return mix(vec3(1.0), texture2D(skyline, clamp(at, 0.0, 1.0)).rgb, inside * fade);
      }
      void main() {
        vec4 tone = texture2D(tones, vUv);
        vec3 colour = tone.rgb;
        if (outlineWeight > 0.001 && tone.a > 0.015) {
          // One center + 1-ring depth cross supplies nearestDepth, empty-floor early-out, and k=1 depthStep together.
          float w0 = closeness(vUv);
          vec2 dx1 = vec2(texel.x, 0.0), dy1 = vec2(0.0, texel.y);
          float wL = closeness(vUv - dx1), wR = closeness(vUv + dx1), wD = closeness(vUv - dy1), wU = closeness(vUv + dy1);
          float maxW = max(max(w0, max(wL, wR)), max(wD, wU));
          if (maxW > 2.0 / far) {
            float scale = mix(1.0, clamp(refDist * min(maxW, 1.0), ${f(OUTLINE.thin)}, ${f(OUTLINE.thick)}), scaleByDistance);
            float step1 = max(abs(wL + wR - 2.0 * w0), abs(wD + wU - 2.0 * w0)) / maxW;

            float rOut = ratio * 1.4 * outlineWeight * scale;
            float loOut = max(floor(rOut), 1.0), hiOut = max(ceil(rOut), 1.0);
            float outInk = smoothstep(0.035, 0.09, loOut < 1.5 ? step1 : depthStepAt(vUv, loOut, w0));
            if (hiOut > loOut && rOut - loOut > 0.05) {
              outInk = mix(outInk, smoothstep(0.035, 0.09, depthStepAt(vUv, hiOut, w0)), rOut - loOut);
            }
            outInk *= min(rOut, 1.0);

            float formInk = 0.0;
            if (outInk < 0.999) {
              vec4 n0 = texture2D(normals, vUv);
              vec3 nv0 = normalize(n0.xyz * 2.0 - 1.0);
              float rForm = ratio * outlineWeight * scale;
              float loForm = max(floor(rForm), 1.0), hiForm = max(ceil(rForm), 1.0);
              formInk = smoothstep(0.22, 0.42, creaseAt(vUv, loForm, n0, nv0));
              if (hiForm > loForm && rForm - loForm > 0.05) {
                formInk = mix(formInk, smoothstep(0.22, 0.42, creaseAt(vUv, hiForm, n0, nv0)), rForm - loForm);
              }
              formInk *= min(rForm, 1.0);
            }

            colour *= 1.0 - max(outInk, formInk) * tone.a;
          }
        }
        if (skylineOn > 0.5 && tone.a < 0.3) colour *= mix(vec3(1.0), skylineAt(vUv), smoothstep(0.3, 0.02, tone.a));
        gl_FragColor = vec4(colour, 1.0);
        #include <colorspace_fragment>
      }`,
    depthTest: false, depthWrite: false,
  }));
  const pageScene = new THREE.Scene();
  pageScene.add(page);
  const pageCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const sun = new THREE.DirectionalLight(LIGHT.sunColour, LIGHT.sun);
  sun.castShadow = true;
  const shadowMapSize = Math.min(SUN.mapSize, 1024);
  sun.shadow.mapSize.set(shadowMapSize, shadowMapSize);
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.06;
  const sky = new THREE.HemisphereLight(0xffffff, 0x8f877a, LIGHT.sky);
  scene.add(sun, sun.target, sky);
  // Fit the shadow frustum tightly to the active visible boulevard so a 1024 shadow map keeps crisp texel density.
  const shadowBox = new THREE.Box3(
    new THREE.Vector3(Math.max(SUN.box.min.x, -46), Math.max(SUN.box.min.y, 0), Math.max(SUN.box.min.z, -118)),
    new THREE.Vector3(Math.min(SUN.box.max.x, 46), Math.min(SUN.box.max.y, 36), Math.min(SUN.box.max.z, 22))
  );
  const centre = shadowBox.getCenter(new THREE.Vector3());
  sun.target.position.copy(centre);
  sun.position.copy(centre).addScaledVector(SUN.toward, 260);
  sun.updateMatrixWorld();
  sun.target.updateMatrixWorld();
  const view = new THREE.Matrix4().lookAt(sun.position, centre, new THREE.Vector3(0, 1, 0)).setPosition(sun.position).invert();
  const span = new THREE.Box3(), corner = new THREE.Vector3();
  for (let i = 0; i < 8; i++) {
    span.expandByPoint(corner.set(i & 1 ? shadowBox.max.x : shadowBox.min.x, i & 2 ? shadowBox.max.y : shadowBox.min.y, i & 4 ? shadowBox.max.z : shadowBox.min.z).applyMatrix4(view));
  }
  Object.assign(sun.shadow.camera, { left: span.min.x, right: span.max.x, bottom: span.min.y, top: span.max.y, near: Math.max(1, -span.max.z - 5), far: -span.min.z + 5 });
  sun.shadow.camera.updateProjectionMatrix();

  const uniforms = page.material.uniforms;
  const state = { outline: OUTLINE.weight, outlineDistance: true, skyline: true, shadows: true };
  const drawingSize = new THREE.Vector2();
  const refLocal = new THREE.Vector3();
  let viewWidth = 0, viewHeight = 0;
  let adaptiveLastNow = 0, adaptiveWarmup = 30, avgFrameMs = 16.0, slowFrames = 0, fastFrames = 0;

  function applyResolution() {
    if (viewWidth <= 0 || viewHeight <= 0) return;
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR) * renderScale;
    renderer.setPixelRatio(dpr);
    renderer.setSize(viewWidth, viewHeight, false);
    const size = renderer.getDrawingBufferSize(drawingSize);
    tones.setSize(size.x, size.y);
    edges.setSize(size.x, size.y);
    uniforms.texel.value.set(1 / Math.max(1, size.x), 1 / Math.max(1, size.y));
    uniforms.ratio.value = dpr;
  }

  function resize(width, height) {
    viewWidth = Math.max(1, width);
    viewHeight = Math.max(1, height);
    applyResolution();
    camera.aspect = viewWidth / viewHeight;
    // A stage narrower than 16:9 widens the view so the boulevard still fits across it.
    const wide = 16 / 9;
    if (camera.aspect >= wide) camera.fov = CAMERA.fov;
    else {
      const half = Math.atan(Math.tan(THREE.MathUtils.degToRad(CAMERA.fov) / 2) * wide / camera.aspect);
      camera.fov = Math.min(84, THREE.MathUtils.radToDeg(2 * half) * 0.82 + CAMERA.fov * 0.18);
    }
    camera.updateProjectionMatrix();
  }

  function updateAdaptiveScale() {
    const now = performance.now();
    if (adaptiveLastNow > 0) {
      const dtMs = now - adaptiveLastNow;
      if (dtMs > 0 && dtMs < 100) {
        const clamped = Math.min(dtMs, 35);
        if (adaptiveWarmup > 0) {
          adaptiveWarmup -= 1;
          avgFrameMs = clamped;
        } else {
          avgFrameMs += (clamped - avgFrameMs) * 0.08;
          if (avgFrameMs > 19.0) {
            slowFrames += 1;
            fastFrames = 0;
            if (slowFrames >= 60 && renderScale > 0.75) {
              renderScale = Math.max(0.75, +(renderScale - 0.05).toFixed(2));
              slowFrames = 0;
              adaptiveWarmup = 20;
              applyResolution();
            }
          } else if (avgFrameMs <= 17.2 && renderScale < 1.0) {
            fastFrames += 1;
            slowFrames = 0;
            if (fastFrames >= 90) {
              renderScale = Math.min(1.0, +(renderScale + 0.05).toFixed(2));
              fastFrames = 0;
              adaptiveWarmup = 20;
              applyResolution();
            }
          } else {
            slowFrames = Math.max(0, slowFrames - 1);
            fastFrames = 0;
          }
        }
      }
    }
    adaptiveLastNow = now;
  }

  // One frame: the sun's shadow, the tones, the contours of everything but the street floor and the ink strokes, and
  // the finished page. `refPoint` is where the pen keeps its set weight.
  function draw(refPoint, night) {
    updateAdaptiveScale();
    renderer.info.reset();
    scene.updateMatrixWorld();
    camera.updateMatrixWorld();
    renderer.shadowMap.enabled = state.shadows;
    renderer.shadowMap.needsUpdate = state.shadows;
    if (state.night) {
      night.draw(renderer, scene);
      return;
    }
    renderer.setRenderTarget(tones);
    renderer.setClearColor(WHITE, 0);
    renderer.render(scene, camera);
    if (state.outline > 0) {
      scene.overrideMaterial = normalLook;
      camera.layers.disable(FLOOR_LAYER);
      camera.layers.disable(FX_LAYER);
      renderer.setRenderTarget(edges);
      renderer.setClearColor(0x000000, 0);
      renderer.render(scene, camera);
      camera.layers.enable(FLOOR_LAYER);
      camera.layers.enable(FX_LAYER);
      scene.overrideMaterial = null;
    }
    renderer.setRenderTarget(null);
    uniforms.outlineWeight.value = state.outline;
    uniforms.scaleByDistance.value = Number(state.outlineDistance);
    uniforms.refDist.value = Math.max(NEAR, -refLocal.copy(refPoint).applyMatrix4(camera.matrixWorldInverse).z);
    uniforms.skylineOn.value = Number(state.skyline);
    uniforms.projInv.value.copy(camera.projectionMatrixInverse);
    uniforms.camWorld.value.copy(camera.matrixWorld);
    uniforms.camPos.value.setFromMatrixPosition(camera.matrixWorld);
    renderer.render(pageScene, pageCamera);
  }

  function setSkyline(texture) {
    uniforms.skyline.value = texture;
    uniforms.arcShape.value.z = texture.image.height / texture.image.width;
  }

  return { renderer, scene, camera, sun, sky, resize, draw, setSkyline, state, getRenderScale: () => renderScale };
}

// ---- Ink strokes ------------------------------------------------------------------------------------------------
// The laser's flash, beams, sparks and ink bursts, redrawn each frame as flat strokes turned to the camera, so they
// fade by thinning, as a pen line does.
const FX_TRIANGLES = 24000;
export function createStrokes(scene, camera) {
  function layer(colour, look = {}) {
    const positions = new Float32Array(FX_TRIANGLES * 9), geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage));
    const mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ color: new THREE.Color(colour), side: THREE.DoubleSide, fog: false, ...look }));
    mesh.frustumCulled = false;
    mesh.layers.set(FX_LAYER);
    scene.add(mesh);
    return { positions, geometry, mesh, count: 0 };
  }
  const ink = layer('#161616'), paper = layer('#fbfaf6');
  // The laser's cyan glow adds light over the ink beneath it, without writing alpha, so the mist stays clean.
  const laserGlow = layer(new THREE.Color(LASER.glowColor).multiplyScalar(3.0), {
    transparent: true, opacity: 0.48, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation,
    blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
  });
  const layerMap = { ink, paper, laserGlow };
  const layers = [ink, paper, laserGlow];
  paper.mesh.renderOrder = 1;
  laserGlow.mesh.renderOrder = 2;
  let pen = ink;
  const eye = new THREE.Vector3(), right = new THREE.Vector3(), up = new THREE.Vector3();
  const way = new THREE.Vector3(), side = new THREE.Vector3(), toEye = new THREE.Vector3();
  const corners = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  const from = new THREE.Vector3(), to = new THREE.Vector3(), spoke = new THREE.Vector3();

  function triangle(a, b, c) {
    if (pen.count >= FX_TRIANGLES) return;
    const p = pen.positions, i = pen.count * 9;
    p[i] = a.x; p[i + 1] = a.y; p[i + 2] = a.z;
    p[i + 3] = b.x; p[i + 4] = b.y; p[i + 5] = b.z;
    p[i + 6] = c.x; p[i + 7] = c.y; p[i + 8] = c.z;
    pen.count += 1;
  }
  function stroke(a, b, startWidth, endWidth) {
    way.subVectors(b, a);
    toEye.subVectors(eye, a);
    side.crossVectors(way, toEye);
    if (side.lengthSq() < 1e-14) return;
    side.normalize();
    corners[0].copy(a).addScaledVector(side, startWidth / 2);
    corners[1].copy(a).addScaledVector(side, -startWidth / 2);
    corners[2].copy(b).addScaledVector(side, endWidth / 2);
    corners[3].copy(b).addScaledVector(side, -endWidth / 2);
    triangle(corners[0], corners[1], corners[2]);
    if (endWidth > 0) triangle(corners[1], corners[3], corners[2]);
  }
  // Spikes round `centre` in the picture plane, raked along `rake` (may be zero).
  function starburst(centre, rake, size, random, count, inner, shortest, longest, width) {
    for (let i = 0; i < count; i++) {
      const angle = 2 * Math.PI * (i + 0.6 * random()) / count;
      spoke.copy(right).multiplyScalar(Math.cos(angle)).addScaledVector(up, Math.sin(angle)).addScaledVector(rake, 0.5).normalize();
      const length = (shortest + (longest - shortest) * random()) * size;
      from.copy(centre).addScaledVector(spoke, inner * size);
      to.copy(from).addScaledVector(spoke, length);
      stroke(from, to, width * size, 0);
    }
  }
  const dayInk = ink.mesh.material.color.clone();
  const nightInk = new THREE.Color(.08,.64,.94);
  function begin(night) {
    ink.mesh.material.color.copy(night ? nightInk : dayInk);
    for (const l of layers) l.count = 0;
    pen = ink;
    eye.copy(camera.position);
    right.setFromMatrixColumn(camera.matrixWorld, 0);
    up.setFromMatrixColumn(camera.matrixWorld, 1);
  }
  function useLayer(name) { pen = layerMap[name] ?? ink; }
  function end() {
    for (let idx = 0; idx < layers.length; idx++) {
      const l = layers[idx];
      l.geometry.setDrawRange(0, l.count * 3);
      l.geometry.attributes.position.needsUpdate = true;
      l.mesh.visible = l.count > 0;
    }
  }
  return { begin, end, stroke, starburst, useLayer, camera, get eye() { return eye; }, get right() { return right; }, get up() { return up; },
           get triangles() { return ink.count + paper.count + laserGlow.count; } };
}

// The same run of numbers from the same seed, so a flash keeps its shape for its whole short life.
export function seeded(seed) {
  let t = Math.floor(seed * 9301) >>> 0;
  return () => {
    t = (t + 0x6D2B79F5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}
