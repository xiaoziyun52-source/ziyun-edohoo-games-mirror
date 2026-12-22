// Residents, households and tourists: who they are, what they choose to do next, and what
// happens when they arrive. Every trip is a real walk, ride or drive on the map.
import { BUILDINGS, DAY, FAMILY_NAMES, FIRST_NAMES, MIN_PER_TICK, NIGHT, PEOPLE, SPACE, SPEED, TRAFFIC } from './catalog.js';
import { advance, canWalk, driveMode, findPath, pathCost, streetOf, tileCenter, tx, ty } from './grid.js';
import { chance, hash2, pick, rand, randInt } from './rng.js';
import { appealOf, comboBonus, noiseOf, footprint, hourOf, logEvent, roomsOf, staffBonus, staffed, upBonus } from './world.js';
import { busPlan, busWait, callCar } from './transit.js';
import { eatTime, needsAt, settle } from './body.js';
import { checkWishes, dailyLife, enjoy, forget, giveLife, hungryAt, lifeParts, marry, meet } from './life.js';
import { ensureSched, place, placeAll, schedule, startMoving, unschedule } from './sched.js';
import { changeJob, settleWork } from './work.js';

// ---- Creation --------------------------------------------------------------------------------

export function newCitizen(s, hh, age, at) {
  const c = {
    id: s.nextId++,
    kind: 'res',
    name: pick(s, FIRST_NAMES),
    hh: hh.id,
    age,
    skill: age === 'child' ? 1 : randInt(s, 2, 6),
    job: 0,
    need: { food: randInt(s, 60, 90), rest: randInt(s, 60, 90), fun: randInt(s, 45, 75), health: randInt(s, 70, 95) },
    mood: 60,
    here: at.id,
    x: 0,
    y: 0,
    trip: null,
    act: { k: 'idle', until: s.min + rand(s) * 20 },
    bt: s.min, // needs are as of this game minute (see body.js)
    look: { shirt: randInt(s, 0, 11), hair: randInt(s, 0, 5), skin: randInt(s, 0, 3), pants: randInt(s, 0, 4) },
    commute: 0,
    doing: 'home',
  };
  giveLife(s, c);
  s.citizens.push(c);
  s.memberCache = null;
  s.cById.set(c.id, c);
  return c;
}

/** A household moves into a free unit. If `arriving` is a terminal, they start there and walk home. */
export function spawnHousehold(s, home, unit, arriving = null) {
  const r = rand(s);
  const ages = r < 0.3 ? ['adult'] : r < 0.55 ? ['adult', 'adult'] : r < 0.85 ? ['adult', 'adult', 'child'] : ['elder', 'elder'];
  if (ages.length === 3 && chance(s, 0.4)) ages.push('child');
  const hh = {
    id: s.nextId++,
    name: pick(s, FAMILY_NAMES),
    home: home.id,
    unit,
    wallet: Math.round(70 + 40 * ages.length + rand(s) * 90),
    pantry: ages.length * 2,
    wares: randInt(s, 50, 80),
    arrears: 0,
    sad: 0,
    car: false,
    leaving: false,
    shopper: 0,
    arrived: s.min,
  };
  s.households.push(hh);
  s.hhById.set(hh.id, hh);
  home.units[unit] = hh.id;
  const grownUps = [];
  for (const a of ages) {
    const c = newCitizen(s, hh, a, arriving || home);
    if (a !== 'child') grownUps.push(c);
    if (arriving) c.act = { k: 'idle', until: s.min + rand(s) * 6 };
    ensureSched(s);
    schedule(s, c);
    place(s, c);
  }
  // the two grown-ups of a family are a married couple: they court no one, and can have a baby
  if (grownUps.length === 2) marry(s, grownUps[0], grownUps[1]);
  return hh;
}

export function membersOf(s, hh) {
  return s.citizens.filter((c) => c.hh === hh.id);
}

/**
 * Household id -> member count. Cached on the state until a citizen is added or removed:
 * a wedding also clears it. Vehicle and tourist IDs do not affect this map.
 */
export function memberCounts(s) {
  const mc = s.memberCache;
  if (mc) return mc;
  const m = new Map();
  for (const c of s.citizens) m.set(c.hh, (m.get(c.hh) || 0) + 1);
  s.memberCache = m;
  return m;
}

export function avgMood(list) {
  return list.length ? list.reduce((a, c) => a + c.mood, 0) / list.length : 0;
}

export function newTourist(s, terminal) {
  const t = {
    id: s.nextId++,
    kind: 'tour',
    name: pick(s, FIRST_NAMES),
    from: terminal.type,
    budget: randInt(s, 30, 70) + (terminal.type === 'airstrip' ? 60 : terminal.type === 'ferry' ? 25 : 0),
    spent: 0,
    plan: [],
    here: terminal.id,
    x: 0,
    y: 0,
    trip: null,
    act: { k: 'idle', until: s.min + rand(s) * 8 },
    look: { shirt: randInt(s, 0, 11), hair: randInt(s, 0, 5), skin: randInt(s, 0, 3), pants: randInt(s, 0, 4), hat: chance(s, 0.6) },
    sat: 0,
    leaveAt: s.min + randInt(s, 240, 420),
    need: { food: 70, fun: 40, rest: 80, health: 90 },
    bt: s.min,
    doing: 'arrive',
  };
  const types = ['cafe', 'store', 'mall', 'park', 'beachhut', 'plaza'];
  const have = types.filter((ty2) => s.buildings.some((b) => b.type === ty2 && b.door >= 0));
  const n = Math.min(have.length, randInt(s, 2, 4));
  const pool = have.slice();
  for (let i = 0; i < n; i++) t.plan.push(pool.splice(Math.floor(rand(s) * pool.length), 1)[0]);
  const late = hourOf(s) >= 14;
  if (late && s.buildings.some((b) => b.type === 'hotel' && b.door >= 0 && b.guests.length < roomsOf(b))) {
    t.plan.push('hotel');
    t.leaveAt = s.min + DAY;
  }
  s.tourists.push(t);
  s.cById.set(t.id, t);
  s.day.tourists++;
  ensureSched(s);
  schedule(s, t);
  return t;
}

