import { grabCue } from './pull';
import { axes, roll, upright } from './roll';

import { describe, it, expect } from 'vitest';
import {
  rack,
  ball,
  canPlace,
  distance,
  place,
  rules,
  settle,
  target,
  type Frame,
  type Stroke,
} from './frame';
import { trace, plan, positionWhite } from './aim';
import { Shot } from './physics';
function score(f: Frame, first: number, potted: number[], rail = true) {
  return settle(f, { balls: f.balls.filter((b) => !potted.includes(b.id)), potted, first, rail });
}
function play(f: Frame, s: Stroke, hz = 60) {
  const shot = new Shot(f, s);
  for (let i = 0; i < hz * 10 && !shot.done; i++) shot.advance(1 / hz);
  expect(shot.done).toBe(true);
  return shot.result;
}
describe('Rosie · shared cloth', () => {
  for (const game of ['pool', 'snooker'] as const) {
    it(game + ' breaks cleanly with identical results at 30 and 120 Hz', () => {
      const f = rack(game),
        s = plan(f, 'Hard');
      expect(f.balls.length).toBe(game === 'pool' ? 16 : 22);
      for (const b of f.balls)
        for (const q of f.balls)
          if (q !== b) expect(distance(b, q)).toBeGreaterThanOrEqual(2 * rules[game].radius);
      const a = play(f, s, 30);
      expect(a).toEqual(play(f, s, 120));
      expect(a.first).toBe(trace(f, s.angle).hit?.id);
      expect(a.first).toBeTruthy();
      expect(settle(f, a).message).not.toMatch(/contact|Scratch|Wrong/);
      expect(f).toEqual(rack(game));
    });
    it(game + ' computer can play a complete frame', () => {
      let f = rack(game);
      while (f.winner === undefined && f.shots < 180) {
        f = positionWhite(f);
        f = settle(f, play(f, plan(f, 'Hard'), 30));
        expect(f.balls.every((b) => Number.isFinite(b.x + b.y))).toBe(true);
        if (f.winner === undefined) expect(f.balls.filter((b) => !b.id)).toHaveLength(1);
      }
      expect(f.winner).toBeDefined();
    });
  }
  it('allows a clear white only in the correct placement area', () => {
    const f = rack('snooker');
    expect(canPlace(f, { x: 166, y: 235 })).toBe(true);
    expect(canPlace(f, { x: 205, y: 250 })).toBe(false);
    expect(canPlace(f, { x: 215, y: 225 })).toBe(false);
    expect(canPlace(f, { x: 98, y: 250 })).toBe(false);
    const p = rack('pool');
    expect(place(p, { x: 300, y: 180 })).toBe(p);
    expect(canPlace({ ...p, shots: 3 }, { x: 300, y: 180 })).toBe(true);
    expect(canPlace({ ...p, hand: false }, { x: 130, y: 120 })).toBe(false);
  });
  it('draw pulls back and follow carries forward after a full hit', () => {
    const f = { ...rack('pool'), balls: [ball(0, 300, 250), ball(1, 435, 250)] };
    const x = (y: number) => play(f, { angle: 0, power: 0.36, spin: { x: 0, y } }).balls[0].x;
    expect(x(1)).toBeLessThan(x(0) - 20);
    expect(x(-1)).toBeGreaterThan(x(0) + 20);
  });
  it('side spin changes a rail rebound and centre pots are captured', () => {
    const f = { ...rack('pool'), balls: [ball(0, 300, 120)] };
    const shot = (x: number) => play(f, { angle: -Math.PI / 2, power: 0.21, spin: { x, y: 0 } });
    expect(Math.abs(shot(1).balls[0].x - shot(-1).balls[0].x)).toBeGreaterThan(20);
    f.balls[0].x = 500;
    expect(shot(0).potted).toEqual([0]);
  });
});
describe('Rosie · eight ball', () => {
  it('keeps an open break, assigns the first legal group and credits opposing balls', () => {
    let f = score(rack('pool'), 1, [1]);
    expect(f.turn).toBe(0);
    expect(f.group).toBeUndefined();
    f = score(f, 10, [10, 2]);
    expect(f.scores).toEqual([1, 2]);
    expect(f.group).toBe('Stripes');
    f = score(f, 3, []);
    expect(f.turn).toBe(1);
    expect(f.hand).toBe(true);
    expect(target(f)).toBe('Solids');
  });
  it('spots the eight on a break and gives ball in hand for missing the rail', () => {
    const f = score(rack('pool'), 1, [8]);
    expect(f.winner).toBeUndefined();
    expect(f.balls.filter((b) => b.id === 8)).toHaveLength(1);
    expect(score(f, 2, [], false).hand).toBe(true);
  });
  it('requires separate shots for the last group ball and eight and penalises scratches', () => {
    const f = score({ ...rack('pool'), shots: 1 }, 1, [1, 2, 3, 4, 5, 6]);
    expect(score(f, 7, [7, 8]).winner).toBe(1);
    const last = score(f, 7, [7]);
    expect(target(last)).toBe('8 ball');
    expect(score(last, 8, [0, 8]).winner).toBe(1);
    expect(score(last, 8, [8]).winner).toBe(0);
  });
});
describe('Rosie · snooker', () => {
  it('restores colours, awards multiple reds and a scratch foul', () => {
    let f = score(rack('snooker'), 9, [8, 9]);
    expect(target(f)).toBe('Colour');
    f = score(f, 7, [7]);
    expect(f.scores).toEqual([9, 0]);
    expect(f.balls.some((b) => b.id === 7)).toBe(true);
    f = score(f, 7, [0, 7]);
    expect(f.scores).toEqual([9, 7]);
    expect(f.hand).toBe(true);
    expect(f.balls.find((b) => !b.id)).toBeDefined();
  });
  it('plays a final colour before clearing yellow through black', () => {
    let f = rack('snooker');
    f.balls = f.balls.filter((b) => b.id <= 8);
    f = score(f, 8, [8]);
    f = score(f, 7, [7]);
    expect(target(f)).toBe('Yellow');
    for (let i = 2; i <= 7; i++) f = score(f, i, [i]);
    expect(f.winner).toBe(0);
    expect(f.scores).toEqual([35, 0]);
  });
  it('resolves ties on a re-spotted black', () => {
    const f = rack('snooker');
    f.scores = [0, 7];
    f.balls = f.balls.filter((b) => !b.id || b.id === 7);
    const tie = score(f, 7, [7]);
    expect(tie.winner).toBeUndefined();
    expect(tie.hand).toBe(true);
    expect(target(tie)).toBe('Black');
    expect(score(tie, 7, [7]).winner).toBe(1);
  });
});

