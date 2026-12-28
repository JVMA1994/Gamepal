type Point = { x: number; z: number };
type Pose = Point & { yaw: number };
type Body = Pose & { radius: number; length: number };

// Distance from the player's centre to a capsule along the actor's heading.
function gap(p: Point, b: Body) {
  const x = p.x - b.x,
    z = p.z - b.z,
    s = Math.sin(b.yaw),
    c = Math.cos(b.yaw);
  const along = Math.max(-b.length, Math.min(b.length, x * s + z * c));
  return Math.hypot(x - along * s, z - along * c) - b.radius;
}

export class StreetContact {
  private bodies: Body[] = [];
  private clocks = new Map<string, number>();
  private time = 0;
  private step = 0;
  private player: Point = { x: 0, z: 0 };
  private radius = 0.42;

  begin(time: number, player: Point, riding = false) {
    this.step = Math.min(0.25, Math.max(0, time - this.time));
    this.time = time;
    this.player = player;
    this.radius = riding ? 0.77 : 0.42;
    this.bodies.length = 0;
  }

  add(p: Point, radius = 0.41, yaw = 0, length = 0) {
    if (Math.hypot(p.x - this.player.x, p.z - this.player.z) < length + radius + 6)
      this.bodies.push({ x: p.x, z: p.z, yaw, length, radius });
  }

  allows(from: Point, x: number, z: number) {
    return this.bodies.every((b) => {
      const d = gap({ x, z }, b);
      return d >= this.radius || d >= gap(from, b);
    });
  }

  // Neighbours on the same circuit retain their order when a player blocks a lane.
  traffic(
    id: string,
    index: number,
    count: number,
    loop: number,
    speed: number,
    at: (t: number) => Pose,
    radius: number,
    length: number,
    above = false,
  ) {
    const leader = this.clocks.get(id + ((index + 1) % count));
    const latest = leader === undefined ? Infinity : leader + Math.max(0, loop / count - 8) / speed;
    return this.follow(id + index, at, radius, length, latest, above);
  }

  // Freeze route time at contact. Resuming never jumps ahead to wall-clock time.
  follow<T extends Pose>(
    id: string,
    at: (t: number) => T,
    radius = 0.41,
    length = 0,
    latest = Infinity,
    above = false,
  ) {
    let t = this.clocks.get(id) ?? this.time - this.step;
    let q = at(t);
    const near = !above && Math.hypot(q.x - this.player.x, q.z - this.player.z) < length + radius + 6;
    const steps = near ? Math.ceil(this.step / 0.025) : 1;
    let waiting = false;
    for (let i = 0; i < steps; i++) {
      if (t + this.step / steps > latest) {
        waiting = true;
        break;
      }
      const next = at(t + this.step / steps);
      if (near) {
        const d = gap(this.player, { ...next, radius, length });
        if (d < this.radius + 0.12 && d < gap(this.player, { ...q, radius, length })) {
          waiting = true;
          break;
        }
      }
      q = next;
      t += this.step / steps;
    }
    this.clocks.set(id, t);
    if (!above) this.add(q, radius, q.yaw, length);
    return { ...q, waiting, clock: t };
  }
}