export function removeAgent(s, a) {
  const list = a.kind === 'tour' ? s.tourists : s.citizens;
  const i = list.indexOf(a);
  if (i >= 0) list.splice(i, 1);
  s.cById.delete(a.id);
  if (a.kind === 'res') {
    s.memberCache = null;
    forget(s, a);
  }
  unschedule(s, a);
  const job = a.job && s.byId.get(a.job);
  if (job) job.workers = job.workers.filter((id) => id !== a.id);
  for (const b of s.buildings) {
    const g = b.guests.indexOf(a.id);
    if (g >= 0) b.guests.splice(g, 1);
    const q = b.queue.indexOf(a.id);
    if (q >= 0) b.queue.splice(q, 1);
  }
  if (a.kind === 'res') {
    const hh = s.hhById.get(a.hh);
    if (hh && !s.citizens.some((c) => c.hh === hh.id)) {
      s.households.splice(s.households.indexOf(hh), 1);
      s.hhById.delete(hh.id);
      const home = s.byId.get(hh.home);
      if (home?.units) home.units[hh.unit] = 0;
    }
  }
}

// ---- Places ----------------------------------------------------------------------------------

/**
 * Shift hours for one worker. Long opening hours split into an early and a late shift.
 * Workers alternate between the two by their place in the staff list. Round-the-clock
 * buildings run 06:00 to 22:00 in two shifts. Guests sleep and plants run without staff at night.
 */
export function shiftOf(b, c = null) {
  let h = BUILDINGS[b.type].hours || [8, 17];
  if (h[1] - h[0] >= 20) h = [6, NIGHT.from];
  if (h[1] - h[0] <= 9) return h;
  const late = c && b.workers.indexOf(c.id) % 2 === 1;
  return late ? [h[1] - 8, h[1]] : [h[0], h[0] + 8];
}

export function isOpen(s, b, h = hourOf(s)) {
  const def = BUILDINGS[b.type];
  if (b.locked || b.door < 0) return false;
  if (!def.hours) return true;
  return h >= def.hours[0] && h < def.hours[1];
}

export function stockUnits(b) {
  const def = BUILDINGS[b.type];
  if (!def.takes) return Infinity;
  let n = 0;
  for (const g of def.takes) n += b.stock[g] || 0;
  return Math.floor(n / def.per + 1e-9);
}

function takeStock(b, units) {
  const def = BUILDINGS[b.type];
  let need = units * def.per;
  for (const g of def.takes) {
    const have = b.stock[g] || 0;
    const use = Math.min(have, need);
    b.stock[g] = have - use;
    need -= use;
  }
}

/** Walking path length between two buildings, or Infinity. */
export function walkLen(s, a, b) {
  if (!a || !b || a.door < 0 || b.door < 0) return Infinity;
  const p = findPath(s, a.door, b.door, 'walk');
  return p ? p.length : Infinity;
}

// a choice looks at no more than this many places, the nearest on the grid, before walking paths
const SHORTLIST = 10;

function bestOf(s, from, list, score) {
  if (list.length > SHORTLIST && from && from.door >= 0) {
    // grid distance is cheap; a path search per candidate is not, in a big town
    const fx = tx(from.door), fy = ty(from.door);
    const far = (b) => canWalk(s, from.door, b.door) ? Math.abs(tx(b.door) - fx) + Math.abs(ty(b.door) - fy) : Infinity;
    list = list.map((b) => [far(b), b.id, b]).sort((p, q) => p[0] - q[0] || p[1] - q[1]).slice(0, SHORTLIST).map((p) => p[2]);
  }
  let best = null, bestScore = Infinity;
  for (const b of list) {
    const d = walkLen(s, from, b);
    if (d === Infinity) continue;
    const sc = score(b, d);
    if (sc < bestScore) { bestScore = sc; best = b; }
  }
  return best;
}

/** Outside, use the actual street, including the edge of a demolished lot. */
export function placeOf(s, a) {
  const b = a.here && s.byId.get(a.here);
  if (b) return b;
  const k = streetOf(s, a);
  return { id: 0, door: k, x: Math.floor(a.x), y: Math.floor(a.y), w: 1, h: 1 };
}

// ---- Trips -----------------------------------------------------------------------------------

export function doorstep(s, b) {
  if (b.door < 0) return [b.x + b.w / 2, b.y + b.h / 2];
  const dx = tx(b.door), dy = ty(b.door);
  let best = null, bd = Infinity;
  for (const k of footprint(b)) {
    const d = Math.abs(tx(k) - dx) + Math.abs(ty(k) - dy);
    if (d < bd) { bd = d; best = k; }
  }
  return [(tx(best) + 0.5 + dx + 0.5) / 2, (ty(best) + 0.5 + dy + 0.5) / 2];
}

