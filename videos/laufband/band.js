// Riesiges Laufband für das Flugzeug (Oberkante y=TOP, läuft nach −x)
import {THREE,M as P,box,cyl,std} from './plane.js';
export const TOP=1.0,BB=3.0;
export function makeBand(BL=10.4){const g=new THREE.Group(),c=document.createElement('canvas');c.width=512;c.height=512;const q=c.getContext('2d');q.fillStyle='#3a414c';q.fillRect(0,0,512,512);for(let i=0;i<500;i++){q.fillStyle=`rgba(255,255,255,${.03*Math.abs(Math.sin(i*9.7))})`;q.fillRect(Math.abs(Math.sin(i*12.9))*512,Math.abs(Math.sin(i*78.2))*512,40,3);}
 q.strokeStyle='#f2b33d';q.lineWidth=52;q.lineJoin='miter';q.beginPath();q.moveTo(330,90);q.lineTo(180,256);q.lineTo(330,422);q.stroke();q.fillStyle='#1d2127';q.fillRect(0,0,16,512);
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(BL/2.2,1);t.anisotropy=8;t.colorSpace=THREE.SRGBColorSpace;const m=new THREE.MeshStandardMaterial({map:t,roughness:.75,metalness:0});
 const top=new THREE.Mesh(new THREE.PlaneGeometry(BL,BB),m);top.rotation.x=-Math.PI/2;top.position.y=TOP;top.receiveShadow=true;g.add(top);
 const dk=std(0x23272e,{roughness:.75,metalness:0}),bl=std(0x1f6fe0,{roughness:.4,metalness:.3}),R=[];g.add(box(BL,.62,BB,dk,0,TOP-.325,0,.01));
 for(const s of[-1,1]){const r=new THREE.Group();r.add(cyl(.32,BB,dk,0,0,0,'z'));for(let i=0;i<6;i++){const a=i*Math.PI/3;r.add(box(.07,.07,BB+.01,P.yel||std(0xf2b33d),Math.cos(a)*.29,Math.sin(a)*.29,0,.005));}r.position.set(s*BL/2,TOP-.32,0);g.add(r);R.push(r);
  g.add(box(BL+1.1,.42,.34,bl,0,TOP-.30,s*(BB/2+.22),.08),box(BL+1.1,.06,.36,std(0xffffff,{roughness:.4}),0,TOP-.07,s*(BB/2+.22),.02));for(let x=-BL/2+.8;x<BL/2;x+=2.93)g.add(box(.5,.55,.5,P.iron,x,.27,s*(BB/2+.15),.05));}
 g.userData.set=w=>{t.offset.x=(w/2.2)%1;for(const r of R)r.rotation.z=w/.32;};return g;}

// kleines Propellerflugzeug, Nase +x, Räder auf y=0
export function makeKlein(){const g=new THREE.Group(),rot=std(0xe0342a,{roughness:.4}),ws=std(0xf3f5f8,{roughness:.4}),gl=std(0x16344f,{roughness:.1,metalness:.4}),dk=P.dark;
 g.add(cyl(.30,1.3,rot,.25,.78,0,'x',.30),cyl(.30,1.9,rot,-1.35,.80,0,'x',.09),cyl(.22,.3,ws,1.02,.78,0,'x',.30),box(.75,.34,.50,gl,.25,1.12,0,.10),box(.72,.07,4.6,ws,.28,1.34,0,.03),box(.16,.075,4.6,rot,.58,1.345,0,.03),box(.46,.05,1.5,ws,-2.1,.86,0,.02),box(.5,.62,.05,rot,-2.12,1.16,0,.02));
 for(const s of[-1,1]){const st=cyl(.022,1.05,P.steel,.28,1.02,s*.62);st.rotation.x=s*-.95;g.add(st);}
 const W=[];for(const [x,z,r] of[[.05,.48,.17],[.05,-.48,.17],[.95,0,.13]]){const w=new THREE.Group();w.add(cyl(r,.10,P.rubber,0,0,0,'z'),cyl(r*.5,.11,ws,0,0,0,'z'),box(r*.9,.03,.115,dk,0,0,0,0));w.position.set(x,r,z);g.add(w,box(.05,.55-r,.05,P.steel,x,r+(.55-r)/2,z*.75,.01));W.push([w,r]);}
 const pr=new THREE.Group();pr.add(box(.04,1.15,.10,dk,0,0,0,.02),cyl(.07,.16,ws,.03,0,0,'x',.02));pr.position.set(1.2,.78,0);g.add(pr);g.userData={pr,roll(d){for(const [w,r] of W)w.rotation.z=-d/r;}};return g;}
// Rollschuhe, Füße der Figur auf y=.13
export function makeSkates(){const R=[],mk=()=>{const g=new THREE.Group();g.add(box(.12,.05,.32,std(0xe0342a,{roughness:.4}),0,.105,-.05,.02));for(const x of[-.045,.045])for(const z of[-.16,.06]){const w=new THREE.Group();w.add(cyl(.045,.035,std(0xf2b33d,{roughness:.5}),0,0,0,'x'),box(.037,.07,.014,P.dark,0,0,0,0));w.position.set(x,.045,z);g.add(w);R.push(w);}return g;};return {l:mk(),r:mk(),roll(d){R.forEach(w=>w.rotation.x=-d/.045);}};}
