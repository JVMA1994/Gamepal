import { flowerStand, flowers, powder, trishul } from './maruMarket';
import { villageMesh, type VillageMesh, type V } from '../lounge/mesh';
import { turn } from './chaityas';
import { finial, signs } from './templeCarving';

const basalt = '#35343a',
  rim = '#514e50',
  black = '#171923',
  skin = '#202637',
  shadow = '#0d111c',
  gold = '#f6ac2c',
  brass = '#b46720',
  saffron = '#fc7012',
  red = '#ce2423',
  crimson = '#8d1021',
  bone = '#fff1ce',
  blue = '#1783bc';
const pi = Math.PI;

// Raised, half-round carving. The flat back of each boss sits against the layer below it.
function boss(
  m: VillageMesh,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  color: string,
  n = 12,
) {
  const point = (i: number, r: number, t: number): V => [
    x + w * r * Math.cos((i * 2 * pi) / n),
    y + h * r * Math.sin((i * 2 * pi) / n),
    z + d * t,
  ];
  for (let i = 0; i < n; i++) {
    if (d > 0.1) {
      // Return the larger volumes to the wall so the silhouette holds in profile.
      m.quad(point(i, 0.84, -0.76), point(i + 1, 0.84, -0.76), point(i + 1, 1, 0), point(i, 1, 0), color);
      m.tri(point(i + 1, 0.84, -0.76), point(i, 0.84, -0.76), [x, y, z - d], color);
    }
    m.quad(point(i, 1, 0), point(i + 1, 1, 0), point(i + 1, 0.76, 0.7), point(i, 0.76, 0.7), color);
    m.tri(point(i, 0.76, 0.7), point(i + 1, 0.76, 0.7), [x, y, z + d], color);
  }
}
function chain(m: VillageMesh, points: V[], radius: number, color: string) {
  for (let i = 1; i < points.length; i++) m.branch(points[i - 1], points[i], radius, radius, color);
}
function surround(m: VillageMesh) {
  m.box(0, 0, 0.43, 7.04, 0.18, 3.15, basalt, rim);
  m.box(0, 0.18, 0.43, 6.73, 0.18, 2.93, rim, '#73645b');
  m.box(0, 0.36, 0, 6.32, 5.91, 1.55, basalt);
  for (const [w, y] of [
    [7.08, 5.99],
    [6.38, 6.44],
  ]) {
    m.box(0, y - 0.12, 0, w - 0.8, 0.3, 1.63, black);
    m.box(0, y + 0.18, 0, w, 0.083, 2.19, rim);
    for (const s of signs)
      for (let j = 0; j < 56; j++) {
        const a = w * (j / 56 - 0.5),
          b = a + w / 56;
        const p = (x: number, dy: number): V => [x, y + dy, s * (1.06 + 0.034 * Math.cos(x * 17))];
        const drop = -0.124 - 0.054 * Math.sin((j * pi) / 4) ** 2;
        m.quad(p(a, drop), p(b, drop), p(b, 0.18), p(a, 0.18), j % 2 ? crimson : red);
        m.tri(p(a, drop), p(b, drop), p((a + b) / 2, drop - 0.05), gold);
      }
    for (const s of signs) m.box(s * (w / 2 - 0.04), y - 0.11, 0, 0.08, 0.29, 2.11, crimson);
  }
  for (const x of [-1.89, 0, 1.89]) {
    const y = 6.69,
      h = x ? 1 : 1.36;
    turn(
      m,
      x,
      y,
      0,
      0.74,
      [
        [0.13, 0.78, rim],
        [0.27 * h, 0.69, basalt],
        [0.46 * h, 0.39, black],
        [0.16, 0.23, basalt],
        [0.09, 0.32, rim],
        [0.09, 0.19, black],
      ],
      12,
    );
    for (let i = 0; i < 12; i++) {
      const at = (r: number, t: number): V => [
        x + Math.sin((i * pi) / 6) * r,
        y + t,
        Math.cos((i * pi) / 6) * r,
      ];
      chain(
        m,
        [at(0.755, 0.12), at(0.69, 0.13 + 0.27 * h), at(0.393, 0.13 + 0.73 * h), at(0.22, 0.28 + 0.73 * h)],
        0.029,
        rim,
      );
    }
    finial(m, x, y + 0.46 + 0.73 * h, 0, 0.412);
  }
  // Pointed arch with a painted field, flame border and incised stone rosettes.
  for (const s of signs) {
    const pt = (i: number, r: number, z: number): V => {
      const t = (i * pi) / 64;
      return [s * r * Math.cos(t), 3.07 + r * (0.81 * Math.sin(t) + 0.19 * (1 - Math.cos(t))), z];
    };
    m.quad([0, 0.36, 0.796], [s * 2.6, 0.36, 0.796], pt(0, 2.6, 0.796), [0, 3.07, 0.796], '#e08245');
    for (let i = 0; i < 32; i++) {
      m.tri([0, 3.07, 0.796], pt(i, 2.6, 0.796), pt(i + 1, 2.6, 0.796), blue);
      m.quad(pt(i, 2.43, 0.81), pt(i, 2.65, 0.81), pt(i + 1, 2.65, 0.81), pt(i + 1, 2.43, 0.81), red);
      m.tri(pt(i, 2.43, 0.824), pt(i + 0.38, 2.616, 0.824), pt(i + 1, 2.43, 0.824), gold);
      for (const [r, z, a, b, c] of [
        [2.59, 0.804, 2.59, 1.195, 0],
        [2.59, 1.195, 2.94, 1.195, 1],
        [2.94, 1.195, 2.94, 0.77, 0],
      ]) {
        m.quad(pt(i, r, z), pt(i + 1, r, z), pt(i + 1, a, b), pt(i, a, b), c ? black : basalt);
      }
      if (i % 2 === 0) {
        const [x, y] = pt(i + 1, 2.762, 1.199);
        boss(m, x, y, 1.199, 0.127, 0.127, 0.068, rim, 8);
        boss(m, x, y, 1.261, 0.058, 0.058, 0.03, black, 6);
      }
    }
    m.box(s * 2.765, 0.35, 0.99, 0.43, 2.75, 0.48, black);
    for (let i = 0; i < 10; i++) boss(m, s * 2.765, 0.59 + i * 0.25, 1.24, 0.128, 0.116, 0.081, rim, 6);
    for (const y of [0.39, 3.04]) m.box(s * 2.77, y, 1, 0.57, 0.162, 0.64, basalt);
    const x = s * 2.675;
    boss(m, x, 5.36, 0.785, 0.411, 0.411, 0.075, black);
    boss(m, x, 5.36, 0.86, 0.304, 0.304, 0.057, '#764442');
    for (const k of signs) boss(m, x + 0.11 * k, 5.4, 0.916, 0.052, 0.061, 0.031, bone, 6);
    boss(m, x, 5.25, 0.917, 0.082, 0.077, 0.022, crimson, 7);
  }
}

