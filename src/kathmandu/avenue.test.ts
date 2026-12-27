import {
  along,
  roadLength,
  roadPose,
  trafficEnd,
  yatkhaTree,
  yatkhaDog,
  streetStops,
  streetAt,
  course,
  bridge,
} from './dallu';
import { squareX, squareZ, heritageStops, maru, monuments } from './oldTown';
import { describe, it, expect } from 'vitest';
import {
  atSoltini,
  avenueLocation,
  casinoDoor,
  enteringCasino,
  canRide,
  stairStart,
  fenceSpans,
  crossings,
  gateZ,
  palaceZ,
  fountainZ,
  trees,
  treeX,
  circleZ,
  destinations,
  shops,
  streetRoute,
  sprintSpeed,
  lamps,
  beds,
  fountains,
} from './avenue';
import { canWalk, ground, type Point } from './hill';

function checkRoute(from: Point, to: Point) {
  const waypoints = streetRoute(from, to, canWalk);
  expect(waypoints.at(-1)).toEqual(to);
  let a = from,
    distance = 0;
  for (const b of waypoints) {
    const d = Math.hypot(b.x - a.x, b.z - a.z);
    distance += d;
    for (let i = 0; i < d; i += 0.1) {
      const x = a.x + ((b.x - a.x) * i) / d,
        z = a.z + ((b.z - a.z) * i) / d;
      if (!canWalk(x, z)) throw new Error('Route blocked at ' + x + ',' + z);
    }
    a = b;
  }
  return distance;
}
describe('Durbar Marg', () => {
  it('is a straight 30 second sprint from the eastern entrance', () => {
    const [start, finish] = destinations;
    expect(checkRoute(start, finish) / sprintSpeed).toBeCloseTo(30, 0);
    for (let z = start.z; z < finish.z; z += 0.1) expect(canWalk(start.x, z)).toBe(true);
  });
  it('connects the bus stop to Soltini and only enters when moving into the doors', () => {
    checkRoute(destinations[0], casinoDoor);
    expect(avenueLocation(casinoDoor)).toBe('Soltini Casino');
    expect(atSoltini(casinoDoor)).toBe(true);
    expect(atSoltini({ x: -24, z: 291 })).toBe(true);
    expect(atSoltini({ x: 11, z: 313 })).toBe(false);
    const threshold = { x: -13.2, z: casinoDoor.z };
    expect(canWalk(threshold.x, threshold.z)).toBe(true);
    expect(enteringCasino(threshold, -1)).toBe(true);
    expect(enteringCasino(threshold, 0)).toBe(false);
    expect(enteringCasino({ ...threshold, z: 310 }, -1)).toBe(false);
    expect(enteringCasino(casinoDoor, -1)).toBe(false);
  });
  it('allows a rental to reach the door and keeps both staircases on foot', () => {
    for (const p of streetRoute(destinations[0], casinoDoor, canWalk)) expect(canRide(p.z)).toBe(true);
    expect(canRide(-0.01)).toBe(false);
    expect(canRide(stairStart)).toBe(false);
    expect(canRide(gateZ)).toBe(true);
  });
  it('connects every entrance and returns through the gate to the bus', () => {
    for (let i = 0; i < destinations.length; i++)
      checkRoute(destinations[i], destinations[(i + 1) % destinations.length]);
    expect(shops.find((s) => s.sign === 'SOLTINI HOTEL')?.side).toBe(-1);
    expect(ground(palaceZ - 1)).toBeCloseTo(2.24);
  });
  it('places every boutique between the roundabout and the palace gate', () => {
    for (const shop of shops) {
      expect(shop.z).toBeGreaterThan(circleZ);
      expect(shop.z).toBeLessThan(gateZ);
    }
    for (const x of [-27, 27]) checkRoute({ x, z: 250 }, destinations[0]);
    checkRoute({ x: 1.5, z: 0 }, destinations[1]);
  });
  it('routes through the Soltini gate and over the bridge, avoiding the pool', () => {
    expect(canWalk(-24, 300)).toBe(false);
    expect(canWalk(-24, 302)).toBe(true);
    expect(ground(302, -24)).toBeCloseTo(0.35);
    checkRoute({ x: -24, z: 302 }, destinations[1]);
    checkRoute({ x: -24, z: 291 }, destinations[0]);
  });
  it('leaves full crossings through the median and a continuous path past the planters', () => {
    for (const z of fenceSpans) expect(canWalk(0, z)).toBe(false);
    for (const z of crossings.filter((z) => z > circleZ)) {
      for (let x = -12; x <= 12; x += 0.25) expect(canWalk(x, z)).toBe(true);
    }
    for (const side of [-1, 1]) {
      for (const z of trees.filter((z) => z > circleZ)) expect(canWalk(treeX(z) * side, z)).toBe(false);
      for (let z = circleZ + 5; z < gateZ - 1; z += 0.25) expect(canWalk(11.55 * side, z)).toBe(true);
    }
  });
  it('connects the two malls to the new dining and fashion blocks on both sides', () => {
    expect(gateZ - circleZ).toBe(160);
    const blocks = shops.filter((s) => s.z >= 320);
    for (const side of [-1, 1]) {
      const row = blocks.filter((s) => s.side === side);
      expect(row.map((s) => s.z)).toEqual([330, 350, 370, 390]);
      for (const shop of row)
        expect(destinations.find((d) => d.name === shop.name)).toMatchObject({ x: side * 11.55, z: shop.z });
    }
  });
  it('keeps the island, street furniture and gardens solid', () => {
    expect(canWalk(0, circleZ)).toBe(false);
    for (const x of [-7, 7]) expect(canWalk(x, circleZ)).toBe(true);
    for (const z of lamps) expect(canWalk(0, z)).toBe(false);
    for (const b of beds) expect(canWalk(b.x, b.z)).toBe(false);
    for (const x of fountains) expect(canWalk(x, fountainZ)).toBe(false);
  });
});

