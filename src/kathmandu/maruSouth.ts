import { villageMesh } from '../lounge/mesh';
import { arch, facade, faces, relief, turn } from './chaityas';
import {
  signs,
  column,
  elevation,
  wood,
  dark,
  edge,
  ivory,
  stone,
  gilt,
  eaves,
  finial,
} from './templeCarving';
import { flowerStand } from './maruMarket';
import { lamp } from './bhairav';
import { canopy } from './northTemples';
import { garuda } from './northCourt';

const bronze = '#ae6a26',
  slate = '#69625d';

export function timberHall() {
  const m = villageMesh(true);
  for (let j = 0; j < 3; j++) {
    const w = 14 - j * 0.6;
    m.box(0, j * 0.18, 0, w, 0.18, w, '#99442e', '#ad5237');
    m.box(0, j * 0.18 + 0.131, 0, w + 0.016, 0.043, w + 0.016, stone);
  }
  // Four open approaches, with broad centre bays and smaller screened bays.
  for (const i of faces) {
    const { box } = elevation(m, i);
    for (const x of [-5.61, -3.74, -1.87, 1.87, 3.74]) column(m, ...facade(0, 0, i)(x, 0.54, 5.61));
    box(0, 3.54, 5.61, 11.71, 0.35, 0.413, wood);
    box(0, 3.79, 5.61, 11.92, 0.08, 0.537, edge);
    for (const s of signs) {
      box(s * 3.74, 0.54, 5.61, 3.74, 0.444, 0.335, ivory);
      for (let j = 0; j < 27; j++) box(s * (1.917 + j * 0.138), 0.984, 5.61, 0.042, 0.522, 0.068, wood);
      for (let k = 0; k < 5; k++) box(s * 3.74, 0.98 + 0.122 * k, 5.61, 3.74, 0.046, 0.067, wood);
      box(s * 3.74, 1.495, 5.61, 3.74, 0.079, 0.184, edge);
    }
  }
  for (const s of signs) for (const t of signs) column(m, s * 2.61, 0.54, t * 2.61);
  for (let i = -12; i <= 12; i++) {
    m.box(i * 0.454, 3.731, 0, 0.456, 0.13, 11.29, i % 2 ? wood : dark);
    if (i % 3 === 0) m.box(0, 3.526, i * 0.454, 11.44, 0.21, 0.155, wood);
  }
  for (const s of signs) m.box(s * 2.61, 3.409, 0, 0.29, 0.421, 11.33, dark);
  m.box(0, 0.54, 0, 2.58, 0.387, 2.58, slate, stone);
  m.box(0, 0.927, 0, 2.14, 0.214, 2.14, stone);
  m.crown(0, 1.357, 0, 0.578, slate);
  m.crown(0, 1.729, 0, 0.313, slate);
  for (const i of faces) relief(m, facade(0, 0, i), 1.141, 0.396, 0.741, slate, '#91836d');
  let y = 5.173;
  for (const [r, u, h] of [
    [8.09, 5.61, 2.64],
    [5.58, 3.75, 1.89],
    [3.81, 2.24, 1.42],
  ]) {
    eaves(m, y, r, r, h, u, u);
    y += h;
    if (r > 4) {
      const next = r > 6 ? 3.75 : 2.24;
      m.box(0, y, 0, 2 * next, 1.419, 2 * next, wood);
      m.box(0, y + 0.44, 0, 2 * next + 0.02, 0.545, 2 * next + 0.02, r > 6 ? ivory : dark);
      m.box(0, y + 1.112, 0, 2 * next + 0.31, 0.33, 2 * next + 0.31, edge);
      y += 1.42 + Math.min(1.43, (r > 6 ? 5.58 : 3.81) * 0.34);
    }
  }
  finial(m, 0, y, 0, 0.724);
  for (const s of signs) {
    lamp(m, s * 2.02, 7.51);
    for (let i = 0; i < 14; i++) {
      const x = s * (3.11 + i * 0.298);
      m.box(x, 0, 7.41, 0.119, 0.916, 0.096, wood);
      m.branch([x, 0.915, 7.41], [x, 1.039, 7.41], 0.084, 0.003, edge);
    }
    for (const h of [0.23, 0.69]) m.box(5.03 * s, h, 7.372, 4.02, 0.086, 0.067, wood);
  }
  return m.vertices();
}

