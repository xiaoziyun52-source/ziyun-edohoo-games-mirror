// A tiny isometric solid rasterizer. Buildings are lists of primitives (boxes, roofs, cylinders);
// each pixel casts a ray into the scene and shades the first surface it meets. The result is
// crisp pixel art with exact walls, eaves and roof slopes, drawn by code and cached per variant.
//
// Local coordinates: gx, gy in tiles from the footprint corner; z in pixels up.
// Screen: sx = (gx - gy) * HW, sy = (gx + gy) * HH - z.
import { HW, HH } from './iso.js';

const LIGHT = norm([-0.35, 0.55, 1.0]);
const PXT = 22; // pixels of height per tile of ground, for normals

function norm(v) {
  const l = Math.hypot(v[0], v[1], v[2]);
  return [v[0] / l, v[1] / l, v[2] / l];
}

// 4x4 Bayer matrix for ordered dither between tone steps
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

/** Box with an optional roof profile. top(gx, gy) returns z of the top surface. */
export function box(x0, y0, x1, y1, z0, top, mat, extra = {}) {
  const t = typeof top === 'number' ? () => top : top;
  const zmax = typeof top === 'number' ? top : extra.zmax;
  return { kind: 'box', x0, y0, x1, y1, z0, top: t, flat: typeof top === 'number', zmax, mat, ...extra };
}

export function cyl(cx, cy, r, z0, z1, mat, extra = {}) {
  return { kind: 'cyl', cx, cy, r, z0, z1, mat, ...extra };
}

/** Gable roof with the ridge along x. */
export function gableX(x0, y0, x1, y1, z0, rise, mat, over = 0.1) {
  const yc = (y0 + y1) / 2, hw = (y1 - y0) / 2 + over;
  return box(x0 - over, y0 - over, x1 + over, y1 + over, z0 - 1.5, (gx, gy) => z0 + rise * (1 - Math.abs(gy - yc) / hw), mat, { zmax: z0 + rise, roof: true });
}

/** Gable roof with the ridge along y. */
export function gableY(x0, y0, x1, y1, z0, rise, mat, over = 0.1) {
  const xc = (x0 + x1) / 2, hw = (x1 - x0) / 2 + over;
  return box(x0 - over, y0 - over, x1 + over, y1 + over, z0 - 1.5, (gx) => z0 + rise * (1 - Math.abs(gx - xc) / hw), mat, { zmax: z0 + rise, roof: true });
}

/** Hip roof: slopes on four sides. */
export function hip(x0, y0, x1, y1, z0, rise, mat, over = 0.1) {
  const xc = (x0 + x1) / 2, yc = (y0 + y1) / 2;
  const hx = (x1 - x0) / 2 + over, hy = (y1 - y0) / 2 + over;
  const k = Math.min(hx, hy);
  return box(x0 - over, y0 - over, x1 + over, y1 + over, z0 - 1.5, (gx, gy) => z0 + rise * Math.min(1, Math.min(hx - Math.abs(gx - xc), hy - Math.abs(gy - yc)) / k), mat, { zmax: z0 + rise, roof: true });
}

// ---- Ray casting ------------------------------------------------------------------------------

function hitBox(p, d, py) {
  // the ray for pixel column d (= gx - gy) and row py: t = gx + gy, z = HH t - py
  const tA = Math.max(2 * p.x0 - d, 2 * p.y0 + d);
  const tB = Math.min(2 * p.x1 - d, 2 * p.y1 + d);
  if (tA > tB) return null;
  const lo = Math.max(tA, (p.z0 + py) / HH);
  const hiZ = (p.zmax + py) / HH;
  const hi = Math.min(tB, hiZ);
  if (lo > hi + 1e-9) return null;
  const zAt = (t) => HH * t - py;
  const ptAt = (t) => [(t + d) / 2, (t - d) / 2];
  if (p.flat) {
    const tTop = (p.zmax + py) / HH;
    if (tTop >= tB) {
      // front wall
      const face = 2 * p.x1 - d < 2 * p.y1 + d ? 'R' : 'L';
      if (zAt(tB) < p.z0) return null;
      return { t: tB, face, pt: ptAt(tB), z: zAt(tB) };
    }
    if (tTop < lo) return null;
    return { t: tTop, face: 'T', pt: ptAt(tTop), z: p.zmax };
  }
  // sloped top: test the front wall, then march back to find the roof
  {
    const [gx, gy] = ptAt(hi);
    if (zAt(hi) <= p.top(gx, gy) && zAt(hi) >= p.z0 && hi === tB) {
      const face = 2 * p.x1 - d < 2 * p.y1 + d ? 'R' : 'L';
      return { t: hi, face, pt: [gx, gy], z: zAt(hi) };
    }
  }
  const step = 0.015;
  for (let t = hi; t >= lo; t -= step) {
    const [gx, gy] = ptAt(t);
    const z = zAt(t);
    if (z <= p.top(gx, gy)) {
      // refine
      let a = t, b = Math.min(hi, t + step);
      for (let k = 0; k < 6; k++) {
        const m = (a + b) / 2;
        const [mx, my] = ptAt(m);
        if (zAt(m) <= p.top(mx, my)) a = m;
        else b = m;
      }
      if (zAt(a) < p.z0) return { t: a, face: 'B', pt: ptAt(a), z: zAt(a) };
      return { t: a, face: 'T', pt: ptAt(a), z: zAt(a) };
    }
  }
  // the underside of an overhang
  if (lo === (p.z0 + py) / HH && lo >= tA) return { t: lo, face: 'B', pt: ptAt(lo), z: p.z0 };
  return null;
}

