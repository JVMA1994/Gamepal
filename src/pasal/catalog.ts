// Special clothes and shoes sold at Pahiran, the walk-in shop in Chautari.
// Basic outfits stay free in the character studio. These are bought with play
// coins and worn through Look.special and Look.shoes. Prices follow the amount
// of embroidery and handwork; they have no real-world value.

export const garments = [
  {
    name: 'Velvet Coin Set',
    store: 'Pahiran',
    who: 'Women',
    price: 10000,
    detail: 'Maroon velvet shawl with gold coin border, checked skirt, bead necklace and gold headband',
  },
  {
    name: 'Phulbutta Shawl Set',
    store: 'Pahiran',
    who: 'Women',
    price: 9500,
    detail: 'Hand-embroidered red velvet shawl over a blue brocade blouse, with an embroidered black skirt',
  },
  {
    name: 'Velvet Cholo Set',
    store: 'Pahiran',
    who: 'Women',
    price: 8500,
    detail: 'Gold-trimmed velvet wrap blouse, white patuka and a printed floral fariya',
  },
  {
    name: 'Dhaka Wrap Set',
    store: 'Pahiran',
    who: 'Women',
    price: 4500,
    detail: 'Printed blouse, green wrap skirt with woven dhaka bands and a dotted headscarf',
  },
  {
    name: 'Black Daura Suruwal',
    store: 'Pahiran',
    who: 'Men',
    price: 7500,
    detail: 'Dotted black daura suruwal with white patuka, black topi and red bead mala',
  },
  {
    name: 'Dhaka Border Daura',
    store: 'Pahiran',
    who: 'Men',
    price: 6000,
    detail: 'Light grey wrap daura and trousers edged in red dhaka, with a dhaka topi',
  },
  {
    name: 'Taupe Border Daura',
    store: 'Pahiran',
    who: 'Men',
    price: 5000,
    detail: 'Taupe wrap daura with a curved neckline and woven geometric border',
  },
  {
    name: 'Linen Daura Set',
    store: 'Pahiran',
    who: 'Men',
    price: 3500,
    detail: 'Natural linen wrap daura and trousers with black piping and tie closures',
  },
  // Gamepal Clothing on Durbar Marg, by the statue. Prices are the owner's.
  ...([
    ['Red Wrap Lungi Set', 'Women', 4500, 'Red wrap blouse with a checked black lungi and a woven floral hem'],
    ['Maroon Piped Cholo', 'Women', 4500, 'Short-sleeved maroon cholo with gold piping, tie bow and a checked lungi with paisley hem'],
    ['Turquoise Brocade Set', 'Women', 7000, 'Turquoise brocade blouse, red shawl with gold buttis, checked skirt, gold headband and bead necklace'],
    ['Velvet Phul Shawl', 'Women', 5500, 'Maroon velvet shawl embroidered with red flowers over a checked skirt, coral necklace and headband'],
    ['Silver Coin Shawl Set', 'Women', 5500, 'Red cholo with a black shawl of red flowers and a silver coin necklace'],
    ['White Print Fariya', 'Women', 5500, 'White cholo and fariya printed with red flowers, red borders, white shawl and green beads'],
    ['Brocade Apron Dress', 'Women', 10000, 'Turquoise gold brocade dress with a striped apron, black cardigan, fur hat and coral necklace'],
    ['Green Handloom Set', 'Women', 4500, 'Green blouse, handloom striped wrap skirt, yellow sash and white shawl'],
    ['Red Border Patasi', 'Women', 5500, 'Black patasi with a red border, patterned sleeves and a white shawl'],
    ['Diamond Blouse Set', 'Women', 5500, 'Red diamond-weave blouse, white bordered shawl and black skirt with red bands'],
    ['Striped Daura Suruwal', 'Men', 7500, 'Striped daura suruwal with maroon piping, white patuka and matching topi'],
    ['Embroidered Black Shirt', 'Men', 5500, 'Black short-sleeved shirt with embroidered bands, wooden buttons and khaki trousers'],
    ['White Dhaka Daura', 'Men', 4500, 'White wrap daura and trousers edged in multicolour dhaka'],
    ['Daura with Blazer', 'Men', 8500, 'Cream daura suruwal under a black blazer, with a pastel dhaka topi'],
    ['Pink Linen Daura', 'Men', 3500, 'Pink linen daura suruwal with a red dhaka topi'],
    ['Red Daura Waistcoat', 'Men', 4500, 'Red daura and trousers with a dhaka waistcoat and dhaka topi'],
    ['Kachhad Tartan Set', 'Men', 6000, 'White kachhad and shirt with crossed sashes, red tartan scarf, belt with sheathed khukuri and black topi'],
    ['Kachhad Waistcoat Set', 'Men', 6500, 'White shirt and kachhad, black waistcoat, embroidered white scarf and black topi'],
  ] as const).map(([name, who, price, detail]) => ({ name, store: 'Gamepal' as const, who, price, detail })),
  // Gamepal Clothing's glass cases: formal sets sold for cash, not coins.
  ...([
    ['Cream Shawl Daura', 'Men', 50, 'Cream brocade daura suruwal with a red velvet shawl edged in gold, red topi and velvet slippers'],
    ['Black Cape Daura', 'Men', 200, 'Dotted black daura with red embroidered borders, white patuka, gold necklace, khukuri and a white cape'],
    ['Ivory Sherwani Set', 'Men', 300, 'Ivory embroidered sherwani with a maroon velvet shawl, pearl strands, khukuri and velvet topi'],
    ['Sherpa Chuba Set', 'Men', 400, 'Dark chuba over a red shirt with a fur collar, white khata, woven apron, sashes and a fur hat'],
    ['Royal Velvet Cape Set', 'Men', 500, 'Red velvet daura embroidered in silver with pearl strands, a beaded blue cape and an embroidered cap'],
    ['Tiered Black Gown', 'Women', 50, 'Dotted black wrap top with red piping, a yellow waistband and a three-tier black skirt trimmed in red'],
    ['Pink Floral Cholo Set', 'Women', 150, 'Pink floral cholo with gold embroidery, pearl strands, a white floral shawl and a woven pink skirt'],
    ['Maroon Wrap Tunic', 'Women', 250, 'Long maroon velvet wrap tunic embroidered in gold over a navy skirt'],
    ['Silver Scallop Shawl Set', 'Women', 350, 'Maroon velvet with a silver-scalloped shawl, coral and coin necklaces and a peacock-border skirt'],
    ['Red Velvet Crown Set', 'Women', 500, 'Red velvet cholo and shawl in gold embroidery, a striped skirt, gold necklaces and a velvet crown'],
  ] as const).map(([name, who, price, detail]) => ({ name, store: 'Gamepal' as const, who, price, detail, currency: 'cash' as const, cased: true as const })),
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

// Gamepal Jewellery on Durbar Marg, beside Gamepal Clothing: necklaces on the
// centre island, earrings in the left case and bracelets in the right. Prices
// are the owner's, in the order of the photos.
const necklaces = [
  ['Rose Heart Pendant', 5000, 'Gold open heart set with garnets around a red enamel rose, on a fine twisted chain'],
  ['Emerald Cascade Collar', 15000, 'White-gold collar of diamond clusters and emeralds with a tiered fringe of pear drops'],
  ['Golden Vine Necklace', 8000, 'Gold branch of polished leaves around a small peridot, on a cable chain'],
  ['Pearl Ribbon Pendant', 7000, 'White pearl held in a twisted ribbon of pavé diamonds, on a white-gold chain'],
  ['Sapphire Teardrop', 7500, 'Blue pear-cut stone in a gold bezel under a crystal baguette bail, on a gold link chain'],
  ['Vintage Peace Medallion', 3000, 'Antique brass peace sign set with turquoise, pearls and beaded flowers'],
  ['Wooden Peace Cord', 1500, 'Hand-carved rosewood peace sign on a knotted black waxed cord'],
  ['Painted Bead Layers', 4500, 'Five strands of hand-painted wooden beads in orange, green, red, yellow and blue'],
  ['Murano Glass Strand', 1000, 'Blue and gold-leaf glass beads in mixed shapes with black spacers'],
  ['Turquoise Fringe Bib', 1500, 'Teal cord with carved brass tubes and a fringe of turquoise and brass drops'],
  ['Tibetan Silver Collar', 2000, 'Silver collar inlaid with turquoise and coral, on strands of seed beads'],
  ['Spiked Leather Choker', 5000, 'Black leather choker with a silver cross, spikes, layered chains and a padlock'],
] as const;
const earrings = [
  ['Turquoise Clover Studs', 3000, 'Gold four-petal studs edged in black enamel around a square turquoise'],
  ['Pearl Huggie Drops', 1000, 'Chunky gold huggies with a large white pearl drop'],
  ['Pink Petal Drops', 7000, 'Pink enamel flowers in gold rope frames with pavé diamond petals, on pavé huggies'],
  ['Emerald Line Drops', 5000, 'Four prong-set diamonds falling to a pear-cut emerald'],
  ['Enamel Swirl Hoops', 1000, 'Silver teardrop hoops in bright enamel with crystal swirls'],
  ['Briolette Cascade', 1000, 'Gold wire circles with ruby, amethyst, topaz, garnet, peridot and pink quartz drops'],
  ['Carved Leaf Drops', 3500, 'White-gold sprays of carved ruby, sapphire and emerald leaves with pavé diamonds'],
  ['Rainbow Gem Line', 8000, 'Ten coloured stones in gold rope settings ending in a pearl'],
  ['Silver Rain Tassels', 12000, 'Silver V huggies with seven fine beaded chains'],
  ['Amethyst Moon Chandeliers', 2000, 'Brass filigree crescents with crystal drops and amethyst points'],
  ['Mandala Fringe Hoops', 1500, 'Gold filigree mandala hoops with a beaded fringe'],
] as const;
const bracelets = [
  ['Lapis Heishi Bracelet', 1000, 'Lapis lazuli discs with silver spacers and an engraved silver clasp'],
  ['Garden Charm Stack', 6500, 'Five strands of pink, garnet and green beads with gold dragonfly, bee and flower charms'],
  ['Love Letter Stack', 2500, 'Grey and white clay discs, gold beads, LOVE letters, a heart and a gold cross'],
  ['Big Bead Stack', 1200, 'Seven strands of jasper, gold, wood, turquoise, malachite, quartz and silver beads'],
  ['Diamond Tennis Bracelet', 11000, 'A full line of round diamonds in gold four-prong settings'],
  ['Amethyst Leaf Cuff', 7500, 'Silver cuff with gold leaves, a large oval amethyst, rubies and emeralds'],
  ['Peace Wood Wrap', 850, 'Wrapped wooden beads with a turquoise peace sign, coloured rondelles and a sun charm'],
  ['Ember Seed Coil', 1450, 'Memory-wire coil of red, orange and bronze seed beads with glass beads'],
] as const;
const listed = <K extends string, T extends readonly (readonly [string, number, string])[]>(kind: K, list: T) =>
  list.map(([name, price, detail]) => ({ name: name as T[number][0], store: 'Jewellery' as const, kind, who: kind, price, detail }));
export const jewellery = [...listed('Necklace', necklaces), ...listed('Earrings', earrings), ...listed('Bracelet', bracelets)];
export type JewelKind = (typeof jewellery)[number]['kind'];
export type NecklaceName = (typeof necklaces)[number][0];
export type EarringName = (typeof earrings)[number][0];
export type BraceletName = (typeof bracelets)[number][0];

export type GarmentName = (typeof garments)[number]['name'];
export type Store = (typeof garments)[number]['store'];
export type ShoeName = (typeof footwear)[number]['name'];
export type JewelName = NecklaceName | EarringName | BraceletName;
export type ItemName = GarmentName | ShoeName | JewelName;
export const garmentNames = garments.map((g) => g.name) as GarmentName[];
export const shoeNames = footwear.map((s) => s.name) as ShoeName[];
export const jewelNames = jewellery.map((j) => j.name) as JewelName[];
export const necklaceNames = necklaces.map((j) => j[0]) as NecklaceName[];
export const earringNames = earrings.map((j) => j[0]) as EarringName[];
export const braceletNames = bracelets.map((j) => j[0]) as BraceletName[];
export const jewelKind = (name: string) => jewellery.find((j) => j.name === name)?.kind;
/** The Look field that holds a worn jewellery piece of each kind. */
export const jewelSlot = { Necklace: 'jewel', Earrings: 'earJewel', Bracelet: 'wristJewel' } as const;
export const itemNames: ItemName[] = [...garmentNames, ...shoeNames, ...jewelNames];

type Listing = { name: string; who: string; price: number; detail: string; currency?: 'cash' | 'coins'; cased?: boolean };
export function item(name: ItemName) {
  return (garments as readonly Listing[]).concat(footwear, jewellery).find((i) => i.name === name)!;
}
/** What an item is priced in: play coins, or cash for the glass-case sets. */
export const currencyOf = (name: ItemName) => item(name).currency ?? 'coins';
export const priceLabel = (name: ItemName) => {
  const { price } = item(name);
  return currencyOf(name) === 'cash' ? price.toLocaleString('en-US') + ' cash' : price.toLocaleString('en-US') + ' coins';
};

// Hats that complete a set when it is first worn. The player can change them later.
export const setHats: Partial<Record<GarmentName, { hat: string; hatColor: string; hatTrim: string }>> = {
  'Black Daura Suruwal': { hat: 'Topi', hatColor: '#15202d', hatTrim: '#15202d' },
  'Dhaka Border Daura': { hat: 'Dhaka Topi', hatColor: 'Original', hatTrim: 'Original' },
  'Striped Daura Suruwal': { hat: 'Topi', hatColor: '#3a1c24', hatTrim: '#3a1c24' },
  'Daura with Blazer': { hat: 'Dhaka Topi', hatColor: 'Original', hatTrim: 'Original' },
  'Pink Linen Daura': { hat: 'Dhaka Topi', hatColor: 'Original', hatTrim: 'Original' },
  'Red Daura Waistcoat': { hat: 'Dhaka Topi', hatColor: 'Original', hatTrim: 'Original' },
  'Kachhad Tartan Set': { hat: 'Topi', hatColor: '#15151a', hatTrim: '#15151a' },
  'Kachhad Waistcoat Set': { hat: 'Topi', hatColor: '#15151a', hatTrim: '#15151a' },
  'Cream Shawl Daura': { hat: 'Topi', hatColor: '#b3182a', hatTrim: '#b3182a' },
  'Black Cape Daura': { hat: 'Topi', hatColor: '#15151a', hatTrim: '#2c5fd0' },
  'Ivory Sherwani Set': { hat: 'Topi', hatColor: '#5a1020', hatTrim: '#5a1020' },
};
