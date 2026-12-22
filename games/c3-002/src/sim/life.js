// Life at the scale of one resident, in the way of a Kairosoft town: each person has a trait and
// a favorite place, makes friends where they linger, falls in love, marries and has children,
// asks the player for things, and earns titles at work. Everything here runs on events (an
// arrival, the daily close, the morning) and never per tick, so a large town pays nothing extra.
import { BUILDINGS, DAY, FAVORITES, LIFE, OUTDOOR, TRAITS, UPGRADABLE, UPGRADE } from './catalog.js';
import { canWalk, streetOf } from './grid.js';
import { chance, hash2, pick, rand } from './rng.js';
import { appealOf, center, logEvent, lvOf } from './world.js';
import { settle } from './body.js';
import { place, schedule } from './sched.js';
import { vacancies } from './people.js';

const dayOf = (s) => Math.floor(s.min / DAY);

/** Give a new resident a trait, a favorite place and an empty address book. */
export function giveLife(s, c) {
  c.trait = pick(s, TRAITS);
  c.fav = pick(s, FAVORITES);
  c.ties = [];
  c.spouse = 0;
}

/** Fill life fields on a resident from an old save, without touching the random stream. */
export function fillLife(c) {
  if (!c.trait) c.trait = TRAITS[Math.floor(hash2(c.id, 7, 1) * TRAITS.length)];
  if (!c.fav) c.fav = FAVORITES[Math.floor(hash2(c.id, 9, 2) * FAVORITES.length)];
  if (!Array.isArray(c.ties)) c.ties = [];
  if (!Number.isFinite(c.spouse)) c.spouse = 0;
}

export function emote(s, b, k) {
  if (b) s.events?.push({ e: 'emote', id: b.id, k });
}

// ---- Trait effects ---------------------------------------------------------------------------

export const hungryAt = (c) => (c.trait === 'foodie' ? LIFE.foodieHungry : 40);
export const skillMul = (c) => (c.trait === 'diligent' ? LIFE.diligentSkill : 1);

/** Extra fun and the good memory from a visit. Call from an arrival, after the needs settled. */
export function enjoy(s, a, b, purpose) {
  if (a.kind !== 'res') return;
  if (purpose === 'meal' && a.trait === 'foodie') a.need.fun = Math.min(100, a.need.fun + LIFE.foodieFun);
  if (purpose === 'fun' && a.trait === 'outdoorsy' && OUTDOOR.has(b.type)) a.need.fun = Math.min(100, a.need.fun + BUILDINGS[b.type].fun * (LIFE.outdoorFun - 1));
  if (b.type === a.fav || (b.type === 'mall' && a.fav === 'store')) { // a mall is a big store
    a.need.fun = Math.min(100, a.need.fun + LIFE.favFun);
    a.treat = s.min + LIFE.treatMin;
    emote(s, b, 'heart');
  }
}

// ---- Ties ------------------------------------------------------------------------------------

export const tieWith = (a, id) => a.ties?.find((t) => t.id === id) || null;
const grown = (c) => c.age === 'adult' || c.age === 'elder';
const single = (c) => c.age === 'adult' && !c.spouse;
const courting = (c) => c.ties.some((t) => t.k === 'love');

/** Older saves can have overlapping courtships. Only mutual ties between single adults compete. */
function repairCourtships(s) {
  const pairs = [];
  for (const c of s.citizens) {
    for (const t of c.ties) {
      if (t.k !== 'love') continue;
      const other = s.cById.get(t.id);
      const back = tieWith(other, c.id);
      if (!single(c) || !single(other) || back?.k !== 'love') {
        t.k = 'friend';
        continue;
      }
      if (c.id < other.id) pairs.push({ a: c.id, b: other.id, t, back });
    }
  }
  // Resolve the strongest pair first. Stable ID tie-breaks make the result independent of save order.
  pairs.sort((x, y) => y.t.v - x.t.v || x.a - y.a || x.b - y.b);
  const taken = new Set();
  for (const { a, b, t, back } of pairs) {
    if (taken.has(a) || taken.has(b)) t.k = back.k = 'friend';
    else taken.add(a).add(b);
  }
}

