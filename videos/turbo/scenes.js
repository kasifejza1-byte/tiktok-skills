// „Wie funktioniert der Turbo?“ – alle Szenen als reine Funktion der Zeit, Startzeiten hängen an den gesprochenen Wörtern
import {THREE,makeCar,M,box,cyl,std} from "./car.js";
import {makeArrow,sh} from "./cabin.js";
import {lerp,cl} from "./plane.js";
import {makeTurbo,makeCylinder,makeCooler,makeRoad,volute,XC,XT,TAU} from "./turbo.js";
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
const rwT=(()=>{const c=document.createElement('canvas');c.width=512;c.height=512;const g=c.getContext('2d');g.fillStyle='#4a5260';g.fillRect(0,0,512,512);for(let i=0;i<900;i++){g.fillStyle=`rgba(${rnd(i)>.5?'255,255,255':'0,0,0'},.04)`;g.fillRect(rnd(i+.2)*512,rnd(i+.7)*512,50*rnd(i),3);}g.fillStyle='#eef1f5';g.fillRect(90,248,250,16);g.fillRect(0,30,512,8);g.fillRect(0,474,512,8);const t=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;t.repeat.set(26,1);t.anisotropy=8;t.colorSpace=THREE.SRGBColorSpace;return t;})();
const field=G();{const gr=new THREE.Mesh(new THREE.PlaneGeometry(300,300),std(0x5d7a45,{roughness:.95}));gr.rotation.x=-Math.PI/2;gr.position.y=-.01;gr.receiveShadow=true;const rw=new THREE.Mesh(new THREE.PlaneGeometry(200,9),new THREE.MeshStandardMaterial({map:rwT,roughness:.8}));rw.rotation.x=-Math.PI/2;rw.receiveShadow=true;field.add(gr,rw);for(let i=-20;i<=20;i++)for(const z of[-4.8,4.8]){const l=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),new THREE.MeshBasicMaterial({color:0xffe9b0}));l.position.set(i*3,.07,z);field.add(l);}
 for(let i=0;i<36;i++){const q=sh2(new THREE.Mesh(new THREE.ConeGeometry(.7+rnd(i),2.2+1.6*rnd(i*3),9),std(0x2f5233,{roughness:.95})));q.position.set(-70+i*4+rnd(i*2)*3,1.2,-24-8*rnd(i*4));field.add(q);}}
function sh2(m){m.castShadow=true;return m;}
/* ---------- Objekte ---------- */
const AD=o=>(S.add(o),o);const C1=makeCar(0xc90f0a),C2=makeCar(0x0f5fe0);AD(C1.car);AD(C2.car);for(const c of[C1,C2])c.uni.uP1.value=c.uni.uP2.value=-9;
const turbo=AD(makeTurbo()),TU=turbo.userData,mini=makeTurbo(),cyA=AD(makeCylinder()),cyB=AD(makeCylinder()),cool=AD(makeCooler()),road=AD(makeRoad());AD(mini);
const NP=520,pts=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshBasicMaterial({color:0xffffff}),NP);pts.frustumCulled=false;S.add(pts);const mp=new THREE.Matrix4(),COL=new THREE.Color();pts.setColorAt(0,COL);
const P=(f,n=NP)=>{pts.visible=true;for(let i=0;i<NP;i++){const q=i<n?f(i):null;if(!q){mp.makeScale(0,0,0);}else{mp.makeScale(q[3],q[3],q[3]);mp.setPosition(q[0],q[1],q[2]);pts.setColorAt(i,COL.set(q[4]));}pts.setMatrixAt(i,mp);}pts.instanceMatrix.needsUpdate=true;pts.instanceColor.needsUpdate=true;};
const mix=(a,b,t)=>new THREE.Color(a).lerp(new THREE.Color(b),cl(t));
const BLUE=0x58c4ff,HOT=0xff6a1f,RED=0xff3a1a,FUEL=0xffcf3a;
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
function header(t){const g=x.createLinearGradient(0,0,0,430);g.addColorStop(0,'rgba(6,13,30,.88)');g.addColorStop(.6,'rgba(6,13,30,.55)');g.addColorStop(1,'rgba(6,13,30,0)');x.fillStyle=g;x.fillRect(0,0,W,430);txt('WIE FUNKTIONIERT DER TURBO?',W/2,168,40,'#e4ecf8',800);txt('Zahlen gerundet · vereinfacht dargestellt',W/2,212,24,'#c3d0e6',600);}
const emo=(s,X,Y,size,p,rot=0)=>{if(p<=0)return;const q=bo(cl(p));x.save();x.translate(X,Y);x.rotate(rot);x.scale(q,q);x.font=`${size}px Inter`;x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.fillText(s,0,0);x.restore();};
function outside(){S.background=skyT;S.environment=ENVS;S.environmentIntensity=.8;hall.visible=floor.visible=false;S.fog=null;sun.color.set(0xffe2b8);sun.intensity=2.6;hemi.intensity=.7;hemi.groundColor.set(0x8a7a68);}
let SC=[];

