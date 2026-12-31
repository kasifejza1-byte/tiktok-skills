// „So wird ein Flugzeug gebaut“ – alle Szenen als reine Funktion der Zeit: render(t)
import {THREE,makePlane,makeBeluga,makeWing,M,box,cyl,grp,std,fp,CUTX,SEATX,ENG,ZT,bendAt,lerp,cl} from './plane.js';
import LAND from './land.js';
const W=1080,H=1920,cv=document.getElementById('c'),x=cv.getContext('2d');
const YEL='#F2B33D',WHITE='#fff',NAVY='#0b1830';
const k=(t,a,d)=>cl((t-a)/d),eo=t=>1-(1-t)**3,ei=t=>t**3,eio=t=>t<.5?4*t**3:1-(-2*t+2)**3/2,bo=t=>t<=0?0:t>=1?1:1+2.2*(t-1)**3+1.2*(t-1)**2;
const rnd=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s);};
const V=(a,b,c)=>new THREE.Vector3(a,b,c);
/* ---------- Renderer, Licht, Halle ---------- */
const gl=document.createElement('canvas');
const R=new THREE.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.0;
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
// Himmel (goldene Stunde), Wolken, Landebahn
const skyT=(()=>{const c=document.createElement('canvas');c.width=8;c.height=1024;const g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,1024);[[0,'#0b2c63'],[.30,'#2566ad'],[.52,'#7fb2dc'],[.66,'#f3cf9b'],[.76,'#f4a660'],[1,'#d98a5c']].forEach(a=>q.addColorStop(...a));g.fillStyle=q;g.fillRect(0,0,8,1024);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;})();
const puff=[0,1,2].map(n=>{const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d');for(let i=0;i<70;i++){const u=rnd(n*91+i),r=24+58*rnd(n*17+i*2.3)*(1-Math.abs(u-.5)*1.3),X=70+372*u,Y=165-85*rnd(n*7+i*5.1)*(1-Math.abs(u-.5)*1.6);const q=g.createRadialGradient(X,Y,0,X,Y,r);const w=Y<130?'255,250,242':'238,214,200';q.addColorStop(0,`rgba(${w},.42)`);q.addColorStop(1,`rgba(${w},0)`);g.fillStyle=q;g.fillRect(X-r,Y-r,2*r,2*r);}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;});
const clouds=G();for(let i=0;i<46;i++){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:puff[i%3],transparent:true,depthWrite:false,fog:false,toneMapped:false}));clouds.add(m);}
function setClouds(off,{y=-3,spread=26,h=5,size=7}={}){clouds.visible=true;clouds.children.forEach((m,i)=>{const L=70;m.position.set(((rnd(i*3.3)*L-off)%L+L)%L-L*.5,y-h*rnd(i*7.1),(rnd(i*5.7)-.5)*spread*2);const s=size*(.5+rnd(i*9.7));m.scale.set(s*1.9,s,1);m.material.opacity=.9;});}
const rwT=(()=>{const c=document.createElement('canvas');c.width=512;c.height=512;const g=c.getContext('2d');g.fillStyle='#4a5260';g.fillRect(0,0,512,512);for(let i=0;i<900;i++){g.fillStyle=`rgba(${rnd(i)>.5?'255,255,255':'0,0,0'},.04)`;g.fillRect(rnd(i+.2)*512,rnd(i+.7)*512,50*rnd(i),3);}g.fillStyle='#eef1f5';g.fillRect(90,248,250,16);g.fillRect(0,30,512,8);g.fillRect(0,474,512,8);const t=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;t.repeat.set(26,1);t.anisotropy=8;t.colorSpace=THREE.SRGBColorSpace;return t;})();
const field=G();{const gr=new THREE.Mesh(new THREE.PlaneGeometry(300,300),std(0x5d7a45,{roughness:.95}));gr.rotation.x=-Math.PI/2;gr.position.y=-.01;gr.receiveShadow=true;const rw=new THREE.Mesh(new THREE.PlaneGeometry(200,9),new THREE.MeshStandardMaterial({map:rwT,roughness:.8}));rw.rotation.x=-Math.PI/2;rw.receiveShadow=true;field.add(gr,rw);for(let i=-20;i<=20;i++)for(const z of[-4.8,4.8]){const l=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),new THREE.MeshBasicMaterial({color:0xffe9b0}));l.position.set(i*3,.07,z);field.add(l);}
 for(let i=0;i<36;i++){const q=sh2(new THREE.Mesh(new THREE.ConeGeometry(.7+rnd(i),2.2+1.6*rnd(i*3),9),std(0x2f5233,{roughness:.95})));q.position.set(-70+i*4+rnd(i*2)*3,1.2,-24-8*rnd(i*4));field.add(q);}}
