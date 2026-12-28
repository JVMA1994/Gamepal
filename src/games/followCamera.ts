// Keep steering independent of the temporary look-around angle.
export function steer(p: { yaw: number }, x: number, z: number, dt: number) {
  const turn = Math.min(1, Math.max(-1, x));
  p.yaw -= turn * dt * 2.65;
  const drive = -Math.min(1, Math.max(-1, z));
  return [drive * Math.sin(p.yaw), drive * Math.cos(p.yaw)] as const;
}

export function follow(view: { angle: number }, yaw: number, dt: number) {
  const turn = yaw - Math.PI - view.angle;
  view.angle += Math.atan2(Math.sin(turn), Math.cos(turn)) * (1 - Math.exp(-14 * dt));
}
