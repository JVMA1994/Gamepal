import { villageMesh, type VillageMesh, type V } from '../lounge/mesh';
import { turn, arch, facade, relief } from './chaityas';
import { column, doorway, finial, signs, dark, wood, stone, gilt, ivory } from './templeCarving';
import { bell, octagon, pillar, votive, notice } from './northCourt';

const tau = 2 * Math.PI,
  tile = '#765d4a',
  red = '#a32024',
  bronze = '#a66325',
  slate = '#575255',
  brick = '#b85337';
export function greatBell() {
  const m = villageMesh(true);
  // The bell hangs just above a high, whitewashed platform. Set all the
  // suspension heights relative to its coping so the clapper stays clear.
  const plaster = '#f8f6ed',
    coping = '#fffdf6',
    deck = 4.56;
  m.box(0, 0, 0, 7.8, 0.27, 4.2, '#c8c1b6', ivory);
  m.box(0, 0.27, 0, 7.56, deck - 0.56, 3.97, plaster);
  m.box(0, deck - 0.29, 0, 7.66, 0.12, 4.05, ivory);
  m.box(0, deck - 0.17, 0, 7.84, 0.17, 4.21, coping);
  for (const s of signs) {
    m.box(s * 1.76, deck, 0, 0.75, 3.56, 0.79, plaster);
    m.box(s * 1.76, deck, 0, 0.84, 0.19, 0.84, ivory);
    for (let i = 0; i < 4; i++)
      m.box(
        s * 1.76,
        deck + 3.53 + i * 0.16,
        0,
        0.73 + i * 0.151,
        0.16,
        0.76 + i * 0.13,
        i % 2 ? wood : ivory,
      );
    for (const k of signs)
      m.branch([s * 1.76, deck + 3.96, k * 0.23], [s * 2.64, deck + 4.74, k * 1.36], 0.119, 0.131, wood);
  }
  m.box(0, deck + 4.13, 0, 4.79, 0.31, 1.09, dark);
  m.box(0, deck + 4.37, 0, 5.21, 0.114, 1.36, wood);
  for (let i = -9; i <= 9; i++) m.box(i * 0.297, deck + 4.57, 0, 0.122, 0.174, 3.25, wood);
  // Closed inner bell, hanging clapper, raised mouldings and suspension yoke.
  const metal = '#c1803d';
  turn(
    m,
    0,
    deck + 0.38,
    0,
    0,
    [
      [0, 1.068, '#3c2116'],
      [0.018, 1.189, bronze],
      [0.048, 1.191, gilt],
      [0.17, 1.048, metal],
      [0.212, 0.983, bronze],
      [0.039, 1.033, gilt],
      [0.084, 1.025, metal],
      [0.036, 0.949, bronze],
      [1.277, 0.817, metal],
      [0.054, 0.862, gilt],
      [0.062, 0.84, bronze],
      [0.26, 0.81, metal],
      [0.046, 0.845, gilt],
      [0.19, 0.691, metal],
      [0.146, 0.374, bronze],
      [0.066, 0, metal],
    ],
    36,
  );
  turn(
    m,
    0,
    deck + 3.045,
    0,
    0.291,
    [
      [0.13, 0.312, bronze],
      [0.191, 0.128, '#452f27'],
      [0.94, 0.079, dark],
    ],
    12,
  );
  m.branch([0, deck + 0.36, 0], [0, deck + 0.53, 0], 0.093, 0.093, dark);
  m.crown(0, deck + 0.345, 0, 0.142, bronze);
  for (const s of signs) m.branch([0, deck + 3.18, 0], [s * 0.61, deck + 4.21, 0], 0.047, 0.041, bronze);
  canopy(m, deck + 4.83, 3.38, 2.05, 0.79, true);
  return m.vertices();
}