function tieSlot(a, id, v) {
  const existing = tieWith(a, id);
  if (existing) return existing;
  if (a.ties.length < LIFE.maxTies) return {};
  let weakest = null;
  for (const t of a.ties) {
    if (t.k === 'friend' && t.v < v && (!weakest || t.v < weakest.v)) weakest = t;
  }
  return weakest;
}

function setTie(s, a, slot, id, v, k) {
  if (!slot.id) a.ties.push(slot);
  else if (slot.id !== id) {
    const old = s.cById.get(slot.id);
    if (old) old.ties = old.ties.filter((t) => t.id !== a.id);
  }
  Object.assign(slot, { id, k, v, d: dayOf(s) });
}

/** Two residents meet. Both sides of a tie always agree. */
export function bumpTie(s, a, o, dv) {
  const prev = tieWith(a, o.id) || tieWith(o, a.id);
  const v = Math.min(100, (prev?.v || 0) + dv), k = prev?.k || 'friend';
  // Check both address books before either one can lose an existing friend.
  const x = tieSlot(a, o.id, v), y = tieSlot(o, a.id, v);
  if (!x || !y) return null;
  setTie(s, a, x, o.id, v, k);
  setTie(s, o, y, a.id, v, k);
  return x;
}

/**
 * An arrival where people linger: look at a few others in the room. One may become a friend,
 * or a closer one. Children meet children, grown-ups meet grown-ups.
 */
export function meet(s, a, b) {
  if (a.kind !== 'res') return;
  const room = s.inside.get(b.id);
  if (!room || room.length < 2) return;
  // friends in the room first: people seek out the faces they know
  const known = [];
  for (const t of a.ties) {
    const o = s.cById.get(t.id);
    if (o && o.here === b.id) known.push(o);
  }
  const n = room.length;
  const start = Math.floor(rand(s) * n);
  for (let i = 0, looked = 0; i < known.length + n && looked < LIFE.meetLook; i++) {
    const o = i < known.length ? known[i] : room[(start + i - known.length) % n];
    if (o === a || o.hh === a.hh || (o.age === 'child') !== (a.age === 'child')) continue;
    looked++;
    const p = LIFE.meetChance * (a.trait === 'social' || o.trait === 'social' ? LIFE.socialMeet : 1);
    if (!chance(s, p)) continue;
    const t = bumpTie(s, a, o, tieWith(a, o.id) ? LIFE.metGain : LIFE.newTie);
    if (!t) return;
    emote(s, b, t.k === 'friend' ? 'note' : 'heart');
    // one sweetheart at a time: a resident who courts someone else stays a friend
    if (t.k === 'friend' && t.v >= LIFE.loveAt && single(a) && single(o) && !courting(a) && !courting(o) && chance(s, LIFE.loveChance)) {
      tieWith(a, o.id).k = 'love';
      tieWith(o, a.id).k = 'love';
      logEvent(s, 'log.sweethearts', { a: a.name, b: o.name });
      emote(s, b, 'heart');
    }
    return;
  }
}

/** Two residents marry: both sides hold one spouse tie at full strength. */
export function marry(s, a, o) {
  bumpTie(s, a, o, 100);
  a.spouse = o.id;
  o.spouse = a.id;
  tieWith(a, o.id).k = tieWith(o, a.id).k = 'spouse';
}

/** A resident leaves town: the spouse is single again. */
export function forget(s, a) {
  const sp = a.spouse && s.cById.get(a.spouse);
  if (sp) sp.spouse = 0;
  for (const t of a.ties) {
    const other = s.cById.get(t.id);
    if (other) other.ties = other.ties.filter((tie) => tie.id !== a.id);
  }
  s.wishes = s.wishes.filter((w) => w.who !== a.id);
}

// ---- Families --------------------------------------------------------------------------------

function memberList(s) {
  const m = new Map();
  for (const c of s.citizens) {
    if (!m.has(c.hh)) m.set(c.hh, []);
    m.get(c.hh).push(c);
  }
  return m;
}

// A road cut can strand a sweetheart away from home. Probe a copy outside because
// streetOf can move a displaced walker onto a nearby street.
function weddingDoor(s, c) {
  if (c.here) return s.byId.get(c.here)?.door ?? -1;
  return streetOf(s, { x: c.x, y: c.y });
}

/**
 * Sweethearts marry when one of them lives alone: that one moves in with the other. When both
 * live with family, they take a free home together (`moveOut`). Both must be able to reach it.
 */
