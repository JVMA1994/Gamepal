import { describe, expect, it } from 'vitest';
import { canWalk, ground, type Point } from './hill';
import { streetRoute } from './avenue';
import { maru, squareX, squareZ } from './oldTown';
import { templeWalk, temples, courtLevel, cabs, shades, bull, trident, incense, awning } from './maruCourt';
import { templeMesh } from './temples';

describe('Yatkha entrance and Maju Dega gallery', () => {
  it('reaches the market, climbs each tread, and has a clear return to the lane', () => {
    const tour = templeWalk(squareX, squareZ);
    const gallery = tour.at(-1)!;
    expect(ground(gallery.z, gallery.x)).toBeCloseTo(0.075 + 9 * 0.58);
    const back = streetRoute(gallery, maru, canWalk);
    expect(back.at(-1)).toEqual(maru);
    let last: Point = maru,
      height = 0.075;
    for (const q of [...tour, ...back]) {
      const samples = Math.ceil(Math.hypot(q.x - last.x, q.z - last.z) * 20);
      for (let j = 1; j <= samples; j++) {
        const x = last.x + ((q.x - last.x) * j) / samples,
          z = last.z + ((q.z - last.z) * j) / samples;
        expect(canWalk(x, z)).toBe(true);
        const y = ground(z, x);
        expect(Math.abs(y - height)).toBeLessThan(0.2);
        height = y;
      }
      last = q;
    }
    expect(height).toBeCloseTo(0.075);
  });
  it('keeps stalls, offering stands and the columns solid while leaving a passage around the shrine', () => {
    for (const [x, z] of [
      ...cabs,
      ...shades,
      bull,
      trident,
      incense,
      awning,
      [74.784, 164.08],
      [74, 168],
      [74, 177],
    ])
      expect(courtLevel(x, z)).toBe(-1);
    for (const s of [-1, 1])
      for (let k = -3; k <= 3; k++) {
        expect(courtLevel(74 + k, 168 + s * 3)).toBeCloseTo(5.22);
        expect(courtLevel(74 + s * 3, 168 + k)).toBeCloseTo(5.22);
      }
  });
  it('matches stair approaches to the four raised entrances and keeps every mesh finite', () => {
    for (const t of temples) {
      const mesh = templeMesh(t);
      expect(mesh.length % 33).toBe(0);
      expect(mesh.every(Number.isFinite)).toBe(true);
      if (!t.stair) continue;
      const front = (t.face * Math.PI) / 2;
      const at = (v: number) => courtLevel(t.x + Math.sin(front) * v, t.z + Math.cos(front) * v);
      expect(at(t.d / 2 + 0.1)).toBe(0);
      expect(at(t.d / 2 - t.levels * t.run + 0.02)).toBeCloseTo(t.levels * t.rise);
    }
  });
});
