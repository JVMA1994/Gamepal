import { roll, upright } from './roll';
import { World, Vec2, Edge, Circle, Settings, type Body } from 'planck';
import { rules, distance, pockets, type Frame, type Stroke, type Result } from './frame';
import { still, strike, travel, cloth, friction, radius, restitution, type Motion } from './dynamics';

Settings.velocityThreshold = 0.01;
const scale = 100,
  step = 1 / 240;
type Sphere = { body: Body; motion: Motion; avgX: number; avgY: number };
type Impact = { a: Sphere; b?: Sphere; nx: number; ny: number; normal: number };
export class Shot {
  private world = new World(Vec2());
  private spheres = new Map<number, Sphere>();
  private contacts: Impact[] = [];
  private time = 0;
  private units: number;
  readonly result: Result;
  done = false;
  constructor(
    private frame: Frame,
    stroke: Stroke,
  ) {
    this.result = { balls: frame.balls.map((b) => ({ ...b })), potted: [], rail: false };
    // The ten-unit Planck span keeps collision tolerances small on either cloth.
    this.units = 10 / cloth[frame.game].length;
    const wall = this.world.createBody(),
      r = rules[frame.game].radius / scale;
    for (const [x, y, u, v] of [
      [0, 0, 10, 0],
      [0, 5, 10, 5],
      [0, 0, 0, 5],
      [10, 0, 10, 5],
    ]) {
      wall.createFixture(new Edge(Vec2(x, y), Vec2(u, v)), { friction: 0 });
    }
    for (const b of this.result.balls) {
      // Planck handles translation and normal impacts. Our sphere model owns all
      // rotation so the solver's 2D disc inertia never enters the calculation.
      const body = this.world.createDynamicBody({
        position: Vec2(b.x / scale, b.y / scale),
        fixedRotation: true,
        bullet: true,
        userData: b.id,
      });
      body.createFixture(new Circle(r), { density: cloth[frame.game].mass / (Math.PI * r * r), friction: 0 });
      this.spheres.set(b.id, { body, motion: b.id ? still() : strike(frame.game, stroke), avgX: 0, avgY: 0 });
    }
    this.world.on('pre-solve', (c) => {
      c.setRestitution(
        c.getFixtureA().getBody().isStatic() || c.getFixtureB().getBody().isStatic()
          ? restitution.rail
          : restitution.ball,
      );
    });
    this.world.on('post-solve', (c, impulse) => {
      const j = impulse.normalImpulses[0];
      if (!(j > 1e-7)) return;
      const left = c.getFixtureA().getBody(),
        right = c.getFixtureB().getBody();
      const sign = left.isStatic() ? -1 : 1;
      const id = (sign === 1 ? left : right).getUserData() as number;
      const other = (sign === 1 ? right : left).getUserData() as number;
      const a = this.spheres.get(id)!,
        b = this.spheres.get(other);
      if (!b) {
        if (this.result.first) this.result.rail = true;
      } else if (!this.result.first && (id === 0 || other === 0)) this.result.first = id || other;
      const n = c.getWorldManifold(null)?.normal;
      if (n)
        this.contacts.push({
          a,
          b,
          nx: sign * n.x,
          ny: sign * n.y,
          normal: j / a.body.getMass() / this.units,
        });
    });
  }
  private tick() {
    const { game } = this.frame;
    for (const b of this.result.balls) {
      const sphere = this.spheres.get(b.id)!,
        m = sphere.motion;
      const { dx, dy, ax, ay, az } = travel(m, game, step);
      if (ax || ay || az) b.rotation = roll(b.rotation ?? upright, ay, -ax, az);
      sphere.avgX = (dx * this.units) / step;
      sphere.avgY = (dy * this.units) / step;
      sphere.body.setLinearVelocity(Vec2(sphere.avgX, sphere.avgY));
    }
    this.world.step(step, 8, 3);
    // Add only the solver's velocity change to the analytic end velocity.
    for (const { body, motion: m, avgX, avgY } of this.spheres.values()) {
      const v = body.getLinearVelocity();
      m.vx += (v.x - avgX) / this.units;
      m.vy += (v.y - avgY) / this.units;
    }
    for (const { a, b, nx, ny, normal } of this.contacts)
      friction(a.motion, b?.motion, radius(game), nx, ny, normal);
    this.contacts.length = 0;
    let moving = false;
    this.result.balls = this.result.balls.filter((b) => {
      const { body, motion: m } = this.spheres.get(b.id)!;
      const p = body.getPosition();
      b.x = p.x * scale;
      b.y = p.y * scale;
      if (pockets.some((h) => distance(b, h) < rules[game].pocket)) {
        this.result.potted.push(b.id);
        this.world.destroyBody(body);
        this.spheres.delete(b.id);
        return false;
      }
      if (Math.hypot(m.vx, m.vy) > 1e-5 || Math.hypot(m.wx, m.wy, m.wz) > 0.001) moving = true;
      return true;
    });
    this.done = !moving;
  }
  advance(seconds: number) {
    this.time += Math.min(0.1, seconds);
    while (!this.done && this.time + 1e-10 >= step) {
      this.tick();
      this.time -= step;
    }
    return this.result;
  }
}
