// Turbolader (Achse = x; Verdichter kalt bei x<0, Turbine heiß bei x>0), Zylinder im Schnitt, Ladeluftkühler, Straße
import {THREE,box,cyl,std,M} from './car.js';
const V=(a,b,c)=>new THREE.Vector3(a,b,c),lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const sh=m=>{m.castShadow=m.receiveShadow=true;return m;};
export const XC=-.72,XT=.72,RI=.50,TAU=Math.PI*2;
const rOf=u=>.065+.145*u, cOf=u=>RI+rOf(u)*.92;                         // u 0..1 entlang der Schnecke
const A0=s=>s<0?-Math.PI/2:-Math.PI/2;                                   // Austritt unten/oben
// Mittellinie der Schnecke; u>1 = gerader Stutzen
export function volute(s,u){const a=A0(s)+TAU*Math.min(u,1),R=cOf(Math.min(u,1)),x=s<0?XC:XT;const y=R*Math.cos(a),z=R*Math.sin(a);if(u<=1)return V(x,y,z);const d=(u-1);return V(x,y-Math.sin(a)*d,z+Math.cos(a)*d);}
function sweep(s,mat){const N=84,K=22,p=[],id=[],ext=.85;for(let i=0;i<=N+8;i++){const u=i<=N?i/N:1+(i-N)/8*ext,c=volute(s,u),a=A0(s)+TAU*Math.min(u,1),r=rOf(Math.min(u,1))*(i>N?lerp(1,1.06,(i-N)/8):1),e=V(0,Math.cos(a),Math.sin(a));for(let j=0;j<=K;j++){const b=j/K*TAU;p.push(c.x+Math.cos(b)*r,c.y+e.y*Math.sin(b)*r,c.z+e.z*Math.sin(b)*r);}}
 for(let i=0;i<N+8;i++)for(let j=0;j<K;j++){const a=i*(K+1)+j,b=a+1,c=a+K+1,d=c+1;id.push(a,c,b,b,c,d);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(id);g.computeVertexNormals();return sh(new THREE.Mesh(g,mat));}
const lathe=(pts,mat)=>{const m=sh(new THREE.Mesh(new THREE.LatheGeometry(pts.map(([x,r])=>new THREE.Vector2(r,x)),72),mat));m.rotation.z=-Math.PI/2;return m;};   // Punkte = (x, Radius)
function wheel(mat,hubMat,n,dir){ // dir −1: Nase nach −x (Verdichter), +1: Nase nach +x (Turbine)
 const g=new THREE.Group(),hub=s=>[lerp(.30,.0,1-(1-s)**2.2),.075+.345*s**2.2],shr=s=>[lerp(.30,.085,1-(1-s)**1.8),lerp(.315,.43,s**2.4)];
 const pts=[];for(let i=0;i<=24;i++){const [a,r]=hub(i/24);pts.push([dir*a,r]);}pts.push([-dir*.03,.42],[-dir*.03,.05]);g.add(lathe(pts,hubMat),cyl(.055,.07,M.steel,dir*.33,0,0,'x',.055,6));
 const A=14,B=6,p=[],id=[];for(let b=0;b<n;b++){const o=p.length/3,sm=b%2&&n>10?.25:0;for(let i=0;i<=A;i++){const s=lerp(sm,1,i/A),[x0,r0]=hub(s),[x1,r1]=shr(s);for(let j=0;j<=B;j++){const q=j/B,x=lerp(x0,x1,q),r=lerp(r0,r1,q),a=b/n*TAU+1.0*s-.75*(1-s)**2*q*1.2;p.push(dir*x,r*Math.cos(a),r*Math.sin(a));}}for(let i=0;i<A;i++)for(let j=0;j<B;j++){const a=o+i*(B+1)+j;id.push(a,a+1,a+B+1,a+1,a+B+2,a+B+1);}}
 const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute(p,3));ge.setIndex(id);ge.computeVertexNormals();g.add(sh(new THREE.Mesh(ge,mat)));return g;}
export function makeTurbo(){const g=new THREE.Group(),clip=new THREE.Plane(V(0,0,-1),9),cp={side:THREE.DoubleSide,clippingPlanes:[clip],clipShadows:true};
 const cold=std(0xc6d2dd,{metalness:.75,roughness:.34,...cp}),hot=std(0x8a5a44,{metalness:.7,roughness:.48,emissive:0xff3a08,emissiveIntensity:0,...cp}),core=std(0x5b6672,{metalness:.8,roughness:.4,...cp});
 const H=new THREE.Group();g.add(H);
 for(const [s,x,mat] of[[-1,XC,cold],[1,XT,hot]]){H.add(sweep(s,mat));const d=s;H.add(lathe([[x+d*.62,.40],[x+d*.62,.345],[x+d*.33,.335],[x+d*.19,.345],[x+d*.11,.42],[x+d*.075,.54]],mat),lathe([[x+d*.62,.40],[x+d*.56,.40],[x+d*.52,.37],[x+d*.33,.36],[x+d*.2,.40],[x+d*.15,.52]],mat),lathe([[x-d*.06,.56],[x-d*.07,.44],[x-d*.07,.13],[x-d*.14,.13],[x-d*.14,.46],[x-d*.06,.56]],mat));}
 H.add(lathe([[-.56,.20],[-.56,.34],[-.49,.34],[-.46,.24],[-.2,.20],[.2,.20],[.46,.24],[.49,.34],[.56,.34],[.56,.20]],core));const op=cyl(.085,.24,core,0,.28,0),op2=cyl(.11,.06,core,0,.40,0);H.add(op,op2);
 const rot=new THREE.Group();g.add(rot);const wc=wheel(std(0xdfe8f0,{metalness:.8,roughness:.25,side:THREE.DoubleSide}),std(0xb9c6d2,{metalness:.8,roughness:.3}),14,-1),wt=wheel(std(0xa8663f,{metalness:.7,roughness:.4,side:THREE.DoubleSide,emissive:0xff4a10,emissiveIntensity:.12}),std(0x8d5536,{metalness:.7,roughness:.45}),11,1);wc.position.x=XC;wt.position.x=XT;rot.add(wc,wt,cyl(.055,1.5,M.steel,0,0,0,'x'));
 const mark=box(.16,.02,.02,M.gold,0,.055,0,0);rot.add(mark);
 g.userData={clip,H,rot,wc,wt,hot,cold,core,heat(v){hot.emissiveIntensity=v;wt.children[2].material.emissiveIntensity=.12+v;},cut(c){g.updateMatrixWorld(true);clip.set(V(0,0,-1),c).applyMatrix4(g.matrixWorld);}};return g;}
