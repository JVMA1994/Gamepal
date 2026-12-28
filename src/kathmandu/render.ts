import { skateStop } from '../games/skate/park';
import { playSigns,playSignMesh } from './playSigns';
import { parkGate,parkGround,platformSigns,routeBoard } from './busPark';
import { bays as busBays,gateX } from './transit';
import { inCameraPath } from './jamalPath';
import { annapurna } from './asonPath';
import { sukraScene } from './sukraPath';
import { rightMarket,rightLodge,rightShops } from './gangaRight';
import { juddhaShamsher } from './juddha';
import { newRoadShops,potteryRow,newRoadBazaar,newRoadJunction,shopScale,shopWidth } from './newRoad';
import { marketHouses,marketEnd } from './marketHouses';
import { nautalleDurbar } from './nautalle';
import { palaceSide,kumariGhar } from './gangaBuildings';
import { marketBase,canopy,craftDisplay } from './craftMarket';
import {
pathShops,
junction,
cornerTrees,
endShops,
wares as crafts,
displays as booths,
carriageRow,
kumari,
terrace,
tower as nautalle,
} from './gangaPath';
import { timberHall,ashoka,southMarket } from './maruSouth';
import { greatBell,octagonalTemple,royalCourt } from './northTemples';
import { durbarFront,pennants } from './durbarFront';
import { bhairavMesh,offeringsMesh } from './bhairav';
import {
bhairav,
kastha,
binayak,
bell,
octagon,bikes as parkedBikes,
garuda
} from './northCourt';
import { maruMarket,toyBunch,rickshaw } from './maruMarket';
import { temples,cabs,balloons } from './maruCourt';
import { templeMesh,guardianSeat } from './temples';
import {
altar,
altarTop,
niche,
nicheTop,
brickwork,
bunting,
fittings,
masonry,
pedestals,
perches,
} from './stairway';
import { broadleaf,grove,hillside,valleyRoofs } from './grove';
import { guardian } from './guardians';
import { sleepingDog,microbus,facade,fronts,streetscape } from './streetscape';
import { pasal } from './pasal';
import { bridge,yatkhaTree,yatkhaDog } from './dallu';
import { squareX,squareZ,inSquare } from './oldTown';
import { houses as newarRow,laneMesh,squareMesh,newarHouse } from './basantapur';
import { cycleMesh,cycleTrim } from '../lounge/cycles';
import { vehicles,type Vehicle } from '../lounge/rentals';
import { weather } from '../lounge/life';
import {
policeBikes,
policeVans,
margX,
margStart,
inMarg,
hotelZ,
mallZ,
beds,
circleZ,
gateZ,
palaceZ,
parking,
shops,
trees,
treeX,avenueTree,
} from './avenue';
import { homes,monument,street,saloon } from './boulevard';
import { garden,palace,parterre } from './palace';
import { hotel,waterShow } from './soltini';
import { retailFront } from './retail';
import { arcade,glazing } from './shops';
import { uniforms as officerLooks } from '../lounge/uniforms';
import { StreetContact } from '../games/streetContact';
import { mallGlass } from './durbarMall';
import { hall as longHall } from './jamalFlyover';
import type { ExpoWebGLRenderingContext as GL } from 'expo-gl';
import type { CastLook } from '../character/model';
import type { Look } from '../character/catalog';
import { tableCast } from '../character/tableCast';
import { athlete,program } from '../components/sports/athletes';
import { busMesh } from '../lounge/market';
import { vertex } from '../lounge/worldVertex';
import { approach,courtyard,landscape,tree } from './district';
import { market,marketBrick } from './hillMarket';
import { banners,courtBrick,courtTimber,pavingDetails,prayerCloth } from './templeCourt';
import { shikhara,votiveMesh } from './chaityas';
import {
rightRim,
rearRim,
redHalls,
shopRows,
sculptures,
pagodas,
whiteTemples,
displays,
parasols,
leftRim,
lions,
towers,
votives,
vajraSite,
votiveSizes,
} from './summit';
import {
galleries,
sanctuaries,
summitClear,
center,
ground,
pavilionWheels,
run,top,
wheels
} from './hill';
import { pigeon } from './courtLife';
import { shopMesh,shopMasonry } from './summitShops';
import { sculpture,steppedTemple } from './shrineGarden';
import { parasol,display } from './courtStalls';
import { buddha,macaque,vajra } from './statues';
import { gildedShrine } from './gildedShrine';
import { bronzeWheel,gallery } from './wheelGallery';
import { chaitya,prayerWheel,stupa } from './temple';

import { fragment } from './cityShader';
import type { Camera,Frame,Part,Player,Scene } from './scene';
import { trafficRenderer } from './renderTraffic';
import { peopleRenderer } from './renderPeople';
import { skateRenderer } from './renderSkate';
import { dashRenderer } from './renderDash';