export function walkLeg(s, path, fromPt, toPt) {
  const pts = [];
  if (fromPt) pts.push(fromPt);
  for (const k of path) pts.push(tileCenter(k));
  if (toPt) pts.push(toPt);
  return { m: 'walk', pts, i: fromPt ? 1 : 0 };
}

/** Plan and start a trip from where the agent is to building `to`. Returns false if there is no way. */
export function go(s, a, to, purpose) {
  settle(s, a);
  a.doing = purpose;
  a.target = to.id;
  if (a.here === to.id) {
    arrive(s, a, to, purpose);
    return true;
  }
  const from = placeOf(s, a);
  if (from.door < 0 && !from.id && rescue(s, a)) return go(s, a, to, purpose);
  if (from.door < 0 || to.door < 0) return fail(s, a, 'noRoad');
  const path = findPath(s, from.door, to.door, 'walk');
  if (!path) return fail(s, a, 'noRoad');
  const start = from.id ? doorstep(s, from) : [a.x, a.y], end = doorstep(s, to);
  let legs = null;
  const hh = a.kind === 'res' ? s.hhById.get(a.hh) : null;
  if (path.length > PEOPLE.longWalk) {
    let limit = path.length / SPEED.walk; // a bus must beat this many ticks
    if (hh?.car && a.age !== 'child') {
      const dpath = findPath(s, from.door, to.door, driveMode(hh.id));
      if (dpath && dpath.length < path.length * 1.6) {
        legs = [{ m: 'car', path: dpath, done: false }];
        // in heavy traffic the bus can be quicker: compare with the drive, jams and all
        const cost = pathCost(s, dpath);
        if (cost > pathCost(s, dpath, 'plan') * 1.3) limit = cost / SPEED.car;
        else limit = 0;
      }
    }
    if (limit > 0) {
      const bp = busPlan(s, from, to, limit);
      if (bp) legs = [walkLeg(s, bp.walkA, start, null), { m: 'bus', from: bp.a.id, to: bp.b.id, st: 'go', done: false }, walkLeg(s, bp.walkB, null, end)];
    }
  }
  if (!legs) legs = [walkLeg(s, path, start, end)];
  a.here = 0;
  a.stuck = null;
  a.x = start[0];
  a.y = start[1];
  a.trip = { to: to.id, purpose, legs, li: 0, t0: s.min };
  startMoving(s, a);
  place(s, a);
  startLeg(s, a);
  return true;
}

/**
 * A person outside with no street in reach (the player cleared the ground around them, for
 * example a bridge under someone who waited on it) goes home, or to the station, as on load.
 * Without this they wait on the spot for good. Call after `settle`. Returns true if moved.
 */
function rescue(s, a) {
  const hh = a.kind === 'res' ? s.hhById.get(a.hh) : null;
  const b = s.byId.get(hh?.home) || s.buildings.find((x) => x.type === 'station');
  if (!b) return false;
  a.here = b.id;
  a.stuck = null;
  place(s, a);
  return true;
}

function fail(s, a, why) {
  const hh = s.hhById.get(a.hh);
  if (hh?.shopper === a.id) hh.shopper = 0;
  a.stuck = why;
  stay(s, a, 'wait', s.min + 45);
  return false;
}

/** Replace the rest of a trip with a walk from where the agent stands. Ends the trip if no way. */
export function rewalk(s, a) {
  const to = s.byId.get(a.trip?.to);
  const from = streetOf(s, a);
  const path = to && from >= 0 && findPath(s, from, to.door, 'walk');
  if (!path) {
    settle(s, a);
    a.trip = null;
    a.here = 0;
    place(s, a);
    // a cleared destination is not a missing road: pick a new plan now, as finishTrip does
    if (!to) {
      const hh = s.hhById.get(a.hh);
      if (hh?.shopper === a.id) hh.shopper = 0;
      stay(s, a, 'lost', s.min);
      return false;
    }
    return fail(s, a, 'noRoad');
  }
  a.trip.legs = [walkLeg(s, path, [a.x, a.y], doorstep(s, to))];
  a.trip.li = 0;
  return true;
}

function startLeg(s, a) {
  const leg = a.trip.legs[a.trip.li];
  if (!leg) return;
  if (leg.m === 'car') callCar(s, a, leg);
  if (leg.m === 'bus') busWait(s, a, leg);
}

/** How far a walker goes in one tick, in tiles. The renderer uses it to draw between ticks. */
export function walkStep(s, a) {
  let d = SPEED.walk * (a.kind === 'tour' ? 0.9 : a.age === 'elder' ? 0.75 : a.age === 'child' ? 1.1 : 1);
  if (s.weather === 'rain') d *= 1.15; // people hurry in the rain
  return d;
}

/** Move one agent along its trip for one tick. */
export function stepTrip(s, a) {
  const trip = a.trip;
  const leg = trip.legs[trip.li];
  if (!leg) return finishTrip(s, a);
  if (leg.m === 'walk') {
    if (leg.cut) { rewalk(s, a); return; }
    const d = walkStep(s, a);
    const m = { x: a.x, y: a.y, i: leg.i };
    const done = advance(m, leg.pts, d);
    a.x = m.x; a.y = m.y; leg.i = m.i;
    if (done) nextLeg(s, a);
    return;
  }
  if (leg.m === 'bus' && leg.st === 'wait' && !leg.done) busWait(s, a, leg);
  if (leg.done) nextLeg(s, a);
}

