import { villageMesh, type V, type VillageMesh } from '../lounge/mesh';
import { arch, facade, faces, relief, turn } from './chaityas';
import { guardian } from './guardians';
import { filigree, tier } from './janbahalTemples';
import { elevation, finial, signs } from './templeCarving';
import { label } from './pasal';

const red = '#ac2119',
  wood = '#64251b',
  black = '#251b1b',
  gold = '#f6be51',
  brass = '#ae6727',
  gilt = '#ffe095',
  stone = '#89796b',
  cream = '#fff6cb';
const front = facade(0, 0, 0);

export function bell(m: VillageMesh, x: number, y: number, z: number, s: number) {
  m.branch([x, y, z], [x, y - 0.15 * s, z], 0.017 * s, 0.02 * s, brass);
  turn(
    m,
    x,
    y - 0.47 * s,
    z,
    0.19 * s,
    [
      [0.045 * s, 0.185 * s, gold],
      [0.065 * s, 0.124 * s, brass],
      [0.143 * s, 0.087 * s, gold],
      [0.061 * s, 0, gilt],
    ],
    10,
  );
  m.crown(x, y - 0.488 * s, z, 0.049 * s, black);
}

// The lower screen flares from the walls towards the soffit. Cut the
// crossing strips at the edges so the diamond pattern meets at each hip.
function screen(m: VillageMesh, side: number) {
  const { at } = elevation(m, side);
  for (const s of signs)
    for (let i = -10; i <= 10; i++) {
      const p = (t: number, dx: number) =>
        at((i * 0.1 + s * t * 0.18 + dx) * (2.04 + 0.82 * t), 2.35 + 0.62 * t, 2.04 + 0.82 * t);
      const end = Math.min(1, (1 - s * i * 0.1) / 0.18);
      if (end > 0)
        m.quad(p(0, -0.007), p(0, 0.007), p(end, 0.007), p(end, -0.007), s === 1 ? red : '#d45625');
    }
}

