// Grid helpers and road pathfinding. Pure: no DOM.
import { AVENUE, BUILDINGS, FRAME, N, R, T, TRAFFIC, WATER } from './catalog.js';

export const idx = (x, y) => y * N + x;
export const tx = (i) => i % N;
export const ty = (i) => (i / N) | 0;
export const inGrid = (x, y) => x >= 0 && y >= 0 && x < N && y < N;

/** A tile is playable if its whole diamond sits inside the portrait frame. */
export function inFrame(x, y) {
  const u = x - y, v = x + y;
  return u >= FRAME.uMin && u <= FRAME.uMax && v >= FRAME.vMin && v <= FRAME.vMax;
}

/** Frame coordinates: fu in [-1, 1] left to right, fv in [0, 1] top to bottom. */
export function frameUV(x, y) {
  return { fu: (x - y) / FRAME.uMax, fv: (x + y - FRAME.vMin) / (FRAME.vMax - FRAME.vMin) };
}

export const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]]; // +x, +y, -x, -y

export function isWaterT(t) {
  return WATER.has(t);
}

/** Can a pedestrian stand on this tile? Roads, bridges and buildings marked `walk`. */
export function walkable(s, i) {
  if (s.road[i] === R.ROAD) return true;
  const b = s.bld[i] && s.byId.get(s.bld[i]);
  return Boolean(b && BUILDINGS[b.type].walk);
}

/** Label the walking network on demand. A road or plaza edit invalidates
 * the labels. Job matching and arrivals can then check a route in O(1). */
export function canWalk(s, from, to) {
  if (from < 0 || to < 0) return false;
  const cache = cacheFor(s, 'walk');
  if (cache.walkVer !== s.roadVer) {
    const labels = new Uint16Array(NN), queue = new Uint16Array(NN);
    for (let k = 0; k < NN; k++) {
      if (labels[k] || !walkable(s, k)) continue;
      labels[k] = k + 1;
      queue[0] = k;
      for (let i = 0, end = 1; i < end; i++) {
        const x = tx(queue[i]), y = ty(queue[i]);
        for (const [dx, dy] of DIRS) {
          const n = idx(x + dx, y + dy);
          if (!inGrid(x + dx, y + dy) || labels[n] || !walkable(s, n)) continue;
          labels[n] = k + 1;
          queue[end++] = n;
        }
      }
    }
    cache.walkVer = s.roadVer;
    cache.labels = labels;
  }
  return !!cache.labels[from] && cache.labels[from] === cache.labels[to];
}

export function drivable(s, i) {
  return s.road[i] === R.ROAD;
}

export const tileAt = (x, y) => idx(Math.floor(x), Math.floor(y));
export const tileCenter = (k) => [tx(k) + 0.5, ty(k) + 0.5];

/** Keep the current position when possible. If the ground underneath was
 * removed, put the mover on a surviving edge of that tile before routing.
 * Never interpolate across the missing tile to a distant street. */
export function onNetwork(s, mover, allowed) {
  const k = tileAt(mover.x, mover.y);
  if (allowed(s, k)) return k;
  const edge = nearestTile(s, mover.x, mover.y, (i) => dist(k, i) === 1 && allowed(s, i), 1);
  if (edge >= 0) [mover.x, mover.y] = tileCenter(edge);
  return edge;
}

// Only for a displaced walker. Trace from the person's exact position to the
// street centre, checking each tile before crossing its next grid line.
function clearApproach(s, x, y, to, reach) {
  const gx = tx(to), gy = ty(to);
  const dx = gx + 0.5 - x, dy = gy + 0.5 - y;
  if (dx * dx + dy * dy > reach * reach) return false;
  const sx = Math.sign(dx), sy = Math.sign(dy);
  const clear = (k) => !s.bld[k] && !s.road[k] && !isWaterT(s.terrain[k]);
  let i = Math.floor(x), j = Math.floor(y);
  while (i !== gx || j !== gy) {
    if (!clear(idx(i, j))) return false;
    const nextX = i === gx ? Infinity : (i + (sx > 0 ? 1 : 0) - x) / dx;
    const nextY = j === gy ? Infinity : (j + (sy > 0 ? 1 : 0) - y) / dy;
    // At a corner there must be at least one open side.
    if (nextX === nextY && !clear(idx(i + sx, j)) && !clear(idx(i, j + sy))) return false;
    if (nextX <= nextY) i += sx;
    if (nextY <= nextX) j += sy;
  }
  return true;
}

