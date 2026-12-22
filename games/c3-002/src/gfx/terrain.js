// The ground layer: grass, sand, water, roads, rails and decks, baked per pixel into one canvas.
// The canvas covers the playable frame plus a margin for the camera. The land beyond the frame
// fades toward paper. Forest trees that nothing can pass behind are baked into the ground too.
import { FRAME, N, R, T } from '../sim/catalog.js';
import { idx, inFrame, inGrid } from '../sim/grid.js';
import { hash2, noise2 } from '../sim/rng.js';
import { hex, mix, mul, P } from './palette.js';
import { buildingSprite, forestTreeSprite, palmSprite, makeCanvas, variantOf } from './sprites.js';
import { buildingDepth, HH, HW } from './iso.js';

// World rectangle of the canvas: the frame plus a margin, in u = x - y and v = x + y tile units.
// World pixel (wx, wy) sits at canvas (wx - GX0, wy - GY0).
const MU = 14, MV = 26;
export const GX0 = (FRAME.uMin - MU) * HW, GY0 = (FRAME.vMin - MV) * HH;
export const GW = (FRAME.uMax + MU) * HW - GX0, GH = (FRAME.vMax + MV) * HH - GY0;
const RAMP = 48; // pixels over which the wash reaches plain paper at the canvas edge
const STRIP = 64; // rows per ImageData, so a full bake never holds a full-size buffer

const WATERS = new Set([T.DEEP, T.SEA, T.RIVER]);

export function createTerrainLayer() {
  const canvas = makeCanvas(GW, GH);
  return { canvas, ctx: canvas.getContext('2d'), landDist: null, frameDist: null, outer: [], still: new Map() };
}

function computeFields(s, L) {
  // distance from water tiles to land (for shallows) and from tiles to the frame (for the fade)
  const ld = new Int16Array(N * N).fill(99);
  const q = [];
  for (let i = 0; i < N * N; i++) if (!WATERS.has(s.terrain[i])) { ld[i] = 0; q.push(i); }
  for (let h = 0; h < q.length; h++) {
    const i = q[h], x = i % N, y = (i / N) | 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy;
      if (!inGrid(nx, ny)) continue;
      const j = idx(nx, ny);
      if (ld[j] > ld[i] + 1) { ld[j] = ld[i] + 1; q.push(j); }
    }
  }
  const fd = new Float32Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const u = x - y, v = x + y;
    const du = Math.max(0, Math.abs(u) - FRAME.uMax);
    const dv = Math.max(0, FRAME.vMin - v, v - FRAME.vMax);
    fd[idx(x, y)] = Math.hypot(du, dv / 2);
  }
  L.landDist = ld;
  L.frameDist = fd;
  L.banks = riverBanks(s);
}

// Muara Kelip has one continuous channel. Soften the diamond points within
// a few pixels of the shore, keeping the centre of every tile on its own side.
function riverBanks(s) {
  const left = new Float32Array(GH).fill(Infinity), right = new Float32Array(GH).fill(-Infinity);
  for (let k = 0; k < N * N; k++) {
    if (s.terrain[k] !== T.RIVER) continue;
    const x = k % N, y = Math.floor(k / N), u = (x - y) * HW, v = (x + y + 1) * HH - GY0;
    for (let j = -HH; j < HH; j++) {
      if (v + j < 0 || v + j >= GH) continue;
      const span = HW - Math.abs(j + 0.5) * HW / HH;
      left[v + j] = Math.min(left[v + j], u - span);
      right[v + j] = Math.max(right[v + j], u + span);
    }
  }
  const banks = new Int16Array(GH * 2);
  for (let y = HH; y < GH - HH; y++) {
    if (!Number.isFinite(left[y - HH] + left[y + HH])) continue;
    for (const edge of [left, right]) {
      let sum = 0;
      for (let j = -HH; j <= HH; j++) sum += edge[y + j];
      const shift = sum / (2 * HH + 1) - edge[y];
      banks[y * 2 + (edge === left ? 0 : 1)] = Math.round(edge[y] + Math.max(-7, Math.min(7, shift)));
    }
  }
  return banks;
}

