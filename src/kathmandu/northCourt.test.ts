import { timberHall, ashoka, southMarket } from './maruSouth';
import { describe, it, expect } from 'vitest';
import { canWalk, ground } from './hill';
import { temples } from './maruCourt';
import { streetRoute } from './avenue';
import { maru, kalBhairav, squareX, squareZ, palaceWings } from './oldTown';
import { bhairavWalk, kastha, bhairav, octagon, northLevel, garuda, bell, pillar, bikes } from './northCourt';
import { bhairavMesh, offeringsMesh } from './bhairav';
import { octagonalTemple, greatBell, royalCourt } from './northTemples';
import { durbarFront, pennants } from './durbarFront';

describe('Kal Bhairav and the palace approach', () => {
  it('keeps the white front beyond Shiva Parvati and the bell opposite the back of the shrine', () => {
    const hall = temples.find((t) => t.kind === 'hall')!;
    const lane = 125;
    // Looking down the lane toward decreasing X, the left side has larger Z.
    expect(hall.z - hall.w / 2).toBeGreaterThan(lane);
    for (const [, z, , depth] of palaceWings) expect(z + depth / 2).toBeLessThan(lane);
    expect(bell.lookX).toBeLessThan(hall.x);
    expect(bell.lookZ).toBeGreaterThan(lane);
    expect(octagon.lookZ).toBeGreaterThan(lane);
    expect(bhairav.lookX).toBeLessThan(bell.lookX);
    expect(bhairav.lookZ).toBeLessThan(lane);
    expect(bhairav.x).toBeLessThan(bhairav.lookX);
    for (let x = 50; x > -7; x -= 0.1) {
      expect(canWalk(squareX + x, squareZ + lane)).toBe(true);
      expect(ground(squareZ + lane, squareX + x)).toBeCloseTo(0.075);
    }
    const facade = durbarFront();
    for (let i = 2; i < facade.length; i += 11)
      if (facade[i] >= lane) throw new Error('Palace or lamp extends across the road');
  });
  it('passes the bell and gallery and returns through Yatkha without crossing stalls or steps', () => {
    const walk = bhairavWalk(squareX, squareZ);
    expect(walk.at(-1)).toMatchObject({ x: kalBhairav.x, z: kalBhairav.z, view: -Math.PI / 2 });
    const back = streetRoute(walk.at(-1)!, maru, canWalk);
    expect(back.at(-1)).toBe(maru);
    let prev = { x: maru.x, z: maru.z };
    for (const q of [...walk, ...back]) {
      const n = Math.ceil(Math.hypot(q.x - prev.x, q.z - prev.z) * 20);
      for (let i = 1; i <= n; i++) {
        const x = prev.x + ((q.x - prev.x) * i) / n,
          z = prev.z + ((q.z - prev.z) * i) / n;
        if (!canWalk(x, z) || ground(z, x) > 0.076)
          throw new Error('Blocked at ' + (x - squareX) + ', ' + (z - squareZ));
      }
      prev = q;
    }
  });
  it('leaves a central aisle and solid lamp racks, guardians, vehicles and monuments', () => {
    for (let x = bhairav.x; x <= 1.5; x += 0.1) expect(northLevel(x, bhairav.z)).toBeUndefined();
    for (const [x, z] of [
      [bhairav.lookX, bhairav.lookZ],
      [bell.lookX, bell.lookZ],
      [pillar.x, pillar.z],
      [garuda.lookX, garuda.lookZ],
      ...bikes,
      [-0.38, bhairav.z + 2.29],
      [1.69, bhairav.z - 3.22],
    ])
      expect(northLevel(x, z)).toBe(-1);
  });
  it('climbs all nine octagonal treads into a continuous gallery around a solid core', () => {
    const x = octagon.lookX,
      z = octagon.lookZ;
    for (let j = 0; j < 9; j++) expect(northLevel(x, z - 5.9 + 0.2 * j)).toBeCloseTo(0.19 * (j + 1));
    for (let j = 0; j < 128; j++) {
      const a = (Math.PI * j) / 64;
      expect(northLevel(x + 3.18 * Math.cos(a), z + 3.18 * Math.sin(a))).toBeCloseTo(1.71);
    }
    expect(northLevel(x, z)).toBe(-1);
    expect(northLevel(x + 4.89, z)).toBe(-1);
  });
  it('keeps all four openings into Kasthamandap aligned with the platform and screens', () => {
    const { lookX: x, lookZ: z } = kastha;
    for (const s of [-1, 1]) {
      for (const r of [2, 3, 4, 5.61, 6]) {
        expect(northLevel(x + s * r, z)).toBeCloseTo(0.54);
        expect(northLevel(x, z + s * r)).toBeCloseTo(0.54);
      }
      expect(northLevel(x + s * 2.61, z + 2.61)).toBe(-1);
      expect(northLevel(x + 4, z + s * 5.61)).toBe(-1);
    }
    expect(northLevel(x, z)).toBe(-1);
  });
  it('builds finite triangles for the relief, lamps, court and palace elevations', () => {
    for (const build of [
      bhairavMesh,
      offeringsMesh,
      greatBell,
      octagonalTemple,
      royalCourt,
      durbarFront,
      pennants,
      timberHall,
      ashoka,
      southMarket,
    ]) {
      const data = build();
      expect(data.length).toBeGreaterThan(0);
      expect(data.length % 33).toBe(0);
      expect(data.every(Number.isFinite)).toBe(true);
    }
  });
});
