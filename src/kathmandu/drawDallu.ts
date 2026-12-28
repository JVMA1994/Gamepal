import { broadleaf } from './grove';
import { facade,fronts } from './streetscape';
import { bridge,yatkhaTree,yatkhaDog } from './dallu';
import type { Frame, Scene } from './scene';

/** The Dallu road from the Swayambhu bus park past the Bishnumati bridge to Yatkha: shopfronts, trees and the roadside shrine. */
export function dalluRenderer({ gl, u, draw, upload, bikeMesh, trim, kit: { woodland, jacaranda, shrine, dog, pasals } }: Scene) {
  const bloom = upload(broadleaf(4, false));
  const facades = Array.from({ length: 12 }, (_, i) => upload(facade(i)));
  return {
    street({ cam, facing }: Frame) {
      if (cam.z < 48) {
        draw(shrine, -6.31, 0, 2.05, 1.04, 0);
        gl.uniform1f(u.surface, -5);
        draw(bloom, 12.27, 0.05, -2.75, 0.87);
        gl.uniform1f(u.surface, 2);
      }
      if (Math.abs(cam.z - bridge.z) < 49) {
        gl.uniform1f(u.surface, -5);
        for (const s of [-1, 1]) {
          for (let i = 0; i < 21; i++) {
            const x = 63 + i * 7.31,
              z = bridge.z + s * 10.5;
            if (Math.abs(x - 151) < 9 || !facing(x, z, 5) || Math.abs(cam.x - x) > 52) continue;
            draw(i % 5 === 1 ? jacaranda : woodland[i % 3].far, x, 0, z, 0.65 + (i % 4) * 0.07, i);
          }
        }
        gl.uniform1f(u.surface, 2);
      }
      if (cam.x > 112 && cam.z > 205) {
        draw(dog, yatkhaDog.x, 0.081, yatkhaDog.z, 1.34, -1.24);
        gl.uniform1f(u.surface, -5);
        draw(bloom, yatkhaTree.x, 0.073, yatkhaTree.z, 0.703);
        gl.uniform1f(u.surface, 2);
      }
      for (const f of fronts) {
        const d = Math.hypot(f.x - cam.x, f.z - cam.z);
        if (!facing(f.x, f.z, 7) || d > 83) continue;
        if (f.yard) {
          gl.uniform1f(u.surface, -5);
          draw(f.style % 2 ? jacaranda : woodland[1].near, f.x, 0, f.z, 0.9, f.angle);
          gl.uniform1f(u.surface, 2);
          continue;
        }
        gl.uniform1f(u.frontage, f.size);
        const floor = f.sidewalk ? 0.17 : 0.077;
        draw(facades[f.style], f.x, floor, f.z, 1, f.angle);
        if (d < 41) draw(pasals.get(f.kind)!, f.x, floor, f.z, 1, f.angle);
        gl.uniform1f(u.frontage, 0);
        if (d > 41) continue;
        if (f.kind === 'cycle' || f.kind === 'barber' || f.kind === 'lodge') {
          draw(
            bikeMesh(f.kind === 'cycle' ? 'city' : 'street'),
            f.x + 0.72 * Math.sin(f.angle),
            floor,
            f.z + 0.72 * Math.cos(f.angle),
            1,
            f.angle + 1.28,
          );
          if (d<11) trim(f.kind!=='cycle',f.x+.72*Math.sin(f.angle),floor,
            f.z+.72*Math.cos(f.angle),1,f.angle+1.28);
        }
      }
    },
  };
}