export function ashoka() {
  const m = villageMesh(true);
  m.box(0, 0, 0, 3.58, 0.141, 2.99, slate, stone);
  m.box(0, 0.141, 0, 2.43, 2.12, 1.984, bronze);
  for (const i of faces) {
    const { box } = elevation(m, i);
    const w = i % 2 ? 1.01 : 1.226,
      d = i % 2 ? 1.221 : 1;
    for (let j = -5; j <= 5; j++) box((w * j) / 5, 0.141, d, 0.054, 2.119, 0.059, gilt);
    for (const s of signs) box(s * (w + 0.45), 0.141, d + 0.368, 0.073, 2.17, 0.073, bronze);
    box(0, 2.126, d + 0.376, w * 2 + 0.982, 0.163, 0.131, bronze);
    for (let j = -5; j <= 5; j++) box((w * j) / 4, 1.981, d + 0.376, 0.118, 0.152, 0.109, gilt);
  }
  const at = facade(0, 0, 0);
  arch(m, at, 0, 0.182, 1.048, 1.52, 1.928, gilt);
  arch(m, at, 0, 0.182, 1.066, 1.214, 1.774, dark);
  relief(m, at, 0.29, 1.083, 1.37, '#5b221b', '#c33924');
  for (const s of signs) {
    m.box(0.675 * s, 0.146, 1.176, 0.105, 1.388, 0.29, gilt);
    m.crown(0.198 * s, 1.278, 1.234, 0.157, '#b33616');
  }
  m.branch([0, 1.192, 1.35], [0.092, 0.832, 1.388], 0.086, 0.039, gilt);
  canopy(m, 2.412, 1.976, 1.684, 0.731);
  for (const s of signs) {
    const x = 1.596 * s;
    m.branch([x, 2.632, 1.397], [x, 3.524, 1.397], 0.027, 0.027, gilt);
    m.crown(x, 3.582, 1.397, 0.124, gilt);
    m.tri([x, 3.043, 1.397], [x, 3.464, 1.397], [x - 0.567 * s, 3.393, 1.468], gilt);
    m.box(1.47 * s, 0, 2.27, 0.611, s < 0 ? 0.638 : 0.211, 0.628, slate, stone);
  }
  turn(
    m,
    1.47,
    0.211,
    2.27,
    0.135,
    [
      [0.224, 0.334, gilt],
      [0.128, 0.323, bronze],
      [0.106, 0.158, gilt],
      [0.071, 0.194, '#be2f1c'],
      [0.107, 0.117, '#457343'],
      [0.114, 0, bronze],
    ],
    12,
  );
  m.crown(-1.482, 0.852, 2.27, 0.272, bronze);
  m.crown(-1.438, 1.051, 2.173, 0.169, gilt);
  for (const s of signs) m.crown(-1.439 + 0.133 * s, 1.161, 2.17, 0.077, gilt);
  m.branch([-1.438, 1.043, 2.141], [-1.39, 1.061, 1.891], 0.104, 0.026, bronze);
  for (let j = 0; j < 59; j++) {
    const x = Math.sin(j * 51) * 1.23,
      z = 1.54 + 0.98 * Math.cos(5 * j) ** 2;
    m.tri(
      [x, 0.021, z],
      [x + 0.049, 0.023, z + 0.023],
      [x - 0.022, 0.024, z + 0.052],
      j % 3 ? gilt : '#e44223',
    );
  }
  return m.vertices();
}

export function southMarket() {
  const m = villageMesh(true);
  const { lookX: x, lookZ: z } = garuda;
  for (const s of signs) {
    lamp(m, x + 2.3 * s, z, true);
    lamp(m, 113.15, 129 + s * 4.1);
    m.box(113.25, 0, 129 + s * 2.4, 1.066, 0.55, 1.06, slate, stone);
  }
  for (const [y, w, h] of [
    [0, 1.911, 0.142],
    [0.142, 1.813, 0.158],
    [0.3, 1.542, 0.839],
    [1.139, 1.733, 0.168],
    [1.307, 1.918, 0.128],
  ])
    m.box(x, y, z, w, h, w, slate, stone);
  for (const i of faces)
    for (let j = -4; j <= 4; j++) m.crown(...facade(x, z, i)(j * 0.188, 1.217, 0.882), 0.084, stone);
  flowerStand(m, 88.3, 173, 1);
  flowerStand(m, 96.5, 173, 0);
  return m.vertices();
}