function face(m: VillageMesh) {
  for (let j = -11; j <= 11; j++) {
    const pt = (k: number, r: number): V => [r * Math.sin(k * 0.139), 3.926 + r * Math.cos(k * 0.139), 1.081];
    m.tri(pt(j - 0.61, 0.806), pt(j + 0.092, 0.982), pt(j + 0.61, 0.806), j % 2 ? gold : saffron);
  }
  boss(m, 0, 3.91, 1.03, 0.856, 0.813, 0.327, shadow, 24);
  boss(m, 0, 3.91, 1.305, 0.642, 0.599, 0.357, skin, 22);
  // Five leaves of the crown, set with contrasting cabochons.
  for (let i = -2; i <= 2; i++) {
    const x = i * 0.28,
      y = 4.69 - i * i * 0.05;
    boss(m, x, y, 1.28, 0.244, 0.432, 0.15, brass);
    boss(m, x, y, 1.41, 0.189, 0.361, 0.086, gold);
    boss(m, x, y, 1.483, 0.094, 0.147, 0.056, i % 2 ? blue : crimson);
    boss(m, x, y + 0.243, 1.469, 0.056, 0.06, 0.045, bone, 7);
    m.branch([x, y + 0.318, 1.37], [x, y + 0.547, 1.37], 0.096, 0.004, gold);
    for (const s of signs) boss(m, x + s * 0.127, y - 0.139, 1.48, 0.044, 0.052, 0.045, saffron, 6);
  }
  for (let i = -9; i <= 9; i++) {
    const x = i * 0.071;
    boss(m, x, 4.405 - x * x * 0.37, 1.578, 0.044, 0.051, 0.054, i % 3 ? gold : bone, 7);
  }
  for (const s of signs) {
    const x = s * 0.276;
    boss(m, x, 3.966, 1.597, 0.232, 0.181, 0.081, red);
    boss(m, x, 3.966, 1.673, 0.163, 0.139, 0.064, bone);
    boss(m, x, 3.966, 1.731, 0.089, 0.096, 0.043, black);
    boss(m, x - 0.024, 4.005, 1.772, 0.028, 0.029, 0.02, bone, 6);
    chain(
      m,
      [
        [s * 0.079, 4.108, 1.658],
        [x, 4.196, 1.664],
        [s * 0.48, 4.165, 1.593],
        [s * 0.604, 4.267, 1.5],
      ],
      0.047,
      gold,
    );
    boss(m, s * 0.239, 3.717, 1.58, 0.196, 0.11, 0.076, shadow);
    boss(m, s * 0.639, 3.929, 1.327, 0.164, 0.217, 0.144, brass);
    boss(m, s * 0.661, 3.987, 1.459, 0.094, 0.11, 0.063, blue);
    const loop: V[] = [];
    for (let j = 0; j <= 14; j++)
      loop.push([
        s * (0.733 + 0.152 * Math.cos((j * pi) / 7)),
        3.674 + 0.244 * Math.sin((j * pi) / 7),
        1.397,
      ]);
    chain(m, loop, 0.046, gold);
    boss(m, s * 0.733, 3.406, 1.413, 0.092, 0.122, 0.076, red);
  }
  boss(m, 0, 4.188, 1.64, 0.081, 0.131, 0.05, red);
  boss(m, 0, 4.188, 1.687, 0.046, 0.084, 0.02, bone);
  boss(m, 0, 4.188, 1.706, 0.029, 0.039, 0.022, black);
  boss(m, 0, 3.799, 1.638, 0.123, 0.161, 0.143, skin);
  for (const s of signs)
    chain(
      m,
      [
        [0.067 * s, 3.726, 1.729],
        [0.242 * s, 3.694, 1.723],
        [0.39 * s, 3.733, 1.663],
        [0.465 * s, 3.795, 1.599],
      ],
      0.035,
      shadow,
    );
  boss(m, 0, 3.583, 1.573, 0.395, 0.151, 0.098, red, 18);
  boss(m, 0, 3.596, 1.664, 0.326, 0.088, 0.03, shadow, 16);
  for (let j = -4; j <= 4; j++) {
    const x = j * 0.062;
    m.branch(
      [x, 3.656, 1.705],
      [x * 0.91, 3.621 - (Math.abs(j) === 4 ? 0.115 : 0), 1.719],
      0.031,
      Math.abs(j) === 4 ? 0.003 : 0.025,
      bone,
    );
  }
  boss(m, 0, 3.533, 1.696, 0.142, 0.038, 0.022, red);
}

