import { villageMesh, type V } from '../lounge/mesh';
import { faces, facade } from './chaityas';

const ivory = '#f3ede1',
  gold = '#edac31',
  brass = '#99531b',
  ash = '#665f5a',
  dark = '#352e30';
const sides = [-1, 1];

export function steppedTemple() {
  const m = villageMesh(true);
  for (let k = 0; k < 3; k++) {
    const w = 5.5 - k * 0.34;
    m.box(0, k * 0.22, 0, w, 0.22, w, '#763929', '#ac6651');
  }
  let y = 0.66;
  for (let j = 0; j < 5; j++) {
    const w = 4.55 - j * 0.727,
      h = 1.28 - j * 0.115;
    m.box(0, y, 0, w, h, w, ivory);
    for (const i of faces) {
      const at = facade(0, 0, i),
        count = Math.min(3, 5 - j);
      for (let k = 0; k < count; k++) {
        const x = ((k + 0.5 - count / 2) * w) / count,
          r = h * 0.242,
          b = y + h * 0.134;
        const p = (u: number, v: number, z = 0.009) => at(x + r * u, b + h * v, w / 2 + z);
        m.quad(p(-1, 0), p(1, 0), p(1, 0.47), p(-1, 0.47), dark);
        m.tri(p(-1, 0.47), p(1, 0.47), p(0, 0.71), dark);
        m.tri(p(-0.45, 0, 0.016), p(0, 0, 0.02), p(0, 0.54, 0.02), '#918271');
        m.tri(p(0, 0, 0.02), p(0.45, 0, 0.016), p(0, 0.54, 0.02), '#c5b396');
        m.quad(p(-1.1, -0.035, 0.02), p(1.1, -0.035, 0.02), p(1.1, 0, 0.025), p(-1.1, 0, 0.025), '#b4a492');
      }
      const edge = (s: number, t: number) =>
        at(s * (w * 0.5 + t * 0.216), y + h + t * 0.127, w * 0.5 + t * 0.216);
      m.quad(edge(-1, 0), edge(1, 0), edge(1, 1), edge(-1, 1), '#c4bcb0');
    }
    m.box(0, y + h + 0.126, 0, w + 0.44, 0.098, w + 0.44, '#fffaf2');
    y += h + 0.224;
  }
  m.branch([0, y, 0], [0, y + 0.34, 0], 0.77, 0.61, ivory);
  m.branch([0, y + 0.34, 0], [0, y + 0.58, 0], 0.61, 0.25, ivory);
  for (let i = 0; i < 8; i++)
    m.branch(
      [0, y + 0.58 + i * 0.12, 0],
      [0, y + 0.7 + i * 0.12, 0],
      0.28 - i * 0.034,
      0.218 - i * 0.031,
      i % 2 ? gold : '#ffce54',
    );
  return m.vertices();
}

// Freestanding bronzes and stone carvings. The pointed aureole is open on both sides.
export function sculpture(finish: 'gold' | 'stone' | 'standing') {
  const m = villageMesh(true),
    gilded = finish === 'gold',
    standing = finish === 'standing';
  const body = gilded ? gold : ash,
    edge = gilded ? brass : '#494343',
    light = gilded ? '#ffd767' : '#898077';
  const base = standing ? 0.39 : 0.79;
  m.box(0, 0, 0, 1.18, 0.11, 1.18, '#968877');
  m.box(0, 0.11, 0, 1, base - 0.21, 1, ash);
  m.box(0, base - 0.1, 0, 1.16, 0.1, 1.16, '#9f9382', '#c2b094');
  for (const i of faces)
    for (let j = -5; j <= 5; j++)
      m.box(...facade(0, 0, i)(j * 0.092, 0.114, 0.51), 0.062, 0.07, 0.062, '#b3a493');
  m.branch([0, base, 0], [0, base + 0.087, 0], 0.48, 0.42, edge);
  m.branch([0, base + 0.087, 0], [0, base + 0.09, 0], 0.42, 0, light);
  const y = base + (standing ? 0.85 : 0.25);
  const pt = (x: number, h: number, z: number): V => [x, y + h, z];
  for (const s of sides) {
    if (standing) {
      m.branch(pt(0.096 * s, 0, 0), pt(0.13 * s, -0.37, 0.038), 0.114, 0.074, body);
      m.branch(pt(0.13 * s, -0.37, 0.038), pt(0.135 * s, -0.71, 0.038), 0.079, 0.048, body);
      m.box(0.135 * s, base + 0.09, 0.088, 0.109, 0.069, 0.193, edge);
    } else {
      m.branch(pt(0, 0, 0), pt(0.359 * s, -0.03, 0.18), 0.144, 0.111, body);
      m.branch(pt(0.359 * s, -0.03, 0.18), pt(-0.154 * s, 0.012, 0.237), 0.111, 0.071, light);
      m.crown(...pt(-0.154 * s, 0.012, 0.237), 0.081, body);
    }
    if (finish !== 'stone') {
      const arc = (t: number) =>
        pt(
          s * (0.354 + 0.2 * Math.sin(t * Math.PI) - 0.354 * t ** 5),
          base - y + 0.08 + t * (y - base + 1.1),
          -0.18,
        );
      for (let k = 0; k < 16; k++)
        m.branch(arc(k / 16), arc((k + 1) / 16), 0.047, 0.049, k % 2 ? edge : body);
    }
  }
  m.branch(pt(0, -0.041, 0), pt(0, 0.21, 0), 0.185, 0.138, edge);
  m.branch(pt(0, 0.21, 0), pt(0, 0.5, 0), 0.138, 0.212, body);
  m.branch(pt(0, 0.5, 0), pt(0, 0.592, 0), 0.212, 0.087, body);
  m.branch(pt(0, 0.57, 0), pt(0, 0.666, 0), 0.082, 0.081, body);
  m.branch(pt(0, 0.62, 0.015), pt(0, 0.796, 0), 0.095, 0.149, body);
  m.crown(...pt(0, 0.793, 0), 0.166, edge);
  m.crown(...pt(0, 0.929, 0), 0.076, body);
  for (const s of sides) {
    const elbow = pt(0.29 * s, 0.258, 0.07),
      hand = s < 0 ? pt(-0.29, standing ? -0.015 : 0.023, 0.22) : pt(0.04, 0.285, 0.204);
    m.branch(pt(0.159 * s, 0.49, 0), elbow, 0.088, 0.062, body);
    m.branch(elbow, hand, 0.064, 0.046, light);
    m.crown(...hand, 0.058, body);
    m.branch(pt(0.141 * s, 0.774, 0), pt(0.137 * s, 0.63, 0.012), 0.033, 0.018, body);
    m.branch(pt(0.026 * s, 0.738, 0.134), pt(0.094 * s, 0.747, 0.091), 0.008, 0.012, dark);
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      m.crown(
        ...pt(0.155 * s * t, 0.173 + 0.36 * t * t, 0.212 - 0.054 * t),
        0.033,
        i % 3 ? '#f48012' : '#e03817',
      );
    }
  }
  m.branch(pt(0, 0.746, 0.124), pt(0, 0.692, 0.154), 0.012, 0.026, light);
  m.crown(...pt(0, 0.78, 0.146), 0.021, '#ee421c');
  m.branch(pt(-0.035, 0.667, 0.119), pt(0.035, 0.667, 0.119), 0.009, 0.009, edge);
  for (let j = 0; j < 8; j++)
    m.crown(0.43 * Math.cos(j * 2.4), base + 0.015, 0.5, 0.023, j % 2 ? '#d93418' : '#ffb21c');
  return m.vertices();
}
