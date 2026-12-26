import { villageMesh, type V } from '../lounge/mesh';
import { lathe, polar } from './temple';
import { tau } from './hill';

const gold = '#ffbd38',
  ochre = '#d78020',
  robe = '#d43e23',
  hair = '#1f3254';

export function buddha() {
  const m = villageMesh();
  function oval(x: number, y: number, z: number, w: number, h: number, d: number, color: string) {
    const at = (i: number, j: number): V => {
      const a = (i * tau) / 20,
        b = ((j - 5) * Math.PI) / 10;
      return [x + w * Math.cos(b) * Math.sin(a), y + h * Math.sin(b), z + d * Math.cos(b) * Math.cos(a)];
    };
    for (let j = 0; j < 10; j++)
      for (let i = 0; i < 20; i++) m.quad(at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1), color);
  }
  m.box(0, 0, 0, 3.45, 0.41, 2.2, '#685248');
  m.box(0, 0.41, 0, 3.2, 0.14, 2, '#335488');
  m.box(0, 0.55, -0.65, 3, 2.05, 0.4, '#fff6de');
  oval(0, 2.55, -0.65, 1.5, 1.7, 0.21, '#fff6de');
  oval(0, 2.17, -0.5, 1.3, 1.66, 0.24, '#347ab5');
  m.branch([0, 4.1, -0.65], [0, 4.7, -0.65], 0.24, 0.01, ochre);
  oval(0, 0.85, 0, 1.23, 0.33, 0.79, robe);
  for (const s of [-1, 1]) {
    oval(0.79 * s, 0.82, 0.46, 0.55, 0.25, 0.39, robe);
    m.branch([s * 0.87, 0.83, 0.55], [-0.45 * s, 1.04, 0.73], 0.213, 0.14, s > 0 ? '#ee542d' : robe);
    oval(-0.53 * s, 1.06, 0.74, 0.225, 0.099, 0.132, gold);
  }
  oval(0, 1.62, 0, 0.695, 0.89, 0.45, gold);
  oval(0, 1.35, 0, 0.66, 0.49, 0.48, robe);
  m.branch([0.52, 2.26, 0.17], [-0.47, 1.23, 0.34], 0.26, 0.18, robe);
  m.branch([0.57, 2.18, 0.025], [0.94, 1.45, 0.3], 0.211, 0.158, robe);
  m.branch([0.94, 1.45, 0.3], [0.32, 1.21, 0.66], 0.16, 0.12, robe);
  oval(0.125, 1.21, 0.695, 0.249, 0.094, 0.141, gold);
  m.branch([-0.54, 2.14, 0], [-0.78, 1.45, 0.39], 0.187, 0.145, gold);
  m.branch([-0.78, 1.45, 0.39], [-0.86, 0.99, 0.85], 0.146, 0.111, gold);
  oval(-0.86, 0.91, 0.869, 0.143, 0.183, 0.13, gold);
  for (let i = 0; i < 4; i++)
    m.branch([-0.97 + i * 0.069, 0.91, 0.96], [-0.97 + i * 0.069, 0.61, 0.99], 0.037, 0.028, gold);
  oval(0, 2.78, 0, 0.52, 0.64, 0.49, gold);
  oval(0, 3.19, -0.03, 0.54, 0.36, 0.485, hair);
  oval(0, 3.57, -0.06, 0.234, 0.215, 0.23, hair);
  m.crown(0, 3.78, -0.06, 0.084, gold);
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 11; j++) {
      const a = (j - 5) * 0.28;
      m.crown(
        (0.486 - 0.03 * i) * Math.sin(a),
        3.14 + 0.11 * i,
        (0.44 - 0.026 * i) * Math.cos(a),
        0.084,
        hair,
      );
    }
  for (const s of [-1, 1]) {
    oval(0.513 * s, 2.65, -0.02, 0.09, 0.301, 0.101, gold);
    for (let i = 0; i < 8; i++) {
      const at = (t: number, dy: number): V => [
        s * (0.09 + 0.27 * t),
        2.77 + dy - 0.041 * Math.sin(t * Math.PI) + 0.04 * t,
        0.49 - 0.145 * t,
      ];
      for (const y of [0, 0.117]) m.branch(at(i / 8, y), at((i + 1) / 8, y), 0.014, 0.013, '#492827');
    }
    m.branch([0, 2.47, 0.46], [s * 0.116, 2.49, 0.428], 0.021, 0.006, '#9d3222');
  }
  m.crown(0, 2.958, 0.467, 0.031, robe);
  m.branch([0, 2.79, 0.458], [0, 2.598, 0.486], 0.021, 0.067, ochre);
  return m.vertices();
}

