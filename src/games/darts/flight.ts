import type { Point } from './board';
export type Stats = { power: number; sensitivity: number; stability: number; aim: number };
export const darts = [
  { name: 'Brass', color: '#ffbb4d', power: 65, sensitivity: 60, stability: 76, aim: 79 },
  { name: 'Jade', color: '#4ce5b7', power: 43, sensitivity: 81, stability: 98, aim: 91 },
  { name: 'Ruby', color: '#ff5a67', power: 96, sensitivity: 94, stability: 55, aim: 72 },
] as const;
export const distance = 2370,
  gravity = 9810;
export type Swipe = { start: number; dx: number; dy: number; ms: number };
const limit = (v: number, n: number) => Math.min(n, Math.max(-n, v));
export function sway(stats: Stats, seconds: number) {
  const amount = 0.7 + (100 - stats.stability) * 0.14;
  return { x: amount * Math.sin(2.8 * seconds), y: amount * Math.cos(3.67 * seconds) };
}
// Box-Muller pair from two deterministic uniform samples. No random state in the engine.
export function scatter(seed: number) {
  const uniform = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const r = Math.sqrt(-2 * Math.log(1 - uniform())),
    a = uniform() * Math.PI * 2;
  return { x: r * Math.cos(a), y: r * Math.sin(a) };
}
export function launch(s: Swipe, stats: Stats, seconds: number, seed?: number) {
  const bob = sway(stats, seconds);
  const origin = { x: s.start + bob.x, y: -69 + bob.y };
  const vz = 7600 + stats.power * 30,
    duration = distance / vz;
  const gain = 6.5 + stats.sensitivity * 0.039;
  // A quick flick adds lift, but a slow, held throw remains controllable.
  const quick = Math.min(1, s.dy / Math.max(40, s.ms));
  const vx = limit(s.dx, 320) * 4.05,
    vy = Math.min(2650, Math.max(0, s.dy * gain * (1 + 0.045 * quick)));
  const noise = seed === undefined ? { x: 0, y: 0 } : scatter(seed);
  const sigma = 0.9 + (100 - stats.aim) * 0.16;
  return {
    origin,
    vx,
    vy,
    vz,
    duration,
    offset: { x: noise.x * sigma, y: noise.y * sigma },
    jitter: (100 - stats.stability) * 0.07,
    phase: seconds,
  };
}
export type Flight = ReturnType<typeof launch>;
export function sample(f: Flight, time: number) {
  const t = Math.max(0, Math.min(time, f.duration)),
    u = t / f.duration;
  // Fade the wobble and its derivative to zero at launch and impact.
  const wave = f.jitter * Math.sin(Math.PI * u) ** 2;
  const slope = f.jitter * Math.PI * Math.sin(2 * Math.PI * u);
  const a = 15 * u + f.phase,
    b = 17 * u + f.phase;
  const vx = f.vx + f.offset.x / f.duration,
    vy = f.vy + f.offset.y / f.duration;
  return {
    x: f.origin.x + vx * t + wave * Math.sin(a),
    y: f.origin.y + vy * t - gravity * t * t * 0.5 + wave * Math.cos(b),
    z: f.vz * t,
    vx: vx + (slope * Math.sin(a) + 15 * wave * Math.cos(a)) / f.duration,
    vy: vy - gravity * t + (slope * Math.cos(b) - 17 * wave * Math.sin(b)) / f.duration,
    vz: f.vz,
  };
}
export const impact = (f: Flight) => sample(f, f.duration);

// Gesture coordinates use the same units as the board, with screen y down.
export type Gesture = { anchor: Point; start: number; since: number; swiping: boolean };
export function capture(g: Gesture, p: Point, now: number) {
  const dx = p.x - g.anchor.x,
    dy = g.anchor.y - p.y;
  if (!g.swiping && dy < 9) {
    g.start = limit(g.start + dx, 178);
    g.anchor = { x: p.x, y: Math.max(g.anchor.y, p.y) };
    g.since = now;
  } else g.swiping = true;
  return {
    start: g.start,
    dx: p.x - g.anchor.x,
    dy: Math.max(0, g.anchor.y - p.y),
    ms: Math.max(1, now - g.since),
  };
}