function nextLeg(s, a) {
  a.trip.li++;
  if (a.trip.li >= a.trip.legs.length) return finishTrip(s, a);
  startLeg(s, a);
}

function finishTrip(s, a) {
  const to = s.byId.get(a.trip.to);
  const purpose = a.trip.purpose;
  if (a.kind === 'res' && (purpose === 'work' || purpose === 'school')) {
    a.commute = s.min - a.trip.t0;
    a.held = a.trip.legs.reduce((n, l) => n + (l.held || 0), 0); // minutes lost in traffic
  }
  a.trip = null;
  if (!to) {
    settle(s, a);
    a.here = 0;
    place(s, a);
    stay(s, a, 'lost', s.min);
    return;
  }
  arrive(s, a, to, purpose);
}

// ---- Arrivals --------------------------------------------------------------------------------

/** Set what the agent does until when, and book its next wake. Settle the needs first. */
export function stay(s, a, k, until) {
  a.act = { k, until };
  if (k !== 'wait') a.stuck = null; // the reason for a wait lasts as long as that wait
  schedule(s, a);
}

/**
 * A customer pays the price; levels, combos and staff add a bonus that the fund gets on top,
 * booked apart (`bonus`): the customer's money circulates, the bonus is new money.
 */
function pay(s, a, b, amount) {
  const hh = a.kind === 'res' ? s.hhById.get(a.hh) : null;
  const purse = hh ? hh.wallet : a.budget - a.spent;
  if (purse < amount) return false;
  if (hh) hh.wallet -= amount;
  else a.spent += amount;
  s.fund += amount;
  b.led.sales += amount;
  s.day.sales += amount;
  const bonus = comboBonus(b, 'sales') + upBonus(b, 'sales') + staffBonus(b);
  if (bonus > 0) {
    const extra = Math.round(amount * bonus * 10) / 10;
    s.fund += extra;
    b.led.bonus += extra;
    s.day.bonus += extra;
  }
  s.events?.push({ e: 'sale', id: b.id, amt: amount * (1 + bonus) });
  return true;
}

function turnedAway(s, a, b, why) {
  b.missed++;
  b.lastMiss = why;
  a.sat = (a.sat || 0) - 1;
  a.fails = (a.fails || 0) + 1;
  stay(s, a, 'wait', s.min + 5);
}

export function arrive(s, a, b, purpose) {
  settle(s, a);
  a.here = b.id;
  place(s, a);
  a.stuck = null;
  const def = BUILDINGS[b.type];
  const hh = a.kind === 'res' ? s.hhById.get(a.hh) : null;
  switch (purpose) {
    case 'home':
      stay(s, a, 'home', s.min + randInt(s, 20, 50));
      break;
    case 'work':
      stay(s, a, 'work', s.min + 15);
      break;
    case 'school':
      meet(s, a, b);
      stay(s, a, 'school', s.min + 30);
      break;
    case 'food': {
      if (hh && hh.shopper === a.id) hh.shopper = 0;
      if (!isOpen(s, b) || !staffed(b)) return turnedAway(s, a, b, 'closed');
      const members = memberCounts(s).get(a.hh) || 0;
      const want = Math.max(1, members * PEOPLE.maxFoodBuy - (hh?.pantry || 0));
      const afford = Math.floor((hh?.wallet || 0) / def.price);
      const units = Math.min(want, stockUnits(b), afford);
      if (units <= 0) return turnedAway(s, a, b, stockUnits(b) <= 0 ? 'stock' : 'money');
      takeStock(b, units);
      pay(s, a, b, units * def.price);
      const had = hh.pantry;
      hh.pantry += units;
      if (had < 1) wakeHungry(s, hh, a);
      b.served++;
      enjoy(s, a, b, purpose); // a market or bakery can be a favorite place too
      stay(s, a, 'shop', s.min + 8);
      break;
    }
    case 'wares': {
      if (!isOpen(s, b) || !staffed(b)) return turnedAway(s, a, b, 'closed');
      if (stockUnits(b) <= 0) return turnedAway(s, a, b, 'stock');
      if (!pay(s, a, b, def.price)) return turnedAway(s, a, b, 'money');
      takeStock(b, 1);
      if (hh) hh.wares = Math.min(100, hh.wares + PEOPLE.waresPerUnit);
      else a.sat++;
      b.served++;
      enjoy(s, a, b, purpose);
      stay(s, a, 'shop', s.min + 10);
      break;
    }
    case 'meal': {
      if (!isOpen(s, b) || !staffed(b)) return turnedAway(s, a, b, 'closed');
      if (stockUnits(b) <= 0) return turnedAway(s, a, b, 'stock');
      if (!pay(s, a, b, def.price)) return turnedAway(s, a, b, 'money');
      takeStock(b, 1);
      a.need.food = Math.min(100, a.need.food + PEOPLE.mealFood);
      a.need.fun = Math.min(100, a.need.fun + 10);
      a.sat = (a.sat || 0) + 1;
      b.served++;
      enjoy(s, a, b, purpose);
      meet(s, a, b);
      stay(s, a, 'eat', s.min + randInt(s, 25, 40));
      break;
    }
    case 'fun': {
      if (def.price && !pay(s, a, b, def.price)) return turnedAway(s, a, b, 'money');
      a.need.fun = Math.min(100, a.need.fun + def.fun * (1 + upBonus(b, 'fun')));
      a.sat = (a.sat || 0) + 1;
      b.served++;
      enjoy(s, a, b, purpose);
      meet(s, a, b);
      stay(s, a, 'play', s.min + randInt(s, 45, 80));
      break;
    }
    case 'clinic': {
      if (!isOpen(s, b) || !staffed(b)) return turnedAway(s, a, b, 'closed');
      pay(s, a, b, def.price); // the clinic treats people who cannot pay, for free
      a.need.health = Math.min(100, a.need.health + def.heal * (1 + comboBonus(b, 'heal') + upBonus(b, 'heal')));
      b.served++;
      stay(s, a, 'heal', s.min + 40);
      break;
    }
    case 'hotel': {
      if (b.guests.length >= roomsOf(b) || !staffed(b)) return turnedAway(s, a, b, 'full');
      if (!pay(s, a, b, def.price)) return turnedAway(s, a, b, 'money');
      b.guests.push(a.id);
      a.sat++;
      b.served++;
      const wake = (Math.floor(s.min / DAY) + 1) * DAY + 8 * 60;
      stay(s, a, 'sleep', wake);
      a.leaveAt = wake + 120;
      break;
    }
    case 'depart':
      if (!b.queue.includes(a.id)) b.queue.push(a.id);
      stay(s, a, 'depart', Infinity);
      break;
    default:
      stay(s, a, 'idle', s.min + 10);
  }
}

