import { villageMesh, type VillageMesh } from '../lounge/mesh';
import { arch, faces, turn } from './chaityas';
import { columns, type Temple } from './maruCourt';
import {
  wood,
  dark,
  edge,
  stone,
  ivory,
  signs,
  gilt,
  column,
  doorway,
  eaves,
  elevation,
  finial,
  niche,
} from './templeCarving';

const brick = '#be5336',
  red = '#982e22';
export function guardianSeat(t: Temple) {
  const scale = t.kind === 'white' ? 0.29 : t.kind === 'hall' ? 0.68 : 0.57;
  return {
    scale,
    x: t.stair / 2 + 0.15 + scale,
    z: t.d / 2 - scale,
    y: t.rise * (t.kind === 'hall' ? 2 : 1),
  };
}
function plinth(m: VillageMesh, t: Temple) {
  const { w, d, levels, rise, run, stair } = t;
  const front = d / 2,
    half = stair / 2;
  for (let j = 0; j < levels; j++) {
    const width = w - j * run * 2,
      depth = d - j * run * 2;
    const course = (x: number, z: number, a: number, b: number) => {
      const y = j * rise;
      m.box(x, y, z, a, rise - 0.06, b, j % 2 ? '#ac4930' : '#c05636');
      m.box(x, y + rise - 0.06, z, a, 0.06, b, '#dab788', '#c56742');
    };
    course(0, -run / 2, width, depth - run);
    for (const s of signs) course((s * (width + stair)) / 4, (depth - run) / 2, (width - stair) / 2, run);
  }
  if (!stair) return;
  const n = rise > 0.4 ? 3 : 2;
  for (let j = 0; j < levels * n; j++)
    m.box(
      0,
      (j * rise) / n,
      front - ((j + 0.5) * run) / n,
      stair,
      rise / n,
      run / n,
      j % 2 ? '#bcac93' : '#a79988',
      '#e7d9c1',
    );
  const end = front - run * levels,
    top = rise * levels;
  for (const s of signs) {
    const x = s * half;
    m.quad(
      [x - 0.086, 0.147, front],
      [x + 0.086, 0.147, front],
      [x + 0.086, top + 0.147, end],
      [x - 0.086, top + 0.147, end],
      '#ded1b9',
    );
    for (const k of signs) {
      const u = x + k * 0.086;
      m.quad([u, -0.02, front], [u, 0.147, front], [u, top + 0.147, end], [u, top - 0.19, end], stone);
    }
    m.quad(
      [x - 0.086, 0, front],
      [x + 0.086, 0, front],
      [x + 0.086, 0.147, front],
      [x - 0.086, 0.147, front],
      stone,
    );
    if (t.kind !== 'maju' && t.kind !== 'pavilion') {
      const seat = guardianSeat(t);
      m.box(s * seat.x, 0, seat.z + 0.011, seat.scale * 1.7, seat.y, seat.scale * 2, '#796f65');
    }
  }
}

