# Pahiran

Pahiran is the walk-in clothing and shoe shop in Chautari. It replaces the separate Clothing and Shoes houses. Basic outfits stay free in the character studio. Special sets and shoes are bought here with play coins and worn everywhere: in Chautari, Kathmandu, Rosie, Soltini and the studio. Play coins have no real-world value.

## What is sold

| Item | For | Coins |
| --- | --- | --- |
| Velvet Coin Set | Women | 10,000 |
| Phulbutta Shawl Set | Women | 9,500 |
| Velvet Cholo Set | Women | 8,500 |
| Dhaka Wrap Set | Women | 4,500 |
| Black Daura Suruwal | Men | 7,500 |
| Dhaka Border Daura | Men | 6,000 |
| Taupe Border Daura | Men | 5,000 |
| Linen Daura Set | Men | 3,500 |
| Velvet Slippers | Men | 1,500 |
| Beaded Sandals | Women | 3,200 |
| Soontara Runner | Men | 2,200 |
| Dhaka Slippers | Women | 1,800 |
| Soontara Dhaka | Women | 2,800 |

Prices follow the amount of embroidery and handwork, as the owner asked (3,500 to 10,000 for sets). Shoe prices are provisional. Soontara is the shop's own fictional shoe brand. Anyone can wear any item; "Women" and "Men" only place the display in the shop.

## How it works

- `src/pasal/catalog.ts`: names, prices, descriptions, and the hats that come with a set (black topi, dhaka topi).
- `src/character/special.ts`: the garments and shoes, built on the shared avatar body. Woven patterns are vertex colours on dense fabric meshes; embroidery, borders, sashes and jewellery are geometry. Cuffs and trouser hems are built inside the limb so they move with it.
- `src/character/model.ts`: `Look.special` replaces the studio outfit; `Look.shoes` replaces the default trainer. A `mannequin` cast look draws a smooth display head. If a heavily accessorised look passes 65,535 vertices, the model falls back to the lighter mesh.
- `src/arcade/shop.ts`: `Wallet.wardrobe` lists owned items; `buyItem` spends coins once per item.
- `src/pasal/room.ts`: the interior, after the owner's reference photo, plus collision and the display the player stands at. `src/pasal/renderer.ts` draws it; `app/pahiran.tsx` is the screen.
- `src/lounge/market.ts`: the Chautari storefront. `src/lounge/life.ts` places it at (36, 10) with `storeHalf` 6.6.
- `app/character.tsx`: owned special sets and shoes appear under Style. Choosing a studio outfit takes off a special set.

## Add an item

1. Add it to `garments` or `footwear` in `src/pasal/catalog.ts`.
2. Add its spec and details in `src/character/special.ts` (a `specs` entry for a garment, a `shoe` case for footwear), and a mannequin shoe pairing in `src/pasal/renderer.ts`.
3. Garments take the next free plinth in `src/pasal/room.ts`; add a row there if the side is full. Shoes join the table.
4. Run `npm test`: `src/pasal/catalog.test.ts` checks prices, purchases, saved looks, every item's mesh size with heavy accessories, and that each display can be reached.

## Open items

- Playtest the close-up camera and the 4.2 m/s walking speed on phones.
- The checks, prints and dhaka are painted per vertex; very close studio views show some softness.
