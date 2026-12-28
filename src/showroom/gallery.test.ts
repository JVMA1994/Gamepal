import { expect, it } from 'vitest';
import { assistantAt, atLift, nearby, clear, lineup, staff } from './gallery';
import { watch, glassCases } from './watches';
import { couture, fittingHead } from './couture';
import { readLook } from '../character/catalog';
import { cabin } from './cabin';
import { vehicle } from './vehicles';
import { hall } from './hall';

it('keeps the main aisle and approaches clear while protecting the desk and displays', () => {
  for (const level of [0, 1, 2, 3] as const) {
    for (let z = 3; z >= -27; z -= 0.2) expect(clear(0, z, level)).toBe(true);
    expect(atLift(0, 3)).toBe(true);
    expect(atLift(0, 0)).toBe(false);
    expect(clear(-5, -0.53, level)).toBe(false);
    for (const p of [...lineup.filter((item) => item.level === level), ...staff])
      expect(clear(p.x, p.z, level)).toBe(false);
    for (const p of lineup) {
      if (p.level !== level) continue;
      const approach = p.x - Math.sign(p.x) * (level === 0 || level === 3 ? 2 : p.bike ? 3 : 4);
      expect(clear(approach, p.z, level)).toBe(true);
      expect(lineup[nearby(approach, p.z, level)]).toBe(p);
    }
  }
});

it('offers help at the counter and beside each sales assistant', () => {
  expect(assistantAt(0, 0)).toBe(-1);
  expect(assistantAt(-5, 0.5)).toBe(0);
  staff.slice(1).forEach(({ x, z }, index) => {
    const visitor = x - Math.sign(x) * 0.82;
    expect(assistantAt(visitor, z)).toBe(index + 1);
    for (const level of [0, 1, 2, 3] as const) expect(clear(visitor, z, level)).toBe(true);
  });
});

it('builds complete finite triangles for each priced display and the gallery', () => {
  const check = (mesh: Float32Array) => {
    expect(mesh.length).toBeGreaterThan(0);
    expect(mesh.length % 33).toBe(0);
    expect(mesh.every(Number.isFinite)).toBe(true);
  };
  for (const floor of [0, 1, 2, 3] as const) check(hall(floor));
  check(glassCases());
  const look = readLook(null);
  const garment = (model: ReturnType<typeof couture>) => {
    expect(model.vertices.every(Number.isFinite)).toBe(true);
    expect(model.vertices.length / 11).toBeLessThan(65536);
    expect(model.indices.every((i) => i < model.vertices.length / 11)).toBe(true);
  };
  garment(fittingHead(look));
  for (const p of lineup) {
    expect(p.price).toBeGreaterThan(0);
    if (p.level === 0) {
      garment(couture(lineup.indexOf(p)));
      garment(couture(lineup.indexOf(p), look));
    } else if (p.level === 3) check(watch(p.watchId));
    else {
      check(vehicle(p, p.bike));
      if (p.level === 1) check(cabin(p));
    }
  }
});
