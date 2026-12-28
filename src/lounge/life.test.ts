import { expect, it } from 'vitest';
import { initialWallet, readWallet, villagePurchase } from '../arcade/shop';
import { arrival, blocked, busAt, driveBus, initialTraffic, patrol, nearby, places, placeNames, stores, weather } from './life';
import { floorHeight, travel } from './terrain';
import { residents } from './ambient';

it('charges five play coins for tea and grants only one blessing per local day across reloads',()=>{
  const today=new Date(2026,11,25,23,59);
  const tomorrow=new Date(2026,11,26);
  const tea=villagePurchase(initialWallet,'tea');
  expect(tea.coins).toBe(initialWallet.coins-5);
  const empty={...tea,coins:4};
  expect(villagePurchase(empty,'tea')).toBe(empty);
  const first=villagePurchase(tea,'blessing',today,()=>.1);
  const saved=readWallet(JSON.stringify(first));
  expect(saved.coins).toBe(tea.coins+25);
  expect(villagePurchase(saved,'blessing',today,()=>0)).toBe(saved);
  const next=villagePurchase(saved,'blessing',tomorrow,()=>.9);
  expect(next.coins).toBe(saved.coins);
  expect(next.blessingDay).not.toBe(saved.blessingDay);
});

it('keeps the centre open to the tunnel and retires the old destinations',()=>{
  expect(travel({x:5.75,z:-27},0,80).z).toBeCloseTo(53);
  expect(placeNames.join(' ')).not.toMatch(/bridge|swing|ping|lake|temple|falls/i);
});
it('approaches both shop doors from either side',()=>{
  for(const name of stores){
    const p=places[name];
    for(const sign of [-1,1]){
      const end=travel({x:p.x,z:p.z+4*sign},0,-4*sign);
      expect(nearby(end)).toBe(name);
      expect(Math.abs(end.z-p.z)).toBeLessThan(2.14);
      expect(blocked(p.x,p.z,0)).toBe(true);
    }
  }
});
it('drives out of the rear tunnel, stops by the stairs, then turns back',()=>{
  expect(busAt(0).z).toBeGreaterThan(58);
  expect(busAt(40).z).toBeGreaterThan(58);
  expect(busAt(5).yaw).toBeGreaterThan(0);
  expect(busAt(26).yaw).toBeLessThan(0);
  const bus=busAt(13);
  expect(nearby(bus)).toBe('Bus stop');
  expect(bus.open).toBe(true);
  expect(residents(15,0).filter(p=>p.slot===3||p.slot===4)).toHaveLength(2);
  expect(weather(43).rain).toBe(1);
  expect(weather(650).day).toBeLessThan(.3);
  expect(patrol(0).z).toBeGreaterThan(patrol(18).z);
});
it('brakes, honks and resumes the timetable after a pedestrian clears the road',()=>{
  let traffic=initialTraffic,honks=0;
  const pedestrian={x:4.2,z:12};
  for(let i=0;i<130;i++){
    traffic=driveBus(traffic,.1,[pedestrian]);
    if(traffic.honk)honks++;
    expect(busAt(traffic.time).z).toBeGreaterThan(pedestrian.z+4);
  }
  expect(honks).toBeGreaterThan(0);
  for(let i=0;i<100;i++)traffic=driveBus(traffic,.1,[]);
  expect(busAt(traffic.time).open).toBe(true);
});
