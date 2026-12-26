import { precinct, leftRim, benches, pavilion } from './summit';
import { flights, stairAt, stairPath } from './ascent';
import { describe, expect, it } from 'vitest';
import {
  allWheels,
  pavilionWheels,
  leftCourt,
  summitPath,
  summitClear,
  canWalk,
  center,
  ground,
  rise,
  run,
  spinNearby,
  stepAt,
  steps,
  top,
  wheels,
} from './hill';

describe('Swayambhunath eastern stairs', () => {
  it('connects both lanes to the courtyard across 365 distinct treads', () => {
    expect(stepAt(0)).toBe(0);
    let climbed = 0;
    for (const f of flights) {
      for (let i = 0; i < f.count; i++) {
        const z = -f.start - (i + 0.5) * f.tread;
        const { x } = stairAt(-z);
        expect(stepAt(z)).toBe(++climbed);
        expect(ground(z)).toBeCloseTo(climbed * rise);
        expect(canWalk(x - 2.52, z) && canWalk(x + 2.52, z)).toBe(true);
        expect(canWalk(x, z)).toBe(f.divider === 0);
        expect(canWalk(x + f.width, z)).toBe(false);
      }
      if (f.next > f.end) {
        const z = -(f.end + f.next) / 2;
        expect(stepAt(z)).toBe(climbed);
        expect(canWalk(f.x + f.shift, z)).toBe(true);
      }
    }
    expect(climbed).toBe(steps);
    expect(stairAt(run).x).toBeCloseTo(0);
    expect(steps).toBe(365);
    expect(ground(-run - 1)).toBe(top);
    expect(canWalk(0, center)).toBe(false);
    expect(canWalk(0, center + 20)).toBe(false);
  });

  it('keeps both guided routes inside the bends and clear of the two central altars', () => {
    for (const side of [-1, 1]) {
      const up = stairPath(5, side, true);
      expect(stairPath(-run - 1, side, false)).toEqual([...up].reverse());
      for (let i = 1; i < up.length; i++) {
        const a = up[i - 1],
          b = up[i];
        for (let j = 0; j <= 30; j++) {
          const t = j / 30;
          expect(canWalk(a.x + (b.x - a.x) * t, a.z + (b.z - a.z) * t)).toBe(true);
        }
      }
    }
  });

  it('spins each wheel on approach and permits another pass after moving away', () => {
    const speeds = allWheels.map(() => 0);
    const touching = allWheels.map(() => false);
    for (const [i, w] of wheels.entries()) {
      const p = { x: 11.72 * Math.sin(w.angle), z: center + 11.72 * Math.cos(w.angle) };
      expect(canWalk(p.x, p.z)).toBe(true);
      spinNearby(p, speeds, touching);
      expect(touching[i]).toBe(true);
      expect(speeds[i]).toBeGreaterThan(0);
      expect(spinNearby(p, speeds, touching)).toBe(0);
    }
    expect(speeds.slice(0, wheels.length).every((speed) => speed > 0)).toBe(true);
    const a = wheels[0].angle;
    expect(
      spinNearby({ x: 11.72 * Math.sin(a), z: center + 11.72 * Math.cos(a) }, speeds, touching),
    ).toBeGreaterThan(0);
  });
});

describe('Swayambhu left courtyard', () => {
  const point = (x: number, z: number) => ({ x, z: center + z });
  it('connects both stair lanes, the shop fronts, bell alley and the wheel circuit in both directions', () => {
    const stops = [
      point(1.48, 26),
      leftCourt,
      point(-29.4, 14.8),
      point(-34.4, 7.3),
      point(-21, 5.35),
      point(-11.72, 0),
      point(-20, -5),
      point(-1.48, 26),
    ];
    for (const route of [stops, [...stops].reverse()]) {
      for (let i = 1; i < route.length; i++) {
        let a = route[i - 1];
        const path = summitPath(a, route[i]);
        expect(path.at(-1)).toEqual(route[i]);
        for (const b of path) {
          const n = Math.ceil(Math.hypot(a.x - b.x, a.z - b.z) / 0.08);
          for (let j = 1; j <= n; j++)
            expect(canWalk(a.x + ((b.x - a.x) * j) / n, a.z + ((b.z - a.z) * j) / n)).toBe(true);
          a = b;
        }
      }
    }
  });
  it('keeps the terrace edge and every plinth solid, with room for the camera above a bench', () => {
    expect(canWalk(leftRim, center)).toBe(false);
    for (const a of precinct) expect(canWalk(a.x, center + a.z)).toBe(false);
    expect(summitClear(benches[0].x, center + benches[0].z, true)).toBe(true);
    expect(summitClear(pavilion.x, center + pavilion.z, true)).toBe(false);
    for (let i = 0; i < 360; i++)
      expect(canWalk(14 * Math.sin((i * Math.PI) / 180), center + 14 * Math.cos((i * Math.PI) / 180))).toBe(
        true,
      );
  });
  it('reaches the pavilion wheels from the paths without retriggering or turning the main ring', () => {
    const speeds = allWheels.map(() => 0),
      touching = allWheels.map(() => false);
    for (const w of pavilionWheels) {
      const p = { x: w.x + 0.99 * Math.sin(w.angle), z: w.z + 0.99 * Math.cos(w.angle) };
      expect(canWalk(p.x, p.z)).toBe(true);
      spinNearby(p, speeds, touching);
      expect(spinNearby(p, speeds, touching)).toBe(0);
    }
    expect(speeds.slice(0, wheels.length).every((s) => s === 0)).toBe(true);
    expect(speeds.slice(wheels.length).filter((s) => s > 0)).toHaveLength(34);
  });
});
