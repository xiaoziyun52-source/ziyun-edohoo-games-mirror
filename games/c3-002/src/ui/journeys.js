// Resolve destinations from the current town. A link selects a tool or an
// existing site. Only the map and building sheet can spend the player's fund.
import { BUILD_MENU, BUILDINGS, UPGRADE } from '../sim/catalog.js';
import { wishDone } from '../sim/life.js';
import { lvOf, upgradeReason } from '../sim/world.js';
import { t } from '../i18n.js';

export function goalTarget(s, goal) {
  if (goal.key === 'goal.pop') return { tab: 'homes', hint: 'help.grow' };
  if (goal.key === 'goal.jobs') return { tab: 'work', hint: 'help.jobs' };
  if (goal.key === 'goal.levels') {
    const candidates = s.buildings.filter((b) => !upgradeReason(s, b));
    const b = candidates.find((b) => lvOf(b) === UPGRADE.max - 1) || candidates[0];
    return b ? { b } : null;
  }
  const { type } = goal;
  if (!type) return null;
  const list = s.buildings.filter((b) => b.type === type);
  if (BUILDINGS[type].cat === 'landmark') return list.length ? { b: list[0] } : null;
  const cut = list.find((b) => b.door < 0);
  if (cut) return { b: cut };
  return toolTarget(type);
}

export function toolTarget(type, focus = null) {
  const menu = BUILD_MENU.find((m) => m.items.includes(type));
  return menu ? { tab: menu.tab, type, focus } : null;
}

export function wishText(c, w) {
  return t('log.wish.' + w.k, { name: c.name, type: w.type, lv: w.lv });
}

export function wishTarget(s, c, w) {
  if (wishDone(s, w)) return { person: c.id };
  if (w.k === 'up') {
    // Prefer the connected site closest to the requested level.
    let best = null;
    for (const b of s.buildings) {
      if (b.type !== w.type || b.locked || b.door < 0) continue;
      if (!best || lvOf(b) > lvOf(best)) best = b;
    }
    if (best) return { b: best };
  }
  if (w.k === 'park' || w.k === 'bus') {
    const home = s.byId.get(s.hhById.get(c.hh)?.home);
    if (home) return { ...toolTarget(w.type, home), hint: 'help.near' };
  }
  if (w.k === 'job') return { tab: 'work', hint: 'help.jobs' };
  return goalTarget(s, w) || { person: c.id };
}
