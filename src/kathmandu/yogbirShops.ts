import { villageMesh, type V, type VillageMesh } from '../lounge/mesh';
import { arch, facade, relief, turn } from './chaityas';
import { mannequin, sneaker } from './shops';
import { signs } from './templeCarving';

const copper = '#d77749',
  brass = '#f0b43e',
  light = '#ffe3a3',
  wood = '#492c27',
  dark = '#271e24';
const dyes = ['#bd273c', '#f4b035', '#16827f', '#ed837a', '#ae3980', '#f8e8ce', '#43578e', '#76bb92'];

function stall() {
  const m = villageMesh(true);
  m.box(0, 0, -0.58, 6, 2.75, 0.18, dark);
  m.box(0, 0, 0, 6, 0.107, 1.84, '#a78368', '#d2b48e');
  for (const s of signs) m.box(s * 2.92, 0, 0, 0.15, 2.83, 0.28, wood);
  return m;
}
export function shawls() {
  const m = stall();
  for (let i = -2; i <= 2; i++) mannequin(m, i * 1.09, -0.017, dyes[i + 3], i !== 0, 0.02);
  for (let j = 0; j < 15; j++) {
    const x = (j - 7) * 0.38,
      h = 1.76 + 0.12 * Math.sin(j * 3.5),
      c = dyes[j % 8];
    m.box(x, h, 0.64, 0.359, 2.66 - h, 0.051, c);
    for (const d of [0.04, 0.09, 0.23]) m.box(x, h + d, 0.67, 0.354, 0.024, 0.013, dyes[(j + 4) % 8]);
    for (let k = -3; k <= 3; k++) m.box(x + k * 0.048, h - 0.082, 0.65, 0.012, 0.084, 0.015, c);
    if (j % 3 === 0)
      for (let i = 0; i < 9; i++) m.box(x, 0.12 + i * 0.064, 0.61, 0.86, 0.064, 0.48, dyes[(i + j) % 8]);
  }
  return m.vertices();
}
export function shoeRack() {
  const m = stall();
  for (let j = 0; j < 5; j++) {
    const y = 0.115 + j * 0.418,
      z = 0.58 - 0.11 * j;
    m.box(0, y, z, 5.72, 0.049, 0.49, '#a76f41', '#edd0a0');
    for (let i = 0; i < 6; i++)
      sneaker(
        m,
        (i - 2.5) * 0.936,
        y + 0.05,
        z,
        [dark, '#f0e7d2', '#a55536', '#f0e7d2', '#3c5672'][(i + 3 * j) % 5],
      );
  }
  for (let i = 0; i < 16; i++) {
    const a = -3 + i * 0.375,
      b = a + 0.375;
    const hem = (x: number, off = 0): V => [x, 2.42 + 0.013 * Math.cos(i * 2) + off, 1.42];
    m.quad([a, 2.92, 0.42], [b, 2.92, 0.42], hem(b), hem(a), i % 2 ? '#3574b3' : '#397ab9');
    m.quad(hem(a), hem(b), hem(b, -0.16), hem(a, -0.16), '#1b5597');
  }
  return m.vertices();
}

