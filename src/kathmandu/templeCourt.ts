import { villageMesh, type VillageMesh, type V } from '../lounge/mesh';
import { pagodaRoof, pinnacle } from './basantapur';
import { faces, facade, arch } from './chaityas';
import { flags } from './temple';
import { benches, pagodas, pavilion, poles, precinct, redHalls, votives, bells, lampTable } from './summit';

const timber = '#502a23',
  carving = '#864529',
  ink = '#261b20',
  gilt = '#f5b343',
  sides = [-1, 1];
type Face = ReturnType<typeof facade>;
function panel(
  m: VillageMesh,
  at: Face,
  u: number,
  y: number,
  d: number,
  w: number,
  h: number,
  color: string,
) {
  m.quad(at(u - w / 2, y, d), at(u + w / 2, y, d), at(u + w / 2, y + h, d), at(u - w / 2, y + h, d), color);
}

export function lattice(m: VillageMesh, at: Face, u: number, y: number, d: number, round: boolean, w = 1.36) {
  const h = round ? 1.97 : 1.24;
  const shape = round ? arch : panel;
  shape(m, at, u, y, d + 0.01, w, h, timber);
  shape(m, at, u, y + 0.086, d + 0.026, w - 0.17, h - 0.17, ink);
  for (let i = -3; i <= 3; i++) {
    const off = (i * (w - 0.16)) / 8;
    const a = round ? w * 0.39 * (1 - Math.sqrt(1 - (i / 4) ** 2)) : 0;
    panel(m, at, u + off, y + 0.08, d + 0.042, 0.05, h - 0.16 - a, '#74402b');
  }
  for (let i = 1; i < (round ? 12 : 7); i++) {
    const b = ((h - 0.16) * i) / (round ? 12 : 7);
    const t = round ? Math.max(0, 1 - (h - 0.16 - b) / (0.5 * w - 0.09)) : 0;
    panel(m, at, u, y + 0.056 + b, d + 0.043, (w - 0.16) * Math.sqrt(1 - t * t), 0.049, '#673523');
  }
  panel(m, at, u, y - 0.052, d + 0.06, w + 0.14, 0.091, carving);
}

export function door(m: VillageMesh, at: Face, y: number, d: number, ornate = false) {
  panel(m, at, 0, y, d + 0.02, 1.88, 2.46, timber);
  panel(m, at, 0, y, d + 0.04, 1.5, 2.27, ink);
  for (const s of sides) {
    panel(m, at, s * 0.36, y, d + 0.05, 0.685, 2.21, carving);
    for (let j = 0; j < 3; j++) {
      panel(m, at, s * 0.36, y + 0.08 + j * 0.715, d + 0.057, 0.56, 0.62, timber);
      panel(m, at, s * 0.36, y + 0.12 + j * 0.715, d + 0.067, 0.47, 0.525, '#723720');
    }
    if (ornate)
      for (let k = 0; k < 3; k++) {
        const center = y + 0.38 + k * 0.715;
        m.quad(
          at(s * 0.36, center + 0.18, d + 0.072),
          at(s * 0.53, center, d + 0.072),
          at(s * 0.36, center - 0.18, d + 0.072),
          at(s * 0.19, center, d + 0.072),
          carving,
        );
        m.crown(...at(s * 0.36, center, d + 0.081), 0.042, gilt);
      }
    m.crown(...at(s * 0.144, y + 1.12, d + 0.09), 0.06, gilt);
    panel(m, at, s * 0.849, y, d + 0.06, 0.06, 2.39, '#aa6437');
  }
  for (let i = 0; i < 3; i++)
    panel(m, at, 0, y + 2.3 + i * 0.083, d + 0.08, 2.08 + i * 0.16, 0.08, i === 1 ? carving : timber);
  if (!ornate) return;
  arch(m, at, 0, y + 2.1, d + 0.01, 1.75, 1.18, timber);
  for (let i = 0; i < 15; i++) {
    const a = (i * Math.PI) / 14;
    m.branch(
      at(0.26 * Math.cos(a), y + 2.49 + 0.26 * Math.sin(a), d + 0.032),
      at(0.73 * Math.cos(a), y + 2.49 + 0.68 * Math.sin(a), d + 0.032),
      0.026,
      0.048,
      carving,
    );
  }
  for (let j = -18; j <= 18; j++) {
    const t = j / 18;
    m.crown(...at(t * 0.89, y + 2.248 + 0.235 * t * t, d + 0.14), 0.072, j % 3 ? '#ffb11d' : '#e36b0c');
  }
  for (const s of sides)
    for (let j = 0; j < 10; j++)
      m.crown(...at(s * 0.89, y + 2.4 - j * 0.103, d + 0.144), 0.079, j % 3 ? '#ffa420' : '#ef750c');
}

