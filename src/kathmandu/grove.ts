import { villageMesh, type V } from '../lounge/mesh';
import { flights, rise } from './ascent';

const seed = (i: number) => Math.abs(Math.sin(i * 1.312 + 2.92) * 4782.07) % 1;
const slopes = [0, 2, 6, 11, 19, 29, 43];
function bank(f: (typeof flights)[number], s: number, end: boolean, offset: number): V {
  const h = (f.first + (end ? f.count : 0)) * rise;
  const width = end ? f.nextWidth : f.width;
  const x = f.x + (end ? f.shift : 0) + s * (width + offset);
  const d = end ? f.next : f.start;
  const y =
    h -
    0.28 -
    Math.min(
      h + 0.5,
      offset * (0.14 + 0.008 * offset) + Math.min(offset, 5) * 0.28 * Math.sin(d * 0.127 + s),
    );
  // Taper the hillside down behind the park retaining wall, including tree roots.
  const cut = s > 0 ? Math.min(1, Math.max(0, (x - 9) / 5), Math.max(0, (59 - d) / 14)) : 0;
  return [x, y - Math.max(0, y + 0.1) * cut, -d];
}
export function hillside() {
  const m = villageMesh(true);
  for (const f of flights)
    for (const s of [-1, 1]) {
      for (let i = 1; i < slopes.length; i++) {
        const a = slopes[i - 1],
          b = slopes[i];
        m.quad(
          bank(f, s, false, a),
          bank(f, s, false, b),
          bank(f, s, true, b),
          bank(f, s, true, a),
          '#978057',
        );
      }
    }
  return m.vertices();
}

// Plant on the same triangulated banks. The buried roots cover changes of grade.
export const grove = flights.slice(0, 31).flatMap((f) =>
  [-1, 1].flatMap((s) => {
    const k = f.index * 12 + 3 * s;
    const offsets = [3 + seed(k) * 2, 7 + seed(k + 1) * 3, 13 + seed(k + 2) * 4, 21 + seed(k + 3) * 9];
    return offsets.map((r, i) => {
      const distance = i === 0 && [1, 2, 27, 28, 30].includes(f.index) ? r + 3 : r;
      const a = bank(f, s, false, distance),
        b = bank(f, s, true, distance);
      const t = 0.12 + seed(k + i + 5) * 0.65;
      return {
        x: a[0] + (b[0] - a[0]) * t,
        y: a[1] + (b[1] - a[1]) * t,
        z: a[2] + (b[2] - a[2]) * t,
        size: 0.83 + seed(k + i + 7) * 0.68,
        angle: seed(k - i) * 6.28,
        type: (f.index + i + s + 3) % 3,
      };
    });
  }),
);

export function broadleaf(type: number, distant: boolean) {
  const m = villageMesh(true);
  const bark = ['#684738', '#817160', '#514032', '#61463f', '#5b4234'][type];
  const leaves = [
    ['#345634', '#4f733a', '#678c42'],
    ['#274930', '#456b37', '#78944a'],
    ['#315036', '#4c783e', '#86a34e'],
    ['#815699', '#ab79c6', '#cf9bde'],
    ['#367444', '#497737', '#a73235'],
  ][type];
  const fork: V = [0.18, 3.47, 0];
  m.branch([0, -1.8, 0], fork, 0.308, 0.184, bark);
  m.branch(fork, [-0.29, 7.32, 0.43], 0.202, 0.066, bark);
  for (let i = 0; i < 7; i++) {
    const a = i * 2.4 + type;
    const r = 2.4 - 0.184 * i;
    const x = r * Math.cos(a),
      z = r * Math.sin(a),
      y = 5.2 + 0.47 * i;
    const joint: V = [0.63 * x, y - 1, 0.67 * z];
    if (!distant) {
      m.branch([0, 3.18 + i * 0.49, 0.063 * i], joint, 0.113, 0.069, bark);
      m.branch(joint, [x, y, z], 0.074, 0.032, bark);
      m.branch([0.025, 0.66, 0], [x * 0.38, -0.66, z * 0.38], 0.152, 0.043, bark);
    }
    m.crown(x, y, z, distant ? 1.94 : 1.42, leaves[i < 4 ? 0 : 1]);
    if (distant) continue;
    for (let j = 0; j < 6; j++) {
      const b = j * 2.4 + a;
      const u = x + 1.06 * Math.cos(b),
        v = z + 1.12 * Math.sin(b),
        h = y + 0.946 * seed(i * 8 + j) - 0.24;
      m.crown(u, h, v, 0.66 + seed(i + j) * 0.53, leaves[j % 3]);
      for (let l = 0; l < 9; l++) {
        const phase = l * 2.4 + b;
        const tx = u + 0.77 * Math.cos(phase),
          tz = v + 0.84 * Math.sin(phase),
          ty = h + 0.81 * seed(l + j) - 0.44;
        m.tri(
          [tx - 0.16, ty, tz],
          [tx, ty + 0.24, tz + 0.16],
          [tx + 0.14, ty + 0.12, tz - 0.16],
          type === 4 ? '#e7423e' : leaves[l % 3],
        );
      }
    }
  }
  return m.vertices();
}

// Rooftops seen over the trees from the upper flights, beyond street detail range.
export function valleyRoofs() {
  const m = villageMesh(true);
  const plaster = ['#b47960', '#b99576', '#e7d6be', '#b9aaa1', '#edbb8f'];
  for (const s of [-1, 1]) {
    for (let i = 0; i < 35; i++) {
      for (let j = 0; j < 4; j++) {
        const k = i * 8 + j + 2 * s;
        const x = s * (18 + j * 9 + seed(k));
        const z = 20 + i * 9;
        const h = 6 + seed(k + 38) * 8;
        m.box(x, 0, z, 8, h, 8, plaster[(i + j) % plaster.length], '#bca997');
        m.box(x - 1, h, z + 1, 4, 1.7, 4, '#ba8060', '#ead9c7');
        for (let level = 2; level < h - 1; level += 3) m.box(x, level, z - 4, 6.5, 1.21, 0.12, '#655759');
      }
    }
  }
  return m.vertices();
}
