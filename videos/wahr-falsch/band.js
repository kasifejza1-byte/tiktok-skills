// Riesiges Laufband für das Flugzeug (Oberkante y=TOP, läuft nach −x)
import {THREE,M as P,box,cyl,std} from './plane.js';
export const TOP=1.0,BL=10.4,BB=3.0;
export function makeBand(){const g=new THREE.Group(),c=document.createElement('canvas');c.width=512;c.height=512;const q=c.getContext('2d');q.fillStyle='#3a414c';q.fillRect(0,0,512,512);for(let i=0;i<500;i++){q.fillStyle=`rgba(255,255,255,${.03*Math.abs(Math.sin(i*9.7))})`;q.fillRect(Math.abs(Math.sin(i*12.9))*512,Math.abs(Math.sin(i*78.2))*512,40,3);}
 q.strokeStyle='#f2b33d';q.lineWidth=52;q.lineJoin='miter';q.beginPath();q.moveTo(330,90);q.lineTo(180,256);q.lineTo(330,422);q.stroke();q.fillStyle='#1d2127';q.fillRect(0,0,16,512);
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(BL/2.2,1);t.anisotropy=8;t.colorSpace=THREE.SRGBColorSpace;const m=new THREE.MeshStandardMaterial({map:t,roughness:.75,metalness:0});
 const top=new THREE.Mesh(new THREE.PlaneGeometry(BL,BB),m);top.rotation.x=-Math.PI/2;top.position.y=TOP;top.receiveShadow=true;g.add(top);
 const dk=std(0x23272e,{roughness:.75,metalness:0}),bl=std(0x1f6fe0,{roughness:.4,metalness:.3}),R=[];g.add(box(BL,.62,BB,dk,0,TOP-.325,0,.01));
 for(const s of[-1,1]){const r=new THREE.Group();r.add(cyl(.32,BB,dk,0,0,0,'z'));for(let i=0;i<6;i++){const a=i*Math.PI/3;r.add(box(.07,.07,BB+.01,P.yel||std(0xf2b33d),Math.cos(a)*.29,Math.sin(a)*.29,0,.005));}r.position.set(s*BL/2,TOP-.32,0);g.add(r);R.push(r);
  g.add(box(BL+1.1,.42,.34,bl,0,TOP-.30,s*(BB/2+.22),.08),box(BL+1.1,.06,.36,std(0xffffff,{roughness:.4}),0,TOP-.07,s*(BB/2+.22),.02));for(const x of[-4.4,-1.5,1.5,4.4])g.add(box(.5,.55,.5,P.iron,x,.27,s*(BB/2+.15),.05));}
 g.userData.set=w=>{t.offset.x=(w/2.2)%1;for(const r of R)r.rotation.z=w/.32;};return g;}
