import { presets } from '../character/catalog';
import type { CastLook } from '../character/model';
import { villageMesh } from './mesh';

type Drink = 'cosmo' | 'spritz' | 'red' | 'rocks';
function guest(name: string, base: number, drink: Drink, style: Partial<CastLook>) {
  const look: CastLook = {
    ...presets[base].look,
    hat: 'None',
    height: 170,
    build: 'Regular',
    outfit: 'Gala',
    trim: '#efbc69',
    tattoo: 'None',
    ...style,
  };
  return { name, look, drink };
}
export const regulars = [
  guest('Milan', 8, 'rocks', {
    evening: 'dinner',
    fabric: '#202238',
    hair: 'French crop',
    beard: 'Boxed',
    hairColor: '#160f16',
  }),
  guest('Isha', 4, 'spritz', {
    evening: 'cocktail',
    fabric: '#1d1927',
    hair: 'High bun',
    necklace: 'Pearls',
    earrings: 'Hoops',
    hairColor: '#170e17',
  }),
  guest('Riya', 2, 'cosmo', {
    evening: 'ruffles',
    fabric: '#e42136',
    hair: 'Bob',
    necklace: 'Pendant',
    earrings: 'Drops',
    hairColor: '#20111b',
  }),
  guest('Dev', 6, 'rocks', {
    evening: 'dinner',
    fabric: '#594147',
    hair: 'Quiff',
    beard: 'Goatee',
    hairColor: '#3c2019',
  }),
  guest('Anika', 1, 'red', {
    evening: 'cocktail',
    fabric: '#fff2df',
    hair: 'Waves',
    hairColor: '#713520',
    earrings: 'Pearls',
    trim: '#edc698',
  }),
  guest('Sahil', 7, 'spritz', {
    evening: 'dinner',
    fabric: '#162d28',
    hair: 'Slick back',
    beard: 'Boxed',
    glasses: 'Type I',
    trim: '#b42246',
  }),
  guest('Neha', 5, 'red', {
    fabric: '#951535',
    hair: 'Ponytail',
    necklace: 'Choker',
    earrings: 'Drops',
    trim: '#ee9375',
  }),
  guest('Tina', 0, 'cosmo', {
    evening: 'cocktail',
    fabric: '#186bd2',
    hair: 'Sweep',
    earrings: 'Hoops',
    necklace: 'Rope chain',
    hairColor: '#482223',
  }),
];

// The two counters face opposite directions. Keep the ordering lane free.
export function barGroup(z: number, front: 1 | -1) {
  return regulars.map((person, i) => {
    const pair = Math.floor(i / 2),
      side = i % 2 ? 1 : -1;
    const x = [-4.9, -1.87, 1.87, 4.9][pair] + side * 0.56;
    const yaw = Math.atan2(-side, front * (pair % 2 ? 0.39 : 0.25));
    return { ...person, x, z: z + front * (pair % 2 ? 0.18 : 0), yaw };
  });
}
const ease = (x: number) => {
  const t = Math.max(0, Math.min(1, x));
  return t * t * (3 - 2 * t);
};
export function barBeat(time: number, index: number) {
  const pair = Math.floor(index / 2);
  const beat = (time + pair * 3.14) % 12;
  const lift = ease((beat - 0.4) / 0.85) * ease((2.27 - beat) / 0.78);
  const start = (index % 2 ? 5.3 : 2.55) + pair * 0.19;
  const sip = ease((beat - start) / 0.95) * ease((start + 2.42 - beat) / 0.92);
  return { sip, lift, clock: time * (1.32 + 0.06 * index) + index * 2.4 };
}

