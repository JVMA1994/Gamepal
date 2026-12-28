import { dashProp } from './dashProps';
import { type Runner, lanes, actions } from '../games/run/engine';
import { route, length as dashLength } from '../games/run/route';
import { shopWalk } from './shopWalk';
import { concrete, skateboard, skatePark } from './skateMesh';
import { court, skateStop, height as skateHeight, pitch as skatePitch } from '../games/skate/park';
import type { Rider } from '../games/skate/engine';
import { skatePose } from '../games/skate/pose';
import { playSigns, playSignMesh } from './playSigns';
import { parkGate, parkGround, platformSigns, routeBoard } from './busPark';
import { bays as busBays, gateX } from './transit';
import { pond, pier, upperLevel } from './lakesidePath';
import { bridgeLevel, bridgeZ, inCameraPath, lakeTraffic, trafficLengths, van } from './jamalPath';
import { annapurna, smallTemple } from './asonPath';
import { janbahalPagoda } from './janbahalPath';
import { sukraScene, sukraVisitors, sukraVehicles, sukraRicks, sukraBikes } from './sukraPath';
import { rightMarket, rightLodge, rightShops } from './gangaRight';
import { juddhaShamsher } from './juddha';
import { newRoadShops, potteryRow, newRoadBazaar, newRoadJunction, shopScale, shopWidth } from './newRoad';
import { marketHouses, marketEnd } from './marketHouses';
import { nautalleDurbar } from './nautalle';
import { palaceSide, kumariGhar } from './gangaBuildings';
import { marketBase, canopy, craftDisplay } from './craftMarket';
import {
  pathShops,
  junction,
  cornerTrees,
  endShops,
  wares as crafts,
  displays as booths,
  carriageRow,
  kumari,
  terrace,
  tower as nautalle,
} from './gangaPath';
import { timberHall, ashoka, southMarket } from './maruSouth';
import { greatBell, octagonalTemple, royalCourt } from './northTemples';
import { durbarFront, pennants } from './durbarFront';
import { bhairavMesh, offeringsMesh } from './bhairav';
import {
  bhairav,
  kastha,
  binayak,
  bell,
  octagon,
  northBounds,
  bikes as parkedBikes,
  garuda,
  shrineFootprints,
} from './northCourt';
import { maruMarket, toyBunch, rickshaw } from './maruMarket';
import { temples, shades, cabs, balloons, awning, templeFootprints, bull } from './maruCourt';
import { templeMesh, guardianSeat } from './temples';
import {
  altar,
  altarTop,
  niche,
  nicheTop,
  brickwork,
  bunting,
  fittings,
  masonry,
  pedestals,
  perches,
} from './stairway';
import { broadleaf, grove, hillside, valleyRoofs } from './grove';
import { guardian } from './guardians';
import { sleepingDog, microbus, facade, fronts, streetscape } from './streetscape';
import { pasal } from './pasal';
import { bridge, trafficAt, trafficLength, yatkhaTree, yatkhaDog, along, roadPose, roadLength } from './dallu';
import { squareX, squareZ, inSquare, plaza } from './oldTown';
import { houses as newarRow, laneMesh, squareMesh, newarHouse } from './basantapur';
import { cycleMesh, cycleTrim } from '../lounge/cycles';
import { vehicles, type Vehicle } from '../lounge/rentals';
import { weather } from '../lounge/life';
import {
  policeBikes,
  policeVans,
  margX,
  margStart,
  inMarg,
  hotelZ,
  mallZ,
  beds,
  circleZ,
  gateZ,
  palaceZ,
  parking,
  shops,
  trees,
  treeX, avenueTree,
} from './avenue';
import { homes, monument, street, saloon } from './boulevard';
import { garden, palace, parterre } from './palace';
import { hotel, waterShow } from './soltini';
import { retailFront } from './retail';
import { arcade, glazing } from './shops';
import { uniforms as officerLooks } from '../lounge/uniforms';
import { StreetContact } from '../games/streetContact';
import { mallGlass } from './durbarMall';
import { hall as longHall } from './jamalFlyover';
import type { ExpoWebGLRenderingContext as GL } from 'expo-gl';
import type { CastLook } from '../character/model';
import type { Look } from '../character/catalog';
import { tableCast } from '../character/tableCast';
import { athlete, program } from '../components/sports/athletes';
import { busMesh } from '../lounge/market';
import { vertex } from '../lounge/worldVertex';
import { approach, courtyard, landscape, tree } from './district';
import { market, marketBrick } from './hillMarket';
import { banners, courtBrick, courtTimber, pavingDetails, prayerCloth } from './templeCourt';
import { shikhara, votiveMesh } from './chaityas';
import {
  rightRim,
  rearRim,
  redHalls,
  shopRows,
  sculptures,
  pagodas,
  whiteTemples,
  displays,
  parasols,
  leftRim,
  lions,
  towers,
  votives,
  vajraSite,
  votiveSizes,
} from './summit';
import {
  canWalk,
  galleries,
  sanctuaries,
  summitClear,
  center,
  ground,
  pavilionWheels,
  run,
  tau,
  top,
  wheels,
  type Point,
} from './hill';
import { promenades, stroller, pigeon } from './courtLife';
import { shopMesh, shopMasonry } from './summitShops';
import { sculpture, steppedTemple } from './shrineGarden';
import { parasol, display } from './courtStalls';
import { buddha, macaque, vajra } from './statues';
import { gildedShrine } from './gildedShrine';
import { bronzeWheel, gallery } from './wheelGallery';
import { chaitya, prayerWheel, stupa } from './temple';

