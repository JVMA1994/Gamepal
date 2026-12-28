import { parkGate,parkGround,platformSigns,routeBoard } from './busPark';
import { bays as busBays,gateX } from './transit';
import type { Frame, Scene } from './scene';

/** The Swayambhu bus park: terminal, gate, signs, parked buses and waiting passengers. */
export function busParkRenderer({ draw, upload, cast: { residents }, kit: { fleet: { bus } } }: Scene) {
  const terminal = upload(parkGround()),
    entryGate = upload(parkGate()),
    stairSign = upload(platformSigns()),
    baySign = upload(routeBoard());
  return {
    terminal({ cam }: Frame) {
      if (Math.hypot(cam.x + 30, cam.z - 21) < 115) {
        draw(terminal, 0, 0, 0);
        draw(entryGate, gateX, 0, 14.25, 1, Math.PI);
        draw(stairSign, gateX, 0, 14.25);
        draw(baySign, -29.61, 0, 19.42, 1, Math.PI / 2);
        for (const b of busBays) draw(bus, b.x, 0.06, b.z, 1);
        for (const [i, [x, z]] of [
          [-28, 17.6],
          [-29.2, 22.9],
          [-29.4, 24.2],
          [-30.8, 29.8],
          [-36, 29.91],
          [-24.36, 16.2],
        ].entries())
          draw(residents[i % residents.length], x, 0.075, z, 0.34, 1.75 * i);
      }
    },
  };
}
