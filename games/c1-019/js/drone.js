// The player's railgun drone: the drone viewer's v3 flight model (snappy W/S and A/D thrust, wrist-gimbal tilt, hull
// bank, gun sway, counter-rotating rotors, two-joint arm IK holding the handlebars), turned to face down the
// boulevard and aimed by the mouse: the hull takes most of the turn toward the aim point and the turret the rest.
import * as THREE from 'three';
import { DRONE, FLIGHT, LOAD, AIM, RAILGUN, SHAKE } from './config.js';

const deg = THREE.MathUtils.degToRad;
const clamp = THREE.MathUtils.clamp;
const GIMBALS = ['gimbal_ul', 'gimbal_ur', 'gimbal_ll', 'gimbal_lr'];
const ROTOR_BONES = { rotor_ul: -1, rotor_lr: -1, rotor_ur: 1, rotor_ll: 1 };
const ROTOR_RATE = 28;
const ALIVE = { bob: 0.08, bobPeriod: 2.7, pitch: 1.5, pitchPeriod: 3.9, roll: 1.5, rollPeriod: 4.7,
                headYaw: 8, headYawPeriod: 6.3, headTilt: 3, headTiltPeriod: 4.1 };
const yAxis = new THREE.Vector3(0, 1, 0), xAxis = new THREE.Vector3(1, 0, 0), zAxis = new THREE.Vector3(0, 0, 1);

class Spring {
  constructor(stiffness, damping) { Object.assign(this, { stiffness, damping, value: 0, velocity: 0 }); }
  step(target, dt, give = 1) {
    this.velocity += (this.stiffness * give * (target - this.value) - this.damping * this.velocity) * dt;
    this.value += this.velocity * dt;
  }
  reset() { this.value = 0; this.velocity = 0; }
}
const yawOf = v => Math.atan2(v.x, v.z);
const pitchOf = v => Math.atan2(-v.y, Math.hypot(v.x, v.z));
const upLocal = new THREE.Vector3();
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const angleBetween = (x, y) => Math.acos(clamp(x.dot(y) / (x.length() * y.length()), -1, 1));

