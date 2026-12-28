// Special clothes and shoes sold at Pahiran, the walk-in shop in Chautari.
// Basic outfits stay free in the character studio. These are bought with play
// coins and worn through Look.special and Look.shoes. Prices follow the amount
// of embroidery and handwork; they have no real-world value.

export const garments = [
  {
    name: 'Velvet Coin Set',
    who: 'Women',
    price: 10000,
    detail: 'Maroon velvet shawl with gold coin border, checked skirt, bead necklace and gold headband',
  },
  {
    name: 'Phulbutta Shawl Set',
    who: 'Women',
    price: 9500,
    detail: 'Hand-embroidered red velvet shawl over a blue brocade blouse, with an embroidered black skirt',
  },
  {
    name: 'Velvet Cholo Set',
    who: 'Women',
    price: 8500,
    detail: 'Gold-trimmed velvet wrap blouse, white patuka and a printed floral fariya',
  },
  {
    name: 'Dhaka Wrap Set',
    who: 'Women',
    price: 4500,
    detail: 'Printed blouse, green wrap skirt with woven dhaka bands and a dotted headscarf',
  },
  {
    name: 'Black Daura Suruwal',
    who: 'Men',
    price: 7500,
    detail: 'Dotted black daura suruwal with white patuka, black topi and red bead mala',
  },
  {
    name: 'Dhaka Border Daura',
    who: 'Men',
    price: 6000,
    detail: 'Light grey wrap daura and trousers edged in red dhaka, with a dhaka topi',
  },
  {
    name: 'Taupe Border Daura',
    who: 'Men',
    price: 5000,
    detail: 'Taupe wrap daura with a curved neckline and woven geometric border',
  },
  {
    name: 'Linen Daura Set',
    who: 'Men',
    price: 3500,
    detail: 'Natural linen wrap daura and trousers with black piping and tie closures',
  },
] as const;

export const footwear = [
  { name: 'Velvet Slippers', who: 'Men', price: 1500, detail: 'Red velvet slippers with a stitched rubber sole' },
  {
    name: 'Beaded Sandals',
    who: 'Women',
    price: 3200,
    detail: 'Red velvet sandals embroidered with gold beads, pearls and stones',
  },
  {
    name: 'Soontara Runner',
    who: 'Men',
    price: 2200,
    detail: 'Soontara navy running shoe with a grey side stripe',
  },
  { name: 'Dhaka Slippers', who: 'Women', price: 1800, detail: 'Handwoven dhaka slippers on a tan sole' },
  {
    name: 'Soontara Dhaka',
    who: 'Women',
    price: 2800,
    detail: 'Soontara maroon sneaker with a striped handloom side panel',
  },
] as const;

export type GarmentName = (typeof garments)[number]['name'];
export type ShoeName = (typeof footwear)[number]['name'];
export type ItemName = GarmentName | ShoeName;
export const garmentNames = garments.map((g) => g.name) as GarmentName[];
export const shoeNames = footwear.map((s) => s.name) as ShoeName[];
export const itemNames: ItemName[] = [...garmentNames, ...shoeNames];

export function item(name: ItemName) {
  return (garments as readonly { name: string; who: string; price: number; detail: string }[])
    .concat(footwear)
    .find((i) => i.name === name)!;
}

// Hats that complete a set when it is first worn. The player can change them later.
export const setHats: Partial<Record<GarmentName, { hat: string; hatColor: string; hatTrim: string }>> = {
  'Black Daura Suruwal': { hat: 'Topi', hatColor: '#15202d', hatTrim: '#15202d' },
  'Dhaka Border Daura': { hat: 'Dhaka Topi', hatColor: 'Original', hatTrim: 'Original' },
};
