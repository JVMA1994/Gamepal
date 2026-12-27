import { presets, type Look } from '../character/catalog';
import type { ExpoWebGLRenderingContext as GL } from 'expo-gl';
import { athlete } from '../components/sports/athletes';

// Negative tablePose.x selects a club animation. The hand targets share the prop
// positions below, in the model's local space before turning towards the table.
export const clubPose = `
void clubPose(inout vec3 p,inout vec3 n) {
  float phase=tablePose.y;
  bool arm=abs(joint)>3. && joint!=10.;
  if(tablePose.x> -1.5) {
    if(arm||joint==0.||joint==10.){
      if(joint==10.)p.yz=vec2(3.35,0.)+rotate(-.39)*(p.yz-vec2(3.35,0.));
      p.yz=vec2(1.65,0.)+rotate(.73)*(p.yz-vec2(1.65,0.));
      n.yz=rotate(.73)*n.yz;
    }else {
      p.z-=sign(joint)*.52*(1.-smoothstep(0.,1.66,pos.y));
    }
  }else if(joint==10.){
    p.xz=rotate(.14*sin(tablePose.z))*p.xz;
    p.y+=.027*sin(tablePose.z*2.);
  }
  if(!arm)return;
  vec3 elbow,hand;
  if(tablePose.x> -1.5){
    bool bridge=joint<0.;
    elbow=bridge?vec3(-.05,2.55,1.49):vec3(.74,2.99,.12);
    hand=bridge?vec3(.51,2.43,2.04):vec3(.65,2.48,.16+phase);
  }else if(tablePose.x< -4.5){
    if(joint<0.)return;
    elbow=vec3(.83,2.4,.34);
    hand=vec3(.85,2.42,.81);
  }else if(tablePose.x< -3.5){
    if(joint<0.)return;
    hand=mix(vec3(.76,3.93,.77),vec3(.72,3.62,2.14),phase);
    elbow=mix(vec3(.89,3.,.94),vec3(.79,3.31,1.17),phase);
  }else if(joint>0.){
    hand=tablePose.x> -2.5 ? mix(vec3(.72,2.51,.73),vec3(.15,3.58,.96),phase)
      :mix(vec3(.52,3.64,.83),vec3(.28,2.88,2.06),phase);
    elbow=tablePose.x> -2.5 ? vec3(.84,2.27,.13+phase*.42) : vec3(.74,2.91,.38+.61*phase);
  }else return;
  float upper=clamp((2.96-pos.y)/.65,0.,1.);
  float lower=clamp((2.31-pos.y)/.81,0.,1.);
  float side=sign(joint);
  vec3 oldElbow=vec3(side*.69,2.31,0.);
  vec3 oldHand=vec3(side*.81,1.50,.13);
  vec3 delta=mix(elbow-oldElbow,hand-oldHand,lower);
  vec3 straight=pos+delta;
  p=mix(p,straight,upper);
}`;
export function clubCast(gl: GL, look: Look) {
  const outfit = (base: number, fabric: string, hair: Look['hair'], role?: 'idle') =>
    athlete(
      gl,
      {
        ...presets[base].look,
        build: 'Regular',
        height: 170,
        hat: 'None',
        hair,
        outfit: 'Gala',
        fabric,
        trim: '#e3ae58',
      },
      true,
      undefined,
      undefined,
      false,
      role,
    );
  return {
    player: athlete(gl, look, true),
    staff: outfit(6, '#802b3a', 'Slick back', 'idle'),
    patrons: [
      outfit(1, '#b51f49', 'Waves'),
      outfit(6, '#1c273a', 'Quiff', 'idle'),
      outfit(8, '#42394d', 'French crop', 'idle'),
      outfit(0, '#147c76', 'High bun'),
    ],
    shooters: [
      outfit(6, '#2e445d', 'Slick back', 'idle'),
      outfit(2, '#764099', 'Bob'),
      outfit(8, '#52323a', 'Curls', 'idle'),
    ],
  };
}
