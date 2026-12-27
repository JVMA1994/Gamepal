import { villageMesh, type V, type VillageMesh } from '../lounge/mesh';
import { arch, facade, faces, turn } from './chaityas';
import { elevation, finial, niche, signs } from './templeCarving';
import { label } from './pasal';

const auburn = '#753629',
  wood = '#44231e',
  black = '#251920',
  iron = '#885341',
  bronze = '#bb722d',
  gold = '#efb449',
  bright = '#ffdf91',
  red = '#ba422c',
  stone = '#a29787';

// Fine openwork uses strips instead of solid cylinders so the space between
// the curls stays open even on the smallest tier.
export function filigree(
  m: VillageMesh,
  at: ReturnType<typeof facade>,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  color: string,
  stroke = 0.017,
) {
  const pt = (i: number, r: number) =>
    at(x + (w + r) * Math.sin((i * Math.PI) / 6), y + (h + r) * Math.cos((i * Math.PI) / 6), z);
  for (let j = 0; j < 12; j++) m.quad(pt(j, 0), pt(j + 1, 0), pt(j + 1, stroke), pt(j, stroke), color);
}
function fringe(m: VillageMesh, at: ReturnType<typeof facade>, x: number, y: number, z: number, c: string) {
  for (const s of signs) {
    const tip = at(x, y - 0.131, z);
    m.quad(at(x + s * 0.154, y, z), at(x + s * 0.154, y - 0.042, z), at(x, y - 0.175, z), tip, c);
  }
  m.quad(
    at(x, y - 0.154, z),
    at(x + 0.041, y - 0.24, z),
    at(x, y - 0.308, z),
    at(x - 0.041, y - 0.24, z),
    bright,
  );
  m.tri(at(x - 0.058, y, z), at(x, y - 0.074, z), at(x + 0.058, y, z), gold);
}
function pendant(m: VillageMesh, x: number, y: number, z: number, h: number) {
  m.box(x, y - h, z, 0.206, h, 0.044, gold);
  m.box(x, y - h, z + 0.029, 0.137, h, 0.023, bronze);
  for (let i = 0; i < h - 0.068; i += 0.179) m.crown(x, y - h + i, z + 0.061, 0.043, bright);
  for (const s of signs) {
    m.quad(
      [x, y - h + 0.137, z],
      [x + s * 0.246, y - h + 0.156, z],
      [x + s * 0.154, y - h - 0.068, z],
      [x, y - h - 0.219, z],
      gold,
    );
    filigree(m, facade(0, 0, 0), x + s * 0.065, y - h, z + 0.069, 0.062, 0.078, bright);
  }
}
export function tier(m: VillageMesh, y: number, r: number, top: number, rise: number, base: number,
  panels = ['#e5c799', '#ead2a7', '#d8bf96'],
) {
  const n = Math.round(r * 3.42);
  for (const side of faces) {
    const { at, box } = elevation(m, side);
    const p = (u: number, t: number, dy = 0) =>
      at(u * (r + (top - r) * t), y + t * rise + 0.127 * u ** 12 * (1 - t) + dy, r + (top - r) * t);
    for (let j = -n; j < n; j++) {
      const l = j / n,
        b = (j + 1) / n;
      m.quad(p(l, 0), p(b, 0), p(b, 1), p(l, 1), panels[Math.abs(j) % panels.length]);
      m.quad(p(l, 0), p(b, 0), p(b, 0, -0.149), p(l, 0, -0.149), wood);
      m.quad(
        p(l, 0, -0.149),
        p(b, 0, -0.149),
        at(b * base, y - 0.43, base),
        at(l * base, y - 0.43, base),
        j % 2 ? '#381d1d' : wood,
      );
      fringe(m, at, ((j + 0.5) * r) / n, y - 0.139 + 0.127 * ((j + 0.5) / n) ** 12, r, '#c79861');
    }
    for (let j = -5; j < 5; j++) {
      const u = j / 5;
      m.branch(p(u, 0, 0.027), p(u, 1, 0.028), j === -5 ? 0.072 : 0.038, 0.031, '#815438');
      const a = (j + 0.5) / 5;
      m.branch(at(a * base, y - 0.98, base), at(a * r * 0.925, y - 0.18, r * 0.925), 0.061, 0.085, black);
      m.branch(at(a * base, y - 0.98, base), at(a * base, y - 0.895, base + 0.06), 0.075, 0.067, bronze);
    }
    // Curved corner horns with a pale metal return along the inside edge.
    const horn = (j: number, dy: number) => at(r + j * 0.066, y + 0.1 + 0.018 * j * j + dy, r + j * 0.066);
    for (let j = 0; j < 4; j++) {
      m.branch(horn(j, 0), horn(j + 1, 0), 0.101 - j * 0.022, 0.079 - j * 0.022, wood);
      m.branch(horn(j, 0.098 - 0.022 * j), horn(j + 1, 0.076 - 0.022 * j), 0.018, 0.015, bright);
    }
    box(0, y - 1.16, base, base * 2 + 0.18, 0.093, 0.26, red);
  }
}
export function machindranath() {
  const m = villageMesh(true);
  m.box(0, 0, 0, 7.68, 0.154, 7.68, stone, '#cabda5');
  for (const [y, r, top, h, bottom] of [
    [3.65, 4.18, 1.61, 0.87, 2.39],
    [6.54, 2.84, 0.936, 0.712, 1.52],
    [8.71, 1.782, 0.18, 0.627, 0.902],
  ]) {
    const start = y === 3.65 ? 0.151 : y === 6.54 ? 4.28 : 7.02;
    m.box(0, start, 0, 2 * bottom, y - start, 2 * bottom, y === 3.65 ? wood : '#a73625');
    for (const [dy, c] of [
      [0.093, black],
      [0.248, red],
      [0.383, wood],
    ] as const)
      m.box(0, start + dy, 0, 2 * bottom + 0.25, 0.133, 2 * bottom + 0.25, c);
    for (const side of faces) {
      const { at, box } = elevation(m, side);
      if (y === 3.65) {
        arch(m, at, 0, 0.161, bottom + 0.012, 1.94, 2.44, black);
        for (const s of signs) niche(m, side, s * 1.623, 0.687, bottom, 1.146, true);
      } else {
        const z = bottom + 0.11;
        box(0, start + 0.49, z, 0.689, 0.761, 0.11, bronze);
        arch(m, at, 0, start + 0.53, z + 0.069, 0.327, 0.532, black);
        for (const dy of [0.46, 1.056, 1.184]) box(0, start + dy, z + 0.062, 0.818, 0.071, 0.116, gold);
        for (const s of signs) {
          box(s * 0.256, start + 0.52, z + 0.066, 0.073, 0.62, 0.094, gold);
          box(s * 0.517, start + 0.43, z, 0.145, 0.983, 0.169, wood);
          if (bottom > 1) box(s * 1.033, start + 0.73, z, 0.434, 0.291, 0.077, gold);
        }
      }
    }
    tier(m, y, r, top, h, bottom);
  }
  m.box(0, 9.3, 0, 0.391, 0.085, 0.391, gold);
  finial(m, 0, 9.37, 0, 0.656);
  m.quad([-0.094, 3.689, 4.2], [0.094, 3.689, 4.2], [0.094, 4.57, 1.58], [-0.094, 4.57, 1.58], gold);
  pendant(m, 0, 3.68, 4.206, 0.521);
  return m.vertices();
}