const fragment = `
precision highp float;
varying vec3 world, col;
varying float distanceFog;
uniform float surface,night,showTime;
varying float luminous, verticalFace, windowGlass;
uniform vec3 camera, origin, walker;
uniform vec4 bowlRiders,streetRiders;
float noise(vec2 p){
  vec3 a=fract(vec3(p.xyx)*.1031);
  a+=dot(a,a.yzx+33.33);
  return fract((a.x+a.y)*a.z);
}
float mottling(vec2 p){
  vec2 a=floor(p), b=smoothstep(vec2(0.),vec2(1.),fract(p));
  return mix(mix(noise(a),noise(a+vec2(1.,0.)),b.x),
             mix(noise(a+vec2(0.,1.)),noise(a+1.),b.x),b.y);
}
void main(){
  vec3 c=col;
  if(surface==12.){gl_FragColor=vec4(col*1.28,1.);return;}
  const float gate=${gateZ.toFixed(1)};
  float mx=world.x-${margX.toFixed(1)};
  bool boulevard=abs(mx)<52.&&world.z>=${margStart.toFixed(1)}&&world.z<gate+82.;
  bool hotel=mx>14.&&world.z>${(hotelZ - 20).toFixed(1)}&&world.z<${(hotelZ + 20).toFixed(1)};
  float dist=length(world-camera);
  vec3 eye=normalize(camera-world);
  if(surface==10.){
    vec2 grid=abs(fract(world.xz/3.)-.5);
    float seam=1.-.21*smoothstep(.494,.5,max(grid.x,grid.y));
    c*=seam*(.94+.07*noise(floor(world.xz*71.))+.045*mottling(world.xz*1.5));
    c*=.68+.32*smoothstep(-2.9,0.,world.y);
    c*=1.-.15*(1.-smoothstep(0.,1.7,min(min(world.x-14.,62.-world.x),min(${court.front.toFixed(1)}-world.z,world.z+42.))));
    if(world.y<-.06&&world.y>-.27)c=mix(c,vec3(.07,.23,.33),.55);
    c*=1.-.43*(1.-smoothstep(.15,.69,length((world.xz-walker.xz)*vec2(1.,.86))));
    float d=min(min(distance(world.xz,bowlRiders.xy),distance(world.xz,bowlRiders.zw)),
                min(distance(world.xz,streetRiders.xy),distance(world.xz,streetRiders.zw)));
    c*=.68+.32*smoothstep(.1,.7,d);
    c*=mix(vec3(1.),vec3(.53,.61,.74),night);
    gl_FragColor=vec4(c,1.);return;
  }
  if(surface==11. && dist<5.1 && world.y>1.1 && walker.x>14. && walker.z<${(court.front+.5).toFixed(1)})discard;
  if(surface==11.){gl_FragColor=vec4(col*(1.08-.23*night),1.);return;}
  if((surface==-3.||surface==2.)&&world.x>=14.&&world.x<=62.&&world.z>=-42.&&world.z<=${court.front.toFixed(1)}&&origin.x==0.&&origin.z==0.)discard;
  if(surface>3.5){
    float wave=.5+.5*sin(17.*world.y+12.*showTime+world.z*21.);
    vec3 water=mix(vec3(.55,.75,.8),vec3(.88,.64,.38),night);
    gl_FragColor=vec4(mix(water,vec3(1.,.98,.88),.58*wave),1.);
    return;
  }
  if(surface>2.5){
    float flare=sin(world.z*1.4-world.y*1.1+eye.z*3.);
    float highlight=smoothstep(.91,.99,flare);
    vec3 reflection=mix(vec3(.6,.8,.94),vec3(.92,.72,.57),night);
    gl_FragColor=vec4(reflection,.067+highlight*.083+.15*abs(eye.z));
    return;
  }
  // East stair materials use world coordinates so the stone joints and
  // canopy shadows continue across flights, plinths and flat landings.
  if(surface< -4.5 && surface> -5.5 && dist<38.){
    // Keep avenue trees rooted. Thin only fragments directly between camera and avatar.
    if(boulevard){
      vec3 ray=walker+vec3(0.,1.,0.)-camera;
      float u=dot(world-camera,ray)/max(.01,dot(ray,ray));
      if(u>0. && u<1.){
        float mask=length((world-camera-u*ray)*vec3(1.,.55,1.));
        if(noise(floor(gl_FragCoord.xy))>.12+.88*smoothstep(.25,.75,mask))discard;
      }
    }
    vec2 bark=vec2(world.x+world.z,world.y);
    if(col.g>col.r){
      vec2 foliage=world.xz+vec2(.44,.78)*world.y;
      float bush=mottling(foliage*3.);
      float leaf=mottling(foliage*14.);
      float fade=1.-smoothstep(22.,38.,dist);
      if(bush+.53*leaf<.325*fade)discard;
      c*=1.+fade*(.47*bush+.37*leaf-.42);
    }else{
      c*=.69+.33*mottling(bark*vec2(19.,2.5))+.3*mottling(bark*vec2(56.,17.));
    }
  }
  if(surface<-.5 && surface> -3.5){
    vec2 uv=world.xz+world.y*vec2(.34,.2);
    float grain=noise(floor(uv*103.));
    float patch=mottling(uv*2.)*.68+mottling(uv*9.)*.32;
    if(surface< -2.5){
      c=mix(vec3(.58,.445,.31),vec3(.43,.49,.24),smoothstep(.25,.74,mottling(uv*.28)));
      c*=.74+.39*patch+.14*grain;
    }else{
      bool brick=surface< -1.5;
      vec2 joint=verticalFace>.6 ? vec2(world.x+world.z,world.y) : world.xz;
      joint*=brick?vec2(2.94,8.35):vec2(.93,verticalFace>.6?3.03:1.93);
      joint.x+=.5*mod(floor(joint.y),2.);
      float tint=noise(floor(joint));
      c*=.76+.185*tint+.196*patch+.103*grain;
      vec2 edge=abs(fract(joint)-.5);
      float seam=step(brick?.478:.493,edge.x);
      if(brick||verticalFace>.6||abs(world.y/.165-floor(world.y/.165+.5))<.002)
        seam=max(seam,step(brick?.45:.487,edge.y));
      c*=1.-.27*seam*(1.-smoothstep(9.,28.,dist));
      if(!brick)c=mix(c,c*vec3(.81,.9,.64),smoothstep(.52,.78,patch)*.68);
    }
    if(dist<52.){
      vec2 shadow=world.xz+vec2(-.45,.35)*world.y;
      float leaves=.5*mottling(.48*shadow)+.32*mottling(2.8*shadow)+.18*mottling(9.*shadow);
      c*=1.-.34*smoothstep(.475,.62,leaves)*(1.-smoothstep(22.,52.,dist))*(1.-night);
    }
    c*=.55+.45*smoothstep(.08,.49,length((world-walker)*vec3(1.,.6,1.)));
  }
  if(surface>0.5){
    vec2 uv=world.xz+world.y*vec2(.94,.51);
    c*=.965+.065*noise(floor(uv*54.));
    if(surface<1.5){
      // Polished black marble on the shopping pavements and planter faces.
      if(world.z>=204. && world.z<gate && abs(mx)>9.08 && abs(mx)<14.01 && world.y>.06 && world.y<.77 && col.b>col.r*1.46){
        vec2 slab=world.xz+vec2(.47,1.36)*world.y;
        vec2 tile=slab*vec2(.8,1.18);
        vec2 seam=abs(fract(tile)-.5);
        float vein=sin(slab.y*4.7+slab.x*6.+.74*sin(slab.x*9.+slab.y*3.)+.28*sin(slab.y*21.));
        float gloss=pow(1.-abs(eye.y),3.);
        float fleck=noise(floor(slab*65.));
        c=vec3(.082,.094,.122)+noise(floor(tile))*.042;
        c+=.085*smoothstep(.965,1.,vein);
        c+=vec3(.24,.31,.4)*gloss*(.6+.4*sin(slab.x*3.+eye.z*5.));
        c+=smoothstep(.973,1.,fleck)*(.28+.44*abs(sin(eye.x*6.+fleck*500.)))*(1.-smoothstep(4.,17.,dist));
        if(max(seam.x,seam.y)>.491)c*=.36;
      }
      vec3 foot=world-walker;
      if(abs(foot.y)<.21)c*=.57+.43*smoothstep(.1,.5,length(foot.xz));
      vec3 p=world-origin;
      if(origin.y>1. && abs(p.y)<.01 && world.z<0.){
        vec2 stone=p.xz*vec2(1.16,2.26);
        stone.x+=.5*mod(floor(stone.y),2.);
        vec2 edge=abs(fract(stone)-.5);
        float shade=noise(floor(stone));
        bool stairLip=p.z>24.1 && abs(p.x)<10.;
        c=stairLip?vec3(.79,.75,.676):vec3(.535,.525,.477);
        if(p.z < -27.+.37*sin(p.x*1.25) && p.x > -3. && p.x<31.){
          float path=smoothstep(1.15,2.7,abs(p.x-6.2+.35*(p.z+28.)));
          c=mix(vec3(.76,.608,.451),vec3(.52,.52,.287),path*mottling(.64*p.xz));
          edge=vec2(0.);
        }
        c*=.71+.18*shade+.18*mottling(p.xz*3.)+.11*noise(floor(p.xz*96.));
        c*=1.-.28*max(step(.491,edge.x),step(.484,edge.y))*(1.-smoothstep(10.,30.,dist));
        float leaves=.7*mottling(.42*p.xz)+.3*mottling(2.5*p.xz);
        c*=1.-.28*smoothstep(.46,.68,leaves)*smoothstep(18.,28.,length(p.xz));
        if(p.y>.002)c*=mix(vec3(.58,.63,.705),vec3(.89),night);
        vec2 shadowRay=vec2(.92,-.78);
        float t=clamp(dot(foot.xz,shadowRay)/dot(shadowRay,shadowRay),0.,1.);
        float silhouette=length(foot.xz-t*shadowRay);
        c*=1.-.39*(1.-smoothstep(.115,.24,silhouette))*(1.-night);
        c*=.63+.37*smoothstep(.15,.54,length(foot.xz));
        c*=.72+.28*smoothstep(10.4,13.,length(p.xz-vec2(1.,-.6)));
      }else if(abs(p.y)<.001 && (world.z<14. || (world.x>=6. && world.x<=14. && world.z<=32.))){
        vec2 tile=p.xz*vec2(.83,1.55);
        tile.x+=.5*mod(floor(tile.y),2.);
        vec2 seam=abs(fract(tile)-.5);
        c*=.935+.125*noise(floor(tile));
        if(max(seam.x,seam.y)>.487)c*=.78;
      }
    }
  }
  if(surface>1.5 && world.z<0. && origin.y>50. && dist<30.){
    vec2 grain=vec2(world.x+world.z,world.y+world.x*.23);
    c*=.89+.13*mottling(grain*4.)+.107*noise(floor(grain*83.));
  }
  // Limewash flows along meridians. Saffron collects in scalloped bands
  // with a few longer runs on the lower edge of each arc.
  if(surface>2.1 && surface<2.4){
    vec3 p=world-origin;
    float r=length(p.xz);
    if(p.y>1.825 && r>3.51 && col.b>col.r*.83){
      float a=atan(p.x,p.z);
      float streak=mottling(vec2(489.*a,p.y*.83));
      float wear=mottling(vec2(116.*a,p.y*.54));
      float scallop=3.78+4.21*abs(cos(5.*a));
      float run=.103*(wear-.5)+.34*pow(streak,5.);
      float width=r-scallop-run;
      float ochre=(1.-smoothstep(.096,.451,abs(width)))*(.81+.19*streak);
      ochre+=.4*pow(streak,7.)*smoothstep(0.,.13,width)*(1.-smoothstep(.13,1.8,width));
      c*=.84+.131*streak+.13*wear;
      c*=mix(vec3(1.),vec3(1.,.675,.139),min(1.,ochre));
    }
  }
  if(surface>2.39 && surface<2.5){
    vec2 uv=world.xz;
    float wear=mottling(uv*.81)+.53*mottling(uv*5.);
    if(surface>2.45){
      vec2 joint=uv*vec2(1.69,2.74)+.039*mottling(uv*9.);
      joint.x+=.5*mod(floor(joint.y),2.);
      vec2 lip=abs(fract(joint)-.5);
      float edge=max(lip.x,lip.y);
      c*=.66+.22*noise(floor(joint))+.28*wear;
      c*=1.+(.16*smoothstep(.41,.48,edge)-.54*smoothstep(.47,.496,edge))*(1.-smoothstep(10.,31.,dist));
    }else{
      c*=.83+.187*wear+.115*noise(floor(uv*112.));
      c*=.83+.17*smoothstep(.32,.36,mottling(uv*.36));
    }
    float shade=mottling(uv*.14)+.014*wear;
    c*=mix(vec3(.74,.77,.85),vec3(1.23,1.16,1.04),smoothstep(.447,.476,shade));
    vec2 foot=world.xz-walker.xz;
    vec2 ray=vec2(.78,-.59);
    c*=1.-.42*(1.-smoothstep(.126,.29,length(foot-ray*clamp(dot(foot,ray),0.,1.))))*(1.-night);
    c*=.62+.38*smoothstep(.08,.55,length(foot));
  }
  // In the deep overhang the white plaster and terracotta paving
  // are shaded, except for a strip of sunlight at the gallery edge.
  if(surface>1.5 && surface<2.1 && world.y>5.28 && world.y<8.52 && origin.x==${(squareX + 74).toFixed(1)} && origin.z==${(squareZ + 168).toFixed(1)}){
    vec2 local=world.xz-origin.xz;
    float radius=max(abs(local.x),abs(local.y));
    c*=.76+.24*smoothstep(3.,4.5,radius);
    if(world.y<5.31){
      vec2 joint=world.xz*vec2(3.25,5.9);
      joint.x+=.5*mod(floor(joint.y),2.);
      c*=.85+.24*noise(floor(joint));
      if(fract(joint.x)<.037||fract(joint.y)<.055)c*=.76;
      vec2 shadow=local-vec2(.7,-.48);
      if(abs(shadow.y+3.92)<.32&&abs(mod(shadow.x,1.568)-.784)<.174)c*=.65;
    }
  }
  bool janbahal=world.x>${(squareX - 630).toFixed(1)}&&world.x<${(squareX - 101).toFixed(1)}&&world.z>${(squareZ - 136).toFixed(1)}&&world.z<${(squareZ - 48).toFixed(1)};
  if(!boulevard&&(world.z>14.||janbahal)&&surface>1.5&&surface<2.1){
    vec2 wall=vec2(world.x+world.z,world.y);
    if(dist<45.&&world.y>.1)c*=.83+.17*mottling(wall*2.4)+.098*noise(floor(wall*95.));

    vec2 road=world.xz-vec2(${squareX.toFixed(1)},${squareZ.toFixed(1)});
    bool paving=abs(world.y-.075)<.001;
    bool newRoad=paving && road.y<38. && road.x>=96. && road.x<=124.;
    bool sukra=paving && road.x>= -40. && road.x<96. && abs(road.y+63.)<=5.01;
    if(abs(world.y+.375)<.002 && road.x< -405. && road.x> -475. && abs(road.y+24.)<41.1){
      // Approximate the reflected plinth, sanctuary and dome without a second scene pass.
      vec2 q=road-vec2(${pond.x.toFixed(1)},${pond.z.toFixed(1)});
      float ripple=mottling(q*vec2(1.7,6.4)+vec2(showTime*.41,0.));
      vec2 ray=eye.xz/max(.04,eye.y);
      float h=clamp(dot(q,ray)/max(.01,dot(ray,ray)),.4,12.);
      float width=mix(6.,3.2,smoothstep(1.6,2.4,h))-1.2*smoothstep(6.,10.,h);
      float shine=1.-smoothstep(width-.55,width+.9,length(q-ray*h)+2.7*(ripple-.5));
      c=mix(vec3(.22,.39,.36),vec3(.56,.7,.74),.31*ripple+.58*(1.-eye.y));
      c+=shine*(.11+.24*ripple)+.087*pow(ripple,4.);
    }else if(paving && road.x< -185. && road.x> -385. && road.y< -52.){
      vec2 tile=road*vec2(1.52,2.42);
      tile.x+=.5*mod(floor(tile.y),2.);
      vec2 seam=abs(fract(tile)-.5);
      float edge=max(seam.x,seam.y);
      c=vec3(.91,.9,.865)*(.91+.08*noise(floor(tile))+.07*mottling(road*2.));
      c*=1.-.23*smoothstep(.469,.5,edge)*(1.-smoothstep(12.,37.,dist));
      c*=.66+.34*smoothstep(.17,.69,distance(world.xz,walker.xz));
    }else if(paving && road.x< -291.){
      c=col*(.84+.19*mottling(road*1.4)+.083*noise(floor(road*54.)));
      if(road.y> -66.){
        vec2 q=abs(road-vec2(${pier.x.toFixed(1)},${pier.z.toFixed(1)}));
        c*=.7+.3*smoothstep(1.6,2.1,min(max(q.x-8.,q.y),max(q.y-7.,q.x)));
        c*=.69+.31*smoothstep(.17,.69,distance(world.xz,walker.xz));
      }else if(road.x> -385. && road.y< -68.){
        float street=road.x< -333.?81.5:79.8;
        float shade=abs(road.y+street+.38*sin(.6*road.x));
        c*=1.-.29*smoothstep(1.3,1.58,shade)*(1.-night);
        c*=.69+.31*smoothstep(.17,.69,distance(world.xz,walker.xz));
      }else if(road.x> -401.)c*=.56+.44*smoothstep(1.6,2.,abs(road.y+75.));
    }else if(sukra || (newRoad && road.y< -52.39)){
      c=vec3(.337,.335,.354)*(.83+.19*mottling(road*1.8)+.15*noise(floor(road*49.)));
      c*=.62+.38*smoothstep(4.8,5.65,length(road-vec2(${junction.x.toFixed(1)},${junction.z.toFixed(1)})));
      if(sukra){
        float edge=abs(road.y+63.);
        // Leave the taxi entrance open and align crossings with the railing gaps.
        float crossDist=min(abs(road.x+8.75),abs(road.x-51.25));
        float feather=clamp(dist*.0018,.012,.085);
        float paint=1.-smoothstep(.073-feather,.073+feather,edge);
        paint*=step(mod(road.x+1.,5.),2.6)*smoothstep(1.8,2.,crossDist);
        if(crossDist<1.3 && edge<4.55)
          paint=1.-smoothstep(.21-feather,.21+feather,abs(mod(road.y+63.4,.8)-.4));
        float kerb=1.-smoothstep(.068-feather,.068+feather,abs(edge-4.71));
        if(road.y< -63. && abs(road.x-22.5)<2.55) kerb=0.;
        float wear=(.86+.13*noise(floor(road*31.)))*(1.-smoothstep(43.,91.,dist));
        c=mix(c,vec3(.99,.95,.83),paint*wear);
        c=mix(c,vec3(1.,.78,.34),kerb*wear);
        c*=1.-.21*smoothstep(4.47,5.,edge);
        float shadow=road.y+63.-1.64-.31*floor(2.*sin(road.x*.47));
        c*=1.-.23*smoothstep(-.1,.07,shadow)*(1.-night);
        c*=.62+.38*smoothstep(.12,.52,distance(world.xz,walker.xz));
      }
    }else if(paving && !newRoad){
      bool ganga=world.x>=${(squareX + 104).toFixed(1)} && world.z>=${(squareZ + 38).toFixed(1)} && world.z<=${(squareZ + 154).toFixed(1)};
      bool square=ganga||(road.x< -39.99 && road.y< -50.)||(world.x>=${(squareX + plaza[0]).toFixed(1)}&&world.z>=${(squareZ + plaza[1]).toFixed(1)})||
        (world.x>=${(squareX + northBounds[0]).toFixed(1)}&&world.x<=${(squareX + northBounds[2]).toFixed(1)}&&world.z>=${(squareZ + northBounds[1]).toFixed(1)}&&world.z<=${(squareZ + northBounds[3]).toFixed(1)});
      vec2 t=world.xz*(square?vec2(1.23,1.91):vec2(2.,3.65));
      if(square){
        c=vec3(.71,.67,.61)*(.84+.17*mottling(world.xz*1.4)+.09*noise(floor(world.xz*64.)));
        vec2 p=world.xz-vec2(${squareX.toFixed(1)},${squareZ.toFixed(1)});
        if(ganga){
          c*=vec3(1.17,1.19,1.2);
          c*=.75+.25*smoothstep(104.,107.,p.x);
          c*=.8+.2*smoothstep(0.,2.5,114.-p.x+max(0.,116.-p.y));
        }
        if(janbahal){
          // Warmer brick pavers, the broken shade of the awnings and the square pagoda roof.
          t=world.xz*vec2(1.84,2.67);
          c*=vec3(1.09,.963,.9);
          float overhang=p.y+70.3+.32*floor(2.*sin(p.x*.37));
          float sun=1.-.215*smoothstep(-.05,.05,overhang)*max(smoothstep(-131.,-129.,p.x),step(-253.,p.x)*(1.-step(-185.,p.x)));
          vec2 roof=abs(p-vec2(${(janbahalPagoda.x + 1.27).toFixed(2)},${(janbahalPagoda.z - 0.8).toFixed(2)}));
          sun*=.69+.31*smoothstep(4.24,4.39,max(roof.x,roof.y));
          if(p.x< -253.){
            roof=abs(p-vec2(${(annapurna.x + 1.25).toFixed(2)},${(annapurna.z - 0.81).toFixed(2)}));
            sun*=.64+.36*smoothstep(3.95,4.21,max(roof.x,roof.y));
            roof=abs(p-vec2(${(smallTemple.x + 0.86).toFixed(2)},${(smallTemple.z - 0.51).toFixed(2)}));
            sun*=.68+.32*smoothstep(2.56,2.74,max(roof.x,roof.y));
          }
          c*=mix(sun,1.,night);
        }
        float shade=1.;
        ${[...templeFootprints, ...shrineFootprints].map(([x, z, w, d]) => `shade=min(shade,smoothstep(-.3,1.0,max(abs(p.x- ${(x + 1.5).toFixed(2)})-${(w * 0.55).toFixed(2)},abs(p.y-${(z - 1.2).toFixed(2)})-${(d * 0.55).toFixed(2)})));`).join('\n')}
        c*=.65+.35*shade;
        if(dist<40.){
          float contact=1.;
          ${[...cabs.map(([x, z]) => [x + 0.42, z - 0.64, 1.08, 1.45]), ...shades.map(([x, z]) => [x + 0.62, z - 0.68, 1.58, 1.49]), [bull[0] + 0.42, bull[1] - 0.33, 1.15, 1.4], [53.35, 135.4, 1.33, 2.04], [57.45, 145.2, 0.59, 0.36], [63.85, 156.6, 2.61, 2.96]].map(([x, z, w, d]) => `contact=min(contact,length((p-vec2(${x.toFixed(2)},${z.toFixed(2)}))/vec2(${w.toFixed(2)},${d.toFixed(2)})));`).join('\n')}
          c*=.66+.34*smoothstep(.57,1.,contact);
        }
        vec2 foot=world.xz-walker.xz;
        vec2 ray=vec2(.96,-.64);
        float line=clamp(dot(foot,ray)/dot(ray,ray),0.,1.);
        c*=1.-.38*(1.-smoothstep(.13,.25,length(foot-line*ray)))*(1.-night)*(1.-step(.28,walker.y));

      }
      t.x+=.5*mod(floor(t.y),2.);
      c*=.85+.17*noise(floor(t));
      if(fract(t.y)<(square?.041:.067)||fract(t.x)<(square?.026:.05))c*=.72;
      if(dist<25.)c+=.05*noise(floor(world.xz*62.));
      c*=.59+.41*smoothstep(.13,.53,distance(world.xz,walker.xz));
    }else if(newRoad || (abs(world.y-${(0.075 + terrace.height).toFixed(3)})<.001 && world.x>=${(squareX + terrace.left).toFixed(1)} && world.z<=${(squareZ + terrace.end).toFixed(1)})){
      // One 2:1 herringbone pair per four cells on the diagonal.
      vec2 p=world.xz-vec2(${squareX.toFixed(1)},${squareZ.toFixed(1)});
      vec2 grid=p*(newRoad?6.:5.);
      vec2 cell=floor(grid);
      float t=mod(cell.x-cell.y,4.);
      vec2 id=cell-(t==1.?vec2(1.,0.):t==2.?vec2(0.,1.):vec2(0.));
      vec2 size=t<2.?vec2(2.,1.):vec2(1.,2.);
      vec2 seam=min(grid-id,size-grid+id);
      c=vec3(.74,.355,.225)*(.75+.29*noise(id)+.12*mottling(p*3.)+.09*noise(floor(p*68.)));
      if(min(seam.x,seam.y)<.035)c*=.68;
      if(newRoad){
        float strip=abs(abs(p.x-110.)-3.87);
        c=mix(c,vec3(.78,.618,.47),strip<.19?.74:.32);
        if(strip<.19){
          if(fract(p.y*1.65)<.04)c*=.63;
          if(mod(p.y,6.)<.4)c*=.37+.17*step(.5,fract(road.y*22.));
        }
        c*=.68+.32*smoothstep(104.,106.7,p.x);
        float shadeEdge=113.7+.37*sin(p.y*.29)+.23*floor(2.*sin(p.y*.77));
        c*=1.-.24*smoothstep(shadeEdge,shadeEdge+.12,p.x)*(1.-night);
        float pole=length(vec2(p.x-105.7,mod(p.y-1.,12.)-6.));
        if(p.y<7.5 && p.y> -47.)c*=.61+.39*smoothstep(.23,.65,pole);
      }else{
        float row=clamp(floor((p.x-122.)/7.+.5),0.,2.);
        vec2 aisle=vec2(p.x-122.-7.*row,p.y-94.+(row==1.?1.3:0.));
        aisle.y+=6.*clamp(floor(-aisle.y/6.+.5),0.,7.);
        c*=.62+.38*smoothstep(.0,.65,length(max(abs(aisle-vec2(.22,-.18))-vec2(.65,1.65),vec2(0.))));
      }
      c*=.59+.41*smoothstep(.13,.53,distance(world.xz,walker.xz));
    }else if(road.y< -40. && road.x<96. && dist<50.){
      if(col.r>.51 && col.r>1.53*col.g && col.g>.23 && world.y>3.){
        vec2 brick=wall*vec2(3.6,10.);
        brick.x+=.5*mod(floor(brick.y),2.);
        c*=.89+.19*noise(floor(brick));
        if(fract(brick.y)<.059||fract(brick.x)<.025)c*=.73;
      }else if(col.r>.58 && abs(col.r-col.g)<.19){
        c*=.81+.19*mottling(wall*vec2(5.,.45))+.063*noise(floor(wall*17.));
      }
      if(janbahal&&world.y<5.1&&col.r>.76&&col.g>.39&&col.g>col.b*1.53){
        float polish=pow(abs(sin(eye.x*5.6+eye.z*3.5+world.y*9.)),12.);
        c+=vec3(.16,.127,.083)*polish;
      }
      if(road.y< -70. && road.x>25. && road.x<80. && world.y<3.94)c*=.78;
    }else if(road.y<38. && ((road.x>90. && road.x<105.) || (road.x>115. && road.x<125.)) && world.y>2.4 && col.r>.48 && abs(col.r-col.g)<.21){
      c*=.8+.18*mottling(wall*vec2(6.,.44))+.09*noise(floor(wall*vec2(26.,.65)));
    }else if(world.x>${(squareX + northBounds[0]).toFixed(1)} && world.z>${(squareZ + northBounds[1]).toFixed(1)} && col.r<.52 && col.g<.32 && col.r>1.5*col.g){
      float grain=mottling(wall*vec2(42.,2.7));
      c*=.82+.32*grain;
      if(world.y>5.24&&world.y<8.36&&abs(world.x-${(squareX + 74).toFixed(1)})<4.5&&abs(world.z-${(squareZ + 168).toFixed(1)})<4.5){
        float v=world.y-5.295;
        if(v<.39 || v>2.31 || abs(v-1.43)<.095){
          vec2 petal=fract(wall*vec2(14.,8.))-.5;
          c*=.76+.38*smoothstep(.05,.13,abs(length(petal)-.28));
        }
      }
    }else if(col.r>col.g*1.78&&col.g>col.b*1.22){
      vec2 t=vec2((world.z+world.x)*3.4,world.y*7.3);
      t.x+=.5*mod(floor(t.y),2.);
      c*=.91+.18*noise(floor(t));
      if(fract(t.y)<.072||fract(t.x)<.04)c*=.8;
    }
  }
  if(surface>2.08 && surface<2.12){
    vec2 grain=vec2(world.z+world.x*.67,world.y);
    if(world.x>=origin.x-.78&&abs(world.z-origin.z)<3.17&&world.y<5.99){
      vec2 joints=vec2((world.z+world.x)*2.26,world.y*4.43);
      joints.x+=.5*mod(floor(joints.y),2.);
      c*=.93+.16*noise(floor(joints));
      if(fract(joints.x)<.026||fract(joints.y)<.052)c*=.58;
    }
    c*=.93+.14*mottling(grain*13.)+.09*noise(floor(grain*97.));
    if(col.r>col.g*1.21 && col.g>col.b*1.9)c+=vec3(.21,.16,.07)*pow(abs(sin(world.y*6.+eye.x*3.+world.z*1.2)),9.);
    if(luminous>.5)c=vec3(1.,.81,.31)*(.94+.22*sin(9.*showTime+world.z*27.+world.y*5.));
  }
  float fog=min(.93,distanceFog*.59+.24*smoothstep(100.,260.,dist));
  // Match the Dallu asphalt to the forecourt. Keep the raised road paint.
  if((surface==1. && abs(world.y-.02)<.002 && abs(world.x)<43.51 && world.z>=7.99 && world.z<=14.01)
     || (surface>2.39 && surface<2.45))
    c=vec3(.35,.335,.38)*(.92+.1*mottling(world.xz*1.7)+.075*noise(floor(world.xz*64.)));
  if(world.z>14.) {
    fog*=.65;
    if(boulevard && world.y<.09 && world.z<gate){
      float edge=abs(mx);
      if(edge>9.&&edge<14.&&world.z<196.){
        vec2 joint=abs(fract(world.xz*vec2(1.,1.4))-.5);
        c*=1.-.13*step(.478,max(joint.x,joint.y));
        c*=.67+.33*smoothstep(1.,4.,length(vec2(edge-9.4,mod(world.z+5.,10.)-5.)));
      }
    }
  }
  if(boulevard&&world.z<gate&&abs(mx)>13.2){
    if(abs(col.b-2.449*col.r)<.002&&abs(col.g-1.796*col.r)<.002){
      float streak=.5+.5*sin(eye.z*8.+world.z*.42-world.y*.22);
      c=mix(c,vec3(.57,.78,.89),(.2+streak*.13)*smoothstep(-.3,.6,-eye.y));
      c+=vec3(.074,.084,.088)*smoothstep(.92,.97,streak);
    }
    if(hotel){
      if(col.r>col.g*1.95&&col.g>col.b*1.4){
        vec2 t=vec2((world.x+world.z)*2.4,world.y*5.1);
        t.x+=.5*mod(floor(t.y),2.);
        if(fract(t.y)<.07||fract(t.x)<.05)c=mix(c,vec3(.89,.72,.56),.32);
      }
      vec2 basin=vec2(mx-24.,world.z-${(hotelZ-.5).toFixed(1)});
      float radius=length(basin);
      if(radius<4.33&&abs(world.y-.56)<.005){
        float angle=atan(basin.y,basin.x);
        float waves=sin(32.*radius-3.*showTime+sin(angle*24.));
        float splash=exp(-5.*abs(radius-3.22));
        c*=.58+.36*smoothstep(1.3,2.7,radius);
        c+=vec3(.19,.24,.22)*(.45+.55*waves)*(.3+splash);
        c+=vec3(1.,.68,.31)*night*splash*(.65+.33*sin(24.*angle));
      }
    }
  }
  if(night>0.){
    vec3 light=surface<.5?vec3(.66,.69,.84):vec3(.24,.32,.52);
    if(world.z<0. && surface<0.)light=vec3(.49,.54,.71);
    if(boulevard && world.z<gate){
      float dz=world.z>204.?mod(world.z+10.,20.)-10.:mod(world.z-4.,20.)-10.;
      float lamp=length(vec2(abs(mx)-3.46,dz*.84));
      if(abs(world.z-200.)>8.)light+=vec3(.72,.67,.53)*(1.-smoothstep(0.,6.8,lamp));
      float island=length(vec2(mx,world.z-200.));
      light+=vec3(1.13,.83,.47)*(1.-smoothstep(3.,9.,island));
      if(world.z>142.)light+=vec3(.76,.57,.42)*smoothstep(8.,14.,abs(mx))*(1.-smoothstep(3.,9.,world.y));
    }
    if(!boulevard&&(world.z>14.||janbahal))light+=vec3(.63,.48,.32);
    if(janbahal){
      vec2 a=abs(world.xz-vec2(${(squareX + annapurna.x).toFixed(2)},${(squareZ + annapurna.z).toFixed(2)}));
      float reach=max(a.x,a.y);
      float bulbs=min(abs(world.y-3.02),min(abs(world.y-5.59),abs(world.y-7.7)));
      light+=vec3(1.31,1.04,.64)*(1.-smoothstep(2.5,5.9,reach))*(.38+.62*(1.-smoothstep(.08,1.26,bulbs)));
    }
    vec2 shalik=world.xz-vec2(${(squareX + junction.x).toFixed(1)},${(squareZ + junction.z).toFixed(1)});
    if(shalik.x< -14. && shalik.x> -150. && abs(shalik.y)<12.){
      float lamp=length(vec3(mod(shalik.x+5.,20.)-10.,world.y-4.8,abs(shalik.y)-5.57));
      light+=vec3(.78,.64,.42)*(1.-smoothstep(0.,7.,lamp));
      light+=vec3(.62,.42,.21)*smoothstep(4.,7.7,abs(shalik.y))*(1.-smoothstep(2.9,4.4,world.y));
    }
    if(dot(shalik,shalik)<121.){
      float lamp=length(vec3(abs(shalik.x)-5.26,world.y-2.8,shalik.y));
      light+=vec3(.96,.74,.47)*(1.-smoothstep(0.,6.,lamp));
      light+=vec3(.69,.54,.42)*smoothstep(5.,6.4,world.y)*(1.-smoothstep(.4,2.5,length(shalik)));
    }
    if(boulevard&&world.z>=gate)light+=vec3(.71,.48,.26)*smoothstep(gate+31.,gate+52.,world.z);
    if(boulevard&&world.z<gate&&abs(mx)>13.){
      if(hotel)light+=vec3(.44,.36,.26);
      else if(world.y<3.58)light+=vec3(.42,.39,.32);
    }
    if(boulevard&&world.z>gate&&world.z<gate+43.){
      float path=length(vec2(abs(mx)-3.64,mod(world.z+2.5,5.)-2.5));
      light+=vec3(.81,.61,.23)*(1.-smoothstep(.2,3.7,path));
    }
    if(boulevard&&abs(mx)>12.&&world.z>334.&&world.z<374.&&mx>0.){
      light+=vec3(.54,.72,.85);
      if(col.b>.59&&col.r>.37&&col.b>col.g*1.45)light+=vec3(.71,.45,.86);
    }
    c=mix(c,c*light,night);
    if(!boulevard&&world.z>14.&&world.z<510.&&world.y>.7&&windowGlass>.99&&verticalFace>.9){
      // Choose a whole bay at once. The school has a separate mesh per bay.
      float window=step(.52,noise(vec2(floor(origin.z+origin.x),floor((world.y-origin.y)/3.68))));
      c=mix(c,vec3(1.,.74,.39),night*window*.92);
    }
    c=mix(c,col*1.48,night*luminous);
    if(surface>2.08&&surface<2.12){
      float wick=.83+.17*sin(showTime*9.+world.z*29.+world.y*7.);
      c+=night*vec3(.23,.119,.042)*col*(1.-smoothstep(.4,5.,world.y));
      c+=night*luminous*vec3(.7,.33,.11)*wick;
    }
  }
  gl_FragColor=vec4(mix(c,mix(vec3(.79,.88,.96),vec3(.052,.079,.165),night),fog),1.);
}`;

