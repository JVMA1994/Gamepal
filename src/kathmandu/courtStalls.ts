import { villageMesh, type V, type VillageMesh } from '../lounge/mesh';
import { lamp } from './templeCourt';
import { letters } from './shops';
import type { displays } from './summit';

const wine = '#ab1628',
  sun = '#f8b93e',
  blue = '#306196',
  ivory = '#fff3d1',
  wood = '#673828',
  ink = '#271e24',
  teal = '#168b85';
const dyes = [wine, teal, blue, '#cc5f25', '#5e346e', sun, ivory];
const sides = [-1, 1];
const tau = Math.PI * 2;
function bowl(m: VillageMesh, x: number, y: number, z: number, r: number) {
  const p = (t: number): V => [x, y + t * r, z];
  m.branch(p(0), p(0.57), r * 0.54, r, '#bc712a');
  m.branch(p(0.57), p(0.66), r, r, sun);
  m.branch(p(0.66), p(0.25), r, r * 0.45, '#da9632');
  m.branch(p(0.25), p(0.22), r * 0.45, 0, '#914925');
}
function cloth(m: VillageMesh, color: string) {
  m.box(0, 0.055, 0, 2.58, 0.767, 0.92, color);
  m.box(0, 0.122, 0, 2.59, 0.118, 0.933, sun);
  for (let i = -9; i <= 9; i++) {
    const x = i * 0.132;
    m.quad([x, 0.128, 0.469], [x + 0.058, 0.18, 0.469], [x, 0.233, 0.469], [x - 0.058, 0.18, 0.469], color);
  }
  for (const s of sides) for (const t of sides) m.box(s * 1.2, 0, t * 0.37, 0.1, 0.062, 0.11, wood);
}

export function parasol() {
  const m = villageMesh(true);
  cloth(m, wine);
  m.branch([0, 0.81, 0], [0, 2.55, 0], 0.034, 0.027, ink);
  for (let i = 0; i < 16; i++) {
    const p = (j: number, r: number, y: number): V => [
      Math.sin((j * tau) / 16) * r,
      y,
      Math.cos((j * tau) / 16) * r,
    ];
    const color = i % 2 ? '#e13b3e' : ivory;
    m.tri(p(i, 1.65, 2.13), p(i + 1, 1.65, 2.13), [0, 2.59, 0], color);
    m.quad(p(i, 1.65, 2.13), p(i + 1, 1.65, 2.13), p(i + 1, 1.65, 1.95), p(i, 1.65, 1.95), color);
    m.branch([0, 2.53, 0], p(i, 1.65, 2.12), 0.012, 0.016, wood);
  }
  for (let i = -5; i <= 5; i++) {
    m.box(i * 0.228, 0.822, -0.16, 0.194, 0.09 + 0.093 * Math.cos(2 * i) ** 2, 0.21, dyes[(i + 5) % 7]);
    if (i % 2) bowl(m, i * 0.21, 0.823, 0.205, 0.119);
  }
  for (const s of sides) m.box(s * 1.02, 0, -0.746, 0.36, 0.33, 0.35, blue, '#5788b3');
  return m.vertices();
}