/* Zylinder im Schnitt: p = Kurbelwinkel */
export function makeCylinder(){const g=new THREE.Group(),al=std(0x8d9aa8,{metalness:.6,roughness:.45}),pa=new THREE.Group(),cr=new THREE.Group(),rod=box(.10,1,.08,M.steel,0,0,0,.03);
 g.add(box(.16,1.9,.9,al,-.58,.15,-.05,.03),box(.16,1.9,.9,al,.58,.15,-.05,.03),box(1.3,1.9,.12,std(0x2a3442,{roughness:.6}),0,.15,-.46,0),box(1.34,.24,.95,al,0,1.20,-.03,.04));
 for(let i=0;i<5;i++)for(const s of[-1,1])g.add(box(.10,.05,.9,al,s*.69,-.55+i*.32,-.05,.01));
 const val=[-1,1].map(s=>{const q=new THREE.Group();q.add(cyl(.15,.035,M.steel,0,0,0),cyl(.025,.62,M.steel,0,.31,0));q.position.set(s*.25,1.06,-.02);g.add(q);return q;});
 g.add(cyl(.045,.34,std(0xf4f4f4,{roughness:.3}),0,1.38,.05),cyl(.02,.12,M.dark,0,1.05,.05));
 pa.add(cyl(.485,.34,M.alu,0,0,-.02),cyl(.489,.03,M.dark,0,.10,-.02),cyl(.489,.03,M.dark,0,.03,-.02),cyl(.06,.2,M.steel,0,-.08,.42,'z'));g.add(pa,rod,cr);
 cr.add(cyl(.30,.10,M.iron,0,0,-.1,'z'),cyl(.06,.5,M.steel,0,.25,.1,'z'),cyl(.08,.5,M.steel,0,0,.1,'z'));cr.position.y=-1.32;
 const ud=g.userData={val,top:0,set(a){const R=.25,Lr=.95,cx=R*Math.sin(a),cy=-1.32+R*Math.cos(a),py=cy+Math.sqrt(Lr*Lr-cx*cx);cr.rotation.z=-a;pa.position.y=py+.08;const dx=-cx,dy=py-cy;rod.position.set(cx/2,(cy+py)/2,.34);rod.scale.y=Math.hypot(dx,dy);rod.rotation.z=-Math.atan2(dx,dy);ud.top=py+.25;val[0].position.y=val[1].position.y=1.06;}};ud.set(0);return g;}
export function makeCooler(){const g=new THREE.Group(),fin=std(0xaab6c2,{metalness:.85,roughness:.35});for(let i=0;i<9;i++){g.add(box(2.0,.05,.34,fin,0,-.48+i*.12,0,.01));}for(let i=0;i<40;i++)g.add(box(.012,.98,.28,fin,-.98+i*.05,0,-.02,0));for(const s of[-1,1]){g.add(box(.26,1.12,.42,M.alu,s*1.12,0,0,.08));g.add(cyl(.15,.5,M.alu,s*1.42,s<0?-.3:.3,0,'x'));}g.add(box(2.1,.07,.40,M.dark,0,.57,0,.02),box(2.1,.07,.40,M.dark,0,-.57,0,.02));return g;}
/* Straße, rollt mit off */
export function makeRoad(){const g=new THREE.Group(),as=std(0x343a44,{roughness:.92,metalness:0}),gr=std(0x4f7d3e,{roughness:.95,metalness:0});const q=(w,h,m,y,z=0)=>{const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);o.rotation.x=-Math.PI/2;o.position.set(0,y,z);o.receiveShadow=true;g.add(o);};q(260,260,gr,-.02);q(260,8.4,as,0);const wm=std(0xf2f4f7,{roughness:.7,metalness:0});q(260,.13,wm,.006,3.9);q(260,.13,wm,.006,-3.9);
 const mv=[];for(let i=0;i<22;i++){const d=box(2.2,.012,.14,wm,0,.006,-1.35,0);g.add(d);mv.push([d,i*6,132]);}
 const tr=std(0x2f6a35,{roughness:.95,metalness:0}),st=std(0x6b4a30,{roughness:.9});for(let i=0;i<26;i++){const t=new THREE.Group();const h=1.6+1.5*((i*.618)%1);const c=sh(new THREE.Mesh(new THREE.ConeGeometry(.9,h*1.5,9),tr));c.position.y=h*.75+.6;t.add(c,cyl(.12,.7,st,0,.35,0));t.position.z=-7.5-7*((i*.37)%1);g.add(t);mv.push([t,i*5.1,132]);}
 for(let i=0;i<22;i++){const p=box(.09,.75,.06,wm,0,.37,-4.5,.01);g.add(p);mv.push([p,i*6+2,132]);}
 g.userData.set=off=>mv.forEach(([o,x0,L])=>o.position.x=(((x0-off)%L)+L)%L-L/2);return g;}
export {THREE};
