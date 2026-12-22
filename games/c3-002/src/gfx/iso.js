// Isometric projection. A tile is 32 x 16 world pixels.
export const HW = 16; // half tile width
export const HH = 8; // half tile height

/** Tile to world pixels. z is in world pixels. */
export const toWorld = (gx, gy, z = 0) => [(gx - gy) * HW, (gx + gy) * HH - z];

/** World pixel to fractional tile coordinates. */
export const worldToTileF = (wx, wy) => [(wx / HW + wy / HH) / 2, (wy / HH - wx / HW) / 2];

// Buildings sort by the middle of the footprint. The airstrip sorts by its terminal.
const DEPTH_ANCHOR = { airstrip: [0.5, 6.2] };

/** Draw order of a building among trees and movers (which sort by x + y). */
export function buildingDepth(b) {
  const an = DEPTH_ANCHOR[b.type];
  return an ? b.x + b.y + an[0] + an[1] : b.x + b.y + (b.w + b.h) / 2 - 0.01;
}
