// Every building, tree, person and vehicle, drawn by code. Buildings are solids rasterized once
// per variant (raster.js); small movers are hand-placed pixels. All results are cached.
import { blob, box, cyl, gableX, gableY, hip, rasterize } from './raster.js';
import { hex, mix, mul, P } from './palette.js';
import { clock, roofMat, walls } from './architecture.js';
import { HH } from './iso.js';
import { hash2 } from '../sim/rng.js';

export const makeCanvas = (w, h) => {
  if (typeof OffscreenCanvas !== 'undefined') return new OffscreenCanvas(w, h);
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
};

const cache = new Map();

// People: every look and age gets one strip of 8 cells (4 walk frames, front and back) on an
// atlas page. A town of thousands draws each strip once. Slots are indexed by a number, so the
// hot path builds no strings.
const PW = 7, PH = 15, STRIP = PW * 8, PAGE = 1024;
const PER_ROW = Math.floor(PAGE / STRIP), PER_PAGE = PER_ROW * Math.floor(PAGE / PH);
const AGES = { adult: 0, child: 1, elder: 2 };
const slotOf = new Int32Array(12 * 6 * 4 * 5 * 2 * 3).fill(-1);
const pages = [];
let usedSlots = 0;

// ---- Materials -------------------------------------------------------------------------------

const solid = (c, extra = {}) => () => ({ c, ...extra });

function noisy(c, amt, salt) {
  return (face, gx, gy, z) => {
    const n = hash2(Math.floor(gx * 8), Math.floor(gy * 8) + Math.floor(z), salt);
    return { c: mul(c, 1 + (n - 0.5) * amt) };
  };
}

function stripes(a, b, w = 2) {
  return (face, gx, gy) => ({ c: Math.floor((gx - gy) * 8 / w) % 2 ? a : b });
}

// Compact clusters of leaves. Use bands of warm sunlight and cool shade
// across each crown so the foliage reads at the overview zoom as well.
function leafMat(c, salt) {
  const shade = mix(c, hex('#143955'), 0.56), light = mix(c, hex('#ddf558'), 0.42);
  const glint = mix(c, hex('#fff88e'), 0.61);
  return (face, x, y, z, p) => {
    const n = hash2(Math.floor((x - y) * 8), Math.floor(z - (x + y) * 4), salt);
    const h = (z * (HH / 4) - p.cz) / p.rz - 0.55 * (x - p.cx) / p.r + (n - 0.5) * 0.65;
    return { c: h > 1.12 ? glint : h > 0.71 ? light : h < -0.14 ? shade : c };
  };
}

// ---- Recipes ---------------------------------------------------------------------------------

const pickOf = (arr, seed, salt) => arr[Math.floor(hash2(seed, salt, 91) * arr.length)];

function tree(cx, cy, scale, seed, z = 0) {
  const leaf = pickOf(P.leaf, seed, 3);
  const h = (9 + hash2(seed, 4, 1) * 4) * scale;
  const r = (0.31 + hash2(seed, 5, 1) * 0.09) * scale;
  const crown = (x, y, dz, w, height, k) => blob(cx + x * r, cy + y * r, z + dz * h, w * r, h * height, leafMat(leaf, seed + k));
  return [
    cyl(cx, cy, 0.065 * scale, z, z + h * 0.6, solid(P.trunk)),
    crown(0, 0, 0.68, 0.91, 0.34, 0),
    crown(-0.48, 0.42, 0.57, 0.68, 0.24, 1),
    crown(0.52, -0.34, 0.62, 0.63, 0.29, 2),
    crown(0.48, 0.51, 0.61, 0.62, 0.24, 3),
    crown(-0.12, 0.08, 0.91, 0.72, 0.25, 4),
  ];
}

function pine(cx, cy, scale, seed) {
  const leaf = mul(P.leaf[0], 0.96 + hash2(seed, 2, 2) * 0.24);
  const h = (14 + hash2(seed, 4, 2) * 5) * scale;
  const out = [cyl(cx, cy, 0.06 * scale, 0, h * 0.45, solid(P.trunk))];
  for (let i = 0; i < 3; i++) {
    const r = (0.3 - i * 0.055) * scale, z = (0.34 + 0.19 * i) * h;
    // Layered branches with uneven patches of light along the skirt.
    out.push(hip(cx - r, cy - r, cx + r, cy + r, z, 0.39 * h, (f, x, y, height) => {
      const t = (height - z) / h + hash2(Math.floor(x * 14), Math.floor(y * 14), seed) * 0.1;
      return { c: t < 0.04 ? hex('#21535a') : t < 0.155 ? leaf : mix(leaf, hex('#bcdc58'), 0.41) };
    }, 0));
  }
  return out;
}

function ground(w, h, c, salt = 1) {
  return box(0.02, 0.02, w - 0.02, h - 0.02, 0, 1, noisy(c, 0.12, salt));
}

const brass = hex('#ffb641');
// Accessories shared by the port, the high street and the factories.
function beacon(x, y, z) {
  return [
    cyl(x, y, 0.07, z, z + 2, solid(hex('#536078'))),
    blob(x, y, z + 2.2, 0.065, 0.9, solid(hex('#fe5543'), { e: hex('#ff4832') })),
  ];
}

function planter(x, y, z, width) {
  return [
    box(x, y, x + width, y + 0.13, z, z + 1.2, solid(hex('#dc7955'))),
    box(x, y, x + width, y + 0.13, z + 1.2, z + 2.3, (f, u) => ({ c: Math.floor(u * 15) % 4 ? P.leaf[2] : brass })),
  ];
}

