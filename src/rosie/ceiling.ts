import type { V, VillageMesh } from '../lounge/mesh';
import { tables } from './room';

const brass = '#cc9048',
  walnut = '#552615';

// Extrude a mitred moulding profile, including the faces visible from below.
function frame(m: VillageMesh, x: number, z: number, w: number, d: number) {
  const corners = (r: number, y: number): V[] => [
    [x - w + r, y, z - d + r],
    [x + w - r, y, z - d + r],
    [x + w - r, y, z + d - r],
    [x - w + r, y, z + d - r],
  ];
  let prev = corners(0, 4.61);
  function step(r: number, y: number, color: string) {
    const next = corners(r, y);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      m.quad(prev[i], prev[j], next[j], next[i], color);
    }
    prev = next;
  }
  step(0.045, 4.36, '#2b1414');
  step(0.13, 4.36, walnut);
  step(0.162, 4.39, brass);
  step(0.17, 4.45, '#301517');
  step(0.24, 4.48, '#8b4626');
  step(0.26, 4.55, walnut);
  step(0.29, 4.56, '#c38342');
  step(0.31, 4.61, '#321916');
}

export function ceiling(m: VillageMesh) {
  m.quad([-11.5, 4.61, -32], [11.5, 4.61, -32], [11.5, 4.61, 2], [-11.5, 4.61, 2], '#ad7045');
  for (const t of tables) {
    frame(m, t.x, t.z, 2.56, 2.7);
    frame(m, Math.sign(t.x) * 8.87, t.z, 2.46, 2.7);
    if (t.x < 0) continue;
    frame(m, 0, t.z, 1.29, 2.7);
    // Frosted aisle lights set in concentric brass collars.
    m.branch([0, 4.59, t.z], [0, 4.47, t.z], 0.49, 0.38, walnut);
    m.branch([0, 4.47, t.z], [0, 4.42, t.z], 0.38, 0.33, brass);
    m.branch([0, 4.42, t.z], [0, 4.33, t.z], 0.33, 0.22, '#fff4bf');
    m.branch([0, 4.33, t.z], [0, 4.3, t.z], 0.22, 0, brass);
  }
  for (const z of [-30.15, 0.35]) {
    const halfDepth = z < 0 ? 1.85 : 1.65;
    frame(m, 0, z, 6.41, halfDepth);
    for (const s of [-1, 1]) frame(m, s * 8.87, z, 2.46, halfDepth);
  }
}

export function fixture(m: VillageMesh, x: number, z: number, span: number) {
  m.branch([x, 4.61, z], [x, 4.48, z], 0.26, 0.13, brass);
  m.branch([x, 4.48, z], [x, 3.28, z], 0.032, 0.032, brass);
  m.branch([x - span, 3.17, z], [x + span, 3.17, z], 0.024, 0.024, brass);
  for (const s of [-1, 1]) {
    let prev: V = [x, 3.86, z];
    for (let i = 1; i <= 8; i++) {
      const a = (i * Math.PI) / 16;
      const next: V = [x + s * span * (1 - Math.cos(a)), 3.86 - 0.69 * Math.sin(a), z];
      m.branch(prev, next, 0.016, 0.016, brass);
      prev = next;
    }
  }
  for (const j of [-1, 0, 1]) {
    const u = x + j * span;
    m.branch([u, 2.88, z], [u, 3.26, z], 0.026, 0.026, brass);
    m.crown(u, 3.17, z, 0.089, '#ffce77');
  }
}
