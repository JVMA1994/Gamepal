import { expect, it } from 'vitest';
import { arrival, nearby } from './life';
import { floorHeight, travel } from './terrain';
import { bounds, onBuilding } from './village';
import { highlands, penSize, gradeFactor, hillside, pens, stops, trailBridges } from './highlands';
import { course, finished, finishTime, jump, newRace, placing, runnerAt, tickRace } from './gallop';
import { freeSpot } from './walking';
import { animalMesh, herds } from './livestock';
import { farmland, landscape, forest, upperTrail } from './highlandMesh';

it('keeps the former highland destinations outside the active map',()=>{
  for(const name of stops)expect(highlands[name].z).toBeGreaterThan(bounds.south);
});

it('builds finite meshes and populates each pasture',()=>{
  const animals=herds(15);
  const kinds=new Set(animals.map(a=>a.kind));
  expect(kinds.size).toBe(6);
  for(const build of [landscape,forest,farmland,upperTrail,...Array.from(kinds,kind=>()=>animalMesh(kind))]){
    const data=build();
    expect(data.length%33).toBe(0);
    expect(data.every(Number.isFinite)).toBe(true);
  }
});

it('ranks timed jumps, locks out repeated presses and settles the same across frame rates',()=>{
  for(const clears of [0,4,5]){
    const race=newRace();
    jump(race);
    expect(race.jumped).toBeLessThan(-3);
    for(const rail of course.hurdles.slice(0,clears)){
      tickRace(race,rail/course.speed-.5-race.time);
      jump(race);
      tickRace(race,.4);
      jump(race);
      expect(runnerAt(race).height).toBeGreaterThan(.9);
    }
    tickRace(race,30);
    expect(finished(race)).toBe(true);
    expect(race.cleared).toBe(clears);
    expect(placing(race)).toBe(clears===5?1:clears===4?2:3);
    expect(runnerAt(race).distance).toBeCloseTo(course.length);
  }
  const slow=newRace();
  while(!finished(slow))tickRace(slow,1/60);
  expect(finishTime(slow)).toBeCloseTo(18.25);
});

it('keeps all three grazing slopes walkable and slows uphill riders more than walkers',()=>{
  for(const name of ['Cow pasture','Goat farm','Yak pasture'] as const){
    const {x,z}=highlands[name];
    const {half,depth}=penSize(name);
    expect(half*2*depth).toBeGreaterThan(200);
    expect(hillside(x,z+11)-hillside(x,z)).toBeGreaterThan(2);

    const walk=gradeFactor(x,z,0,1,'walk');
    expect(walk).toBeLessThan(1);
    expect(gradeFactor(x,z,0,1,'cycle')).toBeLessThan(walk);
    expect(gradeFactor(x,z,0,-1,'cycle')).toBe(1);
    expect(gradeFactor(x,z,1,0,'walk')).toBe(1);
    expect(gradeFactor(x,z,0,0,'walk')).toBe(1);
  }
});

it('places bus passengers within reach of the stop',()=>{
  expect(nearby(arrival('Bus stop'))).toBe('Bus stop');
});
