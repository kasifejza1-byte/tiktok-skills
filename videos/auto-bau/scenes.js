// „So wird ein Auto gebaut“ – alle Szenen als reine Funktion der Zeit: render(t)
import {THREE,makeCar,M,box,cyl,std,WX,sec} from './car.js';
const W=1080,H=1920,cv=document.getElementById('c'),x=cv.getContext('2d');
const YEL='#F2B33D',WHITE='#fff',NAVY='#0b1830';
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t,k=(t,a,d)=>cl((t-a)/d);
const eo=t=>1-(1-t)**3,ei=t=>t**3,eio=t=>t<.5?4*t**3:1-(-2*t+2)**3/2,bo=t=>t<=0?0:t>=1?1:1+2.2*(t-1)**3+1.2*(t-1)**2;
const rnd=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s);};
const V=(a,b,c)=>new THREE.Vector3(a,b,c);
/* ---------- Renderer, Licht, Fabrik ---------- */
const gl=document.createElement('canvas');
const R=new THREE.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.0;
const S=new THREE.Scene();S.background=new THREE.Color(0x0e1c36);S.fog=new THREE.Fog(0x0e1c36,14,34);
{const e=new THREE.Scene();e.background=new THREE.Color(0x1c2c48);const b=(w,h,d,a,y,z,c,i)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i)}));m.position.set(a,y,z);e.add(m);};
 b(12,.1,1.1,0,5,0,0xffffff,16);b(12,.1,.6,0,4.2,3.6,0xffffff,12);b(12,.1,.6,0,4.2,-3.6,0xffffff,12);b(.1,3,5,8,2.4,0,0xdcecff,4);b(.1,3,5,-8,2.4,0,0xffd9a0,3);b(10,2.2,.1,0,2,9,0xcfe4ff,2.2);b(10,2.2,.1,0,2,-9,0xcfe4ff,1.6);b(30,.1,30,0,-1.4,0,0x1a2436,1);
 S.environment=new THREE.PMREMGenerator(R).fromScene(e,.015).texture;S.environmentIntensity=.95;}