/* ---------- Helfer ---------- */
const p2=v=>proj(v).slice(0,2),TP=(a,b,c)=>turbo.localToWorld(V(a,b,c));
const tuch=(t,w,f=3.2)=>{const a=t-w;return a>0?Math.exp(-a*f):0;};
function strasse(off,t){S.background=skyT;S.environment=ENVS;S.environmentIntensity=.6;hall.visible=floor.visible=false;S.fog=null;sun.color.set(0xffe2b8);sun.intensity=2.3;hemi.intensity=.55;hemi.groundColor.set(0x6a7a58);road.visible=true;road.userData.set(off);setClouds(t*1.5+off*.02,{y:26,spread:70,h:12,size:16});clouds.children.forEach(m=>{m.material.color.set(0xffffff);m.visible=m.position.z<-30;});shadowBox(6);sun.position.set(6,11,9);}
function auto(c,off,x=0,z=0,pitch=0){c.car.visible=true;c.car.position.set(x,0,z);c.car.rotation.z=pitch;for(const n of['radVR','radVL','radHR','radHL'])c.P[n].userData.spin.rotation.z=-off/.345;c.light(.8);}
function labor(){S.environmentIntensity=.95;sun.intensity=2.0;hemi.intensity=.75;shadowBox(4,0,1,0);sun.position.set(3.5,7,7);}
function streaks(t,a,n=34){if(a<=.02)return;x.save();x.strokeStyle=`rgba(255,255,255,${.5*a})`;x.lineCap='round';for(let i=0;i<n;i++){const an=rnd(i)*6.283,s=(t*2.2+rnd(i*3))%1,r=430+900*s;x.lineWidth=3+6*rnd(i*7);x.beginPath();x.moveTo(W/2+Math.cos(an)*r,950+Math.sin(an)*r);x.lineTo(W/2+Math.cos(an)*(r+150*a),950+Math.sin(an)*(r+150*a));x.stroke();}x.restore();}
// Turbo in der Halle: cut 0 = ganz, 1 = aufgeschnitten
function halle(t,{cut=0,spin=0,ry=0,y=1.25,heat=0}={}){labor();turbo.visible=true;turbo.position.set(0,y,0);turbo.rotation.set(0,ry,0);TU.cut(lerp(1.3,.02,cut));TU.rot.rotation.x=spin;TU.heat(heat);}
// Teilchen: Abgas (i) durch die Turbine, Luft durch den Verdichter; h = Anteil 0..1 am Weg
const pr=(x,r,a)=>V(x,r*Math.cos(a),r*Math.sin(a));
function wegT(h,i){const ue=.06+.9*rnd(i*3.3),o=V(0,(rnd(i)-.5)*.16,0),dx=(rnd(i*7)-.5)*.16;if(h<.22){const p=volute(1,1+.95*(1-h/.22));return p.add(V(dx,0,(rnd(i)-.5)*.2));}if(h<.6){const p=volute(1,lerp(1,ue,(h-.22)/.38));p.x+=dx;return p;}
 const a0=-Math.PI/2+TAU*ue,q=(h-.6)/.4,a=a0-1.6*q;if(q<.35)return pr(XT+.02+dx*.3,lerp(.56,.38,q/.35),a);const w=(q-.35)/.65;return pr(XT+lerp(.02,1.5,w**1.3),lerp(.38,.10+.22*rnd(i*5),cl(w*2.2)),a);}