function hitCyl(p, d, py) {
  // (a + P)^2 + (a + Q)^2 <= r^2 with a = t / 2
  const P = d / 2 - p.cx, Q = -d / 2 - p.cy;
  const A = 2, B = 2 * (P + Q), C = P * P + Q * Q - p.r * p.r;
  const disc = B * B - 4 * A * C;
  if (disc < 0) return null;
  const sq = Math.sqrt(disc);
  const t1 = (-B - sq) / (2 * A) * 2, t2 = (-B + sq) / (2 * A) * 2;
  const lo = Math.max(t1, (p.z0 + py) / HH), hi = Math.min(t2, (p.z1 + py) / HH);
  if (lo > hi) return null;
  const tTop = (p.z1 + py) / HH;
  const ptAt = (t) => [(t + d) / 2, (t - d) / 2];
  if (tTop < t2) return { t: tTop, face: 'T', pt: ptAt(tTop), z: p.z1 };
  const pt = ptAt(t2);
  return { t: t2, face: 'C', pt, z: HH * t2 - py };
}

/** Ellipsoid: tree canopies, domes, bushes. r in tiles, rz in pixels. */
export function blob(cx, cy, cz, r, rz, mat, extra = {}) {
  return { kind: 'blob', cx, cy, cz, r, rz, z0: cz - rz, z1: cz + rz, mat, ...extra };
}

function hitBlob(p, d, py) {
  // gx = (t + d) / 2, gy = (t - d) / 2, z = HH t - py
  // ((gx-cx)/r)^2 + ((gy-cy)/r)^2 + ((z-cz)/rz)^2 = 1, quadratic in t
  const P = d / 2 - p.cx, Q = -d / 2 - p.cy, Z = -py - p.cz;
  const ir = 1 / (p.r * p.r), iz = 1 / (p.rz * p.rz);
  const A = 0.25 * ir * 2 + HH * HH * iz;
  const B = (P + Q) * ir + 2 * HH * Z * iz;
  const C = (P * P + Q * Q) * ir + Z * Z * iz - 1;
  const disc = B * B - 4 * A * C;
  if (disc < 0) return null;
  const t = (-B + Math.sqrt(disc)) / (2 * A);
  const pt = [(t + d) / 2, (t - d) / 2];
  return { t, face: 'E', pt, z: HH * t - py };
}

function normalOf(p, h) {
  if (h.face === 'E') {
    return norm([(h.pt[0] - p.cx) / (p.r * p.r), (h.pt[1] - p.cy) / (p.r * p.r), ((h.z - p.cz) / (p.rz * p.rz)) * PXT]);
  }
  const [gx, gy] = h.pt;
  if (h.face === 'L') return [0, 1, 0];
  if (h.face === 'R') return [1, 0, 0];
  if (h.face === 'B') return [0, 0, -1];
  if (h.face === 'C') return norm([gx - p.cx, gy - p.cy, 0]);
  if (p.kind === 'box' && !p.flat) {
    const e = 0.02;
    const dzx = (p.top(gx + e, gy) - p.top(gx - e, gy)) / (2 * e);
    const dzy = (p.top(gx, gy + e) - p.top(gx, gy - e)) / (2 * e);
    return norm([-dzx / PXT, -dzy / PXT, 1]);
  }
  return [0, 0, 1];
}

const ZS = HH / 4;

function scaleZ(p, k) {
  if (k === 1) return p;
  const q = { ...p };
  for (const key of ['z0', 'z1', 'zmax', 'cz', 'rz']) if (typeof q[key] === 'number') q[key] *= k;
  if (q.top) { const top = p.top; q.top = (gx, gy) => top(gx, gy) * k; }
  return q;
}

const clamp255 = (v) => (v < 0 ? 0 : v > 255 ? 255 : v | 0);

/**
 * Rasterize primitives into a sprite. Returns { canvas, glow, ox, oy, w, h }, where (ox, oy) is
 * the pixel in the sprite at local (0, 0, 0).
 */
