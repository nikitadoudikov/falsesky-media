// «10 000 одеял»
export default async function(F,cue,l){
const {T,M,sph,box,cyl,cap,tube,grp,mesh,stage,rim,toy,label,pic,ss,ln,cl,back,sin,cos,PI,min,max,abs,pow}=F;
const W=1080,H=1920,St=stage(W,H,{fov:34,env:.5,key:2.4,kp:[4,8,6],bloom:.25,exp:1.08,sh:9,aor:.35}),S=St.S,C=St.C;
const Q=cue[l],B=Q.b,cc=(s,i)=>B[s][0]+(B[s][1][i]??B[s][2]),vend=s=>B[s][0]+B[s][2],send=s=>B[s][0]+B[s][3];
const rnd=s=>{let r=s;return()=>(r=(r*16807)%2147483647)/2147483647};
// ткань
const cols=[0xff5a5a,0xffb02e,0x3fb8ff,0x7ed957,0xb06cff,0xff7ac0,0xffe14a,0x2ec4b6,0xf4f1e8,0xff8a4a,0x5a7dff,0xe84a7a];
const pats=[(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h)},(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,1)';for(let i=0;i<8;i++){g.fillStyle=i%2?'#fff':'#d9d9e6';g.fillRect(i*w/8,0,w/8,h)}},(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='rgba(70,70,120,.22)';for(let i=0;i<4;i++){g.fillRect(i*w/4,0,w/9,h);g.fillRect(0,i*h/4,w,h/9)}},(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,1)';g.fillStyle='#e6def5';for(let i=0;i<6;i++)for(let j=0;j<6;j++){g.beginPath();g.arc((i+.5+(j%2)*.5)*w/6,(j+.5)*h/6,w/22,0,7);g.fill()}}];
const mats=pats.map(f=>{const t=pic(256,256,f);t.wrapS=t.wrapT=T.RepeatWrapping;return new T.MeshPhysicalMaterial({map:t,roughness:.85,sheen:.6,sheenRoughness:.5,sheenColor:new T.Color(0xffffff)})});
const mats2=cols.map((c,i)=>{const m=mats[i%4].clone();m.color=new T.Color(c);m.sheenColor=new T.Color(c);return m});
// одеяло w×h×d, мягкие края; drape — свисание
const bg=(w,h,d,dr=.0,sd=1)=>{const g=new F.RoundedBoxGeometry(w,h,d,6,h*.48);const G2=new T.BoxGeometry(w,h,d,34,4,44),a=G2.attributes.position,r=rnd(sd*977+3),p=[r()*6,r()*6,r()*6];for(let i=0;i<a.count;i++){let x=a.getX(i),y=a.getY(i),z=a.getZ(i);const ex=abs(x)/(w/2),ez=abs(z)/(d/2),e=max(ex,ez),k=1-pow(max(0,(e-.86)/.14),2)*.55;y*=k;const wv=.010*sin(x*7+p[0])*sin(z*6+p[1])+.006*sin(z*15+x*9+p[2]);y+=wv*(h/.06);x+=.014*sin(z*9+p[1]);z+=.014*sin(x*9+p[2]);if(dr){const ox=max(0,abs(x)-.50),oz=max(0,z-1.02);const q=ss(0,.12,ox);y-=ox*dr*1.6*q;x-=Math.sign(x)*ox*.55*q*dr;y-=oz*dr*1.6*ss(0,.12,oz);z-=oz*.55*dr}a.setXYZ(i,x,y,z)}G2.computeVertexNormals();return G2};
const GB=[0,1,2,3,4].map(i=>bg(1.24,.075,2.02,0,i+1));const G1=bg(1.55,.05,1.75,1,9);
const blk=(i,y,o={})=>{const m=mesh(GB[i%5],mats2[(i*5+(i/12|0))%12]);const r=rnd(i*131+7);m.position.set((r()-.5)*.06,y,(r()-.5)*.05+(o.z??.40));m.rotation.y=(r()-.5)*.06;m.scale.z=.84;return m};
// персонаж
const skin=0xf6c4a0,HC=0x5a2f1e;const heads={};const mk=(n,o)=>{const t=toy({skin,hc:HC,hair:'tuft',top:0x3f8ae0,...o});const h=t.head;h.removeFromParent();h.position.set(0,0,0);h.rotation.set(0,0,0);h.visible=false;heads[n]=h;hd.add(h);return h};
const hd=new T.Group();mk('cold',{mood:'cry',look:[0,-.1],blush:0,skin:0xbfd0ea,tears:0,brow:-.5});mk('calm',{mood:'smile',look:[0,.1]});mk('happy',{mood:'happy'});mk('squish',{mood:'shock',look:[0,.5],skin:0xf08a7a,blush:.8});mk('hot',{mood:'cry',look:[0,.35],skin:0xff7a5a,blush:.9,tears:1});mk('smirk',{mood:'smirk',look:[0,0],lid:.42});mk('wide',{mood:'shock',look:[0,0],pup:.8});mk('sleep',{mood:'smile',closed:1});
const face=n=>{for(const k in heads)heads[k].visible=k==n};
// спальня
const room=new T.Group(),wood=M(0xb87a48,{roughness:.55}),wall=M(0x5f86c8,{roughness:.95,clearcoat:0});
const floorT=pic(1024,1024,(g,w,h)=>{for(let i=0;i<8;i++){const c=150+((i*37)%24);g.fillStyle=`rgb(${c+38},${c-22},${c-72})`;g.fillRect(i*w/8,0,w/8,h);g.fillStyle='rgba(60,30,10,.5)';g.fillRect(i*w/8,0,4,h);g.fillStyle='rgba(90,50,20,.16)';for(let j=0;j<9;j++)g.fillRect(i*w/8+8+j*13,0,2,h)}});floorT.wrapS=floorT.wrapT=T.RepeatWrapping;floorT.repeat.set(2,2);
const wl=mesh(new T.BoxGeometry(9,7,.2),wall,[0,3.4,-1.75]);const wl2=mesh(new T.BoxGeometry(.2,7,9),wall,[-3.2,3.4,2]);room.add(mesh(new T.BoxGeometry(9,.2,9),M(0xffffff,{map:floorT,roughness:.5}),[0,-.1,2.4]),wl,wl2);
room.add(box(9,.16,.08,M(0xf6efe2),[0,.08,-1.6],null,.02));
const wn=new T.Group();const sky=new T.Mesh(new T.PlaneGeometry(1.3,1.5),new T.MeshBasicMaterial({map:pic(256,300,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#0e1a4a');q.addColorStop(1,'#4a6ac8');g.fillStyle=q;g.fillRect(0,0,w,h);g.fillStyle='#fff8d0';g.beginPath();g.arc(180,70,26,0,7);g.fill();g.fillStyle='#fff';const r=rnd(5);for(let i=0;i<70;i++){g.beginPath();g.arc(r()*w,r()*h,1+r()*3,0,7);g.fill()}}),toneMapped:false}));wn.add(sky,box(1.5,.1,.12,M(0xffffff),[0,.8,.04]),box(1.5,.1,.16,M(0xffffff),[0,-.8,.06]),box(.1,1.6,.12,M(0xffffff),[-.7,0,.04]),box(.1,1.6,.12,M(0xffffff),[.7,0,.04]),box(.06,1.6,.08,M(0xffffff),[0,0,.03]),box(1.4,.06,.08,M(0xffffff),[0,.05,.03]));wn.position.set(1.55,2.05,-1.62);room.add(wn);
const lampG=grp(cyl(.12,.15,.05,M(0xffd23f)),cyl(.025,.025,.4,M(0xffd23f),[0,.2,0]),mesh(new T.CylinderGeometry(.13,.22,.26,40,1,true),new T.MeshPhysicalMaterial({color:0xfff0c8,emissive:0xffb050,emissiveIntensity:1.1,side:T.DoubleSide}),[0,.46,0]));lampG.position.set(-1.35,.62,-1.05);room.add(lampG,box(.62,.6,.5,wood,[-1.35,.30,-1.05]),box(.5,.04,.03,M(0x7a4a26),[-1.35,.42,-.79],null,.01),sph(.03,M(0xffd23f),[-1.35,.36,-.78]));
const lp=new T.PointLight(0xffb060,5,6,1.6);lp.position.set(-1.25,1.25,-.7);room.add(lp);
const rug=cyl(1.5,1.5,.03,M(0xff7a90,{roughness:1,clearcoat:0}),[.2,.02,1.9],null,64);room.add(rug,cyl(1.15,1.15,.034,M(0xffe2c8,{roughness:1,clearcoat:0}),[.2,.022,1.9],null,64));
// кровать
const bed=new T.Group();bed.add(box(1.30,.22,2.2,wood,[0,.34,0],null,.05),box(1.36,.95,.12,wood,[0,.72,-1.12],null,.07),box(1.36,.5,.1,wood,[0,.42,1.12],null,.06),box(1.18,.2,2.06,M(0xffffff,{roughness:.9}),[0,.50,0],null,.09),...[[-.6,-1.1],[.6,-1.1],[-.6,1.1],[.6,1.1]].map(([x,z])=>cyl(.05,.05,.3,wood,[x,.14,z])));const pil=mesh(bg(.86,.22,.50,0,3),M(0xffffff,{roughness:.9}),[0,.68,-.80],[-.18,0,0]);bed.add(pil);
hd.scale.setScalar(.265);bed.add(hd);
const bodyB=mesh(new T.CapsuleGeometry(.24,1.0,12,24),M(0x3f8ae0),[0,.66,.15],[PI/2,0,0],[1.15,1,.62]);bed.add(bodyB);const foot=grp(sph(.10,M(skin),[0,0,0],[.8,1.25,.62]),...[-2,-1,0,1,2].map(i=>sph(.03,M(skin),[i*.032,.12-abs(i)*.012,.02])));foot.position.set(.30,.70,1.20);foot.rotation.x=.25;bed.add(foot);
const first=mesh(G1,mats2[2],[0,.86,.32]);bed.add(first);
// стопка из 9, 100
const st9=[];for(let i=0;i<9;i++){const m=blk(i,0);bed.add(m);st9.push(m)}
const N1=100,inst=new T.Group();const st100=[];for(let i=0;i<N1;i++){const m=blk(i+9,0);m.visible=false;inst.add(m);st100.push(m)}bed.add(inst);
// рама
const steel=M(0xc4d0e0,{metalness:.55,roughness:.28}),fr=new T.Group();[[-.76,-1.0],[.76,-1.0],[-.76,1.15],[.76,1.15]].forEach(([x,z])=>fr.add(box(.10,1.75,.10,steel,[x,.875,z],null,.02)));[[0,1.75,-1.0,1.62,.10,.12],[0,1.75,1.15,1.62,.10,.12],[0,1.75,.08,1.62,.10,.12]].forEach(([x,y,z,w,h,d])=>fr.add(box(w,h,d,steel,[x,y,z],null,.02)));[-.76,.76].forEach(x=>fr.add(box(.10,.10,2.25,steel,[x,1.75,.08],null,.02)));bed.add(fr);
// кондиционер и труба
const ac=new T.Group();ac.add(box(.95,.42,.36,M(0xffffff,{roughness:.3}),[0,0,0],null,.08),box(.8,.05,.03,M(0x33405a),[0,-.12,.18],null,.01),sph(.02,new T.MeshBasicMaterial({color:0x4aff7a}),[.38,.10,.185]));const pipe=tube([[-1.9,1.3,.9],[-1.3,1.32,.9],[-.95,1.25,.55],[-.62,1.12,.15],[-.30,1.05,-.15]],.085,M(0xd8dee8,{metalness:.5,roughness:.3}),80);ac.position.set(-2.0,1.45,.9);bed.add(ac,pipe);const snowP=[];{const r=rnd(77),sm=new T.MeshBasicMaterial({color:0xcff2ff,transparent:true,opacity:.9});for(let i=0;i<40;i++){const o=new T.Mesh(new T.SphereGeometry(.012+.014*r(),8,6),sm);o.userData={a:r(),b:r(),c:r()};bed.add(o);snowP.push(o)}}
room.add(bed);S.add(room);
// градусник
const th=new T.Group();th.add(cyl(.10,.10,1.3,new T.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.45,roughness:.05,clearcoat:1}),[0,.65,0]),sph(.17,M(0xff2a2a,{roughness:.1}),[0,-.05,0]));const mer=cyl(.06,.06,1,M(0xff2a2a,{roughness:.1}),[0,.5,0]);th.add(mer);for(let i=0;i<9;i++)th.add(box(.07,.012,.02,M(0x22242c),[.12,.15+i*.13,.05],null,.004));th.position.set(.10,.92,-1.42);room.add(th);
// дом в разрезе
const house=new T.Group();{const wM=[M(0xffd9a0,{roughness:.9,clearcoat:0}),M(0x9fd8c8,{roughness:.9,clearcoat:0})],slab=M(0xe8ddd0,{roughness:.8}),brick=M(0xd86a4a,{roughness:.9,clearcoat:0});
 [0,1].forEach(f=>{const y=f*3.0;house.add(mesh(new T.BoxGeometry(6,2.8,.15),wM[f],[0,y+1.5,-1.9]),mesh(new T.BoxGeometry(.15,2.8,3.9),wM[f],[-3,y+1.5,0]),mesh(new T.BoxGeometry(.15,2.8,3.9),wM[f],[3,y+1.5,0]));});
 house.add(mesh(new T.BoxGeometry(6.3,.2,4.1),slab,[0,0,0]));[3.0,6.0].forEach(y=>{house.add(mesh(new T.BoxGeometry(2.35,.2,4.1),slab,[-1.98,y,0]),mesh(new T.BoxGeometry(2.35,.2,4.1),slab,[1.98,y,0]),mesh(new T.BoxGeometry(1.7,.2,.9),slab,[0,y,-1.6]),mesh(new T.BoxGeometry(1.7,.2,.75),slab,[0,y,1.68]))});
 [-3.12,3.12].forEach(x=>house.add(mesh(new T.BoxGeometry(.12,6.2,4.1),brick,[x,3,0])));
 const rf=new T.Shape();rf.moveTo(-3.5,0);rf.lineTo(-.95,1.7);rf.lineTo(-.95,0);const rf2=new T.Shape();rf2.moveTo(3.5,0);rf2.lineTo(.95,1.7);rf2.lineTo(.95,0);[rf,rf2].forEach(s=>{const e=mesh(new T.ExtrudeGeometry(s,{depth:4.3,bevelEnabled:false}),M(0xc8402e,{roughness:.8}),[0,6.1,-2.15]);house.add(e)});
 // мебель
 house.add(box(1.3,.3,2.1,wood,[0,.35,0],null,.05),box(1.36,.9,.1,wood,[0,.7,-1.08],null,.05),box(.7,1.7,.5,M(0x7ac0ff),[-2.4,.95,-1.5],null,.05),box(.7,.8,.5,wood,[2.2,.5,-1.4],null,.05),sph(.24,new T.MeshPhysicalMaterial({color:0xffe2a0,emissive:0xffb050,emissiveIntensity:.8}),[2.2,1.2,-1.4]));
 const b2=new T.Group();b2.add(box(1.15,.28,2.0,M(0x7a5a9a),[0,.35,0],null,.05),box(1.2,.85,.1,M(0x7a5a9a),[0,.65,-1.02],null,.05),box(1.05,.18,1.9,M(0xffffff),[0,.52,0],null,.08));const nb=mesh(GB[2],mats2[9],[0,.70,.25],null,[.95,1.6,.85]);b2.add(nb);b2.position.set(1.72,3.1,0);house.add(b2);house.userData={b2,nb};
 const pics=[[-1.9,4.9,0xffb02e],[2.1,5.1,0x3fb8ff]];pics.forEach(([x,y,c])=>house.add(box(.7,.55,.05,M(0xffffff),[x,y,-1.8],null,.02),box(.58,.43,.06,M(c),[x,y,-1.79],null,.02)))}
const nbr=toy({skin:0xe8b48c,hair:'bald',hc:0x6a5a50,must:1,top:0xf4f1e8,mood:'shock',look:[-.8,.1]});nbr.scale.setScalar(.40);nbr.position.set(1.72,3.72,-.45);const nbr2=toy({skin:0xe8b48c,hair:'bald',hc:0x6a5a50,must:1,top:0xf4f1e8,mood:'smirk',look:[-.6,.2]});nbr2.scale.setScalar(.40);nbr2.position.copy(nbr.position);house.add(nbr,nbr2);
const mini=toy({skin,hc:HC,hair:'tuft',top:0x3f8ae0,closed:1,mood:'smile'});mini.head.removeFromParent();mini.head.scale.setScalar(.25);mini.head.position.set(0,.80,-.72);mini.head.rotation.set(-.5,0,0);house.add(mini.head);
const colm=[];for(let i=0;i<150;i++){const m=blk(i,0,{z:.05});m.scale.set(1,1,.86);house.add(m);colm.push(m)}const stolen=mesh(GB[1],mats2[6],[0,0,0],null,[1,1,.86]);house.add(stolen);
[-.72,.72].forEach(x=>[-.85,.95].forEach(z=>house.add(box(.09,1.2,.09,steel,[x,.7,z],null,.02))));house.add(mesh(new T.BoxGeometry(1.55,.08,1.95),steel,[0,1.32,.05]));
const grass=mesh(new T.CylinderGeometry(30,30,.3,64),M(0x8fd05a,{roughness:1,clearcoat:0}),[0,-.25,0]);house.add(grass);S.add(house);
// город
const city=new T.Group();{const r=rnd(42);const winT=(c1,c2,seed)=>pic(256,512,(g,w,h)=>{g.fillStyle=c1;g.fillRect(0,0,w,h);const q=rnd(seed);for(let i=0;i<8;i++)for(let j=0;j<18;j++){g.fillStyle=q()<.35?'#ffe9a0':c2;g.fillRect(12+i*30,12+j*28,19,18)}});
 const ms=[['#8fb8e8','#5a86c0',3],['#f0d8b8','#b08a68',7],['#e8a090','#a85a50',11],['#b8d8d0','#6aa098',17],['#d8d0f0','#8a80b8',23]].map(a=>M(0xffffff,{map:winT(...a),roughness:.35,clearcoat:.5}));
 for(let i=-6;i<=6;i++)for(let j=-7;j<=4;j++){if(abs(i)<1&&abs(j)<1||i>=0&&i<=1&&j>0&&j<4)continue;const h=(3+r()*9)*(j>1?.40:1)*(j>0&&i>-2&&i<5?.16:1)*(j==0&&i==1?.5:1),x=i*3.3+(r()-.5)*.8,z=j*3.3+(r()-.5)*.8;const m=mesh(new T.BoxGeometry(2.1,h,2.1),ms[(r()*5)|0],[x,h/2,z]);const t=m.material.map;city.add(m,mesh(new T.BoxGeometry(2.2,.12,2.2),M(0xe8e4dc),[x,h+.05,z]));if(r()<.4)city.add(cyl(.25,.25,.5,M(0xb0b8c4),[x+.4,h+.3,z]))}
 city.add(mesh(new T.CylinderGeometry(90,90,.2,64),M(0x9ab87a,{roughness:1,clearcoat:0}),[0,-.1,0]));for(let i=-7;i<=7;i++){city.add(mesh(new T.BoxGeometry(.8,.04,60),M(0x5a6070,{roughness:.9}),[i*3.3+1.65,.02,0]),mesh(new T.BoxGeometry(60,.04,.8),M(0x5a6070,{roughness:.9}),[0,.021,i*3.3+1.65]))}}
const NT=230,tw=[];const tower=new T.Group();for(let i=0;i<NT;i++){const m=blk(i*3+1,0,{z:0});const k=1.15;m.scale.set(k,1.0+.25*(i%3),k*.62);tower.add(m);tw.push(m)}city.add(tower);
const cabM=M(0xd0d8e4,{metalness:.8,roughness:.3}),cabs=[[-7,0],[7,0],[-2,6],[3,-6]].map(([x,z])=>{const o=mesh(new T.CylinderGeometry(.05,.05,1,8),cabM);city.add(o);o.userData={x,z};return o});
const red=sph(.32,new T.MeshBasicMaterial({color:0xff2020}));const redL=new T.PointLight(0xff2020,0,14,1.4);city.add(red,redL);
const plane=new T.Group();{const w=M(0xffffff,{roughness:.2}),b=M(0x2f7fff);plane.add(mesh(new T.CapsuleGeometry(.32,2.6,16,32),w,[0,0,0],[0,0,PI/2]),mesh(new T.BoxGeometry(.75,.05,4.2),w,[0,-.05,0],[0,0,0]),mesh(new T.BoxGeometry(.45,.04,1.5),w,[-1.35,.12,0]),mesh(new T.BoxGeometry(.5,.8,.06),b,[-1.4,.5,0],[0,0,.35]),...[-1.1,1.1].map(z=>mesh(new T.CylinderGeometry(.16,.13,.5,24),b,[.15,-.22,z],[0,0,PI/2])),...[...Array(9)].map((_,i)=>sph(.045,M(0x22344a),[-.9+i*.22,.08,.31])));}city.add(plane);
const cloudM=new T.MeshPhysicalMaterial({color:0xffffff,roughness:1,emissive:0x8aa8d8,emissiveIntensity:.25});const cloud=(x,y,z,s,sd)=>{const g=new T.Group(),r=rnd(sd);for(let i=0;i<9;i++)g.add(sph(s*(.45+.5*r()),cloudM,[(i-4)*s*.42,(r()-.4)*s*.5,(r()-.5)*s*.7],1,24));g.position.set(x,y,z);return g};
const clouds=[[-7,15,-6,1.3,3],[7,19,-5,1.5,5],[-5,24,-8,1.6,7],[5,11,-9,1.2,9],[-3.4,20,3,.7,11],[3.6,14,4,.6,13]].map(a=>{const c=cloud(...a);city.add(c);return c});S.add(city);
// Эверест
const mt=new T.Group();{const g=new T.PlaneGeometry(60,60,220,220);g.rotateX(-PI/2);const a=g.attributes.position,co=new Float32Array(a.count*3);const nz=(x,y)=>{let v=0,am=1,f=.16;for(let k=0;k<6;k++){v+=am*(1-abs(sin(x*f*1.7+k*1.9+sin(y*f*1.3+k)*1.2)*cos(y*f*1.5+k*2.3+sin(x*f)*1.1)));am*=.5;f*=1.95}return v};const pk=[[0,-6,17,9],[-10,-11,11,8],[11,-12,12,9],[-17,-3,7,7],[17,-4,8,7],[5,-16,10,8]];for(let i=0;i<a.count;i++){const x=a.getX(i),z=a.getZ(i);let h=0;pk.forEach(([px,pz,ph,pw])=>{const d=Math.hypot(x-px,z-pz)/pw;h=max(h,ph*pow(max(0,1-d*.62),1.25))});h=h*(.62+.24*nz(x,z))+.5*nz(x*.7,z*.7)-.55;const fl=ss(5,2,Math.hypot(x,z-5));h=ln(h,.35,fl);a.setY(i,h);const sn=ss(4.0,6.6,h+.7*sin(x*2.1)*cos(z*1.9)),gr=[.26,.29,.38],w=[.96,.98,1.];for(let k=0;k<3;k++)co[i*3+k]=ln(gr[k]*(.8+.3*nz(x*2,z*2)*.4),w[k],sn)}g.setAttribute('color',new T.BufferAttribute(co,3));g.computeVertexNormals();mt.add(mesh(g,new T.MeshPhysicalMaterial({vertexColors:true,roughness:.85})))}
const NM=260,tm=[];for(let i=0;i<NM;i++){const m=blk(i*7+2,0,{z:5});m.position.x=0;m.scale.set(.95,1.25,.55);m.position.y=.5+i*.088;mt.add(m);tm.push(m)}const ice=new T.MeshPhysicalMaterial({color:0xd8f4ff,roughness:.08,transmission:.2,thickness:.3,clearcoat:1});const cap_=new T.Group();cap_.add(mesh(GB[0],M(0xe6f6ff,{roughness:.25,clearcoat:1}),[0,0,0],null,[1.0,1.8,.58]));for(let i=0;i<16;i++){const r=rnd(i+3)();const an=i/16*2*PI;cap_.add(mesh(new T.ConeGeometry(.045,.32+.4*r,10),ice,[.60*cos(an)*1.02,-.22-.2*r,.56*sin(an)*1.02],[PI,0,0]))}mt.add(cap_);
const mcl=[[-6,10,2,1.2,21],[6,13,1,1.3,23],[-4.5,17,-1,1.4,25],[5.5,7,3,1.0,27]].map(a=>{const c=cloud(...a);mt.add(c);return c});S.add(mt);
// снег
const sn=[];{const r=rnd(9),m=new T.MeshBasicMaterial({color:0xffffff});for(let i=0;i<160;i++){const o=new T.Mesh(new T.SphereGeometry(.03+.03*r(),6,5),m);o.userData={x:(r()-.5)*14,y:r(),z:(r()-.5)*8,s:.5+r()};mt.add(o);sn.push(o)}}
const grad=(a,b)=>{const t=pic(16,512,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(0,0,w,h)});return t};const SK={day:grad('#2f8ff0','#cdeeff'),night:grad('#101a44','#2a3a78'),dusk:grad('#3a6ae0','#ffd9b0'),high:grad('#0a2a80','#9fd4ff')};
const bgp=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:SK.day,toneMapped:false,depthWrite:false,fog:false}));bgp.renderOrder=-10;C.add(bgp);S.add(C);C.far=400;C.updateProjectionMatrix();
const cam=(p,t,f=34)=>{C.position.set(...p);C.lookAt(...t);if(C.fov!=f){C.fov=f;C.updateProjectionMatrix()}const z=300,h=2*z*Math.tan(f*PI/360);bgp.position.set(0,0,-z);bgp.scale.set(h*C.aspect*1.05,h*1.05,1)};
const mix3=(a,b,u)=>a.map((x,i)=>ln(x,b[i],u));
const only=o=>{[room,house,city,mt].forEach(x=>x.visible=x===o)};
const sun=(p,i,c,sh)=>{St.K.position.set(...p);St.K.intensity=i;St.K.color.set(c);if(St.K.shadow.camera.right!=sh){Object.assign(St.K.shadow.camera,{left:-sh,right:sh,top:sh,bottom:-sh,far:sh*8+20});St.K.shadow.camera.updateProjectionMatrix()}};
const plop=(t,t0,y0,y1)=>{const u=cl((t-t0)/.28);return u<=0?null:ln(y0,y1,u*u)-(u>=1?.05*Math.exp(-(t-t0-.28)*9)*cos((t-t0-.28)*26):0)};
const ov=document.createElement('canvas');ov.width=W;ov.height=H;const g=ov.getContext('2d');
const order=['s0','s1','s2','s3','s4','s5','s6','s7'];
function big(z,k,y=430,c='#fff36a|#ffb01a',s=170){if(k>0){g.save();g.translate(W/2,y);g.scale(back(k),back(k));label(g,z,0,0,s,{c,maxw:980});g.restore()}}
function frame(t){
 let s=order[0];for(const k of order)if(t>=B[k][0]-.06)s=k;const b0=B[s][0]-.06,u=cl((t-b0)/(send(s)-b0+.06)),q=t-b0;St.S.environmentIntensity=.5;St.R.toneMappingExposure=1.08;
 let title=null;
 if(s=='s0'||(s=='s5')||0){only(city);bgp.material.map=s=='s0'?SK.day:SK.dusk;sun([14,26,18],3.0,0xfff0d8,26);
  const sw=s=='s5'?ss(cc('s5',4),cc('s5',4)+.6,t)*(1-.85*ss(cc('s5',5),cc('s5',5)+.8,t)):.25,vis=s=='s0'?1:ss(.0,1.1,q),Ht=17.5;
  const n=NT*vis;tw.forEach((m,i)=>{m.visible=i<n;const v=i/NT,sq=s=='s5'?ln(1,.35+.65*ss(0,.28,v),ss(cc('s5',3)-.1,cc('s5',3)+.5,t)):1;m.position.y=.3+v*Ht;m.scale.y=(1.0+.25*(i%3))*sq;const w=sw*pow(v,1.7);m.position.x=(((i*37)%7)-3)*.012+w*1.5*sin(t*1.9);m.rotation.z=-w*.13*sin(t*1.9)});
  const topx=sw*1.5*sin(t*1.9);cabs.forEach((c,i)=>{const k=s=='s5'?ss(cc('s5',5)+i*.12,cc('s5',5)+.35+i*.12,t):0;c.visible=k>0;const a=new T.Vector3(c.userData.x,.1,c.userData.z),b=new T.Vector3(topx*.8,.3+.86*Ht,0).lerp(a,1-k),d=b.clone().sub(a);c.position.copy(a).addScaledVector(d,.5);c.scale.y=max(.01,d.length());c.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())});
  const rk=s=='s5'?ss(cc('s5',6),cc('s5',6)+.3,t):0;red.visible=rk>0;red.position.set(topx,Ht+.75,0);red.scale.setScalar(max(.01,back(rk))*(.9+.12*sin(t*9)));redL.position.copy(red.position);redL.intensity=rk*26*(.5+.5*sin(t*9));
  clouds.forEach((c,i)=>{c.position.x+=0;c.children[0].parent.position.z=[-6,-5,-8,-9,3,4][i]});
  plane.visible=s=='s5'&&rk>0||s=='s0';if(s=='s5'){const p=(t-cc('s5',6)-.2)/2.2;plane.position.set(ln(-14,16,p),16.9+1.8*ss(.25,.5,p),2.2);plane.rotation.set(0,0,.35*sin(PI*cl((p-.15)/.45)))}else{plane.position.set(ln(-9,9,u),15.6,-3);plane.rotation.set(0,0,0)}
  if(s=='s0'){const e=ss(0,1,u);cam([ln(3.2,7,e),ln(1.2,15,e),ln(9,23,e)],[0,ln(3.5,12.5,e),0],38);title=0}
  else{const c4=ss(cc('s5',2),cc('s5',3)-.1,t),low=ss(cc('s5',3)-.25,cc('s5',3)+.25,t)*(1-ss(cc('s5',4)-.3,cc('s5',4)+.2,t)),top=ss(cc('s5',5)+.7,cc('s5',6)+.2,t);let p=mix3([6,3+7*ss(0,1.4,q),20],[8.5,14,25],c4),a=mix3([0,3+9*ss(0,1.2,q),0],[0,10,0],c4);p=mix3(p,[2.6,2.4,7.6],low);a=mix3(a,[0,1.5,0],low);p=mix3(p,[4.5,19.5,15],top);a=mix3(a,[0,16.4,0],top);cam(p,a,38);}
 }
 else if(s=='s4'){only(house);bgp.material.map=SK.day;sun([7,12,12],2.8,0xfff2dc,9);mini.head.visible=true;
  const up=ss(.0,1.5,q),n=150*up;colm.forEach((m,i)=>{m.position.y=1.42+i*.078;m.visible=i<n});const ck=ss(.55,.7,q)*(1-ss(.7,1.6,q));const wk=t>cc('s4',2)-.1,tk=ss(cc('s4',3)+.1,cc('s4',3)+1.0,t);nbr.visible=!(tk>.3);nbr2.visible=tk>.3;nbr.position.y=nbr2.position.y=3.72+(wk?0:-.0);nbr.head.rotation.set(0,-.7*ss(cc('s4',2),cc('s4',2)+.3,t),0);nbr2.head.rotation.set(0,-.35,0);
  const sy=1.42+36*.078;stolen.position.set(ln(0,1.72,tk),sy+.35*sin(PI*tk)+ln(0,-.38,tk),ln(.05,.35,tk));stolen.visible=tk>0;colm[36].visible=tk<=0&&n>36;
  const e=ss(cc('s4',1),cc('s4',2)+.2,t),z=1;cam([ln(2.2,4.2,e)+ck*.06*sin(t*60),ln(3.4,5.4,e),ln(15.5,9.2,e)],[ln(0,.95,e),ln(3.3,4.35,e),0],ln(38,34,e))}
 else if(s=='s6'){only(mt);bgp.material.map=SK.high;sun([14,13,9],2.0,0xfff0dc,20);St.S.environmentIntensity=.30;const gu=ss(0,cc('s6',2)-b0,q),Ht=NM*.088;tm.forEach((m,i)=>m.visible=i<NM*gu);cap_.position.set(0,.55+Ht*gu,5);cap_.visible=t>cc('s6',2)-.1;const e=ss(cc('s6',2)-.3,cc('s6',2)+.5,t);const yy=ln(3,.6+Ht,gu);cam(mix3([5.5,ln(4,17,gu),ln(19,29,gu)],[2.2,Ht+1.6,9.6],e),mix3([0,ln(3,12,gu),2],[0,Ht+.35,5],e),38);sn.forEach(o=>{const d=o.userData;o.position.set(d.x+sin(t*d.s+d.y*9)*.5,((d.y*30-t*2.2*d.s)%30+30)%30,5+d.z);})}
 else{only(room);const nt=s=='s1'||s=='s7';bgp.material.map=SK.night;sun([3.2,6.5,5.2],s=='s3'?2.7:1.9,s=='s3'?0xffb890:0xbfd2ff,5);St.S.environmentIntensity=.38;
  const c1=cc('s1',1),c3=cc('s1',3),c4=cc('s1',4);let N9=0,yT=.86;first.visible=t>c1&&s=='s1'||s!='s1';const f1=plop(t,c1+.05,2.6,.86);first.position.y=s=='s1'?(f1??2.6):.86;
  st9.forEach((m,i)=>{const y1=.93+i*.078,p=s=='s1'?plop(t,c3+.05+i*.115,3.6,y1):y1;m.visible=p!=null;if(p!=null)m.position.y=p});
  const base=.93+9*.078;
  const c2=B.s2[0],cb=cc('s2',2),cf=cc('s2',3);const press=s=='s2'?ss(c2+.2,c2+1.1,t)*(1-ss(cf+.75,cf+1.15,t)):0,lift=s=='s2'?ss(cf+.70,cf+1.15,t):(s=='s1'?0:1);
  st100.forEach((m,i)=>{let y1=base+i*.045,p=s=='s2'?plop(t,c2+.12+i*.0105,y1+3.2,y1):(s=='s1'?null:y1);m.visible=p!=null;m.scale.y=.62;if(p!=null)m.position.y=p});
  const dy=lift*.62-press*.17;[...st9,...st100].forEach(m=>{m.position.y+=dy;});if(s!='s1'){first.position.y=.86-press*.12}
  fr.visible=s!='s1';const fk=s=='s2'?back((t-cf-.05)/.35):1;fr.scale.set(1,max(.001,t<cf&&s=='s2'?0:fk),1);fr.visible=fr.visible&&!(s=='s2'&&t<cf);
  ac.visible=pipe.visible=s=='s3'&&t>cc('s3',5)-.05;const ak=s=='s3'?back((t-cc('s3',5))/.35):1;ac.position.set(-2.0-(1-ak)*2,1.45,.9);pipe.scale.x=max(.01,ak);const cool=s=='s3'&&t>cc('s3',5)+.5;snowP.forEach(o=>{const d=o.userData;o.visible=cool;const v=((t*.8+d.a)%1);o.position.set(-.30+v*.75+(d.b-.5)*.4*v,1.05-.12*v+(d.c-.5)*.25*v,-.2-.55*v)});
  th.visible=false&&s=='s3'&&t>cc('s3',1)&&t<cc('s3',5);if(th.visible){const k=back((t-cc('s3',1))/.3);th.scale.setScalar(max(.01,k)*1.15);const m=ss(cc('s3',2)-.6,cc('s3',5),t);mer.scale.y=.15+.95*m;mer.position.y=mer.scale.y/2}
  const hot=s=='s3'?ss(cc('s3',1),cc('s3',5),t)*(1-ss(cc('s3',5)+.4,cc('s3',5)+.9,t)):0;St.K.color.lerpColors(new T.Color(s=='s3'?0xffd8c0:0xbfd2ff),new T.Color(0xff5a2a),hot);lp.intensity=5+9*hot;lp.color.lerpColors(new T.Color(0xffb060),new T.Color(0xff4a1a),hot);
  let f='calm',sh=0;if(s=='s1'){f=t<c3+.7?'cold':t<c4?'calm':'happy';sh=t<c3+.7?1:0}else if(s=='s2'){f=press>.25?'squish':t<c2+.4?'calm':lift>.5?'smirk':'calm'}else if(s=='s3')f=t<cc('s3',1)?'calm':t<cc('s3',5)+.55?'hot':'happy';else f=t<cc('s7',2)?'happy':t<cc('s7',3)?'sleep':'wide';face(f);
  hd.position.set(sh*.012*sin(t*55),.93-press*.10,-.80);{const yw=s=='s1'?.62*ss(c3,c4+.4,t):s=='s7'?0:s=='s3'?ln(.80,.05,ss(cc('s3',5)-.15,cc('s3',5)+.45,t)):.80;hd.rotation.set(-.42+.14*(yw/.8)+.10*press,yw+sh*.05*sin(t*38),0)};hd.scale.set(.265*(1+.10*press),.265*(1-.16*press),.265);
  foot.visible=s=='s1'||s=='s7';foot.rotation.z=s=='s7'&&t>cc('s7',4)?.5*sin(t*14):.12*sin(t*2);bodyB.visible=s=='s1'&&t<c1+.3;
  if(s=='s1'){const e=ss(c3,c4+.4,t);cam([ln(1.35,4.5,e),ln(2.35,2.55,e),ln(3.55,1.25,e)],[0,ln(.85,1.08,e),-.25],38)}
  else if(s=='s2'){const e=ss(c2+.2,c2+1.5,t),z=ss(cb-.15,cb+.25,t)*(1-ss(cf-.1,cf+.4,t));let p=mix3([4.5,2.55,1.25],[7.6,3.3,4.9],e),a=mix3([0,1.08,-.25],[0,2.75,.1],e);p=mix3(p,[1.75,1.42,.02],z);a=mix3(a,[0,.88,-.70],z);const w=.03*press*(1-z);cam([p[0]+w*sin(t*70),p[1]+w*cos(t*63),p[2]],a,38)}
  else if(s=='s3'){const e=ss(cc('s3',5)-.15,cc('s3',5)+.45,t),z=ss(cc('s3',4)-.1,cc('s3',5),t);let p=mix3([2.9,1.75,.55],[1.95,1.45,.05],z),a=mix3([.1,1.18,-.62],[.05,1.14,-.92],z);p=mix3(p,[-.35,2.0,4.6],e);a=mix3(a,[-.55,1.15,0],e);cam(p,a,38)}
  else{const e=ss(0,1,u),z=ss(cc('s7',3)-.1,cc('s7',3)+.35,t);let p=mix3([.15,1.95,3.9],[.1,1.7,2.9],e),a=[0,1.02,-.45];p=mix3(p,[.25,1.45,1.15],z);a=mix3(a,[0,.97,-.8],z);cam(p,a,38)}}
 St.draw();g.clearRect(0,0,W,H);g.drawImage(St.cv,0,0,W,H);
 // цифры
 const N_=l=='ru'?x=>x.replace(/,/g,' '):x=>x,num=(z,t0,y)=>big(N_(z),(t-t0)/.22,y);
 if(s=='s0')num('10,000',cc('s0',0)+.15,330);if(s=='s1'){if(t>c1_()&&t<cc('s1',3))num('1',c1_()+.1,330);if(t>=cc('s1',3))num('10',cc('s1',3)+.9,330)}if(s=='s2'&&t<cc('s2',2))num('100',B.s2[0]+.15,330);if(s=='s4'&&t<cc('s4',2))num('1,000',B.s4[0]+.1,330);if(s=='s5'&&t<cc('s5',3))num('10,000',B.s5[0]+.1,330);if(s=='s6'&&t>cc('s6',1)&&t<cc('s6',2)+.2)num('440,000',cc('s6',1)+.15,330);
 if(s=='s3'&&t>cc('s3',2)&&t<cc('s3',5))big('+'+(1+Math.min(4,((t-cc('s3',2))/.55)|0))+'°',(t-cc('s3',2))/.2,330,'#ffd23f|#ff3a1a',210);
 caption(t);return ov}
const c1_=()=>cc('s1',1);
function caption(t){const w=Q.w;let i=-1;for(let k=0;k<w.length;k++)if(t>=w[k][0]-.02)i=k;if(i<0||t>w[i][1]+.35)return;const k=min(1,(t-w[i][0])/.09);g.save();g.translate(W/2,1395);const s=.86+.14*k;g.scale(s,s);label(g,w[i][2],0,0,104,{c:w[i][3]?'#ffe23a|#ffb01a':'#ffffff',maxw:960,lw:.28});g.restore()}
return {W,H,dur:Q.T,frame}}
