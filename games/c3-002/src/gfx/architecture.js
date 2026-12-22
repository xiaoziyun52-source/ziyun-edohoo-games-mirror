// Surface details are sampled once, during sprite generation. Distances on
// a facade are in design pixels, with 8 pixels to a tile along each wall.
import { HH } from './iso.js';
import { hex, mix, mul, P } from './palette.js';
import { hash2 } from '../sim/rng.js';

const timber = hex('#703f3d'), frame = hex('#3d3446'), brass = hex('#ffbf53');
const cream = hex('#fff1c5'), sky = hex('#97e1e6'), glass = hex('#39768e');
const honey = hex('#ffb347'), lamp = hex('#ffdc84');

function pane(u, v, win, on) {
  // Keep the sill and transom dark even when there is a light inside.
  if (v < 0.14 || v > 0.91 || u < 0.09 || u > 0.91) return { c: frame };
  const glint = v > 0.62 && u < 0.55;
  return { c: glint ? sky : v < 0.35 ? win : glass, e: on ? glint ? lamp : honey : null };
}

// These motifs fit on a sign only 8–12 world pixels across.
function signPaint(sign, u, v) {
  const x = Math.abs(u - 0.5), y = Math.abs(v - 0.5);
  if (y > 0.42 || x > 0.47) return { c: frame };
  let mark = false;
  switch (sign.symbol) {
    case 'care': mark = (x < 0.1 && y < 0.31) || (x < 0.34 && y < 0.1); break;
    case 'bread': mark = (x / 0.38) ** 2 + (y / 0.23) ** 2 < 1 && (v < 0.5 || Math.abs(x - 0.14) > 0.04); break;
    case 'cup': mark = (x < 0.26 && v > 0.28 && v < 0.59) || (x < 0.33 && y > 0.23 && y < 0.3 && v < 0.5); break;
    default: mark = x + y < 0.29 && x + y > 0.12;
  }
  return mark ? { c: cream, e: lamp } : { c: sign.c, e: sign.glow ? mul(sign.c, 0.32) : null };
}

// Two faces on a square clock tower. Read the height from the tower base.
export function clock(face, gx, gy, z, p) {
  if (face === 'T') return { c: cream };
  const x = ((face === 'L' ? gx - p.x0 : p.y1 - gy) / (p.x1 - p.x0) - 0.5) * 2;
  const y = (z - p.zmax * 4 / HH + 5) / 3.5;
  const r = x * x + y * y;
  if (r < 0.51) {
    if ((Math.abs(x) < 0.12 && y > -0.12) || (Math.abs(y) < 0.16 && x > 0)) return { c: frame };
    return { c: cream, e: honey };
  }
  return { c: r < 0.85 ? frame : Math.abs(x) > 0.8 ? timber : brass };
}

export function walls({
  c, top = c, floors = 1, z0w = 3, floorH = 8, winH = 3, winW = 2, sp = 4,
  door = 'L', doorAt = 0.5, seed = 0, lit = 0.6, trim = mul(c, 0.78), win = P.window,
  sign = null, band = 1, shop = false, doorH = 5.5, doorW = 1.3,
}) {
  const shadow = mix(c, frame, 0.35), post = mix(trim, timber, 0.28);
  return (face, gx, gy, z, p) => {
    if (face === 'T') return { c: top };
    if (face !== 'L' && face !== 'R') return { c };
    const len = (face === 'L' ? p.x1 - p.x0 : p.y1 - p.y0) * 8;
    const x = (face === 'L' ? gx - p.x0 : gy - p.y0) * 8;
    const h = z - p.z0 * 4 / HH;
    const edge = Math.min(x, len - x);
    if (h < band) return { c: h < 0.5 ? frame : trim };
    if (edge < 0.42) return { c: post };
    if (sign && face === sign.face && h >= sign.z0 && h < sign.z1 && edge > 0.8) {
      return signPaint(sign, (x - 0.8) / (len - 1.6), (h - sign.z0) / (sign.z1 - sign.z0));
    }
    const dx = x - doorAt * len;
    if (face === door && Math.abs(dx) < doorW && h < doorH) {
      if (h > doorH - 0.55 || Math.abs(dx) > doorW - 0.4) return { c: frame };
      if (h > doorH - 2.3) return { c: sky, e: honey };
      if (dx > 0.15 && h > 2 && h < 2.7) return { c: brass };
      return { c: timber };
    }
    if (face === shop && h < 6.4 && edge > 0.55 && Math.abs(dx) >= doorW) {
      if (h < 1.9) return { c: trim };
      const u = (x - 0.5) / 2.25;
      return pane(u % 1, (h - 1.9) / 4.5, win, true);
    }
    // Distribute whole bays across each facade. A door only replaces the
    // window directly above its own threshold on the ground floor.
    const floor = Math.floor((h - z0w + 0.6) / floorH);
    if (floor >= 0 && floor < floors) {
      const y = h - z0w - floor * floorH;
      const count = Math.max(1, Math.round(len / sp)), pitch = len / count;
      const slot = Math.floor(x / pitch);
      const centre = (slot + 0.5) * pitch, width = Math.min(pitch - 0.85, winW + 0.25);
      const inset = Math.abs(x - centre);
      const entry = face === door && floor === 0 && z0w < doorH && Math.abs(centre - doorAt * len) < doorW + 0.55;
      if (!entry && inset < width / 2 + 0.2) {
        if (y < 0) return { c: trim };
        if (y < winH && inset < width / 2) {
          const on = hash2(slot * 7 + floor, face === 'L' ? 1 : 2, seed) < lit;
          return pane(0.5 + (x - centre) / width, y / winH, win, on);
        }
        if (y < winH + 0.45) return { c: shadow };
      }
      if (floors > 1 && y > floorH - 1.05) return { c: shadow };
    }
    return { c: z > p.zmax * 4 / HH - 2.3 ? shadow : c };
  };
}

export function roofMat(c, salt, style = 'tile') {
  const ridge = mix(c, cream, 0.45), lip = mix(c, frame, 0.45);
  const sun = mix(c, cream, 0.23), dark = mul(c, 0.82);
  return (face, gx, gy, z, p) => {
    if (face === 'B') return { c: frame };
    const above = z - p.z0 * 4 / HH;
    if (face !== 'T') {
      if (above < 1.5) return { c: above < 0.55 ? frame : lip };
      // A pale bargeboard and a small vent on the triangular end wall.
      const edge = p.top(gx, gy) * 4 / HH - z;
      if (edge < 0.85) return { c: ridge };
      const mid = face === 'R' ? gy - (p.y0 + p.y1) / 2 : gx - (p.x0 + p.x1) / 2;
      if (Math.abs(mid) < 0.08 && above > 2.2) return { c: frame };
      return { c: above < 2.1 ? dark : cream };
    }
    if (p.zmax * 4 / HH - z < 0.5) return { c: ridge };
    if (style === 'metal') return { c: Math.floor((gx - gy) * 8) % 3 === 0 ? sun : c };
    if (style === 'thatch') return { c: hash2(Math.floor(gx * 16), Math.floor(z), salt) > 0.6 ? sun : c };
    const course = above / 1.7;
    const n = hash2(Math.floor((gx - gy) * 5 + course * 0.5), Math.floor(course), salt);
    return { c: course % 1 < 0.26 ? dark : n > 0.66 ? sun : c };
  };
}
