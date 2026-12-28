import { villageMesh, type VillageMesh, type V } from './mesh';
import { circles, tennis, type Sport } from './sportsCircles';

export function dressSports(m:VillageMesh) {
  for(const c of circles){
    if(c.sport==='table-tennis')continue;
    const football=c.sport==='football', half=football?4.9:4.15;
    m.box(c.x,-.035,c.z,2*half+.85,.04,7.55,'#be874e','#d6ac75');
    for(const s of [-1,1]){
      m.box(c.x,.006,c.z+3.2*s,half*2,.009,.046,'#f5dfbb');
      m.box(c.x+half*s,.006,c.z,.05,.009,6.4,'#f5dfbb');
      if(football){
        for(const d of [-1,1])m.box(c.x+half*s,0,c.z+d*1.18,.104,1.74,.106,'#805134');
        m.box(c.x+half*s,1.7,c.z,.12,.1,2.55,'#e5c690');
      }else{
        m.box(c.x,0,c.z+s*3.18,.094,2.28,.1,'#8e5f31');
        m.box(c.x,2.22,c.z+s*3.18,.12,.12,.13,'#bd3423');
      }
    }
    if(!football){
      for(let i=-20;i<=20;i++)m.box(c.x,1.4,c.z+i*.15,.016,.59,.014,'#443934');
      for(let i=0;i<=4;i++)m.box(c.x,1.4+i*.145,c.z,.02,.017,6.24,'#443934');
      m.box(c.x,1.98,c.z,.04,.064,6.34,'#fff1dc');
    }
  }
  const {x,z}=tennis;
  for(const dx of [-1.03,1.03])for(const dz of [-.57,.57])
    m.box(x+dx,0,z+dz,.09,.73,.09,'#444b48');
  m.box(x,.73,z,2.70,.075,1.52,'#143f46','#257069');
  for(const dz of [-.74,0,.74])m.box(x,.805,z+dz,2.66,.009,.022,'#f6ead4');
  for(const dx of [-1.32,1.32])m.box(x+dx,.805,z,.022,.009,1.48,'#f6ead4');
  for(const dz of [-.84,.84])m.box(x,.78,z+dz,.042,.23,.042,'#34423d');
  for(let i=-10;i<=10;i++)m.box(x,.815,z+i*.08,.012,.17,.015,'#434952');
  for(let i=0;i<4;i++)m.box(x,.84+i*.042,z,.013,.012,1.67,'#485565');
  m.box(x,.991,z,.03,.023,1.72,'#f5f0de');

  const football=circles.find(c=>c.sport==='football')!;
  for(const side of [-1,1]){
    const sx=football.x+side*.79, sz=football.z+2.50;
    m.box(sx,0,sz,.23,.045,.47,'#efe5c8');
    m.box(sx,.044,sz-.025,.22,.092,.41,'#91442a');
    m.box(sx,.13,sz-.12,.21,.09,.18,'#a65132');
    m.box(sx,.218,sz-.12,.14,.012,.12,'#452c2a');
    for(let i=0;i<3;i++)m.box(sx,.137,sz+.03+i*.042,.14,.012,.014,'#f4eccc');
  }
}

export function rallyBall(sport:Sport) {
  const m=villageMesh(), n=16, rows=10;
  const point=(i:number,j:number):V=>{
    const a=i*2*Math.PI/n,b=(j/rows-.5)*Math.PI;
    return [Math.cos(b)*Math.cos(a),Math.sin(b),Math.cos(b)*Math.sin(a)];
  };
  for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
    const patch=(i+(Math.floor(j/3)%2)*2)%5;
    let color='#ff9334';
    if(sport==='volleyball')color=['#f9d847','#28569c','#fff3c6'][Math.floor((i+j*.8)/2)%3];
    if(sport==='football')color=(j===0||j===rows-1||(j%4===1&&patch<2)||(j%4===2&&patch===0))?'#303743':'#fff6df';
    m.quad(point(i,j),point(i,j+1),point(i+1,j+1),point(i+1,j),color);
  }
  return m.vertices();
}

export function rallyPaddle() {
  const m=villageMesh();
  m.box(0,-.13,0,.065,.17,.054,'#c19569');
  for(let i=0;i<16;i++){
    const edge=(n:number,z:number):V=>[.116*Math.cos(n*Math.PI/8),.045+.134*Math.sin(n*Math.PI/8),z];
    m.tri([0,.045,.014],edge(i,.014),edge(i+1,.014),'#c43e38');
    m.tri([0,.045,-.014],edge(i+1,-.014),edge(i,-.014),'#323541');
    m.quad(edge(i,.014),edge(i,-.014),edge(i+1,-.014),edge(i+1,.014),'#c8a273');
  }
  return m.vertices();
}
