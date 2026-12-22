// The town state and the rules for building on it. Pure: no DOM.
import { APPEAL, AVENUE, BUILDINGS, COMBOS, DAY, MILL_FOREST, N, NOISE, R, T, TRAFFIC, UPGRADABLE, UPGRADE } from './catalog.js';
import { DIRS, drivable, driveMode, findPath, followRoad, idx, inFrame, inGrid, isWaterT, onNetwork, streetOf, tileAt, tileCenter, tx, ty, walkable } from './grid.js';
import { fixedTracks, generateTerrain, MAP, START } from './map.js';
import { hashStr } from './rng.js';
import { settle } from './body.js';
import { placeAll, schedule } from './sched.js';
import { changeJob, settleClass, settleWork } from './work.js';

export const SAVE_VERSION = 1;

export function createWorld(seed = 1, opts = {}) {
  const s = {
    v: SAVE_VERSION,
    mapId: MAP.id,
    seed,
    rng: (typeof seed === 'number' ? seed : hashStr(String(seed))) >>> 0 || 1,
    min: 6 * 60, // day 0 starts at 06:00
    speed: 1,
    fund: START.fund,
    rank: 1,
    fame: 10,
    weather: 'sun',
    terrain: generateTerrain(),
    road: new Array(N * N).fill(0),
    bld: new Array(N * N).fill(0),
    buildings: [],
    households: [],
    citizens: [],
    tourists: [],
    vehicles: [],
    nextId: 1,
    roadVer: 0,
    flow: {}, // vehicle ticks per road tile this hour
    traffic: {}, // average vehicles per road tile over the last hours
    trafficVer: 0,
    ave: {}, // avenue tiles
    log: [],
    day: blankDay(),
    runs: {}, // completed trips per terminal type
    history: [],
    goals: [],
    wishes: [],
    unlockSeen: 1,
  };
  fixedTracks(s.road);
  hydrate(s);
  for (const [id, fp] of Object.entries(MAP.sites)) {
    placeBuilding(s, id, fp[0], fp[1], { free: true, locked: id === 'ferry' || id === 'airstrip' });
  }
  if (!opts.empty) {
    for (const [[x0, y0], [x1, y1]] of START.roads) {
      for (let y = Math.min(y0, y1); y <= Math.max(y0, y1); y++)
        for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) setRoad(s, x, y, { free: true });
    }
    for (const [type, x, y] of START.buildings) placeBuilding(s, type, x, y, { free: true });
  }
  refresh(s);
  return s;
}

/** Rebuild the lookups that are not saved. Call after load. */
export function hydrate(s) {
  s.byId = new Map();
  for (const b of s.buildings) s.byId.set(b.id, b);
  s.cById = new Map();
  for (const c of s.citizens) s.cById.set(c.id, c);
  for (const c of s.tourists) s.cById.set(c.id, c);
  s.hhById = new Map();
  for (const h of s.households) s.hhById.set(h.id, h);
  s.vById = new Map();
  for (const v of s.vehicles) s.vById.set(v.id, v);
  s.pathCache = { ver: -1, map: new Map(), old: new Map() }; // walk and plan paths, keyed by roadVer
  s.driveCache = { ver: -1, map: new Map(), old: new Map() }; // drive paths, keyed by roadVer and trafficVer
  s.busCache = null; // bus route cache
  s.derived = null;
  return s;
}

export function blankDay() {
  return { tourists: 0, exports: 0, sales: 0, bonus: 0, cars: 0, wages: 0, rent: 0, upkeep: 0, fares: 0, imports: 0, space: 0, arrivals: 0, departures: 0, pension: 0, gifts: 0, upgrades: 0 };
}

export const nowDay = (s) => Math.floor(s.min / DAY);
export const hourOf = (s) => (s.min % DAY) / 60;

export function logEvent(s, key, p = {}) {
  s.log.push({ m: Math.floor(s.min), key, p });
  if (s.log.length > 80) s.log.splice(0, s.log.length - 80);
}

// ---- Placement -------------------------------------------------------------------------------

export function sizeOf(type) {
  return BUILDINGS[type]?.size || [1, 1];
}

