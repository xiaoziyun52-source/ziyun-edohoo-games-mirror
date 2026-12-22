// The orchestrator. Fixed step: the same ticks always give the same town, whatever the frame rate.
import { BUILDINGS, DAY, GOODS, MIN_PER_TICK, N, RANKS, SPEEDS, TICK } from './catalog.js';
import { dailyClose, holdOf, morning, workTick } from './economy.js';
import { decide, hourly, moodSlice, removeAgent, spawnHousehold, stepTrip, vacancies } from './people.js';
import { eatAtHome, settle } from './body.js';
import { fillLife } from './life.js';
import { dueAgents, initSched, schedule } from './sched.js';
import { settleWork } from './work.js';
import { rand } from './rng.js';
import { restoreRiders, stepTransit } from './transit.js';
import { blankSpace } from './space.js';
import { blankDay, blankLedger, createWorld, hydrate, refresh, SAVE_VERSION } from './world.js';
import { START } from './map.js';
import { rollTraffic, streetOf } from './grid.js';

export const MAX_TICKS_PER_FRAME = 120;

export function newGame(seed = 1) {
  const s = createWorld(seed);
  s.space = blankSpace();
  const vac = vacancies(s);
  for (let i = 0; i < START.households && vac.length; i++) {
    const [home, unit] = vac.splice(Math.floor(rand(s) * vac.length), 1)[0];
    spawnHousehold(s, home, unit);
  }
  prepare(s);
  morning(s);
  return s;
}

/** Make a fresh or loaded state ready to run. */
export function prepare(s) {
  s.events = [];
  s.tickNo = s.tickNo || 0;
  s.acc = 0;
  initSched(s);
  return s;
}

/**
 * Advance real time. Returns the events of this frame (sales, deliveries, rank ups).
 * `over()` (optional) says when the frame has spent its time on the sim: then the ticks still due
 * are dropped and only the part of the next tick stays, so a slow phone runs the town slower at
 * rush hour instead of dropping frames, and never falls further behind. At least one tick runs.
 * The town stays the same tick for tick: the budget only changes how many ticks a frame runs.
 */
export function step(s, dtReal, over = null) {
  s.events = [];
  s.acc += Math.min(Math.max(dtReal || 0, 0), 0.25) * s.speed;
  let n = 0;
  while (s.acc >= TICK && n < MAX_TICKS_PER_FRAME) {
    tick(s);
    s.acc -= TICK;
    n++;
    if (over && s.acc >= TICK && over()) { s.acc %= TICK; break; }
  }
  if (n >= MAX_TICKS_PER_FRAME) s.acc = 0;
  return s.events;
}

const due = [], done = [];

/**
 * One agent that the tick looks at: a mover takes a step; a woken agent eats if it is hungry
 * at home and chooses what to do next when its act is over. Returns true if it left town.
 */
export function stepMover(s, a) {
  stepTrip(s, a);
  return !!a.gone;
}

export function wakeAgent(s, a) {
  if (a.trip || a.gone) return !!a.gone;
  eatAtHome(s, a);
  if (s.min >= a.act.until) decide(s, a);
  if (!a.trip && !a.gone && !s.wakeTok.has(a.id)) schedule(s, a);
  return !!a.gone;
}

/** Step every agent on a trip, then wake the agents that are due. Returns the agents that left. */
export function stepAgents(s, gone) {
  dueAgents(s, due); // popped before anyone moves: a trip that ends now waits for the next tick
  const ms = s.movers;
  let ended = false;
  for (let i = 0; i < ms.length; i++) {
    const a = ms[i];
    if (!a.trip) { ended = true; continue; }
    if (stepMover(s, a)) gone.push(a);
    if (!a.trip) ended = true;
  }
  if (ended) s.movers = ms.filter((a) => a.trip);
  for (const a of due) if (wakeAgent(s, a)) gone.push(a);
  return gone;
}

export function tick(s) {
  const before = s.min;
  s.min += MIN_PER_TICK;
  s.tickNo++;
  const dtH = MIN_PER_TICK / 60;
  workTick(s, dtH);
  done.length = 0;
  stepAgents(s, done);
  for (const a of done) removeAgent(s, a);
  stepTransit(s, s.tickNo);
  moodSlice(s);
  const hb = Math.floor(before / 60), ha = Math.floor(s.min / 60);
  if (ha !== hb) {
    settleWork(s);
    rollTraffic(s, 60 / MIN_PER_TICK);
    hourly(s);
    if (ha % 24 === 5) morning(s);
  }
  if (Math.floor(before / DAY) !== Math.floor(s.min / DAY)) dailyClose(s);
  // step() hands events to the frame and clears them; a headless run that calls tick() alone
  // must not keep them forever
  if (s.events.length > 4096) s.events.length = 0;
}

// ---- Save ------------------------------------------------------------------------------------

// Top-level fields of `s` that are rebuilt on load. The scheduler's lists are rebuilt by
// initSched in prepare(). A nested object with the same key names keeps them.
const SKIP = new Set(['byId', 'cById', 'hhById', 'vById', 'events', 'derived', 'acc', 'appeal', 'pathCache', 'driveCache', 'busCache', 'memberCache', 'movers', 'heap', 'wakeTok', 'tok', 'atWork', 'atSchool', 'inside', 'inAt']);

/** A key that starts with `_` is a cache on a nested object (a bus's `join._loop`): never saved. */
export function serialize(s) {
  return JSON.stringify(s, function (k, v) {
    if ((this === s && SKIP.has(k)) || k[0] === '_') return undefined;
    return v === Infinity ? '__inf' : v;
  });
}

