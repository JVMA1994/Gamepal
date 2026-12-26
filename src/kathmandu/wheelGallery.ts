import { villageMesh, type V } from '../lounge/mesh';
import { tau, wheelRadius, wheelsPerGallery } from './hill';
import { lathe, polar } from './temple';

const iron = '#30292a',
  copper = '#995021',
  amber = '#dd9037';
export function bronzeWheel() {
  const m = villageMesh(true);
  lathe(
    m,
    1.273,
    0.023,
    [
      [1.372, 0.023, iron],
      [1.389, 0.173, iron],
      [1.414, 0.173, copper],
      [1.437, 0.159, amber],
      [1.509, 0.159, '#71361d'],
      [1.524, 0.164, '#be702e'],
      [1.713, 0.164, copper],
      [1.728, 0.159, '#be702e'],
      [1.803, 0.159, '#71361d'],
      [1.819, 0.173, amber],
      [1.846, 0.173, '#63351d'],
      [1.869, 0.024, iron],
      [1.979, 0.024, iron],
    ],
    12,
  );
  for (let j = 0; j < 6; j++) {
    const a = (j * tau) / 6;
    m.quad(
      polar(a, 1.54, 0.169),
      polar(a + 0.32, 1.622, 0.171),
      polar(a, 1.695, 0.169),
      polar(a - 0.32, 1.622, 0.171),
      j === 0 ? '#f3ae45' : '#ba702f',
    );
    m.tri(polar(a - 0.14, 1.62, 0.175), polar(a, 1.661, 0.175), polar(a + 0.14, 1.62, 0.175), '#66361e');
  }
  return m.vertices();
}

// Build just two reusable curved sections, each centred on its own local +Z.
export function gallery(span: number) {
  const m = villageMesh(true);
  const pt = (f: number, y: number, d = 0) => polar((f - 0.5) * span, y, wheelRadius + d);
  const strip = (a: number, b: number, y: number, h: number, d: number, r: number, c: string) =>
    m.quad(pt(a, y, d), pt(b, y, d), pt(b, h, r), pt(a, h, r), c);
  for (let i = 0; i < wheelsPerGallery; i++) {
    const a = i / wheelsPerGallery,
      b = (i + 1) / wheelsPerGallery;
    for (const y of [0.458, 1.238, 1.941]) {
      strip(a, b, y, y + 0.067, 0.088, 0.088, iron);
      strip(a, b, y + 0.067, y + 0.067, 0.088, -0.13, '#695346');
    }
    strip(a, b, 2.003, 2.003, 0.412, -0.59, '#211e21');
    strip(a, b, 2.003, 2.067, 0.412, 0.412, '#403637');
    strip(a, b, 2.067, 2.265, 0.412, -0.59, '#463b36');
    for (let k = 0; k < 4; k++) {
      const f = a + ((b - a) * k) / 4;
      strip(f, f + 0.005, 2.076, 2.274, 0.412, -0.59, '#66544a');
      strip(f, f + 0.016, 0.179, 0.331, 0.195, 0.195, '#8b8174');
      strip(f, f + 0.016, 0.331, 0.367, 0.195, 0.11, '#b1a48e');
    }
  }
  for (let j = 0; j <= 4; j++) {
    m.box(...pt(j / 4, 0.446), 0.084, 1.56, 0.084, iron);
    if (j === 4) break;
    for (const s of [-1, 1]) {
      // Draw the scrolls as narrow iron ribbons, with opposing inward spirals.
      const pos = (x: number, y: number) => pt((j + 0.5 + s * x) / 4, y, 0.031);
      const line = (x: number, y: number, u: number, v: number) => {
        const h = 0.019 / Math.hypot(x - u, y - v),
          a = h * (v - y),
          b = h * (x - u);
        m.quad(pos(x + a, y + b), pos(x - a, y - b), pos(u - a, v - b), pos(u + a, v + b), iron);
      };
      for (const k of [-1, 1]) {
        let x = 0,
          y = 0.882;
        for (let i = 0; i <= 24; i++) {
          const a = i * 0.36,
            r = 0.146 - 0.0051 * i;
          const u = 0.251 + Math.sin(a) * r,
            v = 0.882 + k * (0.147 + r * Math.cos(a));
          line(x, y, u, v);
          x = u;
          y = v;
        }
      }
    }
  }
  for (const s of [-1, 1]) {
    const f = 0.5 + 0.449 * s;
    m.branch(pt(f, 0.12, 0.281), pt(f, 3.49, 0.281), 0.024, 0.018, '#e5a82c');
    m.branch(pt(f, 3.45, 0.281), pt(f, 3.66, 0.281), 0.065, 0.002, '#ffe177');
    for (const y of [2.779, 3.109]) {
      const tip = (u: number, h: number): V =>
        pt(f - (s * u) / (span * wheelRadius), y + h, 0.281 + 0.045 * u);
      m.quad(tip(0, 0), tip(0.592, 0.018), tip(0.388, 0.118), tip(0, 0.118), '#ecad21');
      m.quad(tip(0, 0.118), tip(0.388, 0.118), tip(0.592, 0.211), tip(0, 0.238), '#ffcb36');
    }
  }
  return m.vertices();
}
