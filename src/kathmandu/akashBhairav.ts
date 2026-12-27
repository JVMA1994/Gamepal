import { villageMesh, type VillageMesh, type V } from '../lounge/mesh';
import { arch, facade, turn } from './chaityas';
import { finial, niche, signs } from './templeCarving';
import { flowers } from './maruMarket';

const timber = '#32211e',
  black = '#1c1519',
  carving = '#573629',
  brick = '#b66245',
  metal = '#e9ad49',
  bronze = '#a56525',
  light = '#ffde81',
  crimson = '#bb1935';

// Single tiled hip with a projecting central bay, a folded valance and turned-up corners.
function canopy(m: VillageMesh) {
  for (const side of [0, 1, 2, 3]) {
    const at = facade(0, 0, side);
    const w = side % 2 ? 5.39 : 10.6,
      d = side % 2 ? 10.6 : 5.39;
    const n = side % 2 ? 42 : 84;
    for (let j = -n; j < n; j++) {
      const front = side === 0 && Math.abs(j + 0.5) < 59;
      const p = (i: number, t: number, drop = 0): V => {
        const u = i / n;
        const point = at(
          u * (w - t * 5.36),
          8.42 + t * 2.63 + 0.29 * u ** 12 * (1 - t) - drop,
          d - t * 5.36 + (front ? 0.42 * (1 - t) : 0),
        );
        point[2] += 1.58 * t;
        return point;
      };
      for (let k = 0; k < 6; k++)
        m.quad(
          p(j, k / 6),
          p(j + 1, k / 6),
          p(j + 1, (k + 1) / 6),
          p(j, (k + 1) / 6),
          ['#aa5c3b', '#9a5339', '#ac6646', '#8d4833', '#b16a48'][Math.abs(j + 3 * k) % 5],
        );
      m.quad(p(j, 0), p(j + 1, 0), p(j + 1, 0, 0.14), p(j, 0, 0.14), timber);
      m.quad(p(j, 0, 0.14), p(j + 1, 0, 0.14), p(j + 1, 0, 0.25), p(j, 0, 0.25), j % 2 ? light : bronze);
      const hem = (i: number) => 0.51 + 0.048 * Math.cos(i * 1.26);
      m.quad(
        p(j, 0, 0.25),
        p(j + 1, 0, 0.25),
        p(j + 1, 0, hem(j + 1)),
        p(j, 0, hem(j)),
        j % 2 ? crimson : '#8b1021',
      );
      m.quad(
        p(j, 0, hem(j)),
        p(j + 1, 0, hem(j + 1)),
        p(j + 1, 0, hem(j + 1) + 0.027),
        p(j, 0, hem(j) + 0.027),
        light,
      );
      m.quad(
        p(j, 0, 0.16),
        p(j + 1, 0, 0.16),
        at(((j + 1) * w) / n, 7.57, d - 1),
        at((j * w) / n, 7.57, d - 1),
        timber,
      );
      if (j === -n) m.branch(p(j, 0, -0.04), p(j, 1, -0.04), 0.114, 0.08, timber);
      if (front && (j === -59 || j === 58)) {
        const k = j > 0 ? 59 : -59;
        m.quad(p(k, 0), at((w * k) / n, 8.42, d), p(k, 1), p(k, 1, -0.03), timber);
      }
    }
  }
  m.box(0, 11.01, 1.58, 10.7, 0.105, 0.23, timber);
  m.box(0, 11.1, 1.58, 1.64, 0.15, 0.59, metal);
  for (const i of [-1, 0, 1]) finial(m, i * 0.53, 11.25, 1.58, i ? 0.28 : 0.44);
  m.quad([-0.14, 8.46, 5.85], [0.14, 8.46, 5.85], [0.14, 11.22, 1.58], [-0.14, 11.22, 1.58], light);
  m.box(0, 7.04, 5.86, 0.26, 1.42, 0.072, metal);
  m.tri([-0.34, 7.22, 5.904], [0.34, 7.22, 5.904], [0, 6.78, 5.904], light);
}

