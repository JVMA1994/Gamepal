import { canWalk } from './hill';
import { squareX, squareZ } from './oldTown';

type Visitor = { x: number; z: number; y: number };

// Raised Sukra Path displays sit outside the carriageway's walkable mesh.
// Keep each shopper on their own side of the railing and off the taxi ramp.
export function shopWalk(i: number, home: Visitor) {
  const { x, y, z } = home;
  const arcade = y === 0.44;
  const sidewalk = y === 0.16;
  const newRoad = x > 100;
  const pavement = y === 0.07;
  const alongZ = newRoad || (pavement && x > -405) || (x < -160 && x > -166 && z > -68.4);
  const span = newRoad
    ? 7
    : pavement
      ? 4.8
      : sidewalk || arcade
        ? 3.6
        : x < -291
          ? 2.45
          : x < -184
            ? 0.92
            : 2.1;
  const side = Math.sign(z + 63);
  const clear = (wx: number, wz: number) => {
    const u = wx - squareX,
      v = wz - squareZ;
    if (arcade) return u > 25 && u < 80 && v > -72.8 && v < -71.6;
    if (sidewalk) {
      const d = (v + 63) * side;
      return d > 5.55 && d < 6.85 && u > -40 && u < 96 && (side > 0 || u < 20 || u > 25);
    }
    return canWalk(wx, wz);
  };

  // Scan once at spawn. A visitor originally placed against a rack can
  // start a little further into the lane if there's no room to take a step.
  const lane = (shift: number) => {
    const cx = x + squareX + (alongZ ? shift : 0);
    const cz = z + squareZ + (alongZ ? 0 : shift);
    if (!clear(cx, cz)) return;
    const end = (sign: number) => {
      let d = 0;
      for (let n = 0.15; n <= span; n += 0.15) {
        if (!clear(cx + (alongZ ? 0 : n * sign), cz + (alongZ ? n * sign : 0))) break;
        d = n * sign;
      }
      return d;
    };
    const low = end(-1),
      high = end(1);
    if (high - low < 0.75) return;
    const centre = (low + high) / 2,
      radius = (high - low) / 2;
    return (t: number) => {
      const phase = (t * (1.08 + 0.11 * Math.sin(i))) / Math.max(0.8, radius) + i * 2.41;
      const d = centre + radius * Math.sin(phase);
      const yaw = (alongZ ? 0 : Math.PI / 2) + (Math.cos(phase) > 0 ? 0 : Math.PI);
      return { x: cx + (alongZ ? 0 : d), z: cz + (alongZ ? d : 0), yaw };
    };
  };
  for (const shift of [0, 0.35, -0.35, 0.7, -0.7, 1.05, -1.05]) {
    const at = lane(shift);
    if (at) return { at, alongZ, clear };
  }
}