// Paired polychrome busts leaning on the upper window sill.
function windowPair(m: VillageMesh, y: number, d: number) {
  arch(m, (x, y, z) => [x, y, z], 0, y, d, 1.54, 1.52, '#211518');
  for (const s of signs) {
    const x = 0.293 * s,
      skin = s > 0 ? '#e79962' : '#e2e3d5',
      robe = s > 0 ? '#bc2531' : '#f1ddc5';
    m.branch([x, y, d], [x, y + 0.57, d + 0.12], 0.275, 0.204, robe);
    m.branch(
      [x - 0.19, y + 0.11, d + 0.19],
      [x + 0.18, y + 0.51, d + 0.235],
      0.056,
      0.061,
      s > 0 ? '#185b8c' : '#a54226',
    );
    m.crown(x, y + 0.86, d + 0.1, 0.281, dark);
    m.crown(x, y + 0.764, d + 0.208, 0.216, skin);
    for (const k of signs) {
      m.crown(x + k * 0.076, y + 0.779, d + 0.391, 0.024, dark);
      m.crown(x + k * 0.205, y + 0.725, d + 0.235, 0.046, gilt);
      m.branch(
        [x + k * 0.209, y + 0.47, d + 0.115],
        [x + k * 0.242, y + 0.127, d + 0.366],
        0.073,
        0.061,
        robe,
      );
      m.crown(x + k * 0.242, y + 0.114, d + 0.379, 0.074, skin);
    }
    m.crown(x, y + 0.858, d + 0.38, 0.025, red);
    m.branch([x, y + 0.937, d + 0.136], [x, y + 1.238, d + 0.14], 0.226, 0.044, s > 0 ? gilt : wood);
    m.crown(x, y + 1.24, d + 0.14, 0.071, gilt);
  }
  m.box(0, y - 0.01, d, 1.81, 0.084, 0.774, edge);
}
function pagoda(m: VillageMesh, t: Temple, y: number) {
  const white = t.kind === 'maju',
    hall = t.kind === 'hall',
    triple = t.kind === 'triple',
    pavilion = t.kind === 'pavilion';
  const a = hall ? 5.82 : white ? 2.38 : triple ? 3.84 : pavilion ? 1.91 : 2.95,
    b = hall ? 2.68 : a;
  const height = pavilion ? 3.11 : white ? 3.25 : hall ? 3.85 : 3.68;
  m.box(0, y, 0, a * 2, height, b * 2, white ? '#e0d3bd' : brick);
  m.box(0, y, 0, a * 2 + 0.07, 0.22, b * 2 + 0.07, '#9a4930');
  for (const i of faces) {
    const { at, box } = elevation(m, i);
    const w = i % 2 ? b : a,
      d = i % 2 ? a : b;
    if (!i || white) doorway(m, i, y + 0.034, d, !white, 1.58, pavilion ? 1.87 : 2.38);
    else niche(m, i, 0, y + 0.36, d, 2.26, true);
    for (const s of signs) {
      if (pavilion) continue;
      if (triple) niche(m, i, s * 2.34, y + 0.21, d, 2.36, true);
      else niche(m, i, s * w * 0.733, y + 1.04, d, white ? 0.86 : 1.04);
      if (hall && !(i % 2)) niche(m, i, s * 2.24, y + 0.29, d, 2.17, true);
    }
    if (!white && !pavilion) {
      const k = hall && !(i % 2) ? 4 : 2;
      for (let j = -k; j <= k; j++) {
        const x = (j * w) / (k + 0.5);
        if (!j && !i && hall) continue;
        arch(m, at, x, y + height + 0.12, d + 0.056, 0.763, 1.06, '#1e1719');
        box(x - 0.44, y + height, d + 0.105, 0.105, 1.28, 0.14, edge);
      }
    }
  }
  let u = white ? 3.92 : pavilion ? 3.45 : a,
    v = white ? 3.92 : pavilion ? 3.45 : b;
  if (pavilion) {
    const grid = [-3.45, -1.15, 1.15, 3.45];
    for (const x of grid)
      for (const z of grid) if (Math.max(Math.abs(x), Math.abs(z)) === 3.45) column(m, x, y, z);
    for (const i of faces) elevation(m, i).box(0, y + 3.05, 3.45, 7.29, 0.28, 0.312, wood);
  }
  if (white)
    for (const x of columns)
      for (const z of columns) if (Math.max(Math.abs(x), Math.abs(z)) === columns[5]) column(m, x, y, z);
  y += height;
  if (!white && !pavilion) {
    m.box(0, y, 0, u * 2 + 0.09, 1.4, v * 2 + 0.09, wood);
    m.box(0, y - 0.186, 0, u * 2 + 0.46, 0.261, v * 2 + 0.46, dark);
    if (hall) windowPair(m, y + 0.031, v + 0.093);
    y += 1.43;
  }
  for (let j = 0; j < t.roofs; j++) {
    const w = hall ? 8.19 : triple ? [6.21, 4.19][j] : white ? [7.22, 5.04, 3.32][j] : [5.44, 3.97, 2.52][j];
    const d = hall ? 4.94 : w;
    const rise = hall ? 2.09 : w * 0.298;
    const roofY = y + Math.min(1.43, d * 0.34);
    if (j) m.box(0, y - 0.89, 0, u * 2, 0.94, v * 2, white ? '#cec0ac' : brick);
    m.box(0, y - 0.24, 0, u * 2 + 0.381, 0.34, v * 2 + 0.381, dark);
    m.box(0, y - 0.18, 0, u * 2 + 0.44, 0.084, v * 2 + 0.44, edge);
    for (const side of faces) {
      const { at } = elevation(m, side);
      const width = side % 2 ? v : u,
        depth = (side % 2 ? u : v) + 0.224;
      const n = Math.ceil(width * 6);
      for (let k = -n; k < n; k++) {
        const x = (k * width) / n;
        m.tri(
          at(x, y - 0.109, depth),
          at(x + width / n, y - 0.109, depth),
          at(x + (0.5 * width) / n, y - 0.206, depth),
          wood,
        );
      }
    }
    // Closed ceiling inside the ring of supporting beams.
    for (let k = -12; k < 12; k++) {
      const x = (k * u) / 12;
      m.quad(
        [x, y - 0.23, -v],
        [x + u / 12, y - 0.23, -v],
        [x + u / 12, y - 0.23, v],
        [x, y - 0.23, v],
        k % 2 ? wood : dark,
      );
    }
    eaves(m, roofY, w, d, rise, u, v, white);
    y = roofY + rise;
    if (j === t.roofs - 1) {
      finial(m, 0, y, 0, hall ? 0.85 : 1, white ? '#988978' : gilt);
      if (hall)
        for (const s of signs) {
          finial(m, s * 1.18, y, 0, 0.56);
          for (let k = 0; k < 6; k++)
            m.branch(
              [s * 1.77, y, 0],
              [s * (1.48 + k * 0.12), y + 0.32 + 0.19 * Math.sin(0.63 * k), 0],
              0.014,
              0.04,
              gilt,
            );
        }
    } else {
      u = v = white ? [2.62, 1.6][j] : [1.99, 1.25][j];
      y += white ? 0.64 : 0.56;
    }
  }
}