export function paintings(m: VillageMesh, x: number, y: number, z: number, offset = 0) {
  m.box(x, y, z, 2.58, 1.28, 0.08, '#512d22');
  for (let i = 0; i < 5; i++)
    for (let j = 0; j < 2; j++) {
      const u = x + (i - 2) * 0.48,
        v = y + 0.342 + j * 0.58,
        k = i + j * 4 + offset;
      const corner = (a: number, b: number, d: number): V => [u + a, v + b, z + d];
      const rect = (w: number, h: number, d: number, c: string) =>
        m.quad(corner(-w, -h, d), corner(w, -h, d), corner(w, h, d), corner(-w, h, d), c);
      rect(0.19, 0.249, 0.046, dyes[k % 5]);
      rect(0.157, 0.21, 0.05, sun);
      rect(0.144, 0.192, 0.054, dyes[(k + 2) % 5]);
      for (let l = 0; l < 12; l++) {
        const pt = (n: number, r: number) =>
          corner(Math.sin((n * tau) / 12) * r, Math.cos((n * tau) / 12) * r, 0.06);
        m.tri(pt(l - 0.85, 0.059), pt(l, 0.141), pt(l + 0.85, 0.059), l % 2 ? dyes[(k + 1) % 5] : ivory);
        m.tri(pt(l, 0.075), pt(l + 1, 0.075), corner(0, 0, 0.07), l % 2 ? sun : dyes[(k + 3) % 5]);
      }
      for (const s of sides)
        for (const t of sides)
          m.tri(
            corner(s * 0.06, t * 0.175, 0.06),
            corner(s * 0.125, t * 0.175, 0.06),
            corner(s * 0.125, t * 0.117, 0.06),
            sun,
          );
    }
}
export function mask(m: VillageMesh, x: number, y: number, z: number, k: number) {
  const color = dyes[k % 5];
  m.crown(x, y, z, 0.218, color);
  m.crown(x, y - 0.103, z + 0.085, 0.148, color);
  m.crown(x, y + 0.134, z + 0.033, 0.113, sun);
  m.crown(x, y + 0.036, z + 0.205, 0.05, '#e47833');
  m.box(x, y - 0.13, z + 0.206, 0.164, 0.071, 0.038, ink);
  for (let i = -2; i <= 2; i++) m.box(x + i * 0.031, y - 0.086, z + 0.229, 0.026, 0.029, 0.018, ivory);
  for (const s of sides) {
    m.crown(x + s * 0.182, y, z, 0.066, sun);
    m.branch([x + s * 0.118, y + 0.124, z], [x + s * 0.165, y + 0.257, z + 0.056], 0.055, 0.006, sun);
    m.crown(x + s * 0.084, y + 0.04, z + 0.171, 0.059, ivory);
    m.crown(x + s * 0.084, y + 0.04, z + 0.224, 0.026, ink);
    m.branch([x + s * 0.022, y + 0.077, z + 0.197], [x + s * 0.142, y + 0.121, z + 0.136], 0.017, 0.026, ink);
    m.branch(
      [x + s * 0.085, y - 0.054, z + 0.202],
      [x + s * 0.07, y - 0.146, z + 0.249],
      0.027,
      0.004,
      ivory,
    );
  }
}