// Narrow bands of colour instead of one blue per tile. Sample the distance field
// between tile centres so the tide wraps around bends and the mouth of the river.
const BAY = ['#9cead6', '#71e1d0', '#46cfc9', '#32bfc8', '#28afc8', '#249ec5',
  '#238fbe', '#2386ba', '#237db5', '#2774ae', '#296aa7', '#2c63a0', '#315a99'].map(hex);
const CHANNEL = ['#7dddc3', '#4dcbbd', '#2bb6b8', '#229eb4', '#238cac'].map(hex);
const BANK = ['#396d51', '#88604a', '#ce985b'].map(hex);
const SHOAL = hex('#a4ecda'), REEDS = hex('#4f9c5e');
const DECK_LINE = hex('#f1b669');

function coastDistance(ld, k, lx, ly) {
  if (k < N || k >= N * (N - 1) || k % N === 0 || k % N === N - 1) return ld[k];
  const dx = lx < 0.5 ? -1 : 1, dy = ly < 0.5 ? -N : N;
  const u = Math.abs(lx - 0.5), v = Math.abs(ly - 0.5);
  const a = ld[k] + (ld[k + dx] - ld[k]) * u;
  const b = ld[k + dy] + (ld[k + dy + dx] - ld[k + dy]) * u;
  return a + (b - a) * v;
}

function riverColor(dist, wx, wy) {
  const x = Math.floor(wx), y = Math.floor(wy);
  const fleck = hash2((x + y * 3) >> 3, y, 24);
  if (dist < -4) return P.grass[0];
  if (dist < -2) return fleck < 0.5 ? REEDS : P.grass[1];
  if (dist < -1) return P.meadow;
  if (dist < 0) return BANK[0];
  if (dist < 2) return fleck > 0.65 ? BANK[1] : BANK[2];
  if (dist < 3) return fleck > 0.5 ? BANK[1] : BANK[0];
  if (dist < 4) return fleck > 0.7 ? P.foam : CHANNEL[4];
  if (fleck > 0.965) return dist < 7 ? SHOAL : CHANNEL[1];
  const band = (dist - 4) / 4 + noise2(x / 20, y / 7, 18) * 1.7 + fleck * 0.5;
  return CHANNEL[Math.min(4, Math.floor(band))];
}

function waterColor(ld, k, lx, ly, wx, wy) {
  const d = coastDistance(ld, k, lx, ly) - 0.5;
  // Broken horizontal ribbons, offset on alternating scanlines.
  const row = Math.floor(wy), x = Math.floor(wx);
  const fleck = hash2((x + (row & 3) * 5) >> 3, row, 24);
  const swell = noise2(x / 27, row / 6, 18) - 0.5;
  const wave = d + swell * 0.36 + (fleck - 0.5) * 0.1;
  if (wave < 0.1 || (wave > 0.38 && wave < 0.47 && fleck > 0.35)) return P.foam;
  if (fleck > 0.966 && swell > 0) return wave < 2 ? SHOAL : P.sea;
  return BAY[Math.min(BAY.length - 1, Math.max(0, Math.floor((wave + swell * 0.7) * 2.05)))];
}

const AVE_LINE = [244, 198, 74];
// Anchor the visible pole and its night light to the same curb pixel.
export const hasLamp = (x, y) => inFrame(x, y) && hash2(x, y, 41) <= 0.28;
export const LAMP_HEIGHT = 14;
export const LAMP_OFFSET = 2;

const isRoad = (s, x, y) => inGrid(x, y) && s.road[idx(x, y)] === R.ROAD;

