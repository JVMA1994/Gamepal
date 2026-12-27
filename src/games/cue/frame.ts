import type { Rotation } from './roll';
// Coordinates are in cloth units. Ball 0 is always the cue ball.
// In snooker 2..7 are colours worth their ID and 8..22 are individual reds.
export const rules = {
  pool: { id: 'rosie-eight-ball-v1', label: '8-ball pool', radius: 11.3, pocket: 22 },
  snooker: { id: 'rosie-snooker-v1', label: 'Snooker', radius: 7.6, pocket: 12.8 },
} as const;
export type Game = keyof typeof rules;
export type Point = { x: number; y: number };
export type Ball = Point & { id: number; rotation?: Rotation };
export type Stroke = { angle: number; power: number; spin: Point; elevation?: number };
export type Result = { balls: Ball[]; first?: number; potted: number[]; rail: boolean };
type Group = 'Solids' | 'Stripes';
export type Frame = {
  game: Game;
  balls: Ball[];
  turn: 0 | 1;
  scores: [number, number];
  winner?: 0 | 1;
  shots: number;
  group?: Group;
  colour: boolean;
  hand: boolean;
  message: string;
};
export const pockets = [0, 500].flatMap((y) => [0, 500, 1000].map((x) => ({ x, y })));
export const colours = ['White', 'Red', 'Yellow', 'Green', 'Brown', 'Blue', 'Pink', 'Black'];
export const paint = ['#ffffff', '#df2537', '#ffce26', '#14b24e', '#975032', '#3077ef', '#ff91b3', '#191827'];
const poolPaint = [
  '#fffdf5',
  '#ffc51e',
  '#3065e1',
  '#ee3036',
  '#9b46cb',
  '#ff8621',
  '#16af66',
  '#991c2a',
  '#171621',
];
export const ink = (game: Game, id: number) =>
  game === 'pool' ? poolPaint[id > 8 ? id - 8 : id] : paint[id > 7 ? 1 : id];
