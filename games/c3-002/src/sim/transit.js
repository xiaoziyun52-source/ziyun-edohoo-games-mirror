// Everything with wheels, hulls or wings. Vehicles carry real people and real goods:
// a truck moves stock between buildings, the train takes exports out and brings people in.
import { AVENUE, BUILDINGS, BUS, EXPORT_PRICE, GOODS, IMPORT_PRICE, STATION_FLEET, MIN_PER_TICK, N, SHOP_CAP, SPEED, TIMETABLE, TOURISTS, TRAFFIC, TRAIN_LOAD, TRUCK_LOAD, YARD_CAP } from './catalog.js';
import { advance, canWalk, drivable, driveMode, findPath, followRoad, idx, isJunction, onNetwork, pathCost, tileAt, tileCenter } from './grid.js';
import { MAP } from './map.js';
import { chance, hashStr, rand, randInt } from './rng.js';
import { hourOf, logEvent, staffed, upBonus } from './world.js';
import { fleetOf, holdOf } from './economy.js';
import { spaceAttraction, stepSpace } from './space.js';
import { newTourist, pull, removeAgent, rewalk, spawnHousehold, vacancies, walkLen } from './people.js';

export { fleetOf };

const ROAD_KINDS = new Set(['car', 'truck', 'bus']);

/** The timetable hour that starts now, or undefined. `last` keeps one start per hour. */
function due(s, type, last) {
  const h = hourOf(s);
  const t = TIMETABLE[type].find((x) => h >= x && h < x + 0.05);
  return t !== undefined && last !== Math.floor(s.min / 60) ? t : undefined;
}

export const timetable = (type) => TIMETABLE[type] || null;

function addVehicle(s, v) {
  v.id = s.nextId++;
  s.vehicles.push(v);
  s.vById.set(v.id, v);
  return v;
}

const ptsOf = (path) => path.map(tileCenter);

// ---- Cars ------------------------------------------------------------------------------------

export function callCar(s, a, leg) {
  const pts = ptsOf(leg.path);
  const v = addVehicle(s, { kind: 'car', pts, i: 1, x: pts[0][0], y: pts[0][1], pax: a.id, hh: a.hh, wait: 0 });
  leg.vid = v.id;
  a.x = v.x;
  a.y = v.y;
}

// ---- Trucks ----------------------------------------------------------------------------------

export function accepts(b, good) {
  const def = BUILDINGS[b.type];
  if (b.locked || b.door < 0) return false;
  if (b.type === 'station') return true;
  return Boolean(def.takes?.includes(good) || def.uses === good);
}

export const shelfOf = (b) => BUILDINGS[b.type].shelf || SHOP_CAP;
const yardLoad = (b) => GOODS.reduce((n, g) => n + (b.stock[g] || 0) + ((b.inbound || {})[g] || 0), 0);

/** Where a producer's truck should go. Space already promised to trucks on the road counts as used. */
function truckTarget(s, from, good) {
  let best = null, bestScore = Infinity, full = false;
  for (const b of s.buildings) {
    if (b === from || !accepts(b, good)) continue;
    const have = (b.stock[good] || 0) + ((b.inbound || {})[good] || 0);
    if (b.type !== 'station' && have + TRUCK_LOAD > shelfOf(b)) { full = true; continue; }
    if (b.type === 'station' && yardLoad(b) + TRUCK_LOAD > YARD_CAP) { full = true; continue; }
    const p = findPath(s, from.door, b.door, driveMode(from.id));
    if (!p) continue;
    const score = pathCost(s, p) + (b.type === 'station' ? 30 : (have / shelfOf(b)) * 25);
    if (score < bestScore) { bestScore = score; best = b; }
  }
  return { dest: best, full };
}

function dispatchTrucks(s) {
  const late = hourOf(s) >= 16;
  const onRoad = new Map();
  for (const v of s.vehicles) if (v.kind === 'truck') onRoad.set(v.home, (onRoad.get(v.home) || 0) + 1);
  for (const b of s.buildings) {
    const def = BUILDINGS[b.type];
    if (!def.makes || b.door < 0) continue;
    // all trucks out, or too little to send: nothing is stuck, so an old sign goes
    if ((onRoad.get(b.id) || 0) >= fleetOf(b) || (b.out < TRUCK_LOAD && !(late && b.out >= 3))) { b.stuckGood = false; continue; }
    const { dest, full } = truckTarget(s, b, def.makes);
    if (!dest) { b.stuckGood = full ? 'full' : 'none'; continue; }
    b.stuckGood = false;
    const load = Math.min(b.out, TRUCK_LOAD);
    b.out -= load;
    if (!dest.inbound) dest.inbound = {};
    dest.inbound[def.makes] = (dest.inbound[def.makes] || 0) + load;
    const pts = ptsOf(findPath(s, b.door, dest.door, driveMode(b.id)));
    const v = addVehicle(s, { kind: 'truck', pts, i: 1, x: pts[0][0], y: pts[0][1], home: b.id, dest: dest.id, good: def.makes, load, back: false, wait: 0 });
    onRoad.set(b.id, (onRoad.get(b.id) || 0) + 1);
  }
  // goods the train brought wait at the station for a truck to the makers
  const st = s.buildings.find((b) => b.type === 'station');
  if (!st?.imports || st.door < 0) return;
  for (const good of Object.keys(st.imports)) {
    while (st.imports[good] >= 1 && (onRoad.get(st.id) || 0) < STATION_FLEET) {
      const { dest } = truckTarget(s, st, good);
      if (!dest) break;
      const load = Math.min(st.imports[good], TRUCK_LOAD);
      st.imports[good] -= load;
      dest.inbound[good] = (dest.inbound[good] || 0) + load;
      const pts = ptsOf(findPath(s, st.door, dest.door, driveMode(st.id)));
      addVehicle(s, { kind: 'truck', pts, i: 1, x: pts[0][0], y: pts[0][1], home: st.id, dest: dest.id, good, load, back: false, wait: 0 });
      onRoad.set(st.id, (onRoad.get(st.id) || 0) + 1);
    }
  }
}