// Concave pan with a rolled lip and two raised loop handles. Angle the bowls
// toward the approach so the polished interiors show along the street.
export function pan(m: VillageMesh, x: number, y: number, z: number, r: number, yaw: number, gilt: boolean) {
  const col = gilt ? brass : copper,
    c = Math.cos(yaw),
    s = Math.sin(yaw);
  const p = (a: number, b: number, d: number): V => [
    x + r * (a * c + d * s),
    y + r * b,
    z + r * (d * c - a * s),
  ];
  const ring = (i: number, k: number, d: number) =>
    p(k * Math.cos((i * Math.PI) / 8), k * Math.sin((i * Math.PI) / 8), d);
  for (let i = 0; i < 16; i++) {
    const a = ring(i, 0.65, -0.32),
      b = ring(i + 1, 0.65, -0.32);
    m.tri(p(0, 0, -0.32), a, b, gilt ? '#c28029' : '#b95833');
    m.quad(a, b, ring(i + 1, 0.96, 0), ring(i, 0.96, 0), i > 8 ? col : gilt ? '#925424' : '#914129');
    m.quad(ring(i, 0.96, 0), ring(i + 1, 0.96, 0), ring(i + 1, 1.04, 0.018), ring(i, 1.04, 0.018), light);
    m.quad(ring(i, 1.04, 0.018), ring(i + 1, 1.04, 0.018), ring(i + 1, 1, -0.13), ring(i, 1, -0.13), col);
    for (const sign of signs) {
      const loop = (j: number, k: number) =>
        p(k * Math.cos((j * Math.PI) / 8), sign * (1.12 + k * Math.sin((j * Math.PI) / 8)), 0);
      m.quad(loop(i, 0.156), loop(i + 1, 0.156), loop(i + 1, 0.216), loop(i, 0.216), brass);
    }
  }
}
export function vessel(m: VillageMesh, x: number, y: number, z: number, r: number, col: string) {
  turn(
    m,
    x,
    y,
    z,
    r * 0.65,
    [
      [0.17 * r, 0.81 * r, col],
      [0.6 * r, r, col],
      [0.09 * r, r, light],
      [0.36 * r, 0.9 * r, col],
      [0.44 * r, 0.46 * r, col],
      [0.23 * r, 0.48 * r, '#9a4927'],
      [0.09 * r, 0.68 * r, col],
      [0.06 * r, 0.68 * r, light],
      [0, 0.55 * r, brass],
      [-0.08 * r, 0, dark],
    ],
    12,
  );
}
export function utensils(direction = 1) {
  const m = stall();
  m.box(0, 2.59, 0.76, 5.91, 0.059, 0.068, wood);
  for (let j = 0; j < 10; j++) {
    const x = (j - 4.5) * 0.556;
    pan(m, x, 2.19, 0.77, 0.285 + (j % 3) * 0.023, direction * 0.54, j % 4 === 2);
    if (j % 2 === 0) pan(m, x, 0.44, 0.82, 0.286, direction * 0.26, j % 4 === 0);
  }
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 1.93;
    m.box(x, 0.112, -0.093, 1.83, 0.53, 0.72, wood, '#b57543');
    for (const s of signs) {
      const u = x + s * 0.66;
      vessel(m, u, 0.643, 0.07, 0.255, i === 1 ? copper : brass);
      vessel(m, u, 0.11, 0.537, 0.316, s === 1 ? brass : copper);
    }
    // Raised brass figures and tiered oil lamps behind the larger water jars.
    m.box(x, 0.64, 0.12, 0.57, 0.12, 0.44, brass, light);
    relief(m, facade(x, 0.22, 0), 0.7, 0, 1.02, wood, brass, i === 1);
    const a = x - 0.36;
    turn(
      m,
      a,
      0.644,
      0.358,
      0.127,
      [
        [0.1, 0.044, brass],
        [0.41, 0.031, light],
        [0.11, 0.177, brass],
        [0.035, 0.179, light],
        [0.022, 0.04, brass],
        [0.19, 0.024, light],
        [0.084, 0.137, brass],
        [0.035, 0.136, light],
        [0.09, 0.018, brass],
      ],
      9,
    );
  }
  return m.vertices();
}

export function copperCorner() {
  const m = villageMesh(true),
    ivory = '#f9eacf';
  m.box(0, 0, -4, 6, 3.5, 6.5, wood);
  m.box(0, 2.84, -3.7, 6, 11.47, 7.4, ivory);
  m.box(0, 3.12, 0.01, 5.94, 3.08, 0.04, '#be765a');
  for (let j = 0; j < 4; j++) {
    const y = 3.44 + j * 2.73;
    for (const s of signs) {
      const x = s * 1.45;
      arch(m, facade(0, 0, 0), x, y, 0.049, 1.59, 2.19, '#d5baa2');
      m.box(x, y, 0.096, 1.43, 1.79, 0.084, '#40454b');
      for (const u of [-0.67, 0, 0.67]) m.box(x + u, y, 0.153, 0.048, 1.81, 0.067, wood);
      m.box(x, y + 1.29, 0.161, 1.4, 0.065, 0.074, wood);
      m.box(x, y - 0.09, 0.158, 1.65, 0.12, 0.23, ivory);
    }
    m.box(0, y + 2.5, 0.04, 6.14, 0.17, 0.39, ivory);
  }
  for (const x of [-2.9, 0, 2.9]) m.box(x, 0, 0.134, 0.208, 5.99, 0.23, ivory);
  m.box(0, 2.67, 0.15, 6.19, 0.42, 1.56, '#cfb89d');
  return m.vertices();
}
