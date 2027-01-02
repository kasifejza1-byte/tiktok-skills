// „Erkennst du das Autoteil?“ – Quiz mit 5 Teilen; alle Szenen als reine Funktion der Zeit, Startzeiten hängen an den gesprochenen Wörtern
import {THREE,makeCar,M,box,cyl,std} from "./car.js";
import {makeTurbo} from "./turbo.js";
import {makeDisc,makePlug,makeCam,makeWabe} from "./parts.js";
const lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const TAU=Math.PI*2;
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
const lampI=new THREE.PointLight(0xfff0d8,0,9,1.3);S.add(lampI);
let WORDS=[];window.setWords=w=>{WORDS=w;build();};
const proj=v=>{const p=v.clone().project(cam);return [(p.x+1)/2*W,(1-p.y)/2*H,p.z];};
function txt(s,X,Y,size,col=WHITE,weight=900,al='center',font='Inter'){x.font=`${weight} ${size}px ${font}`;x.fillStyle=col;x.textAlign=al;x.textBaseline='middle';x.fillText(s,X,Y);}
function sub(s,X,Y,size,col=WHITE){x.font=`900 ${size}px Inter`;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=size*.28;x.strokeStyle='rgba(5,12,28,.92)';x.strokeText(s,X,Y);x.fillStyle=col;x.fillText(s,X,Y);}
function rr(a,b,w,h,r){x.beginPath();x.roundRect(a,b,w,h,r);}
function pill(s,X,Y,p,{size=46,col=YEL,fg=NAVY}={}){if(p<=0)return;const q=bo(cl(p));x.save();x.translate(X,Y);x.scale(q,q);x.font=`900 ${size}px Inter`;const w=x.measureText(s).width+size*1.2,h=size*1.75;x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=20;x.shadowOffsetY=6;x.fillStyle=col;rr(-w/2,-h/2,w,h,h/2);x.fill();x.shadowColor='transparent';txt(s,0,3,size,fg);x.restore();}
function big(s,X,Y,size,p,col=WHITE){if(p<=0)return;const q=bo(cl(p));x.save();x.translate(X,Y);x.font=`400 ${size}px Anton`;{const w=x.measureText(s).width;if(w>940)size*=940/w;}x.scale(q,q);x.font=`400 ${size}px Anton`;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=size*.16;x.strokeStyle='rgba(5,12,28,.92)';x.strokeText(s,0,0);x.fillStyle=col;x.fillText(s,0,0);x.restore();}
const glow=(X,Y,r,c,a)=>{const g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');x.save();x.globalCompositeOperation='lighter';x.globalAlpha=a;x.fillStyle=g;x.fillRect(X-r,Y-r,2*r,2*r);x.restore();};
function caption(t){let c=null;for(const w of WORDS)if(t>=w.s-.02&&t<w.e)c=w;if(!c)return;const p=cl((t-c.s+.03)/.1),q=.86+.14*bo(p);x.save();x.translate(W/2,1545);x.scale(q,q);let z=98;x.font=`900 ${z}px Inter`;while(x.measureText(c.w).width>W-190){z-=4;x.font=`900 ${z}px Inter`;}
 x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=20;x.strokeStyle='rgba(6,13,30,.92)';x.strokeText(c.w,0,0);x.fillStyle=YEL;x.fillText(c.w,0,0);x.restore();}
const num=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g,'.');
let dy=60,zo=1;const look=(p,t,f=32)=>{cam.fov=2*Math.atan(Math.tan(f*Math.PI/360)*zo)*180/Math.PI;cam.position.set(...p);cam.lookAt(...t);cam.setViewOffset(W,H,0,-dy,W,H);cam.updateProjectionMatrix();cam.updateMatrixWorld();};
let fx=[];const F=f=>fx.push(f);
const T=(t,a,b,s,Y,size,col=WHITE)=>{if(t>=a&&t<b)big(s,W/2,Y,size,k(t,a,.24),col);};
const shadowBox=(s,X=0,Y=0,Z=0)=>{const c=sun.shadow.camera;c.left=c.bottom=-s;c.right=c.top=s;c.updateProjectionMatrix();sun.target.position.set(X,Y,Z);sun.position.set(X+7,Y+13,Z+10);};
const at=(w,n=0)=>{const f=WORDS.filter(o=>o.w===w);if(!f[n])throw new Error('Wort fehlt: '+w);return f[n].s;};
const emo=(s,X,Y,size,p,rot=0)=>{if(p<=0)return;const q=bo(cl(p));x.save();x.translate(X,Y);x.rotate(rot);x.scale(q,q);x.font=`${size}px Inter`;x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.fillText(s,0,0);x.restore();};
const endOf=(w,n=0)=>WORDS.filter(o=>o.w===w)[n].e,p2=v=>proj(v).slice(0,2);
const CY='#58c4ff',RO='#ff5a3c',GR='#38d98a';
/* ---------- Objekte ---------- */
const AD=o=>(S.add(o),o),DI=AD(makeDisc()),PL=AD(makePlug()),TU=AD(makeTurbo()),CA=AD(makeCam()),WA=AD(makeWabe()),C1=makeCar(0xc90f0a);AD(C1.car);const BO=AD(new THREE.Group());for(const X of[-.8,.85])for(const Z of[-.62,.62])BO.add(cyl(.20,.06,M.yel,X,.03,Z),cyl(.10,.68,M.yel,X,.38,Z,'y',.05),box(.2,.05,.16,M.dark,X,.74,Z));
const rim=new THREE.PointLight(0x58c4ff,0,14,1.2),key=new THREE.PointLight(0xfff0d8,0,14,1.2);S.add(rim,key);
const PARTS=[DI,PL,TU,CA,WA,C1.car,BO],C=V(0,1.5,0);
const put=(o,s=1,r=[0,0,0])=>{o.visible=true;o.position.copy(C);o.scale.setScalar(s);o.rotation.set(...r);return o;};
// dunkles Studio für die Nahaufnahmen
function dunkel(col=0x58c4ff,a=9,b=5){S.background=new THREE.Color(0x060b18);S.fog=null;hall.visible=floor.visible=false;S.environmentIntensity=.42;sun.intensity=.9;hemi.intensity=.18;rim.color.set(col);rim.intensity=a;key.intensity=b;rim.position.set(-2.4,2.6,1.5);key.position.set(1.8,2.9,2.8);shadowBox(2.5,0,1.5,0);}
function hell(){S.environmentIntensity=1;sun.intensity=2;hemi.intensity=.75;shadowBox(3.5,0,1.5,0);sun.position.set(3.5,8,8);key.position.set(1.5,3.2,3.5);key.intensity=3;}
// Nahaufnahmen: z 0..1 zieht ganz langsam auf
const NAH=[
 z=>{dunkel(0x58c4ff,14,7);put(DI,1,[0,0,.5*z]);DI.userData.cal.visible=false;const d=lerp(.62,1.02,z);look([.42+.18*z,1.98-.1*z,d],[.56,2.02,0],32);},
 z=>{dunkel(0xff9a3c,9,6);put(PL,1,[0,.95-.5*z,0]);const d=lerp(.62,1.0,z);look([.10,.10+.05*z,d],[.02,.315+.05*z,0],32);},
 z=>{dunkel(0x58c4ff,10,7);put(TU,1,[0,0,0]);TU.userData.rot.rotation.x=.5*z;rim.position.set(-3.2,2.5,1.5);key.position.set(-3.4,1.2,-1.4);const d=lerp(.62,1.15,z);look([-1.15-d,1.66-.1*z,.25],[-.9,1.66-.1*z,.13*(1-z)],32);},
 z=>{dunkel(0xb48cff,11,7);put(CA,1,[0,0,0]);CA.userData.val.visible=false;CA.userData.set(.9+.9*z);const d=lerp(.55,.95,z);look([-1.3-.5*d,1.72+.42*d,d*.95],[-.72+.2*z,1.50,0],32);},
 (z,t)=>{dunkel(0xffb040,6,5);put(WA,1,[0,0,0]);key.position.set(.5*Math.sin(t*.9),1.5+.3*Math.cos(t*.7),1.3);key.intensity=2.2;rim.position.set(.3*Math.sin(t*.6+2),1.5,-1.35);rim.intensity=5;const d=.32+2.0*z**1.5;look([.16*Math.sin(t*.8)*(.5+z),1.5+.10*Math.cos(t*.6)*(.5+z),d],[0,1.5,-.45],32);},
];
/* ---------- Anzeigen ---------- */
let RT=[],QT=[];
function header(t){const g=x.createLinearGradient(0,0,0,470);g.addColorStop(0,'rgba(6,13,30,.9)');g.addColorStop(.65,'rgba(6,13,30,.55)');g.addColorStop(1,'rgba(6,13,30,0)');x.fillStyle=g;x.fillRect(0,0,W,470);txt('ERKENNST DU DAS AUTOTEIL?',W/2,150,40,'#e4ecf8',800);txt('Zahlen gerundet · vereinfacht dargestellt',W/2,192,24,'#c3d0e6',600);leiste(t,W/2,268,1);}
function leiste(t,X,Y,s){for(let i=0;i<5;i++){const c=X+(i-2)*112*s,done=t>=RT[i],cur=t>=QT[i]&&!done,p=done?bo(k(t,RT[i],.3)):1,r=36*s*(cur?1.12+.05*Math.sin(t*7):1)*(.6+.4*p);if(i<4){x.fillStyle=done?GR:'rgba(255,255,255,.25)';x.fillRect(c+40*s,Y-3*s,32*s,6*s);}x.fillStyle=done?GR:cur?YEL:i===4?'#4a1c26':'#1b2c50';x.beginPath();x.arc(c,Y,r,0,7);x.fill();x.strokeStyle=done?GR:cur?'#fff':i===4?RO:'rgba(255,255,255,.45)';x.lineWidth=5*s;x.stroke();txt(done?'✓':i===4&&!cur?'?':String(i+1),c,Y+3*s,44*s,done||cur?NAVY:WHITE);}}
// Countdown-Ring 3-2-1
function uhr(t,a,b){if(t<a||t>=b)return;const d=(b-a)/3,n=Math.min(3,Math.ceil((b-t)/d)),f=((t-a)/d)%1,col=n===1?RO:n===2?YEL:'#fff',X=W/2,Y=1330,pu=1+.16*Math.exp(-f*9);x.save();x.translate(X,Y);x.scale(pu,pu);x.fillStyle='rgba(8,18,40,.82)';x.beginPath();x.arc(0,0,118,0,7);x.fill();x.lineWidth=18;x.strokeStyle='rgba(255,255,255,.15)';x.beginPath();x.arc(0,0,118,0,7);x.stroke();x.strokeStyle=col;x.lineCap='round';x.beginPath();x.arc(0,0,118,-Math.PI/2,-Math.PI/2+TAU*(1-(t-a)/(b-a)));x.stroke();x.restore();big(String(n),X,Y+4,170*pu,1,col);}
function rand(a,col){if(a<=0)return;const g=x.createRadialGradient(W/2,H/2,620,W/2,H/2,1150);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,col);x.globalAlpha=a;x.fillStyle=g;x.fillRect(0,0,W,H);x.globalAlpha=1;}
function konfetti(t,a){const q=t-a;if(q<0||q>1.5)return;const cs=[YEL,GR,CY,'#fff',RO];for(let i=0;i<70;i++){const an=-Math.PI/2+(rnd(i)-.5)*2.6,v=700+1100*rnd(i*3),X=W/2+Math.cos(an)*v*q,Y=1150+Math.sin(an)*v*q+1100*q*q;x.save();x.translate(X,Y);x.rotate(q*8*(rnd(i*5)-.5)+i);x.globalAlpha=1-k(q,1,.5);x.fillStyle=cs[i%5];x.fillRect(-11,-6,22,12*Math.abs(Math.cos(q*9+i)));x.restore();}}
const FRAGE=['WAS IST DAS? 🤔','SCHON SCHWERER …','KEIN PROPELLER!','JETZT WIRD’S ERNST','DAS FIESE TEIL 5'];
// Rätsel-Szene i: a = Start, e = Ende der Frage (Countdown), b = Auflösung
const raetsel=(i,a,e,b)=>[a-.05,(t,u)=>{const z=.55*k(t,a,e-a)+.45*eio(k(t,e,b-e));NAH[i](z*.9,t);F(()=>{T(t,a,a+1.0,'TEIL '+(i+1),460,240,YEL);T(t,a+1.0,99,FRAGE[i],430,190);uhr(t,e,b);rand(.5*k(t,b-1,1),'rgba(255,60,40,.55)');});}];
const name=(s,t,a,b,size=200)=>{if(t<b){big(s,W/2,455,size,k(t,a,.2),GR);konfetti(t,a);}};
function blitz(a,b,t,w=1){const s=Math.floor(t*24);x.save();x.lineCap='round';x.lineJoin='round';for(const [lw,c] of[[30*w,'rgba(80,150,255,.35)'],[13*w,'rgba(150,205,255,.9)'],[5*w,'#fff']]){x.strokeStyle=c;x.lineWidth=lw;x.beginPath();x.moveTo(...a);for(let i=1;i<7;i++){const q=i/7;x.lineTo(lerp(a[0],b[0],q)+(rnd(s*7+i)-.5)*62*w,lerp(a[1],b[1],q)+(rnd(s*3+i*5)-.5)*16*w);}x.lineTo(...b);x.stroke();}x.restore();}
let SC=[];
function build(){const w=at,T5=[0,1,2,3,4].map(i=>w('Teil',i));QT=[...T5];
 const c={und:w('Und'),zahl:w('Zähl'),e1:endOf('das?')+.05,r1:w('Die')-.05,f1:w('Bei'),heiss:w('mehrere'),e2:endOf('schwerer.')+.05,r2:w('Eine')-.05,f2:w('Bei',1),n50:w('50'),sek:w('Pro'),e3:endOf('Propeller.')+.05,r3:w('Der')-.05,f3:w('Sein'),n150:w('150.000'),min:w('pro'),e4:endOf('ernst.')+.05,r4:w('Die',1)-.05,f4:w('Sie'),auf:w('auf.'),nur:w('Nur'),u5:w('Und',2),tau:w('Tausende'),bes:w('Beschichtet'),edel:w('Edelmetall.'),des:w('Deshalb'),dieb:w('Diebe.'),e5:endOf('Diebe.')+.05,na:w('Na,'),ich:w('Ich'),nicht:w('nicht!'),schr:w('Schreib'),wie:w('Und',3),du:w('du?')};window.TT=c;
 RT=[c.r1,c.r2,c.r3,c.r4,1e9];
SC=[
// Hook: fünf schnelle Nahaufnahmen
[0,(t,u)=>{const d=c.und/5-.02,i=Math.min(4,Math.floor(t/d)),f=t/d-i;NAH[i](.25+.25*f,t);F(()=>{big('5 AUTOTEILE',W/2,460,230,.5+t*5,YEL);if(t>w('Ganz')-.05)big(t<w('Erkennst')-.05?'GANZ NAH DRAN 🔍':'ERKENNST DU ALLE?',W/2,1330,150,k(t,t<w('Erkennst')-.05?w('Ganz')-.05:w('Erkennst')-.05,.2));});}],
[c.und-.05,(t,u)=>{NAH[4](.15+.35*u/2,t);F(()=>{rand(.8,'rgba(255,50,30,.6)');T(t,c.und,w('richtig')-.05,'UND DAS LETZTE …',450,210);T(t,w('richtig')-.05,99,'IST RICHTIG FIES! 😈',450,210,RO);});}],
[c.zahl-.05,(t,u)=>{NAH[0](.9,t);F(()=>{x.fillStyle='rgba(6,13,30,.62)';x.fillRect(0,0,W,H);T(t,c.zahl,99,'ZÄHL DEINE PUNKTE!',520,210,YEL);const q=bo(k(t,c.zahl+.1,.3));leiste(-1,W/2,900,1.65*q);});}],
// 1 Bremsscheibe
raetsel(0,T5[0],c.e1,c.r1),
[c.r1,(t,u)=>{hell();put(DI,.95,[0,-.55+.25*u,0]);DI.userData.rot.rotation.z=-u*1.5;DI.userData.cal.visible=true;dy=90;zo=1.36;look([.05,1.85,lerp(4.6,5.3,eo(k(u,0,.5)))],[0,1.5,0],32);F(()=>name('BREMSSCHEIBE',t,c.r1,99));}],
[c.f1-.05,(t,u)=>{dunkel(0xff7a30,4+14*k(t,c.f1+.4,1.8),5);put(DI,1,[0,-.42,0]);const q=k(t,c.f1,c.heiss+1.2-c.f1);DI.userData.rot.rotation.z=-26*(q-.5*q*q);DI.userData.cal.visible=true;DI.userData.heat(1.25*q**1.6);dy=110;zo=1.38;look([-.4,1.75,4.9-.3*q],[.08,1.5,0],32);
 F(()=>{const g=p2(C);glow(g[0],g[1],620,'rgba(255,100,20,.9)',.55*q*q);T(t,c.f1,c.heiss-.05,'VOLLBREMSUNG …',440,210);T(t,c.heiss-.05,99,'MEHRERE HUNDERT °C 🔥',440,190,'#ff9a3c');for(let i=0;i<40*q;i++){const h=(t*1.7+rnd(i))%1,a=p2(C.clone().add(V(.84+.1*rnd(i*3),.2-.5*rnd(i*9),.15)));x.fillStyle=`rgba(255,${150+90*(1-h)|0},60,${1-h})`;x.beginPath();x.arc(a[0]+(rnd(i*5)-.2)*330*h,a[1]+460*h*h+(rnd(i*7)-.7)*230*h,5*(1-h)+2,0,7);x.fill();}});}],
// 2 Zündkerze
raetsel(1,T5[1],c.e2,c.r2),
[c.r2,(t,u)=>{hell();put(PL,.92,[.1,.5+u*1.6,-.35]);PL.position.y=1.45;dy=120;zo=1.3;look([0,1.7,lerp(4.7,5.4,eo(k(u,0,.5)))],[0,1.5,0],32);F(()=>name('ZÜNDKERZE',t,c.r2,99,205));}],
[c.f2-.05,(t,u)=>{dunkel(0x7ab8ff,5+5*Math.abs(Math.sin(t*9)),4);put(PL,1,[0,.25,0]);rim.position.set(.1,.32,.5);dy=120;look([.15,.30,1.85-.12*u],[0,.36,0],32);
 F(()=>{const a=p2(PL.localToWorld(V(.0,-1.165,.03))),b=p2(PL.localToWorld(V(-.0,-1.232,.03)));glow(a[0],(a[1]+b[1])/2,330+60*Math.sin(t*9),'rgba(120,180,255,.95)',.8);glow(a[0],(a[1]+b[1])/2,90,'#fff',.9);blitz([a[0],a[1]],[b[0],b[1]],t,.8);T(t,c.f2,c.n50-.05,'BEI VOLLGAS …',440,220);if(t>=c.n50-.05)big(num(50*eo(k(t,c.n50-.05,.5)))+' FUNKEN ⚡',W/2,430,220,k(t,c.n50-.05,.2),YEL);pill('pro Sekunde!',W/2,615,k(t,c.sek-.05,.25),{size:60});});}],
// 3 Turbolader
raetsel(2,T5[2],c.e3,c.r3),
[c.r3,(t,u)=>{hell();put(TU,.95,[0,.62+.35*u,0]);TU.userData.rot.rotation.x=u*6;dy=110;zo=1.42;look([0,2.0,lerp(4.7,5.5,eo(k(u,0,.5)))],[0,1.5,0],32);F(()=>name('TURBOLADER',t,c.r3,99,200));}],
[c.f3-.05,(t,u)=>{const q=eio(k(t,c.f3,2.4));dunkel(0xff7a30,10,6);put(TU,1,[0,.95,0]);TU.userData.heat(.9*q);TU.userData.rot.rotation.x=9*u*(1+2*q);rim.position.set(1.8,2.2,2);key.position.set(-2.4,2.3,2.5);dy=120;zo=1.42;look([0,1.75,4.6],[0,1.5,0],32);
 F(()=>{const o=TU.localToWorld(V(-1.0,0,0)),g=p2(o);x.save();x.translate(...g);x.scale(.72,1);x.lineCap='round';for(let i=0;i<14;i++){const r=60+75*rnd(i),s=t*(14+9*rnd(i*3))+i;x.strokeStyle=`rgba(210,235,255,${q*(.2+.3*rnd(i*5))})`;x.lineWidth=3+4*rnd(i*2);x.beginPath();x.arc(0,0,r,s,s+1.2);x.stroke();}x.restore();T(t,c.f3,c.n150-.35,'SEIN RAD DREHT SICH …',440,190);if(t>=c.n150-.35)big(num(150*eo(k(t,c.n150-.35,1.2)))+'.000 ×',W/2,455,210,k(t,c.n150-.35,.2),YEL);pill('pro Minute!',W/2,615,k(t,c.min-.05,.25),{size:60});});}],
// 4 Nockenwelle
raetsel(3,T5[3],c.e4,c.r4),
[c.r4,(t,u)=>{hell();put(CA,1,[.1,-.85+.25*u,.3]);CA.userData.val.visible=false;CA.userData.set(u*3);dy=90;zo=1.5;look([0,2.1,lerp(5.1,5.9,eo(k(u,0,.5)))],[.05,1.5,0],32);F(()=>name('NOCKENWELLE',t,c.r4,99,210));}],
[c.f4-.05,(t,u)=>{hell();put(CA,1,[.08,-.5,0]);CA.position.y=1.85;CA.userData.val.visible=true;CA.userData.set(u*3.6);dy=110;zo=1.18;const s=eio(k(t,c.nur-.2,1.2));look([-.5+.5*s,1.95,lerp(4.3,5.3,s)],[lerp(-.35,0,s),1.45,0],32);
 F(()=>{T(t,c.f4,c.nur-.05,'DRÜCKT VENTILE AUF',440,200,YEL);T(t,c.nur-.05,99,'SO ATMET DER MOTOR 💨',440,190,CY);const q=k(t,c.nur-.1,.4);if(q>0)for(let i=0;i<46;i++){const h=(t*1.1+rnd(i*1.7))%1,X=-1.3+2.6*rnd(i*3),a=p2(CA.localToWorld(V(X+.15*Math.sin(h*6+i),-1.28-.75*h,.1)));glow(a[0],a[1],46*(.5+h),'rgba(110,200,255,.9)',q*.55*Math.sin(Math.PI*h));}});}],
// 5 ohne Auflösung
[c.u5-.05,(t,u)=>{NAH[4](.12+.78*eio(k(t,c.tau-.2,c.bes-c.tau)),t);F(()=>{rand(.55,'rgba(255,50,30,.5)');T(t,c.u5,c.tau-.05,'TEIL 5',460,240,RO);T(t,c.tau-.05,99,'TAUSENDE KANÄLE',440,210);});}],
[c.bes-.05,(t,u)=>{NAH[4](.9-.35*u/2.3,t);rim.color.set(0xffc040);rim.intensity=5+9*k(t,c.bes,1);F(()=>{T(t,c.bes,c.edel-.5,'BESCHICHTET MIT …',440,200);T(t,c.edel-.5,99,'EDELMETALL! ✨',450,210,YEL);for(let i=0;i<24;i++){const f=(t*.9+rnd(i))%1,X=90+900*rnd(i*3+Math.floor(t*.9+rnd(i))),Y=560+760*rnd(i*7+Math.floor(t*.9+rnd(i))),r=26*Math.sin(Math.PI*f)*(.5+rnd(i*2));x.fillStyle='rgba(255,236,170,.95)';x.beginPath();for(let j=0;j<8;j++){const q=j%2?r*.16:r,a=j*Math.PI/4;x.lineTo(X+Math.cos(a)*q,Y+Math.sin(a)*q);}x.fill();}});}],
[c.des-.05,(t,u)=>{S.environmentIntensity=.35;sun.intensity=.35;hemi.intensity=.22;const q=k(t,c.des,c.e5-c.des);C1.car.visible=BO.visible=true;C1.car.position.set(0,.55,0);C1.car.rotation.z=.0;C1.light(.0);const fl=V(lerp(-1.3,.2,eio(cl(q*1.5))),.30,-1.0);key.position.copy(fl);key.color.set(0xfff2c8);key.intensity=7;dy=90;zo=1.95;look([-2.6,.75,-5.2],[0,.95,0],32);
 F(()=>{const g=p2(C1.car.localToWorld(V(-.25,.10,-.35))),weg=ei(k(t,c.dieb-.05,.6)),l=p2(fl);glow(l[0],l[1],330,'rgba(255,236,180,.9)',.8);T(t,c.des,c.dieb-.1,'DESHALB …',450,200);T(t,c.dieb-.1,99,'KLAUEN ES DIEBE! 🦹',440,210,RO);const X=g[0]-900*weg,Y=g[1]+20;pill('?',X,Y,k(t,c.des+.25,.25),{size:110,col:YEL});if(t>c.dieb-.5)emo('🧤',lerp(-120,g[0]-130,eo(k(t,c.dieb-.5,.4)))-900*weg,Y+10,150,1);});}],
[c.e5+.45,(t,u)=>{const z=.35+.6*eio(k(t,c.e5+.45,c.na-c.e5-.5));NAH[4](z,t);F(()=>{T(t,0,c.na,'WAS IST DAS?',455,210,YEL);uhr(t,c.e5+.45,c.na-.05);rand(.5+.4*k(t,c.na-1.5,1.4),'rgba(255,50,30,.6)');});}],
[c.na-.05,(t,u)=>{NAH[4](.95,t);F(()=>{x.fillStyle=`rgba(6,13,30,${.35*k(t,c.na,.3)})`;x.fillRect(0,0,W,H);const s=1+.05*Math.sin(t*6);big('?',W/2,960,620*s,k(t,c.na-.05,.3),YEL);T(t,c.na,c.ich-.05,'NA, WEISST DU ES?',440,210);T(t,c.ich-.05,99,'ICH VERRATE ES NICHT! 🤐',440,180,RO);});}],
[c.schr-.05,(t,u)=>{NAH[4](.95,t);F(()=>{x.fillStyle='rgba(6,13,30,.55)';x.fillRect(0,0,W,H);T(t,c.schr,c.wie-.05,'TEIL 5 = ???',455,210,YEL);T(t,c.wie-.05,99,'WIE VIELE PUNKTE?',440,220,YEL);pill('💬 Schreib’s in die Kommentare!',W/2,690,k(t,c.schr,.25)*(1),{size:50});
 const q=k(t,c.wie,.3);if(q>0)[['5','Meister! 👑',YEL],['3–4','Schrauber 🔧',GR],['1–2','Anfänger 🚗',CY],['0','Busfahrer? 🚌',WHITE]].forEach(([n,s,col],i)=>{const p=eo(k(t,c.wie+.05+i*.22,.3));if(p<=0)return;const Y=880+i*132;x.save();x.globalAlpha=p;x.translate(120*(1-p),0);x.fillStyle='rgba(8,18,40,.94)';rr(130,Y-54,820,108,54);x.fill();x.strokeStyle=col;x.lineWidth=5;x.stroke();txt(n,240,Y+4,66,col);txt(s,370,Y+4,56,WHITE,900,'left');x.restore();});else big('?',W/2,1060,480*(1+.05*Math.sin(t*6)),1,YEL);
 pill('+ Folgen',W/2,1720,k(t,c.du+.4,.3),{size:48,col:WHITE});});}],
];}
function scene(t){C1.reset();for(const o of PARTS)o.visible=false;DI.userData.heat(0);TU.userData.heat(0);key.color.set(0xfff0d8);rim.intensity=key.intensity=0;
 S.background=HALLBG;S.environment=ENVH;S.environmentIntensity=.95;S.fog=fog;hall.visible=floor.visible=true;sun.intensity=1.75;sun.castShadow=true;hemi.intensity=.55;lampI.intensity=0;shadowBox(4);dy=60;zo=1;fx=[];
 let i=0;while(i<SC.length-1&&t>=SC[i+1][0])i++;SC[i][1](t,t-SC[i][0]);hall.children.forEach(c=>{c.visible=c.position.distanceTo(cam.position)>9;});}
const bl=document.createElement('canvas');bl.width=135;bl.height=240;const bx=bl.getContext('2d');
window.render=t=>{scene(t);S.updateMatrixWorld(true);R.render(S,cam);x.globalAlpha=1;x.drawImage(gl,0,0);
 bx.filter='brightness(.62) contrast(3.2)';bx.drawImage(gl,0,0,135,240);x.save();x.globalCompositeOperation='lighter';x.globalAlpha=.12;x.filter='blur(16px)';x.drawImage(bl,0,0,W,H);x.restore();
 const v=x.createRadialGradient(W/2,H*.45,500,W/2,H*.45,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(2,6,16,.62)');x.fillStyle=v;x.fillRect(0,0,W,H);
 header(t);x.save();fx.forEach(f=>{x.save();f();x.restore();});x.restore();x.globalAlpha=1;caption(t);
 for(const [c] of SC){if(!c)continue;const a=Math.abs(t-c);if(a<.10){x.fillStyle=`rgba(255,240,214,${.5*(1-a/.10)})`;x.fillRect(0,0,W,H);}}};
window.ready=Promise.all([document.fonts.load('400 80px Anton'),document.fonts.load('900 80px Inter')]).then(()=>{return true;});window.ok=1;
