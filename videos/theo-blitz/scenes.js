// „Theo und der Blitz“ – alle Szenen als reine Funktion der Zeit, Startzeiten hängen an den gesprochenen Wörtern
import {makePlane,fp} from "./plane.js";
import {THREE,M,makeArrow,sh} from "./cabin.js";
import {makeTheo,makeJuice,makeCage,makeStool,makeCoil,makeLever,makeSkin,C} from "./theo.js";
import {box,cyl,std,lerp,cl} from "./plane.js";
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
const rwT=(()=>{const c=document.createElement('canvas');c.width=512;c.height=512;const g=c.getContext('2d');g.fillStyle='#4a5260';g.fillRect(0,0,512,512);for(let i=0;i<900;i++){g.fillStyle=`rgba(${rnd(i)>.5?'255,255,255':'0,0,0'},.04)`;g.fillRect(rnd(i+.2)*512,rnd(i+.7)*512,50*rnd(i),3);}g.fillStyle='#eef1f5';g.fillRect(90,248,250,16);g.fillRect(0,30,512,8);g.fillRect(0,474,512,8);const t=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;t.repeat.set(26,1);t.anisotropy=8;t.colorSpace=THREE.SRGBColorSpace;return t;})();
const field=G();{const gr=new THREE.Mesh(new THREE.PlaneGeometry(300,300),std(0x5d7a45,{roughness:.95}));gr.rotation.x=-Math.PI/2;gr.position.y=-.01;gr.receiveShadow=true;const rw=new THREE.Mesh(new THREE.PlaneGeometry(200,9),new THREE.MeshStandardMaterial({map:rwT,roughness:.8}));rw.rotation.x=-Math.PI/2;rw.receiveShadow=true;field.add(gr,rw);for(let i=-20;i<=20;i++)for(const z of[-4.8,4.8]){const l=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),new THREE.MeshBasicMaterial({color:0xffe9b0}));l.position.set(i*3,.07,z);field.add(l);}
 for(let i=0;i<36;i++){const q=sh2(new THREE.Mesh(new THREE.ConeGeometry(.7+rnd(i),2.2+1.6*rnd(i*3),9),std(0x2f5233,{roughness:.95})));q.position.set(-70+i*4+rnd(i*2)*3,1.2,-24-8*rnd(i*4));field.add(q);}}
function sh2(m){m.castShadow=true;return m;}
/* ---------- Objekte ---------- */
const A=makePlane();S.add(A.plane);const AD=o=>(S.add(o),o);
const theo=AD(makeTheo()),juice=makeJuice();theo.add(juice);const cage=AD(makeCage()),stool=AD(makeStool()),coil=AD(makeCoil()),lever=AD(makeLever()),skin=AD(makeSkin());
const PL=std(0xe9edf2,{roughness:.6,metalness:.05}),WIN=new THREE.MeshBasicMaterial({color:0x2a3a5c}),SEAT=std(0x2a5fc4,{roughness:.8,metalness:0}),STRIP=new THREE.MeshBasicMaterial({color:0xfff1d6});
/* Sitzreihe im Flugzeug: Wand hinten (z<0), Blick nach +z */
const row=G();{const w=(x,y,a,b)=>row.add(box(a,b,.12,PL,x,y,-.62,0));const ys=[1.02,1.60];w(0,.5,9,1.04);w(0,2.35,9,1.5);for(let i=-4;i<=4;i++){w(i*.88,1.31,.45,.60);const g=new THREE.Mesh(new THREE.PlaneGeometry(.46,.62),WIN);g.position.set((i+.5)*.88,1.31,-.63);row.add(g);const f=new THREE.Shape();{const a=.25,b=.335,q=.12;f.moveTo(-a+q,-b);f.lineTo(a-q,-b);f.quadraticCurveTo(a,-b,a,-b+q);f.lineTo(a,b-q);f.quadraticCurveTo(a,b,a-q,b);f.lineTo(-a+q,b);f.quadraticCurveTo(-a,b,-a,b-q);f.lineTo(-a,-b+q);f.quadraticCurveTo(-a,-b,-a+q,-b);}const h=new THREE.Path();h.absellipse(0,0,.18,.255,0,Math.PI*2);f.holes.push(h);const r=sh(new THREE.Mesh(new THREE.ExtrudeGeometry(f,{depth:.03,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:3,curveSegments:32}),M.white));r.position.set((i+.5)*.88,1.31,-.565);row.add(r);}
 row.add(box(9,.42,.62,M.white,0,2.52,-.35,.1),box(9,.03,.05,STRIP,0,2.28,-.06,0),box(9,.06,6,std(0x26365a,{roughness:.9}),0,-.03,2,0));
 for(const X of[-1.05,0,1.05]){const s=new THREE.Group();s.position.x=X;s.add(box(.58,.17,.56,SEAT,0,.50,.02,.06),box(.58,.95,.16,SEAT,0,.98,-.27,.07),box(.42,.20,.17,std(0xf2b33d,{roughness:.8}),0,1.50,-.26,.06),box(.07,.07,.5,M.dark,-.33,.74,.02,.02),box(.07,.07,.5,M.dark,.33,.74,.02,.02),box(.46,.42,.40,M.dark,0,.21,0,.02));row.add(s);}}
