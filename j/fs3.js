// FALSE SKY 3D: материалы, свет, люди-игрушки, рендер в кадр и в видео
const V='0.170.0',E='https://esm.sh/three@'+V;
export const T=await import(E);
const imp=p=>import(E+'/examples/jsm/'+p);
const {RoomEnvironment}=await imp('environments/RoomEnvironment.js');
const {EffectComposer}=await imp('postprocessing/EffectComposer.js');
const {RenderPass}=await imp('postprocessing/RenderPass.js');
const {GTAOPass}=await imp('postprocessing/GTAOPass.js');
const {UnrealBloomPass}=await imp('postprocessing/UnrealBloomPass.js');
const {OutputPass}=await imp('postprocessing/OutputPass.js');
const {SMAAPass}=await imp('postprocessing/SMAAPass.js');
const {RoundedBoxGeometry}=await imp('geometries/RoundedBoxGeometry.js');
export {RoundedBoxGeometry};
export const {sin,cos,PI,min,max,abs,sqrt,pow}=Math;
export const cl=(x,a=0,b=1)=>min(b,max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},ln=(a,b,u)=>a+(b-a)*u;
export const back=u=>{u=cl(u);const c=1.7;return 1+(c+1)*pow(u-1,3)+c*pow(u-1,2)};
export const M=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.42,clearcoat:.35,clearcoatRoughness:.35,...o});
export const mesh=(g,m,p,r,s)=>{const o=new T.Mesh(g,m);p&&o.position.set(...p);r&&o.rotation.set(...r);s&&(Array.isArray(s)?o.scale.set(...s):o.scale.setScalar(s));o.castShadow=o.receiveShadow=true;return o};
export const sph=(r,m,p,s,n=48)=>mesh(new T.SphereGeometry(r,n,n*.7|0),m,p,null,s);
export const box=(w,h,d,m,p,r,rad=.06)=>mesh(new RoundedBoxGeometry(w,h,d,4,min(rad,w/2.01,h/2.01,d/2.01)),m,p,r);
export const cyl=(a,b,h,m,p,r,n=48)=>mesh(new T.CylinderGeometry(a,b,h,n),m,p,r);
export const cap=(r,l,m,p,rt)=>mesh(new T.CapsuleGeometry(r,l,12,24),m,p,rt);
export const tube=(P,r,m,n=60,taper)=>{const c=new T.CatmullRomCurve3(P.map(p=>new T.Vector3(...p)));const g=new T.TubeGeometry(c,n,r,18,false);if(taper){const a=g.attributes.position,q=new T.Vector3();for(let i=0;i<=n;i++){const u=i/n,ct=c.getPointAt(u),k=taper(u);for(let j=0;j<=18;j++){const id=i*19+j;q.fromBufferAttribute(a,id).sub(ct).multiplyScalar(k).add(ct);a.setXYZ(id,q.x,q.y,q.z)}}g.computeVertexNormals()}return mesh(g,m)};
export const grp=(...o)=>{const g=new T.Group();o.forEach(x=>x&&g.add(x));return g};
export function stage(W,H,o={}){const X3=window.X3||{};if(X3.sc){W=Math.round(W*X3.sc);H=Math.round(H*X3.sc)}
  const R=new T.WebGLRenderer({antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});R.setPixelRatio(1);R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.NeutralToneMapping;R.toneMappingExposure=o.exp??1.12;
  const S=new T.Scene(),pm=new T.PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment(),.03).texture;S.environmentIntensity=o.env??.55;
  const C=new T.PerspectiveCamera(o.fov??28,W/H,.1,200);C.position.set(0,1.6,9);C.lookAt(0,1.2,0);
  const K=new T.DirectionalLight(o.kc??0xfff1dc,o.key??2.6);K.position.set(...(o.kp??[4,7,6]));K.castShadow=true;K.shadow.mapSize.set(X3.sm??4096,X3.sm??4096);const s=o.sh??7;Object.assign(K.shadow.camera,{left:-s,right:s,top:s,bottom:-s,near:.5,far:40});K.shadow.radius=6;K.shadow.blurSamples=16;K.shadow.bias=-.0004;K.shadow.normalBias=.02;S.add(K,K.target);
  const rt=new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,samples:X3.ms??4});const cp=new EffectComposer(R,rt);cp.addPass(new RenderPass(S,C));const ao=new GTAOPass(S,C,W,H);ao.updateGtaoMaterial({radius:o.aor??.45,distanceExponent:1.4,thickness:1.2,scale:1.25,samples:X3.as??16});ao.blendIntensity=o.ao??.9;if(!X3.noao)cp.addPass(ao);const bl=new UnrealBloomPass(new T.Vector2(W,H),o.bloom??.12,.5,.92);if(!X3.nobl)cp.addPass(bl);cp.addPass(new OutputPass());if(!X3.nosm)cp.addPass(new SMAAPass(W,H));
  return {R,S,C,K,cp,ao,bl,W,H,cv:R.domElement,draw(){cp.render()}};
}
// фон-градиент с лучами
export function backdrop(St,c0,c1,o={}){const c=document.createElement('canvas');c.width=St.W;c.height=St.H;const g=c.getContext('2d'),cx=(o.x??.5)*c.width,cy=(o.y??.45)*c.height,q=g.createRadialGradient(cx,cy,0,cx,cy,c.width*.72);q.addColorStop(0,c0);q.addColorStop(1,c1);g.fillStyle=q;g.fillRect(0,0,c.width,c.height);if(o.rays){g.globalAlpha=o.ra??.16;g.fillStyle=o.rc??'#fff';for(let i=0;i<o.rays;i++){const a=i/o.rays*2*PI+(o.rot??0),d=PI/o.rays*.5;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+3e3*cos(a-d),cy+3e3*sin(a-d));g.lineTo(cx+3e3*cos(a+d),cy+3e3*sin(a+d));g.fill()}}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const pl=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:t,toneMapped:false,depthWrite:false}));pl.renderOrder=-10;pl.userData.bg=1;const z=o.z??26,h=2*z*Math.tan(St.C.fov*PI/360);pl.scale.set(h*St.C.aspect,h,1);pl.position.set(0,0,-z);St.C.add(pl);St.S.add(St.C);return t}
export const rim=(St,c,i,p)=>{const l=new T.DirectionalLight(c,i);l.position.set(...p);St.S.add(l);return l};
// накладка на голову-эллипсоид: 2D-форма → поверхность
const onHead=(sh,R,off,z=1,seg=24)=>{const g=new T.ShapeGeometry(sh,seg);const a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i);const q=1-(x/R[0])**2-(y/R[1])**2;a.setZ(i,(sqrt(max(q,0.02))*R[2]+off)*z)}g.computeVertexNormals();return g};
const ell=(w,h,x=0,y=0)=>{const s=new T.Shape();s.absellipse(x,y,w,h,0,2*PI);return s};
// ЧЕЛОВЕК-ИГРУШКА. o: skin,hair,hc,top,mood,look[x,y],tears,must,glasses,beard,kid
export function toy(o={}){
  const G=new T.Group(),Hd=new T.Group(),sk=M(o.skin??0xf6c09a,{roughness:.5,clearcoat:.15,sheen:.6,sheenColor:new T.Color(0xff9a7a),sheenRoughness:.6}),hm=M(o.hc??0x4a2c1c,{roughness:.55,clearcoat:.25}),tm=M(o.top??0x2f6fd0,{roughness:.8,clearcoat:0,sheen:.25,sheenColor:new T.Color(o.top??0x2f6fd0),sheenRoughness:.6}),wh=M(0xffffff,{roughness:.12,clearcoat:1}),ik=M(o.ic??0x1c1416,{roughness:.1,clearcoat:1}),R=[1.,1.04,.94],L=o.look??[0,0],md=o.mood??'smile';
  // голова: шар, щёки шире
  const hg=new T.SphereGeometry(1,96,72),a=hg.attributes.position;for(let i=0;i<a.count;i++){let x=a.getX(i),y=a.getY(i),z=a.getZ(i);const j=max(0,-y);x*=R[0]*(1+.05*j-.10*max(0,-y-.55));y*=R[1]*(y<0?.96:1);z*=R[2];a.setXYZ(i,x,y,z)}hg.computeVertexNormals();Hd.add(mesh(hg,sk));
  [-1,1].forEach(k=>{Hd.add(sph(.2,sk,[k*1.0,-.08,-.02],[.55,1,.8]),sph(.11,M(new T.Color(o.skin??0xf6c09a).multiplyScalar(.78)),[k*1.07,-.08,.05],[.4,1,.8]))});
  if(o.nose=='long')Hd.add(tube([[0,-.02,.9],[0,-.02,1.25],[0,-.22,1.62],[0,-.42,1.66]],.17,sk,40,u=>1-.55*u),sph(.07,sk,[.08,-.05,1.42]));else Hd.add(sph(.115,M(new T.Color(o.skin??0xf6c09a).lerp(new T.Color(0xff8a6a),.25),{roughness:.4}),[0,-.10,.98],[1,.85,.8]));
  const blush=new T.MeshPhysicalMaterial({color:0xff7a66,transparent:true,opacity:o.blush??.38,roughness:.6,depthWrite:false});[-1,1].forEach(k=>{const g=new T.RingGeometry(.001,1,40,8),a=g.attributes.position;for(let i=0;i<a.count;i++){const x=k*.57+a.getX(i)*.17,y=-.25+a.getY(i)*.11,q=1-(x/R[0])**2-(y/R[1])**2;a.setXYZ(i,x,y,sqrt(max(q,.02))*R[2]+.02)}g.computeVertexNormals();Hd.add(new T.Mesh(g,blush))});
  // глаза
  const big=o.eye??({scream:1.15,cry:1.12,shock:1.35,rage:1.05,smile:1,sad:1.1,smirk:1,happy:1}[md]??1),ey=.13;
  if(md=='happy'||o.closed)[-1,1].forEach(k=>Hd.add(tube([[k*.38-.17,ey-.04,.885],[k*.38,ey+.12,.93],[k*.38+.17,ey-.04,.885]],.035,ik,24)));
  else [-1,1].forEach(k=>{const e=new T.Group();e.position.set(k*.37,ey,.76);const s=.235*big;e.add(sph(1,wh,[0,0,0],[s,s*1.12,s*.72]));const px=L[0]*.10*big,py=L[1]*.11*big,pr=(md=='shock'?.085:md=='scream'||md=='rage'?.105:.14)*(o.pup??1);e.add(sph(pr,ik,[px,py,s*.66],[1,1.08,.42]));e.add(sph(pr*.33,new T.MeshBasicMaterial({color:0xffffff}),[px+pr*.38,py+pr*.42,s*.66+pr*.36]));
    if(o.lid||md=='rage'||md=='smirk'){const lg=new T.SphereGeometry(1,40,24,0,2*PI,0,PI*(o.lid??.34));const lm=mesh(lg,sk,[0,0,0],[.28,0,md=='rage'?k*.38:0],[s*1.08,s*1.2,s*.80]);e.add(lm)}Hd.add(e)});
  // брови
  const bt=o.brow??({rage:.55,scream:-.42,cry:-.5,sad:-.42,shock:-.15,smirk:.2,smile:-.05,happy:-.1}[md]??0),by=md=='shock'||md=='scream'?.56:md=='rage'?.40:.50;[-1,1].forEach(k=>{const c=k*.38,h=.20*bt;Hd.add(tube([[c-k*.23,by-h+(o.by??0),.86],[c,by+.05+(o.by??0),.90],[c+k*.23,by+h+(o.by??0),.80]],.062*(o.bw??1),hm,24,u=>.55+.75*sin(PI*cl(u*.86+.07))))});
  // рот
  const mo=new T.Group(),dk=M(0x5a0f18,{roughness:.5}),tg=M(0xe8505a,{roughness:.35}),my=o.must?-.60:-.50;
  const open=(w,h,y,top=.0)=>{const s=new T.Shape();s.moveTo(-w,y+top);s.bezierCurveTo(-w*.6,y+h*.30+top,w*.6,y+h*.30+top,w,y+top);s.bezierCurveTo(w*1.1,y-h*.9,w*.55,y-h*1.25,0,y-h*1.25);s.bezierCurveTo(-w*.55,y-h*1.25,-w*1.1,y-h*.9,-w,y+top);mo.add(new T.Mesh(onHead(s,[1.05,1.1,.95],.02),dk));const te=new T.Shape();te.moveTo(-w*.82,y+top+h*.02);te.bezierCurveTo(-w*.5,y+h*.25+top,w*.5,y+h*.25+top,w*.82,y+top+h*.02);te.lineTo(w*.74,y-h*.20);te.bezierCurveTo(w*.4,y-h*.10,-w*.4,y-h*.10,-w*.74,y-h*.20);mo.add(new T.Mesh(onHead(te,[1.05,1.1,.95],.035),wh));const to=ell(w*.52,h*.36,0,y-h*.92);mo.add(new T.Mesh(onHead(to,[1.05,1.1,.95],.032),tg));const pts=s.getPoints(40).map(p=>{const q=1-(p.x/1.05)**2-(p.y/1.1)**2;return[p.x,p.y,sqrt(max(q,.02))*.95+.02]});mo.add(tube(pts,.022,M(new T.Color(o.skin??0xf6c09a).multiplyScalar(.62)),90))};
  if(md=='scream'||md=='rage')open(.40,.36,my+.13);else if(md=='cry')open(.34,.26,my+.05,-.10);else if(md=='shock')open(.17,.24,my+.10);else if(md=='happy'||md=='grin')open(.36,.24,my+.12,.05);
  else{const q={smile:.10,sad:-.10,smirk:.05,flat:0}[md]??.08,z=x=>sqrt(max(.02,1-(x/1.02)**2-(.48/1.08)**2))*.945+.012;mo.add(tube([[-.24,my+q,z(.24)],[-.12,my+q*.15-(md=='smirk'?.02:0),z(.12)],[.08,my-q*.1,z(.08)],[.26,my+(md=='smirk'?.13:q),z(.26)]],.030,M(0x7a2a22),40))}
  Hd.add(mo);
  if(o.must){const m=[[-.40,-.36,.88],[-.2,-.24,.99],[0,-.27,1.02],[.2,-.24,.99],[.40,-.36,.88]];Hd.add(tube(m,.085,hm,50,u=>.35+1.0*sin(PI*cl(u*.9+.05))))}
  if(o.beard){const bg=new T.SphereGeometry(1.05,64,40,0,2*PI,PI*.60,PI*.40);const b=mesh(bg,hm,[0,.02,-.02],null,[1.0,1.05,.96]);Hd.add(b)}
  if(o.tears){const wt=new T.MeshPhysicalMaterial({color:0x6fd0ff,roughness:.04,transmission:.35,thickness:.4,ior:1.33,clearcoat:1,transparent:true,opacity:.94,emissive:0x1a6aa8,emissiveIntensity:.25});[-1,1].forEach(k=>{if(o.tears>1)Hd.add(tube([[k*.40,.0,.95],[k*.47,-.3,.935],[k*.50,-.62,.78],[k*.50,-.92,.55]],.082,wt,40,u=>.55+.65*u));else Hd.add(sph(.085,wt,[k*.47,-.24,.90],[1,1.45,.7]))})}
  if(o.glasses){const gm=M(0x22242c,{roughness:.2});[-1,1].forEach(k=>Hd.add(mesh(new T.TorusGeometry(.31,.034,16,60),gm,[k*.37,.11,.97],[0,k*.16,0])));Hd.add(tube([[-.09,.14,1.03],[0,.18,1.06],[.09,.14,1.03]],.03,gm,12))}
  // волосы
  const h=o.hair??'short',shell=(ph,tx,s=1.06)=>mesh(new T.SphereGeometry(s,80,48,0,2*PI,0,ph),hm,[0,.02,-.05],[tx,0,0],[1.02,1.05,1.0]);
  const tuft=(P,r,tp)=>Hd.add(tube(P,r,hm,24,tp??(u=>1.1*(1-u)**.6+.03)));
  if(h=='short'||h=='side'||h=='tuft'){Hd.add(shell(PI*.50,-.42));const fr=h=='side'?[[-.62,.30,.34],[-.30,.55,.36],[.05,.80,.36],[.40,1.0,.32]]:[[-.70,-.86,.26],[-.38,-.50,.30],[0,.12,.32],[.38,.58,.30],[.70,.88,.26]];fr.forEach(([x,x2,r])=>tuft([[x*.8,.92-.22*x*x,.30],[ln(x,x2,.5),.98-.30*x*x,.66],[x2,.56-.22*x2*x2,.90-.28*x2*x2]],r,u=>1.05*(1-u*u*.9)));if(h=='tuft')[[-.25,.2],[0,.34],[.22,.24]].forEach(([x,y])=>tuft([[x*.6,.95,0],[x,1.15+y*.6,.02],[x*1.6,1.10+y,-.06]],.20))}
  if(h=='bald'){const s2=mesh(new T.SphereGeometry(1.04,64,40,0,2*PI,PI*.34,PI*.26),hm,[0,0,-.10],[-.12,0,0],[1.02,1.0,.95]);Hd.add(s2)}
  if(h=='bun'||h=='tails'||h=='long'){Hd.add(shell(PI*.52,-.50,1.07));tuft([[0,1.05,.30],[-.35,.92,.68],[-.82,.42,.62],[-.95,.05,.42]],.20,u=>1-.45*u);tuft([[0,1.05,.30],[.35,.92,.68],[.82,.42,.62],[.95,.05,.42]],.20,u=>1-.45*u);if(h=='bun')Hd.add(sph(.46,hm,[0,1.18,-.32]),mesh(new T.TorusGeometry(.30,.07,16,40),M(o.band??0xe0483a),[0,.92,-.25],[PI/2-.35,0,0]));if(h=='tails')[-1,1].forEach(k=>{Hd.add(mesh(new T.TorusGeometry(.15,.07,16,40),M(o.band??0xffd23f),[k*1.02,.42,-.12],[0,PI/2,0]));tuft([[k*1.0,.42,-.12],[k*1.42,.42,-.10],[k*1.55,-.05,-.05],[k*1.42,-.55,.0]],.27,u=>.55+.75*sin(PI*cl(u*.8+.12))-.4*u*u)});if(h=='long')Hd.add(mesh(new T.SphereGeometry(1.12,64,48,0,2*PI,0,PI*.80),hm,[0,-.22,-.28],null,[1.04,1.22,.88]))}
  if(o.scarf){const sm=M(o.scarf,{roughness:.75,clearcoat:0});Hd.add(mesh(new T.SphereGeometry(1.13,80,56,0,2*PI,0,PI*.58),sm,[0,.0,-.08],[-.62,0,0],[1.04,1.06,1.02]),sph(.17,sm,[0,-1.02,.55]),tuft2(sm,-1),tuft2(sm,1))}
  function tuft2(m,k){return tube([[0,-1.02,.55],[k*.25,-1.22,.62],[k*.42,-1.42,.52]],.15,m,20,u=>.6+.6*u)}
  Hd.position.y=o.kid?1.92:2.55;Hd.rotation.set(o.pitch??0,o.yaw??0,o.roll??0);if(o.kid)Hd.scale.setScalar(.94);G.add(Hd);
  // тело
  const bh=o.kid?.95:1.55,w=o.kid?.52:.72,lg=new T.LatheGeometry([[0,0],[w*1.08,.0],[w*1.12,.10],[w*1.02,bh*.45],[w*.98,bh*.75],[w*.72,bh*.95],[.24,bh+.06],[0,bh+.08]].map(p=>new T.Vector2(...p)),64);G.add(mesh(lg,tm,[0,0,0],null,[1,1,.78]),cyl(.24,.27,.4,sk,[0,bh+.10,0]),mesh(new T.TorusGeometry(.29,.075,16,48),M(new T.Color(o.top??0x2f6fd0).multiplyScalar(.75),{roughness:.8,clearcoat:0}),[0,bh+.05,.01],[PI/2,0,0]));
  if(o.apron)G.add(mesh(new T.LatheGeometry([[w*1.15,.0],[w*1.19,.10],[w*1.09,bh*.45],[w*1.05,bh*.72]].map(p=>new T.Vector2(...p)),40,-.75,1.5),M(o.apron,{roughness:.8,clearcoat:0,side:T.DoubleSide}),[0,0,0],null,[1,1,.80]));if(o.tie)G.add(mesh(new T.ConeGeometry(.13,.8,4),M(o.tie,{roughness:.6}),[0,bh*.66,w*.80],[PI+.12,0,0],[1,1,.35]));
  G.arm=(k,el,ha,ho={})=>{const s=[k*w*.90,bh*.82,.05],r=o.kid?.17:.215;G.add(tube([s,el,ha],r,tm,60,u=>1-.22*u),sph(r*1.02,tm,s));const hn=new T.Group();hn.position.set(...ha);const d=new T.Vector3(ha[0]-el[0],ha[1]-el[1],ha[2]-el[2]).normalize();hn.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d);const q=o.kid?.8:1;hn.add(cyl(r*.88,r*.92,.09,M(new T.Color(o.top??0x2f6fd0).multiplyScalar(.75),{roughness:.8}),[0,.0,0]),sph(.22*q,sk,[0,.20*q,0],[1,1.05,.72]));
    if(ho.point){hn.add(cap(.066*q,.26*q,sk,[0,.50*q,.02]));[-1,0,1].forEach(j=>hn.add(sph(.075*q,sk,[.09*q+j*.0,.30*q-j*.09*q,.13*q])));hn.add(cap(.066*q,.12*q,sk,[-.19*q,.27*q,.08*q],[0,0,.6]))}
    else if(ho.open){[-1.5,-.5,.5,1.5].forEach(j=>hn.add(cap(.062*q,.19*q,sk,[j*.105*q,(.45-.03*j*j)*q,0],[0,0,-j*.12])));hn.add(cap(.066*q,.14*q,sk,[-.25*q*k,.20*q,.03],[0,0,k*.95]))}
    else{[-1.5,-.5,.5,1.5].forEach(j=>hn.add(cap(.066*q,.09*q,sk,[j*.10*q,.33*q,.10*q],[1.2,0,0])));hn.add(cap(.068*q,.10*q,sk,[-.17*q*k,.20*q,.15*q],[.6,0,k*.9]))}
    G.add(hn);return hn};
  G.head=Hd;return G}
