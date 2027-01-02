// „Was passiert, wenn du im Flugzeug die Toilette spülst?“ – alle Szenen als reine Funktion der Zeit, Startzeiten hängen an den gesprochenen Wörtern
import {makePlane} from "./plane.js";
import {THREE,M,makeMan,makeArrow} from "./cabin.js";
import {box,cyl,std,lerp,cl} from "./plane.js";
import {makeKlo,makeKabine,makeHaus,makeTank,makeWagen,makeEis,PFAD} from "./klo.js";
const TAU=Math.PI*2;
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
const AD=o=>(S.add(o),o);
const A=makePlane();AD(A.plane);const FM=A.P.f0.children[0].material;
const klo=AD(makeKlo()),KU=klo.userData,kab=AD(makeKabine()),haus=AD(makeHaus()),tank=AD(makeTank()),TU=tank.userData,wag=AD(makeWagen()),eis=makeEis(),man=AD(makeMan());A.plane.add(eis);
// Rohre + Tank im Flugzeug
const RC=new THREE.CatmullRomCurve3([V(2.25,-.02,.17),V(2.25,-.17,.17),V(2.05,-.24,.10),V(1.2,-.25,.04),V(-1.3,-.25,.04),V(-1.62,-.20,.02)],false,'catmullrom',.3),RC2=new THREE.CatmullRomCurve3([V(.55,-.02,.17),V(.55,-.18,.16),V(.40,-.245,.06),V(-1.3,-.25,.04),V(-1.62,-.20,.02)],false,'catmullrom',.3);
const rohr=new THREE.Group();{const m=std(0x58c4ff,{metalness:.3,roughness:.3,emissive:0x1b78c8,emissiveIntensity:.5});for(const c of[RC,RC2])rohr.add(new THREE.Mesh(new THREE.TubeGeometry(c,90,.022,12),m));const tk=std(0xf2b33d,{roughness:.35,metalness:.3,emissive:0xf2b33d,emissiveIntensity:.25});const c=new THREE.Mesh(new THREE.CapsuleGeometry(.125,.42,10,28),tk);c.rotation.z=Math.PI/2;c.position.set(-1.92,-.16,0);rohr.add(c);const w=std(0xffffff,{roughness:.3,emissive:0xffffff,emissiveIntensity:.25});for(const X of[2.25,.55]){rohr.add(box(.13,.10,.12,w,X,-.02,.17,.02),box(.035,.17,.12,w,X+.08,.03,.17,.015));}rohr.userData.tank=c;}A.plane.add(rohr);
const tropf=new THREE.Mesh(new THREE.SphereGeometry(1,56,40),new THREE.MeshPhysicalMaterial({color:0x1f8fee,roughness:.06,clearcoat:1,transparent:true,opacity:.82,emissive:0x0b4fa8,emissiveIntensity:.35}));AD(tropf);
const schlauch=AD(new THREE.Mesh(new THREE.BufferGeometry(),std(0xf2b33d,{roughness:.5})));{const c=new THREE.CatmullRomCurve3([V(-2.30,.50,.14),V(-2.50,.30,.45),V(-2.55,.24,.85),V(-2.38,.36,1.06),V(-2.05,.44,1.06)]);schlauch.geometry=new THREE.TubeGeometry(c,40,.035,12);}
const papier=[...Array(9)].map((_,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(.10,.13,3,3),new THREE.MeshStandardMaterial({color:0xffffff,side:THREE.DoubleSide,roughness:.9}));const a=m.geometry.attributes.position;for(let j=0;j<a.count;j++)a.setZ(j,.018*Math.sin(j*2.1+i));m.geometry.computeVertexNormals();S.add(m);return m;});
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
function header(t){const g=x.createLinearGradient(0,0,0,430);g.addColorStop(0,'rgba(6,13,30,.88)');g.addColorStop(.6,'rgba(6,13,30,.55)');g.addColorStop(1,'rgba(6,13,30,0)');x.fillStyle=g;x.fillRect(0,0,W,430);txt('TOILETTE IM FLUGZEUG: WOHIN DAMIT?',W/2,168,40,'#e4ecf8',800);txt('Vereinfacht dargestellt · Höhe je nach Flugzeugtyp',W/2,212,24,'#c3d0e6',600);}
const emo=(s,X,Y,size,p,rot=0)=>{if(p<=0)return;const q=bo(cl(p));x.save();x.translate(X,Y);x.rotate(rot);x.scale(q,q);x.font=`${size}px Inter`;x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.fillText(s,0,0);x.restore();};
let SC=[];
/* ---------- Helfer ---------- */
const p2=v=>proj(v).slice(0,2);
const tuch=(t,w,f=3.2)=>{const a=t-w;return a>0?Math.exp(-a*f):0;};
function labor(){S.environmentIntensity=.95;sun.intensity=2.0;hemi.intensity=.75;shadowBox(4,0,1,0);sun.position.set(3.5,7,7);}
function streaks(t,a,n=34){if(a<=.02)return;x.save();x.strokeStyle=`rgba(255,255,255,${.5*a})`;x.lineCap='round';for(let i=0;i<n;i++){const an=rnd(i)*6.283,s=(t*2.2+rnd(i*3))%1,r=430+900*s;x.lineWidth=3+6*rnd(i*7);x.beginPath();x.moveTo(W/2+Math.cos(an)*r,950+Math.sin(an)*r);x.lineTo(W/2+Math.cos(an)*(r+150*a),950+Math.sin(an)*(r+150*a));x.stroke();}x.restore();}
const pfeil=(a,b,p,col=YEL)=>{if(p<=0)return;const q=eo(cl(p)),c=[lerp(a[0],b[0],q),lerp(a[1],b[1],q)],an=Math.atan2(b[1]-a[1],b[0]-a[0]);x.save();x.lineCap='round';for(const [w,s] of[[30,'rgba(5,12,28,.85)'],[16,col]]){x.strokeStyle=s;x.lineWidth=w;x.beginPath();x.moveTo(...a);x.lineTo(...c);x.moveTo(c[0]-46*Math.cos(an-.6),c[1]-46*Math.sin(an-.6));x.lineTo(...c);x.lineTo(c[0]-46*Math.cos(an+.6),c[1]-46*Math.sin(an+.6));x.stroke();}x.restore();};
function outside(){S.background=skyT;S.environment=ENVS;S.environmentIntensity=.8;hall.visible=floor.visible=false;S.fog=null;sun.color.set(0xffe2b8);sun.intensity=2.6;hemi.intensity=.7;hemi.groundColor.set(0x8a7a68);}
const flug=(t,ro=0)=>{outside();A.plane.visible=true;A.hide(['gN','gR','gL']);A.bend(.36);A.spin(t*40);A.plane.position.set(0,.10*Math.sin(t*1.5),0);A.plane.rotation.set(.10*Math.sin(t*.9)+ro,0,.05);shadowBox(6);sun.position.set(8,12,9);};
const boden=(t)=>{outside();field.visible=true;A.plane.visible=true;A.bend(.08);A.plane.position.set(0,.74,0);setClouds(10,{y:15,spread:45,h:5,size:6});clouds.children.forEach(q=>q.visible=q.position.z<-25);shadowBox(6);};
// Röntgen-Flugzeug: Rumpf durchsichtig, Rohre und Tank sichtbar
const glas=(o=.24)=>{FM.transparent=true;FM.opacity=o;FM.depthWrite=false;for(let i=0;i<7;i++){const g=A.P['f'+i];g.children.forEach((c,j)=>c.visible=j===0);}A.hide(['bauch','wR','eR']);rohr.visible=true;};
const ppl=i=>A.plane.localToWorld(i);
// Aufgeschnittene Toilette groß im Labor
const KS=2.75,KY=1.22;
function gross(o){labor();klo.visible=true;klo.scale.setScalar(KS);klo.position.set(0,KY,0);klo.rotation.set(0,0,0);KU.set({cut:1,...o});KU.lid.visible=false;KU.pan.visible='press' in o;KU.pan.position.set(-.32,.20,0);}
const inn=h=>{ // Schüsselradius in der Höhe y
 const a=[[.10,.045],[.14,.052],[.19,.085],[.27,.135],[.36,.175],[.445,.205]];for(let i=0;i<5;i++)if(h<=a[i+1][0])return lerp(a[i][1],a[i+1][1],cl((h-a[i][0])/(a[i+1][0]-a[i][0])));return .205;};
