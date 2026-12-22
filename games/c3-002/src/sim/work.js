// Work and school in spans, not ticks. A worker clocks in when they arrive at their job (`c.wt`,
// the game minute they are paid up to). Pay and skill for the time since then are settled at
// each hour mark, when the worker leaves, and before anything changes jobs in bulk. Children at
// school work the same way with `c.lt`. So a full office costs nothing per tick.
//
// A settled span pays for the minutes the building was open by its hours, with the same edges
// as a per-tick count. Skill grows in a straight line up to its cap, and the wage follows the
// skill, so the pay of a span is exact in closed form.
//
// `b.present` and `b.skillSum` (workers in the building and their skill) are kept current on
// every arrival, departure and settle. They are recomputed in id order each time, so a loaded
// save gets the same numbers.
import { BUILDINGS, DAY, MIN_PER_TICK, PEOPLE } from './catalog.js';
import { comboBonus, staffed, upBonus } from './world.js';
import { checkTitle, skillMul } from './life.js';

export const SKILL_MAX = 10;
export const WORK_SKILL = 0.015; // skill per hour at work, before traits
export const SCHOOL_SKILL = 0.08; // skill per hour in class, before combos and levels

/** Commute data and the missed job fair belong to one employment. */
export function changeJob(c, job) {
  c.job = job;
  c.commute = 0;
  c.held = 0;
  delete c.routeGap;
}

/** Open minutes of `hours` in a span: the ticks that end in (t0, t1] at an open hour. */
export function openMinutes(hours, t0, t1) {
  if (t1 <= t0) return 0;
  if (!hours || (hours[0] <= 0 && hours[1] >= 24)) return t1 - t0;
  const u0 = t0 + MIN_PER_TICK, u1 = t1 + MIN_PER_TICK;
  let m = 0;
  for (let d = Math.floor(u0 / DAY); d * DAY < u1; d++) {
    const a = d * DAY + hours[0] * 60, b = d * DAY + hours[1] * 60;
    m += Math.max(0, Math.min(u1, b) - Math.max(u0, a));
  }
  return m;
}

/** Skill after `h` hours at `rate` per hour, and the mean skill over those hours. */
function grow(s0, rate, h) {
  const end = s0 + rate * h;
  if (end <= SKILL_MAX) return [end, (s0 + end) / 2];
  if (s0 >= SKILL_MAX) return [s0, s0];
  const tc = (SKILL_MAX - s0) / rate;
  return [SKILL_MAX, (((s0 + SKILL_MAX) / 2) * tc + SKILL_MAX * (h - tc)) / h];
}

/** Pay a worker at work for the time since they were last paid. */
export function settlePay(s, c) {
  const t0 = c.wt ?? s.min;
  c.wt = s.min;
  const b = s.byId.get(c.job);
  if (!b || b.locked || b.door < 0) return;
  const h = openMinutes(BUILDINGS[b.type].hours, t0, s.min) / 60;
  if (h <= 0) return;
  const before = c.skill;
  const [after, mean] = grow(before, WORK_SKILL * skillMul(c), h);
  const w = (PEOPLE.wageBase + PEOPLE.wageSkill * mean) * h;
  s.fund -= w;
  b.led.wages += w;
  s.day.wages += w;
  const hh = s.hhById.get(c.hh);
  if (hh) hh.wallet += w;
  c.skill = after;
  checkTitle(s, c, before, b);
}

/** A child in class learns for the time since the last settle, while a teacher is in. */
export function settleLearn(s, c) {
  const t0 = c.lt ?? s.min;
  c.lt = s.min;
  const sc = s.byId.get(c.school);
  if (!sc || t0 >= s.min || !staffed(sc)) return;
  const rate = SCHOOL_SKILL * (1 + comboBonus(sc, 'learn') + upBonus(sc, 'learn'));
  c.skill = Math.min(SKILL_MAX, c.skill + rate * ((s.min - t0) / 60));
}

/** Count the workers in a building and their skill, in id order. */
export function countStaff(s, b) {
  let n = 0, sum = 0;
  const list = s.inside && s.inside.get(b.id);
  if (list) for (const c of list) if (c.job === b.id) { n++; sum += c.skill; }
  b.present = n;
  b.skillSum = sum;
}

/** Count class time at the old rate before staffing or school level changes. */
export function settleClass(s, b) {
  if (!b || !BUILDINGS[b.type].seats) return;
  const list = s.inside.get(b.id);
  if (list) for (const c of list) if (c.lt !== undefined && c.school === b.id) settleLearn(s, c);
}

/** A worker arrives at their job building `b`. Call after `s.inside` has them. */
export function clockIn(s, c, b) {
  settleClass(s, b);
  c.wt = s.min;
  if (b) countStaff(s, b);
}

/** A worker leaves their job building `id`. Call after `s.inside` has dropped them. */
export function clockOut(s, c, id) {
  const b = s.byId.get(id);
  settleClass(s, b);
  settlePay(s, c);
  delete c.wt;
  if (b) countStaff(s, b);
}

/** Settle every worker and pupil, then recount every building. Hourly, and before bulk changes. */
export function settleWork(s) {
  if (!s.atWork) return;
  for (const c of s.atSchool) settleLearn(s, c);
  for (const c of s.atWork) settlePay(s, c);
  recountAll(s);
}

/** Recount `present` and `skillSum` for every building from `s.atWork`. */
export function recountAll(s) {
  for (const b of s.buildings) { b.present = 0; b.skillSum = 0; }
  for (const c of s.atWork) {
    const b = s.byId.get(c.here);
    if (b) { b.present++; b.skillSum += c.skill; }
  }
}