function pixelColor(s, L, fx, fy, wx, wy, out) {
  const x = Math.floor(fx), y = Math.floor(fy);
  if (!inGrid(x, y)) { out[0] = P.paper[0]; out[1] = P.paper[1]; out[2] = P.paper[2]; return; }
  const k = idx(x, y);
  const lx = fx - x, ly = fy - y;
  const t = s.terrain[k];
  const r = s.road[k];
  const px = Math.floor(wx / 2), py = Math.floor(wy / 2);
  let c;
  const ld = L.landDist;
  const row = (Math.floor(wy) - GY0) * 2;
  const l = L.banks[row], h = L.banks[row + 1];
  if (r) c = P.curb; // tracks replace the entire tile
  else if (l < h && wx > l - 8 && wx < h + 8 && (t === T.RIVER || t === T.GRASS || t === T.FOREST)) {
    c = riverColor(Math.min(wx - l, h - wx), wx, wy);
  } else if (ld[k]) {
    c = t === T.RIVER ? P.river : waterColor(ld, k, lx, ly, wx, wy);
  } else if (t === T.SAND) {
    const grain = hash2(px >> 1, py, 3);
    const d = coastDistance(ld, k, lx, ly) + (grain - 0.5) * 0.09;
    c = d > 0.45 ? P.foam : d > 0.33 ? P.wetSand : d > 0.22 || grain > 0.93 ? P.sand[2]
      : grain > 0.67 ? P.sand[1] : P.sand[0];
  } else if (t === T.FOREST) {
    c = P.forestFloor;
  } else {
    // Broad meadows. Keep the fine texture in little islands, leaving room for buildings.
    const n = noise2(px / 26, py / 16, 21);
    const scatter = hash2(px >> 1, py, 5);
    const tone = Math.min(4, Math.floor(n * 4.1 + scatter * 0.55));
    c = P.grass[tone];
    const lip = Math.min(ld[k + 1] ? 1 - lx : 2, ld[k + N] ? 1 - ly : 2);
    const back = Math.min(ld[k - 1] ? lx : 2, ld[k - N] ? ly : 2);
    if (Math.min(lip, back) < 0.39 + scatter * 0.25) c = P.grass[0];
    else if (scatter > 0.975) c = P.grass[Math.min(4, tone + 1)];
  }
  // tracks and roads over the ground
  if (r === R.ROAD) {
    const water = WATERS.has(t);
    const conX = isRoad(s, x - 1, y) || isRoad(s, x + 1, y);
    const conY = isRoad(s, x, y - 1) || isRoad(s, x, y + 1);
    const edgeX0 = !isRoad(s, x - 1, y), edgeX1 = !isRoad(s, x + 1, y), edgeY0 = !isRoad(s, x, y - 1), edgeY1 = !isRoad(s, x, y + 1);
    const curb = 0.13;
    const onCurb = (edgeX0 && lx < curb) || (edgeX1 && lx > 1 - curb) || (edgeY0 && ly < curb) || (edgeY1 && ly > 1 - curb);
    if (water) {
      const plank = conX && !conY ? lx : ly;
      const side = conX && !conY ? ly : lx;
      c = onCurb ? side > 0.92 ? P.deckDark : DECK_LINE
        : Math.floor(plank * 8) % 2 ? P.deck : mul(P.deck, 0.83);
      // an avenue bridge keeps the double yellow line, so the run reads as one avenue
      const along = conX && !conY ? ly : conY && !conX ? lx : -1;
      if (!onCurb && s.ave?.[k] && along >= 0 && (Math.abs(along - 0.46) < 0.03 || Math.abs(along - 0.54) < 0.03)) c = AVE_LINE;
    } else if (onCurb) {
      const front = (edgeX1 && lx > 0.93) || (edgeY1 && ly > 0.93);
      c = front ? P.roadDark : (Math.floor((lx + ly) * 6) % 2 ? P.curb : mul(P.curb, 0.92));
    } else if (s.ave?.[k]) {
      // an avenue: darker asphalt, a double yellow line down the middle, a dashed lane each side
      c = mul(P.road, 0.8 + hash2(px >> 1, py, 4) * 0.05);
      const along = conX && !conY ? ly : conY && !conX ? lx : -1;
      const run = conX && !conY ? lx : ly;
      if (along >= 0) {
        if (Math.abs(along - 0.46) < 0.03 || Math.abs(along - 0.54) < 0.03) c = AVE_LINE;
        else if ((Math.abs(along - 0.27) < 0.03 || Math.abs(along - 0.73) < 0.03) && Math.floor(run * 4) % 2 === 0) c = P.lane;
      }
    } else {
      c = mul(P.road, 0.96 + hash2(px >> 1, py, 4) * 0.06);
      if (conX && !conY && Math.abs(ly - 0.5) < 0.05 && Math.floor(lx * 4) % 2 === 0) c = P.lane;
      if (conY && !conX && Math.abs(lx - 0.5) < 0.05 && Math.floor(ly * 4) % 2 === 0) c = P.lane;
    }
  } else if (r === R.RAIL) {
    c = mul(P.ballast, 0.92 + hash2(px, py, 12) * 0.14);
    if (Math.abs(ly - 0.5) < 0.38 && (Math.floor(lx * 6) % 2 === 0)) c = P.tie;
    if (Math.abs(ly - 0.3) < 0.04 || Math.abs(ly - 0.7) < 0.04) c = P.rail;
  } else if (r === R.DECK) {
    c = Math.floor(lx * 8) % 2 ? P.deck : mul(P.deck, 0.88);
    if (ly < 0.08) c = DECK_LINE;
    if (ly > 0.88) c = P.deckDark;
    if ((ly < 0.17 || ly > 0.83) && Math.abs(lx - 0.5) < 0.09) c = ly > 0.94 ? P.deckDark : P.sand[0];
  } else if (r === R.RUNWAY) {
    c = mul(P.runway, 0.97 + hash2(px >> 1, py, 4) * 0.05);
    if (lx < 0.06 || lx > 0.94) c = [230, 230, 222];
    if (Math.abs(lx - 0.5) < 0.04 && Math.floor(ly * 3) % 2 === 0) c = [240, 240, 230];
  }
  // apron and taxiway under the airstrip terminal
  const b = s.bld[k] && s.byId.get(s.bld[k]);
  if (b && b.type === 'airstrip' && !b.locked && x === b.x) c = mul(P.runway, 1.15);
  // the wash beyond the frame
  const fd = L.frameDist[k];
  if (fd > 0) c = mix(c, P.paper, Math.min(0.82, 0.5 + fd * 0.03));
  out[0] = c[0]; out[1] = c[1]; out[2] = c[2];
}

