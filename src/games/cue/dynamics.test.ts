import { describe, expect, it } from 'vitest';
import { preview } from './aim';
import { cloth, friction, radius, slide, still, strike, travel, type Motion } from './dynamics';
import { ball, rack } from './frame';
import { Shot } from './physics';

for (const game of ['pool', 'snooker'] as const)
  describe(game + ' sphere motion', () => {
    const r = radius(game);
    const energy = (m: Motion) =>
      0.5 * (m.vx ** 2 + m.vy ** 2) + 0.2 * r * r * (m.wx ** 2 + m.wy ** 2 + m.wz ** 2);
    const frame = { ...rack(game), balls: [ball(0, 200, 250)] };
    const level = { angle: 0, power: 0.42, spin: { x: 0, y: 0 } };
    it('converts the cue impulse to speed and caps radial tip displacement at half a radius', () => {
      const { mass, cue } = cloth[game];
      expect(strike(game, level).vx).toBeCloseTo((2 * (0.18 + 3.84 * 0.42)) / (1 + mass / cue), 10);
      const edge = strike(game, { ...level, spin: { x: 0.6, y: -0.8 } });
      const capped = strike(game, { ...level, spin: { x: 3, y: -4 } });
      for (const k of Object.keys(edge) as (keyof Motion)[]) expect(edge[k]).toBeCloseTo(capped[k], 10);
      expect(r * Math.hypot(edge.wx, edge.wy, edge.wz)).toBeCloseTo(1.25 * Math.hypot(edge.vx, edge.vy), 10);
    });
    it('reaches the analytical rolling velocity with draw, centre, natural roll and excess follow', () => {
      for (const surface of [-1, 0, 1, 2]) {
        const m = { ...still(), vx: 1, wy: surface / r };
        const t = (2 * Math.abs(1 - surface)) / (7 * 0.2 * 9.81);
        const d = travel(m, game, t);
        expect(m.vx).toBeCloseTo((5 + 2 * surface) / 7, 10);
        expect(m.wy * r).toBeCloseTo(m.vx, 10);
        expect(d.dx).toBeCloseTo(((1 + m.vx) * t) / 2, 10);
        expect(d.ay * r).toBeCloseTo(((surface + m.vx) * t) / 2, 10);
      }
    });
    it('splits a skid, roll and full stop without time-step drift or reversing spin', () => {
      const m = { ...still(), vx: 1.2, vy: -0.4, wx: 0.7 / r, wy: -0.8 / r, wz: -2 / r },
        ref = { ...m };
      const d = travel(ref, game, 20);
      const sum = { dx: 0, dy: 0, ax: 0, ay: 0, az: 0 };
      for (let i = 0; i < 2000; i++) {
        const step = travel(m, game, 0.01);
        for (const k of Object.keys(sum) as Array<keyof typeof sum>) sum[k] += step[k];
      }
      for (const k of Object.keys(sum) as Array<keyof typeof sum>) expect(sum[k]).toBeCloseTo(d[k], 8);
      expect(energy(m)).toBe(0);
    });
    it('moves a skidding white farther than it rotates and reaches the same roll in Planck', () => {
      const shot = new Shot(frame, level),
        v = strike(game, level).vx;
      shot.advance(0.1);
      const b = shot.result.balls[0];
      expect(((b.x - 200) * cloth[game].length) / 1000).toBeCloseTo(0.1 * v - 0.005 * slide, 7);
      expect(b.rotation![1]).toBeCloseTo(Math.sin((0.005 * 2.5 * slide) / (2 * r)), 7);
    });
    it('transfers side spin and throw without adding energy or changing total momentum', () => {
      const a = { ...still(), wz: 10 },
        b = { ...still(), vx: 1 };
      const before = energy(a) + energy(b);
      friction(a, b, r, 1, 0, 1);
      expect(b.vy).toBeGreaterThan(0);
      expect(b.wz).toBeLessThan(0);
      expect(a.vy + b.vy).toBeCloseTo(0, 12);
      expect(a.vx + b.vx).toBeCloseTo(1, 12);
      expect(energy(a) + energy(b)).toBeLessThan(before);
    });
    it('curves symmetrically with elevation and predicts the actual first ball', () => {
      for (const side of [-1, 1]) {
        const spin = { x: side, y: 0 },
          s = { ...level, elevation: 14, spin };
        const straight = preview(frame, { ...level, spin });
        const curve = preview(frame, s);
        expect((straight.y - 250) * side).toBeLessThan(0);
        expect((curve.y - 250) * side).toBeGreaterThan(0);
        const object = ball(8, 800, 250 + (curve.y - 250) * 0.65);
        const f = { ...frame, balls: [...frame.balls, object] };
        const guide = preview(f, s);
        expect(guide.hit?.id).toBe(8);
        expect(preview(f, { ...level, spin }).hit).toBeUndefined();
        const shot = new Shot(f, s);
        for (let i = 0; i < 600 && !shot.result.first; i++) shot.advance(1 / 240);
        expect(shot.result.first).toBe(guide.hit?.id);
        expect(shot.result.balls[0].y).toBeCloseTo(guide.y, 0);
      }
    });
    it('ends a soft guide at the stopping point', () => {
      const s = { ...level, power: 0.04 };
      const guide = preview(frame, s),
        shot = new Shot(frame, s);
      for (let i = 0; i < 50 && !shot.done; i++) shot.advance(0.1);
      expect(shot.done).toBe(true);
      expect(guide.short).toBe(true);
      expect(shot.result.balls[0].x).toBeCloseTo(guide.x, 6);
    });
  });