const isArr = (a, n = -1) => Array.isArray(a) && (n < 0 || a.length === n);

/** Check the shape of a loaded state and fill fields that older saves lack. Throws if broken. */
export function validate(s, ended = new Set()) {
  if (!s || typeof s !== 'object') throw new Error('save: not an object');
  if (s.v !== SAVE_VERSION) throw new Error('save: version');
  for (const k of ['terrain', 'road', 'bld']) if (!isArr(s[k], N * N)) throw new Error('save: ' + k);
  for (const k of ['buildings', 'households', 'citizens', 'tourists', 'vehicles']) if (!isArr(s[k])) throw new Error('save: ' + k);
  for (const k of ['min', 'fund', 'rank', 'nextId', 'rng']) if (!Number.isFinite(s[k])) throw new Error('save: ' + k);
  if (!s.buildings.some((b) => b.type === 'station')) throw new Error('save: no station');
  s.log = isArr(s.log) ? s.log : [];
  s.history = isArr(s.history) ? s.history : [];
  s.goals = isArr(s.goals) ? s.goals : [];
  s.day = { ...blankDay(), ...(s.day || {}) };
  s.runs = s.runs || {};
  s.space = { ...blankSpace(), ...(s.space || {}) };
  s.wishes = isArr(s.wishes) ? s.wishes : [];
  s.fame = Number.isFinite(s.fame) ? s.fame : 10;
  s.weather = s.weather || 'sun';
  // a rank outside the table keeps the town: clamp it to the nearest real rank
  if (!RANKS.some((r) => r.id === s.rank)) s.rank = Math.max(RANKS[0].id, Math.min(RANKS.at(-1).id, Math.round(s.rank)));
  s.speed = SPEEDS.includes(s.speed) ? s.speed : 1;
  s.roadVer = s.roadVer || 0;
  delete s.jam; // older saves kept jam marks that nothing read
  for (const k of ['flow', 'traffic', 'ave']) if (!s[k] || typeof s[k] !== 'object' || Array.isArray(s[k])) s[k] = {};
  s.trafficVer = Number.isFinite(s.trafficVer) ? s.trafficVer : 0;
  for (const b of s.buildings) {
    const def = BUILDINGS[b.type];
    if (!def?.size || def.size[0] !== b.w || def.size[1] !== b.h ||
        !Number.isInteger(b.x) || !Number.isInteger(b.y) || b.x < 0 || b.y < 0 ||
        b.x + b.w > N || b.y + b.h > N) throw new Error('save: building');
    for (const k of ['workers', 'boats', 'guests', 'queue', 'combos']) if (!isArr(b[k])) b[k] = [];
    for (const k of ['stock', 'inbound']) if (!b[k] || typeof b[k] !== 'object') b[k] = {};
    for (const g of GOODS) if (b.stock[g] != null && !Number.isFinite(b.stock[g])) b.stock[g] = 0;
    b.led = { ...blankLedger(), ...(b.led || {}) };
    // older saves piled thousands of units in a yard; the yard now holds holdOf(b).
    // A yard in this version tops out near holdOf(b), so the clamp only touches old saves.
    if (BUILDINGS[b.type]?.makes && Number.isFinite(b.out) && b.out > holdOf(b) * 2) b.out = holdOf(b);
    b.prev = { ...blankLedger(), ...(b.prev || {}) };
    b.out = Number.isFinite(b.out) ? b.out : 0;
    if (b.imports && typeof b.imports !== 'object') b.imports = {};
  }
  for (const a of s.citizens.concat(s.tourists)) {
    // a trip with no current leg ends where the agent stands; the rest of the town loads
    if (a.trip && (!Array.isArray(a.trip.legs) || !a.trip.legs[a.trip.li])) {
      a.trip = null;
      a.stuck = null;
      a.act = { k: 'idle', until: s.min };
      ended.add(a.id);
    }
    if (!a.need) a.need = { food: 60, rest: 60, fun: 50, health: 80 };
    if (!a.act) a.act = { k: 'idle', until: s.min };
    if (!Number.isFinite(a.x)) a.x = 0;
    if (!Number.isFinite(a.y)) a.y = 0;
    if (!Number.isFinite(a.bt)) a.bt = s.min;
  }
  if (ended.size) {
    s.vehicles = s.vehicles.filter((v) => v.kind !== 'car' || !ended.has(v.pax));
    for (const hh of s.households) if (ended.has(hh.shopper)) hh.shopper = 0;
    for (const b of s.buildings) if (b.queue.length) b.queue = b.queue.filter((id) => !ended.has(id));
  }
  for (const c of s.citizens) fillLife(c);
  // a car from an older save counts its days from the load
  for (const hh of s.households) if (hh.car && !Number.isFinite(hh.carDay)) hh.carDay = Math.floor(s.min / DAY);
  return s;
}

export function deserialize(text) {
  const ended = new Set();
  const s = validate(JSON.parse(text, (k, v) => (v === '__inf' ? Infinity : v)), ended);
  hydrate(s);
  refresh(s);
  // Resolve locations after doors and lookups exist, before rebuilding occupancy and wakes.
  if (ended.size) {
    const station = s.buildings.find((b) => b.type === 'station');
    for (const id of ended) {
      const a = s.cById.get(id);
      if (s.byId.has(a.here)) continue;
      settle(s, a);
      a.here = 0;
      if (streetOf(s, a) < 0) {
        const home = s.byId.get(s.hhById.get(a.hh)?.home);
        a.here = (home || station).id;
      }
    }
  }
  prepare(s);
  restoreRiders(s);
  return s;
}
