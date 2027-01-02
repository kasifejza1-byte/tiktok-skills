// „Wie lädt ein E-Auto beim Bremsen?“ – alle Szenen als reine Funktion der Zeit, Startzeiten hängen an den gesprochenen Wörtern
import {THREE,makeCar,M,box,cyl,std} from "./car.js";
import {makeRoad} from "./turbo.js";
import {lerp,cl,TAU} from "./gear.js";
import {makeMotor,makeBrake,makeAkku,makeRad2,makeBerg,NC} from "./ev.js";
M.yel||(M.yel=std(0xf2b33d,{roughness:.5}));
const W=1080,H=1920,cv=document.getElementById('c'),x=cv.getContext('2d');
const YEL='#F2B33D',WHITE='#fff',NAVY='#0b1830';
const k=(t,a,d)=>cl((t-a)/d),eo=t=>1-(1-t)**3,ei=t=>t**3,eio=t=>t<.5?4*t**3:1-(-2*t+2)**3/2,bo=t=>t<=0?0:t>=1?1:1+2.2*(t-1)**3+1.2*(t-1)**2;
const rnd=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s);};
const V=(a,b,c)=>new THREE.Vector3(a,b,c);
/* ---------- Renderer, Licht, Halle ---------- */
const gl=document.createElement('canvas');
const R=new THREE.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);
R.localClippingEnabled=true;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.0;
const S=new THREE.Scene(),HALLBG=new THREE.Color(0x0e1c36),fog=new THREE.Fog(0x0e1c36,22,52);S.fog=fog;
const pm=new THREE.PMREMGenerator(R),envOf=(bg,bs)=>{const e=new THREE.Scene();e.background=bg;bs.forEach(([w,h,d,a,y,z,c,i])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i)}));m.position.set(a,y,z);e.add(m);});return pm.fromScene(e,.02).texture;};
const ENVH=envOf(new THREE.Color(0x1c2c48),[[12,.1,1.1,0,5,0,0xffffff,16],[12,.1,.6,0,4.2,3.6,0xffffff,12],[12,.1,.6,0,4.2,-3.6,0xffffff,12],[.1,3,5,8,2.4,0,0xdcecff,4],[.1,3,5,-8,2.4,0,0xffd9a0,3],[10,2.2,.1,0,2,9,0xcfe4ff,2.2],[10,2.2,.1,0,2,-9,0xcfe4ff,1.6],[30,.1,30,0,-1.4,0,0x1a2436,1]]);
const ENVS=envOf(new THREE.Color(0x6ea6e0),[[40,.1,40,0,9,0,0x4f8fdc,1.2],[.1,5,40,14,1,0,0xffd9a6,2.4],[3,3,.1,8,5,12,0xfff0d0,12],[40,.1,40,0,-4,0,0xb9c4d2,.8]]);
const sun=new THREE.DirectionalLight(0xfff4e2,1.75);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:40});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;sun.shadow.radius=4;S.add(sun,sun.target);
const hemi=new THREE.HemisphereLight(0x9fc4ff,0x1a2230,.55);S.add(hemi);
const G=()=>{const g=new THREE.Group();S.add(g);return g;};
const flT=document.createElement('canvas');flT.width=flT.height=1024;{const c=flT.getContext('2d');c.fillStyle='#22324f';c.fillRect(0,0,1024,1024);for(let i=0;i<1400;i++){c.fillStyle=`rgba(${rnd(i)>.5?'255,255,255':'0,0,0'},.025)`;c.fillRect(rnd(i+.3)*1024,rnd(i+.6)*1024,60*rnd(i+.1),4);}c.strokeStyle='#33476b';c.lineWidth=5;c.strokeRect(0,0,1024,1024);}
const ft=new THREE.CanvasTexture(flT);ft.wrapS=ft.wrapT=THREE.RepeatWrapping;ft.repeat.set(46,46);ft.anisotropy=8;ft.colorSpace=THREE.SRGBColorSpace;
const floor=new THREE.Mesh(new THREE.PlaneGeometry(110,110),new THREE.MeshStandardMaterial({map:ft,roughness:.42,metalness:.25}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;S.add(floor);
const hall=G();{const col=std(0x2a3d60,{roughness:.7}),em=new THREE.MeshBasicMaterial({color:0xdcebff}),yl=M.yel;
 for(let i=-5;i<=5;i++)for(const z of[-14,14]){const m=box(.6,12,.6,col,i*6,6,z,0);m.castShadow=false;hall.add(m);const q=box(.62,.6,.62,yl,i*6,1.2,z,0);q.castShadow=false;hall.add(q);}
 for(const z of[-12,-7,-2.4,2.4,7,12])for(let i=-5;i<=5;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(3.6,.08,.26),em);m.position.set(i*6,10.6,z);hall.add(m);}
 for(let i=-5;i<=5;i++){const m=box(.3,.5,30,col,i*6+3,11.2,0,0);m.castShadow=false;hall.add(m);}
 for(const z of[-4.7,4.7]){const m=box(70,.012,.10,yl,0,.006,z,0);m.castShadow=false;hall.add(m);}}
const cam=new THREE.PerspectiveCamera(32,W/H,.1,200);
const skyT=(()=>{const c=document.createElement('canvas');c.width=8;c.height=1024;const g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,1024);[[0,'#0b2c63'],[.30,'#2566ad'],[.52,'#7fb2dc'],[.66,'#f3cf9b'],[.76,'#f4a660'],[1,'#d98a5c']].forEach(a=>q.addColorStop(...a));g.fillStyle=q;g.fillRect(0,0,8,1024);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;})();
const puff=[0,1,2].map(n=>{const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d');for(let i=0;i<70;i++){const u=rnd(n*91+i),r=24+58*rnd(n*17+i*2.3)*(1-Math.abs(u-.5)*1.3),X=70+372*u,Y=165-85*rnd(n*7+i*5.1)*(1-Math.abs(u-.5)*1.6);const q=g.createRadialGradient(X,Y,0,X,Y,r);const w=Y<130?'255,250,242':'238,214,200';q.addColorStop(0,`rgba(${w},.42)`);q.addColorStop(1,`rgba(${w},0)`);g.fillStyle=q;g.fillRect(X-r,Y-r,2*r,2*r);}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;});
const clouds=G();for(let i=0;i<46;i++){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:puff[i%3],transparent:true,depthWrite:false,fog:false,toneMapped:false}));clouds.add(m);}
function setClouds(off,{y=-3,spread=26,h=5,size=7}={}){clouds.visible=true;clouds.children.forEach((m,i)=>{const L=70;m.position.set(((rnd(i*3.3)*L-off)%L+L)%L-L*.5,y-h*rnd(i*7.1),(rnd(i*5.7)-.5)*spread*2);const s=size*(.5+rnd(i*9.7));m.scale.set(s*1.9,s,1);m.material.opacity=.9;});}
function sh2(m){m.castShadow=true;return m;}
/* ---------- Objekte ---------- */
const AD=o=>(S.add(o),o);const C1=makeCar(0xc90f0a),C2=makeCar(0x0f5fe0);AD(C1.car);AD(C2.car);for(const c of[C1,C2])c.uni.uP1.value=c.uni.uP2.value=-9;
const road=AD(makeRoad()),mot=AD(makeMotor()),MU=mot.userData,brk=AD(makeBrake()),akk=AD(makeAkku()),AU=akk.userData,bike=AD(makeRad2()),BU=bike.userData,berg=AD(makeBerg());
const NP=520,pts=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshBasicMaterial({color:0xffffff}),NP);pts.frustumCulled=false;S.add(pts);const mp=new THREE.Matrix4(),COL=new THREE.Color();pts.setColorAt(0,COL);
const P=(f,n=NP)=>{pts.visible=true;for(let i=0;i<NP;i++){const q=i<n?f(i):null;if(!q){mp.makeScale(0,0,0);}else{mp.makeScale(q[3],q[3],q[3]);mp.setPosition(q[0],q[1],q[2]);pts.setColorAt(i,COL.set(q[4]));}pts.setMatrixAt(i,mp);}pts.instanceMatrix.needsUpdate=true;pts.instanceColor.needsUpdate=true;};
const mix=(a,b,t)=>new THREE.Color(a).lerp(new THREE.Color(b),cl(t));
const BLUE=0x58c4ff,HOT=0xff6a1f,RED=0xff3a1a,FUEL=0xffcf3a;
const lampI=new THREE.PointLight(0xfff0d8,0,9,1.3);S.add(lampI);
let WORDS=[];window.setWords=w=>{WORDS=w;build();};
const proj=v=>{const p=v.clone().project(cam);return [(p.x+1)/2*W,(1-p.y)/2*H,p.z];};
const wp=o=>{o.updateWorldMatrix(true,false);return new THREE.Vector3().setFromMatrixPosition(o.matrixWorld);};
function txt(s,X,Y,size,col=WHITE,weight=900,al='center',font='Inter'){x.font=`${weight} ${size}px ${font}`;x.fillStyle=col;x.textAlign=al;x.textBaseline='middle';x.fillText(s,X,Y);}
function sub(s,X,Y,size,col=WHITE){x.font=`900 ${size}px Inter`;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=size*.28;x.strokeStyle='rgba(5,12,28,.92)';x.strokeText(s,X,Y);x.fillStyle=col;x.fillText(s,X,Y);}
function rr(a,b,w,h,r){x.beginPath();x.roundRect(a,b,w,h,r);}
function pill(s,X,Y,p,{size=46,col=YEL,fg=NAVY}={}){if(p<=0)return;const q=bo(cl(p));x.save();x.translate(X,Y);x.scale(q,q);x.font=`900 ${size}px Inter`;const w=x.measureText(s).width+size*1.2,h=size*1.75;x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=20;x.shadowOffsetY=6;x.fillStyle=col;rr(-w/2,-h/2,w,h,h/2);x.fill();x.shadowColor='transparent';txt(s,0,3,size,fg);x.restore();}
function label(s,v,dx,dy,p,col=YEL){if(p<=0)return;const [a,b]=proj(v),q=eo(cl(p));x.strokeStyle=col;x.lineWidth=5;x.beginPath();x.moveTo(a,b);x.lineTo(a+dx*q,b+dy*q);x.stroke();x.fillStyle=col;x.beginPath();x.arc(a,b,10*q,0,7);x.fill();pill(s,cl(a+dx,170,W-170),b+dy,p,{size:42,col});}
function big(s,X,Y,size,p,col=WHITE){if(p<=0)return;const q=bo(cl(p));x.save();x.translate(X,Y);x.font=`400 ${size}px Anton`;{const w=x.measureText(s).width;if(w>940)size*=940/w;}x.scale(q,q);x.font=`400 ${size}px Anton`;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=size*.16;x.strokeStyle='rgba(5,12,28,.92)';x.strokeText(s,0,0);x.fillStyle=col;x.fillText(s,0,0);x.restore();}
const glow=(X,Y,r,c,a)=>{const g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');x.save();x.globalCompositeOperation='lighter';x.globalAlpha=a;x.fillStyle=g;x.fillRect(X-r,Y-r,2*r,2*r);x.restore();};
function sparks(v,age,seed,n=26,sp=1){if(age<0||age>.75)return;const [a,b]=proj(v);x.save();x.globalCompositeOperation='lighter';
 if(age<.16){glow(a,b,150,'rgba(170,215,255,.95)',1-age/.2);glow(a,b,42,'#fff',1);}
 for(let i=0;i<n;i++){const an=rnd(seed+i)*6.283,s=(160+430*rnd(seed+i*3.1))*sp,l=.3+.45*rnd(seed+i*7.7);if(age>l)continue;const f=q=>[a+Math.cos(an)*s*q,b+Math.sin(an)*s*q-120*q+620*q*q];const [p,q]=f(age),[u,w]=f(Math.max(0,age-.035));x.strokeStyle=`rgba(255,${190+50*(1-age/l)|0},${110*(1-age/l)|0},${1-age/l})`;x.lineWidth=4;x.beginPath();x.moveTo(u,w);x.lineTo(p,q);x.stroke();}x.restore();}
function heart(X,Y,s,c,rot=0){x.save();x.translate(X,Y);x.rotate(rot);x.scale(s,s);x.fillStyle=c;x.beginPath();x.moveTo(0,.35);x.bezierCurveTo(-.9,-.25,-.45,-.95,0,-.42);x.bezierCurveTo(.45,-.95,.9,-.25,0,.35);x.fill();x.restore();}
function caption(t){let c=null;for(const w of WORDS)if(t>=w.s-.02&&t<w.e)c=w;if(!c)return;const p=cl((t-c.s+.03)/.1),q=.86+.14*bo(p);x.save();x.translate(W/2,1545);x.scale(q,q);let z=98;x.font=`900 ${z}px Inter`;while(x.measureText(c.w).width>W-190){z-=4;x.font=`900 ${z}px Inter`;}
 x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=20;x.strokeStyle='rgba(6,13,30,.92)';x.strokeText(c.w,0,0);x.fillStyle=YEL;x.fillText(c.w,0,0);x.restore();}
const num=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g,'.');
let dy=60,zo=1;const look=(p,t,f=32)=>{cam.fov=2*Math.atan(Math.tan(f*Math.PI/360)*zo)*180/Math.PI;cam.position.set(...p);cam.lookAt(...t);cam.setViewOffset(W,H,0,-dy,W,H);cam.updateProjectionMatrix();cam.updateMatrixWorld();};
let fx=[];const F=f=>fx.push(f);
const T=(t,a,b,s,Y,size,col=WHITE)=>{if(t>=a&&t<b)big(s,W/2,Y,size,k(t,a,.24),col);};
const shadowBox=(s,X=0,Y=0,Z=0)=>{const c=sun.shadow.camera;c.left=c.bottom=-s;c.right=c.top=s;c.updateProjectionMatrix();sun.target.position.set(X,Y,Z);sun.position.set(X+7,Y+13,Z+10);};
function card(a,b,w,h,p){x.save();x.globalAlpha=eo(cl(p));x.fillStyle='rgba(8,18,40,.93)';rr(a,b,w,h,40);x.fill();x.strokeStyle='rgba(242,179,61,.8)';x.lineWidth=4;x.stroke();x.restore();}
const at=(w,n=0)=>{const f=WORDS.filter(o=>o.w===w);if(!f[n])throw new Error('Wort fehlt: '+w);return f[n].s;};
function header(t){const g=x.createLinearGradient(0,0,0,430);g.addColorStop(0,'rgba(6,13,30,.88)');g.addColorStop(.6,'rgba(6,13,30,.55)');g.addColorStop(1,'rgba(6,13,30,0)');x.fillStyle=g;x.fillRect(0,0,W,430);txt('WIE LÄDT EIN E-AUTO BEIM BREMSEN?',W/2,168,40,'#e4ecf8',800);txt('Vereinfacht dargestellt · Quelle 30 %: ADAC (Ø Stadt)',W/2,212,24,'#c3d0e6',600);}
const emo=(s,X,Y,size,p,rot=0)=>{if(p<=0)return;const q=bo(cl(p));x.save();x.translate(X,Y);x.rotate(rot);x.scale(q,q);x.font=`${size}px Inter`;x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.fillText(s,0,0);x.restore();};
let SC=[];
/* ---------- Helfer ---------- */
const p2=v=>proj(v).slice(0,2);
const tuch=(t,w,f=3.2)=>{const a=t-w;return a>0?Math.exp(-a*f):0;};
function strasse(off,t){S.background=skyT;S.environment=ENVS;S.environmentIntensity=.6;hall.visible=floor.visible=false;S.fog=null;sun.color.set(0xffe2b8);sun.intensity=2.3;hemi.intensity=.55;hemi.groundColor.set(0x6a7a58);road.visible=true;road.userData.set(off);setClouds(t*1.5+off*.02,{y:26,spread:70,h:12,size:16});clouds.children.forEach(m=>{m.material.color.set(0xffffff);m.visible=m.position.z<-30;});shadowBox(6);sun.position.set(6,11,9);}
function auto(c,off,x=0,z=0,pitch=0){c.car.visible=true;c.car.position.set(x,0,z);c.car.rotation.z=pitch;for(const n of['radVR','radVL','radHR','radHL'])c.P[n].userData.spin.rotation.z=-off/.345;c.light(.8);}
function labor(){S.environmentIntensity=.95;sun.intensity=2.0;hemi.intensity=.75;shadowBox(4,0,1,0);sun.position.set(3.5,7,7);}
function streaks(t,a,n=34){if(a<=.02)return;x.save();x.strokeStyle=`rgba(255,255,255,${.5*a})`;x.lineCap='round';for(let i=0;i<n;i++){const an=rnd(i)*6.283,s=(t*2.2+rnd(i*3))%1,r=430+900*s;x.lineWidth=3+6*rnd(i*7);x.beginPath();x.moveTo(W/2+Math.cos(an)*r,950+Math.sin(an)*r);x.lineTo(W/2+Math.cos(an)*(r+150*a),950+Math.sin(an)*(r+150*a));x.stroke();}x.restore();}
const pfeil=(a,b,p,col=YEL)=>{if(p<=0)return;const q=eo(cl(p)),c=[lerp(a[0],b[0],q),lerp(a[1],b[1],q)],an=Math.atan2(b[1]-a[1],b[0]-a[0]);x.save();x.lineCap='round';for(const [w,s] of[[30,'rgba(5,12,28,.85)'],[16,col]]){x.strokeStyle=s;x.lineWidth=w;x.beginPath();x.moveTo(...a);x.lineTo(...c);x.moveTo(c[0]-46*Math.cos(an-.6),c[1]-46*Math.sin(an-.6));x.lineTo(...c);x.lineTo(c[0]-46*Math.cos(an+.6),c[1]-46*Math.sin(an+.6));x.stroke();}x.restore();};
const gang=(s,X,Y,a,col=YEL)=>{const q=.8+.2*bo(cl(a/.18));x.save();x.translate(X,Y);x.scale(q,q);x.fillStyle='rgba(8,18,40,.92)';rr(-105,-105,210,210,46);x.fill();x.strokeStyle=col;x.lineWidth=9;x.stroke();x.restore();big(s,X,Y+6,150,.4+a*5,col);};
function uhr(X,Y,an,l,col,p){if(p<=0)return;const q=bo(cl(p));x.save();x.translate(X,Y);x.scale(q,q);x.fillStyle='rgba(8,18,40,.92)';x.beginPath();x.arc(0,0,112,0,TAU);x.fill();x.strokeStyle=col;x.lineWidth=12;x.stroke();x.save();x.rotate(-an);x.lineWidth=16;x.lineCap='round';x.strokeStyle=WHITE;x.beginPath();x.moveTo(0,30);x.lineTo(0,-82);x.moveTo(-26,-54);x.lineTo(0,-84);x.lineTo(26,-54);x.stroke();x.restore();x.restore();pill(l,X,Y+148,p,{size:40,col});}