// Folded sheet-metal hips and struts on all four elevations.
function hip(m: VillageMesh, x: number, z: number, y: number, w: number, d: number, h: number) {
  m.box(x, y - 0.12, z, w, 0.12, d, timber);
  m.quad(
    [x - w / 2, y - 0.12, z - d / 2],
    [x + w / 2, y - 0.12, z - d / 2],
    [x + w / 2, y - 0.12, z + d / 2],
    [x - w / 2, y - 0.12, z + d / 2],
    ink,
  );
  for (const i of faces) {
    const at = facade(x, z, i);
    const a = (i % 2 ? d : w) / 2,
      b = (i % 2 ? w : d) / 2;
    const pt = (u: number, t: number, dy = 0) =>
      at(a * u * (1 - 0.84 * t), y + h * t + dy, b * (1 - 0.84 * t));
    for (let j = -14; j < 14; j++) {
      const u = j / 14,
        v = (j + 1) / 14;
      m.quad(pt(u, 0), pt(v, 0), pt(v, 1), pt(u, 1), j % 2 ? '#49464a' : '#54545a');
      m.quad(pt(u, 0, 0.008), pt(u + 0.009, 0, 0.032), pt(u + 0.009, 1, 0.032), pt(u, 1, 0.008), '#77767a');
    }
    m.branch(pt(1, -0.042, 0.29), pt(1, 0, 0.048), 0.034, 0.075, ink);
    m.branch(pt(1, 0, 0.048), pt(1, 1, 0.048), 0.075, 0.057, ink);
    for (let j = -2; j <= 2; j++)
      m.branch(
        at(a * j * 0.32, y - 0.98, b - 1.28),
        at(a * j * 0.385, y - 0.09, b - 0.14),
        0.068,
        0.076,
        timber,
      );
  }
  m.box(x, y + h - 0.04, z, w * 0.17, 0.12, d * 0.17, '#332f32');
}

export function courtBrick() {
  const m = villageMesh(true);
  for (const { x, z, w, d } of redHalls) m.box(x, 0.18, z, w, 5.73, d, '#c24934');
  const { x, z } = pavilion;
  m.box(x, 0.18, z, 4.82, 3.04, 3.58, '#aa392d');
  for (const p of pagodas) {
    for (let i = 0; i < 3; i++) m.box(p.x, i * 0.214, p.z, p.w - 0.52 * i, 0.18, p.d - 0.52 * i, '#ab5037');
    m.box(p.x, 0.62, p.z, 4.87, 3.85, 4.87, '#aa5236');
    m.box(p.x, 5.55, p.z, 3.14, 1.76, 3.14, '#8b3a28');
  }
  return m.vertices();
}

