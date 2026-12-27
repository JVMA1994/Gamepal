import { villageMesh, type V, type VillageMesh } from '../lounge/mesh';
import { arch, facade, turn } from './chaityas';
import { filigree } from './janbahalTemples';
import { wire } from './newRoad';
import { niche, signs } from './templeCarving';
import { letters } from './shops';
import { label } from './pasal';

const dark = '#2c1b21',
  walnut = '#523028',
  teak = '#844936',
  cream = '#fff1d4',
  gold = '#ffc454',
  brick = '#b36349',
  iron = '#342a2c';
const fabric = [
  '#b61337',
  '#75bcca',
  '#f8dcca',
  '#df537b',
  '#ec9224',
  '#732253',
  '#2a6094',
  '#0ba898',
  '#ffe7e9',
  '#cf254d',
  '#9eac35',
  '#73384c',
];
const front = facade(0, 0, 0);

function canopy(m: VillageMesh, x: number, y: number, w: number, z: number, c: string) {
  for (let i = 0; i < 12; i++) {
    const a = x - w / 2 + (w * i) / 12,
      b = a + w / 12;
    m.quad([a, y, z], [b, y, z], [b, y + 0.358, 0], [a, y + 0.358, 0], c);
    m.quad([a, y, z], [b, y, z], [b, y - 0.092, z], [a, y - 0.092, z], c);
    m.tri([a, y - 0.087, z], [b, y - 0.087, z], [(a + b) / 2, y - 0.153, z], c);
    if (i % 4 === 1) {
      m.branch([a, y + 0.132, 0.08], [a, y, z], 0.018, 0.014, iron);
      m.box(a, y - 0.247, z - 0.256, 0.024, 0.344, 0.024, iron);
      m.crown(a, y - 0.249, z - 0.256, 0.079, '#fff8bc');
    }
  }
}
// Upper display rails mix dresses, brocade, and short-sleeved shirts above the shaded counters.
export function garments(kind: 'sari' | 'shirt' | 'brocade', seed = 0, narrow = false) {
  const m = villageMesh(true),
    n = narrow ? 7 : kind === 'shirt' ? 8 : 9;
  m.box(0, 4.969, 0.863, narrow ? 4.72 : 5.92, 0.05, 0.049, iron);
  for (let i = 0; i < n; i++) {
    const x = ((i - (n - 1) / 2) * (narrow ? 4.67 : 5.85)) / n,
      c = fabric[(i + seed) % fabric.length],
      y = 3.116 + 0.127 * Math.cos(i * 2),
      z = 0.892;
    m.box(x, 4.664, z, 0.023, 0.322, 0.023, iron);
    if (kind === 'sari') {
      m.branch([x, y, z], [x, 3.961, z], 0.283, 0.159, c);
      m.branch([x, 3.951, z], [x, 4.439, z], 0.166, 0.254, c);
      m.branch([x, 4.437, z], [x, 4.524, z], 0.25, 0.068, c);
      m.branch([x, 4.491, z], [x, 4.76, z], 0.062, 0.091, cream);
      m.crown(x, 4.721, z, 0.139, cream);
      for (const h of [0.049, 0.133])
        m.branch([x, y + h, z], [x, y + h + 0.027, z], 0.282 - h * 0.12, 0.282 - h * 0.12, gold);
      m.quad(
        [x - 0.201, 4.466, z + 0.221],
        [x - 0.088, 4.482, z + 0.228],
        [x + 0.158, 3.911, z + 0.173],
        [x + 0.048, 3.892, z + 0.174],
        fabric[(i + seed + 5) % 12],
      );
      m.branch([x - 0.194, 4.471, z + 0.236], [x + 0.048, 3.909, z + 0.18], 0.016, 0.013, gold);
    } else if (kind === 'shirt') {
      const u = i % 2 ? 0.22 : 0;
      for (let j = 0; j < 2; j++) {
        const h = 3.051 + u + j * 0.791,
          d = z + 0.054 * j,
          col = fabric[(i + j * 4 + seed) % 12];
        m.box(x, h, d, 0.508, 0.718, 0.068, col);
        for (const s of signs)
          m.quad(
            [x + s * 0.19, h + 0.718, d],
            [x + s * 0.383, h + 0.631, d],
            [x + s * 0.347, h + 0.432, d],
            [x + s * 0.213, h + 0.48, d],
            col,
          );
        m.tri(
          [x - 0.084, h + 0.725, d + 0.042],
          [x + 0.084, h + 0.725, d + 0.042],
          [x, h + 0.606, d + 0.046],
          dark,
        );
        if (i % 2) filigree(m, front, x, h + 0.421, d + 0.045, 0.104, 0.104, gold, 0.03);
        else for (const t of [0.12, 0.181]) m.box(x, h + t, d + 0.041, 0.506, 0.026, 0.015, cream);
      }
    } else {
      m.box(x, y, z, 0.616, 4.97 - y, 0.076, i % 3 ? '#a32036' : c);
      for (let j = 0; j < 4; j++)
        for (const s of signs) {
          const a = x + 0.142 * s,
            b = y + 0.34 + j * 0.389;
          m.quad(
            [a - 0.119, b, 0.943],
            [a, b - 0.181, 0.943],
            [a + 0.119, b, 0.943],
            [a, b + 0.18, 0.943],
            (i + j) % 2 ? gold : '#ed9579',
          );
          m.quad(
            [a - 0.091, b, 0.953],
            [a, b - 0.132, 0.953],
            [a + 0.091, b, 0.953],
            [a, b + 0.132, 0.953],
            fabric[(i + j + 3) % 12],
          );
        }
      for (let j = -4; j <= 4; j++) m.box(x + j * 0.064, y - 0.108, z, 0.027, 0.121, 0.032, gold);
      for (const h of [0.026, 0.09]) m.box(x, y + h, z + 0.042, 0.621, 0.027, 0.026, gold);
    }
  }
  return m.vertices();
}

