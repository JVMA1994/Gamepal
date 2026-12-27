import { villageMesh, type VillageMesh, type V } from '../lounge/mesh';
import type { votiveSizes } from './summit';

const ash = '#746e66',
  shadow = '#433f40',
  rim = '#a09683',
  basalt = '#534f4d',
  white = '#fff9ed',
  sindoor = '#bb3529',
  gold = '#f5b331';
export const faces = [0, 1, 2, 3] as const;
// Transform a local elevation to any side of a square plan.
export function facade(x: number, z: number, i: number) {
  const a = [1, 0, -1, 0][i],
    b = [0, 1, 0, -1][i];
  return (u: number, y: number, v: number): V => [x + a * u + b * v, y, z + a * v - b * u];
}
type Face = ReturnType<typeof facade>;
export function arch(
  m: VillageMesh,
  at: Face,
  x: number,
  y: number,
  d: number,
  w: number,
  h: number,
  color: string,
) {
  const r = w / 2,
    spring = y + h - r;
  m.quad(at(x - r, y, d), at(x + r, y, d), at(x + r, spring, d), at(x - r, spring, d), color);
  const pt = (i: number) =>
    at(x + r * Math.cos((i * Math.PI) / 10), spring + r * Math.sin((i * Math.PI) / 10), d);
  for (let i = 0; i < 10; i++) m.tri(at(x, spring, d), pt(i), pt(i + 1), color);
}
// Stepped architrave with a shallow relief, repeated on each cardinal face.
export function relief(
  m: VillageMesh,
  at: Face,
  y: number,
  d: number,
  h: number,
  frame: string,
  statue: string,
  standing = false,
) {
  const p = (u: number, v: number, offset = 0) => at(u * h, y + v * h, d + offset * h);
  arch(m, at, 0, y, d + 0.004 * h, 0.72 * h, h, frame);
  arch(m, at, 0, y + 0.04 * h, d + 0.012 * h, 0.61 * h, 0.91 * h, '#282326');
  // Model the raised figures in the plane of the niche. Half-round sections
  // keep the folds and limbs lit from the sides without buried geometry.
  const bronze = statue === gold ? '#b0681c' : frame;
  const limb = (
    u: number,
    v: number,
    a: number,
    b: number,
    r: number,
    t: number,
    depth: number,
    col = statue,
  ) => {
    const angle = Math.atan2(v - b, a - u);
    const point = (x: number, y: number, radius: number, i: number) => {
      const off = radius * Math.cos((i * Math.PI) / 4);
      return p(
        x + off * Math.sin(angle),
        y + off * Math.cos(angle),
        depth + radius * Math.sin((i * Math.PI) / 4),
      );
    };
    for (let i = 0; i < 4; i++)
      m.quad(point(u, v, r, i), point(u, v, r, i + 1), point(a, b, t, i + 1), point(a, b, t, i), col);
  };
  m.crown(...p(0, 0.72, 0.034), 0.098 * h, bronze);
  m.crown(...p(0, 0.683, 0.063), 0.087 * h, statue);
  m.crown(...p(0, 0.807, 0.041), 0.041 * h, bronze);
  limb(0, 0.644, 0, 0.574, 0.039, 0.057, 0.034);
  limb(0, 0.59, 0, 0.546, 0.058, 0.136, 0.024);
  limb(0, 0.546, 0, 0.352, 0.136, 0.092, 0.024);
  limb(0.09, 0.559, -0.091, 0.397, 0.023, 0.011, 0.133, bronze);
  for (const s of [-1, 1]) {
    limb(0.125 * s, 0.547, 0.181 * s, 0.375, 0.038, 0.033, 0.041);
    limb(0.181 * s, 0.375, 0.026 * s, 0.431, 0.034, 0.023, 0.074);
    limb(0.026 * s, 0.431, 0.012 * s, 0.513, 0.024, 0.009, 0.106);
    if (standing) {
      limb(0.044 * s, 0.345, 0.062 * s, 0.11, 0.054, 0.035, 0.032);
      limb(0.056 * s, 0.112, 0.109 * s, 0.084, 0.031, 0.016, 0.043);
    } else {
      limb(0.024 * s, 0.306, 0.189 * s, 0.225, 0.079, 0.063, 0.032);
      limb(0.189 * s, 0.216, -0.052 * s, 0.187, 0.053, 0.041, 0.084);
    }
  }
  if (standing) {
    limb(0, 0.36, 0, 0.168, 0.099, 0.13, 0.04);
    for (const s of [-1, 0, 1]) limb(0.055 * s, 0.344, 0.076 * s, 0.17, 0.009, 0.006, 0.146, bronze);
  }
  limb(-0.22, 0.08, 0.22, 0.08, 0.029, 0.029, 0.036, bronze);
  limb(-0.18, 0.113, 0.18, 0.113, 0.015, 0.015, 0.04);
}
export function turn(
  m: VillageMesh,
  x: number,
  y: number,
  z: number,
  r: number,
  profile: [number, number, string][],
  sides = 16,
) {
  for (const [dy, next, color] of profile) {
    const pt = (i: number, a: number, b: number): V => [
      x + Math.sin((i * 2 * Math.PI) / sides) * a,
      b,
      z + Math.cos((i * 2 * Math.PI) / sides) * a,
    ];
    for (let i = 0; i < sides; i++)
      m.quad(pt(i, r, y), pt(i + 1, r, y), pt(i + 1, next, y + dy), pt(i, next, y + dy), color);
    r = next;
    y += dy;
  }
}

