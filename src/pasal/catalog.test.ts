import { describe, expect, it } from 'vitest';
import { buildModel } from '../character/model';
import { readLook } from '../character/catalog';
import { buyItem, initialWallet, readWallet } from '../arcade/shop';
import { currencyOf, footwear, garmentNames, garments, jewelKind, jewellery, jewelNames, jewelSlot, shoeNames } from './catalog';
import { jewelDisplay } from '../character/jewels';
import { jewelleryStore } from './jewellery';
import { pahiranStore } from './room';
import { gamepalStore } from './gamepal';

describe('Pahiran catalog', () => {
  it('prices four women and four men sets between 3,500 and 10,000 coins', () => {
    const pahiran = garments.filter((g) => g.store === 'Pahiran');
    expect(pahiran.filter((g) => g.who === 'Women')).toHaveLength(4);
    expect(pahiran.filter((g) => g.who === 'Men')).toHaveLength(4);
    const gamepal = garments.filter((g) => g.store === 'Gamepal' && !('cased' in g));
    expect(gamepal.filter((g) => g.who === 'Women')).toHaveLength(10);
    expect(gamepal.filter((g) => g.who === 'Men')).toHaveLength(8);
    expect(gamepal.map((g) => g.price)).toEqual([4500, 4500, 7000, 5500, 5500, 5500, 10000, 4500, 5500, 5500, 7500, 5500, 4500, 8500, 3500, 4500, 6000, 6500]);
    for (const g of garments.filter((x) => !('cased' in x))) expect(g.price).toBeGreaterThanOrEqual(3500), expect(g.price).toBeLessThanOrEqual(10000);
    expect(footwear.filter((s) => s.who === 'Women')).toHaveLength(3);
    expect(footwear.filter((s) => s.who === 'Men')).toHaveLength(2);
  });
  it('sells the ten glass-case sets for 50 to 500 cash, five each for women and men', () => {
    const cased = garments.filter((g) => 'cased' in g);
    expect(cased.filter((g) => g.who === 'Women')).toHaveLength(5);
    expect(cased.filter((g) => g.who === 'Men')).toHaveLength(5);
    for (const g of cased) expect(currencyOf(g.name)).toBe('cash'), expect(g.price).toBeGreaterThanOrEqual(50), expect(g.price).toBeLessThanOrEqual(500);
    expect(Math.min(...cased.map((g) => g.price))).toBe(50);
    expect(Math.max(...cased.map((g) => g.price))).toBe(500);
    const rich = { ...initialWallet, cash: 120 };
    const bought = buyItem(rich, 'Cream Shawl Daura');
    expect(bought).toMatchObject({ cash: 70, coins: initialWallet.coins, wardrobe: ['Cream Shawl Daura'] });
    expect(buyItem(initialWallet, 'Cream Shawl Daura')).toBe(initialWallet);
  });
  it('buys once, with enough coins, and keeps purchases through a save', () => {
    const bought = buyItem(initialWallet, 'Linen Daura Set');
    expect(bought.coins).toBe(initialWallet.coins - 3500);
    expect(bought.wardrobe).toEqual(['Linen Daura Set']);
    expect(buyItem(bought, 'Linen Daura Set')).toBe(bought);
    expect(buyItem({ ...initialWallet, coins: 100 }, 'Velvet Coin Set').coins).toBe(100);
    const saved = readWallet(JSON.stringify({ ...bought, wardrobe: [...bought.wardrobe!, 'Not a shirt', 'Linen Daura Set'] }));
    expect(saved.wardrobe).toEqual(['Linen Daura Set']);
  });
  it('reads special looks and rejects unknown names', () => {
    expect(readLook(JSON.stringify({ special: 'Phulbutta Shawl Set', shoes: 'Soontara Runner' }))).toMatchObject({
      special: 'Phulbutta Shawl Set',
      shoes: 'Soontara Runner',
    });
    expect(readLook(JSON.stringify({ special: 'Cape', shoes: 'Boots' }))).toMatchObject({ special: 'None', shoes: 'Default' });
  });
  it('keeps every garment and shoe within 16-bit mesh indices, heavily accessorised', () => {
    for (const special of garmentNames)
      for (const shoes of shoeNames)
        for (const frame of ['Female', 'Male'] as const) {
          const l = { ...readLook(null), frame, special, shoes, hair: 'Braid', earrings: 'Drops', necklace: 'Pearls', bangles: 'Gold stack', glasses: 'Type I', hat: 'Dhaka Topi', build: 'Full' } as const;
          const m = buildModel(l as never);
          expect(m.vertices.length / 11).toBeLessThanOrEqual(65535);
          let top = 0;
          for (const i of m.indices) if (i > top) top = i;
          expect(top).toBeLessThan(m.vertices.length / 11);
          expect(m.vertices.every(Number.isFinite)).toBe(true);
        }
  }, 60000);
  it('prices the twelve necklaces in the order of the owner\'s photos', () => {
    const prices = (kind: string) => jewellery.filter((j) => j.kind === kind).map((j) => j.price);
    expect(prices('Necklace')).toEqual([5000, 15000, 8000, 7000, 7500, 3000, 1500, 4500, 1000, 1500, 2000, 5000]);
    expect(prices('Earrings')).toEqual([3000, 1000, 7000, 5000, 1000, 1000, 3500, 8000, 12000, 2000, 1500]);
    expect(prices('Bracelet')).toEqual([1000, 6500, 2500, 1200, 11000, 7500, 850, 1450]);
    expect(readLook(JSON.stringify({ earJewel: 'Pearl Huggie Drops', wristJewel: 'Big Bead Stack' }))).toMatchObject({ earJewel: 'Pearl Huggie Drops', wristJewel: 'Big Bead Stack' });
    expect(readLook(JSON.stringify({ earJewel: 'Rose Heart Pendant' })).earJewel).toBe('None');
    const bought = buyItem(initialWallet, 'Sapphire Teardrop');
    expect(bought.coins).toBe(initialWallet.coins - 7500);
    expect(readWallet(JSON.stringify(bought)).wardrobe).toEqual(['Sapphire Teardrop']);
    expect(readLook(JSON.stringify({ jewel: 'Pearl Ribbon Pendant' })).jewel).toBe('Pearl Ribbon Pendant');
    expect(readLook(JSON.stringify({ jewel: 'Tiara' })).jewel).toBe('None');
  });
  it('keeps every jewellery piece, worn over any outfit or on its display, within 16-bit mesh indices', () => {
    for (const jewel of jewelNames) {
      const bust = jewelDisplay(jewel);
      expect(bust.vertices.length / 11).toBeLessThanOrEqual(65535);
      expect(bust.vertices.every(Number.isFinite)).toBe(true);
      for (const special of ['None', ...garmentNames])
        for (const frame of ['Female', 'Male'] as const) {
          const l = { ...readLook(null), frame, special, [jewelSlot[jewelKind(jewel)!]]: jewel, hair: 'Braid', earrings: 'Drops', bangles: 'Gold stack', glasses: 'Type I', hat: 'Dhaka Topi', build: 'Full' };
          const m = buildModel(l as never);
          expect(m.vertices.length / 11).toBeLessThanOrEqual(65535);
        }
    }
  }, 240000);
});

describe.each([pahiranStore, gamepalStore, jewelleryStore])('$title room', (store) => {
  const { clear, displays, nearest, spawn } = store;
  it('lets the player reach every display from open floor', () => {
    expect(clear(spawn.x, spawn.z)).toBe(true);
    for (const [i, d] of displays.entries()) {
      const spots: { x: number; z: number }[] = [];
      for (let dx = -3; dx <= 3; dx += 0.25) for (let dz = -1.5; dz <= 1.5; dz += 0.25) spots.push({ x: d.x + dx, z: d.z + dz });
      expect(spots.some((p) => clear(p.x, p.z) && nearest(p.x, p.z) === i), d.name).toBe(true);
    }
  });
  it('places each women set on the left and each men set on the right', () => {
    for (const d of displays) {
      const g = garments.find((x) => x.name === d.name);
      if (d.kind === 'garment' && g && !('cased' in g)) expect(Math.sign(d.x)).toBe(g.who === 'Women' ? -1 : 1);
    }
  });
});
