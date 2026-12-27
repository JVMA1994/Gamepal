import { villageMesh, type VillageMesh, type V } from '../lounge/mesh';
import { arch, facade, turn } from './chaityas';
import { palaceWings } from './oldTown';
import { lampPosts, bollards } from './northCourt';
import { stone, ivory, signs, dark } from './templeCarving';

const white = '#f4eddf',
  glass = '#203138',
  iron = '#26232a',
  plaster = '#d8ceb9';
function portico(m: VillageMesh) {
  m.box(90, 0, 111.45, 28, 9.81, 1.56, plaster);
  m.box(90, 0, 112.06, 28, 2.26, 2.14, ivory);
  for (const y of [0.02, 2.13, 2.73, 9.19, 9.51, 9.86]) {
    const w = y > 9 ? 29.19 : 28.17;
    m.box(90, y, 112.08, w, 0.17, 2.43, white);
    m.box(90, y + 0.169, 112.08, w - 0.15, 0.094, 2.23, stone, white);
  }
  for (let j = 0; j < 47; j++) {
    const x = 76.2 + j * 0.6;
    for (const s of signs)
      m.branch([x - 0.3 * s, 2.33, 113.13], [x + 0.3 * s, 2.736, 113.13], 0.041, 0.041, ivory);
    m.box(x, 9.344, 113.27, 0.211, 0.16, 0.249, white);
  }
  for (let j = 0; j <= 9; j++) {
    const x = 77.04 + j * 2.88;
    turn(
      m,
      x,
      2.85,
      112.732,
      0.463,
      [
        [0.195, 0.46, stone],
        [0.143, 0.356, white],
        [0.138, 0.368, plaster],
        [0.064, 0.317, white],
        [5.158, 0.281, ivory],
        [0.076, 0.349, stone],
        [0.347, 0.463, ivory],
        [0.102, 0.482, white],
        [0.129, 0.488, stone],
      ],
      16,
    );
    for (let k = -3; k <= 3; k++) {
      const a = k * 0.42;
      m.branch(
        [x + Math.sin(a) * 0.331, 8.607, 112.732 + Math.cos(a) * 0.331],
        [x + Math.sin(a) * 0.459, 8.976, 112.732 + Math.cos(a) * 0.459],
        0.029,
        0.047,
        white,
      );
    }
    m.box(x, 9.014, 112.732, 1.024, 0.182, 1.015, white);
    if (j % 3 === 0)
      turn(
        m,
        x,
        10.12,
        112.729,
        0.23,
        [
          [0.113, 0.169, stone],
          [0.276, 0.316, ivory],
          [0.195, 0.162, white],
          [0.093, 0.223, stone],
          [0.152, 0, white],
        ],
        10,
      );
    if (j === 9) continue;
    const at = facade(x + 1.44, 112.238, 0);
    arch(m, at, 0, 2.916, 0.004, 2.269, 4.787, white);
    arch(m, at, 0, 2.916, 0.022, 2.067, 4.64, glass);
    for (let k = 0; k <= 8; k++)
      m.branch(
        at(0, 6.51, 0.045),
        at(1.033 * Math.cos((k * Math.PI) / 8), 6.51 + 1.033 * Math.sin((k * Math.PI) / 8), 0.045),
        0.021,
        0.023,
        '#605c53',
      );
    m.box(x + 1.44, 6.436, 112.326, 2.12, 0.103, 0.138, stone);
    for (const k of [-1, 0, 1]) m.box(x + 1.44 + k * 0.488, 2.98, 112.319, 0.047, 3.47, 0.056, '#675e55');
  }
}
function wing(m: VillageMesh, [cx, cz, width, depth]: number[], redArch = false) {
  m.box(cx, 0, cz, width, 6.84, depth, '#ded9d1');
  for (const y of [0.015, 3.42, 6.655])
    m.box(cx, y, cz, width + 0.204, y ? 0.167 : 0.324, depth + 0.22, white);
  const front = 0;
  for (const side of [front, 3, 1]) {
    const at = facade(cx, cz, side),
      d = (side === front ? depth : width) / 2,
      w = (side === front ? width : depth) / 2;
    const box = (x: number, y: number, z: number, a: number, b: number, c: number, color: string) =>
      m.box(...at(x, y, d + z), side === front ? a : c, b, side === front ? c : a, color);
    box(0, 7.611, 0.017, w * 2, 0.139, 0.22, white);
    for (let i = 0; i < w * 5; i++) {
      const x = -w + i * 0.4;
      box(x, 6.79, 0.026, i % 5 ? 0.132 : 0.314, 0.891, 0.217, white);
      box(x, 6.517, 0.093, 0.196, 0.17, 0.187, plaster);
    }
    if (side === 1) continue;
    const n = Math.floor((w - 1.25) / 2.993);
    for (let i = -n; i <= n; i++) {
      const x = i * 2.993;
      if (!i || (redArch && side === front && i === 2)) {
        arch(m, at, x, 0.255, d + 0.019, 3.09, 3.104, plaster);
        arch(m, at, x, 0.255, d + 0.052, 2.791, 2.982, dark);
        for (const s of signs) box(x + s * 1.468, 0.273, 0.134, 0.192, 1.719, 0.294, white);
        if (i) {
          arch(m, at, x, 2.004, d + 0.08, 2.748, 1.387, '#871e29');
          for (let k = -6; k <= 6; k++) box(x + k * 0.201, 0.294, 0.104, 0.038, 1.797, 0.041, stone);
        } else {
          box(x, 0.277, 0.111, 1.703, 2.109, 0.126, '#522d27');
          for (const s of signs) m.crown(...at(x + s * 0.112, 1.343, d + 0.23), 0.049, '#b8894f');
        }
      } else {
        box(x, 1.131, 0.051, 1.204, 1.41, 0.111, white);
        box(x, 1.244, 0.108, 0.99, 1.194, 0.056, iron);
        for (const k of [-1, 0, 1]) box(x + k * 0.245, 1.244, 0.159, 0.047, 1.194, 0.045, stone);
        box(x, 1.852, 0.159, 0.99, 0.047, 0.044, stone);
      }
      const a = !i && side === front ? 3.728 : 1.631;
      box(x, 4.44, 0.055, a, 1.54, 0.149, dark);
      box(x, 4.583, 0.136, a - 0.273, 1.277, 0.067, iron);
      for (let k = -2; k <= 2; k++) box(x + k * a * 0.147, 4.494, 0.211, 0.066, 1.41, 0.089, dark);
      for (const y of [4.384, 5.94]) box(x, y, 0.084, a + 0.462, 0.159, 0.437, dark);
    }
  }
}
export function durbarFront() {
  const m = villageMesh(true);
  wing(m, palaceWings[0], true);
  wing(m, palaceWings[2]);
  portico(m);
  for (const [x, z] of lampPosts) {
    turn(
      m,
      x,
      0,
      z,
      0.185,
      [
        [0.146, 0.182, iron],
        [0.351, 0.077, iron],
        [1.437, 0.046, iron],
        [0.085, 0.129, iron],
        [0.417, 0.037, iron],
      ],
      9,
    );
    m.crown(x, 2.56, z, 0.189, '#fff4bf');
    for (let k = 0; k < 4; k++) {
      const u = x + 0.411 * Math.cos((k * Math.PI) / 2),
        v = z + 0.411 * Math.sin((k * Math.PI) / 2);
      m.branch([x, 1.721, z], [u, 2.042, v], 0.026, 0.026, iron);
      m.branch([u, 2.042, v], [u, 2.196, v], 0.031, 0.063, iron);
      m.crown(u, 2.262, v, 0.161, '#fff4bf');
    }
  }
  for (const x of bollards) {
    turn(
      m,
      x,
      0,
      113.594,
      0.11,
      [
        [0.09, 0.125, iron],
        [0.706, 0.084, iron],
        [0.076, 0, iron],
      ],
      7,
    );
  }
  m.box(63, 0.394, 114, 2.97, 0.106, 0.532, dark);
  for (const s of signs) m.box(63 + s * 1.21, 0, 114, 0.171, 0.4, 0.42, iron);
  return m.vertices();
}
export function pennants() {
  const m = villageMesh(true);
  const at = (t: number, h = 0): V => [
    77 - 21 * t,
    9.6 - 2.64 * Math.sin(Math.PI * t) - 2 * t + h,
    113 + 52 * t,
  ];
  for (let i = 0; i < 70; i++) {
    const a = i / 70,
      b = (i + 1) / 70;
    m.quad(at(a), at(b), at(b, -0.022), at(a, -0.022), iron);
    m.tri(
      at(a),
      at(b - 0.001),
      at((a + b) / 2, -0.44),
      ['#cb3431', '#2c79b1', white, '#29945a', '#edb436'][i % 5],
    );
  }
  return m.vertices();
}
