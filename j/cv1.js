// обложки 1
export default async function(F,which){const {T,M,sph,box,cyl,cap,tube,grp,mesh,stage,backdrop,rim,toy,label,still,PI}=F;
const W=1280,H=720;
const D={
dads(l){const St=stage(W,H,{fov:24,env:.5,key:3.0,kp:[3,6,7],bloom:.22});backdrop(St,'#ffcf4a','#d8401c',{x:.5,y:.6,rays:22,ra:.20,rc:'#fff3b0'});rim(St,0xff5a3a,3.2,[-6,3,-4]);rim(St,0x58b8ff,3.4,[6,3,-4]);
 const a=toy({skin:0xf2b48a,hair:'side',hc:0x3a241a,top:0x2f6fe0,mood:'rage',must:1,look:[.7,-.3],yaw:.30,roll:.05,bw:1.4});a.position.set(-1.95,-1.30,0);a.rotation.y=.18;a.arm(1,[1.2,1.0,.75],[1.75,1.62,1.2],{point:1});a.arm(-1,[-1.0,.6,.4],[-.9,.05,.9]);a.scale.setScalar(1.12);
 const b=toy({kid:1,skin:0xf8c8a2,hair:'tuft',hc:0x7a4422,top:0xff4a3a,mood:'cry',tears:2,look:[-.5,.6],yaw:-.30,roll:-.05});b.position.set(2.05,-1.35,.5);b.scale.setScalar(1.22);const hn=b.arm(-1,[-.85,.55,.65],[-1.05,.95,1.0]);
 const fl=grp(cyl(.10,.10,.62,M(0x2b2f3a,{roughness:.3,metalness:.6})),cyl(.20,.12,.26,M(0xffd23f,{roughness:.3}),[0,.42,0]),cyl(.17,.17,.03,new T.MeshBasicMaterial({color:0xfffbe0}),[0,.56,0]));fl.position.set(1.00-.12,.02,1.9);fl.rotation.set(-.3,0,.95);St.S.add(fl);
 const bm=new T.Mesh(new T.ConeGeometry(1.0,3.4,48,1,true),new T.MeshBasicMaterial({color:0xfff2b0,transparent:true,opacity:.26,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}));bm.position.set(-.85,1.25,1.75);bm.rotation.set(-.1,0,.95+PI);St.S.add(bm);
 St.S.add(a,b);St.C.position.set(0,1.05,11.4);St.C.lookAt(0,.98,0);
 return still(St,g=>label(g,l=='ru'?[['НЕ МНЕ ',"#ffffff"],['В ГЛАЗА!!!','#ff4a3a|#d00f10']]:[['NOT IN MY ','#ffffff'],['EYES!!!','#ff5a48|#d00f10']],640,86,112,{maxw:1220,rot:-.015}))},
};return D[which[0]](which[1])}