export function rasterize(prims0, { outline = true, tones = 10, makeCanvas }) {
  // Recipes give heights in design pixels (a tile is 8 design pixels deep). Scale them to the
  // sprite resolution; materials still see design pixels.
  const prims = prims0.map((p) => scaleZ(p, ZS));
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  const bounds = [];
  for (const p of prims) {
    const round = p.kind === 'cyl' || p.kind === 'blob';
    const x0 = round ? p.cx - p.r : p.x0, x1 = round ? p.cx + p.r : p.x1;
    const y0 = round ? p.cy - p.r : p.y0, y1 = round ? p.cy + p.r : p.y1;
    const left = (x0 - y1) * HW, right = (x1 - y0) * HW;
    const top = (x0 + y0) * HH - (round ? p.z1 : p.zmax), bottom = (x1 + y1) * HH - p.z0;
    bounds.push({ p, left, right, top, bottom });
    minX = Math.min(minX, left); maxX = Math.max(maxX, right);
    minY = Math.min(minY, top); maxY = Math.max(maxY, bottom);
  }
  const pad = outline ? 1 : 0;
  const ox = -Math.floor(minX) + pad, oy = -Math.floor(minY) + pad;
  const w = Math.ceil(maxX) - Math.floor(minX) + pad * 2 + 1, h = Math.ceil(maxY) - Math.floor(minY) + pad * 2 + 1;
  const col = new Uint8ClampedArray(w * h * 4);
  const glow = new Uint8ClampedArray(w * h * 4);
  // A roof finial or planter spans only a few pixels. Keep recipe order for ties
  // but test rays only against solids that can touch this scanline and column.
  const row = [];
  let anyGlow = false;
  for (let y = 0; y < h; y++) {
    const py = y - oy + 0.5;
    row.length = 0;
    for (const b of bounds) if (py >= b.top && py <= b.bottom) row.push(b);
    for (let x = 0; x < w; x++) {
      const px = x - ox + 0.5, d = px / HW;
      let best = null, bp = null;
      for (const { p, left, right } of row) {
        if (px < left || px > right) continue;
        const hit = p.kind === 'cyl' ? hitCyl(p, d, py) : p.kind === 'blob' ? hitBlob(p, d, py) : hitBox(p, d, py);
        if (hit && (!best || hit.t > best.t + 1e-6)) { best = hit; bp = p; }
      }
      if (!best) continue;
      const n = normalOf(bp, best);
      const m = bp.mat(best.face, best.pt[0], best.pt[1], best.z / ZS, bp);
      if (!m) continue;
      let lam = Math.max(0, n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]);
      let b = 0.68 + 0.42 * lam;
      if (best.face === 'B') b = 0.5;
      if (m.flat) b = 1;
      if (m.k) b *= m.k;
      // quantize: plain faces round, curved and sloped faces dither between tones
      const q = b * tones;
      const fl = Math.floor(q);
      const curved = best.face === 'E' || best.face === 'C' || (best.face === 'T' && !bp.flat);
      const th = curved ? BAYER[(y & 3) * 4 + (x & 3)] : 0.5;
      b = (q - fl > th ? fl + 1 : fl) / tones;
      const i = (y * w + x) * 4;
      col[i] = clamp255(m.c[0] * b);
      col[i + 1] = clamp255(m.c[1] * b);
      col[i + 2] = clamp255(m.c[2] * b);
      col[i + 3] = 255;
      if (m.e) {
        glow[i] = m.e[0]; glow[i + 1] = m.e[1]; glow[i + 2] = m.e[2]; glow[i + 3] = 255;
        anyGlow = true;
      }
    }
  }
  if (outline) outlinePass(col, w, h);
  const canvas = makeCanvas(w, h);
  canvas.getContext('2d').putImageData(new ImageData(col, w, h), 0, 0);
  let gcan = null;
  if (anyGlow) {
    gcan = makeCanvas(w, h);
    gcan.getContext('2d').putImageData(new ImageData(glow, w, h), 0, 0);
  }
  return { canvas, glow: gcan, ox, oy, w, h, mask: col };
}

/** A dark rim on the silhouette, tinted by the pixel it borders. */
function outlinePass(col, w, h) {
  const src = col.slice();
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4;
    if (src[i + 3]) continue;
    let r = 0, g = 0, b = 0, n = 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
      const j = (ny * w + nx) * 4;
      if (!src[j + 3]) continue;
      r += src[j]; g += src[j + 1]; b += src[j + 2]; n++;
    }
    if (!n) continue;
    col[i] = (r / n) * 0.32 + 14;
    col[i + 1] = (g / n) * 0.28 + 10;
    col[i + 2] = (b / n) * 0.36 + 24;
    col[i + 3] = 255;
  }
}