export function annapurnaTemple() {
  const m = villageMesh(true);
  m.box(0, 0, 0, 6.68, 0.12, 6.68, stone, '#c6bba6');
  m.box(0, 0.12, 0, 4.65, 0.39, 4.65, stone, '#b5a490');
  // eave, half-span, hip end, pitch rise, wall radius, bottom
  for (const [y, r, top, rise, b, start] of [
    [3.36, 3.94, 1.55, 0.94, 1.96, 0.49],
    [5.92, 2.75, 0.96, 0.71, 1.44, 4.04],
    [8.02, 1.73, 0.17, 0.59, 0.866, 6.42],
  ]) {
    const lower = start < 1;
    m.box(0, start, 0, 2 * b, y - start, 2 * b, wood);
    tier(m, y, r, top, rise, b);
    for (const side of faces) {
      const { box, at } = elevation(m, side);
      if (lower) screen(m, side);
      else {
        relief(m, at, start + 0.29, b + 0.025, 0.72, red, gold);
        for (const s of signs) {
          box(s * b * 0.69, start + 0.26, b + 0.02, 0.162, 0.76, 0.164, red);
          box(s * b * 0.69, start + 0.47, b + 0.11, 0.19, 0.18, 0.033, brass);
          m.crown(...at(s * b * 0.69, start + 0.56, b + 0.161), 0.097, gilt);
        }
      }
      for (const [j, c] of [black, red, brass, wood].entries())
        box(0, start + 0.085 * j, b + 0.035, 2 * b + 0.29, 0.085, 0.2 - j * 0.027, c);
      // Gilded brackets alternate with the darker structural rafters.
      for (let j = -3; j <= 3; j++) {
        const u = j * 0.282;
        const point = (t: number, w: number) =>
          at(u * (b + t * (r - b)) + w, y - 1.08 + 0.895 * t, b + 0.1 + t * (r - b - 0.32));
        m.quad(point(0, -0.047), point(0, 0.047), point(1, 0.106), point(1, -0.106), red);
        for (const s of signs) m.tri(point(0.21, 0), point(0.6, s * 0.152), point(0.91, s * 0.062), gold);
        m.crown(...point(0.77, 0), 0.062, '#fff4bf');
      }
      const n = Math.round(r * 3.42);
      for (let j = -n; j < n; j++) {
        const a = (j + 0.5) / n,
          x = a * r,
          h = y + 0.127 * a ** 12;
        filigree(m, at, x, h - 0.153, r + 0.012, 0.078, 0.063, gold, 0.025);
        m.tri(at(x - 0.037, h - 0.316, r), at(x + 0.037, h - 0.316, r), at(x, h - 0.418, r), gilt);
      }
      // Low string of coloured festival bulbs below the middle eave.
      if (y === 5.92) {
        const bulb = (i: number) => at(i * 0.232, 5.616 - 0.171 * (1 - (i / 11) ** 2), 2.792);
        for (let i = -11; i <= 11; i++) {
          if (i < 11) m.branch(bulb(i), bulb(i + 1), 0.009, 0.009, black);
          m.crown(...bulb(i), 0.043, ['#fff4bf', '#ffc3db', '#4d9fff', '#ffbe54'][(i + 11) % 4]);
        }
      }
      box(0, y - 0.079, r + 0.006, 2 * r - 0.35, 0.057, 0.047, brass, gold);
    }
  }
  // Gilt crest, framed by openwork loops above the uppermost hip.
  finial(m, 0, 8.55, 0, 0.923, gold);
  for (const side of faces) {
    const { at, box } = elevation(m, side);
    filigree(m, at, 0, 8.998, 0.408, 0.283, 0.391, brass, 0.051);
    filigree(m, at, 0, 8.998, 0.416, 0.231, 0.331, gilt, 0.023);
    for (const s of signs)
      m.branch(at(0.482 * s, 8.579, 0.35), at(0.067 * s, 9.874, 0.11), 0.037, 0.019, gold);
    for (let j = -4; j <= 4; j++) {
      const x = 0.445 * j;
      if (side === 0 && Math.abs(j) < 2) continue;
      box(x, 1.21, 1.989, 0.42, 0.91, 0.083, black);
      box(x, 0.643, 2.014, 0.387, 0.501, 0.116, red);
      for (const s of signs) {
        const u = x + s * 0.112;
        box(u, 1.29, 2.062, 0.047, 0.812, 0.061, red);
        box(u, 1.38, 2.087, 0.108, 0.233, 0.067, brass, gold);
        m.crown(...at(u, 1.637, 2.108), 0.065, gilt);
      }
    }
    for (const y of [1.176, 1.251, 2.099, 2.29])
      box(0, y, 2.066, 4.172, 0.065, 0.127, y === 1.251 ? gold : brass);
    for (const s of signs) {
      box(s * 1.94, 0.5, 2.015, 0.186, 1.83, 0.22, brass);
      for (let j = 0; j < 9; j++) box(s * 1.94, 0.58 + j * 0.203, 2.043, 0.237, 0.067, 0.245, gold);
    }
  }
  // The pataka follows the three projecting lips and ends below the last one.
  const path = [
    [8.98, 0.43],
    [8.11, 1.82],
    [6.02, 2.86],
    [3.47, 4.02],
    [2.86, 4.08],
  ];
  for (let i = 1; i < path.length; i++) {
    const [y, z] = path[i - 1],
      [h, d] = path[i];
    const p = (x: number, t: number): V => [x, y + t * (h - y), z + t * (d - z)];
    for (const s of signs) m.quad(p(0.056 * s, 0), p(0.169 * s, 0), p(0.169 * s, 1), p(0.056 * s, 1), gold);
    const count = Math.ceil((y - h) * 4);
    for (let j = 0; j < count; j++)
      m.quad(
        p(-0.155, j / count),
        p(0.155, j / count),
        p(0.155, (j + 0.26) / count),
        p(-0.155, (j + 0.26) / count),
        brass,
      );
  }
  filigree(m, front, 0, 2.893, 4.104, 0.174, 0.171, gold, 0.057);
  m.crown(0, 2.895, 4.105, 0.123, brass);
  bell(m, 0, 2.747, 4.101, 0.54);
  return m.vertices();
}