export function templeFence() {
  const m = villageMesh(true);
  const gate = 3.742;
  for (const side of faces) {
    const { at, box } = elevation(m, side);
    for (let j = -20; j <= 20; j++) {
      const x = j * 0.184;
      const door = side === 0 && Math.abs(j) < 6;
      box(x, 0.154, gate, 0.034, door ? 2.16 : 1.688, 0.038, iron);
      if (!door) {
        m.tri(at(x - 0.043, 1.82, gate), at(x, 1.975, gate), at(x + 0.043, 1.82, gate), bronze);
      }
      if (j % 2 === 0 && Math.abs(j) < 20) {
        for (const s of signs) {
          const y = door ? 1.184 : 1.734;
          filigree(m, at, x + s * 0.077, y, gate + 0.021, 0.068, 0.062, bronze, 0.014);
          m.tri(
            at(x + s * 0.148, y, gate),
            at(x, y - 0.181, gate),
            at(x + s * 0.136, y + 0.025, gate),
            bronze,
          );
        }
      }
    }
    for (const y of [0.2, 1.001, 1.63]) {
      if (side === 0 && y > 1.6) for (const s of signs) box(s * 2.4, y, gate, 2.73, 0.058, 0.061, iron);
      else box(0, y, gate, 7.55, 0.059, 0.063, iron);
    }
  }
  for (const s of signs) {
    const x = 1.088 * s;
    m.box(0.046 * s, 0.151, gate, 0.048, 2.24, 0.074, iron);
    m.box(x, 0.15, gate, 0.204, 2.47, 0.261, wood);
    for (const y of [0.176, 0.458, 1.75, 2.235]) m.box(x, y, gate, 0.293, 0.092, 0.31, bronze);
    m.branch([x, 0.176, 3.932], [x, 2.834, 3.932], 0.034, 0.036, gold);
    finial(m, x, 2.756, 3.932, 0.172);
    m.quad(
      [x, 2.144, 3.927],
      [x + s * 0.479, 2.29, 3.927],
      [x + s * 0.87, 2.677, 3.927],
      [x, 2.575, 3.927],
      bronze,
    );
    m.crown(x + 0.282 * s, 2.422, 3.957, 0.119, gold);
    for (let j = 0; j < 9; j++) {
      const a = j / 9,
        b = (j + 1) / 9;
      const p = (k: number, h: number): V => [s * k * 1.08, 2.379 - 0.421 * k ** 2 + h, 3.842];
      m.quad(p(a, 0), p(b, 0), p(b, 0.127), p(a, 0.127), auburn);
    }
    for (let j = 0; j < 6; j++) {
      const a = s * (1.552 + j * 0.354);
      turn(
        m,
        a,
        0.169,
        3.441,
        0.067,
        [
          [0.12, 0.046, bronze],
          [0.058, 0.14, gold],
          [0.02, 0.13, bright],
          [0, 0.001, wood],
        ],
        8,
      );
    }
  }
  for (const s of signs) {
    m.box(s * 0.984, 0.151, gate, 0.067, 2.041, 0.082, iron);
    for (const y of [0.47, 1.94]) m.box(s * 0.983, y, gate + 0.077, 0.176, 0.071, 0.063, bronze);
  }
  m.box(0, 2.423, gate, 2.52, 0.236, 0.237, wood);
  m.box(0, 2.431, 3.887, 1.096, 0.209, 0.055, '#961f22');
  label(m, 'जनबहाल', 0, 2.46, 3.922, 0.198, bright);
  // A single padlock bridges both leaves at the central latch.
  m.box(0, 0.96, 3.826, 0.32, 0.095, 0.083, black);
  filigree(m, facade(0, 0, 0), 0, 0.982, 3.891, 0.053, 0.089, '#dae1db', 0.022);
  m.box(0, 0.817, 3.909, 0.169, 0.149, 0.069, '#b9c4cd', bright);
  m.box(0, 0.856, 3.949, 0.026, 0.052, 0.012, black);
  m.box(1.655, 0.015, 4.141, 0.741, 1.37, 0.611, '#b55c29');
  m.box(1.655, 0.991, 4.455, 0.585, 0.17, 0.041, black);
  m.box(1.655, 1.374, 4.141, 0.846, 0.058, 0.739, wood);
  // Two enamel notices on the approach side, perpendicular to the entrance.
  for (const s of signs) {
    const z = 2.023 + s * 0.726;
    m.box(-3.807, 1.039, z, 0.052, 0.748, 1.369, s > 0 ? '#ffefcb' : '#d7e6da');
    for (let j = 0; j < 4; j++)
      m.box(
        -3.84,
        1.111 + j * 0.126,
        z,
        0.015,
        j === 0 ? 0.12 : 0.037,
        1.103 - 0.06 * (j % 3),
        j === 0 ? '#ffbd29' : '#5d6762',
      );
    label(m, 'सूचना', z, 1.613, 3.848, 0.155, s > 0 ? red : '#286757', facade(0, 0, 3));
  }
  return m.vertices();
}