/** Food came home: members waiting at home may be hungry now. */
function wakeHungry(s, hh, shopper) {
  for (const c of s.citizens) {
    if (c.hh !== hh.id || c === shopper || c.trip || c.here !== hh.home) continue;
    if (eatTime(s, c) < c.act.until) schedule(s, c);
  }
}

// ---- Choosing what to do next ----------------------------------------------------------------

/** Buildings of a type that are open and staffed now. */
function open(s, type, h) {
  return s.buildings.filter((b) => b.type === type && isOpen(s, b, h) && staffed(b));
}

/**
 * Minutes a person lingers after a bell (shift end, lunch, school out), fixed per person. People
 * do not all walk out on the same tick: that spreads the trips, and the path searches, over
 * twelve minutes. A shift of 500 workers ending at once cost one 36 ms tick before this.
 */
const linger = (c) => Math.floor(hash2(c.id, 17, 3) * 12);

function minOfHour(s, h) {
  const d = Math.floor(s.min / DAY) * DAY;
  let t = d + h * 60;
  if (t <= s.min) t += DAY;
  return t;
}

export function decide(s, c) {
  settle(s, c);
  if (c.kind === 'tour') return decideTourist(s, c);
  const h = hourOf(s);
  const hh = s.hhById.get(c.hh);
  const here = placeOf(s, c);
  const home = s.byId.get(hh?.home);
  if (!hh || hh.leaving || !home) {
    if (hh) hh.leaving = true;
    return goDepart(s, c);
  }
  // night
  if (h >= NIGHT.from || h < NIGHT.to) {
    if (c.here === home.id) return stay(s, c, 'sleep', minOfHour(s, 6) + randInt(s, 0, 50));
    return go(s, c, home, 'home');
  }
  // sick: clinic, else bed
  if (c.need.health < PEOPLE.sickAt) {
    const cl = bestOf(s, here, open(s, 'clinic', h), (b, d) => d);
    if (cl && c.here !== cl.id) return go(s, c, cl, 'clinic');
    if (c.here !== home.id) return go(s, c, home, 'home');
    return stay(s, c, 'sick', s.min + 60);
  }
  // work
  if (c.age === 'adult' && c.job) {
    const jb = s.byId.get(c.job);
    if (jb && !jb.locked) {
      const [a, b] = shiftOf(jb, c);
      const lead = Math.min(1.5, walkLen(s, here, jb) / 30 + 0.25);
      if (h >= a - lead && h < b - 0.2) {
        if (c.here === jb.id) {
          // workers alternate lunch slots, so a shop keeps one person at the counter
          const lunchAt = PEOPLE.lunch[Math.max(0, jb.workers.indexOf(c.id)) % PEOPLE.lunch.length];
          const lunch = h >= lunchAt && h < lunchAt + 0.7 && c.need.food < 70 && hh.wallet >= 8 && !c.ateLunch;
          if (lunch) {
            const cafe = bestOf(s, jb, open(s, 'cafe', h), (x, d) => (d > 12 ? Infinity : d));
            if (cafe) { c.ateLunch = true; return go(s, c, cafe, 'meal'); }
          }
          const until = (h < lunchAt && lunchAt < b ? minOfHour(s, lunchAt) : minOfHour(s, b)) + linger(c);
          return stay(s, c, 'work', until);
        }
        return go(s, c, jb, 'work');
      }
    }
  }
  // school
  if (c.age === 'child' && h >= 7.4 && h < 14) {
    const sc = c.school && s.byId.get(c.school);
    if (sc && isOpen(s, sc, Math.max(h, 8))) {
      if (c.here === sc.id) return stay(s, c, 'school', minOfHour(s, 14) + linger(c));
      return go(s, c, sc, 'school');
    }
  }
  // errands and fun
  if (h >= 7 && h < 20.5) {
    const members = memberCounts(s).get(hh.id) || 0;
    if (c.age !== 'child' && hh.pantry < members * 1.5 && (!hh.shopper || hh.shopper === c.id) && hh.wallet >= 3) {
      const shops = [...open(s, 'market', h), ...open(s, 'bakery', h)].filter((b) => stockUnits(b) > 0);
      const shop = bestOf(s, here, shops, (b, d) => d + rand(s) * 4);
      if (shop) { hh.shopper = c.id; return go(s, c, shop, 'food'); }
    }
    if (c.age !== 'child' && hh.wares < 40 && hh.wallet >= 12) {
      const st = bestOf(s, here, [...open(s, 'store', h), ...open(s, 'mall', h)].filter((b) => stockUnits(b) > 0), (b, d) => d + rand(s) * 4);
      if (st && chance(s, 0.5)) return go(s, c, st, 'wares');
    }
    if (c.need.food < hungryAt(c) && c.age !== 'child' && hh.wallet >= 20) {
      const cafe = bestOf(s, here, open(s, 'cafe', h).filter((b) => stockUnits(b) > 0), (b, d) => d);
      if (cafe) return go(s, c, cafe, 'meal');
    }
    if (c.need.fun < 62 && h < 20 && s.weather !== 'storm') {
      const spots = [];
      for (const type of ['park', 'plaza', 'beachhut']) {
        if (s.weather === 'rain') continue;
        if (type === 'beachhut' && hh.wallet < 5) continue;
        spots.push(...open(s, type, h));
      }
      // a favorite kind of place is worth a longer walk
      const spot = bestOf(s, here, spots, (b, d) => d - BUILDINGS[b.type].fun * 0.3 - (b.type === c.fav ? 8 : 0) + rand(s) * 8);
      if (spot && spot.id !== c.here && chance(s, 0.7)) return go(s, c, spot, 'fun');
    }
  }
  if (c.here !== home.id) return go(s, c, home, 'home');
  return stay(s, c, 'home', s.min + randInt(s, 30, 90));
}

