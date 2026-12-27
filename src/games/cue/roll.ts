// Screen axes x right, y down and positive z towards the viewer.
// Compose rotations instead of summing distances so reversals and cuts roll correctly.
export type Rotation = readonly [number, number, number, number];
export const upright: Rotation = [0, 0, 0, 1];
export function roll([x, y, z, w]: Rotation, dx: number, dy: number, side: number): Rotation {
  const radians = Math.hypot(dx, dy, side);
  if (!radians) return [x, y, z, w];
  const k = Math.sin(radians / 2) / radians;
  const a = -dy * k,
    b = dx * k,
    c = side * k,
    d = Math.cos(radians / 2);
  return [
    d * x + a * w + b * z - c * y,
    d * y + b * w + c * x - a * z,
    d * z + c * w + a * y - b * x,
    d * w - a * x - b * y - c * z,
  ];
}
export function axes([x, y, z, w]: Rotation) {
  return [
    [1 - 2 * (y * y + z * z), 2 * (x * y + w * z), 2 * (x * z - w * y)],
    [2 * (x * y - w * z), 1 - 2 * (x * x + z * z), 2 * (y * z + w * x)],
    [2 * (x * z + w * y), 2 * (y * z - w * x), 1 - 2 * (x * x + y * y)],
  ];
}
