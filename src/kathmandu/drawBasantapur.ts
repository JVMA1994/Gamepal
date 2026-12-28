import { marketHouses,marketEnd } from './marketHouses';
import { nautalleDurbar } from './nautalle';
import { palaceSide,kumariGhar } from './gangaBuildings';
import { marketBase,canopy,craftDisplay } from './craftMarket';
import { pathShops,endShops,wares as crafts,displays as booths,carriageRow,kumari,terrace,tower as nautalle } from './gangaPath';
import { timberHall,ashoka,southMarket } from './maruSouth';
import { greatBell,octagonalTemple,royalCourt } from './northTemples';
import { durbarFront,pennants } from './durbarFront';
import { bhairavMesh,offeringsMesh } from './bhairav';
import { bhairav,kastha,binayak,bell,octagon,bikes as parkedBikes,garuda } from './northCourt';
import { maruMarket,toyBunch } from './maruMarket';
import { temples,cabs,balloons } from './maruCourt';
import { templeMesh,guardianSeat } from './temples';
import { guardian } from './guardians';
import { squareX,squareZ } from './oldTown';
import { houses as newarRow,laneMesh,squareMesh,newarHouse } from './basantapur';
import type { Frame, Part, Scene } from './scene';

/** Basantapur and Hanuman Dhoka Durbar Square: the lane, temples, palace wings, market and houses. */
export function basantapurRenderer({ gl, u, draw, upload, bikeMesh, kit: { jacaranda, pigeons, guardians, dog, pasals, fleet: { taxi, cab } } }: Scene) {
  const maru = upload(laneMesh()),
    durbar = upload(squareMesh());
  const hall = upload(timberHall()),
    brassShrine = upload(ashoka()),
    south = upload(southMarket());
  const galleryWing = upload(palaceSide()),
    palaceTower = upload(nautalleDurbar()),
    kumariHouse = upload(kumariGhar()),
    shopHouses = upload(marketHouses()),
    ticketCourt = upload(marketEnd()),
    platform = upload(marketBase());
  const canopies = [upload(canopy(false)), upload(canopy(true))];
  const craftTables = new Map(crafts.map((k) => [k, upload(craftDisplay(k))]));
  const portico = upload(durbarFront()),
    buntingLine = upload(pennants()),
    bellTower = upload(greatBell()),
    octagonal = upload(octagonalTemple()),
    royal = upload(royalCourt());
  const idol = upload(bhairavMesh()),
    lamps = upload(offeringsMesh());
  const traders = upload(maruMarket()),
    toys = upload(toyBunch());
  const templeParts = new Map<string, Part>();
  const mandirs = temples.map((t) => {
    const key = [t.kind, t.w, t.d, t.levels, t.roofs, t.stair, t.rise, t.run].join('/');
    if (!templeParts.has(key)) templeParts.set(key, upload(templeMesh(t)));
    return { t, mesh: templeParts.get(key)! };
  });
  const stoneLion = upload(guardian('stone'));
  const townhouses = Array.from({ length: 6 }, (_, i) => upload(newarHouse(i)));
  return {
    lane({  }: Frame) {
      draw(maru, 0, 0, 0);
    },
    square({ cam, p, time, facing }: Frame) {
      if (facing(squareX + 56, squareZ + 115, 124)) {
        if (
          facing(squareX + 114, squareZ + 92, 67) &&
          Math.hypot(cam.x - squareX - 114, cam.z - squareZ - 92) < 150
        ) {
          if (facing(squareX + 99, squareZ + 77, 43)) draw(galleryWing, squareX, 0.075, squareZ);
          if (facing(squareX + nautalle.lookX, squareZ + nautalle.lookZ, 17))
            draw(palaceTower, squareX + nautalle.lookX, 0.075, squareZ + nautalle.lookZ);
          if (facing(squareX + kumari.lookX, squareZ + kumari.lookZ, 19))
            draw(kumariHouse, squareX + kumari.lookX, 0.075, squareZ + kumari.lookZ);
          if (facing(squareX + 149, squareZ + 96, 61)) draw(shopHouses, squareX, 0.075, squareZ);
          if (facing(squareX + 124, squareZ + 27, 34)) {
            draw(ticketCourt, squareX, 0.075, squareZ);
            endShops.forEach(([offset, kind]) => {
              const x = squareX + offset,
                z = squareZ + 37.38;
              if (facing(x, z, 5) && Math.hypot(cam.x - x, cam.z - z) < 58)
                draw(pasals.get(kind)!, x, 0.075, z);
            });
            for (let i = 0; i < 6; i++) {
              const x = squareX + 125 + Math.sin(i * 9.6) * 2,
                z = squareZ + 44 + Math.cos(i * 4.2) * 2.55;
              const distance = Math.hypot(x - p.x, z - p.z);
              if (distance < 32 && distance > 0.45)
                draw(
                  pigeons[i === 2 ? 1 : 0][Math.sin(i + time * 2) > 0 ? 1 : 0],
                  x,
                  0.075,
                  z,
                  0.91,
                  i * 3.64,
                );
            }
          }
          draw(platform, squareX, 0.075, squareZ);
          pathShops.forEach((kind, i) => {
            const x = squareX + 144.6,
              z = squareZ + 42 + i * 6;
            if (facing(x, z, 6) && Math.hypot(cam.x - x, cam.z - z) < 58)
              draw(pasals.get(kind)!, x, 0.075, z, 1, -Math.PI / 2);
          });
          for (const q of booths) {
            const x = squareX + q.x,
              z = squareZ + q.z,
              y = 0.075 + terrace.height;
            if (!facing(x, z, 4) || Math.hypot(cam.x - x, cam.z - z) > 73) continue;
            draw(craftTables.get(q.kind)!, x, y, z, 1, q.yaw);
            if (q.shade) draw(canopies[q.shade - 1], x, y, z, 1, q.yaw);
          }
          for (const [x, z] of carriageRow) draw(cab, squareX + x, 0.075, squareZ + z, 1, -Math.PI / 2);
          draw(toys, squareX + 118.8, 0.16, squareZ + 99, 1, 0.25 * Math.sin(time));
        }
        if (facing(squareX + 62, squareZ + 132, 53)) {
          draw(portico, squareX, 0.075, squareZ);
          gl.uniform1f(u.surface, -4);
          draw(buntingLine, squareX, 0.075, squareZ);
          gl.uniform1f(u.surface, 2);
        }
        if (facing(squareX + 16, squareZ + 122, 30)) {
          draw(pasals.get('clay')!, squareX + 35, 0.075, squareZ + 129.36, 0.94, Math.PI);
          draw(bellTower, squareX + bell.lookX, 0.075, squareZ + bell.lookZ);
          draw(octagonal, squareX + octagon.lookX, 0.075, squareZ + octagon.lookZ, 1, Math.PI);
          draw(royal, squareX, 0.075, squareZ);
        }
        const bx = squareX + bhairav.lookX,
          bz = squareZ + bhairav.lookZ;
        if (facing(bx, bz, 10) && Math.hypot(cam.x - bx, cam.z - bz) < 105) {
          gl.uniform1f(u.surface, 2.1);
          draw(idol, bx, 0.075, bz, 1, -Math.PI / 2);
          draw(lamps, bx, 0.075, bz, 1, -Math.PI / 2);
          gl.uniform1f(u.surface, 2);
          for (const s of [-1, 1])
            draw(guardians.lion, bx - 2.31, 0.075, bz + s * 3.22, 0.86, -Math.PI / 2 + s * 0.14);
        }
        if (
          facing(squareX + 99, squareZ + 154, 43) &&
          Math.hypot(cam.x - squareX - 92, cam.z - squareZ - 154) < 126
        ) {
          draw(hall, squareX + kastha.lookX, 0.075, squareZ + kastha.lookZ);
          draw(south, squareX, 0.075, squareZ);
          draw(brassShrine, squareX + binayak.lookX, 0.075, squareZ + binayak.lookZ);
          draw(taxi, squareX + 101, 0.075, squareZ + 157, 1, -0.12);
          for (const s of [-1, 1])
            draw(stoneLion, squareX + 113.25, 0.625, squareZ + 129 + s * 2.4, 0.74, -Math.PI / 2);

          draw(guardians.garuda, squareX + garuda.lookX, 1.51, squareZ + garuda.lookZ, 1);
          parkedBikes.forEach(([x, z], i) =>
            draw(
              bikeMesh(i % 2 ? 'street' : 'city'),
              squareX + x,
              0.075,
              squareZ + z,
              1,
              -1.21 + 0.12 * Math.sin(41 * i),
            ),
          );
        }
        draw(durbar, squareX, 0, squareZ);
        if (cam.x > squareX - 28 && cam.z > squareZ + 70 && facing(squareX + 70, squareZ + 145, 37)) {
          draw(traders, squareX, 0.075, squareZ);
          draw(toys, squareX + balloons[0], 0.16, squareZ + balloons[1], 1, 0.35 * Math.sin(time * 0.78));
          for (const [x, z, angle] of cabs) draw(cab, squareX + x, 0.075, squareZ + z, 1, Math.PI + angle);
          draw(dog, squareX + 57.45, 0.08, squareZ + 145.2, 1.13, 1.18);
          gl.uniform1f(u.surface, -5);
          draw(jacaranda, squareX + 63.4, 0.075, squareZ + 157.4, 0.741);
          draw(jacaranda, squareX + 102, 0.075, squareZ + 151, 0.84);
          gl.uniform1f(u.surface, 2);
        }
        for (const { t, mesh } of mandirs) {
          const x = squareX + t.x,
            z = squareZ + t.z,
            angle = (t.face * Math.PI) / 2;
          if (!facing(x, z, 14) || Math.hypot(cam.x - x, cam.z - z) > 127) continue;
          draw(mesh, x, 0.075, z, 1, angle);
          if (t.kind === 'maju' || t.kind === 'ganesh' || t.kind === 'pavilion') continue;
          const seat = guardianSeat(t);
          for (const s of [-1, 1])
            draw(
              stoneLion,
              x + seat.z * Math.sin(angle) + s * seat.x * Math.cos(angle),
              0.075 + seat.y,
              z + seat.z * Math.cos(angle) - s * seat.x * Math.sin(angle),
              seat.scale,
              angle + s * 0.12,
            );
        }
      }
    },
    houses({ cam, facing }: Frame) {
      for (const { x, z, angle, style } of newarRow)
        if (
          facing(x, z, 9) &&
          Math.hypot(x - cam.x, z - cam.z) < 119 &&
          (cam.y > 10 || Math.abs(x - cam.x) > 4.86 || Math.abs(z - cam.z) > 4.86)
        )
          draw(townhouses[style], x, 0, z, 1, angle);
    },
  };
}
