import { rules, type Game, type Stroke } from './frame';

// SI units. Screen x right, y down. Positive axial spin is clockwise.
// Dimensions and loss coefficients are game tuning, not equipment certification.
export const cloth = {
  pool: { length: 2.54, mass: 0.17, cue: 0.54, rolling: 0.023 },
  snooker: { length: 3.57, mass: 0.142, cue: 0.51, rolling: 0.021 },
};
export const radius = (game: Game) => (rules[game].radius * cloth[game].length) / 1000;
export const slide = 9.81 * 0.2;
export const restitution = { rail: 0.78, ball: 0.95 };
const sideDecay = 0.078 * 9.81;
export const still = () => ({ vx: 0, vy: 0, wx: 0, wy: 0, wz: 0 });
export type Motion = ReturnType<typeof still>;

export function strike(game: Game, s: Stroke): Motion {
  const { mass, cue } = cloth[game],
    r = radius(game);
  const fraction = 0.5 / Math.max(1, Math.hypot(s.spin.x, s.spin.y));
  const a = s.spin.x * fraction,
    b = -s.spin.y * fraction;
  const elevation = (Math.min(15, Math.max(0, s.elevation ?? 0)) * Math.PI) / 180;
  const speed = 0.18 + 3.84 * Math.max(0, Math.min(1, s.power));
  // Ideal cue impulse J. Both tip offsets are fractions of the radius.
  const impulse = (2 * mass * speed) / (1 + mass / cue + 2.5 * (a * a + b * b));
  const v = impulse / mass,
    flat = v * Math.cos(elevation);
  const angle = s.angle - 0.044 * a; // small horizontal deflection away from the tip
  const x = Math.cos(angle),
    y = Math.sin(angle);
  // r_contact × J / I, I = 2 m R² / 5. Keep the ball on the cloth.
  const k = (2.5 * v) / r,
    follow = k * b,
    curve = k * a * Math.sin(elevation);
  return {
    vx: flat * x,
    vy: flat * y,
    wx: -follow * y - curve * x,
    wy: follow * x - curve * y,
    wz: -k * a * Math.cos(elevation),
  };
}

export function skidTime(m: Motion, game: Game) {
  const r = radius(game);
  return (2 * Math.hypot(m.vx - r * m.wy, m.vy + r * m.wx)) / (7 * slide);
}
export const rollingTime = (m: Motion, game: Game) => Math.hypot(m.vx, m.vy) / (9.81 * cloth[game].rolling);

// Solve both phases within the interval. Integrate displacement and rotation
// separately: during a skid their rates are deliberately different.
export function travel(m: Motion, game: Game, dt: number) {
  if (!(m.vx || m.vy || m.wx || m.wy || m.wz)) return { dx: 0, dy: 0, ax: 0, ay: 0, az: 0 };
  const r = radius(game);
  const ux = m.vx - r * m.wy,
    uy = m.vy + r * m.wx;
  const slip = Math.hypot(ux, uy),
    transition = skidTime(m, game);
  const skid = Math.min(dt, transition);
  let dx = 0,
    dy = 0,
    ax = 0,
    ay = 0;
  if (skid > 0) {
    const k = (slide * skid) / slip,
      dvx = -ux * k,
      dvy = -uy * k;
    const dwx = (2.5 * dvy) / r,
      dwy = (-2.5 * dvx) / r;
    dx = (m.vx + dvx * 0.5) * skid;
    dy = (m.vy + dvy * 0.5) * skid;
    ax = (m.wx + dwx * 0.5) * skid;
    ay = (m.wy + dwy * 0.5) * skid;
    m.vx += dvx;
    m.vy += dvy;
    m.wx += dwx;
    m.wy += dwy;
  }
  if (dt >= transition) {
    const stop = rollingTime(m, game);
    const t = Math.min(dt - skid, stop);
    const fraction = stop > 0 ? 1 - t / stop : 0;
    const x = (m.vx * t * (1 + fraction)) / 2,
      y = (m.vy * t * (1 + fraction)) / 2;
    dx += x;
    dy += y;
    ax -= y / r;
    ay += x / r;
    m.vx *= fraction;
    m.vy *= fraction;
    m.wx = -m.vy / r;
    m.wy = m.vx / r;
  }
  const spinTime = Math.min(dt, (Math.abs(m.wz) * r) / sideDecay);
  const end = Math.sign(m.wz) * Math.max(0, Math.abs(m.wz) - (sideDecay * dt) / r);
  const az = (m.wz + end) * 0.5 * spinTime;
  m.wz = end;
  return { dx, dy, ax, ay, az };
}

// Normal impulse per unit mass comes from Planck. Solve for a tangential
// impulse bounded by Coulomb friction and by the impulse that removes slip.
// Normal points from A towards B (or from A into the rail).
export function friction(
  a: Motion,
  b: Motion | undefined,
  r: number,
  nx: number,
  ny: number,
  normal: number,
) {
  const slip = -(a.vx - (b?.vx ?? 0)) * ny + (a.vy - (b?.vy ?? 0)) * nx + r * (a.wz + (b?.wz ?? 0));
  const mu = b ? 0.012 + 0.043 * Math.exp(-2.2 * Math.abs(slip)) : 0.16;
  const j = Math.sign(slip) * Math.min(Math.abs(slip) / (b ? 7 : 3.5), mu * normal);
  a.vx += ny * j;
  a.vy -= nx * j;
  a.wz -= (2.5 * j) / r;
  if (b) {
    b.vx -= ny * j;
    b.vy += nx * j;
    b.wz -= (2.5 * j) / r;
  }
}