/** Why a building cannot go here, or null. Returns a copy key. */
export function blockReason(s, type, x, y, { free = false } = {}) {
  const def = BUILDINGS[type];
  if (!Object.hasOwn(BUILDINGS, type) || def.cat === 'road') return 'err.unknown';
  if (!Number.isInteger(x) || !Number.isInteger(y)) return 'err.edge';
  if (!free && def.rank > s.rank) return 'err.rank';
  if (!free && def.cat === 'landmark') return 'err.landmark';
  const [w, h] = sizeOf(type);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const gx = x + i, gy = y + j;
    if (!inGrid(gx, gy)) return 'err.edge';
    if (!free && !inFrame(gx, gy)) return 'err.edge';
    const k = idx(gx, gy);
    if (s.bld[k]) return 'err.taken';
    if (s.road[k] && !(free && def.cat === 'landmark')) return 'err.road';
    const t = s.terrain[k];
    if (isWaterT(t)) return 'err.water';
    if (def.sand && t !== T.SAND) return 'err.sand';
  }
  if (def.unique && s.buildings.some((b) => b.type === type)) return 'err.onlyOne';
  // The mill clears its own tile. Count only the forest that will remain.
  if (def.forest && forestNear(s, x, y) - Number(s.terrain[idx(x, y)] === T.FOREST) < MILL_FOREST.min) return 'err.forest';
  if (!free && s.fund < def.cost) return 'err.fund';
  return null;
}

/** Forest tiles within MILL_FOREST.r of a tile. */
export function forestNear(s, x, y) {
  const r = MILL_FOREST.r;
  let n = 0;
  for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) {
    if (inGrid(x + i, y + j) && s.terrain[idx(x + i, y + j)] === T.FOREST) n++;
  }
  return n;
}

export function placeBuilding(s, type, x, y, { free = false, locked = false } = {}) {
  const why = blockReason(s, type, x, y, { free });
  if (why) return { ok: false, why };
  const def = BUILDINGS[type];
  const [w, h] = sizeOf(type);
  const b = {
    id: s.nextId++,
    type,
    x,
    y,
    w,
    h,
    door: -1,
    locked,
    built: free ? -1e6 : s.min,
    workers: [],
    units: def.units ? new Array(def.units).fill(0) : null,
    stock: {},
    out: 0,
    present: 0, // workers in the building and their skill: work.js keeps these current
    skillSum: 0,
    led: blankLedger(),
    prev: blankLedger(),
    served: 0,
    missed: 0,
    lastMiss: null,
    powered: true,
    combos: [],
    boats: [],
    guests: [],
    queue: [],
    inbound: {}, // goods on trucks driving here
  };
  s.buildings.push(b);
  s.byId.set(b.id, b);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const k = idx(x + i, y + j);
    s.bld[k] = b.id;
    if (s.terrain[k] === T.FOREST && type !== 'tree') s.terrain[k] = T.GRASS;
  }
  if (def.walk) s.roadVer++; // people can cross it, so walking paths change
  if (!free) {
    s.fund -= def.cost;
    logEvent(s, 'log.built', { type });
  }
  refresh(s);
  return { ok: true, b };
}

export function blankLedger() {
  return { sales: 0, bonus: 0, wages: 0, upkeep: 0, exports: 0, imports: 0, rent: 0, fares: 0 };
}

const editable = (x, y) => Number.isInteger(x) && Number.isInteger(y) && inGrid(x, y) && inFrame(x, y);

export function roadReason(s, x, y) {
  if (!editable(x, y)) return 'err.edge';
  const k = idx(x, y);
  if (s.bld[k]) return 'err.taken';
  if (s.road[k] === R.ROAD) return 'err.already';
  if (s.road[k]) return 'err.track';
  const t = s.terrain[k];
  if (t === T.SEA || t === T.DEEP) return 'err.water';
  if (s.fund < roadCost(s, x, y)) return 'err.fund';
  return null;
}

export const bridgeCost = BUILDINGS.road.cost * 5;

export function roadCost(s, x, y) {
  return s.terrain[idx(x, y)] === T.RIVER ? bridgeCost : BUILDINGS.road.cost;
}