/** Bake all, or only the listed world-pixel rectangles [x0, y0, x1, y1). */
export function bakeTerrain(s, L, rects = null) {
  if (!L.landDist || !rects) {
    computeFields(s, L);
    planOuterTrees(s, L);
  }
  for (const rect of rects || [null]) {
    const cx0 = rect ? Math.max(0, Math.floor(rect[0] - GX0)) : 0;
    const cy0 = rect ? Math.max(0, Math.floor(rect[1] - GY0)) : 0;
    const cx1 = rect ? Math.min(GW, Math.ceil(rect[2] - GX0)) : GW;
    const cy1 = rect ? Math.min(GH, Math.ceil(rect[3] - GY0)) : GH;
    if (cx1 <= cx0 || cy1 <= cy0) continue;
    bakeGround(s, L, cx0, cy0, cx1, cy1);
    paintDetails(s, L, rect && [cx0, cy0, cx1, cy1]);
  }
}

function bakeGround(s, L, cx0, cy0, cx1, cy1) {
  const out = [0, 0, 0];
  const paper = P.paper;
  const w = cx1 - cx0;
  for (let sy = cy0; sy < cy1; sy += STRIP) {
    const h = Math.min(STRIP, cy1 - sy);
    const img = L.ctx.createImageData(w, h);
    const data = img.data;
    let i = 0;
    for (let cy = sy; cy < sy + h; cy++) {
      const wy = cy + GY0 + 0.5;
      const ey = Math.min(cy, GH - 1 - cy);
      for (let cx = cx0; cx < cx1; cx++) {
        const wx = cx + GX0 + 0.5;
        const fx = (wx / HW + wy / HH) / 2, fy = (wy / HH - wx / HW) / 2;
        pixelColor(s, L, fx, fy, wx, wy, out);
        // the wash ends in plain paper at the canvas edge, so the edge never shows
        const e = Math.min(ey, cx, GW - 1 - cx);
        if (e < RAMP) {
          const k = 1 - e / RAMP;
          out[0] += (paper[0] - out[0]) * k; out[1] += (paper[1] - out[1]) * k; out[2] += (paper[2] - out[2]) * k;
        }
        data[i] = out[0]; data[i + 1] = out[1]; data[i + 2] = out[2]; data[i + 3] = 255;
        i += 4;
      }
    }
    L.ctx.putImageData(img, cx0, sy);
  }
}

