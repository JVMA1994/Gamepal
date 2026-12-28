import { it, expect } from 'vitest';
import { route, length, narrow } from './route';
import { canWalk } from '../../kathmandu/hill';
import { canRide } from '../../kathmandu/avenue';
it('allows the Swayambhu junction through to the roundabout but excludes the paving', () => {
  for (let x = -37; x <= 3; x += 0.25)
    for (const z of [8.5, 11, 13.5]) expect(canWalk(x, z) && canRide(z, x, false, true)).toBe(true);
  for (const [x, z] of [
    [5, 11],
    [0, 7],
    [-5, 15],
  ])
    expect(canRide(z, x, false, true)).toBe(false);
});
it('keeps the running lanes on walkable streets through both markets', () => {
  for (const s of [0, -1, 1])
    for (let d = 0; d < length; d += 0.1) {
      const { x, z } = route(d, 1, d >= narrow ? s * 0.5 : s);
      if (!canWalk(x, z)) throw Error('Blocked lane ' + s + ' at ' + d);
    }
});
