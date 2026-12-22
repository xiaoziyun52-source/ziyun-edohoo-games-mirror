// The spider swarm: pooled rigged spiders that home on the drone across the road, the station wagon, the rubble, the
// subway trestle and the highway viaduct; bone-attached locational hitboxes; leg detachment, toppling into static
// corpses that pile up and are climbed; and pooled instanced gibs. Spiders, corpses and gibs live in ground
// coordinates (x, y, gz), so they retreat with the street; world z = gz - scroll.
import * as THREE from 'three';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
import { SPIDER, SPIDER_SCALE, LANES, RETREAT_SPEED } from './config.js';

const clamp = THREE.MathUtils.clamp;
const rand = (a, b) => a + Math.random() * (b - a);
const san = name => THREE.PropertyBinding.sanitizeNodeName(name);
const wrapAngle = a => Math.atan2(Math.sin(a), Math.cos(a));
const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1);
const ONE = new THREE.Vector3(1, 1, 1);
const CORPSE_CELL = 0.5;
const INV_CORPSE_CELL = 1 / CORPSE_CELL;

export function createSwarm(ctx, spiderGltf, gibsGltf, rigMeta, clipsMeta, street, drone) {
  const { scene, renderer } = ctx;
  const S = SPIDER_SCALE;
  const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  // ---- The template and its looks -------------------------------------------------------------------------------
  const template = spiderGltf.scene;
  let templateMesh = null;
  template.traverse(node => { if (node.isSkinnedMesh) templateMesh = node; });
  const spiderMap = templateMesh.material.map;
  spiderMap.colorSpace = THREE.SRGBColorSpace;
  spiderMap.anisotropy = anisotropy;
  const spiderMaterial = new THREE.MeshLambertMaterial({ map: spiderMap });
  const clips = Object.fromEntries(spiderGltf.animations.map(clip => [clip.name, clip]));
  const clipInfo = Object.fromEntries(clipsMeta.map(clip => [clip.name, clip]));
  const HB = rigMeta.hitboxes;
  const LEG_IDS = HB.legs.map(leg => leg.id);
  const offsets = {
    eye: new THREE.Vector3(...HB.eye.offset), body: new THREE.Vector3(...HB.body.offset), pelvis: new THREE.Vector3(...HB.pelvis.offset),
    legs: Object.fromEntries(HB.legs.map(leg => [leg.id, { thigh: san(leg.thighBone), shin: san(leg.shinBone), start: new THREE.Vector3(...leg.startOffset),
                                                           knee: new THREE.Vector3(...leg.kneeOffset), tip: new THREE.Vector3(...leg.tipOffset), radius: leg.radius }])),
  };

  // The template's own rest hitbox centres, checked against the rig metadata.
  template.updateMatrixWorld(true);
  const templateBones = Object.fromEntries(templateMesh.skeleton.bones.map(bone => [bone.name, bone]));
  const restCheck = ['eye', 'body', 'pelvis'].map(part => {
    const box = HB[part], at = offsets[part].clone().applyMatrix4(templateBones[san(box.bone)].matrixWorld);
    return { part, error: at.distanceTo(new THREE.Vector3(...box.restWorldCenter)) };
  });

  // ---- Pooled spiders -----------------------------------------------------------------------------------------------
  const pool = [];
  let nextId = 0;
  for (let index = 0; index < SPIDER.maxLive; index++) {
    const model = SkeletonUtils.clone(template);
    const root = new THREE.Group();
    root.add(model);
    root.scale.setScalar(S);
    root.visible = false;
    scene.add(root);
    let mesh = null;
    model.traverse(node => {
      if (!node.isSkinnedMesh) return;
      mesh = node;
      node.material = spiderMaterial;
      node.frustumCulled = false;
      node.castShadow = node.receiveShadow = true;
    });
    const bones = Object.fromEntries(mesh.skeleton.bones.map(bone => [bone.name, bone]));
    const mixer = new THREE.AnimationMixer(model);
    const actions = {};
    for (const [name, clip] of Object.entries(clips)) {
      const action = mixer.clipAction(clip);
      if (clipInfo[name]?.kind === 'jump') { action.setLoop(THREE.LoopOnce, 1); action.clampWhenFinished = true; }
      actions[name] = action;
    }
    pool.push({ index, root, model, mesh, bones, mixer, actions, restRoot: bones.root.position.clone(), active: false, id: -1,
                tilt: new THREE.Quaternion(), hitFrame: -1, boxes: null, animAcc: 0 });
  }
  const live = () => pool.filter(sp => sp.active);

  function play(sp, name, { fade = 0.2, time = 0, timeScale = 1 } = {}) {
    const next = sp.actions[name];
    if (sp.clip === name && clipInfo[name].kind !== 'jump') { next.setEffectiveTimeScale(timeScale); return; }
    const prev = sp.clip ? sp.actions[sp.clip] : null;
    next.reset();
    next.time = time;
    next.setEffectiveTimeScale(timeScale);
    next.setEffectiveWeight(1);
    next.play();
    if (prev && prev !== next && fade > 0) { next.fadeIn(fade); prev.fadeOut(fade); }
    else if (prev && prev !== next) prev.stop();
    sp.clip = name;
  }

  // ---- Surfaces with corpse piles ---------------------------------------------------------------------------------
  const corpses = [];
  function pileAt(x, gz, deck, except = null, yHint = null) {
    let top = -Infinity;
    for (const c of corpses) {
      if (!c.stamped || c === except) continue;
      if (deck && c.deck !== deck) continue;
      if (yHint !== null && yHint < c.baseY - 0.5) continue;
      const map = c.heights;
      if (x < map.x0 || x > map.x1 || gz < map.z0 || gz > map.z1) continue;
      const fx = (x - map.x0) * INV_CORPSE_CELL, fz = (gz - map.z0) * INV_CORPSE_CELL;
      if (fx < 0 || fz < 0 || fx > map.nx - 1 || fz > map.nz - 1) continue;
      const ix = Math.min(Math.floor(fx), map.nx - 2), iz = Math.min(Math.floor(fz), map.nz - 2), tx = fx - ix, tz = fz - iz, d = map.data, n = map.nx;
      const h = (d[iz * n + ix] * (1 - tx) + d[iz * n + ix + 1] * tx) * (1 - tz) + (d[(iz + 1) * n + ix] * (1 - tx) + d[(iz + 1) * n + ix + 1] * tx) * tz;
      if (h > top) top = h;
    }
    return top;
  }
  const surfaceY = (deck, x, gz, except = null) => Math.max(street.deckHeight(deck, x, gz), pileAt(x, gz, deck, except));
  const anyPileAt = (x, gz, y) => pileAt(x, gz, null, null, y);

  // ---- Spawning ---------------------------------------------------------------------------------------------------
  function clampWalkable(sp) {
    if (sp.deck === 'subway') {
      sp.x = clamp(sp.x, street.subway.walkableXMin + 0.4, street.subway.walkableXMax - 0.3);
    } else if (sp.deck === 'viaduct') {
      sp.x = clamp(sp.x, street.viaduct.walkableXMin + 0.6, street.viaduct.walkableXMax - 0.5);
    } else {
      sp.x = clamp(sp.x, -34, 34);
      for (let k = 0; k < 24 && street.groundCode(sp.x, sp.gz) === 4; k++) sp.x -= Math.sign(sp.x || 1) * 0.5;
    }
  }
  const isGrounded = sp => sp.active && (sp.state === 'walk' || sp.state === 'hold' || (sp.leap !== null && sp.leap.phase !== 'air'));

  function hasGroundedConflict(deck, x, gz, y) {
    const sep2 = (SPIDER.separation + 0.15) * (SPIDER.separation + 0.15);
    for (let i = 0; i < pool.length; i++) {
      const other = pool[i];
      if (!isGrounded(other) || other.deck !== deck) continue;
      if (Math.abs(other.y - y) >= 3.8) continue;
      const dx = other.x - x, dz = other.gz - gz;
      if (dx * dx + dz * dz < sep2) return true;
    }
    return false;
  }

  function spawn({ lane = 'road', x, gz, mode = 'advance', exit = false, speed, reason = 'debug' }) {
    const sp = pool.find(item => !item.active);
    if (!sp) return null;
    const laneSpec = LANES[lane] ?? LANES.road;
    const deck = laneSpec.deck;
    const explicitX = x !== undefined;
    if (!explicitX) x = rand(...laneSpec.x);
    if (deck === 'ground') for (let i = 0; i < 40 && street.groundCode(x, gz) === 4; i++) x -= Math.sign(x || 1) * 0.5;
    // De-conflict random/wave/stress spawns so spiders never enter the world overlapping.
    if (!explicitX || reason === 'stress' || reason === 'escalation') {
      let candX = x, candGz = gz, candY = surfaceY(deck, candX, candGz);
      for (let attempt = 0; attempt < 24 && hasGroundedConflict(deck, candX, candGz, candY); attempt++) {
        candX = rand(...laneSpec.x);
        if (deck === 'ground') for (let i = 0; i < 40 && street.groundCode(candX, candGz) === 4; i++) candX -= Math.sign(candX || 1) * 0.5;
        if (attempt >= 6) candGz -= 5.1;
        candY = surfaceY(deck, candX, candGz);
      }
      x = candX; gz = candGz;
    }
    Object.assign(sp, {
      id: ++nextId, active: true, state: mode === 'hold' ? 'hold' : 'walk', mode, lane, deck, x, gz, y: street.deckHeight(deck, x, gz), vx: 0, vy: 0, vz: 0,
      heading: 0, baseSpeed: speed ?? rand(...SPIDER.speed), speedFactor: 1, legsLost: [], chassisHits: 0, lastVolley: -1, stagger: 0, stun: 0,
      leap: null, anchor: -1, offsetX: rand(-SPIDER.offsetX, SPIDER.offsetX), exitAt: rand(30, 52), exitNow: exit, exiting: false,
      limpPhase: rand(0, 6), surface: '', reason, bornAt: ctx.clock.time, speedNow: 0, clip: null, hitFrame: -1, animAcc: 0,
      track: { maxY: -Infinity, highThenLow: false, wasHigh: false, minYAfterHigh: Infinity, maxPileRise: 0, surfaces: new Set(), leaps: [] },
    });
    sp.y = surfaceY(deck, x, gz);
    sp.tilt.identity();
    for (let i = 0; i < LEG_IDS.length; i++) sp.bones[offsets.legs[LEG_IDS[i]].thigh].scale.setScalar(1);
    sp.root.visible = true;
    for (const name of Object.keys(sp.actions)) { sp.actions[name].stop(); }
    sp.clip = null;
    play(sp, sp.state === 'hold' ? 'Idle' : 'Walk', { fade: 0, time: rand(0, 1.5) });
    sp.mixer.update(0);
    place(sp);
    sp.root.updateMatrixWorld(true);
    return sp;
  }

  function deactivate(sp) {
    if (sp.anchor >= 0) releaseAnchor(sp);
    sp.active = false;
    sp.root.visible = false;
    sp.mixer.stopAllAction();
    sp.clip = null;
  }

  // ---- Anchors on the drone ---------------------------------------------------------------------------------------
  const anchorOwners = [null, null, null];
  const claims = [null, null, null];
  function freeAnchor() {
    const start = (Math.random() * 3) | 0;
    for (let k = 0; k < 3; k++) {
      const i = (start + k) % 3;
      if (!anchorOwners[i] && !claims[i]) return i;
    }
    return -1;
  }
  function releaseAnchor(sp) {
    if (sp.anchor >= 0) {
      if (anchorOwners[sp.anchor] === sp) anchorOwners[sp.anchor] = null;
      if (claims[sp.anchor] === sp) claims[sp.anchor] = null;
    }
    sp.anchor = -1;
  }
  const latched = () => anchorOwners.filter(Boolean);

  // ---- Leaps ------------------------------------------------------------------------------------------------------
  // A ballistic leap from where the spider stands to `to` (ground coordinates and deck), timed to a jump clip: the
  // crouch plays in place, the flight takes `air` seconds and peaks `clearance` above the higher end.
  function startLeap(sp, to, clipName, air, clearance, kind = 'leap') {
    const info = clipInfo[clipName].jump, flight = info.landTime - info.launchTime;
    const timeScale = flight / air;
    const startAt = info.launchTime * 0.4;
    sp.leap = { kind, to: { ...to }, air, clearance, phase: 'windup', t: 0, windup: (info.launchTime - startAt) / timeScale,
                landing: (clipInfo[clipName].duration - info.landTime) / timeScale * 0.7, from: null, clip: clipName };
    sp.state = kind === 'pounce' ? 'pounce' : 'leap';
    play(sp, clipName, { fade: 0.08, time: startAt, timeScale });
    sp.track.leaps.push({ kind, clip: clipName, fromY: sp.y, toY: to.y, fromDeck: sp.deck, toDeck: to.deck, at: ctx.clock.time });
  }

  function landFromLeap(sp) {
    const to = sp.leap.to;
    sp.x = to.x; sp.gz = to.gz; sp.deck = to.deck;
    sp.y = Math.max(to.y, surfaceY(sp.deck, sp.x, sp.gz));
    sp.vy = 0;
    sp.leap.phase = 'land';
    sp.leap.t = 0;
  }

  const tmpAt = new THREE.Vector3(), tmpAnchorPt = new THREE.Vector3(), tmpAnchorOut = new THREE.Vector3();
  function stepLeap(sp, dt) {
    const leap = sp.leap;
    leap.t += dt;
    if (leap.phase === 'windup') {
      settle(sp, dt);
      if (leap.t >= leap.windup) {
        leap.phase = 'air';
        leap.t = 0;
        leap.from = { x: sp.x, y: sp.y, gz: sp.gz };
        // Lock onto the drone's live anchor at the instant of takeoff so windup scroll never leaves the leap behind.
        if (leap.kind === 'pounce' && sp.anchor >= 0) {
          const { point } = drone.anchorWorld(sp.anchor, tmpAnchorPt, tmpAnchorOut);
          leap.to.x = point.x;
          leap.to.y = point.y;
          leap.to.gz = point.z + ctx.scroll;
        }
        const peak = Math.max(leap.from.y, leap.to.y) + leap.clearance;
        leap.h = Math.max(0.5, peak - (leap.from.y + leap.to.y) / 2);
      }
      return;
    }
    if (leap.phase === 'air') {
      if (leap.kind === 'pounce' && sp.anchor >= 0) {
        const { point } = drone.anchorWorld(sp.anchor, tmpAnchorPt, tmpAnchorOut);
        // Responsive mid-air homing toward the anchor so high-altitude leaps track reliably unless actively dodged.
        const k = 1 - Math.exp(-4.4 * dt);
        leap.to.x += (point.x - leap.to.x) * k;
        leap.to.y += (point.y - leap.to.y) * k;
        leap.to.gz += (point.z + ctx.scroll - leap.to.gz) * k;
      }
      const u = Math.min(1, leap.t / leap.air), from = leap.from, to = leap.to;
      sp.x = from.x + (to.x - from.x) * u;
      sp.gz = from.gz + (to.gz - from.gz) * u;
      sp.y = from.y + (to.y - from.y) * u + 4 * leap.h * u * (1 - u);
      const dx = to.x - from.x, dz = to.gz - from.gz;
      if (dx * dx + dz * dz > 0.01) sp.heading = Math.atan2(dx, dz);
      if (u >= 1) {
        if (leap.kind === 'pounce') {
          if (sp.anchor >= 0 && !drone.downed.active && !anchorOwners[sp.anchor]) {
            const { point } = drone.anchorWorld(sp.anchor, tmpAnchorPt, tmpAnchorOut);
            tmpAt.set(sp.x, sp.y, sp.gz - ctx.scroll);
            if (tmpAt.distanceTo(point) <= SPIDER.latchReach) { latch(sp); return; }
          }
          releaseAnchor(sp);
          sp.leap = null;
          sp.state = 'fall';
          sp.vx = 0; sp.vz = RETREAT_SPEED; sp.vy = -2;
          sp.deck = street.deckUnder(sp.x, sp.y, sp.gz);
          return;
        }
        landFromLeap(sp);
      }
      return;
    }
    // Landing: the clip's recovery plays in place, then the spider walks on.
    settle(sp, dt);
    if (leap.t >= leap.landing) {
      sp.leap = null;
      sp.state = sp.mode === 'hold' ? 'hold' : 'walk';
      play(sp, sp.state === 'hold' ? 'Idle' : 'Walk', { fade: 0.15 });
    }
  }

  // ---- Latching ---------------------------------------------------------------------------------------------------
  function latch(sp) {
    anchorOwners[sp.anchor] = sp;
    claims[sp.anchor] = null;
    sp.leap = null;
    sp.state = 'latched';
    sp.latchedAt = ctx.clock.time;
    play(sp, 'Walk', { fade: 0.1, timeScale: 0.9 });
    ctx.onLatch?.(sp);
  }
  const basis = new THREE.Matrix4(), side = new THREE.Vector3(), fwd = new THREE.Vector3(), toCamera = new THREE.Vector3(0, 0.2, 1);
  function placeLatched(sp) {
    const { point, out } = drone.anchorWorld(sp.anchor);
    fwd.copy(toCamera).addScaledVector(out, -toCamera.dot(out));
    if (fwd.lengthSq() < 1e-4) fwd.set(0, -1, 0).addScaledVector(out, out.y);
    fwd.normalize();
    side.crossVectors(out, fwd).normalize();
    basis.makeBasis(side, out, fwd);
    sp.root.quaternion.setFromRotationMatrix(basis);
    sp.root.position.copy(point);
    sp.x = point.x; sp.y = point.y; sp.gz = point.z + ctx.scroll;
  }
  // Thrown off: the spider flies out from its anchor with the drone's swing and falls to whatever is below.
  function throwOff(sp) {
    const { out } = drone.anchorWorld(sp.anchor);
    const v = drone.flight.velocity;
    releaseAnchor(sp);
    sp.state = 'fall';
    sp.vx = out.x * 11 + v.x * 0.8;
    sp.vy = Math.max(3, out.y * 8 + 5);
    sp.vz = out.z * 8 + RETREAT_SPEED + v.z;
    sp.heading = Math.atan2(sp.vx, sp.vz);
    sp.thrownAt = ctx.clock.time;
    play(sp, 'JumpSmall', { fade: 0.1, time: 0.5, timeScale: 0.6 });
  }

  // ---- Ground movement --------------------------------------------------------------------------------------------
  // Climb toward the surface under the spider, or fall to it under gravity.
  function settle(sp, dt, except = null) {
    const target = surfaceY(sp.deck, sp.x, sp.gz, except);
    if (target > sp.y) { sp.y = Math.min(target, sp.y + SPIDER.climbRate * dt); sp.vy = 0; }
    else if (target < sp.y - 0.02) {
      sp.vy -= SPIDER.gravity * dt;
      sp.y += sp.vy * dt;
      if (sp.y <= target) { sp.y = target; sp.vy = 0; }
    } else { sp.y = target; sp.vy = 0; }
  }

  function laneX(sp) {
    if (sp.deck === 'subway') return clamp(sp.x, street.subway.walkableXMin + 0.6, street.subway.walkableXMax - 0.5);
    if (sp.deck === 'viaduct') return clamp(sp.x, street.viaduct.walkableXMin + 0.8, street.viaduct.walkableXMax - 0.8);
    return sp.x;
  }

  function think(sp, dt, target) {
    if (sp.stun > 0) { sp.stun -= dt; settle(sp, dt); sp.speedNow = 0; return; }
    if (sp.mode === 'hold') { settle(sp, dt); sp.speedNow = 0; return; }
    const dz = target.gz - sp.gz, horiz = Math.hypot(target.x - sp.x, dz);
    let wantX = sp.x, wantGz = sp.gz + 20, speed = sp.baseSpeed * sp.speedFactor;
    if (sp.stagger > 0) { sp.stagger -= dt; speed = -2.5; }
    const onDeck = sp.deck !== 'ground';
    if (sp.mode === 'cross') {
      wantX = sp.x;
      if (onDeck && sp.exitNow) sp.exiting = true;
    } else if (onDeck) {
      wantX = laneX(sp);
      if (sp.exitNow || (dz < sp.exitAt && dz > -6)) sp.exiting = true;
    } else {
      const far = sp.lane !== 'road' && dz > 42;
      wantX = far ? sp.x : clamp(target.x + sp.offsetX * clamp(horiz / 30, 0, 1), -34, 34);
      wantGz = target.gz;
    }
    if (sp.exiting && onDeck) {
      const edge = sp.deck === 'subway' ? street.subway.xJumpOff - 0.5 : street.viaduct.xJumpOff + 0.9;
      wantX = edge;
      if (Math.abs(sp.x - edge) < 0.9) {
        // Leap off the deck's edge down onto the road toward the drone.
        const landX = sp.deck === 'subway' ? clamp(target.x + rand(-3, 3), -15, -7) : clamp(target.x + rand(-3, 3), 7, 15);
        const landGz = sp.gz + clamp(dz * 0.3, 6, 14);
        startLeap(sp, { x: landX, gz: landGz, deck: 'ground', y: surfaceY('ground', landX, landGz) }, 'JumpBig', 1.05, 2.2);
        sp.exiting = false; sp.exitNow = false; sp.exitAt = -Infinity;
        return;
      }
    }
    // Pounce onto the drone at any height (minY..maxY+) when close enough, including elevated decks leaping down.
    // (When rules.pounce is disabled, target.y is 999, which sits well above SPIDER.leapReach.)
    if (sp.mode === 'advance' && !drone.downed.active) {
      const rise = target.y - sp.y;
      if (rise >= SPIDER.leapMinRise && rise <= SPIDER.leapReach) {
        const effectivePounceRange = SPIDER.pounceRange + Math.max(0, rise) * SPIDER.pounceRangePerRise;
        if (horiz < effectivePounceRange) {
          const anchor = freeAnchor();
          if (anchor >= 0) {
            sp.anchor = anchor;
            claims[anchor] = sp;
            const { point } = drone.anchorWorld(anchor, tmpAnchorPt, tmpAnchorOut);
            const clipName = rise > 10 ? 'JumpBig' : 'JumpMedium';
            const air = clamp(0.58 + Math.max(0, rise) * 0.02 + Math.max(0, -rise) * 0.01, 0.58, 1.15);
            const clearance = clamp(1.6 + Math.max(0, rise) * 0.07, 1.6, 3.6);
            startLeap(sp, { x: point.x, y: point.y, gz: point.z + ctx.scroll, deck: 'ground' }, clipName, air, clearance, 'pounce');
            return;
          }
          if (horiz < 6) speed = Math.min(speed, 2);
        }
      }
    }
    // Steer toward the goal and move, keeping off blocked walls, inside a deck's rails, and steering smoothly around neighbors.
    let dx = wantX - sp.x, dzz = wantGz - sp.gz;
    if (onDeck) { dzz = Math.sign(dz || 1) * 10; if (sp.mode === 'cross') dzz = 10; }
    if (sp.mode === 'cross') dx = 0;
    else {
      const avoidR = SPIDER.separation * 1.65, avoidR2 = avoidR * avoidR;
      let axAvoid = 0, azAvoid = 0;
      for (let i = 0; i < pool.length; i++) {
        const o = pool[i];
        if (o === sp || !isGrounded(o) || o.deck !== sp.deck) continue;
        if (Math.abs(o.y - sp.y) >= 3.8) continue;
        const ox = sp.x - o.x, oz = sp.gz - o.gz, od2 = ox * ox + oz * oz;
        if (od2 >= avoidR2 || od2 < 1e-6) continue;
        const od = Math.sqrt(od2), w = (avoidR - od) / avoidR;
        axAvoid += (ox / od) * w * 9;
        azAvoid += (oz / od) * w * 4;
      }
      dx += axAvoid;
      dzz += azAvoid;
    }
    const want = Math.atan2(dx * (onDeck ? 2.5 : 1), dzz);
    const turn = wrapAngle(want - sp.heading);
    sp.heading = wrapAngle(sp.heading + clamp(turn, -SPIDER.steer * dt, SPIDER.steer * dt));
    if (horiz < 3.5 && sp.mode === 'advance') speed = Math.min(speed, 1.5);
    let nx = sp.x + Math.sin(sp.heading) * speed * dt, ngz = sp.gz + Math.cos(sp.heading) * speed * dt;
    if (sp.deck === 'ground' && street.groundCode(nx, ngz) === 4) {
      if (street.groundCode(sp.x, ngz) !== 4) nx = sp.x;
      else { nx = sp.x - Math.sign(sp.x) * Math.abs(speed) * dt; ngz = sp.gz; }
    }
    if (onDeck && !sp.exiting) nx = clamp(nx, sp.deck === 'subway' ? street.subway.walkableXMin + 0.4 : street.viaduct.walkableXMin + 0.6,
                                          sp.deck === 'subway' ? street.subway.walkableXMax - 0.3 : street.viaduct.walkableXMax - 0.5);
    // A step too tall to climb (a car's flank, the subway car's end, a high corpse mound) is leapt up onto, and a
    // deck's sudden drop is leapt down from.
    const ahead = 2.6, ax = sp.x + Math.sin(sp.heading) * ahead, agz = sp.gz + Math.cos(sp.heading) * ahead;
    const aheadY = surfaceY(sp.deck, ax, agz), rise = aheadY - sp.y;
    if (speed > 0.5 && rise > SPIDER.stepUp) {
      let reachTo = ahead + 1.2;
      for (; reachTo < 9; reachTo += 0.5) {
        const y = surfaceY(sp.deck, sp.x + Math.sin(sp.heading) * reachTo, sp.gz + Math.cos(sp.heading) * reachTo);
        if (y >= aheadY - 0.4) break;
      }
      reachTo = Math.min(reachTo + 2.2, 10);
      const lx = sp.x + Math.sin(sp.heading) * reachTo, lgz = sp.gz + Math.cos(sp.heading) * reachTo;
      startLeap(sp, { x: lx, gz: lgz, deck: sp.deck, y: surfaceY(sp.deck, lx, lgz) }, rise > 6 ? 'JumpBig' : 'JumpMedium', rise > 6 ? 0.85 : 0.6, 1.4);
      return;
    }
    if (onDeck && speed > 0.5 && rise < -3) {
      const lx = sp.x + Math.sin(sp.heading) * 6, lgz = sp.gz + Math.cos(sp.heading) * 6;
      startLeap(sp, { x: lx, gz: lgz, deck: sp.deck, y: surfaceY(sp.deck, lx, lgz) }, 'JumpMedium', 0.7, 1.2);
      return;
    }
    sp.speedNow = Math.hypot(nx - sp.x, ngz - sp.gz) / Math.max(dt, 1e-6);
    sp.x = nx; sp.gz = ngz;
    settle(sp, dt);
  }

  function fall(sp, dt) {
    sp.vy -= SPIDER.gravity * dt;
    sp.x += sp.vx * dt; sp.gz += sp.vz * dt; sp.y += sp.vy * dt;
    sp.vx *= Math.exp(-0.4 * dt); sp.vz += (0 - sp.vz) * (1 - Math.exp(-0.3 * dt));
    sp.x = clamp(sp.x, -40, 44);
    sp.deck = street.deckUnder(sp.x, sp.y, sp.gz);
    const floorY = surfaceY(sp.deck, sp.x, sp.gz);
    if (sp.y <= floorY && sp.vy <= 0) {
      sp.y = floorY; sp.vy = 0;
      sp.state = sp.mode === 'hold' ? 'hold' : 'walk';
      sp.stun = 0.5;
      play(sp, sp.state === 'hold' ? 'Idle' : 'Walk', { fade: 0.15 });
    }
  }

  // ---- Placing each spider in the world ---------------------------------------------------------------------------
  const yawQ = new THREE.Quaternion(), wantTilt = new THREE.Quaternion(), normal = new THREE.Vector3(), wobble = new THREE.Quaternion();
  function place(sp, dt = 0) {
    if (sp.state === 'latched') {
      sp.mesh.castShadow = true;
      placeLatched(sp);
      return;
    }
    const worldZ = sp.gz - ctx.scroll;
    // Skip shadow casting for fog-shrouded spiders whose shadows vanish in the mist.
    sp.mesh.castShadow = worldZ > -75;
    sp.root.position.set(sp.x, sp.y, worldZ);
    yawQ.setFromAxisAngle(Y, sp.heading);
    // Pitch and roll follow the surface underfoot, corpse mounds included, while the spider walks on it.
    if (sp.state === 'walk' || sp.state === 'hold') {
      const e = 1.1, d = sp.deck;
      normal.set(surfaceY(d, sp.x - e, sp.gz) - surfaceY(d, sp.x + e, sp.gz), 2 * e,
                 surfaceY(d, sp.x, sp.gz - e) - surfaceY(d, sp.x, sp.gz + e)).normalize();
      if (normal.y < Math.cos(0.6)) normal.lerp(Y, 0.5).normalize();
      wantTilt.setFromUnitVectors(Y, normal);
    } else wantTilt.identity();
    sp.tilt.slerp(wantTilt, dt > 0 ? 1 - Math.exp(-8 * dt) : 1);
    sp.root.quaternion.copy(sp.tilt).multiply(yawQ);
    if (sp.legsLost.length) sp.root.quaternion.multiply(wobble.setFromAxisAngle(Z, 0.13 * Math.sin(sp.limpPhase)));
    if (sp.stagger > 0) sp.root.quaternion.multiply(wobble.setFromAxisAngle(X, -0.18 * Math.sin(sp.stagger * 10)));
  }

  function animate(sp, dt) {
    if (sp.state === 'walk') {
      const stride = clipInfo.Walk.strideSpeed * S;
      let ts = clamp(Math.abs(sp.speedNow) / stride, 0.7, 5.5);
      if (sp.speedNow < 0.3) ts = 0.7;
      if (sp.legsLost.length) ts *= 0.75 + 0.5 * Math.abs(Math.sin(sp.limpPhase));
      play(sp, sp.speedNow < 0.3 && sp.stun <= 0 ? 'LookAround' : 'Walk', { timeScale: ts });
    }
    const worldZ = sp.gz - ctx.scroll;
    let updated = true;
    if (worldZ < -85) {
      // Half-rate staggered bone animation for spiders deep in the mist.
      sp.animAcc += dt;
      if (((ctx.frame + sp.index) & 1) === 0) {
        sp.mixer.update(sp.animAcc);
        sp.animAcc = 0;
      } else {
        updated = false;
      }
    } else {
      sp.mixer.update(dt + sp.animAcc);
      sp.animAcc = 0;
    }
    if (updated) {
      // The jump clips carry the leap in the root bone; the game flies the arc itself, so the root stays home.
      if (sp.leap || sp.state === 'fall') sp.bones.root.position.copy(sp.restRoot);
      for (let i = 0; i < sp.legsLost.length; i++) sp.bones[offsets.legs[sp.legsLost[i]].thigh].scale.setScalar(0.001);
    }
  }

  function record(sp) {
    const t = sp.track;
    t.maxY = Math.max(t.maxY, sp.y);
    if (sp.y > 20) t.wasHigh = true;
    if (t.wasHigh) t.minYAfterHigh = Math.min(t.minYAfterHigh, sp.y);
    if (t.wasHigh && sp.y <= 1.0 && sp.deck === 'ground') t.highThenLow = true;
    const streetY = street.deckHeight(sp.deck, sp.x, sp.gz), pile = pileAt(sp.x, sp.gz, sp.deck);
    sp.surface = sp.state === 'latched' ? 'drone' : sp.leap || sp.state === 'fall' ? 'air'
      : pile > streetY + 0.3 && sp.y > streetY + 0.3 ? 'corpsePile' : street.surfaceName(sp.deck, sp.x, sp.gz);
    if (sp.surface === 'corpsePile') t.maxPileRise = Math.max(t.maxPileRise, sp.y - streetY);
    t.surfaces.add(sp.surface);
  }

  const walkers = [];
  function resolveOverlaps() {
    const n = walkers.length;
    if (n < 2) return;
    const sep = SPIDER.separation, sep2 = sep * sep;
    for (let i = 0; i < n; i++) walkers[i]._moved = false;
    for (let pass = 0; pass < 6; pass++) {
      let any = false;
      for (let i = 0; i < n; i++) {
        const a = walkers[i];
        for (let j = i + 1; j < n; j++) {
          const b = walkers[j];
          if (a.deck !== b.deck) continue;
          if (Math.abs(a.y - b.y) >= 3.8) continue;
          let dx = b.x - a.x, dz = b.gz - a.gz, d2 = dx * dx + dz * dz;
          if (d2 >= sep2) continue;
          let d;
          if (d2 < 1e-6) {
            const ang = ((a.id * 1.618 + b.id * 2.399) % 6.2831853);
            dx = Math.cos(ang); dz = Math.sin(ang); d = 0;
          } else {
            d = Math.sqrt(d2); dx /= d; dz /= d;
          }
          // On narrow rail decks, bias lateral pinches into single-file Z separation.
          if (a.deck === 'subway' && Math.abs(dx) > 0.72) {
            const signZ = dz !== 0 ? Math.sign(dz) : (a.id < b.id ? 1 : -1);
            dz = dz * 0.55 + signZ * 0.75;
            const len = Math.hypot(dx, dz);
            dx /= len; dz /= len;
          }
          const aFixed = a.mode === 'cross' || a.state === 'hold' || (a.leap !== null && a.leap.phase === 'windup');
          const bFixed = b.mode === 'cross' || b.state === 'hold' || (b.leap !== null && b.leap.phase === 'windup');
          let wa = 0.5, wb = 0.5;
          if (aFixed && !bFixed) { wa = 0; wb = 1; }
          else if (!aFixed && bFixed) { wa = 1; wb = 0; }
          else if (a.mode === 'cross' && b.mode === 'cross') continue;
          const overlap = (sep - d) + 0.01;
          if (wa > 0) {
            a.x -= dx * overlap * wa;
            a.gz -= dz * overlap * wa;
            clampWalkable(a);
            a._moved = true;
          }
          if (wb > 0) {
            b.x += dx * overlap * wb;
            b.gz += dz * overlap * wb;
            clampWalkable(b);
            b._moved = true;
          }
          any = true;
        }
      }
      if (!any) break;
    }
    for (let i = 0; i < n; i++) {
      const sp = walkers[i];
      if (!sp._moved) continue;
      const sy = surfaceY(sp.deck, sp.x, sp.gz);
      if (Math.abs(sy - sp.y) <= SPIDER.stepUp) sp.y = sy;
      else if (sy > sp.y) sp.y = sy;
    }
  }

  function overlapStats() {
    const sep = SPIDER.separation, tol = sep - 0.15;
    let groundedCount = 0, pairCount = 0, overlappingPairs = 0, minDist = Infinity;
    walkers.length = 0;
    for (let i = 0; i < pool.length; i++) if (isGrounded(pool[i])) walkers.push(pool[i]);
    groundedCount = walkers.length;
    for (let i = 0; i < groundedCount; i++) {
      const a = walkers[i];
      for (let j = i + 1; j < groundedCount; j++) {
        const b = walkers[j];
        if (a.deck !== b.deck || Math.abs(a.y - b.y) >= 3.8) continue;
        pairCount++;
        const d = Math.hypot(b.x - a.x, b.gz - a.gz);
        if (d < minDist) minDist = d;
        if (d < tol) overlappingPairs++;
      }
    }
    return { groundedCount, pairCount, minDist: minDist === Infinity ? null : +minDist.toFixed(3), overlappingPairs, threshold: +tol.toFixed(3) };
  }

  function update(dt, target) {
    walkers.length = 0;
    for (let i = 0; i < pool.length; i++) {
      const sp = pool[i];
      if (!sp.active) continue;
      if (sp.legsLost.length) sp.limpPhase += dt * 7;
      if (sp.state === 'walk' || sp.state === 'hold') think(sp, dt, target);
      else if (sp.state === 'leap' || sp.state === 'pounce') stepLeap(sp, dt);
      else if (sp.state === 'fall') fall(sp, dt);
      if (isGrounded(sp)) walkers.push(sp);
    }
    // Hard multi-pass non-overlap solver across all grounded spiders on the same deck.
    resolveOverlaps();
    for (let i = 0; i < pool.length; i++) {
      const sp = pool[i];
      if (!sp.active) continue;
      place(sp, dt);
      animate(sp, dt);
      record(sp);
    }
  }

  // ---- Hitboxes ---------------------------------------------------------------------------------------------------
  // World-space hitboxes from the live, animated bones, recomputed once a frame for spiders a ray comes near.
  function boxesOf(sp) {
    if (sp.hitFrame === ctx.frame && sp.boxes) return sp.boxes;
    let boxes = sp.boxes;
    if (!boxes) {
      boxes = {
        eye: { c: new THREE.Vector3(), r: HB.eye.radius * S },
        body: { c: new THREE.Vector3(), r: HB.body.radius * S },
        pelvis: { c: new THREE.Vector3(), r: HB.pelvis.radius * S },
        legs: [],
        legPool: LEG_IDS.map(id => ({ id, start: new THREE.Vector3(), knee: new THREE.Vector3(), tip: new THREE.Vector3(), r: offsets.legs[id].radius * S })),
      };
      sp.boxes = boxes;
    }
    const b = sp.bones;
    boxes.eye.c.copy(offsets.eye).applyMatrix4(b.pupil.matrixWorld);
    boxes.body.c.copy(offsets.body).applyMatrix4(b.body.matrixWorld);
    boxes.pelvis.c.copy(offsets.pelvis).applyMatrix4(b.pelvis.matrixWorld);
    boxes.legs.length = 0;
    for (let i = 0; i < LEG_IDS.length; i++) {
      const id = LEG_IDS[i];
      if (sp.legsLost.includes(id)) continue;
      const leg = offsets.legs[id], thigh = b[leg.thigh].matrixWorld, shin = b[leg.shin].matrixWorld;
      const slot = boxes.legPool[i];
      slot.start.copy(leg.start).applyMatrix4(thigh);
      slot.knee.copy(leg.knee).applyMatrix4(thigh);
      slot.tip.copy(leg.tip).applyMatrix4(shin);
      boxes.legs.push(slot);
    }
    sp.hitFrame = ctx.frame;
    return boxes;
  }

  const oc = new THREE.Vector3(), ba = new THREE.Vector3(), oa = new THREE.Vector3();
  function raySphere(ro, rd, c, r) {
    oc.subVectors(ro, c);
    const b = oc.dot(rd), cc = oc.dot(oc) - r * r, h = b * b - cc;
    if (h < 0) return -1;
    const s = Math.sqrt(h), t = -b - s;
    if (t >= 0) return t;
    return -b + s > 0 ? 0 : -1;
  }
  function rayCapsule(ro, rd, pa, pb, r) {
    ba.subVectors(pb, pa); oa.subVectors(ro, pa);
    const baba = ba.dot(ba), bard = ba.dot(rd), baoa = ba.dot(oa), rdoa = rd.dot(oa), oaoa = oa.dot(oa);
    const a = baba - bard * bard, b = baba * rdoa - baoa * bard, c = baba * oaoa - baoa * baoa - r * r * baba;
    const h = b * b - a * c;
    if (h >= 0 && a > 1e-9) {
      const t = (-b - Math.sqrt(h)) / a, y = baoa + t * bard;
      if (y > 0 && y < baba && t >= 0) return t;
    }
    let best = raySphere(ro, rd, pa, r);
    const tb = raySphere(ro, rd, pb, r);
    if (tb >= 0 && (best < 0 || tb < best)) best = tb;
    if (best < 0 && h >= 0 && a > 1e-9) {
      // Starting inside the capsule's body.
      const t = (-b + Math.sqrt(h)) / a, y = baoa + t * bard;
      if (t > 0 && y > 0 && y < baba) best = 0;
    }
    return best;
  }

  const centreAt = new THREE.Vector3(), closest = new THREE.Vector3(), tmpUp = new THREE.Vector3();
  const rayHits = [];
  // The first spider part along a ray within [from, to]. With `precision`, an eye or leg hit wins over a chassis
  // sphere it sits just behind (the eye is half sunk into the body sphere), as a railgun slug punches through plating.
  function raycast(ro, rd, from, to, { precision = true, skip = null } = {}) {
    let best = null;
    for (let i = 0; i < pool.length; i++) {
      const sp = pool[i];
      if (!sp.active || sp === skip) continue;
      sp.root.getWorldPosition(centreAt);
      tmpUp.copy(Y).applyQuaternion(sp.root.quaternion);
      centreAt.addScaledVector(tmpUp, 2.6 * S);
      const along = oc.subVectors(centreAt, ro).dot(rd);
      closest.copy(ro).addScaledVector(rd, clamp(along, from, to));
      if (closest.distanceTo(centreAt) > 5.2 * S) continue;
      const boxes = boxesOf(sp);
      rayHits.length = 0;
      const consider = (part, t, legId = null) => { if (t >= 0 && t >= from - 1e-6 && t <= to) rayHits.push({ part, t, legId }); };
      consider('eye', raySphere(ro, rd, boxes.eye.c, boxes.eye.r));
      consider('body', raySphere(ro, rd, boxes.body.c, boxes.body.r));
      consider('pelvis', raySphere(ro, rd, boxes.pelvis.c, boxes.pelvis.r));
      for (let j = 0; j < boxes.legs.length; j++) {
        const leg = boxes.legs[j];
        const t1 = rayCapsule(ro, rd, leg.start, leg.knee, leg.r);
        const t2 = rayCapsule(ro, rd, leg.knee, leg.tip, leg.r);
        const t = t1 < 0 ? t2 : t2 < 0 ? t1 : (t1 < t2 ? t1 : t2);
        if (t >= 0) consider('leg', t, leg.id);
      }
      if (!rayHits.length) continue;
      rayHits.sort((a, b) => a.t - b.t);
      let pick = rayHits[0];
      if (precision) {
        let chassis = null, exact = null;
        for (let j = 0; j < rayHits.length; j++) {
          const hit = rayHits[j];
          if (!chassis && (hit.part === 'body' || hit.part === 'pelvis')) chassis = hit;
          if (!exact && (hit.part === 'eye' || hit.part === 'leg')) exact = hit;
        }
        if (exact && (!chassis || exact.t <= chassis.t + SPIDER.precisionSlop * S * 1.25)) pick = exact;
        else if (chassis) pick = chassis;
      }
      if (!best || pick.t < best.t) best = { spider: sp, ...pick, point: ro.clone().addScaledVector(rd, pick.t) };
    }
    return best;
  }

  // ---- Instanced Gibs & Corpses -----------------------------------------------------------------------------------
  // All flying gibs (up to 120) and disabled corpses (up to 28, minus detached legs) share the 10 InstancedMesh pools
  // built from spider-gibs.glb with 1 packed ink material and castShadow = false: at most 10 draw calls per pass total.
  let gibMap = null;
  const gibTypes = {};
  gibsGltf.scene.traverse(node => {
    if (!node.isMesh) return;
    gibMap ??= node.material.map;
    gibTypes[node.name] = { geometry: node.geometry, mesh: null };
  });
  gibMap.colorSpace = THREE.SRGBColorSpace;
  gibMap.anisotropy = anisotropy;
  const gibMaterial = new THREE.MeshLambertMaterial({ map: gibMap });
  const gibSpecs = Object.fromEntries(rigMeta.gibs.map(spec => [spec.nodeName, spec]));
  const gibTypeNames = Object.keys(gibTypes);
  const gibTypeList = [];
  for (const name of gibTypeNames) {
    const type = gibTypes[name], spec = gibSpecs[name];
    const gibCapacity = name.startsWith('gib_leg') ? 24 : 16;
    const meshCapacity = gibCapacity + SPIDER.maxCorpses;
    type.name = name;
    type.mesh = new THREE.InstancedMesh(type.geometry, gibMaterial, meshCapacity);
    type.mesh.name = name;
    type.mesh.count = 0;
    type.mesh.visible = false;
    type.mesh.frustumCulled = false;
    type.mesh.castShadow = false;
    type.mesh.receiveShadow = true;
    type.capacity = gibCapacity;
    type.meshCapacity = meshCapacity;
    type.used = 0;
    type.rest = Math.min(...spec.aabbHalfExtents) * S;
    type.anchorBoneSan = san(spec.anchorBone);
    type.localOffsetVec = new THREE.Vector3(...spec.localOffsetFromBone);
    type.restBoneQuatInv = new THREE.Quaternion(...spec.restBoneWorldQuat).invert();
    type.legId = name.startsWith('gib_leg_') ? name.slice(8) : null;
    scene.add(type.mesh);
    gibTypeList.push(type);
  }
  const gibs = [];
  let gibSerial = 0;
  const gibPos = new THREE.Vector3(), gibQuat = new THREE.Quaternion(), gibScale = new THREE.Vector3();
  const gibWorldAt = new THREE.Vector3(), corpsePos = new THREE.Vector3();
  function spawnGib(sp, name, velocity) {
    const type = gibTypes[name], bone = sp.bones[type.anchorBoneSan];
    bone.matrixWorld.decompose(gibPos, gibQuat, gibScale);
    gibWorldAt.copy(type.localOffsetVec).applyMatrix4(bone.matrixWorld);
    const q = gibQuat.clone().multiply(type.restBoneQuatInv);
    let countOfType = 0, oldestOfType = null, oldestAny = null;
    for (let i = 0; i < gibs.length; i++) {
      const g = gibs[i];
      if (!oldestAny || g.serial < oldestAny.serial) oldestAny = g;
      if (g.name === name) {
        countOfType += 1;
        if (!oldestOfType || g.serial < oldestOfType.serial) oldestOfType = g;
      }
    }
    if (countOfType >= type.capacity || gibs.length >= SPIDER.maxGibs) {
      const oldest = countOfType >= type.capacity ? oldestOfType : oldestAny;
      if (oldest) gibs.splice(gibs.indexOf(oldest), 1);
    }
    const spin = new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).normalize().multiplyScalar(rand(4, 11));
    const gib = { serial: ++gibSerial, name, x: gibWorldAt.x, y: gibWorldAt.y, gz: gibWorldAt.z + ctx.scroll, v: velocity.clone(), q, spin, age: 0, settled: false,
                  spiderId: sp.id, launch: velocity.clone(), bounces: 0 };
    gibs.push(gib);
    return gib;
  }
  const spinQ = new THREE.Quaternion(), gibMatrix = new THREE.Matrix4(), gibAt = new THREE.Vector3(), gibS = new THREE.Vector3();
  function updateGibs(dt) {
    for (let i = gibs.length - 1; i >= 0; i--) {
      const g = gibs[i], type = gibTypes[g.name];
      g.age += dt;
      if (!g.settled) {
        g.v.y -= SPIDER.gravity * dt;
        g.x += g.v.x * dt; g.y += g.v.y * dt; g.gz += g.v.z * dt;
        const angle = g.spin.length() * dt;
        if (angle > 1e-6) g.q.premultiply(spinQ.setFromAxisAngle(gibAt.copy(g.spin).normalize(), angle));
        const deck = street.deckUnder(g.x, g.y + 0.6, g.gz);
        const floorY = Math.max(street.deckHeight(deck, g.x, g.gz), pileAt(g.x, g.gz, deck)) + type.rest;
        if (g.y < floorY) {
          g.y = floorY;
          if (g.v.y < -3) { g.v.y = -g.v.y * 0.32; g.v.x *= 0.62; g.v.z *= 0.62; g.spin.multiplyScalar(0.6); g.bounces += 1; }
          else { g.v.set(0, 0, 0); g.spin.multiplyScalar(0.2); g.settled = true; }
        }
      }
      if (g.age > 9) g.y -= dt * 1.2;
      if (g.age > 10.5 || g.gz - ctx.scroll < -190) gibs.splice(i, 1);
    }
    for (let i = 0; i < gibTypeList.length; i++) gibTypeList[i].used = 0;
    gibS.setScalar(S);
    for (let i = 0; i < gibs.length; i++) {
      const g = gibs[i], type = gibTypes[g.name];
      if (type.used >= type.meshCapacity) continue;
      gibMatrix.compose(gibAt.set(g.x, g.y, g.gz - ctx.scroll), g.q, gibS);
      type.mesh.setMatrixAt(type.used++, gibMatrix);
    }
    for (let i = 0; i < corpses.length; i++) {
      const c = corpses[i], wz = c.gz - ctx.scroll;
      if (wz < -175) continue;
      corpsePos.set(c.x, c.y, wz);
      const q = c.quat;
      for (let p = 0; p < c.partCount; p++) {
        const part = c.parts[p], type = part.type;
        if (type.used >= type.meshCapacity) continue;
        gibAt.copy(part.localPos).applyQuaternion(q).add(corpsePos);
        gibQuat.copy(q).multiply(part.localQ);
        gibMatrix.compose(gibAt, gibQuat, gibS);
        type.mesh.setMatrixAt(type.used++, gibMatrix);
      }
    }
    for (let i = 0; i < gibTypeList.length; i++) {
      const type = gibTypeList[i], count = type.used;
      type.mesh.count = count;
      type.mesh.visible = count > 0;
      if (count > 0) type.mesh.instanceMatrix.needsUpdate = true;
    }
  }

  // ---- Corpses ----------------------------------------------------------------------------------------------------
  // Disabled spiders become static non-skinned instanced assemblies (zero skinning, zero mixer, zero per-death vertex
  // baking) sharing the 10 gib InstancedMesh pools. Pre-baked rest sample points compute topple settle & pile heights.
  const baseGeometry = templateMesh.geometry;
  const vertexCount = baseGeometry.attributes.position.count;
  const solidBones = new Set(templateMesh.skeleton.bones.map((bone, i) => (/^(root|pelvis|body|pupil|eye)/i.test(bone.name) ? i : -1)).filter(i => i >= 0));
  const legBoneToIdx = new Int8Array(templateMesh.skeleton.bones.length).fill(-1);
  templateMesh.skeleton.bones.forEach((bone, i) => {
    for (let li = 0; li < LEG_IDS.length; li++) {
      const leg = offsets.legs[LEG_IDS[li]];
      if (bone.name === leg.thigh || bone.name === leg.shin) legBoneToIdx[i] = li;
    }
  });
  let sampleCoords, sampleLeg, solidCoords;
  {
    template.updateMatrixWorld(true);
    templateMesh.skeleton.update();
    const bm = templateMesh.skeleton.boneMatrices, bind = templateMesh.bindMatrix;
    const nb = templateMesh.skeleton.bones.length;
    const restBoneMats = [];
    for (let i = 0; i < nb; i++) restBoneMats[i] = new THREE.Matrix4().fromArray(bm, i * 16).multiply(bind);
    const src = baseGeometry.attributes, pos = src.position.array, si = src.skinIndex.array, sw = src.skinWeight.array;
    const sCoords = [], sLegs = [], cCoords = [];
    for (let v = 0; v < vertexCount; v++) {
      const wantSample = v % 3 === 0, wantSolidCheck = v % 2 === 0;
      if (!wantSample && !wantSolidCheck) continue;
      let best = 0;
      for (let k = 1; k < 4; k++) if (sw[v * 4 + k] > sw[v * 4 + best]) best = k;
      const bestBone = si[v * 4 + best];
      const isSolid = solidBones.has(bestBone);
      if (!wantSample && !isSolid) continue;
      const x = pos[v * 3], y = pos[v * 3 + 1], z = pos[v * 3 + 2];
      let px = 0, py = 0, pz = 0;
      for (let k = 0; k < 4; k++) {
        const w = sw[v * 4 + k];
        if (w === 0) continue;
        const e = restBoneMats[si[v * 4 + k]].elements;
        px += w * (e[0] * x + e[4] * y + e[8] * z + e[12]);
        py += w * (e[1] * x + e[5] * y + e[9] * z + e[13]);
        pz += w * (e[2] * x + e[6] * y + e[10] * z + e[14]);
      }
      px *= S; py *= S; pz *= S;
      if (wantSample) { sCoords.push(px, py, pz); sLegs.push(legBoneToIdx[bestBone]); }
      if (wantSolidCheck && isSolid) cCoords.push(px, py, pz);
    }
    sampleCoords = new Float32Array(sCoords);
    sampleLeg = new Int8Array(sLegs);
    solidCoords = new Float32Array(cCoords);
  }
  const corpseMeshRef = gibTypes.gib_body.mesh;
  const corpsePool = [];
  for (let i = 0; i < SPIDER.maxCorpses; i++) {
    corpsePool.push({
      mesh: corpseMeshRef, active: false,
      startQ: new THREE.Quaternion(), finalQ: new THREE.Quaternion(), quat: new THREE.Quaternion(),
      centre: { x: 0, z: 0 },
      parts: gibTypeList.map(() => ({ type: null, localPos: new THREE.Vector3(), localQ: new THREE.Quaternion() })),
      partCount: 0,
    });
  }
  let corpseSerial = 0;
  const frameInv = new THREE.Matrix4(), frame = new THREE.Matrix4();
  const tv = new THREE.Vector3(), tmpWorldAt = new THREE.Vector3();
  const tmpHeadingQ = new THREE.Quaternion(), tmpToppleQ = new THREE.Quaternion(), tmpRootInvQ = new THREE.Quaternion();
  const tmpEuler = new THREE.Euler();
  const stampPts = [];
  function topple(sp, cause) {
    let slot = corpsePool.find(c => !c.active);
    if (!slot) {
      let oldest = corpses[0];
      for (let i = 1; i < corpses.length; i++) if (corpses[i].serial < oldest.serial) oldest = corpses[i];
      removeCorpse(oldest);
      slot = corpsePool.find(c => !c.active);
    }
    sp.root.updateMatrixWorld(true);
    tmpWorldAt.set(sp.x, sp.y, sp.gz - ctx.scroll);
    if (sp.state === 'latched') sp.root.getWorldPosition(tmpWorldAt);
    const heading = sp.state === 'latched' ? Math.atan2(sp.x - drone.flight.position.x, 1) : sp.heading;
    tmpHeadingQ.setFromAxisAngle(Y, heading);
    frame.compose(tmpWorldAt, sp.root.quaternion, ONE);
    frameInv.copy(frame).invert();
    tmpRootInvQ.copy(sp.root.quaternion).invert();
    // Capture each surviving body/limb piece's rigid offset & rotation in spider-local space (zero vertex baking!).
    let pCount = 0;
    for (let i = 0; i < gibTypeList.length; i++) {
      const type = gibTypeList[i];
      if (type.legId && sp.legsLost.includes(type.legId)) continue;
      const bone = sp.bones[type.anchorBoneSan];
      const part = slot.parts[pCount++];
      part.type = type;
      bone.matrixWorld.decompose(gibPos, gibQuat, gibScale);
      part.localPos.copy(type.localOffsetVec).applyMatrix4(bone.matrixWorld).applyMatrix4(frameInv);
      part.localQ.copy(tmpRootInvQ).multiply(gibQuat).multiply(type.restBoneQuatInv);
    }
    slot.partCount = pCount;
    // On its side, a little nose down or up, whichever way the shot knocked it.
    const rollSign = Math.random() < 0.5 ? -1 : 1;
    tmpToppleQ.setFromEuler(tmpEuler.set(rand(-0.25, 0.25), 0, rollSign * rand(1.6, 2.05), 'XYZ'));
    slot.startQ.copy(sp.root.quaternion);
    slot.quat.copy(sp.root.quaternion);
    slot.finalQ.copy(tmpHeadingQ).multiply(tmpToppleQ);
    // The lowest point and the middle of the toppled shape, relative to the corpse's origin.
    let lostMask = 0;
    for (let i = 0; i < sp.legsLost.length; i++) {
      const li = LEG_IDS.indexOf(sp.legsLost[i]);
      if (li >= 0) lostMask |= (1 << li);
    }
    let minY = Infinity, cx = 0, cz = 0, counted = 0;
    for (let i = 0, n = sampleLeg.length; i < n; i++) {
      const li = sampleLeg[i];
      if (li >= 0 && (lostMask & (1 << li))) continue;
      tv.set(sampleCoords[i * 3], sampleCoords[i * 3 + 1], sampleCoords[i * 3 + 2]).applyQuaternion(slot.finalQ);
      if (tv.y < minY) minY = tv.y;
      cx += tv.x; cz += tv.z; counted += 1;
    }
    const invCount = 1 / (counted || 1);
    slot.centre.x = cx * invCount;
    slot.centre.z = cz * invCount;
    const corpse = Object.assign(slot, {
      active: true, serial: ++corpseSerial, spiderId: sp.id, cause,
      deck: sp.state === 'latched' ? street.deckUnder(tmpWorldAt.x, tmpWorldAt.y, tmpWorldAt.z + ctx.scroll) : sp.deck,
      x: tmpWorldAt.x, gz: tmpWorldAt.z + ctx.scroll, y: tmpWorldAt.y, vy: 0,
      lift: minY === Infinity ? 0 : -minY, t: 0, stamped: false, baseY: 0, topY: 0, heights: null, legsLost: [...sp.legsLost],
    });
    corpses.push(corpse);
    deactivate(sp);
    return corpse;
  }

  function stamp(c) {
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    stampPts.length = 0;
    const q = c.finalQ;
    for (let i = 0, n = solidCoords.length; i < n; i += 3) {
      tv.set(solidCoords[i], solidCoords[i + 1], solidCoords[i + 2]).applyQuaternion(q);
      const wx = c.x + tv.x, wy = c.y + tv.y, wgz = c.gz + tv.z;
      stampPts.push(wx, wy, wgz);
      if (wx < x0) x0 = wx; if (wx > x1) x1 = wx;
      if (wgz < z0) z0 = wgz; if (wgz > z1) z1 = wgz;
    }
    x0 -= CORPSE_CELL; z0 -= CORPSE_CELL;
    const nx = Math.ceil((x1 - x0) * INV_CORPSE_CELL) + 3, nz = Math.ceil((z1 - z0) * INV_CORPSE_CELL) + 3;
    const raw = new Float32Array(nx * nz).fill(-Infinity);
    for (let i = 0; i < stampPts.length; i += 3) {
      const ix = Math.round((stampPts[i] - x0) * INV_CORPSE_CELL), iz = Math.round((stampPts[i + 2] - z0) * INV_CORPSE_CELL), k = iz * nx + ix;
      if (stampPts[i + 1] > raw[k]) raw[k] = stampPts[i + 1];
    }
    // Close the gaps between vertices, then let empty cells fall to the corpse's base, so the mound reads smooth.
    const data = new Float32Array(nx * nz);
    let topY = -Infinity;
    for (let iz = 0; iz < nz; iz++) {
      for (let ix = 0; ix < nx; ix++) {
        let top = -Infinity;
        for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
          const jx = ix + dx, jz = iz + dz;
          if (jx >= 0 && jz >= 0 && jx < nx && jz < nz) {
            const v = raw[jz * nx + jx];
            if (v > top) top = v;
          }
        }
        const h = top === -Infinity ? c.baseY - 0.5 : Math.max(top, c.baseY);
        data[iz * nx + ix] = h;
        if (h > topY) topY = h;
      }
    }
    c.heights = { x0, z0, x1: x0 + (nx - 1) * CORPSE_CELL, z1: z0 + (nz - 1) * CORPSE_CELL, nx, nz, data };
    c.topY = topY;
    c.stamped = true;
  }

  function updateCorpses(dt) {
    for (let i = corpses.length - 1; i >= 0; i--) {
      const c = corpses[i];
      if (!c.stamped) {
        c.t += dt;
        // Where the toppled shape will rest: on the street or on the corpses already there.
        const cx = c.x + c.centre.x, cgz = c.gz + c.centre.z;
        c.baseY = Math.max(street.deckHeight(c.deck, cx, cgz), pileAt(cx, cgz, c.deck, c), street.deckHeight(c.deck, c.x, c.gz));
        const restY = c.baseY + c.lift;
        if (c.y > restY) { c.vy -= SPIDER.gravity * dt; c.y = Math.max(restY, c.y + c.vy * dt); }
        else c.y += (restY - c.y) * Math.min(1, dt * 12);
        const u = Math.min(1, c.t / 0.5), ease = u * u * (3 - 2 * u);
        c.quat.slerpQuaternions(c.startQ, c.finalQ, ease);
        if (u >= 1 && Math.abs(c.y - restY) < 0.05) { c.y = restY; c.quat.copy(c.finalQ); stamp(c); }
      }
      if (c.gz - ctx.scroll < -185) removeCorpse(c);
    }
  }
  function removeCorpse(c) {
    c.active = false;
    c.stamped = false;
    c.heights = null;
    const idx = corpses.indexOf(c);
    if (idx >= 0) corpses.splice(idx, 1);
  }

  // ---- Damage -----------------------------------------------------------------------------------------------------
  const away = new THREE.Vector3(), boneAt = new THREE.Vector3(), tmpCentre = new THREE.Vector3();
  const tmpLegAt = new THREE.Vector3(), tmpHipAt = new THREE.Vector3();
  function explode(sp, hit) {
    const boxes = boxesOf(sp);
    tmpCentre.copy(boxes.body.c);
    const launched = [];
    for (let i = 0; i < gibTypeList.length; i++) {
      const type = gibTypeList[i];
      if (type.legId && sp.legsLost.includes(type.legId)) continue;
      boneAt.copy(type.localOffsetVec).applyMatrix4(sp.bones[type.anchorBoneSan].matrixWorld);
      away.subVectors(boneAt, tmpCentre);
      if (away.lengthSq() < 0.04) away.set(rand(-0.3, 0.3), 1, rand(-0.3, 0.3));
      away.normalize();
      away.y = Math.abs(away.y) * 0.8 + 0.45;
      away.normalize();
      away.multiplyScalar(rand(11, 16));
      away.addScaledVector(hit.way, 3.5);
      away.z += RETREAT_SPEED * 0.3;
      launched.push(spawnGib(sp, type.name, away));
    }
    deactivate(sp);
    return launched;
  }

  function detachLeg(sp, id) {
    const thigh = sp.bones[offsets.legs[id].thigh], pelvis = sp.bones.pelvis;
    tmpLegAt.setFromMatrixPosition(thigh.matrixWorld);
    tmpHipAt.setFromMatrixPosition(pelvis.matrixWorld);
    away.subVectors(tmpLegAt, tmpHipAt).setY(0).normalize().multiplyScalar(rand(7, 10));
    away.y = rand(6, 9);
    const gib = spawnGib(sp, `gib_leg_${id}`, away);
    sp.legsLost.push(id);
    thigh.scale.setScalar(0.001);
    return gib;
  }

  // Applies a railgun hit to a spider and returns what happened.
  function damage(sp, hit) {
    const result = { spiderId: sp.id, part: hit.part, legId: hit.legId ?? null, outcome: 'none', gibs: [] };
    if (hit.part === 'eye') {
      result.gibs = explode(sp, hit);
      result.outcome = 'explode';
      ctx.onKill?.(sp, 'eye');
      return result;
    }
    if (hit.part === 'leg') {
      result.gibs.push(detachLeg(sp, hit.legId));
      if (sp.legsLost.length === 1) {
        sp.speedFactor = SPIDER.limp;
        sp.stagger = 0.25;
        result.outcome = 'leg';
        if (sp.state === 'latched') throwOff(sp);
        return result;
      }
      result.corpse = topple(sp, 'legs');
      result.outcome = 'legKill';
      ctx.onKill?.(sp, 'legs');
      return result;
    }
    sp.chassisHits += 1;
    if (sp.chassisHits >= SPIDER.chassisHitsToTopple) {
      result.corpse = topple(sp, 'chassis');
      result.outcome = 'chassisKill';
      ctx.onKill?.(sp, 'chassis');
      return result;
    }
    if (sp.state === 'walk' || sp.state === 'hold') sp.stagger = 0.3;
    result.outcome = 'chassis';
    return result;
  }

  function clear() {
    for (let i = 0; i < pool.length; i++) if (pool[i].active) deactivate(pool[i]);
    for (let i = corpses.length - 1; i >= 0; i--) removeCorpse(corpses[i]);
    gibs.length = 0;
    for (let i = 0; i < gibTypeList.length; i++) {
      gibTypeList[i].mesh.count = 0;
      gibTypeList[i].mesh.visible = false;
    }
    anchorOwners.fill(null);
    claims.fill(null);
  }

  return { pool, live, spawn, deactivate, update, updateGibs, updateCorpses, raycast, boxesOf, damage, topple, explode, throwOff,
           latched, anchorOwners, corpses, gibs, gibTypes, pileAt, anyPileAt, surfaceY, clear, restCheck, overlapStats, LEG_IDS, offsets, clipInfo };
}
