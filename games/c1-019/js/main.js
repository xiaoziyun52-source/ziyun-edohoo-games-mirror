// Dystopian Laser Drone vs. Spider Swarm: the loop, input, the twin laser weapon and hits,
// escalation, the HUD and the read-only and input-injection debug API on window.__gameDebug.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RETREAT_SPEED, RAILGUN, LASER, AIM, CAMERA, DRONE, SHAKE, SPIDER, SPAWN, LANES, LANE_WEIGHTS, OPENING_WAVE, TILE } from './config.js';
import { createRenderer, createStrokes, seeded } from './render.js';
import { createNight } from './night.js';
import { createStreet } from './street.js';
import { createDrone } from './drone.js';
import { createSwarm } from './swarm.js';
import { createAudio } from './audio.js';
import { createHud } from './hud.js';

const stage = document.getElementById('stage');
const status = document.getElementById('status');
const reticle = document.getElementById('reticle');
const soundButton = document.getElementById('sound');
const audio = createAudio(soundButton);
const R = createRenderer(stage);
const { renderer, scene, camera } = R;
const canvas = renderer.domElement;
canvas.setAttribute('aria-label', 'Game view: aim with the pointer');

const ctx = { scene, renderer, scroll: 0, frame: 0, clock: { time: 0 }, onKill: null, onLatch: null };
const rules = { pounce: true, escalation: true, opening: true };

// ---- Loading ------------------------------------------------------------------------------------------------------
const json = url => fetch(url).then(response => { if (!response.ok) throw new Error(`${url}: ${response.status}`); return response.json(); });
const loader = new GLTFLoader();
const textures = new THREE.TextureLoader();
let assets;
try {
  assets = await Promise.all([
    json('./assets/street-surfaces.json'), json('./assets/spider-rig-meta.json'), json('./assets/clips.json'),
    loader.loadAsync('./models/spider-swarm.glb'), loader.loadAsync('./models/spider-gibs.glb'),
    loader.loadAsync('./models/drone-game.glb'), loader.loadAsync('./models/crab-dystopia-env.glb'),
    textures.loadAsync('./assets/asphalt.jpg'), textures.loadAsync('./assets/backdrop-skyline.jpg'),
  ]);
} catch (error) {
  status.textContent = `The street failed to load: ${error.message}`;
  throw error;
}
const [surfaces, rigMeta, clipsMeta, spiderGltf, gibsGltf, droneGltf, envGltf, asphaltMap, skyMap] = assets;
asphaltMap.colorSpace = skyMap.colorSpace = THREE.SRGBColorSpace;
asphaltMap.wrapS = asphaltMap.wrapT = THREE.RepeatWrapping;
asphaltMap.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
skyMap.anisotropy = renderer.capabilities.getMaxAnisotropy();
R.setSkyline(skyMap);

const street = createStreet(R, envGltf, surfaces, asphaltMap);
const drone = createDrone(R, droneGltf);
const swarm = createSwarm(ctx, spiderGltf, gibsGltf, rigMeta, clipsMeta, street, drone);
const strokes = createStrokes(scene, camera);
const night = createNight(R, street, drone, swarm, asphaltMap, skyMap);
const lighting = document.getElementById('lighting');
function toggleLight() { night.setEnabled(!R.state.night); }
lighting.addEventListener('click', () => { toggleLight(); lighting.blur(); });
new ResizeObserver(() => R.resize(stage.clientWidth, stage.clientHeight)).observe(stage);
R.resize(stage.clientWidth, stage.clientHeight);
const hud = createHud();

// ---- Game state ---------------------------------------------------------------------------------------------------
const game = { phase: 'playing', kills: 0, survival: 0, spawnOrdered: 0, spawnedFromKills: 0, queue: [], openingSpawned: 0, killLog: [],
               paused: false, overAt: null, stress: null };
const events = [];
const log = event => { events.push({ t: +ctx.clock.time.toFixed(3), frame: ctx.frame, ...event }); if (events.length > 400) events.shift(); };
const shake = { meter: 0, lastDir: 0, lastTime: -Infinity, reversals: 0, sinceThrow: 0, impulseSinceThrow: 0, throws: [] };

function pickLane() {
  let r = Math.random();
  for (const [lane, weight] of LANE_WEIGHTS) { if ((r -= weight) <= 0) return lane; }
  return 'road';
}
function spawnFar(lane, reason) {
  const z = SPAWN.zFar + Math.random() * (SPAWN.zNear - SPAWN.zFar);
  return swarm.spawn({ lane, gz: ctx.scroll + z, reason });
}
ctx.onKill = (sp, cause) => {
  game.kills += 1;
  game.killLog.push({ id: sp.id, cause, at: ctx.clock.time });
  log({ type: 'kill', spiderId: sp.id, cause, kills: game.kills });
  // Every second kill sends three more spiders.
  const due = Math.floor(game.kills / 2) * SPAWN.perTwoKills;
  while (rules.escalation && game.spawnOrdered < due) { game.spawnOrdered += 1; game.queue.push(pickLane()); }
};
ctx.onLatch = sp => {
  log({ type: 'latch', spiderId: sp.id, anchor: drone.anchors[sp.anchor].name, latched: swarm.latched().length });
  if (swarm.latched().length >= 3 && game.phase === 'playing') {
    game.phase = 'downed';
    drone.downed.active = true;
    log({ type: 'overwhelmed', survival: game.survival, kills: game.kills });
  }
};

function openingWave() {
  for (const spec of OPENING_WAVE) { swarm.spawn({ lane: spec.lane, x: spec.x, gz: ctx.scroll + spec.z, reason: 'opening' }); game.openingSpawned += 1; }
}