// Folded metal hip roof. The ridge follows the longer axis.
export function canopy(m: VillageMesh, y: number, w: number, d: number, h: number, tiled = false) {
  for (let k = 0; k < 4; k++) {
    const at = facade(0, 0, k),
      a = k % 2 ? d : w,
      b = k % 2 ? w : d;
    const n = Math.ceil(7 * a);
    const pt = (i: number, t: number, off = 0): V => {
      const u = (i * 2) / n - 1;
      return at(
        u * (a - t * Math.min(w, d)),
        y + h * t * t + 0.24 * h * Math.pow(u, 8) * (1 - t) + off,
        b - t * Math.min(w, d),
      );
    };
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < 4; j++) {
        const t = j / 4,
          b = t + 0.25;
        m.quad(
          pt(i, t),
          pt(i + 1, t),
          pt(i + 1, b),
          pt(i, b),
          tiled ? (i % 2 ? '#37343a' : '#3c383b') : i % 2 ? '#d69b46' : '#edbe65',
        );
        m.quad(
          pt(i, t, 0.019),
          pt(i + 0.078, t, 0.019),
          pt(i + 0.078, b, 0.019),
          pt(i, b, 0.019),
          tiled ? slate : ivory,
        );
      }
      m.quad(pt(i, 0), pt(i + 1, 0), pt(i + 1, 0, -0.144), pt(i, 0, -0.144), i % 2 ? red : '#7a2221');
      m.tri(pt(i, 0, -0.14), pt(i + 1, 0, -0.14), pt(i + 0.5, 0, -0.211), tiled ? red : gilt);
      m.quad(
        pt(i, 0, -0.14),
        pt(i + 1, 0, -0.14),
        pt(i + 1, 0.54, -0.24),
        pt(i, 0.54, -0.24),
        i % 2 ? wood : dark,
      );
    }
    m.branch(pt(0, 0), at(-a - 0.15, y + 0.24 * h + 0.36, b + 0.16), 0.094, 0.006, bronze);
  }
  m.box(0, y - 0.12, 0, w * 1.62, 0.099, d * 1.62, dark);
}

