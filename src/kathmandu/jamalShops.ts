import { villageMesh, type VillageMesh, type V } from '../lounge/mesh';
import { arch, facade, turn } from './chaityas';
import { signs } from './templeCarving';
import { letters, mannequin } from './shops';
import { label } from './pasal';

const cream = '#f3e8d2',
  silver = '#b8bab5',
  ink = '#242d36',
  glass = '#557586',
  brick = '#a35540',
  light = '#ffe9af';
function shop(m: VillageMesh, x: number, w: number, name: string, c: string) {
  m.box(x, 0, 0.08, w, 3.33, 0.38, ink);
  for (let i = 0; i < 4; i++) {
    const u = x + (w * (i - 1.5)) / 4;
    m.box(u, 0.22, 0.28, w / 4 - 0.13, 2.54, 0.14, i === 2 ? glass : '#cb9863');
    m.box(u, 2.6, 0.42, w / 4 - 0.19, 0.118, 0.25, light);
    if (i !== 2) mannequin(m, u, 0.68, ['#41525a', '#e45239', ink, '#c38e44'][i], i === 1, 0.16);
  }
  m.box(x, 2.94, 0.51, w, 0.99, 1.24, c);
  letters(m, name, 3.22, 1.146, Math.min(0.5, (0.88 * w) / name.length), cream, x);
}
// Glazing wraps around the leading corner. Alternate panes pick up the sky.
function curve(m: VillageMesh, x: number, y: number, r: number, h: number, c: string, panes = false) {
  const v = (i: number, dy: number): V => [
    x + Math.sin((i * Math.PI) / 16) * r,
    y + dy,
    -3 + Math.cos((i * Math.PI) / 16) * r,
  ];
  for (let i = 0; i < 8; i++) {
    m.quad(v(i, 0), v(i + 1, 0), v(i + 1, h), v(i, h), panes && i % 3 === 1 ? '#a1b8b8' : c);
    if (panes) m.branch(v(i, 0), v(i, h), 0.046, 0.046, silver);
    else m.tri([x, y + h, -3], v(i, h), v(i + 1, h), c);
  }
}
export function dental() {
  const m = villageMesh(true);
  m.box(-1.6, 0, -6, 15.2, 20, 12, '#cac6b8');
  m.box(7.62, 0, -7.5, 3.24, 20, 9, silver);
  shop(m, -5, 8, 'MOMO HOUSE', '#a94436');
  shop(m, 3.5, 8.84, 'PEARL TOOTH CLINIC', '#393674');
  for (let i = 0; i < 5; i++) {
    const y = 4 + i * 3.2;
    m.box(-1.5, y + 0.29, 0.13, 14.93, 1.99, 0.38, '#394451');
    for (let j = -4; j < 2; j++) m.box(j * 2 + 0.2, y, 0.36, 0.38, 3.22, 0.32, silver);
    curve(m, 6, y, 3.32, 2.38, '#374754', true);
    curve(m, 6, y + 2.38, 3.54, 0.82, cream);
    m.box(-1.5, y + 2.38, 0.33, 15, 0.81, 0.43, cream);
    m.box(9.29, y + 0.21, -7.47, 0.17, 2, 8.86, glass);
  }
  m.box(2, 4, 0.67, 3.91, 16, 0.49, brick);
  for (let i = -3; i <= 3; i++) m.box(2 + 0.59 * i, 4, 0.94, 0.072, 16, 0.12, '#efbc95');
  m.box(0, 20, -6, 18.4, 2.84, 12, ink);
  for (let i = -8; i <= 8; i++) m.box(i, 20, 0.16, 0.25, 2.84, 0.48, brick);
  for (let i = 0; i < 5; i++) {
    const y = 4 + 3.2 * i;
    m.box(4.77, y, 0.375, 2.61, 2.38, 0.25, '#445567');
    m.box(4.77, y + 2.38, 0.476, 2.61, 0.82, 0.25, cream);
  }
  m.box(-1.1, 22.75, -6, 17, 0.43, 14, '#3e6986');
  curve(m, 6, 22.73, 4, 0.46, '#3e6986');
  m.branch([-2, 23, -5], [-2, 29, -5], 0.18, 0.071, ink);
  for (const s of signs) m.branch([-2 + s, 23, -5], [-2, 28, -5], 0.075, 0.048, silver);
  return m.vertices();
}
export function tower() {
  const m = villageMesh(true);
  m.box(0, 0, -6, 17, 16, 12, '#90513c');
  m.box(0, 0, 0.34, 8.4, 21, 6.8, brick);
  for (const s of signs) {
    for (const x of [2.84, 6.65]) {
      const z = x > 4 ? 0.08 : 3.78,
        n = x > 4 ? 5 : 6;
      m.box(s * x, 0.1, z, 1.23, n * 3.28, 0.18, ink);
      for (let i = 0; i < n; i++) m.box(s * x, 0.3 + i * 3.28, z + 0.14, 1, 2.74, 0.1, glass);
    }
    m.box(4.26 * s, 0.32, 0.4, 0.26, 19.41, 1.82, ink);
  }
  m.box(0, 17.43, 3.92, 4.32, 0.82, 0.23, '#751931');
  letters(m, 'JAMAL', 17.59, 4.06, 0.54, '#ff6941');
  for (let i = 0; i < 4; i++) {
    const at = facade(0, 0.34, i);
    m.tri(at(-4.95, 20.87, 4.95), at(4.95, 20.87, 4.95), [0, 23.16, 0.34], '#603938');
  }
  turn(m, 0, 23, 0.34, 0.24, [[1.11, 0.01, ink]]);
  return m.vertices();
}
export function bishwo() {
  const m = villageMesh(true);
  m.box(-2, 0, -7, 26, 21.5, 14, cream);
  m.box(12.6, 0, -8.5, 3.2, 21.5, 11, cream);
  m.box(-19, 0, -7, 8, 20, 14, '#652e34');
  m.box(-19, 0.54, 0.1, 7.1, 18.85, 0.37, '#314658');
  for (let i = 0; i < 15; i++) m.box(-19, 0.83 + 1.28 * i, 0.32, 7.1, 0.076, 0.1, silver);
  for (let i = 0; i < 5; i++) {
    const y = 4.2 + 3 * i;
    m.box(-6, y, 0.02, 16, 2.12, 0.18, i === 3 ? glass : '#c4baa6');
    for (let j = 0; j < 6; j++) {
      const x = -13 + j * 3;
      m.box(x, y + 0.04, 0.14, 1.53, 1.99, 0.18, '#5b737c');
      m.box(x + 1, y + 0.03, 0.25, 0.33, 2.14, 0.53, cream);
    }
    m.box(14.24, y, -8, 0.16, 1.94, 8.7, glass);
    m.box(5, y, 0.166, 0.74, 2.23, 0.065, ink);
  }
  m.box(10.3, 0, -1.48, 2.14, 22.66, 3.67, cream);
  for (let i = 0; i < 3; i++)
    m.box(8.19 + i * 1.13, 0.16, 0.52, 1.12, 19.35, 0.22, i === 2 ? '#aaa69a' : '#d4ae69');
  for (let i = 0; i < 4; i++) m.box(7.62 + i * 1.13, 0.16, 0.68, 0.077, 19.35, 0.13, silver);
  for (let i = 0; i < 7; i++) m.box(9.32, i * 2.98, 0.68, 3.51, 0.095, 0.13, silver);
  curve(m, 11, 0, 3.59, 19.32, '#d6ac61', true);
  for (let i = 0; i < 7; i++) curve(m, 11, i * 3, 3.67, 0.116, silver);
  curve(m, 11, 19.32, 3.81, 3.34, cream);
  curve(m, 11, 22.64, 3.94, 0.26, silver);
  m.box(10.5, 19.32, 0.46, 6.6, 3.34, 1.14, cream);
  label(m, 'विश्वज्योति', 10.5, 20.98, 1.052, 1.08, '#286086');
  letters(m, 'MALL', 19.72, 1.06, 0.88, '#a74339', 10.5);
  for (let i = 0; i < 60; i++) m.box(-14.5 + 0.32 * i, 17, 0.18, 0.09, 4.5, 0.17, '#ddd9c9');
  letters(m, 'BISHWO JYOTI', 18.74, 0.33, 1.16, '#266788', -5.5);
  m.box(-2, 21.46, -7, 26.76, 0.38, 15.51, ink);
  for (let i = 0; i < 3; i++)
    shop(m, -11 + i * 7.48, 7.43, ['CINEMA', 'BISHWO JYOTI', 'FOOD COURT'][i], i === 1 ? '#803333' : ink);
  return m.vertices();
}
export function gateway() {
  const m = villageMesh(true),
    at = facade(0, 0, 0);
  m.box(0, 0, -5, 12, 11.23, 10, '#ab9b87');
  for (const s of signs) {
    m.box(s * 5.29, 0, 0.21, 1.31, 11, 0.93, brick);
    m.box(s * 4.78, 0, 0.65, 0.92, 4.95, 1.18, '#963d28');
    m.box(s * 4.78, 4.76, 0.65, 1.37, 0.32, 1.53, cream);
  }
  for (const [i, c] of [silver, cream, '#a3957e', cream, '#382f30', '#19191f'].entries())
    arch(m, at, 0, 0, 0.12 + i * 0.09, 9.91 - i * 0.43, 9.96 - i * 0.23, c);
  // Brass-trimmed entrance beneath the existing keystone.
  m.box(0, 0, 0.75, 7.3, 5.59, 0.21, '#11312c');
  for (const side of signs) {
    for (const x of [0.05, 1.39, 3.39]) m.box(side * x, 0.03, 0.96, 0.087, 4.14, 0.09, '#daaa61');
    m.box(side * 0.72, 0.08, 0.91, 1.24, 3.93, 0.065, '#231921');
    m.box(side * 0.22, 1.16, 1.03, 0.075, 1.16, 0.09, cream);
    m.box(side * 2.44, 3.08, 0.93, 1.85, 0.93, 0.07, '#634028');
    m.crown(side * 2.44, 3.54, 1.03, 0.27, '#ffbe54');
  }
  m.box(0, 4.13, 0.95, 7.52, 1.57, 0.27, '#121d20');
  for (const y of [4.14, 5.65]) m.box(0, y, 1.09, 7.52, 0.05, 0.082, '#ffbe54');
  letters(m, 'ROSIE', 4.88, 1.12, 0.62, '#fff4bf');
  letters(m, 'SNOOKER   POOL', 4.34, 1.12, 0.33, '#ffbe54');
  m.box(0, 9.12, 0.83, 0.88, 1.2, 0.61, cream);
  m.crown(0, 9.74, 1.14, 0.37, '#baa584');
  m.box(0, 10.71, 0.01, 12.37, 0.51, 1.32, cream);
  for (const s of signs) {
    m.box(s * 2.54, 0, 0.66, 2.37, 3, 0.28, '#48322c');
    m.box(s * 2.54, 2.91, 0.82, 2.56, 0.29, 0.52, ink);
  }
  return m.vertices();
}
export function mayalu() {
  const m = villageMesh(true);
  m.box(0, 0, -10, 31, 16, 2, ink);
  for (const s of signs) {
    m.box(10 * s, 0, -5.13, 11, 16, 9.8, '#596771');
    for (let i = 0; i < 4; i++) {
      const y = 3.76 + i * 3.04;
      m.box(s * 11.86, y, 0.01, 7.08, 3, 0.34, i === 0 ? '#94adae' : '#668998');
      m.box(s * 10, y, 0.27, 11, 0.21, 0.63, silver);
      for (const j of [4.62, 7.7, 9.25, 14.44, 15.39]) m.box(s * j, y, 0.34, 0.37, 3.04, 0.66, cream);
      for (let j = 0; j < 4; j++) {
        m.box(s * 6.11, y + 0.31 + 0.24 * j, 0.58, 3, 0.062, 0.072, cream);
        m.box(s * 4.38, y + 0.31 + 0.24 * j, -4, 0.069, 0.064, 9.3, cream);
        m.box(0, y + 0.31 + 0.24 * j, -8.54, 9, 0.061, 0.06, silver);
      }
      for (let j = 0; j < 6; j++) m.box(s * 4.31, y + 2.65, -0.77 - j * 1.4, 0.18, 0.12, 0.2, light);
      m.box(s * 4.47, y, -4.5, 0.51, 0.26, 9.66, cream);
      m.box(0, y, -8.8, 9, 0.22, 0.63, silver);
    }
    shop(m, s * 10, 10.94, s === 1 ? 'LANE 64' : 'SILK ARC', s === 1 ? '#81332d' : ink);
    m.box(s * 4.6, 0, 0.1, 0.51, 4, 0.67, cream);
    m.box(s * 3.32, 0, -2.22, 0.86, 0.72, 0.86, brick);
    m.crown(s * 3.32, 1.14, -2.22, 0.81, '#4c6b3b');
  }
  for (let i = 0; i < 12; i++) {
    const point = (j: number, z: number): V => [
      (j - 6) * 0.83,
      16.03 + Math.sin((j * Math.PI) / 12) * 1.56,
      z,
    ];
    m.quad(point(i, 1), point(i + 1, 1), point(i + 1, -10), point(i, -10), '#6e7777');
    for (const z of [0.92, -4, -8.8]) m.branch(point(i, z), point(i + 1, z), 0.102, 0.102, ink);
    m.branch(point(i, 1), point(i, -10), 0.062, 0.062, ink);
  }
  m.box(-10, 16, 0.25, 11.3, 1.48, 0.42, '#b76e6c');
  letters(m, 'MAYALU CENTER', 16.34, 0.49, 0.78, cream, -10);
  letters(m, 'MAYALU CENTER', 5.4, -8.47, 0.53, cream);
  return m.vertices();
}
export function block(w: number, n: number, c: string, name: string) {
  const m = villageMesh(true);
  m.box(0, 0, -5, w, 4 + 3.12 * n, 10, c);
  for (let i = 0; i < n; i++) {
    const y = 4 + i * 3.12;
    m.box(0, y + 0.46, 0.06, w - 0.8, 1.99, 0.29, i % 2 ? glass : '#374855');
    for (let j = 1; j < w; j += 1.67) m.box(-w / 2 + j, y + 0.46, 0.25, 0.12, 2, 0.14, silver);
    m.box(0, y + 0.04, 0.33, w + 0.08, 0.23, 0.89, c);
  }
  if (name) shop(m, 0, w, name, name === 'SUNRISE CUP' ? '#9d402f' : ink);
  return m.vertices();
}
