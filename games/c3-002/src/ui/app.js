// The phone shell: HUD, build bar, sheets and touch input. It reads the sim and calls its
// public actions. It holds no game rules of its own.
import { BUILD_MENU, BUILDINGS, DAY, LIFE, RANKS, SPACE, SPEEDS, UPGRADABLE, UPGRADE, WEATHER } from '../sim/catalog.js';
import { rankProgress, rateParts } from '../sim/economy.js';
import { jobsOf, memberCounts, moodParts, moodTarget, shiftOf } from '../sim/people.js';
import { nextService, placementInfo, problems, townStats } from '../sim/insight.js';
import {
  appealOf, lvOf, roomsOf, staffBonus, upBonus, upgradeBuilding, upgradeCost, upgradeReason, upkeepFor,
  blockReason, buildingAt, center, clearReason, demolish, footprint, inPowerRange, landmarkBlockers, openLandmark, placeBuilding, sizeOf,
  bridgeCost, roadCost, roadReason, setRoad, avenueCost, avenueReason, setAvenue, clearAvenue, isAvenue,
} from '../sim/world.js';
import { idx, tx, ty } from '../sim/grid.js';
import { needsAt } from '../sim/body.js';
import { titleOf, wishDone } from '../sim/life.js';
import { fundMission, fundReason, missionOf, siteOf } from '../sim/space.js';
import { worldToTileF } from '../gfx/iso.js';
import { addPopup, centerFrame, clampCam, layout, pickVisible, screenToWorld, setZoom, toWorld } from '../gfx/render.js';
import { buildingSprite, variantOf } from '../gfx/sprites.js';
import { t } from '../i18n.js';
import { goalTarget, toolTarget, wishTarget, wishText } from './journeys.js';

const $ = (tag, attrs = {}, ...kids) => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') el.className = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'html') el.innerHTML = v;
    else el.setAttribute(k, v);
  }
  for (const c of kids.flat()) if (c != null && c !== false) el.append(c.nodeType ? c : document.createTextNode(String(c)));
  return el;
};

const icon = (name) => $('span', { class: 'icon ' + name, 'aria-hidden': 'true' });
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const stars = (r) => $('span', { class: 'stars', role: 'img', 'aria-label': t('hud.rank', { r }) },
  Array.from({ length: r }, () => icon('star')));
const money = (n) => (n < 0 ? '-$' : '$') + Math.abs(Math.round(n)).toLocaleString('en-US');
const compact = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 });
const hudMoney = (n) => Math.abs(n) < 10000 ? money(n) : (n < 0 ? '-$' : '$') + compact.format(Math.abs(n));
const clock = (min) => {
  const m = Math.floor(min % DAY);
  return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
};
const skies = new Set(WEATHER.map(([name]) => name));
const tileOf = (k) => [tx(k), ty(k)];

/** The copy for a refusal key. err.rank names the rank the building needs. */
function whyText(why, type = null) {
  return t(why, { name: type ? t('rank.' + BUILDINGS[type].rank) : '' });
}

/** The menu icon of a road tile; an avenue is darker, with a double line down the middle. */
function roadIcon(type = 'road') {
  const c = document.createElement('canvas');
  c.width = 34; c.height = 18;
  const g = c.getContext('2d');
  const ave = type === 'avenue';
  g.fillStyle = ave ? '#4f4f5c' : '#6b6b78';
  g.beginPath(); g.moveTo(17, 1); g.lineTo(33, 9); g.lineTo(17, 17); g.lineTo(1, 9); g.closePath(); g.fill();
  g.fillStyle = ave ? '#f4c64a' : '#f2e6b8';
  if (ave) for (let i = 0; i < 11; i++) { g.fillRect(6 + 2 * i, 3 + i, 2, 1); g.fillRect(6 + 2 * i, 5 + i, 2, 1); }
  else { g.fillRect(9, 5, 3, 1); g.fillRect(16, 8, 3, 1); g.fillRect(23, 11, 3, 1); }
  c.style.width = '50px'; c.style.height = '26px';
  return c;
}

const PAINT = new Set(['road', 'avenue']); // types the player paints tile by tile

function thumb(type, size = 52, locked = false, variant = 1) {
  if (PAINT.has(type)) return roadIcon(type);
  const sp = buildingSprite(type, variant, locked);
  const c = document.createElement('canvas');
  c.width = sp.w;
  c.height = sp.h;
  c.getContext('2d').drawImage(sp.canvas, 0, 0);
  const k = Math.min(size / sp.w, size / sp.h);
  c.style.width = sp.w * k + 'px';
  c.style.height = sp.h * k + 'px';
  return c;
}

