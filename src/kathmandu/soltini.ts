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
  for (const x of [-3.8, 0, 3.8]) m.crown(x, 28.81, -23.62, 0.52, brass);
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
// Repeated illuminated ribs form a barrel vault over the arrival carpet.
function marquee(m: VillageMesh, x: number, z: number, r: number, depth: number) {
  const rose = '#ffc3db';
  for (const side of [-1, 1]) {
    const u = x + side * (r + 0.18);
    m.box(u, 0, z - depth / 2, 0.64, 3.6, depth, slate);
    for (const dx of [-0.26, 0, 0.26]) m.box(u + dx, 0.06, z, 0.045, 3.54, 0.06, dx ? brass : light);
    for (const y of [0.1, 0.31, 3.34]) m.box(u, y, z - depth / 2, 0.82, 0.1, depth + 0.19, brass);
  }
  for (let j = 0; j < 4; j++) {
    const front = z - (depth * j) / 3;
    const at = (i: number, w: number, d = 0): V => {
      const a = (i * Math.PI) / 48;
      return [x + (r + w) * Math.cos(a), 3.57 + (r + w) * Math.sin(a), front + d];
    };
    for (let i = 0; i < 48; i++) {
      if (j < 3) {
        m.quad(
          at(i, 0.24),
          at(i + 1, 0.24),
          at(i + 1, 0.24, -depth / 3),
          at(i, 0.24, -depth / 3),
          i % 2 ? '#9d4c29' : '#d99042',
        );
        m.branch(at(i, 0.19), at(i, 0.19, -depth / 3), 0.026, 0.026, brass);
      }
      m.quad(at(i, -0.12), at(i + 1, -0.12), at(i + 1, 0.59), at(i, 0.59), j ? '#311c38' : '#ba6628');
      for (const w of [-0.12, 0.51]) m.branch(at(i, w), at(i + 1, w), 0.047, 0.047, w < 0 ? rose : brass);
      if (i % 2 === 0) {
        m.crown(...at(i + 1, 0.19, 0.025), 0.147, slate);
        m.crown(...at(i + 1, 0.19, 0.12), 0.099, light);
      }
    }
  }
  m.box(x, 3.46, z - 0.13, 5.73, 1.06, 0.19, slate);
  for (const y of [3.46, 4.5]) m.box(x, y, z, 5.78, 0.05, 0.09, brass);
  letters(m, 'CASINO', 3.6, z + 0.05, 0.73, light, x);
}

// The streams start on the lip of one bowl and land inside the next one.
const tiers = [
  { y: 2.52, r: 2.38, landing: 3.22, level: 0.56, count: 24 },
  { y: 3.88, r: 1.08, landing: 1.62, level: 2.48, count: 16 },
  { y: 4.64, r: 0.49, landing: 0.79, level: 3.84, count: 10 },
];
const radial = (r: number, y: number, a: number): V => [-0.5 + r * Math.sin(a), y, -10 + r * Math.cos(a)];

function fountain(m: VillageMesh) {
  const stone = '#b98254',
    highlight = '#f3cb8c',
    shadow = '#703e27',
    gold = '#d59347',
    pool = '#407c82';
  function turn(profile: [number, number, string][]) {
    for (let i = 1; i < profile.length; i++) {
      const [r, h] = profile[i - 1],
        [s, k, c] = profile[i];
      for (let j = 0; j < 64; j++) {
        const a = (j * Math.PI) / 32,
          b = ((j + 1) * Math.PI) / 32;
        m.quad(radial(r, h, a), radial(r, h, b), radial(s, k, b), radial(s, k, a), c);
      }
    }
  }
  turn([
    [4.74, 0.07, stone],
    [4.74, 0.2, stone],
    [4.59, 0.28, highlight],
    [4.62, 0.54, stone],
    [4.73, 0.6, shadow],
    [4.76, 0.68, gold],
    [4.7, 0.75, highlight],
    [4.38, 0.75, sand],
    [4.32, 0.66, stone],
    [4.32, 0.56, shadow],
    [1.24, 0.56, pool],
    [1.32, 0.72, stone],
    [1.36, 0.81, highlight],
    [1.1, 0.9, shadow],
    [0.84, 1.39, stone],
    [1.15, 1.46, gold],
    [1.13, 1.58, shadow],
    [0.9, 1.65, stone],
  ]);
  for (const { r, y, count } of tiers) {
    const base = y - r * 0.36;
    turn([
      [0.38 * r, base, shadow],
      [r * 0.56, base + 0.06 * r, gold],
      [0.84 * r, y - r * 0.19, stone],
      [0.93 * r, y - 0.07 * r, shadow],
      [1.01 * r, y - 0.05 * r, gold],
      [r, y, highlight],
      [0.91 * r, y, sand],
      [0.88 * r, y - 0.04, shadow],
      [0.08, y - 0.04, pool],
    ]);
    const h = y > 4 ? 5.02 : y > 3 ? 4.5 : 3.52;
    turn([
      [0.32 * r, y - 0.045, stone],
      [r * 0.24, y + 0.05, gold],
      [r * 0.18, h - 0.1, stone],
      [r * 0.24, h - 0.06, highlight],
      [r * 0.25, h, shadow],
      [0, h + 0.08, gold],
    ]);
    for (let j = 0; j < count * 2; j++) {
      const a = (j * Math.PI) / count;
      m.branch(
        radial(0.53 * r, base + 0.05 * r, a),
        radial(0.96 * r, y - 0.06 * r, a),
        0.022 * r,
        0.04 * r,
        gold,
      );
      if (j % 2 === 0)
        m.branch(radial(0.237 * r, y + 0.05, a), radial(0.18 * r, h - 0.1, a), 0.03, 0.024, highlight);
    }
  }
  m.crown(-0.5, 5.07, -10, 0.16, light);
}