export function shikhara() {
  const m = villageMesh(true);
  for (let i = 0; i < 3; i++)
    m.box(0, i * 0.252, 0, 6.7 - i * 0.51, 0.252, 6.7 - i * 0.51, '#948a79', '#c4b9a4');
  const cap = (x: number, z: number, w: number, h: number) => {
    for (let i = 0; i < 5; i++)
      m.box(x, h + i * 0.106, z, w + i * 0.126, 0.106, w + i * 0.126, i % 2 ? white : sindoor);
  };
  m.box(0, 0.756, 0, 4.53, 4.46, 4.53, white);
  cap(0, 0, 4.56, 4.76);
  for (const i of faces) {
    const at = facade(0, 0, i);
    for (const s of [-1, 1]) {
      if (s === 1) {
        const [x, , z] = at(s * 1.89, 0, 1.89);
        m.box(x, 0.77, z, 1.23, 3.03, 1.23, '#f5eddf');
        m.box(x, 0.76, z, 1.27, 0.18, 1.27, sindoor);
        cap(x, z, 1.23, 3.77);
        turn(
          m,
          x,
          4.3,
          z,
          0.63,
          [
            [0.85, 0.4, white],
            [0.56, 0.19, white],
            [0.085, 0.21, sindoor],
            [0.14, 0.1, white],
            [0.31, 0.002, gold],
          ],
          12,
        );
      }
      const [u, , v] = at(s * 0.82, 0, 2.53);
      m.box(u, 0.76, v, 0.17, 2.91, 0.17, '#f4ebdb');
    }
    const [x, , z] = at(0, 0, 1.73);
    m.box(x, 0.76, z, 1.9, 3.48, 1.9, white);
    m.box(x, 0.76, z, 1.94, 0.19, 1.94, sindoor);
    relief(m, at, 1.21, 2.68, 2.16, '#d9cbbb', gold, true);
    cap(x, z, 1.94, 4.04);
    m.box(x, 4.57, z, 1.38, 0.92, 1.38, white);
    relief(m, at, 4.62, 2.42, 0.77, '#dfccac', gold, true);
    cap(x, z, 1.46, 5.48);
    turn(m, x, 6.01, z, 0.73, [
      [0.12, 0.73, gold],
      [0.86, 0.46, white],
      [0.63, 0.19, white],
      [0.095, 0.22, sindoor],
      [0.18, 0.08, white],
      [0.32, 0.001, gold],
    ]);
  }
  // Slightly convex, fluted spire with lines of ventilation apertures.
  const radius = (t: number) => 2.38 - 0.42 * t - 1.03 * t * t;
  const point = (i: number, t: number): V => {
    const a = (i * Math.PI) / 40,
      r = radius(t) * (i % 2 ? 0.974 : 1);
    return [r * Math.sin(a), 5.26 + 8.87 * t, r * Math.cos(a)];
  };
  for (let i = 0; i < 80; i++)
    for (let j = 0; j < 6; j++) {
      const a = j / 6,
        b = (j + 1) / 6;
      m.quad(point(i, a), point(i + 1, a), point(i + 1, b), point(i, b), white);
    }
  for (const i of faces) {
    const at = facade(0, 0, i);
    for (let j = 0; j < 7; j++) {
      const t = 0.32 + 0.093 * j;
      m.box(...at(0, 5.26 + t * 8.87, radius(t)), 0.15, 0.15, 0.15, '#403839');
    }
  }
  turn(
    m,
    0,
    14.12,
    0,
    0.97,
    [
      [0.13, 1.05, gold],
      [0.13, 1.1, white],
      [0.1, 1, sindoor],
      [0.25, 0.94, white],
      [0.3, 0.56, white],
      [0.09, 0.4, gold],
      [0.14, 0.25, gold],
      [0.18, 0.31, gold],
      [0.36, 0.001, gold],
    ],
    32,
  );
  return m.vertices();
}

