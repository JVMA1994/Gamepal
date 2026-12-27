import { villageMesh, type V, type VillageMesh } from '../lounge/mesh';
import { letters, mannequin } from './shops';

const navy = '#193149',
  glass = '#315878',
  porcelain = '#f2e9dd',
  steel = '#b5c5ce',
  lamp = '#fff4bf',
  gold = '#ffbe54',
  dark = '#212534';
const sides = [-1, 1];
// The convex curtain wall retreats at the corner nearest the palace.
function front(x: number) {
  return x < 12 ? -0.17 : -8.17 + Math.sqrt(Math.max(0, 64 - (x - 12) ** 2));
}
export const showrooms = [
  { floor: 2, name: 'MOTOR CARS', paints: ['#e63d39', '#ffe083', '#91e2ea', '#e6e1db'] },
  { floor: 3, name: 'MOTORCYCLES', paints: ['#f4902a', '#28cfc7', '#d34227', '#a495ef'] },
  { floor: 4, name: 'YACHTS', paints: ['#e6efe9', '#abd9e3', '#f1c394', '#e1ded3'] },
];
function wheel(m: VillageMesh, x: number, y: number, z: number, r: number) {
  m.branch([x, y, z - 0.27], [x, y, z], r, r, dark);
  m.branch([x, y, z], [x, y, z + 0.014], r * 0.72, 0.001, steel);
  m.branch([x, y, z + 0.022], [x, y, z + 0.038], r * 0.54, 0.001, navy);
  for (let j = 0; j < 5; j++) {
    const a = j * Math.PI * 0.4;
    m.branch(
      [x, y, z + 0.048],
      [x + r * 0.59 * Math.cos(a), y + r * 0.59 * Math.sin(a), z + 0.048],
      0.024,
      0.012,
      porcelain,
    );
  }
}
function exhibit(m: VillageMesh, floor: number, x: number, y: number, c: string) {
  // Side profiles face the glass. Each exhibit sits on a lit stepped plinth.
  const v = (u: number, h: number, d = 0): V => [x + u, y + h, -0.72 + d];
  const panel = (coords: number[][], color: string, d = 0) => {
    const [a, b, e, f] = coords.map(([u, h]) => v(u, h, d));
    m.quad(a, b, e, f, color);
  };
  m.box(x, y - 0.37, -1.62, 6, 0.34, 2.76, steel);
  m.box(x, y - 0.1, -1.62, 6.05, 0.09, 2.81, lamp);
  if (floor === 2) {
    m.box(x, y + 0.37, -1.64, 4.82, 0.48, 1.78, c);
    panel(
      [
        [-2.59, 0.38],
        [2.55, 0.38],
        [2.32, 1.08],
        [-2.49, 1.18],
      ],
      c,
    );
    panel(
      [
        [-1.78, 1.05],
        [1.57, 1.04],
        [0.47, 1.79],
        [-0.96, 1.79],
      ],
      c,
    );
    panel(
      [
        [-1.49, 1.19],
        [1.14, 1.12],
        [0.46, 1.69],
        [-0.87, 1.69],
      ],
      glass,
      0.03,
    );
    m.box(x - 0.38, y + 1.17, -0.66, 0.081, 0.56, 0.046, navy);
    m.box(x, y + 0.48, -0.694, 2.74, 0.13, 0.055, dark);
    m.box(x + 2.16, y + 0.89, -0.681, 0.48, 0.11, 0.051, lamp);
    m.box(x - 2.26, y + 1.02, -0.686, 0.48, 0.11, 0.044, '#ff5a23');
    for (const s of sides) wheel(m, x + 1.59 * s, y + 0.48, -0.55, 0.48);
  } else if (floor === 3) {
    for (const s of sides) wheel(m, x + s * 1.13, y + 0.51, -0.89, 0.51);
    for (const [a, b, h] of [
      [-1.13, 0, 0.53],
      [-1.13, -0.63, 1.08],
      [0, -0.56, 1.31],
      [0, 0.58, 1.66],
      [1.13, 0.44, 1.91],
    ]) {
      m.branch(v(a, 0.5), v(b, h), 0.079, 0.072, steel);
    }
    m.crown(...v(0.05, 0.88), 0.42, dark);
    m.branch(v(-0.42, 1.21), v(0.45, 1.46), 0.24, 0.34, c);
    m.box(x - 0.78, y + 1.23, -0.71, 0.98, 0.16, 0.46, dark);
    m.branch(v(0.44, 1.78), v(0.02, 1.87), 0.055, 0.04, steel);
    m.crown(...v(0.83, 1.3), 0.19, lamp);
    m.branch(v(-1.61, 0.56, 0.45), v(-0.15, 0.38, 0.45), 0.12, 0.091, steel);
  } else {
    panel(
      [
        [-2.15, 0.2],
        [1.68, 0.2],
        [2.91, 1.29],
        [-2.66, 1.06],
      ],
      c,
    );
    panel(
      [
        [-2.28, 0.29],
        [1.79, 0.29],
        [2, 0.46],
        [-2.37, 0.46],
      ],
      navy,
      0.02,
    );
    panel(
      [
        [-1.94, 1.09],
        [1.87, 1.22],
        [0.65, 2.07],
        [-1.54, 2.07],
      ],
      porcelain,
    );
    panel(
      [
        [-1.52, 1.36],
        [1.21, 1.41],
        [0.51, 1.92],
        [-1.39, 1.92],
      ],
      glass,
      0.02,
    );
    m.box(x - 0.56, y + 2, -1.04, 2.73, 0.12, 1.18, lamp);
    m.box(x - 0.47, y + 2.11, -1, 0.074, 0.76, 0.15, steel);
    for (let j = -2; j < 3; j++) m.crown(...v(j * 0.57, 0.8, 0.043), 0.104, navy);
  }
}
const edge = Array.from({ length: 29 }, (_, i) =>
  i <= 16 ? -20 + 2 * i : 12 + 8 * Math.sin(((i - 16) * Math.PI) / 24),
);
function ribbon(m: VillageMesh, y: number, h: number, offset: number, c: string) {
  const point = (x: number, k: number): V => [x, k, front(x) + offset];
  for (let i = 1; i < edge.length; i++) {
    const a = edge[i - 1],
      b = edge[i];
    m.quad(point(a, y), point(b, y), point(b, y + h), point(a, y + h), c);
  }
}
export function mallGlass() {
  const m = villageMesh(true);
  ribbon(m, 0.14, 18.27, 0.04, glass);
  return m.vertices();
}
export function mall() {
  const m = villageMesh(true);
  m.box(0, 0, -12, 40, 18.58, 8, navy);
  m.box(-19.72, 0, -4, 0.58, 18.58, 8, porcelain);
  for (let i = 0; i <= 4; i++) {
    const y = 4.6 * i;
    m.box(-4, y, -4.43, 32, 0.21, 8.45, porcelain);
    for (let j = 17; j < edge.length; j++) {
      const a = edge[j - 1],
        b = edge[j];
      m.quad(
        [a, y + 0.21, -8.17],
        [b, y + 0.21, -8.17],
        [b, y + 0.21, front(b)],
        [a, y + 0.21, front(a)],
        porcelain,
      );
    }
    ribbon(m, y, 0.39, 0.16, navy);
    ribbon(m, y + 0.31, 0.084, 0.19, i === 4 ? gold : lamp);
    if (i === 4) continue;
    m.box(-4, y + 0.22, -4.13, 32, 4.33, 0.47, i % 2 ? '#70514a' : '#36707e');
    for (let j = 0; j < 16; j++) {
      m.box(-19 + 2 * j, y + 4.37, -2.1, 0.092, 0.09, 3.7, lamp);
      m.box(-19 + 2 * j, y + 0.38, -3.85, 0.13, 3.88, 0.18, steel);
    }
    m.box(-4, y + 4.21, -2.6, 32, 0.16, 4.41, '#ddc6b1');
  }
  for (const x of edge) m.box(x, 0.31, front(x), 0.086, 18.14, 0.1, steel);
  for (const { floor, name, paints } of showrooms) {
    const y = (floor - 1) * 4.6;
    for (let j = 0; j < 4; j++) exhibit(m, floor, -15.8 + j * 7.87, y + 0.79, paints[j]);
    m.box(-4, y + 3.24, 0.12, 8.24, 1.22, 0.52, navy);
    m.box(-4, y + 3.3, 0.4, 8.11, 0.05, 0.06, gold);
    letters(m, name, y + 3.58, 0.43, 0.59, lamp, -4);
  }
  for (const x of [-16, -12, 4, 8]) {
    mannequin(m, x, -1.31, x > 0 ? '#af3047' : '#e1b35d', x % 8 === 0, 0.34);
    m.box(x, 0.17, -1.3, 2.2, 0.27, 1.83, steel);
  }
  for (const s of sides) {
    m.box(-4 + s * 3.11, 0.26, -0.45, 0.43, 4.32, 0.81, porcelain);
    m.box(-4 + s * 0.2, 1.18, 0.07, 0.11, 1.42, 0.15, gold);
    const x = -4 + s * 6;
    // Two flared structural ribs, with a narrow gold light on the leading edge.
    m.branch([x, 4.64, 0.17], [x + 8 * s, 19.02, 0.17], 0.46, 0.33, porcelain);
    m.branch([x, 4.64, 0.62], [x + 8 * s, 19.02, 0.52], 0.058, 0.058, gold);
  }
  m.box(-4, 3.13, -0.1, 10, 1.49, 1.24, navy);
  letters(m, 'DURBAR MALL', 3.5, 0.54, 0.68, lamp, -4);
  // A lavender screen wraps the outer corner with a lit eight-petal motif.
  for (let j = 17; j < edge.length; j++) {
    const a = edge[j - 1],
      b = edge[j],
      p = (x: number, y: number): V => [x + 0.1, y, front(x) + 0.21];
    m.quad(p(a, 5.02), p(b, 5.02), p(b, 13.8), p(a, 13.8), j % 2 ? '#937bd9' : '#957edf');
  }
  const petal = (a: number, r: number): V => [
    17.89 + r * Math.cos(a) * 0.73,
    9.3 + r * Math.sin(a),
    -2.15 - r * Math.cos(a) * 0.73,
  ];
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    m.quad(petal(a, 0.18), petal(a - 0.31, 1.19), petal(a, 2.1), petal(a + 0.31, 1.19), lamp);
  }
  for (let i = -3; i <= 3; i++) {
    const x = -4 + i * 4.59;
    m.box(x, 18.62, -2, 0.16, 2.23, 0.18, steel);
    m.box(x, 20.85, -6, 4.61, 0.17, 10.21, '#ead7b1');
  }
  m.box(-4, 18.59, 0.23, 17.18, 2.44, 0.44, navy);
  for (const h of [18.66, 20.87]) m.box(-4, h, 0.47, 16.94, 0.063, 0.06, gold);
  letters(m, 'DURBAR MALL', 19.19, 0.49, 1.18, lamp, -4);
  return m.vertices();
}
