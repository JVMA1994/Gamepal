import { describe, expect, it } from 'vitest';
import {
  allWheels,
  canWalk,
  center,
  galleries,
  sanctuaries,
  spinNearby,
  stupaCamera,
  tau,
  top,
  wheels,
  wheelsPerGallery,
} from './hill';
import { gildedShrine } from './gildedShrine';
import { stupa } from './temple';
import { vajra } from './statues';
import { bronzeWheel, gallery } from './wheelGallery';

describe('Swayambhu stupa', () => {
  it('keeps the rotating drums apart and out of all nine shrines', () => {
    expect(sanctuaries).toHaveLength(9);
    expect(wheels).toHaveLength(96);
    for (const [i, w] of wheels.entries()) {
      const next = wheels[(i + 1) % wheels.length];
      expect(Math.hypot(w.x - next.x, w.z - next.z)).toBeGreaterThan(0.346);
      const bay = galleries[Math.floor(i / wheelsPerGallery)];
      expect(w.angle).toBeGreaterThan(bay.start);
      expect(w.angle).toBeLessThan(bay.end);
      for (const q of sanctuaries) {
        const x = w.x - q.x,
          z = w.z - center - q.z;
        const u = x * Math.cos(q.angle) - z * Math.sin(q.angle);
        const d = x * Math.sin(q.angle) + z * Math.cos(q.angle);
        expect(Math.max(Math.abs(u), Math.abs(d))).toBeGreaterThan(1.16);
      }
    }
  });
  it('turns every drum once on a continuous lap past the twin doors', () => {
    const speeds = allWheels.map(() => 0),
      touching = allWheels.map(() => false);
    let count = 0;
    for (let i = 0; i <= 512; i++) {
      const a = (-tau * i) / 512,
        p = { x: 11.72 * Math.sin(a), z: center + 11.72 * Math.cos(a) };
      expect(canWalk(p.x, p.z)).toBe(true);
      count += spinNearby(p, speeds, touching);
    }
    expect(count).toBe(96);
    expect(speeds.filter((v) => v > 0)).toHaveLength(96);
  });
  it('frames the pinnacle and the nearest plinth throughout the orbit', () => {
    for (let i = 0; i <= 24; i++) {
      const c = stupaCamera((i * tau) / 24, i / 24);
      const r = Math.hypot(c.x, c.z - center);
      for (const pitch of [Math.atan2(c.y - top, r - 11), Math.atan2(c.y - top - 23.7, r)])
        expect(Math.abs(pitch - c.tilt)).toBeLessThan(Math.atan(1 / 1.34));
    }
  });
  it('builds finite triangle buffers for both gallery widths and every gilded mesh', () => {
    for (const data of [
      stupa(),
      gildedShrine(),
      bronzeWheel(),
      vajra(),
      ...galleries.slice(0, 2).map((q) => gallery(q.end - q.start)),
    ]) {
      expect(data.length).toBeGreaterThan(0);
      expect(data.length % 33).toBe(0);
      expect(data.every(Number.isFinite)).toBe(true);
    }
  });
});
