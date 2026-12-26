import { villageMesh, type VillageMesh, type V } from '../lounge/mesh';
import { facade } from './chaityas';
import { letters } from './shops';
import { pharmacy, spiceShop, flowers, lampShelf, books } from './summit';
import { door, lamp, lattice } from './templeCourt';

const chalk = '#f4eee1',
  metal = '#393238',
  red = '#ba2724',
  wood = '#6b3625',
  dark = '#362022',
  gold = '#efab28',
  blue = '#335b81',
  mint = '#96c8b5',
  jade = '#14674a';
const packets = ['#29a582', '#e03b36', '#ffc228', '#a94f94', '#5f89cc', chalk];
const sides = [-1, 1];
export function pot(m: VillageMesh, x: number, y: number, z: number, r: number, color: string) {
  const p = (h: number): V => [x, y + h * r, z];
  m.branch(p(0), p(0.71), r * 0.68, r, color);
  m.branch(p(0.71), p(1.23), r, r * 0.5, color);
  m.branch(p(1.23), p(1.42), r * 0.5, r * 0.62, '#ca7040');
  m.branch(p(1.42), p(1.415), r * 0.62, 0, dark);
}
export function plant(m: VillageMesh, x: number, z: number) {
  pot(m, x, 0, z, 0.207, '#a2432b');
  for (let i = 0; i < 7; i++) {
    const a = x + 0.16 * Math.cos(2.4 * i),
      b = z + 0.16 * Math.sin(2.4 * i),
      h = 0.48 + 0.04 * i;
    m.branch([x, 0.24, z], [a, h, b], 0.04, 0.021, jade);
    m.crown(a, h, b, 0.099, i % 2 ? gold : '#ed761c');
  }
}
function dispensary(m: VillageMesh) {
  const { x, z, w, d } = pharmacy;
  const front = z + d / 2;
  m.box(x, 0, z - 0.47, w, 3.24, d - 0.94, mint);
  for (const s of sides) {
    m.box(x + s * 2.14, 0, front - 0.47, 1.32, 3.24, 0.94, mint);
    m.box(x + s * 2.14, 0, front - 0.474, 1.34, 0.84, 0.97, '#3a796c');
    m.box(x + s * 2.78, 0, z, 0.08, 0.84, d, '#3a796c');
    m.branch([x + s * 2.65, 0.03, front + 0.04], [x + s * 2.65, 3.29, front + 0.04], 0.061, 0.06, chalk);
  }
  m.box(x, 3.21, z, w + 0.45, 0.16, d + 0.54, '#994a36', '#bf6243');
  m.box(x, 2.43, front - 0.46, 3, 0.825, 1, mint);
  m.box(x, 0, front - 0.38, 3, 0.222, 1.29, '#998879', '#bcb3a3');
  m.box(x, 0.2, front - 0.88, 3.01, 2.32, 0.16, '#493831');
  m.box(x, 0.25, front - 0.61, 2.95, 0.45, 0.49, '#2d665f');
  for (let j = 0; j < 6; j++) {
    const y = 0.69 + j * 0.283;
    m.box(x, y, front - 0.6, 3, 0.052, 0.46, '#ad9474');
    for (let i = 0; i < 22; i++) {
      const a = x + (i - 10.5) * 0.128,
        h = 0.118 + 0.084 * Math.cos(i * 7 + j) ** 2,
        col = packets[(i * 5 + j * 7 + Math.floor(i / 3)) % 6];
      m.box(a, y + 0.053, front - 0.5, 0.106, h, 0.115, i % 4 ? chalk : '#814638');
      m.box(a, y + 0.076, front - 0.44, 0.105, h * 0.46, 0.01, col);
      if (i % 4 === 0) m.box(a, y + 0.053 + h, front - 0.5, 0.069, 0.04, 0.078, chalk);
    }
  }
  m.box(x, 2.43, front + 0.055, 3.56, 0.625, 0.168, jade);
  m.box(x, 2.465, front + 0.148, 3.485, 0.556, 0.04, chalk);
  letters(m, 'PHARMACY', 2.598, front + 0.181, 0.305, jade, x + 0.274);
  for (const [u, y, s] of [
    [-1.39, 2.75, 0.395],
    [-1.82, 2.09, 0.446],
  ]) {
    if (y < 2.4) m.box(x + u, y - 0.295, front + 0.086, 0.58, 0.59, 0.15, chalk);
    m.box(x + u, y - 0.5 * s, front + 0.19, 0.34 * s, s, 0.06, jade);
    m.box(x + u, y - 0.17 * s, front + 0.19, s, 0.34 * s, 0.061, jade);
  }
  m.box(x + 1.67, 1.67, front + 0.07, 0.46, 0.703, 0.06, blue);
  for (let i = 0; i < 3; i++)
    m.box(x + 1.67, 1.78 + i * 0.184, front + 0.105, 0.318, 0.045, 0.017, i === 1 ? red : chalk);
  // Rear vents and the two meter boards on the lane.
  for (const s of sides) {
    const u = x + s * 1.32;
    m.box(u, 1.26, z - d / 2, 1.56, 1.12, 0.096, blue);
    for (let k = 0; k < 7; k++) m.box(u, 1.36 + k * 0.132, z - d / 2 - 0.06, 1.41, 0.058, 0.076, '#638998');
    m.branch([x + s * 2.63, 0, z - d / 2], [x + s * 2.63, 3.2, z - d / 2], 0.054, 0.054, chalk);
  }
  for (const [i, u] of [
    [0, -2.29],
    [1, 1.45],
    [3, 0],
  ]) {
    const at = facade(x, z, i),
      v = i ? w / 2 : d / 2;
    if (i === 3) {
      m.box(...at(0, 1.47, v), 0.1, 1.29, 2.7, blue);
      for (const j of [-1, 1]) {
        for (let k = 0; k < 8; k++)
          m.box(...at(j * 0.63, 1.58 + k * 0.14, v + 0.05), 0.072, 0.062, 1.16, '#7296a6');
      }
      continue;
    }
    m.box(...at(u, 1.67, v + 0.022), i ? 0.094 : 0.504, 0.69, i ? 0.504 : 0.094, wood);
    for (const a of [-1, 1]) {
      m.box(...at(u + 0.116 * a, 1.89, v + 0.091), i ? 0.11 : 0.18, 0.299, i ? 0.18 : 0.11, metal);
      m.crown(...at(u + 0.116 * a, 2.076, v + 0.14), 0.078, '#c2b398');
      m.branch(at(u + 0.116 * a, 2.15, v + 0.116), at(u + 0.18 * a, 2.67, v + 0.036), 0.012, 0.012, metal);
      m.branch(at(u + 0.116 * a, 1.92, v + 0.14), at(u - 0.03 * a, 1.75, v + 0.1), 0.014, 0.014, '#e19423');
    }
  }
  // Lockable side doors with louvered vents.
  for (const s of sides) {
    const a = x + w / 2,
      b = z + 0.375 * s;
    m.box(a, 0.043, b, 0.1, 2.27, 0.742, blue);
    for (const y of [0.18, 1.03]) {
      m.box(a + 0.056, y, b, 0.032, 0.69, 0.645, '#406e94');
      for (const k of sides)
        m.branch([a + 0.075, y, b + k * 0.31], [a + 0.075, y + 0.68, b - k * 0.31], 0.021, 0.021, blue);
    }
    for (let j = -3; j <= 3; j++) m.box(a + 0.06, 1.85, b + j * 0.083, 0.018, 0.3, 0.042, '#1a3749');
    m.box(a + 0.08, 1.07, b - s * 0.264, 0.09, 0.19, 0.044, chalk);
  }
  plant(m, x - 1.64, front + 0.38);
  plant(m, x + w / 2 + 0.31, z + 1.35);
  const chair = x + 1.68,
    f = front + 0.66;
  m.box(chair, 0.417, f, 0.56, 0.074, 0.52, chalk);
  for (const s of sides)
    for (const k of sides)
      m.branch(
        [chair + s * 0.27, 0, f + k * 0.26],
        [chair + s * 0.204, 0.455, f + k * 0.19],
        0.034,
        0.038,
        chalk,
      );
  for (let i = -2; i <= 2; i++)
    m.branch([chair + 0.112 * i, 0.48, f - 0.21], [chair + 0.112 * i, 0.931, f - 0.27], 0.036, 0.04, chalk);
  m.box(chair, 0.892, f - 0.27, 0.57, 0.091, 0.08, chalk);
  // A curled piebald dog asleep in the shade.
  const a = x + 3.39,
    b = front - 0.03;
  for (let j = -2; j <= 2; j++) m.crown(a, 0.176, b + j * 0.146, 0.244, j === 1 ? metal : chalk);
  for (const s of sides)
    m.branch([a, 0.093, b + s * 0.32], [a + 0.35, 0.079, b + s * 0.15], 0.09, 0.066, chalk);
  m.crown(a + 0.156, 0.18, b + 0.33, 0.19, chalk);
  m.crown(a + 0.311, 0.128, b + 0.34, 0.122, chalk);
  m.crown(a + 0.424, 0.145, b + 0.34, 0.044, metal);
  m.crown(a + 0.145, 0.19, b + 0.488, 0.097, metal);
}