export function courtTimber() {
  const m = villageMesh(true);
  for (const { x, z, w, d } of redHalls) {
    m.box(x, 0, z, w + 0.15, 0.23, d + 0.15, '#877868', '#bbb0a1');
    for (const y of [2.92, 5.62]) m.box(x, y, z, w + 0.22, 0.136, d + 0.22, '#8e3021', '#cc563e');
    for (const i of faces) {
      const at = facade(x, z, i);
      for (const u of [-2.37, 0, 2.37]) {
        lattice(m, at, u, 3.42, 3.6, true, 1.57);
        if (u === 0 && i % 2 === 0) door(m, at, 0.21, 3.6);
        else lattice(m, at, u, 0.86, 3.6, false);
      }
    }
    hip(m, x, z, 6, 9.36, 9.36, 1.47);
  }
  const { x, z, w, d } = pavilion;
  m.box(x, 0, z, 5.03, 0.224, 3.77, '#887a6b');
  for (const i of faces) {
    const at = facade(x, z, i);
    const reach = i % 2 ? 2.64 : 2.02,
      half = i % 2 ? 1.87 : 2.6;
    for (const y of [0.455, 1.37, 1.56])
      m.box(
        ...at(0, y, reach),
        i % 2 ? 0.47 : half * 2 + 0.14,
        0.101,
        i % 2 ? half * 2 + 0.14 : 0.47,
        y === 1.56 ? carving : timber,
      );
    for (const s of sides) m.box(...at(s * half, 0.19, reach), 0.111, 1.49, 0.111, timber);
  }
  hip(m, x, z, 3.19, w + 1.36, d + 1.36, 1.57);
  for (const p of pagodas) {
    for (let i = 0; i < 3; i++)
      m.box(p.x, i * 0.214 + 0.18, p.z, p.w + 0.03 - i * 0.52, 0.04, p.d + 0.03 - i * 0.52, '#c8ac87');
    for (const i of faces) {
      const at = facade(p.x, p.z, i);
      if (i === (p === pagodas[0] ? 0 : 1)) door(m, at, 0.65, 2.435, true);
      else {
        lattice(m, at, 0, 1.53, 2.435, true, 1.85);
        for (let k = 0; k < 3; k++)
          panel(m, at, 0, 1.3 + k * 0.074, 2.54, 2.12 - k * 0.15, 0.07, k === 1 ? carving : timber);
      }
      for (let j = -3; j <= 3; j++) {
        m.branch(at(j * 0.73, 3.43, 2.42), at(j * 1.07, 4.29, 3.87), 0.09, 0.12, timber);
        m.branch(at(j * 0.43, 6.55, 1.54), at(j * 0.72, 7.14, 2.55), 0.068, 0.1, timber);
      }
    }
    for (const y of [3.87, 6.73]) {
      const width = y < 5 ? 5.02 : 3.22;
      for (let i = 0; i < 4; i++)
        m.box(p.x, y + i * 0.103, p.z, width + i * 0.133, 0.103, width + i * 0.133, i % 2 ? timber : carving);
    }
    pagodaRoof(m, p.x, 4.58, p.z, 4.2, 1.27, '#85563c', true);
    pagodaRoof(m, p.x, 7.46, p.z, 2.93, 1.19, '#8c6046', true);
    pinnacle(m, p.x, 8.69, p.z, 0.48);
    if (p !== pagodas[0]) {
      for (let i = 0; i < 5; i++) {
        m.box(p.x + 4.11 - i * 0.28, 0, p.z, 0.3, (i + 1) * 0.131, 1.66, '#847870', '#cbbba9');
        for (const s of sides)
          m.box(
            p.x + 4.11 - i * 0.28,
            0,
            p.z + s * 0.96,
            0.3,
            (i + 1) * 0.131 + 0.17,
            0.26,
            '#645957',
            '#b5a599',
          );
      }
    }
  }
  // The roofs down the hill are framed by the gap beside the tea shop.
  for (let i = 0; i < 3; i++) {
    const y = -1.15 + i * 3.24,
      w = 7.35 - i * 1.91;
    m.box(6, y - (i ? 2.36 : 16), -47, w, i ? 2.36 : 16, w, i ? timber : '#974634');
    pagodaRoof(m, 6, y, -47, w * 0.75, 1.49, '#894633', true);
  }
  pinnacle(m, 6, 6.85, -47, 0.61);
  for (const b of benches) {
    m.box(b.x, 0.44, b.z, b.w, 0.085, b.d, '#643c2c', '#965636');
    m.box(b.x, 0.33, b.z, b.w - 0.1, 0.115, 0.396, timber);
    m.box(b.x, 0.14, b.z, 2.25, 0.07, 0.06, carving);
    for (const s of sides) {
      for (const k of sides) m.box(b.x + s * 1.09, 0, b.z + k * 0.152, 0.113, 0.4, 0.105, timber);
      for (let j = -6; j <= 6; j++)
        panel(m, facade(b.x, b.z, s > 0 ? 0 : 2), j * 0.17, 0.367, 0.201, 0.04, 0.042, '#c38c4f');
    }
  }
  for (const p of poles) {
    m.box(p.x, 0, p.z, p.w, 0.23, p.d, '#9e9283');
    m.box(p.x, 0.23, p.z, 0.53, 0.135, 0.53, '#efe7d9');
    m.branch([p.x, 0.365, p.z], [p.x, p.h, p.z], 0.058, 0.036, timber);
    pinnacle(m, p.x, p.h, p.z, 0.187);
  }
  const b = bells;
  for (const s of sides) {
    m.box(b.x, 0, b.z + s * 1.43, 0.4, 0.21, 0.4, '#ad9e88');
    m.box(b.x, 0.21, b.z + s * 1.43, 0.17, 2.36, 0.18, timber);
  }
  m.box(b.x, 2.38, b.z, 0.26, 0.22, 3.48, carving);
  m.box(b.x, 2.28, b.z, 0.19, 0.1, 3.26, timber);
  for (let i = -2; i <= 2; i++) {
    const z = b.z + i * 0.49,
      h = 2.07 - 0.034 * Math.abs(i);
    m.branch([b.x, 2.32, z], [b.x, h, z], 0.019, 0.018, ink);
    m.branch([b.x, h, z], [b.x, h - 0.31, z], 0.103, 0.166, gilt);
    m.branch([b.x, h - 0.31, z], [b.x, h - 0.395, z], 0.15, 0.211, '#ffc841');
    m.crown(b.x, h - 0.386, z, 0.063, timber);
  }
  const t = lampTable;
  m.box(t.x, 0, t.z, t.w, 0.87, t.d, '#c31f32');
  for (const y of [0.09, 0.786]) m.box(t.x, y, t.z, 0.89, 0.075, 2.32, gilt);
  for (let i = 0; i < 3; i++)
    for (let j = -5; j <= 5; j++) lamp(m, t.x + (i - 1) * 0.24, 0.87, t.z + j * 0.193);
  return m.vertices();
}
export function lamp(m: VillageMesh, x: number, y: number, z: number) {
  m.branch([x, y, z], [x, y + 0.107, z], 0.026, 0.089, gilt);
  m.branch([x, y + 0.108, z], [x, y + 0.231, z], 0.035, 0.002, '#fff4bf');
}

