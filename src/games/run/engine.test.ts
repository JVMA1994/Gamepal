import { it, expect } from 'vitest';
import { runner, input, step, actions, remaining, speed } from './engine';
import { length } from './route';
it('runs out, back, then out again with time to react in both directions', () => {
  const r = runner(77);
  r.phase = 'playing';
  const seen = new Set<string>();
  for (let frame = 0; frame < 50000 && r.turns < 3 && r.phase === 'playing'; frame++) {
    const t = remaining(r) / speed(r);
    if (t < 0.55) {
      seen.add(r.kind);
      const a = actions[r.kind];
      if (a === 'Dodge') {
        if (r.lane === r.blocked) input(r, r.lane > 0 ? 'Left' : 'Right');
      } else input(r, a);
    }
    step(r, 1 / 60);
    if (frame === 3500) expect(speed(r)).toBe(5.5);
  }
  expect(r.total).toBeGreaterThanOrEqual(length * 3);
  expect(speed(r)).toBe(10);
  expect(seen.size).toBe(7);
});
it('requires sliding below the goat and dodging people even when airborne', () => {
  for (const kind of ['Goat', 'Shopper', 'Pottery'] as const) {
    const r = runner(11);
    r.phase = 'playing';
    r.kind = kind;
    r.at = 2;
    input(r, kind === 'Pottery' ? 'Slide' : 'Jump');
    for (let i = 0; i < 30; i++) step(r, 1 / 60);
    expect(r.phase).toBe('caught');
    for (let i = 0; i < 300; i++) step(r, 1 / 60);
    expect(r.phase).toBe('over');
  }
});
it('runs the chase off the steps before play begins', () => {
  const r = runner(5);
  r.phase = 'chase';
  for (let i = 0; i < 60 * 3.1; i++) step(r, 1 / 60);
  expect(r.phase).toBe('playing');
  expect(r.d).toBeGreaterThan(3);
  expect(r.d).toBeLessThan(r.at);
});