export function display(kind: (typeof displays)[number]['kind']) {
  const m = villageMesh(true);
  if (kind === 'notice') {
    for (const s of sides) {
      m.box(0.68 * s, 0, 0, 0.19, 0.16, 0.22, '#9c9483');
      m.box(0.68 * s, 0.16, 0, 0.094, 1.81, 0.09, wood);
      m.quad([-0.87, 1.93, s * 0.35], [0.87, 1.93, s * 0.35], [0.87, 2.13, 0], [-0.87, 2.13, 0], '#ac5030');
    }
    m.box(0, 0.88, 0, 1.54, 1.02, 0.105, wood);
    m.box(0, 0.931, 0.059, 1.4, 0.91, 0.02, ivory);
    m.box(0, 1.62, 0.081, 1.4, 0.22, 0.016, wine);
    letters(m, 'HERITAGE SITE', 1.68, 0.098, 0.092, ivory);
    letters(m, 'SWAYAMBHU', 1.411, 0.081, 0.1, wood);
    letters(m, 'PLEASE RESPECT', 1.21, 0.081, 0.063, wood);
    letters(m, 'THE SHRINES', 1.09, 0.081, 0.063, wood);
  } else if (kind === 'rack') {
    for (let j = 0; j < 3; j++) {
      const y = 0.38 + j * 0.36,
        z = 0.3 - j * 0.3;
      m.box(0, y, z, 2.61, 0.064, 0.29, ink);
      for (let k = -6; k <= 6; k++) lamp(m, k * 0.192, y + 0.065, z);
      for (const s of sides) m.box(s * 1.245, 0, z, 0.046, y, 0.046, ink);
    }
    for (const s of sides) m.branch([s * 1.245, 0.447, 0.36], [s * 1.245, 1.189, -0.38], 0.026, 0.026, ink);
  } else if (kind === 'grain' || kind === 'bowl') {
    const grain = kind === 'grain';
    for (const s of grain ? sides : [0]) {
      const x = s * 0.86,
        r = grain ? 0.32 : 0.684,
        y = grain ? 0.18 : 0.49;
      bowl(m, x, y, 0, r);
      m.branch([x, y + r * 0.51, 0], [x, y + r * 0.53, 0], r * 0.91, 0, '#edbb61');
      for (let i = 0; i < 3; i++) {
        const u = Math.cos((i * tau) / 3) * r,
          v = Math.sin((i * tau) / 3) * r;
        m.branch([x + u * 0.82, 0, v * 0.82], [x + u * 0.64, y + 0.14, v * 0.64], 0.025, 0.019, ink);
      }
      for (let k = 1; k < 19; k++)
        m.crown(
          x + r * 0.19 * Math.sqrt(k) * Math.cos(k * 2.4),
          y + r * 0.54,
          r * 0.19 * Math.sqrt(k) * Math.sin(k * 2.4),
          0.024,
          grain ? ivory : wood,
        );
    }
    if (grain) {
      m.branch([0, 0, 0], [0, 0.41, 0], 0.218, 0.29, '#caaf89');
      m.branch([0, 0.41, 0], [0, 0.6, 0], 0.29, 0.177, ivory);
      m.branch([0, 0.6, 0], [0, 0.68, 0], 0.177, 0.237, '#caaf89');
      m.branch([0, 0.68, 0], [0, 0.61, 0], 0.237, 0, sun);
    }
  } else if (kind === 'prints') {
    for (const s of sides) {
      m.box(s * 1.15, 0, 0, 0.08, 2.16, 0.088, wood);
      m.box(s * 1.15, 0, 0, 0.14, 0.054, 0.82, wood);
      m.branch([-1.15, 0.813, -0.107], [1.15, 2.13, -0.107], 0.021, 0.02, wood);
    }
    paintings(m, 0, 0.86, 0);
  } else {
    cloth(m, kind === 'beads' ? blue : wine);
    if (kind === 'lamps') {
      for (let i = -5; i <= 5; i++) for (let j = -1; j <= 1; j++) lamp(m, i * 0.21, 0.824, j * 0.24);
    } else if (kind === 'bowls') {
      for (let i = -3; i <= 3; i++)
        for (const s of sides) bowl(m, 0.34 * i, 0.823, s * 0.196, 0.143 + 0.032 * Math.cos(i + s));
    } else {
      for (const s of sides) m.box(s * 1.21, 0.823, -0.266, 0.065, 1.37, 0.073, wood);
      m.box(0, 2.14, -0.266, 2.54, 0.067, 0.089, wood);
      if (kind === 'masks') {
        m.box(0, 0.83, -0.266, 2.41, 1.318, 0.068, '#4d2925');
        for (let i = -2; i <= 2; i++)
          for (let j = 0; j < 2; j++) mask(m, i * 0.477, 1.177 + j * 0.57, -0.114, i + 2 + j * 3);
      } else {
        for (let i = 0; i < 21; i++) {
          const x = (i - 10) * 0.109;
          for (let j = 0; j < 28; j++) {
            const a = (Math.PI * j) / 14;
            const h = 0.394 + 0.21 * Math.cos(i * 3.7) ** 2;
            m.box(
              x + 0.049 * Math.sin(a),
              2.15 - h * (1 + Math.cos(a)),
              -0.219,
              0.033,
              0.035 + h * 0.22 * Math.abs(Math.sin(a)),
              0.04,
              j % 4 ? dyes[i % 7] : sun,
            );
          }
        }
      }
    }
  }
  return m.vertices();
}
