import type { V, VillageMesh } from '../lounge/mesh';
import { lineup } from './gallery';

const light = '#fff7dc',
  gold = '#c49155',
  cream = '#eee2ce',
  frame = '#302632';
const tau = Math.PI * 2;
function pendant(m: VillageMesh, z: number, drum: boolean) {
  const point = (i: number, r: number, y: number): V => [Math.sin(i * tau) * r, y, z + Math.cos(i * tau) * r];
  const ring = (r: number, y: number, h: number, c: string) => {
    for (let i = 0; i < 64; i++) {
      const a = i / 64,
        b = (i + 1) / 64;
      m.quad(point(a, r, y), point(b, r, y), point(b, r, y + h), point(a, r, y + h), c);
      m.quad(point(a, r, y), point(a, r - 0.055, y), point(b, r - 0.055, y), point(b, r, y), c);
    }
  };
  if (drum) {
    for (let i = 0; i < 6; i++)
      m.branch(point(i / 6, 1.16, 4.38), point(i / 6, 1.16, 5.22), 0.016, 0.016, gold);
    for (const [r, y, h] of [
      [1.46, 3.57, 0.88],
      [0.99, 3.32, 0.43],
    ]) {
      ring(r, y, h, gold);
      ring(r - 0.05, y + 0.039, h - 0.054, light);
    }
  } else {
    m.branch([0, 5.2, z], [0, 3.51, z], 0.066, 0.167, gold);
    for (const [r, h, n] of [
      [1.14, 3.68, 18],
      [0.7, 4.18, 12],
      [0.47, 3.33, 9],
    ]) {
      ring(r, h, 0.042, gold);
      for (let i = 0; i < n; i++) {
        const a = i / n,
          tip = point(a, r, h);
        m.branch(point(a, 0.18, h - 0.12), point(a, r * 0.79, h - 0.24), 0.028, 0.018, gold);
        m.branch(point(a, r * 0.79, h - 0.24), tip, 0.018, 0.028, gold);
        m.branch(tip, point(a, r, h + 0.22), 0.044, 0.031, light);
        m.crown(...point(a, r, h + 0.269), 0.063, light);
        for (let k = 0; k < 6; k++) {
          const t = k / 6;
          const [x, y, v] = point(a + 0.5 / n, r * (1 - t * 0.68), h + 0.73 * t * t);
          const drop = 0.107 + (i % 2) * 0.041;
          const base: V = [x, y - drop, v],
            top: V = [x, y + 0.047, v];
          const rim: V[] = [
            [x + 0.046, y, v],
            [x, y, v + 0.046],
            [x - 0.046, y, v],
            [x, y, v - 0.046],
          ];
          rim.forEach((p, j) => {
            m.tri(top, p, rim[(j + 1) % 4], light);
            m.tri(base, p, rim[(j + 1) % 4], j % 2 ? '#f5d7aa' : '#d6e6fa');
          });
        }
      }
    }
  }
}
function rail(m: VillageMesh, s: number, z: number) {
  m.box(9.14 * s, 2.91, z, 0.053, 0.053, 3.53, gold);
  for (let i = -4; i <= 4; i++) {
    const v = z + 0.34 * i;
    const shade = ['#4f6986', '#d69386', '#fbedd9', '#1d2435', '#c1b1a5', '#e2beaf'][
      (i + 4 + Math.floor(Math.abs(z))) % 6
    ];
    const y = i % 2 ? 0.62 : 0.93;
    m.box(9.14 * s, 2.61, v, 0.018, 0.3, 0.019, gold);
    for (const j of [-1, 1]) {
      m.branch([9.14 * s, 2.75, v], [9.14 * s + 0.39 * j, 2.5, v], 0.015, 0.023, gold);
      m.branch([9.14 * s + 0.292 * j, 2.49, v], [9.14 * s + 0.433 * j, 1.62, v], 0.129, 0.093, shade);
    }
    m.box(9.14 * s, y, v, 0.74, 2.53 - y, 0.184, shade);
    m.box(9.14 * s, 2.47, v, 0.34, 0.174, 0.14, shade);
  }
}
export function boutique(m: VillageMesh, watches: boolean) {
  for (const z of [-5.9, -14.6, -23]) pendant(m, z, watches);
  for (const s of [-1, 1]) {
    for (const [x, y, w, c] of [
      [9, 4.79, 1.83, cream],
      [8, 4.94, 0.17, light],
      [7.8, 5.08, 0.13, gold],
    ] as const)
      m.box(x * s, y, -12, w, 0.22, 32, c);
    for (let i = 0; i < 6; i++) {
      const z = 0.5 - i * 5;
      m.box(9.64 * s, 0.08, z, 0.48, 4.53, 4.65, frame);
      m.box(9.36 * s, 0.32, z, 0.19, 4.02, 4.27, light);
      m.box(9.26 * s, 0.41, z, 0.11, 3.84, 4.07, watches ? '#243043' : '#e1d3c7');
      for (const y of [0.21, 4.32]) m.box(9.27 * s, y, z, 0.91, 0.082, 4.47, gold);
      if (!watches) rail(m, s, z);
      else {
        for (let k = 0; k < 3; k++) {
          const y = 1.09 + 0.951 * k;
          m.box(9.05 * s, y, z, 0.58, 0.049, 3.92, light);
          for (const j of [-1, 0, 1]) {
            m.box(9.03 * s, y + 0.045, z + j, 0.34, 0.42, 0.53, k % 2 ? cream : gold);
            m.box(9.03 * s, y + 0.44, z + j, 0.35, 0.042, 0.56, frame);
          }
        }
      }
    }
  }
  for (const q of lineup)
    if (watches && q.level === 3) {
      const { x, z } = q;
      m.box(x, 0, z, 1.06, 0.33, 3.19, gold);
      m.box(x, 0.27, z, 1.4, 0.609, 3.76, cream);
      m.box(x, 0.85, z, 1.42, 0.12, 3.78, gold);
      m.box(x, 0.97, z, 1.31, 0.042, 3.68, '#303139');
      for (const s of [-1, 1]) {
        m.box(x + 0.68 * s, 1.787, z, 0.028, 0.029, 3.75, light);
        m.box(x, 1.787, z + 1.86 * s, 1.38, 0.029, 0.026, gold);
        for (const t of [-1, 1]) m.box(x + 0.68 * s, 0.97, z + t * 1.854, 0.029, 0.82, 0.029, gold);
      }
      for (const offset of [-1.16, 0, 1.16]) {
        m.box(x, 1.01, z + offset, 0.71, 0.054, 0.78, gold);
        m.box(x, 1.064, z + offset, 0.65, 0.04, 0.71, frame);
        m.box(
          x - 0.092 * Math.sin(q.yaw),
          1.1,
          z + offset - 0.092 * Math.cos(q.yaw),
          0.11,
          0.302,
          0.105,
          gold,
        );
      }
    }
}