// 2D-надписи поверх кадра
export function label(g,z,x,y,size,o={}){g.save();g.translate(x,y);g.rotate(o.rot??0);g.font=`900 ${size}px "Arial Black","Arial Rounded MT Bold",Impact,sans-serif`;g.textAlign=o.al??'center';g.textBaseline='middle';g.lineJoin='round';const parts=Array.isArray(z)?z:[[z,o.c??'#fff']];const W=parts.map(p=>g.measureText(p[0]).width),tot=W.reduce((a,b)=>a+b,0);const k=o.maxw&&tot>o.maxw?o.maxw/tot:1;g.scale(k,1*(k<1?ln(k,1,.35):1));let X=-tot/2;g.textAlign='left';const each=f=>{let q=X;parts.forEach((p,i)=>{f(p,q);q+=W[i]})};g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=size*.12;g.shadowOffsetY=size*.07;g.lineWidth=size*(o.lw??.30);g.strokeStyle=o.sc??'#0c0a12';each((p,q)=>g.strokeText(p[0],q,0));g.shadowColor='transparent';each((p,q)=>{const gr=g.createLinearGradient(0,-size*.45,0,size*.45),c=p[1];gr.addColorStop(0,c.split('|')[0]);gr.addColorStop(1,c.split('|')[1]??c);g.fillStyle=gr;g.fillText(p[0],q,0)});g.restore()}
export const still=(St,ov,q=.9)=>{St.draw();const c=document.createElement('canvas');c.width=St.W;c.height=St.H;const g=c.getContext('2d');g.drawImage(St.cv,0,0);ov&&ov(g);return c};
export const show=c=>{document.body.innerHTML='';document.body.style.cssText='margin:0;padding:0;background:#222;max-width:none;width:100vw;display:block;height:100vh';c.style.cssText='width:100vw;max-height:100vh;object-fit:contain;display:block';document.body.appendChild(c)};