function garden(m: VillageMesh) {
  // Two parterres frame the central path, with clipped cypress and warm lanterns.
  for (const z of [-5.5, -16.5]) {
    m.box(-14, 0.08, z, 10, 0.26, 7, sand);
    m.box(-14, 0.34, z, 9.76, 0.1, 6.76, '#315435');
    for (const x of [-17.6, -14, -10.4]) {
      m.box(x, 0.43, z, 1.3, 0.6, 1.3, slate);
      m.box(x, 1, z, 1.37, 0.09, 1.37, brass);
      for (let i = 0; i < 5; i++)
        m.crown(x, 1.68 + i * 0.65, z, 1.25 - 0.19 * i, i % 2 ? '#20513b' : '#286045');
    }
    for (const side of [-1, 1]) {
      for (let i = 0; i < 17; i++) {
        const x = -18.45 + i * 0.55,
          v = z + side * 2.73;
        m.crown(x, 0.65, v, 0.56, '#24543b');
        m.crown(x, 0.99, v, 0.21, i % 3 ? '#fff1dd' : '#ce435c');
      }
      for (const x of [-18.5, -9.5]) {
        const v = z + side * 2.87;
        m.box(x, 0.42, v, 0.46, 0.92, 0.46, slate);
        m.box(x, 1.34, v, 0.44, 0.51, 0.44, light);
        m.box(x, 1.85, v, 0.52, 0.08, 0.52, brass);
      }
    }
  }
}

export function hotel() {
  const m = villageMesh(true);
  m.box(0, -0.41, -17, 40, 0.482, 34, '#c2ac94');
  resort(m);
  {
    const x = 16.25,
      depth = 20,
      center = -13.9;
    m.box(x, 0, center, 7.5, 5.45, depth, sand);
    m.box(x, 5.35, center, 7.79, 0.29, depth, brass);
    roof(m, x, 5.64, center, 8.06, depth + 0.22, 1.39, tile);
    for (let i = 0; i < 8; i++) {
      const z = -5.48 - i * 2.06;
      m.box(12.5, 0.32, z, 0.15, 3.92, 1.7, glass);
      m.box(12.4, 0.32, z, 0.17, 3.82, 0.08, brass);
      m.branch([12.26, 0.1, z + 1], [12.26, 4.95, z + 1], 0.19, 0.16, sand);
    }
  }
  garden(m);
  m.box(16.25, 0, -3.17, 7.5, 5.39, 3.18, sand);
  for (let i = 0; i < 3; i++) m.box(14 + i * 2.2, 0.4, -1.53, 1.52, 3.77, 0.18, glass);
  m.box(16.25, 5.36, -3.17, 7.8, 0.25, 3.52, brass);
  roof(m, 16.25, 5.6, -3.17, 8, 3.82, 1.32, tile);
  // Brick-lined arrival walk to the main portico.
  m.box(9.6, 0.073, -12.5, 5.18, 0.026, 25, '#a42744');
  for (const x of [7.12, 12.08]) m.box(x, 0.102, -12.5, 0.09, 0.016, 25, sand);
  m.box(8, 0.1, -24.8, 7.81, 3.2, 0.52, glass);
  for (let i = -3; i <= 3; i++) m.box(8 + i * 1.06, 0.1, -24.47, 0.076, 3.12, 0.135, brass);
  for (const s of [-1, 1]) m.box(8 + s * 0.16, 1.11, -24.35, 0.065, 1.04, 0.09, light);
  marquee(m, 8, -20.84, 3.62, 3.56);
  marquee(m, 9.52, -0.05, 3.6, 3.33);
  m.box(-7, 0.08, -0.73, 24.6, 1.86, 0.75, slate);
  for (const h of [0.13, 1.88]) m.box(-7, h, -0.73, 24.7, 0.09, 0.94, brass);
  letters(m, 'SOLTINI HOTEL', 0.39, -0.28, 1.24, light, -7);
  fountain(m);
  m.box(-0.47, 0.076, -18.86, 13.13, 0.055, 5.93, '#81ad4c');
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

export function waterShow() {
  const m = villageMesh(true);
  for (const { y, r, landing, level, count } of tiers) {
    for (let i = 0; i < count; i++) {
      const angle = (i * 2 * Math.PI) / count;
      const point = (t: number) => radial(r + (landing - r) * t, y + 0.019 - (y - level) * t * t, angle);
      for (let j = 0; j < 8; j++)
        m.branch(point(j / 8), point((j + 1) / 8), 0.024 - j * 0.001, 0.023 - j * 0.001, light);
      m.crown(...radial(landing, level + 0.016, angle), 0.077, light);
    }
  }
  return m.vertices();
}
