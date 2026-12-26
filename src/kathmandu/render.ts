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
import { houses as newarRow, laneMesh, squareMesh, newarHouse } from './basantapur';
import { cycleMesh } from '../lounge/cycles';
import { vehicles, type Vehicle } from '../lounge/rentals';
import { weather } from '../lounge/life';
import { beds, circleZ, gateZ, palaceZ, parking, shops, trees, treeX } from './avenue';
import { homes, monument, street, saloon } from './boulevard';
import { garden, palace, parterre } from './palace';
import { hotel, waterShow } from './soltini';
import { retailFront } from './retail';
import { arcade, glazing, storefront } from './shops';
import type { ExpoWebGLRenderingContext as GL } from 'expo-gl';
import type { CastLook } from '../character/model';
import type { Look } from '../character/catalog';
import { tableCast } from '../character/tableCast';
import { athlete, program } from '../components/sports/athletes';
import { busMesh } from '../lounge/riverside';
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
varying float luminous, verticalFace;
uniform vec3 camera, origin, walker;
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
  const float gate=${gateZ.toFixed(1)};
  float dist=length(world-camera);
  vec3 eye=normalize(camera-world);
  if(surface>3.5){
    float wave=.5+.5*sin(10.*world.y-12.*showTime+world.z*21.);
    vec3 water=mix(vec3(.32,.82,1.),vec3(1.,.69,.24),night);
    gl_FragColor=vec4(mix(water,vec3(1.,.98,.88),.33*wave+.36*luminous),1.);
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
      if(world.z>=254. && world.z<gate && abs(world.x)>9.08 && abs(world.x)<14.01 && world.y>.06 && world.y<.77 && col.b>col.r*1.46){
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
      }else if(abs(p.y)<.001 && world.z<14.){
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
  if(world.x>13.35&&world.z>80.&&world.z<230.&&surface>1.5){
    if(abs(world.y-.075)<.001){
      vec2 t=world.xz*vec2(2.,3.65);
      t.x+=.5*mod(floor(t.y),2.);
      c*=.85+.17*noise(floor(t));
      if(fract(t.y)<.067||fract(t.x)<.05)c*=.72;
      if(dist<25.)c+=.05*noise(floor(world.xz*62.));
      c*=.59+.41*smoothstep(.13,.53,distance(world.xz,walker.xz));
    }else if(col.r>col.g*1.78&&col.g>col.b*1.22){
      vec2 t=vec2((world.z+world.x)*3.4,world.y*7.3);
      t.x+=.5*mod(floor(t.y),2.);
      c*=.91+.18*noise(floor(t));
      if(fract(t.y)<.072||fract(t.x)<.04)c*=.8;
    }
  }
  float fog=min(.93,distanceFog*.59+.24*smoothstep(100.,260.,dist));
  if(world.z>14.) {
    fog*=.65;
    if(world.y<.09 && world.z<gate){
      float edge=abs(world.x);
      if(edge>9.&&world.z<246.){
        vec2 joint=abs(fract(world.xz*vec2(1.,1.4))-.5);
        c*=1.-.13*step(.478,max(joint.x,joint.y));
        c*=.67+.33*smoothstep(1.,4.,length(vec2(edge-9.4,mod(world.z+5.,10.)-5.)));
      }
    }
  }
  if(world.z>239.&&world.z<gate&&abs(world.x)>13.2){
    if(abs(col.b-2.449*col.r)<.002&&abs(col.g-1.796*col.r)<.002){
      float streak=.5+.5*sin(eye.z*8.+world.z*.42-world.y*.22);
      c=mix(c,vec3(.57,.78,.89),(.2+streak*.13)*smoothstep(-.3,.6,-eye.y));
      c+=vec3(.074,.084,.088)*smoothstep(.92,.97,streak);
    }
    if(world.x< -14.&&world.z>280.&&world.z<320.){
      if(col.r>col.g*1.95&&col.g>col.b*1.4){
        vec2 t=vec2((world.x+world.z)*2.4,world.y*5.1);
        t.x+=.5*mod(floor(t.y),2.);
        if(fract(t.y)<.07||fract(t.x)<.05)c=mix(c,vec3(.89,.72,.56),.32);
      }
      if(col.b>col.r*5.&&world.y<.27)c+=.048*sin(world.z*6.+sin(world.x*4.))*sin(world.x*6.+cos(world.z*9.));
    }
  }
  if(night>0.){
    vec3 light=surface<.5?vec3(.66,.69,.84):vec3(.24,.32,.52);
    if(world.z<0. && surface<0.)light=vec3(.49,.54,.71);
    if(world.z>16. && world.z<gate){
      float dz=world.z>258.?mod(world.z,20.)-10.:mod(world.z,16.)-8.;
      float lamp=length(vec2(abs(world.x)-3.46,dz*.84));
      if(abs(world.z-248.)>8.)light+=vec3(.72,.67,.53)*(1.-smoothstep(0.,6.8,lamp));
      float island=length(world.xz-vec2(0.,250.));
      light+=vec3(1.13,.83,.47)*(1.-smoothstep(3.,9.,island));
      if(world.z>260.)light+=vec3(.76,.57,.42)*smoothstep(8.,14.,abs(world.x))*(1.-smoothstep(3.,9.,world.y));
    }
    if(world.x>14.&&world.z>80.&&world.z<230.)light+=vec3(.63,.48,.32);
    if(world.z>=gate)light+=vec3(.71,.48,.26)*smoothstep(gate+31.,gate+52.,world.z);
    if(world.z>239.&&world.z<gate&&abs(world.x)>13.){
      if(world.x< -14.&&world.z>280.&&world.z<320.)light+=vec3(.44,.36,.26);
      else if(world.y<3.58)light+=vec3(.42,.39,.32);
    }
    if(world.z>gate&&world.z<gate+43.){
      float path=length(vec2(abs(world.x)-3.64,mod(world.z+2.5,5.)-2.5));
      light+=vec3(.81,.61,.23)*(1.-smoothstep(.2,3.7,path));
    }
    c=mix(c,c*light,night);
    if(world.z>14.&&world.z<240.&&abs(world.x)>13.6&&world.y>.7&&col.r<.15&&col.b>.14){
      float window=step(.52,noise(vec2(floor(world.z*.3),floor(world.y*.38))));
      c=mix(c,vec3(1.,.74,.39),night*window*.92);
    }
    c=mix(c,col*1.48,night*luminous);
  }
  gl_FragColor=vec4(mix(c,mix(vec3(.79,.88,.96),vec3(.052,.079,.165),night),fog),1.);
}`;

type Player = Point & { yaw: number; stride: number; travel: number; bike?: Vehicle };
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
      'sizing',
      'yaw',
      'stride',
      'orbit',
      'tilt',
      'camera',
      'aspect',
      'surface',
      'walker',
      'reach',
      'riding',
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
  const maru = upload(laneMesh()),
    durbar = upload(squareMesh());
  const townhouses = Array.from({ length: 6 }, (_, i) => upload(newarHouse(i)));
  const city = upload(landscape()),
    plaza = upload(approach()),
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
  const cars = ['#f7eee0', '#3a7184', '#c74434', '#4a515b'].map((c) => upload(saloon(c)));
  const houses = Array.from({ length: 6 }, (_, i) => upload(homes(i)));
  const boutiques = shops
    .filter((s) => !s.name.startsWith('Soltini'))
    .map((shop) => ({
      ...shop,
      mesh: upload(shop.name.startsWith('Gamepal') ? storefront(shop) : retailFront(shop)),
    }));
  const hotelMesh = upload(hotel()),
    jets = upload(waterShow()),
    arcades = ['DURBAR MARG', 'KINGS WAY'].map((name) => upload(arcade(name))),
    glass = upload(glazing());
  const bikes = new Map<Vehicle, Part>();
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
  parts.push(player, ...people, ...pilgrims);
  function draw(part: Part, x: number, y: number, z: number, size = 1, yaw = 0, stride = 0) {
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
  return {
    draw(cam: Camera, p: Player, angles: number[], time: number, lighting?: number) {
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
      gl.uniform3f(u.walker, p.x, ground(p.z, p.x), p.z);
      gl.uniform1f(u.reach, 0);
      gl.uniform1f(u.surface, 1);
      gl.uniform1f(u.showTime, time);
      if (p.z > -run - 62) draw(road, 0, 0, 0);
      if (p.z < 160) {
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
          const d = Math.hypot(q.x - cam.x, q.z - cam.z);
          if (d > 110 || (d < 2.3 && cam.y > q.y + 3)) continue;
          if ((cam.x - q.x) * Math.sin(cam.angle) + (cam.z - q.z) * Math.cos(cam.angle) < -10) continue;
          const mesh = woodland[q.type];
          draw(d < 33 ? mesh.near : mesh.far, q.x, q.y, q.z, q.size, q.angle);
        }
      }
      gl.uniform1f(u.surface, 2);
      draw(city, 0, 0, 0);
      if (p.z > 0) draw(king, 0, 0, circleZ);
      const facing = (x: number, z: number, pad: number) =>
        (cam.x - x) * Math.sin(cam.angle) + (cam.z - z) * Math.cos(cam.angle) > -pad || cam.y > 10;
      if (p.z > 55) {
        draw(palaceMesh, 0, 0, 0);
        for (const shop of boutiques)
          if (Math.abs(cam.z - shop.z) < 150 && facing(20 * shop.side, shop.z, 16))
            draw(shop.mesh, 14 * shop.side, 0, shop.z, 1, (-shop.side * Math.PI) / 2);
        for (const side of [-1, 1]) {
          draw(arcades[side > 0 ? 0 : 1], 24.3 * side, 0, 254.16, 1, Math.PI);
          for (let j = 0; j < 2; j++) draw(houses[j + (side > 0 ? 0 : 3)], side * (19.2 + 10 * j), 0, 245.36);
        }
        if (facing(-31, 300, 31)) {
          draw(hotelMesh, -14, 0, 300, 1, Math.PI / 2);
          if (Math.abs(cam.z - 300) < 90) {
            gl.uniform1f(u.surface, 4);
            gl.uniform1f(u.showTime, time);
            draw(jets, -14, 0, 300, 1, Math.PI / 2);
            gl.uniform1f(u.surface, 2);
          }
        }
      }
      if (p.z > 185 && facing(0, gateZ + 31, 55)) {
        gl.uniform1f(u.surface, 1);
        draw(park, 0, 0, 0);
        gl.uniform1f(u.surface, 2);
        beds.forEach((b) => draw(flowers, b.x, 0, b.z));
        for (const s of [-1, 1]) {
          for (let i = 0; i < 11; i++)
            draw(pine, s * (38 + (i % 2) * 2), 0, gateZ - 4 + i * 6, 1.32 + (i % 3) * 0.22, i);
          for (let i = 4; i < 7; i++) draw(pine, s * (7 + i * 5.3), 0, palaceZ - 5, 1 + (i % 3) * 0.21, i);
        }
      }
      if (p.z > -60 && p.z < 345) {
        if (facing(59, 151, 103)) {
          draw(maru, 0, 0, 0);
          if (facing(70, 183, 56)) draw(durbar, 0, 0, 0);
        }
        for (const { x, z, angle, style } of newarRow)
          if (
            facing(x, z, 9) &&
            Math.hypot(x - cam.x, z - cam.z) < 119 &&
            (cam.y > 10 || Math.abs(x - cam.x) > 4.86 || Math.abs(z - cam.z) > 4.86)
          )
            draw(townhouses[style], x, 0, z, 1, angle);
      }
      for (const car of parking) {
        const d = Math.hypot(cam.x - car.x, cam.z - car.z);
        if (d > 2.4 && d < 95) draw(cars[car.paint], car.x, 0, car.z, 1, car.x > 0 ? 0 : Math.PI);
      }
      for (const s of [-1, 1]) {
        for (let i = 0; i < 23; i++) {
          const z = 20 + i * 10;
          if (s > 0 && (z === 90 || z === 170)) continue;
          if (cam.y < 9 && s * cam.x > 13.22 && s * cam.x < 22.56 && Math.abs(cam.z - z) < 5.4) continue;
          if (cam.z >= -112 && Math.abs(cam.z - z) < 205 && facing(18 * s, z, 10))
            draw(houses[(i * 5 + 3 + s * 2) % 6], 14 * s, 0, z, 1, (-s * Math.PI) / 2);
        }
        for (const z of trees)
          if (
            !(cam.y >= 12 && cam.z > 280 && cam.z < 320 && s < 0 && (z === 304 || z === 284)) &&
            facing(treeX(z) * s, z, 9) &&
            Math.abs(cam.z - z) < 117 &&
            Math.hypot(cam.x - treeX(z) * s, cam.z - z) > 2.1
          )
            draw(pine, s * treeX(z), z > circleZ ? 0.54 : 0, z, 0.72 + (z % 3) * 0.04, z * s);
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
      draw(bus, -6, 0.02, 10.42, 0.87);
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
          const q = stroller(i, time);
          const dist = Math.hypot(p.x - q.x, p.z - center - q.z);
          if (dist > 26 || dist < 0.72) continue;
          draw(people[i % people.length], q.x, top, q.z + center, 0.32 + (i % 3) * 0.014, q.yaw, q.stride);
        }
      }
      if (p.z < -run + 45)
        pilgrims.forEach((part, i) => {
          const a = 0.82 - time * 0.129 + i * 0.062;
          const x = 14 * Math.sin(a),
            z = center + 14 * Math.cos(a);
          if (Math.hypot(p.x - x, p.z - z) > 0.65)
            draw(part, x, top, z, 0.334 - i * 0.014, a - Math.PI / 2, Math.sin(time * 7 + i) * 0.47);
        });
      people.forEach((part, i) => {
        if (p.x > 24 && p.z > 115 && p.z < 225) {
          const a = time * 0.214 + i * 1.62,
            z = 175 + 20 * Math.sin(a);
          draw(part, 57 + i * 0.85, 0.075, z, 0.36, Math.cos(a) > 0 ? 0 : Math.PI, Math.sin(z * 3) * 0.72);
          draw(part, 46 + i * 3, 0.075, 152.4, 0.36, Math.PI + 0.37 * Math.sin(a));
          draw(
            part,
            83.99 + i * 0.57,
            0.075,
            178 + 10 * Math.sin(-a),
            0.34,
            Math.cos(a) < 0 ? 0 : Math.PI,
            Math.sin(time * 6) * 0.59,
          );
        }
        if (p.z > 175) {
          const phase = time * 0.083 + i * 2.1;
          for (const [mid, radius, angle] of [
            [289, 29, phase],
            [360, 38, phase + 1.2],
          ]) {
            const shopZ = mid + radius * Math.sin(angle);
            if (Math.abs(shopZ - p.z) > 65) continue;
            draw(
              part,
              (i % 2 ? 1 : -1) * (11.34 + i * 0.38),
              0.075,
              shopZ,
              0.33,
              Math.cos(angle) > 0 ? 0 : Math.PI,
              Math.sin(shopZ * 3.35) * 0.64,
            );
          }
        }
        const a = i * 1.71 - time * 0.129;
        if (p.z < -run + 45)
          draw(
            part,
            14 * Math.sin(a),
            top,
            center + 14 * Math.cos(a),
            0.33,
            a - Math.PI / 2,
            Math.sin(time * 7 + i) * 0.69,
          );
      });
      const arm = p.x * Math.cos(p.yaw) - (p.z - center) * Math.sin(p.yaw);
      if (Math.hypot(p.x, p.z - center) < 12 && Math.abs(arm) > 6) gl.uniform1f(u.reach, -Math.sign(arm));
      const y = ground(p.z, p.x);
      if (p.bike) {
        let model = bikes.get(p.bike);
        if (!model) {
          model = upload(cycleMesh(p.bike));
          bikes.set(p.bike, model);
        }
        gl.uniform3f(u.riding, 0, p.travel / 0.32, p.travel / 0.89);
        draw(model, p.x, y, p.z, 1, p.yaw);
        gl.uniform3f(u.riding, vehicles[p.bike].motor ? 2 : 1, 0, p.travel / 0.89);
        draw(player, p.x, y + 0.246, p.z, 0.36, p.yaw);
        gl.uniform3f(u.riding, 0, 0, 0);
      } else if (p.z > -run || Math.hypot(cam.x - p.x, cam.z - p.z) > 1.05)
        draw(player, p.x, y, p.z, 0.36, p.yaw, p.stride);
      if (p.z > 180) {
        gl.uniform1f(u.surface, 3);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.depthMask(false);
        for (const shop of boutiques)
          if (
            shop.sign !== 'SHERPA MALL' &&
            Math.abs(cam.z - shop.z) < 75 &&
            facing(20 * shop.side, shop.z, 16)
          ) {
            draw(glass, 14 * shop.side, 0, shop.z, 1, (-shop.side * Math.PI) / 2);
            if (shop.sign === 'PETER ENGLAND')
              draw(glass, 14 * shop.side, 4.94, shop.z, 1, (-shop.side * Math.PI) / 2);
          }
        gl.depthMask(true);
        gl.disable(gl.BLEND);
      }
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