const corner = Math.tan(Math.PI / 8);
function octFace(i: number) {
  const c = Math.cos((i * tau) / 8),
    s = Math.sin((i * tau) / 8);
  return (x: number, y: number, z: number): V => [c * x + s * z, y, c * z - s * x];
}
function octWall(m: VillageMesh, y: number, h: number, r: number, color: string, opening = 0) {
  for (let i = 0; i < 8; i++) {
    const at = octFace(i);
    const w = r * corner;
    const panel = (a: number, b: number) => {
      m.quad(at(a, y, r), at(b, y, r), at(b, y + h, r), at(a, y + h, r), color);
      m.tri(at(a, y + h, r), at(b, y + h, r), [0, y + h, 0], color);
    };
    if (!i && opening) {
      // Cut the tread width out of the front. The next tier overlaps the rear of the landing.
      for (const k of signs) {
        const a = k * opening,
          b = k * w;
        m.quad(at(a, y, r), at(b, y, r), at(b, y + h, r), at(a, y + h, r), color);
        m.quad(
          at(a, y + h, r),
          at(b, y + h, r),
          at(b - k * 0.6 * corner, y + h, r - 0.6),
          at(a, y + h, r - 0.6),
          color,
        );
      }
    } else panel(-w, w);
  }
}
export function octagonalTemple() {
  const m = villageMesh(true);
  for (let j = 0; j < 3; j++) {
    const r = 6 - 0.6 * j;
    octWall(m, j * 0.57, 0.57, r, j === 1 ? '#a7462e' : brick, 1.09);
  }
  for (let i = 0; i < 9; i++) m.box(0, i * 0.19, 5.9 - i * 0.2, 2.18, 0.19, 0.2, stone, ivory);
  for (const s of signs) {
    for (const k of signs) {
      const x = s * 1.098 + k * 0.087;
      m.quad([x, 0, 6], [x, 0.174, 6], [x, 1.89, 4.2], [x, 0, 4.2], stone);
    }
    m.quad(
      [s * 1.098 - 0.087, 0.174, 6],
      [s * 1.098 + 0.087, 0.174, 6],
      [s * 1.098 + 0.087, 1.89, 4.2],
      [s * 1.098 - 0.087, 1.89, 4.2],
      ivory,
    );
  }
  octWall(m, 1.68, 0.03, 4.2, brick);
  octWall(m, 1.71, 3.15, 2.32, brick);
  doorway(m, 0, 1.724, 2.32, true, 1.34, 2.23);
  for (let i = 0; i < 8; i++) {
    const at = octFace(i);
    if (i) relief(m, at, 2.44, 2.323, 1.36, dark, wood);
    column(m, ...at(3.48 * corner, 1.71, 3.48));
    const w = 3.52 * corner;
    m.quad(at(-w, 4.58, 3.52), at(w, 4.58, 3.52), at(w, 4.95, 3.52), at(-w, 4.95, 3.52), wood);
  }
  let y = 4.79;
  for (const [r, body, h] of [
    [5.43, 3.52, 1.68],
    [3.87, 2.02, 1.28],
    [2.53, 1.21, 1.24],
  ]) {
    octWall(m, y - 0.13, 0.22, body, dark);
    const top = r === 5.43 ? 2.18 : r === 3.87 ? 1.32 : 0.06;
    for (let i = 0; i < 8; i++) {
      const at = octFace(i);
      const pt = (u: number, t: number, off = 0) => {
        const a = r + (top - r) * t;
        return at(u * a * corner, y + 0.81 + h * t * (0.47 + 0.53 * t) + 0.154 * u ** 6 * (1 - t) + off, a);
      };
      for (let j = -8; j < 8; j++) {
        const a = j / 8,
          b = a + 0.125;
        for (let k = 0; k < 3; k++) {
          const t = k / 3;
          m.quad(pt(a, t), pt(b, t), pt(b, t + 1 / 3), pt(a, t + 1 / 3), j % 3 ? tile : '#816450');
        }
        m.quad(pt(a, 0), pt(b, 0), pt(b, 0, -0.196), pt(a, 0, -0.196), j % 2 ? red : '#751921');
        m.tri(pt(a, 0, -0.196), pt(b, 0, -0.196), pt(a + 0.0625, 0, -0.237), gilt);
        const foot = (u: number) => at(u * body * corner, y, body);
        m.quad(foot(a), foot(b), pt(b, 0, -0.197), pt(a, 0, -0.197), j % 2 ? dark : wood);
        if (j % 4 === 0) m.branch(foot(a), pt(a, 0, -0.21), 0.064, 0.064, dark);
      }
      m.branch(pt(1, 0, 0.03), pt(1, 1, 0.03), 0.076, 0.04, wood);
      m.branch(pt(1, 0), pt(1.11, 0, 0.245), 0.083, 0.004, dark);
    }
    y += 0.81 + h;
    if (top > 0.1) {
      octWall(m, y - 0.09, 0.84, top, wood);
      y += 0.71;
    }
  }
  finial(m, 0, y, 0, 0.79);
  return m.vertices();
}

