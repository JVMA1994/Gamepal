import { villageMesh, type VillageMesh } from '../lounge/mesh';
import { arch, facade, turn } from './chaityas';
import { roof } from './district';
import {
  doorway,
  niche,
  finial,
  wood,
  dark,
  edge,
  signs,
  ivory,
  gilt,
  elevation,
  stone,
} from './templeCarving';
import { returnWing, cornerPosts, towerWings } from './gangaPath';

const white = '#faf4e9',
  shadow = '#d3c8b5',
  iron = '#24232a',
  glass = '#182b36',
  frame = '#465058';
function bay(m: VillageMesh, x: number, z: number) {
  const at = facade(x, z, 1);
  arch(m, at, 0, 2.68, 0.02, 1.84, 4.77, white);
  arch(m, at, 0, 2.72, 0.04, 1.55, 4.52, glass);
  for (let i = 1; i < 8; i++) {
    const a = (i * Math.PI) / 8;
    m.branch(at(0, 6.46, 0.06), at(0.77 * Math.cos(a), 6.46 + 0.77 * Math.sin(a), 0.06), 0.019, 0.019, frame);
  }
  for (const s of [-1, 0, 1]) m.box(x + 0.08, 2.74, z + s * 0.387, 0.055, 3.72, 0.042, frame);
  for (let i = 0; i <= 5; i++) m.box(x + 0.09, 2.72 + i * 0.744, z, 0.05, 0.048, 1.56, frame);
  for (const y of [0.61, 7.71]) {
    m.box(x + 0.04, y, z, 0.07, 1, 1.31, glass);
    m.box(x + 0.1, y, z, 0.06, 1, 0.05, frame);
    m.box(x + 0.1, y + 0.49, z, 0.06, 0.05, 1.33, frame);
    m.box(x + 0.08, y - 0.09, z, 0.31, 0.09, 1.65, white);
  }
}
function column(m: VillageMesh, x: number, z: number) {
  m.box(x, 0, z, 0.92, 2.66, 0.92, ivory);
  for (const y of [0.06, 1.86, 2.48, 9.03]) m.box(x, y, z, 1.08, 0.18, 1.08, white);
  turn(
    m,
    x,
    2.66,
    z,
    0.46,
    [
      [0.14, 0.4, shadow],
      [0.095, 0.42, white],
      [0.06, 0.34, stone],
      [5.64, 0.293, white],
      [0.09, 0.35, shadow],
      [0.31, 0.468, ivory],
      [0.08, 0.49, white],
    ],
    16,
  );
  for (let i = -4; i <= 4; i++) {
    const a = i * 0.369;
    m.branch(
      [x + 0.35 * Math.cos(a), 8.69, z + 0.35 * Math.sin(a)],
      [x + 0.472 * Math.cos(a), 8.988, z + 0.472 * Math.sin(a)],
      0.024,
      0.042,
      white,
    );
  }
}
export function palaceSide() {
  const m = villageMesh(true);
  const [cx, cz, w, d] = returnWing;
  m.box(cx, 0, cz, w + 0.04, 9.91, d, ivory);
  for (let j = 0; j < 10; j++) {
    const z = 106 - j * 3;
    bay(m, 104.025, z);
    column(m, 104.86, z + 1.5);
  }
  column(m, 104.86, 77.5);
  for (const y of [2.21, 9.19, 9.51, 9.86]) {
    m.box(104, y, cz, y < 3 ? 0.51 : 3.05, 0.18, d + 0.34, white);
    m.box(104, y + 0.18, cz, 2.76, 0.095, d + 0.26, shadow, white);
  }
  for (let i = 0; i < 79; i++) m.box(105.42, 9.36, 73 + i * 0.5, 0.21, 0.152, 0.191, white);
  for (let i = 0; i < 6; i++)
    turn(
      m,
      104.85,
      10.13,
      77.5 + i * 6,
      0.205,
      [
        [0.11, 0.15, stone],
        [0.28, 0.32, ivory],
        [0.19, 0.148, white],
        [0.12, 0.21, shadow],
        [0.17, 0, white],
      ],
      10,
    );
  for (const z of [75.25, 109.75]) {
    m.box(104.45, 0, z, 0.96, 9.2, 4.49, ivory);
    bay(m, 104.937, z);
    for (const s of signs) {
      column(m, 105.38, z + 1.22 * s);
      m.box(105, 0, z + 2.05 * s, 0.62, 9.2, 0.41, white);
      m.branch([106.22, 10.16, z + 2.73 * s], [106.22, 11.52, z], 0.14, 0.14, white);
    }
    m.box(105, 9.18, z, 2.36, 0.88, 4.68, ivory);
    for (const y of [9.19, 9.86]) m.box(105, y, z, 2.64, 0.25, 5.1, white);
    m.tri([106.15, 10.09, z - 2.73], [106.15, 10.09, z + 2.73], [106.15, 11.5, z], shadow);
  }
  for (const h of [0.14, 0.88]) m.box(105.91, h, 92.5, 0.049, 0.047, 30, iron);
  for (let i = 0; i <= 150; i++) {
    const z = 77.5 + 0.2 * i,
      post = i % 15 === 0,
      r = post ? 0.111 : 0.032;
    m.box(105.91, 0, z, r, post ? 1.13 : 0.98, r, iron);
    m.tri(
      [105.913, post ? 1.11 : 0.96, z - 0.055],
      [105.913, post ? 1.11 : 0.96, z + 0.055],
      [105.913, post ? 1.28 : 1.08, z],
      iron,
    );
  }
  for (let j = 0; j < 10; j++) {
    const z = 79 + j * 3;
    turn(
      m,
      105.28,
      0,
      z,
      0.15,
      [
        [0.29, 0.23, '#b75333'],
        [0.052, 0.25, '#db8452'],
        [0, 0, dark],
      ],
      8,
    );
    for (let k = -1; k <= 1; k++) {
      m.crown(105.28, 0.47, z + k * 0.15, 0.18, k ? '#447736' : '#80a431');
      if (j % 2) m.crown(105.29, 0.621, z + k * 0.15, 0.085, k ? '#e12d27' : '#fcaf27');
    }
  }
  for (const [x, z] of cornerPosts) {
    m.box(x, 0, z, 0.36, 0.09, 0.36, stone);
    turn(
      m,
      x,
      0.08,
      z,
      0.135,
      [
        [0.89, 0.111, iron],
        [0.055, 0.125, wood],
        [0.114, 0, iron],
      ],
      8,
    );
  }
  // Red palace ranges on either side of the tower.
  for (const [x, z, width, depth] of towerWings) {
    m.box(x, 0, z, width, 9.38, depth, '#ab5036');
    roof(m, x, 9.38, z, width + 1.66, depth + 0.54, 1.5, '#854532');
    for (let j = 0; j < 3; j++) {
      m.box(104, j * 3.1, z, 0.31, 0.19, depth, wood);
      for (let i = 0; i < Math.floor(depth / 3); i++) {
        const a = z - depth / 2 + 2 + i * 3;
        m.box(104, j * 3.1 + 0.86, a, 0.28, 1.59, 1.39, dark);
        for (const k of [-1, 0, 1]) m.box(104.16, j * 3.1 + 0.86, a + k * 0.38, 0.11, 1.59, 0.073, edge);
      }
    }
  }
  return m.vertices();
}

