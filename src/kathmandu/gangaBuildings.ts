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
function bay(m: VillageMesh, x: number, z: number, end = false) {
  const at = facade(x, z, 1);
  const r = end ? 0.65 : 1.04,
    spring = end ? 5.54 : 7.18;
  arch(m, at, 0, 2.72, 0.035, r * 2 + 0.42, spring + r - 2.51, white);
  arch(m, at, 0, 2.76, 0.056, r * 2 + 0.17, spring + r - 2.68, shadow);
  arch(m, at, 0, 2.78, 0.082, r * 2, spring + r - 2.78, glass);
  for (let i = 1; i < 8; i++) {
    const a = (i * Math.PI) / 8;
    m.branch(at(0, spring, 0.101), at(r * Math.cos(a), spring + r * Math.sin(a), 0.101), 0.021, 0.021, frame);
  }
  for (const k of [-1, 0, 1]) m.box(x + 0.1, 2.78, z + (k * r) / 2, 0.055, spring - 2.78, 0.048, frame);
  for (let k = 0; k <= 6; k++)
    m.box(x + 0.11, 2.78 + (k * (spring - 2.78)) / 6, z, 0.049, 0.052, r * 2, frame);
  if (end) {
    m.box(x + 0.05, 6.89, z, 0.1, 1.55, 1.08, glass);
    m.box(x + 0.13, 6.89, z, 0.09, 1.55, 0.063, frame);
    for (const y of [6.71, 8.44]) m.box(x + 0.1, y, z, 0.41, 0.15, 1.52, white);
  }
}

function railing(m: VillageMesh, x: number, y: number, z: number, w: number, n: number) {
  for (const h of [0, 0.56]) m.box(x, y + h, z, 0.28, 0.1, w, white);
  // Turned profiles on the visible face of each short balustrade.
  for (let j = 0; j < n; j++) {
    const c = z + w * ((j + 0.5) / n - 0.5);
    const point = (h: number, a: number): [number, number, number] => [x + 0.04, y + h, c - a];
    let a = 0.089,
      h = 0.09;
    for (const [b, t] of [
      [0.049, 0.21],
      [0.085, 0.31],
      [0.035, 0.48],
      [0.078, 0.57],
    ]) {
      m.quad(point(h, -a), point(h, a), point(t, b), point(t, -b), white);
      a = b;
      h = t;
    }
  }
}

function groundBay(m: VillageMesh, x: number, z: number, door: boolean) {
  if (door) {
    m.box(x + 0.04, 0, z, 0.19, 2.27, 1.72, shadow);
    m.box(x + 0.15, 0, z, 0.08, 2.21, 1.49, '#4d696f');
    for (const s of signs) {
      for (const h of [0.21, 1.18]) m.box(x + 0.2, h, z + 0.36 * s, 0.061, 0.81, 0.58, '#617f82');
      m.box(x + 0.24, 0.91, z + s * 0.084, 0.07, 0.19, 0.039, gilt);
    }
    m.box(x + 0.31, 0, z, 0.69, 0.11, 1.97, stone);
  } else {
    for (const s of signs) m.box(x + 0.129, 0.69, z + 0.35 * s, 0.057, 1.22, 0.45, glass);
    m.box(x + 0.21, 0.59, z, 0.32, 0.1, 1.52, white);
  }
}