const RECIPES = {
  house(seed, v) {
    // A street of related houses: clay and glazed tiles, plaster and painted timber.
    const roof = P.roofs[v], wall = P.walls[v], trim = mix(roof, hex('#583044'), 0.38);
    const tall = v === 1 || v === 4 || v === 6;
    const h = tall ? 14 : 8.5;
    const shape = [gableX, gableY, hip, gableY, gableX, hip, gableY, gableX][v];
    const out = [
      ground(1, 1, P.grass[2], seed),
      box(0.1, 0.1, 0.86, 0.79, 1, h, walls({ c: wall, floors: tall ? 2 : 1, seed, trim, z0w: 2.1, floorH: 5.6, winH: 3, sp: 3, doorAt: 0.27, doorW: 1, doorH: 5 })),
      shape(0.1, 0.1, 0.86, 0.79, h, v === 5 ? 6.5 : 5, roofMat(roof, seed)),
      // Front steps, porch lintel and a low planter facing the street.
      box(0.14, 0.79, 0.47, 0.97, 1, 1.6, solid(hex('#ffe1ab'))),
      box(0.1, 0.78, 0.52, 0.96, 5.9, 6.8, solid(roof)),
      ...planter(0.55, 0.8, 1, 0.31),
    ];
    if (v === 2 || v === 5) out.push(hip(0.31, 0.3, 0.65, 0.59, h + 4.5, 3.2, roofMat(roof, seed), 0.04));
    if (tall) out.push(box(0.86, 0.08, 0.97, 0.81, 7, 7.9, solid(roof)));
    if (v === 0 || v === 4 || v === 7) {
      out.push(box(0.23, 0.2, 0.37, 0.34, h, h + 6, solid(trim)));
      out.push(box(0.2, 0.17, 0.4, 0.37, h + 5.9, h + 6.8, solid(wall)));
    }
    return out;
  },
  flats(seed, v) {
    const wall = P.walls[v], trim = P.roofs[v];
    const H = 25;
    return [
      ground(1, 1, mix(P.curb, P.grass[1], 0.4), seed),
      box(0.1, 0.08, 0.9, 0.88, 1, H, walls({ c: wall, top: mul(wall, 0.9), floors: 4, seed, z0w: 2, floorH: 5.8, winH: 2.6, sp: 3, door: 'L', doorAt: 0.5, trim: mul(trim, 0.9), lit: 0.55 })),
      ...[7, 13, 19].map((z) => box(0.16, 0.86, 0.84, 0.98, z, z + 1, solid(trim))),
      box(0.05, 0.03, 0.95, 0.93, H, H + 1, solid(trim)),
      box(0.12, 0.1, 0.88, 0.86, H + 1, H + 1.5, solid(wall)),
      box(0.15, 0.12, 0.57, 0.56, H + 1, H + 5, solid(wall)),
      hip(0.15, 0.12, 0.57, 0.56, H + 5, 3, roofMat(trim, seed), 0.07),
      box(0.68, 0.2, 0.8, 0.63, H + 1.5, H + 3, solid(P.leaf[2])),
    ];
  },
  tower(seed, v) {
    const wall = pickOf([hex('#dfe4ea'), hex('#e8dccb'), hex('#cfdce6'), hex('#ead6cc')], seed, 1);
    const trim = [hex('#337190'), hex('#785379'), hex('#238477'), hex('#b6573e')][v];
    const H = 54;
    return [
      ground(1, 1, mix(P.curb, P.grass[1], 0.3), seed),
      box(0.08, 0.08, 0.92, 0.88, 1, H, walls({ c: wall, top: mul(wall, 0.9), floors: 9, z0w: 5, floorH: 5.4, winH: 2.6, sp: 3.4, door: 'L', doorAt: 0.5, trim, seed, lit: 0.5 })),
      // Shade the entry and wrap every third floor with a projecting balcony.
      box(0.28, 0.84, 0.72, 0.99, 6, 7, solid(trim)),
      ...[16, 32, 48].map((z) => box(0.045, 0.045, 0.955, 0.915, z, z + 1.1, solid(trim))),
      // corner piers break up the long face
      box(0.06, 0.06, 0.14, 0.14, 1, H + 1, solid(mul(trim, 1.1))),
      box(0.86, 0.06, 0.94, 0.14, 1, H + 1, solid(mul(trim, 1.1))),
      box(0.06, 0.82, 0.14, 0.9, 1, H + 1, solid(mul(trim, 1.1))),
      box(0.06, 0.06, 0.94, 0.9, H, H + 2, solid(trim)),
      box(0.15, 0.15, 0.85, 0.81, H + 2, H + 2.7, solid(wall)),
      box(0.22, 0.22, 0.69, 0.68, H + 2, H + 6, solid(wall)),
      hip(0.22, 0.22, 0.69, 0.68, H + 6, v % 2 ? 5 : 3, roofMat(trim, seed), 0.07),
      cyl(0.44, 0.44, 0.04, H + 8, H + 13, solid(hex('#ffba51'))),
      cyl(0.44, 0.44, 0.07, H + 13, H + 14.5, solid(hex('#e04848'), { e: hex('#ff6a6a') })),
    ];
  },
  farm(seed) {
    const out = [box(0.02, 0.02, 1.98, 1.98, 0, 1, noisy(hex('#8a6a3e'), 0.1, seed))];
    // crop rows
    out.push(box(0.1, 0.9, 1.9, 1.9, 1, 3, (face, gx, gy) => {
      const row = Math.floor(gx * 8) % 3;
      if (row === 0 || face !== 'T') return { c: row === 0 ? hex('#8e5135') : hex('#b4813c') };
      const n = hash2(Math.floor(gx * 6), Math.floor(gy * 10), seed);
      return { c: n > 0.8 ? hex('#ffdf53') : row === 1 ? P.goods.crops : P.leaf[2] };
    }));
    out.push(box(1.0, 0.1, 1.9, 0.82, 1, 3, (face, gx, gy) => ({ c: Math.floor(gy * 8) % 3 === 0 ? hex('#6a4a2e') : hex('#7fb84a') })));
    out.push(box(0.12, 0.12, 0.84, 0.74, 1, 12, walls({ c: hex('#d65035'), floors: 1, z0w: 7.3, winH: 2, door: 'L', doorW: 1.7, doorH: 6.8, trim: hex('#fff0bd') })));
    out.push(gableY(0.12, 0.12, 0.84, 0.74, 12, 7, roofMat(hex('#5a5560'), seed, 'metal')));
    out.push(cyl(0.95, 0.35, 0.16, 1, 20, (f, gx, gy, z) => ({ c: Math.floor(z / 4) % 2 ? hex('#d8d4cc') : hex('#bfb9ae') })));
    out.push(blob(0.95, 0.35, 20, 0.16, 3, solid(hex('#e05a37'))));
    out.push(box(0.1, 1.88, 1.89, 1.94, 2.4, 3.4, solid(hex('#f7d392'))));
    for (const x of [0.11, 0.71, 1.31, 1.88]) out.push(cyl(x, 1.92, 0.05, 1, 4, solid(hex('#fff2cd'))));
    return out;
  },
  mill(seed) {
    return [
      ground(1, 1, hex('#8a7a58'), seed),
      box(0.1, 0.1, 0.7, 0.7, 1, 11, walls({ c: hex('#a87a52'), floors: 0, door: 'L', doorAt: 0.5, trim: hex('#6a4a30') })),
      gableX(0.1, 0.1, 0.7, 0.7, 11, 5, roofMat(hex('#6a6470'), seed, 'metal')),
      // log pile
      ...[0, 1, 2].map((k) => box(0.72, 0.15 + k * 0.22, 0.95, 0.33 + k * 0.22, 1, 4 + (k % 2) * 2, (f, gx, gy) => ({ c: f === 'R' ? hex('#d8b07a') : hex('#8a5a33') }))),
      box(0.15, 0.75, 0.55, 0.95, 1, 3, solid(hex('#9a6a3e'))),
      cyl(0.6, 0.25, 0.05, 11, 18, solid(hex('#77727e'))),
    ];
  },
  workshop(seed) {
    const H = 12;
    return [
      ground(1, 1, mix(P.curb, P.road, 0.3), seed),
      box(0.08, 0.1, 0.92, 0.9, 1, H, walls({ c: hex('#c7b89a'), floors: 1, z0w: 4, winH: 3, sp: 3, door: 'L', doorAt: 0.3, trim: hex('#7a6a58'), seed })),
      box(0.06, 0.08, 0.94, 0.92, H - 1, (gx) => H + 4 * ((gx * 3) % 1), roofMat(hex('#6d7f8f'), seed, 'metal'), { zmax: H + 4 }),
      cyl(0.78, 0.25, 0.08, H, H + 14, (f, gx, gy, z) => ({ c: z > H + 11 ? hex('#c0453a') : hex('#8a8590') })),
    ];
  },
  office(seed) {
    const glass = hex('#7fa8c8'), frame = hex('#e4e8ec');
    const H = 40;
    return [
      ground(2, 2, hex('#cfc6b4'), seed),
      // a low lobby wing and the main block
      box(0.2, 1.3, 1.5, 1.85, 1, 9, walls({ c: frame, floors: 0, door: 'L', doorAt: 0.5, shop: 'L', seed, trim: hex('#5a6a7a') })),
      box(0.25, 0.2, 1.45, 1.3, 1, H, walls({ c: glass, top: mul(frame, 0.9), floors: 6, z0w: 4, floorH: 6, winH: 4.4, winW: 2.4, sp: 3, door: 'R', doorAt: 0.5, seed, trim: frame, win: hex('#5a7f9e'), lit: 0.75, band: 2 })),
      box(0.22, 0.17, 1.48, 1.33, H, H + 2, solid(frame)),
      box(0.3, 0.25, 1.4, 1.23, H + 2, H + 2.6, solid(glass)),
      box(0.45, 0.34, 1.13, 0.92, H + 2.6, H + 6, solid(frame)),
      box(0.48, 0.37, 1.1, 0.89, H + 6, H + 6.5, (f, x) => ({ c: Math.floor(x * 10) % 2 ? glass : hex('#305675') })),
      ...planter(0.39, 1.02, H + 2.6, 0.92),
      box(0.17, 1.28, 1.53, 1.88, 9, 10, solid(hex('#238990'))),
      ...planter(1.53, 1.47, 1, 0.38),
      box(1.6, 0.4, 1.85, 1.2, 1, 2, solid(P.grass[2])),
      ...tree(1.72, 0.8, 0.8, seed),
    ];
  },
  greenhouse(seed) {
    const glass = (f, gx, gy, z) => {
      const bar = Math.abs(((gx + gy) * 5) % 1 - 0.5) > 0.44 || z % 4 < 0.5;
      return { c: bar ? hex('#e8ecea') : f === 'T' ? hex('#c4e2d4') : hex('#9cc8b4'), e: bar ? null : hex('#d8f0e4') };
    };
    const out = [ground(2, 2, hex('#8a6a3e'), seed)];
    // two long glass halls with arched roofs, and a potting shed
    for (const [y0, y1] of [[0.12, 0.88], [1.0, 1.76]]) {
      out.push(box(0.12, y0, 1.6, y1, 1, 7, glass));
      out.push(box(0.12, y0, 1.6, y1, 7, (gx, gy) => 7 + 4 * Math.sin(Math.PI * (gy - y0) / (y1 - y0)), glass, { zmax: 11 }));
      out.push(box(0.2, y0 + 0.1, 1.52, y1 - 0.1, 1, 2.5, (f, gx) => ({ c: Math.floor(gx * 10) % 2 ? hex('#5aa04a') : hex('#7fc05a') })));
    }
    out.push(box(1.66, 0.3, 1.94, 0.9, 1, 8, walls({ c: hex('#b0453a'), floors: 0, door: 'L', doorAt: 0.5, trim: hex('#7a2f28') })));
    out.push(gableY(1.66, 0.3, 1.94, 0.9, 8, 3, roofMat(hex('#5a5560'), seed, 'metal')));
    out.push(cyl(1.8, 1.4, 0.12, 1, 10, solid(hex('#9ab0c0'))));
    return out;
  },
  factory(seed) {
    const H = 16;
    const out = [
      ground(2, 2, mix(P.curb, P.road, 0.35), seed),
      box(0.12, 0.2, 1.5, 1.86, 1, H, walls({ c: hex('#b8a48a'), floors: 1, z0w: 6, winH: 4, sp: 3, door: 'L', doorAt: 0.25, trim: hex('#6a5a4a'), seed })),
    ];
    // saw-tooth roof: three teeth facing the same way
    for (let k = 0; k < 3; k++) {
      const y0 = 0.2 + k * 0.553, y1 = y0 + 0.553;
      out.push(box(0.1, y0, 1.52, y1, H - 1, (gx, gy) => H + 6 * ((gy - y0) / 0.553), (f, gx, gy, z) => ({ c: f === 'R' && z > H ? hex('#9fc0d8') : hex('#6d7f8f') }), { zmax: H + 6 }));
    }
    // The sunlit ridge of each saw-tooth and a striped loading bay.
    for (let k = 1; k <= 3; k++) {
      const y = 0.2 + k * 0.553;
      out.push(box(0.1, y - 0.06, 1.52, y, H + 5.5, H + 6.5, solid(hex('#aad6df'))));
    }
    out.push(box(0.18, 1.85, 0.76, 1.97, 6.3, 7.5, stripes(brass, P.ink, 1)));
    // chimneys and a wood yard
    out.push(cyl(1.72, 0.4, 0.12, 1, 40, (f, gx, gy, z) => ({ c: z > 34 ? hex('#c0453a') : hex('#9a8f88') })));
    out.push(cyl(1.72, 0.85, 0.1, 1, 32, (f, gx, gy, z) => ({ c: z > 27 ? hex('#c0453a') : hex('#9a8f88') })));
    for (let k = 0; k < 3; k++) out.push(box(1.6, 1.2 + k * 0.22, 1.9, 1.38 + k * 0.22, 1, 3 + (k % 2) * 2, (f) => ({ c: f === 'R' ? hex('#d8b07a') : hex('#8a5a33') })));
    out.push(...beacon(1.72, 0.4, 40));
    out.push(box(0.4, 0.04, 0.8, 0.2, 1, 7, solid(hex('#8a8f9a'))));
    return out;
  },
  market(seed) {
    // Two open stalls under a striped canvas roof, crates of produce out front.
    const post = solid(hex('#814131')), coral = hex('#ed4f38'), linen = hex('#fff3bc');
    const out = [ground(1, 1, hex('#f2c581'), seed)];
    for (const x of [0.13, 0.86]) for (const y of [0.18, 0.67]) out.push(cyl(x, y, 0.045, 1, 10, post));
    out.push(gableX(0.1, 0.13, 0.9, 0.72, 9.5, 4, (f, x) => ({ c: Math.floor(x * 7) % 2 ? coral : linen }), 0.08));
    out.push(box(0.08, 0.15, 0.94, 0.91, 1, 3.8, post));
    for (let i = 0; i < 4; i++) {
      const x = 0.11 + i * 0.21;
      out.push(box(x, 0.32, x + 0.18, 0.89, 3.8, 5.25, solid([P.goods.crops, coral, brass, P.goods.fish][i])));
    }
    return out;
  },
  bakery(seed) {
    const wall = hex('#f2dcb4');
    return [
      ground(1, 1, hex('#d8c8a0'), seed),
      box(0.12, 0.12, 0.88, 0.78, 1, 13, walls({ c: wall, floors: 1, z0w: 9, floorH: 7, door: 'L', doorAt: 0.3, shop: 'L', seed, trim: hex('#9a6a3e'), sign: { face: 'R', z0: 3, z1: 10, c: hex('#c94c2e'), symbol: 'bread' } })),
      gableX(0.12, 0.12, 0.88, 0.78, 13, 6, roofMat(hex('#b8513b'), seed)),
      box(0.12, 0.78, 0.88, 0.98, 6.5, (gx, gy) => 9 - (gy - 0.78) * 12, stripes(hex('#e3a33b'), hex('#fff4e0')), { zmax: 9 }),
      cyl(0.7, 0.3, 0.07, 13, 22, solid(hex('#9a8a8a'))),
      cyl(0.7, 0.3, 0.105, 20.5, 22, solid(hex('#99413e'))),
      box(0.86, 0.3, 0.98, 0.8, 1, 3, solid(hex('#9c582f'))),
      box(0.87, 0.31, 0.97, 0.79, 3, 3.8, solid(brass)),
    ];
  },
  cafe(seed) {
    const wall = hex('#e8f0e0');
    const out = [
      ground(1, 1, hex('#d9cfb8'), seed),
      box(0.1, 0.1, 0.7, 0.72, 1, 13, walls({ c: wall, floors: 1, z0w: 9, door: 'L', doorAt: 0.4, shop: 'L', seed, trim: hex('#3f7a55'), sign: { face: 'R', z0: 4, z1: 11, c: hex('#226152'), symbol: 'cup' } })),
      hip(0.1, 0.1, 0.7, 0.72, 13, 6, roofMat(hex('#3f7a55'), seed)),
      box(0.1, 0.72, 0.7, 0.9, 6.5, (gx, gy) => 9 - (gy - 0.72) * 12, stripes(hex('#3fa66b'), hex('#f4f4ea')), { zmax: 9 }),
    ];
    // terrace tables with umbrellas
    for (const [x, y, k] of [[0.84, 0.3, 0], [0.84, 0.72, 1]]) {
      out.push(cyl(x, y, 0.07, 1, 3.5, solid(hex('#f0e8d8'))));
      out.push(cyl(x, y, 0.015, 3.5, 8, solid(hex('#7a6a5a'))));
      out.push(hip(x - 0.13, y - 0.13, x + 0.13, y + 0.13, 8, 2.5, solid(P.awnings[k % P.awnings.length]), 0));
    }
    return out;
  },
  store(seed) {
    const wall = pickOf([hex('#d4e4ee'), hex('#f0e6c8'), hex('#f2d0c8')], seed, 1);
    return [
      ground(1, 1, hex('#cfc6b4'), seed),
      box(0.08, 0.1, 0.92, 0.84, 1, 20, walls({ c: wall, floors: 2, z0w: 10, floorH: 6, door: 'L', doorAt: 0.5, shop: 'L', seed, trim: hex('#4f6a8c'), sign: { face: 'R', z0: 12, z1: 17, c: hex('#3e8ed0'), glow: true } })),
      box(0.08, 0.1, 0.92, 0.84, 20, 22, solid(hex('#4f6a8c'))),
      box(0.08, 0.84, 0.92, 0.98, 6.5, (gx, gy) => 9 - (gy - 0.84) * 12, stripes(hex('#3e8ed0'), hex('#eef4fa')), { zmax: 9 }),
    ];
  },
  mall(seed) {
    const wall = hex('#ece6da');
    const H = 22;
    return [
      ground(2, 2, hex('#cfc6b4'), seed),
      box(0.1, 0.1, 1.9, 1.5, 1, H, walls({ c: wall, floors: 1, z0w: 13, floorH: 7, winH: 4, sp: 3, door: 'L', doorAt: 0.5, shop: 'L', seed, trim: hex('#3e6e9e'), sign: { face: 'R', z0: 13, z1: 19, c: hex('#e0457a'), glow: true }, lit: 0.8 })),
      box(0.1, 0.1, 1.9, 1.5, H, H + 2, solid(hex('#3e6e9e'))),
      box(1.9, 0.16, 1.96, 1.44, 2, 9, (f, x, y, z) => {
        const mullion = y * 4 % 1 < 0.16 || z < 3 || z > 8;
        return mullion ? { c: wall } : { c: P.window, e: hex('#e59a57') };
      }),
      ...planter(0.23, 1.24, H + 2, 1.54),
      // glass atrium on the roof
      box(0.7, 0.5, 1.3, 1.1, H + 2, H + 8, (f) => ({ c: f === 'T' ? hex('#bcd8ea') : hex('#8fb8d8'), e: hex('#cfe6f4') })),
      // entrance canopy and parking
      box(0.1, 1.5, 1.9, 1.66, 7, 8.5, stripes(hex('#e0457a'), hex('#fbeef2'), 3)),
      box(0.2, 1.72, 1.8, 1.96, 0, 1.2, (f, gx) => ({ c: Math.floor(gx * 6) % 2 ? hex('#8a8f98') : hex('#f2f2ea') })),
      box(0.3, 1.74, 0.55, 1.92, 1.2, 4, solid(hex('#d04a3a'))),
      box(1.1, 1.74, 1.35, 1.92, 1.2, 4, solid(hex('#3e8ed0'))),
    ];
  },
  park(seed) {
    const out = [box(0.02, 0.02, 0.98, 0.98, 0, 1, (f, gx, gy) => {
      const path = Math.abs(gx - gy) < 0.12 || Math.abs(gx + gy - 1) < 0.1;
      return { c: path ? hex('#e0cfa0') : mul(P.grass[3], 0.95 + hash2(Math.floor(gx * 8), Math.floor(gy * 8), seed) * 0.1) };
    })];
    out.push(cyl(0.5, 0.5, 0.16, 1, 3, solid(hex('#c8c0b0'))));
    out.push(cyl(0.5, 0.5, 0.12, 2.5, 3, solid(P.shallow, { e: null })));
    out.push(cyl(0.5, 0.5, 0.025, 3, 6, solid(P.foam)));
    out.push(...tree(0.2, 0.22, 0.9, seed));
    out.push(...tree(0.8, 0.25, 0.75, seed + 7));
    out.push(...tree(0.22, 0.8, 0.7, seed + 13));
    out.push(box(0.68, 0.78, 0.9, 0.86, 1, 3, solid(hex('#8a5a33'))));
    out.push(box(0.6, 0.6, 0.66, 0.66, 1, 3, solid(hex('#e85a7a'))));
    return out;
  },
  beachhut(seed) {
    const col = pickOf(P.awnings, seed, 1);
    return [
      box(0.02, 0.02, 0.98, 0.98, 0, 0.5, noisy(P.sand[1], 0.1, seed)),
      box(0.12, 0.12, 0.5, 0.5, 0.5, 8, walls({ c: hex('#f0e6d0'), floors: 0, door: 'R', doorAt: 0.5, trim: col })),
      gableY(0.12, 0.12, 0.5, 0.5, 8, 5, roofMat(hex('#c9a35a'), seed, 'thatch')),
      cyl(0.72, 0.68, 0.02, 0.5, 10, solid(hex('#e8e0d0'))),
      blob(0.72, 0.68, 10, 0.26, 2.6, (f, gx, gy) => ({ c: Math.floor(Math.atan2(gy - 0.68, gx - 0.72) * 2.5 + 8) % 2 ? col : hex('#fff8ec') })),
      box(0.55, 0.82, 0.85, 0.95, 0.5, 1.2, solid(pickOf(P.awnings, seed, 5))),
    ];
  },
  plaza(seed) {
    const out = [box(0.02, 0.02, 1.98, 1.98, 0, 1, (f, gx, gy) => {
      const k = (Math.floor(gx * 4) + Math.floor(gy * 4)) % 2;
      const ring = Math.abs(Math.hypot(gx - 1, gy - 1) - 0.6) < 0.06;
      return { c: ring ? hex('#b09070') : k ? hex('#e6dcc6') : hex('#d8ccb2') };
    })];
    out.push(cyl(1, 1, 0.38, 1, 3.5, solid(hex('#c8c0b0'))));
    out.push(cyl(1, 1, 0.32, 2.5, 3.2, solid(P.shallow)));
    out.push(cyl(1, 1, 0.08, 3, 9, solid(hex('#d8d0c0'))));
    out.push(cyl(1, 1, 0.16, 9, 10, solid(hex('#d8d0c0'))));
    out.push(blob(1, 1, 12, 0.05, 2.5, solid(P.foam)));
    for (const [x, y, k] of [[0.25, 0.25, 1], [1.75, 0.25, 2], [0.25, 1.75, 3], [1.75, 1.75, 4]]) out.push(...tree(x, y, 0.85, seed + k));
    out.push(box(0.6, 1.62, 1.0, 1.7, 1, 3, solid(hex('#8a5a33'))));
    out.push(box(1.62, 0.6, 1.7, 1.0, 1, 3, solid(hex('#8a5a33'))));
    return out;
  },
  clinic(seed) {
    const wall = hex('#f4f4f0');
    return [
      ground(1, 1, hex('#cfd8cc'), seed),
      box(0.1, 0.1, 0.9, 0.86, 1, 21, walls({ c: wall, top: hex('#dde4e4'), floors: 2, z0w: 4, floorH: 8, door: 'L', doorAt: 0.5, seed, trim: hex('#5fa8a0'), sign: { face: 'R', z0: 12, z1: 19, c: hex('#149778'), symbol: 'care', glow: true } })),
      box(0.1, 0.1, 0.9, 0.86, 21, 23, solid(hex('#5fa8a0'))),
      box(0.26, 0.86, 0.74, 1.0, 7, 8.5, solid(hex('#269987'))),
      box(0.17, 0.17, 0.83, 0.79, 23, 23.5, solid(wall)),
      box(0.41, 0.22, 0.59, 0.74, 23.5, 24, solid(hex('#129677'))),
      box(0.23, 0.39, 0.77, 0.57, 23.5, 24, solid(hex('#129677'))),
    ];
  },
  school(seed) {
    const wall = hex('#f0d8a8');
    return [
      box(0.02, 0.02, 1.98, 1.98, 0, 1, (f, gx, gy) => ({ c: gy > 1.2 && gx > 0.9 ? hex('#c86a4a') : mul(P.grass[2], 0.95) })),
      box(0.12, 0.12, 1.88, 0.9, 1, 17, walls({ c: wall, floors: 2, z0w: 4, floorH: 7, winW: 2, sp: 3, door: 'L', doorAt: 0.5, seed, trim: hex('#a8553a') })),
      hip(0.12, 0.12, 1.88, 0.9, 17, 7, roofMat(hex('#a8553a'), seed)),
      box(0.12, 0.9, 0.8, 1.7, 1, 13, walls({ c: wall, floors: 1, z0w: 4, door: 'R', doorAt: 0.5, seed: seed + 1, trim: hex('#a8553a') })),
      gableY(0.12, 0.9, 0.8, 1.7, 13, 5, roofMat(hex('#a8553a'), seed)),
      box(0.69, 0.22, 1.31, 0.84, 17, 32, clock),
      hip(0.69, 0.22, 1.31, 0.84, 32, 6, roofMat(hex('#cf5434'), seed)),
      box(0.92, 1.23, 1.88, 1.89, 1, 1.2, (f, x, y) => {
        const line = Math.min(x - 0.92, 1.88 - x, y - 1.23, 1.89 - y, Math.abs(x - 1.4));
        return { c: line < 0.055 ? wall : hex('#c86a4a') };
      }),
      cyl(1.6, 1.5, 0.02, 1, 16, solid(hex('#d0d0d0'))),
      box(1.62, 1.5, 1.66, 1.7, 12, 16, solid(hex('#e04848'))),
    ];
  },
  spaceport(seed) {
    const red = hex('#d04a3a'), white = hex('#f0eee8'), steel = hex('#8f9aa8');
    const out = [
      // the pad, with a painted ring, and a flame trench
      box(0.02, 0.02, 1.98, 1.98, 0, 1.2, (f, gx, gy) => {
        const r = Math.hypot(gx - 1, gy - 1);
        return { c: f === 'T' && Math.abs(r - 0.55) < 0.05 ? hex('#e8c040') : hex('#b8b4ac') };
      }),
      box(0.7, 1.35, 1.3, 1.95, 0.2, 1.25, solid(hex('#4a4650'))),
      // the service tower: a red and white lattice
      box(1.35, 0.25, 1.7, 0.6, 1, 46, (f, gx, gy, z) => ({ c: Math.floor(z / 3) % 2 ? red : white })),
      box(1.33, 0.23, 1.72, 0.62, 46, 48, solid(steel)),
      box(1.05, 0.38, 1.35, 0.46, 30, 31.5, solid(steel)),
      box(1.05, 0.38, 1.35, 0.46, 20, 21.5, solid(steel)),
      ...beacon(1.53, 0.42, 48),
      box(1.33, 0.6, 1.72, 0.64, 1.2, 46, (f, x, y, z) => {
        const xBar = Math.abs((x - 1.33) / 0.39 - 0.5), yBar = Math.abs(z / 4 % 1 - 0.5);
        const brace = xBar > 0.37 || Math.abs(xBar - yBar) < 0.12;
        return { c: brace ? red : hex('#454d68') };
      }),
      // the control house
      box(0.15, 0.15, 0.6, 0.55, 1, 9, walls({ c: white, floors: 1, door: 'L', doorAt: 0.5, trim: hex('#3e6e9e'), seed })),
      box(0.15, 0.15, 0.6, 0.55, 9, 10, solid(hex('#3e6e9e'))),
      cyl(0.4, 0.35, 0.1, 10, 13, solid(white)),
    ];
    return out;
  },
  hotel(seed) {
    const wall = pickOf([hex('#f2d8c0'), hex('#d8e8f0'), hex('#f4ecd0')], seed, 1);
    const H = 42;
    return [
      ground(1, 1, hex('#cfc6b4'), seed),
      box(0.12, 0.12, 0.88, 0.86, 1, H, walls({ c: wall, floors: 5, z0w: 8, floorH: 7, winH: 4, sp: 3, door: 'L', doorAt: 0.5, shop: 'L', seed, trim: hex('#8a4e6d'), lit: 0.7 })),
      box(0.1, 0.1, 0.9, 0.88, H, H + 2, solid(hex('#8a4e6d'))),
      box(0.3, 0.86, 0.7, 1.0, 7, 8.5, solid(hex('#8a4e6d'))),
      ...planter(0.2, 0.85, 13.5, 0.6),
      ...planter(0.2, 0.85, 27.5, 0.6),
      box(0.2, 0.18, 0.8, 0.78, H + 2, H + 5, solid(wall)),
      hip(0.2, 0.18, 0.8, 0.78, H + 5, 5, roofMat(hex('#c2496b'), seed)),
      cyl(0.5, 0.48, 0.04, H + 9, H + 16, solid(brass)),
      box(0.5, 0.45, 0.86, 0.51, H + 12, H + 16, solid(hex('#ff5366'), { e: hex('#b92e42') })),
    ];
  },
  power(seed) {
    return [
      ground(2, 2, hex('#a8a49a'), seed),
      box(0.12, 0.5, 1.3, 1.85, 1, 16, walls({ c: hex('#c2b8a6'), floors: 1, z0w: 8, sp: 3, door: 'L', doorAt: 0.4, seed, trim: hex('#6a645c') })),
      gableX(0.12, 0.5, 1.3, 1.85, 16, 5, roofMat(hex('#6d7f8f'), seed, 'metal')),
      cyl(1.55, 0.45, 0.2, 1, 38, (f, gx, gy, z) => ({ c: Math.floor(z / 5) % 2 && z > 26 ? hex('#d04a3a') : hex('#d8d2c8') })),
      cyl(1.55, 1.15, 0.2, 1, 34, (f, gx, gy, z) => ({ c: Math.floor(z / 5) % 2 && z > 22 ? hex('#d04a3a') : hex('#d8d2c8') })),
      ...beacon(1.55, 0.45, 38),
      box(0.28, 1.84, 0.87, 1.97, 6.6, 8, stripes(brass, P.ink, 1)),
      box(0.3, 0.1, 0.7, 0.4, 1, 6, solid(hex('#8a8f9a'))),
      box(0.8, 0.1, 1.15, 0.35, 1, 8, solid(hex('#7a7f8a'))),
    ];
  },
  busstop(seed) {
    return [
      box(0.1, 0.1, 0.9, 0.9, 0, 1, solid(hex('#c9c2b2'))),
      cyl(0.2, 0.25, 0.03, 1, 10, solid(hex('#6a7080'))),
      cyl(0.8, 0.25, 0.03, 1, 10, solid(hex('#6a7080'))),
      box(0.12, 0.12, 0.9, 0.48, 10, 11.5, solid(hex('#3e8ed0'))),
      box(0.15, 0.15, 0.85, 0.2, 1, 9, solid(hex('#9fc8e0', { e: null }))),
      box(0.25, 0.3, 0.75, 0.42, 1, 3, solid(hex('#8a5a33'))),
      cyl(0.85, 0.75, 0.025, 1, 13, solid(hex('#6a7080'))),
      box(0.8, 0.72, 0.92, 0.78, 10, 14, solid(hex('#f2c94c'))),
    ];
  },
  depot(seed) {
    return [
      ground(1, 1, mix(P.road, P.curb, 0.4), seed),
      box(0.08, 0.08, 0.92, 0.8, 1, 14, (f, gx, gy, z, p) => {
        if (f === 'L' && z > 1.5 && z < 11 && gx > 0.2 && gx < 0.8) return { c: Math.floor(z) % 2 ? hex('#8a94a0') : hex('#9aa4b0') };
        return walls({ c: hex('#d8d2c0'), floors: 0, door: 'R', trim: hex('#3e8ed0'), sign: { face: 'R', z0: 9, z1: 13, c: hex('#3e8ed0'), glow: true } })(f, gx, gy, z, p);
      }),
      box(0.06, 0.06, 0.94, 0.82, 14, 15.5, solid(hex('#3e8ed0'))),
    ];
  },
  tree(seed) {
    return hash2(seed, 1, 8) > 0.6 ? pine(0.5, 0.5, 1, seed) : tree(0.5, 0.5, 1.15, seed);
  },
  station(seed) {
    const wall = hex('#e8d8b8');
    const out = [
      box(0.02, 1.25, 3.98, 1.98, 0, 3, (f, gx, gy) => ({ c: f === 'T' ? (gy > 1.88 ? hex('#f2c94c') : hex('#cfc4ae')) : hex('#9a8a78') })),
      box(0.4, 0.1, 3.2, 1.1, 0, 15, walls({ c: wall, floors: 1, z0w: 5, floorH: 8, sp: 4, door: 'L', doorAt: 0.5, seed, trim: hex('#8a4e3a') })),
      gableX(0.4, 0.1, 3.2, 1.1, 15, 7, roofMat(hex('#187d85'), seed)),
      box(1.4, 0.2, 2.2, 1, 15, 31, clock),
      hip(1.4, 0.2, 2.2, 1, 31, 6, roofMat(hex('#21677a'), seed)),
      hip(1.6, 0.4, 2, 0.8, 36, 3.6, roofMat(hex('#239198'), seed)),
      cyl(1.8, 0.6, 0.05, 39, 42, solid(brass)),
      blob(1.8, 0.6, 42, 0.09, 1.2, solid(brass, { e: P.glow })),
      box(0.43, 1.1, 3.17, 1.24, 3, 4.5, solid(hex('#984038'))),
      box(0.1, 1.88, 3.9, 1.97, 11.5, 13, solid(brass)),
    ];
    for (let x = 0.3; x < 4; x += 0.85) {
      out.push(cyl(x, 1.8, 0.055, 3, 13, solid(hex('#914337'))));
      out.push(blob(x, 1.94, 10.7, 0.08, 1.3, solid(brass, { e: P.glow })));
    }
    out.push(box(0.1, 1.3, 3.9, 1.95, 13, (gx, gy) => 13 + (1.95 - gy) * 3, roofMat(hex('#358e94'), seed, 'metal'), { zmax: 15 }));
    return out;
  },
  pier(seed) {
    return [
      box(0.02, 0.02, 1.98, 1.98, 0, 1, noisy(hex('#cdb47c'), 0.1, seed)),
      box(0.15, 0.15, 1.3, 1.2, 1, 12, walls({ c: hex('#76bed0'), floors: 1, z0w: 4, door: 'R', doorAt: 0.5, seed, trim: hex('#3a5a6a') })),
      gableY(0.15, 0.15, 1.3, 1.2, 12, 6, roofMat(hex('#27728c'), seed, 'metal')),
      box(0.15, 1.2, 1.3, 1.38, 8.7, 10, stripes(hex('#ef5542'), hex('#fff7cf'))),
      // A striped harbour light on the quay.
      cyl(0.26, 1.58, 0.16, 1, 17, (f, x, y, z) => ({ c: Math.floor(z / 4) % 2 ? hex('#fa5738') : hex('#fff5d4') })),
      cyl(0.26, 1.58, 0.23, 17, 18.5, solid(hex('#285673'))),
      cyl(0.26, 1.58, 0.14, 18.5, 22, solid(brass, { e: P.glow })),
      blob(0.26, 1.58, 22, 0.19, 2.5, solid(hex('#e94a31'))),
      box(1.45, 0.25, 1.85, 0.6, 1, 5, solid(hex('#8a5a33'))),
      box(1.5, 0.7, 1.8, 0.95, 1, 4, solid(hex('#4f9ac0'))),
      box(0.3, 1.45, 0.9, 1.8, 1, 3, solid(hex('#e8a040'))),
      cyl(1.7, 1.6, 0.04, 1, 15, solid(hex('#e8e0d0'))),
      box(1.7, 1.6, 1.75, 1.95, 11, 15, solid(hex('#ed5431'))),
    ];
  },
  ferry(seed) {
    return [
      box(0.02, 0.02, 1.98, 1.98, 0, 1, noisy(hex('#cdb47c'), 0.1, seed)),
      box(0.2, 0.2, 1.6, 1.4, 1, 13, walls({ c: hex('#f4f0e6'), floors: 1, z0w: 4, sp: 3, door: 'R', doorAt: 0.5, shop: 'R', seed, trim: hex('#3e6ad0') })),
      box(0.1, 0.1, 1.7, 1.5, 13, (gx) => 13 + 7 * Math.sin(Math.PI * Math.min(1, Math.max(0, (gx - 0.1) / 1.6))), roofMat(hex('#3e6ad0'), seed, 'metal'), { zmax: 20 }),
      box(0.2, 1.4, 1.63, 1.69, 7.2, 8.6, stripes(hex('#27728c'), hex('#fff7cf'))),
      ...planter(0.26, 1.74, 1, 1.23),
      cyl(1.8, 0.3, 0.04, 1, 24, solid(hex('#e8e8e8'))),
      box(1.82, 0.3, 1.86, 0.62, 18, 23, solid(hex('#e04848'))),
    ];
  },
  airstrip(seed) {
    // the runway is ground; this is the terminal and tower on the apron
    return [
      box(0.1, 4.2, 0.95, 5.9, 0, 12, walls({ c: hex('#e8ecf0'), floors: 1, z0w: 4, sp: 3, door: 'L', doorAt: 0.5, shop: 'L', seed, trim: hex('#5f6f8f') })),
      box(0.08, 4.18, 0.97, 5.92, 12, 14, solid(hex('#5f6f8f'))),
      cyl(0.5, 6.6, 0.18, 0, 26, solid(hex('#e8ecf0'))),
      cyl(0.5, 6.6, 0.26, 26, 31, (f, gx, gy, z) => ({ c: f === 'T' ? hex('#5f6f8f') : hex('#7fc4e0'), e: f === 'C' ? hex('#bfe8ff') : null })),
      ...beacon(0.5, 6.6, 31),
      box(0.15, 4.35, 0.9, 5.77, 14, 14.8, stripes(hex('#91d0e0'), hex('#457d9f'))),
      cyl(0.5, 2.0, 0.04, 0, 12, solid(hex('#e8e8e8'))),
      blob(0.62, 2.0, 11, 0.1, 1.5, solid(hex('#f08a3a'))),
    ];
  },
  site(seed) {
    // a fenced plot waiting for the player
    const out = [];
    out.push(box(0.15, 0.15, 0.85, 0.85, 0, 1, solid(hex('#b8a27a'))));
    for (const [x, y] of [[0.2, 0.2], [0.8, 0.2], [0.2, 0.8], [0.8, 0.8]]) out.push(cyl(x, y, 0.05, 1, 5, (f, gx, gy, z) => ({ c: Math.floor(z) % 2 ? hex('#f08a3a') : hex('#f4f0e6') })));
    out.push(cyl(0.5, 0.5, 0.025, 1, 12, solid(hex('#7a6a5a'))));
    out.push(box(0.2, 0.46, 0.8, 0.54, 8, 14, (f, x, y, z) => {
        const stripe = z < 10 || z > 12;
        return { c: stripe && Math.floor(x * 10 + z / 2) % 2 ? P.ink : brass };
      }));
    return out;
  },
};