const sun=new THREE.DirectionalLight(0xfff4e2,1.75);sun.position.set(3.5,9,5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:1,far:24});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;sun.shadow.radius=4;S.add(sun,sun.target);
S.add(new THREE.HemisphereLight(0x9fc4ff,0x1a2230,.55));
const G=()=>{const g=new THREE.Group();S.add(g);return g;};
const flT=document.createElement('canvas');flT.width=flT.height=1024;{const c=flT.getContext('2d');c.fillStyle='#22324f';c.fillRect(0,0,1024,1024);for(let i=0;i<1400;i++){c.fillStyle=`rgba(${rnd(i)>.5?'255,255,255':'0,0,0'},.025)`;c.fillRect(rnd(i+.3)*1024,rnd(i+.6)*1024,60*rnd(i+.1),4);}c.strokeStyle='#33476b';c.lineWidth=5;c.strokeRect(0,0,1024,1024);}
const ft=new THREE.CanvasTexture(flT);ft.wrapS=ft.wrapT=THREE.RepeatWrapping;ft.repeat.set(30,30);ft.anisotropy=8;ft.colorSpace=THREE.SRGBColorSpace;
const floor=new THREE.Mesh(new THREE.PlaneGeometry(70,70),new THREE.MeshStandardMaterial({map:ft,roughness:.42,metalness:.25}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;S.add(floor);
const hall=G();{const col=std(0x2a3d60,{roughness:.7}),em=new THREE.MeshBasicMaterial({color:0xdcebff,fog:true}),yl=std(0xf2b33d,{roughness:.6});
 for(let i=-4;i<=4;i++)for(const z of[-8.5]){const m=box(.45,8,.45,col,i*5,4,z,0);m.castShadow=false;hall.add(m);const q=box(.47,.5,.47,yl,i*5,1,z,0);q.castShadow=false;hall.add(q);}
 for(const z of[-6,-2.6,2.6,6])for(let i=-4;i<=4;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(3,.07,.22),em);m.position.set(i*5,7,z);hall.add(m);}
 for(let i=-4;i<=4;i++){const m=box(.25,.4,18,col,i*5+2.5,7.4,0,0);m.castShadow=false;hall.add(m);}
 for(const z of[-3.4,3.4]){const m=box(44,.012,.10,yl,0,.006,z,0);m.castShadow=false;hall.add(m);}}
// Kontakt-Schatten unter dem Auto
const aoC=document.createElement('canvas');aoC.width=aoC.height=256;{const c=aoC.getContext('2d'),g=c.createRadialGradient(128,128,10,128,128,128);g.addColorStop(0,'rgba(0,0,0,.85)');g.addColorStop(.55,'rgba(0,0,0,.55)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,256,256);}
const aoT=new THREE.CanvasTexture(aoC);const mkAO=()=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(5.2,2.7),new THREE.MeshBasicMaterial({map:aoT,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.012;S.add(m);return m;};
const ao=mkAO();
const cam=new THREE.PerspectiveCamera(32,W/H,.1,80);
/* ---------- Autos ---------- */
const C=makeCar(0xe8261c);S.add(C.car);
const LINE=[0xf2b33d,0x1f7bff,0xe8261c,0x18b57a,0xf4f6f8,0x8a3ffc].map(c=>{const o=makeCar(c);S.add(o.car);o.ao=mkAO();o.reset();o.uni.uP2.value=o.uni.uP1.value=-9;o.hide(['motor','getriebe','auspuff','achsen']);return o;});
const DRIVE=['motor','getriebe','achsen','auspuff'],WHEEL=['radVR','radVL','radHR','radHL'],DOOR=['tuerVR','tuerVL','tuerHR','tuerHL'],SHELL=['rohbau','boden','radhaus','haube','dach','heck'],GLAS=C.glass,FRONT=['stossV','stossH','grill','lichtV','lichtH'],SITZ=['sitzVL','sitzVR','sitzH'];
/* ---------- Presse ---------- */
const press=G(),ram=new THREE.Group(),sheet=box(1.25,.014,1.75,std(0xb9c6d2,{metalness:.9,roughness:.28}),0,0,0,.004);
{const b=std(0x2c6fd1,{roughness:.45,metalness:.3}),hz=std(0xf2b33d,{roughness:.5});
 press.add(box(2.6,.85,2.5,b,0,.425,0,.05),box(2.0,.16,2.1,M.steel,0,.93,0,.02),box(2.62,.10,2.52,hz,0,.80,0,.01));
 for(const a of[-1.12,1.12])for(const z of[-1.05,1.05])press.add(cyl(.10,4.2,M.alu,a,2.6,z));
 press.add(box(2.8,.8,2.6,b,0,4.7,0,.06));
 ram.add(box(2.55,.62,2.45,b,0,.55,0,.05),box(1.9,.26,2.05,M.steel,0,.13,0,.02),box(2.57,.10,2.47,hz,0,.32,0,.01));for(const a of[-.55,.55])ram.add(cyl(.17,3.2,M.alu,a,2.4,0));press.add(ram,sheet);}
/* ---------- Roboter ---------- */
const rb=[],L1=1.25,L2=1.15;
function robot(px,pz){const o=std(0xf2b33d,{roughness:.38,metalness:.15}),d=M.dark,g=G();g.position.set(px,0,pz);
 g.add(cyl(.40,.12,d,0,.06,0),cyl(.28,.34,o,0,.28,0,'y',.24));const tur=new THREE.Group();tur.position.y=.45;g.add(tur);tur.add(box(.46,.42,.44,o,0,.16,0,.07),cyl(.17,.56,d,0,.32,0,'z'));
 const a1=new THREE.Group();a1.position.y=.32;tur.add(a1);a1.add(box(L1+.12,.24,.22,o,L1/2,0,0,.09),cyl(.14,.44,d,L1,0,0,'z'),box(L1*.6,.06,.26,d,L1/2,.10,0,.02));
 const a2=new THREE.Group();a2.position.x=L1;a1.add(a2);a2.add(box(.42,.27,.27,o,.02,.04,0,.08),box(L2-.1,.17,.17,o,L2/2,0,0,.06),cyl(.085,.24,d,L2,0,0,'z'));
 const tl=new THREE.Group();tl.position.x=L2;a2.add(tl);tl.add(box(.16,.14,.14,d,.08,0,0,.03),cyl(.035,.22,M.copper,.24,.05,0,'x',.015),cyl(.035,.22,M.copper,.24,-.05,0,'x',.015));
 const r={g,tur,a1,a2,tl,reach(p){const yaw=Math.atan2(-(p.z-pz),p.x-px);tur.rotation.y=yaw;const u=Math.hypot(p.x-px,p.z-pz)-.30,v=p.y-.77;const D=Math.min(Math.hypot(u,v),L1+L2-.02),al=Math.atan2(v,u),c1=Math.acos(cl((L1*L1+D*D-L2*L2)/(2*L1*D),-1,1)),th=al+c1,ex=Math.cos(th)*L1,ey=Math.sin(th)*L1,f=Math.atan2(v-ey,u-ex);a1.rotation.z=th;a2.rotation.z=f-th;tl.rotation.z=-f;}};rb.push(r);return r;}
robot(1.35,2.55);robot(-1.35,2.55);robot(1.35,-2.55);robot(-1.35,-2.55);
const jig=G();for(const a of[-.75,.75])for(const z of[-.45,.45])jig.add(box(.16,.62,.16,M.iron,a,.31,z,.02));jig.add(box(3.4,.10,1.3,std(0x33507f),0,.05,0,.02));
/* ---------- Lackier-Bogen, Hänger, Hebebühne, Schrauben, Band ---------- */
const arch=G();{const w=std(0xe8eef5,{roughness:.4}),em=new THREE.MeshBasicMaterial({color:0xbfe2ff});for(const z of[-1.75,1.75]){arch.add(box(.26,2.75,.16,w,0,1.38,z,.04),box(.05,2.4,.03,em,.12,1.38,z-Math.sign(z)*.09,0));for(let i=0;i<4;i++)arch.add(cyl(.05,.26,M.dark,0,.45+i*.45,z-Math.sign(z)*.2,'z',.05));}
 arch.add(box(.26,.18,3.66,w,0,2.72,0,.04),box(.05,.03,3.2,em,.12,2.62,0,0));for(let i=-1;i<=1;i++)arch.add(cyl(.05,.26,M.dark,0,2.52,i*.6));}
const hang=G();{const y=std(0xf2b33d,{roughness:.45});for(const a of[-.75,.75]){for(const z of[-1.16,1.16])hang.add(box(.12,2.35,.10,y,a,1.25,z,.03),box(.12,.09,.55,y,a,.13,z*.80,.03));hang.add(box(.16,.14,2.44,y,a,2.42,0,.03),cyl(.03,6,M.iron,a,5.4,0));}hang.add(box(1.9,.14,.2,y,0,2.5,0,.03));}
const lift=G();{lift.add(box(3.9,.10,1.25,std(0x33507f,{metalness:.3}),0,-.05,0,.03),box(3.92,.04,1.27,std(0xf2b33d),0,-.03,0,.01));for(const a of[-.9,.9])lift.add(cyl(.12,3,M.alu,a,-1.6,0));for(const [a,h] of[[1.4,.24],[-1.38,.18],[.6,.26],[-.4,.12]])lift.add(box(.18,h,.5,M.iron,a,h/2,0,.02));}
const pit=G();{const m=new THREE.Mesh(new THREE.PlaneGeometry(4.3,1.6),new THREE.MeshBasicMaterial({color:0x03060c}));m.rotation.x=-Math.PI/2;m.position.y=.008;pit.add(m);const y=std(0xf2b33d);for(const z of[-.84,.84])pit.add(box(4.5,.02,.08,y,0,.012,z,0));for(const a of[-2.2,2.2])pit.add(box(.08,.02,1.7,y,a,.012,0,0));}
const BOLT=[[1.0,.44],[1.0,-.44],[-1.0,.44],[-1.0,-.44]],bolts=BOLT.map(()=>{const g=G();g.add(cyl(.05,.05,M.gold,0,0,0,'y',.05,6),cyl(.024,.24,M.steel,0,.14,0));return g;});
const belt=G();{belt.add(box(60,.05,2.5,std(0x17202f,{roughness:.7}),0,.0,0,0));for(const z of[-1.3,1.3])belt.add(box(60,.12,.12,std(0xf2b33d),0,.05,z,0));}
const slat=[];for(let i=0;i<60;i++){const m=box(.05,.012,2.4,std(0x3a4a66),0,.03,0,0);m.castShadow=false;belt.add(m);slat.push(m);}
const disc=G();disc.add(cyl(2.75,.10,std(0x1b2c4c,{roughness:.3,metalness:.5}),0,.0,0,'y',2.75,80));{const r=new THREE.Mesh(new THREE.TorusGeometry(2.72,.025,8,96),new THREE.MeshBasicMaterial({color:0xf2b33d}));r.rotation.x=Math.PI/2;r.position.y=.05;disc.add(r);}
const SETS=[press,jig,arch,hang,lift,pit,belt,disc,...rb.map(r=>r.g),...bolts];
/* ---------- 2D-Bausteine ---------- */
let WORDS=[];window.setWords=w=>WORDS=w;
const proj=v=>{const p=v.clone().project(cam);return [(p.x+1)/2*W,(1-p.y)/2*H,p.z];};
const wp=o=>{o.updateWorldMatrix(true,false);return new THREE.Vector3().setFromMatrixPosition(o.matrixWorld);};
function txt(s,X,Y,size,col=WHITE,weight=900,al='center',font='Inter'){x.font=`${weight} ${size}px ${font}`;x.fillStyle=col;x.textAlign=al;x.textBaseline='middle';x.fillText(s,X,Y);}
function sub(s,X,Y,size,col=WHITE){x.font=`900 ${size}px Inter`;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=size*.28;x.strokeStyle='rgba(5,12,28,.92)';x.strokeText(s,X,Y);x.fillStyle=col;x.fillText(s,X,Y);}
function rr(a,b,w,h,r){x.beginPath();x.roundRect(a,b,w,h,r);}
function pill(s,X,Y,p,{size=46,col=YEL,fg=NAVY}={}){if(p<=0)return;const q=bo(cl(p));x.save();x.translate(X,Y);x.scale(q,q);x.font=`900 ${size}px Inter`;const w=x.measureText(s).width+size*1.2,h=size*1.75;x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=20;x.shadowOffsetY=6;x.fillStyle=col;rr(-w/2,-h/2,w,h,h/2);x.fill();x.shadowColor='transparent';txt(s,0,3,size,fg);x.restore();}
function label(s,v,dx,dy,p,col=YEL){if(p<=0)return;const [a,b]=proj(v),q=eo(cl(p));x.strokeStyle=col;x.lineWidth=5;x.beginPath();x.moveTo(a,b);x.lineTo(a+dx*q,b+dy*q);x.stroke();x.fillStyle=col;x.beginPath();x.arc(a,b,10*q,0,7);x.fill();pill(s,cl(a+dx,170,W-170),b+dy,p,{size:42,col});}
function big(s,X,Y,size,p,col=WHITE){if(p<=0)return;const q=bo(cl(p));x.save();x.translate(X,Y);x.scale(q,q);x.font=`400 ${size}px Anton`;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=size*.16;x.strokeStyle='rgba(5,12,28,.92)';x.strokeText(s,0,0);x.fillStyle=col;x.fillText(s,0,0);x.restore();}
const glow=(X,Y,r,c,a)=>{const g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');x.save();x.globalCompositeOperation='lighter';x.globalAlpha=a;x.fillStyle=g;x.fillRect(X-r,Y-r,2*r,2*r);x.restore();};
function sparks(v,age,seed,n=26,sp=1){if(age<0||age>.75)return;const [a,b]=proj(v);x.save();x.globalCompositeOperation='lighter';
 if(age<.16){glow(a,b,150,'rgba(170,215,255,.95)',1-age/.2);glow(a,b,42,'#fff',1);}
 for(let i=0;i<n;i++){const an=rnd(seed+i)*6.283,s=(160+430*rnd(seed+i*3.1))*sp,l=.3+.45*rnd(seed+i*7.7);if(age>l)continue;const f=q=>[a+Math.cos(an)*s*q,b+Math.sin(an)*s*q-120*q+620*q*q];const [p,q]=f(age),[u,w]=f(Math.max(0,age-.035));x.strokeStyle=`rgba(255,${190+50*(1-age/l)|0},${110*(1-age/l)|0},${1-age/l})`;x.lineWidth=4;x.beginPath();x.moveTo(u,w);x.lineTo(p,q);x.stroke();}x.restore();}
function heart(X,Y,s,c,rot=0){x.save();x.translate(X,Y);x.rotate(rot);x.scale(s,s);x.fillStyle=c;x.beginPath();x.moveTo(0,.35);x.bezierCurveTo(-.9,-.25,-.45,-.95,0,-.42);x.bezierCurveTo(.45,-.95,.9,-.25,0,.35);x.fill();x.restore();}
function caption(t){let c=null;for(const w of WORDS)if(t>=w.s-.02&&t<w.e)c=w;if(!c)return;const p=cl((t-c.s+.03)/.1),q=.86+.14*bo(p);x.save();x.translate(W/2,1545);x.scale(q,q);let z=98;x.font=`900 ${z}px Inter`;while(x.measureText(c.w).width>W-190){z-=4;x.font=`900 ${z}px Inter`;}
 x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=20;x.strokeStyle='rgba(6,13,30,.92)';x.strokeText(c.w,0,0);x.fillStyle=YEL;x.fillText(c.w,0,0);x.restore();}
const STEP=[['BLECH',7.75],['ROBOTER',14.2],['LACK',20.75],['HOCHZEIT',27.4],['MONTAGE',43.1]];
function header(t){const g=x.createLinearGradient(0,0,0,430);g.addColorStop(0,'rgba(6,13,30,.85)');g.addColorStop(1,'rgba(6,13,30,0)');x.fillStyle=g;x.fillRect(0,0,W,430);
 txt('SO WIRD EIN AUTO GEBAUT',W/2,168,40,'#e4ecf8',800);txt('Zahlen gerundet · vereinfacht dargestellt',W/2,212,23,'#93a6c6',600);
 if(t>7.7&&t<52.9){let cur=0;STEP.forEach((s,i)=>{if(t>=s[1])cur=i;});const x0=150,dx=195;x.lineWidth=6;STEP.forEach((s,i)=>{const X=x0+i*dx;if(i<4){x.strokeStyle=i<cur?YEL:'rgba(255,255,255,.22)';x.beginPath();x.moveTo(X+26,272);x.lineTo(X+dx-26,272);x.stroke();}
   x.fillStyle=i<=cur?YEL:'#2b3d60';x.beginPath();x.arc(X,272,i===cur?25+2*Math.sin(t*5):21,0,7);x.fill();txt(i<cur?'✓':String(i+1),X,274,24,i<=cur?NAVY:'#a9b8d2',900);txt(s[0],X,318,21,i===cur?YEL:'#a9b8d2',800);});}}
const num=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g,'.');
/* ---------- Szenen ---------- */
const look=(p,t,f=32)=>{cam.fov=f;cam.position.set(...p);cam.lookAt(...t);cam.updateProjectionMatrix();cam.updateMatrixWorld();};
const orb=(a,r,y)=>[Math.cos(a)*r,y,Math.sin(a)*r];
const EXP={dach:[0,2.75,0],front:[.35,2.35,0],heckscheibe:[-.4,2.35,0],haube:[.55,1.95,0],heck:[-.5,1.9,0],rohbau:[0,1.35,0],radhaus:[0,1.05,0],boden:[0,.55,0],cockpit:[.1,1.0,0],spiegel:[0,1.5,0],sitzVL:[0,.95,0],sitzVR:[0,.95,0],sitzH:[-.1,.95,0],
 tuerVR:[.1,1.25,.95],tuerVL:[.1,1.25,-.95],tuerHR:[-.1,1.25,.95],tuerHL:[-.1,1.25,-.95],fensVR:[.1,1.95,.85],fensVL:[.1,1.95,-.85],fensHR:[-.1,1.95,.85],fensHL:[-.1,1.95,-.85],
 stossV:[.75,1.1,0],stossH:[-.6,1.1,0],grill:[1.15,1.1,0],lichtV:[.65,1.5,0],lichtH:[-.5,1.5,0],motor:[.35,.15,0],getriebe:[.15,.05,0],achsen:[0,0,0],auspuff:[-.1,-.05,0],radVR:[.1,0,.75],radVL:[.1,0,-.75],radHR:[-.1,0,.75],radHL:[-.1,0,-.75]};
function explode(e,t){for(const n in EXP){const [a,b,c]=EXP[n];const w=e>0?.03*Math.sin(t*1.7+rnd(n.length*3+b*9)*6)*e:0;C.off(n,a*e,b*e+w,c*e);}}
let fx=[];                                 // 2D-Effekte nach dem 3D-Bild
const WELD=[];for(let i=0;i<30;i++){const r=i%4,front=r%2===0,side=r<2?1:-1;const px=front?lerp(.05,1.55,rnd(i*1.7)):lerp(-1.65,-.1,rnd(i*2.3)),s=[1.09,.10,1.95,1.05][Math.floor(rnd(i*5.1)*4)],[y,z]=sec(px,s);WELD.push({r,t:16.35+i*.135,p:V(px,y+.32,z*side)});}
function weldTarget(r,t){const L=WELD.filter(w=>w.r===r);const rest=V(rb[r].g.position.x*.95,1.75,rb[r].g.position.z*.55);let a={t:15.4,p:rest},b=null;for(const w of L){if(w.t<=t)a=w;else{b=w;break;}}
 if(!b)b={t:a.t+.8,p:rest};const f=eio(cl((t-a.t-.14)/Math.max(.05,b.t-a.t-.14)));const p=a.p.clone().lerp(b.p,f);p.z+=Math.sign(rb[r].g.position.z)*(.10+.30*Math.sin(Math.PI*f));return p;}
function scene(t){
 C.reset();SETS.forEach(s=>s.visible=false);C.car.visible=true;C.mats.lichtV.visible=true;ao.visible=true;ao.position.set(0,.012,0);ao.material.opacity=1;hall.visible=true;LINE.forEach(o=>{o.car.visible=o.ao.visible=false;});floor.position.y=0;
 sun.position.set(3.5,9,5);sun.target.position.set(0,0,0);S.environmentIntensity=.95;sun.intensity=1.75;fx=[];
 if(t<7.7){ // ---- 1 Hook: Explosionsansicht
  const e=t<4.35?lerp(.55,1,eo(k(t,0,.9))):1-eio(k(t,4.35,1.0));explode(e,t);disc.visible=true;C.car.position.y=.05;ao.position.y=.115;ao.material.opacity=1;
  C.car.rotation.y=-.35-t*.16;const z=eio(k(t,4.35,1.2));look([lerp(6.2,5.4,z),lerp(3.9,2.5,z),lerp(13.6,10.2,z)],[0,lerp(1.95,1.0,z),0],32);
  C.light(k(t,5.35,.2));
  fx.push(()=>{const p=k(t,1.1,.35);if(t<4.3&&p>0){const n=10000*eo(k(t,1.1,1.0));big(num(n),W/2,440,190,p,YEL);sub('TEILE',W/2,570,54);}
   if(t>4.25&&t<7.7){const q=k(t,4.35,.3);big('≈ 1 TAG',W/2,450,180,q,YEL);if(t>6.2)big('WIE?',W/2,640,130,k(t,6.27,.25),WHITE);}});
 }else if(t<14.15){ // ---- 2 Presse
  press.visible=true;ao.visible=false;C.only([]);C.uni.uP1.value=C.uni.uP2.value=9;const hit=11.42;
  const down=t<hit?ei(k(t,hit-.38,.38)):1-eio(k(t,hit+.42,.7));ram.position.y=lerp(2.75,1.03,down);sheet.visible=t<hit;sheet.position.set(lerp(-5.5,0,eo(k(t,7.8,1.5))),1.03+.10*(1-k(t,9.1,.3)),0);
  const shp=(n,on,px,py,pz,rx,ry)=>{if(!on)return;const o=C.P[n];o.visible=true;o.position.set(px,py,pz);o.rotation.set(rx,ry,0);};
  S.environmentIntensity=lerp(.95,.4,k(t,hit+.3,.8));sun.intensity=lerp(1.75,.7,k(t,hit+.3,.8));const f=eio(k(t,hit+.75,.75)),wob=Math.sin(t*2)*.05;
  shp('haube',t>=hit,0,lerp(1.09,2.25,f),lerp(0,2.5,f),lerp(0,1.2,f),lerp(0,-Math.PI/2+.0,f*0)+wob*f);
  const r=k(t,12.68,.35),d=k(t,13.06,.35);
  shp('dach',r>0,0,lerp(4.6,3.25,bo(r)),2.5,1.2,wob);
  shp('tuerHR',d>0,lerp(-3,-.60,bo(d)),1.12,2.75,0,.12+wob);shp('tuerVR',d>0,lerp(3,.60,bo(d)),1.12,2.75,0,-.12+wob);
  const sk=t>hit&&t<hit+.35?(1-(t-hit)/.35)*.09:0,z=eio(k(t,hit+.6,.9));
  look([lerp(4.0,1.0,z)+sk*Math.sin(t*90),lerp(3.0,2.5,z)+sk*Math.cos(t*77),lerp(10.0,11.8,z)],[0,lerp(1.95,2.25,z),z*1.5],32);
  fx.push(()=>{if(t>8.0&&t<11.3)label('FLACHES BLECH',sheet.position.clone().add(V(.2,.01,.1)),60,-230,k(t,8.75,.3));if(t>=hit&&t<hit+.75){for(let i=0;i<7;i++)sparks(V(-1+i*.33,1.05,1.02),t-hit,i*50,16,1.1);}
   if(t>=hit&&t<hit+.12){x.fillStyle=`rgba(255,255,255,${.6*(1-(t-hit)/.12)})`;x.fillRect(0,0,W,H);}
   const L=(n,s,q)=>{if(q>0){const [a,b]=proj(C.P[n].position);pill(s,a,b,q,{size:36});}};L('haube','MOTORHAUBE',k(t,12.15,.25));L('dach','DACH',k(t,12.85,.25));L('tuerHR','TÜR',k(t,13.25,.25));L('tuerVR','TÜR',k(t,13.3,.25));});
 }else if(t<20.7){ // ---- 3 Roboter
  jig.visible=true;rb.forEach(r=>r.g.visible=true);C.only([...SHELL,...DOOR]);C.car.position.y=.32;C.uni.uP1.value=C.uni.uP2.value=9;ao.material.opacity=.8;
  const fly=[['boden',14.15,0,-.0,0],['radhaus',14.15,0,0,0],['rohbau',14.25,0,3.5,0],['heck',14.8,-2.5,1.5,0],['dach',15.0,0,3,0],['haube',15.2,2.5,1.5,0],['tuerVR',15.45,.3,.3,2.6],['tuerVL',15.45,.3,.3,-2.6],['tuerHR',15.6,-.3,.3,2.6],['tuerHL',15.6,-.3,.3,-2.6]];
  for(const [n,s,a,b,c] of fly){const q=1-eo(k(t,s,.6));C.off(n,a*q,b*q,c*q);}
  rb.forEach((r,i)=>r.reach(weldTarget(i,t)));
  const an=lerp(1.02,.62,k(t,14.15,6.5));look(orb(an,lerp(14.0,12.4,k(t,14.15,6.5)),4.0),[.3,1.35,0],32);
  fx.push(()=>{WELD.forEach((w,i)=>sparks(w.p,t-w.t,i*77,24));if(t>16.7){big(num(5000*eo(k(t,16.8,1.5))),W/2,470,180,k(t,16.7,.3),YEL);sub('SCHWEISSPUNKTE',W/2,592,50);}if(t>19.4)pill('= KAROSSERIE',W/2,690,k(t,19.45,.3));});
 }else if(t<27.35){ // ---- 4 Lack
  jig.visible=true;arch.visible=true;C.only([...SHELL,...DOOR]);C.car.position.y=.32;ao.material.opacity=.8;
  const p1=lerp(2.7,-2.9,eio(k(t,21.2,1.7))),p2=lerp(2.7,-2.9,eio(k(t,23.1,1.9)));C.uni.uP1.value=p1;C.uni.uP2.value=p2;const s2=t>=23.0;
  arch.position.x=s2?p2:t<22.9?p1:lerp(-2.9,2.7,eio(k(t,22.9,.2)));
  const g=k(t,20.7,6.65);look(orb(lerp(.72,1.0,g),13.2,3.4),[.35,lerp(1.35,2.05,eio(k(t,24.2,.8))),0],32);
  fx.push(()=>{const on=(t>21.25&&t<22.85)||(t>23.15&&t<24.95);if(on){const c=s2?'rgba(255,70,50,.5)':'rgba(235,240,245,.42)';for(let i=0;i<34;i++){const ph=(t*2.6+rnd(i))%1,side=i%3===0?0:i%2?1:-1,z0=side?side*1.45:(rnd(i*3)-.5)*1.5,y0=side?.45+rnd(i*7)*1.4:2.35;const v=V(arch.position.x+(rnd(i*9)-.5)*.35*ph,side?y0+(rnd(i*4)-.5)*.3*ph:lerp(y0,1.6,ph),side?lerp(z0,side*.95,ph):z0);const [a,b]=proj(v);const r=22+58*ph;const gr=x.createRadialGradient(a,b,0,a,b,r);gr.addColorStop(0,c);gr.addColorStop(1,'rgba(255,255,255,0)');x.globalAlpha=(1-ph)*.75;x.fillStyle=gr;x.fillRect(a-r,b-r,2*r,2*r);}x.globalAlpha=1;}
   if(t>21.3&&t<23.05)pill('GRUNDIERUNG',W/2,450,k(t,21.35,.3),{col:'#e6e9ea'});if(t>23.1&&t<24.45)pill('FARBE + KLARLACK',W/2,450,k(t,23.15,.3),{col:'#ff5a46',fg:'#fff'});
   if(t>24.4){const p=eo(k(t,24.4,.4));x.save();x.globalAlpha=p;x.fillStyle='rgba(8,18,40,.93)';rr(90,385,900,455,40);x.fill();x.strokeStyle='rgba(242,179,61,.8)';x.lineWidth=4;x.stroke();
     txt('STARK VERGRÖSSERT',W/2,428,26,'#93a6c6',800);const L=[['Klarlack','#bfe0ff'],['Farbe','#e8261c'],['Füller','#cfd3d4'],['Grundierung','#7d8b9a']],hh=56;
     L.forEach((l,i)=>{const q=bo(k(t,24.55+(3-i)*.14,.3));x.fillStyle=l[1];rr(150,470+i*(hh+4),300*q,hh,8);x.fill();if(q>.6)txt(l[0],300,472+i*(hh+4)+hh/2,28,i===1?'#fff':NAVY,800);});
     txt('LACK',300,770,40,YEL);const h=k(t,25.7,.35);if(h>0){x.globalAlpha=h;const g=x.createLinearGradient(660,0,900,0);g.addColorStop(0,'#3a2113');g.addColorStop(.45,'#a2683c');g.addColorStop(1,'#3a2113');x.fillStyle=g;x.beginPath();x.arc(780,588,118*bo(h),0,7);x.fill();x.strokeStyle='#5d3a20';x.lineWidth=5;for(let r=30;r<118;r+=28){x.beginPath();x.arc(780,588,r*bo(h),0,7);x.stroke();}txt('HAAR',780,770,40,YEL);big('≈',545,590,130,h,WHITE);}
     x.restore();}});
 }else if(t<43.05){ // ---- 5 Hochzeit
  hang.visible=true;pit.visible=true;C.uni.uP1.value=C.uni.uP2.value=-9;C.only([...SHELL,...DOOR,...(t>33.3?DRIVE:[])]);
  const base=.42,hy=lerp(1.75,0,eio(k(t,37.75,2.2))),sw=.02*Math.sin(t*1.6)*(1-k(t,37.7,2)),ly=lerp(-1.7,base,eio(k(t,33.45,1.3)));
  for(const n of[...SHELL,...DOOR])C.off(n,0,hy+base+sw,0);for(const n of DRIVE)C.off(n,0,ly,0);
  hang.position.y=hy+base+sw+3.2*0+lerp(0,3.2,eio(k(t,41.9,1.1)));hang.children.forEach(o=>0);lift.visible=t>33.3;lift.position.y=ly;ao.position.y=.02;ao.material.opacity=.7;
  BOLT.forEach(([a,z],i)=>{const o=bolts[i],s=40.25+i*.2,p=k(t,s-.35,.75);o.visible=t>39.9&&t<43.05;o.position.set(a,base+lerp(-.36,-.0,eo(p))+.14,z*1.65);o.rotation.y=p*26;});
  const g=k(t,27.35,15.7);look(orb(lerp(1.15,.6,eio(g)),lerp(14.2,12.2,eio(k(t,37.6,3))),lerp(2.0,3.0,g)),[.3,lerp(2.0,1.65,eio(k(t,37.6,2.6))),0],32);
  fx.push(()=>{if(t>28.2&&t<31.4){pill('WICHTIGSTER MOMENT',W/2,1130,k(t,28.27,.3));}
   if(t>31.5&&t<33.5){const p=k(t,31.65,.3);big('DIE HOCHZEIT',W/2,1080,165,p,WHITE);const b=1+.10*Math.max(0,Math.sin(t*7));if(p>0)heart(W/2,1300,120*b*bo(p),'#ff4a5e');}
   const M_=(n,s,a,dx,dy,o=V(0,0,0))=>{if(t>a&&t<37.6)label(s,wp(C.P[n]).add(o),dx,dy,k(t,a,.3));};
   M_('motor','MOTOR',34.72,-10,-205,V(0,.2,0));M_('getriebe','GETRIEBE',35.48,150,170);M_('achsen','ACHSEN',36.6,-20,-190,V(-WX,.35,.7));
   if(t>38.8&&t<40.2)pill('KAROSSERIE',W/2,470,k(t,38.93,.3));
   BOLT.forEach(([a,z],i)=>{if(z>0||1)sparks(V(a,base+.16,z*1.65),t-(40.45+i*.2),900+i*31,14,.6);});if(t>40.25&&t<41.5)pill('FESTSCHRAUBEN',W/2,470,k(t,40.29,.25));
   if(t>41.5){big('VERHEIRATET!',W/2,470,165,k(t,41.54,.3),YEL);for(let i=0;i<42;i++){const a=t-41.5-rnd(i)*.35;if(a<0)continue;const X=W/2+(rnd(i*2.2)-.5)*1100*Math.min(1,a*1.6+.15),Y=880-820*a*(.5+rnd(i*3.3))+520*a*a;x.globalAlpha=cl(1.7-a);heart(X,Y,26+34*rnd(i*5),['#ff4a5e','#F2B33D','#ffffff'][i%3],Math.sin(t*4+i)*.5);}x.globalAlpha=1;}});
 }else if(t<52.95){ // ---- 6 Montage + Start
  C.uni.uP1.value=C.uni.uP2.value=-9;const low=eio(k(t,48.75,.45)),base=lerp(.42,0,low);lift.visible=t<49.3;lift.position.y=base-low*.3;pit.visible=t<49.3;C.car.position.y=base;
  const off=eio(k(t,43.2,.5))-eio(k(t,46.75,.4));C.off('tuerVR',.25*off,0,1.0*off);C.off('tuerHR',-.25*off,0,1.0*off);C.off('tuerVL',.25*off,0,-1.0*off);C.off('tuerHL',-.25*off,0,-1.0*off);
  const inn=(n,s,a,b,c,d=.5)=>{const p=k(t,s,d);if(p<=0){C.P[n].visible=false;return;}const q=1-eo(p);C.off(n,a*q,b*q,c*q);};
  inn('stossV',43.9,2.2,0,0);inn('grill',43.95,2.4,0,0);inn('lichtV',44.0,2.0,.3,0);inn('stossH',43.9,-2.2,0,0);inn('lichtH',44.0,-2,.3,0);
  inn('cockpit',44.72,0,.05,3.6,.6);inn('sitzVL',45.85,0,.1,-3.6,.5);inn('sitzVR',45.85,0,.1,3.6,.5);inn('sitzH',46.0,-.2,.1,3.6,.5);
  inn('front',46.95,.6,2.6,0,.45);inn('heckscheibe',47.0,-.6,2.6,0,.45);for(const n of['fensVR','fensHR'])inn(n,47.05,0,.4,2.6,.45);for(const n of['fensVL','fensHL'])inn(n,47.05,0,.4,-2.6,.45);inn('spiegel',47.3,.2,.6,0,.35);
  WHEEL.forEach((n,i)=>{const z=n.endsWith('R')?1:-1;inn(n,48.1+(i>>1)*.12,0,0,3.0*z,.45);C.P[n].userData.spin.rotation.z=(1-eo(k(t,48.1+(i>>1)*.12,.75)))*14;});
  C.light(t>49.72?(t<49.8||t>49.88?1:.2):0);
  const st=t-51.26;let dx=0;if(st>0&&st<.95)C.car.position.y+=.007*Math.sin(t*95)*(1-st);if(t>51.95){const u=t-51.95;dx=.5*17*u*u;C.car.position.x=dx;C.car.rotation.z=.018*eo(k(t,51.95,.2));WHEEL.forEach(n=>C.P[n].userData.spin.rotation.z=-dx/.345*(n.endsWith('R')?1:1));}
  ao.position.x=dx;ao.position.y=.02;ao.material.opacity=lerp(.6,1,low);
  if(t<49.3){const g=k(t,43.05,6.25);look(orb(lerp(.98,.72,g),lerp(13.2,12.2,g),lerp(3.9,3.2,g)),[.3,1.45,0],32);}
  else{const g=k(t,49.3,2.6);look([lerp(9.6,9.0,g),1.25,lerp(3.4,3.0,g)],[lerp(1.1,.9,g)+dx*.5,.95,0],lerp(33,31,g));}
  sun.target.position.x=dx;sun.position.x=3.5+dx;
  fx.push(()=>{const P=[['COCKPIT',44.77],['SITZE',45.9],['SCHEIBEN',46.95],['RÄDER',48.13]];P.forEach(([s,a],i)=>{if(t>a-.05&&t<49.3){const Y=480,nx=P[i+1]?.[1]??99;if(t<nx-.05)big(s+' ✓'.slice(0,0),W/2,Y,165,k(t,a,.22),YEL);}});
   P.forEach(([s,a],i)=>{const X=240+i*200;if(t<49.3&&t>44.2){x.fillStyle=t>a?'#2fd07a':'rgba(255,255,255,.18)';x.beginPath();x.arc(X,625,27*(t>a?bo(k(t,a,.25)):1),0,7);x.fill();if(t>a)txt('✓',X,628,32,'#fff');}});
   if(t>=49.72){for(const z of[-.62,.62]){const v=V(C.car.position.x+2.08,.62,z),[a,b,c]=proj(v);if(c<1&&(t<49.8||t>49.88)){glow(a,b,230,'rgba(200,225,255,.8)',.85);glow(a,b,60,'#fff',.9);}}if(t<51.2)big('LICHT AN',W/2,470,165,k(t,49.72,.2),WHITE);}
   if(t>51.24&&t<52.95)big('START!',W/2,470,210,k(t,51.26,.2),YEL);});
 }else if(t<57.65){ // ---- 7 Fließband
  C.car.visible=false;ao.visible=false;belt.visible=true;const mv=(t-52.95)*1.35;LINE.forEach((o,i)=>{const px=6.2-i*5.3+mv;o.car.visible=o.ao.visible=true;o.car.position.set(px,.05,0);o.ao.position.set(px,.045,0);o.light(.8);WHEEL.forEach(n=>o.P[n].userData.spin.rotation.z=0);});
  slat.forEach((m,i)=>m.position.x=-28+i*.75+(mv%.75));sun.position.set(6,9,5);sun.target.position.set(2.5,0,0);
  rb.forEach((r,i)=>{r.g.visible=true;const s=Math.sign(r.g.position.z);r.reach(V(r.g.position.x*.7+.4*Math.sin(t*2+i),1.65+.25*Math.sin(t*3+i*2),s*1.35));});
  const g=eio(k(t,52.95,4.7));look([lerp(14.2,13.2,g),lerp(3.6,5.6,g),lerp(3.8,4.6,g)],[lerp(3.0,.6,g),lerp(1.2,.9,g),0],34);
  fx.push(()=>{if(t>54.5){big('1 AUTO',W/2,455,170,k(t,54.55,.3),YEL);sub('FAST JEDE MINUTE',W/2,575,52);const X=W/2,Y=680;x.strokeStyle='rgba(255,255,255,.25)';x.lineWidth=14;x.beginPath();x.arc(X,Y,48,0,7);x.stroke();x.strokeStyle=YEL;x.beginPath();x.arc(X,Y,48,-1.57,-1.57+6.283*((t-54.5)%1.05/1.05));x.stroke();}});
 }else{ // ---- 8 Farbe
  disc.visible=true;C.car.position.y=.05;ao.position.y=.115;C.light(1);C.car.rotation.y=-.75-(t-57.65)*.42;
  const cols=[0xe8261c,0x1f7bff,0xf2b33d,0x18b57a,0x8a3ffc,0xf4f6f8,0x14171d,0xff5fa2],T0=58.35,dt=.5,i=t<T0?0:Math.floor((t-T0)/dt)+1,f=t<T0?1:cl(((t-T0)%dt)/.3);
  const c=n=>new THREE.Color(cols[n%8]);C.uni.uCol.value.copy(c(i));if(i>0&&f<1){ // neue Farbe wischt über das Auto
   C.uni.uCol.value.copy(c(i-1)).lerp(c(i),eio(f));}
  look([5.4,2.7,lerp(11.6,10.8,k(t,57.65,4))],[0,.85,0],32);
  fx.push(()=>{big('WELCHE FARBE',W/2,430,150,k(t,58.0,.3),WHITE);big('NIMMST DU?',W/2,590,150,k(t,58.4,.3),YEL);cols.forEach((q,j)=>{const X=162+j*108,a=j===i%8;const p=bo(k(t,58.5+j*.05,.25));x.fillStyle='#'+q.toString(16).padStart(6,'0');x.beginPath();x.arc(X,1330,(a?46:34)*p,0,7);x.fill();x.lineWidth=a?8:4;x.strokeStyle=a?'#fff':'rgba(255,255,255,.55)';x.stroke();});
   if(t>60.3){pill('💬 Schreib’s in die Kommentare',W/2,1545,k(t,60.35,.3),{size:42});pill('+ Folgen',W/2,1650,k(t,60.65,.3),{size:40,col:'#fff'});}});
 }}
const CUTS=[7.7,14.15,20.7,27.35,43.05,49.3,52.95,57.65];
const bl=document.createElement('canvas');bl.width=135;bl.height=240;const bx=bl.getContext('2d');
window.render=t=>{scene(t);C.car.updateMatrixWorld(true);R.render(S,cam);x.globalAlpha=1;x.drawImage(gl,0,0);
 bx.filter='brightness(.62) contrast(3.2)';bx.drawImage(gl,0,0,135,240);x.save();x.globalCompositeOperation='lighter';x.globalAlpha=.11;x.filter='blur(16px)';x.drawImage(bl,0,0,W,H);x.restore();
 const v=x.createRadialGradient(W/2,H*.45,500,W/2,H*.45,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(2,6,16,.72)');x.fillStyle=v;x.fillRect(0,0,W,H);
 header(t);x.save();fx.forEach(f=>f());x.restore();x.globalAlpha=1;caption(t);
 for(const c of CUTS){const a=Math.abs(t-c);if(a<.14){x.fillStyle=`rgba(255,240,214,${.75*(1-a/.14)})`;x.fillRect(0,0,W,H);}}};
window.ready=Promise.all([document.fonts.load('400 80px Anton'),document.fonts.load('900 80px Inter')]).then(()=>true);window.ok=1;
