import { expect, it } from 'vitest';
import { trafficAt, trafficLength } from './dallu';

it('turns left into the bus park, rounds the island and rejoins Dallu without despawning', () => {
  expect(trafficAt(-5).z).toBeCloseTo(19);
  expect(trafficAt(10).x).toBeLessThan(-10);
  expect(trafficAt(10).z).toBeGreaterThan(11);
  expect(trafficAt(40).x).toBeLessThan(-39);
  expect(trafficAt(64).z).toBeLessThan(11);
  expect(trafficAt(100).z).toBeGreaterThan(14);
  let gap = 0;
  for (let d = 0; d <= trafficLength; d += 0.2) {
    const a = trafficAt(d),
      b = trafficAt(d + 0.2);
    gap = Math.max(gap, Math.hypot(b.x - a.x, b.z - a.z));
    if (a.x < -33) expect(Math.hypot(a.x + 38, a.z - 11)).toBeGreaterThan(1.8);
  }
  expect(gap).toBeLessThan(0.35);
});
