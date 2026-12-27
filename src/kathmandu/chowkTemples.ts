import { villageMesh, type VillageMesh, type V } from '../lounge/mesh';
import { arch, facade, faces, relief, turn } from './chaityas';
import { elevation, finial, signs } from './templeCarving';

const white = '#fff9ec',
  vermilion = '#ac3436',
  timber = '#452226',
  basalt = '#393437',
  ash = '#605957',
  gold = '#edb859';

export function redPavilion() {
  const m = villageMesh(true);
  for (let j = 0; j < 4; j++) {
    const w = 8.18 - j * 0.86,
      y = j * 0.465;
    m.box(0, y, 0, w, 0.465, w, j % 2 ? '#ad3736' : '#9a292b', '#ccaa8e');
    m.box(0, y + 0.409, 0, w + 0.025, 0.054, w + 0.025, '#ddbea4');
    m.box(0, y, w / 2 + 0.17, 1.04, 0.231, 0.35, vermilion, '#e0b69a');
  }
  m.box(0, 1.84, 0, 5.68, 0.115, 5.68, timber);
  m.box(0, 1.95, 0, 3.48, 2.33, 3.48, '#912027');
  m.box(0, 4.09, 0, 5.67, 0.22, 5.67, timber);
  m.box(0, 5.12, 0, 3.28, 1.04, 3.28, white);
  for (const [y, w] of [
    [5.18, 3.48],
    [5.98, 3.46],
    [6.09, 3.76],
    [6.23, 3.32],
    [6.35, 3.47],
  ])
    m.box(0, y, 0, w, 0.14, w, white);
  for (const side of faces) {
    const { box, at } = elevation(m, side);
    box(0, 1.95, 1.75, 1.14, 2.01, 0.09, timber);
    for (let i = -4; i <= 4; i++) box(i * 0.108, 2, 1.83, 0.096, 1.82, 0.045, '#301f23');
    box(0, 5.41, 1.65, 0.49, 0.47, 0.06, vermilion);
    box(0, 5.49, 1.69, 0.27, 0.28, 0.04, timber);
    for (let i = -8; i <= 8; i++) box(0.2 * i, 6.01, 1.76, 0.112, 0.105, 0.129, '#eadccb');
    for (let j = 0; j < 3; j++) {
      const u = (j - 1.5) * 1.72;
      box(u, 1.95, 2.58, 0.19, 2.29, 0.19, timber);
      for (const y of [2.12, 3.56, 3.71, 3.98]) box(u, y, 2.58, 0.245, 0.084, 0.247, '#692f29');
      box(u, 3.97, 2.58, 0.51, 0.14, 0.29, timber);
    }
    // Each course narrows toward the plaster drum. The folds hang below the tiles.
    const pt = (i: number, t: number, dy = 0): V =>
      at(i * (3.52 - 1.95 * t), 4.4 + 0.9 * t ** 1.5 + 0.16 * i ** 8 * (1 - t) + dy, 3.52 - 1.95 * t);
    for (let j = -32; j < 32; j++) {
      const a = j / 32,
        b = (j + 1) / 32;
      for (let k = 0; k < 5; k++)
        m.quad(
          pt(a, k / 5),
          pt(b, k / 5),
          pt(b, (k + 1) / 5),
          pt(a, (k + 1) / 5),
          ['#b46842', '#90472d', '#ac5333', '#a1573a'][Math.abs(j + 3 * k) % 4],
        );
      const hem = (n: number) => -0.29 + 0.052 * Math.cos(12 * n);
      m.quad(pt(a, 0), pt(b, 0), pt(b, 0, hem(b)), pt(a, 0, hem(a)), j % 2 ? '#871829' : '#b1343b');
      m.quad(
        pt(a, 0, hem(a)),
        pt(b, 0, hem(b)),
        pt(b, 0, hem(b) - 0.019),
        pt(a, 0, hem(a) - 0.019),
        '#ffe0c7',
      );
      m.quad(pt(a, 0, -0.11), pt(b, 0, -0.11), at(b * 2.68, 4.1, 2.68), at(a * 2.68, 4.1, 2.68), timber);
    }
    m.branch(pt(1, 0), pt(1, 1), 0.072, 0.042, white);
  }
  turn(
    m,
    0,
    6.49,
    0,
    1.21,
    [
      [0.39, 1.15, white],
      [0.32, 0.99, white],
      [0.26, 0.74, white],
      [0.16, 0.48, white],
      [0.08, 0.21, white],
    ],
    32,
  );
  finial(m, 0, 7.69, 0, 0.45, white);
  m.crown(0, 8.37, 0, 0.088, gold);
  return m.vertices();
}