function sh2(m){m.castShadow=true;return m;}
const apron=G();{const a=new THREE.Mesh(new THREE.PlaneGeometry(300,300),new THREE.MeshStandardMaterial({color:0x6d7684,roughness:.85}));a.rotation.x=-Math.PI/2;a.receiveShadow=true;apron.add(a);for(const z of[0]){apron.add(box(60,.01,.12,M.yel,0,.006,z,0));}for(let i=-4;i<=4;i++)apron.add(box(.10,.01,40,M.white,i*7,.005,0,0));}
const cam=new THREE.PerspectiveCamera(32,W/H,.1,200);
/* ---------- Objekte ---------- */
const A=makePlane();S.add(A.plane);const BE=makeBeluga();S.add(BE.b);
const FU=['f0','f1','f2','f3','f4','f5','f6'],WI=['wR','wL'],EN=['eR','eL'],GE=['gN','gR','gL'],TA=['fin','hR','hL'];
const jig=G();{for(const a of[2.2,1.15,.05,-1.0,-2.05]){jig.add(box(.16,.62,.9,M.blue,a,.31,0,.03),box(.17,.05,.92,M.yel,a,.60,0,.01));for(const z of[-.3,.3]){const q=box(.14,.30,.12,M.iron,a,.74,z,.02);q.rotation.x=z>0?-.5:.5;jig.add(q);}}jig.add(box(6.4,.08,1.3,std(0x33507f),0,.04,0,.02));}
const FY0=1.18; // Rumpfhöhe auf den Böcken
const rb=[],L1=1.25,L2=1.15,RS=.62;
function robot(px,pz){const o=std(0xf2b33d,{roughness:.38,metalness:.15}),d=M.dark,g=G();g.position.set(px,0,pz);g.scale.setScalar(RS);
 g.add(cyl(.40,.12,d,0,.06,0),cyl(.28,.34,o,0,.28,0,'y',.24));const tur=new THREE.Group();tur.position.y=.45;g.add(tur);tur.add(box(.46,.42,.44,o,0,.16,0,.07),cyl(.17,.56,d,0,.32,0,'z'));
 const a1=new THREE.Group();a1.position.y=.32;tur.add(a1);a1.add(box(L1+.12,.24,.22,o,L1/2,0,0,.09),cyl(.14,.44,d,L1,0,0,'z'),box(L1*.6,.06,.26,d,L1/2,.10,0,.02));
 const a2=new THREE.Group();a2.position.x=L1;a1.add(a2);a2.add(box(.42,.27,.27,o,.02,.04,0,.08),box(L2-.1,.17,.17,o,L2/2,0,0,.06),cyl(.085,.24,d,L2,0,0,'z'));
 const tl=new THREE.Group();tl.position.x=L2;a2.add(tl);tl.add(box(.16,.14,.14,d,.08,0,0,.03),cyl(.045,.24,M.copper,.24,0,0,'x',.02));
 const r={g,reach(p){const X=(p.x-px)/RS,Y=p.y/RS,Z=(p.z-pz)/RS;tur.rotation.y=Math.atan2(-Z,X);const u=Math.hypot(X,Z)-.30,v=Y-.77;const D=Math.min(Math.hypot(u,v),L1+L2-.02),al=Math.atan2(v,u),c1=Math.acos(cl((L1*L1+D*D-L2*L2)/(2*L1*D),-1,1)),th=al+c1,ex=Math.cos(th)*L1,ey=Math.sin(th)*L1,f=Math.atan2(v-ey,u-ex);a1.rotation.z=th;a2.rotation.z=f-th;tl.rotation.z=-f;}};rb.push(r);return r;}