export function createApp({ canvas, root, game, renderer: R, save, reset, onEdit = () => {}, sfx = () => {}, prefs = null, onPrefs = () => {} }) {
  const ui = { mode: 'look', tab: 'look', type: null, ghost: null, selected: null, sheet: null, pending: null, dirtyTiles: null, confirmNew: false, alerts: new Set() };
  let s = game();
  let fromSheet = false; // a clear armed from a building sheet returns to Look when done

  // ---- DOM skeleton
  const hud = $('div', { class: 'hud' });
  const clockEl = $('div', { class: 'chip clock' });
  const fundEl = $('button', { class: 'chip fund', onclick: () => openSheet({ kind: 'town' }) });
  const popEl = $('button', { class: 'chip pop', onclick: () => openSheet({ kind: 'town' }) });
  const rankEl = $('button', { class: 'chip rank', onclick: () => openSheet({ kind: 'goals' }) });
  const speedEl = $('button', { class: 'chip speed', onclick: cycleSpeed });
  hud.append(clockEl, fundEl, popEl, rankEl, speedEl);
  const ticker = $('div', { class: 'ticker hide', role: 'status' });
  const warning = $('div', { class: 'save-warning', role: 'alert' }, t('hud.unsaved'));
  warning.hidden = true;
  const hint = $('div', { class: 'hint', style: 'display:none' });
  const bar = $('div', { class: 'bar panel' });
  const tabs = $('div', { class: 'tabs' });
  const items = $('div', { class: 'items' });
  bar.append(tabs, items);
  const sheetEl = $('div', { class: 'sheet panel', style: 'display:none' });
  root.append(hud, warning, ticker, hint, bar, sheetEl);

  const TABS = [{ id: 'look', tool: true }, ...BUILD_MENU.map((m) => ({ id: m.tab })), { id: 'bulldoze', tool: true, danger: true }];
  function drawTabs() {
    tabs.replaceChildren(...TABS.map((tb) => $('button', {
      class: (tb.tool ? 'tool ' : '') + (tb.danger ? 'danger ' : '') + (ui.tab === tb.id ? 'on' : ''),
      'aria-pressed': String(ui.tab === tb.id),
      onclick: () => selectTab(tb.id),
    }, icon(tb.id), t(tb.id === 'look' ? 'tool.inspect' : tb.id === 'bulldoze' ? 'tool.bulldoze' : 'tab.' + tb.id))));
  }

  function drawItems() {
    if (ui.tab === 'look') {
      items.replaceChildren(
        $('button', { class: 'item', 'aria-label': t('tool.zoomIn'), onclick: () => zoomBy(1) }, icon('zoom-in'), t('tool.zoom')),
        $('button', { class: 'item', 'aria-label': t('tool.zoomOut'), onclick: () => zoomBy(-1) }, icon('zoom-out'), t('tool.zoom')),
        $('button', { class: 'item', onclick: () => openSheet({ kind: 'goals' }) }, icon('star'), t('tool.goals')),
        $('span', { class: 'say' }, t('help.inspect')),
      );
      return;
    }
    if (ui.tab === 'bulldoze') {
      items.replaceChildren($('span', { class: 'say' }, t('help.bulldoze')));
      return;
    }
    const menu = BUILD_MENU.find((m) => m.tab === ui.tab);
    items.replaceChildren(...menu.items.map((type) => {
      const def = BUILDINGS[type];
      const locked = def.rank > s.rank;
      const el = $('button', {
        class: 'item' + (ui.type === type ? ' on' : '') + (locked ? ' locked' : ''),
        'data-rank': '★' + def.rank,
        'data-type': type,
        'aria-pressed': String(ui.type === type),
        onclick: () => chooseTool(type),
      }, thumb(type), $('span', { class: 'nm' }, t('b.' + type)), $('span', { class: 'cost' }, '$' + def.cost));
      return el;
    }));
  }

  function chooseTool(type) {
    const def = BUILDINGS[type];
    if (def.rank > s.rank) return say(whyText('err.rank', type));
    clearFeedback();
    ui.type = ui.type === type ? null : type;
    ui.ghost = ui.pending = ui.selected = null;
    drawItems();
    if (!ui.type) return showHint(t('help.cancel'));
    items.querySelector('.on')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    if (PAINT.has(type)) return showHint(t('help.' + type, { cost: bridgeCost }));
    showHint(t('d.' + type, { n: def.radius }) + ' ' + t('help.build'));
  }

  function selectTab(id) {
    if (ui.sheet) closeSheet();
    clearFeedback();
    ui.selected = null;
    items.scrollLeft = 0;
    ui.tab = id;
    ui.type = null;
    ui.ghost = null;
    ui.pending = null;
    ui.mode = id === 'look' ? 'look' : id === 'bulldoze' ? 'bulldoze' : 'build';
    if (id === 'roads') showHint(t('help.chooseRoad'));
    else hideHint();
    fromSheet = false;
    drawTabs();
    drawItems();
  }

  // ---- HUD
  let lastHud = 0;
  function drawHud(now) {
    if (now - lastHud < 200) return;
    lastHud = now;
    const day = Math.floor(s.min / DAY) + 1;
    const night = (s.min % DAY) < 6 * 60 || (s.min % DAY) >= 19 * 60;
    const sky = s.weather === 'sun' && night ? 'moon' : skies.has(s.weather) ? s.weather : 'sun';
    setHtml(clockEl, `<small>${t('hud.day', { d: day })}</small><b>${clock(s.min)} <span class="icon ${sky}" role="img" aria-label="${t('sky.' + sky)}"></span></b>`);
    setHtml(fundEl, `<small>${t('hud.fund')}</small><b class="${s.fund < 0 ? 'neg' : ''}">${hudMoney(s.fund)}</b>`);
    setHtml(popEl, `<small>${t('hud.pop')}</small><b>${s.citizens.length}</b>`);
    const wishes = (s.wishes || []).length;
    const rankName = t('rank.' + s.rank);
    const badge = wishes ? `<i class="badge">${wishes}</i>` : '';
    setHtml(rankEl, `<small>${rankName.length > 8 ? t('hud.rank', { r: s.rank }) : rankName}</small><b class="stars"><span class="icon star" aria-hidden="true"></span> ${s.rank}<span>/${RANKS.length}</span>${badge}</b>`);
    setHtml(speedEl, s.speed === 0 ? '<span class="paused"></span>' : s.speed + '×');
    if (speedEl._speed !== s.speed) {
      speedEl._speed = s.speed;
      speedEl.setAttribute('aria-label', t('stats.speed') + ' ' + s.speed + '×');
    }
  }

  // touch the DOM only when the text changes
  function setHtml(el, html) {
    if (el._html !== html) { el._html = html; el.innerHTML = html; }
  }

  function cycleSpeed() {
    const i = SPEEDS.indexOf(s.speed);
    s.speed = SPEEDS[(i + 1) % SPEEDS.length];
    onEdit();
    lastHud = 0;
  }

  // ---- Ticker, toasts, hints
  let tickerTimer = 0, lastLog = s.log.length ? s.log.at(-1) : null;
  function clearFeedback() {
    clearTimeout(tickerTimer);
    ticker.classList.add('hide');
    root.querySelectorAll('.toast').forEach((el) => el.remove());
  }
  function say(text) {
    ticker.textContent = text;
    ticker.classList.remove('hide');
    clearTimeout(tickerTimer);
    tickerTimer = setTimeout(() => ticker.classList.add('hide'), 3600);
  }
  function toast(text) {
    const el = $('div', { class: 'toast' }, text);
    root.append(el);
    setTimeout(() => el.remove(), 2700);
  }
  function showHint(text) { hint.textContent = text; hint.style.display = ''; }
  function hideHint() { hint.style.display = 'none'; }

  function watchLog() {
    const top = s.log.at(-1);
    if (top && top !== lastLog) {
      lastLog = top;
      if (!ui.pending && !lastPaint && !ui.confirmNew) say(t(top.key, top.p));
    }
  }

  // ---- Actions
  function markDirty(tiles) {
    (ui.dirtyTiles ??= []).push(...tiles);
    onEdit();
  }

  function originFor(type, fx, fy) {
    const [w, h] = sizeOf(type);
    return [Math.round(fx - w / 2), Math.round(fy - h / 2)];
  }

  function tryBuild(fx, fy) {
    const type = ui.type;
    const [x, y] = originFor(type, fx, fy);
    const [w, h] = sizeOf(type);
    const why = blockReason(s, type, x, y);
    const same = ui.pending && ui.pending[0] === x && ui.pending[1] === y;
    ui.ghost = { type, w, h, tiles: [{ x, y, ok: !why }] };
    if (why) { ui.pending = null; sfx('error'); return say(whyText(why, type)); }
    if (!same) {
      ui.pending = [x, y];
      const { door, warnings } = placementInfo(s, type, x, y);
      ui.ghost.door = door;
      ui.ghost.warn = warnings.length > 0;
      return say([...warnings.map((key) => t(key)), t('help.confirm', { cost: BUILDINGS[type].cost })].join(' '));
    }
    const res = placeBuilding(s, type, x, y);
    ui.pending = null;
    ui.ghost = null;
    if (!res.ok) { sfx('error'); return say(whyText(res.why, type)); }
    sfx('build');
    markDirty(footprint(res.b).map(tileOf));
    if (res.b.combos.length) {
      toast(t('combo.new'));
      say(t('combo.' + res.b.combos[0]));
    } else if (res.b.door < 0 && BUILDINGS[type].cat !== 'decor') say(t('help.needRoad'));
    else say(t('log.built', { type }));
    lastLog = s.log.at(-1);
    drawItems();
  }

  let lastPaint = null, dragSpent = 0;
  function paintRoad(fx, fy) {
    const start = !lastPaint;
    if (start) dragSpent = 0; // one drag, one total: a finger lift starts a new one
    const x = Math.floor(fx), y = Math.floor(fy);
    const tiles = [];
    if (lastPaint) {
      // walk the grid from the last tile so a fast drag leaves no gaps
      let [cx, cy] = lastPaint;
      let guard = 0;
      while ((cx !== x || cy !== y) && guard++ < 60) {
        if (cx !== x && (Math.abs(x - cx) >= Math.abs(y - cy) || cy === y)) cx += Math.sign(x - cx);
        else cy += Math.sign(y - cy);
        tiles.push([cx, cy]);
      }
    } else tiles.push([x, y]);
    lastPaint = [x, y];
    let built = 0, lastWhy = null, already = null;
    const ave = ui.type === 'avenue';
    for (const [gx, gy] of tiles) {
      const why = ave ? avenueReason(s, gx, gy) : roadReason(s, gx, gy);
      if (why === 'err.already' || why === 'err.alreadyAvenue') { already = why; continue; }
      if (why) { lastWhy = why; continue; }
      const cost = ave ? avenueCost(s, gx, gy) : roadCost(s, gx, gy);
      if (ave) setAvenue(s, gx, gy);
      else setRoad(s, gx, gy);
      built++;
      dragSpent += cost;
      markDirty([[gx, gy]]);
    }
    if (built) { sfx('tap'); say(t(ave ? 'say.avenue' : 'say.road', { cost: dragSpent })); }
    else if (lastWhy) say(whyText(lastWhy));
    // a tap on an avenue with the avenue tool: say why nothing happened (a drag along one stays quiet)
    else if (start && ave && already === 'err.alreadyAvenue') say(whyText(already));
  }

  function tryBulldoze(fx, fy) {
    const x = Math.floor(fx), y = Math.floor(fy);
    const why = clearReason(s, x, y);
    if (why) {
      ui.ghost = ui.pending = null;
      fromSheet = false;
      sfx('error');
      return say(whyText(why));
    }
    const b = buildingAt(s, x, y);
    const key = b ? 'b' + b.id : x + ',' + y;
    const tilesFor = b ? footprint(b).map((k) => ({ x: tx(k), y: ty(k), ok: false })) : [{ x, y, ok: false }];
    // an avenue steps down to a road first; a second clear takes the road
    const ave = !b && isAvenue(s, idx(x, y));
    if (ui.pending !== key) {
      ui.pending = key;
      ui.ghost = { tiles: tilesFor };
      const households = b?.units?.filter(Boolean).length;
      if (households) return say(t(households === 1 ? 'help.evictOne' : 'help.evict', { type: b.type, n: households }));
      return say(b ? t('help.bulldozeConfirm', { type: b.type }) : t(ave ? 'help.bulldozeAvenue' : 'help.bulldozeRoad'));
    }
    const res = ave ? clearAvenue(s, x, y) : demolish(s, x, y);
    ui.pending = null;
    ui.ghost = null;
    if (!res.ok) { sfx('error'); return say(whyText(res.why)); }
    sfx('clear');
    markDirty(tilesFor.map((o) => [o.x, o.y]));
    // a building cleared from its sheet takes the player back to Look
    if (fromSheet) { fromSheet = false; selectTab('look'); }
  }

  // ---- Picking
  function handleTap(sx, sy) {
    const [wx, wy] = screenToWorld(R, sx, sy);
    const [fx, fy] = worldToTileF(wx, wy);
    if (ui.mode === 'build' && PAINT.has(ui.type)) { lastPaint = null; return paintRoad(fx, fy); }
    if (ui.mode === 'build' && ui.type) return tryBuild(fx, fy);
    const x = Math.floor(fx), y = Math.floor(fy);
    const clear = ui.mode === 'bulldoze';
    const hit = pickVisible(R, wx, wy, clear);
    if (clear) {
      // A highlighted road can be cleared through a roof. A clear armed
      // from a sheet can also be confirmed on that building's upper floors.
      const b = hit?.b;
      if (b && (ui.pending === 'b' + b.id || (!s.road[idx(x, y)] && !buildingAt(s, x, y)))) return tryBulldoze(b.x, b.y);
      return tryBulldoze(fx, fy);
    }
    if (hit?.kind === 'p' && s.cById.has(hit.id)) {
      openSheet({ kind: 'person', id: hit.id });
      return true;
    }
    const b = hit?.b || buildingAt(s, x, y);
    if (b) { openSheet({ kind: 'building', id: b.id }); return true; }
    closeSheet();
    return false;
  }

  // ---- Zoom and pan
  function zoomBy(d, at = null) {
    const sx = at ? at[0] : R.display.width / 2, sy = at ? at[1] : R.display.height / 2;
    const [wx, wy] = screenToWorld(R, sx, sy);
    setZoom(R, R.zoomLevel + d, [sx, sy, wx, wy]);
  }

  const pointers = new Map();
  // `multi` stays set from a second finger until every finger is up: such a gesture never taps
  let pinch = null, drag = null, multi = false, lastTap = { t: 0, x: 0, y: 0, hit: true };
  canvas.addEventListener('pointerdown', (e) => {
    try { canvas.setPointerCapture(e.pointerId); } catch { /* the pointer is already gone */ }
    const p = { x: e.clientX * R.dpr, y: e.clientY * R.dpr };
    pointers.set(e.pointerId, { ...p, sx: p.x, sy: p.y, t: performance.now(), moved: false });
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 };
      drag = null;
      multi = true;
      lastPaint = null;
    } else if (pointers.size === 1) {
      multi = false;
      drag = { x: p.x, y: p.y, cx: R.cam.x, cy: R.cam.y };
      lastPaint = null;
    }
  });
  canvas.addEventListener('pointermove', (e) => {
    const p = pointers.get(e.pointerId);
    if (!p) return;
    p.x = e.clientX * R.dpr;
    p.y = e.clientY * R.dpr;
    if (Math.hypot(p.x - p.sx, p.y - p.sy) > 10 * R.dpr) p.moved = true;
    if (pointers.size === 2 && pinch) {
      const [a, b] = [...pointers.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      if (d / pinch.d > 1.35) { zoomBy(1, [mx, my]); pinch.d = d; }
      else if (d / pinch.d < 0.74) { zoomBy(-1, [mx, my]); pinch.d = d; }
      R.cam.x -= (mx - pinch.mx) / R.k;
      R.cam.y -= (my - pinch.my) / R.k;
      pinch.mx = mx; pinch.my = my;
      clampCam(R);
      return;
    }
    if (pointers.size !== 1 || multi) return;
    if (ui.mode === 'build' && PAINT.has(ui.type)) {
      // paint only once the finger really moves, so a pinch that starts here buys nothing
      if (!p.moved) return;
      if (!lastPaint) {
        const [sx, sy] = screenToWorld(R, p.sx, p.sy);
        const [fx, fy] = worldToTileF(sx, sy);
        lastPaint = null;
        paintRoad(fx, fy);
      }
      const [wx, wy] = screenToWorld(R, p.x, p.y);
      paintRoad(...worldToTileF(wx, wy));
      return;
    }
    if (drag && p.moved && R.zoomLevel > 0) {
      R.cam.x = drag.cx - (p.x - drag.x) / R.k;
      R.cam.y = drag.cy - (p.y - drag.y) / R.k;
      clampCam(R);
    }
  });
  const up = (e) => {
    const p = pointers.get(e.pointerId);
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch = null;
    if (!p) return;
    const wasMulti = multi;
    if (pointers.size === 0) multi = false;
    lastPaint = null;
    if (e.type !== 'pointerup' || wasMulti || pointers.size) {
      lastTap.hit = true;
      return;
    }
    if (!p.moved && performance.now() - p.t < 450) {
      const now = performance.now();
      // double tap on open ground zooms; a first tap that opened a sheet does not count
      const look = ui.mode === 'look' || (ui.mode === 'build' && !ui.type);
      if (look && !lastTap.hit && now - lastTap.t < 320 && Math.hypot(p.x - lastTap.x, p.y - lastTap.y) < 30 * R.dpr) {
        zoomBy(R.zoomLevel >= 2 ? -2 : 1, [p.x, p.y]);
        lastTap.t = 0;
        return;
      }
      const hit = handleTap(p.x, p.y);
      lastTap = { t: now, x: p.x, y: p.y, hit: hit !== false };
    }
  };
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('lostpointercapture', up);
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    zoomBy(e.deltaY < 0 ? 1 : -1, [e.clientX * R.dpr, e.clientY * R.dpr]);
  }, { passive: false });

  // ---- Sheets
  const trail = [];
  function follow(sh) {
    if (ui.sheet) trail.push({ sheet: ui.sheet, scroll: sheetEl.querySelector('.body')?.scrollTop || 0 });
    if (trail.length > 16) trail.shift();
    openSheet(sh, true);
  }

  function goBack() {
    while (trail.length) {
      const { sheet, scroll } = trail.pop();
      if (sheet.kind === 'building' && !s.byId.has(sheet.id)) continue;
      if (sheet.kind === 'person' && !s.cById.has(sheet.id)) continue;
      openSheet(sheet, true, scroll);
      if (sheet.kind === 'building') centerOn(s.byId.get(sheet.id));
      return;
    }
    closeSheet();
  }

  function openSheet(sh, nested = false, scroll = 0) {
    clearFeedback();
    if (!nested) trail.length = 0;
    // Hidden tools must never keep spending money or confirm a pending clear.
    if (ui.tab !== 'look') selectTab('look');
    ui.confirmNew = false;
    ui.sheet = sh;
    if (sh.kind === 'building') ui.selected = { b: s.byId.get(sh.id) };
    else ui.selected = null;
    sheetEl.style.display = '';
    bar.style.visibility = 'hidden';
    hideHint();
    drawSheet(true, scroll);
    const person = ui.selected?.person;
    if (person) {
      const here = s.byId.get(person.here);
      if (here) centerOn(here);
      else centerMap(person.x, person.y);
    }
  }
  function closeSheet() {
    trail.length = 0;
    if (ui.sheet?.kind === 'goals' && Math.floor(s.min / DAY) === 0 && !s.log.some((l) => l.key === 'log.built')) showHint(t('onboard.build'));
    ui.sheet = null;
    ui.selected = null;
    ui.confirmNew = false;
    sheetEl.style.display = 'none';
    bar.style.visibility = '';
  }

  let lastSheet = 0;
  // Leave a pressed button or a scrolling sheet in place until the gesture ends.
  const touches = new Set();
  sheetEl.addEventListener('pointerdown', (e) => touches.add(e.pointerId));
  const release = (e) => touches.delete(e.pointerId);
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);

  function drawSheet(force = false, scroll = null) {
    if (!ui.sheet) return;
    const now = performance.now();
    if (!force && (touches.size || now - lastSheet < 400)) return;
    lastSheet = now;
    const scrollTop = scroll ?? sheetEl.querySelector('.body')?.scrollTop ?? 0;
    let content;
    if (ui.sheet.kind === 'building') content = buildingSheet(s.byId.get(ui.sheet.id));
    else if (ui.sheet.kind === 'person') content = personSheet(s.cById.get(ui.sheet.id));
    else if (ui.sheet.kind === 'goals') content = goalsSheet();
    else content = townSheet();
    if (!content) return goBack();
    // a timed redraw that changes nothing keeps the old nodes, so taps and scroll are not lost
    const html = content.head.outerHTML + content.body.outerHTML;
    if (!force && html === sheetEl._html) return;
    sheetEl._html = html;
    sheetEl.replaceChildren(content.head, content.body);
    content.body.scrollTop = scrollTop;
  }

  function head(icon, title, sub) {
    return $('div', { class: 'head' },
      trail.length ? $('button', { class: 'back', onclick: goBack, 'aria-label': t('sheet.back') }, '‹') : null,
      icon, $('div', {}, $('h2', {}, title), sub ? $('div', { class: 'sub' }, sub) : null), $('button', { class: 'x', onclick: closeSheet, 'aria-label': t('sheet.close') }, '×'));
  }
  const stat = (label, value) => $('div', { class: 'stat' }, $('small', {}, label), $('b', {}, value));

  function routeButton(label, to) {
    return $('button', { class: 'btn route', onclick: () => navigate(to) }, label, ' ›');
  }

  function buildingSheet(b) {
    if (!b) return null;
    ui.selected = { b };
    const def = BUILDINGS[b.type];
    const body = $('div', { class: 'body' });
    const sub = def.hours ? t('sheet.hours', { a: def.hours[0], b: def.hours[1] }) : b.units ? t('sheet.appeal', { n: appealOf(s, b) }) : null;
    if (b.locked) {
      body.append($('div', { class: 'line' }, t('sheet.locked')), $('div', { class: 'line soft' }, t('d.' + b.type)));
      const blocked = landmarkBlockers(s, b);
      const reason = (why) => {
        if (why === 'err.rank') return t('sheet.needRank', { name: t('rank.' + def.rank) });
        if (why === 'err.fund') return t('sheet.needFund', { cost: def.cost });
        return t(why);
      };
      for (const why of blocked) body.append($('div', { class: 'line bad' }, reason(why)));
      const btn = $('button', {
        class: 'btn',
        onclick: () => {
          const r = openLandmark(s, b.type);
          if (r.ok) { sfx('rank'); markDirty(footprint(b).map(tileOf)); }
          else { sfx('error'); say(reason(r.why)); }
          drawSheet(true, 0);
        },
      }, t('sheet.open', { cost: def.cost }));
      if (blocked.length) btn.setAttribute('disabled', '');
      body.append(btn);
      if (b.door < 0) body.append(routeButton(t('sheet.road'), toolTarget('road', b)));
      return { head: head(thumb(b.type, 44, true), t('b.' + b.type), null), body };
    }
    const probs = problems(s, b);
    if (probs.length) for (const p of probs) body.append($('div', { class: 'line ' + (p.soft ? 'soft' : 'bad') }, t(p.key, p.p)));
    else if (def.cat !== 'decor' && def.cat !== 'road') body.append($('div', { class: 'line good' }, t('why.ok')));
    if (probs.some((p) => p.key === 'why.noRoad' || p.key === 'why.noStation' || p.key === 'why.offLoop')) {
      body.append(routeButton(t('sheet.road'), toolTarget('road', b)));
    } else if (!b.powered) {
      const idle = s.buildings.find((p) => p.type === 'power' && p.door < 0 && inPowerRange(p, b));
      if (idle) body.append(routeButton(t('sheet.road'), toolTarget('road', idle)));
      else if (s.rank >= BUILDINGS.power.rank) body.append(routeButton(t('sheet.power'), toolTarget('power', b)));
    }
    if (def.jobs && !b.workers.length) body.append($('div', { class: 'line soft' }, t('sheet.hire')));
    if (b.combos.length) body.append($('div', {}, ...b.combos.map((c) => $('span', { class: 'combo' }, t('combo.' + c)))));
    const row = $('div', { class: 'row' });
    const goods = (g, n) => t('sheet.goods', { n: Math.floor(n), good: t('g.' + g) });
    if (def.jobs) row.append(stat(t('sheet.workers'), `${b.workers.length}/${jobsOf(b)}`), stat(t('sheet.atWork'), b.present || 0));
    if (b.units) row.append(stat(t('sheet.residents'), `${b.units.filter(Boolean).length}/${b.units.length}`), stat(t('sheet.appealLabel'), appealOf(s, b)));
    if (def.takes) row.append(stat(t('sheet.stock'), def.takes.map((g) => goods(g, b.stock[g] || 0)).join(' · ')));
    if (def.uses) row.append(stat(t('sheet.stock'), goods(def.uses, b.stock[def.uses] || 0)));
    if (def.makes) row.append(stat(t('sheet.output'), goods(def.makes, b.out)));
    const rp = rateParts(s, b);
    if (def.upsell) row.append(stat(t('sheet.staffBonus'), `+${Math.round(staffBonus(b) * 100)}%`));
    if (rp) row.append(def.fee ? stat(t('sheet.feeLabel'), money(rp.rate)) : stat(t('sheet.rateLabel'), rp.rate.toFixed(1)));
    if (def.takes || def.fun || def.heal || def.rooms) row.append(stat(t('sheet.served'), `${b.served}`), stat(t('sheet.missed'), `${b.missed}`));
    if (b.type === 'station' || b.type === 'ferry' || b.type === 'airstrip') {
      if (b.type !== 'station' && s.weather === 'storm') body.append($('div', { class: 'line soft' }, t('sheet.storm')));
      const h = nextService(s, b.type);
      row.append(stat(t('sheet.next'), `${String(h).padStart(2, '0')}:00`), stat(t('sheet.queueLabel'), b.queue.length));
      if (b.type === 'station') row.append(stat(t('sheet.exports'), Object.entries(b.stock).filter(([, v]) => v > 0).map(([g, v]) => goods(g, v)).join(' · ') || '0'));
    }
    if (b.type === 'pier') row.append(stat(t('sheet.boats'), b.boats.map((bt) => t('boat.' + bt.st)).join(' · ')));
    if (b.type === 'hotel') row.append(stat(t('sheet.guestsLabel'), `${b.guests.length}/${roomsOf(b)}`));
    if (row.childNodes.length) body.append(row);
    if (b.lastMiss && b.missed) body.append($('div', { class: 'line soft' }, t('miss.' + b.lastMiss)));
    if (UPGRADABLE.has(b.type)) body.append(...levelBlock(b));
    if (b.type === 'spaceport') body.append(...spaceBlock());
    if (b.units) {
      const households = new Map(b.units.filter(Boolean).map((id) => [id, []]));
      for (const c of s.citizens) households.get(c.hh)?.push(c);
      for (const [hid, members] of households) {
        const hh = s.hhById.get(hid);
        if (!hh) continue;
        body.append($('div', { class: 'line' }, t('sheet.family', { fam: hh.name, money: Math.round(hh.wallet), n: Math.floor(hh.pantry) })),
          $('div', { class: 'row' }, ...members.map((c) => routeButton(c.name, { person: c.id }))));
      }
    }
    const L = b.led, Pv = b.prev;
    const ledger = (l) => [['sales', l.sales], ['bonus', l.bonus || 0], ['rent', l.rent], ['exports', l.exports], ['fares', l.fares], ['imports', -(l.imports || 0)], ['wages', -l.wages], ['upkeep', -l.upkeep]].filter(([, v]) => Math.abs(v) >= 0.5);
    const today = ledger(L), yest = ledger(Pv);
    if (today.length || yest.length) {
      body.append($('h3', {}, `${t('sheet.today')} / ${t('sheet.yesterday')}`));
      const keys = [...new Set([...today, ...yest].map(([k]) => k))];
      body.append($('div', { class: 'parts' }, ...keys.flatMap((k) => {
        const a = today.find(([x]) => x === k)?.[1] || 0, z = yest.find(([x]) => x === k)?.[1] || 0;
        return [$('span', {}, t('sheet.' + k)), $('span', { class: a >= 0 ? 'pos' : 'neg' }, `${money(a)} / ${money(z)}`)];
      })));
    }
    if (def.cat !== 'landmark') {
      // arm the clear: the player confirms with a tap on the building
      body.append($('button', { class: 'btn red', onclick: () => {
        selectTab('bulldoze');
        centerOn(b);
        fromSheet = true;
        tryBulldoze(b.x + 0.5, b.y + 0.5);
      } }, t('tool.bulldoze')));
    }
    return { head: head(thumb(b.type, 44, b.locked, variantOf(b)), t('b.' + b.type), sub), body };
  }

  /** The space program: missions flown, the one in work, and the button for the next. */
  function spaceBlock() {
    const sp = s.space;
    const out = [$('h3', {}, t('space.title'))];
    if (!siteOf(s)) return [...out, $('div', { class: 'line' }, t('space.noSite'))];
    if (sp.done) out.push($('div', { class: 'line good' }, t('space.flown', { n: sp.done })));
    if (sp.k !== null) {
      const m = missionOf(sp.k);
      if (sp.launch !== null) out.push($('div', { class: 'line' }, t('space.launchDay', { m: m.id, n: m.n, day: Math.floor(sp.launch / DAY) + 1, h: SPACE.launchHour })));
      else out.push($('div', { class: 'line' }, t('space.prep', { m: m.id, n: sp.left })), $('div', { class: 'line soft' }, t('space.prepNote')));
      return out;
    }
    const m = missionOf(sp.done);
    out.push($('div', { class: 'line' }, t('space.next', { m: m.id, n: m.n, cost: m.cost.toLocaleString('en-US'), days: m.days })));
    const btn = $('button', {
      class: 'btn green',
      onclick: () => {
        const r = fundMission(s);
        if (r.ok) onEdit();
        if (!r.ok) { sfx('error'); say(whyText(r.why)); } else { sfx('rank'); toast(t('log.missionFunded', { m: m.id, n: m.n })); }
        drawSheet(true);
      },
    }, t('space.fund', { m: m.id, n: m.n, cost: m.cost.toLocaleString('en-US') }));
    const why = fundReason(s);
    if (why) {
      btn.setAttribute('disabled', '');
      out.push($('div', { class: 'line bad' }, t(why)));
    }
    out.push(btn);
    return out;
  }

  /** The level of a building, what the next one gives, and the button to buy it. */
  function levelBlock(b) {
    const lv = lvOf(b);
    const out = [$('h3', {}, `${t('sheet.levelLabel')} ${lv}/${UPGRADE.max}`)];
    const cost = upgradeCost(b);
    if (cost == null) return [...out, $('div', { class: 'line good' }, t('err.maxLevel'))];
    const next = { ...b, lv: lv + 1 };
    const lines = [];
    for (const k of ['jobs', 'rate', 'sales', 'fun', 'heal', 'learn', 'rooms', 'appeal', 'attraction']) {
      const d = upBonus(next, k) - upBonus(b, k);
      if (d <= 0) continue;
      const n = k === 'rooms' || k === 'appeal' || k === 'jobs' ? d : Math.round(d * 100);
      lines.push(t('up.' + k, { n }));
    }
    if (BUILDINGS[b.type].makes && b.type !== 'pier') lines.push(t('up.truck'));
    if (upkeepFor(next) > 0) lines.push(t('up.upkeep', { n: Math.round(upkeepFor(next) * 10) / 10 }));
    out.push($('div', { class: 'line' }, t('up.next', { lv: lv + 1 })), ...lines.map((l) => $('div', { class: 'line soft' }, l)));
    const why = upgradeReason(s, b);
    if (why && why !== 'why.noRoad') out.push($('div', { class: 'line bad' }, why === 'err.rank' ? t('sheet.upgradeRank', { name: t('rank.' + UPGRADE.rank[lv + 1]) }) : t(why)));
    const btn = $('button', {
      class: 'btn green',
      onclick: () => {
        const r = upgradeBuilding(s, b.id);
        if (!r.ok) { sfx('error'); say(r.why === 'err.rank' ? t('sheet.upgradeRank', { name: t('rank.' + r.rank) }) : whyText(r.why)); }
        else { onEdit(); sfx('build'); addPopup(R, s, { e: 'emote', id: b.id, k: 'star' }, performance.now() / 1000); }
        drawSheet(true);
      },
    }, t('sheet.upgrade', { lv: lv + 1, cost }));
    if (why) btn.setAttribute('disabled', '');
    out.push(btn);
    return out;
  }

  function bar100(v, color) {
    return $('div', { class: 'meter' }, $('i', { style: `width:${Math.max(0, Math.min(100, v))}%;background:${color}` }));
  }

  /** One sentence about what a person does now. */
  function doingText(a, hh) {
    const name = a.name;
    const leg = a.trip?.legs[a.trip.li];
    const to = a.trip && s.byId.get(a.trip.to);
    if (leg?.m === 'bus') return t(leg.st === 'ride' ? 'doing.ride' : 'doing.bus', { name });
    if (leg?.m === 'car' && to) return t('doing.car', { name, type: to.type });
    if (to) return t('doing.' + (a.doing || 'home'), { name, type: to.type });
    if (a.stuck === 'noRoad' && a.act?.k === 'wait') return t('at.noRoad', { name });
    const here = a.here && s.byId.get(a.here);
    if (!here) return t('at.street', { name });
    if (hh && here.id === hh.home) return t(a.act.k === 'sleep' ? 'at.sleep' : 'at.home', { name });
    return t('at.place', { name, type: here.type });
  }

  function personSheet(a) {
    if (!a) return null;
    const body = $('div', { class: 'body' });
    const hh = a.kind === 'res' ? s.hhById.get(a.hh) : null;
    const sub = a.kind === 'tour' ? t('p.tourist') : `${t('p.age.' + a.age)} · ${hh?.name || ''}`;
    body.append($('div', { class: 'line' }, doingText(a, hh)));
    const mood = Math.round(a.mood ?? 60);
    body.append($('div', { class: 'need' }, $('span', {}, t('p.moodLabel')), bar100(mood, mood > 60 ? '#5fbf6f' : mood > 40 ? '#f2c94c' : '#e05a4f'), $('b', {}, mood)));
    const need = needsAt(s, a);
    for (const k of ['food', 'rest', 'fun', 'health']) {
      const v = Math.round(need[k]);
      body.append($('div', { class: 'need' }, $('span', {}, t('p.' + k)), bar100(v, v > 50 ? '#7cbb5a' : v > 25 ? '#f2c94c' : '#e05a4f'), $('b', {}, v)));
    }
    const row = $('div', { class: 'row' });
    if (a.kind === 'res') {
      const job = s.byId.get(a.job);
      const home = hh && s.byId.get(hh.home);
      if (a.age === 'adult') {
        const [h0, h1] = job ? shiftOf(job, a) : [0, 0];
        row.append(stat(t('p.jobLabel'), job ? t('p.shift', { type: job.type, a: h0, b: h1 }) : t('p.none')));
      }
      if (home) row.append(stat(t('p.homeLabel'), t('b.' + home.type)));
      if (hh) row.append(stat(t('p.walletLabel'), money(hh.wallet)), stat(t('p.pantryLabel'), Math.floor(hh.pantry)));
      row.append(stat(t('p.skillLabel'), a.skill.toFixed(1)));
      if (a.age === 'adult' && job) row.append(stat(t('p.titleLabel'), t('lvl.' + titleOf(a.skill))));
      if (hh) row.append(stat(t('p.carLabel'), t(hh.car ? 'p.yes' : 'p.no')));
    } else {
      row.append(stat(t('p.budgetLabel'), money(a.budget - a.spent)));
    }
    body.append(row);
    if (hh) {
      const home = s.byId.get(hh.home), work = s.byId.get(a.job || a.school);
      body.append($('div', { class: 'row' },
        home && routeButton(t('p.homeLabel'), { b: home }),
        work && routeButton(t('b.' + work.type), { b: work })));
    }
    if (a.kind === 'res') body.append(...lifeBlock(a));
    body.append($('h3', {}, t('p.why')));
    const counts = memberCounts(s);
    const parts = moodParts(s, a, counts).filter((p) => p.v !== 0);
    if (hh) body.append($('div', { class: 'line soft' }, t('sheet.target', { n: moodTarget(s, a, counts) }), ' ', t('sheet.moodChange')));
    body.append($('div', { class: 'parts' }, ...parts.flatMap((p) => [$('span', {}, t('mood.' + p.key)), $('span', { class: p.v >= 0 ? 'pos' : 'neg' }, (p.v > 0 ? '+' : '') + p.v)])));
    ui.selected = { person: a };
    return { head: head(null, a.name, sub), body };
  }

  /** Trait, likes, wish and friends of a resident. */
  function lifeBlock(a) {
    const out = [];
    out.push($('div', { class: 'row' }, stat(t('p.traitLabel'), t('trait.' + a.trait)), stat(t('p.likesLabel'), t('b.' + a.fav))));
    out.push($('div', { class: 'line soft' }, `${t('tip.' + a.trait)} ${t('tip.likes', { type: a.fav })}`));
    const w = (s.wishes || []).find((x) => x.who === a.id);
    if (w) {
      if (wishDone(s, w)) out.push($('div', { class: 'line good' }, wishText(a, w), ' ', t('wish.ready')));
      else out.push(routeButton(wishText(a, w), wishTarget(s, a, w)));
    }
    out.push($('h3', {}, t('p.friends')));
    const ties = (a.ties || []).map((x) => [x, s.cById.get(x.id)]).filter(([, o]) => o).sort((x, y) => y[0].v - x[0].v);
    if (!ties.length) out.push($('div', { class: 'line soft' }, t('p.noFriends')));
    for (const [x, o] of ties) {
      out.push($('button', { class: 'goal go tie', onclick: () => follow({ kind: 'person', id: o.id }) },
        $('span', { class: 'tick ' + (x.k === 'friend' ? 'ok' : 'love') }, x.k === 'friend' ? '♪' : '♥'),
        $('span', {}, `${o.name} · ${t('tie.' + x.k)}`),
        bar100(x.v, x.k === 'friend' ? '#7cbb5a' : '#e0609a')));
    }
    return out;
  }

  function navigate(to) {
    if (to.b) {
      follow({ kind: 'building', id: to.b.id });
      centerOn(to.b);
    } else if (to.person) {
      follow({ kind: 'person', id: to.person });
    } else {
      selectTab(to.tab);
      if (to.type) chooseTool(to.type);
      if (to.focus) {
        centerOn(to.focus);
        ui.selected = { b: to.focus };
      }
      if (to.hint) showHint(t(to.hint, { type: to.type, n: LIFE.wishNear }));
    }
  }

  function centerOn(b) {
    centerMap(...center(b));
  }

  function centerMap(cx, cy) {
    const [wx, wy] = toWorld(cx, cy);
    if (R.zoomLevel === 0) setZoom(R, 1);
    R.cam.x = wx;
    const bottom = ui.sheet ? window.innerHeight - sheetEl.offsetTop : R.insets.bottom;
    R.cam.y = wy + (bottom - R.insets.top) * R.dpr / (2 * R.k);
    clampCam(R, bottom);
  }

  function goalsSheet() {
    const body = $('div', { class: 'body' });
    const p = rankProgress(s);
    if (!p) {
      body.append($('div', { class: 'line good' }, t('goal.none')));
      const site = siteOf(s);
      body.append(site ? routeButton(t('space.title'), { b: site }) : routeButton(t('space.noSite'), toolTarget('spaceport')));
      body.append(...wishBlock());
      return { head: head(null, t('rank.' + s.rank), stars(s.rank)), body };
    }
    if (Math.floor(s.min / DAY) === 0 && !s.history.length) body.append($('div', { class: 'line' }, t('onboard.goals')));
    for (const l of p.lines) {
      const ok = l.have >= l.need;
      const to = !ok && goalTarget(s, l);
      const row = $(to ? 'button' : 'div', {
        class: 'goal' + (to ? ' go' : ''),
        onclick: to ? () => navigate(to) : null,
      }, $('span', { class: 'tick' + (ok ? ' ok' : '') }, ok ? '✓' : ''), $('span', {}, cap(t(l.key, { ...l, have: l.have.toLocaleString('en-US'), need: l.need.toLocaleString('en-US'), type: l.type }))));
      body.append(row);
      const cut = l.key === 'goal.built' && s.buildings.filter((b) => b.type === l.type && b.door < 0).length;
      if (cut) body.append($('div', { class: 'line bad' }, t('goal.noRoad', { n: cut })));
    }
    body.append($('div', { class: 'line soft' }, t('goal.reward')));
    const next = RANKS.find((r) => r.id === p.rank);
    const unlocks = Object.entries(BUILDINGS).filter(([, d]) => d.rank === next.id).map(([k]) => k);
    if (unlocks.length) body.append($('div', { class: 'line soft' }, t('goal.unlocks')),
      $('div', { class: 'row unlocks' }, unlocks.map((k) => $('div', { class: 'stat' }, thumb(k, 36), $('small', {}, t('b.' + k))))));
    body.append(...wishBlock());
    return { head: head(null, t('goal.title', { name: t('rank.' + p.rank) }), stars(p.rank)), body };
  }

  /** Open wishes, each a way to the building it asks for or to the resident. */
  function wishBlock() {
    const out = [$('h3', {}, t('wish.title'))];
    const list = s.wishes || [];
    if (!list.length) return [...out, $('div', { class: 'line soft' }, t('wish.none'))];
    for (const w of list) {
      const c = s.cById.get(w.who);
      if (!c) continue;
      const days = Math.max(1, Math.ceil((w.until - s.min) / DAY));
      const status = wishDone(s, w) ? t('wish.ready') : days === 1 ? t('wish.last') : t('wish.left', { n: days });
      out.push($('button', { class: 'goal go', onclick: () => navigate(wishTarget(s, c, w)) },
        $('span', { class: 'tick' }, '!'), $('span', {}, wishText(c, w), ' ', status)));
    }
    out.push($('div', { class: 'line soft' }, t('wish.reward')));
    return out;
  }

  function townSheet() {
    const body = $('div', { class: 'body' });
    const st = townStats(s);
    body.append($('div', { class: 'row' },
      stat(t('hud.fund'), money(s.fund)),
      stat(t('hud.pop'), st.pop),
      stat(t('stats.jobs'), `${st.employed}/${st.jobs}`),
      stat(t('stats.homes'), `${st.used}/${st.units}`),
      stat(t('stats.mood'), st.mood),
      stat(t('stats.fame'), st.fame),
      stat(t('stats.tourists'), s.day.tourists),
      stat(t('stats.exports'), money(s.day.exports)),
      stat(t('stats.net'), money(st.net)),
    ));
    if (s.history.length >= 2) body.append(spark());
    if (prefs) {
      const tog = (label, key) => $('button', { class: 'btn ' + (prefs[key] ? 'green' : 'gray'), onclick: () => { onPrefs({ [key]: !prefs[key] }); sfx('tap'); drawSheet(true); } },
        `${t(label)}: ${t(prefs[key] ? 'title.on' : 'title.off')}`);
      body.append($('div', { class: 'row' }, tog('title.music', 'music'), tog('title.sfx', 'sfx')));
    }
    body.append($('div', { class: 'row' },
      $('button', { class: 'btn gray', onclick: () => { cycleSpeed(); drawSheet(true); } }, `${t('stats.speed')} ${s.speed}×`),
      $('button', { class: 'btn red', onclick: () => {
        if (!ui.confirmNew) { ui.confirmNew = true; say(t('stats.newConfirm')); drawSheet(true); return; }
        ui.confirmNew = false;
        s = reset();
        R.terrainSig = null;
        R.popups = [];
        ui.alerts.clear();
        ui.dirtyTiles = null;
        lastLog = s.log.at(-1);
        clearFeedback();
        closeSheet();
        selectTab('look');
        setZoom(R, 0);
        onboard();
      } }, t(ui.confirmNew ? 'stats.newSure' : 'stats.new')),
    ));
    return { head: head(null, t('stats.title'), t('map.name')), body };
  }

  function spark() {
    const c = document.createElement('canvas');
    c.className = 'spark';
    const H = s.history.slice(-20);
    c.width = 300; c.height = 60;
    const g = c.getContext('2d');
    g.fillStyle = '#f1e3c2';
    g.fillRect(0, 0, 300, 60);
    const line = (key, color) => {
      const vals = H.map((h) => h[key]);
      const lo = Math.min(...vals), hi = Math.max(...vals) || 1;
      g.strokeStyle = color;
      g.lineWidth = 2;
      g.beginPath();
      vals.forEach((v, i) => {
        const x = (i / (vals.length - 1)) * 292 + 4, y = 56 - ((v - lo) / (hi - lo || 1)) * 50;
        i ? g.lineTo(x, y) : g.moveTo(x, y);
      });
      g.stroke();
    };
    line('fund', '#e0a020');
    line('pop', '#4f8fe0');
    return c;
  }

  // ---- Frame hooks
  function onEvents(evs, now) {
    const town = s;
    for (const e of evs) {
      if (e.e === 'sale' || e.e === 'catch' || e.e === 'emote') addPopup(R, s, e, now);
      if (e.e === 'wish') sfx('wish');
      // the toast waits, so the player sees the rocket lift off first
      if (e.e === 'launch') { sfx('rank'); setTimeout(() => town === s && toast(t('log.launched', { m: e.m, n: e.n })), 4000); }
      if (e.e === 'rank') {
        toast(t('toast.rank', { name: t('rank.' + e.rank) }));
        setTimeout(() => town === s && say(t('toast.unlock')), 2600);
        drawItems();
      }
    }
  }

  // the "!" signs: buildings with a hard problem, checked once a second
  let lastAlert = 0;
  function scanAlerts(now) {
    if (now - lastAlert < 1000) return;
    lastAlert = now;
    ui.alerts.clear();
    for (const b of s.buildings) if (problems(s, b).some((p) => !p.soft && p.key !== 'why.vacant')) ui.alerts.add(b.id);
  }

  function tick(now) {
    drawHud(now);
    watchLog();
    drawSheet();
    scanAlerts(now);
  }

  let laidOut = false;
  function resize() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const top = hud.getBoundingClientRect().bottom + 4;
    const bottom = window.innerHeight - bar.getBoundingClientRect().top + 4;
    const cam = laidOut ? { ...R.cam } : null;
    layout(R, window.innerWidth, window.innerHeight, dpr, { top, bottom });
    // the first layout centres the town; later ones (rotation, keyboard) keep the view
    if (!cam) centerFrame(R);
    else { R.cam.x = cam.x; R.cam.y = cam.y; clampCam(R); }
    laidOut = true;
  }

  /** A new town opens on its goals, with a first hint. */
  function onboard() {
    if (Math.floor(s.min / DAY) !== 0 || s.history.length || s.log.some((l) => l.key === 'log.built')) return;
    openSheet({ kind: 'goals' });
  }

  drawTabs();
  drawItems();
  onboard();
  return {
    ui,
    get s() { return s; },
    openSheet, // debug and tests: open or close a sheet from the console
    closeSheet,
    onEvents,
    tick,
    resize,
    setSaveWarning(failed) { warning.hidden = !failed; },
    save: () => save(s),
  };
}