export function setRoad(s, x, y, { free = false } = {}) {
  const why = free ? null : roadReason(s, x, y);
  if (why) return { ok: false, why };
  const k = idx(x, y);
  if (!free) s.fund -= roadCost(s, x, y);
  if (s.terrain[k] === T.FOREST) s.terrain[k] = T.GRASS;
  s.road[k] = R.ROAD;
  s.roadVer++;
  if (!free) refresh(s);
  return { ok: true };
}

/** Clear an avenue back to a plain road. Nothing is paid back, as with any demolish. */
export function clearAvenue(s, x, y) {
  const k = idx(x, y);
  if (!editable(x, y) || !s.ave?.[k]) return { ok: false, why: 'err.nothing' };
  delete s.ave[k];
  s.roadVer++;
  refresh(s);
  return { ok: true };
}

/** Can an avenue go here? On a road it is an upgrade; on free land it lays the road too. */
export function avenueReason(s, x, y) {
  if (!editable(x, y)) return 'err.edge';
  const k = idx(x, y);
  if (s.rank < BUILDINGS.avenue.rank) return 'err.rank';
  if (s.ave?.[k]) return 'err.alreadyAvenue';
  if (s.road[k] !== R.ROAD) {
    const why = roadReason(s, x, y);
    if (why && why !== 'err.fund') return why;
  }
  if (s.fund < avenueCost(s, x, y)) return 'err.fund';
  return null;
}

export function avenueCost(s, x, y) {
  return BUILDINGS.avenue.cost + (s.road[idx(x, y)] === R.ROAD ? 0 : roadCost(s, x, y));
}

export const isAvenue = (s, k) => Boolean(s.ave?.[k]);

export function setAvenue(s, x, y, { free = false } = {}) {
  const why = free ? null : avenueReason(s, x, y);
  if (why) return { ok: false, why };
  const k = idx(x, y);
  if (!free) s.fund -= avenueCost(s, x, y);
  if (s.road[k] !== R.ROAD) setRoad(s, x, y, { free: true });
  (s.ave ||= {})[k] = 1;
  s.roadVer++;
  if (!free) refresh(s);
  return { ok: true };
}

/** Use the same refusal for the clear preview and the confirmed action. */
export function clearReason(s, x, y) {
  if (!editable(x, y)) return 'err.edge';
  const b = buildingAt(s, x, y);
  if (b) return BUILDINGS[b.type].cat === 'landmark' ? 'err.landmark' : null;
  return s.road[idx(x, y)] === R.ROAD ? null : 'err.nothing';
}

export function demolish(s, x, y) {
  const why = clearReason(s, x, y);
  if (why) return { ok: false, why };
  const k = idx(x, y);
  const id = s.bld[k];
  if (id) {
    const b = s.byId.get(id);
    removeBuilding(s, b);
    logEvent(s, 'log.demolished', { type: b.type });
    refresh(s, BUILDINGS[b.type].walk ? new Set(footprint(b)) : null, b.id);
    return { ok: true };
  }
  s.road[k] = 0;
  if (s.ave) delete s.ave[k];
  delete s.flow[k];
  delete s.traffic[k];
  s.roadVer++;
  refresh(s, new Set([k]));
  return { ok: true };
}

function crosses(leg, removed) {
  if (!removed) return false;
  for (let i = leg.i; i < leg.pts.length; i++) {
    const [x, y] = leg.pts[i];
    if (removed.has(tileAt(x, y))) return true;
  }
  return false;
}