export function annapurnaGate() {
  const m = villageMesh(true);
  m.box(0, 0.12, 2.55, 1.7, 0.173, 1.27, stone);
  m.box(0, 0.29, 2.38, 1.66, 0.22, 0.79, '#baa18a');
  m.box(0, 0.508, 2.148, 1.512, 1.927, 0.137, black);
  arch(m, front, 0, 0.509, 2.231, 1.28, 1.956, red);
  for (let j = -4; j <= 4; j++) {
    const x = j * 0.134;
    m.box(x, 0.53, 2.28, 0.029, 1.74, 0.037, black);
    for (let k = 0; k < 3; k++)
      for (const s of signs) {
        const y = 0.56 + k * 0.561;
        m.branch([x, y, 2.312], [x + s * 0.113, y + 0.277, 2.312], 0.013, 0.014, black);
        m.branch([x + s * 0.113, y + 0.277, 2.312], [x, y + 0.554, 2.312], 0.014, 0.013, black);
      }
  }
  for (const s of signs) {
    for (let j = 0; j < 11; j++) {
      const t = j / 10;
      m.crown(
        s * (0.793 + 0.916 * t),
        2.271 - 0.259 * Math.sin(Math.PI * t),
        2.41,
        0.067,
        j % 3 ? gold : red,
      );
    }
  }
  m.box(0, 2.3, 2.24, 1.745, 0.32, 0.193, wood);
  label(m, 'अन्नपूर्णा', 0, 2.344, 2.342, 0.224, gilt);
  for (const s of signs) {
    const x = s * 0.737;
    m.branch([x, 0.51, 2.259], [x, 2.352, 2.259], 0.085, 0.087, gold);
    for (let j = 0; j < 14; j++) m.box(x, 0.54 + 0.125 * j, 2.257, 0.199, 0.046, 0.197, brass, gilt);
    m.box(s * 1.211, 0.12, 2.757, 0.77, 0.22, 0.9, wood, brass);
    arch(m, front, 2.044 * s, 0.12, 2.88, 0.607, 1.05, black);
    arch(m, front, 2.044 * s, 0.12, 2.897, 0.49, 0.94, '#4d4340');
    m.tri([s * 1.994, 2.16, 2.34], [s * 2.896, 2.891, 3.075], [s * 1.981, 2.857, 2.406], gold);
    bell(m, s * 2.613, 2.91, 3.062, 1.34);
    for (let j = 0; j < 9; j++) {
      const z = 2.8 - j * 0.692;
      m.box(2.792 * s, 0.12, z, 0.047, 0.94, 0.047, black);
    }
    for (const y of [0.41, 1.021]) {
      m.box(2.792 * s, y, 0, 0.066, 0.048, 5.68, '#88786a');
      m.box(s * 1.824, y, 2.8, 1.952, 0.058, 0.053, black);
    }
    m.box(s * 0.851, 0.122, 3.187, 0.069, 1.14, 0.068, red);
    m.crown(0.851 * s, 1.284, 3.187, 0.087, gold);
  }
  for (let j = -6; j <= 6; j++) m.box(j * 0.13, 0.299, 3.187, 0.024, 0.821, 0.041, red);
  m.box(0, 1.095, 3.187, 1.713, 0.052, 0.046, brass);
  // Metal collection cabinet and roadside no-parking plaque.
  m.box(-2.947, 0.12, 1.187, 0.693, 1.041, 1.184, '#554748');
  m.box(-2.943, 1.161, 1.187, 0.762, 0.098, 1.28, black);
  m.box(2.975, 0, 2.563, 0.045, 1.412, 0.062, black);
  m.box(2.975, 1.195, 2.563, 0.418, 0.44, 0.051, cream);
  filigree(m, front, 2.975, 1.418, 2.595, 0.156, 0.156, red, 0.028);
  m.box(2.932, 1.312, 2.598, 0.026, 0.189, 0.015, black);
  filigree(m, front, 2.982, 1.456, 2.6, 0.042, 0.046, black, 0.024);
  m.branch([2.858, 1.538, 2.621], [3.091, 1.291, 2.621], 0.017, 0.017, red);
  return m.vertices();
}

export function gildedLion() {
  const data = guardian('lion');
  for (let i = 0; i < data.length; i += 11) {
    for (let k = 0; k < 3; k++) data[i + k] *= 0.437;
    const r = data[i + 6];
    if (r > 0.23 && r < 0.5) data.set(r > 0.35 ? [0.93, 0.617, 0.186] : [0.51, 0.254, 0.069], i + 6);
  }
  return data;
}

export function companionTemple() {
  const m = villageMesh(true);
  m.box(0, 0, 0, 4.48, 0.194, 4.48, stone);
  m.box(0, 0.194, 0, 2.808, 2.744, 2.808, wood);
  m.box(0, 3.15, 0, 1.676, 1.56, 1.676, red);
  tier(m, 2.91, 2.517, 0.89, 0.583, 1.42, ['#7e8473', '#a2a493', '#8b9179']);
  tier(m, 4.855, 1.57, 0.138, 0.553, 0.85);
  finial(m, 0, 5.398, 0, 0.59);
  for (const side of faces) {
    const { at, box } = elevation(m, side);
    relief(m, at, 0.46, 1.414, 1.581, gold, gilt);
    for (let j = -10; j <= 10; j++) {
      box(j * 0.211, 0.19, 2.11, 0.036, 1.952, 0.042, red);
      if (j % 2 === 0) m.crown(...at(j * 0.211, 2.151, 2.11), 0.071, gold);
    }
    for (const y of [0.44, 1.102, 2.079]) box(0, y, 2.11, 4.29, 0.056, 0.065, red);
  }
  return m.vertices();
}
