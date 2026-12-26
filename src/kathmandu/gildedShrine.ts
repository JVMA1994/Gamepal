import { villageMesh, type V, type VillageMesh } from '../lounge/mesh';
import { facade, faces, relief } from './chaityas';

const deep = '#67381c',
  ochre = '#b8721e',
  gold = '#e7a328',
  light = '#ffcf4c',
  glint = '#ffeb8a';

// A pair of folded slopes with an embossed herringbone pattern on each face.
function eaves(m: VillageMesh, y: number, w: number, t: number) {
  m.box(0, y - 0.13, 0, 2 * w - 0.17, 0.075, 2 * w - 0.17, deep);
  m.box(0, y - 0.055, 0, 2 * w, 0.055, 2 * w, ochre, light);
  for (const i of faces) {
    const at = facade(0, 0, i);
    m.quad(at(-w, y, w), at(w, y, w), at(t, y + 0.27, t), at(-t, y + 0.27, t), gold);
    for (let j = -11; j < 11; j++) {
      const pt = (k: number, v: number, h = 0) => {
        const r = w + (t - w) * v;
        return at((r * (k + (v - 0.5) * Math.sign(j + 0.5) * 0.83)) / 12, y + 0.27 * v + h, r);
      };
      m.quad(pt(j, 0), pt(j + 0.32, 0, 0.029), pt(j + 0.32, 1, 0.029), pt(j, 1), light);
      m.quad(pt(j + 0.32, 0, 0.029), pt(j + 0.94, 0), pt(j + 0.94, 1), pt(j + 0.32, 1, 0.029), ochre);
      const x = (w * (j + 0.5)) / 11;
      m.tri(
        at(x - 0.039, y - 0.064, w + 0.006),
        at(x + 0.039, y - 0.064, w + 0.006),
        at(x, y - 0.113, w + 0.006),
        light,
      );
    }
    m.branch(at(w, y, w), at(t, y + 0.27, t), 0.031, 0.023, glint);
  }
}

function torana(m: VillageMesh) {
  // Project the arched front forward over the lattice and roll its edges.
  const foot = 2.27;
  for (const s of [-1, 1]) {
    const rim = (j: number, d: number): V => {
      const a = (j * Math.PI) / 24;
      return [s * 0.656 * Math.cos(a), foot + 0.66 * Math.sin(a) + 0.112 * (1 - Math.cos(a)), d];
    };
    for (let j = 0; j < 12; j++) {
      m.tri([0, foot, 1.218], rim(j, 1.218), rim(j + 1, 1.218), gold);
      m.quad(rim(j, 1.218), rim(j, 0.98), rim(j + 1, 0.98), rim(j + 1, 1.218), ochre);
      m.branch(rim(j, 1.225), rim(j + 1, 1.225), 0.021, 0.021, light);
    }
    for (let k = 0; k < 3; k++) {
      const curl = (j: number): V => {
        const a = j * 0.51,
          r = 0.012 + 0.0073 * j;
        return [s * (0.493 - 0.081 * k + r * Math.cos(a)), foot + 0.118 + 0.178 * k + r * Math.sin(a), 1.24];
      };
      for (let j = 0; j < 13; j++) m.branch(curl(j), curl(j + 1), 0.014, 0.016, j < 4 ? deep : glint);
    }
  }
  relief(m, facade(0, 0, 0), foot, 1.224, 0.52, ochre, light);
  m.crown(0, 2.877, 1.23, 0.098, ochre);
  m.crown(0, 2.88, 1.267, 0.072, glint);
}

export function gildedShrine() {
  const m = villageMesh(true);
  m.box(0, 0, 0, 2.24, 0.105, 2.24, '#756e67', '#aca295');
  m.box(0, 0.105, 0, 2.09, 0.22, 2.09, '#514c48');
  m.box(0, 0.32, 0, 2.18, 0.085, 2.18, '#938978');
  m.box(0, 0.405, 0, 2.09, 0.33, 2.09, '#756f69');
  m.box(0, 0.735, 0, 2.25, 0.116, 2.25, '#3f3937', '#777064');
  m.box(0, 0.85, 0, 1.96, 2.22, 1.96, ochre);
  m.box(0, 0.85, 0, 2.05, 0.117, 2.05, gold, light);
  for (const i of [0, 1, 3]) {
    const at = facade(0, 0, i);
    for (let j = 0; j < 16; j++) {
      const x = (j - 7.5) * 0.128;
      m.quad(
        at(x - 0.055, 0.305, 1.052),
        at(x - 0.049, 0.19, 1.063),
        at(x, 0.152, 1.08),
        at(x + 0.056, 0.305, 1.052),
        '#a59c8b',
      );
      m.tri(at(x - 0.051, 2.89, 0.987), at(x + 0.051, 2.89, 0.987), at(x, 2.808, 1.018), light);
    }
    if (i !== 0) relief(m, at, 1.09, 0.99, 1.56, deep, light);
  }
  m.box(0, 0.95, 1, 0.924, 1.48, 0.068, '#352422');
  // Clip both diagonal families against the rectangular door.
  for (const s of [-1, 1]) {
    for (let i = -7; i <= 11; i++) {
      const v = i * 0.12,
        lo = Math.max(0, -v),
        hi = Math.min(0.89, 1.36 - v);
      const point = (u: number, h: number): V => [s * (u - 0.445), 0.973 + u + v + h, 1.045 + s * 0.006];
      m.quad(point(lo, 0), point(hi, 0), point(hi, 0.026), point(lo, 0.026), s === 1 ? light : gold);
    }
    const panel = facade(0.683 * s, 0, 0);
    relief(m, (x, y, d) => panel(x * 0.578, y, d), 1.105, 0.993, 1.124, deep, light, true);
    for (const u of [0.479, 0.938]) {
      const x = s * u;
      m.branch([x, 0.948, 1.054], [x, 2.92, 1.054], 0.055, 0.044, light);
      for (const y of [0.94, 1.04, 2.79, 2.876])
        m.branch([x, y, 1.054], [x, y + 0.082, 1.054], 0.084, 0.065, y === 1.04 ? ochre : light);
    }
  }
  eaves(m, 3.079, 1.147, 0.811);
  eaves(m, 3.478, 0.891, 0.588);
  m.box(0, 3.74, 0, 1.279, 0.08, 1.279, deep, light);
  m.box(0, 3.82, 0, 1.105, 0.248, 1.105, gold);
  m.box(0, 4.067, 0, 1.179, 0.063, 1.179, light);
  for (const i of faces) {
    const at = facade(0, 0, i);
    for (let j = -7; j <= 7; j++) {
      const x = j * 0.069;
      m.quad(
        at(x - 0.018, 3.82, 0.561),
        at(x + 0.018, 3.82, 0.58),
        at(x + 0.018, 4.067, 0.58),
        at(x - 0.018, 4.067, 0.561),
        light,
      );
    }
    m.tri(at(-0.293, 4.13, 0.329), at(0.293, 4.13, 0.329), at(0, 4.505, 0.329), ochre);
    relief(m, at, 4.131, 0.341, 0.276, gold, glint);
    m.crown(...at(0.446, 4.228, 0.446), 0.137, light);
    m.branch(at(0.446, 4.269, 0.446), at(0.446, 4.395, 0.446), 0.104, 0.064, ochre);
    m.branch(at(0.446, 4.387, 0.446), at(0.446, 4.63, 0.446), 0.076, 0.003, light);
  }
  torana(m);
  return m.vertices();
}