export function kumariGhar() {
  const m = villageMesh(true);
  m.box(0, 0, 0, 16, 9.82, 26, '#a44730');
  m.box(0, 0.15, 0, 16.31, 0.13, 26.31, stone);
  for (const y of [3.46, 6.93, 9.53]) {
    m.box(0, y, 0, 16.22, 0.15, 26.22, dark);
    m.box(0, y + 0.15, 0, 16.3, 0.062, 26.3, wood);
  }
  roof(m, 0, 9.82, 0, 18.74, 28.74, 1.68, '#97482e');
  for (const face of [3, 2, 0]) {
    const { at, box } = elevation(m, face),
      front = face === 3,
      depth = front ? 8 : 13,
      n = front ? 3 : 2,
      spacing = front ? 3.64 : 3.09;
    for (let j = -n; j <= n; j++) {
      const x = j * spacing;
      if (j || !front) niche(m, face, x, 0.97, depth, 1.55);
      niche(m, face, x, 4.01, depth, 1.89, true);
      arch(m, at, x, 5.97, depth + 0.07, 1.64, 0.848, wood);
      arch(m, at, x, 5.99, depth + 0.083, 1.32, 0.68, dark);
      for (let k = 0; k <= 6; k++) {
        const a = (k * Math.PI) / 6;
        m.tri(
          at(x, 6.01, depth + 0.1),
          at(x + 0.595 * Math.cos(a), 6.01 + 0.59 * Math.sin(a), depth + 0.1),
          at(x + 0.44 * Math.cos(a + 0.17), 6.01 + 0.44 * Math.sin(a + 0.17), depth + 0.1),
          edge,
        );
      }
      if (front && j < n) niche(m, face, x + spacing / 2, 4.39, depth, 0.85);
      if (j || !front) niche(m, face, x, 7.61, depth, 1.39);
    }
    box(0, 9.63, depth + 1.3, 2 * spacing * (n + 0.5) + 2.8, 0.21, 0.12, '#9c2321');
    for (let j = -2 * n - 1; j <= 2 * n + 1; j++) {
      const x = (j * spacing) / 2;
      m.branch(at(x, 8.91, depth), at(x, 9.86, depth + 1.19), 0.087, 0.122, wood);
    }
  }
  doorway(m, 3, 0.36, 8, true, 2.06, 2.23);
  for (let i = 0; i < 3; i++) m.box(-8.45 + i * 0.15, i * 0.12, 0, 1.08 - i * 0.3, 0.12, 2.74, stone, ivory);
  for (const s of signs) niche(m, 3, s * 1.37, 7.51, 8.08, 1.67);
  m.box(-8.1, 7.43, 0, 0.26, 1.85, 1.6, gilt);
  for (const y of [7.37, 9.24]) m.box(-8.25, y, 0, 0.52, 0.153, 5.13, wood);
  for (let k = -4; k <= 4; k++) m.box(-8.25, 7.56, k * 0.164, 0.08, 1.59, 0.054, '#bd7024', gilt);
  for (const j of [-1, 0, 1]) finial(m, -3.5, 11.57, j * 0.63, j ? 0.63 : 0.98);
  return m.vertices();
}

