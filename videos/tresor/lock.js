// Tresor + Zahlenschloss (frei gestaltet, ohne Logo)
import * as THREE from 'three';
import {RoundedBoxGeometry} from './jsm/RoundedBoxGeometry.js';
export const lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
export const std=(color,o={})=>new THREE.MeshStandardMaterial({color,roughness:.5,metalness:.2,...o});
export const M={steel:std(0xb4bfca,{metalness:.9,roughness:.28}),alu:std(0xd3dbe2,{metalness:.85,roughness:.34}),dark:std(0x20262e,{roughness:.55,metalness:.4}),iron:std(0x4a545f,{metalness:.8,roughness:.42}),yel:std(0xf2b33d,{roughness:.45}),gold:std(0xf5b52e,{metalness:.9,roughness:.25}),blue:std(0x2c6fd1,{roughness:.45,metalness:.3}),white:std(0xf4f6f8,{roughness:.4}),red:std(0xe0342a,{roughness:.4,metalness:.4}),green:std(0x2f8f5b,{roughness:.8}),body:std(0x2f4a72,{metalness:.55,roughness:.42}),inside:std(0x3a1f2b,{roughness:.9}),brass:std(0xd9a441,{metalness:.85,roughness:.3})};
export const sh=m=>{m.castShadow=m.receiveShadow=true;return m;};
export const box=(w,h,d,mat,x=0,y=0,z=0,r=.02)=>{const m=sh(new THREE.Mesh(r?new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/2.1,h/2.1,d/2.1)):new THREE.BoxGeometry(w,h,d),mat));m.position.set(x,y,z);return m;};
export const cyl=(r,h,mat,x=0,y=0,z=0,ax='y',r2=r,n=40)=>{const m=sh(new THREE.Mesh(new THREE.CylinderGeometry(r2,r,h,n),mat));if(ax==='x')m.rotation.z=Math.PI/2;if(ax==='z')m.rotation.x=Math.PI/2;m.position.set(x,y,z);return m;};
export const tor=(R,r,mat,x=0,y=0,z=0)=>{const m=sh(new THREE.Mesh(new THREE.TorusGeometry(R,r,14,72),mat));m.position.set(x,y,z);return m;};
export const grp=(...c)=>{const g=new THREE.Group();c.forEach(o=>g.add(o));return g;};
// Drehrad mit Zahlen 0–99 (Achse = z)
let FT=null;export function paintDial(){const g=FT.g;g.clearRect(0,0,1024,1024);g.fillStyle='#11161e';g.beginPath();g.arc(512,512,512,0,7);g.fill();g.save();g.translate(512,512);for(let i=0;i<100;i++){g.save();g.rotate(i/100*Math.PI*2);g.fillStyle='#fff';const L=i%10===0?70:i%5===0?52:32;g.fillRect(-(i%10?2.5:5),-500,i%10?5:10,L);if(i%10===0){g.font='900 78px Inter';g.textAlign='center';g.textBaseline='middle';g.fillText(String(i),0,-380);}g.restore();}g.restore();FT.t.needsUpdate=true;}
export function makeDial(r=1){if(!FT){const c=document.createElement('canvas');c.width=c.height=1024;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;FT={g:c.getContext('2d'),t};}
 const rot=new THREE.Group(),face=new THREE.Mesh(new THREE.CircleGeometry(r*.97,96),new THREE.MeshStandardMaterial({map:FT.t,roughness:.45,metalness:.2}));face.position.z=.105*r;
 rot.add(cyl(r,.2*r,M.dark,0,0,0,'z',r,96),face,tor(r*.985,.03*r,M.steel,0,0,.09*r),cyl(r*.42,.34*r,M.steel,0,0,.27*r,'z',r*.36,48));for(let i=0;i<24;i++){const a=i/24*Math.PI*2;rot.add(cyl(.028*r,.30*r,M.iron,Math.cos(a)*r*.41,Math.sin(a)*r*.41,.25*r,'z',.028*r,8));}
 const ring=tor(r*1.12,.055*r,M.steel),mk=new THREE.Mesh(new THREE.ConeGeometry(.085*r,.2*r,3),M.red);mk.rotation.z=Math.PI;mk.position.set(0,1.19*r,.09*r);const g=grp(ring,mk,rot);g.userData.rot=rot;return g;}