// Builds the Kathmandu scene. Feature drawing lives in renderTraffic,
// renderPeople, renderSkate and renderDash; the fragment shader is in
// cityShader. Each frame calls them at fixed points: keep that order, since
// StreetContact and the shader uniforms depend on it.
export function cityRenderer(gl: GL, look: Look) {
  const shader = program(gl, '#define CITY\n#define SOLTINI\n' + vertex, fragment);
  const attrs = [
    shader.attr('pos', 3, 11, 0),
    shader.attr('normal', 3, 11, 3),
    shader.attr('pigment', 3, 11, 6),
    shader.attr('joint', 1, 11, 10),
  ];
  const u = Object.fromEntries(
    [
      'origin',
      'skating',
      'dashPose',
      'skateGrab',
      'skateFeet',
      'skateStunt',
      'bowlRiders',
      'streetRiders',
      'sizing',
      'yaw',
      'stride',
      'orbit',
      'tilt',
      'camera',
      'aspect',
      'surface',
      'frontage',
      'walker',
      'reach',
      'riding',
      'tablePose',
      'motion',
      'night',
      'showTime',
    ].map((k) => [k, shader.loc(k)]),
  );
  const parts: Part[] = [];
  function upload(data: Float32Array) {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    const part = { buffer, count: data.length / 11 };
    parts.push(part);
    return part;
  }
  const playSign = upload(playSignMesh()), visitSign = upload(playSignMesh(true));
  const sukra = sukraScene();
  const streetMeshes = new Map<(typeof sukra)[number]['build'], Part>();
  const paving = streetscape();
  const dog = upload(sleepingDog()),
    bloom = upload(broadleaf(4, false)),
    minivan = upload(microbus()),
    taxi = upload(saloon('#fbf6e4', true));
  const stone = upload(paving.stone),
    centerLines = upload(paving.paint),
    asphalt = upload(paving.asphalt),
    fixtures = upload(paving.fixtures);
  const facades = Array.from({ length: 12 }, (_, i) => upload(facade(i)));
  const shopKinds = new Set([
    ...fronts.map((f) => f.kind),
    ...pathShops,
    ...rightShops.map((s) => s.kind),
    ...newRoadShops.map((s) => s.kind),
    ...endShops.map(([, kind]) => kind),
  ]);
  const pasals = new Map([...shopKinds].map((k) => [k, upload(pasal(k))]));
  const maru = upload(laneMesh()),
    durbar = upload(squareMesh());
  const hall = upload(timberHall()),
    brassShrine = upload(ashoka()),
    south = upload(southMarket());
  const metalcraft = upload(rightMarket()),
    lodges = upload(rightLodge());
  const pottery = upload(potteryRow()),
    bazaar = upload(newRoadBazaar()),
    crossroads = upload(newRoadJunction()),
    shalik = upload(juddhaShamsher());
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
    toys = upload(toyBunch()),
    cab = upload(rickshaw());
  const templeParts = new Map<string, Part>();
  const mandirs = temples.map((t) => {
    const key = [t.kind, t.w, t.d, t.levels, t.roofs, t.stair, t.rise, t.run].join('/');
    if (!templeParts.has(key)) templeParts.set(key, upload(templeMesh(t)));
    return { t, mesh: templeParts.get(key)! };
  });
  const stoneLion = upload(guardian('stone'));
  const townhouses = Array.from({ length: 6 }, (_, i) => upload(newarHouse(i)));
  const city = upload(landscape()),
    plaza = upload(approach()),
    terminal = upload(parkGround()),
    entryGate = upload(parkGate()),
    stairSign = upload(platformSigns()),
    baySign = upload(routeBoard()),
    stairs = upload(masonry()),
    earth = upload(hillside()),
    rooftops = upload(valleyRoofs()),
    brick = upload(brickwork()),
    rails = upload(fittings()),
    flags = upload(bunting()),
    square = upload(courtyard());
  const wares = upload(market()),
    shopWalls = upload(marketBrick()),
    tower = upload(shikhara()),
    courtWalls = upload(courtBrick()),
    woodwork = upload(courtTimber()),
    offerings = upload(pavingDetails()),
    standards = upload(banners()),
    streamers = upload(prayerCloth()),
    jacaranda = upload(broadleaf(3, false));
  const flying = Array.from({ length: 7 }, (_, i) => upload(pigeon(false, false, -1.12 + i * 0.37)));
  const pigeons = [false, true].map((white) => [upload(pigeon(white, false)), upload(pigeon(white, true))]);
  const stepped = upload(steppedTemple()),
    umbrella = upload(parasol());
  const figures = new Map(
    [...new Set(sculptures.map((s) => s.finish))].map((k) => [k, upload(sculpture(k))]),
  );
  const stalls = new Map([...new Set(displays.map((s) => s.kind))].map((k) => [k, upload(display(k))]));
  const storefronts = new Map(
    [...new Set(shopRows.map((s) => s.style))].map((k) => {
      const walls = shopMasonry(k);
      return [k, { facade: upload(shopMesh(k)), walls: walls && upload(walls) }];
    }),
  );
  const shrinesByKind = new Map(
    Object.keys(votiveSizes).map((key) => [key, upload(votiveMesh(key as keyof typeof votiveSizes))]),
  );
  const dome = upload(stupa()),
    thunderbolt = upload(vajra()),
    goldDoor = upload(gildedShrine()),
    bays = galleries.slice(0, 2).map((q) => upload(gallery(q.end - q.start))),
    bronze = upload(bronzeWheel()),
    wheel = upload(prayerWheel()),
    statue = upload(buddha()),
    shrine = upload(chaitya());
  const guardians = {
    buddha: statue,
    lion: upload(guardian('lion')),
    snow: upload(guardian('snow')),
    elephant: upload(guardian('elephant')),
    garuda: upload(guardian('garuda')),
  };
  const woodland = [0, 1, 2].map((i) => ({
    near: upload(broadleaf(i, false)),
    far: upload(broadleaf(i, true)),
  }));
  const pine = upload(tree()),
    bus = upload(busMesh()),
    monkey = upload(macaque());
  const road = upload(street()),
    king = upload(monument()),
    palaceMesh = upload(palace()),
    park = upload(garden()),
    flowers = upload(parterre());
  const paints = ['#f7eee0', '#3a7184', '#c74434', '#4a515b'];
  const cars = paints.map((c) => upload(saloon(c)));
  const closeCars = paints.map((c) => upload(saloon(c,false,true)));
  const houses = Array.from({ length: 6 }, (_, i) => upload(homes(i)));
  // Build the more detailed window displays only as their block comes into view.
  const boutiques = shops.map((shop) => ({ ...shop, mesh: undefined as Part | undefined }));
  const ochreHall = upload(longHall()),
    glassCorner = upload(mallGlass()),
    patrol = upload(microbus(true)),
    uniforms = officerLooks.map(look => athlete(gl,look,true));
  const hotelMesh = upload(hotel()),
    jets = upload(waterShow()),
    arcades = ['DURBAR MARG', 'KINGS WAY'].map((name) => upload(arcade(name))),
    glass = upload(glazing());
  let closeTaxi: Part | undefined;
  const taxiAt = (distance: number) => distance < 19
    ? (closeTaxi ??= upload(saloon('#fbf6e4', true, true))) : taxi;
  const trims = new Map<boolean,Part>();
  function trim(motor:boolean,x:number,y:number,z:number,size:number,yaw:number) {
    if (!trims.has(motor)) trims.set(motor,upload(cycleTrim(motor)));
    draw(trims.get(motor)!,x,y,z,size,yaw);
  }
  const bikes = new Map<Vehicle, Part>();
  const bikeMesh = (kind: Vehicle) => {
    if (!bikes.has(kind)) bikes.set(kind, upload(cycleMesh(kind)));
    return bikes.get(kind)!;
  };
  const locals = tableCast.slice(4, 7).map((q) => athlete(gl, q.look, true));
  const player = athlete(gl, look, true);
  const people = tableCast.slice(0, 4).map((p) => athlete(gl, p.look, true));
  const pilgrims = ['#932039', '#c64620'].map((fabric, i) => {
    const look: CastLook = {
      ...tableCast[0].look,
      signature: 'shawl',
      hat: 'None',
      hair: 'Bald',
      outfit: 'Chuba',
      fabric,
      trim: i ? '#8e2130' : '#ff9925',
    };
    return athlete(gl, look, true);
  });
  parts.push(...uniforms,player, ...people, ...pilgrims, ...locals);
  const residents = [...people, ...locals];
  const contact=new StreetContact();
  const bodies=new Set<Part>([...residents,...pilgrims,...uniforms]);
  let playerY=0;
  function draw(part: Part, x: number, y: number, z: number, size = 1, yaw = 0, stride = 0, tracked = false) {
    if (!tracked && bodies.has(part) && Math.abs(y-playerY)<1) contact.add({x,z});
    gl.bindBuffer(gl.ARRAY_BUFFER, part.buffer);
    for (const bind of attrs) bind();
    gl.uniform3f(u.origin, x, y, z);
    gl.uniform1f(u.sizing, size);
    gl.uniform1f(u.yaw, yaw);
    gl.uniform1f(u.stride, stride);
    if (part.elements) {
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, part.elements);
      gl.drawElements(gl.TRIANGLES, part.count, gl.UNSIGNED_SHORT, 0);
    } else gl.drawArrays(gl.TRIANGLES, 0, part.count);
  }
  const scene: Scene = {
    gl, u, look, draw, upload, bikeMesh, trim, contact,
    cast: { player, people, locals, residents, pilgrims },
  };
  const traffic = trafficRenderer(scene, { minivan, taxi, taxiAt, cars, closeCars, bus, cab });
  const crowd = peopleRenderer(scene, { pigeons, flying });
  const skating = skateRenderer(scene, { woodland, monkey });
  const dash = dashRenderer(scene);
  return {
    contact,
    draw(cam: Camera, p: Player, angles: number[], time: number, lighting?: number) {
      playerY=ground(p.z,p.x,p.deck);
      contact.begin(time,p,!!p.bike);
      const width = gl.drawingBufferWidth,
        height = gl.drawingBufferHeight;
      gl.viewport(0, 0, width, height);
      const night = lighting ?? (1 - weather(time).day) / 0.84;
      gl.clearColor(0.52 - 0.48 * night, 0.788 - 0.723 * night, 0.975 - 0.84 * night, 1);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);
      gl.useProgram(shader.pr);
      gl.uniform3f(u.camera, cam.x, cam.y, cam.z);
      gl.uniform1f(u.tilt, cam.tilt);
      gl.uniform1f(u.night, night);
      gl.uniform1f(u.orbit, cam.angle);
      gl.uniform1f(u.aspect, width / height);
      gl.uniform3f(u.walker, p.x, ground(p.z, p.x, p.deck), p.z);
      gl.uniform1f(u.reach, 0);
      gl.uniform1f(u.surface, 1);
      gl.uniform1f(u.showTime, time);
      const nearMarg = Math.abs(cam.x - margX) < 110 && cam.z > margStart - 100 && cam.z < palaceZ + 80;
      if (nearMarg) draw(road, margX, 0, 0);
      if (p.z < 160 && cam.x < 96) {
        draw(plaza, 0, 0, 0);
        draw(square, 0, top, center);
        gl.uniform1f(u.surface, -1);
        draw(stairs, 0, 0, 0);
        gl.uniform1f(u.surface, -2);
        draw(brick, 0, 0, 0);
        gl.uniform1f(u.surface, -3);
        draw(earth, 0, 0, 0);
        gl.uniform1f(u.surface, -4);
        draw(flags, 0, 0, 0);
        gl.uniform1f(u.surface, 2);
        draw(rails, 0, 0, 0);
        gl.uniform1f(u.surface, 2.25);
        draw(dome, 0, top, center);
        gl.uniform1f(u.surface, 2);
        for (const q of pedestals) {
          if (Math.abs(q.z - cam.z) > 79) continue;
          const angle = q.kind === 'snow' || q.kind === 'buddha' ? -q.side * 0.21 : Math.PI + q.side * 0.23;
          draw(guardians[q.kind], q.x, q.y, q.z, q.scale, angle);
        }
        if (Math.abs(p.z + altar.end) < 82) {
          draw(statue, niche.x, nicheTop, -niche.end + 1.02, 0.86);
          draw(shrine, altar.x, altarTop, -altar.start - 2.37, 0.91);
        }
        if (cam.z < -112) draw(rooftops, 0, 0, 0);
        gl.uniform1f(u.surface, -5);
        for (const q of grove) {
          if (q.x > 11 && q.z > -45) continue;
          const d = Math.hypot(q.x - cam.x, q.z - cam.z);
          if (d > 110 || (d < 2.3 && cam.y > q.y + 3)) continue;
          if ((cam.x - q.x) * Math.sin(cam.angle) + (cam.z - q.z) * Math.cos(cam.angle) < -10) continue;
          const mesh = woodland[q.type];
          draw(d < 33 ? mesh.near : mesh.far, q.x, q.y, q.z, q.size, q.angle);
        }
      }
      gl.uniform1f(u.surface, 2);
      draw(city, 0, 0, 0);
      const facing = (x: number, z: number, pad: number) =>
        (cam.x - x) * Math.sin(cam.angle) + (cam.z - z) * Math.cos(cam.angle) > -pad || cam.y > 10;
      const frame: Frame = { cam, p, time, playerY, nearMarg, facing };
      if (nearMarg) {
        draw(king, margX, 0, circleZ);
        if (facing(margX, gateZ + 31, 55)) {
          draw(palaceMesh, margX, 0, 0);
          gl.uniform1f(u.surface, 1);
          draw(park, margX, 0, 0);
          gl.uniform1f(u.surface, 2);
          beds.forEach((b) => draw(flowers, margX + b.x, 0, b.z));
          for (const s of [-1, 1]) {
            for (let i = 0; i < 11; i++)
              draw(pine, margX + s * (38 + (i % 2) * 2), 0, gateZ - 4 + i * 6, 1.32 + (i % 3) * 0.22, i);
            for (let i = 4; i < 7; i++)
              draw(pine, margX + s * (7 + i * 5.3), 0, palaceZ - 5, 1 + (i % 3) * 0.21, i);
          }
        }
        for (const shop of boutiques) {
          if (Math.abs(cam.z - shop.z) > 148 || !facing(margX + 20 * shop.side, shop.z, shop.width / 2 + 9))
            continue;
          shop.mesh ??= upload(retailFront(shop));
          draw(shop.mesh, margX + 14 * shop.side, 0, shop.z, 1, (-shop.side * Math.PI) / 2);
        }
        draw(ochreHall, margX - 14, 0, 164, 1, Math.PI / 2);
        draw(houses[4], margX - 14, 0, 191, 1, Math.PI / 2);
        for (const side of [-1, 1]) {
          draw(arcades[side > 0 ? 0 : 1], margX + 24.3 * side, 0, circleZ + 4.16, 1, Math.PI);
          for (let j = 0; j < 2; j++)
            draw(houses[j + (side > 0 ? 0 : 3)], margX + side * (19.2 + 10 * j), 0, circleZ - 4.64);
        }
        if (facing(margX + 31, hotelZ, 31)) {
          draw(hotelMesh, margX + 14, 0, hotelZ, 1, -Math.PI / 2);
          if (Math.abs(cam.z - hotelZ) < 90) {
            gl.uniform1f(u.surface, 4);
            draw(jets, margX + 14, 0, hotelZ, 1, -Math.PI / 2);
            gl.uniform1f(u.surface, 2);
          }
        }
        if (Math.abs(cam.z - mallZ) < 85) {
          for (const z of policeVans) draw(patrol, margX - 7.3, 0, z, 1.04, Math.PI);
          for (const z of policeBikes) draw(bikeMesh('street'), margX - 7.3, 0, z, 1, 1.27);
          gl.uniform1f(u.surface,0);
          for (const [i, d] of [-16, -13, -8, -6, -3, 2, 4, 10, 12, 15, 17].entries()) {
            const x = margX - (i % 3 === 1 ? 11.02 : 12.77),
              z = mallZ + d;
            draw(uniforms[i % uniforms.length], x, 0.075, z, 0.36, Math.PI / 2 + 0.67 * Math.sin(3 * i));
          }
        }
        gl.uniform1f(u.surface,2);
        for (const car of parking) {
          const x = margX + car.x,
            d = Math.hypot(cam.x - x, cam.z - car.z);
          if (d > 2.4 && d < 95 && !inCameraPath(cam, p, x, car.z, 1.2))
            draw((d<19?closeCars:cars)[car.paint], x, 0, car.z, 1, car.x > 0 ? 0 : Math.PI);
        }
        gl.uniform1f(u.surface, -5);
        for (const s of [-1, 1])
          for (const [i, z] of trees.entries()) {
            if (!avenueTree(s,z)) continue;
            const x = margX + treeX(z) * s;
            if (!facing(x, z, 9) || Math.abs(cam.z - z) > 126) continue;
            const type = woodland[i % 3],
              d = Math.hypot(cam.x - x, cam.z - z);
            draw(
              d < 32 ? type.near : type.far,
              x,
              z > circleZ ? 0.72 : 0.37,
              z,
              0.64 + (i % 4) * 0.077,
              z * s,
            );
          }
        gl.uniform1f(u.surface, 2);
      }
      if (p.z > -60 && cam.x > -90) {
        draw(maru, 0, 0, 0);
        const dx = cam.x - squareX - junction.x,
          dz = cam.z - squareZ;
        if (Math.abs(dz + 63) < 204 && dx < 145 && dx > -774) {
          // Repeated bays and railings share one GPU buffer per mesh. Defer
          // construction until the corresponding stretch of street is visible.
          for (const { build, x, z, y, cx, cz, radius, range, yaw } of sukra) {
            const u = squareX + cx,
              v = squareZ + cz;
            if (!facing(u, v, radius) || Math.hypot(cam.x - u, cam.z - v) > range + radius) continue;
            let part = streetMeshes.get(build);
            if (!part) {
              part = upload(build());
              streetMeshes.set(build, part);
            }
            draw(part, squareX + x, 0.075 + y, squareZ + z, 1, yaw);
          }
        }
        if (Math.abs(dx) < 120 && dz < 140) {
          if (Math.abs(dz - 24) < 118 && facing(squareX + 100, squareZ + 24, 21))
            draw(pottery, squareX, 0.075, squareZ);
          if (Math.abs(dz + 21) < 137 && facing(squareX + 101, squareZ - 21, 42)) {
            draw(bazaar, squareX, 0.075, squareZ);
            draw(jacaranda, squareX + 92, 0.075, squareZ - 16.4, 0.77);
          }
          if (dz < 94 && facing(squareX + 102, squareZ - 78, 65)) {
            draw(crossroads, squareX, 0.075, squareZ);
            draw(shalik, squareX + junction.x, 0.075, squareZ + junction.z, 1, Math.PI);
            cornerTrees.forEach(([x, z], i) =>
              draw(i ? jacaranda : woodland[1].near, squareX + x, 0.238, squareZ + z, i ? 0.87 : 0.79),
            );
          }
          if (facing(squareX + 119, squareZ + 4, 39)) {
            draw(metalcraft, squareX, 0.075, squareZ);
            if (Math.abs(dz - 3) < 40) draw(bikeMesh('city'), squareX + 115.12, 0.075, squareZ + 3, 0.91);
          }
          if (facing(squareX + 120, squareZ - 47, 67)) {
            draw(lodges, squareX, 0.075, squareZ);
            for (let i = 0; i < 7; i++) {
              draw(
                i % 3 === 1 ? jacaranda : woodland[i % 3].near,
                squareX + 123 + 2 * (i % 2),
                0.075,
                squareZ - 69 - i * 6.6,
                0.83 + 0.07 * (i % 3),
                i,
              );
            }
          }
          gl.uniform1f(u.frontage, shopWidth);
          for (const shop of rightShops) {
            const x = squareX + shop.x,
              z = squareZ + shop.z;
            if (facing(x, z, 5) && Math.hypot(x - cam.x, z - cam.z) < 52)
              draw(pasals.get(shop.kind)!, x, 0.075, z, shopScale, -Math.PI / 2);
          }
          for (const shop of newRoadShops) {
            const x = squareX + shop.x,
              z = squareZ + shop.z;
            if (facing(x, z, 5) && Math.hypot(x - cam.x, z - cam.z) < 52)
              draw(pasals.get(shop.kind)!, x, 0.075, z, shopScale, Math.PI / 2);
          }
          gl.uniform1f(u.frontage, 0);
        }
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
        gl.uniform1f(u.surface, 2.41);
        draw(asphalt, 0, 0, 0);
        gl.uniform1f(u.surface, 2.48);
        draw(stone, 0, 0, 0);
        gl.uniform1f(u.surface, 2);
        draw(fixtures, 0, 0, 0);
        if (!p.race) draw(centerLines, 0, 0, 0);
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
        for (const { x, z, angle, style } of newarRow)
          if (
            facing(x, z, 9) &&
            Math.hypot(x - cam.x, z - cam.z) < 119 &&
            (cam.y > 10 || Math.abs(x - cam.x) > 4.86 || Math.abs(z - cam.z) > 4.86)
          )
            draw(townhouses[style], x, 0, z, 1, angle);
      }
      if (p.z < -run + 63) {
        gl.uniform1f(u.surface, 1);
        draw(offerings, 0, top, center);
        gl.uniform1f(u.surface, -2);
        draw(courtWalls, 0, top, center);
        draw(shopWalls, 0, top, center);
        const sx = Math.sin(cam.angle),
          sz = Math.cos(cam.angle);
        const inFront = (x: number, z: number, pad = 5) =>
          cam.y > top + 10 || (cam.x - x) * sx + (cam.z - center - z) * sz > -pad;
        // Cut away small freestanding objects crossing the camera boom,
        // keeping a steady following distance in the narrow aisles.
        const bx = cam.x - p.x,
          bz = cam.z - p.z;
        function visible(q: (typeof lions)[number]) {
          const dx = q.x - p.x,
            dz = center + q.z - p.z;
          const t = Math.min(1, (dx * bx + dz * bz) / Math.max(0.01, bx * bx + bz * bz));
          return !(
            t > 0 &&
            q.h > 0.94 + t * (cam.y - top - 1.32) &&
            Math.abs(dx - t * bx) < q.w * 0.44 + 0.14 &&
            Math.abs(dz - t * bz) < q.d * 0.44 + 0.14
          );
        }
        for (const q of shopRows) {
          const walls = storefronts.get(q.style)!.walls;
          if (walls && inFront(q.x, q.z)) draw(walls, q.x, top, center + q.z, 1, q.yaw);
        }
        gl.uniform1f(u.surface, -4);
        draw(streamers, 0, top, center);
        gl.uniform1f(u.surface, 2);
        draw(woodwork, 0, top, center);
        draw(standards, 0, top, center);
        draw(wares, 0, top, center);
        for (const q of shopRows)
          if (inFront(q.x, q.z)) draw(storefronts.get(q.style)!.facade, q.x, top, center + q.z, 1, q.yaw);
        for (const q of displays)
          if (inFront(q.x, q.z, 2)) draw(stalls.get(q.kind)!, q.x, top, center + q.z, 1, q.yaw);
        if (Math.hypot(p.x - 16, p.z - center - 5) < 32) {
          for (let i = 0; i < 16; i++) {
            const a = i * 2.4,
              phase = time * 1.43 + a;
            const x = 15.8 + 0.78 * Math.sin(a) + 0.11 * Math.sin(phase),
              z = 3.25 + 1.58 * Math.cos(a) + 0.1 * Math.cos(phase);
            if (
              !inFront(x, z, 1) ||
              Math.hypot(x - p.x, z + center - p.z) < 0.34 ||
              !summitClear(x, z + center)
            )
              continue;
            draw(
              pigeons[i % 4 === 0 ? 1 : 0][Math.sin(phase * 2) > 0.32 ? 1 : 0],
              x,
              top,
              center + z,
              0.87 + (i % 3) * 0.061,
              a + 0.31 * Math.cos(phase),
            );
          }
        }
        for (const hall of redHalls) {
          if (!inFront(hall.x, hall.z) || Math.hypot(hall.x - p.x, hall.z + center - p.z) > 30) continue;
          for (let i = 0; i < 5; i++)
            draw(
              pigeons[i === 2 ? 1 : 0][0],
              hall.x - 2.31 + i * 0.63,
              top + 6.08,
              center + hall.z + 4.45,
              1,
              i * 2.31 + 0.35 * Math.sin(i + time),
            );
        }
        for (const q of whiteTemples) draw(stepped, q.x, top, center + q.z);
        for (const q of sculptures)
          if (inFront(q.x, q.z, 1) && visible(q))
            draw(figures.get(q.finish)!, q.x, top, center + q.z, 1, q.yaw);
        for (const q of parasols) if (visible(q)) draw(umbrella, q.x, top, center + q.z);
        for (const q of pagodas.slice(1))
          for (const s of [-1, 1])
            draw(
              guardians.lion,
              q.x + 2.96,
              top + 0.22,
              center + q.z + s * 1.42,
              0.41,
              Math.PI / 2 - s * 0.13,
            );
        gl.uniform1f(u.surface, -6);
        for (const q of parasols)
          if (visible(q))
            draw(monkey, q.x + 0.74, top + 2.38, center + q.z, 0.72, 1.45 + Math.sin(time * 0.43 + q.z));
        gl.uniform1f(u.surface, 2);
        for (const q of towers) {
          // Cut away only the near tower as the orbit passes behind its tip.
          if (cam.orbitStupa && q.x * sx + q.z * sz > 0 && Math.abs(q.x * sz - q.z * sx) < 7.4) continue;
          draw(tower, q.x, top, center + q.z);
        }
        for (const q of votives) {
          if (!inFront(q.x, q.z, 2.5) || !visible(q)) continue;
          draw(shrinesByKind.get(q.kind)!, q.x, top, center + q.z, q.size);
          if (q.kind === 'lime' || (q.kind === 'tower' && q.size === 1)) {
            gl.uniform1f(u.surface, -6);
            if (q.kind === 'lime')
              draw(monkey, q.x + 1.02, top + 0.33, center + q.z + 1.32, 0.76, 0.8 + 0.3 * Math.sin(time));
            else draw(monkey, q.x + 1.28, top + 0.16, center + q.z + 0.7, 0.78, 1.24);
            gl.uniform1f(u.surface, 2);
          }
        }
        lions.forEach(
          (q, i) => visible(q) && draw(guardians.lion, q.x, top, center + q.z, 0.79, i ? -0.17 : 0.17),
        );
        pavilionWheels.forEach((w, i) =>
          draw(wheel, w.x, top + 0.164, w.z, 0.82, w.angle + angles[wheels.length + i]),
        );
        gl.uniform1f(u.surface, -5);
        if (Math.hypot(cam.x - leftRim + 1.5, cam.z - center - 1) > 6)
          draw(jacaranda, leftRim - 1.5, top - 3, center + 1, 1.5);
        for (let i = 0; i < 11; i++) {
          const x = i < 6 ? leftRim - 5 - (i % 2) * 3 : -38 + (i - 6) * 5.65;
          const z = i < 6 ? -21 + i * 8.8 : 33.6;
          if (Math.hypot(cam.x - x, cam.z - center - z) < 6) continue;
          draw(woodland[i % 3].near, x, top - 7.2 - (i % 3), center + z, 1.23 + (i % 4) * 0.185, i);
        }
        for (let i = 0; i < 23; i++) {
          const x = i < 10 ? rightRim + 4 + (i % 3) : i < 20 ? -37 + 8 * (i - 10) : 10 + (i - 20) * 10;
          const z = i < 10 ? -36 + i * 7.7 : i < 20 ? rearRim - 4 - (i % 3) : 33;
          if (!inFront(x, z, 7) || Math.hypot(cam.x - x, cam.z - center - z) < 6) continue;
          const tree = woodland[i % 3];
          draw(
            Math.hypot(p.x - x, p.z - center - z) < 31 ? tree.near : tree.far,
            x,
            top - 6.5,
            center + z,
            1.26 + (i % 4) * 0.19,
            i,
          );
        }
        gl.uniform1f(u.surface, 2);
        if (visible(vajraSite)) draw(thunderbolt, 0, top, center + vajraSite.z, vajraSite.size);
        for (const q of sanctuaries)
          if (inFront(q.x, q.z, 2)) draw(goldDoor, q.x, top, center + q.z, 1, q.angle);
        for (const q of galleries) draw(bays[q.short ? 0 : 1], 0, top, center, 1, q.angle);
        wheels.forEach((w, i) => {
          if (!inFront(w.x, w.z - center, 1)) return;
          draw(bronze, w.x, top, w.z, 1, w.angle + angles[i]);
          if ((i % 7 === 3 || i % 7 === 4) && i % 19 !== 6)
            draw(pigeons[i % 4 === 0 ? 1 : 0][0], w.x, top + 2.14, w.z, 0.84, i + 0.32 * Math.sin(time + i));
        });
        gl.uniform1f(u.surface, -6);
        for (let i = 6; i < wheels.length; i += 19) {
          const w = wheels[i];
          draw(monkey, w.x, top + 2.14, w.z, 0.64, w.angle + 0.38 * Math.sin(time * 0.56 + i));
        }
      }
      gl.uniform1f(u.surface, 0);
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
      gl.uniform1f(u.surface, -6);
      perches.forEach((q, i) => {
        if (Math.abs(q.z - p.z) < 37) {
          const glance = 0.49 * Math.sin(0.81 * time + i) + 0.19 * Math.sin(time * 2 + i);
          draw(monkey, q.x, q.y, q.z, q.size, -q.side * 1.32 + glance);
        }
      });
      if (p.z < -run + 24) {
        draw(monkey, -23.91, top, center + 19.43, 0.67, 0.62);
        if (cam.z < center + 26 || Math.abs(cam.x + 6.3) > 3 || cam.y > top + 4) {
          draw(monkey, -5.8, top + 0.75, center + 26.7, 1.12, 1.2 + Math.sin(time) * 0.4);
          draw(monkey, -6.87, top + 0.75, center + 26.7, 0.78, 2.1);
        }
      }
      gl.uniform1f(u.surface, 0);
      crowd.court(frame);
      if (!p.race && p.z > -16) {
        // Walkers use the same curve as the kerbs. Keep a passing lane clear
        // in each galli and turn back before the dwellings at either end.
        crowd.lanes(frame);
        traffic.dallu(frame);
      }
      if (!p.race && (nearMarg || (Math.abs(cam.z - squareZ + 29) < 139 && cam.x > squareX - 625))) {
        const nearby = (x: number, z: number, range: number) =>
          facing(x, z, 3) && Math.hypot(x - cam.x, z - cam.z) < range;
        crowd.sukra(frame);
        traffic.jamal(frame);
        if (nearby(squareX + annapurna.x, squareZ + annapurna.z, 30)) {
          for (let i = 0; i < 6; i++)
            draw(
              pigeons[i % 2][0],
              squareX + annapurna.x - 2.9 + 0.64 * i,
              3.586,
              squareZ + annapurna.z + 3.54,
              0.91,
              2.05 * i,
            );
        }
        if (nearby(squareX - 53, squareZ - 58, 26)) {
          for (let i = 0; i < 8; i++)
            draw(
              pigeons[i % 2][0],
              squareX - 51 - i * 0.61,
              0.075,
              squareZ - 58 + Math.sin(i * 4.1),
              1,
              i * 2.1,
            );
        }
      }
      crowd.squares(frame);
      crowd.promenades(frame);
      const arm = p.x * Math.cos(p.yaw) - (p.z - center) * Math.sin(p.yaw);
      if (Math.hypot(p.x, p.z - center) < 12 && Math.abs(arm) > 6) gl.uniform1f(u.reach, -Math.sign(arm));
      const y = ground(p.z, p.x, p.deck);
      skating.park(frame);
      if (p.race) dash(p, y);
      else if (p.skate) skating.rider(p, time);
      else if (p.bike) {
        const model = bikeMesh(p.bike);
        gl.uniform3f(u.riding, 0, p.travel / 0.32, p.travel / 0.89);
        draw(model, p.x, y, p.z, 1, p.yaw);
        trim(vehicles[p.bike].motor,p.x,y,p.z,1,p.yaw);
        gl.uniform3f(u.riding, vehicles[p.bike].motor ? 2 : 1, 0, p.travel / 0.89);
        draw(player, p.x, y + 0.246, p.z, 0.36, p.yaw);
        gl.uniform3f(u.riding, 0, 0, 0);
      } else if (
        (p.z > -run && p.x < squareX && !inSquare(p) && !inMarg(p)) ||
        Math.hypot(cam.x - p.x, cam.z - p.z) > 1.05
      ) {
        const dance = p.emote === 'Dance';
        if (p.emote) {
          gl.uniform4f(u.motion, Number(p.emote === 'Namaste'), p.emote === 'Wave' ? 2.38 + .45*Math.sin(time*11) : 0,
            Number(p.emote === 'Salute'), dance ? .16*Math.sin(time*8) : 0);
          if (dance) gl.uniform4f(u.tablePose, 0, 0, 0, .6 + .36*Math.sin(time*8));
        }
        draw(player, p.x, y, p.z, 0.36, p.yaw, p.stride);
        if (p.emote) gl.uniform4f(u.motion, 0, 0, 0, 0);
        if (dance) gl.uniform4f(u.tablePose, 0, 0, 0, 0);
      }
      if (nearMarg) {
        gl.uniform1f(u.surface, 3);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.depthMask(false);
        for (const shop of boutiques) {
          if (
            !shop.mesh ||
            shop.sign === 'TRAFFIC POLICE' ||
            Math.abs(shop.z - cam.z) > 75 ||
            !facing(margX + 14 * shop.side, shop.z, shop.width / 2 + 4)
          )
            continue;
          const mall = shop.sign === 'DURBAR MALL';
          gl.uniform1f(u.frontage, mall ? 0 : shop.width / 20);
          draw(mall ? glassCorner : glass, margX + 14 * shop.side, 0, shop.z, 1, (-shop.side * Math.PI) / 2);
        }
        gl.uniform1f(u.frontage, 0);
        gl.depthMask(true);
        gl.disable(gl.BLEND);
      }
      // Face the viewer, retaining depth tests so buildings hide distant signs.
      gl.uniform1f(u.surface, 12);
      for (const sign of playSigns) {
        const distance = Math.hypot(cam.x - sign.x, cam.z - sign.z);
        if (
          (sign.z === skateStop.z && (p.skate || p.x > 14)) ||
          distance > sign.reach ||
          distance < 1 ||
          cam.y > 9
        )
          continue;
        const size = Math.min(2.1, Math.max(0.83, distance * 0.093));
        draw(sign.visit ? visitSign : playSign, sign.x, sign.y + 0.065 * Math.sin(time * 2), sign.z, size, cam.angle);
      }
      gl.uniform1f(u.surface, 0);
      gl.endFrameEXP?.();
    },
    dispose() {
      for (const part of parts) {
        gl.deleteBuffer(part.buffer);
        if (part.elements) gl.deleteBuffer(part.elements);
      }
      gl.deleteProgram(shader.pr);
    },
  };
}