function goDepart(s, a) {
  const via = a.kind === 'tour' ? a.from : 'station';
  const term = s.buildings.find((b) => b.type === via && !b.locked) || s.buildings.find((b) => b.type === 'station');
  if (term && a.here === term.id) return arrive(s, a, term, 'depart');
  if (!term || !go(s, a, term, 'depart')) {
    // no road to the terminal: they leave the way they came, off the map
    a.act = { k: 'gone', until: s.min };
    a.gone = true;
    s.wakeTok.delete(a.id);
  }
}

function decideTourist(s, t) {
  const h = hourOf(s);
  if (t.leaveAt <= s.min || !t.plan.length || t.spent >= t.budget - 1) return goDepart(s, t);
  if (h >= 21 || h < 7) return goDepart(s, t);
  const type = t.plan.shift();
  const here = placeOf(s, t);
  const cands = s.buildings.filter((b) => b.type === type && isOpen(s, b, h) && (b.type === 'hotel' || staffed(b)));
  const b = bestOf(s, here, cands, (x, d) => d + rand(s) * 6);
  if (!b) { t.sat--; return stay(s, t, 'idle', s.min + 2); }
  const sell = BUILDINGS[type].sell;
  const purpose = type === 'hotel' ? 'hotel' : sell === 'meal' || sell === 'wares' ? sell : 'fun';
  go(s, t, b, purpose);
}

// ---- Mood ----------------------------------------------------------------------------------

function part(key, v, p) {
  return { key, v: Math.round(v), p };
}

/** Mood is the sum of labelled parts. The person sheet shows each part. */
export function moodParts(s, c, counts = null) {
  const W = PEOPLE.moodW;
  const parts = [part('base', 50)];
  const n = needsAt(s, c);
  parts.push(part('food', (n.food - 50) * W.food));
  parts.push(part('rest', (n.rest - 50) * W.rest));
  parts.push(part('fun', (n.fun - 50) * W.fun));
  if (n.health < 60) parts.push(part('health', (n.health - 60) * W.health));
  if (c.kind === 'tour') {
    parts.push(part('visits', (c.sat || 0) * 6));
    return parts;
  }
  const hh = s.hhById.get(c.hh);
  const home = hh && s.byId.get(hh.home);
  if (home) {
    parts.push(part('appeal', (appealOf(s, home) - 50) * W.appeal));
    const noise = noiseOf(s, home);
    if (noise) parts.push(part('noise', -noise));
    if (!home.powered) parts.push(part('noPower', -8));
  }
  if (hh) {
    parts.push(part('wares', (hh.wares - 50) * W.wares));
    const members = counts ? counts.get(hh.id) || 1 : membersOf(s, hh).length;
    const per = hh.wallet / Math.max(1, members);
    if (per < 10) parts.push(part('broke', -10));
    else if (per > 120) parts.push(part('savings', 5));
    if (hh.arrears > 0) parts.push(part('arrears', -12));
    if (hh.pantry < 1 && n.food < 40) parts.push(part('emptyPantry', -5));
  }
  if (c.age === 'adult') {
    if (c.job) {
      parts.push(part('job', 6));
      if (c.commute > 70) parts.push(part('commute', -6));
      if (c.held >= TRAFFIC.lateTrip) parts.push(part('jam', TRAFFIC.jamMood));
    } else parts.push(part('noJob', -10));
  }
  if (c.age === 'child' && c.school) parts.push(part('school', 4));
  if (c.kind === 'res') parts.push(...lifeParts(s, c, part, hh ? (counts ? counts.get(hh.id) || 1 : membersOf(s, hh).length) : 1));
  if (c.kind === 'res' && s.space?.proud > s.min) parts.push(part('launch', SPACE.pride));
  if (s.weather === 'storm') parts.push(part('storm', -3));
  if (c.fails > 2) parts.push(part('turnedAway', -Math.min(10, c.fails * 2)));
  return parts;
}