export function grocer(m: VillageMesh, { x, z, w, d } = spiceShop, name = 'SPICES') {
  const front = z + d / 2;
  const metalcraft = name.includes('METAL');
  for (const s of sides) {
    const edge = x + s * (w / 2 + 0.55);
    m.tri(
      [x - w / 2, 5.79, z + (s * d) / 2],
      [x + w / 2, 5.79, z + (s * d) / 2],
      [x, 7.72, z + (s * d) / 2],
      '#77412f',
    );
    m.quad(
      [edge, 5.61, z - 3.64],
      [edge, 5.61, z + 3.64],
      [x, 7.76, z + 3.64],
      [x, 7.76, z - 3.64],
      '#904831',
    );
    m.box(edge, 5.52, z, 0.14, 0.18, 7.36, wood);
    m.branch([edge, 5.61, z + 3.64], [x, 7.76, z + 3.64], 0.105, 0.105, dark);
    for (let j = -3; j <= 3; j++) m.branch([edge, 5.64, z + j], [x, 7.78, z + j], 0.044, 0.051, '#b76a44');
    const a = x + 1.61 * s;
    lattice(m, facade(x, z, 0), 1.57 * s, 3.86, d / 2, false, 1.42);
    lattice(m, facade(x, z, s > 0 ? 1 : 3), 0, 3.86, w / 2, false, 1.42);
    m.box(a, 0.54, front - 0.76, 2.89, 2.39, 0.12, '#291919');
    for (let j = 0; j < 3; j++) {
      m.box(a, 0.86 + j * 0.57, front - 0.537, 2.77, 0.058, 0.408, wood);
      for (let k = -3; k <= 3; k++) {
        const u = a + k * 0.36;
        if (j === 0) pot(m, u, 0.925, front - 0.525, 0.154, metalcraft ? '#b57b2e' : '#ac5229');
        else m.box(u, 0.928 + j * 0.57, front - 0.54, 0.24, 0.296, 0.19, packets[(k + j + 4) % 6]);
      }
    }
    m.box(a, 0.444, front, 2.86, 0.094, 0.78, '#b5936e');
    for (let i = -3; i <= 3; i++) {
      const u = a + i * 0.402;
      if (metalcraft) {
        const r = 0.109 + 0.04 * (i % 2 === 0 ? 1 : 0);
        m.branch([u, 0.538, front], [u, 0.548 + r, front], r * 0.51, r, '#b77a36');
        m.branch([u, 0.548 + r, front], [u, 0.55 + r, front], r, r * 0.86, gold);
        m.branch([u, 0.55 + r, front], [u, 0.596, front], r * 0.86, 0, '#945727');
      } else if (i === 0 || i === -1 || i === 2) {
        m.branch([u, 0.53, front], [u, 0.97, front], 0.176, 0.196, '#e0c59b');
        m.branch([u, 0.97, front], [u, 1.08, front], 0.195, 0.026, i === 0 ? red : i < 0 ? gold : '#826034');
      } else pot(m, u, 0.54, front + 0.143, 0.17 + 0.023 * Math.sin(i), '#ba6237');
    }
    for (let j = -3; j <= 3; j++) {
      const u = a + j * 0.373;
      for (let k = 0; k < (j % 2 ? 6 : 4); k++) {
        m.box(u, 2.54 - k * 0.182, front + 0.14, 0.136, 0.178, 0.034, packets[(j + 4 + (s + 1) * 2) % 6]);
        m.box(u, 2.582 - k * 0.182, front + 0.163, 0.079, 0.06, 0.013, '#ffe7aa');
      }
    }
    for (let j = 0; j < 5; j++) {
      const u = x + s * (2.42 + 0.135 * j);
      m.branch([u, 5.28, front + 0.127], [u, 4.73, front + 0.127], 0.079, 0.013, s === 1 ? gold : '#b72315');
    }
  }
  for (const j of [-1, 0, 1]) {
    m.box(x + j * 3.116, 0.5, front, 0.19, 2.45, 0.26, wood);
    for (let k = 0; k < 3; k++)
      m.box(x + j * 3.116, 2.47 + k * 0.097, front, 0.25 + 0.156 * k, 0.106, 0.36, k % 2 ? wood : dark);
  }
  door(m, facade(x, z, 1), 0.12, w / 2);
  m.box(x, 2.79, front, w + 0.32, 0.34, 0.5, dark);
  m.box(x, 2.86, front + 0.252, w + 0.32, 0.075, 0.032, '#96502b');
  m.box(x, 3.16, front + 0.08, 3.14, 0.56, 0.15, metalcraft ? '#4e3024' : '#16493a');
  letters(m, name, 3.273, front + 0.167, Math.min(0.312, 2.92 / name.length), '#ffe39a', x);
  const stool = x + 2.56;
  m.box(stool, 0.435, front + 0.43, 0.51, 0.055, 0.51, red);
  for (const s of sides)
    for (const k of sides) m.box(stool + s * 0.193, 0, front + 0.43 + k * 0.19, 0.065, 0.442, 0.06, red);
  m.branch([x + 3.64, 0.012, z + 0.9], [x + 3.64, 0.34, z + 0.9], 0.136, 0.194, '#347e82');
  m.branch([x + 3.64, 0.18, z + 0.9], [x + 3.46, 1.67, z + 1.25], 0.019, 0.019, wood);
}