robot(1.7,1.55);robot(-.5,1.55);robot(1.7,-1.55);robot(-.5,-1.55);
// Flügelwagen, Prüfstand, Bus, Drehscheibe, Kleinteile
const cart=[1,-1].map(s=>{const g=G();for(const z of[1.1,2.5])g.add(box(1.1,.10,.18,M.yel,-.05-.35*(z-1.1),.70,s*z,.03),box(.12,.62,.12,M.blue,-.05-.35*(z-1.1),.36,s*z,.02),box(.9,.08,.5,M.blue,-.05-.35*(z-1.1),.08,s*z,.03));g.add(box(.12,.08,1.6,M.blue,-.3,.10,s*1.8,.02));return g;});
const rig=G();{const b=std(0x2c6fd1,{roughness:.45,metalness:.3});for(const z of[-4.35,4.35])rig.add(box(.34,5.2,.34,b,-.9,2.6,z,.03),box(.36,.3,.36,M.yel,-.9,.9,z,.02));rig.add(box(.36,.36,9.05,b,-.9,5.1,0,.03));for(const z of[-3,-2,-1,1,2,3])rig.add(box(.30,.22,.22,M.yel,-.9,4.85,z,.03));}
const RZ=[1.0,1.6,2.2,2.8,3.3],ropes=[];for(const s of[1,-1])for(const z of RZ){const r=cyl(.013,1,M.yel,0,0,0,'y',.013,8),p=box(.16,.03,.07,M.dark,0,0,0,.01);S.add(r,p);ropes.push({r,p,z:z*s});}
const bus=G();{const red=std(0xd9241c,{roughness:.35}),gls=std(0x1a2a3c,{roughness:.15,metalness:.4});bus.add(box(.28,.44,1.22,red,0,.27,0,.035));for(const y of[.20,.38]){for(let i=0;i<6;i++)for(const s of[1,-1])bus.add(box(.01,.095,.165,gls,s*.139,y,-.47+i*.19,.0));bus.add(box(.22,.11,.012,gls,0,y,.608,0),box(.22,.11,.012,gls,0,y,-.608,0));}bus.add(box(.285,.02,1.225,M.white,0,.29,0,.0));for(const z of[-.38,.38])for(const s of[-1,1])bus.add(cyl(.055,.04,M.rubber,s*.125,.055,z,'x'));}
const shelf=new THREE.Mesh(new THREE.BoxGeometry(.5,.012,1.7),new THREE.MeshBasicMaterial({color:0xf2b33d,transparent:true,opacity:.85}));S.add(shelf);
const disc=G();disc.add(cyl(4.3,.10,std(0x1b2c4c,{roughness:.3,metalness:.5}),0,.0,0,'y',4.3,96));{const r=new THREE.Mesh(new THREE.TorusGeometry(4.26,.03,8,120),new THREE.MeshBasicMaterial({color:0xf2b33d}));r.rotation.x=Math.PI/2;r.position.y=.05;disc.add(r);}
const NB=900,bitsG=[new THREE.CylinderGeometry(.022,.022,.05,6),new THREE.BoxGeometry(.05,.05,.02),new THREE.TorusGeometry(.028,.010,6,12)],bits=bitsG.map((g,i)=>{const m=new THREE.InstancedMesh(g,[M.gold,M.alu,M.copper][i],NB/3);m.frustumCulled=false;S.add(m);return m;});
const wingB=(()=>{const g=new THREE.Group(),u={uP:{value:9},uCut:{value:9},uStress:{value:0}},w=makeWing(1,u);w.rotation.set(0,1.959,0);w.position.set(-1.75,0,.417);const h=new THREE.Group();h.add(w);h.scale.setScalar(1.08);g.add(h);g.add(box(4.3,.10,.5,M.yel,.35,-.42,0,.02));for(const a of[-1.2,.4,2.0])g.add(box(.12,.34,.36,M.blue,a,-.28,0,.02));S.add(g);return g;})();
const loader=G();{loader.add(box(5.0,.14,1.3,M.blue,0,-.07,0,.03),box(5.02,.05,1.32,M.yel,0,-.02,0,.01));for(const a of[-1.8,1.8])for(const z of[-.5,.5])loader.add(cyl(.05,1.8,M.alu,a,-.95,z));loader.add(box(4.6,.16,1.1,M.blue,0,-1.65,0,.03));}
// Erde
const EARTH=(()=>{const c=document.createElement('canvas');c.width=4096;c.height=2048;const g=c.getContext('2d');const q=g.createLinearGradient(0,0,0,2048);q.addColorStop(0,'#cfe4f5');q.addColorStop(.12,'#2b72c4');q.addColorStop(.5,'#1557ad');q.addColorStop(.9,'#2b72c4');q.addColorStop(1,'#e6f0f8');g.fillStyle=q;g.fillRect(0,0,4096,2048);
 g.fillStyle='#4f9e57';g.strokeStyle='#cfe7b0';g.lineWidth=4;g.lineJoin='round';for(const p of LAND){g.beginPath();p.forEach(([a,b],i)=>{const X=(a+180)/360*4096,Y=(90-b)/180*2048;i?g.lineTo(X,Y):g.moveTo(X,Y);});g.closePath();g.fill();g.stroke();}
 g.save();g.globalCompositeOperation='source-atop';for(const [a,b,rx,ry,o] of[[15,22,34,10,.8],[48,24,16,9,.8],[134,-25,16,8,.7],[-112,34,9,7,.5],[85,42,18,6,.45]]){const X=(a+180)/360*4096,Y=(90-b)/180*2048;g.save();g.translate(X,Y);g.scale(rx,ry);const r=g.createRadialGradient(0,0,0,0,0,11);r.addColorStop(0,`rgba(226,196,120,${o})`);r.addColorStop(1,'rgba(226,196,120,0)');g.fillStyle=r;g.beginPath();g.arc(0,0,11,0,7);g.restore();}g.restore();
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const m=new THREE.Mesh(new THREE.SphereGeometry(2,96,64),new THREE.MeshStandardMaterial({map:t,roughness:.6,metalness:.05}));const o=G();o.add(m);
 const at=new THREE.Mesh(new THREE.SphereGeometry(2.13,64,48),new THREE.ShaderMaterial({transparent:true,side:THREE.BackSide,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:'varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 n;void main(){float a=pow(clamp(-n.z*2.2,0.,1.),1.6);gl_FragColor=vec4(.35,.65,1.,a*.75);}'}));o.add(at);return o;})();
const ll=(lat,lon,r=2)=>{const p=(90-lat)*Math.PI/180,q=(lon+180)*Math.PI/180;return V(-r*Math.sin(p)*Math.cos(q),r*Math.cos(p),r*Math.sin(p)*Math.sin(q));};
const HOME=ll(48.2,14),GO=[['NEW YORK',40.7,-74],['DUBAI',25.2,55.3],['RIO',-22.9,-43.2],['KAPSTADT',-33.9,18.4],['MALEDIVEN',3.2,73.2]].map(([n,a,b],i)=>{const p=ll(a,b),pts=[];for(let j=0;j<=60;j++){const u=j/60,v=HOME.clone().lerp(p,u).normalize().multiplyScalar(2+.55*Math.sin(Math.PI*u)*HOME.distanceTo(p)/3);pts.push(v);}
 const c=new THREE.CatmullRomCurve3(pts),m=new THREE.Mesh(new THREE.TubeGeometry(c,80,.016,8),new THREE.MeshBasicMaterial({color:0xf2b33d,toneMapped:false}));EARTH.add(m);const d=new THREE.Mesh(new THREE.SphereGeometry(.05,16,12),new THREE.MeshBasicMaterial({color:0xffffff,toneMapped:false}));d.position.copy(p);EARTH.add(d);return {n,p,c,m,d,i};});