export function recessedTemple() {
  const m = villageMesh(true),
    at = facade(0, 0, 0);
  const brick = '#b75e42';
  m.box(0, 0, -3.1, 12, 10.485, 6.2, brick);
  for (const y of [2.91, 3.096, 6.23, 6.392, 10.22]) m.box(0, y, 0.056, 12.02, 0.093, 0.214, '#884128');
  for (const [x, y, n, h, z] of [
    [-3.26, 3.69, 3, 1.727, 0.113],
    [-3.26, 7.45, 1, 2.083, 0.118],
    [2.55, 4.04, 3, 1.24, 0.14],
    [2.55, 6.97, 3, 2.051, 0.869],
  ]) {
    const w = 0.823 * h * n;
    m.box(x, y - 0.318, z, w + 0.28, 0.341, 0.25, wood);
    if (z > 0.8) m.box(x, y - 0.653, 0.356, w + 0.79, 3.79, 0.931, wood);
    for (let j = 0; j < n; j++) niche(m, 0, x + (j - (n - 1) / 2) * h * 0.815, y, z, h, true);
    for (const v of [y - 0.067, y + h + 0.091]) m.box(x, v, z + 0.041, w + 0.597, 0.127, 0.493, black);
    for (let j = -6; j <= 6; j++)
      m.tri(
        [x + (j * w) / 13 - 0.13, y - 0.311, z + 0.133],
        [x + (j * w) / 13 + 0.13, y - 0.311, z + 0.133],
        [x + (j * w) / 13, y - 0.483, z + 0.154],
        auburn,
      );
  }
  arch(m, at, 2.55, 5.177, 0.235, 2.075, 1.259, wood);
  for (const s of signs) {
    const x = 2.55 + s * 2.33;
    niche(m, 0, x, 4.326, 0.122, 0.631);
    m.branch([x, 5.06, 0.083], [x, 6.487, 0.929], 0.12, 0.178, wood);
  }
  for (const [x, y, w, z] of [
    [0, 10.238, 6.27, 1.433],
    [2.55, 9.858, 3.424, 2.086],
    [2.55, 3.417, 3.019, 1.628],
  ]) {
    const lift = y > 9 ? 1.075 : 0.449;
    const p = (k: number, t: number): V => [
      x + k * (w - t * 0.667),
      y + t * lift + 0.172 * k ** 12,
      z * (1 - t) - t * 0.375,
    ];
    const count = Math.floor(w / 0.304);
    for (let j = -count; j < count; j++) {
      const a = j / count,
        b = (j + 1) / count;
      m.quad(p(a, 0), p(b, 0), p(b, 1), p(a, 1), y > 9 ? '#63463b' : '#ad9276');
      if (j % 3 === 0) m.branch(p(a, 0), p(a, 1), 0.047, 0.048, wood);
      fringe(m, at, x + ((j + 0.5) * w) / count, y - 0.152 + 0.172 * a ** 12, z, '#d29353');
    }
    m.box(x, y - 0.165, z - 0.048, w * 2, 0.166, 0.156, wood);
    if (x) pendant(m, x, y, z + 0.059, y > 9 ? 1.695 : 0.616);
  }
  for (const x of [-5.64, -0.646, 5.613]) {
    m.box(x, 3.193, 0.022, 0.129, 6.971, 0.155, '#934530');
    for (let i = 0; i < 4; i++) m.box(x, 3.38 + i * 1.946, 0.108, 0.243, 0.107, 0.139, auburn);
  }
  m.box(0, 10.41, -3.32, 12.24, 0.88, 6.26, '#664436');
  m.box(2.55, 0, 0.056, 5.23, 3.197, 0.148, wood);
  arch(m, at, 2.55, 0, 0.157, 4.48, 3.051, black);
  arch(m, at, 2.55, 0, 0.164, 3.44, 2.846, '#160f18');
  for (const s of signs) {
    const x = 2.55 + s * 2.104;
    m.box(x, 0, 0.454, 0.523, 3.03, 0.896, wood);
    for (const y of [0.107, 0.282, 1.963, 2.137, 2.591]) m.box(x, y, 0.46, 0.675, 0.102, 0.989, auburn);
    m.branch([x, 2.066, 0.827], [x, 3.271, 1.466], 0.109, 0.179, wood);
  }
  m.box(2.55, 2.632, 0.682, 5.65, 0.448, 1.097, wood);
  for (let j = -4; j <= 4; j++) {
    const x = 2.55 + j * 0.54;
    filigree(m, at, x, 2.858, 1.242, 0.114, 0.116, gold, 0.027);
    m.crown(x, 2.858, 1.243, 0.072, bronze);
  }
  finial(m, 2.55, 3.75, 0.45, 0.246);
  // Bag shop under the left bank of lattices.
  m.box(-3.21, 0, 0.039, 4.86, 2.895, 0.122, black);
  m.quad([-5.741, 2.513, 1], [-0.743, 2.513, 1], [-0.743, 2.89, 0], [-5.741, 2.89, 0], red);
  for (let i = 0; i < 8; i++)
    for (let j = 0; j < 3; j++) {
      const x = -5.291 + 0.59 * i,
        y = 0.201 + 0.663 * j + 0.103 * Math.sin(i * 4);
      filigree(m, at, x, y + 0.393, 0.293, 0.141, 0.163, '#a27651', 0.023);
      m.box(x, y, 0.284, 0.482, 0.396, 0.219, [auburn, '#b46649', '#e4c4a6', '#60485f'][(i * 3 + j) % 4]);
      m.box(x, y + 0.182, 0.412, 0.437, 0.184, 0.038, wood);
      m.box(x, y + 0.134, 0.439, 0.084, 0.082, 0.027, gold);
    }
  return m.vertices();
}
