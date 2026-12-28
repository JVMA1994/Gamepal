import { officers } from './station';
import { presets } from '@/src/character/catalog';
import type { CastLook } from '@/src/character/model';

export const uniforms: CastLook[] = officers.map(({ stick }, i) => ({
  ...presets[0].look,
  frame: 'Male',
  build: 'Regular',
  height: 170,
  face: (['Oval', 'Square', 'Round', 'Angular', 'Long'] as const)[i],
  hair: 'Buzz',
  hat: stick ? 'Beret' : 'Captain',
  earrings: 'None',
  lashes: 'Natural',
  beard: i === 2 ? 'Moustache' : 'None',
  skin: ['#c47e4f', '#e6a878', '#aa653e', '#d79260', '#be7442'][i],
  fabric: '#4899ef',
  trim: '#192d55',
  lipstick: 'Natural',
  police: { stick },
}));
