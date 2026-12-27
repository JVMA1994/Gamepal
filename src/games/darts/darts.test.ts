import { it, expect } from 'vitest';
import { radial, score, sectors } from './board';
import { capture, launch, sample, impact, sway, darts, distance } from './flight';
import { begin, computer, land } from './engine';

it('places 20 at noon and maps every clockwise sector and ring edge', () => {
  expect(score({ x: 0, y: 0 })).toMatchObject({ points: 50, double: true });
  expect(score({ x: 100, y: 0 }).points).toBe(18);
  expect(score({ x: -80, y: 0 }).points).toBe(11);
  expect(score({ x: 0, y: -168 }).points).toBe(6);
  sectors.forEach((n, i) => {
    for (const [r, points] of [
      [6, 50],
      [6.4, 25],
      [15.8, 25],
      [16, n],
      [98.95, n],
      [99.1, 3 * n],
      [106.99, 3 * n],
      [107.1, n],
      [161.99, n],
      [162.1, n * 2],
      [169.99, n * 2],
      [170.01, 0],
    ]) {
      for (const delta of [-0.49, 0, 0.49]) expect(score(radial(i + delta, r)).points).toBe(points);
    }
  });
});
it('separates sideways setup from upward drift and cancels on return', () => {
  const g = { start: 0, since: 0, anchor: { x: 0, y: 0 }, swiping: false };
  expect(capture(g, { x: 100, y: -3 }, 250)).toEqual({ start: 100, dx: 0, dy: 3, ms: 1 });
  expect(capture(g, { x: 116, y: -142 }, 390)).toEqual({ start: 100, dx: 16, dy: 142, ms: 140 });
  expect(capture(g, { x: 115, y: 8 }, 420).dy).toBe(0);
});
const swipe = { start: 14, dx: -18, dy: 180, ms: 200 },
  stats = darts[0];
it('integrates to the board with gravity and changes pitch in flight', () => {
  const f = launch(swipe, stats, 1);
  const end = impact(f);
  expect(end.x).toBeCloseTo(f.origin.x + f.vx * f.duration);
  expect(end.y).toBeCloseTo(f.origin.y + f.vy * f.duration - 4905 * f.duration ** 2);
  expect(end.z).toBeCloseTo(distance);
  expect(end.vy).toBeLessThan(0);
  expect(sample(f, 0).vy).toBeGreaterThan(0);
  expect(sample(f, 1)).toEqual(end);
});
it('responds independently to all four dart attributes and swipe speed', () => {
  const base = launch(swipe, stats, 0);
  const power = launch(swipe, { ...stats, power: 100 }, 0);
  expect(power.duration).toBeLessThan(base.duration);
  expect(impact(power).y).toBeGreaterThan(impact(base).y);
  expect(launch(swipe, { ...stats, sensitivity: 100 }, 0).vy).toBeGreaterThan(base.vy);
  expect(launch({ ...swipe, ms: 800 }, stats, 0).vy).toBeLessThan(base.vy);
  expect(sway({ ...stats, stability: 100 }, 0).y).toBeLessThan(sway(stats, 0).y);
  expect(launch(swipe, { ...stats, stability: 100 }, 0).jitter).toBe(0);
  const error = (aim: number) => Math.abs(launch(swipe, { ...stats, aim }, 0, 146).offset.x);
  expect(error(100)).toBeLessThan(error(0));
  expect(launch(swipe, stats, 1, 42)).toEqual(launch(swipe, stats, 1, 42));
});
it('gives each local player nine darts, including misses, and handles shared wins', () => {
  for (const count of [2, 3, 4]) {
    let game = begin('sprint', count);
    for (let i = 0; i < count * 9; i++) {
      expect(game.winners).toEqual([]);
      expect(game.turn).toBe(Math.floor(i / 3) % count);
      game = land(game, radial(0, i % 3 === 0 ? 180 : 103)).next;
    }
    expect(game.scores).toEqual(Array(count).fill(360));
    expect(game.winners).toHaveLength(count);
    expect(() => land(game, radial(0, 110))).toThrow();
  }
});
it('rolls back the entire visit when leaving one, overshooting or finishing without a double', () => {
  for (const n of [39, 40, 41]) {
    const m = { ...begin('classic', 2), scores: [n, 501] };
    const a = land(m, radial(0, 124)).next;
    expect(a.scores[0]).toBe(n - 20);
    const b = land(a, radial(0, 125));
    expect(b.bust).toBe(true);
    expect(b.next).toMatchObject({ scores: [n, 501], turn: 1, visit: [] });
    expect(m.scores[0]).toBe(n);
  }
  for (const n of [40, 50]) {
    const m = { ...begin('classic', 2), scores: [n, 501] };
    expect(land(m, radial(0, n === 50 ? 0 : 165)).next.winners).toEqual([0]);
  }
});
it('can finish 501 using the same flight and scoring code at every bot level', () => {
  for (const level of ['Easy', 'Medium', 'Hard'] as const) {
    let game = begin('classic', 2);
    while (!game.winners.length && game.thrown < 800)
      game = land(game, impact(computer(game, level, 158 + game.thrown))).next;
    expect(game.winners).toHaveLength(1);
    expect(game.scores[game.winners[0]]).toBe(0);
  }
});

it('points along the flight tangent and keeps jitter out of board scoring', () => {
  for (const dart of darts) {
    const f = launch(swipe, dart, 1.37, 42);
    const dt = 0.000001;
    for (const fraction of [0.12, 0.44, 0.8]) {
      const t = fraction * f.duration,
        p = sample(f, t),
        a = sample(f, t - dt),
        b = sample(f, t + dt);
      expect(p.vx).toBeCloseTo((b.x - a.x) / (2 * dt), 5);
      expect(p.vy).toBeCloseTo((b.y - a.y) / (2 * dt), 5);
      expect(p.vz).toBeCloseTo((b.z - a.z) / (2 * dt), 5);
    }
    const t = distance / f.vz,
      end = impact(f);
    expect(end.x).toBeCloseTo(f.origin.x + f.vx * t + f.offset.x, 10);
    expect(end.y).toBeCloseTo(f.origin.y + f.vy * t - 4905 * t * t + f.offset.y, 10);
    expect(end.vy).toBeCloseTo(f.vy + f.offset.y / t - 9810 * t, 9);
  }
});
