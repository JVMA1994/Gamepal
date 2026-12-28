import { letters } from '../kathmandu/shops';
import { clinic } from './foothills';
import type { VillageMesh, V } from './mesh';
import type { CastLook } from '../character/model';
import { presets } from '../character/catalog';

export function healthCentre(m: VillageMesh) {
  const { x, z } = clinic;
  const stone = '#ddc9ab',
    frame = '#176568',
    wood = '#af6b37',
    glass = '#294452';
  const box: VillageMesh['box'] = (u, y, v, ...args) => m.box(x + u, y, z + v, ...args);
  const point = (u: number, y: number, v: number): V => [x + u, y, z + v];
  function roof(w: number, y: number, rise: number, near: number, far: number) {
    m.tri(point(-w, y, near), point(w, y, near), point(0, y + rise, near), stone);
    m.tri(point(-w, y, far), point(w, y, far), point(0, y + rise, far), stone);
    for (const s of [-1, 1]) {
      m.quad(
        point(0, y + rise, near),
        point(w * s, y, near),
        point(w * s, y, far),
        point(0, y + rise, far),
        frame,
      );
      m.branch(point(0, y + rise, near), point(w * s, y, near), 0.11, 0.11, '#714530');
      for (let i = 0; i < w * 3; i++) {
        const t = i / (w * 3);
        box(w * s * t, y + rise * (1 - t), (near + far) / 2, 0.044, 0.044, far - near, '#489090');
      }
    }
  }
  box(0, 0, 0, 12, 3.35, 5.4, stone);
  box(0, 0, 0, 12.1, 0.5, 5.5, '#8f877c');
  for (let i = 0; i < 10; i++)
    for (let j = 0; j < 15; j++)
      box(-5.6 + 0.8 * j, 0.52 + i * 0.28, -2.71, 0.79, 0.268, 0.04, (i + j) % 3 ? stone : '#cfbb9f');
  roof(6.4, 3.35, 1.85, -3.08, 3.08);
  roof(2.3, 2.85, 1.12, -4.36, -2.75);
  for (const s of [-1, 1]) {
    box(s * 1.89, 0, -3.98, 0.28, 2.88, 0.35, frame);
    box(s * 0.69, 0, -2.78, 1.37, 2.69, 0.11, wood);
    box(s * 0.69, 0.14, -2.86, 1.22, 2.46, 0.07, glass);
    box(s * 0.18, 1, -2.92, 0.075, 0.46, 0.06, '#ebc782');
    for (const a of [2.85, 4.83]) {
      box(s * a, 0.61, -2.78, 1.67, 2.32, 0.12, wood);
      box(s * a, 1.14, -2.88, 1.37, 1.55, 0.09, glass);
      for (let i = -2; i <= 2; i++) box(s * a + i * 0.28, 1.14, -2.94, 0.043, 1.55, 0.04, frame);
      box(s * a, 1.77, -2.97, 1.41, 0.07, 0.04, frame);
    }
  }
  box(0, 2.55, -4.32, 3.84, 0.59, 0.08, '#fff6de');
  const front = ([u, y, v]: V): V => point(-u, y, -v);
  letters(
    { ...m, quad: (a, b, c, d, t) => m.quad(front(a), front(b), front(c), front(d), t) },
    'EMERGENCY',
    2.69,
    4.37,
    0.32,
    '#aa3035',
  );
  for (const [w, h] of [
    [0.86, 0.25],
    [0.25, 0.86],
  ])
    box(0, 4.27 - h / 2, -3.14, w, h, 0.09, '#bf3233');
}

// The longer shifts follow the clear lane past the shops into the residential green.
const rounds = [
  [
    [36, 19],
    [40.8, 19],
  ],
  [
    [45, 18],
    [32, 17],
    [27, 17],
    [27, 6],
    [15, 6],
  ],
  [
    [38, 20],
    [36, 17],
    [27, 17],
    [27, 5],
    [15, 5],
    [-6, 5],
    [-6, 16],
  ],
  [
    [44, 19],
    [47, 16],
    [50, 16],
  ],
  [
    [43, 19],
    [49, 19],
    [49, 30],
    [34, 30],
  ],
  [
    [34, 19],
    [31, 16],
    [27, 16],
    [27, 5.5],
    [14, 5.5],
    [-6, 5.5],
    [-7, 22],
  ],
];
export const staff: CastLook[] = rounds.map((_, i) => ({
  ...presets[0].look,
  frame: i % 2 ? 'Male' : 'Female',
  build: 'Regular',
  height: i % 2 ? 174 : 166,
  outfit: i < 2 ? 'Lab coat' : 'Track suit',
  scrubs: i >= 2,
  fabric: ['#338bbb', '#2c68a1', '#167a76', '#206896', '#367ab9', '#15765b'][i],
  trim: '#f5fcfb',
  skin: ['#b7724c', '#d4915f', '#de996b', '#b37757', '#b26038', '#dc9165'][i],
  hair: i % 2 ? 'Buzz' : 'Ponytail',
  beard: i === 3 ? 'Moustache' : 'None',
  hat: 'None',
  earrings: 'None',
  necklace: 'None',
  glasses: 'None',
}));
export function roundsAt(clock: number) {
  return rounds.map((_, i) => medicAt(clock, i));
}
export function medicAt(clock: number, i: number) {
  const path = rounds[i];
  const lengths = path.slice(1).map(([x, z], k) => Math.hypot(x - path[k][0], z - path[k][1]));
  const length = lengths.reduce((a, b) => a + b);
  const phase = (clock * 1.07 + [0, 3, 18, 2, 4, 54][i]) % (2 * length);
  const back = phase > length;
  let d = back ? 2 * length - phase : phase,
    k = 0;
  while (k < lengths.length - 1 && d > lengths[k]) d -= lengths[k++];
  const [x, z] = path[k],
    dx = path[k + 1][0] - x,
    dz = path[k + 1][1] - z;
  return {
    x: x + (dx * d) / lengths[k],
    z: z + (dz * d) / lengths[k],
    yaw: Math.atan2(dx, dz) + (back ? Math.PI : 0),
    stride: 0.62 * Math.sin(clock * 7 + i),
  };
}
