import { villageMesh, type V, type VillageMesh } from '../lounge/mesh';
import { arch, facade, faces, turn } from './chaityas';
import { elevation, finial, signs } from './templeCarving';
import { filigree } from './janbahalTemples';
import { label } from './pasal';
import { letters, mannequin } from './shops';
import { pan } from './yogbirShops';
import { wire } from './newRoad';
const navy = '#243857',
  cream = '#fff2ce',
  teak = '#683625',
  wood = '#3c2221',
  dark = '#221c26',
  gold = '#edaf38',
  red = '#af4128';
const dyes = ['#c23b4a', '#329e98', '#ffe2ad', '#39446a', '#d87586', '#869cb9', '#f7ba2d', '#935644'];
const front = facade(0, 0, 0);

export function policePost() {
  const m = villageMesh(true);
  m.box(0, 0, 0, 2.21, 0.96, 1.78, navy);
  m.box(0, 0.96, 0, 2.03, 0.79, 1.59, '#48353a');
  m.box(-0.49, 1, 0.808, 0.89, 0.74, 0.02, '#a54943');
  m.box(0.53, 1, 0.807, 0.96, 0.74, 0.02, '#cd9964');
  m.box(0, 1.74, 0, 2.24, 0.43, 1.81, navy);
  m.box(0, 2.17, 0, 2.51, 0.083, 2.11, '#76716b');
  for (let i = -15; i <= 15; i++) m.box(i * 0.081, 2.22, 0, 0.046, 0.067, 2.16, '#b1a996');
  for (const side of faces) {
    const { box } = elevation(m, side),
      w = side % 2 ? 1.8 : 2.2,
      d = side % 2 ? 1.114 : 0.9;
    for (const s of signs) box(s * (w / 2 - 0.037), 0, d, 0.068, 2.217, 0.071, '#594745');
    for (const h of [0.07, 0.91, 1.703, 2.118]) box(0, h, d, w, 0.047, 0.064, '#918070');
    for (let j = -11; j <= 11; j++) box((j * w) / 24, 0.96, d, 0.012, 0.752, 0.014, '#332a2a');
    for (let j = 1; j < 9; j++) box(0, 0.91 + j * 0.083, d, w, 0.012, 0.011, '#765e4d');
  }
  label(m, 'असन सेवा समिति', 0, 1.8, 0.911, 0.292, cream);
  label(m, 'सत्य सेवा सुरक्षणम्', 0, 0.233, 0.897, 0.26, cream);
  letters(m, 'ASON', 0.607, 0.903, 0.159, cream);
  for (const s of signs) {
    m.box(s * 0.862, 0, 1.189, 0.055, 0.43, 0.38, wood);
    m.box(s * 0.861, 0, 1.193, 0.22, 0.05, 0.51, wood);
  }
  for (let i = 0; i < 4; i++) m.box(0, 0.41, 1.012 + i * 0.116, 2.012, 0.064, 0.103, '#854936');
  return m.vertices();
}
export function postSide() {
  const m = villageMesh(true);
  letters(m, 'POLICE POST', 1.811, 1.128, 0.146, cream);
  letters(m, 'POLICE MY FRIEND', 0.588, 1.126, 0.102, cream);
  letters(m, 'KATHMANDU', 0.265, 1.126, 0.089, cream);
  return m.vertices();
}
function lattice(m: VillageMesh, side: number, x: number, y: number, z: number, n: number) {
  const { at } = elevation(m, side);
  for (let i = 0; i < n; i++)
    for (const s of signs) {
      const u = x + (i - (n - 1) * 0.5) * 0.232;
      m.quad(
        at(u - s * 0.116, y, z),
        at(u - s * 0.084, y, z),
        at(u + s * 0.116, y + 0.292, z),
        at(u + s * 0.084, y + 0.292, z),
        '#b27649',
      );
    }
}
// The bay at the corner wraps around onto the luggage shops.
export function forkHouses() {
  const m = villageMesh(true);
  for (const s of signs) {
    const modern = s < 0,
      w = modern ? 3.6 : 5,
      x = modern ? -2.5 : 1.8,
      floors = modern ? 4 : 5,
      h = 3 + floors * 2.61;
    const brick = modern ? '#cb8968' : '#bb6044',
      trim = modern ? '#93b3ad' : '#894a32';
    m.box(x, 0, -3.326, w, 3, 5.35, dark);
    m.box(x, 2.794, -3, w, h - 2.79, 6, brick);
    for (const side of modern ? [0] : [0, 1]) {
      const { box } = elevation(m, side),
        d = side ? 4.3 : 0,
        u = side ? 3 : x,
        len = side ? 6 : w;
      for (let j = 0; j < floors; j++) {
        const y = 3 + j * 2.61;
        box(u, y - 0.18, d + 0.088, len, 0.18, modern ? 1.046 : 0.71, modern ? '#c4ad94' : '#d69870');
        const count = modern ? 2 : 3;
        for (let k = 0; k < count; k++) {
          const a = u + len * ((k + 0.5) / count - 0.5);
          box(a, y + 0.18, d + 0.074, 1.446, 1.988, 0.14, trim);
          box(a, y + 0.25, d + 0.152, 1.286, 1.826, 0.061, modern ? '#596d74' : '#40383a');
          for (const t of signs) box(a + t * 0.217, y + 0.2, d + 0.197, 0.064, 1.919, 0.057, trim);
          for (const b of [0.584, 1.52]) box(a, y + b, d + 0.209, 1.366, 0.055, 0.04, trim);
          if (!modern) lattice(m, side, a, y + 0.265, d + 0.219, 5);
          if (modern && k === j % 2) box(a + 0.57, y + 0.23, d + 0.423, 0.063, 1.81, 0.58, trim);
          box(a, y + 2.18, d + 0.094, 1.53, 0.095, 0.51, modern ? '#d4b99a' : teak);
        }
        if (!modern && !side) {
          turn(
            m,
            3.91,
            y - 0.13,
            -0.264,
            0.748,
            [
              [0.17, 0.748, '#d69870'],
              [0.48, 0.677, brick],
              [0.071, 0.713, teak],
            ],
            16,
          );
          for (let i = 0; i < 12; i++) {
            const a = i * 0.228;
            m.box(
              3.91 + 0.665 * Math.sin(a),
              y + 0.572,
              -0.264 + 0.665 * Math.cos(a),
              0.061,
              0.31,
              0.061,
              teak,
            );
          }
          turn(m, 3.91, y + 0.85, -0.264, 0.721, [[0.08, 0.721, teak]], 16);
        }
      }
      box(u, h, d, len, 0.19, 0.91, '#dcc3a4');
      for (let k = 0; k < 21; k++) box(u + ((k - 10) * len) / 21, h + 0.17, d, 0.078, 0.51, 0.1, cream);
      box(u, h + 0.67, d, len, 0.102, 0.23, '#bda58d');
    }
    m.box(x, h, -3.59, w * 0.8, 1.44, 2.5, brick);
    turn(m, x, h + 1.44, -4, 0.59, [
      [1.14, 0.59, '#333335'],
      [0.12, 0.01, '#57514c'],
    ]);
    if (modern) for (let i = 0; i < 5; i++) m.crown(x - 1.24 + i * 0.621, h + 0.63, -0.484, 0.446, '#66863f');
  }
  m.box(-3.561, 0, -0.19, 1.21, 2.57, 0.52, '#f9e7ce');
  m.box(-3.56, 2.39, 0.143, 1.32, 0.39, 0.28, red);
  letters(m, 'ATM', 2.479, 0.29, 0.237, cream, -3.56);
  m.box(-3.56, 0.627, 0.084, 0.823, 1.427, 0.09, '#52474c');
  m.box(-3.56, 1.29, 0.147, 0.661, 0.482, 0.055, '#8ac5cc');
  m.box(-3.56, 1.083, 0.187, 0.612, 0.086, 0.206, '#bab7aa');
  for (let j = 0; j < 9; j++) {
    const x = -2.54 + j * 0.74,
      c = dyes[j % 8];
    m.box(x, 0.07, -0.127, 0.697, 0.706, 0.788, '#9b6848');
    for (let k = 0; k < 7; k++) m.box(x, 0.78 + k * 0.097, -0.02, 0.636, 0.091, 0.566, dyes[(j + k) % 8]);
    m.box(x, 1.69, 0.104, 0.57, 0.992, 0.091, c);
    m.box(x, 1.751, 0.17, 0.56, 0.057, 0.029, gold);
  }
  return m.vertices();
}
export function woodGallery() {
  const m = villageMesh(true);
  m.box(0, 2.76, -2.69, 6, 5.72, 5.38, '#c69767');
  for (const y of [2.795, 5.44]) {
    m.box(0, y, 0.05, 6, 0.126, 0.49, teak);
    m.box(0, y + 0.139, 0.074, 6, 0.066, 0.324, '#976339');
    for (let i = -1; i <= 1; i++) {
      const x = i * 2;
      m.box(x, y + 0.251, 0.083, 1.36, 2.1, 0.167, wood);
      m.box(x, y + 0.69, 0.17, 1.22, 1.512, 0.061, '#30252a');
      for (const s of signs) m.box(x + 0.246 * s, y + 0.26, 0.218, 0.056, 2.076, 0.078, teak);
      for (const h of [0.665, 1.732, 2.272]) m.box(x, y + h, 0.202, 1.452, 0.101, 0.146, teak);
      lattice(m, 0, x, y + 0.322, 0.251, 5);
      lattice(m, 0, x, y + 1.876, 0.251, 5);
    }
    for (let i = 0; i < 30; i++) m.box(-2.9 + i * 0.2, y - 0.11, 0.076, 0.122, 0.141, 0.306, teak);
  }
  for (let i = 0; i < 6; i++) {
    const u = i - 2.5;
    m.branch([u, 6.996, 0.17], [u, 8.163, 1.12], 0.078, 0.065, teak);
    m.box(u, 7.68, 0.333, 0.135, 0.177, 0.531, teak);
  }
  for (let i = 0; i < 24; i++)
    m.branch([-2.91 + i * 0.25, 8.557, -0.22], [-2.91 + i * 0.25, 8.161, 1.265], 0.054, 0.061, '#75412b');
  m.box(0, 8.121, 1.26, 6, 0.208, 0.152, wood);
  m.quad([-3, 8.328, 1.386], [3, 8.328, 1.386], [3, 8.694, -0.41], [-3, 8.694, -0.41], '#573329');
  return m.vertices();
}
export function copperRail() {
  const m = villageMesh(true);
  m.box(0, 4.722, 0.831, 5.87, 0.064, 0.073, teak);
  for (let i = 0; i < 8; i++) {
    const x = (i - 3.5) * 0.721;
    pan(m, x, 4, 0.84, 0.376, 0.64, i % 3 === 2);
    m.box(x, 4.33, 0.836, 0.023, 0.41, 0.026, wood);
  }
  return m.vertices();
}
export function saffronHouse() {
  const m = villageMesh(true);
  const peach = '#ffbe81';
  m.box(0, 0, -3, 6, 14.66, 6, '#ed852f');
  for (const side of [0, 1]) {
    const { box, at } = elevation(m, side),
      x = side ? 3 : 0,
      d = side ? 3 : 0;
    for (const y of [2.81, 5.75, 8.44, 11.23, 14.26]) {
      box(x, y, d, 6.19, 0.217, 0.71, peach);
      box(x, y - 0.081, d + 0.361, 6.2, 0.083, 0.047, red);
    }
    box(x, 3.051, d, 5.46, 2.41, 0.17, wood);
    box(x, 5.96, d, 6.07, 2.13, 0.271, '#4e5860');
    for (let i = -4; i <= 4; i++) box(x + 0.728 * i, 5.927, d + 0.16, 0.06, 2.2, 0.081, cream);
    for (const y of [8.956, 11.825])
      for (const s of signs) {
        const u = x + 1.312 * s;
        box(u, y, d, 1.962, 1.87, 0.243, teak);
        box(u, y + 0.101, d + 0.14, 1.79, 1.64, 0.056, '#4c3731');
        for (let i = -1; i <= 1; i++) box(u + i * 0.418, y, d + 0.212, 0.072, 1.785, 0.087, teak);
        box(u, y + 1.195, d + 0.203, 1.88, 0.057, 0.064, teak);
      }
    box(x, 2.738, d + 0.56, 6, 0.169, 1.37, '#a85e34');
    for (let i = 0; i < 7; i++) {
      const a = x + (i - 3) * 0.818;
      m.crown(...at(a, 5.515, d + 0.847), 0.085, cream);
      if (!side) mannequin(m, a, 0.621, dyes[i], true, 2.917);
    }
  }
  return m.vertices();
}
export function bhotahityShrine() {
  const m = villageMesh(true),
    ivory = '#fff3c6',
    lime = '#fffbed',
    verm = '#ae4227';
  m.box(0, 0, 0, 3.28, 0.262, 3.28, '#9d7254');
  m.box(0, 0.26, 0, 3.023, 2.242, 3.023, ivory);
  for (const [y, w, h, c] of [
    [0.36, 3.19, 0.085, verm],
    [0.462, 3.23, 0.065, '#694132'],
    [1.03, 3.1, 0.054, verm],
    [2.353, 3.18, 0.116, ivory],
    [2.47, 3.371, 0.16, lime],
    [2.633, 3.583, 0.086, verm],
  ] as const)
    m.box(0, y, 0, w, h, w, c);
  for (const side of faces) {
    const { at, box } = elevation(m, side);
    for (const s of signs) {
      box(1.386 * s, 0.444, 1.53, 0.196, 1.973, 0.103, '#ffe8ac');
      box(1.386 * s, 2.227, 1.554, 0.29, 0.166, 0.181, ivory);
      m.branch(at(s * 1.72, 2.69, 1.72), at(s * 1.866, 2.853, 1.866), 0.06, 0.027, gold);
    }
    m.quad(
      at(-1.844, 2.727, 1.844),
      at(1.844, 2.727, 1.844),
      at(0.962, 3.08, 0.962),
      at(-0.962, 3.08, 0.962),
      lime,
    );
    for (let i = -6; i <= 6; i++) {
      if (!side && Math.abs(i) < 3) continue;
      const x = i * 0.235;
      box(x, 0.538, 1.585, 0.12, 0.048, 0.099, teak);
      box(x, 0.588, 1.604, 0.135, 0.034, 0.108, gold);
      m.crown(...at(x, 0.654, 1.621), 0.031, '#ff7e14');
    }
  }
  for (const [i, c] of [verm, '#e59961', teak, dark].entries()) {
    const w = 0.988 - i * 0.112,
      h = 1.371 - i * 0.054,
      d = 1.613 + i * 0.016;
    arch(m, front, 0, 0.11, d, w, h, c);
    m.tri([-0.361 + i * 0.04, h, d + 0.003], [0, h + 0.336, d + 0.003], [0.361 - i * 0.04, h, d + 0.003], c);
  }
  for (let j = -2; j <= 2; j++)
    m.box(j * 0.123, 0.11, 1.682, 0.027, 1.105 - 0.07 * Math.abs(j), 0.045, '#9a6552');
  m.box(0, 0.59, 1.689, 0.665, 0.039, 0.04, '#a77b5a');
  turn(
    m,
    0,
    2.845,
    0,
    1.329,
    [
      [0.205, 1.096, lime],
      [0.09, 1.106, gold],
      [0.092, 1, ivory],
      [0.069, 1.04, verm],
      [0.154, 1.144, '#ffeab3'],
      [0.18, 1.159, lime],
      [0.205, 1.07, lime],
      [0.2, 0.841, lime],
      [0.284, 0.393, lime],
      [0.185, 0.19, lime],
    ],
    28,
  );
  finial(m, 0, 4.467, 0, 0.444, gold);
  m.branch([0.732, 0, 1.726], [0.682, 4.641, 1.726], 0.026, 0.018, verm);
  return m.vertices();
}
export function stoneVotive() {
  const m = villageMesh(true);
  turn(m, 0, 0, 0, 0.78, [
    [0.12, 0.78, wood],
    [0.13, 0.637, '#908078'],
    [0.056, 0.699, '#554545'],
    [0.096, 0.621, '#998981'],
    [0.131, 0.416, '#6c5c52'],
    [0.092, 0.418, '#b09d91'],
    [0.31, 0.363, '#625856'],
    [0.133, 0.259, '#8c7972'],
    [0.115, 0.119, wood],
    [0.17, 0.093, '#695751'],
    [0.263, 0.008, '#a68f77'],
  ]);
  return m.vertices();
}
export function bookshop(heritage: boolean) {
  const m = villageMesh(true),
    board = heritage ? '#262534' : '#b42533';
  m.box(0, 0, -0.64, 5.95, 2.747, 0.121, dark);
  for (let i = 0; i < 2; i++) m.box(0, i * 0.108, 0.08 - i * 0.2, 6, 0.109, 2.12, '#a98263', '#dec19b');
  for (const x of [-2.54, -1.57, 1.57, 2.54]) {
    const z = Math.abs(x) < 2 ? 0.44 : -0.09;
    for (const s of signs) m.box(x + s * 0.44, 0.216, z, 0.082, 2.336, 0.48, '#8b4e29');
    for (let j = 0; j <= 6; j++) {
      const y = 0.233 + j * 0.374;
      m.box(x, y, z, 0.96, 0.046, 0.484, '#b87740');
      if (j < 6)
        for (let k = 0; k < 10; k++) {
          const a = x + (k - 4.5) * 0.079,
            h = 0.219 + 0.106 * Math.abs(Math.sin(k * 2.7 + x + j));
          m.box(a, y + 0.046, z + 0.087, 0.075, h, 0.237, dyes[(k + 2 * j + (x > 0 ? 3 : 0)) % 8]);
          if (k % 2) m.box(a, y + h - 0.021, z + 0.21, 0.07, 0.027, 0.015, cream);
        }
    }
  }
  for (let i = 0; i < 5; i++) {
    const x = (i - 2) * 0.445;
    for (let j = 0; j < 8 + (i % 3); j++) {
      const u = x + 0.038 * Math.sin(j * i + 3),
        y = 0.22 + j * 0.078;
      m.box(u, y, 0.195, 0.423, 0.066, 0.492, '#e8d9b0');
      m.box(u, y + 0.066, 0.195, 0.427, 0.013, 0.501, dyes[(i + j) % 8]);
    }
  }
  m.box(0, 2.703, 1.198, 5.964, 0.84, 0.12, board);
  label(m, heritage ? 'हेरिटेज बुक्स ट्रेडर्स' : 'भोटाहिटी बुक्स', 0, 3.021, 1.265, 0.514, cream);
  letters(m, heritage ? 'HERITAGE BOOKS TRADERS' : 'BHOTAHITY BOOKS', 2.772, 1.266, 0.201, cream);
  return m.vertices();
}
function flag(m: VillageMesh, x: number) {
  const p = (u: number, v: number, d = 0): V => [x - u * 0.84, 3.18 + v * 1.27, 1.37 + u * 1.15 + d];
  m.branch(p(0, -0.28), p(0, 1.621), 0.024, 0.021, wood);
  for (const i of [0, 1]) {
    const d = i * 0.016;
    m.tri(p(0, 0.55 * i, d), p(1, 0.55 * i, d), p(0, 1 + 0.55 * i, d), '#203882');
    m.tri(
      p(0.046, 0.054 + 0.55 * i, d + 0.013),
      p(0.884, 0.054 + 0.55 * i, d + 0.013),
      p(0.046, 0.912 + 0.55 * i, d + 0.013),
      '#db1236',
    );
    const y = 0.286 + 0.55 * i;
    for (let j = 0; j < 24; j++) {
      const pt = (k: number) => {
        const a = (k * Math.PI) / 12,
          r = k % 2 ? 0.098 : 0.153;
        return p(0.296 + r * Math.sin(a), y + r * Math.cos(a), d + 0.026);
      };
      m.tri(p(0.296, y, d + 0.026), pt(j), pt(j + 1), cream);
      if (i)
        m.tri(
          p(0.296, y + 0.12, d + 0.034),
          p(0.296 + 0.143 * Math.sin(j * 0.262), y + 0.14 + 0.142 * Math.cos(j * 0.262), d + 0.034),
          p(
            0.296 + 0.143 * Math.sin((j + 1) * 0.262),
            y + 0.14 + 0.142 * Math.cos((j + 1) * 0.262),
            d + 0.034,
          ),
          '#db1236',
        );
    }
  }
}
export function sports() {
  const m = villageMesh(true);
  flag(m, 1.21);
  m.box(0, 3.085, 0.923, 5.943, 0.081, 1.214, wood);
  for (let i = -4; i <= 4; i++) {
    const x = i * 0.62,
      y = 2.472,
      c = dyes[i + 4 === 8 ? 1 : i + 4];
    m.box(x, 2.57, 1.452, 0.018, 0.529, 0.025, dark);
    m.crown(x, y, 1.452, 0.232, '#fff4e2');
    for (let j = 0; j < 5; j++) {
      const a = j * Math.PI * 0.4;
      m.crown(x + 0.148 * Math.cos(a), y + 0.116 * Math.sin(a), 1.596, 0.056, i % 2 ? red : navy);
    }
    if (i % 2) turn(m, x, 3.172, 0.85, 0.168, [[0.412, 0.048, '#ff751d']]);
    else m.box(x, 3.166, 0.863, 0.372, 0.423, 0.209, c);
  }
  return m.vertices();
}
export function streetSign(name: string, local: string) {
  const m = villageMesh(true);
  m.box(0, 0, 0, 0.072, 3.471, 0.077, '#68605c');
  m.box(0, 2.016, 0, 1.68, 0.89, 0.092, cream);
  m.box(0, 2.05, 0.054, 1.61, 0.818, 0.042, '#126747');
  label(m, local, 0, 2.459, 0.08, 0.262, cream);
  letters(m, name, 2.187, 0.081, 0.102, cream);
  return m.vertices();
}
export function cables() {
  const m = villageMesh(true),
    poles = [
      [-272, -67],
      [-283.55, -73.78],
      [-298, -76.87],
      [-314, -76.9],
      [-328.71, -74.45],
      [-344, -78.41],
      [-357, -78.43],
      [-370, -72.59],
    ];
  for (let j = 1; j < poles.length; j++) {
    const [x, z] = poles[j],
      [u, v] = poles[j - 1];
    m.box(x, 0, z, 0.164, 7.8, 0.159, '#7a6c61');
    m.box(x, 6.776, z, 0.165, 0.095, 1.196, wood);
    m.box(x + 0.14, 3.127, z, 0.196, 0.612, 0.341, '#aaaa97');
    for (let i = 0; i < 4; i++) {
      const a = i * 0.163 - 0.25,
        y = 4.32 + i * 0.706;
      wire(
        m,
        (t) => [x + (u - x) * t, y - (i + 0.41) * t * (1 - t), z + (v - z) * t + a],
        i === 0 ? 0.034 : 0.016,
      );
      if (j === 1 || j === 4 || i === 1)
        wire(
          m,
          (t) => [x + (i - 1.5) * 4 * t, y - 0.6 * Math.sin(Math.PI * t), z + (-85 - z) * t + a],
          0.016,
        );
      if (i < 2 || j === 1)
        filigree(m, facade(x + 0.19, z, 1), a, y + 0.013, 0, 0.295, 0.441, '#302532', 0.029);
    }
    m.branch([x, 5.937, z], [x, 6.379, z - 1.73], 0.036, 0.029, '#56545a');
    m.box(x, 6.34, z - 1.78, 0.239, 0.093, 0.524, '#ebd9a0');
  }
  m.box(-283.59, 0, -73.34, 0.624, 1.322, 0.387, '#abbaac');
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 14; i++) {
      const x = -285.89 - j * 2.12,
        t = i / 13,
        z = -68 + t * 4.64,
        y = 4.55 - 0.7 * Math.sin(t * Math.PI);
      for (let a = 0; a < 5; a++)
        m.box(x, y + a * 0.063, z, 0.014, 0.064, 0.247, ['#b53229', cream, '#f5be36', cream, '#513764'][a]);
    }
  return m.vertices();
}

