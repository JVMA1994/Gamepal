import { boutique } from './boutique';
import { villageMesh } from '../lounge/mesh';
import { letters } from '../kathmandu/shops';
import { lineup, type Level } from './gallery';

export function hall(level: Level) {
  const m = villageMesh(true),
    retail = level === 0 || level === 3,
    wall = retail ? '#e6d5be' : '#151721',
    gold = '#d5a663',
    lit = '#fff6e2',
    ebony = '#282834';
  m.box(0, 5.2, -12, 20.2, 0.2, 32.4, wall);
  for (const z of [-28, 4]) m.box(0, 0, z, 20, 5.2, 0.2, ebony);
  for (const side of [-1, 1]) {
    m.box(side, 0, 3.86, 1.97, 3.33, 0.05, '#735846');
    for (let i = 0; i < 16; i++) m.box(side * (0.18 + i * 0.11), 0, 3.82, 0.018, 3.33, 0.035, '#997953');
    m.box(side * 2.13, 0, 3.74, 0.28, 3.51, 0.3, gold);
    m.box(side * 2, 0, 3.57, 0.044, 3.39, 0.061, lit);
    m.box(side * 2.59, 1.1, 3.82, 0.24, 0.56, 0.11, wall);
    m.box(side * 2.59, 1.32, 3.74, 0.09, 0.09, 0.06, lit);
    for (const dir of [-1, 1])
      m.branch(
        [side * 1.55, 1.68, 3.79],
        [side * 1.55 + dir * 0.24, 1.68 + (level === 3 ? 0.23 : -0.23), 3.79],
        0.031,
        0.031,
        lit,
      );
  }
  m.box(0, 0, 3.5, 4.55, 0.017, 0.78, gold);
  m.box(0, 3.33, 3.74, 4.54, 0.18, 0.3, gold);
  m.box(0, 3.52, 3.79, 4.54, 0.8, 0.17, wall);
  for (const s of [-1, 1]) {
    m.box(s * 10, 0, -12, 0.2, 5.2, 32, wall);
    for (const y of [0.13, 4.84]) m.box(s * 9.86, y, -12, 0.08, 0.035, 32, gold);
    if (retail) continue;
    for (const x of [2.22, 8.92]) m.box(s * x, 5.14, -12, 0.041, 0.08, 32, lit);
    for (let i = 0; i < 4; i++) {
      const z = 1 - i * 8;
      for (const j of [-1, 1]) {
        m.box(9.86 * s, 0.17, z + 2.72 * j, 0.14, 4.6, 0.054, lit);
        m.box(9.87 * s, 0.18, z + 2.88 * j, 0.12, 4.58, 0.12, gold);
      }
      for (let j = -7; j <= 7; j++) m.box(s * 9.82, 0.15, z + j * 0.26, 0.23, 4.61, 0.075, '#45362d');
    }
  }
  if (retail) boutique(m, level === 3);
  for (const p of lineup) {
    if (p.level !== level || p.level === 3) continue;
    if (!level) {
      for (const [y, r, h, c] of [
        [0, 1.19, 0.08, ebony],
        [0.08, 1.19, 0.035, gold],
        [0.115, 1.15, 0.095, '#e3c8ac'],
        [0.21, 1.13, 0.008, lit],
      ] as const) {
        for (let i = 0; i < 64; i++) {
          const point = (j: number, v: number): [number, number, number] => [
            p.x + r * Math.sin((j * Math.PI) / 32),
            v,
            p.z + r * Math.cos((j * Math.PI) / 32),
          ];
          m.quad(point(i, y), point(i + 1, y), point(i + 1, y + h), point(i, y + h), c);
          if (y === 0.21) m.tri([p.x, y + h, p.z], point(i, y + h), point(i + 1, y + h), c);
        }
      }
      m.box(p.x, 5.08, p.z, 2.7, 0.1, 1.25, gold);
      m.box(p.x, 5.04, p.z, 2.63, 0.05, 1.18, lit);
      continue;
    }
    m.box(p.x, 5.09, p.z, 5.88, 0.13, 3.26, ebony);
    for (const side of [-1, 1]) {
      m.box(p.x, 5.07, p.z + side * 1.52, 5.8, 0.04, 0.053, gold);
      for (let j = 0; j < 3; j++) m.box(p.x, 5.054, p.z + side * (0.42 + j * 0.34), 4.81, 0.05, 0.18, lit);
    }
  }
  letters(m, 'DURBAR', 2.44, -27.83, 0.95, gold);
  letters(m, ['COUTURE', 'MOTOR CARS', 'MOTORCYCLES', 'WATCHES'][level], 1.59, -27.83, 0.33, lit);
  // Concierge desk with brass fluting and a marble top.
  m.box(-5, 0, -0.53, 4.62, 1, 0.64, wall);
  for (let i = -28; i <= 28; i++) m.box(-5 + i * 0.08, 0.09, -0.196, 0.022, 0.83, 0.033, '#89613e');
  m.box(-5, 0.93, -0.53, 4.73, 0.048, 0.74, gold);
  m.box(-5, 0.98, -0.53, 4.81, 0.08, 0.8, '#ece0d5');
  m.box(-5, 1.06, -0.5, 0.53, 0.31, 0.07, ebony);
  m.box(-5, 0.26, -0.15, 2.24, 0.45, 0.06, ebony);
  letters(m, 'RECEPTION', 0.391, -0.112, 0.184, lit, -5);
  for (const x of [-6.86, -3.14]) {
    m.branch([x, 1.06, -0.53], [x, 1.39, -0.53], 0.13, 0.087, gold);
    for (let i = -2; i <= 2; i++) {
      m.branch([x, 1.35, -0.53], [x + 0.107 * i, 1.89 - 0.04 * i * i, -0.53], 0.01, 0.008, '#225434');
      m.crown(x + 0.107 * i, 1.89 - 0.04 * i * i, -0.53, 0.112, lit);
    }
  }
  return m.vertices();
}

// Draw this fascia facing into the hall from the entrance wall.
export function liftSign(level: Level) {
  const m = villageMesh(true);
  letters(m, ['LIFT  G', 'LIFT  1', 'LIFT  2', 'LIFT  3'][level], 3.72, 0, 0.39, '#fff3da');
  return m.vertices();
}