// The origin is the grip. All rims are at the same height for the sip pose.
export function barGlass(drink: Drink) {
  const m = villageMesh(true);
  const crystal = '#c4e6f1',
    edge = '#fff4bf';
  const band = (y: number, h: number, r: number, s: number, c: string) =>
    m.branch([0, y, 0], [0, h, 0], r, s, c);
  const rocks = drink === 'rocks',
    wide = drink === 'cosmo',
    wine = drink === 'red';
  const rim = rocks ? 0.184 : wide ? 0.237 : wine ? 0.156 : 0.115;
  const liquid = rocks ? '#dc7621' : wide ? '#fa3e70' : wine ? '#941732' : '#ffc34b';
  if (!rocks) {
    band(-0.19, -0.16, 0.16, 0.14, crystal);
    band(-0.16, 0.14, 0.023, 0.024, crystal);
  }
  band(
    rocks ? -0.1 : 0.105,
    rocks ? -0.045 : 0.15,
    rocks ? rim : 0.027,
    rocks ? rim : wide ? 0.05 : 0.105,
    crystal,
  );
  band(rocks ? -0.045 : 0.15, 0.37, rocks ? rim : wide ? 0.05 : 0.105, wine ? 0.19 : rim, liquid);
  band(0.37, 0.38, wine ? 0.19 : rim, 0, liquid);
  band(0.37, 0.439, wine ? 0.19 : rim, rim, crystal);
  band(0.439, 0.454, rim + 0.006, rim + 0.006, edge);
  m.branch([-0.05, 0.18, wide ? 0.04 : 0.11], [-0.05, 0.41, rim * 0.97], 0.011, 0.014, '#ffffff');
  if (wide || drink === 'spritz') {
    m.branch([0.12, 0.32, 0], [0.23, 0.55, 0], 0.012, 0.01, edge);
    m.crown(0.2, 0.48, 0, 0.076, wide ? '#bcef46' : '#fb7124');
  }
  if (rocks) for (const x of [-0.068, 0.04]) m.box(x, 0.36, x, 0.106, 0.073, 0.1, '#ffebbd');
  return m.vertices();
}

// tablePose carries role, sip, idle clock and negative toast progress.
// Apply the same wrist target to the glass and arm before world rotation.
export const barPose = `
void barPose(inout vec3 p,inout vec3 n){
 float sip=tablePose.y,t=tablePose.z,lift=-tablePose.w;
 float chat=(1.-sip)*(1.-lift);
 vec3 wrist=vec3(.69,2.49+.09*sin(t),.75+.06*cos(t));
 wrist=mix(wrist,vec3(.04,3.04,1.39),lift);
 wrist=mix(wrist,vec3(.055,3.40,1.09),sip);
 if(tablePose.x < -6.5){
   p.yz=rotate(-.56*sip)*p.yz;
   n.yz=rotate(-.56*sip)*n.yz;
   p+=wrist+vec3(0.,0.,.059);
 }else if(joint==10.){
   float turn=.23*sin(t*.71)*chat;
   float nod=.091*sin(2.*t)*chat-.10*sip;
   p.xz=rotate(turn)*p.xz;
   p.yz=vec2(3.32,0.)+rotate(nod)*(p.yz-vec2(3.32,0.));
   n.xz=rotate(turn)*n.xz;n.yz=rotate(nod)*n.yz;
 }else if(abs(joint)>3.){
   float side=sign(joint);
   vec3 elbow=mix(vec3(.89,2.27,.16),vec3(.72,2.76,.76),lift);
   elbow=mix(elbow,vec3(.75,2.76,.71),sip);
   if(side<0.){
     float talk=chat*pow(max(0.,sin(t*1.17)),3.);
     wrist=mix(vec3(-.71,1.73,.39),vec3(-.84,2.67,.89),talk);
     elbow=vec3(-.84,2.28,.08+.13*talk);
   }
   float upper=clamp((2.96-pos.y)/.65,0.,1.);
   float lower=clamp((2.31-pos.y)/.81,0.,1.);
   p=pos+upper*mix(elbow-vec3(side*.69,2.31,0.),wrist-vec3(side*.80,1.50,.13),lower);
 }
}`;
