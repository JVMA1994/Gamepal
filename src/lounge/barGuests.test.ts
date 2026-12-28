import { expect, it } from 'vitest';
import { barBeat, barGlass, regulars } from './barGuests';
import { skyGuests, clear, nearby, skyBar, approach } from '../casino/floor';
import { guests, openFloor } from '../rosie/room';

it('keeps the same regulars at both counters and leaves the center aisle open', () => {
  const names = regulars.map((g) => g.name);
  expect(new Set(names).size).toBe(8);
  for (const crowd of [guests, skyGuests]) expect(crowd.map((g) => g.name)).toEqual(names);
  for (const g of guests) expect(openFloor(g.x, g.z)).toBe(false);
  for (const g of skyGuests) expect(clear(g.x, g.z)).toBe(false);
  const p = approach(skyBar);
  expect(clear(p.x, p.z)).toBe(true);
  expect(nearby(p)).toBe(skyBar);
  expect(openFloor(0, -27)).toBe(true);
});

it('pairs toast together and take turns sipping', () => {
  for (let i = 0; i < regulars.length; i += 2) {
    const cycle = Array.from({ length: 120 }, (_, k) => [barBeat(k / 10, i), barBeat(k / 10, i + 1)]);
    expect(
      cycle.every(([a, b]) => a.lift === b.lift && !(a.sip * b.sip) && !(a.lift * (a.sip + b.sip))),
    ).toBe(true);
    expect(cycle.some(([a]) => a.lift === 1)).toBe(true);
    for (const j of [0, 1]) expect(cycle.some((pair) => pair[j].sip === 1)).toBe(true);
  }
});

it('builds finite geometry for every drink', () => {
  for (const drink of new Set(regulars.map((g) => g.drink))) {
    const glass = barGlass(drink);
    expect(glass.length).toBeGreaterThan(0);
    expect(glass.every(Number.isFinite)).toBe(true);
  }
});