// ---- Public sprite getters -------------------------------------------------------------------

/** How many looks each building type has. Types not listed have one. */
export const VARIANTS = { house: 8, tree: 8, flats: 4, store: 4, hotel: 4, beachhut: 4, tower: 4 };

export function variantOf(b) {
  const n = VARIANTS[b.type] || 1;
  // The authored starting town keeps its original palette. Player lots get
  // a stable preview even as vehicles and arrivals consume IDs between taps.
  return b.built >= 0 ? Math.floor(hash2(b.x, b.y) * n) : b.id % n;
}

export function buildingSprite(type, variant = 0, locked = false) {
  variant %= VARIANTS[type] || 1;
  const key = type + ':' + variant + (locked ? ':L' : '');
  let sp = cache.get(key);
  if (!sp) {
    const recipe = locked ? RECIPES.site : RECIPES[type];
    const seed = variant * 31 + type.length * 7 + 3;
    sp = rasterize(recipe(seed, variant), { makeCanvas });
    cache.set(key, sp);
  }
  return sp;
}

export function forestTreeSprite(k) {
  const key = 'ftree:' + k;
  let sp = cache.get(key);
  if (!sp) {
    const seed = 500 + k * 17;
    const prims = k % 3 === 0 ? pine(0.5, 0.5, 1.1, seed) : tree(0.5, 0.5, 1.2, seed);
    sp = rasterize(prims, { makeCanvas });
    cache.set(key, sp);
  }
  return sp;
}

