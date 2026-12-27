import { villageMesh, type VillageMesh, type V } from '../lounge/mesh';
import { arch, faces } from './chaityas';
import { dark, edge, elevation, finial, niche, signs, stone, wood } from './templeCarving';

const brick = '#b85c40',
  carved = '#714232',
  light = '#b17a4c',
  recess = '#20191b';

// The tiled hips curve up at the corners. The ridge of the last roof is
// narrow enough to carry just the three finials.
function hip(m: VillageMesh, y: number, rim: number, ridge: number, rise: number) {
  const tiles = ['#ac5937', '#bd6840', '#b66139', '#a95635', '#c4794d'];
  for (const i of faces) {
    const { at } = elevation(m, i);
    const pt = (k: number, t: number, off = 0): V => {
      const r = rim + t * (ridge - rim);
      return at(r * k, y + rise * t * (0.68 + 0.32 * t) + 0.34 * k ** 8 * (1 - t) + off, r);
    };
    const n = Math.ceil(rim * 5);
    for (let j = -n; j < n; j++) {
      const a = j / n,
        b = (j + 1) / n;
      for (let row = 0; row < 4; row++) {
        const t = row / 4;
        m.quad(pt(a, t), pt(b, t), pt(b, t + 0.25), pt(a, t + 0.25), tiles[(j + n + row * 3) % tiles.length]);
      }
      m.quad(pt(a, 0, -0.2), pt(b, 0, -0.2), pt(b, 0), pt(a, 0), j % 2 ? carved : wood);
      m.quad(pt(a, 0, 0), pt(b, 0, 0), pt(b, 0, 0.055), pt(a, 0, 0.055), '#ce8751');
      const root = (k: number) => at(k * (rim - 2.1), y - 0.53, rim - 2.1);
      m.quad(root(a), root(b), pt(b, 0, -0.2), pt(a, 0, -0.2), j % 2 ? dark : carved);
    }
    for (let k = 0; k < 4; k++)
      m.branch(pt(1, k / 4, 0.06), pt(1, (k + 1) / 4, 0.06), 0.102, 0.095, '#874735');
    m.branch(pt(1, 0), at(rim + 0.11, y + 0.65, rim + 0.11), 0.105, 0.018, wood);
  }
  m.box(0, y + rise - 0.09, 0, 2 * ridge, 0.1, 2 * ridge, wood);
}

function band(m: VillageMesh, y: number, r: number) {
  m.box(0, y, 0, 2 * r + 0.28, 0.14, 2 * r + 0.28, dark);
  m.box(0, y + 0.14, 0, 2 * r + 0.49, 0.07, 2 * r + 0.49, carved, light);
  for (const i of faces) {
    const { at } = elevation(m, i);
    for (let x = -r + 0.06; x < r; x += 0.28) {
      const p = (u: number, h: number) => at(x + u, y + h, r + 0.15);
      m.quad(p(0, 0.01), p(0.09, 0.01), p(0.13, 0.14), p(-0.04, 0.14), light);
    }
  }
}

// Clip two families of diagonal strips to the flared timber screens.
// A whole elevation shares one lattice behind the dividing posts.
function gallery(m: VillageMesh, y: number, r: number, count: number) {
  band(m, y, r);
  for (const i of faces) {
    const { at, box } = elevation(m, i);
    // Close the underside of the projecting floor when viewed from below.
    const outer = r + 0.14,
      inner = r - 0.32;
    m.quad(at(-outer, y, outer), at(-inner, y, inner), at(inner, y, inner), at(outer, y, outer), dark);
    const height = 2.26;
    const point = (u: number, h: number, d = 0) => at(u * (r + 0.37 * h), y + 0.21 + h, r + 0.37 * h + d);
    m.quad(point(-1, 0), point(1, 0), point(1, height), point(-1, height), recess);
    for (const s of signs) {
      for (let a = -r - height; a < r; a += 0.19) {
        const lo = Math.max(0, -r - a),
          hi = Math.min(height, r - a);
        if (hi <= lo) continue;
        const p = (h: number, delta: number) => point((s * (a + h) + delta) / r, h, 0.018);
        m.quad(p(lo, 0), p(lo, 0.042), p(hi, 0.042), p(hi, 0), carved);
      }
    }
    for (let j = 0; j <= count; j++) {
      const u = (2 * j) / count - 1;
      const strip = (w: number, h: number, t: number, d: number, c: string) => {
        m.quad(point(u - w, h, d), point(u + w, h, d), point(u + w, t, d), point(u - w, t, d), c);
      };
      strip(0.115 / r, 0, height, 0.04, wood);
      strip(0.036 / r, 0, height, 0.06, edge);
      for (const h of [0.38, 1.87]) strip(0.14 / r, h, h + 0.09, 0.08, light);
    }
    for (const h of [0.12, 0.32, 1.99])
      m.quad(
        point(-1, h, 0.09),
        point(1, h, 0.09),
        point(1, h + 0.09, 0.09),
        point(-1, h + 0.09, 0.09),
        wood,
      );
    // A recessed, open window breaks the middle run of lattice.
    const w = 0.78 / count;
    m.quad(point(-w, 0.43, 0.1), point(w, 0.43, 0.1), point(w, 1.98, 0.1), point(-w, 1.98, 0.1), '#150f13');
    for (let j = 0; j < 5; j++) {
      const h = 0.5 + j * 0.3;
      box(0, y + 0.21 + h, r + 0.37 * h + 0.14, 2 * w * (r + 0.37 * h), 0.047, 0.07, carved);
    }
  }
}