function column(m: VillageMesh, x: number, z: number) {
  m.box(x, 0, z, 0.88, 2.66, 0.84, ivory);
  for (const y of [0.06, 1.86, 2.48, 9.03]) m.box(x, y, z, 1.08, 0.18, 0.88, white);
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
      [0.31, 0.418, ivory],
      [0.08, 0.431, white],
    ],
    16,
  );
  for (let i = -4; i <= 4; i++) {
    const a = i * 0.369;
    m.branch(
      [x + 0.35 * Math.cos(a), 8.69, z + 0.35 * Math.sin(a)],
      [x + 0.423 * Math.cos(a), 8.988, z + 0.423 * Math.sin(a)],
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
  const span = 30 / 7;
  // A rusticated base supports the seven recessed bays and paired shafts.
  m.box(104.43, 0, cz, 0.96, 2.62, 30, ivory);
  for (let k = 1; k < 8; k++) m.box(104.94, k * 0.32, cz, 0.064, 0.021, 30, shadow);
  for (let j = 0; j <= 7; j++) {
    const z = 77.5 + j * span;
    for (const s of signs) {
      if ((j === 0 && s === -1) || (j === 7 && s === 1)) continue;
      column(m, 104.94, z + s * 0.441);
    }
    m.box(105.2, 10.11, z, 0.52, 0.68, 0.47, white);
    if (j === 7) continue;
    const center = z + span / 2,
      door = j % 2 === 1;
    bay(m, 104.025, center);
    groundBay(m, 104.94, center, door);
    railing(m, 105.25, 2.65, center, span - 1.44, 10);
    railing(m, 105.21, 10.13, center, span, 16);
    const length = door ? span / 2 - 0.96 : span;
    for (const c of door ? [z + length / 2, z + span - length / 2] : [center]) {
      for (const h of [0.14, 0.88]) m.box(105.91, h, c, 0.049, 0.047, length, iron);
      const count = Math.round(length / 0.2);
      for (let k = 0; k <= count; k++) {
        const a = c + length * (k / count - 0.5),
          post = k === 0 || k === count,
          r = post ? 0.099 : 0.032;
        m.box(105.91, 0, a, r, post ? 1.09 : 0.97, r, iron);
        m.tri([105.913, 0.95, a + 0.06], [105.913, 0.95, a - 0.06], [105.913, 1.11, a], iron);
      }
    }
    if (!door)
      for (const s of signs) {
        const a = center + s * 0.61;
        turn(
          m,
          105.4,
          0,
          a,
          0.14,
          [
            [0.32, 0.24, '#b75333'],
            [0.05, 0.25, '#db8452'],
            [0, 0, dark],
          ],
          8,
        );
        for (const k of [-1, 0, 1]) {
          m.crown(105.4, 0.5, a + k * 0.13, 0.17, k ? '#447736' : '#80a431');
          m.crown(105.42, 0.65, a + k * 0.13, 0.084, k ? '#ce2821' : '#fcaf27');
        }
      }
  }
  for (const y of [2.39, 9.19, 9.51, 9.86]) {
    m.box(104, y, cz, 3.05, 0.18, d + 0.34, white);
    m.box(104, y + 0.18, cz, 2.76, 0.095, d + 0.26, shadow, white);
  }
  for (let i = 0; i < 79; i++) m.box(105.42, 9.36, 73 + i * 0.5, 0.21, 0.152, 0.191, white);
  for (const z of [75.25, 109.75]) {
    m.box(104.62, 0, z, 1.35, 9.2, 4.49, ivory);
    bay(m, 105.3, z, true);
    for (let k = 1; k < 8; k++) m.box(105.31, k * 0.32, z, 0.056, 0.025, 4.49, shadow);
    groundBay(m, 105.32, z, false);
    railing(m, 105.67, 2.65, z, 1.63, 7);
    for (const s of signs) {
      column(m, 105.51, z + 1.25 * s);
      m.box(105.49, 0, z + 2.01 * s, 0.66, 9.2, 0.45, white);
      m.branch([106.22, 10.16, z + 2.67 * s], [106.22, 11.52, z], 0.14, 0.14, white);
      m.branch([106.22, 10.26, z + 2.02 * s], [106.22, 11.28, z], 0.046, 0.046, white);
    }
    m.box(105, 9.18, z, 2.36, 0.88, 4.68, ivory);
    for (const y of [9.19, 9.86]) m.box(105, y, z, 2.64, 0.25, 5.1, white);
    m.tri([106.15, 10.09, z + 2.67], [106.15, 10.09, z - 2.67], [106.15, 11.5, z], shadow);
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
    const n = Math.floor(depth / 3);
    m.box(x, 0, z, width, 9.38, depth, '#ab5036');
    m.box(x, 0, z, width + 0.28, 0.43, depth, stone);
    roof(m, x, 9.38, z, width + 2.48, depth + 0.32, 1.5, '#99472d');
    for (const y of [2.96, 5.87, 9.16]) {
      m.box(104, y, z, 0.39, 0.14, depth, wood);
      m.box(104, y + 0.14, z, 0.47, 0.075, depth, edge);
    }
    for (let j = 0; j < n; j++) {
      const a = z - depth / 2 + ((j + 0.5) * depth) / n;
      // On the +X elevation local horizontal runs towards decreasing Z.
      niche(m, 1, -a, 1.13, 104, 1.22, true);
      niche(m, 1, -a, 3.65, 104, 1.68, true);
      if (n === 1) niche(m, 1, -a, 6.77, 104, 1.58, true);
      else {
        m.box(104.26, 6.49, a, 0.68, 2.09, depth / n, dark);
        for (const k of signs) niche(m, 1, -a + k * 0.79, 6.68, 104.61, 1.61, true);
        for (const k of signs)
          m.branch([104, 5.91, a + k * 1.22], [105.24, 7.02, a + k * 1.22], 0.114, 0.137, wood);
      }
      for (const k of signs)
        m.branch([104, 8.42, a + k * 0.89], [105.26, 9.43, a + k * 0.89], 0.085, 0.116, wood);
    }
    if (n > 1) {
      m.box(104.4, 6.29, z, 1.29, 0.2, depth, wood, edge);
      m.quad(
        [105.38, 8.61, z + depth / 2],
        [105.38, 8.61, z - depth / 2],
        [104, 9.02, z - depth / 2],
        [104, 9.02, z + depth / 2],
        '#a75c39',
      );
      m.box(105.38, 8.5, z, 0.14, 0.116, depth, wood);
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