/**
 * When the train comes in, it brings what the makers need and the town cannot give: their empty
 * shelf space, less what the town's own producers hold and what already waits at the station.
 * Only makers with workers count. The town pays IMPORT_PRICE a unit, from the fund.
 */
function importGoods(s, st) {
  for (const good of Object.keys(IMPORT_PRICE)) {
    let room = 0, local = 0;
    for (const b of s.buildings) {
      const def = BUILDINGS[b.type];
      if (b.locked || b.door < 0) continue;
      if (def.uses === good && b.workers.length) room += shelfOf(b) - (b.stock[good] || 0) - (b.inbound[good] || 0);
      if (def.makes === good) local += b.out;
    }
    const waiting = st.imports?.[good] || 0;
    const n = Math.min(TRAIN_LOAD, Math.floor(room - local - waiting));
    const cost = n * IMPORT_PRICE[good];
    if (n < TRUCK_LOAD || s.fund < cost) continue;
    st.imports ||= {};
    st.imports[good] = waiting + n;
    s.fund -= cost;
    st.led.imports += cost;
    s.day.imports += cost;
    logEvent(s, 'log.imported', { n, amt: Math.round(cost) });
  }
}

function release(s, v) {
  const dest = s.byId.get(v.dest);
  if (dest?.inbound) dest.inbound[v.good] = Math.max(0, (dest.inbound[v.good] || 0) - v.load);
}

function truckArrived(s, v) {
  const home = s.byId.get(v.home);
  if (!v.back) {
    const dest = s.byId.get(v.dest);
    release(s, v);
    if (dest) {
      dest.stock[v.good] = (dest.stock[v.good] || 0) + v.load;
      s.events?.push({ e: 'deliver', id: dest.id, good: v.good, n: v.load });
    }
    v.load = 0;
    v.back = true;
    v.held = 0;
    const p = home && dest && findPath(s, tileAt(v.x, v.y), home.door, driveMode(home.id));
    if (!p) return (v.dead = true);
    followRoad(v, p);
    return;
  }
  v.dead = true;
}

// ---- Buses -----------------------------------------------------------------------------------

// A map edit can change the loop between the last tick and a paused save.
// Only detours need its identity. Compute it once per route, shared by all buses.
const loopHash = (route) => route.hash ??= hashStr(JSON.stringify(route.pts));

/** Older saves tracked passengers on the bus but kept each rider's
 * coordinates at the boarding stop. Discard stale seats on load. */
export function restoreRiders(s) {
  const seated = new Set();
  for (const bus of s.vehicles) {
    if (bus.kind !== 'bus') continue;
    // Early saves kept a full copy of the loop on every detour.
    if (bus.join?.loop) bus.join = { at: bus.join.at, hash: hashStr(JSON.stringify(bus.join.loop)) };
    bus.pax = bus.pax.filter(({ id }) => {
      const a = s.cById.get(id);
      const leg = a?.trip?.legs[a.trip.li];
      if (leg?.st !== 'ride' || leg.done || seated.has(id) || (leg.vid && leg.vid !== bus.id)) return false;
      seated.add(id);
      if (!leg.vid) {
        leg.vid = bus.id;
        a.x = bus.x;
        a.y = bus.y;
      }
      return true;
    });
  }
  for (const a of s.movers) {
    const leg = a.trip.legs[a.trip.li];
    if (leg.st === 'ride' && !leg.done && !seated.has(a.id)) rewalk(s, a);
  }
}

/** A short loop from the depot through the connected stops and back. */
export function busRoute(s) {
  // refresh() bumps derived.ver after every map edit, so it covers stops, doors and roads
  const key = (s.derived?.ver || 0) + ':' + s.roadVer;
  if (s.busCache?.key === key) return s.busCache.route;
  const route = buildRoute(s);
  s.busCache = { key, route };
  return route;
}

/**
 * The order the buses visit the stops: a short loop from the depot and back, whatever order the
 * player built them in. Nearest stop first by driving cost, then 2-opt swaps while the loop gets
 * shorter. Deterministic: ties go to the lower tile index. Stops with no road from the depot are
 * left out.
 */
function stopOrder(s, depotDoor, doors) {
  doors.sort((p, q) => p - q);
  const nodes = [depotDoor, ...doors];
  const cost = nodes.map((a) => nodes.map((b) => {
    if (a === b) return 0;
    const p = findPath(s, a, b, 'plan');
    return p ? pathCost(s, p, 'plan') : Infinity;
  }));
  let order = [];
  const left = doors.map((_, i) => i + 1);
  for (let cur = 0; left.length;) {
    let best = -1;
    for (let i = 0; i < left.length; i++) if (cost[cur][left[i]] < (best < 0 ? Infinity : cost[cur][left[best]])) best = i;
    if (best < 0) break;
    cur = left.splice(best, 1)[0];
    order.push(cur);
  }
  const loop = (o) => { let c = 0, p = 0; for (const j of o) { c += cost[p][j]; p = j; } return c + cost[p][0]; };
  let len = loop(order);
  for (let improved = true; improved;) {
    improved = false;
    for (let i = 0; i < order.length - 1; i++) for (let j = i + 1; j < order.length; j++) {
      const o = [...order.slice(0, i), ...order.slice(i, j + 1).reverse(), ...order.slice(j + 1)];
      const l = loop(o);
      if (l < len - 1e-9) { order = o; len = l; improved = true; }
    }
  }
  return order.map((i) => nodes[i]);
}

