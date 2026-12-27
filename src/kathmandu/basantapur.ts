import { villageMesh, type VillageMesh, type V } from '../lounge/mesh';
import { roof, house } from './district';
import { streetBlocks, squareX, squareZ, otherMonuments, buildings, stalls } from './oldTown';
import { letters } from './shops';

const beam = '#48201c',
  brick = '#b45639',
  slate = '#423235',
  gilt = '#e79a32',
  light = '#fff4bf',
  sand = '#e2b788',
  ink = '#231a22',
  red = '#b71820';
const sides = [-1, 1];
const tau = 2 * Math.PI;
// A carved frame with projecting sill, grille and a brass diamond.
function lattice(
  m: VillageMesh,
  x: number,
  y: number,
  z: number,
  s: number,
  w: number,
  h: number,
  side: boolean,
) {
  const box = (u: number, v: number, t: number, a: number, b: number, c: number, color: string) =>
    side ? m.box(x + t * s, y + v, z + u, c, b, a, color) : m.box(x + u, y + v, z + t * s, a, b, c, color);
  box(0, 0, 0, w, h, 0.32, beam);
  box(0, 0.12, 0.17, w - 0.16, h - 0.22, 0.04, ink);
  for (const k of sides) box(k * w * 0.39, 0.1, 0.21, 0.1, h - 0.14, 0.08, '#9c5436');
  for (let i = -2; i <= 2; i++) box(w * 0.128 * i, 0.17, 0.21, 0.045, h - 0.29, 0.05, '#915235');
  box(0, h * 0.54, 0.23, w - 0.21, 0.07, 0.06, beam);
  box(0, h * 0.51, 0.255, 0.128, 0.14, 0.068, gilt);
  box(0, h, 0.11, w + 0.38, 0.14, 0.64, beam);
  box(0, h + 0.14, 0.12, w + 0.52, 0.09, 0.67, '#a26337');
  box(0, -0.09, 0.1, w + 0.2, 0.15, 0.53, beam);
}

