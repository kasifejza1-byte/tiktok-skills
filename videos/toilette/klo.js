// Vakuum-Toilette (zum Aufschneiden), Klo zu Hause, Sammeltank mit Pumpe, Servicewagen, blaues Eis. 1 Einheit = 1 m, Vorderseite = +z
import {THREE,M as P,box,cyl,std,lerp,cl} from './plane.js';
const V=(a,b,c)=>new THREE.Vector3(a,b,c),TAU=Math.PI*2,sh=m=>{m.castShadow=m.receiveShadow=true;return m;};
const DS=THREE.DoubleSide;
export const CLIP=new THREE.Plane(V(0,0,-1),99); // z<=constant bleibt sichtbar
const cm=(c,o)=>std(c,{side:DS,clippingPlanes:[CLIP],clipShadows:false,...o});
const lathe=(p,mat,n=72)=>sh(new THREE.Mesh(new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(...q)),n),mat));
const INN=[[.215,.445],[.205,.43],[.185,.36],[.145,.27],[.095,.19],[.062,.14],[.055,.10]],OUT=[[.075,.10],[.084,.14],[.118,.18],[.170,.255],[.212,.35],[.235,.43],[.235,.445]];
const PR=.055,PO=.075;
export const PFAD=new THREE.CatmullRomCurve3([V(0,.05,0),V(0,-.06,0),V(-.02,-.14,0),V(-.10,-.20,0),V(-.24,-.215,0),V(-.6,-.215,0),V(-1.3,-.215,0),V(-2.2,-.215,0)],false,'catmullrom',.4);
// Querschnittsband entlang der Rohrwand (gelbe Schnittfläche)
const band=(a,b,mat)=>{const s=new THREE.Shape();a.forEach((q,i)=>i?s.lineTo(...q):s.moveTo(...q));b.slice().reverse().forEach(q=>s.lineTo(...q));return new THREE.Mesh(new THREE.ShapeGeometry(s),mat);};
export function makeKlo(){const g=new THREE.Group(),cutG=new THREE.Group(),hull=new THREE.Group();g.add(cutG,hull);
 const steel=cm(0xc4ced8,{metalness:.72,roughness:.26}),out=cm(0x8794a3,{metalness:.5,roughness:.45}),sec=std(0xf2b33d,{roughness:.5,metalness:.1,side:DS,emissive:0xf2b33d,emissiveIntensity:.18});
 g.add(lathe(INN,steel));cutG.add(lathe(OUT,out));
 const seat=cm(0xf2f5f9,{roughness:.35,metalness:.05});g.add(lathe([[.165,.452],[.17,.478],[.20,.490],[.235,.486],[.255,.468],[.255,.452],[.165,.452]],seat));
 // Ventilblock + Klappe
 const block=cm(0x2c6fd1,{roughness:.45,metalness:.3});cutG.add(lathe([[PR,.10],[.13,.10],[.13,.045],[PR,.045]],block));
 const flap=new THREE.Group();const fl=sh(new THREE.Mesh(new THREE.CylinderGeometry(.068,.068,.018,40),std(0xe0342a,{roughness:.4,metalness:.2,emissive:0xe0342a,emissiveIntensity:.25})));fl.position.x=0;flap.add(fl);flap.position.set(.06,.072,0);fl.position.x=-.06;g.add(flap);
 // Rohr
 const tube=(r,mat)=>sh(new THREE.Mesh(new THREE.TubeGeometry(PFAD,140,r,32),mat));cutG.add(tube(PR,cm(0x2b3644,{metalness:.3,roughness:.6})),tube(PO,cm(0x9fb0c2,{metalness:.7,roughness:.35})));
 // Schnittflächen
 const L=[],R=[],L2=[],R2=[];for(let i=0;i<=90;i++){const p=PFAD.getPointAt(i/90),t=PFAD.getTangentAt(i/90),n=[-t.y,t.x];L.push([p.x+n[0]*PR,p.y+n[1]*PR]);L2.push([p.x+n[0]*PO,p.y+n[1]*PO]);R.push([p.x-n[0]*PR,p.y-n[1]*PR]);R2.push([p.x-n[0]*PO,p.y-n[1]*PO]);}
 const face=new THREE.Group();face.add(band(L,L2,sec),band(R,R2,sec));for(const s of[-1,1]){const m=a=>a.map(q=>[q[0]*s,q[1]]);face.add(band(m(INN),m(OUT.slice().reverse()),sec));const b=new THREE.Mesh(new THREE.PlaneGeometry(.13-PR,.055),std(0x5b9bf0,{side:DS,roughness:.5}));b.position.set(s*(.13+PR)/2,.0725,0);face.add(b);}face.position.z=.001;cutG.add(face);
 // Gehäuse, Deckel, Brille, Taster
 const wm=std(0xe9edf2,{roughness:.45,metalness:.05}),gm=std(0x8e9aa8,{roughness:.6});{const s=new THREE.Shape();s.moveTo(-.34,-.34);s.lineTo(.34,-.34);s.lineTo(.34,.12);s.quadraticCurveTo(.32,.33,0,.34);s.quadraticCurveTo(-.32,.33,-.34,.12);s.lineTo(-.34,-.34);const h=new THREE.Path();h.absarc(0,0,.236,0,TAU,true);s.holes.push(h);const m=sh(new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.43,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:3,curveSegments:40}),wm));m.rotation.x=-Math.PI/2;m.scale.y=-1;m.position.y=.012;m.material.side=DS;hull.add(m);}
 const lid=new THREE.Group();const ld=sh(new THREE.Mesh(new THREE.CylinderGeometry(.255,.255,.022,56),wm));ld.position.z=.25;lid.add(ld);lid.position.set(0,.49,-.27);lid.rotation.x=-1.72;g.add(lid);
 const pan=new THREE.Group();pan.add(box(.20,.24,.03,std(0x3a4756,{roughness:.5,metalness:.4}),0,0,0,.02));const bt=cyl(.062,.035,std(0x2f8fff,{roughness:.35,emissive:0x2f8fff,emissiveIntensity:.5}),0,.01,.03,'z');pan.add(cyl(.075,.02,P.alu,0,.01,.016,'z'),bt);pan.position.set(.46,.92,-.33);g.add(pan);
 g.userData={hull,cutG,lid,pan,knopf:()=>pan.localToWorld(V(0,.01,.05)),set({cut=0,open=0,press=0,glow=0}={}){cutG.visible=!!cut;hull.visible=!cut;lid.visible=true;CLIP.constant=cut?g.position.z+.0005:99;flap.rotation.z=-1.45*open;fl.material.emissiveIntensity=.25+.5*glow;bt.position.z=.03-.016*press;bt.material.emissiveIntensity=.5+1.3*press;}};return g;}