function buildRoute(s) {
  const depot = s.buildings.find((b) => b.type === 'depot' && b.door >= 0);
  if (!depot) return null;
  // Opposite sides of one street share a pickup. Keep all stop IDs so
  // existing riders and queues still work when another stop is added.
  const groups = new Map();
  for (const stop of s.buildings) {
    if (stop.type !== 'busstop' || stop.door < 0) continue;
    if (!groups.has(stop.door)) groups.set(stop.door, []);
    groups.get(stop.door).push(stop.id);
  }
  if (groups.size < 2) return null;
  const pts = [tileCenter(depot.door)];
  const stopsAt = new Map(), index = new Map();
  let prev = depot.door;
  function visit(door) {
    const path = findPath(s, prev, door, 'plan');
    if (!path) return;
    for (let j = 1; j < path.length; j++) pts.push(tileCenter(path[j]));
    const ids = groups.get(door);
    if (ids) {
      stopsAt.set(pts.length - 1, ids);
      for (const id of ids) index.set(id, pts.length - 1);
    }
    prev = door;
  }
  for (const door of stopOrder(s, depot.door, [...groups.keys()].filter((d) => d !== depot.door))) visit(door);
  // The depot is served on return. Index zero is never reached in motion.
  visit(depot.door);
  if (stopsAt.size < 2) return null;
  const len = pts.length - 1; // the first and last point are the same
  // ticks a bus takes round the loop: slower in junctions, and a stop at each bus stop
  let tiles = 0;
  for (let i = 1; i <= len; i++) {
    const k = tileAt(...pts[i]);
    const ave = s.ave?.[k];
    tiles += (ave ? 1 / AVENUE.speed : 1) / (isJunction(s, k) ? (ave ? AVENUE.junctionSlow : TRAFFIC.junctionSlow) : 1);
  }
  const lap = tiles / SPEED.bus + stopsAt.size * BUS_DWELL;
  const stops = Array.from(stopsAt.values(), (ids) => s.byId.get(ids[0]));
  return { pts, stops, stopsAt, index, len, lap, buses: Math.min(BUS.max, Math.ceil(len / BUS.spacing)), depot: depot.id };
}

function busesRunning(s, route) {
  const depot = s.byId.get(route.depot);
  if (!depot) return false;
  const h = hourOf(s);
  const [a, b] = BUILDINGS.depot.hours;
  return h >= a && h < b && staffed(depot);
}

const BUS_DWELL = 10; // ticks a bus waits at a stop

/** Minutes between buses at a stop. */
export function headway(route) {
  return (route.lap / route.buses) * MIN_PER_TICK;
}

/** Should this trip use the bus? It must take fewer than `limit` ticks. Returns the stops and the two walks, or null. */
export function busPlan(s, from, to, limit) {
  const route = busRoute(s);
  if (!route || !busesRunning(s, route)) return null;
  let best = null;
  const { stops } = route;
  const near = (b, list) => list.map((st) => ({ st, d: walkLen(s, b, st) })).filter((o) => o.d <= 10).sort((p, q) => p.d - q.d).slice(0, 3);
  const nearA = near(from, stops), nearB = near(to, stops);
  for (const A of nearA) for (const B of nearB) {
    if (A.st === B.st) continue;
    let ride = route.index.get(B.st.id) - route.index.get(A.st.id);
    if (ride < 0) ride += route.len;
    // walk to and from the stops, wait half a headway, ride
    const wait = route.lap / route.buses / 2;
    const ticks = (A.d + B.d) / SPEED.walk + wait + (ride / route.len) * route.lap;
    if (!best || ticks < best.ticks) best = { a: A.st, b: B.st, ticks };
  }
  if (!best || best.ticks > limit) return null;
  return {
    a: best.a,
    b: best.b,
    walkA: findPath(s, from.door, best.a.door, 'walk'),
    walkB: findPath(s, best.b.door, to.door, 'walk'),
  };
}

const samePts = (a, b) => a && b && a.length === b.length && a.every((p, i) => p[0] === b[i][0] && p[1] === b[i][1]);

function matchesLoop(bus, route) {
  if (!bus.join) return bus.pts === route.pts || samePts(bus.pts, route.pts);
  const { at, hash, _loop } = bus.join;
  if (_loop) return _loop === route.pts || samePts(_loop, route.pts);
  // Check a restored detour on its first tick, after any further paused edits.
  // Even an old index-only save must meet the loop at the end of the detour.
  const point = route.pts[at], end = bus.pts.at(-1);
  return point && end && point[0] === end[0] && point[1] === end[1] && (!hash || hash === loopHash(route));
}

