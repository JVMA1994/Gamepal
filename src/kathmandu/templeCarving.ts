import type { V, VillageMesh } from '../lounge/mesh';
import { arch, facade, faces, relief, turn } from './chaityas';

export const wood = '#54271f',
  edge = '#8f4830',
  dark = '#301b1a',
  gilt = '#eab04e',
  stone = '#aca292',
  ivory = '#e7dfcd';
export const signs = [-1, 1];
type Face = ReturnType<typeof facade>;
export function elevation(m: VillageMesh, i: number) {
  const at = facade(0, 0, i);
  const box = (x: number, y: number, z: number, w: number, h: number, d: number, c: string, top = c) =>
    m.box(...at(x, y, z), i % 2 ? d : w, h, i % 2 ? w : d, c, top);
  return { at, box };
}
export function finial(m: VillageMesh, x: number, y: number, z: number, s: number, metal = gilt) {
  turn(
    m,
    x,
    y,
    z,
    0.48 * s,
    [
      [0.12 * s, 0.58 * s, metal],
      [0.11 * s, 0.37 * s, metal],
      [0.3 * s, 0.16 * s, metal],
      [0.21 * s, 0.32 * s, metal],
      [0.3 * s, 0.12 * s, metal],
      [0.14 * s, 0.21 * s, metal],
      [0.18 * s, 0.084 * s, metal],
      [0.49 * s, 0.002, metal],
    ],
    12,
  );
}

// The hips sweep upwards only near the corners. The undersides have their
// own rafters and a flared soffit between each pair of carved braces.
export function eaves(
  m: VillageMesh,
  y: number,
  a: number,
  b: number,
  h: number,
  baseX: number,
  baseZ: number,
  pale = false,
) {
  const shallow = Math.min(b * 0.68, 1.95),
    hem = b < 2 ? 0.115 : 0.206;
  for (const side of faces) {
    const { at } = elevation(m, side);
    const [w, d, u, v] = side % 2 ? [b, a, baseZ, baseX] : [a, b, baseX, baseZ];
    const n = Math.ceil(w * 4.7),
      lift = 0.084 * b;
    const pt = (k: number, t: number, dy = 0): V =>
      at(
        k * (w - shallow * t),
        y + h * t * (0.42 + 0.58 * t) + lift * k ** 8 * (1 - t) + dy,
        d - shallow * t,
      );
    const root = (k: number, off = 0) => at(k * u, y - Math.min(1.43, b * 0.34) + off, v);
    const tip = (k: number, off = 0) => at(k * w * 0.924, y - hem - 0.053 + lift * k ** 8 + off, d * 0.924);
    for (let j = -n; j < n; j++) {
      const l = j / n,
        r = (j + 1) / n;
      for (let row = 0; row < 4; row++) {
        const t = row / 4,
          end = t + 0.25;
        m.quad(
          pt(l, t),
          pt(r, t),
          pt(r, end),
          pt(l, end),
          ['#796050', '#6b554a', '#71594b', '#846756', '#70554b'][Math.abs(j + row * 3) % 5],
        );
      }
      m.quad(pt(l, 0), pt(r, 0), pt(r, 0, -hem), pt(l, 0, -hem), j % 2 ? '#b63425' : '#802025');
      m.quad(pt(l, 0, -hem), pt(r, 0, -hem), pt(r, 0, -hem - 0.025), pt(l, 0, -hem - 0.025), gilt);
      m.quad(pt(l, 0, -hem), pt(r, 0, -hem), tip(r), tip(l), j % 2 ? dark : edge);
      m.quad(root(l), root(r), tip(r), tip(l), pale ? '#b8a997' : j % 2 ? '#45201b' : '#351b18');
      if (j % 3 === 0) {
        const k = l + 0.5 / n;
        m.tri(pt(k - 0.032 / w, 0, -hem), pt(k + 0.032 / w, 0, -hem), pt(k, 0, -hem - 0.17), gilt);
        m.tri(
          pt(k - 0.059 / w, 0, -hem - 0.14),
          pt(k + 0.059 / w, 0, -hem - 0.14),
          pt(k, 0, -hem - 0.2),
          '#ffce6a',
        );
      }
    }
    const ribs = Math.max(3, Math.round(u * 2.6));
    for (let i = 0; i <= ribs; i++) {
      const k = ((i / ribs) * 2 - 1) * 0.986,
        r = 0.076 / u;
      for (const s of signs)
        m.quad(root(k + s * r), tip(k + s * r), tip(k + s * r, -0.135), root(k + s * r, -0.135), dark);
      m.quad(root(k - r, -0.135), root(k + r, -0.135), tip(k + r, -0.135), tip(k - r, -0.135), wood);
      m.quad(
        root(k - r * 0.34, -0.14),
        root(k + r * 0.34, -0.14),
        tip(k + r * 0.34, -0.14),
        tip(k - r * 0.34, -0.14),
        edge,
      );
    }
    for (let i = 0; i < 4; i++) m.branch(pt(1, i / 4, 0.038), pt(1, (i + 1) / 4, 0.038), 0.083, 0.078, dark);
    m.branch(pt(1, 0), pt(1 + 0.14 / w, 0, 0.125), 0.095, 0.054, dark);
    m.branch(pt(1 + 0.14 / w, 0, 0.125), pt(1 + 0.18 / w, 0, 0.29), 0.054, 0.006, dark);
  }
  m.box(0, y + h - 0.09, 0, 2 * (a - shallow) + 0.02, 0.1, 2 * (b - shallow) + 0.02, '#584239');
}