/** Recover a person outside the network, for example after clearing a lot without a door. */
export function streetOf(s, a) {
  if (!inGrid(a.x, a.y)) return -1;
  const k = onNetwork(s, a, walkable);
  if (k >= 0) return k;
  const reach = 6;
  const far = nearestTile(s, a.x, a.y, (i) => walkable(s, i) && clearApproach(s, a.x, a.y, i, reach), reach);
  if (far >= 0) [a.x, a.y] = tileCenter(far);
  return far;
}

/** A path includes its starting tile. Only skip its centre if already there. */
export function followRoad(v, path) {
  v.pts = path.map(tileCenter);
  v.i = v.x === v.pts[0][0] && v.y === v.pts[0][1] ? 1 : 0;
  v.wait = v.yw = 0;
}

/** The nearest tile within r of a point that passes `ok`, or -1. Ties go to the lower index. */
export function nearestTile(s, x, y, ok, r = 4) {
  const cx = Math.floor(x), cy = Math.floor(y);
  let best = -1, bd = Infinity;
  for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) {
    const nx = cx + i, ny = cy + j;
    if (!inGrid(nx, ny)) continue;
    const k = idx(nx, ny);
    if (!ok(k)) continue;
    const d = Math.hypot(nx + 0.5 - x, ny + 0.5 - y);
    if (d < bd - 1e-9) { bd = d; best = k; }
  }
  return best;
}

/**
 * Move a mover {x, y, i} along pts by distance d. Sets dx, dy to the heading.
 * Stops early at a point if `stopAt(i)` says so. Returns true when the last point is reached.
 */
export function advance(m, pts, d, stopAt = null) {
  while (d > 0 && m.i < pts.length) {
    const [px, py] = pts[m.i];
    const dx = px - m.x, dy = py - m.y;
    // Road and walking segments are axis-aligned. Only open-water legs
    // normally need a full distance calculation.
    const L = dx === 0 ? Math.abs(dy) : dy === 0 ? Math.abs(dx) : Math.hypot(dx, dy);
    if (L > 1e-6) { m.dx = dx / L; m.dy = dy / L; }
    // A fractional step can miss a doorstep by a rounding error. Finish the
    // segment now so the walker never spends an extra tick on the boundary.
    if (L <= d + 1e-9) {
      m.x = px; m.y = py; d -= L; m.i++;
      if (stopAt && stopAt(m.i - 1)) return m.i >= pts.length;
    } else { m.x += (dx / L) * d; m.y += (dy / L) * d; d = 0; }
  }
  return m.i >= pts.length;
}

// ---- A* on the road grid ---------------------------------------------------------------------
// A path is an array of tile indices from start to goal inclusive. Three modes:
//   walk:  every step costs one tile.
//   plan:  driving on the road as built: a junction costs more than a plain tile. Buses use it.
//   drive: `plan` plus the traffic of the last hours (`s.traffic`). Cars and trucks use it.
// The caches live on the state (s.pathCache, s.driveCache, rebuilt by hydrate). A cache is
// cleared when its inputs change (roads; for `drive` also the hourly traffic measure), so it
// never changes a result. A cache keeps two generations: when the young one is full, it becomes
// the old one. A hit in the old one moves the path back to the young one: a cheap stand-in for LRU.
const CACHE_GEN = 20000;
const Q = 4; // driving costs are in quarter tiles, so A* keeps to whole numbers
// the time to cross a tile, in quarter tiles: plain, plain junction, avenue, avenue junction
const ROAD_Q = Q, JUNCTION_Q = Math.round(Q / TRAFFIC.junctionSlow);
const AVE_Q = Math.round(Q / AVENUE.speed), AVE_JUNCTION_Q = Math.round(Q / AVENUE.speed / AVENUE.junctionSlow);
// the cheapest step: A* guesses with it, so its guess is never too high. Without avenues it is a
// plain road tile, and the better guess keeps the search small.
const hasAvenue = (s) => { for (const k in s.ave) return true; return false; };