// Kabäuschen: Rückwand, Seitenwand, Boden, Spiegel, Papierrolle
export function makeKabine(){const g=new THREE.Group(),w=std(0xdfe6ee,{roughness:.55}),w2=std(0xc6d0dc,{roughness:.6}),fl=std(0x33415a,{roughness:.8});g.add(box(3.0,2.4,.06,w,0,1.2,-.42,0),box(.06,2.4,2.2,w2,-.86,1.2,.66,0),box(.06,2.4,2.2,w2,.98,1.2,.66,0),box(3.0,.06,2.6,fl,0,-.03,.6,0),box(3.0,.05,.03,P.blue,0,1.34,-.38,0));
 const mi=sh(new THREE.Mesh(new THREE.PlaneGeometry(.95,.72),std(0xb9d4ee,{metalness:.95,roughness:.06})));mi.position.set(-.18,1.86,-.385);g.add(box(1.0,.77,.02,P.alu,-.18,1.86,-.395,.02),mi);
 const em=new THREE.Mesh(new THREE.BoxGeometry(1.0,.05,.06),new THREE.MeshBasicMaterial({color:0xfff6e2}));em.position.set(-.18,2.31,-.36);g.add(em);
 const r=new THREE.Group();const ro=cyl(.085,.13,std(0xfbfbf8,{roughness:.95,metalness:0}),0,0,0,'z',.085,36);r.add(ro,cyl(.022,.135,P.dark,0,0,0,'z'));const sh1=box(.13,.20,.004,std(0xfbfbf8,{roughness:.95,metalness:0}),0,-.10,.02,0);sh1.rotation.y=Math.PI/2;sh1.position.set(.085,-.10,0);r.add(sh1);r.rotation.y=Math.PI/2;r.position.set(-.76,.80,.02);g.add(r);return g;}
