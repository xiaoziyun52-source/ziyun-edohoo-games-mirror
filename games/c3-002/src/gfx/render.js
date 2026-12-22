// Draws one frame: ground, depth-sorted buildings and movers, light, weather and overlays.
// The world is drawn into a low-res buffer, then scaled up by a whole number for crisp pixels.
import { BUILDINGS, DAY, FRAME, N, R as ROAD, T, TICK, TRAFFIC } from '../sim/catalog.js';
import { idx, tx, ty } from '../sim/grid.js';
import { rateParts } from '../sim/economy.js';
import { isOpen, stockUnits } from '../sim/people.js';
import { hash2 } from '../sim/rng.js';
import { t as tr } from '../i18n.js';
import { TRAIN_CARS } from '../sim/transit.js';
import { vehiclePose, walkerPose } from './movement.js';
import { mix, P, rgb } from './palette.js';
import { buildingSprite, dirIndex, makeCanvas, personCell, PERSON_H, PERSON_W, planeSprite, rocketSprite, variantOf, vehicleSprite } from './sprites.js';
import { bakeTerrain, createTerrainLayer, GH, GW, GX0, GY0, hasLamp, LAMP_HEIGHT, LAMP_OFFSET, planTrees, tileRect } from './terrain.js';
import { buildingDepth, HH, HW, toWorld as isoToWorld, worldToTileF } from './iso.js';

// S converts design pixels (an 16 x 8 tile) to world pixels.
const S = HW / 8;
const BUILD = 45; // minutes behind scaffolding

export const FRAME_PX = { x0: (FRAME.uMin - 1) * HW, x1: (FRAME.uMax + 1) * HW, y0: FRAME.vMin * HH, y1: (FRAME.vMax + 2) * HH };

/** Tile to world pixels. z is in design pixels. */
export const toWorld = (gx, gy, z = 0) => isoToWorld(gx, gy, z * S);

/** World pixels to the tile that holds them. */
export function worldToTile(wx, wy) {
  const [fx, fy] = worldToTileF(wx, wy);
  return [Math.floor(fx), Math.floor(fy)];
}

export function createRenderer(display) {
  const R = {
    display,
    dctx: display.getContext('2d'),
    buf: makeCanvas(8, 8),
    bctx: null,
    k: 2,
    cam: { x: 0, y: (FRAME_PX.y0 + FRAME_PX.y1) / 2 },
    terrain: createTerrainLayer(),
    terrainSig: null,
    waterRows: [], // water tiles by row v = x + y, for the glints
    lamps: [], // street lamp positions in world pixels
    scenery: [], // buildings and trees that can overlap movers, in draw order
    visible: [], // retain the last frame's actual ordering for picking
    signs: [], // alert positions, stored as triples of x, y and building
    lights: null, // allocated on the first night, reused across pans and zooms
    lightsUntil: -Infinity,
    opts: { clouds: true, autoLite: true }, // autoLite turns clouds off if frames stay slow
    perf: { last: 0, ema: 16, slow: 0 },
    popups: [],
    zoomLevel: 0,
    k0: 2,
    insets: { top: 0, bottom: 0 },
  };
  R.bctx = R.buf.getContext('2d');
  return R;
}

/** Size the buffer to the display. The frame fits the free area at zoom level 0. */
export function layout(R, cssW, cssH, dpr, insets) {
  const devW = Math.round(cssW * dpr), devH = Math.round(cssH * dpr);
  R.display.width = devW;
  R.display.height = devH;
  R.dpr = dpr;
  R.insets = insets;
  const availH = devH - (insets.top + insets.bottom) * dpr;
  const fw = FRAME_PX.x1 - FRAME_PX.x0 + 4 * S, fh = FRAME_PX.y1 - FRAME_PX.y0 + 18 * S;
  // whole-number scale when it costs little; otherwise fill the screen
  const fit = Math.min(devW / fw, availH / fh);
  R.k0 = Math.max(0.5, fit >= 1 && fit - Math.floor(fit) < 0.15 * fit ? Math.floor(fit) : fit);
  setZoom(R, R.zoomLevel);
}

export function setZoom(R, level, focus = null) {
  R.zoomLevel = Math.max(0, Math.min(2, level));
  const before = R.k;
  R.k = R.zoomLevel === 0 ? R.k0 : Math.round(R.k0 * (R.zoomLevel === 1 ? 2 : 3));
  const bw = Math.ceil(R.display.width / R.k), bh = Math.ceil(R.display.height / R.k);
  R.buf.width = bw;
  R.buf.height = bh;
  R.bctx = R.buf.getContext('2d');
  R.bctx.imageSmoothingEnabled = false;
  if (focus && before !== R.k) {
    // keep the focused world point under the same screen point
    const [sx, sy, wx, wy] = focus;
    R.cam.x = wx - (sx / R.k - bw / 2);
    R.cam.y = wy - (sy / R.k - bh / 2);
  }
  if (R.zoomLevel === 0) centerFrame(R);
  clampCam(R);
}

export function centerFrame(R) {
  const { top, bottom } = R.insets;
  const dpr = R.dpr || 1;
  const midScreen = ((top - bottom) * dpr) / 2 / R.k; // shift down by the HUD imbalance
  R.cam.x = (FRAME_PX.x0 + FRAME_PX.x1) / 2;
  R.cam.y = (FRAME_PX.y0 + FRAME_PX.y1) / 2 - 6 * S - midScreen;
}

export function clampCam(R, bottom = R.insets.bottom) {
  if (R.zoomLevel === 0) return;
  const bw = R.buf.width, bh = R.buf.height;
  const clamp = (v, lo, hi) => lo > hi ? (lo + hi) / 2 : Math.max(lo, Math.min(hi, v));
  const topPad = R.insets.top * R.dpr / R.k, bottomPad = bottom * R.dpr / R.k;
  R.cam.x = clamp(R.cam.x, FRAME_PX.x0 + bw / 2 - 20 * S, FRAME_PX.x1 - bw / 2 + 20 * S);
  R.cam.y = clamp(R.cam.y, FRAME_PX.y0 + bh / 2 - 30 * S - topPad, FRAME_PX.y1 - bh / 2 + 20 * S + bottomPad);
}

