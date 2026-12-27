import { rightMarket, rightLodge, rightShops } from './gangaRight';
import { juddhaShamsher } from './juddha';
import { newRoadShops, potteryRow, newRoadBazaar, newRoadJunction } from './newRoad';
import { pasal } from './pasal';
import { marketHouses, marketEnd } from './marketHouses';
import { nautalleDurbar } from './nautalle';
import { describe, expect, it } from 'vitest';
import { canWalk, ground } from './hill';
import { streetRoute } from './avenue';
import { maru, whiteDurbar, market, heritageStops, squareX, squareZ } from './oldTown';
import { garuda, kastha } from './northCourt';
import { temples } from './maruCourt';
import { marketWalk, displays, terrace, wares, kumari, tower } from './gangaPath';
import { marketBase, canopy, craftDisplay } from './craftMarket';
import { palaceSide, kumariGhar } from './gangaBuildings';

describe('White Durbar and Ganga Path', () => {
  it('aligns Garuda with the stepped temple and the hall beyond it', () => {
    const temple = temples.find((t) => t.x === garuda.lookX && t.roofs === 3)!;
    expect(whiteDurbar.lookZ - squareZ).toBeLessThan(garuda.lookZ);
    expect(garuda.lookZ).toBeLessThan(temple.z - temple.d / 2);
    expect(kastha.lookZ).toBeGreaterThan(temple.z + temple.d / 2);
  });
  it('walks from the gate, rounds the palace corner, climbs the market lip and returns', () => {
    const walk = marketWalk(squareX, squareZ);
    expect(walk.at(-1)).toMatchObject({ x: market.x, z: market.z });
    const start = streetRoute(maru, whiteDurbar, canWalk),
      end = streetRoute(market, maru, canWalk);
    expect(start.at(-1)).toBe(whiteDurbar);
    expect(end.at(-1)).toBe(maru);
    let last = { x: maru.x, z: maru.z },
      level = ground(last.z, last.x);
    for (const p of [...start, ...walk, ...end]) {
      const n = Math.ceil(Math.hypot(p.x - last.x, p.z - last.z) * 20);
      for (let i = 1; i <= n; i++) {
        const x = last.x + ((p.x - last.x) * i) / n,
          z = last.z + ((p.z - last.z) * i) / n;
        if (!canWalk(x, z) || Math.abs(ground(z, x) - level) > 0.136)
          throw Error('Check path at ' + [x - squareX, z - squareZ]);
        level = ground(z, x);
      }
      last = p;
    }
    for (const site of heritageStops.filter((s) => [tower.name, kumari.name].includes(s.name)))
      expect(streetRoute(market, site, canWalk).at(-1)).toBe(site);
  });
  it('keeps booths solid, both aisles open and the raised red paving level', () => {
    for (const { x, z } of displays) expect(canWalk(squareX + x, squareZ + z)).toBe(false);
    for (const x of [125, 132]) {
      for (let z = terrace.start; z <= terrace.end; z++) {
        expect(canWalk(squareX + x, squareZ + z)).toBe(true);
        expect(ground(squareZ + z, squareX + x)).toBeCloseTo(0.345);
      }
      expect(ground(squareZ + terrace.end + 0.15, squareX + x)).toBeCloseTo(0.21);
      expect(ground(squareZ + terrace.end + 0.4, squareX + x)).toBeCloseTo(0.075);
    }
  });
  it('builds finite triangles for the New Road frontage, shalik and shop displays', () => {
    const kinds = new Set([...rightShops, ...newRoadShops].map((shop) => shop.kind));
    for (const build of [
      rightMarket,
      rightLodge,
      potteryRow,
      newRoadBazaar,
      newRoadJunction,
      juddhaShamsher,
      ...Array.from(kinds, (kind) => () => pasal(kind)),
    ]) {
      const mesh = build();
      expect(mesh.length).toBeGreaterThan(0);
      expect(mesh.length % 33).toBe(0);
      expect(mesh.every(Number.isFinite)).toBe(true);
    }
  });
  it('builds finite triangles for the palace, tower, market houses and every craft', () => {
    for (const mesh of [
      palaceSide,
      nautalleDurbar,
      kumariGhar,
      marketHouses,
      marketEnd,
      marketBase,
      () => canopy(true),
      ...wares.map((k) => () => craftDisplay(k)),
    ]) {
      const v = mesh();
      expect(v.length).toBeGreaterThan(0);
      expect(v.length % 33).toBe(0);
      expect(v.every(Number.isFinite)).toBe(true);
    }
  });
});
