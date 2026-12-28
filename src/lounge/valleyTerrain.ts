import { gate, marketLevel, mountainFloor, roadCenter, stopZ, tunnelZ } from './foothills';
import { villageMesh, type V, type VillageMesh } from './mesh';

export function skyBox() {
  const m = villageMesh();
  m.box(0, -110, 0, 220, 220, 220, '#ffffff');
  return m.vertices();
}

// The portal's inner arch is open all the way to a dark back wall behind the bus.
function tunnel(m: VillageMesh) {
  const z = 0,
    x = 0;
  const world = ([u, h, v]: V): V => [roadCenter + v, h, tunnelZ - u];
  const box: VillageMesh['box'] = (u, h, v, w, t, d, c) => m.box(roadCenter + v, h, tunnelZ - u, d, t, w, c);
  const quad: VillageMesh['quad'] = (a, b, c, d, t) => m.quad(world(a), world(b), world(c), world(d), t);
  const tri: VillageMesh['tri'] = (a, b, c, t) => m.tri(world(a), world(b), world(c), t);
  const at = (i: number, r: number, d = 0): V => [
    x + d,
    1.6 + r * Math.sin((i * Math.PI) / 19),
    z + r * Math.cos((i * Math.PI) / 19),
  ];
  box(x - 5.95, 0, z, 0.2, 5, 6.4, '#171a24');
  box(x - 2.7, -0.2, z, 6, 0.2, 7, '#443f41');
  for (const side of [-1, 1]) {
    box(x - 3, 0, z + side * 3.5, 6, 1.65, 0.6, '#443e3a');
    for (let i = 0; i < 4; i++)
      box(x, 0.4 * i, z + side * 3.56, 1, 0.39, 0.85, i % 2 ? '#b5a28b' : '#96897c');
    box(x + 0.5, 1.39, z + side * 3.56, 0.18, 0.5, 0.29, '#584633');
    box(x + 0.61, 1.44, z + side * 3.56, 0.11, 0.35, 0.17, '#ffdf75');
  }
  for (let i = 0; i < 19; i++) {
    const stone = i === 9 ? '#ddaf6a' : i % 2 ? '#978673' : '#c0b19c';
    quad(at(i, 3.15), at(i + 1, 3.15), at(i + 1, 3.15, -6), at(i, 3.15, -6), '#363339');
    quad(at(i, 3.15, 0.51), at(i + 0.98, 3.15, 0.51), at(i + 0.98, 4, 0.51), at(i, 4, 0.51), stone);
    quad(at(i, 3.15), at(i + 1, 3.15), at(i + 1, 3.15, 0.51), at(i, 3.15, 0.51), '#5f5249');
    tri(at(i, 3.7), at(i + 1, 3.7), [x - 2, 9, z + Math.cos(i) * 0.5], '#665e51');
    const crest = (k: number): V => [
      x - 3 - Math.sin(k),
      10 + 2 * Math.sin(k * 0.51),
      z + 12 * Math.cos((k * Math.PI) / 19),
    ];
    quad(at(i, 3.7), at(i + 1, 3.7), crest(i + 1), crest(i), i % 3 ? '#607047' : '#74834a');
  }
  for (const s of [-1, 1])
    quad(
      [x, 0, z + s * 3.75],
      [x, 1.6, z + s * 3.75],
      [x - 3, 10, z + s * 12],
      [x - 4, -1, z + s * 12],
      '#657348',
    );
}

