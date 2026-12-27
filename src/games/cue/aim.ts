import {
  cloth,
  friction,
  radius,
  restitution,
  rollingTime,
  skidTime,
  still,
  strike,
  travel,
} from './dynamics';
import {
  rules,
  legal,
  place,
  pockets,
  distance,
  type Frame,
  type Ball,
  type Point,
  type Stroke,
} from './frame';

export function trace(f: Frame, angle: number, cue: Point = f.balls.find((b) => !b.id)!) {
  const r = rules[f.game].radius;
  const x = Math.cos(angle),
    y = Math.sin(angle);
  let length = Math.max(
    0,
    Math.min(
      x ? (x > 0 ? 1000 - r - cue.x : r - cue.x) / x : Infinity,
      y ? (y > 0 ? 500 - r - cue.y : r - cue.y) / y : Infinity,
    ),
  );
  let hit: Ball | undefined;
  for (const b of f.balls) {
    if (!b.id) continue;
    const u = b.x - cue.x,
      v = b.y - cue.y,
      along = u * x + v * y,
      cross = u * y - v * x;
    if (along <= 0 || Math.abs(cross) >= 2 * r) continue;
    const t = Math.max(0, along - Math.sqrt(4 * r * r - cross * cross));
    if (t < length) {
      length = t;
      hit = b;
    }
  }
  return { x: cue.x + x * length, y: cue.y + y * length, hit };
}
// Only the skid can curve. Trace short chords there and one ray for the roll.
// Stop at the first contact or at the actual range of an underpowered stroke.
export function preview(f: Frame, stroke: Stroke) {
  const game = f.game,
    units = 1000 / cloth[game].length;
  const m = strike(game, stroke),
    skid = skidTime(m, game);
  const count = stroke.elevation && stroke.spin.x ? Math.ceil(skid * 60) : 1;
  let from: Point = f.balls.find((b) => !b.id)!;
  const path = [from];
  for (let i = 0; i <= count; i++) {
    const before = { ...m };
    const dt = i < count ? skid / count : rollingTime(m, game);
    const { dx, dy } = travel(m, game, dt);
    const length = Math.hypot(dx, dy) * units;
    if (!length) continue;
    const end = trace(f, Math.atan2(dy, dx), from);
    const range = distance(from, end);
    if (range <= length) {
      path.push(end);
      let out: Point | undefined;
      if (end.hit) {
        // Recover arrival speed and residual spin at contact, including throw.
        let lo = 0,
          hi = dt;
        for (let j = 0; j < 16; j++) {
          const mid = (lo + hi) / 2,
            d = travel({ ...before }, game, mid);
          if (Math.hypot(d.dx, d.dy) * units < range) lo = mid;
          else hi = mid;
        }
        travel(before, game, lo);
        const angle = angleTo(end, end.hit),
          nx = Math.cos(angle),
          ny = Math.sin(angle);
        const normal = ((1 + restitution.ball) * Math.max(0, before.vx * nx + before.vy * ny)) / 2;
        const obj = { ...still(), vx: nx * normal, vy: ny * normal };
        friction(before, obj, radius(game), nx, ny, normal);
        const speed = Math.hypot(obj.vx, obj.vy);
        if (speed) out = { x: obj.vx / speed, y: obj.vy / speed };
      }
      return { ...end, path, out, short: false };
    }
    from = { x: from.x + dx * units, y: from.y + dy * units };
    path.push(from);
  }
  return { ...from, path, hit: undefined, out: undefined, short: true };
}

export type Skill = 'Easy' | 'Medium' | 'Hard';
export const angleTo = (a: Point, b: Point) => Math.atan2(b.y - a.y, b.x - a.x);
// Aim at the centre of the opening accessible to the centre of the ball.
// Shallow approaches to a corner otherwise meet the rail before the pocket.
function mouth(f: Frame, p: Point) {
  if (f.game === 'pool') return p;
  const inset = rules[f.game].radius;
  return { x: p.x + Math.sign(500 - p.x) * inset, y: p.y + Math.sign(250 - p.y) * inset };
}
// Use the pocket line to choose a ball-in-hand position for the computer.
export function positionWhite(f: Frame): Frame {
  if (!f.hand || !f.shots) return f;
  let best = f,
    quality = -Infinity;
  for (const b of f.balls) {
    if (!legal(f, b.id)) continue;
    for (const p of pockets) {
      const angle = angleTo(b, mouth(f, p));
      for (const back of [152, 82]) {
        const next = place(f, { x: b.x - back * Math.cos(angle), y: b.y - back * Math.sin(angle) });
        if (next === f || trace(next, angle).hit !== b) continue;
        const score = -distance(p, b) + back * 0.2;
        if (score > quality) {
          quality = score;
          best = next;
        }
      }
    }
  }
  return best;
}
export function plan(f: Frame, level: Skill): Stroke {
  const cue = f.balls.find((b) => !b.id)!,
    r = rules[f.game].radius;
  const spin = { x: 0, y: 0 };
  if (!f.shots) return { angle: f.game === 'pool' ? 0 : angleTo(cue, { x: 790, y: 226 }), power: 0.94, spin };
  let best = -Infinity,
    angle = 0,
    power = 0.44;
  for (const b of f.balls) {
    if (!legal(f, b.id)) continue;
    const direct = angleTo(cue, b),
      len = distance(cue, b);
    const score = (trace(f, direct).hit === b ? 0 : -1500) - len;
    if (score > best) {
      best = score;
      angle = direct;
      power = 0.59;
    }
    for (const p of pockets) {
      const out = angleTo(b, mouth(f, p)),
        dx = Math.cos(out),
        dy = Math.sin(out);
      const ghost = { x: b.x - 2 * r * dx, y: b.y - 2 * r * dy };
      if (ghost.x < r || ghost.x > 1000 - r || ghost.y < r || ghost.y > 500 - r) continue;
      const a = angleTo(cue, ghost),
        cut = Math.cos(a - out);
      if (cut < 0.43 || trace(f, a).hit !== b) continue;
      const run = distance(b, p);
      if (
        f.balls.some((q) => {
          const u = q.x - b.x,
            v = q.y - b.y,
            t = u * dx + v * dy;
          return q.id && q !== b && t > 0 && t < run && Math.abs(u * dy - v * dx) < 2 * r;
        })
      )
        continue;
      const rating = 3500 + cut * 800 - run - len;
      if (rating > best) {
        best = rating;
        angle = a;
        power = Math.min(0.85, 0.22 + 0.00033 * len + (0.00037 * run) / cut);
      }
    }
  }
  const spread =
    f.game === 'pool'
      ? { Easy: 0.024, Medium: 0.013, Hard: 0.002 }
      : { Easy: 0.008, Medium: 0.0035, Hard: 0.00065 };
  const error = spread[level] * Math.sin(145.8 * f.shots + cue.x * 1.15);
  return { angle: angle + error, power, spin };
}