export function royalCourt() {
  const m = villageMesh(true);
  const { x, z } = pillar;
  for (let i = 0; i < 3; i++) m.box(x, i * 0.234, z, 3.24 - i * 0.58, 0.234, 3.24 - i * 0.58, slate, stone);
  turn(
    m,
    x,
    0.702,
    z,
    0.96,
    [
      [0.22, 0.926, slate],
      [0.24, 0.533, stone],
      [0.132, 0.626, slate],
      [0.153, 0.387, stone],
      [5.323, 0.307, slate],
      [0.126, 0.491, stone],
      [0.161, 0.381, slate],
      [0.169, 0.58, stone],
      [0.169, 0.581, slate],
      [0.023, 0, gilt],
    ],
    12,
  );
  // A gilded kneeling figure in front of the spreading cobra hood.
  const at = facade(x, z, 3);
  m.branch(at(0, 7.128, 0), at(0, 7.91, 0), 0.178, 0.22, gilt);
  m.crown(...at(0, 8.093, 0.033), 0.187, gilt);
  finial(m, ...at(0, 8.221, 0), 0.246);
  for (const s of signs) {
    m.branch(at(0.118 * s, 7.387, -0.18), at(0.149 * s, 7.224, 0.36), 0.139, 0.113, bronze);
    m.branch(at(0.207 * s, 7.799, 0), at(0.232 * s, 7.523, 0.18), 0.071, 0.059, gilt);
    m.branch(at(0.231 * s, 7.523, 0.18), at(0.018 * s, 7.873, 0.29), 0.064, 0.053, gilt);
  }
  for (let i = -3; i <= 3; i++) {
    const a = at(i * 0.132, 8.824 - i * i * 0.031, -0.284);
    m.branch(at(0, 7.158, -0.36), a, 0.038, 0.094, bronze);
    m.branch(a, at(i * 0.133, a[1] + 0.044, 0.027), 0.103, 0.079, gilt);
    m.crown(...at(i * 0.133, a[1], 0.039), 0.102, gilt);
  }
  // Stone votive and the small roofed information board by the bell.
  m.box(votive.x, 0, votive.z, 1.55, 0.177, 1.55, slate);
  m.box(votive.x, 0.177, votive.z, 1.18, 0.665, 1.18, stone);
  for (let i = 0; i < 4; i++) arch(m, facade(votive.x, votive.z, i), 0, 0.182, 0.596, 0.465, 0.583, dark);
  turn(
    m,
    votive.x,
    0.842,
    votive.z,
    0.791,
    [
      [0.076, 0.612, slate],
      [0.334, 0.451, slate],
      [0.156, 0.299, slate],
      [0.012, 0, stone],
    ],
    12,
  );
  finial(m, votive.x, 1.411, votive.z, 0.31, bronze);
  for (const s of signs) m.box(notice.x, 0, notice.z + s * 0.93, 0.109, 1.967, 0.094, wood);
  m.box(notice.x, 0.831, notice.z, 0.103, 1.076, 1.93, dark);
  m.box(notice.x, 1.905, notice.z, 0.69, 0.119, 2.26, wood, tile);
  for (let j = 0; j < 5; j++)
    m.box(notice.x - 0.058, 1.68 - j * 0.141, notice.z, 0.016, 0.018, 1.472 - (j % 3) * 0.164, stone);
  for (const s of signs) {
    const u = octagon.lookX + s * 3.65,
      v = octagon.lookZ - 5.95;
    for (const y of [0.094, 0.504]) {
      m.box(u, y, v, 1.98, 0.053, 0.53, dark);
      for (let i = -2; i <= 2; i++) {
        const a = u + i * 0.381;
        turn(
          m,
          a,
          y + 0.053,
          v,
          0.093,
          [
            [0.161, 0.154, brick],
            [0.031, 0.17, red],
            [0.002, 0, wood],
          ],
          7,
        );
        m.crown(a, y + 0.318, v, 0.165, i % 2 ? '#508336' : '#39643d');
      }
    }
    for (const k of signs) m.box(u + k * 0.94, 0, v, 0.04, 0.55, 0.048, dark);
  }
  for (let j = -4; j <= 4; j++) {
    const u = bell.lookX + j * 0.68;
    m.box(u, 0.014, bell.lookZ + 2.72, 0.609, 0.682, 0.58, wood);
    for (let i = 0; i < 5; i++)
      m.box(
        u + i * 0.102 - 0.21,
        1.3 - 0.07 * (i % 3),
        bell.lookZ + 2.886,
        0.081,
        0.91,
        0.033,
        ['#cd4737', gilt, '#4c985b', '#b14884', ivory][(i + j + 5) % 5],
      );
    turn(
      m,
      u,
      0.701,
      bell.lookZ + 2.72,
      0.122,
      [
        [0.226, 0.22, brick],
        [0.112, 0.097, bronze],
        [0.028, 0.147, brick],
        [0.01, 0, dark],
      ],
      9,
    );
  }
  return m.vertices();
}