export function valleyTerrain(m: VillageMesh, rand: () => number) {
  const { tri, quad, box, crown, branch } = m;
  const greens = ['#b6bb57', '#a1b352', '#c6ad58', '#8ca34f', '#d1bc6c', '#9baf58'];
  // Extra samples along the curved risers, sparse quads on the flat market square.
  const cols = [-70, ...Array.from({ length: 301 }, (_, i) => -61 + i * 0.5), 99];
  const rows = [-66, ...Array.from({ length: 107 }, (_, i) => -58 + i * 0.5), 0, 1, 21, 41, 60, 72];
  const point = (x: number, z: number): V => [
    x,
    mountainFloor(x, z) -
      0.018 -
      (Math.abs(x - gate.x) < gate.half && z <= gate.foot && z >= gate.z ? 0.22 : 0),
    z,
  ];
  for (let i = 1; i < cols.length; i++)
    for (let j = 1; j < rows.length; j++) {
      const l = cols[i - 1],
        r = cols[i],
        f = rows[j - 1],
        n = rows[j];

      const a = point(l, n),
        b = point(r, n),
        c = point(r, f),
        d = point(l, f);
      const lower = f >= gate.foot;
      const bench = lower ? Math.round(a[1] / 0.8) : Math.round((a[1] - marketLevel) / 0.92);
      const farm = lower ? f < -6 && Math.abs(l - gate.x) > 7 : l < -3;
      const bank = d[1] - a[1] > 0.17;
      const beds = ['#bfa576', '#d7b87a', '#a8ac63', '#c8aa6b', '#bda15e'];
      const shade = lower
        ? farm
          ? beds[bench]
          : Math.abs(l - gate.x) < 12
            ? '#c3a87c'
            : '#b0ab74'
        : farm
          ? greens[Math.abs(bench) % 6]
          : '#849e52';
      quad(a, b, c, d, bank ? '#855d3e' : shade);
      if (!farm || f < -55) continue;
      if (bank && rand() < (lower ? 0.54 : 0.26))
        crown(l, a[1] + 0.07, n, 0.13 + rand() * 0.17, rand() < 0.5 ? '#918675' : '#756953');
      if (!bank && j % 2 === 0 && i % 18 !== 0 && (!lower || bench % 2 === 0)) {
        quad(
          [l, a[1] + 0.04, n],
          [r, b[1] + 0.04, n],
          [r, b[1] + 0.04, n - 0.08],
          [l, a[1] + 0.04, n - 0.08],
          '#89934c',
        );
      }
    }
  // Rolling pine ridges. Shared cross sections leave no gaps between faces.
  function ridge(length: number, point: (u: number, v: number) => V) {
    let last: V[] = [];
    for (let i = 0; i <= length; i++) {
      const section = Array.from({ length: 6 }, (_, j) => {
        const [x,y,z] = point(i, j / 5);
        const ripple = Math.sin(i * 1.72 + j * 2.5) + .6 * Math.cos(i * .51 - j);
        return [x + .58 * ripple, y + .83 * ripple, z - .73 * ripple] as V;
      });
      if (i)
        for (let j = 0; j < 5; j++) {
          const a = last[j],
            b = section[j],
            c = section[j + 1],
            d = last[j + 1];
          tri(a, b, c, j > 2 ? '#48645a' : '#637946');
          tri(a, c, d, j > 2 ? '#537160' : '#758452');
        }
      last = section;
    }
  }
  const wave = (u: number) => 4 * Math.sin(0.23 * u) + 2 * Math.cos(0.48 * u) + 1.1 * Math.sin(1.8 * u);
  ridge(105, (u, v) => [
    u * 2 - 83,
    -2 + v * (20 + wave(u) + 7 * Math.sin(u * 0.154)),
    -55 - 22 * v + Math.sin(u) * 2,
  ]);
  ridge(85, (u, v) => [-61 - 17 * v + Math.sin(u), -2 + v * (19 + wave(u)), 2 * u - 75]);
  ridge(85, (u, v) => [89 + 18 * v, -2 + v * (23 + wave(u)), 2 * u - 75]);
  ridge(95, (u, v) => [
    2 * u - 82,
    -2 + v * (16 + wave(u) + 8 * Math.abs(Math.sin((u - 44) * 0.064))),
    66 + v * 19 + Math.sin(u) * 1.8,
  ]);
  function pine(x: number, y: number, z: number, h: number) {
    box(x, y - 0.32, z, h * 0.061, h * 0.86, h * 0.061, '#624532');
    const tone = rand() > 0.5 ? ['#254f43', '#346449', '#497850'] : ['#30523e', '#466a44', '#668641'];
    for (let j = 0; j < 3; j++) {
      const base = y + h * (0.16 + 0.2 * j),
        r = h * (0.23 - 0.042 * j);
      const edge = (k: number): V => [
        x + r * Math.cos((k * Math.PI) / 3),
        base + 0.07 * (k % 2),
        z + r * Math.sin((k * Math.PI) / 3),
      ];
      for (let k = 0; k < 6; k++) tri(edge(k), [x, base + 0.46 * h, z], edge(k + 1), tone[j]);
    }
  }
  for (let i = 0; i < 220; i++) {
    const x = i < 90 ? -60 + rand() * 114 : i < 170 ? 19 + rand() * 31 : -60 + rand() * 8;
    const z = i < 90 ? -56 + rand() * 7 : i < 170 ? -52 + rand() * 25 : -51 + rand() * 47;
    pine(x, mountainFloor(x, z), z, 2 + rand() * 6);
  }
  for (let i = 0; i < 180; i++) {
    const x = gate.x + (i % 2 ? 1 : -1) * (6 + rand() * 8),
      z = -48 + rand() * 20;
    const y = mountainFloor(x, z);
    if (i % 2 || z < -43)
      crown(
        x,
        y + 0.12,
        z,
        0.19 + rand() * 0.68,
        ['#5e7940', '#3c6845', '#85a344', '#566d39'][Math.floor(rand() * 4)],
      );
  }
  for (let i = 0; i < 1450; i++) {
    const x = -51 + rand() * 94,
      z = -54 + rand() * 27;
    if (Math.abs(x - gate.x) < 5.6) continue;
    const y = mountainFloor(x, z),
      h = 0.09 + rand() * 0.19;
    for (const s of [-1, 1])
      tri([x - 0.08, y - 0.05, z], [x + 0.08, y - 0.05, z], [x + s * 0.13, y + h, z + 0.03], '#607c3b');
    if (i % 4 === 0)
      tri([x - 0.07, y + h, z], [x, y + h + 0.12, z], [x + 0.084, y + h, z], i % 12 ? '#ffbf38' : '#fff1cc');
  }
  for (let i = 0; i < 240; i++) {
    const x = -60 + rand() * 146,
      z = 47 + rand() * 10;
    if (Math.abs(x - roadCenter) > 10) pine(x, 0, z, 2 + rand() * 6);
  }
  // Gravel road descends between the curved beds and fans out into a turning bay.
  const at = (dx: number, z: number): V => [roadCenter + dx, mountainFloor(roadCenter + dx, z) + 0.036, z];
  for (let z = -25; z < 64; z++) {
    const edge = (v: number) => (v <= -16 ? 7 : Math.max(3.15, 7 - (v + 16) * 0.32));
    for (const s of [-1, 1]) {
      const a = s * edge(z),
        b = s * edge(z + 1);
      quad(at(0, z), at(a, z), at(b, z + 1), at(0, z + 1), '#998575');
      quad(at(a, z), at(a + s * 0.32, z), at(b + s * 0.32, z + 1), at(b, z + 1), '#d1b894');
      if (z > 0) quad(at(s * 1.23, z), at(s * 1.88, z), at(s * 1.88, z + 1), at(s * 1.23, z + 1), '#aa9481');
    }
  }
  for (let j = 0; j < 480; j++) {
    const s = j % 2 ? 1 : -1,
      x = roadCenter + s * (4 + rand() * 10),
      z = 3 + rand() * 49;
    const r = rand() * 0.082 + 0.03;
    tri([x - r, 0, z], [x + r, 0, z], [x, 0.09, z + 0.055], j % 3 ? '#96815f' : '#907347');
  }
  const y = marketLevel,
    x = roadCenter + 4.6,
    z = stopZ - 3.6;
  for (const i of [-2, 2]) box(x + i, y, z, 0.15, 2.56, 0.15, '#633a2a');
  box(x, y + 2.55, z, 4.62, 0.16, 2.16, '#25666c');
  for (let j = 0; j < 20; j++) box(x - 2.2 + j * 0.23, y + 2.7, z, 0.05, 0.046, 2.15, '#529397');
  box(x, y + 0.42, z, 4.17, 0.17, 0.6, '#885230');
  for (let j = 0; j < 5; j++) box(x, y + 0.61 + j * 0.17, z - 0.28, 4.1, 0.14, 0.06, '#a76a41');
  for (const i of [-1.86, 1.86]) box(x + i, y, z, 0.13, 0.44, 0.51, '#633a2a');
  tunnel(m);
}