type Player = Point & {
  skate?: Rider;
  race?: Runner;
  emote?: string;
  yaw: number;
  stride: number;
  travel: number;
  deck?: boolean;
  bike?: Vehicle;
};
type Camera = Point & { y: number; angle: number; tilt: number; orbitStupa?: boolean };
type Part = {
  buffer: ReturnType<GL['createBuffer']>;
  count: number;
  elements?: ReturnType<GL['createBuffer']>;
};

export function cityRenderer(gl: GL, look: Look) {
  const shader = program(gl, '#define CITY\n#define SOLTINI\n' + vertex, fragment);
  const attrs = [
    shader.attr('pos', 3, 11, 0),
    shader.attr('normal', 3, 11, 3),
    shader.attr('pigment', 3, 11, 6),
    shader.attr('joint', 1, 11, 10),
  ];
  const u = Object.fromEntries(
    [
      'origin',
      'skating',
      'dashPose',
      'skateGrab',
      'skateFeet',
      'skateStunt',
      'bowlRiders',
      'streetRiders',
      'sizing',
      'yaw',
      'stride',
      'orbit',
      'tilt',
      'camera',
      'aspect',
      'surface',
      'frontage',
      'walker',
      'reach',
      'riding',
      'tablePose',
      'motion',
      'night',
      'showTime',
    ].map((k) => [k, shader.loc(k)]),
  );
  const parts: Part[] = [];
  function upload(data: Float32Array) {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    const part = { buffer, count: data.length / 11 };
    parts.push(part);
    return part;
  }
  const props = new Map<string, Part>();
  const skateProps = upload(skatePark()),
    slab = upload(concrete()),
    boardMesh = upload(skateboard());
  const playSign = upload(playSignMesh()), visitSign = upload(playSignMesh(true));
  const sukra = sukraScene();
  const streetMeshes = new Map<(typeof sukra)[number]['build'], Part>();
  const paving = streetscape();
  const dog = upload(sleepingDog()),
    bloom = upload(broadleaf(4, false)),
    minivan = upload(microbus()),
    taxi = upload(saloon('#fbf6e4', true));
  const stone = upload(paving.stone),
    centerLines = upload(paving.paint),
    asphalt = upload(paving.asphalt),
    fixtures = upload(paving.fixtures);
  const facades = Array.from({ length: 12 }, (_, i) => upload(facade(i)));
  const shopKinds = new Set([
    ...fronts.map((f) => f.kind),
    ...pathShops,
    ...rightShops.map((s) => s.kind),
    ...newRoadShops.map((s) => s.kind),
    ...endShops.map(([, kind]) => kind),
  ]);
  const pasals = new Map([...shopKinds].map((k) => [k, upload(pasal(k))]));
  const maru = upload(laneMesh()),
    durbar = upload(squareMesh());
  const hall = upload(timberHall()),
    brassShrine = upload(ashoka()),
    south = upload(southMarket());
  const metalcraft = upload(rightMarket()),
    lodges = upload(rightLodge());
  const pottery = upload(potteryRow()),
    bazaar = upload(newRoadBazaar()),
    crossroads = upload(newRoadJunction()),
    shalik = upload(juddhaShamsher());
  const galleryWing = upload(palaceSide()),
    palaceTower = upload(nautalleDurbar()),
    kumariHouse = upload(kumariGhar()),
    shopHouses = upload(marketHouses()),
    ticketCourt = upload(marketEnd()),
    platform = upload(marketBase());
  const canopies = [upload(canopy(false)), upload(canopy(true))];
  const craftTables = new Map(crafts.map((k) => [k, upload(craftDisplay(k))]));
  const portico = upload(durbarFront()),
    buntingLine = upload(pennants()),
    bellTower = upload(greatBell()),
    octagonal = upload(octagonalTemple()),
    royal = upload(royalCourt());
  const idol = upload(bhairavMesh()),
    lamps = upload(offeringsMesh());
  const traders = upload(maruMarket()),
    toys = upload(toyBunch()),
    cab = upload(rickshaw());
  const templeParts = new Map<string, Part>();
  const mandirs = temples.map((t) => {
    const key = [t.kind, t.w, t.d, t.levels, t.roofs, t.stair, t.rise, t.run].join('/');
    if (!templeParts.has(key)) templeParts.set(key, upload(templeMesh(t)));
    return { t, mesh: templeParts.get(key)! };
  });
  const stoneLion = upload(guardian('stone'));
  const townhouses = Array.from({ length: 6 }, (_, i) => upload(newarHouse(i)));
  const city = upload(landscape()),
    plaza = upload(approach()),
    terminal = upload(parkGround()),
    entryGate = upload(parkGate()),
    stairSign = upload(platformSigns()),
    baySign = upload(routeBoard()),
    stairs = upload(masonry()),
    earth = upload(hillside()),
    rooftops = upload(valleyRoofs()),
    brick = upload(brickwork()),
    rails = upload(fittings()),
    flags = upload(bunting()),
    square = upload(courtyard());
  const wares = upload(market()),
    shopWalls = upload(marketBrick()),
    tower = upload(shikhara()),
    courtWalls = upload(courtBrick()),
    woodwork = upload(courtTimber()),
    offerings = upload(pavingDetails()),
    standards = upload(banners()),
    streamers = upload(prayerCloth()),
    jacaranda = upload(broadleaf(3, false));
  const flying = Array.from({ length: 7 }, (_, i) => upload(pigeon(false, false, -1.12 + i * 0.37)));
  const pigeons = [false, true].map((white) => [upload(pigeon(white, false)), upload(pigeon(white, true))]);
  const stepped = upload(steppedTemple()),
    umbrella = upload(parasol());
  const figures = new Map(
    [...new Set(sculptures.map((s) => s.finish))].map((k) => [k, upload(sculpture(k))]),
  );
  const stalls = new Map([...new Set(displays.map((s) => s.kind))].map((k) => [k, upload(display(k))]));
  const storefronts = new Map(
    [...new Set(shopRows.map((s) => s.style))].map((k) => {
      const walls = shopMasonry(k);
      return [k, { facade: upload(shopMesh(k)), walls: walls && upload(walls) }];
    }),
  );
  const shrinesByKind = new Map(
    Object.keys(votiveSizes).map((key) => [key, upload(votiveMesh(key as keyof typeof votiveSizes))]),
  );
  const dome = upload(stupa()),
    thunderbolt = upload(vajra()),
    goldDoor = upload(gildedShrine()),
    bays = galleries.slice(0, 2).map((q) => upload(gallery(q.end - q.start))),
    bronze = upload(bronzeWheel()),
    wheel = upload(prayerWheel()),
    statue = upload(buddha()),
    shrine = upload(chaitya());
  const guardians = {
    buddha: statue,
    lion: upload(guardian('lion')),
    snow: upload(guardian('snow')),
    elephant: upload(guardian('elephant')),
    garuda: upload(guardian('garuda')),
  };
  const woodland = [0, 1, 2].map((i) => ({
    near: upload(broadleaf(i, false)),
    far: upload(broadleaf(i, true)),
  }));
  const pine = upload(tree()),
    bus = upload(busMesh()),
    monkey = upload(macaque());
  const road = upload(street()),
    king = upload(monument()),
    palaceMesh = upload(palace()),
    park = upload(garden()),
    flowers = upload(parterre());
  const paints = ['#f7eee0', '#3a7184', '#c74434', '#4a515b'];
  const cars = paints.map((c) => upload(saloon(c)));
  const closeCars = paints.map((c) => upload(saloon(c,false,true)));
  const houses = Array.from({ length: 6 }, (_, i) => upload(homes(i)));
  // Build the more detailed window displays only as their block comes into view.
  const boutiques = shops.map((shop) => ({ ...shop, mesh: undefined as Part | undefined }));
  const ochreHall = upload(longHall()),
    glassCorner = upload(mallGlass()),
    patrol = upload(microbus(true)),
    uniforms = officerLooks.map(look => athlete(gl,look,true));
  const hotelMesh = upload(hotel()),
    jets = upload(waterShow()),
    arcades = ['DURBAR MARG', 'KINGS WAY'].map((name) => upload(arcade(name))),
    glass = upload(glazing());
  let closeTaxi: Part | undefined;
  const taxiAt = (distance: number) => distance < 19
    ? (closeTaxi ??= upload(saloon('#fbf6e4', true, true))) : taxi;
  const trims = new Map<boolean,Part>();
  function trim(motor:boolean,x:number,y:number,z:number,size:number,yaw:number) {
    if (!trims.has(motor)) trims.set(motor,upload(cycleTrim(motor)));
    draw(trims.get(motor)!,x,y,z,size,yaw);
  }
  const bikes = new Map<Vehicle, Part>();
  const bikeMesh = (kind: Vehicle) => {
    if (!bikes.has(kind)) bikes.set(kind, upload(cycleMesh(kind)));
    return bikes.get(kind)!;
  };
  const locals = tableCast.slice(4, 7).map((q) => athlete(gl, q.look, true));
  const player = athlete(gl, look, true);
  const people = tableCast.slice(0, 4).map((p) => athlete(gl, p.look, true));
  const pilgrims = ['#932039', '#c64620'].map((fabric, i) => {
    const look: CastLook = {
      ...tableCast[0].look,
      signature: 'shawl',
      hat: 'None',
      hair: 'Bald',
      outfit: 'Chuba',
      fabric,
      trim: i ? '#8e2130' : '#ff9925',
    };
    return athlete(gl, look, true);
  });
  parts.push(...uniforms,player, ...people, ...pilgrims, ...locals);
  const residents = [...people, ...locals];
  const contact=new StreetContact();
  const routes = new Map<number, ReturnType<typeof shopWalk>>();
  const bodies=new Set<Part>([...residents,...pilgrims,...uniforms]);
  let playerY=0;
  function promenade(id:string,person:Part,x:number,z:number,dx:number,dz:number,phase:number,speed:number,size:number,y=.075){
    const q=contact.walker(id,t=>{
      const a=t*speed+phase;
      const yaw=Math.atan2(dx,dz)+(Math.cos(a)>0?0:Math.PI);
      return {x:x+dx*Math.sin(a),z:z+dz*Math.sin(a),yaw};
    },Math.abs(dz)>Math.abs(dx),canWalk);
    draw(person,q.x,y,q.z,size,q.yaw,.62*q.stride,true);
  }
  function draw(part: Part, x: number, y: number, z: number, size = 1, yaw = 0, stride = 0, tracked = false) {
    if (!tracked && bodies.has(part) && Math.abs(y-playerY)<1) contact.add({x,z});
    gl.bindBuffer(gl.ARRAY_BUFFER, part.buffer);
    for (const bind of attrs) bind();
    gl.uniform3f(u.origin, x, y, z);
    gl.uniform1f(u.sizing, size);
    gl.uniform1f(u.yaw, yaw);
    gl.uniform1f(u.stride, stride);
    if (part.elements) {
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, part.elements);
      gl.drawElements(gl.TRIANGLES, part.count, gl.UNSIGNED_SHORT, 0);
    } else gl.drawArrays(gl.TRIANGLES, 0, part.count);
  }
  function drawSkater(
    model: Part,
    x: number,
    y: number,
    z: number,
    yaw: number,
    slope: number,
    crouch: number,
    air: number,
    roll: number,
    turn: number,
    end: number,
    lean = 0,
  ) {
    gl.uniform4f(u.skating, 1, slope + end, roll, turn);
    draw(boardMesh, x, y + 0.14, z, 1, yaw);
    gl.uniform4f(u.skating, 2, slope, crouch, air);
    draw(model, x, y + 0.14, z, 0.36, yaw + lean * 0.15);
    gl.uniform4f(u.skating, 0, 0, 0, 0);
  }
  return {
    contact,
    draw(cam: Camera, p: Player, angles: number[], time: number, lighting?: number) {
      playerY=ground(p.z,p.x,p.deck);
      contact.begin(time,p,!!p.bike);
      const width = gl.drawingBufferWidth,
        height = gl.drawingBufferHeight;
      gl.viewport(0, 0, width, height);
      const night = lighting ?? (1 - weather(time).day) / 0.84;
      gl.clearColor(0.52 - 0.48 * night, 0.788 - 0.723 * night, 0.975 - 0.84 * night, 1);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);
      gl.useProgram(shader.pr);
      gl.uniform3f(u.camera, cam.x, cam.y, cam.z);
      gl.uniform1f(u.tilt, cam.tilt);
      gl.uniform1f(u.night, night);
      gl.uniform1f(u.orbit, cam.angle);
      gl.uniform1f(u.aspect, width / height);
      gl.uniform3f(u.walker, p.x, ground(p.z, p.x, p.deck), p.z);
      gl.uniform1f(u.reach, 0);
      gl.uniform1f(u.surface, 1);
      gl.uniform1f(u.showTime, time);
      const nearMarg = Math.abs(cam.x - margX) < 110 && cam.z > margStart - 100 && cam.z < palaceZ + 80;
      if (nearMarg) draw(road, margX, 0, 0);
      if (p.z < 160 && cam.x < 96) {
        draw(plaza, 0, 0, 0);
        draw(square, 0, top, center);
        gl.uniform1f(u.surface, -1);
        draw(stairs, 0, 0, 0);
        gl.uniform1f(u.surface, -2);
        draw(brick, 0, 0, 0);
        gl.uniform1f(u.surface, -3);
        draw(earth, 0, 0, 0);
        gl.uniform1f(u.surface, -4);
        draw(flags, 0, 0, 0);
        gl.uniform1f(u.surface, 2);
        draw(rails, 0, 0, 0);
        gl.uniform1f(u.surface, 2.25);
        draw(dome, 0, top, center);
        gl.uniform1f(u.surface, 2);
        for (const q of pedestals) {
          if (Math.abs(q.z - cam.z) > 79) continue;
          const angle = q.kind === 'snow' || q.kind === 'buddha' ? -q.side * 0.21 : Math.PI + q.side * 0.23;
          draw(guardians[q.kind], q.x, q.y, q.z, q.scale, angle);
        }
        if (Math.abs(p.z + altar.end) < 82) {
          draw(statue, niche.x, nicheTop, -niche.end + 1.02, 0.86);
          draw(shrine, altar.x, altarTop, -altar.start - 2.37, 0.91);
        }
        if (cam.z < -112) draw(rooftops, 0, 0, 0);
        gl.uniform1f(u.surface, -5);
        for (const q of grove) {
          if (q.x > 11 && q.z > -45) continue;
          const d = Math.hypot(q.x - cam.x, q.z - cam.z);
          if (d > 110 || (d < 2.3 && cam.y > q.y + 3)) continue;
          if ((cam.x - q.x) * Math.sin(cam.angle) + (cam.z - q.z) * Math.cos(cam.angle) < -10) continue;
          const mesh = woodland[q.type];
          draw(d < 33 ? mesh.near : mesh.far, q.x, q.y, q.z, q.size, q.angle);
        }
      }
      gl.uniform1f(u.surface, 2);
      draw(city, 0, 0, 0);
      const facing = (x: number, z: number, pad: number) =>
        (cam.x - x) * Math.sin(cam.angle) + (cam.z - z) * Math.cos(cam.angle) > -pad || cam.y > 10;
      if (nearMarg) {
        draw(king, margX, 0, circleZ);
        if (facing(margX, gateZ + 31, 55)) {
          draw(palaceMesh, margX, 0, 0);
          gl.uniform1f(u.surface, 1);
          draw(park, margX, 0, 0);
          gl.uniform1f(u.surface, 2);
          beds.forEach((b) => draw(flowers, margX + b.x, 0, b.z));
          for (const s of [-1, 1]) {
            for (let i = 0; i < 11; i++)
              draw(pine, margX + s * (38 + (i % 2) * 2), 0, gateZ - 4 + i * 6, 1.32 + (i % 3) * 0.22, i);
            for (let i = 4; i < 7; i++)
              draw(pine, margX + s * (7 + i * 5.3), 0, palaceZ - 5, 1 + (i % 3) * 0.21, i);
          }
        }
        for (const shop of boutiques) {
          if (Math.abs(cam.z - shop.z) > 148 || !facing(margX + 20 * shop.side, shop.z, shop.width / 2 + 9))
            continue;
          shop.mesh ??= upload(retailFront(shop));
          draw(shop.mesh, margX + 14 * shop.side, 0, shop.z, 1, (-shop.side * Math.PI) / 2);
        }
        draw(ochreHall, margX - 14, 0, 164, 1, Math.PI / 2);
        draw(houses[4], margX - 14, 0, 191, 1, Math.PI / 2);
        for (const side of [-1, 1]) {
          draw(arcades[side > 0 ? 0 : 1], margX + 24.3 * side, 0, circleZ + 4.16, 1, Math.PI);
          for (let j = 0; j < 2; j++)
            draw(houses[j + (side > 0 ? 0 : 3)], margX + side * (19.2 + 10 * j), 0, circleZ - 4.64);
        }
        if (facing(margX + 31, hotelZ, 31)) {
          draw(hotelMesh, margX + 14, 0, hotelZ, 1, -Math.PI / 2);
          if (Math.abs(cam.z - hotelZ) < 90) {
            gl.uniform1f(u.surface, 4);
            draw(jets, margX + 14, 0, hotelZ, 1, -Math.PI / 2);
            gl.uniform1f(u.surface, 2);
          }
        }
        if (Math.abs(cam.z - mallZ) < 85) {
          for (const z of policeVans) draw(patrol, margX - 7.3, 0, z, 1.04, Math.PI);
          for (const z of policeBikes) draw(bikeMesh('street'), margX - 7.3, 0, z, 1, 1.27);
          gl.uniform1f(u.surface,0);
          for (const [i, d] of [-16, -13, -8, -6, -3, 2, 4, 10, 12, 15, 17].entries()) {
            const x = margX - (i % 3 === 1 ? 11.02 : 12.77),
              z = mallZ + d;
            draw(uniforms[i % uniforms.length], x, 0.075, z, 0.36, Math.PI / 2 + 0.67 * Math.sin(3 * i));
          }
        }
        gl.uniform1f(u.surface,2);
        for (const car of parking) {
          const x = margX + car.x,
            d = Math.hypot(cam.x - x, cam.z - car.z);
          if (d > 2.4 && d < 95 && !inCameraPath(cam, p, x, car.z, 1.2))
            draw((d<19?closeCars:cars)[car.paint], x, 0, car.z, 1, car.x > 0 ? 0 : Math.PI);
        }
        gl.uniform1f(u.surface, -5);
        for (const s of [-1, 1])
          for (const [i, z] of trees.entries()) {
            if (!avenueTree(s,z)) continue;
            const x = margX + treeX(z) * s;
            if (!facing(x, z, 9) || Math.abs(cam.z - z) > 126) continue;
            const type = woodland[i % 3],
              d = Math.hypot(cam.x - x, cam.z - z);
            draw(
              d < 32 ? type.near : type.far,
              x,
              z > circleZ ? 0.72 : 0.37,
              z,
              0.64 + (i % 4) * 0.077,
              z * s,
            );
          }
        gl.uniform1f(u.surface, 2);
      }
      if (p.z > -60 && cam.x > -90) {
        draw(maru, 0, 0, 0);
        const dx = cam.x - squareX - junction.x,
          dz = cam.z - squareZ;
        if (Math.abs(dz + 63) < 204 && dx < 145 && dx > -774) {
          // Repeated bays and railings share one GPU buffer per mesh. Defer
          // construction until the corresponding stretch of street is visible.
          for (const { build, x, z, y, cx, cz, radius, range, yaw } of sukra) {
            const u = squareX + cx,
              v = squareZ + cz;
            if (!facing(u, v, radius) || Math.hypot(cam.x - u, cam.z - v) > range + radius) continue;
            let part = streetMeshes.get(build);
            if (!part) {
              part = upload(build());
              streetMeshes.set(build, part);
            }
            draw(part, squareX + x, 0.075 + y, squareZ + z, 1, yaw);
          }
        }
        if (Math.abs(dx) < 120 && dz < 140) {
          if (Math.abs(dz - 24) < 118 && facing(squareX + 100, squareZ + 24, 21))
            draw(pottery, squareX, 0.075, squareZ);
          if (Math.abs(dz + 21) < 137 && facing(squareX + 101, squareZ - 21, 42)) {
            draw(bazaar, squareX, 0.075, squareZ);
            draw(jacaranda, squareX + 92, 0.075, squareZ - 16.4, 0.77);
          }
          if (dz < 94 && facing(squareX + 102, squareZ - 78, 65)) {
            draw(crossroads, squareX, 0.075, squareZ);
            draw(shalik, squareX + junction.x, 0.075, squareZ + junction.z, 1, Math.PI);
            cornerTrees.forEach(([x, z], i) =>
              draw(i ? jacaranda : woodland[1].near, squareX + x, 0.238, squareZ + z, i ? 0.87 : 0.79),
            );
          }
          if (facing(squareX + 119, squareZ + 4, 39)) {
            draw(metalcraft, squareX, 0.075, squareZ);
            if (Math.abs(dz - 3) < 40) draw(bikeMesh('city'), squareX + 115.12, 0.075, squareZ + 3, 0.91);
          }
          if (facing(squareX + 120, squareZ - 47, 67)) {
            draw(lodges, squareX, 0.075, squareZ);
            for (let i = 0; i < 7; i++) {
              draw(
                i % 3 === 1 ? jacaranda : woodland[i % 3].near,
                squareX + 123 + 2 * (i % 2),
                0.075,
                squareZ - 69 - i * 6.6,
                0.83 + 0.07 * (i % 3),
                i,
              );
            }
          }
          gl.uniform1f(u.frontage, shopWidth);
          for (const shop of rightShops) {
            const x = squareX + shop.x,
              z = squareZ + shop.z;
            if (facing(x, z, 5) && Math.hypot(x - cam.x, z - cam.z) < 52)
              draw(pasals.get(shop.kind)!, x, 0.075, z, shopScale, -Math.PI / 2);
          }
          for (const shop of newRoadShops) {
            const x = squareX + shop.x,
              z = squareZ + shop.z;
            if (facing(x, z, 5) && Math.hypot(x - cam.x, z - cam.z) < 52)
              draw(pasals.get(shop.kind)!, x, 0.075, z, shopScale, Math.PI / 2);
          }
          gl.uniform1f(u.frontage, 0);
        }
        if (facing(squareX + 56, squareZ + 115, 124)) {
          if (
            facing(squareX + 114, squareZ + 92, 67) &&
            Math.hypot(cam.x - squareX - 114, cam.z - squareZ - 92) < 150
          ) {
            if (facing(squareX + 99, squareZ + 77, 43)) draw(galleryWing, squareX, 0.075, squareZ);
            if (facing(squareX + nautalle.lookX, squareZ + nautalle.lookZ, 17))
              draw(palaceTower, squareX + nautalle.lookX, 0.075, squareZ + nautalle.lookZ);
            if (facing(squareX + kumari.lookX, squareZ + kumari.lookZ, 19))
              draw(kumariHouse, squareX + kumari.lookX, 0.075, squareZ + kumari.lookZ);
            if (facing(squareX + 149, squareZ + 96, 61)) draw(shopHouses, squareX, 0.075, squareZ);
            if (facing(squareX + 124, squareZ + 27, 34)) {
              draw(ticketCourt, squareX, 0.075, squareZ);
              endShops.forEach(([offset, kind]) => {
                const x = squareX + offset,
                  z = squareZ + 37.38;
                if (facing(x, z, 5) && Math.hypot(cam.x - x, cam.z - z) < 58)
                  draw(pasals.get(kind)!, x, 0.075, z);
              });
              for (let i = 0; i < 6; i++) {
                const x = squareX + 125 + Math.sin(i * 9.6) * 2,
                  z = squareZ + 44 + Math.cos(i * 4.2) * 2.55;
                const distance = Math.hypot(x - p.x, z - p.z);
                if (distance < 32 && distance > 0.45)
                  draw(
                    pigeons[i === 2 ? 1 : 0][Math.sin(i + time * 2) > 0 ? 1 : 0],
                    x,
                    0.075,
                    z,
                    0.91,
                    i * 3.64,
                  );
              }
            }
            draw(platform, squareX, 0.075, squareZ);
            pathShops.forEach((kind, i) => {
              const x = squareX + 144.6,
                z = squareZ + 42 + i * 6;
              if (facing(x, z, 6) && Math.hypot(cam.x - x, cam.z - z) < 58)
                draw(pasals.get(kind)!, x, 0.075, z, 1, -Math.PI / 2);
            });
            for (const q of booths) {
              const x = squareX + q.x,
                z = squareZ + q.z,
                y = 0.075 + terrace.height;
              if (!facing(x, z, 4) || Math.hypot(cam.x - x, cam.z - z) > 73) continue;
              draw(craftTables.get(q.kind)!, x, y, z, 1, q.yaw);
              if (q.shade) draw(canopies[q.shade - 1], x, y, z, 1, q.yaw);
            }
            for (const [x, z] of carriageRow) draw(cab, squareX + x, 0.075, squareZ + z, 1, -Math.PI / 2);
            draw(toys, squareX + 118.8, 0.16, squareZ + 99, 1, 0.25 * Math.sin(time));
          }
          if (facing(squareX + 62, squareZ + 132, 53)) {
            draw(portico, squareX, 0.075, squareZ);
            gl.uniform1f(u.surface, -4);
            draw(buntingLine, squareX, 0.075, squareZ);
            gl.uniform1f(u.surface, 2);
          }
          if (facing(squareX + 16, squareZ + 122, 30)) {
            draw(pasals.get('clay')!, squareX + 35, 0.075, squareZ + 129.36, 0.94, Math.PI);
            draw(bellTower, squareX + bell.lookX, 0.075, squareZ + bell.lookZ);
            draw(octagonal, squareX + octagon.lookX, 0.075, squareZ + octagon.lookZ, 1, Math.PI);
            draw(royal, squareX, 0.075, squareZ);
          }
          const bx = squareX + bhairav.lookX,
            bz = squareZ + bhairav.lookZ;
          if (facing(bx, bz, 10) && Math.hypot(cam.x - bx, cam.z - bz) < 105) {
            gl.uniform1f(u.surface, 2.1);
            draw(idol, bx, 0.075, bz, 1, -Math.PI / 2);
            draw(lamps, bx, 0.075, bz, 1, -Math.PI / 2);
            gl.uniform1f(u.surface, 2);
            for (const s of [-1, 1])
              draw(guardians.lion, bx - 2.31, 0.075, bz + s * 3.22, 0.86, -Math.PI / 2 + s * 0.14);
          }
          if (
            facing(squareX + 99, squareZ + 154, 43) &&
            Math.hypot(cam.x - squareX - 92, cam.z - squareZ - 154) < 126
          ) {
            draw(hall, squareX + kastha.lookX, 0.075, squareZ + kastha.lookZ);
            draw(south, squareX, 0.075, squareZ);
            draw(brassShrine, squareX + binayak.lookX, 0.075, squareZ + binayak.lookZ);
            draw(taxi, squareX + 101, 0.075, squareZ + 157, 1, -0.12);
            for (const s of [-1, 1])
              draw(stoneLion, squareX + 113.25, 0.625, squareZ + 129 + s * 2.4, 0.74, -Math.PI / 2);

            draw(guardians.garuda, squareX + garuda.lookX, 1.51, squareZ + garuda.lookZ, 1);
            parkedBikes.forEach(([x, z], i) =>
              draw(
                bikeMesh(i % 2 ? 'street' : 'city'),
                squareX + x,
                0.075,
                squareZ + z,
                1,
                -1.21 + 0.12 * Math.sin(41 * i),
              ),
            );
          }
          draw(durbar, squareX, 0, squareZ);
          if (cam.x > squareX - 28 && cam.z > squareZ + 70 && facing(squareX + 70, squareZ + 145, 37)) {
            draw(traders, squareX, 0.075, squareZ);
            draw(toys, squareX + balloons[0], 0.16, squareZ + balloons[1], 1, 0.35 * Math.sin(time * 0.78));
            for (const [x, z, angle] of cabs) draw(cab, squareX + x, 0.075, squareZ + z, 1, Math.PI + angle);
            draw(dog, squareX + 57.45, 0.08, squareZ + 145.2, 1.13, 1.18);
            gl.uniform1f(u.surface, -5);
            draw(jacaranda, squareX + 63.4, 0.075, squareZ + 157.4, 0.741);
            draw(jacaranda, squareX + 102, 0.075, squareZ + 151, 0.84);
            gl.uniform1f(u.surface, 2);
          }
          for (const { t, mesh } of mandirs) {
            const x = squareX + t.x,
              z = squareZ + t.z,
              angle = (t.face * Math.PI) / 2;
            if (!facing(x, z, 14) || Math.hypot(cam.x - x, cam.z - z) > 127) continue;
            draw(mesh, x, 0.075, z, 1, angle);
            if (t.kind === 'maju' || t.kind === 'ganesh' || t.kind === 'pavilion') continue;
            const seat = guardianSeat(t);
            for (const s of [-1, 1])
              draw(
                stoneLion,
                x + seat.z * Math.sin(angle) + s * seat.x * Math.cos(angle),
                0.075 + seat.y,
                z + seat.z * Math.cos(angle) - s * seat.x * Math.sin(angle),
                seat.scale,
                angle + s * 0.12,
              );
          }
        }
        gl.uniform1f(u.surface, 2.41);
        draw(asphalt, 0, 0, 0);
        gl.uniform1f(u.surface, 2.48);
        draw(stone, 0, 0, 0);
        gl.uniform1f(u.surface, 2);
        draw(fixtures, 0, 0, 0);
        if (!p.race) draw(centerLines, 0, 0, 0);
        if (cam.z < 48) {
          draw(shrine, -6.31, 0, 2.05, 1.04, 0);
          gl.uniform1f(u.surface, -5);
          draw(bloom, 12.27, 0.05, -2.75, 0.87);
          gl.uniform1f(u.surface, 2);
        }
        if (Math.abs(cam.z - bridge.z) < 49) {
          gl.uniform1f(u.surface, -5);
          for (const s of [-1, 1]) {
            for (let i = 0; i < 21; i++) {
              const x = 63 + i * 7.31,
                z = bridge.z + s * 10.5;
              if (Math.abs(x - 151) < 9 || !facing(x, z, 5) || Math.abs(cam.x - x) > 52) continue;
              draw(i % 5 === 1 ? jacaranda : woodland[i % 3].far, x, 0, z, 0.65 + (i % 4) * 0.07, i);
            }
          }
          gl.uniform1f(u.surface, 2);
        }
        if (cam.x > 112 && cam.z > 205) {
          draw(dog, yatkhaDog.x, 0.081, yatkhaDog.z, 1.34, -1.24);
          gl.uniform1f(u.surface, -5);
          draw(bloom, yatkhaTree.x, 0.073, yatkhaTree.z, 0.703);
          gl.uniform1f(u.surface, 2);
        }
        for (const f of fronts) {
          const d = Math.hypot(f.x - cam.x, f.z - cam.z);
          if (!facing(f.x, f.z, 7) || d > 83) continue;
          if (f.yard) {
            gl.uniform1f(u.surface, -5);
            draw(f.style % 2 ? jacaranda : woodland[1].near, f.x, 0, f.z, 0.9, f.angle);
            gl.uniform1f(u.surface, 2);
            continue;
          }
          gl.uniform1f(u.frontage, f.size);
          const floor = f.sidewalk ? 0.17 : 0.077;
          draw(facades[f.style], f.x, floor, f.z, 1, f.angle);
          if (d < 41) draw(pasals.get(f.kind)!, f.x, floor, f.z, 1, f.angle);
          gl.uniform1f(u.frontage, 0);
          if (d > 41) continue;
          if (f.kind === 'cycle' || f.kind === 'barber' || f.kind === 'lodge') {
            draw(
              bikeMesh(f.kind === 'cycle' ? 'city' : 'street'),
              f.x + 0.72 * Math.sin(f.angle),
              floor,
              f.z + 0.72 * Math.cos(f.angle),
              1,
              f.angle + 1.28,
            );
            if (d<11) trim(f.kind!=='cycle',f.x+.72*Math.sin(f.angle),floor,
              f.z+.72*Math.cos(f.angle),1,f.angle+1.28);
          }
        }
        for (const { x, z, angle, style } of newarRow)
          if (
            facing(x, z, 9) &&
            Math.hypot(x - cam.x, z - cam.z) < 119 &&
            (cam.y > 10 || Math.abs(x - cam.x) > 4.86 || Math.abs(z - cam.z) > 4.86)
          )
            draw(townhouses[style], x, 0, z, 1, angle);
      }
      if (p.z < -run + 63) {
        gl.uniform1f(u.surface, 1);
        draw(offerings, 0, top, center);
        gl.uniform1f(u.surface, -2);
        draw(courtWalls, 0, top, center);
        draw(shopWalls, 0, top, center);
        const sx = Math.sin(cam.angle),
          sz = Math.cos(cam.angle);
        const inFront = (x: number, z: number, pad = 5) =>
          cam.y > top + 10 || (cam.x - x) * sx + (cam.z - center - z) * sz > -pad;
        // Cut away small freestanding objects crossing the camera boom,
        // keeping a steady following distance in the narrow aisles.
        const bx = cam.x - p.x,
          bz = cam.z - p.z;
        function visible(q: (typeof lions)[number]) {
          const dx = q.x - p.x,
            dz = center + q.z - p.z;
          const t = Math.min(1, (dx * bx + dz * bz) / Math.max(0.01, bx * bx + bz * bz));
          return !(
            t > 0 &&
            q.h > 0.94 + t * (cam.y - top - 1.32) &&
            Math.abs(dx - t * bx) < q.w * 0.44 + 0.14 &&
            Math.abs(dz - t * bz) < q.d * 0.44 + 0.14
          );
        }
        for (const q of shopRows) {
          const walls = storefronts.get(q.style)!.walls;
          if (walls && inFront(q.x, q.z)) draw(walls, q.x, top, center + q.z, 1, q.yaw);
        }
        gl.uniform1f(u.surface, -4);
        draw(streamers, 0, top, center);
        gl.uniform1f(u.surface, 2);
        draw(woodwork, 0, top, center);
        draw(standards, 0, top, center);
        draw(wares, 0, top, center);
        for (const q of shopRows)
          if (inFront(q.x, q.z)) draw(storefronts.get(q.style)!.facade, q.x, top, center + q.z, 1, q.yaw);
        for (const q of displays)
          if (inFront(q.x, q.z, 2)) draw(stalls.get(q.kind)!, q.x, top, center + q.z, 1, q.yaw);
        if (Math.hypot(p.x - 16, p.z - center - 5) < 32) {
          for (let i = 0; i < 16; i++) {
            const a = i * 2.4,
              phase = time * 1.43 + a;
            const x = 15.8 + 0.78 * Math.sin(a) + 0.11 * Math.sin(phase),
              z = 3.25 + 1.58 * Math.cos(a) + 0.1 * Math.cos(phase);
            if (
              !inFront(x, z, 1) ||
              Math.hypot(x - p.x, z + center - p.z) < 0.34 ||
              !summitClear(x, z + center)
            )
              continue;
            draw(
              pigeons[i % 4 === 0 ? 1 : 0][Math.sin(phase * 2) > 0.32 ? 1 : 0],
              x,
              top,
              center + z,
              0.87 + (i % 3) * 0.061,
              a + 0.31 * Math.cos(phase),
            );
          }
        }
        for (const hall of redHalls) {
          if (!inFront(hall.x, hall.z) || Math.hypot(hall.x - p.x, hall.z + center - p.z) > 30) continue;
          for (let i = 0; i < 5; i++)
            draw(
              pigeons[i === 2 ? 1 : 0][0],
              hall.x - 2.31 + i * 0.63,
              top + 6.08,
              center + hall.z + 4.45,
              1,
              i * 2.31 + 0.35 * Math.sin(i + time),
            );
        }
        for (const q of whiteTemples) draw(stepped, q.x, top, center + q.z);
        for (const q of sculptures)
          if (inFront(q.x, q.z, 1) && visible(q))
            draw(figures.get(q.finish)!, q.x, top, center + q.z, 1, q.yaw);
        for (const q of parasols) if (visible(q)) draw(umbrella, q.x, top, center + q.z);
        for (const q of pagodas.slice(1))
          for (const s of [-1, 1])
            draw(
              guardians.lion,
              q.x + 2.96,
              top + 0.22,
              center + q.z + s * 1.42,
              0.41,
              Math.PI / 2 - s * 0.13,
            );
        gl.uniform1f(u.surface, -6);
        for (const q of parasols)
          if (visible(q))
            draw(monkey, q.x + 0.74, top + 2.38, center + q.z, 0.72, 1.45 + Math.sin(time * 0.43 + q.z));
        gl.uniform1f(u.surface, 2);
        for (const q of towers) {
          // Cut away only the near tower as the orbit passes behind its tip.
          if (cam.orbitStupa && q.x * sx + q.z * sz > 0 && Math.abs(q.x * sz - q.z * sx) < 7.4) continue;
          draw(tower, q.x, top, center + q.z);
        }
        for (const q of votives) {
          if (!inFront(q.x, q.z, 2.5) || !visible(q)) continue;
          draw(shrinesByKind.get(q.kind)!, q.x, top, center + q.z, q.size);
          if (q.kind === 'lime' || (q.kind === 'tower' && q.size === 1)) {
            gl.uniform1f(u.surface, -6);
            if (q.kind === 'lime')
              draw(monkey, q.x + 1.02, top + 0.33, center + q.z + 1.32, 0.76, 0.8 + 0.3 * Math.sin(time));
            else draw(monkey, q.x + 1.28, top + 0.16, center + q.z + 0.7, 0.78, 1.24);
            gl.uniform1f(u.surface, 2);
          }
        }
        lions.forEach(
          (q, i) => visible(q) && draw(guardians.lion, q.x, top, center + q.z, 0.79, i ? -0.17 : 0.17),
        );
        pavilionWheels.forEach((w, i) =>
          draw(wheel, w.x, top + 0.164, w.z, 0.82, w.angle + angles[wheels.length + i]),
        );
        gl.uniform1f(u.surface, -5);
        if (Math.hypot(cam.x - leftRim + 1.5, cam.z - center - 1) > 6)
          draw(jacaranda, leftRim - 1.5, top - 3, center + 1, 1.5);
        for (let i = 0; i < 11; i++) {
          const x = i < 6 ? leftRim - 5 - (i % 2) * 3 : -38 + (i - 6) * 5.65;
          const z = i < 6 ? -21 + i * 8.8 : 33.6;
          if (Math.hypot(cam.x - x, cam.z - center - z) < 6) continue;
          draw(woodland[i % 3].near, x, top - 7.2 - (i % 3), center + z, 1.23 + (i % 4) * 0.185, i);
        }
        for (let i = 0; i < 23; i++) {
          const x = i < 10 ? rightRim + 4 + (i % 3) : i < 20 ? -37 + 8 * (i - 10) : 10 + (i - 20) * 10;
          const z = i < 10 ? -36 + i * 7.7 : i < 20 ? rearRim - 4 - (i % 3) : 33;
          if (!inFront(x, z, 7) || Math.hypot(cam.x - x, cam.z - center - z) < 6) continue;
          const tree = woodland[i % 3];
          draw(
            Math.hypot(p.x - x, p.z - center - z) < 31 ? tree.near : tree.far,
            x,
            top - 6.5,
            center + z,
            1.26 + (i % 4) * 0.19,
            i,
          );
        }
        gl.uniform1f(u.surface, 2);
        if (visible(vajraSite)) draw(thunderbolt, 0, top, center + vajraSite.z, vajraSite.size);
        for (const q of sanctuaries)
          if (inFront(q.x, q.z, 2)) draw(goldDoor, q.x, top, center + q.z, 1, q.angle);
        for (const q of galleries) draw(bays[q.short ? 0 : 1], 0, top, center, 1, q.angle);
        wheels.forEach((w, i) => {
          if (!inFront(w.x, w.z - center, 1)) return;
          draw(bronze, w.x, top, w.z, 1, w.angle + angles[i]);
          if ((i % 7 === 3 || i % 7 === 4) && i % 19 !== 6)
            draw(pigeons[i % 4 === 0 ? 1 : 0][0], w.x, top + 2.14, w.z, 0.84, i + 0.32 * Math.sin(time + i));
        });
        gl.uniform1f(u.surface, -6);
        for (let i = 6; i < wheels.length; i += 19) {
          const w = wheels[i];
          draw(monkey, w.x, top + 2.14, w.z, 0.64, w.angle + 0.38 * Math.sin(time * 0.56 + i));
        }
      }
      gl.uniform1f(u.surface, 0);
      if (Math.hypot(cam.x + 30, cam.z - 21) < 115) {
        draw(terminal, 0, 0, 0);
        draw(entryGate, gateX, 0, 14.25, 1, Math.PI);
        draw(stairSign, gateX, 0, 14.25);
        draw(baySign, -29.61, 0, 19.42, 1, Math.PI / 2);
        for (const b of busBays) draw(bus, b.x, 0.06, b.z, 1);
        for (const [i, [x, z]] of [
          [-28, 17.6],
          [-29.2, 22.9],
          [-29.4, 24.2],
          [-30.8, 29.8],
          [-36, 29.91],
          [-24.36, 16.2],
        ].entries())
          draw(residents[i % residents.length], x, 0.075, z, 0.34, 1.75 * i);
      }
      gl.uniform1f(u.surface, -6);
      perches.forEach((q, i) => {
        if (Math.abs(q.z - p.z) < 37) {
          const glance = 0.49 * Math.sin(0.81 * time + i) + 0.19 * Math.sin(time * 2 + i);
          draw(monkey, q.x, q.y, q.z, q.size, -q.side * 1.32 + glance);
        }
      });
      if (p.z < -run + 24) {
        draw(monkey, -23.91, top, center + 19.43, 0.67, 0.62);
        if (cam.z < center + 26 || Math.abs(cam.x + 6.3) > 3 || cam.y > top + 4) {
          draw(monkey, -5.8, top + 0.75, center + 26.7, 1.12, 1.2 + Math.sin(time) * 0.4);
          draw(monkey, -6.87, top + 0.75, center + 26.7, 0.78, 2.1);
        }
      }
      gl.uniform1f(u.surface, 0);
      if (p.z <= -run) {
        for (let i = 0; i < promenades.length; i++) {
          const q=contact.follow('court'+i,t=>{
            const person=stroller(i,t);
            return {...person,z:person.z+center};
          });
          if (Math.hypot(p.x-q.x,p.z-q.z)>26) continue;
          draw(people[i % people.length], q.x, top, q.z, 0.32 + (i % 3) * 0.014, q.yaw, q.waiting?0:q.stride);
        }
      }
      if (p.z < -run + 45)
        pilgrims.forEach((part, i) => {
          const q=contact.follow('pilgrim'+i,t=>{
            const a=.82-t*.129+i*.062;
            return {x:14*Math.sin(a),z:center+14*Math.cos(a),yaw:a-Math.PI/2};
          });
          draw(part,q.x,top,q.z,.334-i*.014,q.yaw,q.waiting?0:Math.sin(q.clock*7+i)*.47);
        });
      if (!p.race && p.z > -16) {
        // Walkers use the same curve as the kerbs. Keep a passing lane clear
        // in each galli and turn back before the dwellings at either end.
        for (let i = 0; i < 34; i++) {
          const q=contact.follow('walk'+i,t=>{
            const dist = 6 + (i * (roadLength - 12)) / 34 + 4 * Math.sin(t * 0.27 + i * 37);
            return {...roadPose(dist, (i % 2 ? 1 : -1) * (along(dist).width - 1.66)),dist};
          });
          if (!facing(q.x, q.z, 2) || Math.hypot(q.x-cam.x,q.z-cam.z)>31) continue;
          draw(
            residents[i % residents.length],
            q.x,
            ground(q.z, q.x),
            q.z,
            0.32 + (i % 3) * 0.017,
            q.yaw + (Math.cos(q.clock * 0.27 + i * 37) > 0 ? 0 : Math.PI),
            q.waiting ? 0 : 0.64 * Math.sin(q.dist * 5.2),
          );
        }
        const trafficCount = 22;
        for (let i = 0; i < trafficCount; i++) {
          const car=i%3===0;
          const q = contact.traffic('dallu',i,trafficCount,trafficLength,5.2,t=>trafficAt(t * 5.2 + i * trafficLength / trafficCount - 12),car?.94:.44,car?1.45:.55);
          const angle = q.yaw;
          if (!facing(q.x, q.z, 3) || Math.hypot(q.x - cam.x, q.z - cam.z) > 58) continue;
          if (i % 3 === 0) draw(i % 2 ? minivan : taxiAt(Math.hypot(q.x-cam.x, q.z-cam.z)), q.x, 0.08, q.z, 0.89, angle);
          else {
            gl.uniform3f(u.riding, 0, q.clock * 18, q.clock * 6);
            draw(bikeMesh('street'), q.x, 0.08, q.z, 1, angle);
            if (Math.hypot(q.x-cam.x,q.z-cam.z)<11) trim(true,q.x,.08,q.z,1,angle);
            gl.uniform3f(u.riding, 2, 0, q.clock * 6);
            draw(people[i % 4], q.x, 0.326, q.z, 0.36, angle);
            gl.uniform3f(u.riding, 0, 0, 0);
          }
        }
      }
      if (!p.race && (nearMarg || (Math.abs(cam.z - squareZ + 29) < 139 && cam.x > squareX - 625))) {
        const nearby = (x: number, z: number, range: number) =>
          facing(x, z, 3) && Math.hypot(x - cam.x, z - cam.z) < range;
        const obscures = (x: number, z: number, radius: number) =>
          cam.y < 6 && !p.deck && inCameraPath(cam, p, x, z, radius);
        for (const [i, q] of sukraVisitors.entries()) {
          const homeX=squareX+q.x,homeZ=squareZ+q.z;
          if(Math.hypot(homeX-cam.x,homeZ-cam.z)>42) continue;
          // Bridge pedestrians follow the steps and stay on their own level.
          const span=q.x < -374 && Math.abs(q.z-bridgeZ)<1.25 && q.y>0;
          const flight=q.y>.1 && q.y<5.75 && q.z>=8 && q.x < -383 && upperLevel(q.x,q.z)>0;
          if(span || flight) {
            const route=(t:number)=>{
              const phase=t*.44+i*2.41;
              const distance=Math.sin(phase)*(span?1.28:2.1);
              const yaw=q.yaw+(Math.cos(phase)<0?Math.PI:0);
              const x=q.x+distance*Math.sin(q.yaw),z=q.z+distance*Math.cos(q.yaw);
              const level=span?bridgeLevel(x,z,true):upperLevel(x,z);
              return {x:squareX+x,z:squareZ+z,yaw,y:level+.075};
            };
            const id='bridge'+i;
            const person=contact.follow(id,route,.29,0,Infinity,!p.deck);
            if(nearby(person.x,person.z,34)) draw(residents[i%residents.length],person.x,person.y,person.z,
              .32+.012*(i%4),person.yaw,person.waiting?0:.57*Math.sin(person.clock*6+i),true);
            continue;
          }
          if (!routes.has(i)) routes.set(i, q.y <= 0.44 && q.y !== 0.33 ? shopWalk(i, q) : undefined);
          const route = routes.get(i);
          const sameLevel = Math.abs(q.y + 0.075 - playerY) < 1;
          const shopper = route && contact.walker('shop' + i, route.at, route.alongZ, route.clear, !sameLevel);
          const { x, z, yaw } = shopper ?? { x: homeX, z: homeZ, yaw: q.yaw };
          if (!shopper && sameLevel) contact.add({ x, z }, .29);
          if (nearby(x, z, 34)) {
            const stride = shopper?.stride ?? 0;
            draw(residents[i % residents.length], x, .075 + q.y, z, .32 + .012 * (i % 4), yaw, .57 * stride, true);
          }
        }
        const parked = (row: number[][], range: number, clearance: number, model: Part, size = 1) => {
          for (const [u, v, yaw] of row) {
            const x = squareX + u,
              z = squareZ + v;
            if (playerY<1.6) {
              if (row===sukraBikes) {
                // Ason and Jamal already check these parked bikes in canWalk.
                if (u > -185) contact.add({x,z},.22,yaw,.56);
              } else contact.add({x,z},clearance*.42,yaw,clearance*.58);
            }
            if (nearby(x, z, range) && (row === sukraBikes || !obscures(x, z, clearance)))
              draw(model === taxi ? taxiAt(Math.hypot(x-cam.x,z-cam.z)) : model, x, 0.075, z, size, yaw);
          }
        };
        parked([van], 51, 2.4, minivan, 0.86);
        if (cam.x < squareX - 320) {
          for (let lane = 0; lane < trafficLengths.length; lane++) {
            const loop = trafficLengths[lane],
              count = Math.floor(loop / 13);
            for (let i = 0; i < count; i++) {
              const isBus = lane === 2 && i % 8 === 2;
              const isBike = lane === 0 || lane === 3 || (i + lane) % 3 !== 0;
              const at=(t:number)=>{
                const q=lakeTraffic(lane,(t*(5.9+.64*lane)+(loop*i)/count+lane*4)%loop);
                return {x:q.x+squareX,z:q.z+squareZ,yaw:q.yaw};
              };
              const q=contact.traffic('lane'+lane+'-',i,count,loop,5.9+.64*lane,at,
                isBus?1.3:isBike?.45:.97,isBus?3.44:isBike?.57:1.25,playerY>1.7);
              const {x,z}=q;
              if (!nearby(x,z,82)) continue;
              if (isBus) draw(bus, x, 0.08, z, 0.97, q.yaw - Math.PI / 2);
              else if (isBike) {
                gl.uniform3f(u.riding, 0, q.clock * 18, q.clock * 6);
                draw(bikeMesh('street'), x, 0.08, z, 1, q.yaw);
                if (Math.hypot(x-cam.x,z-cam.z)<11) trim(true,x,.08,z,1,q.yaw);
                gl.uniform3f(u.riding, 2, 0, q.clock * 6);
                draw(people[i % 4], x, 0.326, z, 0.36, q.yaw);
                gl.uniform3f(u.riding, 0, 0, 0);
              } else draw(i === 3 ? minivan : (Math.hypot(cam.x-x,cam.z-z)<19?closeCars:cars)[(i + lane) % cars.length], x, 0.08, z, 0.97, q.yaw);
            }
          }
        }
        parked(sukraVehicles, 61, 2.25, taxi, 0.93);
        parked(sukraRicks, 42, 1.6, cab);
        parked(sukraBikes, 35, 1.1, bikeMesh('street'));
        if (nearby(squareX + annapurna.x, squareZ + annapurna.z, 30)) {
          for (let i = 0; i < 6; i++)
            draw(
              pigeons[i % 2][0],
              squareX + annapurna.x - 2.9 + 0.64 * i,
              3.586,
              squareZ + annapurna.z + 3.54,
              0.91,
              2.05 * i,
            );
        }
        if (nearby(squareX - 53, squareZ - 58, 26)) {
          for (let i = 0; i < 8; i++)
            draw(
              pigeons[i % 2][0],
              squareX - 51 - i * 0.61,
              0.075,
              squareZ - 58 + Math.sin(i * 4.1),
              1,
              i * 2.1,
            );
        }
      }
      if (inSquare(p) && p.x > squareX + 76) {
        for (const [i, q] of booths.entries()) {
          if (i % 3 !== 0) continue;
          const x = squareX + q.x - Math.sin(q.yaw) * 1.12,
            z = squareZ + q.z + 0.88;
          if (Math.hypot(x - cam.x, z - cam.z) < 44)
            draw(locals[(i / 3) % locals.length], x, 0.075 + terrace.height, z, 0.34, q.yaw);
        }
        people.forEach((person, i) => {
          promenade('booth'+i,person,squareX+(i%2?132:125.8),squareZ+72,0,20,i*3.44,.083,.33,.075+terrace.height);
        });
      }
      if (inSquare(p) && p.x < squareX + 58) {
        const x = squareX + bhairav.lookX,
          z = squareZ + bhairav.lookZ;
        gl.uniform4f(u.motion, 1, 0, 0, 0);
        draw(pilgrims[0], x - 3.33, 0.075, z - 1.53, 0.356, 1.32);
        draw(locals[2], x - 3.1, 0.075, z + 2.14, 0.34, 1.93);
        gl.uniform4f(u.motion, 0, 0, 0, 0);
        draw(people[2], x - 0.8, 0.075, z + 6.61, 0.35, -1.57);
        for (let i = 0; i < 12; i++) {
          const a = i * 7.97 + time * 0.74;
          const px = x - 10 + 1.8 * Math.cos(i * 7.67) + 0.39 * Math.cos(a),
            pz = z - 1 + 3.89 * Math.sin(i * 8.45) + 0.3 * Math.sin(a);
          if (Math.hypot(p.x - px, p.z - pz) > 0.41)
            draw(pigeons[0][Math.sin(4 * a) > 0.46 ? 1 : 0], px, 0.075, pz, 0.92, i + a * 0.27);
        }
        if (!p.race) people.forEach((part, i) => {
          promenade('square'+i,part,squareX+36,squareZ+127.11+.53*(i%2),9,0,i*.096,.206,.294+i*.01);
        });
      }
      if (p.x > squareX && p.z > squareZ + 115 && p.z < squareZ + 225) {
        // A small flock circles above the open market, banking away from the stairs.
        for (let i = 0; i < 5; i++) {
          const a = time * 0.48 + i * 0.18,
            x = 65 + (8 + i * 0.32) * Math.sin(a),
            z = 144 + 6 * Math.cos(a) + i * 0.5;
          const flap = Math.round(3 + 3 * Math.sin(time * 18 + i * 1.32));
          draw(
            flying[flap],
            squareX + x,
            5.64 + 1.1 * Math.sin(a * 2) + i * 0.21,
            squareZ + z,
            1,
            Math.atan2((8 + i * 0.32) * Math.cos(a), -6 * Math.sin(a)),
          );
        }
        for (let i = 0; i < 19; i++) {
          const phase = time * 1.84 + i * 4.35;
          const x = squareX + (i < 10 ? 62 : 48) + 2.32 * Math.sin(i * 7.23) + 0.31 * Math.cos(phase);
          const z = squareZ + (i < 10 ? 144 : 169.32) + 1.53 * Math.cos(i * 3.74) + 0.21 * Math.sin(phase);
          if (Math.hypot(x - p.x, z - p.z) > 0.39)
            draw(
              pigeons[i % 5 === 0 ? 1 : 0][Math.sin(phase * 2) > 0.33 ? 1 : 0],
              x,
              0.075,
              z,
              0.87,
              i + 0.59 * Math.sin(phase),
            );
        }
        for (const [x, y, z] of [
          [52, 8.21, 166.21],
          [51, 8.21, 166.21],
          [74, 10.09, 161.01],
          [72, 10.09, 161.01],
          [50.73, 9.05, 141],
          [50.73, 9.05, 142.31],
        ])
          draw(pigeons[0][0], squareX + x, y, squareZ + z, 1, x + 0.7 * Math.sin(time + y + x));
        pilgrims.forEach((part, i) => {
          const a = time * 0.227 + i * 0.14,
            x = 66.6 + 8.53 * Math.sin(a);
          draw(
            part,
            squareX + x,
            0.075,
            squareZ + 153.18 + i * 0.73,
            0.34,
            Math.cos(a) > 0 ? 1.57 : -1.57,
            Math.sin(time * 6.1 + i) * 0.58,
          );
        });
        gl.uniform4f(u.tablePose, 1, 1, 0.13 + 0.13 * Math.sin(time * 2), 0);
        shades.forEach(([x, z], i) =>
          draw(locals[i], squareX + x + 0.4, 0.024, squareZ + z + 0.28, 0.334, Math.PI),
        );
        draw(locals[1], squareX + 88.63, 0.04, squareZ + 172.51, 0.351, 0);
        draw(locals[0], squareX + 96.91, 0.04, squareZ + 172.51, 0.336, 0);
        draw(people[3], squareX + 88.6, 0.65, squareZ + 148.45, 0.342, 0);
        draw(locals[2], squareX + 50.09, 1.189, squareZ + 146, 0.34, 1.57);
        draw(people[2], squareX + 80, 0.132, squareZ + 159.26, 0.34, Math.PI);
        gl.uniform4f(u.tablePose, 0, 0, 0, 0);
        draw(people[3], squareX + awning[0] - 0.41, 0.075, squareZ + awning[1], 0.344, 1.57);
        draw(
          people[1],
          squareX + balloons[0] + 0.51,
          0.075,
          squareZ + balloons[1],
          0.337,
          0.2 * Math.sin(time),
        );
      }
      if (!p.race) people.forEach((part, i) => {
        if (p.x > squareX && p.z > squareZ + 115 && p.z < squareZ + 225) {
          promenade('market'+i,part,squareX+58.4+i*.85,squareZ+171,0,16,i*1.62,.214,.36);
          promenade('stalls'+i,part,squareX+48,squareZ+150.65+i*.98,6,0,i*1.62,.214,.346);
          promenade('laneWalk'+i,part,squareX+85.98+i*.29,squareZ+185,0,-3,i*1.62,.214,.34);
        }
        if (nearMarg) {
          const shopX = margX + (i % 2 ? 1 : -1) * (11.34 + i * 0.38);
          for (const [mid,radius,angle] of [[176,29,0],[239,31,2.8],[289,22,.81],[341,30,1.2]]) {
            if(Math.abs(mid-p.z)<65+radius)
              promenade('marg'+mid+'-'+i,part,shopX,mid,0,radius,i*2.1+angle,.083,.33);
          }
        }
        if (p.z < -run + 45){
          const q=contact.follow('ring'+i,t=>{
            const a=i*1.71-t*.129;
            return {x:14*Math.sin(a),z:center+14*Math.cos(a),yaw:a-Math.PI/2};
          });
          draw(part,q.x,top,q.z,.33,q.yaw,q.waiting?0:Math.sin(q.clock*7+i)*.69);
        }
      });
      const arm = p.x * Math.cos(p.yaw) - (p.z - center) * Math.sin(p.yaw);
      if (Math.hypot(p.x, p.z - center) < 12 && Math.abs(arm) > 6) gl.uniform1f(u.reach, -Math.sign(arm));
      const y = ground(p.z, p.x, p.deck);
      if (Math.hypot(cam.x - 38, cam.z + 6) < 94) {
        const locals = [
          [22, -22, 5.3, 5.1],
          [37, -21, 6.6, 3.4],
          [48, 16, 6.05, 8],
          [26, 18, 2.8, 6.45],
        ].map(([cx, cz, rx, rz], i) => {
          const a = time * (1.05 - i * 0.09) + i;
          const x = cx + rx * Math.sin(a),
            z = cz + rz * Math.cos(a);
          const hidden = Math.hypot(x - p.x, z - p.z) < 1.1 || inCameraPath(cam, p, x, z, 0.74);
          return { x: hidden ? -100 : x, z, rx, rz, a };
        });
        gl.uniform4f(u.bowlRiders, locals[0].x, locals[0].z, locals[1].x, locals[1].z);
        gl.uniform4f(u.streetRiders, locals[2].x, locals[2].z, locals[3].x, locals[3].z);
        gl.uniform1f(u.surface, 10);
        draw(slab, 0, 0, 0);
        gl.uniform1f(u.surface, 11);
        draw(skateProps, 0, 0, 0);
        gl.uniform1f(u.surface, 0);
        for (let i = 0; i < 28; i++) {
          const x = i < 13 ? 66 + (i % 2) * 2 : 16 + 6.4 * ((i-13)%8);
          const z = i < 13 ? 29 - 5.8 * i : i<21 ? -47 : 35+(i%2)*2;
          draw(woodland[i % 3].far, x, 0, z, 1.25 + 0.2 * (i % 3), i);
        }
        for (const [i, z] of [0, 6].entries()) {
          draw(monkey, 14, 5.64, z, 0.65, i ? -0.5 : 0.5);
        }
        for (const [i, { x, z, rx, rz, a }] of locals.entries()) {
          if (x < 0) continue;
          const yaw = Math.atan2(rx * Math.cos(a), -rz * Math.sin(a));
          const air = i === 3 ? Math.max(0, 1.5 - 15 * Math.sin(a) ** 2) : 0;
          drawSkater(
            residents[i],
            x,
            skateHeight(x, z) + air,
            z,
            yaw,
            skatePitch(x, z, yaw),
            0.25 + 0.18 * Math.sin(3 * a),
            air,
            0,
            0,
            0,
          );
        }
      }
      if (p.race) {
        const r = p.race;
        const prop = (kind: Runner['kind'] | 'stripe' | 'pole') => {
          if (!props.has(kind)) props.set(kind, upload(dashProp(kind)));
          return props.get(kind)!;
        };
        // Paint the dividers in road coordinates so they stay fixed while running.
        for (let k = -1; k < 12; k++) {
          const d = Math.floor(r.d / 2.6) * 2.6 + k * 2.6 * r.dir;
          if (d < 0 || d > dashLength) continue;
          for (const side of lanes(d).length === 2 ? [0] : [-.5, .5]) {
            const q = route(d, r.dir, side);
            draw(prop('stripe'), q.x, ground(q.z, q.x) + .055, q.z, 1, q.yaw);
          }
        }
        for (const obstacle of [r.passed, r]) {
          if (!obstacle) continue;
          const {at,blocked,kind} = obstacle;
          const ahead = (at - r.d) * r.dir;
          if (ahead < -3 || ahead > 45) continue;
          const q = route(at, r.dir, blocked);
          const h = ground(q.z, q.x) + .025;
          if (actions[kind] === 'Dodge') {
            draw(locals[1], q.x, h, q.z, .36, q.yaw + Math.PI);
            if (kind === 'Porter')
              draw(prop(kind), q.x, h + .68, q.z, .84, q.yaw);
          } else if (actions[kind] === 'Jump') {
            for (const lane of lanes(at)) {
              const spot = route(at, r.dir, lane);
              draw(prop(kind), spot.x, h, spot.z, 1, spot.yaw);
            }
          } else {
            const mid = route(at, r.dir);
            const edge = route(at, r.dir, lanes(at)[0]);
            const span = Math.hypot(mid.x-edge.x, mid.z-edge.z) + .43;
            draw(prop('pole'), mid.x, h + 1.05, mid.z, span, mid.yaw);
            draw(prop(kind), mid.x, h, mid.z, 1, mid.yaw);
            gl.uniform4f(u.motion, 1, 0, 0, 0);
            for (const sign of [-1,1]) {
              draw(locals[sign+1],mid.x + sign*span*Math.cos(mid.yaw),h,
                mid.z - sign*span*Math.sin(mid.yaw),.35,mid.yaw - sign*Math.PI/2);
            }
            gl.uniform4f(u.motion, 0, 0, 0, 0);
          }
        }
        const slide = Math.min(1, 9*r.slide, 9*(1-r.slide));
        const lift = 4*r.jump*(1-r.jump);
        gl.uniform2f(u.dashPose, slide, lift);
        draw(player,p.x,y+.02+lift*1.19,p.z,.36,p.yaw,p.stride*(1-slide)*(1-lift));
        gl.uniform2f(u.dashPose,0,0);
      } else if (p.skate) {
        const r = p.skate;
        const pose = skatePose(r, skatePitch(p.x, p.z, p.yaw));
        gl.uniform3f(u.skateStunt, pose.invert, pose.axisTilt, pose.stand);
        gl.uniform4f(u.skateGrab, pose.hand, pose.reach, pose.gripX, pose.gripZ);
        gl.uniform4f(u.skateFeet, pose.flick, pose.liftFeet, pose.bank, look.height / 170);
        drawSkater(
          player,
          pose.x,
          pose.y,
          p.z,
          pose.yaw,
          pose.pitch,
          r.mode === 'bail'
            ? 1.8
            : r.charge * 0.62 + 0.32 + Math.min(0.12, r.speed * 0.012) * Math.sin(time * 6),
          pose.air,
          pose.roll,
          pose.turn,
          pose.end,
          r.balance,
        );
        gl.uniform4f(u.skateGrab, 0, 0, 0, 0);
        gl.uniform4f(u.skateFeet, 0, 0, 0, 0);
        gl.uniform3f(u.skateStunt, 0, 0, 0);
      } else if (p.bike) {
        const model = bikeMesh(p.bike);
        gl.uniform3f(u.riding, 0, p.travel / 0.32, p.travel / 0.89);
        draw(model, p.x, y, p.z, 1, p.yaw);
        trim(vehicles[p.bike].motor,p.x,y,p.z,1,p.yaw);
        gl.uniform3f(u.riding, vehicles[p.bike].motor ? 2 : 1, 0, p.travel / 0.89);
        draw(player, p.x, y + 0.246, p.z, 0.36, p.yaw);
        gl.uniform3f(u.riding, 0, 0, 0);
      } else if (
        (p.z > -run && p.x < squareX && !inSquare(p) && !inMarg(p)) ||
        Math.hypot(cam.x - p.x, cam.z - p.z) > 1.05
      ) {
        const dance = p.emote === 'Dance';
        if (p.emote) {
          gl.uniform4f(u.motion, Number(p.emote === 'Namaste'), p.emote === 'Wave' ? 2.38 + .45*Math.sin(time*11) : 0,
            Number(p.emote === 'Salute'), dance ? .16*Math.sin(time*8) : 0);
          if (dance) gl.uniform4f(u.tablePose, 0, 0, 0, .6 + .36*Math.sin(time*8));
        }
        draw(player, p.x, y, p.z, 0.36, p.yaw, p.stride);
        if (p.emote) gl.uniform4f(u.motion, 0, 0, 0, 0);
        if (dance) gl.uniform4f(u.tablePose, 0, 0, 0, 0);
      }
      if (nearMarg) {
        gl.uniform1f(u.surface, 3);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.depthMask(false);
        for (const shop of boutiques) {
          if (
            !shop.mesh ||
            shop.sign === 'TRAFFIC POLICE' ||
            Math.abs(shop.z - cam.z) > 75 ||
            !facing(margX + 14 * shop.side, shop.z, shop.width / 2 + 4)
          )
            continue;
          const mall = shop.sign === 'DURBAR MALL';
          gl.uniform1f(u.frontage, mall ? 0 : shop.width / 20);
          draw(mall ? glassCorner : glass, margX + 14 * shop.side, 0, shop.z, 1, (-shop.side * Math.PI) / 2);
        }
        gl.uniform1f(u.frontage, 0);
        gl.depthMask(true);
        gl.disable(gl.BLEND);
      }
      // Face the viewer, retaining depth tests so buildings hide distant signs.
      gl.uniform1f(u.surface, 12);
      for (const sign of playSigns) {
        const distance = Math.hypot(cam.x - sign.x, cam.z - sign.z);
        if (
          (sign.z === skateStop.z && (p.skate || p.x > 14)) ||
          distance > sign.reach ||
          distance < 1 ||
          cam.y > 9
        )
          continue;
        const size = Math.min(2.1, Math.max(0.83, distance * 0.093));
        draw(sign.visit ? visitSign : playSign, sign.x, sign.y + 0.065 * Math.sin(time * 2), sign.z, size, cam.angle);
      }
      gl.uniform1f(u.surface, 0);
      gl.endFrameEXP?.();
    },
    dispose() {
      for (const part of parts) {
        gl.deleteBuffer(part.buffer);
        if (part.elements) gl.deleteBuffer(part.elements);
      }
      gl.deleteProgram(shader.pr);
    },
  };
}
