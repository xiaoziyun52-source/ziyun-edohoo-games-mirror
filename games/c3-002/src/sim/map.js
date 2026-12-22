// Muara Kelip: the first map. A river town on a bay, cut to a phone-sized portrait frame.
// The shape is authored (river line, coast, sites). The ground detail is seeded noise.
import { N, R, T } from './catalog.js';
import { frameUV, idx, inGrid } from './grid.js';
import { noise2 } from './rng.js';

export const MAP = {
  id: 'muara-kelip',
  // Fixed sites. Footprints are [x, y, w, h] in tiles.
  sites: {
    station: [33, 41, 4, 2],
    pier: [61, 66, 2, 2],
    ferry: [61, 70, 2, 2],
    airstrip: [27, 31, 2, 9],
  },
  railRow: 43, // the rail runs along y = 43 from the grid edge to x = 36
  railEnd: 36,
  pierDeck: { y: 67, x0: 63, x1: 66 }, // fishing boats berth at the deck end
  ferryDeck: { y: 71, x0: 63, x1: 66 },
};

export function riverU(fv) {
  return 0.08 + 0.26 * Math.sin(fv * 7.5 + 0.2) + 0.3 * fv * fv;
}

export function coastV(fu, x = 0, y = 0) {
  return 0.86 - 0.2 * fu + 0.025 * (noise2(x * 0.25, y * 0.25, 7) - 0.5);
}

/** Terrain for one tile, before sites carve it. */
export function baseTerrain(x, y) {
  const { fu, fv } = frameUV(x, y);
  const cv = coastV(fu, x, y);
  if (fv > cv + 0.07) return T.DEEP;
  if (fv > cv) return T.SEA;
  const ru = riverU(fv) * 14;
  const du = Math.abs(x - y - ru);
  const width = 1.1 + fv * 0.9;
  if (fv > -0.12 && du < width) return T.RIVER;
  if (fv > cv - 0.03) return T.SAND;
  const n = noise2(x * 0.22, y * 0.22, 3);
  const band = 0.07 + 0.06 * noise2(x * 0.3, y * 0.3, 5);
  if (fv < band) return T.FOREST;
  // groves at the edges, away from the town core
  const edge = Math.abs(fu) > 0.6 || fv < 0.2;
  if (edge && n > 0.68) return T.FOREST;
  if (n > 0.86) return T.FOREST;
  return T.GRASS;
}

export function generateTerrain() {
  const terrain = new Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) terrain[idx(x, y)] = baseTerrain(x, y);
  carve(terrain);
  return terrain;
}

function setT(terrain, x, y, t) {
  if (inGrid(x, y)) terrain[idx(x, y)] = t;
}

function fill(terrain, x, y, w, h, t) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) setT(terrain, x + i, y + j, t);
}

/** Make the fixed sites sound: land under buildings, water under decks and on the boat lanes. */
function carve(terrain) {
  const s = MAP.sites;
  fill(terrain, s.station[0] - 1, s.station[1] - 1, s.station[2] + 2, s.station[3] + 3, T.GRASS);
  for (let x = 0; x <= MAP.railEnd; x++) {
    const t = terrain[idx(x, MAP.railRow)];
    if (t === T.FOREST || t === T.SAND) setT(terrain, x, MAP.railRow, T.GRASS);
  }
  fill(terrain, s.airstrip[0] - 1, s.airstrip[1] - 1, s.airstrip[2] + 2, s.airstrip[3] + 2, T.GRASS);
  // harbour: a sand apron behind the docks, clear water in front out to the open sea
  fill(terrain, 58, 64, 5, 9, T.SAND);
  for (let y = 64; y <= 73; y++) for (let x = 63; x < N; x++) {
    const cur = terrain[idx(x, y)];
    if (cur !== T.DEEP) setT(terrain, x, y, x > 70 ? T.DEEP : T.SEA);
  }
  fill(terrain, s.pier[0], s.pier[1], 2, 2, T.SAND);
  fill(terrain, s.ferry[0], s.ferry[1], 2, 2, T.SAND);
}

/** Rail, decks and the runway are part of the ground layer. */
export function fixedTracks(road) {
  for (let x = 0; x <= MAP.railEnd; x++) road[idx(x, MAP.railRow)] = R.RAIL;
  for (let x = MAP.pierDeck.x0; x <= MAP.pierDeck.x1; x++) road[idx(x, MAP.pierDeck.y)] = R.DECK;
  for (let x = MAP.ferryDeck.x0; x <= MAP.ferryDeck.x1; x++) road[idx(x, MAP.ferryDeck.y)] = R.DECK;
}

// The town that exists on day one. Roads first, then buildings, as a player would.
export const START = {
  roads: [
    // station forecourt east, then the high street running down-left to the river
    [[37, 41], [37, 52]],
    [[38, 46], [50, 46]],
    [[45, 47], [45, 60]],
    [[46, 60], [60, 60]],
    [[60, 61], [60, 69]],
    [[38, 52], [44, 52]],
  ],
  buildings: [
    ['house', 38, 47], ['house', 39, 47], ['house', 38, 45], ['house', 40, 45],
    ['house', 36, 48], ['house', 44, 48], ['house', 46, 48], ['house', 44, 50],
    ['house', 41, 53], ['house', 43, 53], ['house', 39, 53], ['house', 46, 52],
    ['market', 41, 47], ['bakery', 42, 45],
    ['farm', 39, 50], ['park', 46, 50], ['tree', 40, 48], ['tree', 44, 47],
  ],
  fund: 2600,
  households: 10,
};
