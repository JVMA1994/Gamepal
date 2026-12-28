import { expect, it } from 'vitest';
import { indoorStep, type IndoorPose } from './indoor';

const spawn = (): IndoorPose => ({ x: 0, z: 0, angle: Math.PI / 2, tilt: 0.5, yaw: Math.PI, stride: 0 });

it('steers independently of a temporary look and follows again on release', () => {
  const p = spawn();
  indoorStep(p, 0, -1, 0.05, 4, () => true, true, true, 0.17);
  expect(p.angle).toBe(Math.PI / 2);
  expect(p.z).toBeCloseTo(-0.2);
  expect(p.x).toBeCloseTo(0);
  for (let i = 0; i < 20; i++) indoorStep(p, 0, 0, 0.05, 4, () => true, true, false, 0.17);
  expect(p.angle).toBeCloseTo(0);
  expect(p.tilt).toBeCloseTo(0.17);
});

it('keeps unlocked movement camera-relative and only pedals the distance travelled', () => {
  const p = spawn();
  p.bike = 'city';
  indoorStep(p, 0, -1, 0.05, 4, () => true, false, false, 0.17);
  expect(p.x).toBeCloseTo(-0.35);
  expect(p.stride).toBe(0);
  indoorStep(p, 0, -1, 0.05, 4, () => false, false, false, 0.17);
  expect(p.travel).toBeCloseTo(0.35);
  expect(p.angle).toBe(Math.PI / 2);
});