export function shopShell(style: number) {
  const m = villageMesh(true),
    old = style === 1 || style === 3,
    floors = [4, 2, 3, 3, 4, 3][style];
  const wall = [brick, '#b19073', '#f5deb7', '#b85142', '#db876f', '#ece5d8'][style],
    h = 3.12 + floors * 2.67;
  m.box(0, 0, -3.05, 6, 3.11, 4.61, dark);
  m.box(0, 2.738, -2.672, 6, h - 2.738, 5.344, wall);
  for (let j = 0; j < floors; j++) {
    const y = 3.212 + j * 2.67;
    if (old && j === 1) {
      for (let k = -1; k <= 1; k++) niche(m, 0, k * 1.328, y, 0.263, 1.61, true);
      m.box(0, y - 0.243, 0.231, 4.51, 0.24, 0.553, walnut);
    } else
      for (const x of [-1.846, 0, 1.846]) {
        const frame = old ? walnut : style === 4 ? cream : '#66443d';
        m.box(x, y, 0.048, 1.383, 1.886, 0.164, frame);
        m.box(x, y + 0.086, 0.133, 1.216, 1.73, 0.054, old ? '#412723' : '#34434b');
        for (const s of signs) m.box(x + s * 0.234, y, 0.169, 0.063, 1.844, 0.034, frame);
        for (const b of [0.37, 1.336]) m.box(x, y + b, 0.171, 1.346, 0.061, 0.038, frame);
        m.box(x, y - 0.039, 0.137, 1.564, 0.096, 0.302, old ? teak : cream);
      }
    m.box(0, y + 2.19, 0.074, 6, 0.14, 0.45, old ? walnut : wall);
    if (old || style === 5) {
      for (let k = -4; k <= 4; k++)
        m.branch([k * 0.684, y + 1.914, 0.06], [k * 0.684, y + 2.24, 0.754], 0.053, 0.048, walnut);
      m.box(0, y + 2.291, 0.388, 6, 0.112, 1.022, walnut);
    }
  }
  m.box(0, h, -2.53, 6.06, 0.215, 6.31, old ? teak : cream);
  if (!old) {
    m.box(0.68, h + 0.2, -2.41, 3.7, 2.24, 3.31, wall);
    m.box(0.68, h + 2.43, -2.41, 4.11, 0.173, 3.8, cream);
    m.branch([-1.92, h + 0.2, -1.1], [-1.92, h + 1.56, -1.1], 0.631, 0.631, iron);
    m.branch([-1.92, h + 1.56, -1.1], [-1.92, h + 1.726, -1.1], 0.631, 0.01, iron);
  }
  canopy(m, 0, 2.675, 5.96, 1.196, [cream, '#b88555', cream, '#905355', '#435790', '#d7c6aa'][style]);
  return m.vertices();
}

