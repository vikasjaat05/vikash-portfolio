export interface Point {
  x: number;
  y: number;
}

/**
 * Smooth path through points going top to bottom. Each segment leaves and enters
 * vertically, which gives the soft S-curves of the reference line. When two points share
 * an x value the segment gets a sideways wiggle so it never turns into a dead straight line.
 * Segments listed in `loops` (index of the segment's end point) get a curl halfway down,
 * like the hand-drawn loops of the reference line.
 */
export function buildSmoothPath(points: Point[], wiggle = 60, loops: number[] = []): string {
  if (points.length === 0) return "";
  const f = (n: number) => n.toFixed(1);
  let d = `M ${f(points[0].x)} ${f(points[0].y)}`;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    const dy = b.y - a.y;
    if (loops.includes(i) && dy > 160) {
      const r = Math.min(64, dy * 0.16);
      const k = r * 0.5523;
      const bx = (a.x + b.x) / 2;
      const by = a.y + dy * 0.55;
      const cy = by - r;
      // in: arrive at the bottom of the curl moving right
      d += ` C ${f(a.x)} ${f(a.y + (by - a.y) * 0.55)} ${f(bx - r * 2)} ${f(by)} ${f(bx)} ${f(by)}`;
      // one full turn (right side up, over the top, down the left side)
      d += ` C ${f(bx + k)} ${f(by)} ${f(bx + r)} ${f(cy + k)} ${f(bx + r)} ${f(cy)}`;
      d += ` C ${f(bx + r)} ${f(cy - k)} ${f(bx + k)} ${f(cy - r)} ${f(bx)} ${f(cy - r)}`;
      d += ` C ${f(bx - k)} ${f(cy - r)} ${f(bx - r)} ${f(cy - k)} ${f(bx - r)} ${f(cy)}`;
      d += ` C ${f(bx - r)} ${f(cy + k)} ${f(bx - k)} ${f(by)} ${f(bx)} ${f(by)}`;
      // out: carry on down to the next step
      d += ` C ${f(bx + r * 2)} ${f(by)} ${f(b.x)} ${f(b.y - (b.y - by) * 0.55)} ${f(b.x)} ${f(b.y)}`;
      continue;
    }
    const sameX = Math.abs(a.x - b.x) < 8;
    const side = i % 2 === 0 ? 1 : -1;
    const c1x = sameX ? a.x + wiggle * side : a.x;
    const c2x = sameX ? b.x - wiggle * side : b.x;
    d += ` C ${c1x.toFixed(1)} ${(a.y + dy * 0.55).toFixed(1)} ${c2x.toFixed(1)} ${(b.y - dy * 0.55).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
  }
  return d;
}

export interface PathSamples {
  total: number;
  lengths: Float32Array;
  ys: Float32Array;
}

/** Samples a rendered path so a target y can be turned into a drawn length quickly. */
export function samplePath(path: SVGPathElement, count = 600): PathSamples {
  const total = path.getTotalLength();
  const lengths = new Float32Array(count + 1);
  const ys = new Float32Array(count + 1);
  let maxY = -Infinity;
  for (let i = 0; i <= count; i++) {
    const len = (total * i) / count;
    const pt = path.getPointAtLength(len);
    maxY = Math.max(maxY, pt.y);
    lengths[i] = len;
    ys[i] = maxY;
  }
  return { total, lengths, ys };
}

/** Length along the path at which the line first reaches the given y. */
export function lengthAtY(samples: PathSamples, y: number): number {
  const { ys, lengths } = samples;
  if (y <= ys[0]) return 0;
  if (y >= ys[ys.length - 1]) return samples.total;
  let lo = 0;
  let hi = ys.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (ys[mid] < y) lo = mid;
    else hi = mid;
  }
  const span = ys[hi] - ys[lo] || 1;
  return lengths[lo] + ((y - ys[lo]) / span) * (lengths[hi] - lengths[lo]);
}

/** Line in the viewport (fraction of its height) where the drawing tip sits. */
export const DRAW_LINE = 0.62;