// The nearest point may be across a river or behind a building. Drive to
// it on the road network. All points on a loop belong to one component.
function rejoin(s, bus, route) {
  const from = onNetwork(s, bus, drivable);
  if (from < 0) return false;
  // A change farther down the line need not interrupt the current edge.
  const prev = bus.pts[bus.i - 1], next = bus.pts[bus.i];
  if (!bus.cut && prev && next) {
    for (let i = 1; i <= route.len; i++) {
      const a = route.pts[i - 1], b = route.pts[i];
      if (prev[0] === a[0] && prev[1] === a[1] && next[0] === b[0] && next[1] === b[1]) {
        bus.pts = route.pts;
        bus.i = i;
        delete bus.join;
        return true;
      }
    }
  }
  let best = 1, distance = Infinity, alignment = -Infinity;
  for (let i = 1; i <= route.len; i++) {
    const [x, y] = route.pts[i], [nx, ny] = route.pts[i === route.len ? 1 : i + 1];
    const d = (bus.x - x) ** 2 + (bus.y - y) ** 2;
    const dot = (nx - x) * (bus.dx || 0) + (ny - y) * (bus.dy || 0);
    if (d < distance || (d === distance && dot > alignment)) {
      best = i; distance = d; alignment = dot;
    }
  }
  const path = findPath(s, from, tileAt(...route.pts[best]), 'plan');
  if (!path) return false;
  followRoad(bus, path);
  if (path.length === 1) bus.i = 0; // service the stop even if already there
  bus.join = { at: best, hash: loopHash(route), _loop: route.pts };
  bus.dwell = 0;
  return true;
}

function stepBuses(s) {
  const route = busRoute(s);
  const buses = s.vehicles.filter((v) => v.kind === 'bus' && !v.dead);
  if (!route) { for (const b of buses) b.dead = true; return; }
  for (const bus of buses) {
    if (bus.cut || !matchesLoop(bus, route)) {
      if (!rejoin(s, bus, route)) bus.dead = true;
      delete bus.cut;
    } else if (bus.join) {
      bus.join.hash ??= loopHash(route);
      bus.join._loop = route.pts;
    } else bus.pts = route.pts; // a save can contain a different copy of the same loop
  }
  // a new bus leaves the depot when the last one is a fair share of the loop ahead
  const gap = route.len / route.buses;
  if (busesRunning(s, route) && buses.length < route.buses && buses.every((b) => b.i > gap || b.lap > 0)) {
    const dwell = route.stopsAt.has(route.len) ? BUS_DWELL : 0;
    addVehicle(s, { kind: 'bus', pts: route.pts, i: 1, x: route.pts[0][0], y: route.pts[0][1], home: route.depot, pax: [], dwell, wait: 0, lap: 0 });
  }
}

function busAtStop(s, bus, route) {
  const at = bus.i - 1;
  const ids = route.stopsAt.get(at);
  if (!ids) return;
  // A rider stays on board if the origin closes. A lost destination
  // means getting out at the next stop and walking from that street.
  const stay = [];
  for (const p of bus.pax) {
    const a = s.cById.get(p.id);
    const leg = a?.trip?.legs[a.trip.li];
    if (leg?.st !== 'ride' || leg.done || (leg.vid && leg.vid !== bus.id)) continue;
    const target = s.byId.has(a.trip.to) ? route.index.get(p.to) : null;
    if (target != null && target !== at) { stay.push(p); continue; }
    a.x = bus.x;
    a.y = bus.y;
    leg.done = true;
    leg.held = Math.round(((bus.held || 0) - (p.h || 0)) * MIN_PER_TICK);
    const walk = a.trip.legs[a.trip.li + 1];
    if (target == null || !walk || tileAt(...walk.pts[0]) !== tileAt(bus.x, bus.y)) rewalk(s, a);
  }
  bus.pax = stay;
  bus.dwell = BUS_DWELL;
  if (busesRunning(s, route)) boardWaiting(s, bus, ids);
}

function boardWaiting(s, bus, ids) {
  if (!ids) return;
  for (const id of ids) {
    const stop = s.byId.get(id);
    if (stop.queue.length && bus.pax.length < BUS.cap) boardStop(s, bus, stop);
  }
}

function boardStop(s, bus, stop) {
  const depot = s.byId.get(bus.home);
  const left = [];
  for (const id of stop.queue) {
    const a = s.cById.get(id);
    const leg = a?.trip?.legs[a.trip.li];
    if (leg?.st !== 'wait' || leg.from !== stop.id) continue;
    if (bus.pax.length >= BUS.cap) { left.push(id); continue; }
    leg.st = 'ride';
    leg.vid = bus.id;
    bus.pax.push({ id, to: leg.to, h: bus.held || 0 });
    // riders who cannot pay ride free; the fund only gets fares that someone paid
    const hh = a.kind === 'res' ? s.hhById.get(a.hh) : null;
    let paid = false;
    if (hh && hh.wallet >= BUS.fare) { hh.wallet -= BUS.fare; paid = true; }
    else if (a.kind === 'tour' && a.budget - a.spent >= BUS.fare) { a.spent += BUS.fare; paid = true; }
    if (!paid) continue;
    s.fund += BUS.fare;
    s.day.fares += BUS.fare;
    if (depot) depot.led.fares += BUS.fare;
  }
  stop.queue = left;
}

/** Agents waiting at a stop give up after a while and walk. They wait one headway and a margin. */
export function busWait(s, a, leg) {
  const stop = s.byId.get(leg.from);
  const route = busRoute(s);
  if (!stop || !route || !s.byId.has(a.trip.to) || !route.index.has(leg.from) || !route.index.has(leg.to) ||
      stop.door !== tileAt(a.x, a.y) || route.index.get(leg.from) === route.index.get(leg.to)) {
    return giveUpBus(s, a, leg);
  }
  if (leg.st === 'go') {
    stop.queue.push(a.id);
    leg.st = 'wait';
    leg.t0 = s.min;
  }
  if (leg.st === 'wait' && s.min - leg.t0 > headway(route) + BUS.patience) giveUpBus(s, a, leg);
}