/* ---------- Tresor: Unterkante y=0, Front z=+1.2 ---------- */
export function makeSafe(){const g=new THREE.Group(),b=M.body,B=grp(box(3.4,.22,2.4,b,0,.21,0,.06),box(3.4,.22,2.4,b,0,3.99,0,.06),box(.24,4,2.4,b,-1.58,2.1,0,.06),box(.24,4,2.4,b,1.58,2.1,0,.06),box(3.4,4,.2,b,0,2.1,-1.1,.05),box(2.94,3.6,.03,M.inside,0,2.1,-.98,0),box(2.94,.06,1.9,M.alu,0,1.72,-.1,.01));for(const x of[-1.3,1.3])for(const z of[-.8,.8])B.add(cyl(.17,.14,M.dark,x,.05,z));g.add(B);
 const D=new THREE.Group();D.position.set(-1.45,0,1.2);const L=new THREE.Group();L.position.x=1.45;D.add(L);g.add(D);
 const front=grp(box(2.88,3.52,.16,b,0,2.1,.06,.04),box(2.5,3.1,.05,M.iron,0,2.1,.155,.03),box(2.36,2.96,.05,b,0,2.1,.175,.03));for(const x of[-1.12,1.12])for(const y of[.75,3.45])front.add(cyl(.055,.05,M.steel,x,y,.21,'z'));L.add(front);
 const back=box(2.7,3.36,.14,M.iron,0,2.1,-.10,.03);L.add(back);
 const dial=makeDial(.44);dial.position.set(0,2.72,.26);L.add(dial);
 const wh=new THREE.Group();wh.position.set(0,1.45,.36);wh.add(cyl(.13,.34,M.steel,0,0,0,'z'),tor(.46,.045,M.steel,0,0,.1));for(let i=0;i<3;i++){const a=i*Math.PI*2/3+Math.PI/2,s=cyl(.035,.56,M.steel,Math.cos(a)*.28,Math.sin(a)*.28,.1);s.rotation.z=a-Math.PI/2;wh.add(s);const k=sh(new THREE.Mesh(new THREE.SphereGeometry(.085,20,14),M.red));k.position.set(Math.cos(a)*.58,Math.sin(a)*.58,.1);wh.add(k);}L.add(wh);
 // Riegelwerk hinter der Tür
 const RW=new THREE.Group();RW.position.z=-.30;L.add(RW);const mv={r:new THREE.Group(),l:new THREE.Group()};for(const [k,s] of[['r',1],['l',-1]]){const q=mv[k];q.add(box(.16,2.8,.10,M.blue,s*.92,2.1,0,.02));for(const y of[1.0,2.1,3.2])q.add(cyl(.125,.86,M.steel,s*1.18,y,0,'x'),cyl(.128,.05,M.yel,s*1.52,y,0,'x'));RW.add(q);}
 RW.add(cyl(.34,.08,M.brass,0,1.45,0,'z'),cyl(.09,.2,M.steel,0,1.45,-.02,'z'));const arms=[1,-1].map(s=>{const a=box(1,.09,.05,M.steel,0,0,-.06,.01);RW.add(a);return{a,s};});
 const lockBox=grp(box(.72,.72,.16,M.brass,0,2.72,-.02,.04));for(const x of[-.28,.28])for(const y of[2.44,3.0])lockBox.add(cyl(.035,.03,M.iron,x,y,-.11,'z'));RW.add(lockBox);
 const stop=box(.12,.42,.10,M.gold,0,2.16,-.02,.02);RW.add(stop);
 // Glasplatte + Notriegel
 const gl=new THREE.Group();gl.position.z=-.52;L.add(gl);const gm=new THREE.MeshPhysicalMaterial({color:0x9fe0ff,transparent:true,opacity:.42,roughness:.05,metalness:0,side:THREE.DoubleSide,emissive:0x2a7fae,emissiveIntensity:.45}),pane=new THREE.Mesh(new THREE.BoxGeometry(1.9,1.5,.03),gm);pane.position.set(0,2.55,0);const edge=new THREE.LineSegments(new THREE.EdgesGeometry(pane.geometry),new THREE.LineBasicMaterial({color:0xe8fbff}));pane.add(edge);gl.add(pane);const sd=[];const rn=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s);};for(let i=0;i<70;i++){const a=rn(i)*.95*2-.95,c=rn(i*2.7)*1.5-.75,s=new THREE.Shape();for(let j=0;j<3;j++){const q=j*2.09+rn(i*3+j)*.9,r=.07+.12*rn(i*5+j);j?s.lineTo(Math.cos(q)*r,Math.sin(q)*r):s.moveTo(Math.cos(q)*r,Math.sin(q)*r);}const m=new THREE.Mesh(new THREE.ShapeGeometry(s),gm);gl.add(m);sd.push({m,a,c,v:[(a*1.6)+(rn(i*7)-.5),1.2+1.8*rn(i*9)+c,-1.2-2.4*rn(i*11)],w:rn(i*13)*14-7});}
 const ex=[1,-1].map(s=>{const q=new THREE.Group();q.add(box(.42,.34,.2,M.dark,0,s>0?3.25:.98,-.06,.03),(()=>{const c=cyl(.10,.72,M.red,0,s>0?3.3:.93,-.06);return c;})());q.position.set(s>0?.62:-.62,0,-.02);RW.add(q);return{q,s,b:q.children[1],y:s>0?3.3:.93};});
 // Inhalt
 const gd=new THREE.Group();const bar=(x,y,z,r=0)=>{const m=box(.52,.15,.24,M.gold,x,y,z,.03);m.rotation.y=r;gd.add(m);};for(let r=0;r<3;r++)for(let i=0;i<3-r;i++)for(let z=0;z<2;z++)bar(-.62+i*.56+r*.28,.40+r*.16,-.35+z*.30);for(let i=0;i<4;i++)for(let j=0;j<3-(i>2);j++)gd.add(box(.5,.10,.26,M.green,-.75+j*.62,1.80+i*.105,-.2,.01),box(.09,.104,.264,M.white,-.75+j*.62,1.80+i*.105,-.2,0));g.add(gd);
 g.userData={B,D,L,front,back,dial,wh,RW,gl,pane,gd,ex,lockBox,
  set({open=0,bolt=0,dialA=0,wheel=0,shat=-1,relock=0}={}){D.rotation.y=-open;dial.userData.rot.rotation.z=dialA;wh.rotation.z=wheel;mv.r.position.x=-.42*bolt;mv.l.position.x=.42*bolt;arms.forEach(({a,s})=>{const an=s>0?.55-1.5*bolt:Math.PI+.55-1.5*bolt,p=[Math.cos(an)*.28,1.45+Math.sin(an)*.28],q=[s*(.92-.42*bolt),1.45],d=Math.hypot(q[0]-p[0],q[1]-p[1]);a.scale.x=d;a.position.set((p[0]+q[0])/2,(p[1]+q[1])/2,-.06);a.rotation.z=Math.atan2(q[1]-p[1],q[0]-p[0]);});stop.position.y=2.16+.22*cl(bolt*4);pane.visible=shat<0;sd.forEach(({m,a,c,v,w})=>{m.visible=shat>=0;if(shat>=0){const f=shat;m.position.set(a+v[0]*f*.7,2.55+c+v[1]*f*.5-3.4*f*f,v[2]*f*.6);m.rotation.set(w*f,w*f*.7,w*f*.5);}});ex.forEach(e=>{e.b.position.y=e.y+e.s*.42*relock;});}};
 return g;}
