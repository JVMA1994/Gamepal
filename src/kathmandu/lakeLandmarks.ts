import { villageMesh, type V, type VillageMesh } from '../lounge/mesh';
import { arch, facade, faces, turn } from './chaityas';
import { elevation, finial, signs } from './templeCarving';
import { letters } from './shops';
import { label } from './pasal';
import { pond } from './lakesidePath';

const ivory = '#fff9e9',
  trim = '#d7d3c7',
  shade = '#b7afa1',
  dark = '#30303b',
  gold = '#e5ae4a',
  red = '#aa492e';
const front = facade(0, 0, 0);
export function schoolBay() {
  const m = villageMesh(true);
  for (let i = 0; i < 4; i++) {
    const y = i * 3.68,
      h = i === 3 ? 1.64 : 2.53;
    if (i < 2) {
      for (const [j, c] of [shade, ivory, trim, ivory, dark].entries())
        arch(m, front, 0, y + 0.62, 0.03 + 0.021 * j, 2.87 - 0.32 * j, 3.05 - 0.15 * j, c);
      m.box(0, y + 3.17, 0.136, 0.29, 0.47, 0.21, gold);
    } else {
      m.box(0, y + 0.45, 0.04, 2.11, h + 0.49, 0.18, trim);
      m.box(0, y + 0.61, 0.139, 1.69, h, 0.12, dark);
      m.box(0, y + h + 0.69, 0.147, 2.33, 0.16, 0.27, ivory);
    }
    m.box(0, y + 0.58, 0.161, 1.45, h - 0.32, 0.089, '#435160');
    for (const s of signs) m.box(0.36 * s, y + 0.61, 0.23, 0.064, h - 0.16, 0.055, dark);
    for (const f of [0.36, 0.76]) m.box(0, y + 0.59 + h * f, 0.238, 1.58, 0.075, 0.073, dark);
    m.box(0, y + 0.42, 0.14, 2.17, 0.21, 0.42, ivory);
  }
  return m.vertices();
}
export function school() {
  const m = villageMesh(true);
  m.box(5.02, 0, -7, 51, 14.86, 14, ivory);
  for (const y of [3.6, 7.31, 10.98, 14.69]) {
    m.box(5.02, y, -7, 51, 0.26, 14.72, trim);
    m.box(5.02, y + 0.26, -7, 51, 0.165, 14.44, ivory);
  }
  for (const s of signs) {
    m.quad(
      [-20.5, 15.11, -7 + s * 7.4],
      [30.5, 15.11, -7 + s * 7.4],
      [30.5, 17, -7],
      [-20.5, 17, -7],
      '#925849',
    );
    for (let i = 0; i < 5; i++) m.box(0, 0.135 * i, 4.69 - 0.18 * i, 10, 0.135, 1.94 - 0.36 * i, trim, ivory);
    for (let i = 0; i < 12; i++) m.box(s * (2.44 + i * 0.31), 5.45, 3.72, 0.14, 1, 0.17, ivory);
    m.box(4.32 * s, 6.33, 3.72, 3.9, 0.15, 0.36, ivory);
  }
  m.box(0, 0, 1.97, 12.1, 0.675, 3.95, shade, trim);
  for (const x of [-5.81, -3.68, -1.29, 1.29, 3.68, 5.81]) {
    m.box(x, 0.65, 3.46, 0.72, 0.33, 0.72, trim);
    turn(
      m,
      x,
      0.98,
      3.46,
      0.34,
      [
        [0.16, 0.27, ivory],
        [3.33, 0.22, ivory],
        [0.14, 0.36, gold],
        [0.23, 0.4, gold],
        [0.13, 0.41, trim],
      ],
      10,
    );
  }
  m.box(0, 4.87, 1.94, 12.61, 0.65, 4.1, trim, shade);
  m.box(0, 5.43, 1.97, 12.91, 0.17, 4.43, ivory);
  for (const [i, c] of [shade, ivory, trim, ivory].entries()) {
    const w = 6.34 - i * 0.39,
      d = 4.07 + i * 0.056;
    m.tri([-w, 5.57, d], [w, 5.57, d], [0, 8.95 - i * 0.21, d], c);
  }
  label(m, 'दरबार हाई स्कूल', 0, 6.77, 4.27, 0.45, dark);
  letters(m, 'DURBAR HIGH SCHOOL', 6.09, 4.27, 0.375, dark);
  letters(m, 'RANIPOKHARI KATHMANDU', 5.76, 4.27, 0.189, dark);
  return m.vertices();
}
function balusters(m: VillageMesh, side: number, n: number, z: number, y: number) {
  const { at, box } = elevation(m, side);
  for (const h of [0, 0.81]) box(0, y + h, z, n * 0.53 + 0.14, 0.126, 0.222, ivory);
  for (let i = 0; i < n; i++) {
    const u = (i - n / 2) * 0.53;
    for (const s of signs) {
      const a = at(u, y + (s === 1 ? 0.1 : 0.84), z),
        b = at(u + 0.53, y + (s === 1 ? 0.84 : 0.1), z);
      m.quad(a, b, [b[0], b[1] + 0.087, b[2]], [a[0], a[1] + 0.087, a[2]], ivory);
    }
  }
}
export function lakeShrine() {
  const m = villageMesh(true);
  for (let i = 0; i < 6; i++) {
    const w = 15 - i * 0.71,
      y = -0.67 + i * 0.378;
    m.box(0, y, 0, w, 0.38, w, i ? trim : '#8d8071', ivory);
    m.box(0, y + 0.298, 0, w + 0.16, 0.08, w + 0.16, ivory);
  }
  for (const [y, w, h, c] of [
    [1.58, 11.7, 0.19, red],
    [1.77, 11.86, 0.18, ivory],
    [1.95, 6.3, 0.34, red],
    [2.29, 6.47, 0.12, ivory],
    [2.41, 4.57, 6.36, ivory],
    [5.78, 7.64, 0.37, trim],
    [6.11, 7.89, 0.17, ivory],
    [8.65, 4.87, 0.28, trim],
    [8.91, 5.18, 0.14, ivory],
  ] as const)
    m.box(0, y, 0, w, h, w, c);
  for (const side of faces) {
    const { at, box } = elevation(m, side);
    balusters(m, side, 20, 5.35, 1.952);
    balusters(m, side, 14, 3.68, 6.28);
    for (const x of [-3.45, -1.07, 1.07]) {
      const pt = at(x, 2.09, 3.45);
      box(x, 1.95, 3.45, 0.5, 0.57, 0.5, trim);
      turn(
        m,
        ...pt,
        0.235,
        [
          [0.46, 0.159, ivory],
          [2.91, 0.135, ivory],
          [0.39, 0.253, trim],
        ],
        8,
      );
      box(x, 5.65, 3.45, 0.55, 0.21, 0.55, ivory);
    }
    arch(m, at, 0, 2.36, 2.328, 1.92, 3.25, trim);
    arch(m, at, 0, 2.38, 2.368, 1.5, 3.01, dark);
    box(0, 2.36, 2.398, 0.081, 2.79, 0.1, gold);
    box(0, 7.09, 2.32, 1.04, 1.19, 0.09, shade);
    for (let j = -2; j <= 2; j++)
      for (let i = 0; i < 6; i++) box(j * 0.19, 7.154 + i * 0.187, 2.386, 0.12, 0.13, 0.061, dark);
    const [x, , z] = at(5.37, 0, 5.37);
    m.box(x, 1.77, z, 1.13, 1.62, 1.13, ivory);
    m.box(x, 2.1, z, 1.18, 0.125, 1.18, red);
    turn(
      m,
      x,
      3.39,
      z,
      0.79,
      [
        [0.22, 0.48, trim],
        [0.27, 0.42, ivory],
        [0.39, 0.071, ivory],
      ],
      8,
    );
    finial(m, x, 4.27, z, 0.36, ivory);
    finial(m, ...at(2, 9, 2), 0.52, ivory);
  }
  turn(
    m,
    0,
    9,
    0,
    2.09,
    [
      [0.24, 2.25, trim],
      [0.186, 2.04, ivory],
      [0.43, 2.08, ivory],
      [0.54, 1.99, ivory],
      [0.45, 1.76, ivory],
      [0.38, 1.33, ivory],
      [0.35, 0.66, ivory],
      [0.21, 0.37, ivory],
    ],
    28,
  );
  finial(m, 0, 11.38, 0, 1.04);
  return m.vertices();
}
export function reservoir() {
  const m = villageMesh(true),
    { width: w, depth: d } = pond;
  m.box(0, -0.83, 0, w, 0.38, d, '#598988');
  for (const side of faces) {
    const { box } = elevation(m, side),
      l = side % 2 ? d : w,
      z = (side % 2 ? w : d) / 2;
    box(0, -1, z + 1.51, l + 6, 1, 3.04, '#9c573b', '#bd8c66');
    box(0, -0.54, z + 0.34, l, 0.44, 0.93, '#bda994');
    box(0, -0.12, z + 0.79, l, 0.148, 0.62, ivory);
  }
  for (let i = 0; i < 9; i++) {
    const x = 7.17 + i * 3.16;
    m.box(x, -0.66, 0, 0.67, 2.28, 3.6, red);
    for (let j = 0; j < 10; j++) {
      const pt = (k: number, y: number, z: number): V => [
        x + 1.58 + 1.31 * Math.cos((k * Math.PI) / 10),
        y,
        z,
      ];
      const arc = (k: number, z: number) => pt(k, 0.01 + 1.29 * Math.sin((k * Math.PI) / 10), z);
      for (const z of [-1.8, 1.8]) m.quad(arc(j, z), arc(j + 1, z), pt(j + 1, 1.68, z), pt(j, 1.68, z), red);
      m.quad(arc(j, 1.8), arc(j, -1.8), arc(j + 1, -1.8), arc(j + 1, 1.8), '#663629');
    }
  }
  m.box(19.8, 1.53, 0, 27.6, 0.28, 3.82, '#d77b4f', ivory);
  for (const s of signs) {
    for (const h of [1.81, 2.58]) m.box(19.8, h, 1.79 * s, 27.6, 0.12, 0.22, ivory);
    for (let i = 0; i < 58; i++) m.box(6 + i * 0.48, 1.9, 1.79 * s, 0.11, 0.72, 0.12, ivory);
  }
  for (let i = 0; i < 11; i++) m.box(33.45 + i * 0.32, 0, 0, 0.33, 1.81 - 0.16 * i, 3.78, red, trim);
  return m.vertices();
}