function wed(s, a, o, members) {
  const ha = s.hhById.get(a.hh), ho = s.hhById.get(o.hh);
  if (!ha || !ho || ha.leaving || ho.leaving) return false;
  const na = members.get(ha.id) || [], no = members.get(ho.id) || [];
  const doorA = weddingDoor(s, a), doorB = weddingDoor(s, o);
  const reachable = (home) => home && canWalk(s, doorA, home.door) && canWalk(s, doorB, home.door);
  let mover, from, to;
  if (no.length === 1 && na.length < LIFE.maxMembers) [mover, from, to] = [o, ho, ha];
  else if (na.length === 1 && no.length < LIFE.maxMembers) [mover, from, to] = [a, ha, ho];
  else return moveOut(s, a, o, members, reachable);
  if (!reachable(s.byId.get(to.home))) return false;
  settle(s, mover);
  // the old home is free for a new household
  const oldHome = s.byId.get(from.home);
  if (oldHome?.units) oldHome.units[from.unit] = 0;
  s.households.splice(s.households.indexOf(from), 1);
  s.hhById.delete(from.id);
  to.wallet += from.wallet;
  to.pantry += from.pantry;
  to.wares = Math.max(to.wares, from.wares);
  if (!to.car && from.car) [to.car, to.carDay] = [true, from.carDay];
  mover.hh = to.id;
  members.get(to.id).push(mover);
  members.delete(from.id);
  s.memberCache = null;
  marry(s, a, o);
  // A new home changes when the mover eats, and the merged pantry can feed members who waited
  // with an empty one: every waiting member of the household gets a new wake time.
  for (const c of members.get(to.id)) if (!c.trip && s.wakeTok.has(c.id)) schedule(s, c);
  s.fame = Math.min(100, s.fame + LIFE.weddingFame);
  logEvent(s, 'log.wedding', { a: a.name, b: o.name });
  emote(s, s.byId.get(to.home), 'ring');
  return true;
}

/**
 * A couple who both live with family move into the reachable free home nearest the first one's home,
 * as a new household. Each takes an equal share of the family wallet, pantry and wares; the car
 * stays with the family. A family left with only children keeps its grown-up: no move.
 */
function moveOut(s, a, o, members, reachable) {
  const ha = s.hhById.get(a.hh), ho = s.hhById.get(o.hh);
  if (ha === ho) return false;
  const na = members.get(ha.id) || [], no = members.get(ho.id) || [];
  if (!na.some((c) => c !== a && c.age !== 'child') || !no.some((c) => c !== o && c.age !== 'child')) return false;
  const from = s.byId.get(ha.home);
  if (!from) return false;
  let best = null, bd = Infinity;
  for (const [b, unit] of vacancies(s)) {
    const d = Math.abs(b.x - from.x) + Math.abs(b.y - from.y);
    if (d < bd && reachable(b)) [best, bd] = [[b, unit], d];
  }
  if (!best) return false;
  const [home, unit] = best;
  const hh = {
    id: s.nextId++, name: ha.name, home: home.id, unit,
    wallet: 0, pantry: 0, wares: 0, arrears: 0, sad: 0, car: false, leaving: false, shopper: 0, arrived: s.min,
  };
  for (const [c, fam, list] of [[a, ha, na], [o, ho, no]]) {
    settle(s, c);
    const part = (v) => Math.floor(v / list.length);
    const cash = Math.max(0, part(fam.wallet)), food = part(fam.pantry), wares = part(fam.wares);
    fam.wallet -= cash; fam.pantry -= food; fam.wares -= wares;
    hh.wallet += cash; hh.pantry += food; hh.wares += wares;
    if (fam.shopper === c.id) fam.shopper = 0;
    c.hh = hh.id;
    list.splice(list.indexOf(c), 1);
  }
  s.households.push(hh);
  s.hhById.set(hh.id, hh);
  home.units[unit] = hh.id;
  members.set(hh.id, [a, o]);
  s.memberCache = null;
  marry(s, a, o);
  // the two families have a smaller pantry and the couple a new home: new wake times for all
  for (const c of [...na, ...no, a, o]) if (!c.trip && s.wakeTok.has(c.id)) schedule(s, c);
  s.fame = Math.min(100, s.fame + LIFE.weddingFame);
  logEvent(s, 'log.weddingHome', { a: a.name, b: o.name });
  emote(s, home, 'ring');
  return true;
}

