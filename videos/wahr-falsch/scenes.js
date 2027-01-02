// „Wahr oder falsch?“ – Quiz mit 5 Fragen, alle Szenen als reine Funktion der Zeit, Startzeiten hängen an den gesprochenen Wörtern
import {makePlane} from "./plane.js";
import {THREE,M,makeCabin,makeDoor,makeMan,makeArrow,paintSign} from "./cabin.js";
import {box,cyl,std,lerp,cl} from "./plane.js";
import {TAU,makeTurm,makeStein,makeStadt} from "./turm.js";
import {GX,KH,SY,makeSchacht,makeKabine,makeSeile,makeMaschine,makeGewicht} from "./lift.js";
import {makeBag,makeSteer} from "./crash.js";
import {makeBand,TOP} from "./band.js";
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
const AD=o=>(S.add(o),o);const fogN=new THREE.Fog(0x0e1c36,20,46);
const A=makePlane();S.add(A.plane);const cab=AD(makeCabin()),door=AD(makeDoor()),DU=door.userData,man=AD(makeMan()),turm=AD(makeTurm()),stein=AD(makeStein()),stadt=AD(makeStadt());
const scha=AD(makeSchacht()),kab=AD(makeKabine()),KU=kab.userData,seil=AD(makeSeile()),masch=AD(makeMaschine()),gew=AD(makeGewicht()),brs=AD(cyl(.014,1,std(0xf2b33d,{roughness:.5}),0,0,0,'y',.014,8));
const ST=AD(makeSteer()),BG2=AD(makeBag()),band=AD(makeBand());
const ARC=0x1687dd,AR=[...Array(14)].map(()=>{const a=makeArrow(ARC);S.add(a);return a;});
const ND=420,dots=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshBasicMaterial({color:0x6fd0ff,transparent:true,opacity:.85}),ND);dots.frustumCulled=false;S.add(dots);const m4=new THREE.Matrix4();
const setDots=f=>{dots.visible=true;for(let i=0;i<ND;i++){const q=f(i)||[0,0,0,0];m4.makeScale(q[3],q[3],q[3]);m4.setPosition(q[0],q[1],q[2]);dots.setMatrixAt(i,m4);}dots.instanceMatrix.needsUpdate=true;};
const OBJ=[cab,door,man,turm,stein,stadt,scha,kab,seil,masch,gew,brs,ST,BG2,band,field,dots,...AR];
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
const emo=(s,X,Y,size,p,rot=0)=>{if(p<=0)return;const q=bo(cl(p));x.save();x.translate(X,Y);x.rotate(rot);x.scale(q,q);x.font=`${size}px Inter`;x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.fillText(s,0,0);x.restore();};
function outside(){S.background=skyT;S.environment=ENVS;S.environmentIntensity=.8;hall.visible=floor.visible=false;S.fog=null;sun.color.set(0xffe2b8);sun.intensity=2.6;hemi.intensity=.7;hemi.groundColor.set(0x8a7a68);}
function inside(t,o={}){cab.visible=door.visible=true;S.background=skyT;S.fog=null;hall.visible=floor.visible=false;S.environmentIntensity=.40;sun.intensity=.55;sun.castShadow=false;hemi.intensity=.30;lampI.intensity=5;lampI.position.set(.6,2.4,2.0);setClouds(t*3,{y:-1,spread:40,h:5,size:6});clouds.children.forEach(c=>c.visible=c.position.z<-9);}
const pull=(t,s,o={})=>{ // Figur zerrt am Hebel
 const y=.5+.5*Math.sin(t*s),j=.02*Math.sin(t*47)*y;DU.lev.rotation.z=.10*y+j;door.updateMatrixWorld(true);const h=DU.hand();man.visible=true;man.userData.pose({hip:V(.20+j,.86-.05*y,.86+.07*y),lean:.28+.26*y,hL:h.clone().add(V(-.07,.0,.03)),hR:h.clone().add(V(.05,.02,.03)),fL:V(-.06,0,.62),fR:V(.42,0,.70),nod:-.25*y+.1*Math.sin(t*9)});};