export function vajra() {
  const m = villageMesh(true);
  lathe(m, 0, 1.33, [
    [0.08, 1.33, '#7f776a'],
    [0.12, 1.193, '#b4a793'],
    [0.185, 1.21, '#385d53'],
    [0.645, 1.21, '#1d5054'],
    [0.68, 1.245, '#69a184'],
    [0.71, 1.24, '#592c24'],
    [0.854, 1.382, '#b6482b'],
    [0.94, 1.365, '#843423'],
    [0.998, 1.272, '#ba8056'],
    [1.044, 1.162, '#8c4c29'],
    [1.105, 1.155, ochre],
    [1.172, 1.064, gold],
    [1.172, 0, '#ffdb62'],
  ]);
  for (let j = 0; j < 72; j++) {
    const a = (j * tau) / 72;
    m.quad(
      polar(a, 0.72, 1.262),
      polar(a + 0.062, 0.72, 1.262),
      polar(a + 0.074, 0.858, 1.392),
      polar(a + 0.04, 0.914, 1.388),
      '#dc6540',
    );
    m.quad(
      polar(a, 1.052, 1.169),
      polar(a + 0.043, 1.052, 1.169),
      polar(a + 0.041, 1.17, 1.076),
      polar(a, 1.17, 1.076),
      '#ffd963',
    );
    if (j % 4) continue;
    const tint = j % 8 ? '#deb470' : '#7ab894';
    const pt = (u: number, y: number) => polar(a + u, y, 1.212);
    m.branch(pt(-0.095, 0.382), pt(0.048, 0.382), 0.064, 0.073, tint);
    m.branch(pt(0.045, 0.385), pt(0.087, 0.491), 0.054, 0.043, tint);
    m.crown(...pt(0.109, 0.49), 0.064, tint);
    for (const x of [-0.079, 0.047]) m.branch(pt(x, 0.365), pt(x - 0.013, 0.229), 0.029, 0.018, tint);
    m.branch(pt(-0.082, 0.375), pt(-0.143, 0.466), 0.024, 0.011, tint);
  }
  for (const s of [-1, 1]) {
    const at = (x: number): V => [s * x, 1.722, 0];
    m.branch(at(0), at(0.657), 0.129, 0.163, ochre);
    m.branch(at(0.61), at(1.864), 0.199, 0.012, gold);
    for (let j = 0; j < 6; j++) {
      const a = ((j + 0.5) * tau) / 6;
      const tip = (v: number): V => {
        const r = 0.565 * Math.sin(Math.PI * v) ** 0.72;
        return [s * (0.466 + 1.365 * v), 1.722 + r * Math.sin(a), r * Math.cos(a)];
      };
      for (let i = 0; i < 10; i++)
        m.branch(
          tip(i / 10),
          tip((i + 1) / 10),
          0.082 - i * 0.0054,
          0.081 - i * 0.0054,
          j % 2 ? gold : '#ffd34c',
        );
      m.crown(...tip(0.3), 0.094, gold);
    }
    for (const x of [0.194, 0.299, 0.428, 0.508])
      m.branch(at(x), at(x + 0.089), x * 0.521, 0.09 + x * 0.444, x === 0.428 ? ochre : gold);
  }
  m.crown(0, 1.722, 0, 0.241, '#ffdc62');
  return m.vertices();
}

export function macaque() {
  const m = villageMesh(true);
  const fur = '#925e40',
    face = '#e5a16f',
    dark = '#402629';
  m.crown(0, 0.27, 0, 0.29, fur);
  m.branch([0, 0.18, 0], [0, 0.64, 0.12], 0.196, 0.16, fur);
  m.crown(0, 0.69, 0.14, 0.23, fur);
  m.crown(0, 0.68, 0.268, 0.164, face);
  m.crown(0, 0.609, 0.353, 0.098, '#c67857');
  for (const side of [-1, 1]) {
    m.crown(side * 0.194, 0.68, 0.15, 0.072, face);
    m.crown(side * 0.066, 0.704, 0.401, 0.029, dark);
    m.branch([side * 0.148, 0.49, 0.114], [side * 0.174, 0.1, 0.335], 0.073, 0.045, fur);
    m.crown(side * 0.176, 0.072, 0.37, 0.064, dark);
    m.crown(side * 0.188, 0.135, 0.05, 0.158, fur);
    m.branch([side * 0.212, 0.127, 0.13], [side * 0.248, 0.054, 0.26], 0.07, 0.045, dark);
  }
  const tail: V[] = [
    [0, 0.21, -0.14],
    [0.2, 0.19, -0.4],
    [0.48, 0.21, -0.38],
    [0.64, 0.29, -0.21],
    [0.65, 0.42, -0.115],
  ];
  for (let i = 1; i < tail.length; i++) m.branch(tail[i - 1], tail[i], 0.047, 0.04, fur);
  return m.vertices();
}
