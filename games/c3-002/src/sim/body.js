// Needs as a function of time. An agent's needs are stored as they were at `a.bt` (game
// minutes); everything after that follows from what the agent is doing, in closed form.
// So a sleeper, a worker at a desk or a guest in a hotel costs nothing until something reads
// or changes their needs. Change the mode (act or place) only after `settle`.
import { LIFE, PEOPLE } from './catalog.js';
import { appealOf } from './world.js';

export const EAT_BELOW = 62; // eat from the pantry when food is below this, at home

const clamp = (v) => (v < 0 ? 0 : v > 100 ? 100 : v);

/** What the agent is doing, as far as its body cares. */
function modeOf(s, a) {
  const hh = a.kind === 'res' ? s.hhById.get(a.hh) : null;
  const asleep = a.act.k === 'sleep' && !!a.here;
  const atHome = !!hh && !!a.here && a.here === hh.home;
  let healthK = 0; // steady health pull, per hour, besides hunger and tiredness
  if (a.age === 'elder') healthK -= 0.25;
  const home = hh && s.byId.get(hh.home);
  if (home) {
    const ap = s._apOld?.get(home.id) ?? appealOf(s, home); // _apOld: refresh settles on the old appeal
    if (ap < 30) healthK -= (30 - ap) * 0.02;
  }
  return { asleep, atHome, restMul: a.act.k === 'work' && a.here ? 1.2 : 1, healthK };
}

export const foodRate = (a) => PEOPLE.foodDecay[a.age || 'adult'];

/**
 * Needs at game minute `t` (default now). Pure: the stored needs do not change.
 * Food, rest and fun move in straight lines with clamps. Health relaxes toward 82 at 1% per
 * hour, pulled down while food is below 20 or rest below 15: exact on each piece between
 * those crossings.
 */
export function needsAt(s, a, t = s.min) {
  const n = a.need;
  const dt = Math.max(0, (t - (a.bt ?? t)) / 60);
  if (dt === 0) return { food: n.food, rest: n.rest, fun: n.fun, health: n.health };
  const m = modeOf(s, a);
  const df = foodRate(a);
  const food = Math.max(0, n.food - df * dt);
  const dr = m.asleep ? PEOPLE.restGain : -PEOPLE.restDecay * m.restMul;
  const rest = clamp(n.rest + dr * dt);
  let fun = n.fun;
  const cap = a.trait === 'homebody' ? LIFE.homebodyFun : 70;
  if (m.atHome && !m.asleep) fun = fun < cap ? Math.min(cap, fun + PEOPLE.funAtHome * dt) : Math.max(cap, fun - PEOPLE.funDecay * dt);
  else if (!m.asleep) fun = Math.max(0, fun - PEOPLE.funDecay * dt);
  // health: split the span where food crosses 20 or rest crosses 15
  const cuts = [0, dt];
  if (n.food > 20 && food < 20) cuts.push((n.food - 20) / df);
  if ((n.rest - 15) * (rest - 15) < 0) cuts.push((15 - n.rest) / dr);
  cuts.sort((x, y) => x - y);
  let h = n.health;
  for (let i = 1; i < cuts.length; i++) {
    const len = cuts[i] - cuts[i - 1];
    if (len <= 0) continue;
    const mid = (cuts[i] + cuts[i - 1]) / 2;
    let k = m.healthK;
    if (n.food - df * mid < 20) k -= 1.5;
    if (clamp(n.rest + dr * mid) < 15) k -= 0.8;
    const target = 82 + k / 0.01;
    h = clamp(target + (h - target) * Math.exp(-0.01 * len));
  }
  return { food, rest, fun, health: h };
}

/** Bring the stored needs up to now. Call before changing an agent's act, place or needs. */
export function settle(s, a) {
  if (a.bt === s.min) return a.need;
  const n = needsAt(s, a);
  a.need.food = n.food;
  a.need.rest = n.rest;
  a.need.fun = n.fun;
  a.need.health = n.health;
  a.bt = s.min;
  return a.need;
}

/** The game minute at which a resident at home with food in the pantry gets hungry enough to eat. */
export function eatTime(s, a) {
  if (a.kind !== 'res' || !a.here || a.trip) return Infinity;
  const hh = s.hhById.get(a.hh);
  if (!hh || a.here !== hh.home || hh.pantry < 1) return Infinity;
  const bt = a.bt ?? s.min;
  if (a.need.food < EAT_BELOW) return bt;
  return bt + ((a.need.food - EAT_BELOW) / foodRate(a)) * 60;
}

/** Eat from the pantry while hungry and at home. Returns true if the agent ate. */
export function eatAtHome(s, a) {
  if (eatTime(s, a) > s.min) return false;
  const hh = s.hhById.get(a.hh);
  settle(s, a);
  let ate = false;
  while (a.need.food < EAT_BELOW + 1e-9 && hh.pantry >= 1) {
    hh.pantry -= 1;
    a.need.food = Math.min(100, a.need.food + PEOPLE.foodPerUnit);
    ate = true;
  }
  return ate;
}