// The sand has its own small silhouette. Fronds are stepped along an arc
// in screen pixels, with a lit spine and individual leaflets hanging below.
export function palmSprite(k) {
  const key = 'palm:' + k;
  if (cache.has(key)) return cache.get(key);
  const w = 39, h = 46, ox = 19, oy = 43;
  const canvas = makeCanvas(w, h), g = canvas.getContext('2d');
  const dot = (x, y, color, width = 1, height = 1) => {
    g.fillStyle = color;
    g.fillRect(ox + Math.round(x), oy + Math.round(y), width, height);
  };
  const len = [24, 30, 20][k], lean = [4, -4, -2][k];
  for (let i = 0; i < len; i++) {
    const x = lean * (1 - (1 - i / len) ** 2), w = i < 4 ? 5 : 4;
    dot(x - 2, -i, '#51364a', w);
    dot(x - 1, -i, i % 4 ? '#da9551' : '#9b5550', w - 2);
    if (i % 4 === 1) dot(x - 1, -i, '#ffe385');
  }
  for (const [dx, dy, bend] of [[-9, -6, 4], [8, -7, 4], [13, 1, 6], [-14, 2, 6], [10, 7, 5], [-8, 8, 5], [2, 10, 4]]) {
    for (let i = 0; i < 15; i++) {
      const t = i / 14, bulge = 4 * t * (1 - t);
      const x = lean + dx * t, y = -len + dy * t - bend * bulge;
      const depth = 1 + Math.round(bulge * (i % 3 ? 4 : 2));
      dot(x, y - 1, '#174a45', 2, depth + 2);
      dot(x, y, dx < 0 ? '#54b449' : '#1e8551', 2, depth);
      dot(x, y, dx < 0 ? '#c5e34b' : '#85d351', 2);
    }
  }
  dot(lean - 2, -len + 3, '#723d35', 4, 3);
  dot(lean - 2, -len + 3, '#ffb03c', 2, 2);
  const sp = { canvas, w, h, ox, oy, mask: g.getImageData(0, 0, w, h).data };
  cache.set(key, sp);
  return sp;
}