// Only scan active trips on a cut or a changed entrance. An edit can affect
// the ground under a mover, the remaining path, or just its destination.
function repairTrips(s, removed, changed) {
  for (const a of s.movers || []) {
    const trip = a.trip;
    if (!trip) continue;
    for (let i = trip.li; i < trip.legs.length; i++) {
      const leg = trip.legs[i];
      if (leg.m !== 'walk') continue;
      const dest = trip.legs[i + 1]?.from ?? trip.to;
      if (i === trip.li && removed?.has(tileAt(a.x, a.y))) {
        onNetwork(s, a, walkable);
        leg.cut = true;
      } else if (!s.byId.has(trip.to) || changed?.has(dest) || crosses(leg, removed)) leg.cut = true;
    }
  }
  for (const v of s.vehicles) {
    if (v.dead || (v.kind !== 'car' && v.kind !== 'truck' && v.kind !== 'bus')) continue;
    const displaced = removed?.has(tileAt(v.x, v.y));
    if (displaced && onNetwork(s, v, drivable) < 0) { v.dead = true; continue; }
    if (v.kind === 'bus') {
      if (displaced || (v.join && crosses(v, removed))) v.cut = true;
      continue; // the whole loop is repaired in stepBuses
    }
    const trip = v.kind === 'car' ? s.cById.get(v.pax)?.trip : null;
    const dest = trip ? trip.to : v.back ? v.home : v.dest;
    if (!displaced && !changed?.has(dest) && !crosses(v, removed)) continue;
    const goal = s.byId.get(dest);
    const path = goal && findPath(s, tileAt(v.x, v.y), goal.door, driveMode(v.hh || v.home));
    if (!path) { v.dead = true; continue; }
    followRoad(v, path);
    if (trip) trip.legs[trip.li].path = path;
  }
}

function removeBuilding(s, b) {
  settleWork(s); // pay the workers up to now, while their job still exists
  for (let j = 0; j < b.h; j++) for (let i = 0; i < b.w; i++) s.bld[idx(b.x + i, b.y + j)] = 0;
  s.buildings.splice(s.buildings.indexOf(b), 1);
  s.byId.delete(b.id);
  // People who worked here lose the job. People inside step out onto the street.
  // People who lived here must leave town.
  // Find one exit while the lot is empty, before a paused rebuild can cover it.
  const [cx, cy] = b.door >= 0 ? tileCenter(b.door) : center(b);
  const exit = { x: cx, y: cy };
  // A lot fenced in by other buildings has no clear way out. Its people go home,
  // or to the station for tourists and residents of this building, as on load.
  const shut = b.door < 0 && streetOf(s, exit) < 0;
  const station = shut && s.buildings.find((x) => x.type === 'station');
  for (const a of s.citizens.concat(s.tourists)) {
    if (a.job === b.id) changeJob(a, 0);
    if (a.school === b.id) { a.school = 0; delete a.schoolGap; }
    if (a.here === b.id) {
      settle(s, a);
      a.here = 0;
      a.x = exit.x;
      a.y = exit.y;
      if (shut) a.here = (s.byId.get(s.hhById.get(a.hh)?.home) || station)?.id || 0;
      a.act = { k: 'idle', until: s.min };
      if (s.heap && !a.trip) schedule(s, a);
    }
  }
  if (s.heap) placeAll(s);
  for (const h of s.households) if (h.home === b.id) { h.home = 0; h.leaving = true; }
  for (const v of s.vehicles) {
    if (v.home === b.id) v.dead = true;
    if (v.kind === 'truck' && v.dest === b.id && !v.back) v.dead = true;
  }
  s.roadVer++;
}

/** The sheet lists every blocker. An attempted purchase returns the first. */
export function landmarkBlockers(s, b) {
  if (!b?.locked || BUILDINGS[b.type].cat !== 'landmark') return ['err.nothing'];
  const def = BUILDINGS[b.type], out = [];
  if (def.rank > s.rank) out.push('err.rank');
  if (b.door < 0) out.push('why.noRoad');
  if (s.fund < def.cost) out.push('err.fund');
  return out;
}

export function openLandmark(s, id) {
  const b = s.buildings.find((x) => x.type === id);
  const [why] = landmarkBlockers(s, b);
  if (why) return { ok: false, why };
  const def = BUILDINGS[id];
  s.fund -= def.cost;
  b.locked = false;
  b.built = s.min;
  if (id === 'airstrip') for (let j = 0; j < b.h; j++) s.road[idx(b.x + 1, b.y + j)] = R.RUNWAY;
  logEvent(s, 'log.opened', { type: id });
  refresh(s);
  return { ok: true };
}

// ---- Derived fields --------------------------------------------------------------------------

