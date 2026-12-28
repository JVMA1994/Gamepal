import { villageMesh,type VillageMesh,type V } from './mesh';
import { places, stores } from './life';

const timber='#70412b', cream='#ffe4ae', brass='#efb444', dark='#302c33';
export function market(m:VillageMesh){

  const {box,branch,crown,tri}=m;
  for(const [i,name] of stores.entries()){
    const {x,z}=places[name],accent=['#b94736','#1d797a','#325fa4'][i];
    box(x,0,z,6,3.75,3.2,['#eab570','#f5dda8','#e49968'][i]);
    box(x,0,z,6.06,.5,3.24,accent);
    box(x,3.75,z,6.54,.22,3.87,timber);
    for(let j=0;j<9;j++)box(x,3.97+j*.092,z,6.58,.1,3.97-j*.43,j%2?'#aa4936':'#913f32');
    box(x,0,z+1.64,1.62,2.65,.12,dark);
    for(const s of [-1,1]){
      box(x+s*1.92,.74,z+1.64,1.72,1.64,.12,timber);
      box(x+s*1.92,.84,z+1.72,1.54,1.43,.07,'#243c42');
      for(const side of [-1,1]){
      const display:typeof m.box=(a,b,d,...rest)=>m.box(a,b,z+side*(d-z),...rest);
      if(i===0){
        display(x+s*1.92,1.08,z+1.8,.64,.93,.07,s>0?'#f64751':'#3296cc');
        display(x+s*1.92,1.66,z+1.8,1.02,.35,.09,s>0?'#f64751':'#3296cc');
      }else for (const row of [0,1]){
        const a=x+s*1.92,b=1+row*.63,c=row?'#f4513c':'#459bec';
        display(a,b,z+1.82,1.4,.05,.32,timber);
        display(a,b+.05,z+1.86,.95,.085,.25,cream);
        display(a,b+.13,z+1.86,.91,.14,.24,c);
        display(a-.22,b+.25,z+1.86,.46,.18,.24,c);
        for(let k=0;k<3;k++)display(a-.03+k*.09,b+.19,z+1.99,.036,.119,.02,cream);
      }
    }
    }
    for(let j=0;j<12;j++)box(x-2.75+j*.5,2.65,z+2,.5,.25,1.18,j%2?cream:accent);
    box(x,3.04,z+1.68,3.85,.77,.12,brass);
    box(x,3.09,z+1.76,3.74,.67,.1,'#312450');
    for(let j=0;j<12;j++){
      const bx=x-2.75+j*.5;
      box(bx,2.48,z+2.55,.5,.24,.055,j%2?cream:accent);
      tri([bx-.25,2.48,z+2.58],[bx+.25,2.48,z+2.58],[bx,2.32,z+2.58],j%2?cream:accent);
    }
    for(const side of [-1,1]){
      const lx=x+side*2.8;
      box(lx,2.02,z+2.34,.04,.68,.04,timber);
      crown(lx,2.08,z+2.34,.24,'#FFB33C');
      box(lx,1.73,z+2.34,.055,.21,.055,'#D33828');
      box(x+side*1.92,.37,z+1.86,1.88,.33,.52,timber,brass);
      for(let j=-3;j<=3;j++){
        const fx=x+side*1.92+j*.24;
        crown(fx,.72,z+1.9,.16,'#497C43');
        crown(fx,.85+.05*Math.sin(j*6.9),z+1.94,.13,j%2?'#FFB724':'#F95044');
      }
    }
  }
  // A second entrance serves the narrow path along the terrace.
  for(const [i,name] of stores.entries()){
    const {x,z}=places[name];
    box(x,0,z-1.64,1.54,2.69,.12,timber);
    for(const side of [-1,1]){
      box(x+side*1.89,.89,z-1.66,1.53,1.52,.12,timber);
      box(x+side*1.89,1,z-1.74,1.34,1.31,.05,'#373c40');
      box(x+side*1.89,1,z-1.78,.075,1.31,.04,timber);
    }
    for(let j=0;j<12;j++)box(x-2.75+j*.5,2.65,z-2,.5,.25,1.18,j%2?cream:['#b94736','#1d797a','#325fa4'][i]);
  }
  teaCounter(m);
  for(const [z,posts] of lanternRows){
    for(const x of posts){
      box(x,0,z,.35,.18,.35,dark);
      box(x,.18,z,.19,.53,.19,dark);
      box(x,.71,z,.11,2.64,.11,dark);
      for(const y of [.18,.71,2.74,3.25])box(x,y,z,.21,.065,.21,brass);
      for(const side of [-1,0,1]){
        const lx=x+side*.48,base=side?3.02:3.36;
        if(side){
          const a:V=[x,2.8,z],b:V=[lx,3.04,z];
          branch(a,[x+.33*side,2.75,z],.034,.035,dark);
          branch([x+.33*side,2.75,z],b,.035,.03,dark);
        }
        box(lx,base,z,.29,.065,.29,dark);
        box(lx,base+.06,z,.25,.39,.25,'#FFF399');
        for(const i of [-1,1])for(const j of [-1,1])
          box(lx+i*.128,base+.05,z+j*.128,.03,.41,.03,dark);
        box(lx,base+.45,z,.39,.055,.39,dark);
        for(const i of [-1,1]){
          const tip:V=[lx,base+.72,z];
          tri([lx-.195,base+.5,z+i*.195],[lx+.195,base+.5,z+i*.195],tip,dark);
          tri([lx+i*.195,base+.5,z-.195],[lx+i*.195,base+.5,z+.195],tip,dark);
        }
        box(lx,base+.7,z,.05,.09,.05,brass);
      }
    }
  }
}