// A deep timber arcade inside the exposed brick house opposite the orange corner.
export function brickArcade() {
  const m = villageMesh(true);
  m.box(0, 0, -3, 6, 11.1, 5.6, '#ab5339');
  m.box(0, 0, -0.164, 5.99, 2.79, 0.133, dark);
  for (let i = -1; i <= 1; i++) {
    const x = 1.94 * i;
    arch(m, front, x, 0, 0.125, 1.888, 2.69, teak);
    arch(m, front, x, 0, 0.138, 1.67, 2.515, wood);
    arch(m, front, x, 0, 0.148, 1.43, 2.371, dark);
    for (let j = 0; j < 7; j++) m.box(x, 0.23 + j * 0.139, 0.301, 1.21, 0.125, 0.553, dyes[(j + 1 + i) % 8]);
    for (const s of signs) {
      const u = x + 0.831 * s;
      m.box(u, 0, 0.197, 0.18, 2.033, 0.278, teak);
      for (const h of [0.092, 0.292, 1.45, 1.734, 1.822]) m.box(u, h, 0.19, 0.235, 0.067, 0.35, '#a05d3a');
    }
    for (const y of [3.33, 6.05, 8.8]) {
      m.box(x, y, 0.006, 1.542, 1.926, 0.452, teak);
      m.box(x, y + 0.096, 0.243, 1.31, 1.716, 0.059, dark);
      for (let j = 0; j < 5; j++) lattice(m, 0, x, y + 0.161 + 0.319 * j, 0.29, 5);
      m.box(x, y - 0.067, 0.176, 1.73, 0.145, 0.525, '#8e4d32');
    }
  }
  for (const h of [2.715, 5.444, 8.18, 10.963]) {
    for (let j = 0; j < 12; j++)
      m.branch([-2.76 + 0.5 * j, h - 0.226, 0.107], [-2.76 + 0.5 * j, h + 0.117, 0.646], 0.067, 0.053, wood);
    m.box(0, h + 0.13, 0.181, 6, 0.202, 1.413, teak);
    m.box(0, h + 0.339, 0.419, 6, 0.092, 1.169, '#b46541');
  }
  return m.vertices();
}

export function verticalShirts() {
  const m = villageMesh(true);
  m.box(0, 2.51, 0, 0.026, 3.65, 0.031, wood);
  for (let j = 0; j < 4; j++) {
    const y = 2.653 + j * 0.791,
      c = [cream, navy, '#e3e737', red][j];
    m.box(0, y, 0, 0.596, 0.716, 0.072, c);
    for (const s of signs)
      m.quad(
        [s * 0.29, y + 0.716, 0.026],
        [s * 0.497, y + 0.605, 0.026],
        [s * 0.45, y + 0.373, 0.026],
        [s * 0.282, y + 0.457, 0.026],
        c,
      );
    m.tri([-0.09, y + 0.716, 0.044], [0.09, y + 0.716, 0.044], [0, y + 0.579, 0.044], wood);
    letters(m, j === 0 ? '7' : 'NEPAL', y + 0.283, 0.045, j === 0 ? 0.23 : 0.085, j % 2 ? cream : navy);
  }
  return m.vertices();
}