export function banners() {
  const m = villageMesh(true);
  for (const p of poles) {
    const at = facade(p.x, p.z, 0);
    ['#315fbd', '#f4eddb', '#d22f27', '#149455', '#fcca1e'].forEach((col, j) => {
      const y = p.h - (j + 1) * 0.895;
      panel(m, at, 0.333, y, 0, 0.57, 0.895, col);
      for (let k = 0; k < 6; k++) {
        const v = y + 0.075 + k * 0.14;
        panel(m, at, 0.333, v, 0.009, 0.486, 0.013, ink);
        for (let l = 0; l < 7; l++) {
          const u = 0.122 + l * 0.07;
          panel(m, at, u, v - 0.043, 0.009, 0.015, 0.04 + 0.04 * Math.sin(k + l) ** 2, ink);
          panel(m, at, u + 0.017, v - 0.032 + 0.012 * (l % 2), 0.009, 0.023, 0.012, ink);
        }
      }
    });
  }
  return m.vertices();
}
export function prayerCloth() {
  const m = villageMesh(true);
  for (const [a, b, sag] of [
    [0, 1, 1.48],
    [0, 2, 1.94],
    [2, 3, 1.8],
    [3, 4, 1.3],
    [0, 5, 2.27],
    [3, 5, 2.35],
    [2, 5, 1.41],
    [4, 5, 2.07],
    [4, 7, 1.67],
    [7, 6, 1.88],
    [6, 8, 1.12],
    [8, 9, 2.06],
    [9, 10, 1.76],
    [10, 11, 1.82],
    [11, 12, 1.93],
    [12, 1, 2.19],
    [11, 13, 1.25],
    [12, 13, 1.55],
  ]) {
    const p = poles[a],
      q = poles[b];
    flags(m, [p.x, p.h, p.z], [q.x, q.h, q.z], Math.ceil(Math.hypot(p.x - q.x, p.z - q.z) / 0.43), sag);
  }
  return m.vertices();
}

export function pavingDetails() {
  const m = villageMesh(true);
  const shadow = '#565a56';
  for (const { x, z, w, d, h } of precinct) {
    const a = x - w / 2 - 0.05,
      b = x + w / 2 + 0.05,
      c = z - d / 2 - 0.05,
      e = z + d / 2 + 0.05;
    const dx = h * 0.49,
      dz = -h * 0.4;
    const ground = (u: number, v: number): V => [u, 0.006, v];
    m.quad(ground(a, e), ground(b, e), ground(b, c), ground(a, c), shadow);
    m.quad(ground(a, c), ground(b, c), ground(b + dx, c + dz), ground(a + dx, c + dz), shadow);
    m.quad(ground(b, e), ground(b, c), ground(b + dx, c + dz), ground(b + dx, e + dz), shadow);
  }
  for (const p of votives)
    for (let j = 0; j < 38; j++) {
      const r = p.w * 0.51 + 0.14 + 1.1 * Math.sin(j * 4.1 + p.z) ** 2;
      const x = p.x + r * Math.sin(j * 2.4),
        z = p.z + r * Math.cos(j * 2.4),
        s = 0.012 + 0.017 * Math.cos(j * 5) ** 2;
      m.quad(
        [x - s, 0.014, z],
        [x, 0.014, z + s],
        [x + s, 0.014, z],
        [x, 0.014, z - s],
        ['#feca37', '#db3022', '#fff0cc', '#ee8d1f'][j % 4],
      );
    }
  return m.vertices();
}
