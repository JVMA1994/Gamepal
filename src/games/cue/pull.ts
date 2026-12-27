import type { Point } from './frame';

// Distances in screen points so the grab area stays usable on phones.
export function grabCue(p: Point, white: Point, angle: number, scale: number) {
  const dx = white.x - p.x,
    dy = white.y - p.y;
  const c = Math.cos(angle),
    s = Math.sin(angle);
  const along = dx * c + dy * s;
  if (along < 0 || along > 515 * scale + 12 || Math.abs(dx * s - dy * c) > 22) return;
  return (finger: Point) => {
    const pull = (p.x - finger.x) * c + (p.y - finger.y) * s;
    return Math.min(1, Math.max(0, (pull - 5) / Math.max(72, 172 * scale)));
  };
}
