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

it('lets two pedestrians step aside for a bicycle, then return to their line', () => {
  const flow = new StreetContact();
  const p = { x: 0, z: -3 };
  const tick = (i: number) => {
    flow.begin(i / 30, p, true);
    return [-1, 1].map((side) =>
      flow.walker(
        'shop' + side,
        (t) => ({ x: side * 0.43, z: -t, yaw: Math.PI }),
        true,
        () => true,
      ),
    );
  };
  for (let i = 0; i <= 30; i++) {
    tick(i);
    expect(flow.allows(p, 0, p.z + 0.17)).toBe(true);
    p.z += 0.17;
  }
  p.z = 5;
  for (let i = 31; i <= 60; i++) tick(i);
  expect(tick(61)[0].x).toBeCloseTo(-0.43);
});

it('keeps a walker out of a wall when bumped head on', () => {
  const flow = new StreetContact();
  const p = { x: 0, z: 0 };
  for (let i = 0; i < 34; i++) {
    flow.begin(i / 30, p, true);
    const q = flow.walker(
      'wall',
      (t) => ({ x: 0, z: 2 - t, yaw: Math.PI }),
      true,
      (x) => x <= 0,
    );
    expect(q.x).toBeLessThanOrEqual(0);
  }
  expect(flow.allows(p, 0, 0.6)).toBe(true);
});

it.each([
  [1.3, 3.44],
  [0.44, 0.55],
  [0.29, 0],
])('clears an idle player for a blocked actor of radius %s', (radius, length) => {
  const flow = new StreetContact();
  const p = { x: 0, z: 7 };
  for (let i = 0; i < 200; i++) {
    const next = flow.yieldStep(p, true, (x) => x <= 0);
    if (next) Object.assign(p, next);
    flow.begin(i / 30, p, true);
    const q = flow.follow('actor', (t) => ({ x: 0, z: t * 4, yaw: 0 }), radius, length);
    if (i < 40) expect(p.x).toBe(0);
    if (i === 199) expect(q.z).toBeGreaterThan(8);
  }
  expect(p.x).toBeLessThan(-radius);
});

it('walks diagonally for someone in sight and stays straight when approached from behind', () => {
  for (const z of [-2, 2]) {
    const flow = new StreetContact();
    const tick = (t: number) => {
      flow.begin(t, { x: -0.15, z });
      return flow.walker('lane', (time) => ({ x: 0, z: time, yaw: 0 }), true, () => true);
    };
    const start = tick(0);
    const q = tick(0.2);
    expect(q.z).toBeCloseTo(0.2);
    expect(q.x).toBeCloseTo(z > 0 ? 0.2 : 0);
    expect(q.yaw).toBeCloseTo(Math.atan2(q.x - start.x, q.z - start.z));
    expect(q.stride).toBeGreaterThan(0);
  }
});

it('holds the passing line until the player is clear', () => {
  const flow = new StreetContact();
  const line = (t: number) => ({ x: t, z: 0, yaw: Math.PI / 2 });
  let previous = 0;
  for (let i = 0; i <= 96; i++) {
    flow.begin(i / 30, { x: 3.3, z: -0.3 });
    const q = flow.walker('passing', line, false, () => true);
    expect(q.z).toBeGreaterThanOrEqual(previous - 0.00001);
    previous = q.z;
  }
  expect(previous).toBeCloseTo(0.82);
});