function plant(m: VillageMesh, x: number, y: number, z: number, j: number) {
  turn(
    m,
    x,
    y,
    z,
    0.098,
    [
      [0.18, 0.152, '#a3432b'],
      [0.051, 0.165, '#cf6842'],
      [0, 0, timber],
    ],
    8,
  );
  for (let i = 0; i < 7; i++) {
    const a = i * 2.4 + j,
      h = 0.23 + 0.075 * Math.sin(i * 3 + j);
    const leaf = (r: number, t: number, k: number): V => [
      x + r * Math.sin(a + k),
      y + 0.22 + t,
      z + r * Math.cos(a + k),
    ];
    const l = leaf(0.089, h * 0.72, -0.49),
      r = leaf(0.089, h * 0.72, 0.49);
    m.quad(leaf(0, 0, 0), r, leaf(0.156, h, 0), l, ['#4e7135', '#769d37', '#344b2e', '#932f49'][j % 4]);
  }
}
export function stoneSanctum() {
  const m = villageMesh(true);
  for (let i = 0; i < 5; i++) {
    const w = 6.57 - 0.59 * i;
    m.box(0, 0.32 * i, 0, w, 0.32, w, '#524b4a', '#8d8072');
    m.box(0, 0.32 * i + 0.235, 0, w + 0.076, 0.08, w + 0.076, '#766c64', '#a19382');
    if (i < 4)
      for (const s of signs)
        for (const side of [0, 1]) {
          const at = facade(0, 0, side);
          for (let j = 0; j < 2; j++)
            plant(
              m,
              ...at(s * (0.97 + j * 0.69 + 0.12 * (i % 2)), 0.32 * (i + 1), w / 2 - 0.136),
              j + i + (s + 1),
            );
        }
  }
  m.box(0, 1.6, 0, 2, 2.01, 2, basalt);
  for (let j = 0; j < 5; j++)
    m.box(0, 3.47 + j * 0.109, 0, 3.91 + j * 0.178, 0.112, 3.91 + j * 0.178, j % 2 ? basalt : ash);
  m.box(0, 4.01, 0, 2.45, 1.77, 2.45, '#484242');
  for (const side of faces) {
    const { box, at } = elevation(m, side);
    arch(m, at, 0, 1.6, 1.016, 1.21, 1.83, gold);
    arch(m, at, 0, 1.6, 1.028, 1.11, 1.77, '#211b20');
    for (let j = 0; j < 3; j++) {
      const u = (j - 1.5) * 1.14;
      box(u, 1.6, 1.71, 0.239, 1.92, 0.239, basalt);
      for (const y of [1.61, 1.78, 3.11, 3.23]) box(u, y, 1.71, 0.31, 0.105, 0.31, ash);
      const edge = (i: number, d: number) =>
        at(u + 0.57 - 0.47 * Math.cos((i * Math.PI) / 12), 3.02 + 0.415 * Math.sin((i * Math.PI) / 12), d);
      for (let i = 0; i < 12; i++) {
        const a = edge(i, 1.84),
          b = edge(i + 1, 1.84);
        m.quad(a, b, [b[0], 3.49, b[2]], [a[0], 3.49, a[2]], basalt);
        m.quad(a, b, edge(i + 1, 1.58), edge(i, 1.58), j === 1 ? '#b17a34' : ash);
      }
    }
    box(0, 4.04, 1.37, 1.19, 1.36, 0.36, basalt);
    relief(m, at, 4.07, 1.56, 1.25, ash, gold);
    for (const s of signs) box(0.51 * s, 4.04, 1.62, 0.121, 1.25, 0.182, ash);
    box(0, 5.36, 1.38, 1.29, 0.136, 0.91, ash);
    finial(m, ...at(0, 5.49, 1.43), 0.48, basalt);
    const [x, y, z] = at(1.57, 4.01, 1.57);
    turn(
      m,
      x,
      y,
      z,
      0.414,
      [
        [0.13, 0.343, ash],
        [0.81, 0.301, basalt],
        [0.12, 0.46, ash],
        [0.345, 0.188, basalt],
      ],
      10,
    );
    finial(m, x, 5.4, z, 0.29, ash);
  }
  turn(
    m,
    0,
    5.64,
    0,
    1.46,
    [
      [0.13, 1.49, ash],
      [0.33, 1.29, basalt],
      [0.49, 1.04, '#534e4d'],
      [0.39, 0.58, ash],
      [0.08, 0.67, basalt],
      [0.16, 0.48, ash],
    ],
    16,
  );
  finial(m, 0, 7.2, 0, 0.79, basalt);
  return m.vertices();
}