function figure(m: VillageMesh) {
  // Receding limbs first. Each arm changes depth at the elbow and wrist.
  const limb = (a: V, b: V, r: number, q: number, c = skin) => m.branch(a, b, r, q, c);
  m.box(0, 0.36, 1.171, 4.97, 0.185, 1.14, crimson, red);
  boss(m, 0.04, 0.601, 1.17, 1.98, 0.194, 0.321, red, 24);
  boss(m, -1.902, 0.684, 1.19, 0.291, 0.263, 0.218, crimson);
  boss(m, -1.992, 0.702, 1.38, 0.067, 0.032, 0.014, black, 8);
  limb([-1.78, 0.651, 1.395], [-1.193, 0.522, 1.521], 0.076, 0.061, crimson);
  limb([-1.193, 0.522, 1.521], [-0.753, 0.632, 1.518], 0.061, 0.039, red);
  for (let i = -10; i <= 10; i++) {
    const x = 0.217 * i;
    m.tri([x - 0.092, 0.371, 1.744], [x + 0.092, 0.371, 1.744], [x, 0.523, 1.744], i % 2 ? red : brass);
  }
  for (const s of signs) {
    const knee: V = [s * 1.112, 1.548, 1.14];
    limb([s * 0.39, 1.817, 1.099], knee, 0.381, 0.263);
    limb(knee, [s * 0.878, 0.908, 1.178], 0.255, 0.161);
    m.crown(...knee, 0.277, skin);
    boss(m, s * 1.084, 0.859, 1.122, 0.372, 0.143, 0.232, skin);
    limb([s * 0.96, 1.071, 1.185], [s * 0.917, 0.975, 1.184], 0.224, 0.21, gold);
    for (let j = 0; j < 4; j++) boss(m, s * (1.18 + 0.068 * j), 0.824, 1.315, 0.049, 0.052, 0.053, red, 6);
    // Raised outer hands, side hands and the two hands over the chest.
    const arm = (elbow: V, hand: V, depth: number) => {
      const start: V = [s * 0.53, 3.065, depth];
      limb(start, elbow, 0.238, 0.174);
      m.crown(...elbow, 0.221, skin);
      limb(elbow, hand, 0.19, 0.119);
      const mix = (a: V, b: V, t: number): V => [
        a[0] + t * (b[0] - a[0]),
        a[1] + t * (b[1] - a[1]),
        a[2] + t * (b[2] - a[2]),
      ];
      limb(mix(start, elbow, 0.42), mix(start, elbow, 0.56), 0.241, 0.234, brass);
      limb(mix(elbow, hand, 0.63), mix(elbow, hand, 0.77), 0.178, 0.171, gold);
      boss(m, ...hand, 0.17, 0.186, 0.153, skin, 9);
      for (let i = -1; i <= 1; i++)
        boss(m, hand[0] + i * 0.071, hand[1] + 0.037, hand[2] + 0.112, 0.043, 0.082, 0.056, '#56404a', 7);
    };
    arm([s * 1.363, 3.089, 1.019], [s * 1.63, 3.789, 1.221], 1);
    arm([s * 1.481, 2.83, 1.14], [s * 1.965, 2.463, 1.327], 1.224);
    arm([s * 1.113, 2.385, 1.45], [s * 0.279, 2.719, 1.81], 1.397);
    if (s < 0) {
      for (const k of signs)
        chain(
          m,
          [
            [-1.934, 2.733, 1.409],
            [-1.934 + k * 0.247, 2.816, 1.413],
            [-1.93 + k * 0.234, 3.032, 1.412],
          ],
          0.029,
          gold,
        );
      limb([-1.925, 2.711, 1.414], [-1.862, 3.134, 1.416], 0.051, 0.002, gold);
    } else {
      for (let j = 0; j < 13; j++)
        boss(
          m,
          2.081 + 0.11 * Math.sin(j * 0.28),
          2.383 - 0.084 * j,
          1.382,
          0.045,
          0.046,
          0.051,
          j % 3 ? crimson : gold,
          6,
        );
    }
    chain(
      m,
      [
        [s * 1.933, 2.79, 1.392],
        [s * 1.978, 2.24, 1.417],
        [s * 1.657, 1.039, 1.36],
      ],
      0.045,
      brass,
    );
  }
  // Folded, beaded waist cloth and jewelled sash.
  for (let i = -9; i <= 9; i++) {
    const a = i / 10,
      b = (i + 1) / 10;
    const pleat = (u: number, h: number): V => [u * 0.89, 1.53 + u * u * 0.38 - h, 1.51 - 0.18 * u * u];
    m.quad(pleat(a, 0), pleat(b, 0), pleat(b, 0.42), pleat(a, 0.42), i % 2 ? crimson : brass);
    m.tri(pleat(a, 0.42), pleat(b, 0.42), pleat(a + 0.05, 0.508), gold);
  }
  boss(m, 0, 2.481, 1.027, 0.804, 1.028, 0.622, skin, 22);
  boss(m, 0, 2.258, 1.46, 0.594, 0.649, 0.237, '#252534', 18);
  for (let i = -8; i <= 8; i++) {
    const x = i * 0.141,
      y = 1.397 + 0.37 * x * x,
      z = 1.587 - 0.121 * x * x;
    boss(m, x, y, z, 0.096, 0.117, 0.093, [red, bone, gold, crimson][(i + 8) % 4], 8);
    for (const s of signs) boss(m, x + s * 0.031, y + 0.018, z + 0.086, 0.018, 0.024, 0.012, black, 5);
    boss(m, x, y - 0.136, z, 0.057, 0.061, 0.048, brass, 6);
  }
  face(m);
  // Curved blade with a bright cutting edge and a round trophy in the other hand.
  limb([-1.816, 3.565, 1.352], [-1.463, 4.08, 1.352], 0.044, 0.053, brass);
  const blade: V[] = [
    [-1.599, 3.941, 1.373],
    [-1.29, 4.451, 1.362],
    [-0.993, 4.981, 1.365],
    [-0.884, 5.262, 1.373],
  ];
  const back: V[] = [
    [-1.777, 4.076, 1.37],
    [-1.489, 4.639, 1.37],
    [-1.348, 5.155, 1.37],
    [-0.884, 5.262, 1.373],
  ];
  for (let j = 0; j < 3; j++) m.quad(blade[j], blade[j + 1], back[j + 1], back[j], black);
  chain(m, blade, 0.029, bone);
  chain(m, back, 0.024, '#a8c5c6');
  limb([-1.86, 4.109, 1.396], [-1.458, 3.847, 1.396], 0.041, 0.035, gold);
  boss(m, 1.525, 4.154, 1.119, 0.371, 0.392, 0.109, bone, 18);
  boss(m, 1.525, 4.154, 1.227, 0.316, 0.337, 0.113, shadow, 18);
  for (const s of signs) boss(m, 1.525 + s * 0.119, 4.184, 1.333, 0.046, 0.054, 0.025, bone);
  boss(m, 1.525, 4.014, 1.336, 0.116, 0.058, 0.023, red);
  for (const s of signs) {
    limb([s * 1.11, 2.385, 1.48], [s * 0.289, 2.716, 1.829], 0.195, 0.157, '#293040');
    limb([s * 0.558, 2.609, 1.719], [s * 0.471, 2.647, 1.754], 0.192, 0.187, gold);
    for (let j = 0; j < 5; j++)
      boss(m, s * (0.64 + j * 0.108), 2.971 - 0.124 * j, 1.61, 0.061, 0.067, 0.043, brass, 6);
  }
  boss(m, -0.202, 2.847, 1.899, 0.229, 0.099, 0.088, '#ea8192');
  boss(m, 0.247, 2.937, 1.911, 0.148, 0.161, 0.114, crimson);
  chain(
    m,
    [
      [0.218, 3.073, 2.008],
      [0.387, 2.952, 2.013],
      [0.432, 2.456, 1.937],
      [0.513, 2.102, 1.92],
      [0.363, 1.875, 1.901],
    ],
    0.048,
    bone,
  );
  for (const s of signs) {
    for (let i = 0; i < 35; i++) {
      const t = i / 34,
        x = s * 1.374 * Math.sin(t * pi * 0.43);
      m.crown(
        x,
        1.913 + 2.51 * t * t,
        1.961 - 0.418 * t,
        0.079 + 0.01 * Math.cos(i * 17),
        i % 4 ? saffron : gold,
      );
    }
    for (let i = 0; i < 15; i++)
      m.crown(s * (0.043 + i * 0.043), 3.051 + 0.294 * (i / 14) ** 2, 1.677, 0.05, i % 3 ? gold : red);
  }
}