// Two adjoining houses share a roof line, but only the ochre one has the
// open scroll railing. The other gallery is enclosed down to its joists.
export function timberGalleries() {
  const m = villageMesh(true);
  for (const s of signs) {
    const x = s * 3,
      trim = s > 0 ? walnut : '#406054';
    m.box(x, 0, -3, 6, 3, 4.512, dark);
    m.box(x, 2.733, -2.669, 6, 7.126, 5.338, s > 0 ? '#e7c190' : '#c09567');
    for (const u of [x - 1.713, x + 1.713]) {
      m.box(u, 3.167, 0.081, 1.515, 2.1, 0.149, trim);
      for (const t of signs)
        for (const y of [3.29, 4.24])
          m.box(u + 0.356 * t, y, 0.18, 0.594, 0.855, 0.087, s > 0 ? '#704332' : '#846047');
    }
    for (const t of signs)
      for (let j = -2; j <= 2; j++) {
        filigree(m, front, x + j * 0.288, 4.34 + t * 0.157, 0.015, 0.139, 0.137, '#946439', 0.032);
        filigree(m, front, x + j * 0.288, 4.34 + t * 0.157, 0.022, 0.066, 0.068, '#ffdfa4', 0.021);
      }
    const d = s > 0 ? 0.736 : 0.201;
    m.box(x, 5.551, d * 0.5, 5.976, 3.09, d, walnut);
    for (let j = -4; j <= 4; j++) {
      const a = x + j * 0.65;
      m.box(a, 5.734, d + 0.027, 0.605, 2.773, 0.124, j % 2 ? '#673c2d' : '#71412f');
      for (const y of [5.848, 7.118]) m.box(a, y, d + 0.101, 0.467, 1.154, 0.052, walnut);
      m.box(a, 8.846, 0.032, 0.571, 0.751, 0.133, dark);
      m.branch([a, 8.482, 0.25], [a, 9.604, 1.247], 0.062, 0.078, walnut);
      if (j % 2 === 0) m.branch([a, 4.886, 0.193], [a, 5.578, 1.049], 0.067, 0.086, walnut);
      if (s < 0) {
        m.box(a - 0.322, 5.615, 1.142, 0.036, 0.979, 0.041, iron);
        for (const sign of signs)
          for (const dy of [-1, 1]) {
            filigree(m, front, a + sign * 0.116, 6.127 + dy * 0.193, 1.143, 0.116, 0.161, iron, 0.022);
            filigree(m, front, a + sign * 0.133, 6.127 + dy * 0.21, 1.144, 0.05, 0.064, iron, 0.017);
          }
      }
    }
    if (s < 0) for (const y of [5.662, 6.13, 6.514, 6.622]) m.box(x, y, 1.132, 6, 0.043, 0.053, iron);
    for (const y of [5.462, 8.562, 9.599]) {
      m.box(x, y, 0.537, 6, 0.173, 1.42, walnut);
      for (let j = -9; j <= 9; j++) m.box(x + j * 0.31, y - 0.125, 0.581, 0.105, 0.134, 1.45, teak);
    }
    canopy(m, x, 2.724, 6, 1.353, '#dac995');
    for (let j = 0; j < 5; j++)
      wire(
        m,
        (t) => [
          x + 6 * t - 3,
          3.447 + 0.039 * j - (0.232 + j * 0.027) * Math.sin(t * Math.PI),
          0.591 + j * 0.063,
        ],
        0.023,
      );
    wire(
      m,
      (t) => [x + 0.518 * Math.cos(t * 9), 3.556 + 0.421 * Math.sin(t * 9), 0.763 + t * 0.156],
      0.027,
      24,
    );
  }
  return m.vertices();
}
export function cornerHouse() {
  const m = villageMesh(true);
  m.box(0, 0, -3.4, 9.6, 4.965, 5.31, dark);
  m.box(0, 4.89, -2.832, 9.6, 6.789, 5.664, '#b75543');
  for (const x of [-3.186, 0, 3.186])
    for (const y of [5.434, 8.992]) {
      m.box(x, y, 0.062, 1.726, 2.117, 0.199, walnut);
      m.box(x, y + 0.223, 0.198, 1.377, 1.746, 0.071, dark);
      for (const s of signs) {
        const a = x + s * 0.659,
          b = x + s * 0.022;
        m.quad(
          [a, y + 1.953, 0.271],
          [b, y + 1.953, 0.271],
          [b + s * 0.272, y + 0.396, 0.268],
          [a, y + 0.213, 0.268],
          cream,
        );
        m.branch([x, y + 2.359, 0.211], [x + s * 1.204, y + 2.111, 0.211], 0.044, 0.044, cream);
      }
      m.box(x, y + 2.156, 0.221, 0.19, 0.281, 0.156, cream);
      for (let j = -3; j <= 3; j++)
        filigree(m, front, x + j * 0.226, y + 0.291, 0.357, 0.094, 0.24, iron, 0.024);
      for (const b of [0, 0.559]) m.box(x, y + b, 0.318, 1.822, 0.057, 0.126, iron);
    }
  for (const y of [4.998, 8.351, 11.696]) {
    m.box(0, y, 0.258, 9.635, 0.149, 1.531, walnut);
    for (let j = -10; j <= 10; j++) m.box(j * 0.461, y - 0.13, 0.501, 0.114, 0.128, 1.265, teak);
    if (y > 6)
      for (let j = -3; j <= 3; j++)
        m.branch([1.526 * j, y - 0.87, 0.124], [1.526 * j, y, 0.963], 0.06, 0.089, walnut);
  }
  for (const s of signs) m.box(s * 4.594, 5.08, 0.125, 0.306, 3.248, 0.227, '#e4bd91');
  for (let i = -5; i <= 5; i++) {
    const x = i * 0.84,
      c = fabric[(i + 8) % 12];
    m.box(x, 0.036, 0.052, 0.797, 0.488, 0.942, walnut);
    m.box(x, 0.495, 0.054, 0.845, 0.052, 1.023, teak);
    m.box(x, 2.854, 0.113, 0.84, 0.091, 1.916, walnut);
    m.box(x, 2.914, 0.024, 0.821, 1.961, 0.095, teak);
    if (!(i % 2)) m.box(x - 0.406, 0, 0.031, 0.103, 2.891, 0.391, walnut);
    for (let j = 0; j < 5; j++)
      m.box(x, 1.412 + j * 0.114, 0.077, 0.727, 0.086, 0.591, fabric[(i + 5 + j) % 12]);
    for (let j = 0; j < 3; j++) {
      const y = j === 2 ? 2.133 : 0.549 + j * 0.431;
      m.branch([x, y, 0.309], [x, y + 0.361, 0.309], 0.219, 0.311, j === 1 ? cream : c);
      m.branch([x, y + 0.36, 0.309], [x, y + 0.397, 0.309], 0.33, 0.328, cream);
      m.branch([x, y + 0.394, 0.309], [x, y + 0.396, 0.309], 0.318, 0.001, dark);
      if (j === 2) filigree(m, front, x, y + 0.41, 0.306, 0.184, 0.233, iron);
    }
  }
  return m.vertices();
}

