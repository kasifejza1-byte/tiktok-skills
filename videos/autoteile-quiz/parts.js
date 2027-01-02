// Quiz-Teile: Bremsscheibe, Zündkerze, Nockenwelle mit Ventilen, Wabenkörper (Kat)
import {THREE,box,cyl,std,M} from './car.js';
const TAU=Math.PI*2,V2=(a,b)=>new THREE.Vector2(a,b),sh=m=>{m.castShadow=m.receiveShadow=true;return m;};
const lathe=(p,m,n=72)=>sh(new THREE.Mesh(new THREE.LatheGeometry(p.map(q=>V2(...q)),n),m));
function rings(){const c=document.createElement('canvas');c.width=c.height=2048;const g=c.getContext('2d');g.fillStyle='#b4b4b4';g.fillRect(0,0,2048,2048);g.translate(1024,1024);for(let r=300;r<1030;r+=1.5){const s=Math.sin(r*127.1)*43758.5,v=s-Math.floor(s);g.strokeStyle=`rgba(${v>.5?'255,255,255':'40,40,40'},${.10+.20*Math.abs(v-.5)})`;g.lineWidth=1.5;g.beginPath();g.arc(0,0,r,0,7);g.stroke();}const t=new THREE.CanvasTexture(c);t.anisotropy=8;return t;}
/* Bremsscheibe, Achse z, Radius 1 */
export function makeDisc(){const g=new THREE.Group(),rot=new THREE.Group(),t=rings();t.repeat.set(.5,.5);t.offset.set(.5,.5);
 const face=std(0xb9c2cb,{metalness:.9,roughness:.55,roughnessMap:t,map:t,emissive:0xff3a08,emissiveIntensity:0}),hatM=std(0x59626c,{metalness:.7,roughness:.5});
 const s=new THREE.Shape();s.absarc(0,0,1,0,TAU);const hp=(x,y,r)=>{const p=new THREE.Path();p.absarc(x,y,r,0,TAU,true);s.holes.push(p);};hp(0,0,.56);for(let i=0;i<20;i++)for(let j=0;j<3;j++){const a=i/20*TAU+j*.10,r=.66+j*.125;hp(Math.cos(a)*r,Math.sin(a)*r,.024);}
 const geo=new THREE.ExtrudeGeometry(s,{depth:.055,bevelEnabled:true,bevelSize:.006,bevelThickness:.006,bevelSegments:2,curveSegments:96});
 for(const z of[.045,-.10]){const m=sh(new THREE.Mesh(geo,face));m.position.z=z;rot.add(m);}
 for(let i=0;i<48;i++){const b=box(.36,.018,.10,face,0,0,0,0),a=i/48*TAU;b.position.set(Math.cos(a)*.78,Math.sin(a)*.78,0);b.rotation.z=a+.25;rot.add(b);}
 const hs=new THREE.Shape();hs.absarc(0,0,.50,0,TAU);const hh=(x,y,r)=>{const p=new THREE.Path();p.absarc(x,y,r,0,TAU,true);hs.holes.push(p);};hh(0,0,.17);for(let i=0;i<5;i++)hh(Math.cos(i/5*TAU)*.32,Math.sin(i/5*TAU)*.32,.05);
 const top=sh(new THREE.Mesh(new THREE.ExtrudeGeometry(hs,{depth:.05,bevelEnabled:true,bevelSize:.015,bevelThickness:.015,curveSegments:64}),hatM));top.position.z=.30;
 const w=lathe([[.57,.03],[.57,.09],[.53,.12],[.515,.34],[.47,.34],[.49,.06],[.57,.03]],hatM);w.rotation.x=Math.PI/2;rot.add(top,w);g.add(rot);
 const cal=new THREE.Group(),r=M.brake,cs=new THREE.Shape();cs.absarc(0,0,1.10,-.42,.42,false);cs.absarc(0,0,.60,.34,-.34,true);cs.closePath();
 for(const z of[.13,-.34]){const m=sh(new THREE.Mesh(new THREE.ExtrudeGeometry(cs,{depth:.17,bevelEnabled:true,bevelSize:.02,bevelThickness:.03,bevelSegments:4,curveSegments:24}),r));m.position.z=z;cal.add(m);}
 const br=new THREE.Shape();br.absarc(0,0,1.16,-.40,.40,false);br.absarc(0,0,1.04,.40,-.40,true);br.closePath();const bm=sh(new THREE.Mesh(new THREE.ExtrudeGeometry(br,{depth:.5,bevelEnabled:false,curveSegments:24}),r));bm.position.z=-.25;cal.add(bm);
 for(const a of[-.2,.2])cal.add(cyl(.085,.03,M.steel,Math.cos(a)*.86,Math.sin(a)*.86,.335,'z'));g.add(cal);
 g.userData={rot,cal,face,heat(v){face.emissiveIntensity=v;}};return g;}