function oriel(m: VillageMesh, i: number, y: number, r: number, ornate: boolean) {
  const { at, box } = elevation(m, i);
  for (let j = 0; j < 4; j++)
    box(0, y - 0.42 + j * 0.105, r + 0.34, 3.62 + j * 0.24, 0.105, 0.75 + j * 0.14, j % 2 ? light : wood);
  box(0, y, r + 0.45, 4.12, 2.02, 1.03, carved);
  for (const x of [-1.32, 0, 1.32]) {
    niche(m, i, x, y + 0.24, r + 1, 1.46, true);
    if (ornate) {
      arch(m, at, x, y + 1.64, r + 1.09, 1.18, x ? 0.51 : 0.84, light);
      arch(m, at, x, y + 1.61, r + 1.1, 0.97, x ? 0.45 : 0.67, wood);
    }
    for (const s of signs) {
      box(x + 0.61 * s, y + 0.14, r + 1.12, 0.072, 1.67, 0.11, light);
      m.branch(at(x + 0.49 * s, y - 0.81, r), at(x + 0.49 * s, y - 0.24, r + 0.89), 0.092, 0.14, carved);
    }
  }
  box(0, y + 1.96, r + 0.51, 4.51, 0.17, 1.44, wood, light);
  for (let n = -9; n <= 9; n++) box(n * 0.226, y + 0.015, r + 1.01, 0.091, 0.19, 0.12, light);
}

function braces(m: VillageMesh, i: number, y: number, r: number) {
  const { at } = elevation(m, i);
  for (const s of signs)
    for (const f of [0.58, 0.93]) {
      const p = (t: number) => at(s * f * (r + 1.47 * t), y + 2.53 * t, r + 1.52 * t);
      m.branch(p(0), p(1), 0.18, 0.13, wood);
      for (const t of [0.12, 0.29, 0.69, 0.86]) m.branch(p(t), p(t + 0.066), 0.228, 0.154, light);
    }
}

export function nautalleDurbar() {
  const m = villageMesh(true);
  // I–III. The carved bay sits above the two low brick floors.
  m.box(0, 0, 0, 12, 9.35, 12, brick);
  m.box(0, 0, 0, 12.36, 0.44, 12.36, stone);
  for (const y of [2.96, 5.87]) band(m, y, 6);
  for (const y of [1.02, 4.02, 4.98]) m.box(0, y, 0, 12.1, 0.057, 12.1, '#d69869');
  for (const i of faces) {
    for (const x of [-4, 0, 4]) {
      niche(m, i, x, 1.25, 6, 1.27, true);
      niche(m, i, x, 3.65, 6, x ? 1.49 : 1.72, true);
      if (x) niche(m, i, x, 6.69, 6, 1.65, true);
    }
    oriel(m, i, 6.73, 6, true);
    braces(m, i, 6.25, 6);
  }
  // IV, VI and IX flare out over short masonry storeys V and VIII.
  gallery(m, 9.35, 6.3, 11);
  hip(m, 11.99, 8.26, 5, 1.54);
  for (const [y, r, count, rim, ridge, rise] of [
    [13.52, 5.08, 9, 7.28, 4.27, 1.57],
    [23.49, 3.39, 7, 5.42, 1.12, 2.08],
  ]) {
    m.box(0, y, 0, 2 * r, 1.31, 2 * r, brick);
    band(m, y + 0.07, r);
    for (const i of faces) {
      const { box } = elevation(m, i);
      for (let j = -2; j <= 2; j++) {
        box(j * r * 0.4, y + 0.44, r, 0.61, 0.52, 0.08, dark);
        box(j * r * 0.4, y + 0.93, r, 0.81, 0.09, 0.28, carved);
      }
    }
    gallery(m, y + 1.29, r + 0.31, count);
    hip(m, y + 3.93, rim, ridge, rise);
  }
  // VII is open brick again with a second, simpler projecting balcony.
  m.box(0, 19, 0, 8.62, 3.05, 8.62, brick);
  band(m, 19.04, 4.31);
  for (const i of faces) {
    oriel(m, i, 19.87, 4.31, false);
    for (const s of signs) niche(m, i, s * 3.18, 19.84, 4.31, 1.31, true);
    braces(m, i, 19.32, 4.31);
  }
  hip(m, 22.04, 6.26, 3.32, 1.46);
  m.box(0, 29.5, 0, 1.17, 0.21, 3.09, dark, light);
  for (const z of [-1, 0, 1]) finial(m, 0, 29.71, z, z ? 0.44 : 0.61);
  return m.vertices();
}