export function locationBoard() {
  const m = villageMesh(true);
  m.box(0, 0, 0, 0.077, 4.61, 0.089, '#777876');
  m.box(0, 1.234, 0.075, 1.042, 0.881, 0.086, cream);
  m.box(0, 1.273, 0.139, 0.978, 0.803, 0.044, '#137154');
  label(m, 'जनबहाल', 0, 1.689, 0.167, 0.229, cream);
  letters(m, 'JANBAHAL', 1.428, 0.175, 0.107, cream);
  m.box(0, 3.422, 0.037, 0.368, 0.488, 0.242, iron);
  m.box(0, 3.459, 0.169, 0.315, 0.366, 0.025, '#fdf7c8');
  return m.vertices();
}

export function shrine() {
  const m = villageMesh(true);
  for (const w of [1.84, 1.614]) m.box(0, w > 1.7 ? 0 : 0.18, 0, w, w > 1.7 ? 0.19 : 1.343, w, '#af422d');
  arch(m, front, 0, 0.136, 0.809, 0.711, 1.133, dark);
  m.box(0, 1.503, 0, 1.877, 0.152, 1.877, '#7b3028');
  turn(m, 0, 1.646, 0, 0.817, [
    [0.184, 0.64, brick],
    [0.051, 0.658, teak],
    [0.211, 0.738, brick],
    [0.28, 0.623, brick],
    [0.344, 0.199, brick],
    [0.064, 0.071, gold],
  ]);
  m.crown(0, 2.836, 0, 0.157, gold);
  return m.vertices();
}