const starB=(()=>{const c=document.createElement('canvas');c.width=1080;c.height=1920;const g=c.getContext('2d');const q=g.createRadialGradient(540,1000,100,540,1000,1300);q.addColorStop(0,'#17386e');q.addColorStop(1,'#050b1c');g.fillStyle=q;g.fillRect(0,0,1080,1920);for(let i=0;i<260;i++){g.fillStyle=`rgba(255,255,255,${.2+.7*rnd(i)})`;g.beginPath();g.arc(rnd(i*2.1)*1080,rnd(i*3.7)*1920,.8+1.6*rnd(i*5),0,7);g.fill();}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;})();
const SETS=[jig,...rb.map(r=>r.g),...cart,rig,bus,shelf,disc,...bits,wingB,loader,EARTH,BE.b,clouds,field,apron,...ropes.flatMap(o=>[o.r,o.p])];
/* ---------- 2D-Bausteine (wie im Auto-Video) ---------- */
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
const STEP=[['RUMPF',8.55],['TRANSPORT',14.95],['FLÜGEL',24.45],['TEST',30.9],['MONTAGE',43.7]];
function header(t){const g=x.createLinearGradient(0,0,0,430);const day=(t>=14.95&&t<24.45)||(t>=52.65&&t<59.98);g.addColorStop(0,'rgba(6,13,30,.88)');if(day)g.addColorStop(.72,'rgba(6,13,30,.62)');g.addColorStop(1,'rgba(6,13,30,0)');x.fillStyle=g;x.fillRect(0,0,W,430);
 txt('SO WIRD EIN FLUGZEUG GEBAUT',W/2,168,40,'#e4ecf8',800);txt('Zahlen: Airbus (A320, A350) · gerundet, vereinfacht dargestellt',W/2,212,23,'#b3c3de',600);
 if(t>8.5&&t<52.65){let cur=0;STEP.forEach((s,i)=>{if(t>=s[1])cur=i;});const x0=150,dx=195;x.lineWidth=6;STEP.forEach((s,i)=>{const X=x0+i*dx;if(i<4){x.strokeStyle=i<cur?YEL:'rgba(255,255,255,.22)';x.beginPath();x.moveTo(X+26,272);x.lineTo(X+dx-26,272);x.stroke();}
   x.fillStyle=i<=cur?YEL:'#2b3d60';x.beginPath();x.arc(X,272,i===cur?25+2*Math.sin(t*5):21,0,7);x.fill();txt(i<cur?'✓':String(i+1),X,274,24,i<=cur?NAVY:'#a9b8d2',900);txt(s[0],X,318,21,i===cur?YEL:'#c3cfe4',800);});}}
const num=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g,'.');
/* ---------- Szenen ---------- */
const look=(p,t,f=32)=>{cam.fov=f;cam.position.set(...p);cam.lookAt(...t);cam.updateProjectionMatrix();cam.updateMatrixWorld();};
const orb=(a,r,y)=>[Math.cos(a)*r,y,Math.sin(a)*r];
const EXP={f0:[1.35,.5,0],f1:[.85,.62,0],f2:[.42,.72,0],f3:[0,.78,0],f4:[-.42,.72,0],f5:[-.85,.62,0],f6:[-1.35,.5,0],bauch:[0,-.35,0],wR:[.1,-.05,.75],wL:[.1,-.05,-.75],eR:[.75,-.75,.35],eL:[.75,-.75,-.35],fin:[-1.35,1.75,0],hR:[-1.5,.75,.6],hL:[-1.5,.75,-.6],gN:[.9,-.85,0],gR:[0,-1.0,.25],gL:[0,-1.0,-.25],sitze:[0,2.0,0]};
const m4=new THREE.Matrix4(),qq=new THREE.Quaternion(),ee=new THREE.Euler(),one=V(1,1,1);
function setBits(t,f){bits.forEach((m,b)=>{m.visible=true;for(let i=0;i<NB/3;i++){const n=i*3+b,a=rnd(n*1.3)*6.283,r=1.6+3.4*rnd(n*2.7),y=.4+5.6*rnd(n*4.1),tx=(rnd(n*6.1)-.5)*6.4,g=eio(cl(f*1.5-.5*rnd(n*8.3)));const X=lerp(Math.cos(a+t*.12)*r,tx,g),Y=lerp(y+.08*Math.sin(t*1.5+n),2.1,g),Z=lerp(Math.sin(a+t*.12)*r,(rnd(n*3.9)-.5)*.5,g);
  ee.set(t*.8+n,t*.6+n*2,n);qq.setFromEuler(ee);m4.compose(V(X,Y,Z),qq,g>.985?V(0,0,0):one);m.setMatrixAt(i,m4);}m.instanceMatrix.needsUpdate=true;});}