/** Screen (device px) to world px. */
export function screenToWorld(R, sx, sy) {
  return [sx / R.k - Math.round(R.buf.width / 2 - R.cam.x), sy / R.k - Math.round(R.buf.height / 2 - R.cam.y)];
}

/** Use visible sprite coordinates, including the side of the street a
 * pedestrian walks on. A nearer roof blocks a tap on someone behind it. */
export function pickVisible(R, wx, wy, buildingsOnly = false) {
  if (!buildingsOnly) {
    for (let i = R.signs.length - 3; i >= 0; i -= 3) {
      if (Math.abs(wx - R.signs[i]) <= 4 * S && Math.abs(wy - R.signs[i + 1]) <= 5 * S) return { b: R.signs[i + 2] };
    }
  }
  let near = null, distance = 12;
  for (let i = R.visible.length - 1; i >= 0; i--) {
    const it = R.visible[i];
    if (it.kind === 'p' && !buildingsOnly) {
      const d = Math.hypot(it.wx + (PERSON_W >> 1) - wx, it.wy + (PERSON_H >> 1) - wy);
      if (d < distance) { near = it; distance = d; }
    } else if (it.kind === 'b' || it.kind === 'tree') {
      const x = Math.floor(wx - it.wx), y = Math.floor(wy - it.wy);
      const sp = it.sp;
      if (x < 0 || y < 0 || x >= sp.w || y >= sp.h || !sp.mask[(y * sp.w + x) * 4 + 3]) continue;
      return near || it;
    }
  }
  return near;
}

function worldToScreen(R, wx, wy) {
  return [(wx - R.cam.x + R.buf.width / 2) * R.k, (wy - R.cam.y + R.buf.height / 2) * R.k];
}

// ---- Terrain upkeep --------------------------------------------------------------------------

/**
 * Re-bake the ground when roads or land change. `dirty` is a list of tiles for a partial bake.
 * `keepGround`: the layer already shows this town's ground (the save under the title is now the
 * game), so only the draw lists are rebuilt for the new state.
 */
export function ensureTerrain(R, s, dirty = null, keepGround = false) {
  const sig = s.derived ? s.derived.ver : -1; // refresh() bumps it after every map edit
  if (R.terrainSig === sig && !keepGround) return;
  const trees = planTrees(s, R.terrain);
  if (keepGround) {
    if (trees.changed.length) bakeTerrain(s, R.terrain, trees.changed);
  } else if (dirty && dirty.length && R.terrainSig !== null) {
    let r = null;
    for (const [x, y] of dirty) {
      const t = tileRect(x, y);
      r = r ? [Math.min(r[0], t[0]), Math.min(r[1], t[1]), Math.max(r[2], t[2]), Math.max(r[3], t[3])] : t;
    }
    bakeTerrain(s, R.terrain, [r, ...trees.changed]);
  } else bakeTerrain(s, R.terrain);
  R.terrainSig = sig;
  // Keep the static part of the draw list until the next edit. The moving
  // population still sorts among these entries each frame.
  const scenery = [];
  for (const b of s.buildings) {
    const [wx, wy] = toWorld(b.x, b.y);
    const sp = buildingSprite(b.type, variantOf(b), b.locked);
    scenery.push({ depth: buildingDepth(b), kind: 'b', b, sp, smoke: SMOKE[b.type], wx: wx - sp.ox, wy: wy - sp.oy });
  }
  for (const tr of trees.moving) scenery.push({ ...tr, kind: 'tree' });
  R.scenery = scenery.sort((a, b) => a.depth - b.depth);
  R.lightsStale = true; // re-baked in drawGlow, at most every LIGHTS_EVERY ms while a road is dragged
  R.waterRows = Array.from({ length: 2 * N - 1 }, () => []);
  R.lamps = [];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const k = idx(x, y);
    const t = s.terrain[k];
    if (!s.road[k] && (t === T.SEA || t === T.RIVER || t === T.DEEP)) R.waterRows[x + y].push([x, y, t]);
    if (s.road[k] === ROAD.ROAD && hasLamp(x, y)) R.lamps.push([(x - y) * HW, (x + y) * HH + LAMP_OFFSET]);
  }
}

// ---- Light -----------------------------------------------------------------------------------

function lightAt(min) {
  const h = (min % DAY) / 60;
  // dark: 0 day .. 1 night; tint: the multiply colour
  let dark = 0;
  if (h < 5) dark = 1;
  else if (h < 7) dark = 1 - (h - 5) / 2;
  else if (h < 17.5) dark = 0;
  else if (h < 20) dark = (h - 17.5) / 2.5;
  else dark = 1;
  const dusk = h > 16.5 && h < 20 ? Math.sin(((h - 16.5) / 3.5) * Math.PI) : h > 5 && h < 7.5 ? Math.sin(((h - 5) / 2.5) * Math.PI) * 0.6 : 0;
  const night = [72, 87, 162];
  let tint = mix([255, 255, 255], night, dark * 0.85);
  tint = mix(tint, [255, 186, 140], dusk * 0.45);
  return { dark, tint, h };
}

// ---- Frame -----------------------------------------------------------------------------------

function personFrame(a, t) {
  return Math.floor(t * 7 + a.id * 1.7) % 4;
}

/** Turn cloud shadows off if frames stay slow (below about 40 fps for two seconds). */
function watchPace(R) {
  const now = performance.now(), p = R.perf;
  const dt = now - p.last;
  p.last = now;
  if (!R.opts.autoLite || !R.opts.clouds || dt <= 0 || dt > 250) return; // a pause, not a slow frame
  p.ema += (dt - p.ema) * 0.05;
  p.slow = p.ema > 25 ? p.slow + 1 : 0;
  if (p.slow > 80) R.opts.clouds = false;
}

