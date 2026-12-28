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

export function parkedBikeBlocks(row: number[][], x: number, z: number) {
  return row.some(
    ([u, v, yaw]) =>
      Math.abs(x - u) < 1.2 &&
      Math.abs(z - v) < 1.2 &&
      gap({ x, z }, { x: u, z: v, yaw, radius: 0.49, length: 0.56 }) < 0,
  );
}

export class StreetContact {
  private blocked?: { id: string; since: number; body: Body };
  private continuing = false;
  private pending?: { id: string; since: number; body: Body };

  // Consume the previous frame's contact after all nearby bodies are known.
  // Use the route normal and never push through a wall or another vehicle.
  yieldStep(p: Point, idle: boolean, clear: (x: number, z: number) => boolean) {
    if (!idle) {
      this.blocked = this.pending = undefined;
      return;
    }
    const jam = this.pending;
    if (!jam || this.time - jam.since < 1.35) return;
    const b = jam.body;
    const nx = Math.cos(b.yaw),
      nz = -Math.sin(b.yaw);
    if (Math.hypot(p.x - b.x,p.z - b.z)>b.length+b.radius+3) return;
    const lateral = (p.x - b.x) * nx + (p.z - b.z) * nz;
    if (Math.abs(lateral) >= b.radius + (b.length ? this.vehicleClearance : this.radius) + 0.16) return;
    const side = Math.sign(lateral) || 1;
    for (const dir of [side, -side]) {
      const d = dir * Math.min(0.14, this.step * 2.7);
      const x = p.x + nx * d,
        z = p.z + nz * d;
      if (clear(x, z) && this.allows(p, x, z)) {
        this.continuing = true;
        return { x, z };
      }
    }
  }

  private walks = new Map<string, { offset: number; distance: number }>();
  private bodies: Body[] = [];
  private clocks = new Map<string, number>();
  private time = 0;
  private step = 0;
  private player: Point = { x: 0, z: 0 };
  private radius = 0.3;
  private vehicleClearance = 0.42;

  begin(time: number, player: Point, riding = false) {
    this.step = Math.min(0.25, Math.max(0, time - this.time));
    this.blocked = this.pending;
    if (!this.continuing) this.pending = undefined;
    this.continuing = false;
    this.time = time;
    this.player = player;
    this.vehicleClearance = riding ? 0.77 : 0.42;
    this.radius = riding ? 0.34 : 0.3;
    this.bodies.length = 0;
  }

  add(p: Point, radius = 0.41, yaw = 0, length = 0) {
    if (Math.hypot(p.x - this.player.x, p.z - this.player.z) < length + radius + 6)
      this.bodies.push({ x: p.x, z: p.z, yaw, length, radius });
  }

  allows(from: Point, x: number, z: number) {
    return this.bodies.every((b) => {
      const d = gap({ x, z }, b);
      return d >= (b.length ? this.vehicleClearance : this.radius) || d >= gap(from, b);
    });
  }

  // Only turn out of the route for a player in front. Advance the sidestep
  // with route time so stopping for contact also stops the feet and the turn.
  walker(
    id: string,
    at: (t: number) => Pose,
    alongZ: boolean,
    clear: (x: number, z: number) => boolean,
    above = false,
  ) {
    const { offset, distance } = this.walks.get(id) ?? { offset: 0, distance: 0 };
    const start = this.clocks.get(id) ?? this.time - this.step;
    const shift = (q: Pose, d: number) => ({ ...q, x: q.x + (alongZ ? d : 0), z: q.z + (alongZ ? 0 : d) });
    const base = at(start);
    const from = shift(base, offset);
    const dx = this.player.x - from.x, dz = this.player.z - from.z;
    const ahead = dx * Math.sin(base.yaw) + dz * Math.cos(base.yaw);
    const lateral = alongZ ? -dx : -dz;
    const separation = Math.hypot(dx, dz);
    const passing = !above && ahead > 0 && ahead < 3.4;
    const facing = passing && ahead > 0.45 * separation && Math.abs(lateral) < 1.12;
    const end = at(start + this.step);
    const forward = Math.hypot(end.x - base.x, end.z - base.z);
    let change = 0;
    if (facing) {
      const side = Math.sign(lateral) || 1;
      const amount = Math.min(this.step * 1.15, forward, 1.12 - Math.abs(lateral));
      const outside = shift(end, offset + side * amount);
      if (clear(outside.x, outside.z)) change = side * amount;
      else if (Math.abs(lateral) < 0.15 && Math.abs(offset) < 0.1) {
        const other = shift(end, offset - side * amount);
        if (clear(other.x, other.z)) change = -side * amount;
      }
    } else if (offset && separation > 1.5 && (!passing || Math.abs(lateral) > 1.4)) {
      change = -Math.sign(offset) * Math.min(Math.abs(offset), forward * 0.6, this.step * 0.7);
    }
    const offsetAt = (t: number) => offset + (this.step ? change * (t - start) / this.step : 0);
    const q = this.follow(id, (t) => shift(at(t), offsetAt(t)), 0.29, 0, Infinity, above,
      offset || change ? clear : undefined);
    const moved = Math.hypot(q.x - from.x, q.z - from.z);
    const walked = distance + moved;
    this.walks.set(id, { offset: offsetAt(q.clock), distance: walked });
    return {
      ...q,
      yaw: moved > 0.00001 ? Math.atan2(q.x - from.x, q.z - from.z) : q.yaw,
      stride: q.waiting ? 0 : Math.sin(walked * 5.2) * Math.min(1, moved / Math.max(0.001, this.step * 0.65)),
    };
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
    clear?: (x: number, z: number) => boolean,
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
      if (clear && !clear(next.x, next.z)) {
        waiting = true;
        break;
      }
      if (near) {
        const d = gap(this.player, { ...next, radius, length });
        if (
          d < (length ? this.vehicleClearance : this.radius) + 0.12 &&
          d < gap(this.player, { ...q, radius, length })
        ) {
          if (!this.pending || this.blocked?.id === id) {
            this.pending = {
              id,
              since: this.blocked?.id === id ? this.blocked.since : this.time,
              body: { ...q, radius, length },
            };
          }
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