// ---- People ----------------------------------------------------------------------------------

/** A person in a 7 x 15 canvas, for the gallery. frame 0..3 is the walk cycle. */
export function personSprite(look, age, frame, kind) {
  const c = makeCanvas(PW, PH);
  drawPerson(c.getContext('2d'), 0, 0, look, age, frame, kind);
  return c;
}

/** Where a person's cell is on the atlas: writes { c, sx, sy } into `out`. The cell is PW x PH. */
export function personCell(look, age, frame, kind, out) {
  const key = ((((look.shirt * 6 + look.hair) * 4 + look.skin) * 5 + look.pants) * 2 + (look.hat ? 1 : 0)) * 3 + (AGES[age] ?? 0);
  let slot = slotOf[key];
  if (slot < 0) {
    slot = slotOf[key] = usedSlots++;
    const pg = Math.floor(slot / PER_PAGE), i = slot % PER_PAGE;
    if (!pages[pg]) pages[pg] = makeCanvas(PAGE, PAGE);
    const g = pages[pg].getContext('2d');
    const x0 = (i % PER_ROW) * STRIP, y0 = Math.floor(i / PER_ROW) * PH;
    for (let f = 0; f < 8; f++) drawPerson(g, x0 + f * PW, y0, look, age, f & 3, f < 4 ? 'front' : 'back');
  }
  const i = slot % PER_PAGE;
  out.c = pages[Math.floor(slot / PER_PAGE)];
  out.sx = (i % PER_ROW) * STRIP + (frame + (kind === 'back' ? 4 : 0)) * PW;
  out.sy = Math.floor(i / PER_ROW) * PH;
  return out;
}
export const PERSON_W = PW, PERSON_H = PH;