/** A frame the caller chose not to draw (an idle, paused town): not a slow frame for watchPace. */
export function skipFrame(R) {
  R.perf.last = performance.now();
}

export function render(R, s, t, ui = {}) {
  watchPace(R);
  ensureTerrain(R, s, ui.dirtyTiles);
  ui.dirtyTiles = null;
  const g = R.bctx;
  const bw = R.buf.width, bh = R.buf.height;
  const ox = Math.round(bw / 2 - R.cam.x), oy = Math.round(bh / 2 - R.cam.y);
  const light = lightAt(s.min);
  g.globalCompositeOperation = 'source-over';
  g.globalAlpha = 1;
  // paper shows only where the view goes past the ground layer
  const gx = ox + GX0, gy = oy + GY0;
  if (gx > 0 || gy > 0 || gx + GW < bw || gy + GH < bh) {
    g.fillStyle = rgb(P.paper);
    if (gy > 0) g.fillRect(0, 0, bw, gy);
    if (gy + GH < bh) g.fillRect(0, gy + GH, bw, bh - gy - GH);
    if (gx > 0) g.fillRect(0, 0, gx, bh);
    if (gx + GW < bw) g.fillRect(gx + GW, 0, bw - gx - GW, bh);
  }
  g.drawImage(R.terrain.canvas, gx, gy);
  // in the Roads and Clear tabs the traffic shows over everything, else it stays on the ground
  const roadView = ui.tab === 'roads' || ui.tab === 'bulldoze';
  if (!roadView) drawTraffic(g, s, ox, oy, bw, bh, false, null, t);

  const vis = (wx, wy, m = 20 * S) => wx + ox > -m && wx + ox < bw + m && wy + oy > -m * 2 && wy + oy < bh + m;

  // water glints, only on the rows in view
  const tick = Math.floor(t * 2.2);
  g.fillStyle = 'rgba(235,250,255,0.85)';
  const v0 = Math.max(0, Math.ceil((-20 - oy) / HH) - 2), v1 = Math.min(R.waterRows.length - 1, Math.floor((bh + 10 - oy) / HH));
  for (let v = v0; v <= v1; v++) for (const [x, y, ty] of R.waterRows[v]) {
    const wx = (x - y) * HW, wy = (x + y) * HH + HH;
    if (!vis(wx, wy, 10)) continue;
    const hsh = hash2(x * 3 + tick, y, ty);
    if (hsh > 0.8) {
      const jx = (Math.floor(hash2(x, y + tick, 2) * 10) - 5) * S, jy = (Math.floor(hash2(x + tick, y, 4) * 5) - 2) * S;
      const width = (hsh > 0.93 ? 3 : 2) * S;
      if (ty === T.RIVER) {
        const row = (wy + jy - GY0) * 2, banks = R.terrain.banks;
        if (wx + jx < banks[row] + 4 || wx + jx + width > banks[row + 1] - 4) continue;
      }
      g.fillRect(wx + ox + jx, wy + oy + jy, width, S);
    }
  }

  // ---- collect drawables
  const items = R.visible;
  items.length = 0;
  for (const it of R.scenery) {
    const x = it.wx + ox, y = it.wy + oy;
    if (x < bw && y < bh && x + it.sp.w > 0 && y + it.sp.h > 0) items.push(it);
  }
  // Selection follows the same pose as the sprite, including aboard a bus.
  const pose = {};
  // Fraction of a tick used to smooth sprite motion (see movement.js).
  const f = Math.min(1, Math.max(0, (s.acc || 0) / TICK));
  const selected = ui.selected?.person;
  const rider = selected?.trip?.legs[selected.trip.li];
  let selection = ui.selected;
  if (selected) selection = selected.here ? { b: s.byId.get(selected.here) } : { at: [selected.x, selected.y] };
  // only agents on a trip are outdoors: the scheduler keeps them on one list
  for (const a of s.movers || []) {
    if (!vis((a.x - a.y) * HW, (a.x + a.y) * HH, 30 * S)) continue;
    let x, y, moving = false, dx = 0, dy = 1;
    if (a.trip) {
      const leg = a.trip.legs[a.trip.li];
      if (!leg) continue;
      if (leg.m === 'walk') {
        moving = true;
        walkerPose(s, a, leg, f, pose);
        x = pose.x; y = pose.y; dx = pose.dx; dy = pose.dy;
      } else if (leg.m === 'bus' && leg.st === 'wait') {
        const stop = s.byId.get(leg.from);
        if (!stop) continue;
        const jitter = (hash2(a.id, 1, 1) - 0.5) * 0.7;
        x = a.x + (stop.x + 0.5 === a.x ? jitter : Math.sign(stop.x + 0.5 - a.x) * 0.43);
        y = a.y + (stop.y + 0.5 === a.y ? jitter : Math.sign(stop.y + 0.5 - a.y) * 0.43);
      } else continue;
    } else continue;
    if (a === selected) selection = { at: [x, y] };
    const [wx, wy] = toWorld(x, y);
    if (!vis(wx, wy)) continue;
    const back = dy < 0 && Math.abs(dy) >= Math.abs(dx) || dx < 0 && Math.abs(dx) > Math.abs(dy);
    const person = { depth: x + y, kind: 'p', id: a.id, c: null, sx: 0, sy: 0, wx: wx - (PERSON_W >> 1), wy: wy - PERSON_H + 1 };
    items.push(personCell(a.look, a.age, moving ? personFrame(a, t) : 0, back ? 'back' : 'front', person));
  }
  for (const v of s.vehicles) {
    if (v.kind === 'car' || v.kind === 'truck' || v.kind === 'bus') {
      if (v.dead) continue;
      const { x, y, dx, dy } = vehiclePose(s, v, pose, f);
      if (rider && v.id === rider.vid && !rider.done) selection = { at: [x, y] };
      const [wx, wy] = toWorld(x, y);
      if (!vis(wx, wy)) continue;
      const sp = vehicleSprite(v.kind, dirIndex(dx, dy), (v.hh || v.id) % 8, v.kind === 'truck' && !v.back ? v.good : '');
      items.push({ depth: x + y, kind: 'v', sp, wx, wy, v, glowDir: [dx, dy] });
    } else if (v.kind === 'train') {
      for (let i = 0; i < TRAIN_CARS; i++) {
        const x = v.x - i * 0.95, y = v.y;
        const [wx, wy] = toWorld(x, y);
        if (!vis(wx, wy)) continue;
        const sp = vehicleSprite(i === 0 ? 'engine' : 'train', 0, i);
        items.push({ depth: x + y + 0.3, kind: 'v', sp, wx, wy, v, glowDir: i === 0 ? [1, 0] : null });
      }
    } else if (v.kind === 'ferry') {
      const [wx, wy] = toWorld(v.x, v.y);
      if (!vis(wx, wy, 30 * S)) continue;
      const sp = vehicleSprite('ferry', dirIndex(v.dx || -1, v.dy || 0), 0);
      items.push({ depth: v.x + v.y, kind: 'boat', sp, wx, wy: wy + Math.round(Math.sin(t * 2) * 0.6 * S), moving: v.phase !== 'dwell', dx: v.dx || -1, dy: v.dy || 0 });
    } else if (v.kind === 'plane') {
      const [wx, wy] = toWorld(v.x, v.y);
      items.push({ depth: v.z > 6 ? 9999 : v.x + v.y + 0.5, kind: 'plane', sp: planeSprite(v.dy >= 0 ? 1 : 3), wx, wy, z: v.z });
    } else if (v.kind === 'rocket') {
      const [wx, wy] = toWorld(v.x, v.y);
      items.push({ depth: v.z > 6 ? 9999 : v.x + v.y + 1.5, kind: 'rocket', sp: rocketSprite(), wx, wy, z: v.z, fire: true });
    }
  }
  // a rocket stands on the pad while the crew makes it ready
  const site = s.space?.k != null && s.buildings.find((b) => b.type === 'spaceport');
  if (site) {
    const [wx, wy] = toWorld(site.x + 1, site.y + 1.2);
    if (vis(wx, wy, 60 * S)) items.push({ depth: site.x + site.y + 2.6, kind: 'rocket', sp: rocketSprite(), wx, wy, z: 1.2, fire: false });
  }
  const pier = s.buildings.find((b) => b.type === 'pier');
  for (const bt of pier?.boats || []) {
    if (bt.st === 'fish') continue;
    const [wx, wy] = toWorld(bt.x, bt.y);
    if (!vis(wx, wy)) continue;
    const sp = vehicleSprite('boat', dirIndex(bt.dx || 1, bt.dy || 0), bt.k + 3);
    items.push({ depth: bt.x + bt.y, kind: 'boat', sp, wx, wy: wy + Math.round(Math.sin(t * 2.4 + bt.k) * 0.7 * S), moving: bt.st !== 'dock', dx: bt.dx || 1, dy: bt.dy || 0 });
  }
  items.sort((a, b) => a.depth - b.depth);

  // plane shadows go on the ground first
  for (const it of items) {
    if (it.kind !== 'plane') continue;
    g.fillStyle = 'rgba(40,30,60,0.28)';
    g.beginPath();
    g.ellipse(it.wx + ox, it.wy + oy, 8 * S, 3 * S, 0, 0, Math.PI * 2);
    g.fill();
  }

  const nowMin = s.min;
  for (const it of items) {
    if (it.kind === 'b') {
      drawBuilding(g, it, ox, oy, nowMin, t);
      if (it.smoke && !underConstruction(it.b, nowMin) && working(s, it.b)) drawSmoke(g, it, ox, oy, t);
    }
    else if (it.kind === 'tree') g.drawImage(it.sp.canvas, it.wx + ox, it.wy + oy);
    else if (it.kind === 'p') {
      g.drawImage(it.c, it.sx, it.sy, PERSON_W, PERSON_H, Math.round(it.wx + ox), Math.round(it.wy + oy), PERSON_W, PERSON_H);
    } else if (it.kind === 'v') {
      // a soft shadow keeps vehicles on the ground
      g.fillStyle = 'rgba(40,30,60,0.22)';
      g.fillRect(Math.round(it.wx + ox - 4 * S), Math.round(it.wy + oy), 8 * S, 2 * S);
      g.drawImage(it.sp.canvas, Math.round(it.wx + ox - it.sp.ox), Math.round(it.wy + oy - it.sp.oy));
    } else if (it.kind === 'boat') {
      if (it.moving) {
        g.fillStyle = 'rgba(240,252,255,0.8)';
        for (let k = 1; k <= 4; k++) {
          const [bx, by] = toWorld(-it.dx * k * 0.35, -it.dy * k * 0.35);
          const sway = Math.round(Math.sin(t * 6 + k) * S);
          g.fillRect(Math.round(it.wx + ox + bx) - k * S + sway, Math.round(it.wy + oy + by), S, S);
          g.fillRect(Math.round(it.wx + ox + bx) + k * S + sway, Math.round(it.wy + oy + by), S, S);
        }
      }
      g.drawImage(it.sp.canvas, Math.round(it.wx + ox - it.sp.ox), Math.round(it.wy + oy - it.sp.oy));
    } else if (it.kind === 'plane') {
      g.drawImage(it.sp.canvas, Math.round(it.wx + ox - it.sp.ox), Math.round(it.wy + oy - it.sp.oy - it.z * S));
    } else if (it.kind === 'rocket') {
      const x = Math.round(it.wx + ox), y = Math.round(it.wy + oy - it.z * S);
      if (it.fire) {
        // a trail of smoke down to the pad, and the flame under the engine
        const trail = Math.min(it.z * S, 220 * S);
        for (let k = 0; k < 14; k++) {
          const f = k / 14, py = y + f * trail, w = (3 + f * 7 + Math.sin(t * 5 + k) * 1.5) * S;
          g.fillStyle = `rgba(236,232,226,${0.75 - f * 0.5})`;
          g.fillRect(Math.round(x - w / 2), Math.round(py), Math.round(w), Math.ceil(trail / 14) + S);
        }
        g.fillStyle = '#ffd34a';
        g.fillRect(x - 2 * S, y, 4 * S, (4 + (Math.floor(t * 20) % 3)) * S);
        g.fillStyle = '#ff7a2a';
        g.fillRect(x - S, y + 2 * S, 2 * S, 5 * S);
      }
      g.drawImage(it.sp.canvas, Math.round(x - it.sp.ox), Math.round(y - it.sp.oy));
    }
  }

  drawTrainSmoke(g, s, ox, oy, t);

  // ---- light
  if (light.dark > 0.02 || light.tint[0] < 250) {
    g.globalCompositeOperation = 'multiply';
    let tint = light.tint;
    if (s.weather === 'rain') tint = mix(tint, [170, 180, 200], 0.35);
    if (s.weather === 'storm') tint = mix(tint, [120, 125, 150], 0.5);
    g.fillStyle = rgb(tint);
    g.fillRect(0, 0, bw, bh);
    g.globalCompositeOperation = 'source-over';
  } else if (s.weather !== 'sun') {
    g.globalCompositeOperation = 'multiply';
    g.fillStyle = s.weather === 'cloud' ? 'rgb(232,236,242)' : s.weather === 'rain' ? 'rgb(180,188,205)' : 'rgb(140,145,170)';
    g.fillRect(0, 0, bw, bh);
    g.globalCompositeOperation = 'source-over';
  }
  if (light.dark > 0.05) drawGlow(g, R, items, ox, oy, light.dark, t, nowMin);

  // ---- weather
  if (s.weather === 'rain' || s.weather === 'storm') drawRain(g, bw, bh, t, s.weather === 'storm' ? 2 : 1);
  if (R.opts.clouds && (s.weather === 'cloud' || s.weather === 'sun')) drawCloudShadows(g, bw, bh, ox, oy, t, s.weather === 'cloud' ? 0.12 : 0.06);

  // ---- overlays in the buffer
  if (roadView) drawTraffic(g, s, ox, oy, bw, bh, true, ui.ghost, t);
  if (ui.ghost) drawGhost(g, ui.ghost, ox, oy, t);
  if (selection) drawSelection(g, selection, ox, oy, t);
  R.signs.length = 0;
  if (ui.alerts?.size) drawAlerts(g, s, ui.alerts, ox, oy, t, R.signs);

  // ---- present
  const d = R.dctx;
  d.imageSmoothingEnabled = false;
  d.drawImage(R.buf, 0, 0, bw * R.k, bh * R.k);
  drawPopups(R, s, t);
}