/* Zündkerze, Achse y, Spitze unten, Länge ca. 2.6 */
export function makePlug(){const g=new THREE.Group(),st=std(0xc4ccd4,{metalness:.9,roughness:.28}),ce=std(0xf6f5f0,{metalness:0,roughness:.16}),dk=std(0x77808a,{metalness:.85,roughness:.35});
 const c=[[.0,1.02],[.13,1.02]];for(let i=0;i<5;i++){const y=.96-i*.115;c.push([.15,y],[.172,y-.02],[.172,y-.045],[.148,y-.07]);}c.push([.155,.36],[.20,.28],[.20,.10],[0,.10]);g.add(lathe(c,ce));
 g.add(lathe([[0,1.32],[.07,1.32],[.088,1.29],[.088,1.22],[.058,1.19],[.058,1.15],[.088,1.12],[.088,1.03],[0,1.03]],st));
 g.add(cyl(.315,.25,st,0,.0,0,'y',.315,6),lathe([[.20,.25],[.25,.24],[.272,.18],[.272,.10]],st),lathe([[.27,-.10],[.285,-.14],[.285,-.19],[.25,-.21],[.25,-.24],[.20,-.26]],st),lathe([[.20,-.24],[.33,-.235],[.345,-.255],[.33,-.28],[.20,-.285]],M.copper));
 const p=[[.17,-.26]];for(let i=0;i<15;i++){const y=-.30-i*.045;p.push([.214,y],[.236,y-.0225]);}p.push([.212,-.975],[.205,-1.0],[.165,-1.0],[.16,-.96],[.16,-.55]);g.add(lathe(p,dk));
 g.add(lathe([[.12,-.55],[.10,-.90],[.074,-1.03],[.045,-1.045],[0,-1.045]],ce),cyl(.030,.14,std(0xdfe6ec,{metalness:.9,roughness:.2}),0,-1.09,0));
 const cv=new THREE.CatmullRomCurve3([[.185,-.98,0],[.187,-1.08,0],[.183,-1.19,0],[.13,-1.245,0],[.04,-1.25,0],[-.045,-1.25,0]].map(q=>new THREE.Vector3(...q))),sq=new THREE.Shape();sq.moveTo(-.018,-.048);sq.lineTo(.018,-.048);sq.lineTo(.018,.048);sq.lineTo(-.018,.048);sq.closePath();
 const N=26,ps=[],id=[];for(let i=0;i<=N;i++){const q=cv.getPoint(i/N),tn=cv.getTangent(i/N),n=new THREE.Vector3(-tn.y,tn.x,0);for(const [a,b] of[[-.02,-.05],[.02,-.05],[.02,.05],[-.02,.05]])ps.push(q.x+n.x*a,q.y+n.y*a,b);}
 for(let i=0;i<N;i++)for(let j=0;j<4;j++){const a=i*4+j,b=i*4+(j+1)%4;id.push(a,b,a+4,b,b+4,a+4);}for(const o of[0,N*4])id.push(o,o+1,o+2,o,o+2,o+3);let gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.Float32BufferAttribute(ps,3));gg.setIndex(id);gg=gg.toNonIndexed();gg.computeVertexNormals();g.add(sh(new THREE.Mesh(gg,std(0xaab3bc,{metalness:.85,roughness:.35,side:THREE.DoubleSide}))));return g;}