function resetGame({ opening = rules.opening } = {}) {
  swarm.clear();
  drone.reset();
  beams.length = 0; sparks.length = 0; bursts.length = 0;
  Object.assign(game, { phase: 'playing', kills: 0, survival: 0, spawnOrdered: 0, spawnedFromKills: 0, queue: [], openingSpawned: 0, killLog: [], overAt: null });
  Object.assign(shake, { meter: 0, lastDir: 0, lastTime: -Infinity, reversals: 0, sinceThrow: 0, impulseSinceThrow: 0, throws: [] });
  trigger.space = trigger.mouse = false;
  hud.hideOver();
  if (opening) openingWave();
  log({ type: 'reset', opening });
}

// ---- Input --------------------------------------------------------------------------------------------------------
const keys = new Set();
const trigger = { space: false, mouse: false };
const KEYS = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']);
const pointer = { x: 0, y: 0, set: false, inside: false };
const typingInto = target => target instanceof Element && target.matches('input, textarea, select, [contenteditable]');
const axis = (plus, minus) => Number(keys.has(plus[0]) || keys.has(plus[1])) - Number(keys.has(minus[0]) || keys.has(minus[1]));
const input = () => ({ up: axis(['KeyW', 'ArrowUp'], ['KeyS', 'ArrowDown']), side: axis(['KeyD', 'ArrowRight'], ['KeyA', 'ArrowLeft']),
                       firing: trigger.space || trigger.mouse });

// A quick reversal of A and D while spiders cling on shakes the drone: each adds to the meter by how hard the drone
// was swinging, and a full meter throws one spider off. More spiders need a fuller meter.
function lateralPress(dir) {
  const now = ctx.clock.time, n = swarm.latched().length;
  if (n > 0 && game.phase === 'playing' && shake.lastDir === -dir && now - shake.lastTime < SHAKE.window) {
    const impulse = THREE.MathUtils.clamp(drone.flight.peakSide / SHAKE.speedRef, SHAKE.least, SHAKE.most);
    shake.meter += impulse;
    shake.reversals += 1;
    shake.sinceThrow += 1;
    shake.impulseSinceThrow += impulse;
    drone.flight.peakSide = 0;
    const threshold = SHAKE.base * (1 + SHAKE.perExtra * (n - 1));
    log({ type: 'reversal', latched: n, impulse, meter: shake.meter, threshold });
    if (shake.meter >= threshold) {
      const victim = swarm.latched().sort((a, b) => b.latchedAt - a.latchedAt)[0];
      shake.throws.push({ latchedBefore: n, reversals: shake.sinceThrow, impulse: shake.impulseSinceThrow, threshold, spiderId: victim.id, at: now });
      log({ type: 'shakeOff', spiderId: victim.id, latchedBefore: n, reversals: shake.sinceThrow, impulse: shake.impulseSinceThrow });
      swarm.throwOff(victim);
      shake.meter = 0; shake.sinceThrow = 0; shake.impulseSinceThrow = 0;
    }
  } else if (shake.lastDir !== -dir) drone.flight.peakSide = Math.abs(drone.flight.velocity.x);
  shake.lastDir = dir;
  shake.lastTime = now;
}

window.addEventListener('keydown', event => {
  if (event.code === 'KeyN' && !event.repeat && !event.metaKey && !event.ctrlKey && !event.altKey && !typingInto(event.target)) toggleLight();
  if ((event.target === lighting || event.target === soundButton) && event.code === 'Space') return;
  if (!KEYS.has(event.code) || event.metaKey || event.ctrlKey || event.altKey) return;
  // Space never scrolls the page or presses a focused button.
  if (event.code === 'Space' || event.code.startsWith('Arrow')) event.preventDefault();
  if (typingInto(event.target)) return;
  if (!event.repeat) {
    if (event.code === 'KeyA' || event.code === 'ArrowLeft') lateralPress(-1);
    if (event.code === 'KeyD' || event.code === 'ArrowRight') lateralPress(1);
    if (event.code === 'Space') { trigger.space = true; tryFire('space'); }
  }
  keys.add(event.code);
});
window.addEventListener('keyup', event => {
  if ((event.target === lighting || event.target === soundButton) && event.code === 'Space' && !trigger.space) return;
  if (!KEYS.has(event.code)) return;
  if (event.code === 'Space') { event.preventDefault(); trigger.space = false; }
  keys.delete(event.code);
});
window.addEventListener('blur', () => { keys.clear(); trigger.space = trigger.mouse = false; });

function movePointer(clientX, clientY) {
  pointer.x = clientX; pointer.y = clientY; pointer.set = true;
  reticle.style.transform = `translate(${clientX}px, ${clientY}px)`;
}
canvas.addEventListener('pointermove', event => movePointer(event.clientX, event.clientY));
canvas.addEventListener('pointerenter', () => { pointer.inside = true; reticle.classList.remove('away'); });
canvas.addEventListener('pointerleave', () => { pointer.inside = false; });
canvas.addEventListener('pointerdown', event => {
  if (event.button !== 0) return;
  movePointer(event.clientX, event.clientY);
  canvas.setPointerCapture?.(event.pointerId);
  trigger.mouse = true;
  tryFire('mouse');
});
const release = () => { trigger.mouse = false; };
canvas.addEventListener('pointerup', release);
canvas.addEventListener('pointercancel', release);
canvas.addEventListener('contextmenu', event => event.preventDefault());
document.getElementById('again').addEventListener('click', event => { event.currentTarget.blur(); resetGame({ opening: true }); });