// Klo zu Hause
export function makeHaus(){const g=new THREE.Group(),c=std(0xf7f9fc,{roughness:.16,metalness:.02,side:DS});const b=lathe([[.20,0],[.17,.05],[.14,.16],[.17,.27],[.225,.37],[.235,.41],[.19,.41],[.165,.33],[.11,.24],[.05,.20],[0,.195]],c);b.scale.z=1.28;g.add(b);
 const s=lathe([[.16,.412],[.165,.432],[.235,.436],[.25,.42],[.16,.412]],c);s.scale.z=1.25;g.add(s);g.add(box(.50,.42,.20,c,0,.62,-.38,.04),box(.53,.045,.23,c,0,.85,-.38,.02),cyl(.045,.02,P.alu,0,.88,-.38),box(.22,.34,.16,c,0,.22,-.28,.04));
 const ld=sh(new THREE.Mesh(new THREE.CylinderGeometry(.245,.245,.022,48),c));ld.scale.z=1.25;ld.rotation.x=-Math.PI/2+1.4+Math.PI/2;ld.position.set(0,.70,-.245);ld.rotation.x=1.45;g.add(ld);
 const wa=new THREE.Mesh(new THREE.CircleGeometry(1,60),std(0x2f9bea,{roughness:.08,metalness:.1,transparent:true,opacity:.85}));wa.rotation.x=-Math.PI/2;g.add(wa);
 g.userData={set(l){const y=lerp(.24,.345,l),r=lerp(.10,.172,l);wa.position.y=y;wa.scale.set(r,r*1.27,1);return y;}};return g;}
// Sammeltank, seitlich offen, Achse x, mit Pumpe oben
export function makeTank(){const g=new THREE.Group(),st=std(0xaebac7,{metalness:.75,roughness:.3,side:DS}),L=2.0,r=.62;const a=sh(new THREE.Mesh(new THREE.CylinderGeometry(r,r,L,64,1,true,Math.PI*.29+.25,Math.PI*1.42),st));a.rotation.z=Math.PI/2;g.add(a);
 for(const s of[-1,1]){const d=sh(new THREE.Mesh(new THREE.SphereGeometry(r,48,20,0,TAU,0,Math.PI/2),st));d.scale.y=.35;d.rotation.z=-s*Math.PI/2;d.position.x=s*L/2;g.add(d);const t=sh(new THREE.Mesh(new THREE.TorusGeometry(r,.03,12,64),P.yel));t.rotation.y=Math.PI/2;t.position.x=s*L/2;g.add(t);}
 const gl=new THREE.Mesh(new THREE.CylinderGeometry(r*.995,r*.995,L,64,1,true),std(0x9fd0ff,{transparent:true,opacity:.13,roughness:.05,metalness:.2,depthWrite:false}));gl.rotation.z=Math.PI/2;g.add(gl);
 const lq=std(0x2b7fe0,{roughness:.15,transparent:true,opacity:.9,side:DS});let fill=null,last=-1;const mk=l=>{if(Math.abs(l-last)<.004)return;last=l;if(fill){g.remove(fill);fill.geometry.dispose();}const h=lerp(-r,r,l)*.97,R=r*.97,x0=Math.sqrt(Math.max(0,R*R-h*h)),s=new THREE.Shape(),a0=Math.atan2(h,x0),a1=Math.PI-a0;s.moveTo(x0,h);s.absarc(0,0,R,a0,a1-TAU,true);s.lineTo(x0,h);fill=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:L*.99,bevelEnabled:false,curveSegments:40}),lq);fill.rotation.y=Math.PI/2;fill.position.x=-L*.495;g.add(fill);};
 for(const s of[-.6,.6])g.add(box(.14,.5,1.0,P.iron,s,-.78,0,.03));
 const pu=new THREE.Group();pu.add(cyl(.24,.40,P.blue,0,0,0,'x',.24,40));const ro=new THREE.Group();for(let i=0;i<7;i++){const b=box(.02,.17,.07,P.white,0,.095,0,.01),h=new THREE.Group();b.rotation.y=.6;h.add(b);h.rotation.x=i/7*TAU;ro.add(h);}ro.add(cyl(.05,.08,P.yel,0,0,0,'x'));ro.position.x=.235;pu.add(cyl(.215,.02,P.dark,.20,0,0,'x',.215,40),ro,cyl(.06,.44,P.alu,-.05,-.40,0),cyl(.05,.5,P.alu,-.42,0,0,'x'));pu.position.set(-.35,1.05,0);g.add(pu);
 g.add(cyl(.075,1.5,P.alu,1.60,.18,0,'x'),cyl(.10,.05,P.yel,1.12,.18,0,'x'));
 g.userData={pu,set(l,a=0){mk(l);ro.rotation.x=a;}};g.userData.set(.3);return g;}
