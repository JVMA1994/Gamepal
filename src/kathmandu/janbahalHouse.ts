import { villageMesh, type V, type VillageMesh } from '../lounge/mesh';
import { turn } from './chaityas';
import { letters } from './shops';
import { label } from './pasal';
import { signs } from './templeCarving';
import { pan, vessel } from './yogbirShops';

const rose = '#eea59a',
  blush = '#ffc6b2',
  shade = '#ae5f54',
  white = '#fff6e8',
  gold = '#ecad42',
  red = '#b32337',
  dark = '#281c23',
  steel = '#adb7c2';

// Four glazed leaves per bay. The middle pair swings out from the two fixed lights.
function casements(m: VillageMesh, x: number, y: number, z: number, open: number) {
  const h = 1.91;
  if (z > 0.1) m.box(x, y, z - 0.09, 3.02, h, 0.14, open ? dark : '#3c4651');
  else m.box(x, y, z - 1.904, 3.02, h, 0.14, dark);
  m.box(x, y - 0.09, z, 3.19, 0.1, 0.35, shade, white);
  for (const s of signs) {
    for (const edge of [false, true]) {
      const a = edge ? 0 : open;
      const p = (u: number, v: number): V => [
        x + s * ((edge ? 1.49 : 0.745) - u * Math.cos(a)),
        y + v,
        z + 0.048 + u * Math.sin(a),
      ];
      const panel = (i: number, j: number, b: number, t: number, c: string) => {
        const point = (u: number, v: number) => {
          const q = p(u, v);
          if (c === white) q[2] += 0.016;
          return q;
        };
        m.quad(point(i, b), point(j, b), point(j, t), point(i, t), c);
      };
      if (edge || !open) panel(0, 0.745, 0, h, edge ? '#586471' : '#434552');
      else panel(0, 0.745, 0, h, '#71828c');
      for (const u of [0, 0.35, 0.69]) panel(u, u + 0.055, 0, h, white);
      for (const v of [0, 0.61, 1.21, h - 0.065]) panel(0, 0.745, v, v + 0.067, white);
    }
  }
}
function daura(m: VillageMesh, x: number, z: number, k: number, dhaka = false) {
  const cream = dhaka ? '#addecf' : '#fff4db',
    cloth = dhaka ? '#875462' : red;
  const p = (a: number, b: number, d: number): V => [x + k * a, 0.33 + b * k, z + k * d];
  const limb = (a: V, b: V, r: number, s: number, c: string) => m.branch(a, b, r * k, s * k, c);
  for (const s of signs) {
    limb(p(s * 0.15, 0.06, 0), p(s * 0.12, 0.83, 0), 0.064, 0.127, cream);
    m.box(x + s * 0.15 * k, 0.33, z + 0.042 * k, 0.137 * k, 0.083 * k, 0.253 * k, dark);
    limb(p(0.214 * s, 1.44, 0), p(s * 0.313, 0.88, 0.06), 0.086, 0.062, cream);
    m.crown(...p(s * 0.313, 0.848, 0.067), 0.073 * k, white);
  }
  limb(p(0, 0.69, 0), p(0, 1.02, 0), 0.273, 0.177, cream);
  limb(p(0, 1, 0), p(0, 1.44, 0), 0.185, 0.255, dhaka ? cloth : cream);
  limb(p(0, 1.44, 0), p(0, 1.54, 0), 0.255, 0.078, cream);
  limb(p(0, 1.49, 0), p(0, 1.8, 0), 0.075, 0.147, white);
  m.crown(...p(0, 1.731, 0.016), 0.145 * k, white);
  limb(p(0, 1.81, 0), p(0.025, 1.951, 0), 0.147, 0.124, cloth);
  limb(p(0.025, 1.951, 0), p(0.035, 1.973, 0), 0.124, 0.001, cloth);
  for (let i = -2; i <= 2; i++) {
    const a = i * 0.051,
      d = Math.sqrt(0.15 ** 2 - a * a);
    m.quad(p(a - 0.022, 1.876, d), p(a, 1.832, d), p(a + 0.022, 1.876, d), p(a, 1.922, d), gold);
  }
  if (dhaka) {
    for (let j = 0; j < 4; j++)
      for (let i = -2; i <= 2; i++) {
        const a = 0.073 * i,
          b = 1.073 + 0.102 * j,
          d = Math.sqrt((0.199 + j * 0.017) ** 2 - a * a) + 0.011;
        m.quad(
          p(a - 0.036, b, d),
          p(a, b - 0.053, d),
          p(a + 0.036, b, d),
          p(a, b + 0.053, d),
          (i + j) % 2 ? white : '#ec9991',
        );
      }
  } else {
    m.quad(p(-0.26, 1.48, 0.22), p(-0.161, 1.52, 0.23), p(0.145, 1.02, 0.219), p(0.041, 1.02, 0.219), cloth);
    m.quad(
      p(0.051, 1.01, 0.217),
      p(0.144, 1.012, 0.217),
      p(0.06, 0.577, 0.308),
      p(-0.037, 0.59, 0.308),
      cloth,
    );
    for (const s of signs) limb(p(s * 0.154, 1.493, 0.238), p(0.016, 1.214, 0.269), 0.012, 0.013, gold);
  }
  limb(p(0, 0.966, 0), p(0, 1.048, 0), 0.21, 0.204, gold);
  m.crown(...p(0.068, 1.004, 0.209), 0.061 * k, gold);
}
function placard(m: VillageMesh, x: number, tailor: boolean) {
  const c = tailor ? '#b83639' : '#2c6872';
  m.box(x, 2.99, 1.11, 2.56, 1.11, 0.057, c);
  m.box(x, 3.12, 1.145, 2.48, 0.94, 0.023, '#fff0ca');
  label(m, tailor ? 'दौरा सुरुवाल' : 'भाँडा पसल', x, 3.797, 1.168, 0.225, '#aa282e');
  letters(m, tailor ? 'DAURA SURUWAL' : 'BHANDA PASAL', 3.583, 1.17, 0.14, dark, x);
  for (const s of signs) {
    if (tailor) {
      const a = x + s * 0.556;
      m.quad(
        [a - 0.13, 3.17, 1.165],
        [a + 0.13, 3.17, 1.165],
        [a + 0.163, 3.493, 1.165],
        [a - 0.163, 3.493, 1.165],
        s < 0 ? '#394e62' : red,
      );
      m.tri([a - 0.091, 3.494, 1.18], [a + 0.091, 3.494, 1.18], [a, 3.333, 1.18], white);
    } else pan(m, x + s * 0.63, 3.335, 1.21, 0.141, 0, s > 0);
  }
  for (let j = -1; j <= 1; j++) m.box(x, 3.306 + j * 0.06, 1.177, 0.56 - 0.14 * Math.abs(j), 0.022, 0.011, c);
}
export function roseHouse() {
  const m = villageMesh(true);
  m.box(0, 0, -4.39, 7.786, 6.35, 4.64, shade);
  m.box(0, 6.31, -2.89, 7.8, 9.73, 6.92, rose);
  for (const s of signs) m.box(s * 3.79, 0, -1.376, 0.209, 6.34, 2.69, rose);
  for (const x of [-3.72, 0, 3.72]) {
    m.box(x, 0, -0.81, 0.36, 6.5, 2.56, rose);
    m.box(x, 6.31, 0.61, 0.36, 9.71, 0.58, rose);
  }
  m.box(0, 3.12, -0.62, 7.81, 0.42, 3.34, rose, blush);
  for (let i = 0; i < 4; i++) {
    const y = 4.18 + i * 2.95;
    for (const s of signs) {
      const x = s * 1.859;
      if (!i) {
        m.box(x, 3.54, -0.74, 3.36, 0.63, 1.67, blush);
        m.box(x, 6.098, -0.651, 3.36, 0.052, 1.691, '#613838');
        for (let j = 0; j < 3; j++) m.crown(x - 0.523 + j * 0.523, 5.817, -0.51, 0.123, '#fff2a2');
      }
      casements(m, x, y, i ? 0.632 : 0.073, i === 0 ? 1.25 : i === 2 || (i === 3 && s < 0) ? 0.81 : 0);
    }
    m.box(0, y + 1.99, 0.65, 7.88, 0.124, 0.54, shade);
    m.box(0, y + 2.11, 0.66, 7.92, 0.206, 0.58, blush);
  }
  for (const y of [3.68, 4.02, 4.41]) m.box(0, y, 1.025, 7.78, 0.034, 0.044, steel);
  for (const x of [-3.79, -2, 0, 1.47, 3.79]) m.box(x, 3.51, 1.013, 0.042, 0.95, 0.045, steel);
  for (const [x, r] of [
    [-2.7, 0.392],
    [-1.69, 0.543],
    [1.28, 0.32],
    [2.03, 0.348],
    [2.9, 0.412],
  ])
    pan(m, x, 3.81 + r, 0.82, r, -0.1, x !== -1.69);
  for (const s of signs) placard(m, 2.31 * s, s < 0);
  m.box(0, 15.9, 0.44, 8.02, 0.24, 1.16, blush);
  m.box(-0.93, 16, -3.4, 4.66, 2.14, 3.72, shade);
  m.box(-0.93, 16.25, -1.53, 4.21, 1.62, 0.068, '#34424b');
  m.box(-0.93, 18.1, -3.42, 5.29, 0.132, 4.44, blush);
  for (let i = -5; i <= 5; i++) m.box(i * 0.731, 16, 0.051, 0.042, 0.84, 0.041, dark);
  m.box(0, 16.8, 0.051, 7.38, 0.044, 0.05, dark);
  for (const x of [-3, 1.4, 2.6]) {
    m.branch([x, 16, -0.5], [x, 16.41, -0.5], 0.18, 0.254, '#ad4c2a');
    m.crown(x, 16.67, -0.5, 0.421, '#599044');
  }
  return m.vertices();
}