// Bent hips, raised corners, strips of tiles, gold fascia and projecting rafters.
export function pagodaRoof(
  m: VillageMesh,
  x: number,
  y: number,
  z: number,
  r: number,
  h: number,
  color: string,
  valance = false,
) {
  for (const s of sides)
    for (const side of [false, true]) {
      const at = (k: number, t: number, off = 0): V => {
        const reach = r * (1 - 0.62 * t),
          u = k * reach * s;
        const height = y + off + h * (0.46 * t + 0.54 * t * t) + 0.082 * r * k ** 6 * (1 - t);
        return side ? [x + s * reach, height, z + u] : [x + u, height, z + s * reach];
      };
      for (let j = -10; j < 10; j++) {
        const a = j / 10,
          b = a + 0.1;
        for (let i = 0; i < 4; i++) {
          const t = i / 4,
            next = t + 0.25;
          m.quad(
            at(a, t),
            at(b, t),
            at(b, next),
            at(a, next),
            j % 2 ? color : color === gilt ? '#ffbe54' : '#7c3926',
          );
          m.quad(
            at(a, t, 0.011),
            at(a + 0.009, t, 0.011),
            at(a + 0.009, next, 0.011),
            at(a, next, 0.011),
            color === gilt ? light : valance ? '#ad7553' : '#cc7350',
          );
        }
        m.quad(
          at(a, 0),
          at(b, 0),
          at(b, 0, -0.16),
          at(a, 0, -0.16),
          valance ? (j % 2 ? '#a3201b' : '#da4936') : gilt,
        );
        if (valance) m.quad(at(a, 0, -0.16), at(b, 0, -0.16), at(b, 0, -0.19), at(a, 0, -0.19), gilt);
        m.quad(at(a, 0, -0.16), at(b, 0, -0.16), at(b, 0.65, -0.46), at(a, 0.65, -0.46), beam);
        if (j % 2 === 0) {
          m.branch(at(a, 0, -0.15), at(a, 0, -0.42), 0.012, 0.026, gilt);
          m.branch(at(a, 0, -0.41), at(a, 0, -0.55), 0.035, 0.092, gilt);
        }
      }
      for (let i = 0; i < 4; i++)
        m.branch(at(1, i / 4, 0.052), at(1, (i + 1) / 4, 0.052), 0.068, 0.075, gilt);
      m.branch(at(1, 0), at(1.036, 0, 0.43), 0.13, 0.013, gilt);
    }
  m.box(x, y + h - 0.16, z, r * 0.77, 0.2, r * 0.77, color);
}
export function pinnacle(m: VillageMesh, x: number, y: number, z: number, scale: number) {
  let low = 0.48;
  for (const [height, width] of [
    [0.28, 0.6],
    [0.4, 0.19],
    [0.37, 0.43],
    [0.44, 0.105],
    [0.16, 0.31],
    [0.82, 0.001],
  ]) {
    m.branch([x, y, z], [x, y + height * scale, z], low * scale, width * scale, gilt);
    low = width;
    y += height * scale;
  }
}
function talejuTemple(m: VillageMesh, [x, z, width, , tiers, steps, rise]: number[]) {
  const setback = 0.34;
  let y = 0.075;
  for (let j = 0; j < steps; j++) {
    const w = width - 2 * j * setback;
    const course = (u: number, v: number, a: number, d: number) => {
      m.box(u, y, v, a, rise, d, j % 2 ? brick : '#a34731');
      m.box(u, y + rise - 0.084, v, a + 0.025, 0.084, d + 0.025, j % 2 ? '#935543' : '#db9464');
    };
    course(x, z, w, w);
    y += rise;
  }

  // Small corner shrines on the lower terraces.
  for (const s of sides)
    for (const t of sides) {
      const a = x + s * 7.45,
        b = z + t * 7.45;
      m.box(a, 2.1, b, 1.56, 2.61, 1.56, brick);
      m.box(a, 3, b + t * 0.79, 0.84, 1.62, 0.082, beam);
      roof(m, a, 4.71, b, 2.79, 2.79, 0.88, slate);
      pinnacle(m, a, 5.62, b, 0.44);
    }
  const base = width / 2 - (steps - 1) * setback;
  for (let j = 0; j < tiers; j++) {
    const r = base * (1 - j * 0.24),
      h = j === 0 ? 5.12 : 3.1;
    const body = r * (j ? 0.67 : 0.74);
    m.box(x, y, z, body * 2, h, body * 2, j === 0 ? brick : beam);

    for (const s of sides)
      for (const side of [false, true]) {
        const at = (u: number, v: number, t: number): V =>
          side ? [x + s * t, y + v, z + u] : [x + u, y + v, z + s * t];
        for (let k = -3; k <= 3; k++) {
          const a = (k * body) / 3;
          if (!j && k % 3 === 0) {
            m.box(...at(a, 0, body), 0.234, h, 0.234, beam);
            m.box(...at(a, h - 0.44, body), 0.35, 0.24, 0.35, gilt);
          }

          const p = at(a, h * 0.48, body),
            q = at(a * 1.26, h, r * 1.11);
          m.branch(p, q, 0.081, 0.119, beam);
          m.branch(
            at(a, h * 0.69, body * 0.59 + r * 0.48),
            at(a * 1.24, h - 0.1, r * 1.105),
            0.073,
            0.048,
            red,
          );
        }

        for (let i = -1; i <= 1; i++) {
          const [a, b, c] = at(i * body * 0.63, j ? 0.24 : 0.12, body);
          lattice(m, a, b, c, s, Math.min(1.65, body * 0.48), j ? 1.22 : i === 0 ? 2.72 : 2.02, side);
        }
      }
    y += h;
    const radius = r * 1.227,
      riseRoof = radius * 0.42;
    pagodaRoof(m, x, y, z, radius, riseRoof, j === tiers - 1 ? gilt : '#a84c2d');
    y += riseRoof;
  }
  pinnacle(m, x, y, z, 1.62);
}
function palace(m: VillageMesh, [x, z, w, d]: number[]) {
  const tower = x === 98 && z === 64,
    levels = tower ? 9 : 3;
  let y = 0.075;
  for (let j = 0; j < levels; j++) {
    const h = tower ? 2.44 : 3.12;
    const width = tower ? w - (j > 6 ? 3 : j > 3 ? 1.67 : 0) : w,
      depth = tower ? width : d;
    m.box(x, y, z, width, h, depth, brick);
    m.box(x, y, z, width + 0.18, 0.24, depth + 0.18, beam);
    for (const side of [false, true]) {
      const n = Math.floor((side ? depth : width) / 3) | 1;
      for (let k = -Math.floor(n / 2); k <= Math.floor(n / 2); k++) {
        const a = x + (side ? (tower ? width : -width) / 2 : (k * width) / n),
          b = z + (side ? (k * depth) / n : -depth / 2);
        const door = !j && !k && !side;
        if (x === 35 && z === 134 && !j && !side) continue;
        lattice(
          m,
          a,
          y + (door ? 0.24 : 0.53),
          b,
          tower && side ? 1 : -1,
          door ? 2.52 : 1.91,
          door ? 2.62 : 1.52,
          side,
        );
        if (door) {
          for (const s of sides) {
            m.box(
              a + (side ? -0.28 : s * 1.03),
              y + 0.25,
              b + (side ? s * 1.03 : -0.28),
              0.15,
              2.55,
              0.15,
              gilt,
            );
            m.crown(a + (side ? -0.28 : s * 1.35), y + 0.54, b + (side ? s * 1.35 : -0.28), 0.33, '#bdb4a7');
          }
          m.crown(a - (side ? 0.35 : 0), y + 2.62, b - (side ? 0 : 0.35), 0.37, gilt);
        }
      }
    }
    y += h;
    if (tower && j === levels - 1) {
      pagodaRoof(m, x, y, z, width * 0.79, 2.51, '#9c4830');
      y += 2.14;
    } else if (j === levels - 1 || (tower && (j === 3 || j === 6))) {
      roof(m, x, y, z, width + 2.68, depth + 2.68, 1.86, tower ? '#984226' : slate);
      y += 1.47;
    }
  }
  if (tower) pinnacle(m, x, y + 0.37, z, 0.95);
}
export function squareMesh() {
  const m = villageMesh(true);
  for (const site of otherMonuments) talejuTemple(m, site);
  for (const b of buildings) {
    palace(m, b);
    if (b[0] === 29)
      for (const x of [20.6, 23.4, 26.2, 29, 31.8, 34.6, 37.4])
        for (const y of [0.6, 3.9, 7.1])
          if (y > 4 || Math.abs(x - 23) > 2) lattice(m, x, y, 105, 1, 1.91, 1.63, false);
    if (b[0] === 35) {
      const [x, z, width, depth] = b;
      const count = Math.round(depth / 2.8);
      for (let k = 0; k < count; k++)
        for (const y of [0.34, 3.7, 6.72])
          lattice(
            m,
            x + width / 2,
            y,
            z + ((k + 0.5) / count - 0.5) * depth,
            1,
            1.91,
            y < 1 ? 2.44 : 1.63,
            true,
          );
    }
  }
  // The gilded portal is on the brick court beyond the white lane wing.
  for (const s of sides) {
    m.box(23 + s * 1.6, 0.075, 105.52, 0.42, 3.9, 0.56, gilt);
    m.box(23 + s * 1.6, 0.18, 105.52, 0.52, 0.31, 0.64, beam);
    m.box(23 + s * 1.6, 3.36, 105.52, 0.64, 0.29, 0.72, light);
  }
  m.box(23, 0.075, 105.29, 3.25, 3.85, 0.34, beam);
  roof(m, 23, 3.94, 105.54, 5.63, 2.36, 1.06, gilt);
  for (let i = -4; i <= 4; i++) m.crown(23 + i * 0.52, 3.74, 106.51, 0.106, light);
  for (const [i, [x, z]] of stalls.entries()) {
    m.box(x, 0.075, z, 3, 0.77, 1.8, beam);
    for (const s of sides) m.box(x + s * 1.32, 0.8, z, 0.1, 1.64, 0.1, beam);
    for (let j = 0; j < 8; j++) {
      m.box(x + (j - 3.5) * 0.41, 2.42, z, 0.41, 0.15, 2.23, j % 2 ? sand : [red, '#077c87', gilt][i % 3]);
      for (let k = -1; k <= 1; k++)
        m.crown(x + (j - 3.5) * 0.34, 0.96, z + k * 0.47, 0.21, [red, '#339652', '#fea927'][(i + 4 + k) % 3]);
    }
  }
  return m.vertices();
}