// картинка-текстура из 2D
export function pic(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');f(g,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
export const paper=(w,h,f,o={})=>{const g=new T.PlaneGeometry(w,h,20,20),a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i)/w,y=a.getY(i)/h;a.setZ(i,(o.curl??.12)*(x*x*2-y*.3))}g.computeVertexNormals();return mesh(g,M(0xffffff,{map:pic(512,512*h/w|0,f),roughness:.7,clearcoat:0,side:T.DoubleSide}))};
export const smoke=(St,x,y,z,n,c,s,seed=1)=>{let r=seed;const R=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<n;i++)St.S.add(sph(s*(.4+.7*R()),M(c,{roughness:.9,clearcoat:0}),[x+(R()-.5)*s*3,y+(R()-.5)*s*2,z+(R()-.5)*s*2],1,20))};

// ОБЩИЙ НАБОР ДЛЯ SHORTS: камера, небо, солнце, большие цифры, титры по слову
export const rnd=s=>{let r=s;return()=>(r=(r*16807)%2147483647)/2147483647};
export const mix3=(a,b,u)=>a.map((x,i)=>ln(x,b[i],u));
export const grad=(...cs)=>pic(16,512,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);cs.forEach((c,i)=>q.addColorStop(i/(cs.length-1),c));g.fillStyle=q;g.fillRect(0,0,w,h)});
export function kit(St,Q,W,H){const C=St.C,B=Q.b;const bgp=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({color:0xffffff,toneMapped:false,depthWrite:false,fog:false}));bgp.renderOrder=-10;C.add(bgp);St.S.add(C);C.far=400;C.updateProjectionMatrix();
 const ov=document.createElement('canvas');ov.width=W;ov.height=H;const g=ov.getContext('2d');
 const K={ov,g,bgp,cc:(s,i)=>B[s][0]+(B[s][1][i]??B[s][2]),send:s=>B[s][0]+B[s][3],
 cam(p,t,f=38){C.position.set(...p);C.lookAt(...t);if(C.fov!=f){C.fov=f;C.updateProjectionMatrix()}const z=300,h=2*z*Math.tan(f*PI/360);bgp.position.set(0,0,-z);bgp.scale.set(h*C.aspect*1.05,h*1.05,1)},
 bg(t){if(bgp.material.map!==t){bgp.material.map=t;bgp.material.needsUpdate=true}},
 sun(p,i,c,sh){St.K.position.set(...p);St.K.intensity=i;St.K.color.set(c);if(St.K.shadow.camera.right!=sh){Object.assign(St.K.shadow.camera,{left:-sh,right:sh,top:sh,bottom:-sh,far:sh*8+20});St.K.shadow.camera.updateProjectionMatrix()}},
 plop(t,t0,y0,y1){const u=cl((t-t0)/.28);return u<=0?null:ln(y0,y1,u*u)-(u>=1?.05*Math.exp(-(t-t0-.28)*9)*cos((t-t0-.28)*26):0)},
 big(z,k,y=330,c='#fff36a|#ffb01a',s=170){if(k>0){g.save();g.translate(W/2,y);g.scale(back(k),back(k));label(g,z,0,0,s,{c,maxw:980});g.restore()}},
 begin(){St.draw();g.clearRect(0,0,W,H);g.drawImage(St.cv,0,0,W,H)},
 cap(t,y=1395){const w=Q.w;let i=-1;for(let k=0;k<w.length;k++)if(t>=w[k][0]-.02)i=k;if(i<0||t>w[i][1]+.35)return;const k=min(1,(t-w[i][0])/.09);g.save();g.translate(W/2,y);const s=.86+.14*k;g.scale(s,s);label(g,w[i][2],0,0,104,{c:w[i][3]?'#ffe23a|#ffb01a':'#ffffff',maxw:960,lw:.28});g.restore()}};return K}

