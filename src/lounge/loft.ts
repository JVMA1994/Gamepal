import type { V, VillageMesh } from './mesh';
const tau = 2 * Math.PI;
export type Section = [x: number, bottom: number, top: number, halfWidth: number];

// Loft a sequence of rounded cross sections along the wheelbase.
// Cardinal interpolation gives the shoulders a continuous contour.
export function body(
  m: VillageMesh,
  rows: Section[],
  color: string,
  round = 0.58,
  segments = 28,
  steps = 4,
  alongZ = false,
) {
  const point = (i: number, t: number, j: number): V => {
    const a = rows[Math.max(0, i - 1)],
      b = rows[i],
      c = rows[i + 1],
      d = rows[Math.min(rows.length - 1, i + 2)];
    const [x, lo, hi, w] = b.map(
      (v, k) =>
        v +
        0.5 *
          t *
          (c[k] - a[k] + t * (2 * a[k] - 5 * v + 4 * c[k] - d[k] + t * (3 * (v - c[k]) + d[k] - a[k]))),
    );
    const f = (q: number) => Math.sign(q) * Math.pow(Math.abs(q), round);
    const h = f(Math.sin((j * tau) / segments));
    const v: V = [
      x,
      lo + (hi - lo) * (0.5 + h * 0.5),
      w * f(Math.cos((j * tau) / segments)) * (1 - 0.13 * Math.max(h, 0)),
    ];
    return alongZ ? [-v[2], v[1], v[0]] : v;
  };
  for (let i = 0; i < rows.length - 1; i++)
    for (let step = 0; step < steps; step++) {
      const p = (j: number, k = 0) => point(i, (step + k) / steps, j);
      for (let j = 0; j < segments; j++) {
        m.quad(p(j), p(j, 1), p(j + 1, 1), p(j + 1), color);
        for (const end of [0, 1]) {
          if (i * steps + step !== (end ? (rows.length - 1) * steps - 1 : 0)) continue;
          const [x, l, h] = rows[end ? rows.length - 1 : 0];
          m.tri(alongZ ? [0, (l + h) / 2, x] : [x, (l + h) / 2, 0], p(j, end), p(j + 1, end), color);
        }
      }
    }
}
