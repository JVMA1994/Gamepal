import { score, radial, sectors, type Point, type Hit } from './board';
import { darts, gravity, launch, scatter } from './flight';
export const rules = {
  sprint: {
    id: 'rosie-nine-darts-v1',
    title: '9 darts',
    start: 0,
    rounds: 3,
    description: 'Highest score after three visits wins. Equal leaders share the win.',
  },
  classic: {
    id: 'rosie-501-v1',
    title: '501',
    start: 501,
    rounds: Infinity,
    description: 'Reach exactly zero on a double or inner bull. Busts undo the whole visit.',
  },
} as const;
export type Mode = keyof typeof rules;
export type Match = {
  mode: Mode;
  scores: number[];
  turn: number;
  round: number;
  visit: Hit[];
  thrown: number;
  winners: number[];
};
export function begin(mode: Mode, count: number): Match {
  if (!Number.isInteger(count) || count < 2 || count > 4) throw new Error('Choose 2–4 players');
  return {
    mode,
    scores: Array(count).fill(rules[mode].start),
    turn: 0,
    round: 1,
    visit: [],
    thrown: 0,
    winners: [],
  };
}
export function land(m: Match, p: Point) {
  if (m.winners.length) throw new Error('Leg complete');
  const hit = score(p),
    visit = [...m.visit, hit],
    scores = [...m.scores],
    me = m.turn;
  const sum = visit.reduce((a, h) => a + h.points, 0);
  const left = scores[me] - hit.points,
    classic = m.mode === 'classic';
  const bust = classic && (left < 0 || left === 1 || (left === 0 && !hit.double));
  scores[me] = classic ? left + (bust ? sum : 0) : scores[me] + hit.points;
  const won = classic && !bust && left === 0;
  const end = bust || visit.length === 3 || won;
  const turn = end ? (me + 1) % scores.length : me;
  const round = m.round + Number(end && turn === 0);
  const winners = won
    ? [me]
    : round > rules[m.mode].rounds
      ? scores.flatMap((v, i) => (v === Math.max(...scores) ? [i] : []))
      : [];
  const next: Match = {
    ...m,
    scores,
    thrown: m.thrown + 1,
    turn: winners.length ? me : turn,
    round: winners.length ? m.round : round,
    visit: end && !winners.length ? [] : visit,
    winners,
  };
  return { next, hit, visit, bust, sum: bust ? 0 : sum };
}
export type Skill = 'Easy' | 'Medium' | 'Hard';
export function target(m: Match) {
  const left = m.scores[m.turn];
  if (m.mode === 'classic') {
    if (left === 50) return { x: 0, y: 0 };
    if (left <= 40 && left % 2 === 0)
      return radial(
        sectors.findIndex((n) => 2 * n === left),
        166,
      );
    if (left <= 60) {
      const n = left > 40 ? left - 40 : 1;
      return radial(
        sectors.findIndex((v) => v === n),
        134,
      );
    }
    if (left === 61) return radial(0, 134);
  }
  return radial(0, 103);
}
// Invert the trajectory for a computer throw and give it a seeded aiming error.
export function computer(m: Match, skill: Skill, seed: number) {
  const p = target(m),
    noise = scatter(seed),
    spread = { Easy: 37, Medium: 21, Hard: 9 }[skill];
  const f = launch({ start: 0, dx: 0, dy: 0, ms: 300 }, darts[0], m.thrown, seed + 17);
  const t = f.duration;
  f.vx = (p.x + noise.x * spread - f.origin.x) / t;
  f.vy = (p.y + noise.y * spread - f.origin.y) / t + (gravity * t) / 2;
  return f;
}