/** Recompute doors, power, appeal and combos. Cheap enough to run after every edit. */
export function refresh(s, removed = null, demolished = null) {
  settleWork(s); // pay up to the edit: a door, combo or power change applies from now on
  let changed = demolished ? new Set([demolished]) : null;
  for (const b of s.buildings) {
    const door = findDoor(s, b);
    if (b.door >= 0 && door !== b.door) (changed ??= new Set()).add(b.id);
    b.door = door;
  }
  if (changed || removed) repairTrips(s, removed, changed);
  const homes = s.appeal ? s.buildings.filter((b) => b.units) : [];
  const before = homes.map((h) => appealOf(s, h));
  computePower(s);
  computeAppeal(s);
  computeCombos(s);
  settleAppeal(s, homes, before);
  s.derived = { ver: (s.derived?.ver || 0) + 1 };
}

/**
 * Home appeal below 30 pulls health down (body.js). Residents of a home whose appeal changed
 * there are settled on the old appeal, so the edit applies from now on and not back to their last
 * settle, and the waiting ones get a new wake time, as a loaded copy would compute it.
 */
function settleAppeal(s, homes, before) {
  const old = new Map();
  homes.forEach((h, i) => {
    const now = appealOf(s, h);
    if (now !== before[i] && (now < 30 || before[i] < 30)) old.set(h.id, before[i]);
  });
  if (!old.size) return;
  const moved = [];
  s._apOld = old;
  for (const c of s.citizens) {
    const hh = s.hhById.get(c.hh);
    if (!hh || !old.has(hh.home)) continue;
    settle(s, c);
    moved.push(c);
  }
  delete s._apOld;
  for (const c of moved) if (!c.trip && s.wakeTok?.has(c.id)) schedule(s, c);
}

/**
 * Does the building have the staff it needs right now? One rule for every building:
 * a `crew` building runs while it has hired workers; any other building with jobs serves
 * only while a worker is inside.
 */
export function staffed(b) {
  const def = BUILDINGS[b.type];
  if (!def.jobs) return true;
  return def.crew ? b.workers.length > 0 : b.present > 0;
}

export function footprint(b) {
  const out = [];
  for (let j = 0; j < b.h; j++) for (let i = 0; i < b.w; i++) out.push(idx(b.x + i, b.y + j));
  return out;
}

/** The road tile a building opens onto. Front sides (+y, +x) first, as they face the viewer. */
export function findDoor(s, b) {
  const ring = [];
  for (let i = 0; i < b.w; i++) ring.push([b.x + i, b.y + b.h]);
  for (let j = 0; j < b.h; j++) ring.push([b.x + b.w, b.y + j]);
  for (let i = 0; i < b.w; i++) ring.push([b.x + i, b.y - 1]);
  for (let j = 0; j < b.h; j++) ring.push([b.x - 1, b.y + j]);
  for (const [x, y] of ring) if (inGrid(x, y) && s.road[idx(x, y)] === R.ROAD) return idx(x, y);
  return -1;
}

export function center(b) {
  return [b.x + b.w / 2, b.y + b.h / 2];
}

export function inPowerRange(plant, b) {
  const [px, py] = center(plant), [cx, cy] = center(b);
  return Math.hypot(px - cx, py - cy) <= BUILDINGS.power.radius;
}

export function computePower(s) {
  // a plant with no road is not running: the sheet says so, and nothing gets its power
  const plants = s.buildings.filter((b) => b.type === 'power' && b.door >= 0 && staffed(b));
  for (const b of s.buildings) {
    const def = BUILDINGS[b.type];
    if (!def.power) { b.powered = true; continue; }
    b.powered = plants.some((p) => inPowerRange(p, b));
  }
}

