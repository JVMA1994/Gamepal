import type { ExpoWebGLRenderingContext as GL } from 'expo-gl';
import { steer, follow } from '../games/followCamera';
import { cycleMesh } from './cycles';
import type { Vehicle } from './rentals';

export type IndoorPose = {
  x: number;
  z: number;
  yaw: number;
  angle: number;
  tilt: number;
  stride: number;
  travel?: number;
  bike?: Vehicle;
  distanceScale?: number;
  emote?: string;
  time?: number;
};

export function indoorStep(
  p: IndoorPose,
  x: number,
  z: number,
  dt: number,
  speed: number,
  clear: (x: number, z: number) => boolean,
  locked: boolean,
  dragging: boolean,
  tilt: number,
) {
  const sin = Math.sin(p.angle),
    cos = Math.cos(p.angle);
  const [sx, sz] = locked ? steer(p, x, z, dt) : [x * cos + z * sin, z * cos - x * sin];
  if (locked && !dragging) {
    follow(p, p.yaw, dt);
    p.tilt += (tilt - p.tilt) * (1 - Math.exp(-12 * dt));
  }
  const v = (dt * (p.bike ? 7 : speed)) / Math.max(1, Math.hypot(sx, sz));
  const dx = v * sx,
    dz = v * sz;
  const px = p.x,
    pz = p.z;
  if (clear(p.x + dx, p.z)) p.x += dx;
  if (clear(p.x, p.z + dz)) p.z += dz;
  const delta = Math.hypot(p.x - px, p.z - pz);
  if (delta && !locked) p.yaw = Math.atan2(dx, dz);
  p.travel = (p.travel ?? 0) + delta;
  p.stride = delta && !p.bike ? 0.8 * Math.sin(p.travel * 3.65) : 0;
  if (delta || p.bike) p.emote = undefined;
  p.time = (p.time ?? 0) + dt;
  return { delta, dz };
}

// Both venues use the same world skeleton and wheel joints.
export function indoorRider<T>(
  gl: GL,
  u: Record<string, ReturnType<GL['getUniformLocation']>>,
  upload: (data: Float32Array) => T,
) {
  const bikes = new Map<Vehicle, T>();
  return (p: IndoorPose, player: T, draw: (part: T, y: number, size: number, stride: number) => void) => {
    if (p.bike) {
      if (!bikes.has(p.bike)) bikes.set(p.bike, upload(cycleMesh(p.bike)));
      const travel = p.travel ?? 0;
      gl.uniform3f(u.riding, 0, travel / 0.32, travel / 0.89);
      draw(bikes.get(p.bike)!, 0, 1, 0);
      gl.uniform3f(u.riding, 1, 0, travel / 0.89);
      draw(player, 0.246, 0.36, 0);
      gl.uniform3f(u.riding, 0, 0, 0);
    } else {
      const t = p.time ?? 0;
      gl.uniform4f(
        u.motion,
        Number(p.emote === 'Namaste'),
        p.emote === 'Wave' ? 2.38 + 0.45 * Math.sin(t * 11) : 0,
        Number(p.emote === 'Salute'),
        p.emote === 'Dance' ? 0.16 * Math.sin(t * 8) : 0,
      );
      draw(player, 0, 0.37, p.emote === 'Dance' ? 0.68 * Math.sin(t * 8) : p.stride);
      gl.uniform4f(u.motion, 0, 0, 0, 0);
    }
  };
}