describe('Basantapur', () => {
  it('links both entries and all landmark approaches back to Swayambhu', () => {
    for (const p of heritageStops) {
      checkRoute(destinations[0], p);
      checkRoute(p, destinations[0]);
    }
    checkRoute({ x: 17, z: 90 }, maru);
    checkRoute({ x: 17, z: 170 }, maru);
    expect(canWalk(45, 118)).toBe(true);
    expect(canWalk(51, 118)).toBe(false);
  });
  it('follows the Dallu bends and gallis in both directions, including each searchable stop', () => {
    const route = streetRoute(destinations[0], maru, canWalk);
    for (const point of course.slice(1, -1)) expect(route).toContainEqual({ x: point.x, z: point.z });
    expect(canWalk(bridge.x + 4.2, bridge.z)).toBe(false);
    for (const p of streetStops) {
      expect(streetAt(p.x, p.z)?.name).toEqual(p.name);
      checkRoute(destinations[0], p);
      checkRoute(p, maru);
      checkRoute(p, destinations[0]);
    }
  });
  it('leaves a continuous riding line through the gallis and both lanes of the river crossing', () => {
    for (let d = 0; d <= roadLength; d += 0.25) {
      const p = along(d);
      if (!canWalk(p.x, p.z) || !canRide(p.z)) throw new Error('Blocked at ' + d);
      if (d < trafficEnd)
        for (const side of [-1, 1]) {
          const lane = roadPose(d, 1.49 * side);
          if (!canWalk(lane.x, lane.z)) throw new Error('Traffic outside the street at ' + d);
        }
    }
    for (const p of [yatkhaDog, yatkhaTree]) expect(canWalk(p.x, p.z)).toBe(false);
    expect(canWalk(6.2, 3.2)).toBe(false);
    expect(canWalk(-6.31, 2.05)).toBe(false);
  });
  it('can resume travel from either side of the narrow lane', () => {
    const target = heritageStops.find((s) => s.name === 'Hanuman Dhoka')!;
    for (const offset of [-0.8, 0.8]) {
      const p = along(streetAt(streetStops[6].x, streetStops[6].z)!.distance, offset);
      checkRoute(p, target);
      checkRoute(p, destinations[0]);
    }
  });
  it('keeps the sacred cores clear and matches the climb to the upper step', () => {
    for (const [x, z] of monuments) expect(canWalk(x + squareX, z + squareZ)).toBe(false);
    expect(canWalk(squareX + 74, squareZ + 163.5)).toBe(true);
    expect(ground(squareZ + 163.5, squareX + 74)).toBeCloseTo(0.075 + 9 * 0.58);
    expect(canWalk(squareX + 92, squareZ + 160)).toBe(true);
  });
});