function giveUpBus(s, a, leg) {
  const stop = s.byId.get(leg.from);
  if (stop) stop.queue = stop.queue.filter((id) => id !== a.id);
  rewalk(s, a);
}

// ---- Road movement and queues ----------------------------------------------------------------

// Look in both the current tile and the one just ahead. Keep the inside
// lane until the vehicle being passed is clear, even across tile boundaries.
function blocked(s, v, buckets, here) {
  const dx = v.dx || 0, dy = v.dy || 0;
  const ahead = tileAt(v.x + dx * 0.62, v.y + dy * 0.62);
  const two = s.ave?.[here] && s.ave?.[ahead];
  let outer = false, inner = false, beside = false;
  for (let i = 0; i < (ahead === here ? 1 : 2); i++) {
    const list = buckets.get(i ? ahead : here);
    if (!list) continue;
    for (const o of list) {
      if (o === v || (o.dx || 0) * dx + (o.dy || 0) * dy < 0.7) continue;
      const gap = (o.x - v.x) * dx + (o.y - v.y) * dy;
      if (gap > 0.05 && gap < 0.62) {
        if (!two) return true;
        if (o.passing) inner = true;
        else outer = true;
      } else if (!o.passing && gap <= 0.05 && gap > -0.62) beside = true;
    }
  }
  if (outer && inner) return true;
  v.passing = !!(two && !inner && (outer || (beside && v.passing)));
  return false;
}

/** Are all available lanes held by stopped vehicles heading the same way? */
function queued(list, v, lanes) {
  if (!list) return false;
  let outer = false, inner = false;
  for (const o of list) {
    if (o === v || !o.wait) continue;
    if ((o.dx || 0) * (v.dx || 0) + (o.dy || 0) * (v.dy || 0) <= 0.7) continue;
    if (o.passing) inner = true;
    else outer = true;
    if (lanes === 1 || (inner && outer)) return true;
  }
  return false;
}

/**
 * A vehicle about to enter a junction waits while a vehicle drives across it the other way, and
 * while the way out is queued, so it does not block the junction. It waits at most
 * `TRAFFIC.yieldMax` ticks at a time, so two junctions can never hold each other for long.
 */
function yields(s, v, here, buckets, sp) {
  if (v.i >= v.pts.length || (v.yw || 0) >= TRAFFIC.yieldMax) return false;
  const next = idx(Math.floor(v.pts[v.i][0]), Math.floor(v.pts[v.i][1]));
  if (next === here || !isJunction(s, next)) return false;
  // only when the next step would cross into it: the vehicle stops at the line, not a tile away
  const [px, py] = v.pts[v.i];
  if (Math.hypot(px - v.x, py - v.y) > 0.5 + sp + 1e-6) return false;
  // through traffic on an avenue goes first: only side streets give way
  const through = s.ave?.[here] && s.ave?.[next];
  const list = through ? null : buckets.get(next);
  if (list) for (const o of list) {
    // a stopped vehicle, or one that has not moved yet, does not cross
    if (o === v || o.wait || !(o.dx || o.dy)) continue;
    const dot = (o.dx || 0) * (v.dx || 0) + (o.dy || 0) * (v.dy || 0);
    if (Math.abs(dot) < 0.7) return true;
  }
  if (v.i + 1 < v.pts.length) {
    const out = idx(Math.floor(v.pts[v.i + 1][0]), Math.floor(v.pts[v.i + 1][1]));
    if (queued(buckets.get(out), v, s.ave?.[out] ? AVENUE.lanes : 1)) return true;
  }
  return false;
}

// Keep the start of the last tick for drawing, even when several ticks run in one frame.
// One reusable record per vehicle, outside the save. Waiting and dwelling also start a new tick.
const roadStarts = new WeakMap();
export const previousRoadPosition = (v) => roadStarts.get(v);