/* ---------- Schloss in Groß: 3 Scheiben auf einer Achse (z), Riegel darüber ---------- */
export const WZ=[.62,0,-.62],GAP=.26,WR=1.25;
export function makeLock(){const g=new THREE.Group(),wheels=[],cols=[0xf2b33d,0x3f8fe8,0xe85a4a];
 for(let i=0;i<3;i++){const s=new THREE.Shape(),h=GAP/2,a0=Math.PI/2+Math.asin(h/WR),a1=Math.PI/2-Math.asin(h/WR)+Math.PI*2;s.absarc(0,0,WR,a0,a1,false);s.lineTo(h,WR-.36);s.lineTo(-h,WR-.36);s.closePath();const ho=new THREE.Path();ho.absarc(0,0,.14,0,Math.PI*2,true);s.holes.push(ho);for(let q=0;q<5;q++){const p=new THREE.Path(),a=Math.PI/2+(q+.5)*Math.PI*2/5;p.absarc(Math.cos(a)*.68,Math.sin(a)*.68,.17,0,Math.PI*2,true);s.holes.push(p);}
  const m=sh(new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.16,bevelEnabled:true,bevelSize:.015,bevelThickness:.015,bevelSegments:2,curveSegments:72}),std(cols[i],{metalness:.65,roughness:.32})));m.position.z=-.08;const w=new THREE.Group();w.position.z=WZ[i];w.add(m,cyl(.24,.24,M.steel,0,0,0,'z'));
  if(i<2)w.add(cyl(.05,.36,M.white,-.42,0,-.24,'z'));if(i>0)w.add(cyl(.05,.30,M.white,0,-.42,.20,'z'));g.add(w);wheels.push(w);}
 const sp=cyl(.12,3.0,M.steel,0,0,.35,'z');g.add(sp);const dial=makeDial(.80);dial.position.z=1.95;g.add(dial);
 // Riegel: Stab über allen Scheiben, an einem Hebel mit Drehpunkt rechts
 const F=new THREE.Group();F.position.set(2.0,1.62,0);const bar=box(.19,.34,1.78,std(0xffffff,{metalness:.5,roughness:.3,emissive:0xffffff,emissiveIntensity:.12}),-2.0,-.18,0,.03);F.add(bar,box(2.0,.16,.16,M.steel,-1.0,.06,-.82,.03),cyl(.14,.5,M.iron,0,.06,-.82,'z'));g.add(F);const post=box(.2,3.2,.2,M.iron,2.0,.05,-1.05,.03);g.add(post);
 const base=box(3.6,.16,2.8,M.dark,.4,-1.62,-.1,.05);g.add(base);for(const z of[-1.15,1.2])g.add(box(.24,1.6,.12,M.iron,0,-.85,z,.02));
 g.userData={wheels,dial,F,bar,set(a,drop=0,dialA=a[0]){wheels.forEach((w,i)=>w.rotation.z=a[i]-FIN[i]);dial.userData.rot.rotation.z=dialA;F.rotation.z=.175*drop;F.position.y=1.62;}};return g;}
// Mitnehmer: Scheibe i zieht Scheibe i+1 erst nach P rad Spiel mit. Ziele = Drehrad-Winkel der drei Schritte
export const P=2.0,ST=[11,3.2,6.6];
export function wheelsAt(q){let a=[0,0,0];const mv=v=>{a[0]=v;a[1]=cl(a[1],a[0]-P,a[0]+P);a[2]=cl(a[2],a[1]-P,a[1]+P);};let from=0;for(let i=0;i<3;i++){const f=cl(q-i);if(f<=0)break;mv(lerp(from,ST[i],f));from=ST[i];}return a;}
export const FIN=wheelsAt(3);
export {THREE};
