import { villageMesh, type V, type VillageMesh } from '../lounge/mesh';
import { roof } from './district';
import { letters } from './shops';
import { palms } from './avenue';

const brick = '#bd593c',
  sand = '#f1d9ba',
  slate = '#383743',
  glass = '#253846',
  light = '#fff4bf',
  brass = '#ffbe54',
  tile = '#565c60';
// A shallow concave facade with projecting corner bays and a taller centre pavilion.
function resort(m: VillageMesh) {
  const cream = '#ffeacc',
    stone = '#d69562',
    gold = '#de9937';
  const wall = (x: number) => -25 + 4.2 * (x / 20) ** 2;
  const panel = (a: number, b: number, y: number, h: number, d: number, c: string) => {
    const l = wall(a) + d,
      r = wall(b) + d;
    m.quad([a, y, l], [b, y, r], [b, y + h, r], [a, y + h, l], c);
  };
  for (let i = -10; i < 10; i++) {
    const a = i * 2,
      b = a + 2,
      x = a + 1,
      yTop = Math.abs(x) < 6 ? 24 : Math.abs(x) > 16 ? 21 : 22;
    const front = wall(x);
    m.box(x, 0, (front - 36) / 2, 2, yTop + 3.76, front + 34, stone);
    panel(a, b, 0, yTop + 3.7, 0, '#f6cca1');
    for (let j = 0; j < 8; j++) {
      const y = 0.27 + j * (yTop / 8);
      panel(a + 0.3, b - 0.3, y, 1.99, 0.08, '#92523b');
      panel(a + 0.38, b - 0.38, y + 0.09, 1.78, 0.113, (i * 3 + j * 5) % 9 === 0 ? '#ffbe54' : glass);
      panel(a + 0.4, b - 0.4, y + 1.4, 0.36, 0.14, '#3d5262');
      panel(a + 0.24, b - 0.24, y - 0.1, 0.19, 0.18, cream);
    }
    for (const [y, h, c] of [
      [3.33, 0.3, cream],
      [6.2, 0.09, brass],
      [yTop - 0.3, 0.4, gold],
      [yTop + 0.1, 0.14, light],
      [yTop + 3.35, 0.38, stone],
      [yTop + 3.73, 0.18, light],
    ] as const) {
      m.box(x, y, front - 0.39, 2.02, h, 1.99, c);
    }
    panel(a, a + 0.17, 0, yTop, 0.18, cream);
    panel(a + 0.24, b - 0.24, yTop + 0.26, 2.06, 0.11, glass);
    const arch = (k: number, r: number): V => {
      const t = (k * Math.PI) / 10,
        px = x + r * Math.cos(t);
      return [px, yTop + 2.32 + r * Math.sin(t), wall(px) + 0.12];
    };
    for (let k = 0; k < 10; k++) {
      m.tri([x, yTop + 2.32, wall(x) + 0.12], arch(k, 0.76), arch(k + 1, 0.76), glass);
      m.quad(arch(k, 0.76), arch(k, 0.92), arch(k + 1, 0.92), arch(k + 1, 0.76), light);
    }
    m.branch([a, yTop + 0.24, wall(a) + 0.21], [a, yTop + 2.47, wall(a) + 0.21], 0.176, 0.14, cream);
    m.box(a, yTop + 2.31, wall(a) + 0.21, 0.46, 0.17, 0.44, brass);
  }
  for (const s of [-1, 1]) {
    for (const a of [5.92, 15.97, 19.74]) {
      const h = a < 6 ? 27.9 : a < 16 ? 25.9 : 24.9;
      m.box(a * s, 0, (wall(a) - 35) / 2, 0.48, h, 35 + wall(a) + 0.82, cream);
      m.box(a * s, 0, wall(a) + 0.431, 0.08, h, 0.051, brass);
    }
    m.box(18 * s, 0, -28, 4, 24.69, 11, stone);
    for (let k = 0; k < 5; k++)
      for (let j = 0; j < 9; j++) m.box(20 * s, 0.6 + j * 2.6, -23.7 - k * 2, 0.12, 1.78, 1.23, glass);
    m.box(11 * s, 0, -30, 10, 25.6, 8, stone);
  }
  m.box(0, 0, -31, 12, 27.73, 10, stone);
  m.box(0, 27.85, -29.12, 12.57, 1.96, 10.48, stone);
  m.box(0, 28, -23.79, 12.3, 1.63, 0.23, '#753433');
  letters(m, 'SOLTINI', 28.19, -23.64, 1.194, light);
  for (const [w, h, z, y] of [
    [6.9, 2.75, -23.65, 29.82],
    [5.82, 2.12, -23.55, 30.02],
    [4.83, 1.58, -23.52, 30.2],
  ]) {
    m.tri([-w, y, z], [w, y, z], [0, y + h, z], w > 6 ? cream : w > 5 ? gold : sand);
    for (const s of [-1, 1]) m.branch([s * w, y, z], [0, y + h, z], 0.103, 0.101, light);
    m.box(0, y, z, w * 2, 0.09, 0.27, brass);
  }
  m.crown(0, 30.89, -23.5, 0.57, brass);
}
export function palm(m: VillageMesh, x: number, z: number, h: number) {
  m.branch([x, 0, z], [x + 0.23, h, z], 0.26, 0.14, '#7a5846');
  for (let i = 0; i < 11; i++) {
    const a = i * 2.4;
    const leaf = (r: number, y: number, w: number): V => [
      x + 0.23 + r * Math.cos(a) - w * Math.sin(a),
      h + y,
      z + r * Math.sin(a) + w * Math.cos(a),
    ];
    const tip = leaf(2.18 + (i % 3) * 0.34, -0.97 + (i % 4) * 0.46, 0),
      knee = leaf(1, 0.39 + (i % 4) * 0.18, 0);
    for (const s of [-1, 1]) {
      const mid = leaf(1.12, 0.29 + (i % 4) * 0.17, 0.34 * s);
      m.tri(leaf(0, 0, 0), knee, mid, '#41713a');
      m.tri(mid, knee, tip, i % 2 ? '#3c7335' : '#67903d');
    }
  }
}
export function hotel() {
  const m = villageMesh(true);
  m.box(0, -0.41, -17, 40, 0.482, 34, '#c2ac94');
  resort(m);
  // The low wings leave the street frontage open to the water show.
  for (const side of [-1, 1]) {
    const x = side * 16.25;
    m.box(x, 0, -13.9, 7.5, 5.45, 20, sand);
    m.box(x, 5.35, -13.9, 7.79, 0.29, 20, brass);
    roof(m, x, 5.64, -13.9, 8.06, 20.22, 1.39, tile);
    for (let i = 0; i < 8; i++) {
      const z = -5.48 - i * 2.06;
      m.box(side * 12.5, 0.32, z, 0.15, 3.92, 1.7, glass);
      m.box(side * 12.4, 0.32, z, 0.17, 3.82, 0.08, brass);
      m.branch([side * 12.26, 0.1, z + 1], [side * 12.26, 4.95, z + 1], 0.19, 0.16, sand);
    }
  }
  m.box(-13, 0, -4.66, 13.9, 5.2, 9.16, sand);
  roof(m, -13, 5.2, -4.66, 14.4, 9.6, 1.72, tile);
  m.box(16.25, 0, -3.17, 7.5, 5.39, 3.18, sand);
  for (let i = 0; i < 3; i++) m.box(14 + i * 2.2, 0.4, -1.53, 1.52, 3.77, 0.18, glass);
  m.box(16.25, 5.36, -3.17, 7.8, 0.25, 3.52, brass);
  roof(m, 16.25, 5.6, -3.17, 8, 3.82, 1.32, tile);
  // Brick-lined arrival walk to the main portico.
  m.box(9.6, 0.073, -12.5, 3.64, 0.026, 25, '#bf7960');
  for (const x of [7.86, 11.34]) m.box(x, 0.102, -12.5, 0.09, 0.016, 25, sand);
  m.box(8, 0.1, -24.8, 7.81, 3.2, 0.52, glass);
  for (let i = -3; i <= 3; i++) m.box(8 + i * 1.06, 0.1, -24.47, 0.076, 3.12, 0.135, brass);
  for (const s of [-1, 1]) m.box(8 + s * 0.16, 1.11, -24.35, 0.065, 1.04, 0.09, light);
  m.box(8, 3.16, -23.51, 8.71, 0.5, 3.44, slate);
  for (const s of [-1, 1]) {
    m.box(8 + 3.92 * s, 0.08, -22, 0.42, 3.22, 0.44, brick);
    m.box(8 + 3.92 * s, 2.91, -22, 0.69, 0.33, 0.62, sand);
  }
  roof(m, 8, 3.66, -23.5, 9.33, 4.38, 1.12, tile);
  // Low entrance wall with a gilded nameplate.
  m.box(1, 0.06, -0.72, 11.5, 1.76, 0.92, brick);
  m.box(1, 1.82, -0.72, 11.85, 0.16, 1.14, sand);
  m.box(1, 0.34, -0.23, 10.71, 1.34, 0.15, slate);
  letters(m, 'SOLTINI HOTEL', 0.67, -0.11, 0.656, light, 1);
  for (const x of [-4.8, 6.82, 12.46]) {
    m.box(x, 0, -0.72, 0.69, 2.37, 0.72, brick);
    m.box(x, 2.37, -0.72, 0.93, 0.15, 0.98, sand);
    m.crown(x, 2.83, -0.72, 0.414, brass);
  }
  // One shared entrance. The raised roof spans the drive, with a small
  // gatehouse in the wing and the casino inside the main hotel portico.
  for (const x of [6.69, 12.55]) {
    m.box(x, 0.04, -0.67, 0.83, 4.07, 1.19, sand);
    for (const y of [0.08, 3.46, 3.83]) m.box(x, y, -0.67, 1.04, 0.18, 1.43, slate);
    m.box(x, 1.56, -0.045, 0.59, 0.86, 0.08, slate);
    letters(m, 'IN', 1.85, 0.008, 0.204, light, x);
  }
  m.box(9.62, 3.98, -0.52, 8.22, 1.48, 1.43, slate);
  letters(m, 'SOLTINI', 4.75, 0.22, 0.56, light, 9.62);
  letters(m, 'HOTEL AND CASINO', 4.24, 0.22, 0.325, brass, 9.62);
  m.box(9.62, 5.35, -0.59, 9.34, 0.15, 3.71, brass);
  roof(m, 9.62, 5.5, -0.59, 9.68, 4.04, 1.27, tile);
  for (const x of [7.68, 11.52]) {
    m.branch([x, 3.58, -0.31], [x, 4.02, -0.31], 0.034, 0.034, brass);
    m.crown(x, 3.47, -0.31, 0.24, light);
  }
  m.box(14.64, 0.21, -0.96, 3.32, 2.79, 1.48, brick);
  m.box(14.64, 1.16, -0.19, 3.2, 1.71, 0.093, glass);
  for (const x of [13.52, 14.64, 15.76]) m.box(x, 1.16, -0.1, 0.071, 1.71, 0.09, brass);
  roof(m, 14.64, 3, -0.96, 3.97, 2.4, 0.86, tile);
  m.box(8, 3.02, -21.71, 7.43, 0.75, 0.23, slate);
  letters(m, 'HOTEL AND CASINO', 3.22, -21.56, 0.35, light, 8);
  // Lounge windows and flower boxes replace the former outside casino door.
  for (let i = 0; i < 5; i++) {
    const x = -18.41 + i * 2.55;
    m.box(x, 0.51, -0.01, 2.18, 3.33, 0.22, glass);
    m.box(x, 0.51, 0.12, 0.09, 3.33, 0.092, brass);
    m.box(x, 3.11, 0.12, 2.2, 0.076, 0.091, brass);
    m.box(x, 0.11, 0.16, 2.32, 0.54, 0.52, slate);
    for (let j = -3; j <= 3; j++) m.crown(x + j * 0.32, 0.73, 0.17, 0.24, j % 3 ? '#377448' : '#cf5265');
  }
  m.box(-13, 4, -0.071, 13.72, 0.92, 0.43, slate);
  letters(m, 'SOLTINI LOUNGE', 4.18, 0.16, 0.51, light, -13);
  // Pool, coping, timber footbridge and a pair of lawns.
  m.box(-0.47, 0.074, -10, 13.17, 0.14, 10.28, sand);
  m.box(-0.47, 0.215, -10, 12.54, 0.016, 9.66, '#22cce9');
  for (const z of [-5.45, -14.55]) m.box(-0.47, 0.232, z, 12.25, 0.006, 0.17, '#1687b1');
  m.box(-0.47, 0.076, -18.86, 13.13, 0.055, 5.93, '#81ad4c');
  for (let i = 0; i < 9; i++) {
    m.box(-3 + i * 0.33, 0.235, -10, 0.317, 0.116, 10.38, '#895139');
  }
  for (const x of [-3.09, -0.27]) {
    m.box(x, 1.16, -10, 0.083, 0.076, 10.3, slate);
    for (let i = 0; i < 9; i++) m.box(x, 0.33, -15 + i * 1.25, 0.069, 0.86, 0.064, slate);
  }
  for (let j = 0; j < 4; j++) {
    const z = -6.31 - j * 2.41;
    m.box(-9.39, 0.079, z, 2.44, 0.4, 0.99, slate);
    m.box(-9.39, 0.48, z, 2.47, 0.13, 1, sand);
    m.box(-10.22, 0.61, z, 0.66, 0.18, 0.87, light);
  }
  for (const { x, z } of palms) {
    m.box(x, 0.08, z, 1.63, 0.34, 1.63, brick);
    m.box(x, 0.42, z, 1.74, 0.124, 1.74, sand);
    m.crown(x, 0.78, z, 0.93, '#456927');
    palm(m, x, z, 5.69 + Math.sin(x) * 0.7);
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i < 8; i++) {
      m.crown(s * 5.09, 0.49, -16.39 - i * 0.63, 0.6, '#36653b');
      m.crown(s * 5.09, 0.91, -16.39 - i * 0.63, 0.217, i % 2 ? '#de527b' : '#ffb927');
    }
  }
  return m.vertices();
}

