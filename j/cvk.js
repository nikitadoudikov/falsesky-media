export default async function(F,cue,l){const {T,M,sph,box,cyl,cap,tube,grp,mesh,stage,backdrop,rim,toy,label,PI,catKit,ln}=F;const W=1280,H=720;const St=stage(W,H,{fov:24,env:.5,key:3.0,kp:[-2,6,7],bloom:.18});const S=St.S;
backdrop(St,'#7ad4ff','#1a4ab8',{x:.5,y:.55,rays:22,ra:.18,rc:'#e8f8ff'});rim(St,0xff7a5a,2.6,[-6,3,-4]);rim(St,0x6ab8ff,3.4,[6,3,-4]);
const a=toy({skin:0xf6c4a0,hair:'side',hc:0x4a2c1c,top:0x2f6fe0,mood:'sad',tears:2,look:[.75,.05],yaw:.42,pitch:.02,roll:.04,blush:.6});a.position.set(-2.25,-2.15,0);a.scale.setScalar(1.22);S.add(a);
const c=catKit();S.add(c.G);c.pose('sit','cute',[2.35,-2.3,-.9],1.02,-.42,{hy:-.10,hx:.02});
const bm=M(0xc8d2de,{metalness:.7,roughness:.22});for(let i=0;i<6;i++){const x=.55+i*.72;S.add(cyl(.085,.085,9,bm,[x,1,-.30]))}S.add(box(4.6,.16,.2,bm,[2.7,-1.55,-.30],null,.05));
const f=M(0xf08a2c,{roughness:.75,clearcoat:0,sheen:.8,sheenColor:new T.Color(0xffd0a0)}),w=M(0xfff4e4,{roughness:.8,clearcoat:0});S.add(tube([[1.9,-.35,.0],[1.2,.02,1.05],[.35,.25,1.45],[-.42,.38,1.30]],.30,f,50,u=>1-.12*u),sph(.36,w,[-.62,.40,1.22],[1.15,.9,.8]),...[-1,0,1].map(k=>sph(.13,w,[-.86,.40+k*.20,1.28],[1,.9,.8])));
St.C.position.set(0,1.05,11.4);St.C.lookAt(0,.95,0);const ov=document.createElement('canvas');ov.width=W;ov.height=H;const g=ov.getContext('2d');
return {W,H,dur:1,frame(){St.draw();g.drawImage(St.cv,0,0,W,H);label(g,l=='ru'?[['Я ВЫБРАЛ ','#ffffff'],['ЕГО','#ffe23a|#ffb01a']]:[['I CHOSE ','#ffffff'],['HIM','#ffe23a|#ffb01a']],640,632,132,{maxw:1220,rot:-.015});return ov}}}