// 2D-Akku
function akku(X,Y,v,p,plus=0,w=420){if(p<=0)return;const q=bo(cl(p)),h=w*.40;x.save();x.translate(X,Y);x.scale(q,q);x.fillStyle='rgba(8,18,40,.92)';rr(-w/2,-h/2,w,h,34);x.fill();x.strokeStyle=WHITE;x.lineWidth=10;x.stroke();x.fillStyle=WHITE;rr(w/2+8,-h*.2,20,h*.4,8);x.fill();const n=10,s=(w-44)/n;for(let i=0;i<n;i++){const f=cl(v*n-i);x.fillStyle='rgba(120,145,185,.28)';rr(-w/2+24+i*s,-h/2+22,s-8,h-44,8);x.fill();if(f>0){x.globalAlpha=f;x.fillStyle='#38d98a';rr(-w/2+24+i*s,-h/2+22,s-8,h-44,8);x.fill();x.globalAlpha=1;}}if(plus)emo('⚡',0,4,h*.72*(1+.08*Math.sin(plus*9)),1);x.restore();}
// E-Auto als Röntgenbild: Akku im Boden, Motor vorne. fl>0: Strom Motor->Akku, fl<0: Akku->Motor
const MX=1.36,MY=.43;
function roentgen(t,{x=0,off=0,v=.5,fl=0,n=34,sp=6}={}){C2.car.visible=true;C2.car.position.x=x;C2.only(['achsen','radVR','radVL','radHR','radHL','cockpit','sitzVL','sitzVR','sitzH']);for(const q of['radVR','radVL','radHR','radHL'])C2.P[q].userData.spin.rotation.z=-off/.345;
 akk.visible=true;akk.scale.set(.72,.72,.72);akk.position.set(x-.02,.20,0);akk.rotation.set(0,0,0);AU.set(v);mot.visible=true;mot.scale.setScalar(.235);mot.position.set(x+MX,MY,.40);mot.rotation.set(0,0,0);MU.set(-off*sp*.3,a=>.5*Math.abs(fl));
 if(fl)P(i=>{let h=(t*.9+i/n)%1;if(fl<0)h=1-h;const z=.52+.05*(rnd(i*3)-.5),a=h<.35?[lerp(MX-.12,.95,h/.35),lerp(MY+.02,.40,h/.35)]:[lerp(.95,-.75,(h-.35)/.65),.41];return [x+a[0],a[1],z+(h>.35?.24:.24*h/.35),.036,fl>0?0x5cf0a0:0xffd23a];},n);}