export function bhairavMesh() {
  const m = villageMesh(true);
  surround(m);
  figure(m);
  return m.vertices();
}

export function lamp(m: VillageMesh, x: number, z: number, stone = false) {
  const metal = stone ? rim : brass,
    edge = stone ? '#968b78' : gold;
  turn(
    m,
    x,
    0,
    z,
    0.328,
    [
      [0.082, 0.323, metal],
      [0.17, 0.114, edge],
      [0.109, 0.076, metal],
      [1.47, 0.046, metal],
      [0.22, 0.002, edge],
    ],
    10,
  );
  for (let j = 0; j < 3; j++) {
    const y = 0.647 + 0.438 * j,
      r = 0.38 - j * 0.051;
    turn(
      m,
      x,
      y,
      z,
      0.081,
      [
        [0.071, 0.149, edge],
        [0.057, 0.083, metal],
        [0.077, r, metal],
        [0.036, r, edge],
        [0.002, 0, metal],
      ],
      12,
    );
    if (!stone)
      for (let k = 0; k < 8; k++) {
        const u = x + 0.88 * r * Math.sin((k * pi) / 4),
          v = z + 0.88 * r * Math.cos((k * pi) / 4);
        m.tri([u - 0.026, y + 0.244, v], [u + 0.026, y + 0.244, v], [u, y + 0.329, v], '#ffbe54');
      }
  }
}
export function offeringsMesh() {
  const m = villageMesh(true);
  trishul(m, -4.51, 1.4);
  for (const s of signs) {
    lamp(m, 4.25 * s, 2.88);
    const a = s * 2.29;
    for (const k of signs) m.box(a + k * 1.23, 0, 4.38, 0.064, 1.03, 0.076, black);
    for (let j = 0; j < 3; j++) {
      const y = 0.451 + j * 0.287,
        z = 4.65 - j * 0.27;
      m.box(a, y - 0.07, z, 2.71, 0.069, 0.28, black, rim);
      for (const k of signs) m.box(a + k * 1.23, y - 0.14, z, 0.054, 0.08, 0.74, black);
      for (let i = -6; i <= 6; i++) {
        const x = a + i * 0.195;
        turn(
          m,
          x,
          y,
          z,
          0.065,
          [
            [0.059, 0.026, brass],
            [0.046, 0.083, gold],
            [0.018, 0, brass],
          ],
          7,
        );
        m.branch([x, y + 0.123, z], [x + 0.021, y + 0.23, z], 0.032, 0, '#fff4bf');
      }
    }
    for (let i = 0; i < 45; i++) {
      const x = s * (0.32 + 1.96 * Math.sin(i * 53) ** 2),
        z = 2.04 + 0.96 * Math.cos(123 * i) ** 2;
      m.tri(
        [x - 0.027, 0.016, z],
        [x + 0.023, 0.018, z + 0.036],
        [x, 0.021, z - 0.04],
        i % 3 ? saffron : red,
      );
    }
    for (let i = 0; i < 6; i++)
      turn(
        m,
        s * (0.22 + i * 0.332),
        0.18,
        1.933,
        0.049,
        [
          [0.089, 0.131, brass],
          [0.013, 0, i % 2 ? red : gold],
        ],
        9,
      );
  }
  flowerStand(m, -6.61, 1.7, 0);
  for (const s of signs)
    for (const t of signs) m.box(6.61 + s * 1.32, 0, 1.7 + t * 0.85, 0.044, 2.38, 0.044, black);
  for (let j = -6; j <= 6; j++)
    m.box(6.61 + j * 0.23, 2.28, 1.7, 0.23, 0.128, 2, j % 2 ? '#eee6d8' : '#3279b6');
  m.box(6.61, 0, 2.08, 2.72, 0.72, 1, '#164984', blue);
  flowers(m, 6.61, 0.87, true);
  for (let j = 0; j < 6; j++) powder(m, 5.59 + j * 0.408, 0.72, 2.248, j);
  return m.vertices();
}
