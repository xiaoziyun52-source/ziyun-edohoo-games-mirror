// The sim explains itself to the UI. The UI never invents a rule: it asks here.
import { BUILDINGS, DAY, MILL_FOREST } from './catalog.js';
import { avgMood, isOpen, jobSlots, stockUnits } from './people.js';
import { accepts, busRoute, timetable } from './transit.js';
import { holdOf } from './economy.js';
import { canWalk } from './grid.js';
import { findDoor, forestNear, inPowerRange, noiseOf, sizeOf, staffed } from './world.js';

/** The placement hint uses the same door and power rules as refresh(). */
export function placementInfo(s, type, x, y) {
  const [w, h] = sizeOf(type);
  const site = { x, y, w, h };
  const def = BUILDINGS[type];
  const door = def.cat === 'decor' ? -1 : findDoor(s, site);
  const warnings = [];
  if (def.cat !== 'decor' && door < 0) warnings.push('why.noRoad');
  else if (def.units && !stationAccess(s, door)) warnings.push('why.noStation');
  if (def.power && !s.buildings.some((p) => p.type === 'power' && p.door >= 0 && inPowerRange(p, site))) warnings.push('why.needPower');
  return { door, warnings };
}

function stationAccess(s, door) {
  const station = s.buildings.find((b) => b.type === 'station');
  return station && canWalk(s, station.door, door);
}

/** What stops a building from working, as copy keys. Empty means it works. */
export function problems(s, b) {
  const def = BUILDINGS[b.type];
  const out = [];
  if (b.locked) return out;
  if (def.cat === 'decor') return out;
  if (b.door < 0) out.push({ key: 'why.noRoad' });
  else if (b.type === 'busstop' || b.type === 'depot') {
    const route = busRoute(s);
    if (!route) out.push({ key: 'why.noLoop' });
    else if (b.type === 'busstop' && !route.index.has(b.id)) out.push({ key: 'why.offLoop' });
  }
  if (def.power && !b.powered) {
    // a plant in reach that has no road is the usual cause: say so here, not only on the plant
    const idle = s.buildings.some((p) => p.type === 'power' && p.door < 0 && inPowerRange(p, b));
    out.push({ key: idle ? 'why.plantNoRoad' : 'why.noPower' });
  }
  if (def.jobs && !b.workers.length) out.push({ key: 'why.noWorkers' });
  // a counter with nobody behind it: soft, since workers walk in at opening time
  else if ((def.cat === 'shop' || def.cat === 'service') && def.jobs && isOpen(s, b) && !staffed(b)) out.push({ key: 'why.unstaffed', soft: true });
  if (def.takes && stockUnits(b) <= 0) out.push({ key: 'why.noStock' });
  if (def.uses && !(b.stock[def.uses] > 0)) out.push({ key: 'why.noInput' });
  // hard only once the yard is full and the work has stopped; before that the output only waits
  if (def.makes && b.stuckGood) out.push({ key: b.stuckGood === 'full' ? 'why.buyersFull' : 'why.noBuyer', soft: b.out < holdOf(b) });
  // a truck of this building waited in traffic for a long time within the last hour
  if (b.jamAt != null && s.min - b.jamAt < 60) out.push({ key: 'why.jammed' });
  if (def.forest) {
    // below `min` the mill stops: a hard problem. Between `min` and `full` it is only slow.
    const f = forestNear(s, b.x, b.y);
    if (f < MILL_FOREST.min) out.push({ key: 'why.noForest' });
    else if (f < MILL_FOREST.full) out.push({ key: 'why.lowForest', soft: true });
  }
  if (b.units) {
    if (b.door >= 0 && !stationAccess(s, b.door)) out.push({ key: 'why.noStation' });
    const noise = noiseOf(s, b);
    if (noise) out.push({ key: 'why.noisy', soft: true, p: { n: noise } });
    const n = b.units.filter((u) => !u).length;
    if (n) out.push({ key: 'why.vacant', p: { n } });
  }
  if (def.hours && b.door >= 0 && !isOpen(s, b) && !out.length) out.push({ key: 'why.closed', soft: true });
  return out;
}

/** Next departure hour of a terminal, or null. */
export function nextService(s, type) {
  const hours = timetable(type);
  if (!hours) return null;
  const h = (s.min % DAY) / 60;
  return hours.find((x) => x > h) ?? hours[0];
}

export function buyersOf(s, good) {
  return s.buildings.filter((b) => accepts(b, good));
}

export function townStats(s) {
  const adults = s.citizens.filter((c) => c.age === 'adult');
  const jobs = s.buildings.reduce((n, b) => n + jobSlots(b), 0);
  const units = s.buildings.reduce((n, b) => n + (b.units ? b.units.length : 0), 0);
  const used = s.households.length;
  const mood = Math.round(avgMood(s.citizens));
  const last = s.history.at(-1);
  // what the town earns from running, before building: gifts count, upgrades do not
  const net = last ? last.sales + (last.bonus || 0) + (last.cars || 0) + last.rent + last.exports + (last.fares || 0) + (last.gifts || 0) - (last.imports || 0) - last.wages - last.upkeep - (last.pension || 0) : 0;
  return { pop: s.citizens.length, adults: adults.length, employed: adults.filter((c) => c.job).length, jobs, units, used, mood, fame: Math.round(s.fame), net };
}