let fx=[];
const RIV=[];for(let i=0;i<30;i++){const r=i%4,side=r<2?1:-1,c=r%2===0?[2,1][Math.floor(rnd(i*3.1)*2)]:[4,3][Math.floor(rnd(i*2.7)*2)],th=lerp(1.25,2.3,rnd(i*1.9)),p=fp(CUTX[c],th);RIV.push({r,t:13.42+i*.05,p:V(p[0],p[1]+FY0,p[2]*side)});}
function rivTarget(r,t){const L=RIV.filter(w=>w.r===r),g=rb[r].g.position,rest=V(g.x*.98,1.75,g.z*.80);let a={t:12.6,p:rest},b=null;for(const w of L){if(w.t<=t)a=w;else{b=w;break;}}if(!b)b={t:a.t+.7,p:rest};const f=eio(cl((t-a.t-.05)/Math.max(.05,b.t-a.t-.05)));const p=a.p.clone().lerp(b.p,f);p.z+=Math.sign(g.z)*(.05+.10*Math.sin(Math.PI*f));return p;}
function outside(){S.background=skyT;S.environment=ENVS;S.environmentIntensity=.8;hall.visible=floor.visible=false;S.fog=null;sun.color.set(0xffe2b8);sun.intensity=2.6;hemi.intensity=.7;hemi.groundColor.set(0x8a7a68);}
function shadowBox(s){const c=sun.shadow.camera;if(c.right!==s){c.left=c.bottom=-s;c.right=c.top=s;c.updateProjectionMatrix();}}
const conf=(t0,t)=>{const c=['#F2B33D','#ffffff','#2fd07a','#4c8dff'];for(let i=0;i<54;i++){const a=t-t0-rnd(i)*.2;if(a<0||a>2)continue;const X=W/2+(rnd(i*2.2)-.5)*1100*Math.min(1,a*1.6+.15),Y=880-820*a*(.5+rnd(i*3.3))+560*a*a;x.save();x.globalAlpha=cl(1.8-a);x.translate(X,Y);x.rotate(t*5+i);x.fillStyle=c[i%4];x.fillRect(-9,-15,18,30);x.restore();}};
function scene(t){
 A.reset();SETS.forEach(s=>s.visible=false);S.background=HALLBG;S.environment=ENVH;S.environmentIntensity=.95;S.fog=fog;hall.visible=floor.visible=true;sun.color.set(0xfff4e2);sun.intensity=1.75;hemi.intensity=.55;hemi.groundColor.set(0x1a2230);sun.position.set(5,14,7);sun.target.position.set(0,0,0);shadowBox(7);A.spin(t*3);fx=[];
 if(t<8.55){ // ---- 1 Hook: alles schwebt, setzt sich zusammen, hebt ab
  const e=t<4.15?lerp(.6,1,eo(k(t,0,.9))):1-eio(k(t,4.2,1.35));for(const n in EXP){const [a,b,c]=EXP[n];A.off(n,a*e,b*e+.03*Math.sin(t*1.7+n.length+n.charCodeAt(1))*e,c*e);}
  A.P.fin.visible=true;disc.visible=true;const up=eio(k(t,5.75,1.5));A.plane.position.y=lerp(lerp(.79,2.0,e),2.35,up);A.plane.rotation.order='YZX';A.plane.rotation.y=-.10-t*.075;A.plane.rotation.z=.22*up;A.plane.rotation.x=.07*Math.sin(t*1.4)*up;A.bend(.22*up);A.spin(t*(3+22*up));if(t<5.7)setBits(t,k(t,4.0,1.5));
  const z=eio(k(t,4.2,1.6));look(orb(.66,lerp(22.5,19.4,z),lerp(6.6,3.4,z)),[0,lerp(2.55,1.9,z),0],32);
  fx.push(()=>{const p=k(t,1.35,.3);if(t<4.6&&p>0){big(num(340000*eo(k(t,1.4,1.5))),W/2,440,190,p,YEL);sub('TEILE',W/2,570,54);}if(t>5.95&&t<8.55){big('HEBT AB!',W/2,440,170,k(t,6.0,.25),WHITE);if(t>6.85)big('WIE?',W/2,625,140,k(t,6.88,.25),YEL);}});
 }else if(t<14.95){ // ---- 2 Rumpf
  jig.visible=true;A.only(FU);A.uni.uP.value=9;A.plane.position.y=FY0;rb.forEach(r=>r.g.visible=true);
  FU.forEach((n,i)=>{const s=8.6+[.9,.45,.1,0,.1,.45,.9][i]*1.6,q=eo(k(t,s,.8)),gap=[.95,.62,.30,0,-.30,-.62,-.95][i]*(1-eio(k(t,12.1,.95)));A.off(n,gap+(i<3?1:i>3?-1:0)*3.2*(1-q),(1-q)*(i===3?3:1.6),0);if(t<s)A.P[n].visible=false;});
  rb.forEach((r,i)=>r.reach(rivTarget(i,t)));
  const g=k(t,8.55,6.4);look(orb(lerp(.62,.88,g),lerp(17.4,15.6,g),lerp(4.6,3.8,g)),[.15,1.35,0],32);
  fx.push(()=>{if(t>9.9&&t<11.9)pill('DER RUMPF',W/2,460,k(t,9.93,.3),{size:56});if(t>11.5&&t<12.05){}if(t>12.1&&t<13.5)big('ZUSAMMEN!',W/2,470,165,k(t,12.15,.25),WHITE);RIV.forEach((w,i)=>sparks(w.p,t-w.t,i*77,16,.55));if(t>13.55)big('VERNIETET',W/2,470,175,k(t,13.6,.22),YEL);});
 }else if(t<24.45){ // ---- 3 Beluga
  outside();A.plane.visible=false;BE.b.visible=true;const land=t>=22.35;BE.door.rotation.z=land?1.25*eio(k(t,22.4,.65)):0;BE.fans.forEach(f=>f.rotation.x=t*24);
  if(!land){BE.gear.visible=false;setClouds(t*9,{y:-3,spread:30,h:4,size:8});BE.b.position.set(0,.12*Math.sin(t*1.3),0);BE.b.rotation.set(.05*Math.sin(t*.9),0,.03);sun.position.set(8,12,9);shadowBox(8);
   const g=k(t,14.95,7.4),z=eio(k(t,19.3,2.2));look(orb(lerp(.50,.70,g),lerp(27,20.5,z),lerp(.4,2.8,g)),[lerp(-.2,1.2,z),.35,0],32);}
  else{BE.gear.visible=true;apron.visible=true;setClouds(20,{y:14,spread:60,h:6,size:12});clouds.children.forEach(c=>{if(c.position.x>-22)c.visible=false;else c.visible=true;});BE.b.position.set(-1.5,1.22,0);BE.b.rotation.set(0,0,0);loader.visible=wingB.visible=true;const q=eio(k(t,22.75,1.5));loader.position.set(4.7,1.22+.50-.03,0);wingB.position.set(lerp(4.2,-1.7,q),1.22+.50+.47,0);sun.position.set(12,12,8);shadowBox(9);
   look(orb(lerp(.62,.52,k(t,22.35,2.1)),18.5,5.4),[1.3,1.9,0],32);}
  if(!land)clouds.children.forEach(c=>c.visible=true);
  fx.push(()=>{if(t>15.45&&t<16.6)big('VERRÜCKT:',W/2,455,175,k(t,15.48,.25),YEL);if(t>17.0&&t<19.5){pill('FLUGZEUGTEILE',W/2,440,k(t,17.03,.3),{size:50});if(t>18.6)pill('FLIEGEN IM FLUGZEUG',W/2,555,k(t,18.62,.3),{size:50,col:'#fff'});}
   if(t>20.5&&t<22.35){big('BELUGA',W/2,470,215,k(t,20.55,.25),WHITE);if(t>21.2)pill('WIE DER WAL 🐋',W/2,640,k(t,21.28,.25),{size:50});}
   if(t>22.6)big(t>23.35?'GANZE FLÜGEL!':'HAPS!',W/2,470,t>23.35?160:210,k(t,t>23.35?23.38:22.64,.22),YEL);});
 }else if(t<30.9){ // ---- 4 Flügel an den Rumpf
  jig.visible=true;A.only([...FU,...WI]);A.uni.uP.value=9;A.plane.position.y=FY0;const d=t<28.5?lerp(2.4,.42,eio(k(t,24.6,3.7))):lerp(.42,0,eio(k(t,28.55,1.4)));const snap=k(t,29.97,.18);
  A.off('wR',0,0,d);A.off('wL',0,0,-d);cart.forEach((c,i)=>{c.visible=true;c.position.z=(i?-1:1)*d;});
  const g=k(t,24.45,6.45),z=eio(k(t,27.6,1.6));look(orb(lerp(.36,.52,g),lerp(21.5,15.2,z),lerp(5.6,4.4,z)),[.15,lerp(1.35,1.2,z),lerp(0,.35,z)],32);
  fx.push(()=>{if(t>25.5&&t<27.35)pill('WICHTIGSTER MOMENT',W/2,460,k(t,25.57,.3),{size:52});
   if(t>27.5){const mm=Math.max(0,d*5000);const hit=t>29.95;big(hit?'SITZT!':num(Math.max(1,mm))+' MM',W/2,470,hit?215:180,hit?k(t,29.97,.2):k(t,27.55,.25),hit?'#2fd07a':YEL);if(!hit)sub('ABSTAND',W/2,592,46);
    if(hit){for(const s of[1])for(let i=0;i<4;i++)sparks(V(.9-i*.42,FY0-.17,.42*s),t-29.97,i*61,18,.7);}}});
 }else if(t<43.7){ // ---- 5 Biegetest
  A.only([...FU,...WI,'bauch',...TA]);A.uni.uP.value=9;A.plane.position.y=1.75;rig.visible=true;jig.visible=true;jig.position.y=.57;
  const trem=t>38.3&&t<42.4?.012*Math.sin(t*38)*(1-k(t,42,.4)):0,b=.68*(eio(k(t,35.4,3.1)))+trem;A.bend(b);A.uni.uStress.value=.001+eio(k(t,34.1,4.2))*(.97+.03*Math.sin(t*6));
  ropes.forEach(o=>{const s=(Math.abs(o.z)-.22)/(ZT-.22),xw=1.0-1.82*s-.32,yw=1.75-.21+.33*s+bendAt(o.z,b)+.05,a=V(xw,yw,o.z),e=V(-.9,4.75,o.z*.96);o.r.visible=o.p.visible=true;o.p.position.copy(a);const l=a.distanceTo(e);o.r.position.copy(a).lerp(e,.5);o.r.scale.y=l;o.r.quaternion.setFromUnitVectors(V(0,1,0),e.clone().sub(a).normalize());});
  const z=eio(k(t,36.6,1.9)),out=eio(k(t,42.15,1.1)),q=z*(1-out);look([lerp(21.5,15.5,q),lerp(4.2,2.9,q),lerp(5.5,-1.2,q)],[0,lerp(2.35,2.35,q),lerp(0,-2.35,q)],32);
  const y0=1.75+.12+.17; // Flügelspitze unbelastet
  const bp_=k(t,40.4,.35);bus.visible=bp_>0;bus.position.set(.35,1.75+.12+lerp(1.5,0,bo(bp_)),-3.12);bus.scale.setScalar(1);shelf.visible=t>38.2;shelf.position.set(.3,1.75+.105,-3.2);
  fx.push(()=>{if(t>31.1&&t<33)big('HALTEN DIE?',W/2,470,175,k(t,31.15,.25),WHITE);if(t>33.05&&t<35.05)pill('TESTFLUGZEUG',W/2,460,k(t,33.08,.3),{size:54});
   if(t>35.1&&t<42.4){const m=b/.68*5.2;big(t>37.55?'> 5 METER':m.toFixed(1).replace('.',',')+' M',W/2,470,185,k(t,35.4,.25),YEL);
    if(t>38.2){const tip=V(-1.05,y0+bendAt(3.66,b)+.02,-3.95),bs=V(-1.05,1.87,-3.95),[a1,b1]=proj(tip),[a2,b2]=proj(bs),X=Math.min(W-62,Math.max(a1,a2)),p=eo(k(t,38.25,.4));x.strokeStyle='#fff';x.fillStyle='#fff';x.lineWidth=8;const yy=lerp(b2,b1,p);x.beginPath();x.moveTo(X,b2);x.lineTo(X,yy);x.stroke();for(const [y,s] of[[b2,-1],[yy,1]]){x.beginPath();x.moveTo(X,y-s*2);x.lineTo(X-17,y+s*24);x.lineTo(X+17,y+s*24);x.fill();}}
    if(t>40.45)pill('BUS PASST DRUNTER',W/2,635,k(t,40.5,.3),{size:46,col:'#fff'});}
   if(t>42.4){big('HÄLT!',W/2,470,230,k(t,42.5,.22),'#2fd07a');conf(42.5,t);}});
 }else if(t<52.65){ // ---- 6 Montage
  const base=lerp(FY0+.05,.74,eio(k(t,47.55,.5)));A.plane.position.y=base;jig.visible=t<47.9;jig.position.y=-1.1*eio(k(t,47.35,.45));
  const inn=(n,s,a,b,c,d=.5)=>{const p=k(t,s,d);if(p<=0){A.P[n].visible=false;return;}const q=1-eo(p);A.off(n,a*q,b*q,c*q);};
  inn('fin',45.3,-.6,3.2,0);inn('hR',45.55,-.3,.3,2.6);inn('hL',45.55,-.3,.3,-2.6);inn('gN',47.0,.6,-1.6,0,.45);inn('gR',47.08,0,-1.6,.5,.45);inn('gL',47.08,0,-1.6,-.5,.45);inn('eR',48.4,3.4,-.2,.3,.55);inn('eL',48.4,3.4,-.2,-.3,.55);A.bend(.02);A.spin(eo(k(t,48.4,2))*20);
  const op=eio(k(t,49.72,.35))*(1-eio(k(t,50.95,.35)));A.uni.uCut.value=op>0?lerp(.42,-.02,op):9;
  A.P.sitze.visible=t>49.8;A.P.sitze.userData.set(r=>{const q=k(t,49.88+r*.018,.35);return q<=0?null:2.2*(1-eo(q));});
  const pw=lerp(4.3,-4.3,eio(k(t,51.2,1.05)));A.uni.uP.value=pw;
  const g=k(t,43.7,9);const s=op;look(orb(lerp(.50,.76,g),lerp(20.4,19.4,g)-3.2*s,lerp(4.0,5.0,g)+5.0*s),[0,lerp(1.45,1.35,g)-.2*s,0],32);
  fx.push(()=>{const P=[['LEITWERK',45.33],['FAHRWERK',47.0],['TRIEBWERKE',48.4],['SITZE',49.92],['FARBE',51.27]];if(t>44.4&&t<45.3)big('JETZT SCHNELL!',W/2,470,150,k(t,44.45,.25),WHITE);P.forEach(([n,a],i)=>{if(t>a-.05&&t<(P[i+1]?.[1]??99)-.05)big(n,W/2,470,175,k(t,a,.22),YEL);});
   P.forEach(([n,a],i)=>{const X=240+i*150;x.fillStyle=t>a?'#2fd07a':'rgba(255,255,255,.18)';x.beginPath();x.arc(X,618,27*(t>a?bo(k(t,a,.25)):1),0,7);x.fill();if(t>a)txt('✓',X,621,32,'#fff');});
   if(t>51.22&&t<52.25)for(let i=0;i<44;i++){const ph=(t*2.6+rnd(i))%1,a=rnd(i*3)*6.283,v=V(pw+(rnd(i*9)-.5)*.3,base+Math.sin(a)*(.45+.7*ph),Math.cos(a)*(.6+2.4*rnd(i*5)));const [X,Y]=proj(v),r=20+50*ph,q=x.createRadialGradient(X,Y,0,X,Y,r);q.addColorStop(0,i%3?'rgba(245,248,252,.5)':'rgba(60,120,255,.5)');q.addColorStop(1,'rgba(255,255,255,0)');x.globalAlpha=(1-ph)*.7;x.fillStyle=q;x.fillRect(X-r,Y-r,2*r,2*r);}x.globalAlpha=1;});
 }else if(t<56){ // ---- 7 Start
  outside();field.visible=true;setClouds(10,{y:9,spread:45,h:5,size:6});clouds.children.forEach(c=>c.visible=c.position.x<-14);const u=t-52.65,px=-9+6.0*u+.9*u*u,r=k(t,53.75,.7),cl_=Math.max(0,t-53.95);const pitch=.24*eio(r),y=.74+1.25*cl_*cl_*1.05;A.plane.rotation.order='YZX';A.plane.position.set(px,y+Math.sin(pitch)*.4*(cl_>0?1:r),0);A.plane.rotation.z=pitch;A.bend(.10+.32*eio(k(t,53.6,1)));A.spin(t*40);
  A.P.gN.userData.wheels.concat(A.P.gR.userData.wheels,A.P.gL.userData.wheels).forEach(w=>w.rotation.z=-px/.12);const up=eio(k(t,55.0,.7));for(const n of['gN','gR','gL'])A.off(n,0,.5*up,0);if(up>.98)A.hide(['gN','gR','gL']);
  sun.position.set(px+7,13,8);sun.target.position.set(px,0,0);shadowBox(8);const g=k(t,52.65,3.35);look([px+lerp(15.5,13.5,g),lerp(1.1,.75,g),lerp(9.5,8.5,g)],[px+.2,lerp(1.4,y+.5,.8),0],lerp(36,38,g));
  fx.push(()=>{if(t>53.5)big('START!',W/2,470,230,k(t,53.6,.2),YEL);});
 }else if(t<59.98){ // ---- 8 Ein Jahr
  outside();setClouds(t*11,{y:-2.6,spread:30,h:4.5,size:8});clouds.children.forEach(c=>c.visible=true);A.hide(['gN','gR','gL']);A.bend(.36);A.spin(t*40);A.plane.position.set(0,.10*Math.sin(t*1.5),0);A.plane.rotation.set(.12*Math.sin(t*.9),0,.05);sun.position.set(8,12,9);
  const g=k(t,56,4);look(orb(lerp(.80,.52,g),lerp(20,21.5,g),lerp(3.2,1.6,g)),[0,.95,0],32);
  fx.push(()=>{const q=eo(k(t,56.05,.35)),MN=['JAN','FEB','MÄR','APR','MAI','JUN','JUL','AUG','SEP','OKT','NOV','DEZ'];x.save();x.globalAlpha=q;MN.forEach((m,i)=>{const X=150+(i%6)*156,Y=412+(i>5?96:0),s=56.35+i*.21,on=t>s,p=on?1+.18*(1-k(t,s,.25)):1;x.save();x.translate(X,Y);x.scale(p,p);x.fillStyle=on?YEL:'rgba(10,24,54,.62)';rr(-69,-40,138,80,18);x.fill();txt(m,0,3,38,on?NAVY:'#c7d5ec',900);x.restore();});x.restore();if(t>58.5)big('≈ 1 JAHR',W/2,670,190,k(t,58.6,.25),WHITE);});
 }else{ // ---- 9 Wohin?
  S.background=starB;S.fog=null;hall.visible=floor.visible=false;EARTH.visible=true;EARTH.rotation.order='XYZ';const u=t-60;EARTH.rotation.set(.42,lerp(-1.75,-1.05,0)+u*-.07,0);EARTH.position.set(0,0,0);sun.position.set(4,6,9);sun.intensity=2.4;hemi.intensity=1.1;hemi.groundColor.set(0x3a5a90);S.environmentIntensity=.6;
  look([0,.15,15.6],[0,.10,0],32);EARTH.updateMatrixWorld(true);let act=0;GO.forEach((o,i)=>{const s=60.35+i*.62,p=eio(k(t,s,.6));o.m.visible=p>0;o.m.geometry.setDrawRange(0,Math.floor(80*p)*48);o.d.visible=p>.95;if(t>=s)act=i;});
  const o=GO[act],s0=60.35+act*.62,p=act===4?eio(k(t,s0,1.1)):eio(k(t,s0,.6)),c0=o.c.getPoint(cl(p,.001,.985)),c1=o.c.getPoint(cl(p+.012,.002,.999)),c_=EARTH.localToWorld(c0.clone()),d_=EARTH.localToWorld(c1.clone()).sub(c_).normalize(),upv=c_.clone().normalize(),zz=d_.clone().cross(upv).normalize(),yy=zz.clone().cross(d_).normalize();A.hide(['gN','gR','gL']);m4.makeBasis(d_,yy,zz);A.plane.rotation.order='XYZ';A.plane.quaternion.setFromRotationMatrix(m4);A.plane.scale.setScalar(.098);A.plane.position.copy(c_).addScaledVector(upv,.07);A.bend(.3);
  fx.push(()=>{big('WOHIN ZUERST?',W/2,440,170,k(t,60.4,.3),YEL);GO.forEach((g_,i)=>{const w=EARTH.localToWorld(g_.p.clone());if(w.z>.25){const [a,b]=proj(w);pill(g_.n,cl(a,150,W-150),b+52,k(t,60.9+i*.62,.25),{size:34,col:'#fff'});}});if(t>62.55){pill('💬 Schreib’s in die Kommentare',W/2,1545,k(t,62.6,.3),{size:42});pill('+ Folgen',W/2,1650,k(t,62.9,.3),{size:40,col:'#fff'});}});
 }
 if(t<30.9||t>=43.7){if(!(t>=43.7&&t<47.9))jig.position.y=0;}}