export function moodTarget(s, c, counts = null) {
  let sum = 0;
  for (const p of moodParts(s, c, counts)) sum += p.v;
  return Math.max(0, Math.min(100, sum));
}

export const TICKS_PER_HOUR = 60 / MIN_PER_TICK;

/**
 * Mood moves toward its target once an hour for each agent. The work is spread: each tick takes
 * the next 1/TICKS_PER_HOUR slice of the lists, so no single tick pays for the whole town.
 */
export function moodSlice(s) {
  const k = s.tickNo % TICKS_PER_HOUR;
  const counts = memberCounts(s);
  const cs = s.citizens, n = cs.length;
  for (let i = Math.floor((k * n) / TICKS_PER_HOUR), end = Math.floor(((k + 1) * n) / TICKS_PER_HOUR); i < end; i++) {
    const c = cs[i];
    c.mood += (moodTarget(s, c, counts) - c.mood) * 0.15;
    if (c.fails) c.fails = Math.max(0, c.fails - 0.25);
  }
  const ts = s.tourists, m = ts.length;
  for (let i = Math.floor((k * m) / TICKS_PER_HOUR), end = Math.floor(((k + 1) * m) / TICKS_PER_HOUR); i < end; i++) ts[i].mood = moodTarget(s, ts[i]);
}

export function hourly(s) {
  checkWishes(s);
}

// ---- Daily -----------------------------------------------------------------------------------

/** Jobs a building offers: its desks, and more for each office level. */
export const jobsOf = (b) => (BUILDINGS[b.type].jobs || 0) + upBonus(b, 'jobs');
export const jobSlots = (b) => (!b.locked && b.door >= 0 && jobsOf(b)) || 0;

/** Morning job fair. Check existing routes, then fill open jobs and school seats. */
export function matchJobs(s) {
  settleWork(s); // jobs may change below: pay everyone at work up to now
  for (const b of s.buildings) b.workers = [];
  const seats = new Map();
  for (const c of s.citizens) {
    const b = c.job && s.byId.get(c.job);
    const home = s.byId.get(s.hhById.get(c.hh)?.home);
    // A broken route gets one day of grace: a road that is rebuilt before the
    // next job fair keeps the job. Two fairs in a row without a route end it.
    // Crew jobs get no grace: hired crew alone runs a depot, ferry or airstrip.
    const reach = (to) => Boolean(home && to && home.door >= 0 && canWalk(s, home.door, to.door));
    const connected = reach(b);
    if (b && !b.locked && (connected || (!c.routeGap && !BUILDINGS[b.type].crew))) {
      b.workers.push(c.id);
      if (connected) delete c.routeGap;
      else c.routeGap = 1;
    } else if (c.job) changeJob(c, 0);
    const sc = c.school && s.byId.get(c.school);
    if (c.school && !sc) c.school = 0;
    if (sc && !reach(sc)) {
      if (c.schoolGap) { c.school = 0; delete c.schoolGap; }
      else c.schoolGap = 1;
    } else delete c.schoolGap;
    if (c.school) seats.set(c.school, (seats.get(c.school) || 0) + 1);
  }
  const slots = s.buildings.filter((b) => jobSlots(b));
  const schools = s.buildings.filter((b) => b.type === 'school' && b.door >= 0);
  for (const c of s.citizens) {
    const hh = s.hhById.get(c.hh);
    if (!hh || hh.leaving) continue;
    const home = s.byId.get(hh.home);
    if (c.age === 'adult' && !c.job) {
      const free = slots.filter((b) => b.workers.length < jobSlots(b));
      const b = bestOf(s, home, free, (x, d) => d);
      if (b) {
        changeJob(c, b.id);
        b.workers.push(c.id);
        logEvent(s, 'log.hired', { name: c.name, type: b.type });
      }
    }
    else if (c.age === 'adult' && c.commute > PEOPLE.farCommute) {
      // a worker with a very long way to work takes a free job at less than half the walk
      const cur = s.byId.get(c.job);
      if (cur && !BUILDINGS[cur.type].crew) {
        const free = slots.filter((b) => b !== cur && b.workers.length < jobSlots(b));
        const b = bestOf(s, home, free, (x, d) => d);
        if (b && walkLen(s, home, b) * 2 < walkLen(s, home, cur)) {
          cur.workers = cur.workers.filter((id) => id !== c.id);
          changeJob(c, b.id);
          b.workers.push(c.id);
          logEvent(s, 'log.closerJob', { name: c.name, type: b.type });
        }
      }
    }
    if (c.age === 'child' && !s.byId.get(c.school)) {
      c.school = 0;
      for (const sc of schools) {
        const used = seats.get(sc.id) || 0;
        if (used < BUILDINGS.school.seats && walkLen(s, home, sc) < 60) { c.school = sc.id; seats.set(sc.id, used + 1); break; }
      }
    }
  }
  crewFirst(s, slots);
  placeAll(s);
}