// ---- Aim ----------------------------------------------------------------------------------------------------------
const raycaster = new THREE.Raycaster(), ndc = new THREE.Vector2();
const aimInfo = { point: new THREE.Vector3(), kind: 'far', spiderId: null, part: null, distance: 0 };
function aimRay() {
  const rect = canvas.getBoundingClientRect();
  const x = pointer.set ? pointer.x : rect.left + rect.width / 2, y = pointer.set ? pointer.y : rect.top + rect.height * 0.42;
  if (!pointer.set) reticle.style.transform = `translate(${x}px, ${y}px)`;
  ndc.set(((x - rect.left) / rect.width) * 2 - 1, -((y - rect.top) / rect.height) * 2 + 1);
  raycaster.setFromCamera(ndc, camera);
  const { origin, direction } = raycaster.ray;
  const hit = swarm.raycast(origin, direction, 0, AIM.far, { precision: true });
  const envT = street.rayHit(origin, direction, AIM.far, ctx.scroll, swarm.anyPileAt, 1.0);
  if (hit && (envT === null || hit.t <= envT)) Object.assign(aimInfo, { kind: 'spider', spiderId: hit.spider.id, part: hit.part === 'leg' ? `leg:${hit.legId}` : hit.part, distance: hit.t });
  else if (envT !== null) Object.assign(aimInfo, { kind: 'street', spiderId: null, part: null, distance: envT });
  else Object.assign(aimInfo, { kind: 'far', spiderId: null, part: null, distance: AIM.far });
  aimInfo.point.copy(origin).addScaledVector(direction, aimInfo.distance);
  drone.setAim(aimInfo.point);
}

// ---- Twin high-energy laser ---------------------------------------------------------------------------------------
const beams = [], sparks = [], bursts = [];
const flash = { age: Infinity, seed: 0 };
const shots = { fired: 0, bySpace: 0, byMouse: 0, last: null };
const BEAM_KEEP = Math.max(0.85, LASER.pulseLife + 0.48);

function tryFire(source) {
  if (game.phase !== 'playing' || game.paused) return false;
  if (drone.flight.sinceShot < RAILGUN.cooldown) return false;
  return fireNow(source);
}

function fireNow(source) {
  const shot = drone.fire();
  if (!shot) return false;
  audio.fire(shot);
  // Raycast both bores simultaneously before applying damage so twin beams terminate cleanly on the same target.
  const pending = [];
  for (let i = 0; i < shot.bores.length; i++) {
    const bore = shot.bores[i];
    const hit = swarm.raycast(bore, shot.way, 0, LASER.range, { precision: true });
    const envT = street.rayHit(bore, shot.way, LASER.range, ctx.scroll, swarm.anyPileAt, 0.7);
    const hitSpider = !!(hit && (envT === null || hit.t <= envT));
    const endDist = hitSpider ? hit.t : (envT !== null ? envT : LASER.range);
    const beam = { start: bore.clone(), way: shot.way.clone(), across: shot.across.clone(),
                   dist: endDist, end: endDist, volley: shot.volley, age: 0, bore: i, hit: null };
    beams.push(beam);
    pending.push({ beam, bore, hit: hitSpider ? hit : null, envT });
  }
  for (const { beam, bore, hit, envT } of pending) {
    if (hit) resolveHit(beam, hit);
    else if (envT !== null) sparks.push({ at: bore.clone().addScaledVector(shot.way, envT), age: 0, seed: Math.random() * 100, size: 1.0 });
  }
  Object.assign(flash, { age: 0, seed: Math.random() * 1000 });
  shots.fired += 1;
  if (source === 'space') shots.bySpace += 1; else if (source === 'mouse') shots.byMouse += 1;
  shots.last = { volley: shot.volley, source, at: ctx.clock.time, way: shot.way.toArray(), bores: shot.bores.map(b => b.toArray()),
                 parallelDot: shot.way.dot(shot.way), aimKind: aimInfo.kind };
  log({ type: 'fire', volley: shot.volley, source });
  return true;
}

function stepBeams(dt) {
  for (let i = beams.length - 1; i >= 0; i--) {
    beams[i].age += dt;
    if (beams[i].age > BEAM_KEEP) beams.splice(i, 1);
  }
}

function resolveHit(beam, hit) {
  const sp = hit.spider;
  beam.hit = { spiderId: sp.id, part: hit.part, legId: hit.legId ?? null };
  sparks.push({ at: hit.point.clone(), age: 0, seed: Math.random() * 100, size: hit.part === 'body' || hit.part === 'pelvis' ? 1.5 : 1.1 });
  // The twin beams of one pulse land as one hit.
  if (sp.lastVolley === beam.volley) return;
  sp.lastVolley = beam.volley;
  const result = swarm.damage(sp, { ...hit, way: beam.way });
  if (result.outcome === 'explode') bursts.push({ at: hit.point.clone(), age: 0, seed: Math.random() * 100, size: 5.5 });
  const { corpse, ...rest } = result;
  log({ type: 'hit', volley: beam.volley, bore: beam.bore, ...rest, gibs: result.gibs.length,
        gibNames: result.gibs.map(g => g.name), gibLaunch: result.gibs.map(g => g.launch.toArray().map(v => +v.toFixed(3))),
        corpseId: corpse?.serial ?? null, point: hit.point.toArray().map(v => +v.toFixed(3)), killsAfter: game.kills });
}

// ---- Laser & impact strokes ---------------------------------------------------------------------------------------
const fxAt = new THREE.Vector3(), fxFrom = new THREE.Vector3(), fxTo = new THREE.Vector3(), fxWay = new THREE.Vector3(), zero = new THREE.Vector3();
const muzzleDir = new THREE.Vector3();
const penWidth = (at, px) => Math.max(0.02, px * 0.0013 * at.distanceTo(camera.position) * (54 / camera.fov));

