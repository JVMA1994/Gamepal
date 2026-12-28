import { mountainFloor } from './foothills';
import { stationHeight } from './station';
import { atTennisTable } from './sportsCircles';
import { atGathering } from './gatherings';
import { bounds, onBuilding, porch, porchAt } from './village';
export type GroundPoint = { x: number; z: number };
export const tree = { x: -12, z: 14, radius: 1.07 };
export const platform = { half: 2.36, height: .76, steps: 3, tread: .36, width: 1.65 };
export const babaSeat = { x: tree.x + .62, z: tree.z + 1.61 };
export const babaName = 'Bishnu';
export function platformHeight(x:number,z:number) {
  const dx=x-tree.x, dz=Math.abs(z-tree.z);
  const {half,height,steps,tread,width}=platform;
  if(Math.max(Math.abs(dx),dz)<=half)return height;
  if(dx<=half || dz>width/2)return 0;
  const level=steps+1-Math.ceil((dx-half)/tread);
  return Math.max(0,level)*height/(steps+1);
}
export const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n));

export function floorHeight(x:number,z:number){
  return mountainFloor(x,z)+stationHeight(x,z)+platformHeight(x,z)+(porchAt(x,z)?porch.rise:0);
}

export function travel(from: GroundPoint, dx: number, dz: number) {
  let {x,z} = from;
  let bumped = false;
  function attempt(nx:number,nz:number) {
    nx=clamp(nx,bounds.west,bounds.east); nz=clamp(nz,bounds.north,bounds.south);
    if (Math.hypot(nx-babaSeat.x,nz-babaSeat.z)<.8) return;
    if (onBuilding(nx,nz,.24) || atGathering(nx,nz) || atTennisTable(nx,nz)) return;
    if (Math.hypot(nx-tree.x,nz-tree.z)<tree.radius+.26) { bumped=true; return; }
    if (Math.abs(floorHeight(nx,nz)-floorHeight(x,z))>.205) return;
    x=nx; z=nz;
  }
  const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.12));
  for(let i=0;i<steps;i++){ attempt(x+dx/steps,z); attempt(x,z+dz/steps); }
  return {x,z,bumped};
}

export const pitch=.225;
export const focal=1.76;
export function project(p: GroundPoint,y:number,camera:{x:number;y:number;z:number;tilt?:number},aspect:number) {
  const tilt=camera.tilt??pitch;
  const angle=(camera as {angle?:number}).angle || 0;
  const deltaX=p.x-camera.x, deltaZ=p.z-camera.z;
  const horizontal=deltaX*Math.cos(angle)-deltaZ*Math.sin(angle);
  const dz=-deltaX*Math.sin(angle)-deltaZ*Math.cos(angle), dy=y-camera.y;
  const depth=dz*Math.cos(tilt)-dy*Math.sin(tilt);
  return {x:.5+horizontal*focal/(2*depth*aspect),y:.5-(dy*Math.cos(tilt)+dz*Math.sin(tilt))*focal/(2*depth),depth};
}
