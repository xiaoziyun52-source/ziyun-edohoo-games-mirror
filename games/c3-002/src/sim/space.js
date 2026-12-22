// The space program: the late-game sink. A town with a launch site funds one mission at a time.
// The crew prepares the rocket for the mission's days, counted at midnight on days the site has
// crew and power. Launch is at SPACE.launchHour; a storm puts it off a day. Each launch adds
// attraction for good (more tourists), fame, and a mood part `launch` for SPACE.prideDays.
import { BUILDINGS, DAY, MISSIONS, SPACE } from './catalog.js';
import { center, logEvent, staffed } from './world.js';

export const blankSpace = () => ({ done: 0, k: null, left: 0, launch: null, proud: 0 });

/** Mission `k` (0 = the first). Past the list: deep-space probe n, twice the cost each time. */
export function missionOf(k) {
  if (k < MISSIONS.length) return { ...MISSIONS[k], k };
  const last = MISSIONS[MISSIONS.length - 1];
  const n = k - MISSIONS.length + 1;
  return { id: 'deep', n, k, cost: last.cost * 2 ** n, days: last.days };
}

export const siteOf = (s) => s.buildings.find((b) => b.type === 'spaceport' && !b.locked);

/** Why the next mission cannot be funded now, as a copy key, or null. */
export function fundReason(s) {
  if (!siteOf(s)) return 'err.noSite';
  if (s.space.k !== null) return 'err.missionOn';
  if (s.fund < missionOf(s.space.done).cost) return 'err.fund';
  return null;
}

export function fundMission(s) {
  const why = fundReason(s);
  if (why) return { ok: false, why };
  const m = missionOf(s.space.done);
  s.fund -= m.cost;
  s.day.space += m.cost;
  s.space.k = m.k;
  s.space.left = m.days;
  logEvent(s, 'log.missionFunded', { m: m.id, n: m.n });
  return { ok: true };
}

/** Midnight: a day of work on the rocket, if the site had its crew and power. */
export function spaceDaily(s) {
  const sp = s.space;
  if (sp.k === null || sp.launch !== null) return;
  const site = siteOf(s);
  if (!site || !site.powered || !staffed(site)) return;
  if (--sp.left <= 0) sp.launch = s.min + SPACE.launchHour * 60;
}

/** Every tick: launch when it is time, and fly the rocket. */
export function stepSpace(s) {
  const sp = s.space;
  if (sp.launch !== null && s.min >= sp.launch) {
    const site = siteOf(s);
    const m = missionOf(sp.k);
    if (!site) { sp.launch = null; sp.left = 1; return; } // the site is gone: build a new one to fly
    if (s.weather === 'storm') {
      sp.launch += DAY;
      logEvent(s, 'log.launchStorm', {});
      return;
    }
    const [x, y] = center(site);
    s.vehicles.push({ id: s.nextId++, kind: 'rocket', x, y, z: 0, vz: 0.15 });
    s.vById.set(s.nextId - 1, s.vehicles[s.vehicles.length - 1]);
    sp.done = Math.max(sp.done, sp.k + 1);
    sp.k = null;
    sp.launch = null;
    sp.proud = s.min + SPACE.prideDays * DAY;
    s.fame = Math.min(100, s.fame + SPACE.fame);
    s.events?.push({ e: 'launch', id: site.id, m: m.id, n: m.n });
    logEvent(s, 'log.launched', { m: m.id, n: m.n });
  }
  for (const v of s.vehicles) {
    if (v.kind !== 'rocket') continue;
    v.z += v.vz;
    v.vz = Math.min(4, v.vz * 1.025);
    if (v.z > 600) v.dead = true;
  }
}

/** The attraction the program adds: SPACE.attraction for each mission flown. */
export const spaceAttraction = (s) => (s.space?.done || 0) * SPACE.attraction;

/** Unique buildings: one per town. */
export const isUnique = (type) => Boolean(BUILDINGS[type].unique);