export function votiveMesh(kind: keyof typeof votiveSizes) {
  const m = villageMesh(true);
  function courses(x: number, y: number, w: number, rows: [number, number, string][]) {
    for (const [scale, h, col] of rows) {
      m.box(x, y, 0, w * scale, h, w * scale, col, col === white ? white : rim);
      y += h;
    }
    return y;
  }
  function little(x: number, y: number, w: number, tall = false) {
    const b = courses(x, y, w, [
      [1, 0.12 * w, ash],
      [0.86, 0.09 * w, shadow],
      [0.9, 0.048 * w, rim],
      [0.71, 0.37 * w, basalt],
    ]);
    for (const i of faces) relief(m, facade(x, 0, i), b - 0.35 * w, 0.355 * w, 0.33 * w, rim, '#b9a98e');
    m.box(x, b, 0, 0.83 * w, 0.055 * w, 0.83 * w, rim);
    const c = tall ? '#b8b1a0' : '#8c8974';
    turn(m, x, b + 0.055 * w, 0, 0.33 * w, [
      [0.13 * w, 0.31 * w, c],
      [0.1 * w, 0.25 * w, c],
      [0.078 * w, 0.155 * w, c],
      [0.02 * w, 0.09 * w, c],
      [0.05 * w, 0.11 * w, ash],
      [(tall ? 0.54 : 0.21) * w, 0, tall ? '#ddd4bd' : ash],
    ]);
  }
  if (kind === 'dome') little(0, 0, 1.28);
  if (kind === 'trio') {
    const b = 0.36;
    m.box(0, 0, 0, 3.9, 0.18, 1.8, basalt, rim);
    m.box(0, 0.18, 0, 3.69, 0.18, 1.62, shadow, ash);
    for (const s of [-1, 1]) little(s * 1.21, b, 0.98);
    little(0, b, 1.35, true);
  }
  if (kind === 'tower' || kind === 'moss') {
    const moss = kind === 'moss';
    const b = courses(0, 0, 2.86, [
      [1, 0.16, basalt],
      [0.94, 0.11, shadow],
      [0.89, 0.095, ash],
      [0.68, 0.14, moss ? '#68703d' : basalt],
      [0.62, 0.085, rim],
      [0.54, 0.52, ash],
      [0.59, 0.085, shadow],
      [0.61, 0.066, basalt],
      [0.48, 0.24, ash],
    ]);
    turn(m, 0, b, 0, 0.99, [
      [0.14, 0.76, rim],
      [0.07, 0.77, ash],
      [0.05, 0.67, shadow],
    ]);
    m.box(0, b + 0.23, 0, 1.05, 1.04, 1.05, basalt);
    for (const i of faces) {
      const at = facade(0, 0, i);
      relief(m, at, 0.62, 0.773, 0.47, basalt, shadow);
      relief(m, at, b + 0.31, 0.526, 0.895, rim, moss ? '#bb4a31' : '#aaa08c', true);
      for (const s of [-1, 1])
        for (let j = 0; j < 9; j++) {
          const x = s * 0.423,
            y = b + 0.39 + j * 0.092;
          m.quad(
            at(x - 0.031, y, 0.533),
            at(x, y + 0.04, 0.533),
            at(x + 0.031, y, 0.533),
            at(x, y - 0.04, 0.533),
            rim,
          );
        }
    }
    m.box(0, b + 1.27, 0, 1.35, 0.092, 1.35, shadow);
    turn(m, 0, b + 1.362, 0, 0.89, [
      [0.15, 0.65, ash],
      [0.048, 0.5, shadow],
      [0.19, 0.46, rim],
      [0.19, 0.28, '#b7ae9b'],
      [0.04, 0.24, ash],
      [0.11, 0.205, gold],
      [0.083, 0.21, '#c88e32'],
      [0.36, 0, '#efd589'],
    ]);
    if (moss) return m.vertices().map((v, i) => (i % 11 < 3 ? v * 0.65 : v));
  }
  if (kind === 'lime') {
    const b = courses(0, 0, 3.18, [
      [1, 0.17, ash],
      [0.94, 0.16, white],
      [0.84, 0.13, white],
      [0.68, 0.76, white],
    ]);
    for (const i of faces) {
      const at = facade(0, 0, i);
      for (const s of [-1, 1]) {
        relief(m, (x, y, d) => at(x + s * 0.51, y, d), 0.49, 1.083, 0.64, '#e0b24a', '#cfc0a1');
        m.box(...at(s * 0.968, 0.46, 1.07), 0.22, 0.77, 0.22, '#f4ead8');
      }
      arch(m, at, 0, 1.97, 0.72, 0.38, 0.45, gold);
      arch(m, at, 0, 1.97, 0.73, 0.24, 0.36, '#8e6336');
    }
    turn(
      m,
      0,
      b,
      0,
      1.52,
      [
        [0.09, 1.35, white],
        [0.08, 1.15, white],
        [0.04, 1.18, '#e17820'],
        [0.18, 1, white],
        [0.11, 1.06, '#e1d9cb'],
        [0.13, 1.05, white],
        [0.14, 0.86, white],
        [0.3, 0.78, white],
        [0.21, 0.61, white],
        [0.15, 0.38, white],
        [0.06, 0.25, gold],
        [0.14, 0.18, gold],
        [0.09, 0.215, gold],
        [0.35, 0, gold],
      ],
      24,
    );
  }
  return m.vertices();
}
