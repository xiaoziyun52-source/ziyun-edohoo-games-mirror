// Work, wages, production and the daily close. The town fund owns every business, as in a
// Kairosoft game: sales and rent come in, wages and upkeep go out.
import { AVENUE, BUILDINGS, MILL_FOREST, OUT_HOLD, TRUCK_LOAD, R, RANK_BONUS, RANKS, ROAD_UPKEEP, UPGRADE, WEATHER } from './catalog.js';
import { rand } from './rng.js';
import { appealOf, blankDay, blankLedger, comboBonus, forestNear, logEvent, lvOf, nowDay, upBonus, upkeepFor } from './world.js';
import { avgMood, dailyHouseholds, isOpen, matchJobs } from './people.js';
import { morningWishes } from './life.js';
import { spaceDaily } from './space.js';

/** Each level adds one truck and its share of the yard. */
export const fleetOf = (b) => (BUILDINGS[b.type].fleet || 1) + lvOf(b) - 1;
export const holdOf = (b) => TRUCK_LOAD * OUT_HOLD * fleetOf(b);

/** Output per hour right now, with the factors shown on the building sheet. */
export function rateParts(s, b) {
  const def = BUILDINGS[b.type];
  if (!(def.makes || def.fee) || b.type === 'pier') return null;
  const n = b.present || 0;
  const skill = n ? (b.skillSum || 0) / n : 0;
  const parts = { base: (def.rate || def.fee) * n, skill: 0.7 + skill * 0.06, power: def.power && !b.powered ? 0.5 : 1, combo: 1 + comboBonus(b, 'rate'), level: 1 + upBonus(b, 'rate'), weather: s.weather === 'storm' ? 0.5 : 1, forest: 1 };
  if (def.forest) {
    const f = forestNear(s, b.x, b.y);
    parts.forest = f < MILL_FOREST.min ? 0 : Math.min(1, f / MILL_FOREST.full);
  }
  let rate = parts.base * parts.skill * parts.power * parts.combo * parts.level * parts.weather * parts.forest;
  if (!isOpen(s, b)) rate = 0;
  if (def.uses && (b.stock[def.uses] || 0) <= 0) rate = 0;
  // a full yard stops the work: no buyer takes the output, so the producer makes no more
  if (def.makes && b.out >= holdOf(b)) rate = 0;
  return { ...parts, rate };
}

/**
 * One tick of output: goods from the producers that have workers in, and an office's fees.
 * Wages and skill are settled in spans by work.js, not here.
 */
export function workTick(s, dtH) {
  for (const b of s.buildings) {
    const def = BUILDINGS[b.type];
    if (!(def.makes || def.fee) || b.type === 'pier' || !b.present) continue;
    const rp = rateParts(s, b);
    if (!rp.rate) continue;
    let made = rp.rate * dtH;
    if (def.fee) { // an office sells its work out of town
      s.fund += made;
      b.led.exports += made;
      s.day.exports += made;
      continue;
    }
    made = Math.min(made, holdOf(b) - b.out);
    if (def.uses) {
      made = Math.min(made, b.stock[def.uses] || 0);
      b.stock[def.uses] = (b.stock[def.uses] || 0) - made;
    }
    b.out += made;
  }
}

function rollWeather(s) {
  let r = rand(s);
  for (const [w, p] of WEATHER) {
    if ((r -= p) < 0) return (s.weather = w);
  }
  return (s.weather = 'sun');
}

export function upkeepOf(s) {
  let u = 0;
  for (const b of s.buildings) if (!b.locked) u += upkeepFor(b);
  let roads = 0;
  for (const r of s.road) if (r === R.ROAD) roads++;
  u += roads * ROAD_UPKEEP;
  for (const k in s.ave || {}) if (s.road[k] === R.ROAD) u += AVENUE.upkeep;
  return u;
}