// Tiny stamps in world pixels. Draw them once, under the depth-sorted layer.
// The same world coordinates and clip apply after a single road or tree edit.
const details = new Map();
function stamp(kind) {
  if (details.has(kind)) return details.get(kind);
  const c = makeCanvas(40, 28), g = c.getContext('2d');
  const rect = (x, y, w, h, color) => {
    g.fillStyle = color;
    g.fillRect(16 + x, 18 + y, w, h);
  };
  const shadow = (x, y, w, h) => {
    for (let i = -h; i < h; i++) {
      const a = Math.round(w * Math.sqrt(1 - ((i + 0.5) / h) ** 2));
      rect(x - a, y + i, a * 2, 1, '#19365654');
    }
  };
  const tuft = (x, y, reeds = false) => {
    const stem = reeds ? '#287761' : '#528f51', tip = reeds ? '#b0df5e' : '#cbe371';
    rect(x, y, 5, 1, stem);
    rect(x - 1, y - 2, 2, 2, stem);
    rect(x + 2, y - 3, 1, 3, stem);
    rect(x + 4, y - 2, 1, 2, stem);
    rect(x + 1, y - 2, 1, 2, tip);
    rect(x + 3, y - 1, 1, 1, tip);
    if (reeds) {
      rect(x + 2, y - 5, 1, 3, stem);
      rect(x + 2, y - 7, 1, 3, '#b15b39');
      rect(x + 2, y - 7, 1, 1, '#ffdf74');
    }
  };
  if (kind === 'tree') shadow(4, 0, 12, 5);
  else if (kind === 'lamp') {
    rect(-1, -LAMP_HEIGHT, 2, LAMP_HEIGHT + 1, '#493849');
    rect(-2, -2, 4, 3, '#35435a');
    rect(-1, -LAMP_HEIGHT - 1, 4, 4, '#593444');
    rect(-2, -LAMP_HEIGHT - 2, 6, 1, '#25455a');
    rect(0, -LAMP_HEIGHT - 3, 2, 1, '#965038');
    rect(0, -LAMP_HEIGHT, 2, 2, '#ffdb79');
  } else if (kind === 'bollard') {
    rect(-2, -4, 4, 6, '#634148');
    rect(-1, -3, 2, 4, '#995838');
    rect(-2, -4, 4, 2, '#ffe19b');
  } else if (kind === 'building') {
    for (let y = -7; y < 7; y++) {
      const a = 16 - Math.abs(y + 0.5) * 2;
      rect(5 - a, y, a * 2, 1, '#27315755');
    }
  } else if (kind === 'reeds') {
    shadow(3, 1, 6, 2);
    tuft(-3, 0, true);
    tuft(1, 2, true);
  } else if (kind === 'stones' || kind === 'shells') {
    const sand = kind === 'shells';
    for (const [x, y, w] of [[-5, -1, 5], [1, 1, 4], [6, -2, 2]]) {
      rect(x, y, w + 1, 1, sand ? '#e39b6c' : '#47796a');
      rect(x, y - 1, w, 1, sand ? '#f99a6e' : '#829691');
      rect(x + 1, y - 2, w - 1, 1, sand ? '#fff7d8' : '#c5ccad');
    }
  } else {
    tuft(-5, 0);
    if (kind !== 'sprig') tuft(3, 2);
    if (kind === 'pink' || kind === 'gold') {
      for (const [x, y] of [[-6, -2], [-2, -3], [3, 0], [6, -2]]) {
        rect(x, y, 2, 2, kind === 'pink' ? '#f26c60' : '#ffd047');
        rect(x, y - 1, 2, 1, kind === 'pink' ? '#ffcab0' : '#fff9d7');
      }
    }
  }
  details.set(kind, c);
  return c;
}

