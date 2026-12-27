import { villageMesh, type V } from '../lounge/mesh';
import { letters } from './shops';
const blue = '#187fc4',
  navy = '#21395e',
  glass = '#233249',
  cream = '#f1e4c7',
  light = '#fff4bf',
  steel = '#9caeba';
const sides = [-1, 1];

export function station() {
  const m = villageMesh(true);
  m.box(0, 0, -9, 40, 0.1, 18, '#b09b84');
  // Three attached bays, including the recessed central stairs.
  for (const s of sides) {
    const x = s * 12.19;
    m.box(x, 0.1, -11, 15.52, 15.99, 12, cream);
    for (let j = -2; j <= 2; j++) {
      m.box(x + j * 2.86, 1, -4.96, 2.33, 14, 0.31, glass);
      for (let i = 0; i < 4; i++) m.box(x + j * 2.86, i * 3.45 + 1.47, -4.76, 2.23, 0.071, 0.17, steel);
    }
    for (let i = 0; i <= 4; i++)
      m.box(x, i * 3.51 + 1.27, -4.92, 15.58, 0.34, 1.45, s > 0 ? cream : '#395980');
    for (let j = -2; j <= 2; j++) m.box(x - 1.43 + j * 2.86, 1, -4.76, 0.35, 14, 0.52, cream);
    m.box(x, 16.03, -11, 15.89, 0.47, 12.36, navy);
    m.branch([x, 16.48, -10], [x, 18.31, -10], 1.19, 1.19, blue);
    m.branch([x, 18.31, -10], [x, 18.56, -10], 1.19, 0.15, navy);
    m.box(x, 3.55, -4, 12.31, 1.31, 0.36, navy);
    letters(m, s > 0 ? 'TRAFFIC POLICE' : 'POLICE OFFICE', 3.88, -3.79, 0.63, light, x);
    m.box(s * 12.12, 0.1, -0.8, 15.73, 1.54, 0.5, cream);
    m.box(s * 12.12, 1.61, -0.8, 15.76, 0.18, 0.58, blue);
    for (let i = 0; i < 29; i++) m.box(s * (4.65 + i * 0.53), 1.79, -0.8, 0.073, 1.14, 0.11, navy);
    m.box(s * 12.12, 2.75, -0.8, 15.76, 0.061, 0.11, blue);
    m.box(s * 4.44, 0, -0.72, 0.86, 3.76, 0.99, '#d69d61');
    m.box(s * 4.44, 3.69, -0.72, 1.06, 0.29, 1.17, navy);
    m.crown(s * 4.44, 4.14, -0.72, 0.25, light);
    m.box(s * 2, 0.08, -0.86, 3.98, 2.16, 0.16, blue);
    m.box(s * 2, 0.62, -0.75, 3.91, 0.71, 0.12, '#9fc3d6');
    for (let i = 0; i < 12; i++) {
      const u = (i + 0.5) / 3;
      m.box(s * u, 1.95, -0.86, 0.332, 1.33 - 0.065 * u * u, 0.2, blue);
    }
  }
  m.box(0, 0.12, -12, 9, 15.01, 9, glass);
  for (let i = 1; i <= 4; i++) {
    m.box(0, i * 3.69, -6.6, 9.66, 0.42, 5.82, '#baab95');
    for (const x of [-4, 0, 4]) m.box(x, i * 3.69 - 3.41, -4.07, 0.4, 3.41, 0.5, cream);
    for (let j = 0; j < 4; j++) m.box(0, i * 3.69 + 0.53 + j * 0.27, -3.71, 9, 0.08, 0.073, steel);
  }
  m.box(0, 5.33, -3.1, 11, 1.98, 0.49, navy);
  letters(m, 'TRAFFIC POLICE', 6.12, -2.82, 0.58, light);
  letters(m, 'DURBAR MARG', 5.57, -2.82, 0.31, light);
  letters(m, 'POLICE', 2.28, -0.74, 0.51, light);
  m.box(-7, 0.12, -1.84, 3.66, 3.62, 3.12, cream);
  m.box(-7, 1.19, -0.18, 3.22, 2.12, 0.24, glass);
  m.box(-7, 3.59, -1.64, 4.1, 0.3, 3.92, blue);
  return m.vertices();
}

export function officer(traffic: boolean) {
  const m = villageMesh(true),
    shirt = traffic ? '#b3daed' : '#3d6598',
    skin = '#a86545';
  for (const s of sides) {
    m.branch([s * 0.17, 0.11, 0], [s * 0.11, 0.94, 0], 0.082, 0.121, navy);
    m.box(0.17 * s, 0.02, 0.066, 0.19, 0.12, 0.33, '#171e26');
    const elbow: V = [s * 0.34, 1.11, 0.09];
    m.branch([0.214 * s, 1.41, 0], elbow, 0.113, 0.087, shirt);
    const hand: V = traffic && s > 0 ? [0.59, 1.46, 0.18] : [s * 0.25, 0.88, 0.19];
    m.branch(elbow, hand, 0.084, 0.061, shirt);
    m.crown(...hand, 0.089, skin);
  }
  m.branch([0, 0.84, 0], [0, 1.46, 0], 0.21, 0.266, shirt);
  m.branch([0, 0.89, 0], [0, 0.986, 0], 0.231, 0.231, glass);
  m.box(0, 0.92, 0.229, 0.092, 0.057, 0.041, '#e4bc5e');
  if (traffic) m.branch([-0.14, 0.99, 0.17], [0.158, 1.46, 0.19], 0.041, 0.041, cream);
  m.crown(0, 1.647, 0, 0.209, skin);
  for (const s of sides) m.crown(0.073 * s, 1.66, 0.181, 0.02, glass);
  m.branch([0, 1.73, 0], [0, 1.86, 0], 0.202, 0.23, traffic ? cream : navy);
  m.branch([0, 1.86, 0], [0, 1.91, 0], 0.23, 0.008, traffic ? cream : navy);
  m.box(0, 1.733, 0.19, 0.33, 0.034, 0.25, glass);
  m.crown(0, 1.811, 0.219, 0.045, '#ffbe54');
  return m.vertices();
}
