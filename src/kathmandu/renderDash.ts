import { dashProp } from './dashProps';
import { type Runner,lanes,actions } from '../games/run/engine';
import { route,length as dashLength } from '../games/run/route';
import { ground } from './hill';
import type { Part,Player,Scene } from './scene';

/** Kathmandu Dash: lane dividers, the next and last obstacle, and the runner. */
export function dashRenderer({ gl, u, draw, upload, cast: { locals, player } }: Scene) {
  const props = new Map<string, Part>();
  return (p: Player, y: number) => {
    const r = p.race!;
    const prop = (kind: Runner['kind'] | 'stripe' | 'pole') => {
      if (!props.has(kind)) props.set(kind, upload(dashProp(kind)));
      return props.get(kind)!;
    };
    // Paint the dividers in road coordinates so they stay fixed while running.
    for (let k = -1; k < 12; k++) {
      const d = Math.floor(r.d / 2.6) * 2.6 + k * 2.6 * r.dir;
      if (d < 0 || d > dashLength) continue;
      for (const side of lanes(d).length === 2 ? [0] : [-.5, .5]) {
        const q = route(d, r.dir, side);
        draw(prop('stripe'), q.x, ground(q.z, q.x) + .055, q.z, 1, q.yaw);
      }
    }
    for (const obstacle of [r.passed, r]) {
      if (!obstacle) continue;
      const {at,blocked,kind} = obstacle;
      const ahead = (at - r.d) * r.dir;
      if (ahead < -3 || ahead > 45) continue;
      const q = route(at, r.dir, blocked);
      const h = ground(q.z, q.x) + .025;
      if (actions[kind] === 'Dodge') {
        draw(locals[1], q.x, h, q.z, .36, q.yaw + Math.PI);
        if (kind === 'Porter')
          draw(prop(kind), q.x, h + .68, q.z, .84, q.yaw);
      } else if (actions[kind] === 'Jump') {
        for (const lane of lanes(at)) {
          const spot = route(at, r.dir, lane);
          draw(prop(kind), spot.x, h, spot.z, 1, spot.yaw);
        }
      } else {
        const mid = route(at, r.dir);
        const edge = route(at, r.dir, lanes(at)[0]);
        const span = Math.hypot(mid.x-edge.x, mid.z-edge.z) + .43;
        draw(prop('pole'), mid.x, h + 1.05, mid.z, span, mid.yaw);
        draw(prop(kind), mid.x, h, mid.z, 1, mid.yaw);
        gl.uniform4f(u.motion, 1, 0, 0, 0);
        for (const sign of [-1,1]) {
          draw(locals[sign+1],mid.x + sign*span*Math.cos(mid.yaw),h,
            mid.z - sign*span*Math.sin(mid.yaw),.35,mid.yaw - sign*Math.PI/2);
        }
        gl.uniform4f(u.motion, 0, 0, 0, 0);
      }
    }
    const slide = Math.min(1, 9*r.slide, 9*(1-r.slide));
    const lift = 4*r.jump*(1-r.jump);
    gl.uniform2f(u.dashPose, slide, lift);
    draw(player,p.x,y+.02+lift*1.19,p.z,.36,p.yaw,p.stride*(1-slide)*(1-lift));
    gl.uniform2f(u.dashPose,0,0);
  };
}
