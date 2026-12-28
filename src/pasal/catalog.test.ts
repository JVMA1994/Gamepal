import { describe, expect, it } from 'vitest';
import { buildModel } from '../character/model';
import { readLook } from '../character/catalog';
import { buyItem, initialWallet, readWallet } from '../arcade/shop';
import { footwear, garmentNames, garments, shoeNames } from './catalog';
import { clear, displays, nearest, spawn } from './room';

describe('Pahiran catalog', () => {
  it('prices four women and four men sets between 3,500 and 10,000 coins', () => {
    expect(garments.filter((g) => g.who === 'Women')).toHaveLength(4);
    expect(garments.filter((g) => g.who === 'Men')).toHaveLength(4);
    for (const g of garments) expect(g.price).toBeGreaterThanOrEqual(3500), expect(g.price).toBeLessThanOrEqual(10000);
    expect(footwear.filter((s) => s.who === 'Women')).toHaveLength(3);
    expect(footwear.filter((s) => s.who === 'Men')).toHaveLength(2);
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
});

describe('Pahiran room', () => {
  it('lets the player reach every display from open floor', () => {
    expect(clear(spawn.x, spawn.z)).toBe(true);
    for (const [i, d] of displays.entries()) {
      const spots = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => {
        const a = (k / 8) * Math.PI * 2, r = d.kind === 'garment' ? 1.2 : 1.05;
        return { x: d.x + r * Math.sin(a), z: d.z + r * Math.cos(a) };
      });
      expect(spots.some((p) => clear(p.x, p.z) && nearest(p.x, p.z) === i)).toBe(true);
    }
  });
});
