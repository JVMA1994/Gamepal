import { promenades, stroller } from './courtLife';
import { describe, expect, it } from 'vitest';
import { courtWalk, tourFrom } from './courtWalk';
import { canWalk, center, leftCourt, summitPath, type Point } from './hill';
import { precinct, rearRim, rightRim } from './summit';

function checkWalk(start: Point, route: Point[]) {
  let a = start;
  for (const b of route) {
    const n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / 0.08));
    for (let j = 1; j <= n; j++) {
      const x = a.x + ((b.x - a.x) * j) / n,
        z = a.z + ((b.z - a.z) * j) / n;
      expect(canWalk(x, z), `blocked at ${x}, ${z - center}`).toBe(true);
    }
    a = b;
  }
}

describe('Swayambhu outer courtyard', () => {
  it('follows the shop lanes, shrine garden and art market back to the stair landing', () => {
    const entrance = { x: 1.48, z: center + 26 };
    for (const start of [entrance, leftCourt]) {
      const path = tourFrom(start);
      expect(path.at(-1)).toMatchObject(entrance);
      expect(path.some((p) => p.x < -23 && p.z < center - 19)).toBe(true);
      expect(path.some((p) => p.x > 24 && p.z > center + 5)).toBe(true);
      checkWalk(start, path);
    }
    checkWalk(entrance, [...courtWalk].reverse());
  });
  it('keeps the perimeter closed and leaves a path back from each market', () => {
    expect(canWalk(rightRim, center)).toBe(false);
    expect(canWalk(0, center + rearRim)).toBe(false);
    for (const [x, z] of [
      [-31, -24],
      [-15, -28],
      [7, -32],
      [27, 12],
      [23, -1],
    ]) {
      const start = { x, z: center + z };
      const route = summitPath(start, courtWalk[0]);
      expect(route.at(-1)).toEqual(courtWalk[0]);
      checkWalk(start, route);
    }
  });
  it('keeps strolling visitors out of the stalls and shrines', () => {
    for (const [i, [x, z, ex, ez]] of promenades.entries()) {
      checkWalk({ x, z: center + z }, [{ x: ex, z: center + ez }]);
      for (let t = 0; t < 32; t += 0.25) {
        const q = stroller(i, t);
        expect(canWalk(q.x, center + q.z)).toBe(true);
      }
    }
  });
  it('keeps ground footprints separate', () => {
    const overlaps = [];
    for (const [i, a] of precinct.entries())
      for (const b of precinct.slice(0, i))
        if (Math.abs(a.x - b.x) < (a.w + b.w) / 2 - 0.001 && Math.abs(a.z - b.z) < (a.d + b.d) / 2 - 0.001)
          overlaps.push([a, b]);
    expect(overlaps).toEqual([]);
  });
});