// ОБЩАЯ КОШКА
export function catKit(col={}){const MB=(c,o={})=>new T.MeshBasicMaterial({color:c,toneMapped:false,...o}),white=M(0xffffff);
const fur=c=>M(c,{roughness:.75,clearcoat:0,sheen:.8,sheenRoughness:.5,sheenColor:new T.Color(col.sh??0xffd0a0)}),oM=fur(col.o??0xf08a2c),dM=fur(col.d??0xc85a14),wM=fur(col.w??0xfff4e4),mzM=col.old?fur(0xf4f0ec):wM,pM=M(0xff8a9a,{roughness:.35}),ik=M(0x14100e,{roughness:.08,clearcoat:1});
const catHead=(o={})=>{const h=new T.Group(),md=o.md??'cute',R=1.12;const hg=new T.SphereGeometry(R,72,54),a=hg.attributes.position;for(let i=0;i<a.count;i++){let x=a.getX(i),y=a.getY(i),z=a.getZ(i);a.setXYZ(i,x*1.10*(1+.05*max(0,-y)),y*.92,z*.95)}hg.computeVertexNormals();h.add(mesh(hg,oM));
 const er=md=='scared'?1:0;[-1,1].forEach(k=>{const e=new T.Group();e.add(mesh(new T.ConeGeometry(.42,.95,28),oM,[0,.35,0],null,[1,1,.55]),mesh(new T.ConeGeometry(.27,.66,24),pM,[0,.30,.13],null,[1,1,.35]));e.position.set(k*(.68+.2*er),.78-.22*er,.05);e.rotation.set(er?-.5:.0,0,-k*(.30+.75*er));h.add(e)});
 [-1,1].forEach(k=>h.add(sph(.36,mzM,[k*.22,-.36,.92],[1,.82,.72])));h.add(sph(.24,wM,[0,-.60,.82],[1,.7,.8]),sph(.115,pM,[0,-.19,1.20],[1.25,.8,.7]));
 const mth=M(0x6a2a1c);if(md=='scared'||md=='meow')h.add(sph(.20,M(0x7a1a22),[0,-.62,1.06],[.85,1.15,.45]),sph(.12,M(0xff6a7a),[0,-.72,1.12],[.9,.6,.4]));else{h.add(tube([[0,-.26,1.19],[0,-.38,1.17]],.022,mth,8),...[-1,1].map(k=>tube([[0,-.38,1.17],[k*.12,-.47,1.15],[k*.26,md=='smug'||md=='purr'?-.38:-.44,1.09]],.024,mth,14)))}
 const y=.14;[-1,1].forEach(k=>{if(md=='purr')h.add(tube([[k*.44-.24,y-.02,.99],[k*.44,y+.17,1.0],[k*.44+.24,y-.02,.90]].map(p=>[p[0],p[1],p[2]+.02]),.045,ik,24));else{const e=new T.Group();e.position.set(k*.45,y,.80);const s=md=='scared'?.36:.32;e.add(sph(1,M(md=='smug'?0xd8e84a:0x9fe04a,{roughness:.1,clearcoat:1}),[0,0,0],[s,s*1.08,s*.7]));const pw=md=='cute'||md=='meow'?.72:md=='scared'?.28:.24,L=o.look??[0,0];e.add(sph(s*.9,ik,[L[0]*.09,L[1]*.09,s*.20],[pw,.92*(md=='scared'?.30:1),.60]),sph(s*.24,MB(0xffffff),[.09+L[0]*.08,.12+L[1]*.08,s*.74]));if(md=='smug'||(col.old&&md=='cute')){const lg=mesh(new T.SphereGeometry(1,36,20,0,2*PI,0,PI*(md=='smug'?.42:.31)),oM,[0,0,0],[.35,0,k*(md=='smug'?.10:-.22)],[s*1.08,s*1.18,s*.80]);e.add(lg)}h.add(e)}
  [-.12,.02,.16].forEach((d,i)=>h.add(tube([[k*.45,-.34-d*.6,1.05],[k*1.0,-.30-d*1.6,1.02],[k*1.55,-.26-d*2.6,.80]],.016,white,14)));[[.98,.12],[1.0,-.14]].forEach(([x,yy])=>h.add(tube([[k*x*.92,yy,.62],[k*x*1.08,yy-.03,.32],[k*x*1.12,yy-.05,.02]],.055,dM,12,u=>1.1-.8*u)))});
 [-.26,0,.26].forEach(x=>h.add(tube([[x*.8,.62,.88],[x*.95,.88,.60],[x,1.02,.22]],.06,dM,14,u=>1.1-.5*u)));if(o.collar!==0){}return h};
const MD=['cute','smug','purr','scared','meow'];
const mkCat=()=>{const G=new T.Group(),H2={},hd=new T.Group();MD.forEach(m=>{const h=catHead({md:m,look:m=='meow'?[0,-.6]:[0,0]});h.visible=false;H2[m]=h;hd.add(h)});hd.position.set(0,2.92,.35);const b=new T.LatheGeometry([[0,0],[.95,.02],[1.12,.25],[1.10,.7],[.92,1.35],[.72,1.95],[.50,2.35],[0,2.6]].map(p=>new T.Vector2(...p)),56);G.add(mesh(b,oM,[0,0,-.12],null,[1,1,.95]),sph(.55,wM,[0,1.55,.42],[.95,1.35,.62]));[-1,1].forEach(k=>G.add(sph(.62,oM,[k*.78,.52,.10],[.72,.95,1.15]),sph(.26,wM,[k*.88,.14,.82],[1,.62,1.25])));[.55,.95,1.35,1.75].forEach((y,i)=>[-1,1].forEach(k=>{const r=[1.12,1.04,.92,.80][i];G.add(tube([[k*r*.72,y+.10,-.12-r*.62],[k*r*.98,y,-.12],[k*r*.82,y-.06,-.12+r*.50]],.055,dM,16,u=>.4+1.0*sin(PI*u)))}));
 const leg=k=>{const g=new T.Group();g.position.set(k*.34,1.55,.45);g.add(cap(.21,1.05,oM,[0,-.75,.12],[-.06,0,0]),sph(.26,wM,[0,-1.40,.26],[1,.68,1.25]),...[-.1,0,.1].map(x=>sph(.03,pM,[x,-1.46,.56])));G.add(g);return g};const L1=leg(-1),L2=leg(1);const tl=tube([[0,.25,-1.0],[1.0,.22,-1.15],[1.7,.25,-.45],[1.62,.30,.45],[1.15,.32,.95]],.20,oM,50,u=>1.05-.25*u);G.add(tl,sph(.20,dM,[1.12,.32,.98]));const col=grp(mesh(new T.TorusGeometry(.62,.085,16,48),M(0xe8304a),[0,2.18,.16],[PI/2-.25,0,0]),sph(.17,M(0xffd23f,{metalness:.5,roughness:.2}),[0,2.0,.86]));G.add(col,hd);
 return {G,hd,L1,L2,mood:m=>{for(const k in H2)H2[k].visible=k==m}}};

// кошка-булка (лежит), длина по z
const loaf=new T.Group(),lh={},lhd=new T.Group();loaf.add(lhd);{const b=mesh(new T.SphereGeometry(1,56,40),oM,[0,.85,-.7],null,[1.15,.88,1.75]);loaf.add(b,sph(.5,wM,[0,.62,.75],[1.2,.8,.7]));for(let i=0;i<5;i++)loaf.add(tube([[-1.05,.95,-1.8+i*.55],[-.55,1.58,-1.8+i*.55],[0,1.74,-1.8+i*.55],[.55,1.58,-1.8+i*.55],[1.05,.95,-1.8+i*.55]].map(([x,y,z])=>{const k=Math.sqrt(max(.05,1-((z+.7)/1.75)**2));return[x*k*1.02,.85+(y-.85)*k*1.02,z]}),.07,dM,24,u=>.35+sin(PI*u)));[-1,1].forEach(k=>loaf.add(sph(.28,wM,[k*.42,.22,1.05],[1,.7,1.3])));loaf.add(tube([[0,.5,-2.3],[1.1,.35,-2.2],[1.6,.3,-1.2],[1.5,.3,-.2]],.2,oM,40,u=>1-.2*u));lhd.position.set(0,1.45,1.0);MD.forEach(m=>{const h=catHead({md:m});h.visible=false;lhd.add(h);lh[m]=h})}
// стоит / идёт, вперёд = +z
const wk=new T.Group(),wh={},whd=new T.Group(),lg4=[];{wk.add(mesh(new T.SphereGeometry(1,56,40),oM,[0,1.75,-.6],null,[.86,.82,1.55]),sph(.5,wM,[0,1.5,.55],[1,.9,.8]));for(let i=0;i<5;i++)wk.add(tube([[-1,0],[-.72,.62],[0,.9],[.72,.62],[1,0]].map(([x,y])=>{const z=-1.6+i*.5,k=Math.sqrt(max(.05,1-((z+.6)/1.55)**2));return[x*.86*k*1.02,1.75+y*.88*k*1.02,z]}),.06,dM,24,u=>.35+sin(PI*u)));[[-.42,.45],[.42,.45],[-.42,-1.45],[.42,-1.45]].forEach(([x,z])=>{const g=new T.Group();g.position.set(x,1.45,z);g.add(cap(.2,.9,oM,[0,-.62,0]),sph(.25,wM,[0,-1.28,.12],[1,.65,1.25]));wk.add(g);lg4.push(g)});whd.position.set(0,2.75,1.05);MD.forEach(m=>{const h=catHead({md:m});h.visible=false;whd.add(h);wh[m]=h});wk.add(whd,mesh(new T.TorusGeometry(.60,.08,16,48),M(0xe8304a),[0,2.08,.70],[PI/2-.5,0,0]))}
const tl=new T.Group();tl.position.set(0,2.0,-1.95);tl.add(tube([[0,0,0],[0,.35,-.55],[.05,1.1,-.75],[0,1.75,-.55],[.05,2.1,-.2]],.17,oM,40,u=>1.05-.3*u),sph(.16,dM,[.05,2.12,-.18]));wk.add(tl);
const s=mkCat(),mo={sit:s.mood,loaf:m=>{for(const k in lh)lh[k].visible=k==m},walk:m=>{for(const k in wh)wh[k].visible=k==m}};const all=new T.Group();all.add(s.G,loaf,wk);
return {G:all,sit:s,loafG:loaf,walkG:wk,legs:lg4,tail:tl,head:{sit:s.hd,loaf:lhd,walk:whd},pose(kind,m,p,sc=1,ry=0,o={}){s.G.visible=kind=='sit';loaf.visible=kind=='loaf';wk.visible=kind=='walk';mo[kind](m);all.position.set(...p);all.scale.setScalar(sc);all.rotation.set(0,ry,0);const h=this.head[kind];h.rotation.set(o.hx??0,o.hy??0,o.hz??0);s.L1.rotation.x=o.l1??0;s.L2.rotation.x=o.l2??0;s.L1.rotation.z=s.L2.rotation.z=0;loaf.scale.set(1,o.br??1,1);if(kind=='walk'){const w=o.w??0;lg4[0].rotation.x=lg4[3].rotation.x=.55*sin(w);lg4[1].rotation.x=lg4[2].rotation.x=-.55*sin(w);tl.rotation.z=.18*sin(w*.5)}}}}