// The bridge divides the basin into two independent banks of nozzles.
export function waterShow() {
  const m = villageMesh(true);
  for (const [x, width] of [
    [-4.92, 1.43],
    [2.52, 2.76],
  ]) {
    for (let i = -6; i <= 6; i++) {
      const a = (i * Math.PI) / 6.5,
        px = x + width * 0.66 * Math.sin(a),
        pz = -10 + 2.28 * Math.cos(a);
      const at = (t: number): V => [
        px + width * 0.33 * t * Math.sin(a),
        0.244 + 14 * t * (1 - t),
        pz + 2 * t * Math.cos(a),
      ];
      for (let j = 0; j < 10; j++) m.branch(at(j / 10), at((j + 1) / 10), 0.064, 0.06, '#88eaff');
      const high = 3.93 + 1.87 * Math.cos(a * 3.0);
      m.branch([px, 0.233, pz], [px, high, pz], 0.08, 0.043, light);
      m.crown(px, high, pz, 0.079, light);
    }
    for (let i = -2; i <= 2; i++) {
      const px = x + i * width * 0.185,
        h = 13 - i * i * 1.52;
      m.branch([px, 0.233, -10], [px, h, -10], 0.19, 0.089, '#dbfbff');
      m.crown(px, h, -10, 0.105, light);
      for (const side of [-1, 1]) {
        const start: V = [px, 0.233, -10 + side * 0.53];
        m.branch(start, [px + i * 0.21, h * 0.74, -10 + side * 1.31], 0.083, 0.043, light);
      }
    }
  }
  return m.vertices();
}