/* Nockenwelle, Achse x, 8 Nocken; Ventile stehen darunter */
const RB=.17,prof=a=>{let d=Math.abs(((a%TAU)+TAU+Math.PI)%TAU-Math.PI);return RB+.155*(d<1.15?Math.cos(d/1.15*Math.PI/2)**1.5:0);};
const LIFT=[...Array(181)].map((_,i)=>{const f=i/180*Math.PI;let m=0;for(let a=f-1.5;a<f+1.5;a+=.02)m=Math.max(m,prof(a)*Math.cos(a-f));return m;});
export const reach=f=>{const d=Math.abs(((f%TAU)+TAU+Math.PI)%TAU-Math.PI)/Math.PI*180,i=Math.min(179,Math.floor(d));return LIFT[i]+(LIFT[i+1]-LIFT[i])*(d-i);};   // Abstand Achse -> Stößel
export const XN=[...Array(8)].map((_,i)=>-1.28+i*.30+Math.floor(i/2)*.16),PH=[0,.25,1.57,1.82,4.71,4.96,3.14,3.39];
export function makeCam(){const g=new THREE.Group(),rot=new THREE.Group(),val=new THREE.Group(),po=std(0xd4dbe1,{metalness:.92,roughness:.20}),ca=std(0x626b75,{metalness:.75,roughness:.5});
 const s=new THREE.Shape();for(let i=0;i<=420;i++){const a=i/420*TAU,r=prof(a);i?s.lineTo(Math.cos(a)*r,Math.sin(a)*r):s.moveTo(r,0);}const geo=new THREE.ExtrudeGeometry(s,{depth:.15,bevelEnabled:true,bevelSize:.006,bevelThickness:.006,bevelSegments:2});geo.translate(0,0,-.075);
 XN.forEach((X,i)=>{const h=new THREE.Group(),m=sh(new THREE.Mesh(geo,po));m.rotation.y=Math.PI/2;h.add(m);h.position.x=X;h.rotation.x=PH[i];rot.add(h);});
 rot.add(cyl(.105,3.1,ca,.03,0,0,'x',.105,72));for(let i=0;i<5;i++)rot.add(cyl(.165,.10,po,i<4?-1.51+i*.76:1.50,0,0,'x',.165,96));
 const gear=new THREE.Shape(),Z=30;for(let i=0;i<Z*4;i++){const a=i/(Z*4)*TAU,r=i%4<2?.50:.44;i?gear.lineTo(Math.cos(a)*r,Math.sin(a)*r):gear.moveTo(r,0);}gear.closePath();for(let i=0;i<5;i++){const p=new THREE.Path();p.absarc(Math.cos(i/5*TAU)*.27,Math.sin(i/5*TAU)*.27,.075,0,TAU,true);gear.holes.push(p);}
 const gm=sh(new THREE.Mesh(new THREE.ExtrudeGeometry(gear,{depth:.10,bevelEnabled:true,bevelSize:.008,bevelThickness:.008}),std(0xa9b2bb,{metalness:.8,roughness:.38})));gm.rotation.y=Math.PI/2;gm.position.x=1.68;rot.add(gm,cyl(.10,.18,M.dark,1.76,0,0,'x',.10,6));g.add(rot,val);
 const sp=[];for(let i=0;i<=110;i++){const a=i/110*TAU*6;sp.push(new THREE.Vector3(Math.cos(a)*.085,-i/110,Math.sin(a)*.085));}const sg=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sp),220,.013,8);
 const vs=XN.map(X=>{const v=new THREE.Group(),b=new THREE.Group(),f=sh(new THREE.Mesh(sg,M.gold));b.add(cyl(.115,.06,M.alu,0,-.03,0),cyl(.024,1.12,M.steel,0,-.60,0),lathe([[0,-1.16],[.145,-1.16],[.145,-1.13],[.05,-1.04],[.024,-.96]],M.steel));v.add(b,f);v.position.x=X;val.add(v);return {b,f};});
 val.add(box(2.75,.08,.5,std(0x3a4654,{metalness:.5,roughness:.5}),-.03,-.80,0,.02));
 g.userData={rot,val,set(a){rot.rotation.x=a;vs.forEach(({b,f},i)=>{const y=-reach(a+PH[i]-1.5*Math.PI);b.position.y=y;f.position.y=y-.06;f.scale.y=y+.70;});}};return g;}
/* Wabenkörper aus echten Wänden, Kanäle entlang z */
export function makeWabe(n=64,s=.034,d=1.1){const wd=.0052,g=new THREE.Group(),m=std(0xd9c7a0,{metalness:.25,roughness:.55}),L=n*s;const a=new THREE.InstancedMesh(new THREE.BoxGeometry(wd,L,d),m,n+1),b=new THREE.InstancedMesh(new THREE.BoxGeometry(L,wd,d),m,n+1),q=new THREE.Matrix4();for(let i=0;i<=n;i++){q.makeTranslation((i-n/2)*s,0,-d/2);a.setMatrixAt(i,q);q.makeTranslation(0,(i-n/2)*s,-d/2-.0004);b.setMatrixAt(i,q);}a.castShadow=a.receiveShadow=b.castShadow=b.receiveShadow=true;a.frustumCulled=b.frustumCulled=false;g.add(a,b);g.userData={m};return g;}