/** A 7 x 15 chibi at (ox, oy), feet on the bottom row. Children are shorter. Elders have grey hair. */
function drawPerson(g, ox, oy, look, age, frame, kind) {
  const px = (x, y, col, w = 1, h = 1) => { g.fillStyle = `rgb(${col[0] | 0},${col[1] | 0},${col[2] | 0})`; g.fillRect(ox + x, oy + y, w, h); };
  const skin = P.skin[look.skin], hair = age === 'elder' ? P.hair[4] : P.hair[look.hair];
  const shirt = P.shirts[look.shirt], pants = P.pants[look.pants];
  const back = kind === 'back';
  const small = age === 'child';
  const torso = small ? 3 : 4, legs = small ? 2 : 3;
  const top = 15 - (4 + torso + legs + 1); // head is 4 rows
  const step = frame % 2; // 0: legs apart, 1: legs together
  const y0 = top;
  // head
  if (look.hat) { px(1, y0, hex('#f4e4a0'), 5, 1); px(0, y0 + 1, mul(hex('#f4e4a0'), 0.85), 7, 1); }
  else { px(2, y0, hair, 3, 1); px(1, y0 + 1, hair, 5, 1); }
  px(1, y0 + 2, back ? hair : skin, 5, 2);
  px(1, y0 + 2, hair, 1, 1); px(5, y0 + 2, hair, 1, 1);
  if (back) px(1, y0 + 2, hair, 5, 2);
  else { px(2, y0 + 3, P.ink); px(4, y0 + 3, P.ink); }
  // body
  const by = y0 + 4;
  px(1, by, shirt, 5, torso);
  px(5, by, mul(shirt, 0.82), 1, torso);
  px(1, by, mul(shirt, 1.08), 1, torso);
  // arms swing opposite to the legs
  const sw = frame === 1 ? 1 : frame === 3 ? -1 : 0;
  px(0, by + 1 + Math.max(0, sw), skin, 1, 2);
  px(6, by + 1 + Math.max(0, -sw), skin, 1, 2);
  // legs
  const ly = by + torso;
  if (step) {
    px(2, ly, pants, 3, legs);
    px(2, ly + legs, P.ink, 3, 1);
  } else {
    px(1, ly, pants, 2, legs); px(4, ly, pants, 2, legs);
    px(3, ly, pants, 1, 1);
    px(1, ly + legs, P.ink, 2, 1); px(4, ly + legs, P.ink, 2, 1);
  }
}

