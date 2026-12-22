// The endless boulevard: four bays of the hand-inked street drawn as instances, the cracked asphalt floor, the deck
// plate under the subway ties, and the walkable surfaces from street-surfaces.json in ground coordinates. Ground
// coordinates run with the street: a point's ground z is its world z plus the distance the street has retreated.
import * as THREE from 'three';
import { createWreckage } from './wreckage.js';
import { TILE, TILE_COUNT, LOOP, LOOP_MIN, ROAD, LIGHT, FLOOR_LAYER, SHADOW_INK, SHADOW_STRENGTH } from './config.js';
import { CAST_VERTEX_PARS, CAST_VERTEX, CAST_FRAGMENT_PARS, FOG_GLSL } from './render.js';

const f = value => value.toFixed(3);
const clamp = THREE.MathUtils.clamp;

export function createStreet({ scene, renderer }, envGltf, surfaces, asphaltMap) {
  const ground = surfaces.ground, heights = Float32Array.from(ground.heights), codes = Uint8Array.from(ground.codes);
  const subway = surfaces.subway, car = subway.car, viaduct = surfaces.viaduct, wagon = surfaces.stationWagon;
  const SURFACE_NAMES = ground.surfaceLegend;
  const uniforms = { scroll: { value: 0 }, asphalt: { value: asphaltMap }, paper: { value: new THREE.Color(ROAD.paper) },
                     shadowInk: { value: SHADOW_INK }, castStrength: { value: SHADOW_STRENGTH } };

  // ---- The floor -------------------------------------------------------------------------------------------------
  const floorMaterial = new THREE.ShaderMaterial({
    uniforms: { ...uniforms, ...THREE.UniformsUtils.clone(THREE.UniformsLib.lights) },
    lights: true,
    vertexShader: `
      ${CAST_VERTEX_PARS}
      varying vec3 vWorld;
      void main() {
        vec4 worldPosition = modelMatrix * vec4(position, 1.0);
        vec3 transformedNormal = mat3(viewMatrix) * vec3(0.0, 1.0, 0.0);
        ${CAST_VERTEX}
        vWorld = worldPosition.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPosition;
      }`,
    fragmentShader: `
      uniform float scroll; uniform vec3 paper, shadowInk; uniform float castStrength; uniform sampler2D asphalt;
      varying vec3 vWorld;
      ${CAST_FRAGMENT_PARS}
      ${FOG_GLSL}
      void main() {
        float misted = dystopiaFog(vWorld);
        if (misted >= 0.999) { gl_FragColor = vec4(1.0, 1.0, 1.0, 0.0); return; }
        // The map slides with the street by a whole bay at most, which its repeat divides, so it never jumps.
        vec2 at = vWorld.xz + vec2(0.0, mod(scroll, ${f(TILE)}));
        vec3 colour = texture2D(asphalt, at / ${f(ROAD.repeat)}).rgb;
        colour = mix(colour, paper, ${f(ROAD.lift)} * colour);
        colour = mix(colour, paper, ${f(ROAD.verge)} * smoothstep(19.0, 19.4, abs(vWorld.x)));
        vec3 lit = mix(colour, shadowInk, castStrength * (1.0 - getShadowMask()));
        gl_FragColor = vec4(mix(lit, vec3(1.0), misted), 1.0 - misted);
        #include <colorspace_fragment>
      }`,
    polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1,
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(170, LOOP + 40), floorMaterial);
  floor.rotation.x = -Math.PI / 2;
  floor.position.z = LOOP_MIN + LOOP / 2;
  floor.layers.set(FLOOR_LAYER);
  floor.receiveShadow = true;
  scene.add(floor);

  // ---- The bays --------------------------------------------------------------------------------------------------
  const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const looks = new Map();
  const lookKeyOf = material => {
    const { map, color } = material;
    const mapKey = map ? `${map.source?.uuid ?? map.uuid}:${map.wrapS}:${map.wrapT}` : 'none';
    return `${mapKey}|${color.getHexString()}`;
  };
  const lookOf = material => {
    const key = lookKeyOf(material);
    if (!looks.has(key)) {
      const { map, color } = material;
      if (map) map.anisotropy = anisotropy;
      looks.set(key, map ? new THREE.MeshLambertMaterial({ map, color: color.clone().multiplyScalar(LIGHT.street) })
                         : new THREE.MeshBasicMaterial({ color }));
    }
    return { key, material: looks.get(key) };
  };
  // Static street parts share materials and a single per-bay translation, so merging by (material, castShadow) cuts
  // draw calls ~3.8x across shadow, tone and contour passes without changing geometry or shading.
  function mergeGeometries(geometries) {
    if (geometries.length === 1) return geometries[0];
    let vertCount = 0, indexCount = 0;
    const hasUv = geometries.every(g => g.attributes.uv);
    for (const g of geometries) {
      vertCount += g.attributes.position.count;
      indexCount += g.index ? g.index.count : g.attributes.position.count;
    }
    const positions = new Float32Array(vertCount * 3);
    const normals = new Float32Array(vertCount * 3);
    const uvs = hasUv ? new Float32Array(vertCount * 2) : null;
    const indices = vertCount <= 65535 ? new Uint16Array(indexCount) : new Uint32Array(indexCount);
    let vOff = 0, iOff = 0;
    for (const g of geometries) {
      const pos = g.attributes.position, norm = g.attributes.normal, uv = g.attributes.uv;
      const count = pos.count;
      for (let i = 0; i < count; i++) {
        const p3 = (vOff + i) * 3;
        positions[p3] = pos.getX(i); positions[p3 + 1] = pos.getY(i); positions[p3 + 2] = pos.getZ(i);
        normals[p3] = norm.getX(i); normals[p3 + 1] = norm.getY(i); normals[p3 + 2] = norm.getZ(i);
        if (uvs) {
          const p2 = (vOff + i) * 2;
          uvs[p2] = uv.getX(i); uvs[p2 + 1] = uv.getY(i);
        }
      }
      if (g.index) {
        const src = g.index;
        for (let i = 0; i < src.count; i++) indices[iOff++] = src.getX(i) + vOff;
      } else {
        for (let i = 0; i < count; i++) indices[iOff++] = vOff + i;
      }
      vOff += count;
      g.dispose();
    }
    const merged = new THREE.BufferGeometry();
    merged.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    merged.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
    if (uvs) merged.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    merged.setIndex(new THREE.BufferAttribute(indices, 1));
    return merged;
  }
  const env = envGltf.scene;
  env.updateMatrixWorld(true);
  const raycaster = new THREE.Raycaster();
  const meshesOf = node => { const list = []; node.traverse(child => { if (child.isMesh) list.push(child); }); return list; };
  // The tie tops along the trestle's centre line, which a steel deck plate meets so a foot has something under it.
  let tieTop = -Infinity;
  for (let z = -TILE / 2; z <= TILE / 2; z += 0.05) {
    raycaster.set(new THREE.Vector3(subway.centerX, 80, z), new THREE.Vector3(0, -1, 0));
    const hit = raycaster.intersectObjects(meshesOf(env.getObjectByName('SubwayTrestle')), false)[0];
    if (hit) tieTop = Math.max(tieTop, hit.point.y);
  }
  const plateY = tieTop - 0.01;
  const plateGeometry = new THREE.BoxGeometry(9.6, 0.3, TILE);
  plateGeometry.translate(subway.centerX, plateY - 0.15, 0);
  (function boxUVs(geometry, scale) {
    const { position, normal, uv } = geometry.attributes;
    for (let i = 0; i < position.count; i++) {
      const [x, y, z] = [position.getX(i), position.getY(i), position.getZ(i)];
      const [nx, ny, nz] = [normal.getX(i), normal.getY(i), normal.getZ(i)].map(Math.abs);
      const [u, v] = nx >= ny && nx >= nz ? [-z, y] : nz >= ny ? [x, y] : [x, -z];
      uv.setXY(i, u / scale, v / scale);
    }
  })(plateGeometry, 8);
  const plateMaterial = meshesOf(env.getObjectByName('SubwayTrestle')).find(mesh => mesh.material.name === 'metal_dark').material;

  // Low clutter and far backdrop ruins still receive shadows, while hero structures keep casting them.
  const NO_CAST_SHADOW = new Set(['FarRightStructure', 'BrutalistRuin', 'RoadCurbs', 'LeftRubble', 'RightRubble']);
  const groups = new Map();
  const enqueuePart = (geometry, sourceMaterial, name) => {
    const castShadow = !NO_CAST_SHADOW.has(name);
    const { key, material } = lookOf(sourceMaterial);
    const groupKey = `${key}|${castShadow ? 1 : 0}`;
    let group = groups.get(groupKey);
    if (!group) {
      group = { material, castShadow, names: [], geometries: [] };
      groups.set(groupKey, group);
    }
    if (!group.names.includes(name)) group.names.push(name);
    group.geometries.push(geometry);
  };
  for (const mesh of meshesOf(env)) {
    let node = mesh;
    while (node.parent && node.parent !== env) node = node.parent;
    enqueuePart(mesh.geometry.clone().applyMatrix4(mesh.matrixWorld), mesh.material, node.name);
  }
  enqueuePart(plateGeometry, plateMaterial, 'DeckPlate');

  // Every merged street group becomes one instanced mesh with a slot per bay.
  const parts = [];
  for (const group of groups.values()) {
    const mesh = new THREE.InstancedMesh(mergeGeometries(group.geometries), group.material, TILE_COUNT);
    mesh.name = group.names.join('+');
    mesh.frustumCulled = false;
    mesh.castShadow = group.castShadow;
    mesh.receiveShadow = true;
    scene.add(mesh);
    parts.push(mesh);
  }

  const wreckage = createWreckage(scene, env.getObjectByName('StationWagon'));
  const BAY_Z_MIN = -176, BAY_Z_MAX = 54;
  const tileMatrix = new THREE.Matrix4();
  const centres = new Array(TILE_COUNT).fill(0);
  let wraps = 0, lastScroll = NaN;
  // Bay k's centre this frame: a whole number of bays from where the street has retreated, wrapped into the loop.
  // Bays buried in far mist (z < -176) or behind the camera (z > 54) are omitted from active instances.
  function place(scroll) {
    if (scroll === lastScroll) return;
    lastScroll = scroll;
    uniforms.scroll.value = scroll;
    let active = 0;
    for (let k = 0; k < TILE_COUNT; k++) {
      const z = LOOP_MIN + TILE / 2 + THREE.MathUtils.euclideanModulo(TILE * k - scroll - LOOP_MIN - TILE / 2, LOOP);
      if (z > centres[k] + TILE) wraps += 1;
      centres[k] = z;
      const wreck = wreckage.meshes[k];
      wreck.position.z = z;
      wreck.visible = z >= BAY_Z_MIN && z <= BAY_Z_MAX;
      if (!wreck.visible) continue;
      tileMatrix.makeTranslation(0, 0, z);
      for (const part of parts) part.setMatrixAt(active, tileMatrix);
      active += 1;
    }
    for (const part of parts) {
      part.count = active;
      part.instanceMatrix.needsUpdate = true;
    }
  }

  // ---- Surfaces in ground coordinates ----------------------------------------------------------------------------
  const localZ = gz => THREE.MathUtils.euclideanModulo(gz + TILE / 2, TILE) - TILE / 2;
  function baseHeight(x, gz) {
    const fx = clamp(x - ground.xMin, 0, ground.cols - 1.0001) / ground.dx, fz = clamp(localZ(gz) - ground.zMin, 0, ground.rows - 1.0001) / ground.dz;
    const ix = Math.floor(fx), iz = Math.floor(fz), tx = fx - ix, tz = fz - iz, c = ground.cols;
    const h00 = heights[iz * c + ix], h10 = heights[iz * c + ix + 1], h01 = heights[(iz + 1) * c + ix], h11 = heights[(iz + 1) * c + ix + 1];
    return (h00 * (1 - tx) + h10 * tx) * (1 - tz) + (h01 * (1 - tx) + h11 * tx) * tz;
  }
  function groundHeight(x, gz) {
    return Math.max(baseHeight(x, gz), wreckage.height(x, gz));
  }
  function groundCode(x, gz) {
    const ix = Math.round(clamp(x - ground.xMin, 0, ground.cols - 1)), iz = Math.round(clamp(localZ(gz) - ground.zMin, 0, ground.rows - 1));
    return codes[iz * ground.cols + ix];
  }
  const inCar = gz => { const lz = localZ(gz); return lz >= car.zMin && lz <= car.zMax; };
  const inSubwayX = x => x >= subway.walkableXMin - 0.4 && x <= subway.walkableXMax + 0.4;
  const inViaductX = x => x >= viaduct.walkableXMin - 0.3 && x <= viaduct.walkableXMax;
  // The height of a deck's walkable surface under (x, gz), before any corpses.
  function deckHeight(deck, x, gz) {
    if (deck === 'subway') return inCar(gz) ? car.roofY : subway.railY;
    if (deck === 'viaduct') return viaduct.deckY;
    return groundHeight(x, gz);
  }
  // What a body at (x, y, gz) stands over: the highest deck at or below it.
  function deckUnder(x, y, gz) {
    if (inViaductX(x) && y >= viaduct.deckY - 1.2) return 'viaduct';
    if (inSubwayX(x) && y >= subway.railY - 1.2) return 'subway';
    return 'ground';
  }
  function surfaceName(deck, x, gz) {
    if (deck === 'subway') return inCar(gz) ? 'subwayCar' : 'subway';
    if (deck === 'viaduct') return 'viaduct';
    if (wreckage.height(x, gz) > Math.max(.12, baseHeight(x, gz))) return 'wreckage';
    return SURFACE_NAMES[groundCode(x, gz)] ?? 'road';
  }

  // The first solid street surface along a world-space ray within `most`, or null. `pileAt(x, gz)` adds corpse piles.
  const probe = new THREE.Vector3();
  function solidAt(p, scroll, pileAt) {
    const gz = p.z + scroll;
    if (Math.abs(p.x) <= 36 && p.y < groundHeight(p.x, gz)) return true;
    if (p.x >= car.xMin && p.x <= car.xMax && p.y <= deckHeight('subway', p.x, gz) && p.y >= subway.deckY - 1.4) return true;
    if (p.x >= viaduct.walkableXMin && p.x <= viaduct.walkableXMax + 0.2 && p.y <= viaduct.deckY && p.y >= viaduct.deckY - 2.6) return true;
    if (pileAt && p.y < pileAt(p.x, gz, p.y)) return true;
    return false;
  }
  function rayHit(origin, dir, most, scroll, pileAt, step = 0.8) {
    let last = 0;
    for (let t = step; t <= most; t += step) {
      probe.copy(origin).addScaledVector(dir, t);
      if (probe.y > 40 && dir.y >= 0) return null;
      if (solidAt(probe, scroll, pileAt)) {
        let lo = last, hi = t;
        for (let i = 0; i < 7; i++) {
          const mid = (lo + hi) / 2;
          probe.copy(origin).addScaledVector(dir, mid);
          if (solidAt(probe, scroll, pileAt)) hi = mid; else lo = mid;
        }
        return hi;
      }
      last = t;
    }
    return null;
  }

  return { place, parts, wreckage, floor, centres, get wraps() { return wraps; }, plateY, tieTop,
           groundHeight, groundCode, deckHeight, deckUnder, surfaceName, inCar, localZ, rayHit,
           subway, car, viaduct, wagon, ground };
}
