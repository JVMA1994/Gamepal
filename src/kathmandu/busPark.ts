import { villageMesh, type VillageMesh, type V } from '../lounge/mesh';
import { label } from './pasal';
import { letters } from './shops';
import { banyan, bays, gateX } from './transit';

const green = '#165044',
  gold = '#f6b83e',
  cream = '#fff1cf',
  brick = '#a04934',
  wood = '#623b2b',
  slate = '#273c49';

function bench(m: VillageMesh, x: number, z: number, width: number) {
  for (const s of [-1, 1]) m.box(x + s * width * 0.39, 0.05, z, 0.12, 0.5, 0.52, green);
  for (let j = 0; j < 3; j++) m.box(x, 0.55, z + (j - 1) * 0.19, width, 0.085, 0.16, '#b56937');
  for (let j = 0; j < 2; j++) m.box(x, 0.78 + j * 0.19, z - 0.25, width, 0.16, 0.075, '#be7740');
  for (const s of [-1, 1]) m.box(x + s * width * 0.39, 0.53, z - 0.26, 0.07, 0.61, 0.07, green);
}
export function jamalBusStop() {
  const m = villageMesh(true);
  for (const x of [-1.59, 1.59]) {
    m.box(x, 0, 0, 0.12, 2.71, 0.12, green);
    m.box(x, 1.15, 0, 0.14, 0.21, 0.14, gold);
    m.branch([x, 2.05, 0], [x, 2.75, 1.03], 0.055, 0.055, green);
  }
  bench(m, -0.43, 0.35, 1.92);
  m.box(1, 1.08, 0.02, 0.78, 1.12, 0.12, slate);
  for (let i = 0; i < 4; i++) m.box(0.99, 1.32 + i * 0.19, 0.093, 0.54, 0.042, 0.04, i === 3 ? gold : cream);
  m.box(0, 2.66, 0.39, 3.84, 0.15, 1.62, green);
  m.box(0, 2.8, 0.39, 3.89, 0.07, 1.65, gold);
  m.box(0, 2.1, 1.13, 3.64, 0.59, 0.12, green);
  letters(m, 'JAMAL BUS STOP', 2.25, 1.21, 0.23, cream);
  m.box(0, 2.86, 0.3, 1.88, 0.66, 0.16, brick);
  label(m, 'जमल', 0, 2.94, 0.39, 0.51, cream);
  return m.vertices();
}
export function parkGate() {
  const m = villageMesh(true);
  for (const x of [-2.72, 2.72]) {
    m.box(x, 0, 0, 0.48, 3.38, 0.55, brick);
    for (const y of [0.08, 0.53, 2.93, 3.14]) m.box(x, y, 0, 0.61, 0.13, 0.67, cream);
    m.box(x, 0.21, 0, 0.57, 0.33, 0.63, slate);
    m.box(x, 3.98, 0, 0.32, 0.39, 0.32, cream);
    m.box(x, 4.35, 0, 0.48, 0.09, 0.48, green);
    m.crown(x, 4.48, 0, 0.11, gold);
  }
  m.box(0, 3.18, 0, 6.23, 0.84, 0.46, green);
  letters(m, 'SWAYAMBHU BUS PARK', 3.42, 0.245, 0.32, cream);
  for (const y of [3.2, 3.94]) m.box(0, y, 0, 6.32, 0.06, 0.49, gold);
  for (let j = 0; j < 4; j++)
    m.box(0, 4 + j * 0.096, 0, 6.96 - j * 0.42, 0.1, 1.24 - j * 0.24, j === 3 ? brick : '#533632');
  return m.vertices();
}
export function platformSigns() {
  const m = villageMesh(true);
  letters(m, 'EAST STAIRS', 3.42, 0.25, 0.34, cream);
  return m.vertices();
}
export function routeBoard() {
  const m = villageMesh(true);
  m.box(0, 0, 0, 0.09, 2.91, 0.09, green);
  m.box(0, 2.16, 0, 2.14, 0.8, 0.13, slate);
  m.box(0, 2.9, 0, 2.17, 0.09, 0.15, gold);
  letters(m, 'JAMAL', 2.36, 0.09, 0.35, cream);
  return m.vertices();
}
export function parkGround() {
  const m = villageMesh(true);
  m.box(-28.25, -0.42, 23.5, 29.5, 0.47, 19.2, '#716d6d');
  m.box(-32, 0.05, 31, 20, 0.07, 3.86, '#ccb598');
  for (const b of bays) {
    m.box(b.x, 0.054, b.z, 7.24, 0.013, 2.64, '#4c4a4c');
    for (const s of [-1, 1]) {
      m.box(b.x, 0.055, b.z + s * 1.97, 9, 0.02, 0.115, cream);
      m.box(b.x + s * 4.45, 0.055, b.z, 0.12, 0.02, 3.96, gold);
      m.box(b.x - 3.6, 0.073, b.z + s * 0.81, 0.31, 0.15, 0.72, slate);
    }
  }
  for (let i = 0; i < 9; i++) {
    m.box(gateX, 0.053, 15.2 + i * 1.47, 2.93, 0.015, 0.36, '#e7d7b4');
    m.box(-41 + i * 1.77, 0.054, 16.83, 1, 0.018, 0.09, gold);
  }
  for (const [a, b, z] of [
    [-42.9, -41.6, 14.25],
    [-34.4, -28.72, 14.25],
    [-23.28, -21.2, 14.25],
    [-43, -22.3, 32.94],
  ]) {
    m.box((a + b) / 2, 0, z, b - a, 0.58, 0.32, brick);
    m.box((a + b) / 2, 0.57, z, b - a, 0.09, 0.38, cream);
    for (let x = a; x <= b; x += 0.25) m.box(x, 0.63, z, 0.052, 1.14, 0.05, green);
    for (const y of [0.84, 1.61]) m.box((a + b) / 2, y, z, b - a, 0.07, 0.08, green);
  }
  for (const x of [-42.92, -22.42]) {
    m.box(x, 0, 23.6, 0.37, 0.57, 18.8, brick);
    for (let i = 0; i < 75; i++) m.box(x, 0.56, 14.25 + i * 0.25, 0.052, 1.16, 0.05, green);
    for (const y of [0.71, 1.56]) m.box(x, y, 23.6, 0.08, 0.07, 18.8, green);
  }
  for (const x of [-31.55, -23.35]) {
    m.box(x, 0.06, 15.06, 1.31, 0.41, 0.68, brick);
    m.box(x, 0.45, 15.06, 1.39, 0.1, 0.76, cream);
    for (let j = 0; j < 7; j++) {
      const u = x - 0.51 + 0.17 * j;
      m.crown(u, 0.61, 15.06, 0.24, j % 2 ? '#4c762e' : '#476628');
      m.crown(u, 0.82, 15.1, 0.089, j % 3 ? gold : '#c93322');
    }
  }
  // Covered waiting area, slatted seats, route markers and lamps.
  for (const x of [-38.9, -34.7, -30.5, -26.3]) {
    m.box(x, 0, 31.76, 0.18, 3.23, 0.18, green);
    m.branch([x, 2.12, 31.76], [x, 3.19, 29.84], 0.077, 0.077, green);
    m.box(x, 2.91, 30.43, 0.75, 0.13, 0.21, '#fff2a7');
  }
  for (let j = 0; j < 3; j++) bench(m, -36.8 + 4.2 * j, 31, 3.65);
  m.box(-32.6, 3.14, 30.83, 14, 0.18, 3.35, green);
  m.box(-32.6, 3.32, 30.83, 14.12, 0.1, 3.46, gold);
  for (let i = 0; i < 4; i++)
    m.box(-32.6, 3.42 + i * 0.13, 30.83, 14 - i * 0.42, 0.15, 3.48 - i * 0.8, brick);
  for (const z of [15.4, 27.7]) {
    m.branch([-42.4, 0, z], [-42.4, 5.89, z], 0.13, 0.072, green);
    m.box(-41.66, 5.8, z, 1.82, 0.14, 0.41, slate);
    m.box(-41.14, 5.7, z, 0.75, 0.11, 0.35, '#fff2ad');
    m.box(-42.4, 5.97, z, 1.82, 0.12, 1.04, '#35526b');
  }
  const { x, z } = banyan;
  const ring = (a: number, r: number, y: number): V => [x + Math.sin(a) * r, y, z + Math.cos(a) * r];
  m.branch([x, 0.02, z], [x, 0.56, z], 2.66, 2.66, brick);
  m.branch([x, 0.56, z], [x, 0.69, z], 2.72, 2.72, cream);
  m.branch([x, 0.69, z], [x, 0.74, z], 2.5, 2.5, '#647441');
  for (let i = 0; i < 64; i++) {
    const a = (i * Math.PI) / 32;
    m.branch(ring(a, 2.5, 0.67), ring(a, 2.5, 1.54), 0.031, 0.031, green);
    for (const y of [0.86, 1.42])
      m.branch(ring(a, 2.5, y), ring(a + Math.PI / 32, 2.5, y), 0.045, 0.045, green);
  }
  for (let i = 0; i < 12; i++) {
    const a = i * 2.4,
      h = 6.5 + (i % 4) * 1.14;
    const elbow = ring(a, 1.76, h * 0.61),
      end = ring(a + 0.29, 4 + (i % 3), h);
    m.branch(ring(a, 2.31, 0.74), ring(a, 0.56, 2.3), 0.11, 0.47, wood);
    m.branch(ring(a, 0.61, 0.7), elbow, 0.54, 0.36, wood);
    m.branch(elbow, end, 0.37, 0.15, wood);
    m.branch(elbow, ring(a - 0.38, 3, h + 1.4), 0.29, 0.12, wood);
    m.crown(end[0], h, end[2], 2.74, i % 2 ? '#386838' : '#23543a');
    m.crown(x + Math.sin(a) * 2, h + 2, z + Math.cos(a) * 2, 3.32, i % 2 ? '#427638' : '#346331');
  }
  return m.vertices();
}