function motor3(s,y,ry){labor();mot.visible=true;mot.scale.setScalar(s);mot.position.set(0,y,0);mot.rotation.set(0,ry,0);}
const MP=(r,a,z=.45)=>p2(mot.localToWorld(V(r*Math.cos(a),r*Math.sin(a),z)));
function build(){const w=at,c={akk:w('Akku'),wie:w('Wie'),ein:w('Ein'),bel:w('Beläge'),die:w('Die'),weg:w('ganze'),ea:w('Ein',1),schl:w('schlauer.'),schau:w('Schau'),aus:w('Außen'),inn:w('innen'),gib:w('Gibst'),zieht:w('zieht'),faehrt:w('Das'),und:w('Und'),beim:w('Beim'),all:w('andersherum!'),rae:w('Die',1),spu:w('Spulen',1),str:w('Strom.'),dein:w('Dein'),kw:w('Kraftwerk!'),du:w('Du',1),dyn:w('Dynamo'),schw:w('schwerer.'),gen:w('Genau'),br:w('bremst',0),und1:w('Und',1),zur:w('zurück'),wv:w('Wie',1),stadt:w('In'),p30:w('30'),adac:w('ADAC!'),aber:w('Aber'),pas:w('passt'),woh:w('Wohnst'),lade:w('lade'),und2:w('Und',2),norm:w('normalen'),e:w('E-Auto',1),oder:w('oder'),was:w('Was'),schr:w('Schreib')};window.TT=c;
SC=[
// 1 Bremsen -> Akku voller
[0,(t,u)=>{const q=k(t,.15,3.0),off=26*t-3.6*t*t;strasse(off,t);auto(C2,off,0,0,-.035*eo(k(t,.1,.35)));C2.P.auspuff.visible=false;dy=130;zo=1.85;look([5.9,1.5,5.6],[.05,.8,0],32);
 F(()=>{T(t,-1,c.akk-.25,'DU BREMST …',430,220);T(t,c.akk-.25,99,'DER AKKU WIRD VOLLER!',430,200,'#38d98a');akku(W/2,1330,lerp(.35,.85,eio(q)),.3+t*6,t);});}],
// 2 Wie?
[c.wie-.05,(t,u)=>{const off=60+9*u;strasse(off,t);auto(C2,off);C2.P.auspuff.visible=false;C2.light(1);dy=100;zo=1.5;look([-6.2,1.7,4.2],[-.6,.72,0],32);F(()=>{for(const z of[-.6,.6]){const a=p2(V(-2.1,.80,z));glow(a[0],a[1],170,'rgba(255,40,20,1)',.8);}T(t,c.wie,99,'BEIM BREMSEN LADEN?',430,200);emo('🔌',W/2-90,1320,150,k(t,c.wie+.5,.3),.1*Math.sin(t*5));emo('❓',W/2+90,1320,150,k(t,c.wie+.7,.3),-.1*Math.sin(t*5));});}],
// 3 Scheibenbremse
[c.ein-.05,(t,u)=>{labor();brk.visible=true;brk.scale.setScalar(.95);brk.position.set(0,1.42,0);brk.rotation.set(0,-.55+.12*u,0);const p=eio(k(t,c.bel-.1,.35)),h=eio(k(t,c.bel+.2,c.weg-c.bel));const b=Math.max(0,t-c.bel);brk.userData.set(-(Math.min(t,c.bel)*9+(9*b-1.15*b*b)),p,h);dy=100;zo=1.35;look([0,1.9,6.2],[0,1.36,0],32);
 F(()=>{if(p>.9)for(let i=0;i<5;i++){const s0=Math.floor(t*6)-i;sparks(brk.localToWorld(V(.62,.50,.2)),t-s0/6,s0*13,8,.55);}const m=p2(V(0,1.42,0));glow(m[0],m[1],430,'rgba(255,90,20,.9)',.16*h);T(t,c.ein,c.bel-.1,'EIN VERBRENNER …',430,200);T(t,c.bel-.1,c.die-.05,'DRÜCKT BELÄGE DRAUF',430,190);T(t,c.die-.05,c.weg-.1,'DIE SCHEIBE WIRD HEISS! 🔥',430,190,'#ff7a5c');T(t,c.weg-.1,99,'ENERGIE WEG! 💨',430,210,'#ff7a5c');});}],
// 4 E-Auto schlauer
[c.ea-.05,(t,u)=>{labor();const q=k(t,c.ea+.35,.5);if(q<.5){C2.car.visible=true;C2.hide(['auspuff']);}else roentgen(t,{v:.5,off:t*1.5});const a=lerp(.75,.42,eio(k(t,c.ea,2)));dy=120;zo=1.75;look([6.6*Math.sin(a)+.2,2.5,6.6*Math.cos(a)],[.1,.62,0],32);
 F(()=>{const b=Math.exp(-Math.abs(t-c.ea-.6)*9);if(b>.05){x.fillStyle=`rgba(190,225,255,${.45*b})`;x.fillRect(0,0,W,H);}T(t,c.ea,c.schl-.1,'EIN E-AUTO …',430,220);T(t,c.schl-.1,99,'MACHT ES SCHLAUER 🧠',430,200,'#38d98a');const A=p2(V(-.3,.30,.75)),B=p2(V(MX,.60,.55));pill('Akku',A[0],1390,k(t,c.ea+.9,.2),{size:50,col:'#38d98a'});pfeil([A[0],1335],[A[0],A[1]+40],k(t,c.ea+.9,.25),'#38d98a');pill('Motor',B[0],700,k(t,c.ea+1.1,.2),{size:50});pfeil([B[0],755],[B[0],B[1]-40],k(t,c.ea+1.1,.25));});}],
// 5 Blick in den Motor
[c.schau-.05,(t,u)=>{const z=eio(k(t,c.schau,.9));motor3(.80,1.42,lerp(-.95,-.22,z));const hi=t>c.aus-.1&&t<c.inn-.05?1:0;MU.set(t>c.inn-.1?-1.6*(t-c.inn+.1):0,a=>hi*(.35+.25*Math.sin(t*9)));dy=70;zo=1.52;look([0,1.85,lerp(7.2,6.2,z)],[0,1.37,0],32);
 F(()=>{T(t,c.schau,c.aus-.1,'SCHAU IN DEN MOTOR 👀',430,200);T(t,c.aus-.1,c.inn-.1,'AUSSEN: KUPFERSPULEN',430,190,'#ffab5c');T(t,c.inn-.1,99,'INNEN: EIN MAGNET',430,210,'#7ab4ff');const A=MP(.95,-2.25),B=MP(.45,-.6);pfeil([250,1330],[A[0]-10,A[1]+20],k(t,c.aus,.25),'#ffab5c');pill('Spulen',250,1390,k(t,c.aus,.2),{size:50,col:'#ffab5c'});pfeil([830,1330],[B[0]+10,B[1]+20],k(t,c.inn,.25),'#7ab4ff');pill('Magnet',830,1390,k(t,c.inn,.2),{size:50,col:'#7ab4ff'});});}],
// 6 Strom -> Drehung
[c.gib-.05,(t,u)=>{motor3(.80,1.42,-.22);const a=Math.max(0,t-c.zieht+.1),r=-(a<1?2.2*a*a:2.2+4.4*(a-1)),f=k(t,c.gib+.1,.3);MU.set(r,q=>f*Math.max(0,Math.cos(4*(q-r+.28)))*1.5*(Math.cos(2*(q-r+.28))>-2?1:0));dy=70;zo=1.52;look([0,1.85,6.2],[0,1.37,0],32);
 F(()=>{if(f>0)for(let i=0;i<3;i++){const h=(t*1.6+i/3)%1;emo('⚡',lerp(40,190,h),lerp(1150,1050,h),84,Math.sin(h*Math.PI)*f*.99);}T(t,c.gib,c.zieht-.1,'STROM REIN … ⚡',430,210,YEL);T(t,c.zieht-.1,c.faehrt-.1,'MAGNETFELD ZIEHT IHN HERUM',430,190);T(t,c.faehrt-.1,99,'DAS AUTO FÄHRT! 🚗',430,210,'#38d98a');const m=MP(0,0);if(a>0){x.strokeStyle=WHITE;x.lineWidth=14;x.lineCap='round';const s=t*3.5;x.beginPath();x.arc(m[0],m[1],400,s,s+.9);x.stroke();x.beginPath();x.arc(m[0],m[1],400,s+Math.PI,s+Math.PI+.9);x.stroke();}pill('Strom rein → Drehung raus',W/2,1400,k(t,c.zieht,.25),{size:48,col:WHITE});});}],
// 7 Trick
[c.und-.05,(t,u)=>{const b=c.all-.25,off=t<b?8*t:8*b+8*(t-b)-1.1*(t-b)**2;labor();roentgen(t,{v:.45+.02*Math.max(0,t-b),off,fl:t<b?-1:1});dy=120;zo=1.95;look([2.3,2.1,6.6],[.1,.62,0],32);
 F(()=>{T(t,c.und,c.beim-.05,'JETZT KOMMT DER TRICK',430,200);T(t,c.beim-.05,c.all-.25,'BEIM BREMSEN …',430,220);T(t,c.all-.25,99,'… LÄUFT ES ANDERSHERUM!',430,190,YEL);const y=1330;pill(t<b?'Fahren: Akku → Motor':'Bremsen: Motor → Akku',W/2,y,t<b?k(t,c.und+.2,.2):k(t,b,.2),{size:50,col:t<b?YEL:'#38d98a'});});}],
// 8 Räder drehen Magnet, Strom entsteht
[c.rae-.05,(t,u)=>{motor3(.80,1.42,-.22);const r=-(5.2*u-.28*u*u),f=eio(k(t,c.spu-.5,.5));MU.set(r,q=>f*1.5*Math.abs(Math.cos(2*(q-r)))**3);P(i=>{if(rnd(i*13)>f)return null;const h=(t*1.1+rnd(i*1.7))%1,a=Math.floor(rnd(i*5)*NC)/NC*TAU+(rnd(i)-.5)*.12,r0=lerp(.85,1.85,h);return [r0*.80*Math.cos(a),1.42+r0*.80*Math.sin(a),.35+.2*h,.030*(1-.5*h),0x5cf0a0];},130);dy=70;zo=1.52;look([0,1.85,6.2],[0,1.37,0],32);
 F(()=>{T(t,c.rae,c.spu-.4,'RÄDER DREHEN DEN MAGNET',430,190,'#7ab4ff');T(t,c.spu-.4,99,'SPULEN MACHEN STROM! ⚡',430,200,'#38d98a');const m=MP(0,0);x.strokeStyle='#7ab4ff';x.lineWidth=14;x.lineCap='round';const s=t*4;for(const d of[0,Math.PI]){x.beginPath();x.arc(m[0],m[1],400,s+d,s+d+.9);x.stroke();}pill('Drehung rein → Strom raus',W/2,1400,k(t,c.rae+.4,.25),{size:48,col:WHITE});});}],
// 9 Kraftwerk
[c.dein-.05,(t,u)=>{const r=-t*5;motor3(.80,1.42,-.22+.25*u);MU.set(r,q=>1.7*Math.abs(Math.cos(2*(q-r)))**3);dy=90;zo=lerp(1.55,1.47,eio(k(u,0,2)));look([0,1.85,6.2],[0,1.37,0],32);F(()=>{const m=MP(0,0);glow(m[0],m[1],620,'rgba(70,240,160,.9)',.30+.10*Math.sin(t*10));T(t,c.dein,c.kw-.1,'DEIN MOTOR IST JETZT …',430,190);T(t,c.kw-.1,99,'EIN KRAFTWERK! ⚡',430,220,'#38d98a');});}],
// 10 Fahrrad-Dynamo
[c.du-.05,(t,u)=>{const on=eio(k(t,c.dyn-.05,.3)),b=Math.max(0,t-c.dyn),off=t<c.dyn?7*u:7*(c.dyn-c.du+.05)+3.6*b+1.5*(1-Math.exp(-b*2));strasse(off,t);sun.intensity=1.2;hemi.intensity=.4;bike.visible=true;bike.scale.setScalar(1.05);bike.position.set(0,0,.3);BU.set(off/.65,on);dy=110;zo=1.58;look([1.5,1.35,6.6],[.05,.88,0],32);
 F(()=>{const L=p2(bike.localToWorld(BU.lamp.clone())),D=p2(bike.localToWorld(BU.dyn.clone()));if(on>0){glow(L[0],L[1],330,'rgba(255,235,170,1)',on*.95);x.save();x.globalCompositeOperation='lighter';const g=x.createLinearGradient(L[0],0,1080,0);g.addColorStop(0,`rgba(255,240,190,${.5*on})`);g.addColorStop(1,'rgba(255,240,190,0)');x.fillStyle=g;x.beginPath();x.moveTo(L[0],L[1]-14);x.lineTo(1080,L[1]-90);x.lineTo(1080,L[1]+260);x.lineTo(L[0],L[1]+14);x.fill();x.restore();}
  T(t,c.du,c.dyn-.1,'KENNST DU VOM FAHRRAD 🚲',430,190);T(t,c.dyn-.1,c.schw-.15,'DYNAMO AN …',430,220,YEL);T(t,c.schw-.15,99,'… TRITT SICH SCHWERER! 😮‍💨',430,190,'#ff7a5c');pill('Dynamo',cl(D[0]-150,180,900),D[1]-260,k(t,c.dyn,.2),{size:48});pfeil([D[0]-120,D[1]-200],[D[0]-14,D[1]-40],k(t,c.dyn,.25));});}],
// 11 Widerstand bremst
[c.gen-.05,(t,u)=>{const off=20+14*u-2.2*u*u;strasse(off,t);auto(C2,off,0,0,-.03);C2.P.auspuff.visible=false;dy=100;zo=1.6;look([5.0,1.5,6.4],[.1,.75,0],32);F(()=>{T(t,c.gen,99,'DIESER WIDERSTAND BREMST!',430,190,YEL);pill('bremst ohne Bremsbelag',W/2,1350,k(t,c.gen+.3,.25),{size:50,col:WHITE});});}],
// 12 Strom zurück in den Akku
[c.und1-.05,(t,u)=>{labor();roentgen(t,{v:lerp(.35,.75,eio(k(u,.2,2.4))),off:30+5*u-.5*u*u,fl:1,n:42});dy=120;zo=1.9;look([lerp(2.4,1.2,eio(k(u,0,2.5))),2.3,6.5],[.1,.60,0],32);F(()=>{T(t,c.und1,c.zur-.1,'UND DER STROM …',430,210);T(t,c.zur-.1,99,'FLIESST ZURÜCK! 🔋',430,210,'#38d98a');akku(W/2,1320,lerp(.35,.75,eio(k(u,.2,2.4))),k(u,.2,.3),t,360);});}],
// 13 30 Prozent
[c.wv-.05,(t,u)=>{labor();akk.visible=true;akk.scale.setScalar(.86);akk.position.set(0,1.05,0);akk.rotation.set(.35,-.35+.08*u,0);const q=eio(k(t,c.p30-.3,.9));AU.set(.3*q);P(i=>{if(q<=0||rnd(i*7)>.8)return null;const h=(t*1.1+rnd(i*1.7))%1,X=-1.08+.24*Math.floor(rnd(i*3)*3),v=akk.localToWorld(V(X+(rnd(i*5)-.5)*.1,lerp(1.5,.25,h),(rnd(i*9)-.5)*1.1));return [v.x,v.y,v.z,.026,0x5cf0a0];},90);dy=150;zo=1.52;look([0,2.5,5.8],[0,1.12,0],32);
 F(()=>{T(t,c.wv,c.stadt-.05,'WIE VIEL KOMMT ZURÜCK?',430,190);if(t>=c.stadt-.05&&t<c.p30-.3)T(t,c.stadt-.05,99,'IN DER STADT … 🏙️',430,210);if(t>=c.p30-.3)big(Math.round(30*eo(k(t,c.p30-.3,.8)))+' %',W/2,440,310,k(t,c.p30-.3,.2),'#38d98a');pill('vom verbrauchten Strom',W/2,1290,k(t,c.p30+.5,.25),{size:50,col:WHITE});pill('ADAC · Durchschnitt Stadt',W/2,1400,k(t,c.adac-.3,.25),{size:42});});}],
// 14 Akku voll
[c.aber-.05,(t,u)=>{labor();akk.visible=true;akk.scale.setScalar(.86);akk.position.set(0,1.05,0);akk.rotation.set(.35,.30-.06*u,0);AU.set(1);P(i=>{if(t<c.aber+.5)return null;const h=(t*.8+rnd(i*1.7))%1,X=(rnd(i*3)-.5)*2.2,z=(rnd(i*9)-.5)*1.2,y=h<.5?lerp(1.5,.32,h*2):.32+1.3*(h*2-1)-.9*(h*2-1)**2,v=akk.localToWorld(V(X+(h>.5?(h-.5)*1.6*(rnd(i)-.5):0),y,z));return [v.x,v.y,v.z,.030*(h>.5?1.6-h*1.2:1),h<.5?0x5cf0a0:0xff7a4a];},110);dy=150;zo=1.52;look([0,2.5,5.8],[0,1.12,0],32);F(()=>{T(t,c.aber,c.pas-.1,'ACHTUNG: AKKU VOLL! ⚠️',430,200,'#ff7a5c');T(t,c.pas-.1,99,'PASST KAUM NOCH WAS REIN',430,190);akku(W/2,1350,1,k(t,c.aber+.3,.25),0,340);});}],
// 15 Berg
[c.woh-.05,(t,u)=>{strasse(0,t);road.visible=false;berg.visible=true;berg.rotation.z=-.16;berg.position.set(0,0,0);C2.car.visible=true;C2.P.auspuff.visible=false;const d=Math.max(0,t-c.lade+.3),X=-1.0+1.1*d*d*.6;C2.car.position.set(X*Math.cos(.16),.025-X*Math.sin(.16)+.02,.25);C2.car.rotation.z=-.16;for(const n of['radVR','radVL','radHR','radHL'])C2.P[n].userData.spin.rotation.z=-X/.345;dy=150;zo=2.05;look([1.0,2.1,8.6],[-.55,1.35,0],32);
 F(()=>{T(t,c.woh,c.lade-.1,'WOHNST DU AM BERG? 🏔️',430,200);T(t,c.lade-.1,99,'NICHT GANZ VOLL LADEN!',430,200,'#38d98a');akku(W/2,1360,lerp(.8,.95,eio(k(t,c.lade,1.6))),k(t,c.lade-.1,.25),t,360);});}],
// 16 Vollbremsung
[c.und2-.05,(t,u)=>{labor();brk.visible=true;brk.scale.setScalar(.95);brk.position.set(0,1.42,0);brk.rotation.set(0,-.55+.1*u,0);const b=Math.max(0,t-c.norm+.2),p=eio(k(t,c.norm-.2,.25));brk.userData.set(-(Math.min(t,c.norm-.2)*9+4*(1-Math.exp(-b*2.2))),p,.7*k(t,c.norm,.8));dy=100;zo=1.35;look([0,1.9,6.2],[0,1.36,0],32);F(()=>{if(p>.9)for(let i=0;i<5;i++){const s0=Math.floor(t*6)-i;sparks(brk.localToWorld(V(.62,.50,.2)),t-s0/6,s0*13,8,.6);}T(t,c.und2,c.norm-.2,'BEI VOLLBREMSUNG … 🛑',430,200,'#ff7a5c');T(t,c.norm-.2,99,'HELFEN NORMALE BREMSEN',430,190);});}],
// 17 Frage
[c.e-.05,(t,u)=>{const off=16*t;strasse(off,t);auto(C1,off,.05-.25*Math.sin(t*1.3),-1.35);auto(C2,off,.15+.25*Math.sin(t*1.3),1.35);C2.P.auspuff.visible=false;dy=170;zo=1.8;look([7.0,2.5,3.4],[.1,.55,0],32);
 F(()=>{if(t<c.was-.05){T(t,c.e,c.oder-.05,'E-AUTO ⚡ …',430,230,'#7ab4ff');T(t,c.oder-.05,99,'… ODER VERBRENNER?',430,210,'#ff7a5c');}else{big('WAS FÄHRST DU',W/2,385,160,k(t,c.was-.05,.2));big('LIEBER?',W/2,565,210,k(t,c.was+.35,.24),YEL);}const a=p2(C2.car.localToWorld(V(0,1.55,0))),b=p2(C1.car.localToWorld(V(0,1.55,0)));pill('A: E-Auto',cl(a[0],230,850),1330,k(t,c.e+.1,.25),{size:46,col:'#1f7bff',fg:'#fff'});pill('B: Verbrenner',cl(b[0],230,830),b[1]-60,k(t,c.oder+.1,.25),{size:46,col:WHITE,fg:'#c90f0a'});pill('💬 Schreib’s in die Kommentare',W/2,1660,k(t,c.schr+.1,.3),{size:46});pill('+ Folgen',W/2,1765,k(t,c.schr+.9,.3),{size:42,col:WHITE});});}],
];}
function scene(t){C1.reset();C2.reset();for(const c of[C1,C2])c.uni.uP1.value=c.uni.uP2.value=-9;[C1.car,C2.car,road,mot,brk,akk,bike,berg,pts,clouds].forEach(o=>o.visible=false);
 S.background=HALLBG;S.environment=ENVH;S.environmentIntensity=.95;S.fog=fog;hall.visible=floor.visible=true;sun.color.set(0xfff4e2);sun.intensity=1.75;sun.castShadow=true;hemi.intensity=.55;hemi.groundColor.set(0x1a2230);lampI.intensity=0;shadowBox(4);dy=60;zo=1;fx=[];
 let i=0;while(i<SC.length-1&&t>=SC[i+1][0])i++;SC[i][1](t,t-SC[i][0]);hall.children.forEach(c=>{c.visible=c.position.distanceTo(cam.position)>9;});}
const bl=document.createElement('canvas');bl.width=135;bl.height=240;const bx=bl.getContext('2d');
window.render=t=>{scene(t);S.updateMatrixWorld(true);R.render(S,cam);x.globalAlpha=1;x.drawImage(gl,0,0);
 bx.filter='brightness(.62) contrast(3.2)';bx.drawImage(gl,0,0,135,240);x.save();x.globalCompositeOperation='lighter';x.globalAlpha=.12;x.filter='blur(16px)';x.drawImage(bl,0,0,W,H);x.restore();
 const v=x.createRadialGradient(W/2,H*.45,500,W/2,H*.45,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(2,6,16,.62)');x.fillStyle=v;x.fillRect(0,0,W,H);
 header(t);x.save();fx.forEach(f=>{x.save();f();x.restore();});x.restore();x.globalAlpha=1;caption(t);
 for(const [c] of SC){if(!c)continue;const a=Math.abs(t-c);if(a<.10){x.fillStyle=`rgba(255,240,214,${.5*(1-a/.10)})`;x.fillRect(0,0,W,H);}}};
window.ready=Promise.all([document.fonts.load('400 80px Anton'),document.fonts.load('900 80px Inter')]).then(()=>{return true;});window.ok=1;