function birth(s, hh, home, newCitizen) {
  const c = newCitizen(s, hh, 'child', home);
  c.days = 0;
  hh.wallet -= LIFE.babyCost;
  schedule(s, c);
  place(s, c);
  logEvent(s, 'log.baby', { name: c.name, family: hh.name });
  emote(s, home, 'baby');
}

/** Midnight: ties fade without meetings, sweethearts may marry, couples may have a child. */
export function dailyLife(s, newCitizen) {
  const d = dayOf(s);
  let needsRepair = false;
  for (const c of s.citizens) {
    if (!c.ties?.length) continue;
    let loves = 0;
    for (let i = c.ties.length - 1; i >= 0; i--) {
      const t = c.ties[i];
      if (!s.cById.has(t.id)) { c.ties.splice(i, 1); continue; }
      if (t.k === 'love') loves++;
      if (t.k === 'spouse' || d - t.d < LIFE.fadeAfter) continue;
      t.v -= LIFE.fade;
      if (t.v <= 0) c.ties.splice(i, 1);
    }
    if (loves > 1 || (loves && !single(c))) needsRepair = true;
  }
  if (needsRepair) repairCourtships(s);
  const members = memberList(s);
  for (const c of s.citizens) {
    if (c.spouse || c.age !== 'adult') continue;
    for (const t of c.ties) {
      if (t.k !== 'love' || t.v < LIFE.weddingAt || t.id < c.id) continue;
      const o = s.cById.get(t.id);
      if (o && single(o) && wed(s, c, o, members)) break;
    }
  }
  for (const hh of s.households.slice()) {
    const list = members.get(hh.id) || [];
    const home = s.byId.get(hh.home);
    if (!home || hh.leaving || list.length >= LIFE.maxMembers || hh.wallet < LIFE.babyCost * 2) continue;
    const couple = list.some((c) => c.age === 'adult' && c.spouse && list.some((o) => o.id === c.spouse));
    if (!couple) continue;
    const mood = list.reduce((m, c) => m + c.mood, 0) / list.length;
    if (mood >= LIFE.babyMood && chance(s, LIFE.babyChance)) birth(s, hh, home, newCitizen);
  }
}

// ---- Mood ------------------------------------------------------------------------------------

/** The life parts of a resident's mood. Each has a name on the person sheet. */
export function lifeParts(s, c, part, members) {
  const out = [];
  let friends = 0, love = false, spouse = false;
  for (const t of c.ties || []) {
    if (t.k === 'spouse') spouse = true;
    else if (t.k === 'love') love = true;
    else if (t.v >= LIFE.friendAt) friends++;
  }
  if (friends) out.push(part('friends', Math.min(LIFE.friendMoodMax, friends * LIFE.friendMood) * (c.trait === 'social' ? LIFE.socialMood : 1)));
  if (love) out.push(part('sweetheart', LIFE.sweetheartMood));
  if (spouse) out.push(part('spouse', LIFE.spouseMood));
  if (c.treat > s.min) out.push(part('treat', LIFE.treatMood));
  if (c.wishMet > s.min) out.push(part('wishMet', LIFE.wishMood));
  const hh = s.hhById.get(c.hh);
  if (c.age !== 'child' && !friends && !love && !spouse && members === 1 && hh && s.min - hh.arrived > LIFE.lonelyDays * DAY) out.push(part('lonely', LIFE.lonelyMood));
  return out;
}

// ---- Titles ----------------------------------------------------------------------------------

/** 0 novice, 1 skilled, 2 expert, 3 master. */
export function titleOf(skill) {
  let i = 0;
  while (i < LIFE.titles.length && skill >= LIFE.titles[i]) i++;
  return i;
}

/** Skill grew at work: a new title is news. */
export function checkTitle(s, c, before, b) {
  const t = titleOf(c.skill);
  if (t === titleOf(before)) return;
  logEvent(s, 'log.title' + t, { name: c.name, type: b.type });
  emote(s, b, 'star');
}

// ---- Wishes ----------------------------------------------------------------------------------