export const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
export const ball = (id: number, x: number, y: number): Ball => ({ id, x, y });
export const spots = [
  ball(2, 205, 332),
  ball(3, 205, 168),
  ball(4, 205, 250),
  ball(5, 500, 250),
  ball(6, 750, 250),
  ball(7, 910, 250),
];
export function rack(game: Game): Frame {
  const pool = game === 'pool',
    r = rules[game].radius;
  const balls = pool ? [ball(0, 243, 250)] : [ball(0, 162, 200), ...spots.map((b) => ({ ...b }))];
  const ids = [1, 10, 3, 12, 8, 6, 7, 14, 4, 11, 9, 5, 13, 15, 2];
  let k = 0;
  for (let row = 0; row < 5; row++)
    for (let i = 0; i <= row; i++) {
      balls.push(
        ball(
          pool ? ids[k] : 8 + k,
          (pool ? 750 : 767) + row * Math.sqrt(3) * (r + 0.02),
          250 + (i - row / 2) * (2 * r + 0.04),
        ),
      );
      k++;
    }
  return {
    game,
    balls,
    scores: [0, 0],
    shots: 0,
    turn: 0,
    hand: true,
    colour: false,
    message: pool ? 'Break from behind the line' : 'Break from the D',
  };
}
const groupOf = (id: number): Group => (id < 8 ? 'Solids' : 'Stripes');
const other = (g: Group) => (g === 'Solids' ? 'Stripes' : 'Solids');
export const groupFor = (f: Frame, seat: number) => (seat === 0 || !f.group ? f.group : other(f.group));
const reds = (balls: Ball[]) => balls.some((b) => b.id >= 8);
export function target(f: Frame) {
  if (f.game === 'pool') {
    const group = groupFor(f, f.turn);
    return !group
      ? 'Open table'
      : f.balls.some((b) => b.id && b.id !== 8 && groupOf(b.id) === group)
        ? group
        : '8 ball';
  }
  return f.colour
    ? 'Colour'
    : reds(f.balls)
      ? 'Red'
      : colours[Math.min(...f.balls.filter((b) => b.id).map((b) => b.id))];
}
export function legal(f: Frame, id: number) {
  if (!id) return false;
  const on = target(f);
  if (f.game === 'pool') return id === 8 ? on === '8 ball' : on === 'Open table' || on === groupOf(id);
  return on === 'Red' ? id >= 8 : id < 8 && (on === 'Colour' || on === colours[id]);
}
function free(game: Game, balls: Ball[], p: Point) {
  const { radius: r, pocket } = rules[game];
  return (
    p.x >= r &&
    p.x <= 1000 - r &&
    p.y >= r &&
    p.y <= 500 - r &&
    pockets.every((q) => distance(p, q) > pocket + 1) &&
    balls.every((b) => distance(p, b) >= 2 * r + 0.1)
  );
}
export function canPlace(f: Frame, p: Point) {
  return (
    f.hand &&
    free(
      f.game,
      f.balls.filter((b) => b.id),
      p,
    ) &&
    (f.game === 'pool' ? f.shots > 0 || p.x <= 250 : p.x <= 205 && distance(p, { x: 205, y: 250 }) <= 82)
  );
}
export function place(f: Frame, p: Point): Frame {
  return canPlace(f, p) ? { ...f, balls: [ball(0, p.x, p.y), ...f.balls.filter((b) => b.id)] } : f;
}
function restore(f: Frame, id: number) {
  const home = id === 8 ? ball(8, 750, 250) : spots[id - 2];
  const options = id === 8 ? [home] : [home, ...spots.slice().reverse()];
  let point = options.find((p) => free(f.game, f.balls, p));
  for (const sign of [1, -1]) {
    for (let n = 1; !point && n <= 1000; n++) {
      const q = ball(id, home.x + sign * n, home.y);
      if (free(f.game, f.balls, q)) point = q;
    }
  }
  if (!point) throw Error('No free spot');
  f.balls.push({ ...point, id });
}
function inHand(f: Frame) {
  f.balls = f.balls.filter((b) => b.id);
  f.hand = true;
  const p = f.game === 'pool' ? ball(0, 230, 250) : ball(0, 162, 200);
  if (canPlace(f, p)) return place(f, p);
  for (let x = 16; x < 990; x += 8)
    for (let y = 14; y < 490; y += 8) if (canPlace(f, { x, y })) return place(f, { x, y });
  throw Error('No space for cue');
}
export function settle(f: Frame, shot: Result): Frame {
  if (f.winner !== undefined) return f;
  const { potted, first, rail } = shot,
    scratch = potted.includes(0),
    pots = potted.filter(Boolean);
  const me = f.turn,
    them = me === 0 ? 1 : 0;
  const next: Frame = {
    ...f,
    // Pool numbers face up between strokes so both players can read them.
    balls: shot.balls.map((b) => (f.game === 'pool' && b.id ? ball(b.id, b.x, b.y) : b)),
    scores: [...f.scores],
    turn: them,
    hand: false,
    shots: f.shots + 1,
    message: 'Miss',
  };
  let foul = scratch ? 'Scratch' : !first ? 'No contact' : !legal(f, first) ? 'Wrong first ball' : '';
  if (f.game === 'pool') {
    const opening = f.shots === 0;
    if (!foul && !pots.length && !rail) foul = 'No rail after contact';
    if (pots.includes(8)) {
      if (opening) restore(next, 8);
      else {
        next.winner = !foul && target(f) === '8 ball' ? me : them;
        next.message = next.winner === me ? '8 ball pocketed' : foul || 'Early 8 ball';
        return next;
      }
    }
    const made = pots.filter((id) => id !== 8);
    if (!foul && !opening && !f.group && made.length)
      next.group = me ? other(groupOf(made[0])) : groupOf(made[0]);
    if (next.group)
      for (const i of [0, 1])
        next.scores[i] =
          7 - next.balls.filter((b) => b.id && b.id !== 8 && groupOf(b.id) === groupFor(next, i)).length;
    if (foul) {
      next.message = foul + ' · Ball in hand';
      return inHand(next);
    }
    if (opening ? pots.length : made.some((id) => groupOf(id) === groupFor(next, me))) {
      next.turn = me;
      next.message = opening ? 'Open table · Shoot again' : 'Pot · Shoot again';
    }
    return next;
  }
  const on = target(f),
    final = on === 'Black',
    value = (id: number) => (id >= 8 ? 1 : id);
  if (
    !foul &&
    (pots.some((id) => !legal(f, id)) ||
      (on !== 'Red' && (pots.length > 1 || pots.some((id) => id !== first))))
  )
    foul = 'Wrong pot';
  const points = foul
    ? Math.max(4, colours.indexOf(on), value(first || 0), ...pots.map(value))
    : pots.reduce((sum, id) => sum + value(id), 0);
  next.scores[foul ? them : me] += points;
  next.colour = false;
  if (foul) next.message = foul + ' · Opponent +' + points;
  else if (points) {
    next.turn = me;
    next.colour = on === 'Red';
    next.message = 'Pot +' + points;
  }
  if (final && points) {
    if (next.scores[0] !== next.scores[1]) {
      next.winner = next.scores[0] > next.scores[1] ? 0 : 1;
      return next;
    }
    next.balls = next.balls.filter((b) => b.id !== 7 && b.id !== 0);
    restore(next, 7);
    next.turn = them;
    next.message = 'Tie · Re-spotted black';
    return inHand(next);
  }
  if (f.colour || foul) for (const id of pots.filter((i) => i < 8).sort((a, b) => b - a)) restore(next, id);
  return scratch ? inHand(next) : next;
}
