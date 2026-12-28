import { residentCount, laneStart, farmerStart } from './ambient';
import { choices, palettes, shuffleLook, type Look } from '../character/catalog';
import { shuffled } from '../character/roster';
import { shepherds } from './foothills';
import { tablePlayerCount } from './gatherings';
import { crowdSize } from './sportsCircles';

// Deal wardrobe combinations without replacement. Even across different
// streets, two extras never share the same outfit and fabric combination.
export function villageCrowd(reserved: readonly Look[]) {
  const key = (look: Pick<Look, 'fabric' | 'outfit'>) => look.outfit + '/' + look.fabric;
  const occupied = new Set(reserved.map(key));
  const clothes = shuffled(
    choices.outfit.flatMap((outfit) => palettes.fabric.map((fabric) => ({ outfit, fabric }))),
  ).filter((pair) => !occupied.has(key(pair)));
  return Array.from({ length: crowdSize + residentCount }, (_, i): Look => {
    const child = i >= crowdSize + laneStart && i < crowdSize + farmerStart;
    const shepherd = i >= crowdSize + residentCount - shepherds.length;
    const player = child || (i >= tablePlayerCount && i < crowdSize);
    const styles = player
      ? ['Jersey', 'Track suit', 'Hoodie', 'Ripped denim']
      : shepherd
        ? ['Chuba', 'Daura']
        : ['Haku Patasi', 'Chuba', 'Daura', 'Hoodie', 'Ripped denim', 'Hip hop'];
    const slot = clothes.findIndex((c) => styles.includes(c.outfit));
    const [pair] = clothes.splice(Math.max(0, slot), 1);
    const look = shuffleLook(i % 2 ? 'Male' : 'Female');
    return {
      ...look,
      ...pair,
      hat: shepherd ? 'Dhaka Topi' : player ? 'None' : look.hat,
      beard: child ? 'None' : look.beard,
      glasses: player ? 'None' : look.glasses,
      ...(child ? { height: 151, headSize: 106, necklace: 'None', earrings: 'None' } : {}),
    };
  });
}