/**
 * How a driver plans: half of the households and producers drive by the traffic measure, the
 * other half by the roads alone. If all drivers followed the measure, the whole flow would swing
 * from one road to the other every hour.
 */
export const driveMode = (id) => ((Math.imul(id, 2654435761) >>> 16) & 1 ? 'drive' : 'plan');

/** A road tile with three or four road neighbours. */
export function isJunction(s, k) {
  if (s.road[k] !== R.ROAD) return false;
  const x = k % N, y = (k / N) | 0;
  let n = 0;
  if (x + 1 < N && s.road[k + 1] === R.ROAD) n++;
  if (x > 0 && s.road[k - 1] === R.ROAD) n++;
  if (y + 1 < N && s.road[k + N] === R.ROAD) n++;
  if (y > 0 && s.road[k - N] === R.ROAD) n++;
  return n >= 3;
}

/** Extra driving cost of a tile from its traffic, in tiles. */
export function trafficCost(s, k) {
  return loadCost(s.traffic?.[k]);
}

function loadCost(load) {
  if (!load || load <= TRAFFIC.free) return 0;
  return Math.min(TRAFFIC.maxCost, TRAFFIC.perLoad * (load - TRAFFIC.free));
}

const costQ = (load) => Math.round(Q * loadCost(load));

function stepQ(s, k, mode) {
  const j = isJunction(s, k);
  let c = s.ave?.[k] ? (j ? AVE_JUNCTION_Q : AVE_Q) : j ? JUNCTION_Q : ROAD_Q;
  if (mode === 'drive') c += costQ(s.traffic?.[k]);
  return c;
}

/** What a driving path costs, in tiles, by the same measure that chose it. */
export function pathCost(s, path, mode = 'drive') {
  let q = 0;
  for (let i = 1; i < path.length; i++) q += stepQ(s, path[i], mode);
  return q / Q;
}

function cacheFor(s, mode) {
  const ver = mode === 'drive' ? s.roadVer + ':' + (s.trafficVer || 0) : s.roadVer;
  const name = mode === 'drive' ? 'driveCache' : 'pathCache';
  let pc = s[name];
  if (!pc || !pc.old) pc = s[name] = { ver: -1, map: new Map(), old: new Map() };
  if (pc.ver !== ver) {
    pc.map.clear();
    pc.old.clear();
    pc.ver = ver;
  }
  return pc;
}

export function findPath(s, from, to, mode = 'walk') {
  if (!Number.isInteger(from) || !Number.isInteger(to) || from < 0 || to < 0 || from >= NN || to >= NN) return null;
  const pc = cacheFor(s, mode);
  const key = (from * NN + to) * 2 + (mode === 'plan' ? 1 : 0);
  let p = pc.map.get(key);
  if (p !== undefined) return p;
  p = pc.old.get(key);
  if (p === undefined) p = mode === 'walk' ? astar(s, from, to, false, null) : astar(s, from, to, true, mode);
  if (pc.map.size >= CACHE_GEN) { pc.old = pc.map; pc.map = new Map(); }
  pc.map.set(key, p);
  return p;
}

// Work arrays shared by every search. A tile's g and parent count only if its stamp is this search's.
const NN = N * N;
const stampG = new Uint32Array(NN), stampC = new Uint32Array(NN);
const gOf = new Int32Array(NN), cameOf = new Int32Array(NN);
let heapF = new Int32Array(1024), heapK = new Int32Array(1024), hn = 0;
let stamp = 0;

function passable(s, i, drive) {
  if (s.road[i] === R.ROAD) return true;
  if (drive) return false;
  const id = s.bld[i];
  if (!id) return false;
  const b = s.byId.get(id);
  return Boolean(b && BUILDINGS[b.type].walk);
}

// Heap order: lower f first, then lower tile index. Same order as the old array-pair heap,
// so paths stay the same tile for tile.
const before = (f1, k1, f2, k2) => f1 < f2 || (f1 === f2 && k1 < k2);

function heapPush(f, k) {
  if (hn === heapF.length) {
    const nf = new Int32Array(hn * 2), nk = new Int32Array(hn * 2);
    nf.set(heapF); nk.set(heapK); heapF = nf; heapK = nk;
  }
  let i = hn++;
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (!before(f, k, heapF[p], heapK[p])) break;
    heapF[i] = heapF[p]; heapK[i] = heapK[p];
    i = p;
  }
  heapF[i] = f; heapK[i] = k;
}