// Servicewagen (Flugzeug-Maßstab: 1 Einheit ≈ 5 m), Front +x
export function makeWagen(){const g=new THREE.Group(),y=std(0xf2b33d,{roughness:.4,metalness:.15}),bl=std(0x2c6fd1,{roughness:.35,metalness:.3}),gs=std(0x16202e,{roughness:.1,metalness:.5});g.add(box(1.30,.05,.40,P.dark,0,.13,0,.01),box(.34,.34,.40,y,.46,.33,0,.05),box(.02,.15,.34,gs,.632,.38,0,.005),box(.20,.14,.41,gs,.48,.39,0,.02),box(.02,.04,.36,P.white,.635,.22,0,.005));
 g.add(cyl(.19,.78,bl,-.18,.36,0,'x',.19,40));for(const X of[-.57,-.18,.21]){const t=sh(new THREE.Mesh(new THREE.TorusGeometry(.192,.012,8,40),P.alu));t.rotation.y=Math.PI/2;t.position.set(X,.36,0);g.add(t);}
 const wh=[];for(const X of[-.42,.44])for(const z of[-.19,.19]){const w=new THREE.Group();w.add(cyl(.095,.07,P.rubber,0,0,0,'z',.095,28),cyl(.05,.075,P.alu,0,0,0,'z',.05,18));w.position.set(X,.095,z);g.add(w);wh.push(w);}
 const em=new THREE.MeshBasicMaterial({color:0xff9a1f});const la=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.05,16),em);la.position.set(.44,.53,0);g.add(la);g.userData={wh,lampe:la,set(a){wh.forEach(w=>w.rotation.z=-a/.095);}};return g;}
// Blaues Eis: wächst am Rumpf
export function makeEis(){const g=new THREE.Group(),m=new THREE.MeshPhysicalMaterial({color:0x39a8ff,roughness:.12,metalness:.0,clearcoat:1,emissive:0x0f62c8,emissiveIntensity:.45,flatShading:true});const rn=n=>{const s=Math.sin(n*91.7+13.3)*43758.5;return s-Math.floor(s);};const it=[];for(let i=0;i<26;i++){const q=sh(new THREE.Mesh(i%3?new THREE.ConeGeometry(.045,.20+.14*rn(i),6):new THREE.IcosahedronGeometry(.085,0),m));q.position.set((rn(i*3)-.5)*.42,-.04-.05*rn(i*5),(rn(i*7)-.5)*.20);if(i%3)q.rotation.set(Math.PI+(rn(i)-.5)*.5,0,.35+(rn(i*2)-.5)*.5);it.push(q);g.add(q);}g.userData={set(p){it.forEach((q,i)=>q.scale.setScalar(Math.max(.001,cl(p*1.8-rn(i*11)*.8))));}};return g;}