export function schoolRow() {
  const m = villageMesh(true);
  // Recessed ground-floor shops beneath the long brick frontage.
  for (const [z, d, brick] of [
    [54, 32, 0],
    [92, 44, 1],
    [134, 40, 1],
  ]) {
    const levels = brick ? 4 : 5;
    m.box(151, 0, z, 9.5, 3.1, d, dark);
    m.box(150, 3.1, z, 10, (levels - 1) * 3.1, d, brick ? '#92402d' : '#e0c9ab');
    for (let j = 1; j < levels; j++) {
      const y = j * 3.1;
      m.box(145, y, z, 0.5, 0.19, d, brick ? wood : ivory);
      const n = Math.floor(d / 3.35);
      for (let i = 0; i < n; i++) {
        const a = z - d / 2 + ((i + 0.5) * d) / n;
        m.box(144.95, y + 0.72, a, 0.2, 1.82, 1.62, brick ? dark : glass);
        for (const k of [0, 1]) m.box(144.83, y + 0.61 + k * 1.91, a, 0.32, 0.14, 2.08, brick ? wood : white);
        for (const s of signs) {
          m.box(144.8, y + 0.72, a + s * 0.69, 0.19, 1.82, 0.19, brick ? wood : '#33665e');
          m.box(144.8, y + 0.72, a + s * 0.24, 0.11, 1.82, 0.069, brick ? edge : ivory);
        }
        if (!brick) m.box(144.91, y + 0.17, a + d / (2 * n), 0.54, 3, 0.49, white);
        if (j === levels - 1) m.branch([145, y + 2.14, a], [144, levels * 3.1 + 0.1, a], 0.095, 0.123, wood);
      }
    }
    roof(m, 150, levels * 3.1, z, 12.43, d + 0.61, 1.97, brick ? '#a65436' : '#634947');
  }
  m.box(132.5, 0, 132, 5, 7.52, 36, '#bb7b5a');
  roof(m, 132.5, 7.52, 132, 6.5, 37, 1.12, '#773e2f');
  m.box(117, 0, 144.5, 6, 2.78, 5, '#d1b797');
  roof(m, 117, 2.78, 144.5, 7.3, 5.94, 1.2, '#673629');
  m.box(113.96, 0, 144.5, 0.22, 2.26, 1.45, wood);
  return m.vertices();
}