function garland(m: VillageMesh, at: Face, w: number, y: number, z: number) {
  for (let i = -10; i <= 10; i++) {
    const k = i / 10;
    m.crown(...at(k * w, y - (1 - k * k) * 0.32, z), 0.072, i % 3 ? '#ffa912' : '#ec6013');
  }
  for (const s of signs)
    for (let i = 1; i <= 10; i++)
      m.crown(...at(s * w, y - i * 0.099, z), 0.067, i % 3 ? '#ffb81b' : '#ea560f');
}

export function doorway(
  m: VillageMesh,
  i: number,
  y: number,
  z: number,
  flowers: boolean,
  w = 1.58,
  h = 2.38,
) {
  const { at, box } = elevation(m, i);
  box(0, y, z, w + 0.34, h + 0.19, 0.25, dark);
  box(0, y + 0.06, z + 0.134, w, h - 0.07, 0.045, wood);
  for (const s of signs) {
    const x = s * w * 0.25;
    box(x, y + 0.075, z + 0.162, w * 0.47, h - 0.13, 0.035, '#713724');
    for (let j = 0; j < 3; j++) {
      const bottom = y + 0.14 + (j * (h - 0.22)) / 3;
      box(x, bottom, z + 0.189, w * 0.398, (h - 0.26) / 3 - 0.045, 0.04, '#46211c');
      const local: Face = (u, v, d) => at(x + u, v, d);
      relief(m, local, bottom + 0.023, z + 0.211, (h - 0.41) / 3, wood, edge);
    }
    m.crown(...at(0.085 * s, y + h * 0.48, z + 0.244), 0.058, gilt);
    for (let k = 0; k < 3; k++)
      box(
        s * (w * 0.5 + 0.044 + k * 0.071),
        y,
        z + 0.14,
        0.067,
        h + 0.15,
        0.12 - k * 0.027,
        k % 2 ? dark : edge,
      );
  }
  for (let j = 0; j < 3; j++)
    box(0, y + h + 0.073 * j, z + 0.1, w + 0.46 + j * 0.16, 0.075, 0.35 + j * 0.123, j === 1 ? dark : edge);
  if (flowers) {
    arch(m, at, 0, y + h + 0.18, z + 0.07, w + 0.18, 0.96, wood);
    arch(m, at, 0, y + h + 0.19, z + 0.084, w - 0.04, 0.83, edge);
    relief(m, at, y + h + 0.2, z + 0.1, 0.73, wood, '#a3673d');
    garland(m, at, w * 0.55, y + h + 0.19, z + 0.47);
  }
}

export function niche(
  m: VillageMesh,
  i: number,
  x: number,
  y: number,
  z: number,
  h: number,
  lattice = false,
) {
  const { at, box } = elevation(m, i);
  const offset: Face = (u, v, d) => at(x + u, v, d);
  box(x, y, z, 0.81 * h, h, 0.14, wood);
  for (const s of signs) box(x + s * 0.363 * h, y, z + 0.083, h * 0.037, h, 0.063, edge);
  for (const k of [0, 1]) box(x, y + k * h, z + 0.052, 0.94 * h, h * 0.053, 0.24, k ? dark : edge);
  if (!lattice) relief(m, offset, y + 0.03 * h, z + 0.08, 0.93 * h, dark, '#915036');
  else {
    arch(m, offset, 0, y + 0.06 * h, z + 0.09, h * 0.65, h * 0.9, '#211619');
    for (const s of signs)
      for (let j = -4; j <= 10; j++) {
        const a = Math.max(-0.295, -j * 0.07 + 0.07),
          b = Math.min(0.295, 0.68 - j * 0.07);
        if (b > a)
          m.quad(
            offset(s * a * h, y + h * (a + j * 0.07), z + 0.1),
            offset(s * b * h, y + h * (b + j * 0.07), z + 0.1),
            offset(s * b * h, y + h * (b + j * 0.07 + 0.017), z + 0.1),
            offset(s * a * h, y + h * (a + j * 0.07 + 0.017), z + 0.1),
            edge,
          );
      }
  }
}

export function column(m: VillageMesh, x: number, y: number, z: number) {
  m.box(x, y, z, 0.269, 3.09, 0.269, '#89402b');
  for (const [v, w, h] of [
    [0, 0.45, 0.35],
    [0.35, 0.402, 0.094],
    [0.47, 0.343, 0.091],
    [1.43, 0.32, 0.105],
    [2.32, 0.35, 0.3],
    [2.63, 0.41, 0.13],
    [2.76, 0.49, 0.13],
    [2.89, 0.68, 0.19],
  ]) {
    m.box(x, y + v, z, w, h, w, wood, edge);
    m.box(x, y + v + h * 0.81, z, w + 0.025, 0.036, w + 0.025, '#ad5d38');
  }
  for (const i of faces) {
    const at = facade(x, z, i);
    for (const [v, d] of [
      [0.165, 0.227],
      [2.47, 0.177],
    ]) {
      for (const k of [-1, 0, 1]) {
        const u = k * 0.105;
        m.quad(
          at(u - 0.05, y + v, d),
          at(u, y + v - 0.108, d),
          at(u + 0.05, y + v, d),
          at(u, y + v + 0.108, d),
          '#ad5935',
        );
        m.tri(
          at(u - 0.035, y + v, d + 0.003),
          at(u, y + v - 0.07, d + 0.003),
          at(u + 0.035, y + v, d + 0.003),
          dark,
        );
      }
    }
  }
}