// Each frontage is a reusable house, facing the nearest lane. Keep both riverbanks free.
export const houses: { x: number; z: number; angle: number; style: number }[] = [];
function row(x: number, z: number, n: number, angle: number) {
  for (let i = 0; i < n; i++) {
    const style = Math.floor(3 + 3 * Math.sin(56.23 * x + z * 32 + i * 83.45)) % 6;
    houses.push({
      x: x + (angle % Math.PI === 0 ? i * 9 : 0),
      z: z + (angle % Math.PI === 0 ? 0 : i * 9),
      angle,
      style,
    });
  }
}
// Connections from Durbar Marg to the old river crossing and Tengal.
row(24, 80, 4, 0);
row(28, 100, 1, Math.PI);
row(55, 89, 3, -Math.PI / 2);
for (const x of [35, 55]) row(x, 134, 3, x === 35 ? Math.PI / 2 : -Math.PI / 2);
row(25, 161, 2, 0);
row(58, 161, 10, 0);
row(25, 179, 14, Math.PI);
// Homes face the water on either side of the two crossings.
row(65, 103, 2, 0);
row(119, 104, 3, 0);
row(165, 102, 6, 0);
row(65, 135, 9, Math.PI);
row(166, 135, 6, Math.PI);
row(170, 145, 6, Math.PI);
const firstSquareHouse = houses.length;
// A continuous shop row opposite the puppet temple. The break at z 170
// on the north edge is the original entrance from Yatkha Road.
row(38, 196.5, 8, Math.PI);
row(28.5, 178.5, 2, Math.PI / 2);
row(113.5, 158.5, 4, -Math.PI / 2);
row(122.5, 158.5, 3, -Math.PI / 2);
row(131.5, 158.5, 2, -Math.PI / 2);
row(140.5, 158.5, 1, -Math.PI / 2);
row(108.5, 33.5, 5, 0);
row(48.5, 108.5, 1, 0);
row(-41, 99.5, 7, Math.PI / 2);
row(-31.5, 159.5, 7, Math.PI);
row(-31.5, 90.5, 9, 0);
for (const h of houses.slice(firstSquareHouse)) {
  h.x += squareX;
  h.z += squareZ;
}
export function laneMesh() {
  const m = villageMesh(true);
  for (const [x, z, u, v] of streetBlocks) {
    m.box((x + u) / 2, -0.94, (v + z) / 2, u - x, 1.015, v - z, '#a26956');
  }
  // Sunken river and stone embankments under the timber-railed crossing.
  m.box(141, -1, 165, 257, 0.91, 320, '#937962');
  m.box(119, -0.9, 118, 186, 0.859, 17, '#238b93');
  for (let i = 0; i < 177; i++) {
    const x = 26 + i * 1.04,
      z = 118 + 7.6 * Math.sin(i * 41.65);
    m.box(x, -0.04, z, 1.83, 0.012, 0.085, i % 2 ? '#41bcc0' : '#328798');
  }
  for (let i = 0; i < 35; i++) {
    const x = 51.5 + 4.61 * i;
    if (Math.abs(x - 151) < 5) continue;
    for (const s of sides) m.crown(x, 0.106, 118 + s * 7.79, 0.66, '#767065');
  }
  for (const s of sides) {
    m.box(119, -1, 118 + 8.5 * s, 186, 1, 1, slate);
    for (const [x, w] of [
      [104, 84],
      [185, 56],
    ]) {
      m.box(x, -0.45, 118 + 10.5 * s, w, 0.51, 3.24, '#748947');
      m.box(x, -0.11, 118 + 8.87 * s, w, 0.69, 0.24, '#865348');
      m.box(x, 0.58, 118 + 8.87 * s, w, 0.107, 0.33, '#c89875');
      for (let j = 1; j < w; j += 3) {
        const u = x - w * 0.5 + j;
        m.box(u, 0.12, 118 + 8.87 * s, 0.31, 0.71, 0.35, beam);
        m.box(u, 0.83, 118 + 8.87 * s, 0.39, 0.082, 0.44, slate);
        m.crown(u, 0.31, 118 + s * 9.62, 0.604, j % 2 ? '#658043' : '#395832');
      }
    }
    for (let j = 0; j < 3; j++) m.box(45 + 4.6 * s, 0.29 + j * 0.33, 118, 0.11, 0.085, 18, beam);
    for (let j = 0; j <= 12; j++) {
      const x = 45 + 4.6 * s,
        z = 109 + 1.5 * j;
      m.box(x, 0.075, z, 0.19, 1.09, 0.19, red);
      m.box(x, 1.16, z, 0.27, 0.124, 0.27, gilt);
    }
    for (const z of [109, 127]) {
      m.box(45 + 4.6 * s, 0.07, z, 0.24, 3.46, 0.24, beam);
      m.box(45 + 4.6 * s, 3, z, 0.55, 0.59, 0.55, light);
      roof(m, 45 + 4.6 * s, 3.59, z, 0.92, 0.92, 0.46, slate);
    }
  }
  for (let i = 0; i < 54; i++)
    m.box(45, 0.075, 109 + i / 3, 9.99, 0.008, 0.312, i % 3 ? '#a57253' : '#8b5845');

  letters(m, 'TENGAL', 3.12, 85.38, 0.57, light, 30);
  for (const x of [27, 33]) m.box(x, 0, 84.92, 0.16, 3, 0.16, beam);
  m.box(30, 2.88, 85, 6.6, 1, 0.63, '#8b2a24');
  return m.vertices();
}

export function newarHouse(i: number) {
  const m = villageMesh(true);
  house(m, 0, 0, 8.91, 8.91, i);
  for (const side of sides) {
    for (const t of sides) lattice(m, side * 4.46, 3.34, t * 2.16, side, 1.76, 1.46, true);
  }
  if (i % 3 !== 1) {
    m.box(0, 2.63, 4.63, 7.32, 0.22, 0.86, beam);
    for (let k = -8; k <= 8; k++) m.box(k * 0.42, 2.84, 4.96, 0.071, 0.68, 0.08, beam);
    m.box(0, 3.52, 4.96, 7.25, 0.08, 0.09, beam);
    for (const t of sides) {
      m.box(t * 2.62, 2.81, 4.79, 1, 0.27, 0.37, brick);
      for (let j = -2; j <= 2; j++)
        m.crown(t * 2.62 + j * 0.18, 3.21, 4.75, 0.193, j % 2 ? '#62853f' : '#f8ad36');
    }
  }
  return m.vertices();
}
