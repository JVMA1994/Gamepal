import { annapurna, asonBounds, balkumari, balkumariStop, marketBikes, smallTemple, waterCart } from './asonPath';
import { annapurnaTemple, annapurnaGate, companionTemple } from './asonTemples';
import { timberArcade, flowerShrine } from './asonMarket';
import { cornerHouse } from './janbahalMarket';
import { machindranath, recessedTemple, templeFence } from './janbahalTemples';
import { roseHouse, twinShops } from './janbahalHouse';
import { janbahalBounds, janbahalPagoda, tailorStop } from './janbahalPath';
import { cameraBlocked, canRide, streetRoute } from './avenue';
import { canWalk, ground } from './hill';
import {
  annapurnaView,
  ason,
  heritageStops,
  janbahal,
  maru,
  oldTownLabel,
  squareX,
  squareZ,
} from './oldTown';
import { copperware, gangaBounds, pavilion, stoneTemple } from './gangaPath';
import { landscape } from './district';
import { lakeBounds } from './lakesidePath';
import { jamalBikes, jamalBounds } from './jamalPath';
import { describe, expect, it } from 'vitest';
import { akashBhairav } from './akashBhairav';
import { asonSign } from './indraChowk';
import { afterBishal, bishalBay, newRoadMall } from './sukraShops';
import { sukraScene, sukraVisitors } from './sukraPath';
import { shopWalk } from './shopWalk';

describe('Sukra Path and Indra Chowk scenery', () => {
  const scene = sukraScene();
  it('builds finite triangles for each unique street mesh', () => {
    for (const build of new Set(scene.map((p) => p.build))) {
      const data = build();
      expect(data.length).toBeGreaterThan(0);
      expect(data.length % 33).toBe(0);
      expect(data.every(Number.isFinite)).toBe(true);
    }
  });
  it('keeps the recessed shrine, dress shop, pagoda and twin shops in street order', () => {
    const part = (build: () => Float32Array) => scene.find((p) => p.build === build)!;
    const shrine = part(recessedTemple);
    const corner = part(cornerHouse);
    const temple = part(machindranath);
    const house = part(roseHouse);
    expect(shrine.x).toBeGreaterThan(corner.x);
    expect(shrine.z).toBeGreaterThan(corner.z);
    expect(corner.x).toBeGreaterThan(temple.x);
    expect(temple.x).toBeGreaterThan(house.x);
    expect(Math.cos(temple.yaw)).toBeCloseTo(-1);
    expect(Math.sin(house.yaw)).toBeCloseTo(1);
    for (const [base, detail] of [
      [temple, part(templeFence)],
      [house, part(twinShops)],
    ]) {
      expect(detail).toMatchObject({ x: base.x, y: base.y, z: base.z, yaw: base.yaw });
      expect(detail.range).toBeLessThan(base.range);
    }
  });

  it('faces the mall and temple toward the arcade and keeps the parking bay clear', () => {
    for (const build of [newRoadMall, akashBhairav]) {
      const part = scene.find((p) => p.build === build)!;
      expect(part.z).toBeGreaterThan(-63);
      expect(Math.cos(part.yaw)).toBeCloseTo(-1);
    }
    const arcade = scene.filter((p) => p.build === bishalBay);
    expect(arcade.length).toBe(11);
    for (const bay of arcade) {
      expect(bay.z).toBeLessThan(-63);
      expect(bay.x - 2.5).toBeGreaterThanOrEqual(25);
      expect(Math.cos(bay.yaw)).toBeCloseTo(1);
    }
    expect(afterBishal.map((side) => side.length)).toEqual([10, 10]);
    const sign = scene.find((p) => p.build === asonSign)!;
    expect(Math.sin(sign.yaw)).toBeCloseTo(1);
  });
});

