// Who needs the tick's attention. An agent is in exactly one place:
// - `s.movers`: on a trip. Stepped every tick, in id order.
// - the wake heap: waiting. Woken at `act.until`, or earlier when it gets hungry at home.
// A waiting agent costs nothing per tick. Everything here is rebuilt from the saved agents by
// `initSched`, and gives the same order as the live structures, so a loaded save runs on exactly.
//
// `s.atWork` and `s.atSchool` list the agents in their job or school building, in id order.
// `place(s, a)` keeps them current: call it after an agent's `here`, `job`, `school` or `age`
// changes. Code that changes many agents at once calls `placeAll`.
import { MIN_PER_TICK } from './catalog.js';
import { eatTime } from './body.js';
import { clockIn, clockOut, recountAll, settleLearn } from './work.js';

// ---- id-sorted agent lists -------------------------------------------------------------------

function find(list, id) {
  let lo = 0, hi = list.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (list[mid].id < id) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

export function addSorted(list, a) {
  const i = find(list, a.id);
  if (list[i] !== a) list.splice(i, 0, a);
}

export function dropSorted(list, a) {
  const i = find(list, a.id);
  if (list[i] === a) list.splice(i, 1);
}

// ---- wake heap: entries [t, id, tok], earliest first, then lowest id -------------------------

const before = (x, y) => x[0] < y[0] || (x[0] === y[0] && x[1] < y[1]);

function push(h, e) {
  h.push(e);
  let i = h.length - 1;
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (!before(h[i], h[p])) break;
    [h[i], h[p]] = [h[p], h[i]];
    i = p;
  }
}

function pop(h) {
  const top = h[0], last = h.pop();
  if (h.length) {
    h[0] = last;
    let i = 0;
    for (;;) {
      const l = 2 * i + 1, r = l + 1;
      let m = i;
      if (l < h.length && before(h[l], h[m])) m = l;
      if (r < h.length && before(h[r], h[m])) m = r;
      if (m === i) break;
      [h[i], h[m]] = [h[m], h[i]];
      i = m;
    }
  }
  return top;
}

/**
 * The tick at which a waiting agent next needs a look: never earlier than the next tick.
 * Rounded up to a tick, so agents due in the same tick wake in id order whether the time
 * was set in play or computed again after a load.
 */
export function wakeTime(s, a) {
  const t = Math.min(a.act.until, eatTime(s, a));
  if (t === Infinity) return t;
  return Math.max(Math.ceil(t / MIN_PER_TICK) * MIN_PER_TICK, s.min + MIN_PER_TICK);
}

/** (Re)schedule a waiting agent. An agent on a trip goes on the movers list instead. */
export function schedule(s, a) {
  if (a.trip) return addSorted(s.movers, a);
  const t = wakeTime(s, a);
  if (t === Infinity) { s.wakeTok.delete(a.id); return; } // waits for an outside event (a train)
  const tok = ++s.tok;
  s.wakeTok.set(a.id, tok);
  push(s.heap, [t, a.id, tok]);
}

/** The agent starts a trip: it leaves the heap for the movers list. */
export function startMoving(s, a) {
  s.wakeTok.delete(a.id);
  addSorted(s.movers, a);
}

/** Forget an agent that left town. */
export function unschedule(s, a) {
  s.wakeTok.delete(a.id);
  dropSorted(s.movers, a);
  if (a.kind === 'res') { a.here = 0; place(s, a); }
}

/** Pop every agent due at or before now, in (time, id) order. */
export function dueAgents(s, out) {
  out.length = 0;
  const h = s.heap;
  while (h.length && h[0][0] <= s.min) {
    const [, id, tok] = pop(h);
    if (s.wakeTok.get(id) !== tok) continue; // stale: the agent was rescheduled or left
    s.wakeTok.delete(id);
    const a = s.cById.get(id);
    if (a) out.push(a);
  }
  // a heap full of stale entries is rebuilt, so it never grows without bound
  if (h.length > 64 && h.length > 4 * s.wakeTok.size) rebuildHeap(s);
  return out;
}

function rebuildHeap(s) {
  const live = s.heap.filter((e) => s.wakeTok.get(e[1]) === e[2]);
  s.heap = [];
  for (const e of live) push(s.heap, e);
}

/** Keep `s.inside` (building id -> residents inside, in id order) current for one agent. */
function occupy(s, a) {
  if (a.kind !== 'res') return;
  const was = s.inAt.get(a.id) || 0, now = a.here || 0;
  if (was === now) return;
  if (was) {
    const list = s.inside.get(was);
    if (list) { dropSorted(list, a); if (!list.length) s.inside.delete(was); }
  }
  if (now) {
    if (!s.inside.has(now)) s.inside.set(now, []);
    addSorted(s.inside.get(now), a);
    s.inAt.set(a.id, now);
  } else s.inAt.delete(a.id);
}

// An agent is at work while `c.wt` is set, and in class while `c.lt` is set (see work.js).
export function place(s, a) {
  const was = s.inAt.get(a.id) || 0;
  occupy(s, a);
  const work = !!a.here && a.here === a.job;
  const school = !work && !!a.here && a.age === 'child' && a.here === a.school;
  if (work !== (a.wt !== undefined)) {
    if (work) { addSorted(s.atWork, a); clockIn(s, a, s.byId.get(a.here)); }
    else { dropSorted(s.atWork, a); clockOut(s, a, was); }
  }
  if (school !== (a.lt !== undefined)) {
    if (school) { addSorted(s.atSchool, a); a.lt = s.min; }
    else { dropSorted(s.atSchool, a); settleLearn(s, a); delete a.lt; }
  }
}

/**
 * Rebuild the lists from the agents. Game code that changes jobs in bulk calls `settleWork`
 * first, so nobody loses pay; a loaded save keeps each `c.wt` and `c.lt`.
 */
export function placeAll(s) {
  s.atWork = [];
  s.atSchool = [];
  s.inside = new Map();
  s.inAt = new Map();
  for (const c of s.citizens) {
    let work = false, school = false;
    if (c.here) {
      if (!s.inside.has(c.here)) s.inside.set(c.here, []);
      s.inside.get(c.here).push(c);
      s.inAt.set(c.id, c.here);
      work = c.job === c.here;
      school = !work && c.age === 'child' && c.school === c.here;
    }
    if (work) { s.atWork.push(c); c.wt ??= s.min; } else delete c.wt;
    if (school) { s.atSchool.push(c); c.lt ??= s.min; } else delete c.lt;
  }
  recountAll(s);
}

/** Build every structure from the agents. Citizens are kept in id order, and so are tourists. */
export function initSched(s) {
  s.movers = [];
  s.heap = [];
  s.wakeTok = new Map();
  s.tok = 0;
  for (const a of s.citizens) schedule(s, a);
  for (const a of s.tourists) schedule(s, a);
  placeAll(s);
}

/** Make sure the structures exist (an agent can be added before `prepare`). */
export function ensureSched(s) {
  if (!s.heap) initSched(s);
}
