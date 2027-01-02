// Crashtest-Dummy, Airbag (CPU-verformt), zerlegbares Lenkrad. Auto fährt nach +x
import {THREE,box,cyl,std,M} from './car.js';
import {makeMan} from './cabin.js';
const V=(a,b,c)=>new THREE.Vector3(a,b,c),lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const sh=m=>{m.castShadow=m.receiveShadow=true;return m;};
const AMB=std(0xf0a01c,{roughness:.55,metalness:.05}),JOI=std(0x23272e,{roughness:.6}),TRO=std(0xf0a01c,{roughness:.6,metalness:.05});
const tgt=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#fff';g.beginPath();g.arc(128,128,126,0,7);g.fill();g.fillStyle='#111';for(const a of[0,Math.PI]){g.beginPath();g.moveTo(128,128);g.arc(128,128,112,a,a+Math.PI/2);g.fill();}g.lineWidth=12;g.strokeStyle='#111';g.beginPath();g.arc(128,128,118,0,7);g.stroke();const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return new THREE.MeshStandardMaterial({map:t,roughness:.6,transparent:true,polygonOffset:true,polygonOffsetFactor:-2});})();
export function makeDummy(){const g=new THREE.Group(),m=makeMan(),p=m.userData.p;m.rotation.y=-Math.PI/2;m.scale.setScalar(.80);g.add(m);
 m.traverse(o=>{if(o.isMesh)o.material=AMB;});for(const s of['L','R'])for(const n of['el','kn','sh'])p[n+s].material=JOI;for(const s of['L','R'])p['fo'+s].material=JOI;
 const h=p.h;h.children[1].material=AMB;h.add(sh(new THREE.Mesh(new THREE.TorusGeometry(.137,.008,10,40),JOI)));h.children.at(-1).rotation.x=Math.PI/2;h.children.at(-1).scale.set(.98,1.05,1);
 for(const s of[-1,1]){const d=new THREE.Mesh(new THREE.CircleGeometry(.062,32),tgt);d.position.set(s*.146,.035,.01);d.rotation.y=s*Math.PI/2;h.add(d);const e=new THREE.Mesh(new THREE.SphereGeometry(.019,16,12),JOI);e.position.set(s*.05,.02,-.128);h.add(e);}
 const ct=new THREE.Mesh(new THREE.CircleGeometry(.075,32),tgt);ct.position.set(0,.36,-.147);ct.rotation.y=Math.PI;p.t.add(ct);
 const be=std(0x1f2f52,{roughness:.8,metalness:0,side:THREE.DoubleSide}),belt=new THREE.Group();const st=pts=>{const c=new THREE.CatmullRomCurve3(pts.map(q=>V(...q))),N=30,P=[],id=[];for(let i=0;i<=N;i++){const q=c.getPointAt(i/N),t=c.getTangentAt(i/N),n=V(q.x,0,q.z).normalize(),w=V().crossVectors(t,n).normalize().multiplyScalar(.026);P.push(q.x+w.x,q.y+w.y,q.z+w.z,q.x-w.x,q.y-w.y,q.z-w.z);if(i<N)id.push(2*i,2*i+1,2*i+2,2*i+1,2*i+3,2*i+2);}const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute(P,3));ge.setIndex(id);ge.computeVertexNormals();return sh(new THREE.Mesh(ge,be));};
 belt.add(st([[-.16,.58,.09],[-.15,.54,-.04],[-.10,.44,-.142],[0,.33,-.160],[.09,.18,-.158],[.165,.07,-.09],[.19,.02,0]]),st([[-.20,.03,0],[-.16,.05,-.10],[0,.06,-.165],[.16,.05,-.10],[.20,.03,0]]));p.t.add(belt);
 // dx: Oberkörper nach vorn (0..1), sitzt auf Sitz bei x0
 g.userData={p,belt,be,head:h,sit({fw=0,hL,hR,fL,fR,nod=0,hip=V(0,.70,.05),los=0}={}){const lean=lerp(.30,-.42,fw),z=lerp(-.40,-.34,cl(fw*1.5));m.userData.pose({hip:V(hip.x,hip.y,hip.z-.08*cl(fw)),lean,nod:nod-.30*fw,hL:hL||V(-.21,1.12-.25*los,z+.12*los),hR:hR||V(.21,1.12-.25*los,z+.12*los),fL:fL||V(-.12,.32,-.78),fR:fR||V(.12,.32,-.78)});}};return g;}
