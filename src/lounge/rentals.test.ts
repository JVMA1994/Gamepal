import { expect, it } from 'vitest';
import { initialWallet, readWallet } from '../arcade/shop';
import { cancelRental, activeRental, rentVehicle, vehicles, type Vehicle } from './rentals';
import { cycleMesh } from './cycles';
import { nearby, arrival } from './life';
import { travel } from './terrain';

it('keeps independent paid rides through reloads, expiring exactly six hours later', () => {
  const start = 123456;
  const rented = rentVehicle({ ...initialWallet, coins: 35 }, 'city', start);
  expect(rented.coins).toBe(25);
  const loaded = readWallet(JSON.stringify(rented));
  const end = start + 6 * 3600000;
  expect(activeRental(loaded, end - 1)?.model).toBe('city');
  const both = rentVehicle(loaded, 'street', end - 1);
  expect(both.coins).toBe(0);
  expect(rentVehicle(both, 'classic', end - 1)).toBe(both);
  const switched = rentVehicle(readWallet(JSON.stringify(both)), 'city', end - 1);
  expect(switched.rental).toEqual(loaded.rental);
  expect(switched.coins).toBe(0);
  expect(rentVehicle(switched, 'street', end).rental).toEqual(both.rental);
  expect(activeRental(loaded, end)).toBeUndefined();
  expect(rentVehicle(loaded, 'street', end)).toMatchObject({ coins: 0, rental: { model: 'street' } });
});

it('rejects insufficient funds and unknown models without charging', () => {
  const wallet = { ...initialWallet, coins: 9 };
  expect(rentVehicle(wallet, 'city', 0)).toBe(wallet);
  expect(rentVehicle(wallet, 'other' as Vehicle, 0)).toBe(wallet);
  expect(activeRental({ ...wallet, rental: { model: 'other' as Vehicle, expires: 10 } }, 0)).toBeUndefined();
});

it('has a reachable counter and finite vehicle geometry for every rental', () => {
  const home = arrival('Cycle rental');
  expect(nearby(home)).toBe('Cycle rental');
  expect(travel(home, 0, 6).z).toBeLessThan(14);
  for (const model of Object.keys(vehicles) as Vehicle[]) {
    const mesh = cycleMesh(model);
    expect(mesh.length % 33).toBe(0);
    expect(mesh.every(Number.isFinite)).toBe(true);
  }
});

it('can return either ride and replace it without losing the other lease', () => {
  const both = rentVehicle(rentVehicle(initialWallet, 'city', 0), 'street', 1);
  expect(cancelRental(both, 'city', 2).rental).toEqual(both.rental);
  const returned = readWallet(JSON.stringify(cancelRental(both, 'street', 2)));
  expect(returned.rental).toBeUndefined();
  expect(returned.coins).toBe(both.coins);
  const next = rentVehicle(returned, 'classic', 3);
  expect(next.rental?.model).toBe('classic');
  expect(next.spareRental).toEqual(both.spareRental);
  expect(next.coins).toBe(both.coins - vehicles.classic.price);
});