// The way from a bore to the aim point, so both beams converge where the reticle sits; straight down the muzzle when
// the aim point is behind it. Returns the distance to the aim point.
function aimDirFrom(origin, out) {
  out.subVectors(aimInfo.point, origin);
  const distSq = out.lengthSq();
  if (distSq < 1e-4 || out.dot(muzzleDir) <= 0) {
    out.copy(muzzleDir);
    return LASER.range;
  }
  const dist = Math.sqrt(distSq);
  out.multiplyScalar(1 / dist);
  return dist;
}

function drawLaserBeam(from, to, fade) {
  if (R.state.night) night.lightBeam(to, fade);
  strokes.useLayer('ink');
  strokes.stroke(from, to, penWidth(from, 6.0 * fade), penWidth(to, 5.2 * fade));
  strokes.useLayer('laserGlow');
  strokes.stroke(from, to, penWidth(from, 4.2 * fade), penWidth(to, 3.6 * fade));
  strokes.useLayer('paper');
  strokes.stroke(from, to, penWidth(from, 2.0 * fade), penWidth(to, 1.7 * fade));
}

function drawLaserImpact(at, intensity, seed) {
  const strength = Math.min(1.15, Math.max(0, intensity));
  if (strength <= 0.01) return;
  const scale = Math.min(4.0, Math.max(1.15, penWidth(at, 26))) * (0.45 + 0.55 * strength);
  const wScale = Math.min(1, strength);
  if (R.state.night) {
    strokes.useLayer('laserGlow');
    strokes.starburst(at, zero, scale, seeded(seed), 32, .03, .12, .69, .045*wScale);
    strokes.useLayer('paper');
    strokes.starburst(at, zero, scale*.68, seeded(seed+4), 19, 0, .05, .65, .063*wScale);
    return;
  }
  strokes.useLayer('ink');
  strokes.starburst(at, zero, scale * 0.9, seeded(seed), 10, 0.04, 0.32, 0.9, 0.11 * wScale);
  strokes.useLayer('laserGlow');
  strokes.starburst(at, zero, scale * 0.6, seeded(seed + 11), 7, 0.02, 0.22, 0.62, 0.08 * wScale);
  strokes.useLayer('paper');
  strokes.starburst(at, zero, scale * 0.4, seeded(seed + 19), 6, 0.0, 0.16, 0.44, 0.09 * wScale);
}

function drawFx(dt) {
  night.begin();
  strokes.begin(R.state.night);
  const gun = drone.bones.gun_turret.matrixWorld;
  muzzleDir.copy(drone.muzzle.forward).transformDirection(gun).normalize();
  const holdingFire = (trigger.space || trigger.mouse) && game.phase === 'playing';

  // Live sustained twin laser while Fire is held so holding feels like a continuous searing beam.
  if (holdingFire) {
    const pulse = 0.85 + 0.25 * Math.sin(ctx.clock.time * 55);
    const tickSeed = Math.floor(ctx.clock.time * 30);
    for (let i = 0; i < drone.muzzle.bores.length; i++) {
      fxAt.copy(drone.muzzle.bores[i]).applyMatrix4(gun);
      const aimDist = aimDirFrom(fxAt, fxWay);
      const hit = swarm.raycast(fxAt, fxWay, 0, LASER.range, { precision: true });
      const envT = street.rayHit(fxAt, fxWay, LASER.range, ctx.scroll, swarm.anyPileAt, 1.0);
      let reach = (hit && (envT === null || hit.t <= envT)) ? hit.t : (envT !== null ? envT : LASER.range);
      if (aimInfo.kind !== 'far' && aimDist < reach) reach = aimDist;
      fxTo.copy(fxAt).addScaledVector(fxWay, reach);
      drawLaserBeam(fxAt, fxTo, pulse);
      if (reach < LASER.range - 1) drawLaserImpact(fxTo, pulse, tickSeed + i * 31);
    }
  }

  // Muzzle bloom starburst on each pulse trigger.
  if (flash.age < RAILGUN.flash) {
    const k = flash.age / RAILGUN.flash, size = (k < 0.2 ? 0.6 + 2 * k : 1 - 0.75 * ((k - 0.2) / 0.8) ** 2) * drone.scale * 1.2;
    for (let i = 0; i < drone.muzzle.bores.length; i++) {
      fxAt.copy(drone.muzzle.bores[i]).applyMatrix4(gun);
      aimDirFrom(fxAt, fxWay);
      fxAt.addScaledVector(fxWay, 0.05);
      strokes.useLayer('ink');
      strokes.starburst(fxAt, fxWay, size, seeded(flash.seed + i * 13), 10, 0.06, 0.13, 0.36, 0.05);
      strokes.useLayer('laserGlow');
      strokes.starburst(fxAt, fxWay, size * 0.65, seeded(flash.seed + i * 13), 8, 0.04, 0.1, 0.26, 0.035);
    }
  }

  // Fading twin laser pulse ribbons (visible for LASER.pulseLife when not holding sustained Fire).
  if (!holdingFire) {
    const beamTick = Math.floor(ctx.clock.time * 40);
    for (const beam of beams) {
      if (beam.age >= LASER.pulseLife) continue;
      const fade = Math.max(0, 1 - beam.age / LASER.pulseLife);
      fxFrom.copy(beam.start);
      fxTo.copy(beam.start).addScaledVector(beam.way, beam.end);
      drawLaserBeam(fxFrom, fxTo, fade);
      if (beam.end < LASER.range - 1) drawLaserImpact(fxTo, fade, beam.volley * 37 + beam.bore * 19 + beamTick);
    }
  }

  // Impact sparks.
  for (const spark of sparks) {
    const life = 0.16, k = spark.age / life;
    if (k >= 1) continue;
    strokes.useLayer('ink');
    strokes.starburst(spark.at, zero, spark.size * (0.6 + 0.6 * k), seeded(spark.seed), 9, 0.12, 0.35, 0.9, 0.07 * (1 - k));
    strokes.useLayer('laserGlow');
    strokes.starburst(spark.at, zero, spark.size * 0.55 * (0.5 + 0.5 * k), seeded(spark.seed + 7), 7, 0.08, 0.24, 0.6, 0.045 * (1 - k));
  }

  // Eye-shot explosion bursts.
  for (let i = 0; i < bursts.length; i++) {
    const burst = bursts[i], life = 0.32, k = burst.age / life;
    if (k >= 1) continue;
    const random = seeded(burst.seed);
    strokes.useLayer('ink');
    if (R.state.night) {
      strokes.starburst(burst.at, zero, burst.size * (.34+.65*k), random, 36, .11, .16, .91, .034*(1-k*.8));
    } else {
      strokes.starburst(burst.at, zero, burst.size * (0.5 + 0.8 * k), random, 18, 0.18, 0.35, 1.0, 0.09 * (1 - k * 0.8));
    }
    strokes.useLayer('paper');
    strokes.starburst(burst.at, zero, burst.size * 0.45 * (0.5 + 0.8 * k), random, 10, 0.05, 0.3, 0.7, 0.07 * (1 - k));
  }

  strokes.useLayer('ink');
  strokes.end();
  flash.age += dt;
  for (const list of [sparks, bursts]) { for (const item of list) item.age += dt; for (let i = list.length - 1; i >= 0; i--) if (list[i].age > 0.5) list.splice(i, 1); }
}