const press=(n,t,{z0=.34,len=.5,col=ARC,amp=.05,p=1}={})=>{for(let i=0;i<9;i++){const a=AR[i],X=(i%3-1)*.36,Y=1.04+(Math.floor(i/3)-1)*.60,q=bo(cl(p*1.8-rnd(i)*.8));a.visible=q>.01;a.scale.setScalar(Math.max(.01,q));a.userData.len(len);a.position.set(X,Y,z0+.04+amp*Math.sin(t*7+i));a.quaternion.identity();}};
const cutArrows=(t,lin,lout)=>{for(let i=0;i<5;i++){const a=AR[i];a.visible=lin>.02;a.userData.len(Math.max(.1,lin));a.position.set((i-2)*.40,.30,.50+.05*Math.sin(t*6+i));a.quaternion.identity();const b=AR[5+i];b.visible=lout>.02;b.userData.len(Math.max(.1,lout));b.position.set((i-2)*.31,.30,-.36-.05*Math.sin(t*6+i));b.rotation.set(0,Math.PI,0);}};
const inAus=(a='INNEN',b='DRAUSSEN')=>{pill(b,W/2,590,1,{size:44,col:'#9fd8ff'});pill(a,W/2,1420,1,{size:44});};
const p2=v=>proj(v).slice(0,2),endOf=(w,n=0)=>WORDS.filter(o=>o.w===w)[n].e;
const nacht=(s=6,Y=3)=>{hall.visible=false;floor.visible=true;stadt.visible=true;S.fog=fogN;sun.intensity=2.1;hemi.intensity=.9;S.environmentIntensity=.9;shadowBox(s,0,Y,0);sun.position.set(6,Y+10,11);};
const labN=(s=5,Y=2)=>{hall.visible=floor.visible=true;S.fog=fog;sun.intensity=2.1;hemi.intensity=.7;shadowBox(s,0,Y,0);sun.position.set(5,Y+9,9);};
const tuch=(t,w,f=3.2)=>{const a=t-w;return a>0?Math.exp(-a*f):0;};
function labor(){S.environmentIntensity=.95;sun.intensity=2.0;hemi.intensity=.75;shadowBox(4,0,1,0);sun.position.set(3.5,7,7);}
function streaks(t,a,n=34){if(a<=.02)return;x.save();x.strokeStyle=`rgba(255,255,255,${.5*a})`;x.lineCap='round';for(let i=0;i<n;i++){const an=rnd(i)*6.283,s=(t*2.2+rnd(i*3))%1,r=430+900*s;x.lineWidth=3+6*rnd(i*7);x.beginPath();x.moveTo(W/2+Math.cos(an)*r,950+Math.sin(an)*r);x.lineTo(W/2+Math.cos(an)*(r+150*a),950+Math.sin(an)*(r+150*a));x.stroke();}x.restore();}
const pfeil=(a,b,p,col=YEL)=>{if(p<=0)return;const q=eo(cl(p)),c=[lerp(a[0],b[0],q),lerp(a[1],b[1],q)],an=Math.atan2(b[1]-a[1],b[0]-a[0]);x.save();x.lineCap='round';for(const [w,s] of[[30,'rgba(5,12,28,.85)'],[16,col]]){x.strokeStyle=s;x.lineWidth=w;x.beginPath();x.moveTo(...a);x.lineTo(...c);x.moveTo(c[0]-46*Math.cos(an-.6),c[1]-46*Math.sin(an-.6));x.lineTo(...c);x.lineTo(c[0]-46*Math.cos(an+.6),c[1]-46*Math.sin(an+.6));x.stroke();}x.restore();};
function streaksV(t,a,n=30){if(a<=.02)return;x.save();x.strokeStyle=`rgba(255,255,255,${.38*a})`;x.lineCap='round';for(let i=0;i<n;i++){const X=rnd(i*3)*W;if(X>230&&X<850)continue;const h=1-(t*2.6+rnd(i))%1;x.lineWidth=3+5*rnd(i*7);x.beginPath();x.moveTo(X,h*2100-90);x.lineTo(X,h*2100-90+190);x.stroke();}x.restore();}
const S0=()=>{labor();hall.visible=floor.visible=false;scha.visible=true;S.fog=fog;S.environmentIntensity=.75;sun.intensity=2.1;hemi.intensity=.6;};
function lift(yk,{riss=[],yg=5.2-yk,fang=0,glut=0,not=0,et=-1,t=0,bl=0,ba=null}={}){S0();kab.visible=seil.visible=masch.visible=gew.visible=brs.visible=true;kab.position.set(0,yk,0);KU.set({fang,glut,not,et});gew.position.set(GX,yg,-.05);seil.userData.set(yk+KH+.34,yg+1.0,riss,t);masch.userData.set(yk/(GX/2),ba??-yk/.34,bl);kab.updateMatrixWorld(true);const h=KU.hebel();brs.position.set(-1.32,(h.y+SY)/2,.20);brs.scale.y=SY-h.y;shadowBox(4,0,yk+1.2,0);sun.position.set(3.2,yk+6.5,8);lampI.intensity=5;lampI.position.set(0,yk+2.1,.9);}
const mannA=(t,y,a=0,hop=0,X=0)=>{const s=Math.sin(t*13)*a,q=eio(cl(a));man.visible=true;man.position.set(X,y+hop,.05);man.rotation.set(0,Math.PI,0);man.userData.pose({hip:V(.015*s,.92-.05*q-.10*(hop<0?1:0),0),lean:0,hL:V(lerp(-.30,-.20,q),lerp(.82,1.62,q),lerp(-.08,-.16,q)),hR:V(lerp(.30,.20,q),lerp(.82,1.62,q),lerp(-.08,-.16,q)),fL:V(-.13,0,0),fR:V(.13,0,0),nod:.05*Math.sin(t*3)+.05*s});};
function auge(X,Y,s,o){x.save();x.translate(X,Y);x.scale(s,s);x.lineJoin=x.lineCap='round';const h=70*o+4;const lid=()=>{x.beginPath();x.moveTo(-130,0);x.quadraticCurveTo(0,-h*2,130,0);x.quadraticCurveTo(0,h*1.7,-130,0);x.closePath();};x.fillStyle='rgba(8,18,40,.6)';x.beginPath();x.ellipse(0,0,185,140,0,0,Math.PI*2);x.fill();lid();x.fillStyle='#fff';x.fill();x.save();lid();x.clip();x.fillStyle='#2f86ff';x.beginPath();x.arc(0,0,50,0,7);x.fill();x.fillStyle='#0b1220';x.beginPath();x.arc(0,0,24,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(15,-16,10,0,7);x.fill();x.restore();lid();x.strokeStyle='#ffd9b0';x.lineWidth=13;x.stroke();x.strokeStyle='#ffd9b0';x.lineWidth=9;for(let i=-2;i<=2;i++){const u=i*.19+.5,bx=lerp(-130,130,u),by=-h*4*u*(1-u),d=o>.3?-1:1;x.beginPath();x.moveTo(bx,by);x.lineTo(bx+i*12,by+d*34);x.stroke();}x.restore();}
const blink=u=>{const q=(u%1.1)/.5;return q<1?Math.abs(1-2*q)**.7:1;};
/* ---------- Quiz-Anzeigen ---------- */
const CY='#58c4ff',RO='#ff5a3c',GR='#38d98a';let RT=[],QT=[];
function header(t){const g=x.createLinearGradient(0,0,0,470);g.addColorStop(0,'rgba(6,13,30,.9)');g.addColorStop(.65,'rgba(6,13,30,.55)');g.addColorStop(1,'rgba(6,13,30,0)');x.fillStyle=g;x.fillRect(0,0,W,470);txt('QUIZ: WAHR ODER FALSCH?',W/2,150,40,'#e4ecf8',800);txt('Zahlen gerundet · vereinfacht dargestellt',W/2,192,24,'#c3d0e6',600);leiste(t,W/2,268,1);}
function leiste(t,X,Y,s){for(let i=0;i<5;i++){const c=X+(i-2)*112*s,done=t>=RT[i],cur=t>=QT[i]&&!done,p=done?bo(k(t,RT[i],.3)):1,r=36*s*(cur?1.12+.05*Math.sin(t*7):1)*(.6+.4*p);if(i<4){x.fillStyle=done?GR:'rgba(255,255,255,.25)';x.fillRect(c+40*s,Y-3*s,32*s,6*s);}x.fillStyle=done?GR:cur?YEL:i===4?'#4a1c26':'#1b2c50';x.beginPath();x.arc(c,Y,r,0,7);x.fill();x.strokeStyle=done?GR:cur?'#fff':i===4?RO:'rgba(255,255,255,.45)';x.lineWidth=5*s;x.stroke();txt(done?'✓':i===4&&!cur?'?':String(i+1),c,Y+3*s,44*s,done||cur?NAVY:WHITE);}}
function uhr(t,a,b){if(t<a||t>=b)return;const d=(b-a)/3,n=Math.min(3,Math.ceil((b-t)/d)),f=((t-a)/d)%1,col=n===1?RO:n===2?YEL:'#fff',X=W/2,Y=1330,pu=1+.16*Math.exp(-f*9);x.save();x.translate(X,Y);x.scale(pu,pu);x.fillStyle='rgba(8,18,40,.82)';x.beginPath();x.arc(0,0,118,0,7);x.fill();x.lineWidth=18;x.strokeStyle='rgba(255,255,255,.15)';x.beginPath();x.arc(0,0,118,0,7);x.stroke();x.strokeStyle=col;x.lineCap='round';x.beginPath();x.arc(0,0,118,-Math.PI/2,-Math.PI/2+TAU*(1-(t-a)/(b-a)));x.stroke();x.restore();big(String(n),X,Y+4,170*pu,1,col);}
function rand(a,col){if(a<=0)return;const g=x.createRadialGradient(W/2,H/2,620,W/2,H/2,1150);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,col);x.globalAlpha=a;x.fillStyle=g;x.fillRect(0,0,W,H);x.globalAlpha=1;}
function konfetti(t,a){const q=t-a;if(q<0||q>1.5)return;const cs=[YEL,GR,CY,'#fff',RO];for(let i=0;i<70;i++){const an=-Math.PI/2+(rnd(i)-.5)*2.6,v=700+1100*rnd(i*3),X=W/2+Math.cos(an)*v*q,Y=1150+Math.sin(an)*v*q+1100*q*q;x.save();x.translate(X,Y);x.rotate(q*8*(rnd(i*5)-.5)+i);x.globalAlpha=1-k(q,1,.5);x.fillStyle=cs[i%5];x.fillRect(-11,-6,22,12*Math.abs(Math.cos(q*9+i)));x.restore();}}

