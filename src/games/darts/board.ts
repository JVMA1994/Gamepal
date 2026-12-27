// Coordinates in millimetres relative to the centre of the bull, positive y up.
export type Point = { x: number; y: number };
export const sectors = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5] as const;
export const rings = [6.35, 15.9, 99, 107, 162, 170] as const;
export const step = Math.PI / 10;
export function radial(index: number, radius: number): Point {
  return { x: radius * Math.sin(index * step), y: radius * Math.cos(index * step) };
}
export function score(p: Point) {
  const r = Math.hypot(p.x, p.y);
  const [inner, outer, tripleIn, tripleOut, doubleIn, doubleOut] = rings;
  if (r <= inner) return { label: 'Bull', points: 50, double: true };
  if (r <= outer) return { label: 'Outer bull', points: 25, double: false };
  if (!(r <= doubleOut)) return { label: 'Miss', points: 0, double: false };
  const i = (Math.floor(Math.atan2(p.x, p.y) / step + 0.5) + 20) % 20;
  const n = sectors[i],
    double = r >= doubleIn,
    triple = r >= tripleIn && r <= tripleOut;
  return { label: (double ? 'D' : triple ? 'T' : '') + n, points: n * (double ? 2 : triple ? 3 : 1), double };
}
export type Hit = ReturnType<typeof score>;