export function busMesh(){
  const m=villageMesh();
  m.box(0,.55,0,6.9,2.61,2.28,'#2d8995');
  m.box(0,1.21,0,6.94,.48,2.32,cream);
  m.box(0,.81,0,6.95,.21,2.34,'#d84733');
  m.box(0,3.15,0,7.09,.18,2.45,'#f9b337');
  for(const s of [-1,1]){
    for(let i=-3;i<=3;i++)m.box(i*.91,1.86,s*1.15,.8,1.05,.05,'#20354b');
    m.box(3.46,1.81,s*.54,.04,1.18,1,'#233b49');
    m.box(3.47,.95,s*.77,.06,.27,.41,'#fff7bd');
    for(const x of [-2.24,2.24]){
      const wheel=(i:number,r:number,d:number):V=>[x+Math.cos(i*Math.PI/10)*r,.57+Math.sin(i*Math.PI/10)*r,s*d];
      for(let i=0;i<20;i++){
        m.quad(wheel(i,.57,1),wheel(i+1,.57,1),wheel(i+1,.57,1.27),wheel(i,.57,1.27),'#24242b');
        for(const [r,d,color] of [[.57,1.27,'#24242b'],[.32,1.28,'#c4c2b6'],[.16,1.29,'#a73929']] as const)
          m.tri(wheel(i,r,d),wheel(i+1,r,d),wheel(i,0,d),color);
      }
    }
  }
  for(let i=0;i<12;i++){
    const x=-3.15+i*.55;
    m.tri([x,1.67,1.17],[x+.52,1.67,1.17],[x+.26,1.25,1.17],i%2?'#d33d33':'#168785');
  }
  for(const s of [-1,1]){
    m.box(0,3.37,s*.96,6.94,.08,.075,dark);
    for(let i=-3;i<=3;i++)m.box(i,3.29,s*.96,.07,.32,.07,dark);
  }
  m.box(1.3,.56,-1.19,1.03,2.48,.06,dark);
  return m.vertices();
}


const lanternRows=[
 [6.4,[19,28,46,62]],[16.2,[27,45,53,71,83]],[32,[32,46,61]], [23,[-53,-40,-29,-17]],
] as const;

// Pigment stores the radial coordinates for a single additive ground-light pass.
export function lampPools(){
  const data:number[]=[];
  for(const [z,posts] of lanternRows)for(const x of posts){
    for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])
      data.push(x+u*2.9,.025,z+v*2.9,0,1,0,u,v,0,0,0);
  }
  return new Float32Array(data);
}

function teaCounter(m:VillageMesh){
  const p=places['Chiya Pasal'];
  const box:VillageMesh['box']=(x,y,z,...r)=>m.box(p.x+x+12,y,p.z+z-14,...r);
  const crown:VillageMesh['crown']=(x,y,z,...r)=>m.crown(p.x+x+12,y,p.z+z-14,...r);
  const at=([x,y,z]:V):V=>[p.x+x+12,y,p.z+z-14];
  const branch:VillageMesh['branch']=(a,b,...r)=>m.branch(at(a),at(b),...r);
  // Tea counter, biscuit jars, stove, kettle and two benches.
  box(-12,0,13.1,5.9,2.86,.2,timber);
  for(const s of [-1,1])box(-12+s*2.85,0,15,.18,3,.18,timber);
  for(let i=0;i<8;i++)box(-12,2.86+i*.105,14,6.55,.13,3.96-i*.46,'#984731');
  box(-12,0,14.8,5.72,.9,.69,'#a95a32');
  box(-12,.9,14.8,5.95,.11,.84,'#583226');
  for(let i=0;i<4;i++){
    box(-14.12+i*.4,1.01,14.91,.29,.39,.3,i%2?'#e6ad62':'#d38351');
    box(-14.12+i*.4,1.40,14.91,.31,.06,.32,'#ae3430');
  }
  box(-11,1.01,14.84,.61,.14,.53,dark);
  crown(-11,1.37,14.84,.34,'#919799');
  branch([-11.2,1.33,14.84],[-11.53,1.57,14.84],.098,.052,'#b9bcbe');
  for(let i=0;i<8;i++){
    const handle=(a:number):V=>[-11+.28*Math.cos(a),1.49+.37*Math.sin(a),14.84];
    branch(handle(i*Math.PI/8),handle((i+1)*Math.PI/8),.036,.036,dark);
  }
  for(const x of [-13.72,-10.28]){
    box(x,.43,16.32,2.04,.12,.5,'#86492a');
    for(const s of [-1,1])box(x+s*.8,0,16.32,.13,.43,.43,timber);
  }
}
