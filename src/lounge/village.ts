import { gateObstacle } from './foothills';
import { blocked } from './life';
import { stationObstacle } from './station';
import { games, type Game } from '../data/games';

export const districtNames = {
  Card: 'Market · Card houses',
  Board: 'Board games · Carrom by the homes',
  Outdoor: 'Village playing fields',
} as const;

export const bounds = { west: -60, east: 87, north: -55, south: 53 };
export const houseDepth = 4.5;
export const doorway = { width: 1.86, height: 2.75, recess: 1.18 };
export const porch = { depth: 1.55, rise: 0.17, overhang: 0.16 };
export const facing = (house: VillageHouse) => house.z > 20 ? -1 : 1;
export const houseFront = (house: VillageHouse) => house.z + (facing(house) * houseDepth) / 2;
export const signHeight = 2.86;

export interface VillageHouse {
  game: Game;
  x: number;
  z: number;
  width: number;
  style: number;
}

// Two rows of card houses overlook the market. Carrom shares the sports lane.
const plots: Record<Game['kind'], number[]> = {
  Card: [40, 49, 58, 67, 76, 32, 41, 50, 59],
  Board: [54,63,72,81],
  Outdoor: [-33,-22,-46],
};
export const houses: VillageHouse[] = (Object.keys(plots) as Game['kind'][]).flatMap(kind =>
  games.filter(g=>g.kind===kind).map((game,index,list)=>{
    const carrom=game.slug==='carrom';
    const plot=list.slice(0,index).filter(g=>g.slug!=='carrom').length;
    return {
      game,x:carrom?-44:plots[kind][plot],
      z:carrom?39:kind==='Board'?24:kind==='Card'&&index>=5?40:-3,
      width:kind==='Outdoor'?8:[6.6,6.9,7.15,6.5][index%4],
      style:index+(kind==='Board'?2:kind==='Outdoor'?3:0),
    };
  })
);

export function houseView(h: VillageHouse) {
  if(h.game.slug==='volleyball')return {x:h.x-4.03,z:9,angle:-.89};
  if(h.game.slug==='football')return {x:h.x+3.32,z:9,angle:.76};
  if(h.game.slug==='table-tennis')return {x:h.x,z:7,angle:.35};
  return { x: h.x, z: h.z + facing(h) * 5.7, angle: facing(h) < 0 ? Math.PI : 0 };
}

export function onBuilding(x: number, z: number, margin = 0) {
  return (
    gateObstacle(x, z, margin) ||
    blocked(x, z, margin) ||
    stationObstacle(x, z, margin) ||
    houses.some((h) => {
      const side = Math.abs(x - h.x),
        front = houseFront(h);
      if (side >= h.width / 2 + margin || Math.abs(z - h.z) >= houseDepth / 2 + margin) return false;
      return side > doorway.width / 2 - margin || (z - front) * facing(h) < -doorway.recess + margin;
    })
  );
}

export function porchAt(x: number, z: number) {
  return houses.find(
    (h) =>
      Math.abs(x - h.x) <= h.width / 2 + porch.overhang &&
      (z - houseFront(h)) * facing(h) <= porch.depth &&
      (z - houseFront(h)) * facing(h) >= -doorway.recess,
  );
}

// Only crossing inward through the mouth of the doorway enters a house.
export function enteredHouse(x: number, oldZ: number, newZ: number) {
  return houses.find((h) => {
    const dir = facing(h),
      threshold = houseFront(h) - dir * 0.3;
    return (
      Math.abs(x - h.x) <= doorway.width / 2 - 0.24 &&
      (oldZ - threshold) * dir > 0 &&
      (newZ - threshold) * dir <= 0
    );
  });
}
