import type { WalkPoint } from './courtWalk';

// Square-local metres. Models face +Z before rotation. The view from the
// Yatkha lane and the reverse view from the gallery set the spacing.
export const temples = [
  {
    kind: 'maju',
    x: 74,
    z: 168,
    face: 2,
    w: 18,
    d: 18,
    roofs: 3,
    levels: 9,
    rise: 0.58,
    run: 0.48,
    stair: 4,
  },
  {
    kind: 'brick',
    x: 52,
    z: 161,
    face: 0,
    w: 11,
    d: 11,
    roofs: 3,
    levels: 3,
    rise: 0.49,
    run: 0.64,
    stair: 2.25,
  },
  {
    kind: 'hall',
    x: 46,
    z: 141,
    face: 1,
    w: 17,
    d: 11,
    roofs: 1,
    levels: 4,
    rise: 0.54,
    run: 0.62,
    stair: 2.55,
  },
  {
    kind: 'white',
    x: 79.3,
    z: 155.2,
    face: 2,
    w: 4.85,
    d: 4.85,
    roofs: 1,
    levels: 2,
    rise: 0.28,
    run: 0.39,
    stair: 1.42,
  },
  {
    kind: 'ganesh',
    x: 83.55,
    z: 154,
    face: 2,
    w: 2.44,
    d: 2.58,
    roofs: 1,
    levels: 2,
    rise: 0.16,
    run: 0.16,
    stair: 0,
  },
  {
    kind: 'maju',
    x: 92,
    z: 142,
    face: 2,
    w: 14,
    d: 14,
    roofs: 3,
    levels: 5,
    rise: 0.54,
    run: 0.48,
    stair: 2.86,
  },
  ...[16, -14].map(
    (x) =>
      ({
        kind: 'brick',
        x,
        z: 136,
        face: 2,
        w: 10,
        d: 10,
        roofs: 2,
        levels: 3,
        rise: 0.36,
        run: 0.53,
        stair: 2.12,
      }) as const,
  ),
  {
    kind: 'pavilion',
    x: 104,
    z: 176,
    face: 3,
    w: 9.4,
    d: 9.4,
    roofs: 2,
    levels: 2,
    rise: 0.18,
    run: 0.31,
    stair: 2.07,
  },
  {
    kind: 'triple',
    x: 12,
    z: 103,
    face: 0,
    w: 14,
    d: 14,
    roofs: 2,
    levels: 4,
    rise: 0.54,
    run: 0.65,
    stair: 3.12,
  },
] as const;
export type Temple = (typeof temples)[number];
export const columns = [-3.92, -2.352, -0.784, 0.784, 2.352, 3.92];
export const cabs = [
  [65, 150, 0.24],
  [69, 150.8, -0.11],
  [77.7, 149, 0.39],
];
export const shades = [
  [66.3, 157.65],
  [69.28, 157.65],
];
export const bull = [75.34, 156.52],
  trident = [71.28, 157.84],
  incense = [72.44, 158.52];
export const awning = [52.8, 135.9];
export const offerings = [53.2, 143.82];
export const balloons = [59.6, 135.4];
const obstacles = [
  ...cabs.map(([x, z]) => [x, z, 1.05, 1.59]),
  ...shades.map(([x, z]) => [x, z, 1.62, 1.24]),
  [...bull, 1, 1.39],
  [...trident, 0.78, 0.78],
  [...incense, 0.51, 0.51],
  [...awning, 1.33, 2.11],
  [...offerings, 0.65, 0.65],
  [...balloons, 0.54, 0.54],
  [63.4, 157.4, 0.78, 0.78],
  [102, 151, 0.76, 0.76],
];
export const templeFootprints = temples.map((t) => [
  t.x,
  t.z,
  t.face % 2 ? t.d : t.w,
  t.face % 2 ? t.w : t.d,
  t.roofs,
  t.levels,
  t.rise,
]);

// Return undefined off the foundations, -1 for solid masonry, or the
// actual height of the tread. Do not allow sideways entry onto high tiers.
export function courtLevel(x: number, z: number) {
  for (const t of temples) {
    const dx = x - t.x,
      dz = z - t.z;
    const u = Math.abs(t.face % 2 ? dz : dx),
      v = t.face === 3 ? -dx : t.face === 1 ? dx : t.face === 2 ? -dz : dz;
    if (u > t.w / 2 + 0.3 || Math.abs(v) > t.d / 2 + 0.3) continue;
    const depth = t.d / 2 - v;
    const step = t.rise > 0.4 ? 3 : 2;
    if (u < t.stair / 2 - 0.13 && depth < t.levels * t.run) {
      return (Math.max(0, Math.floor((depth * step) / t.run) + 1) * t.rise) / step;
    }
    if (t.kind === 'pavilion') {
      const r = Math.max(u, Math.abs(v));
      if (
        r <= 4.08 &&
        r > 2.29 &&
        !(
          Math.abs(r - 3.45) < 0.36 && [1.15, 3.45].some((c) => Math.abs(c - Math.min(u, Math.abs(v))) < 0.37)
        )
      )
        return t.levels * t.rise;
    } else if (t.kind === 'maju') {
      const r = Math.max(u, Math.abs(v));
      if (
        r <= 4.68 &&
        r > 2.78 &&
        !(Math.abs(r - 3.92) < 0.38 && columns.some((c) => Math.abs(c - Math.min(u, Math.abs(v))) < 0.38))
      )
        return t.levels * t.rise;
    } else if (
      t.stair &&
      u < t.stair / 2 - 0.13 &&
      v > (t.kind === 'white' ? 1.61 : t.kind === 'triple' ? 3.97 : 3.02)
    )
      return t.levels * t.rise;
    return -1;
  }
  if (obstacles.some(([a, b, w, d]) => Math.abs(x - a) < w && Math.abs(z - b) < d)) return -1;
}

// The route crosses the market, passes the smaller shrines, then turns
// on the veranda to look back between the timber posts.
export function templeWalk(originX: number, originZ: number): WalkPoint[] {
  return [
    [47, 170, -0.95, -0.32],
    [56, 170, 0.06, -0.41],
    [60, 164, 1.19, -0.29],
    [60, 153, 0.94, -0.21],
    [60, 143, 1.49, -0.24],
    [64, 141, 1.62, -0.23],
    [71, 141, 3.32, -0.34],
    [82, 143, 3.25, -0.29],
    [83, 149, 3.18, -0.16],
    [80, 151, 2.99, -0.4],
    [74, 153, 3.66, -0.25],
    [73.6, 157, 3.14, -0.4],
    [74, 159, 3.14, -0.46],
    [74, 163.39, 3.14, -0.46],
    [74, 164.94, 3.14, -0.032],
    [77.06, 164.94, 1.42, 0.04],
    [77.06, 168, 0, 0.23],
    [77.06, 164.94, -1.1, 0.12],
    [74, 164.94, -1.4, 0.11],
    [74, 163.52, 0.14, 0.305],
  ].map(([x, z, view, pitch]) => ({ x: x + originX, z: z + originZ, view, pitch }));
}