// ---- Vehicles --------------------------------------------------------------------------------

// Direction index: 0 = +x (screen down-right), 1 = +y (down-left), 2 = -x (up-left), 3 = -y (up-right)
export function dirIndex(dx, dy) {
  if (Math.abs(dx) >= Math.abs(dy)) return dx >= 0 ? 0 : 2;
  return dy >= 0 ? 1 : 3;
}

/** A vehicle body as a small solid, so it shades like the buildings. */
export function vehicleSprite(kind, dir, colorIdx = 0, extra = '') {
  const key = `v:${kind}:${dir}:${colorIdx}:${extra}`;
  let sp = cache.get(key);
  if (sp) return sp;
  const along = dir === 0 || dir === 2; // long axis is x
  const L = { car: 0.42, bus: 0.9, truck: 0.62, train: 0.9, boat: 0.7, ferry: 1.6, engine: 0.9 }[kind] || 0.5;
  const W = { car: 0.24, bus: 0.28, truck: 0.26, train: 0.34, boat: 0.3, ferry: 0.55, engine: 0.34 }[kind] || 0.25;
  const bx = along ? [-L / 2, L / 2] : [-W / 2, W / 2];
  const by = along ? [-W / 2, W / 2] : [-L / 2, L / 2];
  const fwd = dir === 0 || dir === 1 ? 1 : -1; // front at +axis end
  const frontOf = (gx, gy) => (along ? gx * fwd : gy * fwd);
  const prims = [];
  const body = kind === 'truck' ? hex('#e8e4da') : P.cars[colorIdx % P.cars.length];
  if (kind === 'car') {
    prims.push(box(bx[0], by[0], bx[1], by[1], 0.5, 3.2, (f, gx, gy) => ({ c: f === 'T' ? mul(body, 1.05) : body })));
    const cab = along ? [bx[0] + 0.08, by[0] + 0.02, bx[1] - 0.12, by[1] - 0.02] : [bx[0] + 0.02, by[0] + 0.08, bx[1] - 0.02, by[1] - 0.12];
    if (!along && fwd < 0) { cab[1] += 0.04; cab[3] += 0.04; }
    prims.push(box(cab[0], cab[1], cab[2], cab[3], 3.2, 5.4, (f) => ({ c: f === 'T' ? mul(body, 0.95) : hex('#9fd0ea') })));
  } else if (kind === 'bus') {
    prims.push(box(bx[0], by[0], bx[1], by[1], 0.5, 8, (f, gx, gy, z) => {
      if (f === 'T') return { c: hex('#e8e8e0') };
      if (z > 4.2 && z < 6.8) return { c: hex('#9fd0ea'), e: hex('#ffe6a0') };
      return { c: z < 2 ? hex('#2a6aa8') : hex('#3e8ed0') };
    }));
  } else if (kind === 'truck') {
    const cargo = P.goods[extra] || hex('#c8c0b0');
    prims.push(box(bx[0], by[0], bx[1], by[1], 0.5, 2, solid(hex('#4a4a55'))));
    const split = 0.18;
    const cabBox = along ? (fwd > 0 ? [bx[1] - split, by[0], bx[1], by[1]] : [bx[0], by[0], bx[0] + split, by[1]]) : (fwd > 0 ? [bx[0], by[1] - split, bx[1], by[1]] : [bx[0], by[0], bx[1], by[0] + split]);
    const boxB = along ? (fwd > 0 ? [bx[0], by[0], bx[1] - split - 0.02, by[1]] : [bx[0] + split + 0.02, by[0], bx[1], by[1]]) : (fwd > 0 ? [bx[0], by[0], bx[1], by[1] - split - 0.02] : [bx[0], by[0] + split + 0.02, bx[1], by[1]]);
    prims.push(box(cabBox[0], cabBox[1], cabBox[2], cabBox[3], 1, 5, (f, gx, gy, z) => ({ c: z > 3 && f !== 'T' ? hex('#9fd0ea') : hex('#e05a4f') })));
    prims.push(box(boxB[0], boxB[1], boxB[2], boxB[3], 2, extra ? 6 : 3, (f) => ({ c: extra ? (f === 'T' ? mul(cargo, 1.1) : cargo) : hex('#8a8f9a') })));
  } else if (kind === 'train' || kind === 'engine') {
    const c = kind === 'engine' ? hex('#c0453a') : hex('#3f6f80');
    prims.push(box(bx[0], by[0], bx[1], by[1], 1, 9, (f, gx, gy, z) => {
      if (f === 'T') return { c: hex('#d8d8d0') };
      if (z > 5 && z < 7.5) return { c: hex('#9fd0ea'), e: hex('#ffe6a0') };
      return { c: z < 2.5 ? mul(c, 0.7) : c };
    }));
    if (kind === 'engine') prims.push(box(bx[0] + 0.1, by[0] + 0.08, bx[1] - 0.1, by[1] - 0.08, 9, 11, solid(hex('#7a7f8a'))));
  } else if (kind === 'boat') {
    const hull = P.cars[colorIdx % P.cars.length];
    const k = 0.35;
    prims.push(box(bx[0], by[0], bx[1], by[1], 0, (gx, gy) => 3.5 - Math.max(0, frontOf(gx, gy) - L * 0.2) * 4, (f) => ({ c: f === 'T' ? hex('#c8a070') : hull }), { zmax: 3.5 }));
    const c0 = -L * k;
    const cab = along ? [c0 * fwd - 0.1, -W * 0.3, c0 * fwd + 0.12, W * 0.3] : [-W * 0.3, c0 * fwd - 0.1, W * 0.3, c0 * fwd + 0.12];
    prims.push(box(Math.min(cab[0], cab[2]), Math.min(cab[1], cab[3]), Math.max(cab[0], cab[2]), Math.max(cab[1], cab[3]), 3.5, 8, (f, gx, gy, z) => ({ c: z > 5.5 && f !== 'T' ? hex('#9fd0ea') : hex('#f4f0e6') })));
  } else if (kind === 'ferry') {
    prims.push(box(bx[0], by[0], bx[1], by[1], 0, 5, (f, gx, gy, z) => ({ c: f === 'T' ? hex('#d8d0c0') : z < 2 ? hex('#c0453a') : hex('#f4f4f0') })));
    prims.push(box(bx[0] + (along ? 0.3 : 0.1), by[0] + (along ? 0.1 : 0.3), bx[1] - (along ? 0.3 : 0.1), by[1] - (along ? 0.1 : 0.3), 5, 11, (f, gx, gy, z) => ({ c: f === 'T' ? hex('#e8e8e8') : z > 7 && z < 9.5 ? hex('#2f4a66') : hex('#f4f4f0'), e: z > 7 && z < 9.5 && f !== 'T' ? P.windowLit : null })));
    prims.push(cyl(0, 0, 0.09, 11, 16, (f, gx, gy, z) => ({ c: z > 13 ? hex('#2a2f45') : hex('#3e6ad0') })));
  }
  sp = rasterize(prims, { makeCanvas, tones: 4 });
  cache.set(key, sp);
  return sp;
}