function shikhara(m: VillageMesh, y: number) {
  m.box(0, y, 0, 3.16, 2.63, 3.16, ivory);
  for (const i of faces) {
    if (!i) doorway(m, i, y + 0.02, 1.58, true, 1.14, 1.61);
    else niche(m, i, 0, y + 0.61, 1.58, 1.38);
  }
  for (const [dy, w] of [
    [0, 3.54],
    [0.15, 3.33],
    [2.42, 3.35],
    [2.65, 3.63],
  ])
    m.box(0, y + dy, 0, w, 0.18, w, '#dad1c1', ivory);
  y += 2.8;
  const spire = (x: number, z: number, r: number, h: number, n: number) => {
    turn(
      m,
      x,
      y,
      z,
      r,
      [
        [0.28 * h, 0.91 * r, ivory],
        [0.27 * h, 0.765 * r, ivory],
        [0.26 * h, 0.562 * r, ivory],
        [0.19 * h, 0.316 * r, ivory],
        [0.047 * h, 0.443 * r, stone],
        [0.055 * h, 0.371 * r, ivory],
        [0.018 * h, 0.161 * r, ivory],
      ],
      n,
    );
  };
  spire(0, 0, 1.61, 4.78, 16);
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8;
    for (const [r1, r2, h1, h2] of [
      [1.61, 1.465, 0, 0.28],
      [1.465, 1.232, 0.28, 0.55],
      [1.232, 0.905, 0.55, 0.81],
      [0.905, 0.51, 0.81, 1],
    ]) {
      m.branch(
        [r1 * Math.sin(a), y + h1 * 4.78, r1 * Math.cos(a)],
        [r2 * Math.sin(a), y + h2 * 4.78, r2 * Math.cos(a)],
        0.043,
        0.037,
        '#f6eddd',
      );
    }
  }
  for (const s of signs) {
    for (const t of signs) spire(1.392 * s, 1.392 * t, 0.291, 0.71, 8);
    spire(1.36 * s, 0, 0.396, 2.71, 8);
    spire(0, 1.36 * s, 0.396, 2.71, 8);
  }
  finial(m, 0, y + 5.34, 0, 0.56);
}

function smallShrine(m: VillageMesh, y: number) {
  m.box(0, y, 0, 1.92, 1.76, 1.67, brick);
  arch(m, (x, y, z) => [x, y, z], 0, y, 0.85, 1.58, 1.86, '#bc812f');
  m.box(0, y, 0.88, 1.26, 1.16, 0.053, '#521515');
  m.box(0, y, 0.973, 1.68, 0.124, 0.64, stone);
  const bronze = '#b06b21';
  m.crown(0, y + 0.417, 0.979, 0.34, bronze);
  for (const s of signs) {
    m.crown(0.219 * s, y + 0.265, 1.09, 0.16, gilt);
    m.crown(0.225 * s, y + 0.765, 0.99, 0.167, bronze);
    m.branch([0.216 * s, y + 0.58, 0.975], [0.368 * s, y + 0.449, 1.168], 0.074, 0.056, gilt);
    m.crown(0.383 * s, y + 0.49, 1.166, 0.077, red);
    turn(
      m,
      s * 0.532,
      y + 0.124,
      1.16,
      0.076,
      [
        [0.13, 0.02, bronze],
        [0.06, 0.101, gilt],
        [0.037, 0, red],
      ],
      8,
    );
  }
  m.crown(0, y + 0.746, 1.099, 0.213, gilt);
  m.branch([0, y + 0.702, 1.26], [-0.08, y + 0.491, 1.33], 0.08, 0.049, bronze);
  m.branch([-0.08, y + 0.491, 1.33], [-0.177, y + 0.548, 1.32], 0.049, 0.032, gilt);
  m.crown(0, y + 0.81, 1.27, 0.037, red);
  finial(m, 0, y + 0.87, 1.084, 0.23);
  eaves(m, y + 2.08, 1.64, 1.53, 0.59, 0.91, 0.83);
  finial(m, 0, y + 2.67, 0, 0.46);
  turn(
    m,
    0.93,
    y + 1.41,
    1.04,
    0.127,
    [
      [0.14, 0.069, bronze],
      [0.059, 0.015, gilt],
      [0.31, 0.016, bronze],
    ],
    9,
  );
}
export function templeMesh(t: Temple) {
  const m = villageMesh(true);
  plinth(m, t);
  const y = t.levels * t.rise;
  if (t.kind === 'white') shikhara(m, y);
  else if (t.kind === 'ganesh') smallShrine(m, y);
  else pagoda(m, t, y);
  return m.vertices();
}
