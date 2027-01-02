// „Wie funktioniert ein Automatikgetriebe?“ – alle Szenen als reine Funktion der Zeit, Startzeiten hängen an den gesprochenen Wörtern
import {THREE,makeCar,M,box,cyl,std} from "./car.js";
import {makeRoad} from "./turbo.js";
import {makePlanet,makeWandler,makeFan,makeKupplung,makeGetriebe,makeAmpel,makeHebel,makeECU,lerp,cl,TAU} from "./gear.js";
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
const AD=o=>(S.add(o),o);const C1=makeCar(0xc90f0a);AD(C1.car);C1.uni.uP1.value=C1.uni.uP2.value=-9;
const road=AD(makeRoad()),plan=AD(makePlanet()),PU=plan.userData,wand=AD(makeWandler()),fan1=AD(makeFan(0xf08a24,1)),fan2=AD(makeFan(0x2f9bea,-1)),kup=AD(makeKupplung()),getr=AD(makeGetriebe()),GU=getr.userData,ampel=AD(makeAmpel()),heA=AD(makeHebel(true)),heS=AD(makeHebel(false)),ecu=AD(makeECU());
const rLamp=new THREE.Mesh(new THREE.SphereGeometry(.05,16,12),new THREE.MeshBasicMaterial({color:0xffffff}));rLamp.visible=false;S.add(rLamp);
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
function header(t){const g=x.createLinearGradient(0,0,0,430);g.addColorStop(0,'rgba(6,13,30,.88)');g.addColorStop(.6,'rgba(6,13,30,.55)');g.addColorStop(1,'rgba(6,13,30,0)');x.fillStyle=g;x.fillRect(0,0,W,430);txt('WIE FUNKTIONIERT EINE AUTOMATIK?',W/2,168,40,'#e4ecf8',800);txt('Vereinfacht dargestellt · Zahlen sind Beispiele',W/2,212,24,'#c3d0e6',600);}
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
function satz(y=1.42,s=.62,ry=0){labor();plan.visible=true;plan.position.set(0,y,0);plan.scale.setScalar(s);plan.rotation.set(0,ry,0);}
const PP=(r,a,z=.25)=>p2(plan.localToWorld(V(r*Math.cos(a),r*Math.sin(a),z)));
function kasten(t,cut,ry=0,sp=3){labor();getr.visible=true;getr.scale.setScalar(.64);getr.position.set(0,1.35,0);getr.rotation.set(0,ry,0);GU.cut(lerp(1.3,.02,cut));GU.spin(t*sp);}
function build(){const w=at,c={sch:w('schaltet'),aber:w('Aber'),wir:w('Wir'),ganz:w('Ganz'),wan:w('Wandler.'),stell:w('Stell'),pus:w('Pustet'),and:w('dreht'),nur:w('Nur'),oel:w('Öl'),desh:w('Deshalb'),aus:w('nicht'),und:w('Und'),br:w('Bremse'),dah:w('Dahinter'),trick:w('Trick:'),zahn:w('Zahnräder,'),plan:w('Planeten'),son:w('Sonne'),und1:w('Und',1),hae:w('Hältst'),d1:w('dreht',1),lang:w('langsam,'),kraft:w('viel'),per:w('Perfekt'),verb:w('Verbindest'),d2:w('dreht',2),gen:w('genauso'),per2:w('Perfekt',1),und2:w('Und',2),pl2:w('Planeten',1),d3:w('dreht',3),rue:w('rückwärts.'),das:w('Das'),fest:w('Festhalten'),losl:w('loslassen:'),das1:w('Das',1),kup:w('Kupplungen'),oeld:w('Öldruck.'),ein:w('Ein'),wann:w('wann.'),das2:w('Das',2),zw:w('Zehntelsekunden.'),und3:w('Und',3),acht:w('acht'),auto:w('Automatik'),oder:w('oder'),was:w('Was'),schr:w('Schreib')};window.TT=c;
const G0=[0,c.sch-.95,c.sch-.15,c.sch+.5,c.sch+1.1];
SC=[
// 1 Gas, schaltet allein
[0,(t,u)=>{let g=0;while(g<4&&t>=G0[g+1])g++;const off=9*t+1.9*t*t,jk=t>.5?Math.exp(-(t-G0[g])*7):0;strasse(off,t);auto(C1,off,0,0,.02*jk);dy=90;zo=1.55;look([lerp(6.4,6.9,k(t,0,4)),1.45,lerp(5.4,4.2,k(t,0,4))],[.1+.05*jk,.75,0],32);
 F(()=>{streaks(t,.5*k(t,.6,2));T(t,-1,c.sch-.1,'DU GIBST NUR GAS …',430,190);T(t,c.sch-.1,99,'ES SCHALTET ALLEIN!',430,200,YEL);gang(String(g+1),W/2,1320,t-G0[g]);});}],
// 2 Wer schaltet?
[c.aber-.05,(t,u)=>{labor();C1.car.visible=true;const q=eio(k(t,c.aber+.15,.6));C1.only(['motor','getriebe','achsen','auspuff','boden','radVR','radVL','radHR','radHL','cockpit','sitzVL','sitzVR','sitzH',...(q<.5?['rohbau','haube','dach','tuerVR','tuerHR','stossV','lichtV','grill','heck','stossH','lichtH']:[])]);const a=lerp(.55,.25,eio(k(t,c.aber,2)));dy=150;zo=1.85;look([.5+6.6*Math.sin(a),2.6,6.6*Math.cos(a)],[.15,.6,0],32);
 F(()=>{T(t,c.aber,99,'WER SCHALTET DA?',430,210);const [X,Y]=p2(V(.82,.46,0));x.strokeStyle=YEL;x.lineWidth=10;x.beginPath();x.arc(X,Y,(105+9*Math.sin(t*8))*eo(k(t,c.aber+.7,.25)),0,TAU);x.stroke();pfeil([X,Y-330],[X,Y-130],k(t,c.aber+.8,.3));pill('Getriebe',X,Y-390,k(t,c.aber+.8,.25),{size:52});});}],
// 3 Aufschneiden
[c.wir-.05,(t,u)=>{const q=eio(k(t,c.wir+.55,.8));kasten(t,q,lerp(-.55,-.12,q),3);dy=90;zo=1.5;look([.2,2.1,6.3],[0,1.30,0],32);F(()=>{T(t,c.wir,99,'WIR SCHNEIDEN ES AUF!',430,200);if(q>0&&q<1){const X=lerp(60,1020,q);glow(X,1000,200,'rgba(255,200,90,.9)',.8);}});}],
// 4 Wandler
[c.ganz-.05,(t,u)=>{kasten(t,1,-.12,3);const z=eio(k(t,c.ganz,.9));dy=90;zo=lerp(1.5,1.0,z);look([lerp(.2,-.95,z),lerp(2.1,1.8,z),6.0],[lerp(0,-.72,z),1.34,0],32);F(()=>{T(t,c.ganz,c.wan-.1,'GANZ VORNE …',430,210);T(t,c.wan-.1,99,'DER WANDLER',430,220,YEL);const a=p2(getr.localToWorld(V(-1.42,.66,0)));pfeil([a[0],a[1]-190],[a[0],a[1]-20],k(t,c.wan-.1,.25));pill('Motorseite',a[0],a[1]-240,k(t,c.wan-.1,.2),{size:54});});}],
// 5 Zwei Ventilatoren
[c.stell-.05,(t,u)=>{labor();fan1.visible=fan2.visible=true;const q=eo(k(t,c.stell,.5)),q2=eo(k(t,c.stell+.25,.5));fan1.position.set(lerp(-2.6,-.72,q),.25,0);fan2.position.set(lerp(2.6,.72,q2),.25,0);fan1.rotation.y=.25;fan2.rotation.y=-.25;const a=Math.max(0,t-c.pus+.2),b=Math.max(0,t-c.and+.25);fan1.userData.rot.rotation.x=-(a<1?9*a*a:9+18*(a-1));fan2.userData.rot.rotation.x=-(b<1.4?4.5*b*b:8.8+12.6*(b-1.4));
 const e=k(t,c.pus,.3);P(i=>{const h=(t*1.5+i/90)%1;if(rnd(i*3)>e||t<c.pus)return null;const r=.10+.46*rnd(i*5),an=i*2.4+t*4+h*2;return [lerp(-.36,.36,h)*1.0,1.40+r*Math.cos(an),r*Math.sin(an),.020+.008*rnd(i),0xbfe6ff];},90);dy=90;zo=1.5;look([.5,1.9,5.6],[0,1.15,0],32);
 F(()=>{T(t,c.stell,c.pus-.05,'ZWEI VENTILATOREN',430,200);T(t,c.pus-.05,c.and-.05,'EINER PUSTET … 💨',430,200,'#ffab5c');T(t,c.and-.05,99,'DER ANDERE DREHT MIT!',430,200,'#58c4ff');});}],
// 6 Öl im Wandler
[c.nur-.05,(t,u)=>{labor();wand.visible=true;wand.scale.setScalar(.80);wand.position.set(0,1.38,0);wand.rotation.set(0,.0,0);const g=lerp(.75,.34,eio(k(t,c.nur,.7)));wand.userData.set(t*7,t*5.9,g);
 P(i=>{const b=t*7+rnd(i)*TAU,an=t*6.4+i*2.399,rr=.30*(.55+.45*rnd(i*3)),X=-Math.cos(b)*(rr+g*.9),r=.66+rr*Math.sin(b);return [X*.8,1.38+r*.8*Math.cos(an),r*.8*Math.sin(an),.026,mix(0xffc22e,0xff8a1e,rnd(i*7))];},260);dy=90;zo=1.45;look([lerp(2.6,1.9,u/3),2.15,5.4],[0,1.34,0],32);
 F(()=>{T(t,c.nur,c.oel-.1,'NUR IST HIER …',430,210);T(t,c.oel-.1,99,'ÖL DRIN STATT LUFT!',430,200,YEL);pill('Motor',235,1370,k(t,c.nur+.3,.2),{size:50,col:'#ffab5c'});pill('Getriebe',840,1370,k(t,c.nur+.5,.2),{size:50,col:'#58c4ff'});});}],
// 7+8 Ampel: Motor bleibt an / rollt los
...[0,1].map(z=>[z?c.und-.05:c.desh-.05,(t,u)=>{const ro=z?Math.max(0,t-c.und-.6):0,X=.55*ro*ro*(ro<1.6?1:0)+(ro>=1.6?1.41+1.76*(ro-1.6):0);strasse(3,t);auto(C1,X,X-.6);C1.car.position.y=.004*Math.sin(t*70)*(z?.5:1);ampel.visible=true;ampel.position.set(.95,0,-2.1);ampel.rotation.y=.35;ampel.userData.set(z&&t>c.und+.45?2:0);if(!z||ro<=0)P(i=>{const h=(t*.5+i/60)%1,a=rnd(i*3);return [-2.75-1.1*h,.30+.5*h*(a-.1),.46+(rnd(i*5)-.5)*.6*h,.02+.07*h,mix(0xd8dee8,0xaab4c4,h)];},60);dy=130;zo=2.05;look([2.6,1.8,7.2],[.1+.30*X,1.35,0],32);
 F(()=>{if(!z){T(t,c.desh,c.aus-.25,'DESHALB …',430,220);T(t,c.aus-.25,99,'MOTOR GEHT NICHT AUS',430,200,YEL);const q=p2(V(.85,.95,.9));emo('🔁',q[0],q[1],0,1);pill('Motor läuft',q[0]+60,q[1]-175+6*Math.sin(t*30),k(t,c.desh+.3,.25),{size:44,col:'#38d98a'});}
  else{T(t,c.und,c.und+.55,'UND DESHALB …',430,210);T(t,c.und+.55,99,'ROLLT ES VON ALLEIN LOS',430,190,YEL);pill(t>c.und+.45?'Bremse: los':'Bremse: gedrückt',W/2,1400,k(t,c.und+.1,.2),{size:50,col:t>c.und+.45?'#38d98a':'#ff7a5c'});}});}]),
// 9 Dahinter: der Trick
[c.dah-.05,(t,u)=>{kasten(t,1,-.12,3);const z=eio(k(t,c.dah,1));dy=90;zo=lerp(1.3,.86,z);look([lerp(-.9,.35,z),1.9,6.0],[lerp(-.7,.06,z),1.34,0],32);F(()=>{T(t,c.dah,c.trick-.1,'DAHINTER …',430,210);T(t,c.trick-.1,99,'KOMMT DER TRICK!',430,210,YEL);[-.55,.05,.65].forEach((X,i)=>{const a=p2(getr.localToWorld(V(X,-.5,.3)));pfeil([a[0],a[1]+210],[a[0],a[1]+40],k(t,c.trick-.1+i*.12,.25));});});}],
// 10 Planeten um Sonne
[c.zahn-.05,(t,u)=>{satz(1.42,.62,lerp(-.75,-.12,eio(k(t,c.zahn,1.1))));PU.ringFest(-t*2.6);dy=90;zo=1.22;look([0,1.85,6.0],[0,1.40,0],32);
 F(()=>{T(t,c.zahn,c.plan-.1,'ZAHNRÄDER …',430,210);T(t,c.plan-.1,c.son-.2,'WIE PLANETEN …',430,210,'#58c4ff');T(t,c.son-.2,99,'UM EINE SONNE ☀️',430,210,YEL);const s=PP(0,0,.6);glow(s[0],s[1],260,'rgba(255,190,50,.9)',.55*k(t,c.son-.2,.3));const a=PP(.7,plan.userData.car.rotation.z);pill('Ring',870,1310,k(t,c.zahn+.4,.2),{size:50,col:'#ff7a4a',fg:'#fff'});pill('Planeten',540,1390,k(t,c.plan,.2),{size:50,col:'#58c4ff'});pill('Sonne',210,1310,k(t,c.son-.1,.2),{size:50});});}],
// 11 Ring fest
[c.und1-.05,(t,u)=>{satz(1.52,.56,-.12);const s=-(t)*3.2,q=eio(k(t,c.hae+.1,.4));PU.clamp(t<c.hae?0:q);if(t<c.hae)PU.clamp(-1);const o=PU.ringFest(s);dy=90;zo=1.3;look([0,1.9,6.0],[0,1.33,0],32);
 F(()=>{T(t,c.und1,c.hae-.05,'JETZT PASS AUF! 👀',430,200);T(t,c.hae-.05,c.d1-.05,'RING FESTHALTEN 🔒',430,200,'#ff7a5c');T(t,c.d1-.05,c.kraft-.3,'HINTEN: LANGSAM …',430,200);T(t,c.kraft-.3,99,'… ABER VIEL KRAFT! 💪',430,200,YEL);uhr(250,1270,s,'rein: schnell',YEL,k(t,c.hae+.4,.25));uhr(830,1270,o,'raus: langsam','#38d98a',k(t,c.d1,.25));pill('ca. 3,5× Kraft',W/2,1270,k(t,c.kraft-.1,.25),{size:36,col:WHITE});});}],
// 12 Anfahren
[c.per-.05,(t,u)=>{const off=40+2.6*u*u+1.5*u;strasse(off,t);auto(C1,off,0,0,.04*(1-k(u,0,1.6)));dy=90;zo=1.5;look([5.6,1.0,5.0],[.1,.75,0],32);F(()=>{T(t,c.per,99,'PERFEKT ZUM ANFAHREN',430,190,'#38d98a');gang('1',W/2,1320,u,'#38d98a');});}],
// 13 Alles verbunden
[c.verb-.05,(t,u)=>{satz(1.52,.56,-.12);const s=-(t)*3.2,b=c.d2-.1,sb=-b*3.2;if(t<b)PU.set(s,s*.2857);else PU.set(s,sb*.2857+(s-sb));const o=t<b?s*.2857:sb*.2857+(s-sb);dy=90;zo=1.3;look([0,1.9,6.0],[0,1.33,0],32);const on=k(t,b,.2);
 F(()=>{const m=PP(0,0,0);glow(m[0],m[1],430,'rgba(60,230,150,.9)',.35*on*(.7+.3*Math.exp(-(t-b)*3)));T(t,c.verb,c.gen-.1,'ALLES VERBINDEN 🔗',430,200);T(t,c.gen-.1,99,'GENAUSO SCHNELL!',430,210,YEL);uhr(250,1270,s,'rein',YEL,k(t,c.verb+.1,.25));uhr(830,1270,s-(s-o)*(1-on)*0-(on?0:0),'raus','#38d98a',k(t,b,.25));pill('1 : 1',W/2,1270,k(t,c.gen-.1,.25),{size:50,col:WHITE});});}],
// 14 Hohes Tempo
[c.per2-.05,(t,u)=>{const off=30*t;strasse(off,t);auto(C1,off);dy=90;zo=1.5;look([7.0,1.0+.01*Math.sin(t*60),3.6],[.3,.75,0],32);F(()=>{streaks(t,1);T(t,c.per2,99,'PERFEKT FÜR HOHES TEMPO',430,190,YEL);});}],
// 15 Planeten fest -> rückwärts
[c.und2-.05,(t,u)=>{satz(1.52,.56,-.12);const s=-(t-c.und2)*3.0,b=c.pl2+.1,f=u=>u;const sb=-(b-c.und2)*3;const tc=t<b?s*.2857:sb*.2857;const o=PU.set(s,tc);dy=90;zo=1.3;look([0,1.9,6.0],[0,1.33,0],32);
 F(()=>{T(t,c.und2,c.d3-.1,'PLANETEN FESTHALTEN 🔒',430,200,'#58c4ff');T(t,c.d3-.1,99,'RING DREHT RÜCKWÄRTS!',430,200,'#ff7a5c');const q=k(t,b,.2);for(let i=0;i<4;i++){const a=PP(.7,tc+i*TAU/4,.35);emo('🔒',a[0],a[1],74,q);}uhr(250,1270,s,'rein',YEL,k(t,c.und2+.2,.25));uhr(830,1270,o,'raus: rückwärts','#ff7a4a',k(t,c.d3-.05,.25));});}],
// 16 Rückwärtsgang
[c.das-.05,(t,u)=>{const off=60-2.6*u-.6*u*u;strasse(off,t);auto(C1,off);dy=90;zo=1.45;look([-6.4,1.7,4.0],[-.9,.7,0],32);F(()=>{for(const z of[-.52,.52]){const a=p2(V(-2.14,.72,z));glow(a[0],a[1],150,'rgba(255,255,255,1)',.9);}T(t,c.das,99,'DER RÜCKWÄRTSGANG!',430,200,YEL);gang('R',W/2,1340,u,WHITE);});}],
// 17 Kupplungen mit Öldruck
[c.fest-.05,(t,u)=>{labor();kup.visible=true;kup.scale.setScalar(.82);kup.position.set(.05,1.38,0);kup.rotation.set(0,0,0);const t1=c.fest+.15,t2=c.losl,t3=c.kup+.15;const p=t<t2?eio(k(t,t1,.3)):t<t3?1-eio(k(t,t2,.3)):eio(k(t,t3,.3));const on=(a,b)=>Math.max(0,Math.min(t,b)-a);const s=t*5,bb=5*(on(t1+.2,t2)+on(t3+.2,99));kup.userData.set(s,bb,p);
 P(i=>{if(t<c.kup-.1)return null;const h=(t*.9+rnd(i*1.7))%1,a=i*2.399,r=.28+.32*rnd(i*3);return [lerp(-.72,-.50+.20*p,h)*.82+.05,1.38+r*.82*Math.cos(a),r*.82*Math.sin(a),.030,mix(0xffc22e,0xff8a1e,rnd(i))];},110);dy=90;zo=1.5;look([1.9,2.1,5.6],[.05,1.33,0],32);
 F(()=>{T(t,c.fest,c.losl-.05,'FESTHALTEN …',430,220,'#38d98a');T(t,c.losl-.05,c.kup-.1,'… UND LOSLASSEN',430,210,'#ff7a5c');T(t,c.kup-.1,c.oeld-.1,'DAS MACHEN KUPPLUNGEN',430,190);T(t,c.oeld-.1,99,'MIT ÖLDRUCK! 🛢️',430,210,YEL);pill(p>.5?'zusammengepresst: dreht mit':'offen: dreht frei',W/2,1390,k(t,c.fest+.2,.2),{size:46,col:p>.5?'#38d98a':'#ff7a5c'});});}],
// 18 Computer
[c.ein-.05,(t,u)=>{labor();ecu.visible=true;ecu.position.set(0,1.62,0);ecu.scale.setScalar(.82);ecu.rotation.set(.28,-.45+.2*u,0);dy=90;zo=1.3;look([0,2.5,5.6],[0,1.28,0],32);F(()=>{T(t,c.ein,c.wann-.15,'EIN COMPUTER …',430,210);T(t,c.wann-.15,99,'ENTSCHEIDET, WANN',430,210,YEL);[['Tempo','62 km/h'],['Gaspedal','leicht'],['Nächster Gang','4 ✅']].forEach(([a,b],i)=>{const p=k(t,c.ein+.25+i*.35,.25);if(p<=0)return;x.save();x.globalAlpha=eo(p);x.fillStyle='rgba(8,18,40,.92)';rr(150,1120+i*104,780,88,30);x.fill();x.strokeStyle=i===2?'#38d98a':'rgba(160,190,235,.6)';x.lineWidth=4;x.stroke();txt(a,190,1166+i*104,42,'#c9d6ea',800,'left');txt(b,890,1166+i*104,44,i===2?'#38d98a':WHITE,900,'right');x.restore();});});}],
// 19 0,2 Sekunden
[c.das2-.05,(t,u)=>{kasten(t,1,-.12,6);dy=90;zo=1.42;look([.2,2.0,6.2],[0,1.30,0],32);const b=c.zw+.05,d=t>b;F(()=>{T(t,c.das2,c.zw-.35,'SO SCHNELL GEHT DAS:',430,190);if(t>=c.zw-.35)big('0,2 SEKUNDEN',W/2,430,230,k(t,c.zw-.35,.2),YEL);gang('3',330,1330,9,d?'#5d6f8d':YEL);gang('4',750,1330,d?t-b:9,d?'#38d98a':'#5d6f8d');pfeil([465,1330],[615,1330],k(t,c.das2+.3,.3),WHITE);});}],
// 20 Acht Gänge
[c.und3-.05,(t,u)=>{const off=24*t;strasse(off,t);auto(C1,off);dy=90;zo=1.55;look([6.4,1.5,lerp(5.2,4.2,k(u,0,3))],[.1,.75,0],32);F(()=>{streaks(t,.5);T(t,c.und3,c.acht-.1,'VIELE AUTOS HABEN …',430,190);T(t,c.acht-.1,99,'HEUTE 8 GÄNGE!',430,220,YEL);for(let i=0;i<8;i++){const p=k(t,c.und3+.2+i*(c.acht-c.und3)/8,.2);if(p<=0)continue;const X=135+i*116,q=bo(p);x.save();x.translate(X,1340);x.scale(q,q);x.fillStyle=i===7?'#38d98a':YEL;rr(-50,-62,100,124,26);x.fill();txt(String(i+1),0,4,70,NAVY);x.restore();}});}],
// 21 Automatik oder Schaltung
[c.auto-.05,(t,u)=>{labor();heA.visible=heS.visible=true;const q=eo(k(t,c.auto,.4)),r=eo(k(t,c.oder,.4));heA.scale.setScalar(.80);heS.scale.setScalar(.80);heA.position.set(lerp(-2.4,-.54,q),1.05,0);heS.position.set(lerp(2.6,.54,r),1.05,0);heA.rotation.set(.42,.12,0);heS.rotation.set(.42,-.12,0);heA.userData.K.position.set(-.084,0,lerp(-.40,.39,eio(k(t,c.auto+.35,.7))));const ph=(t*.9)%4,i=Math.floor(ph),f=eio(cl((ph-i)*2.2)),W4=[[0,-.28],[0,.28],[0,-.28],[0,.28]],a=W4[i],b=W4[(i+1)%4];heS.userData.K.position.set(0,0,lerp(a[1],b[1],f));dy=70;zo=1.2;look([0,2.5,5.8],[0,1.22,0],32);
 F(()=>{if(t<c.was-.05){T(t,c.auto,c.oder-.05,'AUTOMATIK …',430,230,YEL);T(t,c.oder-.05,99,'… ODER SCHALTUNG?',430,210,'#7ab4ff');}else{big('WAS FÄHRST DU',W/2,385,160,k(t,c.was-.05,.2));big('LIEBER?',W/2,565,210,k(t,c.was+.35,.24),YEL);}pill('A: Automatik',270,1400,k(t,c.auto+.2,.25),{size:46});pill('B: Schaltung',810,1400,k(t,c.oder+.2,.25),{size:46,col:'#1f7bff',fg:'#fff'});pill('💬 Schreib’s in die Kommentare',W/2,1660,k(t,c.schr+.1,.3),{size:46});pill('+ Folgen',W/2,1765,k(t,c.schr+.9,.3),{size:42,col:WHITE});});}],
];}
function scene(t){C1.reset();C1.uni.uP1.value=C1.uni.uP2.value=-9;[C1.car,road,plan,wand,fan1,fan2,kup,getr,ampel,heA,heS,ecu,pts,clouds].forEach(o=>o.visible=false);PU.clamp(-1);
 S.background=HALLBG;S.environment=ENVH;S.environmentIntensity=.95;S.fog=fog;hall.visible=floor.visible=true;sun.color.set(0xfff4e2);sun.intensity=1.75;sun.castShadow=true;hemi.intensity=.55;hemi.groundColor.set(0x1a2230);lampI.intensity=0;shadowBox(4);dy=60;zo=1;fx=[];
 let i=0;while(i<SC.length-1&&t>=SC[i+1][0])i++;SC[i][1](t,t-SC[i][0]);hall.children.forEach(c=>{c.visible=c.position.distanceTo(cam.position)>9;});}
const bl=document.createElement('canvas');bl.width=135;bl.height=240;const bx=bl.getContext('2d');
window.render=t=>{scene(t);S.updateMatrixWorld(true);R.render(S,cam);x.globalAlpha=1;x.drawImage(gl,0,0);
 bx.filter='brightness(.62) contrast(3.2)';bx.drawImage(gl,0,0,135,240);x.save();x.globalCompositeOperation='lighter';x.globalAlpha=.12;x.filter='blur(16px)';x.drawImage(bl,0,0,W,H);x.restore();
 const v=x.createRadialGradient(W/2,H*.45,500,W/2,H*.45,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(2,6,16,.62)');x.fillStyle=v;x.fillRect(0,0,W,H);
 header(t);x.save();fx.forEach(f=>{x.save();f();x.restore();});x.restore();x.globalAlpha=1;caption(t);
 for(const [c] of SC){if(!c)continue;const a=Math.abs(t-c);if(a<.10){x.fillStyle=`rgba(255,240,214,${.5*(1-a/.10)})`;x.fillRect(0,0,W,H);}}};
window.ready=Promise.all([document.fonts.load('400 80px Anton'),document.fonts.load('900 80px Inter')]).then(()=>{return true;});window.ok=1;