const CUTS=[8.55,14.95,22.35,24.45,30.9,43.7,52.65,56,59.98];
const bl=document.createElement('canvas');bl.width=135;bl.height=240;const bx=bl.getContext('2d');
window.render=t=>{scene(t);S.updateMatrixWorld(true);R.render(S,cam);x.globalAlpha=1;x.drawImage(gl,0,0);
 bx.filter='brightness(.62) contrast(3.2)';bx.drawImage(gl,0,0,135,240);x.save();x.globalCompositeOperation='lighter';x.globalAlpha=(t>=14.95&&t<24.45)||(t>=52.65&&t<59.98)?.04:.11;x.filter='blur(16px)';x.drawImage(bl,0,0,W,H);x.restore();
 const v=x.createRadialGradient(W/2,H*.45,500,W/2,H*.45,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(2,6,16,.62)');x.fillStyle=v;x.fillRect(0,0,W,H);
 header(t);x.save();fx.forEach(f=>f());x.restore();x.globalAlpha=1;caption(t);
 for(const c of CUTS){const a=Math.abs(t-c);if(a<.12){x.fillStyle=`rgba(255,240,214,${.7*(1-a/.12)})`;x.fillRect(0,0,W,H);}}};
window.ready=Promise.all([document.fonts.load('400 80px Anton'),document.fonts.load('900 80px Inter')]).then(()=>true);window.ok=1;