function stepRoad(s) {
  const buckets = new Map();
  for (const v of s.vehicles) {
    if (!ROAD_KINDS.has(v.kind) || !v.pts || v.dead) continue;
    const k = idx(Math.floor(v.x), Math.floor(v.y));
    if (!buckets.has(k)) buckets.set(k, []);
    buckets.get(k).push(v);
  }
  const route = busRoute(s);
  const flow = s.flow || (s.flow = {});
  for (const v of s.vehicles) {
    if (!ROAD_KINDS.has(v.kind) || !v.pts || v.dead) continue;
    const here = idx(Math.floor(v.x), Math.floor(v.y));
    const ave = Boolean(s.ave?.[here]);
    let start = roadStarts.get(v);
    if (!start) roadStarts.set(v, start = {});
    start.x = v.x; start.y = v.y; start.i = v.i;
    start.pts = v.pts; start.passing = v.passing; start.roadVer = s.roadVer;
    // an avenue has two lanes each way: a vehicle fills half of it
    flow[here] = (flow[here] || 0) + (ave ? 1 / AVENUE.lanes : 1);
    if (v.kind === 'bus') {
      if (v.dwell > 0) {
        if (busesRunning(s, route)) boardWaiting(s, v, route.stopsAt.get(v.i === 1 ? route.len : v.i - 1));
        v.dwell--;
        continue;
      }
      if (!v.join && v.i === 1 && v.lap && !busesRunning(s, route)) { v.dead = true; continue; }
    }
    if (v.i < v.pts.length) {
      const [px, py] = v.pts[v.i];
      const L = Math.hypot(px - v.x, py - v.y);
      if (L > 1e-6) { v.dx = (px - v.x) / L; v.dy = (py - v.y) / L; }
    }
    const junction = isJunction(s, here);
    const slow = junction ? (ave ? AVENUE.junctionSlow : TRAFFIC.junctionSlow) : 1;
    const sp = SPEED[v.kind] * (s.weather === 'rain' || s.weather === 'storm' ? 0.85 : 1) * (ave ? AVENUE.speed : 1) * slow;
    // a vehicle held for a long time drives on: a gridlock always clears in the end
    const yielding = yields(s, v, here, buckets, sp);
    if ((yielding || blocked(s, v, buckets, here)) && v.wait < 60) {
      v.wait++;
      v.yw = yielding ? (v.yw || 0) + 1 : 0;
      // a queue at the end of the trip (a busy door) is not road traffic
      if (v.i < v.pts.length - 2) v.held = (v.held || 0) + 1;
      if (v.kind === 'truck' && v.held * MIN_PER_TICK >= TRAFFIC.lateTruck) {
        const home = s.byId.get(v.home);
        if (home) home.jamAt = s.min;
      }
      continue;
    }
    v.wait = 0;
    v.yw = 0;
    // time lost to a slow junction counts as time held in traffic
    if (junction && v.i < v.pts.length - 2) v.held = (v.held || 0) + 1 - slow;
    let hitStop = false;
    // A bus can carry the rest of a step across an ordinary tile, just
    // like the other vehicles. Only a stop or the end of a detour halts it.
    advance(v, v.pts, sp, v.kind === 'bus' && !v.join ? (i) => (hitStop = route.stopsAt.has(i)) : null);
    if (v.kind === 'car') {
      const a = s.cById.get(v.pax);
      if (a) { a.x = v.x; a.y = v.y; }
    }
    if (v.kind === 'bus') {
      for (const p of v.pax) {
        const a = s.cById.get(p.id);
        if (a) { a.x = v.x; a.y = v.y; }
      }
      if (v.join) {
        if (v.i < v.pts.length) continue;
        v.pts = v.join._loop;
        v.i = v.join.at + 1;
        hitStop = true;
        delete v.join;
      }
      if (hitStop && route) busAtStop(s, v, route);
      if (v.i >= v.pts.length) { v.i = 1; v.x = v.pts[0][0]; v.y = v.pts[0][1]; v.lap++; }
      continue;
    }
    if (v.i >= v.pts.length) arrived(s, v);
  }
}

function arrived(s, v) {
  if (v.kind === 'truck') return truckArrived(s, v);
  if (v.kind === 'car') {
    const a = s.cById.get(v.pax);
    const leg = a?.trip?.legs[a.trip.li];
    if (leg && leg.m === 'car') {
      leg.done = true;
      leg.held = Math.round((v.held || 0) * MIN_PER_TICK);
      a.x = v.x;
      a.y = v.y;
    }
    v.arrived = true;
    v.dead = true;
  }
}

// ---- Train -----------------------------------------------------------------------------------

const TRAIN_STOP = MAP.railEnd + 0.4; // the front of the engine
export const TRAIN_CARS = 4;

function stepTrain(s) {
  const station = s.buildings.find((b) => b.type === 'station');
  let train = s.vehicles.find((v) => v.kind === 'train');
  if (!train) {
    if (due(s, 'station', s.lastTrain) !== undefined) {
      s.lastTrain = Math.floor(s.min / 60);
      train = addVehicle(s, { kind: 'train', x: -6, y: MAP.railRow + 0.5, phase: 'in', dwell: 0, v: SPEED.train, cargo: 0 });
    }
    return;
  }
  if (train.phase === 'in') {
    const left = TRAIN_STOP - train.x;
    const sp = Math.max(0.03, Math.min(SPEED.train, left * 0.04));
    train.x += sp;
    train.dx = 1;
    if (left <= 0.02) {
      train.x = TRAIN_STOP;
      train.phase = 'dwell';
      train.dwell = 120;
      trainArrives(s, station, train);
    }
  } else if (train.phase === 'dwell') {
    if (--train.dwell <= 0) {
      trainDeparts(s, station, train);
      train.phase = 'out';
    }
  } else {
    const gone = TRAIN_STOP - train.x;
    train.x -= Math.min(SPEED.train, 0.02 + gone * 0.03);
    train.dx = -1;
    if (train.x < -8) train.dead = true;
  }
}

function attractionScore(s) {
  let a = 0;
  for (const b of s.buildings) if (!b.locked && b.door >= 0) a += (BUILDINGS[b.type].attraction || 0) + upBonus(b, 'attraction');
  return a + spaceAttraction(s);
}

function bringTourists(s, terminal, mul) {
  const A = attractionScore(s);
  if (A <= 0) return 0;
  const weather = s.weather === 'rain' ? 0.6 : s.weather === 'storm' ? 0.2 : 1;
  const n = Math.round(Math.min(TOURISTS.perTrain, A * TOURISTS.perAttraction) * (0.35 + s.fame / 100) * (0.6 + rand(s) * 0.6) * mul * weather);
  for (let i = 0; i < n; i++) newTourist(s, terminal);
  return n;
}

