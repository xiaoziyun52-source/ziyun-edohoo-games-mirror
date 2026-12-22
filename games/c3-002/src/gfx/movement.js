// The sim advances on tile centres. Draw on the curb or lane, easing
// through each turn inside its tile. The caller reuses one output object.
import { advance, tileAt } from '../sim/grid.js';
import { walkStep } from '../sim/people.js';
import { previousRoadPosition } from '../sim/transit.js';

export function streetPose(mover, leg, lane, out) {
  const { x, y } = mover, { pts, i } = leg;
  const to = pts[i];
  let dx = to ? Math.sign(to[0] - x) : 0, dy = to ? Math.sign(to[1] - y) : 0;
  if (!dx && !dy) {
    const next = pts[i + 1];
    dx = next ? Math.sign(next[0] - x) : mover.dx || 0;
    dy = next ? Math.sign(next[1] - y) : mover.dy || 0;
  }
  out.dx = dx;
  out.dy = dy;
  out.x = x + dy * lane;
  out.y = y - dx * lane;
  // A walk can finish between ticks. A doorstep is on the tile boundary, and a
  // two-point walk between a stop and its adjacent door has no curb segment.
  if (leg.m === 'walk' && (pts.length === 2 ||
      (!to && (Number.isInteger(x) || Number.isInteger(y))) ||
      (i === 1 && pts[0][0] === x && pts[0][1] === y))) {
    out.x = x; out.y = y;
    return out;
  }

  // Find the centre we are approaching or have just passed.
  const cx = Math.floor(x) + 0.5, cy = Math.floor(y) + 0.5;
  const j = to && to[0] === cx && to[1] === cy ? i : i - 1;
  if (j <= 0 || j + 1 >= pts.length) return out;
  const prev = pts[j - 1], next = pts[j + 1];
  const ax = Math.sign(cx - prev[0]), ay = Math.sign(cy - prev[1]);
  const bx = Math.sign(next[0] - cx), by = Math.sign(next[1] - cy);
  const fromDoor = Math.abs(cx - prev[0]) + Math.abs(cy - prev[1]) === 0.5;
  const toDoor = Math.abs(next[0] - cx) + Math.abs(next[1] - cy) === 0.5;
  if (ax === bx && ay === by && !fromDoor && !toDoor) return out;
  if (!(ax || ay) || !(bx || by)) return out;

  // Quadratic curve from the entry edge to the exit edge. The control
  // point is where the two offset lanes meet. Doorsteps are centred.
  const t = 0.5 + (x - cx) * dx + (y - cy) * dy, u = 1 - t;
  const a = fromDoor ? 0 : lane, b = toDoor ? 0 : lane;
  const mx = ay * a + by * b, my = -ax * a - bx * b;
  out.x = cx + u * u * (-ax * 0.5 + ay * a) + 2 * u * t * mx + t * t * (bx * 0.5 + by * b);
  out.y = cy + u * u * (-ay * 0.5 - ax * a) + 2 * u * t * my + t * t * (by * 0.5 - bx * b);
  out.dx = u * ax + t * bx;
  out.dy = u * ay + t * by;
  if (!out.dx && !out.dy) { out.dx = bx; out.dy = by; }
  return out;
}

// A walker follows a known path. Advance a scratch copy up to the end of the leg.
const ahead = { m: 'walk', pts: null, x: 0, y: 0, i: 0, dx: 0, dy: 0 };

export function walkerPose(s, a, leg, f, out) {
  if (!(f > 0) || leg.cut) return streetPose(a, leg, 0.43, out);
  ahead.x = a.x; ahead.y = a.y; ahead.i = leg.i; ahead.pts = leg.pts;
  ahead.dx = ahead.dy = 0;
  advance(ahead, leg.pts, walkStep(s, a) * f);
  return streetPose(ahead, ahead, 0.43, out);
}

function roadPose(s, v, out) {
  const avenue = s.ave[tileAt(v.x, v.y)];
  return streetPose(v, v, avenue ? (v.passing ? 0.1 : 0.31) : 0.2, out);
}

// A queue can stop a vehicle on the very next tick. Interpolate the two confirmed
// lane positions so the sprite never has to reverse a predicted move.
const from = {};

export function vehiclePose(s, v, out, f = 1) {
  const start = previousRoadPosition(v);
  if (f >= 1 || !start || start.pts !== v.pts || start.roadVer !== s.roadVer ||
      (start.x === v.x && start.y === v.y)) return roadPose(s, v, out);
  if (f <= 0) return roadPose(s, start, out);
  roadPose(s, start, from);
  roadPose(s, v, out);
  out.x = from.x + (out.x - from.x) * f;
  out.y = from.y + (out.y - from.y) * f;
  if (f < 0.5) { out.dx = from.dx; out.dy = from.dy; }
  return out;
}