// Outward-facing rearing beasts on the corners, two facing the street in the middle.
function guardian(m: VillageMesh, x: number, y: number, z: number, dir: number, seated = false) {
  const p = (u: number, v: number, d: number): V =>
    dir ? [x + dir * d, y + v, z + u] : [x + u, y + v, z + d];
  const limb = (a: V, b: V, r: number, t: number, c = metal) => m.branch(a, b, r, t, c);
  const bead = (a: V, r: number, c = metal) => m.crown(...a, r, c);
  const rise = seated ? -0.25 : 0;
  limb(p(0, 0.46 + rise, -0.23), p(0, 0.73 + rise, 0.15), 0.203, 0.253, bronze);
  bead(p(0, 0.76 + rise, 0.14), 0.26);
  limb(p(0, 0.71 + rise, 0.12), p(0, 1.1 + rise, 0.25), 0.2, 0.138);
  bead(p(0, 1.14 + rise, 0.25), 0.23);
  limb(p(0, 1.14 + rise, 0.26), p(0, 1.067 + rise, 0.5), 0.148, 0.079, light);
  for (const s of signs) {
    const u = s * 0.134;
    bead(p(u, 0.45 + rise, -0.21), 0.158);
    limb(p(u, 0.44 + rise, -0.21), p(u, 0.16, -0.27), 0.113, 0.061);
    limb(p(u, 0.17, -0.27), p(u, 0.032, -0.15), 0.06, 0.047, light);
    limb(p(u, 0.74 + rise, 0.16), p(u, seated ? 0.26 : 0.82, 0.37), 0.076, 0.054);
    limb(p(u, seated ? 0.26 : 0.82, 0.37), p(u, seated ? 0.05 : 0.61, 0.51), 0.052, 0.035, light);
    bead(p(u, seated ? 0.044 : 0.61, 0.52), 0.063);
    limb(p(u, 1.22 + rise, 0.19), p(u * 1.55, 1.46 + rise, 0.09), 0.073, 0.008, light);
    bead(p(u, 1.19 + rise, 0.403), 0.038, black);
    for (let j = 0; j < 5; j++) {
      const b = p(s * 0.28, 1.2 + rise - j * 0.105, -0.38 - j * 0.044);
      limb(p(u, 0.69 + rise, 0.01), b, 0.076, 0.008, j % 2 ? bronze : light);
    }
  }
  if (!seated) {
    limb(p(0, 0.53, -0.31), p(0.04, 0.86, -0.59), 0.043, 0.03);
    limb(p(0.04, 0.86, -0.59), p(0, 1, -0.42), 0.036, 0.067, light);
  }
}

function portal(m: VillageMesh, x: number, y: number, z: number, w: number, h: number, screen = false) {
  const at = facade(x, z, 0);
  m.box(x, y, z, w, h, 0.19, bronze);
  arch(m, at, 0, y, 0.109, w, h + w * 0.33, metal);
  arch(m, at, 0, y, 0.12, w * 0.86, h + w * 0.26, bronze);
  arch(m, at, 0, y, 0.135, w * 0.7, h - 0.08, black);
  m.box(x, y + h - 0.09, z + 0.167, w + 0.16, 0.106, 0.161, light);
  for (const s of signs) {
    for (let j = 0; j < 3; j++)
      m.box(x + s * w * (0.37 + 0.061 * j), y, z + 0.168, 0.061, h, 0.126, j % 2 ? bronze : metal);
    for (let j = 0; j < 4; j++) {
      const a = 0.42 * j;
      m.crown(...at(s * w * 0.35 * Math.sin(a), y + h - 0.115 + w * 0.31 * Math.cos(a), 0.181), 0.072, light);
    }
  }
  if (screen)
    for (let i = -4; i <= 4; i++) {
      m.box(x + i * w * 0.073, y, z + 0.164, 0.036, h - 0.14, 0.043, metal);
      m.box(x, y + h * (0.46 + i * 0.096), z + 0.172, w * 0.69, 0.035, 0.05, metal);
    }
  finial(m, x, y + h + w * 0.33, z, 0.116);
}