/** 1 where a tile of `set` lies within Chebyshev distance r. Two separable max passes. */
function nearField(s, set, r) {
  const row = new Uint8Array(N * N), out = new Uint8Array(N * N);
  for (let y = 0; y < N; y++) {
    let last = -1e9;
    const hit = new Int32Array(N).fill(-1e9);
    for (let x = 0; x < N; x++) { if (set(s.terrain[idx(x, y)])) last = x; hit[x] = last; }
    let next = 1e9;
    for (let x = N - 1; x >= 0; x--) {
      if (set(s.terrain[idx(x, y)])) next = x;
      row[idx(x, y)] = x - hit[x] <= r || next - x <= r ? 1 : 0;
    }
  }
  for (let x = 0; x < N; x++) {
    let last = -1e9;
    const hit = new Int32Array(N).fill(-1e9);
    for (let y = 0; y < N; y++) { if (row[idx(x, y)]) last = y; hit[y] = last; }
    let next = 1e9;
    for (let y = N - 1; y >= 0; y--) {
      if (row[idx(x, y)]) next = y;
      out[idx(x, y)] = y - hit[y] <= r || next - y <= r ? 1 : 0;
    }
  }
  return out;
}

function computeAppeal(s) {
  const ap = s.appeal || (s.appeal = new Array(N * N).fill(0));
  const isForest = (t) => t === T.FOREST;
  const water = nearField(s, isWaterT, APPEAL.water[0]);
  const forest = nearField(s, isForest, APPEAL.forest[0]);
  const acc = new Float32Array(N * N);
  for (let k = 0; k < N * N; k++) acc[k] = APPEAL.base + water[k] * APPEAL.water[1] + forest[k] * APPEAL.forest[1];
  // each source stamps its own radius
  for (const b of s.buildings) {
    const src = APPEAL[b.type];
    if (!src || b.locked) continue;
    const [cx, cy] = center(b);
    const [r, amt] = src;
    for (let y = Math.max(0, Math.floor(cy - r - 1)); y <= Math.min(N - 1, Math.ceil(cy + r)); y++) {
      for (let x = Math.max(0, Math.floor(cx - r - 1)); x <= Math.min(N - 1, Math.ceil(cx + r)); x++) {
        const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy);
        if (d <= r) acc[idx(x, y)] += amt * (1 - (d / (r + 1)) * 0.6);
      }
    }
  }
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const k = idx(x, y);
    ap[k] = inFrame(x, y) ? Math.max(0, Math.min(100, Math.round(acc[k]))) : 0;
  }
}

const GARDEN = COMBOS.find((c) => c.id === 'garden');

export function appealOf(s, b) {
  let sum = 0;
  for (let j = 0; j < b.h; j++) for (let i = 0; i < b.w; i++) sum += s.appeal[idx(b.x + i, b.y + j)];
  let a = sum / (b.w * b.h);
  if (b.combos.includes('garden') && GARDEN.to.includes(b.type)) a += GARDEN.appeal;
  a += upBonus(b, 'appeal');
  return Math.min(100, Math.round(a));
}

/**
 * Noise at a home from the traffic on the road tiles beside it: NOISE.per for each unit of load
 * over TRAFFIC.free, up to NOISE.max. It follows the hourly traffic measure. It is a mood part of
 * the residents (people.js), so the town's appeal and the health that follows it do not change.
 */
export function noiseOf(s, b) {
  const tr = s.traffic;
  if (!tr || !b.units) return 0;
  let sum = 0;
  for (let j = -1; j <= b.h; j++) for (let i = -1; i <= b.w; i++) {
    const side = (i === -1 || i === b.w) !== (j === -1 || j === b.h); // beside it, not at a corner
    if (!side) continue;
    const x = b.x + i, y = b.y + j;
    if (!inGrid(x, y)) continue;
    const k = idx(x, y);
    if (s.road[k] !== R.ROAD) continue;
    // an avenue measures traffic per lane, and its vehicles go faster: the noise is of
    // every vehicle that passes in the hour, so an avenue is louder than a road at the same tint
    const load = (tr[k] || 0) * (s.ave?.[k] ? AVENUE.lanes * AVENUE.speed : 1);
    if (load > TRAFFIC.free) sum += load - TRAFFIC.free;
  }
  return Math.min(NOISE.max, Math.round(sum * NOISE.per));
}