const weg=(q,r,a)=>{ // 0..1: von oben durch die Schüssel ins Rohr
 if(q<.42){const y=lerp(1.0,.08,Math.pow(q/.42,1.25)),R=(y>.445?.205+.28*(y-.445):inn(y))*r*.9;return [R*Math.cos(a+q*5),y,R*Math.sin(a+q*5)*.85];}
 const p=PFAD.getPointAt(cl((q-.42)/.58)),d=.036*r;return [p.x+d*Math.cos(a)*.4,p.y+d*Math.cos(a),d*Math.sin(a)];};
const sog=(t,n,sp,col,sz=.02)=>P(i=>{const q=(t*sp*(.8+.4*rnd(i*3))+rnd(i*1.7))%1,w=weg(q,.25+.75*rnd(i*5),rnd(i*9)*TAU);const v=klo.localToWorld(V(...w));return [v.x,v.y,v.z,sz*(.7+.6*rnd(i*2)),rnd(i*11)>.25?col:0xffffff];},n);
const papiere=(t,t0,d,n=9)=>papier.slice(0,n).forEach((m,i)=>{const q=(t-t0-i*.13)/d;if(q<0||q>1)return;const w=weg(q,.45,i*2.1);m.visible=true;m.position.copy(klo.localToWorld(V(...w)));m.rotation.set(t*9+i,t*7+i*2,t*5);m.scale.setScalar(klo.scale.x*(q>.3?lerp(1,.42,cl((q-.3)*4)):1));});
function zimmer(){S.background=HALLBG;hall.visible=floor.visible=false;kab.visible=true;klo.visible=true;klo.scale.setScalar(1);klo.position.set(0,0,0);klo.rotation.set(0,0,0);S.environmentIntensity=.62;sun.intensity=1.7;hemi.intensity=.5;shadowBox(1.8,0,.8,0);sun.position.set(1.4,4.2,4.2);}
const sitz=(t,h=0,wob=0)=>{const s=Math.sin(t*9)*wob,q=eio(h);man.visible=true;man.position.set(0,0,0);man.rotation.set(0,Math.PI,0);man.userData.pose({hip:V(s*.02,lerp(.60,.92,q),lerp(-.02,-.56,q)),lean:lerp(-.10,0,q),hL:V(-.19-.25*q,lerp(.64,1.55,q),lerp(-.40,-.66,q)),hR:V(.19+.25*q,lerp(.64,1.55,q),lerp(-.40,-.66,q)),fL:V(-.16,0,-.56),fR:V(.16,0,-.56),nod:.06*Math.sin(t*6)});};
const wellen=(X,Y,t,col)=>{for(let i=0;i<4;i++){const h=(t*1.5+i/4)%1;x.strokeStyle=col;x.globalAlpha=(1-h)*.8;x.lineWidth=16*(1-h)+4;x.beginPath();x.arc(X,Y,170+430*h,-.75,.75);x.stroke();x.beginPath();x.arc(X,Y,170+430*h,Math.PI-.75,Math.PI+.75);x.stroke();}x.globalAlpha=1;};
function build(){const w=at,c={sp:w('Spülen,'),kn:w('knallt!'),wo:w('Wo'),fae:w('Fällt'),nein:w('Nein!'),zu:w('Zu'),im:w('Im'),so:w('So'),schw:w('schwer.'),dar:w('Darum'),dr:w('Draußen'),inn:w('In'),kno:w('Drückst'),kl:w('Klappe'),die:w('Die'),rei:w('reißt'),wie:w('wie'),des:w('Deshalb'),laut:w('laut.'),dur:w('Durch'),tank:w('Tank.'),und:w('Und'),da:w('Da'),also:w('Also'),pum:w('Pumpe,'),bis:w('bis'),ft:w('5.000'),ist:w('Metern'),kan:w('Kannst'),ein:w('Ein'),pup:w('Puppe'),sie:w('Sie'),aus:w('Ausgekippt'),nichts:w('nichts.'),erst:w('Erst'),last:w('Lastwagen'),leer:w('pumpt'),nur:w('Nur'),gef:w('gefriert'),eis:w('blauem'),geh:w('Gehst'),oder:w('oder'),schr:w('Schreib')};
SC=[
// 1 Knopf drücken -> Knall
[0,(t,u)=>{zimmer();const p=eio(k(t,c.sp-.15,.15))*(1-k(t,c.kn+.5,.3)),b=k(t,c.kn-.05,.06),j=b*Math.exp(-(t-c.kn)*3)*.035;KU.set({press:p,open:b});dy=100;zo=1.5;const z=eio(k(t,0,1.1)),q=eio(k(t,c.kn-.25,.45));look([lerp(.9,.35,q)+j*Math.sin(t*71),lerp(1.45,1.62,q)+j*Math.sin(t*83),lerp(3.1,2.75,z)],[lerp(.22,.05,q),lerp(.78,.66,q),-.05],34);
 if(t>c.kn-.05){sog(t,170,1.5,BLUE,.013);papiere(t,c.kn-.05,.9);}
 F(()=>{const K=p2(KU.knopf());if(t<c.kn)emo('👆',K[0]+26,K[1]+lerp(150,78,eio(k(t,c.sp-.45,.3))),170,k(t,.05,.2));if(p>0)glow(K[0],K[1],170,'rgba(80,170,255,1)',p*.8);T(t,-1,c.kn-.1,'DRÜCK AUF SPÜLEN …',430,200);T(t,c.kn-.1,99,'KNALL! 💥',430,260,YEL);streaks(t,.7*k(t,c.kn-.05,.1));});}],
// 2 Wo geht das hin?
[c.wo-.05,(t,u)=>{flug(t);setClouds(t*11,{y:-2.6,spread:30,h:4.5,size:8});dy=100;zo=2.05;look([lerp(8.8,7.8,k(u,0,2)),.9,lerp(9.2,9.9,k(u,0,2))],[0,-.15,0],32);const f=c.fae,x0=c.nein-.05;
 F(()=>{if(t>f&&t<x0)for(let i=0;i<6;i++){const h=(t-f)*1.0-i*.17;if(h<0||h>1)continue;const q=p2(A.plane.localToWorld(V(-1.3-1.1*h,-.3-2.4*h*h-.3*h,.2)));emo('🧻',q[0],q[1],120,Math.min(1,h*7),t*3+i);}T(t,c.wo,f-.05,'WO GEHT DAS HIN? 🤔',430,200);T(t,f-.05,x0,'FÄLLT ES EINFACH RAUS?',430,190);if(t>=x0){big('NEIN!',W/2,440,300,k(t,x0,.2),'#ff5a44');}});}],
// 3 Zu Hause
[c.zu-.05,(t,u)=>{labor();haus.visible=true;haus.scale.setScalar(2.0);haus.position.set(0,.02,0);haus.rotation.y=-.42+.07*u;const l=.25+.75*eio(k(u,.2,1.2))-.25*eio(k(u,2.2,1));const y=haus.userData.set(l);haus.updateMatrixWorld(true);P(i=>{const h=(t*.75+rnd(i*1.7))%1,a=rnd(i*3)*TAU+t*5+h*5,r=lerp(.19,.05,h),v=haus.localToWorld(V(r*Math.cos(a),lerp(.40,y+.005,Math.min(1,h*1.6)),r*1.27*Math.sin(a)));return [v.x,v.y,v.z,.020,rnd(i*7)>.3?0x58c4ff:0xffffff];},190);dy=110;zo=1.35;look([.3,3.7,5.0],[0,.92,0],32);
 F(()=>{T(t,c.zu,99,'ZU HAUSE: VIEL WASSER 💧',430,190,'#7ad0ff');pill('Liter für Liter',W/2,1390,k(t,c.zu+.7,.25),{size:52,col:'#7ad0ff'});});}],
// 4 Zu schwer fürs Flugzeug
[c.im-.05,(t,u)=>{flug(t);setClouds(t*9+20,{y:-3.2,spread:30,h:4,size:8});const q=bo(k(t,c.so-.1,.5)),s=eio(k(t,c.schw-.35,.7));A.plane.position.y=.1*Math.sin(t*1.5)-.55*s;A.plane.rotation.z=.05-.16*s;A.bend(.36+.35*q);tropf.visible=q>.01;const wob=.05*Math.sin(t*8);tropf.scale.set(1.35*q*(1+wob),.92*q*(1-wob),1.0*q*(1+wob));tropf.position.set(.1,A.plane.position.y+.36+.86*q,0);dy=130;zo=2.1;look([7.6,2.3,9.6],[0,.35,0],32);
 F(()=>{T(t,c.im,c.so-.1,'IM FLUGZEUG? GEHT NICHT!',430,190);T(t,c.so-.1,c.schw-.3,'SO VIEL WASSER …',430,210,'#7ad0ff');T(t,c.schw-.3,99,'VIEL ZU SCHWER! 🏋️',430,210,'#ff7a5c');});}],
// 5 Luft macht die Arbeit
[c.dar-.05,(t,u)=>{gross({});const a=-.35*(1-eio(k(u,0,1)));dy=80;zo=1.35;look([7*Math.sin(-a),3.1,7*Math.cos(a)],[-.05,1.75,0],32);P(i=>{const h=(t*.35+rnd(i))%1,v=V((rnd(i*3)-.5)*3.2,lerp(3.5,2.5,h)+.1*Math.sin(t*3+i),(rnd(i*5)-.5)*1.6);return [v.x,v.y,v.z,.034*Math.sin(h*Math.PI),BLUE];},60);
 F(()=>{T(t,c.dar,99,'DIE LUFT MACHT DIE ARBEIT 💨',430,190,'#7ad0ff');});}],
// 6 Druck außen / innen
[c.dr-.05,(t,u)=>{flug(t);setClouds(t*8+30,{y:-3.2,spread:30,h:4,size:8});glas(.30);A.plane.rotation.set(0,0,.04);rohr.visible=false;A.P.sitze.visible=false;const q=eio(k(t,c.inn-.1,.5));dy=100;zo=2.0;look([lerp(5.2,3.4,q),1.5,lerp(10,9.4,q)],[0,.05,0],32);
 P(i=>{if(i<26){const L=12,X=((rnd(i)*L-t*3)%L+L)%L-6,a=rnd(i*3)*TAU,r=.9+1.5*rnd(i*5);return [X,r*Math.cos(a)+.1,Math.abs(r*Math.sin(a))*.8+.3,.07,0xffffff];}if(q<=0)return null;const X=lerp(-2.3,2.7,rnd(i*2.3)),a=rnd(i*7)*TAU+t*.8,r=.30*Math.sqrt(rnd(i*11));const v=A.plane.localToWorld(V(X+.06*Math.sin(t*5+i),.02+r*Math.cos(a)*.9,r*Math.sin(a)));return [v.x,v.y,v.z,.050*q,0xffb02e];},250);
 F(()=>{T(t,c.dr,c.inn-.1,'DRAUSSEN: DÜNNE LUFT',430,190);T(t,c.inn-.1,99,'DRINNEN: VIEL DRUCK!',430,200,YEL);pill('draußen: wenig Luft',W/2,690,k(t,c.dr+.5,.25),{size:44,col:WHITE});pill('Kabine: viel Luft',W/2,1390,k(t,c.inn+.3,.25),{size:48});});}],
// 7 Klappe auf
[c.kno-.05,(t,u)=>{const o=eio(k(t,c.kl-.15,.25));gross({open:o,press:k(t,c.kno+.35,.12)*(1-k(t,c.kno+1.1,.3)),glow:.5+.5*Math.sin(t*10)});dy=80;const z=eio(k(t,c.kno+.5,.8));zo=lerp(1.4,1.12,z);look([.5*(1-z),lerp(2.9,2.2,z),6.6],[lerp(.25,.05,z),lerp(1.70,1.50,z),0],32);if(o>.3)sog(t,120,1.3,BLUE,.030);
 F(()=>{T(t,c.kno,c.kl-.15,'KNOPF GEDRÜCKT …',430,210);T(t,c.kl-.15,99,'KLAPPE AUF!',430,240,'#ff7a5c');const f=p2(klo.localToWorld(V(.05,.072,0)));pill('Klappe',880,f[1]-190,k(t,c.kl-.3,.2),{size:50,col:'#ff7a5c'});pfeil([850,f[1]-130],[f[0]+70,f[1]-10],k(t,c.kl-.3,.25),'#ff7a5c');});}],
// 8 Luft reißt alles mit
[c.die-.05,(t,u)=>{gross({open:1});dy=80;const z=eio(k(u,0,2.6));zo=1.35;look([lerp(.2,-.5,z),2.8,7.0],[lerp(-.1,-.42,z),1.75,0],32);sog(t,330,1.5,BLUE,.030);const n=Math.floor((t-c.die)/1.25);papiere(t,c.die+.1+n*1.25,1.1);
 F(()=>{T(t,c.die,c.rei-.1,'LUFT SCHIESST INS ROHR 💨',430,190,'#7ad0ff');T(t,c.rei-.1,c.wie-.1,'UND REISST ALLES MIT!',430,190);T(t,c.wie-.1,99,'WIE EIN RIESEN-STAUBSAUGER',430,190,YEL);});}],
// 9 Laut
[c.des-.05,(t,u)=>{zimmer();KU.set({open:1,press:0});const j=.010*(1+k(t,c.laut-.1,.2));sog(t,150,1.6,BLUE,.012);dy=100;zo=1.5;look([.35+j*Math.sin(t*67),1.5+j*Math.sin(t*91),2.9],[.05,.66,-.05],34);F(()=>{const m=p2(V(0,.47,0));wellen(m[0],m[1],t,'#F2B33D');T(t,c.des,99,'DESHALB SO LAUT! 🔊',430,210,YEL);});}],
// 10 Rohre zum Tank
[c.dur-.05,(t,u)=>{flug(t);setClouds(t*11+50,{y:-3.4,spread:30,h:4,size:8});A.plane.rotation.set(0,0,.03);glas(.34);A.P.sitze.visible=false;const q=eio(k(u,.2,2.2));dy=90;zo=1.85;look([lerp(2.6,-1.0,q),.9,lerp(8.0,7.6,q)],[lerp(.75,-.75,q),.0,0],32);
 P(i=>{const C=i%2?RC:RC2,h=(t*.62+i/30)%1;const v=A.plane.localToWorld(C.getPointAt(h));return [v.x,v.y,v.z+.03,.050,i%3?0xffffff:0xffe08a];},30);rohr.userData.tank.scale.setScalar(1+.06*Math.max(0,Math.sin(t*12))*k(t,c.dur+.8,.3));
 F(()=>{T(t,c.dur,c.tank-.25,'DURCH ROHRE NACH HINTEN',430,190,'#7ad0ff');T(t,c.tank-.25,99,'AB IN DEN TANK!',430,230,YEL);const a=p2(A.plane.localToWorld(V(-1.92,-.28,0)));pill('Tank',cl(a[0],160,900),1390,k(t,c.tank-.35,.2),{size:54});pfeil([cl(a[0],160,900),1335],[a[0],a[1]+35],k(t,c.tank-.35,.25));});}],
// 11 Am Boden kein Unterschied
[c.und-.05,(t,u)=>{boden(t);glas(.30);rohr.visible=false;A.P.wR.visible=A.P.eR.visible=false;const q=k(t,c.da-.1,.4);P(i=>{const ins=i<110;if(!ins&&i>300)return null;const X=lerp(-4.2,4.2,rnd(i*2.3)),a=rnd(i*7)*TAU+t*.5;if(ins){const r=.3*Math.sqrt(rnd(i*11)),v=A.plane.localToWorld(V(X*.55,.02+r*Math.cos(a),r*Math.sin(a)));return [v.x,v.y,v.z,.052*q,0xffb02e];}return [X,lerp(.25,3.0,rnd(i*5)),.45+1.1*rnd(i*9)+.05*Math.sin(t*3+i),.052*q,0xffb02e];},300);dy=110;zo=1.95;look([3.6,2.3,9.8],[0,.95,0],32);
 F(()=>{T(t,c.und,c.da-.1,'UND AM BODEN? 🛬',430,210);T(t,c.da-.1,99,'DRINNEN = DRAUSSEN',430,200,'#ff7a5c');pill('kein Druck-Unterschied',W/2,1390,k(t,c.da+.1,.25),{size:48,col:WHITE});});}],
// 12 Pumpe
[c.also-.05,(t,u)=>{labor();tank.visible=true;tank.scale.setScalar(.92);tank.position.set(-.15,1.0,0);tank.rotation.set(0,-.38+.08*u,0);TU.set(.34+.04*u,t*22);tank.updateMatrixWorld(true);P(i=>{const h=(t*1.3+rnd(i*1.7))%1,a=rnd(i*5)*TAU,r=.05*rnd(i*3),v=h<.55?V(lerp(2.5,.85,h/.55),.18+r*Math.cos(a),r*Math.sin(a)):V(lerp(.85,.35,(h-.55)/.45),lerp(.18,-.30,((h-.55)/.45)**2)+r,r);tank.localToWorld(v);return [v.x,v.y,v.z,.030,i%3?BLUE:0xffffff];},80);dy=90;zo=1.5;look([.3,2.5,7.0],[0,1.22,0],32);
 F(()=>{T(t,c.also,99,'DANN SAUGT EINE PUMPE!',430,190,'#7ab4ff');const v=p2(tank.localToWorld(V(-.35,1.05,.24)));pill('Pumpe',v[0]-20,v[1]-175,k(t,c.pum-.2,.2),{size:50,col:'#7ab4ff'});pill('Tank',p2(tank.localToWorld(V(0,0,.6)))[0],1390,k(t,c.also+.3,.2),{size:50});});}],
// 13 bis 5.000 Meter
[c.bis-.05,(t,u)=>{flug(t);const e=c.ft+.45,q=eio(k(t,c.bis,e-c.bis)),h=5000*q;setClouds(t*9,{y:lerp(3.5,-3.0,q),spread:32,h:4.5,size:8});A.plane.rotation.set(0,0,lerp(.24,.10,k(t,e,.6)));dy=110;zo=2.4;look([7.2,.2+.8*q,9.8],[0,.05,0],32);
 F(()=>{big(num(h/50)*50>=0?num(Math.round(h/50)*50)+' m':'0 m',W/2,440,250,k(t,c.bis-.05,.2),q>=1?'#38d98a':WHITE);const X=985,y0=1330,y1=690;x.lineCap='round';x.strokeStyle='rgba(8,18,40,.85)';x.lineWidth=40;x.beginPath();x.moveTo(X,y0);x.lineTo(X,y1);x.stroke();x.strokeStyle=q>=1?'#38d98a':YEL;x.lineWidth=24;x.beginPath();x.moveTo(X,y0);x.lineTo(X,lerp(y0,y1,q));x.stroke();pill(q<1?'Pumpe an':'Pumpe aus: Luft reicht!',W/2,1390,q<1?k(t,c.bis+.1,.2):k(t,e,.2),{size:48,col:q<1?'#7ab4ff':'#38d98a'});});}],
// 14 Festgesaugt?
[c.kan-.05,(t,u)=>{zimmer();KU.set({open:1});const up=k(t,c.sie+.15,.55);sitz(t,up,t<c.sie?1:0);if(t>c.ein&&t<c.sie)sog(t,0,1,BLUE);dy=90;zo=1.5+.34*eio(up);const a=.20-.02*u;look([3.6*Math.sin(a),1.45,3.6*Math.cos(a)],[.02,.86,.1],34);
 F(()=>{T(t,c.kan,c.ein-.05,'FESTGESAUGT? 😱',430,220,'#ff7a5c');T(t,c.ein-.05,c.sie-.05,'IM TV MIT PUPPE GETESTET 📺',430,190);T(t,c.sie-.05,99,'SIE BLIEB NICHT KLEBEN! ✅',430,190,'#38d98a');pill('Test-Puppe',W/2,1400,t<c.sie?k(t,c.pup-.2,.2):0,{size:48});});}],
// 15 Im Flug fällt nichts raus
[c.aus-.05,(t,u)=>{flug(t);setClouds(t*11+70,{y:-3.0,spread:30,h:4.5,size:8});glas(.45);A.P.wR.visible=A.P.eR.visible=false;dy=110;zo=2.0;look([-4.6,.6,9.6],[-.25,-.05,0],32);F(()=>{T(t,c.aus,99,'IM FLUG FÄLLT NICHTS RAUS!',430,190,'#38d98a');const a=p2(A.plane.localToWorld(V(-1.92,-.16,0)));x.strokeStyle='#38d98a';x.lineWidth=12;const q=bo(k(t,c.aus+.3,.3));x.beginPath();x.arc(a[0],a[1],105*Math.max(0,q),0,TAU);x.stroke();pill('bleibt im Tank 🔒',cl(a[0],290,790),a[1]+190,k(t,c.aus+.4,.2),{size:48,col:'#38d98a'});});}],
// 16 Servicewagen
[c.erst-.05,(t,u)=>{boden(t);A.hide(['wR','eR']);const q=eo(k(t,c.erst+.1,c.leer-.35-c.erst)),X=lerp(-7.5,-1.32,q);wag.visible=true;wag.scale.setScalar(1.15);wag.position.set(X,0,1.06);wag.userData.set(X);wag.userData.lampe.visible=Math.sin(t*14)>0;schlauch.visible=t>c.leer-.3;if(t>c.leer-.1){const C=schlauch.geometry.parameters.path;P(i=>{const h=(t*.9+i/12)%1,p=C.getPointAt(h);return [p.x,p.y,p.z,.052*Math.sin(h*Math.PI),0xffe08a];},12);}dy=110;zo=1.5;look([-1.9,1.75,7.6],[-1.6,.78,.3],32);
 F(()=>{T(t,c.erst,c.last-.1,'ERST NACH DER LANDUNG …',430,190);T(t,c.last-.1,c.leer-.1,'KOMMT EIN LASTWAGEN 🚛',430,190,YEL);T(t,c.leer-.1,99,'UND PUMPT DEN TANK LEER',430,190,'#38d98a');});}],
// 17 Blaues Eis
[c.nur-.05,(t,u)=>{flug(t);setClouds(t*11+10,{y:-4.0,spread:30,h:4,size:8});A.plane.rotation.set(0,0,.03);A.hide(['wR','eR']);const g=eio(k(t,c.gef-.1,1.6));eis.visible=true;eis.position.set(-1.9,-.235,.07);eis.scale.setScalar(1.5);eis.userData.set(g);dy=90;const z=eio(k(t,c.nur+.5,1.3));zo=lerp(1.5,.78,z);look([lerp(1.5,-.6,z),lerp(.2,-1.0,z),lerp(9,6.6,z)],[lerp(-.4,-1.85,z),lerp(0,-.24,z),0],32);
 P(i=>{if(t<c.nur+.9||i>26)return null;const h=(t*.9+rnd(i))%1,v=A.plane.localToWorld(V(-1.85-.5*h+.06*rnd(i*3),-.36-.10*h-.05*rnd(i*5),.16));return [v.x,v.y,v.z,.016*(1-h),0x58c4ff];},27);
 F(()=>{T(t,c.nur,c.gef-.1,'GANZ SELTEN UNDICHT …',430,190);T(t,c.gef-.1,99,'BLAUES EIS! 🧊',430,240,'#7ad0ff');});}],
// 18 Frage
[c.geh-.05,(t,u)=>{zimmer();KU.set({});const s=Math.sin(t*10);man.visible=true;man.rotation.set(0,Math.PI,0);man.position.set(-.42,0,.15);man.userData.pose({hip:V(.03*s,.86+.02*Math.abs(s),-.25),lean:-.16,hL:V(-.05,.84,-.42),hR:V(.05,.80,-.42),fL:V(-.05,Math.max(0,.07*s),-.30),fR:V(.05,Math.max(0,-.07*s),-.30),nod:.10*s});dy=90;zo=1.62;look([.9,1.5,3.7],[-.08,.86,.05],34);
 F(()=>{big(t<c.oder-.05?'FLUGZEUG-KLO?':'ODER DURCHHALTEN?',W/2,430,200,t<c.oder-.05?k(t,c.geh,.2):k(t,c.oder-.05,.2),t<c.oder-.05?WHITE:YEL);pill('A: Ich gehe 🚽',290,1390,k(t,c.geh+.3,.25),{size:46,col:'#38d98a'});pill('B: Ich halte durch 😬',755,1390,k(t,c.oder+.1,.25),{size:42});pill('💬 Schreib’s in die Kommentare',W/2,1660,k(t,c.schr+.1,.3),{size:46});pill('+ Folgen',W/2,1765,k(t,c.schr+.8,.3),{size:42,col:WHITE});});}],
];}
function scene(t){A.reset();FM.transparent=false;FM.opacity=1;FM.depthWrite=true;for(let i=0;i<7;i++)A.P['f'+i].children.forEach(c=>c.visible=true);[A.plane,klo,kab,haus,tank,wag,eis,man,rohr,tropf,schlauch,...papier,pts,clouds,field].forEach(o=>o.visible=false);man.position.set(0,0,0);KU.set({});KU.pan.visible=true;KU.pan.position.set(.46,.92,-.33);
 S.background=HALLBG;S.environment=ENVH;S.environmentIntensity=.95;S.fog=fog;hall.visible=floor.visible=true;sun.color.set(0xfff4e2);sun.intensity=1.75;hemi.intensity=.55;hemi.groundColor.set(0x1a2230);lampI.intensity=0;shadowBox(4);dy=60;zo=1;fx=[];
 let i=0;while(i<SC.length-1&&t>=SC[i+1][0])i++;SC[i][1](t,t-SC[i][0]);hall.children.forEach(c=>{c.visible=c.position.distanceTo(cam.position)>9;});}
const bl=document.createElement('canvas');bl.width=135;bl.height=240;const bx=bl.getContext('2d');
window.render=t=>{scene(t);S.updateMatrixWorld(true);R.render(S,cam);x.globalAlpha=1;x.drawImage(gl,0,0);
 bx.filter='brightness(.62) contrast(3.2)';bx.drawImage(gl,0,0,135,240);x.save();x.globalCompositeOperation='lighter';x.globalAlpha=.12;x.filter='blur(16px)';x.drawImage(bl,0,0,W,H);x.restore();
 const v=x.createRadialGradient(W/2,H*.45,500,W/2,H*.45,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(2,6,16,.62)');x.fillStyle=v;x.fillRect(0,0,W,H);
 header(t);x.save();fx.forEach(f=>{x.save();f();x.restore();});x.restore();x.globalAlpha=1;caption(t);
 for(const [c] of SC){if(!c)continue;const a=Math.abs(t-c);if(a<.10){x.fillStyle=`rgba(255,240,214,${.5*(1-a/.10)})`;x.fillRect(0,0,W,H);}}};
window.ready=Promise.all([document.fonts.load('400 80px Anton'),document.fonts.load('900 80px Inter')]).then(()=>{return true;});window.ok=1;