function heapPop() {
  const top = heapK[0];
  hn--;
  if (hn > 0) {
    const f = heapF[hn], k = heapK[hn];
    let i = 0;
    for (;;) {
      const l = i * 2 + 1, r = l + 1;
      let m = -1, mf = f, mk = k;
      if (l < hn && before(heapF[l], heapK[l], mf, mk)) { m = l; mf = heapF[l]; mk = heapK[l]; }
      if (r < hn && before(heapF[r], heapK[r], mf, mk)) { m = r; }
      if (m < 0) break;
      heapF[i] = heapF[m]; heapK[i] = heapK[m];
      i = m;
    }
    heapF[i] = f; heapK[i] = k;
  }
  return top;
}

function astar(s, from, to, drive, mode) {
  if (!passable(s, from, drive) || !passable(s, to, drive)) return null;
  if (from === to) return [from];
  stamp = (stamp + 1) >>> 0;
  if (stamp === 0) { stampG.fill(0); stampC.fill(0); stamp = 1; }
  const gx = to % N, gy = (to / N) | 0;
  hn = 0;
  stampG[from] = stamp;
  gOf[from] = 0;
  const hq = drive ? (hasAvenue(s) ? Math.min(ROAD_Q, AVE_Q) : ROAD_Q) : 1;
  heapPush((Math.abs((from % N) - gx) + Math.abs(((from / N) | 0) - gy)) * hq, from);
  while (hn) {
    const cur = heapPop();
    if (cur === to) break;
    if (stampC[cur] === stamp) continue;
    stampC[cur] = stamp;
    const cx = cur % N, cy = (cur / N) | 0, g0 = gOf[cur];
    for (let d = 0; d < 4; d++) {
      const nx = d === 0 ? cx + 1 : d === 2 ? cx - 1 : cx;
      const ny = d === 1 ? cy + 1 : d === 3 ? cy - 1 : cy;
      if (nx < 0 || ny < 0 || nx >= N || ny >= N) continue;
      const ni = ny * N + nx;
      if (stampC[ni] === stamp || !passable(s, ni, drive)) continue;
      const ng = g0 + (drive ? stepQ(s, ni, mode) : 1);
      if (stampG[ni] !== stamp || ng < gOf[ni]) {
        stampG[ni] = stamp;
        gOf[ni] = ng;
        cameOf[ni] = cur;
        heapPush(ng + (Math.abs(nx - gx) + Math.abs(ny - gy)) * hq, ni);
      }
    }
  }
  if (stampG[to] !== stamp) return null;
  const path = [to];
  let c = to;
  while (c !== from) {
    c = cameOf[c];
    path.push(c);
  }
  return path.reverse();
}

/**
 * Fold the last hour's vehicle count into the traffic measure. `s.flow[k]` counts the ticks a road
 * vehicle spent on tile k this hour; `s.traffic[k]` is the average number of vehicles on the tile,
 * kept over the last hours. Called at each hour mark. Driving paths are planned again after it.
 */
export function rollTraffic(s, ticksPerHour) {
  const next = {};
  let changed = false;
  const flow = s.flow || {}, old = s.traffic || {};
  const keys = new Set([...Object.keys(old), ...Object.keys(flow)]);
  for (const key of [...keys].sort((p, q) => p - q)) {
    const v = (old[key] || 0) * TRAFFIC.keep + ((flow[key] || 0) / ticksPerHour) * (1 - TRAFFIC.keep);
    if (v >= 0.02) next[key] = Math.round(v * 100) / 100;
    // drive paths are planned again only if some tile now costs a different amount
    if (!changed && costQ(next[key]) !== costQ(old[key])) changed = true;
  }
  s.traffic = next;
  s.flow = {};
  if (changed) s.trafficVer = (s.trafficVer || 0) + 1;
}

export const dist = (a, b) => Math.abs(tx(a) - tx(b)) + Math.abs(ty(a) - ty(b));

export function landT(t) {
  return t === T.SAND || t === T.GRASS || t === T.FOREST;
}