const table=G();table.add(box(.62,.03,.34,M.white,0,.80,.50,.015),cyl(.018,.8,M.alu,.26,.4,.56));
const sunB=AD(new THREE.Mesh(new THREE.SphereGeometry(1,48,32),new THREE.MeshBasicMaterial({color:0xffb52e})));
const fuel=G();
const stormB=(()=>{const c=document.createElement('canvas');c.width=8;c.height=1024;const g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,1024);[[0,'#070d1d'],[.35,'#1a2848'],[.6,'#3b4d74'],[.8,'#2a3658'],[1,'#121a30']].forEach(a=>q.addColorStop(...a));g.fillStyle=q;g.fillRect(0,0,8,1024);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;})();
const ARC=0x1687dd,AR=[...Array(14)].map(()=>{const a=makeArrow(ARC);S.add(a);return a;});
const ND=420,dots=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshBasicMaterial({color:0x6fd0ff,transparent:true,opacity:.85}),ND);dots.frustumCulled=false;S.add(dots);const m4=new THREE.Matrix4();
const setDots=f=>{dots.visible=true;for(let i=0;i<ND;i++){const q=f(i)||[0,0,0,0];m4.makeScale(q[3],q[3],q[3]);m4.setPosition(q[0],q[1],q[2]);dots.setMatrixAt(i,m4);}dots.instanceMatrix.needsUpdate=true;};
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
function header(t){const g=x.createLinearGradient(0,0,0,430);g.addColorStop(0,'rgba(6,13,30,.88)');g.addColorStop(.6,'rgba(6,13,30,.55)');g.addColorStop(1,'rgba(6,13,30,0)');x.fillStyle=g;x.fillRect(0,0,W,430);txt('THEO UND DER BLITZ',W/2,168,40,'#e4ecf8',800);txt('Zahlen gerundet · vereinfacht dargestellt',W/2,212,24,'#c3d0e6',600);}
const emo=(s,X,Y,size,p,rot=0)=>{if(p<=0)return;const q=bo(cl(p));x.save();x.translate(X,Y);x.rotate(rot);x.scale(q,q);x.font=`${size}px Inter`;x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.fillText(s,0,0);x.restore();};
function outside(){S.background=skyT;S.environment=ENVS;S.environmentIntensity=.8;hall.visible=floor.visible=false;S.fog=null;sun.color.set(0xffe2b8);sun.intensity=2.6;hemi.intensity=.7;hemi.groundColor.set(0x8a7a68);}
let SC=[];

/* ---------- Blitz, Regen, Theo-Posen ---------- */
const BX=(P,seed,jit)=>{let p=P.map(q=>[...q]);for(let n=0;n<4;n++){const o=[p[0]];for(let i=0;i<p.length-1;i++){const [a,b]=p[i],[c,d]=p[i+1],l=Math.hypot(c-a,d-b),r=(rnd(seed+n*37.1+i*3.3)-.5)*l*jit;o.push([(a+c)/2-(d-b)/l*r,(b+d)/2+(c-a)/l*r],p[i+1]);}p=o;}return p;};
const stroke=p=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.stroke();};
function bolt(P,seed,a=1,w=1,{jit=.34,br=3,col='110,170,255'}={}){if(a<=.02)return;const p=BX(P,seed,jit);x.save();x.globalCompositeOperation='lighter';x.lineCap=x.lineJoin='round';const B=[];for(let i=0;i<br;i++){const j=Math.floor(p.length*(.15+.6*rnd(seed+i*9))),[u,v]=p[j],[c,d]=p[Math.min(p.length-1,j+6)],s=rnd(seed+i)>.5?1:-1,an=Math.atan2(d-v,c-u)+s*(.5+.4*rnd(seed+i*4)),l=130+190*rnd(seed+i*7);B.push(BX([[u,v],[u+Math.cos(an)*l,v+Math.sin(an)*l]],seed+i*50,.4));}
 for(const [W0,c] of[[46,`rgba(${col},${.13*a})`],[22,`rgba(${col},${.38*a})`],[9,`rgba(215,232,255,${.95*a})`]]){x.strokeStyle=c;x.lineWidth=W0*w;stroke(p);x.lineWidth=W0*w*.45;B.forEach(stroke);}x.restore();}
const flash=a=>{if(a>0){x.fillStyle=`rgba(225,236,255,${cl(a)})`;x.fillRect(0,0,W,H);}};
const rain=(t,a=.35,n=70)=>{x.save();x.strokeStyle=`rgba(190,212,245,${a})`;x.lineWidth=3;x.beginPath();for(let i=0;i<n;i++){const s=1500+1300*rnd(i*5),Y=(rnd(i*3)*2300+t*s)%2300-150,X=((rnd(i)*1500-t*s*.25)%1500+1500)%1500-200;x.moveTo(X,Y);x.lineTo(X-15,Y+62);}x.stroke();x.restore();};
const p2=v=>proj(v).slice(0,2);
function storm(t,sp=12){S.background=stormB;S.environment=ENVS;S.environmentIntensity=.38;hall.visible=floor.visible=false;S.fog=null;sun.color.set(0xb7ccff);sun.intensity=1.7;hemi.intensity=.55;hemi.groundColor.set(0x1a2440);setClouds(t*sp,{y:-2.2,spread:30,h:5,size:8.5});clouds.children.forEach(m=>m.material.color.set(0x5b6b90));}
function flug(t,pitch=.03){A.plane.visible=true;A.hide(['gN','gR','gL']);A.bend(.30);A.spin(t*40);A.plane.position.set(.02*Math.sin(t*23),.10*Math.sin(t*1.7)+.02*Math.sin(t*19),0);A.plane.rotation.set(.07*Math.sin(t*1.9),0,pitch+.02*Math.sin(t*2.7));shadowBox(6);sun.position.set(8,12,9);A.plane.updateMatrixWorld(true);}
const AP=(a,b,c)=>p2(A.plane.localToWorld(V(a,b,c)));
// Blitzweg: Wolke -> Nase -> über den Rumpf -> Heck -> Wolke
const SPATH=()=>[[3.72,0,0],[2.9,.25,.24],[1.6,.36,.2],[0,.38,.17],[-1.6,.36,.18],[-2.9,.30,.1],[-3.7,.18,0]].map(q=>AP(...q));
const blink=t=>{const q=(t+.9)%2.7;return q<.14?1:0;};
const MO=V(0,-.10,.27);
// Saft in rechter Hand (Bildschirm links = -x): hand = Punkt, sip 0..1 führt zum Mund
function pose(t,o={}){const hip=o.hip||V(0,.68,0),s=Math.sin(t*2.4)*.012;const q={...o,hip:hip.clone().add(V(0,s,0)),blink:o.blink??blink(t)};
 const sip=o.sip??0;if(o.juice){const r=V(-.27,-.02,.27).add(hip),m=hip.clone().add(V(-.045,.56+.255-.13-.19,.30));const jp=r.lerp(m,eio(cl(sip)));juice.visible=true;juice.position.copy(jp);juice.rotation.set(0,0,0);q.hL=jp.clone().add(V(-.055,0,-.04));juice.userData.ju.scale.y=o.fill??1;juice.userData.ju.position.y=-.022-.0575*(1-(o.fill??1));}else juice.visible=false;theo.userData.pose(q);theo.visible=true;}