function nearHome(s, c, types) {
  const hh = s.hhById.get(c.hh);
  const home = hh && s.byId.get(hh.home);
  if (!home) return false;
  const [hx, hy] = center(home);
  return s.buildings.some((b) => types.includes(b.type) && b.door >= 0 && !b.locked && Math.max(Math.abs(center(b)[0] - hx), Math.abs(center(b)[1] - hy)) <= LIFE.wishNear);
}

const topLevel = (s, type) => s.buildings.reduce((m, b) => (b.type === type && !b.locked && b.door >= 0 ? Math.max(m, lvOf(b)) : m), 0);
const built = (s, type) => s.buildings.some((b) => b.type === type && b.door >= 0 && !b.locked);
const unlocked = (s, type) => BUILDINGS[type].rank <= s.rank;

/** Is the wish granted? */
export function wishDone(s, w) {
  const c = s.cById.get(w.who);
  if (!c) return false;
  switch (w.k) {
    case 'build': return built(s, w.type);
    case 'park': return nearHome(s, c, ['park', 'plaza']);
    case 'bus': return nearHome(s, c, ['busstop']);
    case 'job': return !!c.job;
    case 'up': return topLevel(s, w.type) >= w.lv;
    default: return false;
  }
}

/** What this resident would ask for, or null. In order: a favorite place or a better one, a park, a bus stop, a job. */
function wishFor(s, c) {
  if (!built(s, c.fav) && unlocked(s, c.fav)) return { k: 'build', type: c.fav };
  // a favorite place that is in town may need a level more
  const next = topLevel(s, c.fav) + 1;
  if (UPGRADABLE.has(c.fav) && next > 1 && next <= UPGRADE.max && UPGRADE.rank[next] <= s.rank && chance(s, 0.5)) return { k: 'up', type: c.fav, lv: next };
  const hh = s.hhById.get(c.hh);
  const home = hh && s.byId.get(hh.home);
  if (home && appealOf(s, home) < 50 && !nearHome(s, c, ['park', 'plaza'])) return { k: 'park', type: 'park' };
  // a household with a car drives: a bus stop does little for it
  if (c.commute > 70 && !hh?.car && unlocked(s, 'busstop') && !nearHome(s, c, ['busstop'])) return { k: 'bus', type: 'busstop' };
  if (c.age === 'adult' && !c.job && s.min - (hh?.arrived || 0) > DAY) return { k: 'job', type: null };
  return null;
}

/** 05:00: maybe one new wish. Old wishes run out. */
export function morningWishes(s) {
  s.wishes = (s.wishes || []).filter((w) => w.until > s.min && s.cById.has(w.who));
  if (s.wishes.length >= LIFE.wishMax || !s.citizens.length) return;
  for (let tries = 0; tries < 12; tries++) {
    const c = s.citizens[Math.floor(rand(s) * s.citizens.length)];
    const hh = s.hhById.get(c.hh);
    if (c.age === 'child' || !hh || hh.leaving || s.wishes.some((w) => w.who === c.id)) continue;
    const w = wishFor(s, c);
    if (!w || s.wishes.some((x) => x.k === w.k && x.type === w.type && (w.k === 'build' || w.k === 'up'))) continue;
    s.wishes.push({ who: c.id, ...w, made: s.min, until: s.min + LIFE.wishDays * DAY });
    logEvent(s, 'log.wish.' + w.k, { name: c.name, type: w.type, lv: w.lv });
    emote(s, s.byId.get(hh.home), 'wish');
    return;
  }
}

/** Every hour: a granted wish pays the town and lifts the resident. */
export function checkWishes(s) {
  if (!s.wishes?.length) return;
  for (let i = s.wishes.length - 1; i >= 0; i--) {
    const w = s.wishes[i];
    if (!wishDone(s, w)) continue;
    s.wishes.splice(i, 1);
    const c = s.cById.get(w.who);
    const gift = LIFE.wishReward + 50 * s.rank;
    s.fund += gift;
    s.day.gifts = (s.day.gifts || 0) + gift;
    s.fame = Math.min(100, s.fame + LIFE.wishFame);
    c.wishMet = s.min + LIFE.wishMoodMin;
    logEvent(s, 'log.wishMet', { name: c.name, amt: gift });
    const hh = s.hhById.get(c.hh);
    emote(s, hh && s.byId.get(hh.home), 'heart');
    s.events?.push({ e: 'wish' });
  }
}