describe('Cue control and rolling', () => {
  it('locks the pull to the shaft, ignores sideways drift and cancels near the tip', () => {
    const white = { x: 300, y: 150 };
    const power = grabCue({ x: 186, y: 150 }, white, 0, 1)!;
    expect(power({ x: 186, y: 182 })).toBe(0);
    expect(power({ x: 95, y: 160 })).toBeCloseTo(0.5);
    expect(power({ x: -20, y: 180 })).toBe(1);
    expect(power({ x: 185, y: 150 })).toBe(0);
    expect(grabCue({ x: 370, y: 150 }, white, 0, 1)).toBeUndefined();
    expect(grabCue({ x: 186, y: 96 }, white, 0, 1)).toBeUndefined();
    expect(grabCue({ x: 300, y: 207 }, white, -Math.PI / 2, 0.4)!({ x: 297, y: 300 })).toBe(1);
  });
  it('rolls a quarter turn then reverses along the same path', () => {
    const right = roll(upright, Math.PI / 2, 0, 0);
    expect(axes(right)[2][0]).toBeCloseTo(1);
    expect(axes(roll(right, -Math.PI / 2, 0, 0))[2][2]).toBeCloseTo(1);
  });
  it('rotates the cue and object balls in the simulation with no change in radius', () => {
    const shot = new Shot(rack('pool'), { angle: 0, power: 1, spin: { x: 0.7, y: -0.3 } });
    shot.advance(0.075);
    const white = shot.result.balls[0];
    expect(white.rotation).toBeDefined();
    expect(Math.hypot(...white.rotation!)).toBeCloseTo(1, 8);
    for (let i = 0; i < 4; i++) shot.advance(0.1);
    expect(shot.result.balls.filter((b) => b.rotation).length).toBeGreaterThan(2);
  });
  it('pots a snooker ball in the corner or centre but rejects a near miss', () => {
    const snooker = rack('snooker');
    const pot = (x: number, angle: number) =>
      play({ ...snooker, balls: [ball(0, x, 120)] }, { angle, power: 0.18, spin: { x: 0, y: 0 } }).potted;
    expect(pot(500, -Math.PI / 2)).toEqual([0]);
    expect(pot(512, -Math.PI / 2)).toEqual([]);
    expect(pot(120, (-3 * Math.PI) / 4)).toEqual([0]);
  });
});