function trainArrives(s, station, train) {
  if (!station) return;
  train.cargo = GOODS.reduce((n, g) => n + (station.stock[g] || 0), 0);
  s.events?.push({ e: 'train' });
  // nobody gets off at a station without a road into town
  if (station.door < 0) return;
  importGoods(s, station);
  let moved = 0;
  const vac = vacancies(s).filter(([home]) => canWalk(s, station.door, home.door));
  const p = pull(s);
  for (let k = 0; k < 3 && vac.length; k++) {
    if (!chance(s, p)) continue;
    const [home, unit] = vac.splice(Math.floor(rand(s) * vac.length), 1)[0];
    spawnHousehold(s, home, unit, station);
    moved++;
    s.day.arrivals++;
  }
  if (moved) logEvent(s, moved === 1 ? 'log.arrivedOne' : 'log.arrived', { n: moved });
  const t = bringTourists(s, station, 1);
  if (t) logEvent(s, t === 1 ? 'log.tourist' : 'log.tourists', { n: t, via: 'station' });
}

/** Split the train's room between the goods in the yard: an equal share each, then the rest by value. */
export function trainShares(stock) {
  const take = {};
  let room = TRAIN_LOAD;
  let left = GOODS.filter((g) => (stock[g] || 0) > 0);
  while (room > 0 && left.length) {
    const share = Math.max(1, Math.floor(room / left.length));
    for (const g of left) {
      const n = Math.min(share, (stock[g] || 0) - (take[g] || 0), room);
      take[g] = (take[g] || 0) + n;
      room -= n;
    }
    left = left.filter((g) => (stock[g] || 0) - take[g] > 0);
    if (left.length && room > 0 && room < left.length) {
      // fewer units of room than goods: the most valuable go first
      for (const g of left.sort((a, b) => EXPORT_PRICE[b] - EXPORT_PRICE[a]).slice(0, room)) take[g]++;
      room = 0;
    }
  }
  return take;
}

function trainDeparts(s, station, train) {
  if (!station) return;
  board(s, station);
  // each good gets a fair share of the train; the rest waits in the yard
  let pay = 0;
  const take = trainShares(station.stock);
  for (const g of GOODS) {
    const n = take[g] || 0;
    pay += n * EXPORT_PRICE[g];
    station.stock[g] = (station.stock[g] || 0) - n;
  }
  pay = Math.round(pay);
  if (pay > 0) {
    s.fund += pay;
    station.led.exports += pay;
    s.day.exports += pay;
    logEvent(s, 'log.exported', { amt: pay });
    s.events?.push({ e: 'sale', id: station.id, amt: pay });
  }
}

/** Everyone waiting in a terminal leaves town. */
function board(s, term) {
  for (const id of term.queue.slice()) {
    const a = s.cById.get(id);
    if (!a) continue;
    if (a.kind === 'tour') s.fame = Math.min(100, s.fame + Math.max(-1, Math.min(2, a.sat * 0.4)));
    else s.day.departures++;
    removeAgent(s, a);
  }
  term.queue = [];
}

// ---- Boats -----------------------------------------------------------------------------------

function berth(k) {
  const d = MAP.pierDeck;
  return [d.x1 + 0.2 - k * 1.6, d.y + (k % 2 ? 1.35 : -0.35)];
}

const SEA_OUT = (y) => [N + 4, y];

function stepBoats(s) {
  const pier = s.buildings.find((b) => b.type === 'pier');
  if (!pier) return;
  const def = BUILDINGS.pier;
  while (pier.boats.length < def.boats) {
    const k = pier.boats.length;
    const [x, y] = berth(k);
    pier.boats.push({ k, st: 'dock', x, y, t: 0, dx: 1, dy: 0, catch: 0 });
  }
  const h = hourOf(s);
  for (const bt of pier.boats) {
    const [bx, by] = berth(bt.k);
    if (bt.st === 'dock') {
      const crew = pier.present > bt.k;
      // a full yard keeps the boats in: the catch would have nowhere to go
      if (crew && pier.door >= 0 && pier.out < holdOf(pier) && h >= 5 && h < 13 && s.weather !== 'storm' && (bt.t || 0) <= s.min) {
        bt.st = 'out';
        bt.pts = [[MAP.pierDeck.x1 + 2.2, by], [MAP.pierDeck.x1 + 4, by + (bt.k ? 1.5 : -0.5)], SEA_OUT(by + (bt.k ? 2 : -1))];
        bt.i = 0;
      }
    } else if (bt.st === 'out' || bt.st === 'back') {
      if (sail(bt, bt.st === 'out' ? SPEED.boat : SPEED.boat * 0.9)) {
        if (bt.st === 'out') { bt.st = 'fish'; bt.t = s.min + 150 + randInt(s, 0, 60); }
        else {
          bt.st = 'dock';
          bt.x = bx; bt.y = by;
          pier.out += bt.catch;
          s.events?.push({ e: 'catch', id: pier.id, n: bt.catch });
          bt.catch = 0;
          bt.t = s.min + 60;
        }
      }
    } else if (bt.st === 'fish') {
      if (s.min >= bt.t || s.weather === 'storm') {
        const skill = 1 + (pier.present ? 0.1 : 0);
        bt.catch = Math.round((14 + rand(s) * 8) * skill * (s.weather === 'storm' ? 0.4 : 1));
        bt.st = 'back';
        bt.pts = [[MAP.pierDeck.x1 + 4, by + (bt.k ? 1.5 : -0.5)], [MAP.pierDeck.x1 + 2.2, by], [bx, by]];
        bt.i = 0;
      }
    }
  }
}