/** The rocket of the space program, standing on its fins. */
export function rocketSprite() {
  let sp = cache.get('rocket');
  if (sp) return sp;
  const white = hex('#f4f4f0'), red = hex('#d04a3a');
  const prims = [
    cyl(0, 0, 0.15, 0, 34, (f, gx, gy, z) => ({ c: z > 24 && z < 27 ? red : z < 3 ? hex('#6a6a74') : white })),
    blob(0, 0, 34, 0.15, 9, solid(red)),
    box(-0.3, -0.04, 0.3, 0.04, 0, 7, solid(red)),
    box(-0.04, -0.3, 0.04, 0.3, 0, 7, solid(red)),
  ];
  sp = rasterize(prims, { makeCanvas, tones: 4 });
  cache.set('rocket', sp);
  return sp;
}

/** A small plane seen from above at an angle. dir 1 = heading +y, 3 = heading -y. */
export function planeSprite(dir) {
  const key = 'plane:' + dir;
  let sp = cache.get(key);
  if (sp) return sp;
  const f = dir === 1 ? 1 : -1;
  const white = hex('#f4f4f0'), stripe = hex('#3e6ad0');
  const prims = [
    box(-0.12, -0.75, 0.12, 0.75, 2, 6, (fc, gx, gy, z) => ({ c: fc !== 'T' && z > 3.5 && z < 4.6 ? stripe : white })),
    box(-0.85, -0.12 * f - 0.08, 0.85, -0.12 * f + 0.08, 3, 4, solid(white)),
    box(-0.32, -0.62 * f - 0.06, 0.32, -0.62 * f + 0.06, 5, 6, solid(white)),
    box(-0.03, -0.66 * f - 0.08, 0.03, -0.66 * f + 0.08, 6, 11, solid(stripe)),
  ];
  sp = rasterize(prims, { makeCanvas, tones: 4 });
  cache.set(key, sp);
  return sp;
}