export function akashBhairav() {
  const m = villageMesh(true);
  m.box(0, 0, 0.84, 20, 0.162, 10.78, '#938475', '#b9ac96');
  m.box(0, 0.16, 0, 18.52, 5.85, 7.47, brick);
  for (const y of [2.67, 2.89, 5.61, 5.83]) m.box(0, y, 0, 18.94, 0.14, 7.87, carving);
  for (const s of signs) {
    niche(m, 0, s * 7.94, 3.53, 3.78, 1.61, true);
    for (const v of [-2, 0, 2]) niche(m, s > 0 ? 1 : 3, v, 3.52, 9.27, 1.39, true);
  }
  // Panelled shop shutters beneath the shallow brass awning.
  for (let i = -4; i <= 4; i++) {
    const x = i * 1.56;
    m.box(x, 0.17, 3.91, 1.56, 2.47, 0.39, black);
    for (let j = -2; j <= 2; j++) {
      const a = x + j * 0.28;
      m.box(a, 0.2, 4.126, 0.26, 2.29, 0.068, timber);
      for (const y of [0.32, 1.44]) m.box(a, y, 4.17, 0.19, 0.93, 0.038, '#493027');
    }
    m.box(x - 0.76, 0.16, 4.19, 0.126, 2.51, 0.21, carving);
  }
  niche(m, 0, -8.03, 0.26, 3.78, 2.01, true);
  portal(m, 8.01, 0.165, 3.79, 1.7, 2.21);
  m.quad([-7.18, 2.59, 5.61], [7.18, 2.59, 5.61], [7.18, 2.98, 4.36], [-7.18, 2.98, 4.36], '#d69950');
  m.box(0, 2.49, 5.61, 14.45, 0.108, 0.117, light);
  for (let i = -13; i <= 13; i++)
    m.branch([i * 0.539, 2.61, 5.6], [i * 0.539, 3, 4.36], 0.025, 0.026, bronze);
  m.box(0, 2.7, 4.43, 13.62, 0.566, 1.68, brick);
  m.box(0, 3.22, 4.43, 13.86, 0.1, 1.82, '#cf8860');
  for (let i = -16; i <= 16; i++) m.box(i * 0.411, 3.32, 5.14, 0.069, 0.482, 0.073, timber);
  m.box(0, 3.79, 5.14, 13.42, 0.084, 0.106, timber);
  for (let j = -2; j <= 2; j++)
    portal(m, j * 1.93, 3.32, 3.86, j === 0 ? 1.97 : 1.61, j === 0 ? 2.23 : 1.84, Math.abs(j) === 2);
  for (const s of signs) {
    for (const i of [2.37, 6.47]) {
      m.box(i * s, 2.97, 5.18, 0.54, 0.86, 0.58, '#8b5741');
      m.box(i * s, 3.78, 5.18, 0.65, 0.131, 0.69, bronze);
      guardian(m, i * s, 3.91, 5.18, i > 3 ? s : 0);
    }
    m.box(s * 1.13, 3.34, 4.49, 0.049, 2.89, 0.05, metal);
    for (const y of [5.34, 5.72])
      m.tri([s * 1.13, y, 4.49], [s * 1.13, y + 0.331, 4.49], [s * 1.85, y + 0.32, 4.49], light);
    for (let i = 0; i < 22; i++)
      m.crown(
        s * i * 0.148,
        5.48 - 0.39 * Math.sin((i * Math.PI) / 21),
        4.57,
        0.1,
        i % 3 ? '#e25014' : '#ffac0e',
      );
    m.box(s * 2.51, 0.16, 5.33, 0.83, 0.42, 0.85, '#80766b');
    m.box(s * 2.51, 0.58, 5.33, 0.99, 0.12, 0.98, '#bdaa86');
    guardian(m, s * 2.51, 0.7, 5.33, 0, true);
  }
  // Oversailing timber gallery. Screens sit between projecting carved braces.
  m.box(0, 5.88, 0.11, 19.51, 2.13, 8.37, timber);
  m.box(0, 5.9, 4.32, 13.94, 2.09, 0.77, timber);
  for (const y of [5.84, 6.07, 6.69, 6.83, 7.72]) {
    m.box(0, y, 0.101, 19.72, 0.102, 8.69, y === 6.07 ? carving : black);
    m.box(0, y, 4.6, 14.1, 0.102, 0.484, y === 6.07 ? carving : black);
  }
  for (let i = -7; i <= 7; i++) {
    const x = i * 1.29,
      z = Math.abs(i) <= 5 ? 4.727 : 4.32;
    m.box(x, 6.17, z, 1.14, 0.464, 0.037, black);
    m.box(x, 6.96, z, 1.14, 0.66, 0.045, black);
    for (let j = -5; j <= 5; j++) {
      const a = x + j * 0.087;
      for (const s of signs)
        m.quad(
          [a, 6.18, z + 0.024],
          [a + 0.027, 6.18, z + 0.024],
          [a + 0.12 * s + 0.027, 6.6, z + 0.024],
          [a + 0.12 * s, 6.6, z + 0.024],
          carving,
        );
    }
    for (let j = -1; j <= 1; j++) m.box(x + 0.31 * j, 6.91, z + 0.03, 0.051, 0.795, 0.064, timber);
    m.branch([x - 0.61, 6.11, z], [x - 0.61, 8.27, z + 0.94], 0.102, 0.138, carving);
    m.crown(x - 0.61, 6.46, z + 0.234, 0.147, bronze);
  }
  canopy(m);
  flowers(m, -5.91, 4.61, true);
  m.box(-5.91, 0.17, 4.61, 2.36, 0.64, 0.44, timber);
  m.box(-5.91, 1.84, 4.61, 2.38, 0.058, 0.06, carving);
  for (const s of signs) m.box(-5.91 + s * 1.14, 0.8, 4.61, 0.06, 1.06, 0.06, carving);
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 9 + (j % 3) * 2; i++)
      m.box(
        5.5 + j * 0.57,
        0.169 + i * 0.079,
        4.94,
        0.55,
        0.077,
        0.67,
        ['#cb2038', '#37767a', '#edb340', '#faf4c8', '#a64478'][(i + j) % 5],
      );
  turn(m, 4.16, 0.16, 5.01, 0.28, [
    [0.17, 0.12, bronze],
    [0.85, 0.055, metal],
    [0.12, 0.32, metal],
    [0.04, 0.32, bronze],
    [0.13, 0.08, metal],
    [0.41, 0.019, light],
  ]);
  return m.vertices();
}
