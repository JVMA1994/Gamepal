import { villageMesh, type V, type VillageMesh } from '../lounge/mesh';
import { turn } from './chaityas';
import { awning, balloons, bull, trident, incense, shades, offerings } from './maruCourt';
import { gilt, signs, wood, stone, ivory } from './templeCarving';
const red = '#ce2329',
  blue = '#1579cb',
  ink = '#242029',
  brass = '#c88628',
  orange = '#ff7311',
  yellow = '#ffc322';
const dyes = [red, orange, yellow, '#1ca256', '#d83376', blue];

function nandi(m: VillageMesh, [x, z]: number[]) {
  for (const [y, w, h] of [
    [0, 1.36, 0.118],
    [0.118, 1.21, 0.46],
    [0.578, 1.36, 0.094],
    [0.672, 1.08, 0.083],
  ])
    m.box(x, y, z, w, h, w + 0.74, y > 0.66 ? brass : '#817668', y > 0.66 ? gilt : stone);
  for (let i = -6; i <= 6; i++) m.crown(x + i * 0.086, 0.551, z - 0.99, 0.044, stone);
  const bead = (a: number, b: number, c: number, r: number, color = brass) =>
    m.crown(x + a, b, z + c, r, color);
  const limb = (a: V, b: V, r: number, s: number, c = brass) =>
    m.branch([x + a[0], a[1], z + a[2]], [x + b[0], b[1], z + b[2]], r, s, c);
  limb([0, 1.026, -0.415], [0, 1.045, 0.233], 0.286, 0.32);
  bead(0, 1.016, -0.427, 0.345);
  bead(0, 1.32, 0.17, 0.238, gilt);
  limb([0, 1.026, 0.29], [0, 1.376, 0.539], 0.286, 0.213);
  bead(0, 1.396, 0.602, 0.266, gilt);
  bead(0, 1.338, 0.796, 0.158, brass);
  for (const s of signs) {
    limb([s * 0.267, 0.869, -0.54], [s * 0.277, 0.838, 0.53], 0.1, 0.077, gilt);
    bead(s * 0.221, 0.973, -0.419, 0.215);
    limb([s * 0.14, 1.52, 0.593], [s * 0.219, 1.707, 0.561], 0.073, 0.011, '#6e441d');
    limb([s * 0.184, 1.433, 0.53], [s * 0.333, 1.468, 0.443], 0.071, 0.027);
    bead(s * 0.155, 1.414, 0.749, 0.033, ink);
  }
  limb([0, 1.186, -0.687], [0.124, 0.867, -0.838], 0.044, 0.027);
  for (let i = 0; i < 14; i++) {
    const a = (i / 13 - 0.5) * Math.PI;
    bead(
      0.276 * Math.sin(a),
      1.389 - 0.318 * Math.cos(a),
      0.357 + 0.178 * Math.cos(a),
      0.064,
      i % 3 ? orange : yellow,
    );
  }
  bead(0, 1.491, 0.771, 0.041, red);
}
export function trishul(m: VillageMesh, x: number, z: number) {
  m.box(x, 0, z, 0.85, 0.57, 0.85, stone, ivory);
  turn(
    m,
    x,
    0.57,
    z,
    0.238,
    [
      [0.16, 0.09, brass],
      [0.11, 0.033, gilt],
      [2.7, 0.028, brass],
      [0.1, 0.06, gilt],
      [0.27, 0, gilt],
    ],
    9,
  );
  for (const s of signs) {
    m.branch([x, 3.06, z], [x + s * 0.29, 3.2, z], 0.031, 0.03, gilt);
    m.branch([x + s * 0.29, 3.2, z], [x + s * 0.217, 3.5, z], 0.037, 0.004, gilt);
    m.branch([x, 2.81, z], [x + s * 0.173, 2.81, z], 0.044, 0.101, wood);
    m.branch([x + s * 0.173, 2.81, z], [x + s * 0.179, 2.81, z], 0.101, 0, brass);
  }
  m.quad([x, 2.7, z], [x + 0.32, 2.79, z - 0.15], [x + 0.44, 1.91, z - 0.087], [x + 0.13, 1.87, z], red);
}
function puja(m: VillageMesh) {
  nandi(m, bull);
  const [x, z] = trident;
  trishul(m, x, z);
  const [u, v] = incense;
  turn(
    m,
    u,
    0,
    v,
    0.246,
    [
      [0.094, 0.234, stone],
      [0.35, 0.138, '#736c5d'],
      [0.122, 0.261, stone],
      [0.02, 0, ivory],
    ],
    10,
  );
  turn(
    m,
    u,
    0.56,
    v,
    0.13,
    [
      [0.124, 0.27, '#8a4b20'],
      [0.034, 0.288, gilt],
      [0.04, 0.27, wood],
      [0.003, 0, stone],
    ],
    14,
  );
  for (let j = 0; j < 17; j++) {
    const a = j * 39.8,
      h = 0.986 + 0.092 * Math.sin(j * 7);
    m.branch(
      [u + 0.15 * Math.cos(a), 0.751, v + 0.15 * Math.sin(a)],
      [u + 0.204 * Math.cos(a), h, v + 0.186 * Math.sin(a)],
      0.006,
      0.004,
      ink,
    );
    m.crown(u + 0.204 * Math.cos(a), h, v + 0.186 * Math.sin(a), 0.009, orange);
  }
  const [a, b] = offerings;
  m.box(a, 0, b, 0.64, 0.143, 0.64, stone);
  turn(
    m,
    a,
    0.14,
    b,
    0.139,
    [
      [0.166, 0.293, brass],
      [0.162, 0.14, gilt],
      [0.06, 0.196, red],
      [0.077, 0.024, '#42933b'],
    ],
    12,
  );
  m.crown(a, 0.598, b, 0.136, '#975730');
  for (const [p, q] of [bull, offerings, [80, 152], [51, 167]]) {
    for (let i = 0; i < 186; i++) {
      const r = 0.19 + 2.43 * (((i * 47) % 187) / 187) ** 2;
      const x = p + Math.cos(i * 7.9) * r,
        z = q + Math.sin(i * 7.9) * r;
      m.tri(
        [x - 0.032, 0.009, z],
        [x, 0.01, z + 0.036],
        [x + 0.034, 0.01, z - 0.024],
        [yellow, red, ivory, orange][i % 4],
      );
    }
  }
}
export function powder(m: VillageMesh, x: number, y: number, z: number, i: number) {
  turn(
    m,
    x,
    y,
    z,
    0.114,
    [
      [0.076, 0.194, brass],
      [0.021, 0.189, gilt],
      [0.064, 0.091, dyes[i % 6]],
      [0.075, 0, dyes[i % 6]],
    ],
    9,
  );
}
export function flowers(m: VillageMesh, x: number, z: number, alongX: boolean) {
  for (let i = -7; i <= 7; i++) {
    const u = x + (alongX ? i * 0.153 : 0),
      v = z + (alongX ? 0 : i * 0.153),
      h = 0.515 + 0.344 * Math.cos(3.2 * i);
    for (let j = 0; j < 7; j++)
      m.box(u, 1.85 - ((j + 1) * h) / 7, v, 0.071, h / 7, 0.071, (j + i) % 3 ? orange : yellow);
  }
}
export function flowerStand(m: VillageMesh, x: number, z: number, j: number) {
  m.branch([x, 0, z], [x, 2.72, z], 0.032, 0.022, ink);
  const pt = (i: number, r: number, y: number): V => [
    x + Math.cos((i * Math.PI) / 8) * r,
    y,
    z + Math.sin((i * Math.PI) / 8) * r,
  ];
  for (let i = 0; i < 16; i++) {
    const c = Math.floor(i / 2) % 2 ? ivory : j ? blue : '#189e58';
    m.tri(pt(i, 1.13, 2.33), pt(i + 1, 1.13, 2.33), [x, 2.63, z], c);
    m.quad(pt(i, 1.13, 2.33), pt(i + 1, 1.13, 2.33), pt(i + 1, 1.45, 2.146), pt(i, 1.45, 2.146), c);
  }
  for (const s of signs) m.box(x + s * 1.22, 0, z - 0.24, 0.037, 1.906, 0.038, wood);
  m.box(x, 1.85, z - 0.24, 2.57, 0.052, 0.06, wood);
  flowers(m, x, z - 0.24, true);
  m.box(x, 0, z - 0.732, 2.56, 0.015, 0.71, j ? blue : red);
  for (let k = 0; k < 6; k++) powder(m, x + (k - 2.5) * 0.409, 0.016, z - 0.818, k + j);
}
export function maruMarket() {
  const m = villageMesh(true);
  puja(m);
  shades.forEach(([x, z], j) => {
    flowerStand(m, x, z, j);
  });
  const [a, b] = awning;
  for (const s of signs) for (const t of signs) m.box(a + s * 0.89, 0, b + t * 1.48, 0.038, 2.24, 0.038, ink);
  for (let j = -6; j <= 6; j++)
    m.box(a, 2.12, b + j * 0.25, 1.97, 0.147, 0.25, j % 2 ? '#438cd3' : '#bddbf4');
  m.box(a + 0.45, 0, b, 0.874, 0.69, 2.9, '#2855a1', blue);
  m.box(a + 0.89, 1.85, b, 0.036, 0.045, 2.99, wood);
  flowers(m, a + 0.89, b, false);
  for (let j = -3; j <= 3; j++) powder(m, a + 0.59, 0.69, b + j * 0.408, j + 3);
  m.box(balloons[0], 0, balloons[1], 0.42, 0.09, 0.46, wood);
  return m.vertices();
}
export function toyBunch() {
  const m = villageMesh(true);
  for (let i = 0; i < 15; i++) {
    const x = 0.414 * Math.sin(i * 5.04),
      z = 0.409 * Math.cos(i * 5.04),
      y = 1.98 + i * 0.073;
    m.branch([0, 0, 0], [x, y, z], 0.007, 0.004, ink);
    m.crown(x, y, z, 0.222, dyes[i % 6]);
    m.crown(x - 0.087, y + 0.067, z + 0.134, 0.038, ivory);
  }
  return m.vertices();
}
export function rickshaw() {
  const m = villageMesh(true),
    frame = '#183f71';
  for (const [x, z] of [
    [-0.583, -0.55],
    [0.583, -0.55],
    [0, 0.933],
  ]) {
    const pt = (i: number, r: number, dx = 0): V => [
      x + dx,
      0.367 + r * Math.sin((i * Math.PI) / 14),
      z + r * Math.cos((i * Math.PI) / 14),
    ];
    for (let i = 0; i < 28; i++) {
      for (const s of signs)
        m.quad(pt(i, 0.365), pt(i + 1, 0.365), pt(i + 1, 0.322, s * 0.037), pt(i, 0.322, s * 0.037), ink);
      m.quad(
        pt(i, 0.322, -0.037),
        pt(i + 1, 0.322, -0.037),
        pt(i + 1, 0.322, 0.037),
        pt(i, 0.322, 0.037),
        stone,
      );
      if (i % 2 === 0) m.branch(pt(i, 0.02), pt(i + 0.36, 0.32), 0.005, 0.004, '#656979');
      if (x && i > 1 && i < 13)
        m.quad(
          pt(i, 0.404, -0.069),
          pt(i + 1, 0.404, -0.069),
          pt(i + 1, 0.404, 0.069),
          pt(i, 0.404, 0.069),
          red,
        );
    }
    m.branch([x - 0.077, 0.367, z], [x + 0.077, 0.367, z], 0.039, 0.038, ink);
  }
  for (const s of signs) {
    m.branch([s * 0.53, 0.367, -0.55], [s * 0.07, 0.35, 0.418], 0.029, 0.026, frame);
    m.branch([s * 0.062, 0.367, 0.933], [s * 0.052, 1.12, 0.765], 0.023, 0.02, frame);
    m.branch([0, 1.12, 0.765], [s * 0.306, 1.16, 0.717], 0.016, 0.019, stone);
    m.box(s * 0.495, 0.584, -0.56, 0.091, 0.39, 0.702, frame, red);
    m.box(s * 0.51, 0.972, -0.56, 0.047, 0.544, 0.052, gilt);
  }
  m.branch([0, 0.357, 0.414], [0, 0.979, 0.251], 0.029, 0.02, frame);
  m.branch([0, 0.35, 0.414], [0, 0.976, 0.807], 0.026, 0.021, frame);
  m.branch([0, 0.984, 0.807], [0, 0.81, 0.284], 0.023, 0.023, frame);
  m.box(0, 0.94, 0.252, 0.237, 0.08, 0.181, ink);
  m.box(0, 0.35, -0.41, 1.087, 0.142, 1.02, frame);
  m.box(0, 0.47, -0.612, 0.98, 0.277, 0.55, '#a6122b', red);
  m.box(0, 0.735, -0.865, 1.06, 0.764, 0.124, red);
  const pt = (i: number, z: number, r = 0.55): V => [
    r * Math.cos((i * Math.PI) / 24),
    1.49 + r * Math.sin((i * Math.PI) / 24),
    z,
  ];
  for (let i = 0; i < 24; i++) {
    m.quad(pt(i, -0.926), pt(i + 1, -0.926), pt(i + 1, -0.133), pt(i, -0.133), i % 6 === 1 ? '#de5230' : red);
    m.quad(
      pt(i, -0.134),
      pt(i + 1, -0.134),
      pt(i + 1, -0.134, 0.494),
      pt(i, -0.134, 0.494),
      i % 2 ? yellow : red,
    );
    m.tri([0, 1.486, -0.926], pt(i, -0.926), pt(i + 1, -0.926), frame);
    m.quad(
      pt(i, -0.78, 0.555),
      pt(i + 1, -0.78, 0.555),
      pt(i + 1, -0.31, 0.555),
      pt(i, -0.31, 0.555),
      '#20845c',
    );
    if (i % 2 === 0) m.crown(...pt(i, -0.52, 0.558), 0.061, i % 4 ? yellow : ivory);
  }
  m.tri([-0.52, 1.42, -0.934], [0.05, 1.95, -0.934], [0.51, 1.42, -0.934], ivory);
  m.tri([-0.49, 1.42, -0.941], [0.11, 1.806, -0.941], [0.51, 1.42, -0.941], '#208459');
  for (let j = -2; j <= 2; j++) m.crown(j * 0.194, 1.141, -0.945, 0.071, j % 2 ? yellow : ivory);
  return m.vertices();
}