function computeCombos(s) {
  for (const b of s.buildings) {
    b.combos = [];
    if (b.locked) continue;
    const near = new Set();
    for (let j = -1; j <= b.h; j++) for (let i = -1; i <= b.w; i++) {
      const x = b.x + i, y = b.y + j;
      if (!inGrid(x, y)) continue;
      const o = s.bld[idx(x, y)];
      if (o && o !== b.id) near.add(s.byId.get(o).type);
    }
    for (const c of COMBOS) {
      if ((b.type === c.a && near.has(c.b)) || (b.type === c.b && near.has(c.a))) b.combos.push(c.id);
    }
  }
}

// ---- Levels ----------------------------------------------------------------------------------

export const lvOf = (b) => b.lv || 1;

// which catalog field makes a bonus fit a building
const UP_FITS = { jobs: 'fee', rate: 'makes', sales: 'price', fun: 'fun', heal: 'heal', learn: 'seats', rooms: 'rooms', appeal: 'units', attraction: 'attraction' };

/** The level bonus of a building for `key` (see UPGRADE), or 0 where it does not fit. */
export function upBonus(b, key) {
  const lv = lvOf(b);
  if (lv <= 1) return 0;
  const def = BUILDINGS[b.type];
  const fits = def[UP_FITS[key]];
  if (!fits || (key === 'rate' && b.type === 'pier')) return 0;
  return (lv - 1) * UPGRADE[key];
}

/** A sale bonus for each worker in after the first, where the building has `upsell`. */
export function staffBonus(b) {
  const u = BUILDINGS[b.type].upsell;
  return u ? u * Math.max(0, (b.present || 0) - 1) : 0;
}

export const upkeepFor = (b) => (BUILDINGS[b.type].upkeep || 0) * (1 + UPGRADE.upkeep * (lvOf(b) - 1));
export const roomsOf = (b) => (BUILDINGS[b.type].rooms || 0) + upBonus(b, 'rooms');

/** The cost of the next level, or null at the top or for a building without levels. */
export function upgradeCost(b) {
  const next = lvOf(b) + 1;
  if (!UPGRADABLE.has(b.type) || next > UPGRADE.max) return null;
  return Math.round(BUILDINGS[b.type].cost * UPGRADE.cost[next]);
}

/** Why the building cannot rise a level now, as a copy key, or null. */
export function upgradeReason(s, b) {
  const cost = upgradeCost(b);
  if (cost == null) return 'err.maxLevel';
  if (b.locked || b.door < 0) return 'why.noRoad';
  if (UPGRADE.rank[lvOf(b) + 1] > s.rank) return 'err.rank';
  if (s.fund < cost) return 'err.fund';
  return null;
}

export function upgradeBuilding(s, id) {
  const b = s.byId.get(id);
  if (!b) return { ok: false, why: 'err.nothing' };
  const why = upgradeReason(s, b);
  if (why) return { ok: false, why, rank: UPGRADE.rank[lvOf(b) + 1] };
  const cost = upgradeCost(b);
  // A new learning bonus starts now, not at the start of this class.
  if (BUILDINGS[b.type].seats) settleClass(s, b);
  const oldAppeal = b.units ? appealOf(s, b) : null;
  s.fund -= cost;
  b.lv = lvOf(b) + 1;
  if (b.units) settleAppeal(s, [b], [oldAppeal]);
  s.day.upgrades = (s.day.upgrades || 0) + cost;
  logEvent(s, 'log.upgraded', { type: b.type, lv: b.lv });
  s.events?.push({ e: 'emote', id: b.id, k: 'star' });
  return { ok: true };
}

/** Only the types in a combo's `to` list get its bonus. */
export function comboBonus(b, key) {
  let v = 0;
  for (const id of b.combos) {
    const c = COMBOS.find((x) => x.id === id);
    if (c && c[key] && c.to.includes(b.type)) v += c[key];
  }
  return v;
}

export function neighborsOf(k) {
  const x = tx(k), y = ty(k);
  return DIRS.map(([dx, dy]) => [x + dx, y + dy]).filter(([a, b]) => inGrid(a, b)).map(([a, b]) => idx(a, b));
}

export function buildingAt(s, x, y) {
  if (!inGrid(x, y)) return null;
  const id = s.bld[idx(x, y)];
  return id ? s.byId.get(id) : null;
}

export function byType(s, type) {
  return s.buildings.filter((b) => b.type === type && !b.locked);
}