/** Midnight: rent, upkeep, households, the ledger, the weather, the rank. */
export function dailyClose(s) {
  const up = upkeepOf(s);
  s.fund -= up;
  s.day.upkeep = up;
  for (const b of s.buildings) {
    if (!b.locked) b.led.upkeep += upkeepFor(b);
  }
  dailyHouseholds(s);
  const pop = s.citizens.length;
  const mood = avgMood(s.citizens);
  s.history.push({
    d: nowDay(s) - 1,
    pop,
    fund: Math.round(s.fund),
    mood: Math.round(mood),
    tourists: s.day.tourists,
    exports: Math.round(s.day.exports),
    sales: Math.round(s.day.sales),
    bonus: Math.round(s.day.bonus || 0),
    cars: Math.round(s.day.cars || 0),
    fares: Math.round(s.day.fares),
    imports: Math.round(s.day.imports || 0),
    space: Math.round(s.day.space || 0),
    pension: Math.round(s.day.pension || 0),
    wages: Math.round(s.day.wages),
    rent: Math.round(s.day.rent),
    upkeep: Math.round(up),
    gifts: Math.round(s.day.gifts || 0),
    upgrades: Math.round(s.day.upgrades || 0),
  });
  if (s.history.length > 60) s.history.shift();
  s.lastDay = { ...s.day };
  s.day = blankDay();
  for (const b of s.buildings) {
    b.prev = b.led;
    b.led = blankLedger();
    b.prevServed = b.served;
    b.prevMissed = b.missed;
    b.served = 0;
    b.missed = 0;
  }
  s.fame = Math.max(0, s.fame * 0.97);
  rollWeather(s);
  if (s.weather === 'storm') logEvent(s, 'log.storm', {});
  spaceDaily(s);
  checkRank(s);
}

/** 05:00: the job fair, so people know where to go before shifts start. */
export function morning(s) {
  matchJobs(s);
  for (const c of s.citizens) c.ateLunch = false;
  morningWishes(s);
}

// ---- Ranks -----------------------------------------------------------------------------------

export function avgHomeAppeal(s) {
  const homes = s.buildings.filter((b) => b.units && b.units.some(Boolean));
  if (!homes.length) return 0;
  return Math.round(homes.reduce((a, b) => a + appealOf(s, b), 0) / homes.length);
}

/** Adults with a job, as a whole percent of all adults. */
export function jobShare(s) {
  let adults = 0, working = 0;
  for (const c of s.citizens) if (c.age === 'adult') { adults++; if (c.job) working++; }
  return adults ? Math.floor((working / adults) * 100) : 0;
}

/** Each condition of the next rank, with progress. The goals sheet shows these lines. */
export function rankProgress(s) {
  const next = RANKS.find((r) => r.id === s.rank + 1);
  if (!next) return null;
  const out = [];
  const n = next.need;
  if (n.pop) out.push({ key: 'goal.pop', have: s.citizens.length, need: n.pop });
  if (n.appeal) out.push({ key: 'goal.appeal', have: avgHomeAppeal(s), need: n.appeal });
  if (n.tourists) out.push({ key: 'goal.tourists', have: s.lastDay?.tourists || 0, need: n.tourists });
  if (n.fund) out.push({ key: 'goal.fund', have: Math.round(s.fund), need: n.fund });
  if (n.mood) out.push({ key: 'goal.mood', have: Math.round(avgMood(s.citizens)), need: n.mood });
  if (n.jobs) out.push({ key: 'goal.jobs', have: jobShare(s), need: n.jobs });
  if (n.exports) out.push({ key: 'goal.exports', have: Math.round(s.lastDay?.exports || 0), need: n.exports });
  if (n.levels) out.push({ key: 'goal.levels', have: s.buildings.filter((b) => lvOf(b) >= UPGRADE.max).length, need: n.levels });
  for (const [type, k] of Object.entries(n.built || {})) {
    out.push({ key: 'goal.built', type, have: s.buildings.filter((b) => b.type === type && b.door >= 0).length, need: k });
  }
  for (const type of n.runs || []) {
    const open = s.buildings.some((b) => b.type === type && !b.locked);
    out.push({ key: open ? 'goal.run' : 'goal.open', type, have: open && (s.runs?.[type] || 0) > 0 ? 1 : 0, need: 1 });
  }
  return { rank: next.id, lines: out, done: out.every((l) => l.have >= l.need) };
}

export function checkRank(s) {
  const p = rankProgress(s);
  if (p && p.done) {
    s.rank = p.rank;
    logEvent(s, 'log.rank', { rank: s.rank });
    s.events?.push({ e: 'rank', rank: s.rank });
    s.fund += RANK_BONUS * s.rank;
  }
}