function drawBuilding(g, it, ox, oy, nowMin, t) {
  const { b, sp } = it;
  const x = it.wx + ox, y = it.wy + oy;
  if (underConstruction(b, nowMin)) {
    const age = nowMin - b.built;
    // rise from the ground behind scaffolding
    const p = Math.min(1, age / BUILD);
    const ease = 1 - (1 - p) * (1 - p);
    const hgt = Math.max(1, Math.round(sp.h * ease));
    g.drawImage(sp.canvas, 0, sp.h - hgt, sp.w, hgt, x, y + sp.h - hgt, sp.w, hgt);
    g.fillStyle = 'rgba(150,110,70,0.95)';
    for (let k = 2 * S; k < sp.w - 2 * S; k += 5 * S) g.fillRect(x + k, y + Math.round(sp.h * 0.15), S, Math.round(sp.h * 0.85));
    for (let k = Math.round(sp.h * 0.25); k < sp.h - 4 * S; k += 6 * S) g.fillRect(x + 2 * S, y + k, sp.w - 4 * S, S);
    g.fillStyle = 'rgba(235,220,190,0.7)';
    const puff = Math.floor(t * 8) % 3;
    g.fillRect(x + (3 + puff * 3) * S, y + sp.h - 3 * S, 3 * S, 2 * S);
    return;
  }
  g.drawImage(sp.canvas, x, y);
  // level pips: one gold star per level above 1, on the front corner
  const lv = b.lv || 1;
  for (let i = 1; i < lv; i++) {
    const px = Math.round(x + sp.w / 2 - 6 * S + (i - 1) * 5 * S), py = Math.round(y + sp.h - 4 * S);
    g.fillStyle = '#2a1f3d';
    g.fillRect(px - S, py - S, 5 * S, 5 * S);
    g.fillStyle = '#ffd23a';
    g.fillRect(px, py + S, 3 * S, S);
    g.fillRect(px + S, py, S, 3 * S);
  }
}