function dressGround(g, s, L, clip) {
  const draw = (kind, x, y) => g.drawImage(stamp(kind), x - 16, y - 18);
  for (let v = FRAME.vMin; v <= FRAME.vMax; v++) {
    const cy = (v + 1) * HH - GY0;
    if (clip && (cy < clip[1] - 20 || cy > clip[3] + 28)) continue;
    for (let u = FRAME.uMin + ((FRAME.uMin + v) & 1); u <= FRAME.uMax; u += 2) {
      const cx = u * HW - GX0;
      if (clip && (cx < clip[0] - 32 || cx > clip[2] + 32)) continue;
      const x = (v + u) / 2, y = v - x, k = idx(x, y), t = s.terrain[k];
      if (s.road[k]) {
        if (s.road[k] === R.ROAD && hasLamp(x, y)) draw('lamp', cx, cy - HH + LAMP_OFFSET);
        if (s.road[k] === R.DECK) {
          draw('bollard', cx - 7, cy + 3);
          draw('bollard', cx + 7, cy - 3);
        }
        continue;
      }
      const b = s.bld[k] && s.byId.get(s.bld[k]);
      if (b) {
        if (b.type === 'tree') draw('tree', cx, cy);
        else if (!b.locked && b.type !== 'airstrip') draw('building', cx, cy);
        continue;
      }
      if (t === T.FOREST) { draw('tree', cx, cy); continue; }
      if (t !== T.GRASS && t !== T.SAND) continue;
      const f = hash2(x, y, 10);
      if (t === T.SAND) {
        if (palmAt(x, y)) draw('tree', cx, cy);
        else if (f < 0.15) draw('shells', cx, cy);
        continue;
      }
      const j = cy * 2, l = L.banks[j], r = L.banks[j + 1];
      const bank = cx + GX0 < l ? l - 3 : r + 3;
      if (l < r && Math.abs(cx + GX0 - bank) < HW) {
        if (f < 0.6) draw(f < 0.46 ? 'reeds' : 'stones', bank - GX0, cy + Math.floor(hash2(x, y, 34) * 6) - 3);
      } else if (f < 0.34) {
        const kind = f < 0.03 ? 'stones' : f < 0.065 ? 'pink' : f < 0.12 ? 'gold' : f < 0.22 ? 'grass' : 'sprig';
        draw(kind, cx + Math.floor(hash2(x, y, 17) * 10) - 5, cy + Math.floor(hash2(x, y, 18) * 6) - 3);
      }
    }
  }
}

// ---- Trees in the ground ---------------------------------------------------------------------
// A tree draw is { k, sp, x, y, w, h, a } in canvas pixels, with alpha a.

const treeKind = (x, y) => Math.floor(hash2(x, y, 77) * 6);
// Palms are decoration on empty sand. They never count as forest for a mill.
const palmAt = (x, y) => hash2(x, y, 103) < 0.16;
const hits = (d, r) => d.x < r[2] && d.x + d.w > r[0] && d.y < r[3] && d.y + d.h > r[1];

/** Forests beyond the frame never change. They are part of the ground, faded. */
function planOuterTrees(s, L) {
  L.outer = [];
  for (let v = 0; v < 2 * N; v++) {
    for (let x = 0; x < N; x++) {
      const y = v - x;
      if (y < 0 || y >= N) continue;
      if (inFrame(x, y) || s.terrain[idx(x, y)] !== T.FOREST) continue;
      const fd = L.frameDist[idx(x, y)];
      if (fd > 26) continue;
      const sp = forestTreeSprite(treeKind(x, y));
      const wx = (x - y) * HW + (hash2(x, y, 3) - 0.5) * HH, wy = (x + y) * HH;
      const d = { sp, x: Math.round(wx - GX0 - sp.ox), y: Math.round(wy - GY0 - sp.oy), w: sp.w, h: sp.h, a: 0 };
      // fade the trees that reach the canvas edge
      const e = Math.min(d.x, d.y, GW - d.x - d.w, GH - d.y - d.h);
      if (e <= 0) continue;
      d.a = Math.max(0.12, 0.42 - fd * 0.012) * Math.min(1, e / RAMP);
      L.outer.push(d);
    }
  }
}

/** Redraw the ground details and the two layers of still trees inside the clip. */
function paintDetails(s, L, clip) {
  const g = L.ctx;
  g.save();
  if (clip) {
    g.beginPath();
    g.rect(clip[0], clip[1], clip[2] - clip[0], clip[3] - clip[1]);
    g.clip();
  }
  dressGround(g, s, L, clip);
  for (const d of L.outer) {
    if (clip && !hits(d, clip)) continue;
    g.globalAlpha = d.a;
    g.drawImage(d.sp.canvas, d.x, d.y);
  }
  g.globalAlpha = 1;
  for (const d of L.still.values()) {
    if (clip && !hits(d, clip)) continue;
    g.drawImage(d.sp.canvas, d.x, d.y);
  }
  g.restore();
}

/**
 * Sort the forest trees of the frame. A tree is still if no building, mover or water glint that
 * draws before it can overlap it, and no moving tree behind it overlaps it. Still trees go into
 * the ground (L.still). Returns the moving trees in draw order, as
 * { depth, sp, wx, wy } in world pixels, and the world rects of trees that joined or
 * left the ground since the last call.
 */