const sail = (bt, sp) => advance(bt, bt.pts, sp);

// ---- Ferry -----------------------------------------------------------------------------------

function stepFerry(s) {
  const term = s.buildings.find((b) => b.type === 'ferry');
  if (!term || term.locked) return;
  let f = s.vehicles.find((v) => v.kind === 'ferry');
  const dock = [MAP.ferryDeck.x1 + 1.3, MAP.ferryDeck.y + 0.5];
  if (!f) {
    if (due(s, 'ferry', s.lastFerry) !== undefined && term.door >= 0 && staffed(term) && s.weather !== 'storm') {
      s.lastFerry = Math.floor(s.min / 60);
      f = addVehicle(s, { kind: 'ferry', x: N + 6, y: dock[1], phase: 'in', dwell: 0, dx: -1, dy: 0, pts: [[dock[0] + 3, dock[1]], dock], i: 0 });
    }
    return;
  }
  if (f.phase === 'in') {
    if (sail(f, SPEED.ferry)) {
      f.phase = 'dwell';
      f.dwell = 100;
      s.runs.ferry = (s.runs.ferry || 0) + 1;
      const n = term.door >= 0 ? bringTourists(s, term, 1.3) : 0;
      if (n) logEvent(s, n === 1 ? 'log.tourist' : 'log.tourists', { n, via: 'ferry' });
    }
  } else if (f.phase === 'dwell') {
    if (--f.dwell <= 0) {
      board(s, term);
      f.phase = 'out';
      f.pts = [[dock[0] + 3, dock[1]], [N + 8, dock[1]]];
      f.i = 0;
    }
  } else if (sail(f, SPEED.ferry)) f.dead = true;
}

// ---- Plane -----------------------------------------------------------------------------------

function stepPlane(s) {
  const strip = s.buildings.find((b) => b.type === 'airstrip');
  if (!strip || strip.locked) return;
  let p = s.vehicles.find((v) => v.kind === 'plane');
  const rx = strip.x + 1.5, y0 = strip.y, y1 = strip.y + strip.h;
  if (!p) {
    if (due(s, 'airstrip', s.lastPlane) !== undefined && strip.door >= 0 && staffed(strip) && s.weather !== 'storm') {
      s.lastPlane = Math.floor(s.min / 60);
      // approach from up-right, along the runway
      p = addVehicle(s, { kind: 'plane', x: rx, y: y0 - 34, z: 70, phase: 'land', dwell: 0, dx: 0, dy: 1, sp: 0.2 });
    }
    return;
  }
  if (p.phase === 'land') {
    const touch = y0 + 0.8;
    if (p.y < touch) {
      p.y += p.sp;
      p.z = Math.max(0, 70 * ((touch - p.y) / 34));
    } else {
      p.z = 0;
      p.sp = Math.max(0.03, p.sp * 0.985);
      p.y += p.sp;
      if (p.y >= y1 - 1.6) {
        p.phase = 'dwell';
        p.dwell = 120;
        s.runs.airstrip = (s.runs.airstrip || 0) + 1;
        const n = strip.door >= 0 ? bringTourists(s, strip, 1.6) : 0;
        if (n) logEvent(s, n === 1 ? 'log.tourist' : 'log.tourists', { n, via: 'airstrip' });
      }
    }
  } else if (p.phase === 'dwell') {
    if (--p.dwell <= 0) { board(s, strip); p.phase = 'turn'; p.t = 0; }
  } else if (p.phase === 'turn') {
    p.t++;
    p.dy = -1;
    if (p.t > 20) { p.phase = 'roll'; p.sp = 0.03; }
  } else if (p.phase === 'roll') {
    p.sp = Math.min(0.24, p.sp * 1.03 + 0.002);
    p.y -= p.sp;
    if (p.y < y0 + 3) p.z += (y0 + 3 - p.y) * 0.9;
    if (p.y < y0 - 40) p.dead = true;
  }
}

// ---- Tick ------------------------------------------------------------------------------------

export function stepTransit(s, tickNo) {
  // On the hour mark too: moving dispatch off it (10 mod 20) cost the bot's towns up to five
  // days to rank 3, for a small cut in the cost of one tick an hour.
  if (tickNo % 20 === 0) dispatchTrucks(s);
  stepBuses(s);
  stepRoad(s);
  stepTrain(s);
  stepBoats(s);
  stepFerry(s);
  stepPlane(s);
  stepSpace(s);
  for (let i = s.vehicles.length - 1; i >= 0; i--) {
    const v = s.vehicles[i];
    if (!v.dead) continue;
    if (v.kind === 'truck') {
      const h = s.byId.get(v.home);
      if (!v.back && v.load > 0) {
        // the truck never arrived: free the space it held and return the goods
        release(s, v);
        if (h?.type === 'station') h.imports[v.good] = (h.imports[v.good] || 0) + v.load;
        else if (h) h.out += v.load;
      }
    }
    // riders of a vehicle that stops early get out and walk the rest of the way
    const riders = v.kind === 'bus' ? v.pax.map((p) => p.id) : v.kind === 'car' && !v.arrived ? [v.pax] : [];
    for (const id of riders) {
      const a = s.cById.get(id);
      const leg = a?.trip?.legs[a.trip.li];
      if (leg?.m !== v.kind || leg.done || (leg.vid && leg.vid !== v.id)) continue;
      a.x = v.x;
      a.y = v.y;
      rewalk(s, a);
    }
    s.vehicles.splice(i, 1);
    s.vById.delete(v.id);
  }
}