export function createDrone({ scene }, gltf) {
  const hover = new THREE.Group(), offset = new THREE.Group();
  hover.rotation.order = 'YXZ';
  hover.add(offset);
  scene.add(hover);
  const model = gltf.scene;
  offset.add(model);
  const meshes = [];
  let map = null;
  model.traverse(node => {
    if (!node.isSkinnedMesh) return;
    node.frustumCulled = false;
    node.castShadow = node.receiveShadow = true;
    map ??= node.material.map;
    meshes.push(node);
  });
  map.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.MeshLambertMaterial({ map, side: THREE.DoubleSide });
  for (const mesh of meshes) mesh.material = material;
  const skeleton = meshes[0].skeleton;
  const bones = {}, rest = new Map();
  for (const bone of skeleton.bones) {
    bones[bone.name] = bone;
    rest.set(bone, { position: bone.position.clone(), quaternion: bone.quaternion.clone() });
  }
  const named = name => bones[THREE.PropertyBinding.sanitizeNodeName(name)];

  model.updateMatrixWorld(true);
  const bounds = new THREE.Box3();
  for (const mesh of meshes) {
    if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
    bounds.union(mesh.geometry.boundingBox.clone().applyMatrix4(mesh.matrixWorld));
  }
  const size = bounds.getSize(new THREE.Vector3()), centre = bounds.getCenter(new THREE.Vector3());
  const scale = DRONE.width / Math.max(size.x, size.z);
  hover.scale.setScalar(scale);
  offset.position.copy(centre).negate();
  hover.position.set(0, DRONE.startY, 0);
  hover.updateMatrixWorld(true);

  const grips = [];
  for (const side of ['L', 'R']) {
    const upper = named(`upper_arm.${side}`), lower = named(`forearm.${side}`), hand = named(`hand.${side}`);
    const toTurret = bones.gun_turret.matrixWorld.clone().invert();
    const shoulder = upper.getWorldPosition(new THREE.Vector3()), elbow = lower.getWorldPosition(new THREE.Vector3()), wrist = hand.getWorldPosition(new THREE.Vector3());
    const upperLength = shoulder.distanceTo(elbow), lowerLength = elbow.distanceTo(wrist);
    grips.push({ side, upper, lower, hand, wrist: wrist.clone().applyMatrix4(toTurret),
                 armMost: upperLength + lowerLength - 2e-3, armLeast: Math.abs(upperLength - lowerLength) + 2e-3,
                 turn: bones.gun_turret.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(hand.getWorldQuaternion(new THREE.Quaternion())) });
  }

  // The muzzle in the turret bone's frame, found from the rest vertices the turret carries (as the drone viewer).
  const muzzle = { bores: [], centre: new THREE.Vector3(), forward: new THREE.Vector3() };
  (function findMuzzle() {
    const gun = bones.gun_turret, toGun = gun.matrixWorld.clone().invert(), index = skeleton.bones.indexOf(gun);
    const ahead = new THREE.Vector3(0, 0, 1).transformDirection(toGun), up = new THREE.Vector3(0, 1, 0).transformDirection(toGun);
    const points = [];
    for (const mesh of meshes) {
      const position = mesh.geometry.attributes.position, joints = mesh.geometry.attributes.skinIndex, weights = mesh.geometry.attributes.skinWeight;
      const toTurret = mesh.matrixWorld.clone().premultiply(toGun);
      for (let i = 0; i < position.count; i++) {
        let owner = -1, most = 0;
        for (let k = 0; k < 4; k++) if (weights.getComponent(i, k) > most) { most = weights.getComponent(i, k); owner = joints.getComponent(i, k); }
        if (owner === index) points.push(new THREE.Vector3().fromBufferAttribute(position, i).applyMatrix4(toTurret));
      }
    }
    let front = -Infinity;
    for (const at of points) front = Math.max(front, at.dot(ahead));
    const face = points.filter(at => at.dot(ahead) > front - 0.03);
    let top = -Infinity, bottom = Infinity;
    for (const at of face) { top = Math.max(top, at.dot(up)); bottom = Math.min(bottom, at.dot(up)); }
    const middle = (top + bottom) / 2, centroid = list => list.reduce((sum, at) => sum.add(at), new THREE.Vector3()).divideScalar(list.length);
    muzzle.bores = [centroid(face.filter(at => at.dot(up) >= middle)), centroid(face.filter(at => at.dot(up) < middle))];
    muzzle.centre.addVectors(muzzle.bores[0], muzzle.bores[1]).multiplyScalar(0.5);
    muzzle.forward.copy(ahead).normalize();
  })();
  // How a small turn of the turret about its own x moves the muzzle's pitch, so the aim solve turns the right way.
  const pitchSign = Math.sign(pitchOf(muzzle.forward.clone().applyAxisAngle(xAxis, 0.01)) - pitchOf(muzzle.forward)) || 1;

  // Latch anchors in the offset group's frame (model units): the drone's left and right flanks and under its nose.
  // The model faces +Z and its left is +X. `out` is the way a clinging spider's back faces.
  const anchors = [
    { name: 'left', at: new THREE.Vector3(centre.x + size.x * 0.2, centre.y - size.y * 0.05, centre.z), out: new THREE.Vector3(1, 0.15, 0).normalize(), side: 1 },
    { name: 'right', at: new THREE.Vector3(centre.x - size.x * 0.2, centre.y - size.y * 0.05, centre.z), out: new THREE.Vector3(-1, 0.15, 0).normalize(), side: -1 },
    { name: 'lowerFront', at: new THREE.Vector3(centre.x, bounds.min.y + size.y * 0.12, centre.z + size.z * 0.18), out: new THREE.Vector3(0, -0.75, 0.66).normalize(), side: 0 },
  ];

  const springs = {
    pitch: new Spring(110, 15), roll: new Spring(110, 15), recoil: new Spring(14, 6.8),
    gimbalPitch: new Spring(170, 19), gimbalRoll: new Spring(170, 19), flare: new Spring(90, 13),
    swayPitch: new Spring(40, 3.8), swayRoll: new Spring(40, 3.8), kick: new Spring(20, 8.8), slide: new Spring(260, 20), drop: new Spring(60, 12),
    glance: new Spring(50, 10), lean: new Spring(50, 10), bow: new Spring(50, 10), nod: new Spring(200, 14),
    hullYaw: new Spring(42, 12), hullPitch: new Spring(42, 12), latchLean: new Spring(30, 9),
  };
  const flight = { position: new THREE.Vector3(0, DRONE.startY, 0), velocity: new THREE.Vector3(), thrust: new THREE.Vector3(), accel: new THREE.Vector3(),
                   hold: DRONE.startY, rpm: 1, rpmFlare: 0, shots: 0, sinceShot: Infinity, volley: 0, peakSide: 0 };
  const turret = { yaw: 0, pitch: 0, yawTarget: 0, pitchTarget: 0, aimError: 0, aimErrorNoKick: 0 };
  const aim = { point: new THREE.Vector3(0, 4, -80), yaw: 0, pitch: 0 };
  const downed = { active: false, time: 0, crashed: false };
  const spin = Object.fromEntries(Object.keys(ROTOR_BONES).map(name => [name, 0]));
  let motionTime = 0, latchedCount = 0, latchSides = 0;

  const localThrust = new THREE.Vector3(), localAccel = new THREE.Vector3(), localVelocity = new THREE.Vector3();
  const yawQ = new THREE.Quaternion();
  const toLocal = (v, out) => out.copy(v).applyQuaternion(yawQ.setFromAxisAngle(yAxis, -(Math.PI + springs.hullYaw.value)));
  function lean(push, per, most) {
    let pitch = push.z * per, roll = -push.x * per;
    const sizeOf = Math.hypot(pitch, roll);
    if (sizeOf > most) { pitch *= most / sizeOf; roll *= most / sizeOf; }
    return [deg(pitch), deg(roll)];
  }

  function stepFlight(dt, input) {
    const n = Math.min(latchedCount, 3);
    const up = downed.active ? 0 : input.up, side = downed.active ? 0 : input.side;
    const p = flight.position, v = flight.velocity, thrust = flight.thrust, a = flight.accel;
    if (side) thrust.set(side * FLIGHT.strafe * LOAD.strafe[n], 0, 0);
    else thrust.set(-FLIGHT.brake * v.x, 0, 0);
    const drag = side ? FLIGHT.drag : 0;
    a.set(thrust.x - drag * v.x, 0, -FLIGHT.home.stiffness * p.z - FLIGHT.home.damping * v.z);
    const over = Math.abs(p.x) - DRONE.wallFrom;
    if (over > 0) a.x -= Math.sign(p.x) * FLIGHT.wall * over + (Math.sign(v.x) === Math.sign(p.x) ? 15 * v.x : 0);
    if (downed.active) {
      a.y = -22 - 0.4 * v.y;
      flight.hold = null;
    } else if (up) {
      a.y = up * FLIGHT.climb * (up > 0 ? LOAD.climb[n] : 1) - FLIGHT.drag * v.y - (up > 0 ? LOAD.sink[n] * 3 : 0);
      flight.hold = null;
    } else {
      if (flight.hold === null) flight.hold = p.y + v.y / FLIGHT.brake;
      flight.hold = clamp(flight.hold - LOAD.sink[n] * dt, DRONE.minY, DRONE.maxY);
      a.y = -FLIGHT.hold.stiffness * (p.y - flight.hold) - FLIGHT.hold.damping * v.y;
    }
    if (!downed.active && p.y > DRONE.maxY - 1.5 && v.y > 0) a.y -= 6 * v.y;
    v.addScaledVector(a, dt);
    p.addScaledVector(v, dt);
    if (Math.abs(p.x) > DRONE.reach) { p.x = Math.sign(p.x) * DRONE.reach; if (Math.sign(v.x) === Math.sign(p.x)) v.x = 0; }
    const floorY = downed.active ? 1.4 : DRONE.minY;
    if (p.y < floorY) { p.y = floorY; v.y = Math.max(v.y, 0); if (downed.active) downed.crashed = true; }
    if (p.y > DRONE.maxY) { p.y = DRONE.maxY; v.y = Math.min(v.y, 0); }
    flight.peakSide = Math.max(flight.peakSide, Math.abs(v.x));

    toLocal(thrust, localThrust);
    toLocal(a, localAccel);
    toLocal(v, localVelocity);
    const s = springs;
    const braking = !side, per = braking ? FLIGHT.counter : 1, most = braking ? FLIGHT.counterMost : 1;
    const strafeScale = FLIGHT.strafe;
    const [hullPitch, hullRoll] = lean(localThrust, per * FLIGHT.bank / strafeScale, most * FLIGHT.bankMost);
    s.pitch.step(hullPitch, dt);
    s.roll.step(hullRoll, dt);
    const give = input.firing || flight.sinceShot < RAILGUN.hang ? RAILGUN.give : 1;
    s.recoil.step(0, dt, give);
    const [podPitch, podRoll] = lean(localThrust, per * FLIGHT.gimbal / strafeScale, most * FLIGHT.gimbalMost);
    s.gimbalPitch.step(podPitch, dt);
    s.gimbalRoll.step(podRoll, dt);
    s.flare.step(0, dt);
    const [swayPitch, swayRoll] = lean(localAccel, FLIGHT.gunSway / strafeScale, FLIGHT.gunSwayMost);
    s.swayPitch.step(swayPitch, dt);
    s.swayRoll.step(swayRoll, dt);
    s.kick.step(0, dt, give);
    s.slide.step(0, dt);
    s.drop.step(0.045 * clamp(a.y / FLIGHT.climb, -1, 1), dt);
    const headTurn = (speed, mostDeg) => deg(clamp(speed * mostDeg / 9, -mostDeg, mostDeg));
    s.glance.step(headTurn(localVelocity.x, FLIGHT.glance), dt);
    s.lean.step(headTurn(-localVelocity.x, FLIGHT.lean), dt);
    s.bow.step(headTurn(localVelocity.z, FLIGHT.bow), dt);
    s.nod.step(0, dt);
    s.latchLean.step(deg(LOAD.lean) * latchSides + (n >= 2 ? deg(3) : 0), dt);
    // The hull turns most of the way to the aim point; the turret makes up the rest.
    s.hullYaw.step(clamp(aim.yaw * AIM.hullYawShare, -AIM.hullYawMost, AIM.hullYawMost), dt);
    s.hullPitch.step(clamp(aim.pitch * AIM.hullPitchShare, -AIM.hullPitchUp, AIM.hullPitchDown), dt);
    const rpm = (up > 0 ? FLIGHT.climbRpm : up < 0 ? FLIGHT.descendRpm : 1) * (side ? FLIGHT.strafeRpm : 1) * (1 + 0.12 * n);
    flight.rpm += (rpm - flight.rpm) * (1 - Math.exp(-6 * dt));
    flight.rpmFlare *= Math.exp(-5 * dt);
  }

  const STEP = 1 / 240;
  function update(dt, input, hoverFloor, scroll) {
    motionTime += dt;
    const steps = Math.ceil(dt / STEP - 1e-9);
    for (let i = 0; i < steps; i++) stepFlight(dt / steps, input);
    if (!downed.active) {
      const p = flight.position;
      const floor = hoverFloor(p.x,p.z+scroll);
      if (p.y < floor) {
        p.y = floor;
        flight.velocity.y = Math.max(0,flight.velocity.y);
      }
    }
    flight.sinceShot += dt;
    if (downed.active) downed.time += dt;
    // Overloaded rotors sputter: the rate stutters and falls away.
    const sputter = downed.active ? Math.max(0.05, 0.55 - 0.3 * downed.time) * (0.5 + 0.5 * Math.abs(Math.sin(motionTime * 23) * Math.sin(motionTime * 7.3))) : 1;
    const rate = ROTOR_RATE * (flight.rpm + flight.rpmFlare) * sputter;
    for (const [name, sense] of Object.entries(ROTOR_BONES)) spin[name] = (spin[name] + sense * rate * dt) % (2 * Math.PI);
  }

  // Aim at a world point: the yaw away from straight down the boulevard and the pitch down, from the drone.
  function setAim(point) {
    aim.point.copy(point);
    const d = point.clone().sub(hover.position);
    aim.yaw = Math.atan2(-d.x, -d.z);
    aim.pitch = Math.atan2(-d.y, Math.hypot(d.x, d.z));
  }

  const turn = new THREE.Quaternion(), turn2 = new THREE.Quaternion(), euler = new THREE.Euler();
  const parentTurn = new THREE.Quaternion(), turretTurn = new THREE.Quaternion(), want = new THREE.Quaternion(), frame = new THREE.Quaternion();
  const wristAt = new THREE.Vector3(), shoulderAt = new THREE.Vector3(), elbowAt = new THREE.Vector3(), goal = new THREE.Vector3();
  const ab = new THREE.Vector3(), ac = new THREE.Vector3(), at = new THREE.Vector3(), ba = new THREE.Vector3(), bc = new THREE.Vector3(), bend = new THREE.Vector3();
  const muzzleAt = new THREE.Vector3(), wantWay = new THREE.Vector3(), localWay = new THREE.Vector3(), forwardNow = new THREE.Vector3();

  function resetPose() {
    for (const [bone, pose] of rest) { bone.position.copy(pose.position); bone.quaternion.copy(pose.quaternion); }
  }
  function turnInWorld(bone, axis, angle) {
    bone.parent.getWorldQuaternion(parentTurn);
    turn.setFromAxisAngle(axis, angle);
    bone.quaternion.premultiply(turn2.copy(parentTurn).invert().multiply(turn).multiply(parentTurn));
    bone.updateMatrixWorld(true);
  }
  // Whether each wrist can reach the spot the turret carries its grip to, with a little slack for the solve.
  function gripsReachable() {
    for (const grip of grips) {
      goal.copy(grip.wrist).applyMatrix4(bones.gun_turret.matrixWorld);
      grip.upper.getWorldPosition(shoulderAt);
      const span = shoulderAt.distanceTo(goal);
      if (span > grip.armMost || span < grip.armLeast) return false;
    }
    return true;
  }
  function reach(upper, lower, hand, target) {
    upper.getWorldPosition(shoulderAt); lower.getWorldPosition(elbowAt); hand.getWorldPosition(wristAt);
    const upperLength = shoulderAt.distanceTo(elbowAt), lowerLength = elbowAt.distanceTo(wristAt);
    const span = clamp(shoulderAt.distanceTo(target), Math.abs(upperLength - lowerLength) + 1e-4, upperLength + lowerLength - 1e-4);
    ab.subVectors(elbowAt, shoulderAt); ac.subVectors(wristAt, shoulderAt); ba.subVectors(shoulderAt, elbowAt); bc.subVectors(wristAt, elbowAt);
    const shoulderNow = angleBetween(ac, ab), elbowNow = angleBetween(ba, bc);
    const shoulderWant = Math.acos(clamp((lowerLength ** 2 - upperLength ** 2 - span ** 2) / (-2 * upperLength * span), -1, 1));
    const elbowWant = Math.acos(clamp((span ** 2 - upperLength ** 2 - lowerLength ** 2) / (-2 * upperLength * lowerLength), -1, 1));
    bend.crossVectors(ac, ab).normalize();
    turnInWorld(upper, bend, shoulderWant - shoulderNow);
    turnInWorld(lower, bend, elbowWant - elbowNow);
    hand.getWorldPosition(wristAt);
    ac.subVectors(wristAt, shoulderAt);
    at.subVectors(target, shoulderAt);
    bend.crossVectors(ac, at);
    if (bend.lengthSq() > 1e-14) turnInWorld(upper, bend.normalize(), angleBetween(ac, at));
  }

  function pose(dt) {
    const t = motionTime, wave = period => Math.sin(2 * Math.PI * t / period);
    const s = springs, p = flight.position;
    const bob = downed.active ? 0 : ALIVE.bob * wave(ALIVE.bobPeriod) * scale;
    const plungePitch = downed.active ? Math.min(0.75, downed.time * 0.6) : 0, plungeRoll = downed.active ? 0.35 * Math.sin(downed.time * 5.5) * Math.min(1, downed.time) : 0;
    hover.position.set(p.x, p.y + bob, p.z);
    hover.rotation.set(deg(ALIVE.pitch) * Math.sin(2 * Math.PI * t / ALIVE.pitchPeriod + 1.1) + s.pitch.value + s.recoil.value + s.hullPitch.value + plungePitch,
                       Math.PI + s.hullYaw.value,
                       deg(ALIVE.roll) * Math.sin(2 * Math.PI * t / ALIVE.rollPeriod + 2.3) + s.roll.value + s.latchLean.value + plungeRoll, 'YXZ');
    resetPose();
    const podPitch = s.gimbalPitch.value + s.flare.value, podRoll = s.gimbalRoll.value;
    for (const name of GIMBALS) bones[name].quaternion.copy(rest.get(bones[name]).quaternion).multiply(turn.setFromEuler(euler.set(podPitch, 0, podRoll)));
    for (const name of Object.keys(ROTOR_BONES)) bones[name].quaternion.copy(rest.get(bones[name]).quaternion).multiply(turn.setFromAxisAngle(yAxis, spin[name]));
    const headYaw = deg(ALIVE.headYaw) * Math.tanh(2.2 * wave(ALIVE.headYawPeriod)) / Math.tanh(2.2);
    bones.head.quaternion.copy(rest.get(bones.head).quaternion)
      .multiply(turn.setFromEuler(euler.set(deg(ALIVE.headTilt) * Math.sin(2 * Math.PI * t / ALIVE.headTiltPeriod + 0.6) + s.bow.value + s.nod.value,
                                            headYaw * 0.5 + s.glance.value + 0.5 * turret.yaw, s.lean.value)));
    const gun = bones.gun_turret;
    gun.position.copy(rest.get(gun).position);
    gun.position.y -= s.drop.value;
    gun.position.z -= s.slide.value;
    hover.updateMatrixWorld(true);

    // The turret's own turn toward the aim point from where the hull now points it.
    gun.parent.getWorldQuaternion(parentTurn);
    frame.copy(parentTurn).multiply(rest.get(gun).quaternion);
    muzzleAt.copy(muzzle.centre).applyMatrix4(gun.matrixWorld);
    wantWay.subVectors(aim.point, muzzleAt);
    if (wantWay.lengthSq() < 1) wantWay.set(0, 0, -1);
    wantWay.normalize();
    localWay.copy(wantWay).applyQuaternion(turn.copy(frame).invert());
    // The gun bone's local up can point down the world, so measure nose-down against the world before the limits.
    const downSign = Math.sign(upLocal.set(0, 1, 0).applyQuaternion(turn.copy(frame).invert()).y) || 1;
    const pitchDown = clamp((pitchOf(localWay) - pitchOf(muzzle.forward)) * downSign, -AIM.turretPitchUp, AIM.turretPitchDown) * downSign;
    turret.pitchTarget = pitchDown / pitchSign;
    const pitched = muzzle.forward.clone().applyAxisAngle(xAxis, turret.pitchTarget);
    // The arms reach the grips through the whole turn one way but only part of it the other, so the turret turns
    // less that way and the hull makes up the rest.
    turret.yawTarget = clamp(wrap(yawOf(localWay) - yawOf(pitched)), -AIM.turretYawMost, AIM.turretYawRight);
    const ease = 1 - Math.exp(-16 * dt);
    turret.yaw += (turret.yawTarget - turret.yaw) * ease;
    turret.pitch += (turret.pitchTarget - turret.pitch) * ease;
    const turnGun = f => {
      gun.quaternion.copy(rest.get(gun).quaternion)
        .multiply(turn.setFromAxisAngle(yAxis, turret.yaw * f))
        .multiply(turn2.setFromAxisAngle(xAxis, (turret.pitch + s.swayPitch.value + s.kick.value) * f))
        .multiply(turn.setFromAxisAngle(zAxis, -s.swayRoll.value * f));
      gun.updateMatrixWorld(true);
    };
    // The arms hold the grips, so the turret turns only as far as both wrists can still reach them. If the full turn
    // is out of reach, back it off toward rest until it fits.
    turnGun(1);
    if (!gripsReachable()) {
      let lo = 0, hi = 1;
      for (let i = 0; i < 7; i++) { const mid = (lo + hi) / 2; turnGun(mid); if (gripsReachable()) lo = mid; else hi = mid; }
      turret.yaw *= lo; turret.pitch *= lo;
      turnGun(1);
    }
    forwardNow.copy(muzzle.forward).transformDirection(gun.matrixWorld);
    turret.aimError = THREE.MathUtils.radToDeg(angleBetween(forwardNow, wantWay));
    // The same error with the recoil kick and sway taken out: how well the aim itself has settled.
    const settled = muzzle.forward.clone().applyAxisAngle(xAxis, turret.pitch).applyAxisAngle(yAxis, turret.yaw).applyQuaternion(frame);
    turret.aimErrorNoKick = THREE.MathUtils.radToDeg(angleBetween(settled, wantWay));

    // Each arm reaches its wrist to where the turret carries the grip, and the hand takes the turret's turn.
    gun.getWorldQuaternion(turretTurn);
    for (const grip of grips) {
      goal.copy(grip.wrist).applyMatrix4(gun.matrixWorld);
      reach(grip.upper, grip.lower, grip.hand, goal);
      want.copy(turretTurn).multiply(grip.turn);
      grip.hand.parent.getWorldQuaternion(parentTurn);
      grip.hand.quaternion.copy(parentTurn.invert().multiply(want));
      grip.hand.updateMatrixWorld(true);
    }
  }

  // Both bores fire along the same line to the aim point, so the twin bolts fly parallel.
  function fire() {
    if (downed.active || flight.sinceShot < RAILGUN.cooldown) return null;
    flight.sinceShot = 0;
    flight.shots += 1;
    flight.volley += 1;
    const gun = bones.gun_turret.matrixWorld;
    const centreAt = muzzle.centre.clone().applyMatrix4(gun);
    let way = aim.point.clone().sub(centreAt);
    if (way.lengthSq() < 4) way = muzzle.forward.clone().transformDirection(gun);
    way.normalize();
    const bores = muzzle.bores.map(bore => bore.clone().applyMatrix4(gun));
    const across = bores[0].clone().sub(bores[1]).normalize();
    const s = springs;
    const stack = (spring, step, most) => { spring.value -= deg(step) * Math.max(0, 1 - Math.abs(spring.value) / deg(most)); spring.velocity = 0; };
    stack(s.kick, RAILGUN.kick, RAILGUN.kickMost);
    s.slide.value = Math.min(s.slide.value + RAILGUN.slide, 1.5 * RAILGUN.slide);
    const back = way.clone().setY(0);
    if (back.lengthSq() > 1e-8) flight.velocity.addScaledVector(back.normalize(), -RAILGUN.push);
    // Sustained recoil climb: every shot lifts the drone and the height it holds.
    flight.velocity.y += RAILGUN.climb;
    if (flight.hold !== null) flight.hold = Math.min(DRONE.maxY, flight.hold + RAILGUN.holdRise);
    stack(s.recoil, RAILGUN.pitch, RAILGUN.pitchMost);
    s.nod.value = -deg(RAILGUN.nod);
    s.flare.value = deg(RAILGUN.flare);
    flight.rpmFlare = RAILGUN.flareRpm;
    return { volley: flight.volley, way, across, bores, centre: centreAt };
  }

  function gripGap() {
    return grips.map(grip => {
      goal.copy(grip.wrist).applyMatrix4(bones.gun_turret.matrixWorld);
      return grip.hand.getWorldPosition(wristAt).distanceTo(goal);
    });
  }

  // Where an anchor sits in the world now and which way its clinging spider faces out.
  const anchorPoint = new THREE.Vector3(), anchorOut = new THREE.Vector3(), hoverTurn = new THREE.Quaternion();
  function anchorWorld(index, outPoint = anchorPoint, outWay = anchorOut) {
    const anchor = anchors[index];
    outPoint.copy(anchor.at).applyMatrix4(offset.matrixWorld);
    hover.getWorldQuaternion(hoverTurn);
    outWay.copy(anchor.out).applyQuaternion(hoverTurn).normalize();
    return { point: outPoint, out: outWay };
  }

  function setLatched(count, sides) { latchedCount = count; latchSides = sides; }

  function reset() {
    flight.position.set(0, DRONE.startY, 0);
    flight.velocity.set(0, 0, 0);
    flight.hold = DRONE.startY;
    flight.rpm = 1; flight.rpmFlare = 0; flight.sinceShot = Infinity; flight.shots = 0; flight.peakSide = 0;
    for (const spring of Object.values(springs)) spring.reset();
    turret.yaw = turret.pitch = 0;
    Object.assign(downed, { active: false, time: 0, crashed: false });
    latchedCount = 0; latchSides = 0;
  }

  return { hover, offset, bones, meshes, grips, muzzle, anchors, springs, flight, turret, aim, downed, spin, scale, size: size.clone().multiplyScalar(scale),
           update, pose, fire, setAim, gripGap, anchorWorld, setLatched, reset, pitchSign,
           get latchedCount() { return latchedCount; } };
}
