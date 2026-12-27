import { villageMesh, type V } from '../lounge/mesh';
import { letters } from '../kathmandu/shops';
import { sectors, radial, rings } from '../games/darts/board';

export function cabinet(number: number) {
  const m = villageMesh(true),
    gold = '#e3ad5e',
    ink = '#151720',
    ivory = '#fff4bf',
    wood = '#763d22';
  // Local +z faces into the room. The wall is 0.4 m behind the board.
  m.box(0, 0.75, -0.29, 1.53, 2.34, 0.14, wood);
  m.box(0, 0.8, -0.21, 1.45, 2.24, 0.04, gold);
  m.box(0, 0.84, -0.18, 1.37, 2.16, 0.06, '#0d3231');
  m.box(0, 2.99, -0.1, 1.57, 0.12, 0.46, wood);
  m.box(0, 2.94, 0.085, 1.34, 0.055, 0.07, ivory);
  letters(m, 'DARTS  ' + number, 2.58, -0.14, 0.148, ivory);
  m.box(0, 0.015, 1.32, 1.65, 0.009, 2.66, '#175044');
  for (const side of [-1, 1]) {
    m.box(side * 0.78, 0.027, 1.32, 0.018, 0.01, 2.64, gold);
    m.box(side * 0.61, 1.23, -0.12, 0.025, 1.04, 0.03, gold);
  }
  m.box(0, 0.028, 2.35, 1.55, 0.028, 0.04, ivory);
  const dot = (i: number, r: number, z: number): V => {
    const p = radial(i, r * 0.00225);
    return [p.x, 1.73 + p.y, z];
  };
  const black = '#11141b',
    cream = '#ffeaca',
    red = '#eb253f',
    green = '#00af6c';
  for (let i = 0; i < 20; i++) {
    const base = i % 2 ? cream : black,
      band = i % 2 ? green : red;
    for (let k = 0; k < 3; k++) {
      const a = i - 0.5 + k / 3,
        b = a + 1 / 3;
      let prev = 0;
      [...rings, 221, 226].forEach((r, j) => {
        const color = [red, green, base, band, base, band, ink, gold][j];
        if (j === 0) m.tri(dot(a, 0, 0), dot(b, r, 0), dot(a, r, 0), color);
        else m.quad(dot(a, prev, 0), dot(b, prev, 0), dot(b, r, 0), dot(a, r, 0), color);
        prev = r;
      });
      m.quad(dot(a, 226, 0), dot(b, 226, 0), dot(b, 226, -0.15), dot(a, 226, -0.15), ink);
    }
    const [x, y] = dot(i, 196, 0);
    letters(m, String(sectors[i]), y - 0.025, 0.004, 0.05, ivory, x);
  }
  return m.vertices();
}
export function pubDart() {
  const m = villageMesh();
  m.branch([0, 0, -0.17], [0, 0, -0.03], 0.009, 0.015, '#ffc26a');
  m.branch([0, 0, -0.03], [0, 0, 0], 0.009, 0.001, '#eeeeff');
  for (const s of [-1, 1]) {
    m.tri([0, 0, -0.08], [s * 0.039, 0, -0.16], [0, 0, -0.18], '#ff4566');
    m.tri([0, 0, -0.08], [0, s * 0.039, -0.16], [0, 0, -0.18], '#ffbe54');
  }
  return m.vertices();
}