// Antwort-Knöpfe: r null = offen, sonst richtige Antwort
function knopf(t,p,r=null,a='WAHR',b='FALSCH'){[[a,242,GR,true],[b,838,RO,false]].forEach(([s,X,col,v],i)=>{const on=r===null||r===v,u=r===v?1.18+.05*Math.sin(t*9):r===null?1+.03*Math.sin(t*5+i*2):.82;x.save();if(!on)x.globalAlpha=.35;x.translate(X,1330);x.scale(u,u);pill(s,0,0,p-i*.15,{size:62,col,fg:'#fff'});x.restore();});}
const frage=(t,i,s,a,e,b,size=200)=>{T(t,a,a+.95,'FRAGE '+(i+1),475,210,YEL);T(t,a+.95,99,s,430,size);knopf(t,k(t,a+1.0,.3));uhr(t,e,b);rand(.5*k(t,b-.9,.9),'rgba(255,60,40,.55)');};
const antwort=(t,r,a)=>{rand(.45*Math.exp(-(t-a)*1.5),r?'rgba(40,230,130,.8)':'rgba(255,60,40,.8)');big(r?'WAHR! ✅':'FALSCH! ❌',W/2,470,235,k(t,a,.2),r?GR:RO);knopf(t,1,r);konfetti(t,a);};
/* ---------- Bühnen ---------- */
function tuer(t,s=7.5,z=0){inside(t);pull(t,s);dy=90;look([lerp(1.9,2.35,z),lerp(1.65,1.85,z),lerp(3.3,4.4,z)],[.08,1.14,.2],42);}
function hoch(t,a=1){nacht();turm.visible=true;turm.userData.set(1.1*a*Math.sin(t*2.6));dy=90;zo=1.85;look([2.2,2.6,15.5],[0,3.95,0],32);}
function fall(t,u,hop=0,a=.8){const y=12-1.3*u;lift(y,{t,riss:[1,1,1,1,1],yg:-9});masch.visible=seil.visible=brs.visible=gew.visible=false;mannA(t,y,a,hop);dy=90;zo=1.42;look([.8+.012*Math.sin(t*50),y+1.5,6.6],[0,y+1.15,0],32);}
const hops=(t,a)=>.30*Math.max(0,Math.sin(cl(((t-a)%1.5)/.75)*Math.PI));
function lenk(t,a,z=1){labor();ST.visible=true;ST.position.set(0,1.38,0);ST.scale.setScalar(.5);ST.userData.set(0);ST.userData.P.bag.visible=false;ST.userData.P.cov.visible=a<=0;BG2.visible=a>0;BG2.position.set(-.10,1.38,0);BG2.scale.setScalar(2.35);if(a>0)BG2.userData.set(a,{t});dy=40;zo=1.3;look([lerp(-3.6,-4.9,z),1.9,lerp(2.0,3.6,z)],[-.15,1.32,0],32);}
// Flugzeug auf dem Laufband, v = Tempo
function lauf(t,w,a=.65,ab=0,v=0){outside();field.visible=true;field.position.z=-15;band.visible=true;band.userData.set(w);A.plane.visible=true;A.bend(.08);A.spin(t*(6+34*v));const j=.006*v*Math.sin(t*43);A.plane.position.set(j*2,TOP+.74+j,0);shadowBox(7,0,1,0);sun.position.set(7,12,10);dy=100;zo=2.05;look([Math.cos(a)*13.2,5.0,Math.sin(a)*13.2],[0,1.35,0],32);}
const wind=(t,a)=>{for(const z of[1.15,-1.15])for(let i=0;i<9;i++){const h=(t*1.8+rnd(i+z))%1,p=p2(V(-1.1-4.2*h,TOP+.55+.35*(rnd(i*3)-.5)*(1+h),z)),q=p2(V(-1.6-4.2*h,TOP+.55+.35*(rnd(i*3)-.5)*(1+h),z));x.strokeStyle=`rgba(255,255,255,${.5*a*(1-h)})`;x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(...p);x.lineTo(...q);x.stroke();}};
let SC=[];
function build(){const w=at,Q=[0,1,2,3,4].map(i=>w('Frage',i));QT=[...Q];
 const c={f:w('Fünf'),un:w('Und'),za:w('Zähl'),e1:endOf('öffnen.')+.05,r1:w('Falsch!')-.05,der:w('Der'),ton:w('mehreren'),e2:endOf('Absicht.')+.05,r2:w('Wahr!')-.05,wae:w('Wären'),br:w('brechen.'),e3:endOf('Sprung.')+.05,r3:w('Falsch!',1)-.05,du:w('Du'),ab:w('Aber'),bre:w('Bremsen'),fe:w('fest.'),st:w('rettet'),e4:endOf('Wimpernschlag.')+.05,r4:w('Wahr!',1)-.05,na:w('Nach'),u5:w('Und',1),ein:w('Ein',1),lb:w('Laufband.'),das:w('Das'),wie:w('wie'),he:w('Hebt'),e5:endOf('ab?')+.05,ich:w('Ich'),sr:w('Schreib'),u6:w('Und',2),da:w('Dann'),li:w('Like')};
 RT=[c.r1,c.r2,c.r3,c.r4,1e9];
 const W0=c.das,wl=t=>{const a=Math.max(0,t-W0),q=Math.min(a,2);return 1.2*t+(a<2?q*q*.9:3.6+3.6*(a-2));},vl=t=>k(t,W0,2);
SC=[
[0,(t,u)=>{lauf(t,1.6*t,lerp(.95,.7,eio(k(t,0,1.4))),0,.4);F(()=>{big('WAHR ODER FALSCH?',W/2,450,230,.5+t*5,YEL);knopf(t,k(t,.25,.3));});}],
[c.f-.05,(t,u)=>{const d=(c.un-c.f)/4,i=Math.min(3,Math.floor(u/d));[()=>tuer(t,9,.3),()=>hoch(t,1),()=>fall(t,u,.15),()=>lenk(t,.9,.6)][i]();F(()=>big('5 FRAGEN',W/2,470,240,k(t,c.f,.2),YEL));}],
[c.un-.05,(t,u)=>{lauf(t,2.2*t,.62-.04*u,0,.6);F(()=>{rand(.6,'rgba(255,50,30,.5)');T(t,c.un,w('streiten')-.05,'UND DIE LETZTE …',450,230);T(t,w('streiten')-.05,99,'DA STREITEN SICH ALLE! 🤯',450,200,RO);});}],
[c.za-.05,(t,u)=>{hoch(t,.6);F(()=>{x.fillStyle='rgba(6,13,30,.66)';x.fillRect(0,0,W,H);T(t,c.za,99,'ZÄHL DEINE PUNKTE!',560,220,YEL);leiste(-1,W/2,930,1.65*bo(k(t,c.za+.1,.3)));});}],
// 1 Tür
[Q[0]-.05,(t,u)=>{tuer(t,7.5,eio(k(u,0,2.5)));F(()=>frage(t,0,'TÜR AUF IM FLUG?',Q[0],c.e1,c.r1,220));}],
[c.r1,(t,u)=>{tuer(t,3,1);F(()=>antwort(t,false,c.r1));}],
[c.der-.05,(t,u)=>{inside(t);press(9,t,{p:k(t,c.der,.7),len:.7,amp:.05});setDots(i=>{if(i>200)return;const L=3.6,z=((rnd(i*2.2)*L-t*1.8)%L+L)%L;return [(rnd(i)-.5)*3.0,.1+2.3*rnd(i*3.7),.2+z,.013];});dy=110;cab.userData.seats.children.forEach(q=>q.visible=q.position.x<0);zo=1.12;look([2.35-.1*u,2.0,4.3],[.02,1.10,.35],44);F(()=>{T(t,c.der,c.ton-.05,'LUFT DRÜCKT SIE ZU!',430,210);T(t,c.ton-.05,99,'MEHRERE TONNEN! 💪',430,210,YEL);});}],
// 2 Hochhaus
[Q[1]-.05,(t,u)=>{hoch(t,k(u,.5,1));F(()=>frage(t,1,'SCHWANKEN MIT ABSICHT?',Q[1],c.e2,c.r2,200));}],
[c.r2,(t,u)=>{hoch(t,1);F(()=>antwort(t,true,c.r2));}],
[c.wae-.05,(t,u)=>{labN(4.5,2);stein.visible=true;const j=.055*(Math.sin(t*31)*.6+Math.sin(t*47+1)*.4);stein.position.x=j;stein.userData.set(eio(k(t,c.br-1.0,1.2)));dy=90;zo=1.6;look([1.7,2.3,10],[0,2.15,0],32);F(()=>{T(t,c.wae,c.br-.9,'GANZ STARR?',430,240);T(t,c.br-.9,99,'BRICHT VIEL LEICHTER! 💥',430,200,RO);});}],
// 3 Aufzug
[Q[2]-.05,(t,u)=>{fall(t,u,t>c.st?hops(t,c.st+.3):0);F(()=>{streaksV(t,.8);frage(t,2,'RETTET DICH EIN SPRUNG?',Q[2],c.e3,c.r3,200);});}],
[c.r3,(t,u)=>{fall(t,u+4,hops(t,c.r3));F(()=>{streaksV(t,.8);antwort(t,false,c.r3);});}],
[c.du-.05,(t,u)=>{fall(t,u+5,hops(t,c.du+.2));F(()=>{streaksV(t,1);T(t,c.du,99,'DU FÄLLST MIT! ⬇️',430,230,RO);for(const X of[95,985])pfeil([X,760],[X,1180+30*Math.sin(t*8)],k(t,c.du+.1,.3),RO);});}],
[c.ab-.05,(t,u)=>{const f=eio(k(t,c.bre-.1,.4)),v=Math.max(0,t-c.bre),y=2.3-1.0*Math.min(u,c.bre-c.ab)-.5*(1-Math.exp(-v*2.4)),mv=Math.exp(-v*2.4);lift(y,{t,riss:[1,1,1,1,1],yg:-4,fang:f,glut:f*(.35+.5*mv)});gew.visible=false;mannA(t,y,.8*mv);dy=90;zo=lerp(1.5,1.35,f);look([.6,y+1.2,6.9],[0,y+.85,0],32);F(()=>{if(v>0&&v<1.6)for(let i=0;i<5;i++){const s0=Math.floor(t*7)-i;for(const q of[-1,1])sparks(V(q*.97,y-.45,.1),t-s0/7,s0*13+q*5,7,.6*mv+.12);}if(f>0)for(const s of[-1,1]){const g=p2(V(s,y-.35,.1));glow(g[0],g[1],170,'rgba(60,255,160,1)',.6*k(t,c.fe-.3,.3));}T(t,c.ab,c.bre-.05,'ABER KEINE ANGST!',430,220);T(t,c.bre-.05,99,'BREMSEN HALTEN IHN FEST ✅',430,190,GR);});}],
// 4 Airbag
[Q[3]-.05,(t,u)=>{const a=w('Ein');lenk(t,0,.5);F(()=>{frage(t,3,'SCHNELLER ALS BLINZELN?',Q[3],c.e4,c.r4,200);if(t>a)auge(W/2,1040,1.25*bo(k(t,a,.25)),blink(t-a));});}],
[c.r4,(t,u)=>{lenk(t,.16+.84*eio(k(t,c.r4,.35)),1);F(()=>{streaks(t,.9*(1-k(u,.1,.5)));antwort(t,true,c.r4);});}],
[c.na-.05,(t,u)=>{const z=k(t,c.na+.05,1.9);lenk(t,Math.max(.02,z**1.2),eio(z));F(()=>{const n=30*z;T(t,c.na,c.na+.15,'…',430,200);if(t>=c.na+.05)big(z<1?Math.round(n)+' MILLISEKUNDEN':'CA. 30 MS → VOLL! 💨',W/2,430,200,k(t,c.na+.05,.2),YEL);pill('Tausendstel-Sekunden',W/2,1400,k(t,w('Millisekunden'),.25),{size:48});});}],
// 5 Laufband
[c.u5-.05,(t,u)=>{lauf(t,wl(t),lerp(.35,.62,eio(k(u,0,1.6))),0,.4);F(()=>{rand(.7,'rgba(255,50,30,.5)');T(t,c.u5,Q[4]-.05,'UND JETZT …',465,230);T(t,Q[4]-.05,99,'FRAGE 5! 😈',465,240,RO);});}],
[c.ein-.05,(t,u)=>{lauf(t,wl(t),.62+.05*u,0,.4);F(()=>{T(t,c.ein,c.lb-.7,'EIN FLUGZEUG …',430,220);T(t,c.lb-.7,99,'AUF EINEM LAUFBAND!',430,210,YEL);});}],
[c.das-.05,(t,u)=>{const v=vl(t),q=eio(k(t,c.das,.9));lauf(t,wl(t),lerp(.75,1.25,q),0,.4+.6*v);F(()=>{wind(t,v);T(t,c.das,c.wie-.1,'BAND LÄUFT RÜCKWÄRTS',430,210,RO);T(t,c.wie-.1,99,'GENAUSO SCHNELL!',430,230,YEL);const o=12*Math.sin(t*7);if(q>.9){pfeil([800,1400],[280-o,1400],k(t,c.das+.5,.35),RO);pill('Band',870,1400,k(t,c.das+.4,.25),{size:44,col:RO,fg:'#fff'});pfeil([300,660],[820+o,660],k(t,c.wie,.35),GR);pill('Flugzeug',200,660,k(t,c.wie-.1,.25),{size:44,col:GR});}});}],
[c.he-.05,(t,u)=>{lauf(t,wl(t),1.1-.35*eio(k(u,0,2.5)),0,1);F(()=>{wind(t,1);T(t,c.he,99,'HEBT ES AB? 🤔',455,240,YEL);knopf(t,k(t,c.he+.3,.3),null,'JA','NEIN');uhr(t,c.e5,c.ich-.05);rand(.35+.5*k(t,c.ich-1,.95),'rgba(255,50,30,.6)');});}],
[c.ich-.05,(t,u)=>{lauf(t,wl(t),.75,0,1);F(()=>{wind(t,1);x.fillStyle='rgba(6,13,30,.35)';x.fillRect(0,0,W,H);big('?',W/2,960,560*(1+.05*Math.sin(t*6)),k(t,c.ich-.05,.3),YEL);T(t,c.ich,99,'ICH VERRATE ES NICHT! 🤐',440,190,RO);});}],
[c.sr-.05,(t,u)=>{lauf(t,wl(t),.75-.05*u,0,1);F(()=>{wind(t,1);T(t,c.sr,99,'JA ODER NEIN? 👇',440,250,YEL);knopf(t,k(t,c.sr+.2,.25),null,'JA','NEIN');pill('💬 Schreib’s in die Kommentare!',W/2,1680,k(t,c.sr+.5,.3),{size:50});});}],
[c.u6-.05,(t,u)=>{lauf(t,wl(t),.6+.05*u,0,1);F(()=>{wind(t,1);T(t,c.u6,c.da-.05,'DIE ERSTEN 4 RICHTIG?',440,210);T(t,c.da-.05,99,'DANN LASS EIN LIKE DA!',440,210,YEL);if(t<c.da-.05){RT.slice(0,4).forEach((_,i)=>emo('✅',W/2+(i-1.5)*190,1330,140,k(t,c.u6+.15+i*.16,.25)));}else{const l=t-c.li,s=l>0?1+.28*Math.exp(-l*5)*Math.cos(l*16)+.05*Math.sin(t*6):.9;herz(W/2,1330,175*s*bo(k(t,c.da-.05,.3)),l>0?'#ff2d55':'#ffffff');if(l>0)for(let i=0;i<16;i++){const h=(l*.7+rnd(i))%1;if(l<h*.9)continue;x.globalAlpha=1-h;herz(W/2+(rnd(i*3)-.5)*760+40*Math.sin(h*7+i),1250-620*h,34+30*rnd(i*5),['#ff2d55','#ff7a9a',YEL][i%3]);x.globalAlpha=1;}}
 pill('💬 Frage 5: Ja oder Nein?',W/2,1680,k(t,c.da,.3),{size:48});pill('+ Folgen',W/2,1785,k(t,c.li+.4,.3),{size:42,col:WHITE});});}],
];}
const herz=(X,Y,s,c)=>{if(s<=0)return;x.save();x.translate(X,Y);x.scale(s,s);x.beginPath();x.moveTo(0,.75);x.bezierCurveTo(-1.25,-.1,-.75,-1.05,0,-.42);x.bezierCurveTo(.75,-1.05,1.25,-.1,0,.75);x.lineJoin='round';x.lineWidth=.16;x.strokeStyle='rgba(5,12,28,.9)';x.stroke();x.fillStyle=c;x.fill();x.restore();};
function scene(t){OBJ.forEach(o=>o.visible=false);clouds.visible=false;A.reset();A.plane.visible=false;[man,stein,turm,door,kab].forEach(o=>{o.position.set(0,0,0);o.rotation.set(0,0,0);o.scale.setScalar(1);});door.position.y=1.04;DU.lev.rotation.z=0;KU.set({});cab.userData.seats.children.forEach(q=>q.visible=true);for(const n in ST.userData.P)ST.userData.P[n].visible=true;ST.userData.P.cov.rotation.z=0;AR.forEach(a=>{a.scale.setScalar(1);a.rotation.set(0,0,0);});
 S.background=HALLBG;S.environment=ENVH;S.environmentIntensity=.95;S.fog=fog;hall.visible=floor.visible=true;sun.color.set(0xfff4e2);sun.intensity=1.75;sun.castShadow=true;hemi.intensity=.55;hemi.groundColor.set(0x1a2230);lampI.intensity=0;shadowBox(4);dy=60;zo=1;fx=[];
 let i=0;while(i<SC.length-1&&t>=SC[i+1][0])i++;SC[i][1](t,t-SC[i][0]);hall.children.forEach(c=>{c.visible=c.position.distanceTo(cam.position)>9;});}
const bl=document.createElement('canvas');bl.width=135;bl.height=240;const bx=bl.getContext('2d');
window.render=t=>{scene(t);S.updateMatrixWorld(true);R.render(S,cam);x.globalAlpha=1;x.drawImage(gl,0,0);
 bx.filter='brightness(.62) contrast(3.2)';bx.drawImage(gl,0,0,135,240);x.save();x.globalCompositeOperation='lighter';x.globalAlpha=.12;x.filter='blur(16px)';x.drawImage(bl,0,0,W,H);x.restore();
 const v=x.createRadialGradient(W/2,H*.45,500,W/2,H*.45,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(2,6,16,.62)');x.fillStyle=v;x.fillRect(0,0,W,H);
 header(t);x.save();fx.forEach(f=>{x.save();f();x.restore();});x.restore();x.globalAlpha=1;caption(t);
 for(const [c] of SC){if(!c)continue;const a=Math.abs(t-c);if(a<.10){x.fillStyle=`rgba(255,240,214,${.5*(1-a/.10)})`;x.fillRect(0,0,W,H);}}};
window.ready=Promise.all([document.fonts.load('400 80px Anton'),document.fonts.load('900 80px Inter')]).then(()=>{paintSign(cab);return true;});window.ok=1;