const sit=(t,o={})=>pose(t,{hip:V(0,.70,.02),fL:V(-.13,.02,.50),fR:V(.13,.02,.50),...o});
const talk=t=>.35+.35*Math.abs(Math.sin(t*9));
function kabine(t,fl=0){row.visible=true;S.background=stormB;S.fog=null;hall.visible=floor.visible=false;S.environmentIntensity=.55;sun.intensity=1.1+2.2*fl;sun.castShadow=true;shadowBox(3,0,1,0);sun.position.set(2,4.5,6);hemi.intensity=.5+fl;hemi.groundColor.set(0x6a7488);WIN.color.setRGB(.12+.9*fl,.17+.88*fl,.30+.75*fl);}
function labor(o={}){S.environmentIntensity=.9;sun.intensity=1.9;hemi.intensity=.75;shadowBox(4,0,1,0);sun.position.set(3.5,7,7);}
const tuch=(t,w)=>{const a=t-w;return a>0?Math.exp(-a*3.2):0;};
function build(){const w=at,c={und:w('Und'),gew:w('Gewitter.'),mit:w('mitten'),zack:w('Zack!'),blitz:w('Blitz'),fuenf:w('Fünfmal'),son:w('Sonne.'),ist:w('Ist'),geg:w('gegrillt?'),nein:w('Nein.'),er:w('Er'),licht:w('helles'),knall:w('Knall.'),warum:w('Aber'),macht:w('Theo',2),test:w('Test.'),setzt:w('Er',1),kaef:w('Käfig'),strom:w('Strom'),an:w('an!'),und2:w('Und',1),trinkt:w('Trinkt'),saft:w('Tomatensaft.'),denn:w('Denn'),aus:w('außen'),gen:w('Genau'),der:w('Der'),huel:w('Hülle.'),vorne:w('vorne'),hinten:w('hinten'),mom:w('Aber',1),man:w('Manche'),kunst:w('Kunststoff?'),stimmt:w('Stimmt.'),des:w('Deshalb'),fein:w('feines'),netz:w('Netz'),tank:w('Und',2),extra:w('extra'),verr:w('Das',1),im:w('Im'),ein:w('einmal'),dan:w('Danach'),ueb:w('überprüft'),wei:w('fliegt',1),gut:w('Theo',3),gu:w('gut.'),nur:w('Nur'),gesch:w('geschafft.'),was:w('Was'),test2:w('testen?'),sch:w('Schreib')};window.TT=c;
const kaefig=(t,juiceOn,o)=>{labor();cage.visible=stool.visible=coil.visible=true;cage.position.set(.35,0,0);stool.position.set(.35,0,0);theo.position.set(.35,0,0);coil.position.set(-1.75,0,-.5);pose(t,{hip:V(0,.66,0),fL:V(-.12,.10,.30),fR:V(.12,.10,.30),juice:juiceOn,...o});};
const TIP=()=>p2(V(-1.75,2.66,-.5)),CT=()=>p2(V(.35,2.56,0));
// Strom über die Gitterstäbe
const bars=(t,a,n=5)=>{for(let j=0;j<n;j++){const s=Math.floor(t*14)+j*31,i=Math.floor(rnd(s)*20),an=i/20*6.283+.157;if(Math.sin(an)<-.35)continue;const P=[];for(let q=0;q<=3;q++)P.push(p2(V(.35+Math.cos(an)*.82*Math.cos((1-q/3)*1.57),2+.48*Math.sin((1-q/3)*1.57),Math.sin(an)*.82*Math.cos((1-q/3)*1.57))));P.push(p2(V(.35+Math.cos(an)*.82,1,Math.sin(an)*.82)),p2(V(.35+Math.cos(an)*.82,.07,Math.sin(an)*.82)));bolt(P,s,a,.42,{jit:.13,br:0});}};
SC=[
// 1 Das ist Theo
[0,(t,u)=>{labor();theo.rotation.y=-.12+.1*Math.sin(t*2);const z=eio(k(t,0,1.2));pose(t,{juice:true,sip:0,hR:V(.46,1.42+.06*Math.sin(t*13),.12).lerp(V(.52+.09*Math.sin(t*13),1.45,.12),.8),smile:1,brow:.6,head:[0,.05,.07*Math.sin(t*5)]});dy=90;look([0,1.35,lerp(5.7,5.1,z)],[0,1.02,0],32);
 F(()=>{big('DAS IST THEO',W/2,430,210,k(t,-.2,.25),YEL);pill('testet alles für dich',W/2,1420,k(t,.55,.25),{size:48,col:WHITE});});}],
// 2 Mitten ins Gewitter
[c.und-.05,(t,u)=>{storm(t,14);flug(t,.02);const f=Math.max(tuch(t,c.mit),tuch(t,c.gew+.1)*.8);sun.intensity+=3*f;dy=90;zo=1.55;look([lerp(10.5,9.2,k(t,c.und,2.6)),.9,lerp(6,7.4,k(t,c.und,2.6))],[.2,.1,0],32);
 F(()=>{rain(t);flash(.35*f);if(t>c.mit&&t<c.mit+.25)bolt([[880,500],[800,760],[930,980]],3,1-(t-c.mit)*3);if(t>c.gew+.1&&t<c.gew+.4)bolt([[170,520],[260,760],[120,1010]],8,1-(t-c.gew-.1)*3);T(t,c.und,c.mit,'THEO FLIEGT …',430,180);T(t,c.mit,99,'MITTEN INS GEWITTER',430,170,YEL);});}],
// 3 Zack!
[c.zack-.05,(t,u)=>{storm(t,14);flug(t,.02);const f=Math.max(tuch(t,c.zack),tuch(t,c.blitz)*.7);sun.intensity+=4*f;const q=Math.sin(t*60)*.05*tuch(t,c.zack);dy=70;zo=1.85;look([5.6+q,1.4+q,10.2],[.1,.25,0],32);
 F(()=>{rain(t);const P=SPATH(),on=t<c.zack+.75?1-.5*((Math.floor(t*22))%2):.55*(((Math.floor(t*16))%3)?1:.35),s=Math.floor(t*15);bolt([[W*.93,330],[W*.80,620],P[0]],s,on,1.5,{br:4});bolt(P,s+7,on,.8,{jit:.10,br:0});bolt([P[6],[60,900],[-20,1240]],s+3,on,1.1,{br:2});glow(...P[0],220,'rgba(190,215,255,.95)',on);flash(.9*tuch(t,c.zack)-.12);T(t,c.zack-.03,c.blitz-.1,'ZACK!',440,320,YEL);T(t,c.blitz-.1,99,'EIN BLITZ TRIFFT!',430,180);});}],
// 4 Fünfmal heißer
[c.fuenf-.05,(t,u)=>{S.background=stormB;S.fog=null;hall.visible=floor.visible=false;sunB.visible=true;const p=bo(k(t,c.fuenf,.3));sunB.scale.setScalar(.72*p+.01);sunB.position.set(-.80,-.05,0);dy=0;look([0,0,8],[0,0,0],32);
 F(()=>{const [a,b]=p2(V(-.80,-.05,0));glow(a,b,430,'rgba(255,170,40,.9)',.55+.06*Math.sin(t*9));x.globalAlpha=1;pill('Sonne außen',a,b+300,k(t,c.fuenf+.2,.2),{size:42,col:WHITE});pill('ca. 5.500 °C',a,b+395,k(t,c.fuenf+.35,.2),{size:42});
  const q=k(t,c.fuenf+.5,.15);if(q>0){const s=Math.floor(t*12);bolt([[800,640],[860,800],[760,940],[820,1130]],s,q*(.75+.25*(s%2)),1.6,{br:4});}pill('Blitz',810,b+300,k(t,c.fuenf+.6,.2),{size:42,col:WHITE});pill('bis ca. 30.000 °C',795,b+395,k(t,c.fuenf+.8,.2),{size:42});
  T(t,c.fuenf,c.son-.9,'5× HEISSER …',430,220,'#ff7a5c');T(t,c.son-.9,99,'ALS DIE SONNE AUSSEN!',430,180,'#ff7a5c');});}],
// 5 gegrillt?
[c.ist-.05,(t,u)=>{kabine(t,.25*((Math.floor(t*9)%4)===0));const g=eo(k(t,c.geg-.15,.2));C.shirt.color.set(0xf5b429).lerp(new THREE.Color(0x8a6a28),g*.55);sit(t,{smile:.1,brow:1,mouth:g>.5?.5:.12,hair:g,look:[0,.1],head:[0,.06*Math.sin(t*6),0]});dy=150;zo=1.1;look([.1,1.45,3.5-.3*k(t,c.ist,2)],[0,1.20,0],32);
 F(()=>{const [a,b]=p2(V(0,1.75,0));if(g>0)for(let i=0;i<10;i++){const q=((t*.7+i*.1)%1);x.globalAlpha=.38*g*(1-q);x.fillStyle='#aeb6c4';x.beginPath();x.arc(a+(rnd(i)-.5)*260+50*Math.sin(t*3+i),b-60-330*q,35+80*q,0,7);x.fill();}x.globalAlpha=.72*g;x.fillStyle='#3a3a40';for(const [u,v,z] of[[-.15,1.46,34],[.16,1.45,28],[.03,1.66,26],[-.10,.98,46],[.12,1.12,34]]){const [X,Y]=p2(theo.localToWorld(V(u,v,.25)));x.beginPath();for(let i=0;i<=24;i++){const an=i/24*6.283,q=z*(1+.3*Math.sin(an*4+z));x.lineTo(X+Math.cos(an)*q,Y+Math.sin(an)*q*.7);}x.fill();}x.globalAlpha=1;T(t,c.ist,c.geg-.12,'IST THEO JETZT …',430,170);T(t,c.geg-.12,99,'GEGRILLT? 🔥',430,210,'#ff7a5c');});}],
// 6 Nein
[c.nein-.05,(t,u)=>{kabine(t);sit(t,{juice:true,smile:1,brow:.5,hR:V(.34,1.16,.30),head:[0,.28*Math.sin(u*9)*Math.exp(-u*1.2),0]});dy=150;zo=1.1;look([0,1.45,3.5],[0,1.18,0],32);F(()=>{T(t,c.nein-.03,99,'NEIN!',440,300,'#38d98a');});}],
// 7 Licht und Knall
[c.er-.05,(t,u)=>{const f=Math.max(tuch(t,c.licht),.5*tuch(t,c.licht+.25)),b=tuch(t,c.knall);kabine(t,f);const q=b*.03*Math.sin(t*70);sit(t,{juice:true,smile:.2,brow:t>c.licht?1:.2,mouth:t>c.knall?.7*Math.max(.3,b):t>c.licht?.25:0,look:[t>c.licht&&t<c.knall?1:0,.2],blink:0,hair:.35*b,hR:t>c.knall?V(.30,1.50,.12):null,head:[0,t>c.licht&&t<c.knall?.45:0,0]});theo.position.y=.07*b;dy=130;look([.35+q,1.5+q,3.9],[.05,1.2,0],32);
 F(()=>{flash(.75*f-.1);T(t,c.er,c.licht,'ER SIEHT NUR …',430,180);T(t,c.licht,c.knall-.6,'HELLES LICHT',430,210,'#bfe0ff');T(t,c.knall-.6,c.knall-.02,'UND HÖRT …',430,190);T(t,c.knall-.02,99,'KNALL! 💥',440,270,YEL);});}],
// 8 Aber warum?
[c.warum-.05,(t,u)=>{kabine(t);sit(t,{juice:true,smile:.3,brow:-.25+.9*k(t,c.warum+.3,.2),look:[.8,1],blink:0,hR:V(.07,1.20,.33),head:[-.10,.15,-.14]});dy=160;zo=1.12;look([-.1,1.5,3.0],[-.08,1.28,0],32);F(()=>{T(t,c.warum,99,'ABER WARUM?',430,220);for(let i=0;i<3;i++)emo('❓',930+[0,40,-20][i],[1060,880,700][i],[90,120,80][i],k(t,c.warum+.2+i*.14,.25),.15*Math.sin(t*4+i));});}],
// 9 Theo macht den Test
[c.macht-.05,(t,u)=>{labor();coil.visible=lever.visible=cage.visible=stool.visible=true;coil.position.set(-1.55,0,-1.4);cage.position.set(1.35,0,-1.5);stool.position.set(1.35,0,-1.5);lever.position.set(-.62,0,.35);theo.position.set(.15,0,.5);theo.rotation.y=-.15;lever.userData.l.rotation.z=-.5;pose(t,{smile:1,brow:.7,hL:V(-.52,1.20,.0),hR:V(.30,lerp(.9,1.55,eo(k(t,c.test-.1,.25))),.18),head:[0,.05,.05*Math.sin(t*6)]});dy=40;zo=1.15;look([.3,1.75,lerp(7.2,6.4,eio(k(t,c.macht,1.5)))],[0,1.22,-.3],32);
 F(()=>{T(t,c.macht,99,'THEO MACHT DEN TEST',430,190,YEL);if((Math.floor(t*10)%5)<2)bolt([p2(V(-1.55,2.62,-1.4)),p2(V(-.7,3.0,-1.4))],Math.floor(t*10),.7,.5,{br:1});});}],
// 10 Käfig
[c.setzt-.05,(t,u)=>{kaefig(t,true,{smile:.9,brow:.4,look:[-.6*k(t,c.kaef,.3),.3]});dy=70;zo=1.25;look([lerp(1.6,.6,eio(k(t,c.setzt,2.4))),1.9,lerp(7.6,6.6,eio(k(t,c.setzt,2.4)))],[-.45,1.32,0],32);
 F(()=>{T(t,c.setzt,c.kaef-.05,'ER SETZT SICH IN …',430,170);T(t,c.kaef-.05,99,'EINEN METALLKÄFIG',430,180,YEL);label('Käfig aus Metall',V(1.17,1.4,0),-110,300,k(t,c.kaef+.2,.3),WHITE);pill('Nicht nachmachen!',W/2,1420,k(t,c.kaef+.6,.25),{size:46,col:'#ff5a46',fg:'#fff'});});}],
// 11 Strom an
[c.strom-.05,(t,u)=>{const on=t>=c.an-.03;const f=on?.5+.5*rnd(Math.floor(t*18)):0;kaefig(t,true,{smile:.5,brow:1,blink:0,look:[-.8,.9]});sun.intensity=on?1.1+f:1.5;hemi.intensity=.5;dy=70;zo=1.25;const q=on?.02*Math.sin(t*70)*Math.exp(-(t-c.an)*2):0;look([.6+q,1.9+q,6.6],[-.45,1.32,0],32);
 F(()=>{if(on){const s=Math.floor(t*16),m=CT();bolt([TIP(),[lerp(TIP()[0],m[0],.5),m[1]-120],m],s,.6+.4*f,1.3,{br:3});bolt([TIP(),m],s+5,f,.7,{br:1});bars(t,.9);glow(...m,190,'rgba(170,205,255,.9)',f);flash(.8*tuch(t,c.an)-.1);}T(t,c.strom,c.an-.03,'STROM …',430,230);T(t,c.an-.03,99,'AN! ⚡',440,290,YEL);pill('Nicht nachmachen!',W/2,1420,1,{size:46,col:'#ff5a46',fg:'#fff'});});}],
// 12 Und Theo? trinkt
[c.und2-.05,(t,u)=>{const sp=eio(k(t,c.trinkt-.25,.45)),dr=sp>=.99;kaefig(t,true,{smile:dr?.25:1,brow:dr?-.02:.5,sip:sp,fill:lerp(1,.45,k(t,c.trinkt+.3,2)),look:[0,dr?-.4:.1],blink:dr?.55:undefined,head:[.06*sp,0,0]});sun.intensity=1.2;hemi.intensity=.6;dy=130;const z=eio(k(t,c.und2,1.2));look([.35,1.45,lerp(4.3,3.6,z)],[.35,1.22,0],32);
 F(()=>{bars(t,.75,4);T(t,c.und2,c.trinkt-.1,'UND THEO?',430,230);T(t,c.trinkt-.1,c.saft-.05,'TRINKT EINFACH',430,200);T(t,c.saft-.05,99,'TOMATENSAFT 🍅',430,190,'#ff6a55');if(dr)pill('schlürf',850,1330,.6+.4*Math.abs(Math.sin(t*5)),{size:44,col:WHITE});});}],
// 13 Strom bleibt außen
[c.denn-.05,(t,u)=>{kaefig(t,true,{smile:1,brow:.3,look:[0,.1]});sun.intensity=1.2;hemi.intensity=.55;dy=70;zo=1.2;const a=-.25+.3*k(t,c.denn,3);look([.35+6.2*Math.sin(a),2.0,6.2*Math.cos(a)],[.15,1.32,0],32);
 F(()=>{const s=Math.floor(t*16),m=CT();bolt([TIP(),m],s,.8,.9,{br:2});bars(t,1,9);T(t,c.denn,c.aus-.05,'DER STROM BLEIBT …',430,170);T(t,c.aus-.05,99,'AUSSEN!',440,270,YEL);const [a1,b1]=p2(V(.35,1.0,.3));pill('innen: kein Strom',a1,1425,k(t,c.aus+.15,.25),{size:40,col:'#38d98a'});});}],
// 14 genau so im Flugzeug
[c.gen-.05,(t,u)=>{storm(t,12);flug(t,.02);const late=t>c.huel+.3;dy=70;zo=1.85;const z=eio(k(t,c.gen,4.5));look([lerp(5.8,2.6,z),lerp(2.0,2.6,z),lerp(9.4,10.4,z)],[.0,.25,0],32);
 F(()=>{rain(t,.22,45);const P=SPATH(),s=Math.floor(t*15),q=k(t,c.der,.9);if(t>c.der-.05){bolt([[W*.95,300],[W*.86,620],P[0]],s,.85,1.2,{br:3});const n=Math.max(2,Math.round(1+q*6));bolt(P.slice(0,n),s+7,1,1.0,{jit:.09,br:0});bolt(P.slice(0,n).map(([a,b])=>[a,b+16]),s+19,.6,.6,{jit:.14,br:0});if(q>=1)bolt([P[6],[70,960],[-20,1260]],s+3,.8,1,{br:2});}
  T(t,c.gen,c.der-.05,'GENAU SO IM FLUGZEUG',430,180);T(t,c.der-.05,c.vorne-.1,'AUSSEN ÜBER DIE HÜLLE',430,180,YEL);T(t,c.vorne-.1,c.hinten-.1,'MEIST VORNE REIN …',430,180);T(t,c.hinten-.1,99,'… UND HINTEN RAUS',430,180);
  pill('REIN',cl(P[0][0]-20,150,W-150),P[0][1]+150,k(t,c.vorne,.25),{size:46});pill('RAUS',cl(P[6][0]+20,150,W-150),P[6][1]+190,k(t,c.hinten,.25),{size:46});});}],
// 15 Aber Moment
[c.mom-.05,(t,u)=>{labor();A.plane.visible=true;A.hide(['gN','gR','gL']);A.bend(.1);A.plane.scale.setScalar(.25);A.plane.position.set(.42,1.93+.03*Math.sin(t*2),-.5);A.plane.rotation.set(0,.45+.15*Math.sin(t*.7),0);theo.position.set(-.42,0,.4);theo.rotation.y=.22;const m=k(t,c.man,.25);pose(t,{smile:.1,mouth:t<c.man-.3||t>c.kunst-.2?talk(t):0,brow:lerp(1,-.5,m)*(t>c.kunst-.1?-1:1),look:[lerp(0,.9,m),lerp(0,.8,m)],hR:V(.34,lerp(1.60,1.42,m),.20),hL:V(-.30,.86,.10),head:[-.10*m,.12*m,.08]});dy=70;zo=1.1;look([0,1.6,5.9],[.1,1.28,0],32);
 F(()=>{T(t,c.mom,c.man-.1,'ABER MOMENT!',430,230,YEL);T(t,c.man-.1,c.kunst-.1,'MANCHE NEUEN FLUGZEUGE',430,170);T(t,c.kunst-.1,99,'AUS KUNSTSTOFF?',430,190,'#ff7a5c');});}],
// 16 Stimmt, Netz
[c.stimmt-.05,(t,u)=>{labor();hall.visible=floor.visible=false;S.background=stormB;S.fog=null;S.environmentIntensity=.85;skin.visible=true;const e=eio(k(t,c.des+.1,.8)),L=skin.userData.L;[1.05,.38,-.35,-.95].forEach((y,i)=>{L[i].position.y=lerp([.17,.085,0,-.11][i],y,e);});L.forEach((l,i)=>{const f=eio(k(t,c.fein-.1,.5));l.scale.setScalar(1);if(i===0)l.position.y+=.75*f;if(i>1)l.position.y-=.25*f;});skin.rotation.y=.62+.25*Math.sin(t*.5);skin.scale.setScalar(.56);skin.position.set(0,0,0);shadowBox(4);sun.position.set(3,9,5);dy=120;zo=1.12;look([0,3.4,6.4],[0,.02,0],32);
 F(()=>{const f=k(t,c.netz-.05,.3);if(t>c.netz){const s=Math.floor(t*14),y=skin.userData.L[1].position.y;const q=(a,b)=>p2(skin.localToWorld(V(a,y,b)));for(let j=0;j<4;j++){const z=(Math.floor(rnd(s+j)*19)-9)*.155;bolt([q(-1.45,z),q(0,z),q(1.45,z)],s+j,.85,.5,{jit:.08,br:0});}}
  T(t,c.stimmt,c.des-.05,'STIMMT!',440,260,'#38d98a');T(t,c.des-.05,c.fein-.1,'DESHALB STECKT DRIN …',430,180);T(t,c.fein-.1,99,'EIN METALLNETZ!',430,210,YEL);const y=i=>p2(skin.localToWorld(V(0,skin.userData.L[i].position.y,1.5)));if(e>.9){pill('Lack',230,y(0)[1]+20,k(t,c.des+.9,.2),{size:38,col:WHITE});pill('Metallnetz',W-240,y(1)[1]+30,k(t,c.fein,.2),{size:42});pill('Kunststoff',230,y(3)[1]+40,k(t,c.des+1.1,.2),{size:38,col:WHITE});}});}],
// 17 Tank
[c.tank-.05,(t,u)=>{storm(t,10);flug(t,.02);A.plane.rotation.x=-.05;sun.intensity=2.4;dy=40;zo=1.25;look([3.4-u*.15,3.6,6.0],[.1,.05,1.1],32);
 F(()=>{const Q=(a,z)=>AP(a-.42*z,.10+.30*Math.pow((z-.4)/3.1,1.9),z);const f=eo(k(t,c.tank+.35,.35));const P=[[.55,.55],[.62,2.5],[.02,2.5],[-.45,.55]].map(q=>Q(...q));x.globalAlpha=f*(.55+.15*Math.sin(t*6));x.fillStyle='#ff9d2e';x.beginPath();P.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();x.fill();x.globalAlpha=f;x.strokeStyle='#ffd27a';x.lineWidth=6;x.stroke();x.globalAlpha=1;const m=Q(.2,1.5);pill('TANK IM FLÜGEL',W/2,1330,f,{size:44});x.strokeStyle=YEL;if(f>0){x.lineWidth=5;x.beginPath();x.moveTo(W/2,1290);x.lineTo(...m);x.stroke();}
  emo('🛡️',m[0],m[1]-20,230,k(t,c.extra-.05,.3));if(t>c.extra+.3)for(let i=0;i<4;i++){const q=(t*1.3+i*.25)%1,an=rnd(i*3)*6.28;sparks2(m[0]+Math.cos(an)*170,m[1]+Math.sin(an)*150,q,i);}
  T(t,c.tank,c.extra-.1,'UND DER TANK?',430,220);T(t,c.extra-.1,99,'GEGEN FUNKEN GESCHÜTZT',430,180,'#38d98a');});}],
// 18 Einmal im Jahr
[c.verr-.05,(t,u)=>{storm(t,12);flug(t,.02);dy=-140;zo=2.15;look([6.2,1.5,9.6],[0,.15,0],32);const h=t>c.ein-.05;
 F(()=>{rain(t,.2,40);T(t,c.verr,c.im-.05,'DAS VERRÜCKTE …',430,200);T(t,c.im-.05,c.ein-.05,'JEDES PASSAGIERFLUGZEUG',430,170);T(t,c.ein-.05,99,'CA. 1× IM JAHR!',430,210,YEL);
  const p=bo(k(t,c.im-.05,.3));if(p>0){x.save();x.translate(W/2,1290);x.scale(p,p);x.fillStyle='#fff';rr(-380,-150,760,300,34);x.fill();x.fillStyle='#e0342a';rr(-380,-150,760,64,[34,34,0,0]);x.fill();txt('1 JAHR',0,-117,40,'#fff');const n=Math.floor(12*k(t,c.im+.2,1.9));for(let i=0;i<12;i++){const X=-322+(i%6)*129,Y=-22+Math.floor(i/6)*100;x.fillStyle=i<n?'#dfe8f6':'#f2f4f8';rr(X-52,Y-38,104,80,14);x.fill();txt(['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'][i],X,Y,32,i<n?NAVY:'#a9b4c6',800);}x.restore();emo('⚡',W/2-322+2*129,1368,120,k(t,c.ein-.05,.25));}
  if(h&&t<c.ein+.9){const P=SPATH(),s=Math.floor(t*15);bolt([[W*.9,520],P[0]],s,.9,1,{br:2});bolt(P,s+4,.9,.6,{jit:.1,br:0});bolt([P[6],[40,940]],s+2,.8,.8,{br:1});}flash(.5*tuch(t,c.ein)-.05);});}],
// 19 überprüft
[c.dan-.05,(t,u)=>{labor();sun.intensity=2.1;A.plane.visible=true;A.bend(.03);A.spin(0);A.plane.position.set(0,.74,0);shadowBox(6);sun.position.set(5,11,8);theo.visible=true;theo.scale.setScalar(.62);theo.position.set(2.25,0,1.75);theo.rotation.y=Math.PI-.6;pose(t,{smile:1,hL:V(-.26,1.35,.34),hR:V(.28,1.38+.05*Math.sin(t*6),.34),head:[-.22,0,0]});dy=70;zo=1.5;look([6.0-u*.2,2.4,8.6],[.15,.75,0],32);
 F(()=>{const q=eio(k(t,c.dan+.1,1.5)),[a,b]=AP(lerp(3.3,-1.2,q),.1,.4);if(t<c.ueb+.55){emo('🔍',a+30,b+30,250,k(t,c.dan,.2),.1*Math.sin(t*4));}T(t,c.dan,c.ueb-.05,'DANACH:',430,230);T(t,c.ueb-.05,c.ueb+.4,'PRÜFEN …',430,240,YEL);T(t,c.ueb+.4,99,'ALLES OKAY ✅',430,220,'#38d98a');});}],
[c.wei-.1,(t,u)=>{outside();flug(t,.10);const q=ei(k(t,c.wei-.1,1.4));A.plane.position.x+=lerp(-1.2,1.2,u/1.3);A.plane.position.y+=.5*u;setClouds(t*12,{y:-2.6,spread:30,h:4.5,size:8});clouds.children.forEach(m=>m.material.color.set(0xffffff));dy=90;zo=1.75;look([5.2,1.0,10.4],[0,.25,0],32);F(()=>{T(t,c.wei-.08,99,'… UND WEITER GEHT’S!',430,180,'#38d98a');});}],
// 20 Theo gut, Saft nicht
[c.gut-.05,(t,u)=>{kabine(t);table.visible=true;const bad=t>c.nur-.05,q=eio(k(t,c.nur+.55,.35)),st=q>.9;const z=eio(k(t,c.nur,.9));sit(t,{smile:bad?0:1,brow:bad?-.0+(st?.9:0):.5,mouth:st&&t<c.gesch?.45:0,look:[bad?-.3:0,bad?-1:0],hR:bad?V(.34,lerp(1.16,1.45,q),.24):V(.36,1.20+.02*Math.sin(t*9),.30),hL:V(-.34,.92,.34),head:[bad?.16:0,0,bad?.05:.04*Math.sin(t*6)]});juice.visible=true;juice.userData.ju.scale.y=lerp(.55,.05,q);juice.userData.ju.position.y=-.022-.0575*(1-lerp(.55,.05,q));juice.position.set(-.12+.10*q,lerp(.91,.875,q),.50);juice.rotation.z=-1.52*q;dy=lerp(150,170,z);zo=1.12;look([lerp(0,.05,z),lerp(1.5,1.75,z),lerp(3.6,3.15,z)],[0,lerp(1.18,1.08,z),0],32);
 F(()=>{if(q>.3){const g=eo(k(t,c.nur+.75,.35));const sp=(v,r,s)=>{const [a,b]=p2(v);x.fillStyle='#d3221a';x.beginPath();for(let i=0;i<=40;i++){const an=i/40*6.283,R=r*g*(1+.22*Math.sin(an*5+s)+.12*Math.sin(an*9+s*2));x.lineTo(a+Math.cos(an)*R,b+Math.sin(an)*R*.8);}x.fill();};sp(V(.06,1.03,.17),62,1);sp(V(-.05,.95,.18),34,4);x.save();const [a,b]=p2(V(.16,.818,.55));x.translate(a,b);x.scale(1,.34);x.fillStyle='#d3221a';x.beginPath();for(let i=0;i<=40;i++){const an=i/40*6.283,R=120*g*(1+.16*Math.sin(an*4+1));x.lineTo(Math.cos(an)*R,Math.sin(an)*R);}x.fill();x.restore();for(let i=0;i<14;i++){const ag=t-c.nur-.72;if(ag>0&&ag<.7){const [a,b]=p2(V(.05,.95,.5));x.fillStyle='#e0291c';x.beginPath();x.arc(a+(rnd(i)-.5)*900*ag,b-700*rnd(i*3)*ag+1300*ag*ag,10+10*rnd(i*7),0,7);x.fill();}}}
  T(t,c.gut,c.nur-.05,'THEO GEHT ES GUT 👍',430,190,'#38d98a');T(t,c.nur-.05,c.gesch-.5,'NUR SEIN SAFT …',430,200);T(t,c.gesch-.5,99,'R.I.P. TOMATENSAFT',430,200,'#ff6a55');emo('🪦',850,1150,190,k(t,c.gesch,.3));});}],
// 21 Was testen?
[c.was-.05,(t,u)=>{labor();theo.rotation.y=.06*Math.sin(t*1.5);const q=k(t,c.sch-.1,.3);pose(t,{smile:1,mouth:t<c.sch?0:.35*Math.abs(Math.sin(t*6))*(1-k(t,c.sch+1.6,.3)),brow:.6,look:[0,lerp(.6,0,q)],hR:V(lerp(.48,.16,q),lerp(1.30,1.12,q),lerp(.18,.42,q)),hL:V(lerp(-.48,-.30,q),lerp(1.30,.80,q),.18),head:[0,0,.06*Math.sin(t*3)]});dy=150;zo=1.08;look([0,1.35,lerp(5.6,5.2,k(t,c.was,3))],[0,1.0,0],32);
 F(()=>{T(t,c.was,c.test2-.1,'WAS SOLL THEO …',430,200);if(t>=c.test2-.1){big('WAS SOLL THEO',W/2,385,150,1);big('TESTEN?',W/2,565,210,k(t,c.test2-.1,.24),YEL);}const E=['🎢','🌋','🧊','🚀'];E.forEach((e,i)=>emo(e,[165,915,150,930][i],[830,820,1160,1150][i]+10*Math.sin(t*3+i),135,k(t,c.was+.35+i*.22,.25),.08*Math.sin(t*2+i)));pill('💬 Schreib’s in die Kommentare',W/2,1660,k(t,c.sch+.2,.3),{size:46});pill('+ Folgen',W/2,1765,k(t,c.sch+1.0,.3),{size:42,col:WHITE});});}],
];}
function sparks2(X,Y,q,s){x.save();x.globalCompositeOperation='lighter';x.globalAlpha=1-q;x.strokeStyle='#ffe08a';x.lineWidth=5;for(let i=0;i<7;i++){const a=i*.9+s,r=14+70*q;x.beginPath();x.moveTo(X+Math.cos(a)*r,Y+Math.sin(a)*r);x.lineTo(X+Math.cos(a)*(r+22),Y+Math.sin(a)*(r+22));x.stroke();}x.restore();}
function scene(t){A.reset();[A.plane,theo,juice,cage,stool,coil,lever,skin,row,table,sunB,fuel,...AR,dots,clouds,field].forEach(o=>o.visible=false);theo.position.set(0,0,0);theo.rotation.set(0,0,0);theo.scale.setScalar(1);C.skin.color.set(0xf2b98d);C.shirt.color.set(0xf5b429);
 S.background=HALLBG;S.environment=ENVH;S.environmentIntensity=.95;S.fog=fog;hall.visible=floor.visible=true;sun.color.set(0xfff4e2);sun.intensity=1.75;sun.castShadow=true;hemi.intensity=.55;hemi.groundColor.set(0x1a2230);lampI.intensity=0;shadowBox(4);dy=60;zo=1;fx=[];
 let i=0;while(i<SC.length-1&&t>=SC[i+1][0])i++;SC[i][1](t,t-SC[i][0]);hall.children.forEach(c=>{c.visible=c.position.distanceTo(cam.position)>9;});}
const bl=document.createElement('canvas');bl.width=135;bl.height=240;const bx=bl.getContext('2d');
window.render=t=>{scene(t);S.updateMatrixWorld(true);R.render(S,cam);x.globalAlpha=1;x.drawImage(gl,0,0);
 bx.filter='brightness(.62) contrast(3.2)';bx.drawImage(gl,0,0,135,240);x.save();x.globalCompositeOperation='lighter';x.globalAlpha=.12;x.filter='blur(16px)';x.drawImage(bl,0,0,W,H);x.restore();
 const v=x.createRadialGradient(W/2,H*.45,500,W/2,H*.45,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(2,6,16,.62)');x.fillStyle=v;x.fillRect(0,0,W,H);
 header(t);x.save();fx.forEach(f=>{x.save();f();x.restore();});x.restore();x.globalAlpha=1;caption(t);
 for(const [c] of SC){if(!c)continue;const a=Math.abs(t-c);if(a<.10){x.fillStyle=`rgba(255,240,214,${.5*(1-a/.10)})`;x.fillRect(0,0,W,H);}}};
window.ready=Promise.all([document.fonts.load('400 80px Anton'),document.fonts.load('900 80px Inter')]).then(()=>{return true;});window.ok=1;
