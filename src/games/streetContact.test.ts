import { expect, it } from 'vitest';
import { StreetContact } from './streetContact';

it('stops a bus nose before a rider, waits, then resumes without skipping', () => {
  const flow = new StreetContact();
  const bus = (time: number) => ({ x: 0, z: time * 8, yaw: 0 });
  const rider = { x: 0, z: 10 };
  function step(t: number) {
    flow.begin(t, rider, true);
    return flow.follow('bus', bus, 1.3, 3.44);
  }
  step(0);
  for (let i = 1; i < 12; i++) step(i / 4);
  const stopped = step(3);
  expect(stopped.waiting).toBe(true);
  expect(stopped.z).toBeGreaterThan(4);
  expect(stopped.z).toBeLessThan(4.5);
  expect(flow.allows(rider, 0, 9.5)).toBe(false);
  expect(flow.allows(rider, 0, 10.1)).toBe(true);
  expect(step(5).z).toBe(stopped.z);
  rider.x = 4;
  expect(step(5.1).z).toBeCloseTo(stopped.z + 0.8);
});
it('keeps a passing pedestrian solid and permits separation after spawning in contact', () => {
  const flow = new StreetContact(),
    p = { x: 0, z: 0 };
  flow.begin(0, p);
  flow.add({ x: 0.9, z: 0 });
  expect(flow.allows(p, 0.2, 0)).toBe(false);
  expect(flow.allows(p, 0, 0.2)).toBe(true);
  expect(flow.allows({ x: 0.3, z: 0 }, 0.2, 0)).toBe(true);
});

it('holds the next vehicle back on a blocked lane', () => {
  const flow = new StreetContact();
  for (let i = 0; i <= 50; i++) {
    flow.begin(i / 10, { x: 0, z: 24 });
    const a = flow.traffic('lane', 0, 2, 26, 5, (t) => ({ x: 0, z: 5 * t, yaw: 0 }), 1, 1.2);
    const b = flow.traffic('lane', 1, 2, 26, 5, (t) => ({ x: 0, z: 13 + 5 * t, yaw: 0 }), 1, 1.2);
    expect(b.z - a.z).toBeGreaterThan(7.9);
    expect(b.z).toBeLessThan(24);
  }
});