/**
 * Crew jobs come first. A depot or terminal short of crew, with nobody free to hire, takes the
 * worker who lives nearest from a job without crew. Without this a full-employment town could
 * open the ferry or the airstrip and never run it.
 */
function crewFirst(s, slots) {
  for (const b of slots) {
    if (!BUILDINGS[b.type].crew) continue;
    const [bx, by] = [b.x + b.w / 2, b.y + b.h / 2];
    while (b.workers.length < jobSlots(b)) {
      let best = null, bd = Infinity;
      for (const c of s.citizens) {
        if (c.age !== 'adult' || !c.job) continue;
        const j = s.byId.get(c.job);
        const hh = s.hhById.get(c.hh);
        const home = hh && s.byId.get(hh.home);
        if (!j || BUILDINGS[j.type].crew || !home || hh.leaving) continue;
        const d = Math.abs(home.x - bx) + Math.abs(home.y - by);
        if (d < bd && canWalk(s, home.door, b.door)) { bd = d; best = c; }
      }
      if (!best) break;
      const old = s.byId.get(best.job);
      old.workers = old.workers.filter((id) => id !== best.id);
      changeJob(best, b.id);
      b.workers.push(best.id);
      logEvent(s, 'log.crew', { name: best.name, type: b.type });
    }
  }
}

/** Rent, pensions, wares wear, cars, children growing up, and the choice to leave. */
export function dailyHouseholds(s) {
  const day = Math.floor(s.min / DAY);
  const byHh = new Map();
  for (const c of s.citizens) {
    if (!byHh.has(c.hh)) byHh.set(c.hh, []);
    byHh.get(c.hh).push(c);
    if (c.age === 'child') {
      c.days = (c.days || 0) + 1;
      if (c.days >= PEOPLE.growDays) {
        settle(s, c); // food burns at the adult rate from now on
        c.age = 'adult';
        c.school = 0;
        delete c.schoolGap;
        place(s, c);
        if (!c.trip && s.wakeTok.has(c.id)) schedule(s, c);
        logEvent(s, 'log.grewUp', { name: c.name });
      }
    }
  }
  for (const hh of s.households) {
    const home = s.byId.get(hh.home);
    if (!home) { hh.leaving = true; continue; }
    const rent = BUILDINGS[home.type].rent;
    // a family short of the rent sells its car back to the garage first
    if (hh.car && hh.wallet < rent) {
      const back = PEOPLE.carPrice * PEOPLE.carResale;
      hh.car = false;
      hh.wallet += back;
      s.fund -= back;
      s.day.cars -= back;
      logEvent(s, 'log.carSold', { name: hh.name });
    }
    if (hh.wallet >= rent) {
      hh.wallet -= rent;
      s.fund += rent;
      home.led.rent += rent;
      s.day.rent += rent;
      hh.arrears = 0;
    } else hh.arrears++;
    hh.wares = Math.max(0, hh.wares - PEOPLE.waresDecayDay);
    const members = byHh.get(hh.id) || [];
    const pension = members.filter((c) => c.age === 'elder').length * PEOPLE.pension;
    if (pension) {
      hh.wallet += pension;
      s.fund -= pension;
      s.day.pension += pension;
    }
    const avg = avgMood(members);
    hh.sad = members.length && avg < 30 ? hh.sad + 1 : Math.max(0, hh.sad - 1);
    if (hh.car && day - hh.carDay >= PEOPLE.carLife) hh.car = false; // worn out: the next one is bought new
    if (!hh.car && hh.wallet > PEOPLE.carWallet && members.some((c) => c.age === 'adult') && chance(s, 0.3)) {
      hh.car = true;
      hh.carDay = day;
      hh.wallet -= PEOPLE.carPrice;
      s.fund += PEOPLE.carPrice; // the town garage sells the car
      s.day.cars += PEOPLE.carPrice;
      logEvent(s, 'log.car', { name: hh.name });
    }
    if (!hh.leaving && (hh.sad >= 3 || hh.arrears >= 3)) {
      hh.leaving = true;
      logEvent(s, hh.arrears >= 3 ? 'log.leaveRent' : 'log.leaveSad', { name: hh.name });
    }
  }
  dailyLife(s, newCitizen);
}

export function vacancies(s) {
  const out = [];
  for (const b of s.buildings) {
    if (!b.units || b.door < 0) continue;
    if (BUILDINGS[b.type].power && !b.powered) continue;
    b.units.forEach((u, i) => { if (!u) out.push([b, i]); });
  }
  return out;
}

/** How strongly the town pulls new households, 0..1. */
export function pull(s) {
  const adults = s.citizens.filter((c) => c.age === 'adult');
  const jobs = s.buildings.reduce((n, b) => n + jobSlots(b), 0);
  const open = Math.max(0, jobs - adults.filter((c) => c.job).length);
  const jobless = adults.filter((c) => !c.job).length;
  const mood = s.citizens.length ? avgMood(s.citizens) : 60;
  // a few people out of work put nobody off: two, or 2% of the adults in a city
  const idle = Math.max(0, jobless - Math.max(2, adults.length * 0.02));
  const p = 0.2 + (mood - 50) / 120 + Math.min(0.35, open * 0.05) - Math.min(0.3, idle * 0.04);
  return Math.max(0.03, Math.min(0.85, p));
}