// ---- Camera -------------------------------------------------------------------------------------------------------
const follow = { x: 0, y: DRONE.startY };
function placeCamera(dt) {
  const p = drone.flight.position, k = 1 - Math.exp(-CAMERA.rate * dt);
  follow.x += (p.x * CAMERA.followX - follow.x) * k;
  follow.y += (p.y * CAMERA.followY + (1 - CAMERA.followY) * DRONE.startY - follow.y) * k;
  const jolt = drone.downed.active ? 0.25 * Math.sin(ctx.clock.time * 41) * Math.max(0, 1 - drone.downed.time / 2) : 0;
  // Over the right shoulder: the drone sits left of centre and the road ahead stays open. A tall, narrow screen
  // keeps the drone nearer the middle and looks lower, trading empty sky for street.
  const portrait = THREE.MathUtils.clamp((1 - camera.aspect) / 0.55, 0, 1), side = CAMERA.side * (1 - 0.55 * portrait);
  camera.position.set(follow.x + side + jolt, follow.y + CAMERA.up + jolt * 0.6, CAMERA.back);
  camera.lookAt(follow.x * 0.55 + side * CAMERA.lookSide, follow.y + CAMERA.lookUp - CAMERA.portraitDrop * portrait, CAMERA.lookAhead);
}

// ---- Stats --------------------------------------------------------------------------------------------------------
const frameTimes = [];
const renderStats = { calls: 0, triangles: 0, points: 0, lines: 0, programs: 0 };
let lastNow = performance.now();
const measures = [];

// ---- The loop -----------------------------------------------------------------------------------------------------
function frame(now) {
  const real = Math.min(0.1, (now - lastNow) / 1000);
  frameTimes.push(now - lastNow);
  if (frameTimes.length > 240) frameTimes.shift();
  for (const m of measures) if (now >= m.start && now <= m.end) { m.deltas.push(now - lastNow); m.calls.push(renderStats.calls); m.tris.push(renderStats.triangles); }
  lastNow = now;
  const dt = game.paused ? 0 : real;
  ctx.frame += 1;
  ctx.clock.time += dt;
  if (dt > 0) {
    if (game.phase !== 'over') ctx.scroll += RETREAT_SPEED * dt;
    street.place(ctx.scroll);
    drone.update(dt, game.phase === 'over' ? { up: 0, side: 0, firing: false } : input(), street.wreckage.hoverFloor, ctx.scroll);
    if ((trigger.space || trigger.mouse) && drone.flight.sinceShot >= RAILGUN.burst) tryFire(trigger.space ? 'space' : 'mouse');
    if (game.phase === 'playing') game.survival += dt;
    shake.meter = Math.max(0, shake.meter - SHAKE.decay * dt);
    // Kill-earned spiders arrive as room allows.
    while (game.queue.length && swarm.live().length < SPIDER.maxLive) {
      const sp = spawnFar(game.queue.shift(), 'escalation');
      if (!sp) break;
      game.spawnedFromKills += 1;
      log({ type: 'spawn', spiderId: sp.id, lane: sp.lane, reason: 'escalation', spawnedFromKills: game.spawnedFromKills });
    }
    const p = drone.flight.position;
    swarm.update(dt, rules.pounce ? { x: p.x, y: p.y, gz: ctx.scroll + p.z } : { x: p.x, y: 999, gz: ctx.scroll + p.z });
    const latchedNow = swarm.latched();
    drone.setLatched(latchedNow.length, latchedNow.reduce((sum, sp) => sum + drone.anchors[sp.anchor].side, 0));
    if (game.phase === 'downed' && drone.downed.time > 1.9 && game.overAt === null) {
      game.phase = 'over';
      game.overAt = ctx.clock.time;
      trigger.space = trigger.mouse = false;
      hud.showOver(game.kills, game.survival);
      log({ type: 'gameOver', kills: game.kills, survival: game.survival });
    }
    if (game.stress) stressTick(dt);
  }
  street.place(ctx.scroll);
  placeCamera(real);
  camera.updateMatrixWorld();
  aimRay();
  drone.pose(Math.max(dt, 1e-4));
  scene.updateMatrixWorld();
  if (dt > 0) {
    stepBeams(dt);
    swarm.updateCorpses(dt);
    swarm.updateGibs(dt);
  }
  drawFx(dt);
  audio.update(dt, game, drone, swarm);
  if (R.state.night) night.update(ctx, aimInfo.point, audio.cut);
  R.draw(drone.hover.position, night);
  Object.assign(renderStats, { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, programs: renderer.info.programs?.length ?? 0 });
  hud.update({ kills: game.kills, survival: game.survival, latched: swarm.latched().length, overOpen: game.phase === 'over' });
  // The main thread's own work this frame (simulation and WebGL command submission, not GPU time): the headroom
  // under the display's refresh cap.
  const work = performance.now() - now;
  for (const m of measures) if (now >= m.start && now <= m.end) m.work.push(work);
  requestAnimationFrame(frame);
}