function wegV(h,i){const q=h/.34,us=.06+.9*rnd(i*3.3),a0=-Math.PI/2+TAU*us,dx=(rnd(i*7)-.5)*.16;if(h<.34){const w=1-q;const r=q<.7?.08+.24*rnd(i*5):lerp(.08+.24*rnd(i*5),.46,(q-.7)/.3);return pr(XC-lerp(.02,1.5,w),r,a0-.9*w);}if(h<.72){const p=volute(-1,lerp(us,1,(h-.34)/.38));p.x+=dx;return p;}const p=volute(-1,1+.95*(h-.72)/.28);return p.add(V(dx,0,(rnd(i)-.5)*.2));}
function strom(t,{ex=0,air=0,v=.5,n=230,hotAir=.7,sz=.030}={}){P(i=>{const T=i%2===0;if(rnd(i*11)>(T?ex:air))return null;const h=(t*v+rnd(i*1.7))%1,p=T?wegT(h,i):wegV(h,i),w=turbo.localToWorld(p);return [w.x,w.y,w.z,sz*(.8+.5*rnd(i*9)),T?mix(0xffb03a,RED,rnd(i)):mix(BLUE,HOT,hotAir*cl((h-.3)/.35))];},n*2);}
// Zylinder: Gemisch mit na Luft- und nf Benzin-Punkten
function gemisch(list){P(i=>{let o=i;for(const g of list){const n=g.na+g.nf;if(o<n){const d=g.c.userData,top=1.02,lo=d.top,fuel=o>=g.na,px=(rnd(o*3.1+g.s)-.5)*.86+.03*Math.sin(g.t*7+o),py=lerp(lo+.05,top-.04,rnd(o*5.3+g.s)),pz=-.28+.62*rnd(o*7.7+g.s);return [g.c.position.x+px*g.c.scale.x,g.c.position.y+py*g.c.scale.x,g.c.position.z+pz*g.c.scale.x,(fuel?.036:.030)*g.c.scale.x,mix(fuel?FUEL:BLUE,0xfff0a0,g.f||0)];}o-=n;}return null;});}
const knall=(c,a,s=1)=>{if(a<=.02)return;const [X,Y]=p2(c.localToWorld(V(0,lerp(c.userData.top,1.02,.5),.2)));glow(X,Y,520*s,'rgba(255,150,30,.95)',a);glow(X,Y,240*s,'rgba(255,245,200,1)',a);};
const pfeil=(a,b,p,col=YEL)=>{if(p<=0)return;const q=eo(cl(p)),c=[lerp(a[0],b[0],q),lerp(a[1],b[1],q)],an=Math.atan2(b[1]-a[1],b[0]-a[0]);x.save();x.lineCap='round';for(const [w,s] of[[30,'rgba(5,12,28,.85)'],[16,col]]){x.strokeStyle=s;x.lineWidth=w;x.beginPath();x.moveTo(...a);x.lineTo(...c);x.moveTo(c[0]-46*Math.cos(an-.6),c[1]-46*Math.sin(an-.6));x.lineTo(...c);x.lineTo(c[0]-46*Math.cos(an+.6),c[1]-46*Math.sin(an+.6));x.stroke();}x.restore();};
function wirbel(t,X,Y,R0,a,ry=1){x.save();x.translate(X,Y);x.scale(ry,1);x.lineCap='round';for(let i=0;i<16;i++){const r=R0*(.35+.75*rnd(i)),s=t*(16+9*rnd(i*3))+i;x.strokeStyle=`rgba(255,255,255,${a*(.15+.3*rnd(i*5))})`;x.lineWidth=4+6*rnd(i*2);x.beginPath();x.arc(0,0,r,s,s+.9+.8*rnd(i*4));x.stroke();}x.restore();}
function build(){const w=at,c={plo:w('plötzlich'),dru:w('drückt'),das:w('Das'),woher:w('Aber'),aus:w('Aus'),abg:w('Abgas!'),hin:w('hinten'),ein:w('Ein'),ben:w('Benzin'),mehr:w('Mehr'),kr:w('mehr'),und:w('Und'),holt:w('holt'),darin:w('Darin'),zwei:w('zwei'),welle:w('Welle.'),heiss:w('heiße'),das2:w('Das',1),erste:w('erste'),dreht:w('Es'),und2:w('Und',1),zweite:w('zweite'),saugt:w('Es',1),presst:w('presst'),wie:w('Wie'),bis:w('Bis'),t150:w('150.000'),umd:w('Umdrehungen'),dein:w('Dein'),n6:w('6.000.'),prob:w('Aber',1),gep:w('Gepresste'),wh:w('heiß'),platz:w('braucht'),des:w('Deshalb'),kuehl:w('Kühler.'),dan:w('Danach'),ml:w('Mehr',1),mb:w('Benzin,'),wum:w('Wumms!'),warum:w('Und',2),sp:w('spät?'),weil:w('Weil'),schw:w('Schwung'),loch:w('Das',2),tl:w('Turboloch.'),so:w('So'),stark:w('richtig'),mit:w('Mit'),oder:w('oder'),was:w('Was'),sch:w('Schreib')};window.TT=c;
const fahrt=t=>11*t+ (t>c.plo?15*(t-c.plo)**1.6:0);
SC=[
// 1 Gas
[0,(t,u)=>{const off=fahrt(t),b=eio(k(t,c.plo,.9));strasse(off,t);auto(C1,off,lerp(0,.9,b),0,.035*b*(1-.5*k(t,c.dru,1)));const q=.02*b*Math.sin(t*50);dy=90;zo=1.55;look([lerp(6.4,7.6,b),lerp(1.5,1.1,b)+q,lerp(5.6,3.6,b)],[lerp(0,.6,b),.75,0],32);
 F(()=>{streaks(t,b);T(t,-1,c.plo-.05,'DU GIBST GAS …',430,190);T(t,c.plo-.05,c.dru-.05,'UND PLÖTZLICH …',430,190);T(t,c.dru-.05,99,'AB IN DEN SITZ! 💨',430,200,YEL);});}],
// 2 Das ist der Turbo (Motorraum)
[c.das-.05,(t,u)=>{labor();C1.car.visible=true;const h=eo(k(t,c.das,.45));C1.hide(['front','spiegel']);C1.P.haube.position.y+=1.7*h;C1.P.haube.rotation.z=.5*h;C1.P.haube.visible=h<.98;mini.visible=true;mini.scale.setScalar(.20);mini.position.set(1.42,.80,.50);mini.rotation.set(0,0,0);mini.userData.cut(9);mini.userData.rot.rotation.x=t*9;const z=eio(k(t,c.das,1.2));dy=70;zo=1.1;look([lerp(5.0,3.1,z),lerp(3.0,2.35,z),lerp(5.0,3.0,z)],[1.35,.78,lerp(0,.25,z)],32);
 F(()=>{T(t,c.das,99,'DAS IST DER TURBO',430,200,YEL);const a=p2(V(1.42,.85,.55));x.strokeStyle=YEL;x.lineWidth=9;x.beginPath();x.arc(a[0],a[1],(150+10*Math.sin(t*8))*eo(k(t,c.das+.5,.25)),0,7);x.stroke();});}],
// 3 Woher die Kraft?
[c.woher-.05,(t,u)=>{halle(t,{ry:-.75+.35*u,spin:t*5});const z=eio(k(t,c.woher,1.6));dy=80;zo=1.4;look([0,1.9,lerp(7.4,6.3,z)],[0,1.28,0],32);F(()=>{T(t,c.woher,99,'WOHER DIE KRAFT?',430,200);emo('❓',860,1230,190,k(t,c.woher+.5,.3),.12*Math.sin(t*4));});}],
// 4 Aus Abgas
[c.aus-.05,(t,u)=>{const off=12*t;strasse(off,t);auto(C1,off);dy=90;zo=1.35;look([-6.2,1.25,3.4],[-1.5,.62,.15],32);P(i=>{const h=(t*.55+i/90)%1,a=rnd(i*3);return [-2.2-2.6*h,.30+.55*h*(a-.15)+.05,.46+(rnd(i*5)-.5)*1.1*h,.035+.11*h,mix(0xff9a4a,0xb9c0ca,h*1.5)];},90);
 F(()=>{T(t,c.aus,c.abg+.55,'AUS ABGAS!',430,240,YEL);T(t,c.abg+.55,99,'FLIEGT SONST HINTEN RAUS',430,180);const a=p2(V(-2.25,.30,.46));pfeil([a[0]+10,a[1]+240],[a[0]+2,a[1]+60],k(t,c.hin-.1,.3));pill('Abgas',a[0]+10,a[1]+470,k(t,c.hin-.1,.25),{size:50});});}],
// 5 Motor verbrennt
[c.ein-.05,(t,u)=>{labor();cyA.visible=true;cyA.position.set(0,1.25,0);cyA.scale.setScalar(.92);const a=u*5.2+2.4;cyA.userData.set(a);const cyc=(a/TAU)%1;const f=Math.max(0,1-cyc*5);gemisch([{c:cyA,na:34,nf:k(t,c.ben-.1,.2)>.5?14:0,s:3,t,f}]);dy=150;zo=1.18;look([1.1,1.9,5.9],[0,1.18,0],32);
 F(()=>{knall(cyA,f*.8);T(t,c.ein,c.ben-.05,'EIN MOTOR VERBRENNT …',430,180);T(t,c.ben-.05,99,'BENZIN + LUFT',430,220,YEL);pill('Luft',230,900,k(t,c.ben+.5,.2),{size:50,col:'#58c4ff'});pill('Benzin',860,900,k(t,c.ben,.2),{size:50});});}],
// 6 Mehr Luft = mehr Kraft
[c.mehr-.05,(t,u)=>{labor();cyA.visible=cyB.visible=true;for(const [q,X] of[[cyA,-.62],[cyB,.62]]){q.position.set(X,1.25,0);q.scale.setScalar(.54);}const b=t>c.kr-.08?k(t,c.kr-.08,.42):0,a=b>0?lerp(0,2.5,eo(b)):-.0;cyA.userData.set(b>0?lerp(0,1.25,eo(b)):0);cyB.userData.set(a);const n=eo(k(t,c.mehr,.7)),f=tuch(t,c.kr-.08,4);for(const q of[cyA,cyB])q.userData.top-=0;gemisch([{c:cyA,na:12,nf:4,s:3,t,f},{c:cyB,na:Math.round(lerp(12,60,n)),nf:Math.round(lerp(4,18,n)),s:9,t,f}]);dy=60;zo=1.12;look([0,1.75,6.3],[0,1.12,0],32);
 F(()=>{knall(cyA,f*.45,.45);knall(cyB,f,1.05);T(t,c.mehr,c.kr-.08,'MEHR LUFT …',430,220,'#58c4ff');T(t,c.kr-.08,99,'= MEHR KRAFT!',430,230,YEL);pill('wenig Luft',290,1400,k(t,c.mehr+.1,.2),{size:44,col:WHITE});pill('viel Luft',790,1400,k(t,c.mehr+.3,.2),{size:44,col:'#58c4ff'});});}],
// 7 Diese Luft holt der Turbo
[c.und-.05,(t,u)=>{halle(t,{ry:.62-.1*u,spin:t*12});strom(t,{air:1,v:.55,n:210,hotAir:.3,sz:.034});dy=80;zo=1.42;look([-1.0,1.8,6.4],[-.25,1.35,0],32);F(()=>{T(t,c.und,c.holt-.1,'GENAU DIESE LUFT …',430,190,'#58c4ff');T(t,c.holt-.1,99,'HOLT DER TURBO',430,210,YEL);});}],
// 8 Zwei Räder, eine Welle
[c.darin-.05,(t,u)=>{const q=eio(k(t,c.darin+.05,.8));halle(t,{cut:q,ry:lerp(.62,0,q),spin:t*1.3});const z=eio(k(t,c.darin,2.4));dy=80;zo=1.52;look([.3*(1-z),lerp(1.9,1.6,z),lerp(6.9,6.1,z)],[0,1.27,0],32);
 F(()=>{T(t,c.darin,c.zwei-.05,'DRINNEN …',430,220);T(t,c.zwei-.05,c.welle-.35,'ZWEI KLEINE RÄDER',430,200);T(t,c.welle-.35,99,'AUF EINER WELLE',430,210,YEL);const a=p2(TP(XC,0,.4)),b=p2(TP(XT,0,.4)),m=p2(TP(0,0,.05));pill('Rad 1',b[0],1330,k(t,c.zwei+.15,.2),{size:50,col:'#ff7a4a',fg:'#fff'});pill('Rad 2',a[0],1330,k(t,c.zwei+.35,.2),{size:50,col:'#58c4ff'});pfeil([b[0],1270],[b[0],b[1]+125],k(t,c.zwei+.15,.25),'#ff7a4a');pfeil([a[0],1270],[a[0],a[1]+125],k(t,c.zwei+.35,.25),'#58c4ff');pfeil([m[0],m[1]+330],[m[0],m[1]+30],k(t,c.welle-.3,.25));});}],
// 9 Abgas trifft Rad 1
[c.das2-.05,(t,u)=>{const a=Math.max(0,t-c.erste);halle(t,{cut:1,spin:a<2?3.2*a*a:12.8+12.8*(a-2),heat:.15*k(t,c.heiss,1)});strom(t,{ex:k(t,c.das2-.2,.5),v:.55,n:230,sz:.032});const z=eio(k(t,c.das2,1.2));dy=80;zo=1.15;look([lerp(.9,1.3,z),1.75,lerp(5.6,4.6,z)],[lerp(.3,.72,z),1.35,0],32);
 F(()=>{T(t,c.das2,c.erste-.1,'HEISSES ABGAS …',430,200,'#ff7a4a');T(t,c.erste-.1,c.dreht-.05,'TRIFFT RAD 1',430,220);T(t,c.dreht-.05,99,'ES DREHT SICH!',430,210,YEL);});}],
// 10 Rad 2 dreht mit
[c.und2-.05,(t,u)=>{halle(t,{cut:1,spin:t*12.4,heat:.15});strom(t,{ex:1,v:.6,n:230,sz:.030});const z=eio(k(t,c.und2,1));dy=80;zo=1.52;look([lerp(1.0,0,z),1.7,lerp(4.9,6.1,z)],[lerp(.6,0,z),1.27,0],32);F(()=>{T(t,c.und2,99,'RAD 2 DREHT MIT!',430,210,'#58c4ff');const m=p2(TP(0,0,.05));pfeil([m[0]+150,m[1]+210],[m[0]-170,m[1]+210],k(t,c.zweite,.3));pill('Welle',m[0],m[1]+310,k(t,c.zweite,.2),{size:46});});}],
// 11 saugt an und presst
[c.saugt-.05,(t,u)=>{halle(t,{cut:1,spin:t*12.4,heat:.15});strom(t,{air:1,ex:.5,v:.6,n:250,hotAir:.75,sz:.031});const z=eio(k(t,c.presst-.2,.7));dy=80;zo=1.15;look([lerp(-1.4,-.9,z),lerp(1.6,1.9,z),4.8],[lerp(-1.15,-.72,z),lerp(1.28,1.5,z),0],32);F(()=>{T(t,c.saugt,c.presst-.1,'SAUGT LUFT AN',430,220,'#58c4ff');T(t,c.presst-.1,99,'PRESST SIE ZUSAMMEN',430,190,YEL);});}],
// 12 Wie schnell
[c.wie-.05,(t,u)=>{halle(t,{ry:Math.PI/2-.0,spin:t*12.4,y:1.25});turbo.rotation.y=Math.PI/2+.12*Math.sin(t*.8);const z=eio(k(t,c.wie,2.5));dy=130;zo=1.12;look([0,1.3,lerp(5.6,4.7,z)],[0,1.28,0],32);
 F(()=>{const [X,Y]=p2(TP(XC-.3,0,0)),q=k(t,c.bis-.1,.8);wirbel(t,X,Y,lerp(150,175,q),.5+.5*q);T(t,c.wie,c.bis-.1,'WIE SCHNELL?',430,230);if(t>=c.bis-.1){big(num(1000*Math.round(150*eo(k(t,c.bis-.1,1.3)))),W/2,430,270,k(t,c.bis-.1,.2),YEL);}pill('Umdrehungen pro Minute',W/2,1400,k(t,c.umd-.05,.25),{size:50,col:WHITE});pill('bis zu',W/2,1300,k(t,c.bis-.05,.25),{size:42});});}],
// 13 Vergleich Motor
[c.dein-.05,(t,u)=>{labor();cyA.visible=true;cyA.position.set(0,1.05,-.4);cyA.scale.setScalar(.66);cyA.userData.set(t*11);dy=-95;zo=1.35;look([1.0,1.7,6.2],[0,1.0,0],32);
 F(()=>{T(t,c.dein,c.n6-.05,'DEIN MOTOR SCHAFFT …',430,190);T(t,c.n6-.05,99,'OFT NUR 6.000',430,220,'#ff7a5c');const B=(Y,l,v,p,col,s)=>{x.fillStyle='rgba(8,18,40,.8)';rr(90,Y-38,900,76,38);x.fill();x.fillStyle=col;rr(90,Y-38,Math.max(76,900*v*eo(cl(p))),76,38);x.fill();txt(l,110,Y-68,40,WHITE,900,'left');txt(s,970,Y-68,40,col,900,'right');};B(1230,'Turbo',1,k(t,c.dein+.1,.7),YEL,'bis 150.000');B(1400,'Motor',.04,k(t,c.n6-.1,.3),'#ff7a5c','ca. 6.000');});}],
// 14 Problem: heiß
[c.prob-.05,(t,u)=>{labor();hall.visible=floor.visible=false;S.background=HALLBG;const q=eio(k(t,c.gep-.05,.7)),z=eio(k(t,c.platz,.7)),h=k(t,c.gep+.1,.9),s=lerp(lerp(.66,.40,q),.66,z);P(i=>{const v=.5+1.6*h,a=j=>{const w=(rnd(i*3.1+j*17)+t*v*.35*(rnd(i*5+j)-.5)*2)%2,y=(w+2)%2;return (y>1?2-y:y)*2-1;};return [a(1)*.95*s,a(2)*.95*s+.05,a(3)*.8*s,.045,mix(BLUE,HOT,h)];},190);dy=70;zo=1.05;look([1.2,1.0,5.6],[0,.05,0],32);
 F(()=>{const K=[-1,1].flatMap(a=>[-1,1].flatMap(b=>[-1,1].map(d=>p2(V(a*s*1.03,b*s*1.03+.05,d*s*.9)))));x.strokeStyle=h>.5?'#ff9a5a':'#9fdcff';x.lineWidth=7;x.lineJoin='round';for(let i=0;i<8;i++)for(const j of[1,2,4])if(!(i&j)){x.beginPath();x.moveTo(...K[i]);x.lineTo(...K[i|j]);x.stroke();}
  if(t<c.platz){const r=lerp(430,lerp(330,250,q),k(t,c.gep-.1,.3));for(const d of[-1,1])pfeil([W/2+d*(r+180),1010],[W/2+d*(r+40),1010],k(t,c.gep-.1,.25),WHITE);}else for(const d of[-1,1])pfeil([W/2+d*330,1010],[W/2+d*480,1010],k(t,c.platz+.1,.3),'#ff9a5a');
  T(t,c.prob,c.gep-.05,'ABER: EIN PROBLEM!',430,200,'#ff7a5c');T(t,c.gep-.05,c.wh-.05,'GEPRESSTE LUFT …',430,200);T(t,c.wh-.05,c.platz-.05,'WIRD HEISS! 🔥',430,210,'#ff7a5c');T(t,c.platz-.05,99,'BRAUCHT MEHR PLATZ',430,190);});}],
// 15 Kühler
[c.des-.05,(t,u)=>{labor();cool.visible=true;cool.position.set(0,1.3,0);P(i=>{const h=(t*.42+rnd(i*1.7))%1,X=lerp(-2.5,2.5,h),ci=X<-1.15,co=X>1.15,y0=(rnd(i*3)-.5),y=ci?lerp(-.3+y0*.2,y0*.95,cl((X+1.5)/.35)):co?lerp(y0*.95,.3+y0*.2,cl((X-1.15)/.35)):y0*.95;return [X,1.3+y,ci||co?(rnd(i*5)-.5)*.2+(Math.abs(X)<1.7?.24:0):.22,.036,mix(HOT,BLUE,(X+.9)/1.6)];},230);dy=80;zo=1.35;look([.6,1.75,6.4],[0,1.28,0],32);
 F(()=>{T(t,c.des,c.kuehl-.3,'DESHALB …',430,230);T(t,c.kuehl-.3,99,'DURCH DEN KÜHLER ❄️',430,190,'#58c4ff');pill('heiß',210,1270,k(t,c.des+.2,.2),{size:52,col:'#ff7a4a',fg:'#fff'});pill('kühl',870,1270,k(t,c.des+.7,.2),{size:52,col:'#58c4ff'});pill('Ladeluftkühler',W/2,1400,k(t,c.kuehl,.25),{size:46,col:WHITE});});}],
// 16 In den Motor, Wumms
[c.dan-.05,(t,u)=>{labor();cyA.visible=true;cyA.position.set(0,1.25,0);cyA.scale.setScalar(.92);const b=k(t,c.wum-.03,.6),f=tuch(t,c.wum-.03,2.6);const a=t<c.ml?lerp(0,2.6,eio(k(t,c.dan,1.5))):t<c.wum-.03?lerp(2.6,TAU-.05,eio(k(t,c.mb+.1,c.wum-c.mb-.15))):TAU-.05+eo(b)*2.6+Math.max(0,t-c.wum-.3)*6;cyA.userData.set(a);const na=Math.round(70*k(t,c.dan,1.2)),nf=Math.round(26*k(t,c.ml+.4,.6));gemisch([{c:cyA,na,nf,s:3,t,f}]);const q=.05*f*Math.sin(t*80);dy=150;zo=1.18;look([1.1+q,1.9+q,5.9],[0,1.18,0],32);
 F(()=>{knall(cyA,f*1.1,1.5);if(f>.75){x.fillStyle=`rgba(255,240,210,${(f-.75)*2})`;x.fillRect(0,0,W,H);}T(t,c.dan,c.ml-.05,'AB IN DEN MOTOR',430,210);T(t,c.ml-.05,c.ml+.65,'MEHR LUFT',430,230,'#58c4ff');T(t,c.ml+.65,c.wum-.03,'MEHR BENZIN',430,220,YEL);if(t>=c.wum-.03)big('WUMMS! 💥',W/2,440,290,k(t,c.wum-.03,.18),'#ff7a3c');});}],
// 17 Warum zu spät
[c.warum-.05,(t,u)=>{const off=9*t;strasse(off,t);auto(C1,off);dy=90;zo=1.5;look([5.2,1.3,6.2],[.1,.75,0],32);F(()=>{T(t,c.warum,c.sp-.6,'WARUM KOMMT DER SCHUB …',430,180);T(t,c.sp-.6,99,'MANCHMAL ZU SPÄT?',430,200,'#ff7a5c');emo('⏱️',W/2,1290,210,k(t,c.warum+.6,.3),.1*Math.sin(t*6));});}],
// 18 Schwung / Turboloch
[c.weil-.05,(t,u)=>{const a=t-c.weil,sw=ei(k(t,c.weil+.2,c.tl-c.weil));halle(t,{cut:1,spin:.5*a+.55*a**3*.55,heat:.13});strom(t*(1),{ex:.35+.65*sw,v:.28,n:230,sz:.031});const z=eio(k(t,c.weil,3));dy=80;zo=1.15;look([1.3,1.75,lerp(5.0,4.6,z)],[.66,1.33,0],32);
 F(()=>{T(t,c.weil,c.schw-.1,'ABGAS MUSS DIE RÄDER …',430,180);T(t,c.schw-.1,c.loch-.05,'ERST IN SCHWUNG BRINGEN',430,180);T(t,c.loch-.05,99,'= DAS TURBOLOCH',430,210,YEL);x.fillStyle='rgba(8,18,40,.85)';rr(140,1362,800,72,36);x.fill();x.fillStyle=sw>.95?'#38d98a':YEL;rr(140,1362,Math.max(72,800*sw),72,36);x.fill();txt(sw>.95?'VOLLER SCHUB!':'Schwung …',W/2,1400,42,sw>.3?NAVY:WHITE,900);});}],
// 19 Kleiner Motor stark
[c.so-.05,(t,u)=>{labor();C1.car.visible=true;C1.only(['motor']);C1.car.scale.setScalar(2.1);C1.car.position.set(-1.42*2.1,.25,-.15);mini.visible=true;const q=bo(k(t,c.stark-.5,.35));mini.scale.setScalar(.46*q+.001);mini.position.set(-.05,1.26,1.06);mini.rotation.set(0,0,0);mini.userData.cut(9);mini.userData.rot.rotation.x=t*10;const a=.5-.35*k(t,c.so,2.6);dy=80;zo=1.15;look([6*Math.sin(a),2.3,6*Math.cos(a)],[0,1.28,.2],32);
 F(()=>{T(t,c.so,c.stark-.05,'KLEINER MOTOR …',430,210);T(t,c.stark-.05,99,'RICHTIG STARK! 💪',430,210,'#38d98a');pill('+ Turbo',W/2,1400,k(t,c.stark-.4,.25),{size:54});});}],
// 20 Mit oder ohne
[c.mit-.05,(t,u)=>{const off=16*t;strasse(off,t);auto(C1,off,.15+.25*Math.sin(t*1.3),1.35);auto(C2,off,.05-.25*Math.sin(t*1.3),-1.35);C2.car.visible=true;dy=170;zo=1.8;look([7.0,2.5,3.4],[.1,.55,0],32);
 F(()=>{if(t<c.was-.05){T(t,c.mit,c.oder-.05,'MIT TURBO …',430,230,'#ff7a5c');T(t,c.oder-.05,99,'… ODER OHNE?',430,230,'#7ab4ff');}else{big('WAS FÄHRST DU',W/2,385,160,k(t,c.was-.05,.2));big('LIEBER?',W/2,565,210,k(t,c.was+.35,.24),YEL);}const a=p2(C1.car.localToWorld(V(0,1.55,0))),b=p2(C2.car.localToWorld(V(0,1.55,0)));pill('A: mit Turbo',cl(a[0],230,850),1330,k(t,c.mit+.1,.25),{size:46,col:WHITE,fg:'#c90f0a'});pill('B: ohne',cl(b[0],190,890),b[1]-60,k(t,c.oder+.1,.25),{size:46,col:'#1f7bff',fg:'#fff'});pill('💬 Schreib’s in die Kommentare',W/2,1660,k(t,c.sch+.1,.3),{size:46});pill('+ Folgen',W/2,1765,k(t,c.sch+.9,.3),{size:42,col:WHITE});});}],
];}
function scene(t){C1.reset();C2.reset();for(const c of[C1,C2])c.uni.uP1.value=c.uni.uP2.value=-9;[C1.car,C2.car,turbo,mini,cyA,cyB,cool,road,pts,...AR,dots,clouds,field].forEach(o=>o.visible=false);
 S.background=HALLBG;S.environment=ENVH;S.environmentIntensity=.95;S.fog=fog;hall.visible=floor.visible=true;sun.color.set(0xfff4e2);sun.intensity=1.75;sun.castShadow=true;hemi.intensity=.55;hemi.groundColor.set(0x1a2230);lampI.intensity=0;shadowBox(4);dy=60;zo=1;fx=[];
 let i=0;while(i<SC.length-1&&t>=SC[i+1][0])i++;SC[i][1](t,t-SC[i][0]);hall.children.forEach(c=>{c.visible=c.position.distanceTo(cam.position)>9;});}
const bl=document.createElement('canvas');bl.width=135;bl.height=240;const bx=bl.getContext('2d');
window.render=t=>{scene(t);S.updateMatrixWorld(true);R.render(S,cam);x.globalAlpha=1;x.drawImage(gl,0,0);
 bx.filter='brightness(.62) contrast(3.2)';bx.drawImage(gl,0,0,135,240);x.save();x.globalCompositeOperation='lighter';x.globalAlpha=.12;x.filter='blur(16px)';x.drawImage(bl,0,0,W,H);x.restore();
 const v=x.createRadialGradient(W/2,H*.45,500,W/2,H*.45,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(2,6,16,.62)');x.fillStyle=v;x.fillRect(0,0,W,H);
 header(t);x.save();fx.forEach(f=>{x.save();f();x.restore();});x.restore();x.globalAlpha=1;caption(t);
 for(const [c] of SC){if(!c)continue;const a=Math.abs(t-c);if(a<.10){x.fillStyle=`rgba(255,240,214,${.5*(1-a/.10)})`;x.fillRect(0,0,W,H);}}};
window.ready=Promise.all([document.fonts.load('400 80px Anton'),document.fonts.load('900 80px Inter')]).then(()=>{return true;});window.ok=1;