export function marketBrick({ x, z, w, d } = spiceShop) {
  const m = villageMesh(true);
  m.box(x, 0, z - 0.45, w, 5.8, d - 0.9, '#804431');
  m.box(x, 0, z + d / 2 - 0.45, w, 0.48, 0.9, '#934d36');
  m.box(x, 2.72, z + d / 2 - 0.45, w, 3.08, 0.9, '#804431');
  for (let j = -1; j <= 1; j++) m.box(x + j * 3.145, 0.48, z + d / 2 - 0.46, 0.404, 2.24, 0.9, '#804431');
  return m.vertices();
}

export function market() {
  const m = villageMesh(true);
  dispensary(m);
  grocer(m);
  const { x, z, w, d } = flowers;
  m.box(x, 0, z, w, 0.767, d, '#4b7ebf');
  m.box(x, 0.76, z, w, 0.061, d, wood);
  m.box(x, 2.34, z, w + 0.41, 0.081, d + 0.38, '#28528f', '#467dc0');
  for (const s of sides)
    for (const k of sides) m.box(x + s * 1.49, 0, z + k * 0.68, 0.034, 2.38, 0.032, dark);
  for (let j = -5; j <= 5; j++) {
    const a = x + 0.271 * j;
    m.box(a, 0.821, z + 0.32, 0.245, 0.121, 0.493, packets[(j + 5) % 6]);
    m.crown(a, 0.959, z + 0.32, 0.121, packets[(j + 5) % 6]);
    m.box(a, 2.229, z + 0.84, 0.281, 0.121, 0.036, j % 2 ? blue : chalk);
    for (let k = 0; k < 8 + (j % 3); k++)
      m.crown(
        a + 0.027 * Math.sin(k * 0.52),
        2.277 - k * 0.092,
        z + 0.575,
        0.078,
        (k + j) % 3 ? '#fc8a13' : '#ffc425',
      );
  }
  const rack = lampShelf;
  for (const s of sides)
    for (const k of sides) m.box(rack.x + s * 0.66, 0, rack.z + k * 0.3, 0.038, 1.54, 0.038, metal);
  m.box(rack.x, 1.54, rack.z, 1.56, 0.062, 0.84, metal);
  for (let i = 0; i < 4; i++) {
    m.box(rack.x, 0.16 + i * 0.34, rack.z, 1.36, 0.052, 0.62, wood);
    for (let j = -3; j <= 3; j++) lamp(m, rack.x + j * 0.18, 0.21 + i * 0.34, rack.z + 0.145);
  }
  const f = books.z + books.d / 2;
  m.box(books.x, 0, books.z, books.w, 3.4, books.d, '#dcad50');
  m.box(books.x, 3.4, books.z, 6.38, 0.16, 5.05, dark);
  for (let j = 0; j < 22; j++) m.box(books.x, j * 0.113, f, 4, 0.105, 0.105, j % 2 ? '#305577' : '#375d84');
  m.box(books.x, 2.47, f, 4.65, 0.8, 0.34, '#252536');
  letters(m, 'JUNKIRI BOOKS', 2.714, f + 0.182, 0.29, '#ffd873', books.x);
  for (let j = 0; j < 3; j++) m.box(books.x + 1.47, j * 0.25, f + 0.38, 0.73, 0.24, 0.5, j % 2 ? red : blue);
  return m.vertices();
}