export function twinShops() {
  const m = villageMesh(true);
  m.box(0, 0, -0.35, 7.8, 0.16, 3.7, '#9b7c69', '#e2c8a3');
  m.box(0, 0.16, -0.61, 7.8, 0.17, 3.2, '#b08969', '#f2d8ae');
  for (const s of signs) {
    m.box(s * 1.87, 0.33, -2.002, 3.32, 2.77, 0.103, dark);
    m.box(s * 1.87, 3.023, 0.12, 3.58, 0.08, 2.04, dark);
    for (let i = 0; i < 3; i++) {
      const x = s * 1.86 + i - 1;
      m.box(x, 2.872, 1.021, 0.023, 0.225, 0.032, dark);
      m.crown(x, 2.81, 1.021, 0.092, '#fff6bb');
    }
  }
  for (let j = 0; j < 8; j++)
    m.box(-2.87 + j * 0.37, 0.4, -1.78, 0.329, 2.1, 0.31, [shade, '#555368', red, '#886251'][j % 4]);
  m.box(-1.98, 0.33, -1.1, 1.9, 0.56, 0.75, '#704233', blush);
  daura(m, -3.25, 0.674, 1.06);
  daura(m, -2.627, 0.708, 0.583);
  daura(m, -0.429, 0.66, 1.03, true);
  for (let i = 0; i < 6; i++) {
    const x = -3.38 + i * 0.552,
      y = 2.449 + 0.055 * Math.sin(i * 2);
    const c = [red, '#962740', white, blush, '#272937', '#82baa9'][i];
    m.box(x, y, 0.778, 0.333, 0.476, 0.078, c);
    for (const s of signs)
      m.branch([x + s * 0.135, y + 0.428, 0.779], [x + s * 0.235, y + 0.206, 0.79], 0.084, 0.058, c);
    m.tri(
      [x - 0.11, y + 0.49, 0.828],
      [x + 0.11, y + 0.49, 0.828],
      [x, y + 0.34, 0.836],
      i === 2 ? red : white,
    );
    for (let j = 0; j < 3; j++) m.crown(x, y + 0.086 + j * 0.095, 0.832, 0.023, gold);
  }
  for (let i = 0; i < 6; i++)
    pan(m, 0.433 + i * 0.58, 2.526 + 0.083 * Math.cos(i * 3), 0.734, 0.315, 0.357, i === 2);
  for (const x of [0.666, 3.063]) {
    for (let j = 0; j < 3; j++) {
      const y = 0.334 + j * 0.567,
        z = 0.632 - 0.212 * j;
      m.box(x, y, z, 1.057, 0.103, 0.61, '#76493b', gold);
      for (let i = -1; i <= 1; i++)
        vessel(m, x + i * 0.347, y + 0.108, z, 0.148 + 0.031 * ((i + j + 1) % 2), i === j ? '#cf7738' : gold);
    }
    turn(
      m,
      x,
      1.58,
      0.21,
      0.156,
      [
        [0.094, 0.074, gold],
        [0.317, 0.046, gold],
        [0.074, 0.21, gold],
        [0.031, 0.2, white],
        [0.12, 0.026, gold],
        [0.062, 0.136, gold],
        [0.118, 0.01, gold],
      ],
      10,
    );
  }
  // Stacked steel thalis lean against the front step.
  for (let j = 0; j < 2; j++)
    for (let i = 0; i < 4 - j; i++) {
      const x = 0.202 + i * 0.389 + j * 0.189,
        y = 0.367 + j * 0.268,
        z = 1.246 - j * 0.123;
      m.branch([x, y, z - 0.072], [x, y, z], 0.146, 0.22, steel);
      m.branch([x, y, z], [x, y, z + 0.012], 0.22, 0.195, white);
      m.branch([x, y, z + 0.012], [x, y, z - 0.039], 0.195, 0.146, '#78818b');
      m.branch([x, y, z - 0.039], [x, y, z - 0.034], 0.146, 0.001, '#c1c5be');
    }
  for (const x of [0.731, 3.003])
    for (let j = 0; j < 4; j++) {
      m.box(x, 0.548 + j * 0.513, -1.644, 1.21, 0.073, 0.651, '#74402b');
      for (let i = 0; i < 3; i++) vessel(m, x - 0.384 + 0.381 * i, 0.621 + j * 0.513, -1.554, 0.143, gold);
    }
  for (let j = 0; j < 5; j++)
    m.box(-1.825, 0.902 + j * 0.064, -1.113, 0.818, 0.063, 0.579, [white, shade, steel, red, gold][j]);
  m.box(1.823, 0.33, -1.309, 1.38, 0.81, 0.647, '#6b3934', gold);
  for (let i = 0; i < 4; i++) vessel(m, 1.298 + i * 0.34, 1.14, -1.12, 0.14, gold);
  return m.vertices();
}