const SMOKE = {
  factory: [[1.72, 0.4, 40], [1.72, 0.85, 32]],
  workshop: [[0.78, 0.25, 26]],
  power: [[1.55, 0.45, 38], [1.55, 1.15, 34]],
  bakery: [[0.7, 0.3, 22]],
  mill: [[0.6, 0.25, 18]],
};

function working(s, b) {
  if (b.type === 'power') return b.door >= 0;
  if (!b.present) return false;
  if (b.type === 'bakery') return isOpen(s, b) && stockUnits(b) > 0;
  return rateParts(s, b).rate > 0;
}

function drawSmoke(g, { b, smoke }, ox, oy, t) {
  g.fillStyle = 'rgba(236,232,226,0.75)';
  for (const [lx, ly, z] of smoke) {
    const [wx, wy] = toWorld(b.x + lx, b.y + ly, z);
    for (let i = 0; i < 4; i++) {
      const ph = (t * 0.35 + i / 4 + b.id * 0.13) % 1;
      const r = (1 + Math.floor(ph * 3)) * S;
      const px = wx + ox + Math.round((Math.sin(ph * 5 + b.id) * 2 + ph * 6) * S);
      const py = wy + oy - Math.round(ph * 14 * S);
      g.globalAlpha = 0.75 * (1 - ph);
      g.fillRect(px - (r >> 1), py - (r >> 1), r, r);
    }
  }
  g.globalAlpha = 1;
}