// ---- Stress scene -------------------------------------------------------------------------------------------------
function stressTick(dt) {
  const s = game.stress;
  s.t += dt;
  // Keep gibs in the air: a spider far down the road bursts every so often. These are scenery, not kills.
  if (s.t >= s.nextBurst) {
    s.nextBurst = s.t + 1.1;
    const sp = swarm.spawn({ lane: 'road', x: (Math.random() - 0.5) * 20, gz: ctx.scroll - 52 - Math.random() * 20, reason: 'stress-gibs' });
    if (sp) {
      sp.root.updateMatrixWorld(true);
      swarm.explode(sp, { way: new THREE.Vector3(0, 0, -1) });
    }
  }
  while (swarm.live().length < s.live) { if (!spawnFar(pickLane(), 'stress')) break; }
}

// ---- Debug API ----------------------------------------------------------------------------------------------------
const round = (v, d = 3) => +Number(v).toFixed(d);
const v3 = v => [round(v.x), round(v.y), round(v.z)];
function spiderInfo(sp) {
  return { id: sp.id, state: sp.state, mode: sp.mode, lane: sp.lane, deck: sp.deck, surface: sp.surface, x: round(sp.x), y: round(sp.y), gz: round(sp.gz),
           z: round(sp.gz - ctx.scroll), heading: round(sp.heading), baseSpeed: round(sp.baseSpeed), speedFactor: sp.speedFactor, speedNow: round(sp.speedNow),
           legsLost: [...sp.legsLost], chassisHits: sp.chassisHits, anchor: sp.anchor >= 0 ? drone.anchors[sp.anchor].name : null, clip: sp.clip, reason: sp.reason,
           streetY: round(street.deckHeight(sp.deck, sp.x, sp.gz)), pileY: round(Math.max(-99, swarm.pileAt(sp.x, sp.gz, sp.deck))),
           track: { maxY: round(sp.track.maxY), wasHigh: sp.track.wasHigh, highThenLow: sp.track.highThenLow, minYAfterHigh: round(Math.min(sp.track.minYAfterHigh, 999)),
                    maxPileRise: round(sp.track.maxPileRise), surfaces: [...sp.track.surfaces], leaps: sp.track.leaps.map(l => ({ ...l, fromY: round(l.fromY), toY: round(l.toY) })) } };
}
function findSpider(id) { return swarm.pool.find(sp => sp.active && sp.id === id) ?? null; }
// A world point on a spider: the eye's centre, a leg's knee (leg:FL), or the body or pelvis centre.
function partPoint(sp, part) {
  scene.updateMatrixWorld();
  const boxes = swarm.boxesOf(sp);
  if (part === 'eye') return boxes.eye.c.clone();
  if (part === 'body') return boxes.body.c.clone();
  if (part === 'pelvis') return boxes.pelvis.c.clone();
  if (part.startsWith('leg:')) {
    const leg = boxes.legs.find(l => l.id === part.slice(4));
    if (!leg) return null;
    return leg.knee.clone().lerp(leg.start, 0.15);
  }
  return null;
}
function screenOf(world) {
  const rect = canvas.getBoundingClientRect(), p = world.clone().project(camera);
  return { x: rect.left + (p.x + 1) / 2 * rect.width, y: rect.top + (1 - p.y) / 2 * rect.height, visible: p.z < 1 && Math.abs(p.x) <= 1 && Math.abs(p.y) <= 1 };
}
function dispatchPointer(type, x, y, buttons = 0) {
  canvas.dispatchEvent(new PointerEvent(type, { clientX: x, clientY: y, button: 0, buttons, pointerId: 1, pointerType: 'mouse', bubbles: true, cancelable: true }));
}
function dispatchKey(code, down) {
  const key = code === 'Space' ? ' ' : code.startsWith('Key') ? code.slice(3).toLowerCase() : code;
  window.dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', { code, key, bubbles: true, cancelable: true }));
}
// Ground z for a place `lz` along a bay, in the bay nearest world z `nearZ`.
const gzForLocal = (lz, nearZ) => TILE * Math.round((ctx.scroll + nearZ - lz) / TILE) + lz;