describe('Basantapur to Yogbir Singh Marg', () => {
  const world = (x: number, z: number) => ({ x: x + squareX, z: z + squareZ });
  const shop = heritageStops.find((p) => p.name === copperware.name)!;

  it('keeps all above-ground landscape triangles outside the street and both forks', () => {
    // A cone centred off the street can still cut across the entire carriageway.
    const mesh = landscape();
    const bounds = [...gangaBounds, ...janbahalBounds, ...asonBounds, ...jamalBounds]
      .filter(([, , , z]) => z < 0)
      .concat(lakeBounds);
    for (let i = 0; i < mesh.length; i += 33) {
      const a = i,
        b = i + 11,
        c = i + 22;
      if (Math.max(mesh[a + 1], mesh[b + 1], mesh[c + 1]) <= 0) continue;
      const left = Math.min(mesh[a], mesh[b], mesh[c]) - squareX;
      const right = Math.max(mesh[a], mesh[b], mesh[c]) - squareX;
      const near = Math.min(mesh[a + 2], mesh[b + 2], mesh[c + 2]) - squareZ;
      const far = Math.max(mesh[a + 2], mesh[b + 2], mesh[c + 2]) - squareZ;
      if (bounds.some(([x, z, u, v]) => left <= u && right >= x && near <= v && far >= z))
        throw new Error(`Backdrop intersects street at ${left}–${right}, ${near}–${far}`);
    }
  });
  const shrine = heritageStops.find((p) => p.name === balkumariStop.name)!;
  it('pairs the arcade and shrine across the street and opens between both temples', () => {
    const scene = sukraScene();
    const part = (build: () => Float32Array) => scene.find((item) => item.build === build)!;
    expect(part(timberArcade).x).toBe(part(flowerShrine).x);
    expect(part(timberArcade).z).toBeGreaterThan(-71);
    expect(part(flowerShrine).z).toBeLessThan(-71);
    expect(part(annapurnaTemple)).toMatchObject({ ...annapurna, yaw: 0 });
    expect(part(annapurnaGate)).toMatchObject(annapurna);
    expect(part(companionTemple)).toMatchObject(smallTemple);
    expect(smallTemple.z).toBeGreaterThan(-71);
    expect(annapurna.z).toBeLessThan(-71);
    expect(oldTownLabel(ason)).toBe('Ason Chowk');
    expect(oldTownLabel(shrine)).toBe(shrine.name);
    for (const { x, z } of [annapurna, smallTemple, balkumari, waterCart])
      expect(canWalk(x + squareX, z + squareZ)).toBe(false);
  });

  it('allows a full circuit of Annapurna on foot', () => {
    for (let i = -4.5; i <= 4.5; i += 0.25)
      for (const s of [-4.5, 4.5]) {
        for (const [u, v] of [
          [s, i],
          [i, s],
        ]) {
          const p = world(annapurna.x + u, annapurna.z + v);
          if (!canWalk(p.x, p.z)) throw new Error('Obstructed at ' + [u, v]);
        }
      }
  });
  const tailor = heritageStops.find((p) => p.name === tailorStop.name)!;

  it('lets a rider continue straight from Copperware across the paving change and past the temple', () => {
    expect(shop.lookZ).toBe(shop.z);
    for (const z of [-71, -70.5]) {
      for (let x = copperware.x; x >= -282; x -= 0.125) {
        const p = world(x, z);
        if (!canWalk(p.x, p.z) || !canRide(p.z) || cameraBlocked(p.x, p.z) || ground(p.z, p.x) !== 0.075)
          throw new Error(`Blocked lane or uneven paving at ${x}, ${z}`);
      }
    }
  });

  it('opens the recessed entrance, court and shop approach while keeping the temple locked', () => {
    expect(oldTownLabel(janbahal)).toBe('Janbahal');
    for (const p of [world(-136, -66), world(-154, -78), world(-156, -69), janbahal, tailor]) {
      expect(canWalk(p.x, p.z) && canRide(p.z)).toBe(true);
      expect(ground(p.z, p.x)).toBeCloseTo(0.075);
    }
    for (const p of [
      world(janbahalPagoda.x, janbahalPagoda.z),
      world(-156, -68.5),
      world(-145, -76),
      world(-165, -67),
      world(-282.25, -71),
    ])
      expect(canWalk(p.x, p.z)).toBe(false);
  });

  it('keeps the guide on the carriageway going out and coming back', () => {
    const seam = world(-100.95, -70.64);
    for (const [start, end] of [
      [maru, ason],
      [annapurnaView, maru],
      [tailor, shrine],
      [shrine, ason],
      [ason, annapurnaView],
      [annapurnaView, tailor],
      [maru, tailor],
      [tailor, maru],
      [seam, janbahal],
      [janbahal, tailor],
      [tailor, seam],
      [maru, shop],
      [shop, maru],
    ]) {
      const route = streetRoute(start, end, canWalk);
      expect(route.at(-1)).toBe(end);
      let prev: { x: number; z: number } = start;
      const labels = new Set<string>();
      for (const p of route) {
        const n = Math.ceil(Math.hypot(p.x - prev.x, p.z - prev.z) * 8);
        for (let i = 0; i < n; i++) {
          const x = prev.x + ((p.x - prev.x) * i) / n,
            z = prev.z + ((p.z - prev.z) * i) / n;
          if (!canWalk(x, z) || !canRide(z)) throw new Error(`Blocked at ${x},${z}`);
          const label = oldTownLabel({ x, z });
          labels.add(label);
          if (label === 'Sukra Path') expect(z - squareZ).toBeCloseTo(-63);
        }
        prev = p;
      }
      if (start === maru || end === maru)
        for (const name of ['Ganga Path', 'Sukra Path', 'Indra Chowk', 'Yogbir Singh Marg'])
          expect(labels.has(name)).toBe(true);
    }
  });
  it('leaves both lanes open while protecting the two plinths and rickshaw rank', () => {
    for (const { x, z } of [pavilion, stoneTemple, { x: -62, z: -63 }])
      expect(canWalk(squareX + x, squareZ + z)).toBe(false);
    for (let x = -100; x <= -45; x++)
      for (const z of [-70, -56]) {
        const p = world(x, z);
        expect(canWalk(p.x, p.z)).toBe(true);
      }
  });
});

it('keeps parked motorcycles solid under the camera in Ason and along the Bhotahity row', () => {
  for (const [u, v] of [...marketBikes, ...jamalBikes.slice(3, 10)]) {
    expect(cameraBlocked(squareX + u, squareZ + v)).toBe(false);
    expect(canWalk(squareX + u, squareZ + v)).toBe(false);
  }
});

it('gives shoppers moving routes through Janbahal, Yogbir, Sukra Path and New Road', () => {
  const idle = [];
  for (const [i, home] of sukraVisitors.entries()) {
    if (home.x <= -184 || home.y > 0.44 || home.y === 0.33) continue;
    const route = shopWalk(i, home);
    if (!route) {
      idle.push(home);
      continue;
    }
    const start = route.at(0);
    let moved = 0;
    for (let t = 0; t < 24; t += 0.2) {
      const { x, z } = route.at(t);
      if (!route.clear(x, z)) throw Error('Left walkway at ' + [x - squareX, z - squareZ]);
      moved = Math.max(moved, Math.hypot(x - start.x, z - start.z));
    }
    expect(moved).toBeGreaterThan(0.35);
  }
  expect(idle).toEqual([]);
});