/* Airbag: Mitte der Rückseite im Ursprung, öffnet sich nach −x. a = Füllung 0..1, heads = Kugeln in lokalen Koordinaten, die ihn eindrücken */
export function makeBag(){const g=new THREE.Group(),geo=new THREE.SphereGeometry(1,72,48),B=geo.attributes.position.array.slice();const mat=std(0xf4f1e9,{roughness:.92,metalness:0,side:THREE.DoubleSide});const m=sh(new THREE.Mesh(geo,mat));m.frustumCulled=false;g.add(m);
 const seamP=[];const seam=new THREE.Mesh(new THREE.TorusGeometry(1,.006,8,90),std(0xcfc8b8,{roughness:.9}));seam.rotation.y=Math.PI/2;g.add(seam);
 const ho=[-1,1].map(s=>{const r=new THREE.Group();r.add(new THREE.Mesh(new THREE.CircleGeometry(.036,28),new THREE.MeshBasicMaterial({color:0x14171d,side:THREE.DoubleSide})),new THREE.Mesh(new THREE.TorusGeometry(.039,.007,10,30),std(0xc2402f,{roughness:.8})));r.rotation.y=Math.PI/2;g.add(r);return r;});
 const T=.34,RR=.34;const prof=(x,y,z)=>x;
 g.userData={mat,m,ho,seam,set(a,{t=0,balls=[],lim=0}={}){const p=geo.attributes.position.array,r=RR*Math.pow(cl(a),.55),th=T*Math.pow(cl(a),.9)*(1-.0*lim),wr=(1-cl(a))*.16+.035*lim+.006;
   for(let i=0;i<p.length;i+=3){const X=B[i],Y=B[i+1],Z=B[i+2],an=Math.atan2(Z,Y);const w=1+wr*(Math.sin(an*7+X*5+t*9)*.5+Math.sin(an*12-X*9+t*6)*.5);let x=-(th*.5)+X*th*.5*(1+.15*(1-X*X)),y=Y*r*w-lim*.10*(1-X)*.5*(1+Y*0),z=Z*r*w;
    for(const [bx,by,bz,br] of balls){const dx=x-bx,dy=y-by,dz=z-bz,d=Math.hypot(dx,dy,dz);if(d<br&&X<.3){const q=Math.hypot(dy,dz);const inn=Math.sqrt(Math.max(0,br*br-q*q));x=Math.max(x,Math.min(-.02,bx+inn));}}
    p[i]=x;p[i+1]=y;p[i+2]=z;}
   geo.attributes.position.needsUpdate=true;geo.computeVertexNormals();seam.scale.setScalar(Math.max(.001,r*1.0));seam.position.x=-th*.5;seam.visible=a>.9&&lim<.05&&!balls.length;ho.forEach((h,i)=>{const s=i?1:-1;h.visible=a>.6;h.position.set(-th*.5+Math.sqrt(1-.5*.5-.06)*th*.5*1.03+.004,.17*(r/RR),s*.17*(r/RR));});g.visible=a>.01;}};return g;}
/* Lenkrad groß, zerlegbar entlang x (Fahrer bei −x): e = Explosion 0..1 */
export function makeSteer(){const g=new THREE.Group(),P={};const A=(n,...o)=>{const q=new THREE.Group();q.add(...o);g.add(q);return P[n]=q;};const ax=(r,h,mat,x=0,r2=r,n=48)=>cyl(r,h,mat,x,0,0,'x',r2,n);
 const ring=sh(new THREE.Mesh(new THREE.TorusGeometry(1,.095,20,80),M.black));ring.rotation.y=Math.PI/2;const sp=[0,1,2].map(i=>{const a=[Math.PI,0,-Math.PI/2][i];const b=box(.07,.20,.66,M.dark,.02,Math.sin(a)*.68,Math.cos(a)*.68,.03);b.rotation.x=-a;return b;});A('ring',ring,...sp,ax(.40,.10,M.dark,.06));
 const gen=std(0xc9d2da,{metalness:.85,roughness:.3});const ho=[];for(let i=0;i<18;i++){const a=i/18*6.283;ho.push(cyl(.020,.02,M.black,-.03,Math.cos(a)*.262,Math.sin(a)*.262,'z'));ho.at(-1).rotation.set(a,0,0);}
 const ig=cyl(.05,.16,std(0x2f86ff,{roughness:.4}),.17,0,0,'x');A('gen',ax(.26,.17,gen,-.02),ax(.33,.03,gen,.05),ax(.20,.03,M.gold,-.115),...ho,ig);
 const fab=std(0xf4f1e9,{roughness:.95,metalness:0}),fo=[];for(let i=0;i<7;i++)fo.push(box(.030,.60-.02*(i%2),.62-.03*(i%2),i%2?std(0xe2dccd,{roughness:.95,metalness:0}):fab,-.02-i*.032,0,0,.014));A('bag',...fo);
 const cov=box(.10,.66,.68,std(0x2b313b,{roughness:.55}),-.02,0,0,.045),ln=box(.006,.60,.012,std(0x0b0d11),-.073,0,0,0),lo=cyl(.10,.01,M.alu,-.075,0,0,'x');A('cov',cov,ln,lo);
 g.userData={P,set(e){P.ring.position.x=.32*e;P.gen.position.x=-.10*e;P.bag.position.x=-.14-.66*e;P.cov.position.x=-.38-1.30*e;}};g.userData.set(0);return g;}
/* Wand */
export function makeWall(){const g=new THREE.Group();g.add(box(1.0,2.6,4.4,std(0x8f98a5,{roughness:.9,metalness:0}),.5,1.3,0,.03));for(let i=0;i<6;i++){const b=box(.02,.34,.74,i%2?std(0xf2b33d,{roughness:.7}):std(0x15181e,{roughness:.7}),-.005,1.95,-1.85+i*.74,0);g.add(b);const c=b.clone();c.position.y=.32;g.add(c);}return g;}
export {THREE};