window.__gameDebug = {
  ready: true,
  audio: () => ({ ...audio.stats(), power: Array.from(night.power) }),
  get rules() { return { ...rules }; },
  setRules(next) { Object.assign(rules, next); return { ...rules }; },
  setRender(next) {
    if (typeof next.night === 'boolean') night.setEnabled(next.night);
    Object.assign(R.state, next);
    return { ...R.state };
  },
  pause(on = true) { game.paused = on; return game.paused; },
  stats() {
    const recent = frameTimes.slice(-120), mean = recent.reduce((a, b) => a + b, 0) / Math.max(1, recent.length);
    const sorted = [...recent].sort((a, b) => a - b);
    return { fps: round(1000 / mean, 1), frameMs: round(mean, 2), p95Ms: round(sorted[Math.floor(sorted.length * 0.95)] ?? 0, 2), drawCalls: renderStats.calls,
             triangles: renderStats.triangles, programs: renderStats.programs, live: swarm.live().length, corpses: swarm.corpses.length, gibs: swarm.gibs.length,
             strokeTriangles: strokes.triangles, pixelRatio: renderer.getPixelRatio(), renderScale: R.getRenderScale(), size: [canvas.width, canvas.height], render: { ...R.state } };
  },
  // Frame times, draw calls and triangles over the next `ms` milliseconds of real frames.
  measure(ms = 3000) {
    const now = performance.now(), m = { start: now, end: now + ms, deltas: [], calls: [], tris: [], work: [] };
    measures.push(m);
    return new Promise(resolve => setTimeout(() => {
      measures.splice(measures.indexOf(m), 1);
      const d = m.deltas, mean = d.reduce((a, b) => a + b, 0) / Math.max(1, d.length), sorted = [...d].sort((a, b) => a - b);
      resolve({ frames: d.length, fps: round(1000 / mean, 1), meanMs: round(mean, 2), p95Ms: round(sorted[Math.floor(sorted.length * 0.95)] ?? 0, 2),
                worstMs: round(sorted[sorted.length - 1] ?? 0, 2), drawCalls: Math.round(m.calls.reduce((a, b) => a + b, 0) / Math.max(1, m.calls.length)),
                triangles: Math.round(m.tris.reduce((a, b) => a + b, 0) / Math.max(1, m.tris.length)),
                workMs: round(m.work.reduce((a, b) => a + b, 0) / Math.max(1, m.work.length), 2),
                workP95Ms: round([...m.work].sort((a, b) => a - b)[Math.floor(m.work.length * 0.95)] ?? 0, 2),
                live: swarm.live().length, corpses: swarm.corpses.length, gibs: swarm.gibs.length, gibsAirborne: swarm.gibs.filter(g => !g.settled).length });
    }, ms + 50));
  },
  state() {
    return { phase: game.phase, gameOver: game.phase === 'over', kills: game.kills, survivalTime: round(game.survival, 2), spawnedFromKills: game.spawnedFromKills,
             spawnOrdered: game.spawnOrdered, queue: game.queue.length, latched: swarm.latched().length, scroll: round(ctx.scroll), time: round(ctx.clock.time),
             retreatSpeed: RETREAT_SPEED, live: swarm.live().length, corpses: swarm.corpses.length, gibs: swarm.gibs.length, shake: { ...shake, throws: [...shake.throws] },
             shots: { ...shots }, aim: { kind: aimInfo.kind, spiderId: aimInfo.spiderId, part: aimInfo.part, point: v3(aimInfo.point) },
             hud: { kills: hud.el.kills.textContent, time: hud.el.time.textContent, latched: hud.el.latched.textContent, shakeVisible: !hud.el.shake.hidden,
                    overVisible: !hud.el.over.hidden, overKills: hud.el.overKills.textContent, overTime: hud.el.overTime.textContent } };
  },
  spiders: () => swarm.live().map(spiderInfo),
  overlapStats: () => swarm.overlapStats(),
  spider: id => { const sp = findSpider(id); return sp ? spiderInfo(sp) : null; },
  corpses: () => swarm.corpses.map(c => ({ id: c.serial, spiderId: c.spiderId, cause: c.cause, deck: c.deck, x: round(c.x), gz: round(c.gz), z: round(c.gz - ctx.scroll),
                                         centreX: round(c.x + c.centre.x), centreGz: round(c.gz + c.centre.z), baseY: round(c.baseY), topY: round(c.topY ?? 0),
                                         stamped: c.stamped, legsLost: c.legsLost, skinned: !!c.mesh.isSkinnedMesh })),
  gibs: () => swarm.gibs.map(g => ({ name: g.name, spiderId: g.spiderId, x: round(g.x), y: round(g.y), z: round(g.gz - ctx.scroll), settled: g.settled, bounces: g.bounces,
                                    launch: v3(g.launch), age: round(g.age) })),
  drone() {
    const f = drone.flight, s = drone.springs, gap = drone.gripGap();
    const muzzleWay = drone.muzzle.forward.clone().transformDirection(drone.bones.gun_turret.matrixWorld);
    return { position: v3(f.position), velocity: v3(f.velocity), hold: f.hold === null ? null : round(f.hold), shots: f.shots, volley: f.volley,
             hullYaw: round(s.hullYaw.value, 4), hullPitch: round(s.hullPitch.value, 4), hullRoll: round(s.roll.value + s.latchLean.value, 4),
             rotation: v3(drone.hover.rotation), turretYaw: round(drone.turret.yaw, 4), turretPitch: round(drone.turret.pitch, 4),
             aimYaw: round(drone.aim.yaw, 4), aimPitch: round(drone.aim.pitch, 4), aimError: round(drone.turret.aimError, 3), aimErrorSettled: round(drone.turret.aimErrorNoKick, 3),
             muzzleWay: v3(muzzleWay), gimbalPitch: round(s.gimbalPitch.value, 4), gimbalRoll: round(s.gimbalRoll.value, 4), recoil: round(s.recoil.value, 4),
             kick: round(s.kick.value, 4), rotorSpin: Object.fromEntries(Object.entries(drone.spin).map(([k, v]) => [k, round(v, 3)])), rpm: round(f.rpm + f.rpmFlare, 3),
             gripGapWorld: gap.map(g => round(g, 6)), gripGapModel: gap.map(g => round(g / drone.scale, 6)), scale: round(drone.scale, 4), size: v3(drone.size),
             latched: drone.latchedCount, downed: { ...drone.downed }, peakSide: round(f.peakSide) };
  },
  events: (type = null) => (type ? events.filter(e => e.type === type) : [...events]),
  surfaceAt: (x, z, deck = 'ground') => ({ street: round(street.deckHeight(deck, x, z + ctx.scroll)), pile: round(Math.max(-99, swarm.pileAt(x, z + ctx.scroll, deck))),
                                           name: street.surfaceName(deck, x, z + ctx.scroll), code: street.groundCode(x, z + ctx.scroll) }),
  restCheck: () => swarm.restCheck.map(r => ({ ...r, error: round(r.error, 5) })),
  screenPoint(id, part = 'eye') {
    const sp = findSpider(id);
    if (!sp) return null;
    const world = partPoint(sp, part);
    return world ? { ...screenOf(world), world: v3(world) } : null;
  },
  // Input injection through the page's own listeners.
  pointer(x, y) { dispatchPointer('pointermove', x, y); return { x, y }; },
  aimAt(id, part = 'eye') { const s = this.screenPoint(id, part); if (s) dispatchPointer('pointermove', s.x, s.y); return s; },
  mouse(down) { const x = pointer.x, y = pointer.y; dispatchPointer(down ? 'pointerdown' : 'pointerup', x, y, down ? 1 : 0); return trigger.mouse; },
  key(code, down) { dispatchKey(code, down); return [...keys]; },
  spawn(opts) {
    const gz = opts.gz ?? ctx.scroll + (opts.z ?? -80);
    const sp = swarm.spawn({ ...opts, gz, reason: opts.reason ?? 'debug' });
    return sp ? sp.id : null;
  },
  // Spiders set down to cross a particular piece of street.
  spawnTraversal(kind, opts = {}) {
    let sp = null;
    if (kind === 'wagon') sp = swarm.spawn({ lane: 'wagon', x: street.wagon.centerX, gz: gzForLocal(-17, -46), mode: 'cross', speed: 9, reason: 'test-wagon' });
    if (kind === 'subwayCar') sp = swarm.spawn({ lane: 'subway', x: street.subway.centerX, gz: gzForLocal(-27, -44), mode: 'cross', speed: 11, reason: 'test-subwayCar' });
    if (kind === 'subwayExit') sp = swarm.spawn({ lane: 'subway', x: -31.5, gz: gzForLocal(-28, -40), mode: 'advance', exit: true, reason: 'test-subwayExit' });
    if (kind === 'viaductExit') sp = swarm.spawn({ lane: 'viaduct', x: 28.5, gz: ctx.scroll - 40, mode: 'advance', exit: true, reason: 'test-viaductExit' });
    if (kind === 'pile') {
      const c = swarm.corpses.find(item => item.id === opts.corpseId || item.serial === opts.corpseId) ?? swarm.corpses[swarm.corpses.length - 1];
      if (!c) return null;
      sp = swarm.spawn({ lane: 'road', x: c.x + c.centre.x, gz: c.gz + c.centre.z - (opts.behind ?? 14), mode: 'cross', speed: opts.speed ?? 7, reason: 'test-pile' });
    }
    return sp ? sp.id : null;
  },
  clearSwarm() { swarm.clear(); beams.length = 0; return true; },
  setMode(id, mode) {
    const sp = findSpider(id);
    if (!sp) return null;
    sp.mode = mode;
    if (sp.state === 'walk' || sp.state === 'hold') sp.state = mode === 'hold' ? 'hold' : 'walk';
    if (sp.state === 'hold') sp.speedNow = 0;
    return spiderInfo(sp);
  },
  beams: () => beams.map(b => ({ volley: b.volley, bore: b.bore, start: v3(b.start), way: v3(b.way), dist: round(b.dist), end: round(b.end), hit: b.hit })),
  bolts: () => beams.map(b => ({ volley: b.volley, bore: b.bore, start: v3(b.start), way: v3(b.way), dist: round(b.dist), end: round(b.end), hit: b.hit })),
  reset(opts = {}) { resetGame(opts); return this.state(); },
  // 25 live spiders, 15 corpses stacked in three mounds, and spiders bursting into gibs every second. The corpses
  // are made by the same topple path a two-leg kill takes, without shots; this scene is for load, not for hits.
  spawnStress({ live = 25, corpses = 15 } = {}) {
    resetGame({ opening: false });
    rules.pounce = false;
    const mounds = [[-9, -34], [1, -48], [10, -40]];
    for (let i = 0; i < corpses; i++) {
      const [x, z] = mounds[i % mounds.length];
      const sp = swarm.spawn({ lane: 'road', x: x + (Math.random() - 0.5) * 5, gz: ctx.scroll + z + (Math.random() - 0.5) * 5, mode: 'hold', reason: 'stress-corpse' });
      if (!sp) break;
      for (const id of ['FL', 'MR']) { sp.legsLost.push(id); sp.bones[swarm.offsets.legs[id].thigh].scale.setScalar(0.001); }
      scene.updateMatrixWorld();
      const c = swarm.topple(sp, 'stress');
      // Settle at once so the next one stacks on it.
      for (let k = 0; k < 120 && !c.stamped; k++) { c.t = 1; swarm.updateCorpses(1 / 30); }
    }
    for (let i = 0; i < live; i++) {
      const lane = i < 12 ? 'road' : ['wagon', 'rubbleR', 'subway', 'viaduct', 'subway', 'viaduct', 'rubbleL'][i % 7];
      swarm.spawn({ lane, gz: ctx.scroll - 60 - (i / live) * 80, reason: 'stress' });
    }
    game.stress = { t: 0, nextBurst: 0, live };
    return { live: swarm.live().length, corpses: swarm.corpses.length };
  },
  stopStress() { game.stress = null; rules.pounce = true; return true; },
  config: { RETREAT_SPEED, RAILGUN, LASER, SHAKE, SPIDER, SPAWN, LANES },
};

resetGame({ opening: true });
status.textContent = '';
status.hidden = true;
document.body.dataset.ready = 'true';
requestAnimationFrame(now => { lastNow = now; requestAnimationFrame(frame); });