function drawTrainSmoke(g, s, ox, oy, t) {
  const train = s.vehicles.find((v) => v.kind === 'train');
  if (train && train.phase !== 'dwell') {
    g.fillStyle = 'rgba(236,232,226,0.75)';
    const [wx, wy] = toWorld(train.x, train.y, 12);
    for (let i = 0; i < 5; i++) {
      const ph = (t * 0.8 + i / 5) % 1;
      g.globalAlpha = 0.6 * (1 - ph);
      g.fillRect(Math.round(wx + ox - ph * 10 * S * (train.dx || 1)), Math.round(wy + oy - ph * 10 * S), (2 + Math.floor(ph * 2)) * S, 2 * S);
    }
  }
  g.globalAlpha = 1;
}

function underConstruction(b, min) {
  return min >= b.built && min < b.built + BUILD && BUILDINGS[b.type].cat !== 'landmark';
}

// One world-space layer for stationary lights. Clip it to the buildable frame
// plus the tallest roof and one tile of overhang, independent of display DPR.
const LX = FRAME_PX.x0 - 2 * HW, LY = FRAME_PX.y0 - 20 * HH;
function bakeLights(R, nowMin) {
  R.lights ??= makeCanvas(FRAME_PX.x1 + 2 * HW - LX, FRAME_PX.y1 + 2 * HH - LY);
  const g = R.lights.getContext('2d');
  g.clearRect(0, 0, R.lights.width, R.lights.height);
  for (const [wx, wy] of R.lamps) {
    const x = Math.round(wx - LX), y = Math.round(wy - LY);
    g.fillStyle = 'rgba(255,167,77,0.17)';
    g.beginPath();
    g.ellipse(x, y + 3 * S, 6 * S, 3 * S, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(255,162,67,0.32)';
    g.fillRect(x - 1, y - LAMP_HEIGHT - 1, 4, 4);
    g.fillStyle = '#ffce7a';
    g.fillRect(x, y - LAMP_HEIGHT, S, S);
  }
  R.lightsUntil = Infinity;
  for (const { b, sp, wx, wy } of R.scenery) {
    // Nearer roofs and leaves hide lamps and windows farther back.
    g.globalCompositeOperation = 'destination-out';
    g.drawImage(sp.canvas, wx - LX, wy - LY);
    if (!b || !sp.glow || b.locked || !b.powered || (b.type === 'power' && b.door < 0)) continue;
    if (underConstruction(b, nowMin)) {
      R.lightsUntil = Math.min(R.lightsUntil, b.built + BUILD);
      continue;
    }
    g.globalCompositeOperation = 'source-over';
    g.drawImage(sp.glow, wx - LX, wy - LY);
  }
  g.globalCompositeOperation = 'source-over';
}

// A night road drag edits the map every frame. Baking the lights each time cost about 3.5 ms a
// frame (day-100 town): new lamps may show up to this late instead.
const LIGHTS_EVERY = 250;
function drawGlow(g, R, items, ox, oy, dark, t, nowMin) {
  const now = performance.now();
  if (nowMin >= R.lightsUntil || (R.lightsStale && !(now - R.lightsAt < LIGHTS_EVERY))) {
    bakeLights(R, nowMin);
    R.lightsStale = false;
    R.lightsAt = now;
  }
  g.globalCompositeOperation = 'lighter';
  g.globalAlpha = dark * 0.9;
  g.drawImage(R.lights, LX + ox, LY + oy);
  for (const it of items) {
    if ((it.kind === 'v' || it.kind === 'boat') && it.sp.glow) {
      g.drawImage(it.sp.glow, Math.round(it.wx + ox - it.sp.ox), Math.round(it.wy + oy - it.sp.oy));
    }
    if (it.kind === 'v' && it.glowDir) {
      const [dx, dy] = it.glowDir;
      const [fx, fy] = toWorld(dx * 0.7, dy * 0.7);
      g.fillStyle = 'rgba(255,230,160,0.35)';
      g.fillRect(Math.round(it.wx + ox + fx) - 2 * S, Math.round(it.wy + oy + fy) - S, 4 * S, 2 * S);
      g.fillStyle = 'rgba(255,240,190,0.9)';
      g.fillRect(Math.round(it.wx + ox + fx * 0.5), Math.round(it.wy + oy + fy * 0.5 - 2 * S), S, S);
    }
    if (it.kind === 'plane') {
      g.fillStyle = Math.floor(t * 2) % 2 ? 'rgba(255,80,80,1)' : 'rgba(255,255,255,1)';
      g.fillRect(Math.round(it.wx + ox), Math.round(it.wy + oy - (it.z + 6) * S), S, S);
    }
  }
  g.globalAlpha = 1;
  g.globalCompositeOperation = 'source-over';
}

function drawRain(g, bw, bh, t, k) {
  g.strokeStyle = 'rgba(210,225,245,0.5)';
  g.lineWidth = S;
  g.beginPath();
  const n = Math.floor((bw * bh) / (900 * S * S)) * k;
  for (let i = 0; i < n; i++) {
    const x = Math.floor((hash2(i, 1, 9) * bw + t * 40 * S) % bw);
    const y = Math.floor((hash2(i, 2, 9) * bh + t * 160 * S * (0.8 + hash2(i, 3, 9) * 0.4)) % bh);
    g.moveTo(x + 0.5, y);
    g.lineTo(x - 1.5 * S, y + 4 * S);
  }
  g.stroke();
}

function drawCloudShadows(g, bw, bh, ox, oy, t, a) {
  g.fillStyle = `rgba(40,50,90,${a})`;
  for (let i = 0; i < 3; i++) {
    const cx = (((hash2(i, 5, 1) * 600 + t * 4) % 700) - 350) * S + ox;
    const cy = (hash2(i, 6, 1) * 500 + 150) * S + oy;
    g.beginPath();
    g.ellipse(cx, cy, 70 * S, 26 * S, 0, 0, Math.PI * 2);
    g.ellipse(cx + 40 * S, cy + 10 * S, 50 * S, 20 * S, 0, 0, Math.PI * 2);
    g.fill();
  }
}

function diamond(g, x, y, w, h, ox, oy) {
  const [ax, ay] = toWorld(x, y), [bx, by] = toWorld(x + w, y), [cx, cy] = toWorld(x + w, y + h), [dx, dy] = toWorld(x, y + h);
  g.beginPath();
  g.moveTo(ax + ox, ay + oy);
  g.lineTo(bx + ox, by + oy);
  g.lineTo(cx + ox, cy + oy);
  g.lineTo(dx + ox, dy + oy);
  g.closePath();
}

/**
 * Busy roads amber, jammed roads red: the hourly traffic measure that drivers plan by. On the
 * ground it sits under buildings and vehicles. As an overlay (Roads and Clear tabs) it draws over
 * the towers and the night, with an outline and a slow pulse, and leaves the ghost's tiles alone.
 */
function drawTraffic(g, s, ox, oy, bw, bh, overlay, ghost, t) {
  const tr = s.traffic;
  if (!tr) return;
  const skip = overlay && ghost ? new Set(ghost.tiles.map((p) => p.y * N + p.x)) : null;
  const pulse = overlay ? 0.85 + Math.sin(t * 3) * 0.15 : 1;
  g.lineWidth = S;
  for (const key in tr) {
    const load = tr[key];
    if (load <= TRAFFIC.free) continue; // the load at which drivers start to go round
    const k = +key, x = k % N, y = (k / N) | 0;
    if (s.road[k] !== ROAD.ROAD || skip?.has(k)) continue;
    const [wx, wy] = toWorld(x + 0.5, y + 0.5);
    if (wx + ox < -HW * 2 || wx + ox > bw + HW * 2 || wy + oy < -HH * 2 || wy + oy > bh + HH * 2) continue;
    const f = Math.min(1, (load - TRAFFIC.free) / (TRAFFIC.jammed - TRAFFIC.free));
    const red = f >= 1, gch = Math.round(175 - f * 85);
    const a = (red ? 0.6 : 0.35 + f * 0.2) * pulse;
    g.fillStyle = red ? `rgba(235,55,45,${a.toFixed(2)})` : `rgba(245,${gch},40,${a.toFixed(2)})`;
    diamond(g, x + 0.1, y + 0.1, 0.8, 0.8, ox, oy);
    g.fill();
    if (overlay) {
      g.strokeStyle = red ? 'rgba(255,200,190,0.9)' : 'rgba(255,240,190,0.85)';
      g.stroke();
    }
  }
  // in the overlay, avenues keep a yellow mark over the tint and the buildings: the player sees
  // which red roads are already avenues
  if (!overlay || !s.ave) return;
  g.fillStyle = 'rgba(244,198,74,0.95)';
  for (const key in s.ave) {
    const k = +key, x = k % N, y = (k / N) | 0;
    if (s.road[k] !== ROAD.ROAD || skip?.has(k)) continue;
    const [wx, wy] = toWorld(x + 0.5, y + 0.5);
    if (wx + ox < -HW * 2 || wx + ox > bw + HW * 2 || wy + oy < -HH * 2 || wy + oy > bh + HH * 2) continue;
    diamond(g, x + 0.38, y + 0.38, 0.24, 0.24, ox, oy);
    g.fill();
  }
}

function drawGhost(g, gh, ox, oy, t) {
  g.lineWidth = S;
  const pulse = 0.55 + Math.sin(t * 6) * 0.15;
  for (const tile of gh.tiles) {
    diamond(g, tile.x, tile.y, gh.w || 1, gh.h || 1, ox, oy);
    const color = !tile.ok ? '240,90,80' : gh.warn ? '255,184,65' : '120,230,140';
    g.fillStyle = `rgba(${color},${pulse * 0.55})`;
    g.fill();
    g.strokeStyle = !tile.ok ? '#ffc8be' : gh.warn ? '#ffbf39' : '#dcffdc';
    g.stroke();
  }
  if (gh.type && BUILDINGS[gh.type]?.cat !== 'road' && gh.tiles.length === 1 && gh.tiles[0].ok) {
    const { x, y } = gh.tiles[0];
    const sp = buildingSprite(gh.type, variantOf({ type: gh.type, x, y, built: 0 }));
    const [wx, wy] = toWorld(x, y);
    g.globalAlpha = 0.7;
    g.drawImage(sp.canvas, Math.round(wx + ox - sp.ox), Math.round(wy + oy - sp.oy));
    g.globalAlpha = 1;
    if (gh.door >= 0) {
      diamond(g, tx(gh.door) + 0.15, ty(gh.door) + 0.15, 0.7, 0.7, ox, oy);
      g.strokeStyle = '#fff3a5';
      g.stroke();
    }
  }
}

function drawSelection(g, sel, ox, oy, t) {
  const a = 0.6 + Math.sin(t * 5) * 0.3;
  g.strokeStyle = `rgba(255,236,120,${a})`;
  g.lineWidth = S;
  if (sel.b) {
    diamond(g, sel.b.x, sel.b.y, sel.b.w, sel.b.h, ox, oy);
    g.stroke();
  }
  if (sel.at) {
    const [wx, wy] = toWorld(sel.at[0], sel.at[1]);
    g.fillStyle = `rgba(255,236,120,${a})`;
    g.fillRect(Math.round(wx + ox) - S, Math.round(wy + oy) - 14 * S, 3 * S, 3 * S);
    g.fillRect(Math.round(wx + ox), Math.round(wy + oy) - 11 * S, S, 2 * S);
  }
}

/** A small "!" sign over each building with a problem, so the player can find it from afar. */
function drawAlerts(g, s, alerts, ox, oy, t, signs) {
  const bob = Math.round(Math.sin(t * 4) * 1.5) * S;
  for (const id of alerts) {
    const b = s.byId.get(id);
    if (!b) continue;
    const sp = buildingSprite(b.type, variantOf(b), b.locked);
    const [wx, wy] = toWorld(b.x, b.y);
    const x = Math.round(wx + ox), y = Math.round(wy + oy - sp.oy) - 4 * S + bob;
    if (x < -3 * S || x > g.canvas.width + 3 * S || y < -2 * S || y > g.canvas.height + 7 * S) continue;
    signs.push(x - ox, y - oy - 2.5 * S, b);
    g.fillStyle = '#2a1f3d';
    g.fillRect(x - 3 * S, y - 7 * S, 6 * S, 9 * S);
    g.fillStyle = '#ff6a4a';
    g.fillRect(x - 2 * S, y - 6 * S, 4 * S, 7 * S);
    g.fillStyle = '#fff6d8';
    g.fillRect(x - S / 2, y - 5 * S, S, 3 * S);
    g.fillRect(x - S / 2, y - S, S, S);
  }
}

// ---- Floating numbers ------------------------------------------------------------------------

export function addPopup(R, s, ev, t) {
  const b = s.byId.get(ev.id);
  if (!b) return;
  const [wx, wy] = toWorld(b.x + b.w / 2, b.y + b.h / 2, 18);
  let text = null, color = '#ffe46b';
  if (ev.e === 'sale' && ev.amt >= 1) text = tr('pop.money', { n: Math.round(ev.amt) });
  if (ev.e === 'catch') { text = tr('pop.fish', { n: ev.n }); color = '#bfe8ff'; }
  if (ev.e === 'emote' && ICONS[ev.k]) {
    // one bubble per building at a time
    if (R.popups.some((p) => p.id === ev.id && p.kind === 'emote' && t - p.t0 < 1.2)) return;
    R.popups.push({ id: ev.id, kind: 'emote', icon: ev.k, wx, wy: wy - 4 * S, t0: t });
    if (R.popups.length > 40) R.popups.shift();
    return;
  }
  if (!text) return;
  // merge with a recent popup on the same building
  const prev = R.popups.find((p) => p.id === ev.id && t - p.t0 < 0.5 && p.kind === ev.e);
  if (prev && ev.e === 'sale') { prev.amt += ev.amt; prev.text = tr('pop.money', { n: Math.round(prev.amt) }); return; }
  R.popups.push({ id: ev.id, kind: ev.e, amt: ev.amt || 0, text, color, wx, wy, t0: t });
  if (R.popups.length > 40) R.popups.shift();
}

function drawPopups(R, s, t) {
  const d = R.dctx;
  const fs = Math.max(10, Math.round(R.k * 3.2 * S));
  d.font = `${Math.round(fs * 1.3)}px "Jersey 10", monospace`;
  d.textAlign = 'center';
  R.popups = R.popups.filter((p) => t - p.t0 < 1.6);
  for (const p of R.popups) {
    const age = t - p.t0;
    if (p.icon) { drawBubble(R, p, age, fs); continue; }
    const [sx, sy] = worldToScreen(R, p.wx, p.wy);
    const y = sy - age * fs * 1.6;
    d.globalAlpha = Math.min(1, 2.2 - age * 1.3);
    d.lineWidth = Math.max(2, fs / 4);
    d.strokeStyle = '#2a1f3d';
    d.strokeText(p.text, sx, y);
    d.fillStyle = p.color;
    d.fillText(p.text, sx, y);
  }
  d.globalAlpha = 1;
}


// ---- Speech bubbles ---------------------------------------------------------------------------
// Little pixel icons over a building: a heart for a favorite place or love, a note for friends,
// a star for a new title, a ring for a wedding, a face for a baby, "!" for a wish.
const ICONS = {
  heart: ['#ff5a8a', '.X.X.', 'XXXXX', 'XXXXX', '.XXX.', '..X..'],
  note: ['#4f8fe0', '..XX.', '..X.X', '..X..', 'XXX..', 'XX...'],
  star: ['#f0b020', '..X..', '.XXX.', 'XXXXX', '.XXX.', '.X.X.'],
  ring: ['#e0a020', '..X..', '.XXX.', 'X...X', 'X...X', '.XXX.'],
  baby: ['#5fb0e0', '.XXX.', 'X.X.X', 'XXXXX', 'X...X', '.XXX.'],
  wish: ['#ff7a2a', '..X..', '..X..', '..X..', '.....', '..X..'],
};

function drawBubble(R, p, age, fs) {
  const d = R.dctx;
  const [sx, sy] = worldToScreen(R, p.wx, p.wy);
  const px = Math.max(3, Math.round(fs / 4)); // one icon pixel on screen
  const w = 9 * px, h = 9 * px;
  const x = Math.round(sx - w / 2), y = Math.round(sy - h - age * fs * 0.9);
  d.globalAlpha = Math.min(1, 2.4 - age * 1.4);
  d.fillStyle = '#2a1f3d';
  d.fillRect(x - px, y, w + 2 * px, h);
  d.fillRect(x, y - px, w, h + 2 * px);
  d.fillRect(x + 3 * px, y + h, 3 * px, 2 * px);
  d.fillStyle = '#fff8e6';
  d.fillRect(x, y, w, h);
  d.fillRect(x + 4 * px, y + h, px, px);
  const [color, ...rows] = ICONS[p.icon];
  d.fillStyle = color;
  rows.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] === 'X') d.fillRect(x + (2 + i) * px, y + (2 + j) * px, px, px); });
  d.globalAlpha = 1;
}