export function planTrees(s, L) {
  const all = [];
  const byTile = new Map();
  for (let v = FRAME.vMin; v <= FRAME.vMax; v++) {
    for (let y = 0; y < N; y++) {
      const x = v - y;
      if (x < 0 || x >= N || !inFrame(x, y)) continue;
      const k = idx(x, y);
      if (s.bld[k] || s.road[k]) continue;
      const palm = s.terrain[k] === T.SAND && palmAt(x, y);
      if (s.terrain[k] !== T.FOREST && !palm) continue;
      const sp = palm ? palmSprite(treeKind(x, y) % 3) : forestTreeSprite(treeKind(x, y));
      const wx = Math.round((x - y) * HW + (hash2(x, y, 3) - 0.5) * HH - sp.ox), wy = (x + y + 1) * HH - sp.oy;
      const t = { k, x, y, sp, wx, wy, depth: x + y + 1, still: true };
      all.push(t);
      byTile.set(k, t);
    }
  }
  const box = (t) => [t.wx, t.wy, t.wx + t.sp.w, t.wy + t.sp.h];
  const over = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
  // buildings that draw before a tree and overlap it
  for (const b of s.buildings) {
    const sp = buildingSprite(b.type, variantOf(b), b.locked);
    const bx = (b.x - b.y) * HW - sp.ox, by = (b.x + b.y) * HH - sp.oy;
    const bb = [bx - 1, by - 1, bx + sp.w + 1, by + sp.h + 1];
    const depth = buildingDepth(b);
    for (const t of all) if (t.still && depth < t.depth && over(bb, box(t))) t.still = false;
  }
  // movers, water glints and moving trees near each tree, in draw order
  const K = 6;
  for (const t of all) {
    if (!t.still) continue;
    const tb = box(t);
    scan: for (let ty = t.y - K; ty <= t.y + K; ty++) {
      for (let tx = t.x - K; tx <= t.x + K; tx++) {
        if (!inGrid(tx, ty) || (tx === t.x && ty === t.y)) continue;
        const k = idx(tx, ty);
        const v = tx + ty, cx = (tx - ty) * HW;
        const water = WATERS.has(s.terrain[k]);
        // a glint can land anywhere near a water tile centre
        if (water && over([cx - 12, (v + 1) * HH - 6, cx + 16, (v + 1) * HH + 8], tb)) { t.still = false; break scan; }
        // people, cars, boats and trains keep near roads, buildings and water, and may sort
        // before a tree one row ahead of them
        if ((water || s.road[k] || s.bld[k]) && v <= t.y + t.x + 1 && over([cx - HW - 32, v * HH - 48, cx + HW + 32, (v + 2) * HH + 16], tb)) { t.still = false; break scan; }
        const o = byTile.get(k);
        if (o && !o.still && (o.depth < t.depth || (o.depth === t.depth && o.y < t.y)) && over(box(o), tb)) { t.still = false; break scan; }
      }
    }
  }
  // update the ground set; return what changed
  const changed = [];
  const still = new Map();
  for (const t of all) {
    if (!t.still) continue;
    const d = { k: t.k, sp: t.sp, x: t.wx - GX0, y: t.wy - GY0, w: t.sp.w, h: t.sp.h, a: 1 };
    still.set(t.k, d);
    if (!L.still.has(t.k)) changed.push(t);
  }
  for (const [k, d] of L.still) if (!still.has(k)) changed.push({ wx: d.x + GX0, wy: d.y + GY0, sp: d.sp });
  L.still = still;
  return {
    moving: all.filter((t) => !t.still).map((t) => ({ depth: t.depth, sp: t.sp, wx: t.wx, wy: t.wy })),
    changed: changed.map((t) => [t.wx, t.wy, t.wx + t.sp.w, t.wy + t.sp.h]),
  };
}

/** World-pixel rectangle that covers a tile and its neighbours (for partial re-bakes). */
export function tileRect(x, y, pad = 1) {
  const x0 = (x - pad - (y + pad)) * HW - HW, x1 = (x + pad - (y - pad)) * HW + HW * 2;
  const y0 = (x - pad + y - pad) * HH - HH, y1 = (x + pad + y + pad) * HH + HH * 4;
  return [x0, y0, x1, y1];
}
