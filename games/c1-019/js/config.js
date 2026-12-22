// Tuning for the railgun drone vs. spider swarm game. World units are the street's: the road is about 37 wide, the
// station wagon's roof stands at 8. +Y is up and the boulevard runs away from the camera toward -Z.
import * as THREE from 'three';

// The street: four copies of the 64-unit bay. Every bay is the same (wagon, subway car, viaduct), so the street's
// surfaces repeat every TILE along Z. Bays scroll toward -Z and wrap behind the camera, inside the mist.
export const TILE = 64, TILE_COUNT = 4, LOOP = TILE * TILE_COUNT, LOOP_MIN = -224;
// The boulevard retreats under the drone at this many units a second.
export const RETREAT_SPEED = 4.5;
// World z where the mist starts and where it hides everything ahead, and behind the camera.
export const FOG = { ahead: [34, 168], behind: [40, 70] };
export const NEAR = 0.5, FAR = 700;
// The sun and the box of street its shadow covers.
export const SUN = { toward: new THREE.Vector3(0.5, 0.78, 0.36).normalize(),
                     box: new THREE.Box3(new THREE.Vector3(-50, 0, -150), new THREE.Vector3(50, 36, 30)), mapSize: 2048 };
export const LIGHT = { sun: 2.3, sky: 1.75, sunColour: 0xfff4e4, street: 1.2 };
export const ARC = { x: -6, z: 62, radius: 900, span: THREE.MathUtils.degToRad(44), base: -195 };
export const ROAD = { repeat: 16, paper: '#fbfaf6', lift: 0.5, verge: 0.4 };
export const SHADOW_INK = new THREE.Color('#1a1916'), SHADOW_STRENGTH = 0.38;
export const OUTLINE = { weight: 1, thin: 0.22, thick: 1.25 };
// The street surface and skyline stay out of the contour pass; so do the railgun's ink strokes.
export const FLOOR_LAYER = 1, FX_LAYER = 2;

// The camera hangs behind and above the drone and follows a share of its travel.
export const CAMERA = { fov: 54, back: 22, up: 7, side: 7.5, lookSide: 0.1, lookAhead: -42, lookUp: 0.6, portraitDrop: 10, followX: 0.8, followY: 0.82, rate: 9.5 };

// The drone. Its model is scaled so it spans about `width` units across its rotor shrouds.
export const DRONE = { width: 7.4, startY: 9, minY: 3.2, maxY: 27, reach: 23, wallFrom: 20 };
// Flight in world units and seconds, after the drone viewer's v3 model scaled to the street.
export const FLIGHT = {
  // Thrust / drag gives a free-flight speed of 56 across and 50 vertically.
  // Brake and altitude hold shed momentum faster when the pilot lets go.
  strafe: 392, climb: 350, drag: 7, brake: 30, hold: { stiffness: 150, damping: 35 }, home: { stiffness: 6, damping: 5 },
  counter: 0.35, counterMost: 0.5, wall: 60,
  bank: 14, bankMost: 16, gimbal: 20, gimbalMost: 22, gunSway: 6, gunSwayMost: 7.5,
  glance: 14, lean: 5, bow: 5, climbRpm: 1.35, descendRpm: 0.8, strafeRpm: 1.08,
};
// What latched spiders cost the drone, by how many hang on it: strafe and climb thrust kept, and how fast the held
// height sinks.
export const LOAD = { strafe: [1, 0.74, 0.52, 0.2], climb: [1, 0.68, 0.42, 0], sink: [0, 0.9, 2.2, 6], lean: 6 };
// Aim: the share of the aim the hull takes, and its limits in radians; the turret takes the rest within its own.
export const AIM = { hullYawShare: 0.8, hullYawMost: 0.8, hullPitchShare: 0.7, hullPitchUp: 0.16, hullPitchDown: 0.62,
                     turretYawMost: 0.3, turretYawRight: 0.19, turretPitchUp: 0.5, turretPitchDown: 0.22, far: 260 };
// The railgun. Bolts fly at `boltSpeed` units a second for `boltLife` seconds. Each shot kicks the turret, pushes the
// drone back and lifts it `climb` units a second and its held height `holdRise`, so a held burst climbs.
export const RAILGUN = { cooldown: 0.14, burst: 0.16, flash: 0.075, sparks: 0.11, boltSpeed: 420, boltLife: 0.55, boltLength: 7, trail: 0.3,
                         kick: 8, kickMost: 17, slide: 0.07, push: 2.6, pitch: 7.5, pitchMost: 21, climb: 2.4, holdRise: 0.42,
                         nod: 5, flare: 12, flareRpm: 0.15, hang: 0.12, give: 0.1 };
// Shaking spiders off: each quick A/D reversal adds its share of the meter, by how fast the drone was strafing before
// it, and the meter must reach `base` times (1 + `perExtra` per extra spider) to throw one off.
export const SHAKE = { window: 0.75, speedRef: 15, least: 0.3, most: 1, base: 3, perExtra: 0.9, decay: 0.55 };

// Spiders, scaled from the rig's rest height of 5.85 units.
export const SPIDER_SCALE = 0.8;
export const SPIDER = {
  speed: [10, 13.5], limp: 0.55, steer: 9, separation: 4.65, climbRate: 14, gravity: 34,
  pounceRange: 12, pounceRangePerRise: 0.35, leapMinRise: -32, leapReach: 40, latchReach: 5.2,
  chassisHitsToTopple: 3, precisionSlop: 1.0,
  stepUp: 2.3, maxLive: 42, maxCorpses: 28, maxGibs: 120, offsetX: 5,
};
export const SPAWN = { zNear: -110, zFar: -140, perTwoKills: 3 };
export const LANES = {
  road: { deck: 'ground', x: [-15, 15] },
  wagon: { deck: 'ground', x: [-27.6, -27.1] },
  rubbleL: { deck: 'ground', x: [-26, -22] },
  rubbleR: { deck: 'ground', x: [21.5, 28] },
  subway: { deck: 'subway', x: [-37.4, -31.6] },
  viaduct: { deck: 'viaduct', x: [28.5, 40.5] },
};
export const LANE_WEIGHTS = [['road', 0.42], ['wagon', 0.1], ['rubbleL', 0.06], ['rubbleR', 0.08], ['subway', 0.17], ['viaduct', 0.17]];
export const OPENING_WAVE = [
  { lane: 'road', x: 3, z: -54 }, { lane: 'rubbleR', x: 15, z: -84 }, { lane: 'road', x: -2, z: -108 }, { lane: 'road', x: 11, z: -128 },
  { lane: 'wagon', x: -27.35, z: -74 }, { lane: 'rubbleR', x: 24, z: -96 },
  { lane: 'subway', x: -34.5, z: -70 }, { lane: 'subway', x: -33, z: -118 },
  { lane: 'viaduct', x: 31, z: -66 }, { lane: 'viaduct', x: 37, z: -112 },
];

// The twin laser: each pulse lands instantly along `range` and its ribbons fade over `pulseLife` seconds.
export const LASER = { range: 240, pulseLife: 0.19, glowColor: '#00b8ff' };
