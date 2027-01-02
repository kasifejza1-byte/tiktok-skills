// „Warum hebt das Flugzeug vom Laufband ab?“ – alle Szenen als reine Funktion der Zeit, Startzeiten hängen an den gesprochenen Wörtern
import {makePlane,ENG} from "./plane.js";
import {THREE,M,makeMan,makeArrow} from "./cabin.js";
import {box,cyl,std,lerp,cl} from "./plane.js";
import {makeCar} from "./car.js";
import {makeBand,makeKlein,makeSkates,TOP} from "./band.js";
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
const A=makePlane();S.add(A.plane);const C1=makeCar(0xc90f0a);S.add(C1.car);const man=AD(makeMan()),SK=makeSkates(),band=AD(makeBand()),lang=AD(makeBand(46)),klein=AD(makeKlein());man.add(SK.l,SK.r);
const plane2=AD(box(1,.02,3.4,std(0x2a6fd6,{roughness:.9,metalness:0}),0,.02,0,0)),str=AD(new THREE.Group());for(let i=0;i<14;i++)str.add(box(.5,.024,3.4,std(0xf2f5f9,{roughness:.9,metalness:0}),0,.02,0,0));
const post=AD(new THREE.Group());post.add(box(.22,2.5,.22,M.blue||std(0x1f6fe0),0,1.25,0,.03),box(.5,.12,.5,M.yel,0,2.5,0,.03));
const ROPE=AD(cyl(.028,1,M.yel,0,0,0,'y',.028,10));const setRope=(a,b)=>{const d=b.clone().sub(a),l=d.length();ROPE.visible=true;ROPE.position.copy(a).addScaledVector(d,.5);ROPE.scale.set(1,l,1);ROPE.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());};
const ND=420,dots=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshBasicMaterial({color:0x6fd0ff,transparent:true,opacity:.85}),ND);dots.frustumCulled=false;S.add(dots);const m4=new THREE.Matrix4();
const setDots=f=>{dots.visible=true;for(let i=0;i<ND;i++){const q=f(i)||[0,0,0,0];m4.makeScale(q[3],q[3],q[3]);m4.setPosition(q[0],q[1],q[2]);dots.setMatrixAt(i,m4);}dots.instanceMatrix.needsUpdate=true;};
const OBJ=[man,band,lang,klein,plane2,str,post,ROPE,C1.car,field,dots];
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
const p2=v=>proj(v).slice(0,2),endOf=(w,n=0)=>WORDS.filter(o=>o.w===w)[n].e;
const tuch=(t,w,f=3.2)=>{const a=t-w;return a>0?Math.exp(-a*f):0;};
function labor(){S.environmentIntensity=.95;sun.intensity=2.0;hemi.intensity=.75;shadowBox(4,0,1,0);sun.position.set(3.5,7,7);}
function streaks(t,a,n=34){if(a<=.02)return;x.save();x.strokeStyle=`rgba(255,255,255,${.5*a})`;x.lineCap='round';for(let i=0;i<n;i++){const an=rnd(i)*6.283,s=(t*2.2+rnd(i*3))%1,r=430+900*s;x.lineWidth=3+6*rnd(i*7);x.beginPath();x.moveTo(W/2+Math.cos(an)*r,950+Math.sin(an)*r);x.lineTo(W/2+Math.cos(an)*(r+150*a),950+Math.sin(an)*(r+150*a));x.stroke();}x.restore();}
const pfeil=(a,b,p,col=YEL)=>{if(p<=0)return;const q=eo(cl(p)),c=[lerp(a[0],b[0],q),lerp(a[1],b[1],q)],an=Math.atan2(b[1]-a[1],b[0]-a[0]);x.save();x.lineCap='round';for(const [w,s] of[[30,'rgba(5,12,28,.85)'],[16,col]]){x.strokeStyle=s;x.lineWidth=w;x.beginPath();x.moveTo(...a);x.lineTo(...c);x.moveTo(c[0]-46*Math.cos(an-.6),c[1]-46*Math.sin(an-.6));x.lineTo(...c);x.lineTo(c[0]-46*Math.cos(an+.6),c[1]-46*Math.sin(an+.6));x.stroke();}x.restore();};
function streaksV(t,a,n=30){if(a<=.02)return;x.save();x.strokeStyle=`rgba(255,255,255,${.38*a})`;x.lineCap='round';for(let i=0;i<n;i++){const X=rnd(i*3)*W;if(X>230&&X<850)continue;const h=1-(t*2.6+rnd(i))%1;x.lineWidth=3+5*rnd(i*7);x.beginPath();x.moveTo(X,h*2100-90);x.lineTo(X,h*2100-90+190);x.stroke();}x.restore();}

const CY='#58c4ff',RO='#ff5a3c',GR='#38d98a';
function header(t){const g=x.createLinearGradient(0,0,0,430);g.addColorStop(0,'rgba(6,13,30,.88)');g.addColorStop(.6,'rgba(6,13,30,.5)');g.addColorStop(1,'rgba(6,13,30,0)');x.fillStyle=g;x.fillRect(0,0,W,430);txt('FLUGZEUG AUF DEM LAUFBAND',W/2,168,40,'#e4ecf8',800);txt('Vereinfacht dargestellt',W/2,212,24,'#c3d0e6',600);}
function konfetti(t,a){const q=t-a;if(q<0||q>1.5)return;const cs=[YEL,GR,CY,'#fff',RO];for(let i=0;i<70;i++){const an=-Math.PI/2+(rnd(i)-.5)*2.6,v=700+1100*rnd(i*3),X=W/2+Math.cos(an)*v*q,Y=1150+Math.sin(an)*v*q+1100*q*q;x.save();x.translate(X,Y);x.rotate(q*8*(rnd(i*5)-.5)+i);x.globalAlpha=1-k(q,1,.5);x.fillStyle=cs[i%5];x.fillRect(-11,-6,22,12*Math.abs(Math.cos(q*9+i)));x.restore();}}
const herz=(X,Y,s,c)=>{if(s<=0)return;x.save();x.translate(X,Y);x.scale(s,s);x.beginPath();x.moveTo(0,.75);x.bezierCurveTo(-1.25,-.1,-.75,-1.05,0,-.42);x.bezierCurveTo(.75,-1.05,1.25,-.1,0,.75);x.lineJoin='round';x.lineWidth=.16;x.strokeStyle='rgba(5,12,28,.9)';x.stroke();x.fillStyle=c;x.fill();x.restore();};

const wiese=()=>{outside();field.visible=true;field.position.z=-15;};
const rad=d=>{for(const n of['gN','gR','gL']){const w=A.P[n].userData.wheels,r=n==='gN'?.085:.125;if(w)for(const q of w)q.rotation.z=-d/r;}};
// Flugzeug auf kurzem Band: X Ort, w Bandweg, v Triebwerkskraft
function flieg(t,X,w,v,a=.75,z=2.05){wiese();band.visible=true;band.userData.set(w);A.plane.visible=true;A.bend(.08);A.spin(t*(6+34*v));A.plane.position.set(X,TOP+.74+.005*v*Math.sin(t*43),0);rad(X+w);shadowBox(7,0,1,0);sun.position.set(7,12,10);dy=100;zo=z;look([Math.cos(a)*13.2,5.0,Math.sin(a)*13.2],[0,1.35,0],32);}
// Start vom langen Band, a = Sekunden seit Anrollen, R = Abheben nach R Sekunden
function start(t,a,R=1.2,w0=.62){wiese();lang.visible=true;lang.position.x=14;const X=-5+3.2*a+1.9*a*a,h=Math.max(0,a-R),pi=.20*eio(k(a,R-.15,.7)),y=.85*h*h+.55*h*k(h,0,.4);lang.userData.set(3.2*a+1.9*a*a);A.plane.visible=true;A.bend(.08+.3*k(a,R-.2,.6));A.spin(t*40);rad(2*X);A.plane.position.set(X,TOP+.74+y,0);A.plane.rotation.z=pi;shadowBox(8,X,1,0);sun.position.set(X+7,12,10);dy=100;zo=2.15;look([X+Math.cos(w0)*13.2-.4*a,4.2+.35*y,Math.sin(w0)*13.2],[X,1.6+.62*y,0],32);}
function auto(t,w,X=0){wiese();band.visible=true;band.userData.set(w);C1.car.visible=true;C1.light(.6);C1.car.position.set(X,TOP+.008*Math.sin(t*37),0);for(const n of['radVR','radVL','radHR','radHL'])C1.P[n].userData.spin.rotation.z=-(w+X)/.33;shadowBox(6,0,1,0);sun.position.set(6,11,10);dy=100;zo=1.75;look([7.5,4.3,9.8],[0,1.45,0],32);}
function skater(t,X,w,zug,z=1.35){wiese();band.visible=post.visible=man.visible=true;SK.l.visible=SK.r.visible=true;band.userData.set(w);post.position.set(5.9,0,0);const p=t*5,a=Math.sin(p)*zug,b=Math.sin(p+Math.PI)*zug,f=.03*Math.sin(t*2.5);man.position.set(X,TOP,0);man.rotation.set(0,-Math.PI/2,0);
 const hL=V(-.05,1.12,-.42-.14*a),hR=V(.05,1.10,-.42-.14*b);man.userData.pose({hip:V(0,.96,.05*zug),lean:.10*zug,hL,hR,fL:V(-.13,.13,-.08+f),fR:V(.13,.13,.10-f),nod:0});SK.l.position.set(-.13,0,-.08+f);SK.r.position.set(.13,0,.10-f);SK.roll(w+X);man.updateMatrixWorld(true);setRope(man.localToWorld(V(0,1.11,-.30)),V(5.9,2.15,0));shadowBox(5,X,1,0);sun.position.set(6,11,9);dy=100;zo=z;look([X+4.6,3.3,8.6],[X+.9,1.85,0],32);}
// Versuch 2008: Plane wird nach −x gezogen, kleines Flugzeug startet nach +x
function test(t,d,X,y=0,pi=0,c=[6.5,4.0,11]){outside();field.visible=true;field.position.z=-1;plane2.visible=str.visible=true;const L=24;plane2.scale.x=L;plane2.position.x=3-d;str.children.forEach((s,i)=>{s.position.x=3-d-L/2+(i+.5)*L/14;});klein.visible=true;klein.position.set(X,.03+y,0);klein.rotation.z=pi;klein.userData.pr.rotation.x=t*55;klein.userData.roll(X+d);C1.car.visible=true;C1.car.position.set(3-d-L/2-4.2,0,0);C1.car.rotation.y=Math.PI;for(const n of['radVR','radVL','radHR','radHL'])C1.P[n].userData.spin.rotation.z=-d/.33;setRope(V(3-d-L/2,.06,0),V(3-d-L/2-2.1,.45,0));shadowBox(8,X,1,0);sun.position.set(X+6,11,9);dy=100;zo=1.55;look([X+c[0],c[1],c[2]],[X,1.15+.6*y,0],32);}
let SC=[];
function build(){const w=at,c={he:w('Hebt'),ja:w('Ja!'),un:w('Und'),ni:w('Nimm'),s1:w('Seine'),la:w('Läuft'),bl:w('bleibt'),be:w('Beim'),an:w('anders.'),s2:w('Seine',1),ro:w('Sie'),de:w('Den'),tr:w('Triebwerke.'),dr:w('Sie',1),lu:w('Luft'),sb:w('schiebt'),st:w('Stell'),rs:w('Rollschuhen'),zi:w('ziehst'),d1:w('Das'),au:w('auch'),ra:w('Die'),do:w('doppelt'),al:w('Also'),l2:w('Luft',1),hb:w('hebt'),d2:w('Das',1),jz:w('2008'),pl:w('Plane'),nh:w('hinten.'),se:w('Selbst'),pi:w('Pilot'),u2:w('Und',1),es:w('Es'),ha:w('Hattest'),sr:w('Schreib')};
 const kar=(t,a)=>{for(let i=0;i<34;i++){const h=(t*2.4+rnd(i))%1,z=(i%2?1:-1)*ENG[2],r=.16*(1+h),p=V(A.plane.position.x+ENG[0]-.7-3.6*h,A.plane.position.y+ENG[1]+r*(rnd(i*3)*2-1),z+r*(rnd(i*7)*2-1)),p1=p2(p),q=p2(p.clone().add(V(-.55,0,0)));x.strokeStyle=`rgba(190,230,255,${.75*a*(1-h)})`;x.lineWidth=6;x.lineCap='round';x.beginPath();x.moveTo(...p1);x.lineTo(...q);x.stroke();}};
SC=[
[0,(t,u)=>{flieg(t,0,2.4*t,.5,lerp(.95,.72,eio(k(t,0,1.8))));F(()=>{big('HEBT ES AB? 🤔',W/2,430,240,.5+t*5,YEL);});}],
[c.ja-.05,(t,u)=>{start(t,u+.55,.85);F(()=>{big('JA! ✅',W/2,460,260,k(t,c.ja-.05,.2),GR);konfetti(t,c.ja);});}],
[c.un-.05,(t,u)=>{flieg(t,0,2.4*t,.5,.55+.08*u);F(()=>{T(t,c.un,w('warum.')-.1,'UND JETZT …',430,220);T(t,w('warum.')-.1,99,'KOMMT DAS WARUM! 🧠',430,210,YEL);});}],
// Auto
[c.ni-.05,(t,u)=>{const a=t-c.s1;auto(t,0,a>0?-1.2+1.1*eio(k(t,c.s1,1.3)):-1.2);F(()=>{T(t,c.ni,c.s1-.05,'ERST MAL EIN AUTO 🚗',430,210);T(t,c.s1-.05,99,'RÄDER SCHIEBEN ES AN',430,210,YEL);if(a>0)for(const X of[1.35,-1.35]){const g=p2(V(C1.car.position.x+X,TOP+.33,.8)),p=k(t,c.s1+.2,.3);x.strokeStyle=YEL;x.lineWidth=10;x.lineCap='round';x.globalAlpha=p;x.beginPath();x.arc(g[0],g[1],82,t*6,t*6+4.2);x.stroke();x.globalAlpha=1;}});}],
[c.la-.05,(t,u)=>{const s=Math.max(0,t-c.la);auto(t,s<1?1.9*s*s:1.9+3.8*(s-1),-.1);F(()=>{T(t,c.la,c.bl-.05,'BAND LÄUFT RÜCKWÄRTS',430,210);T(t,c.bl-.05,99,'AUTO BLEIBT STEHEN! 🛑',430,210,RO);const o=12*Math.sin(t*7);pfeil([800,1400],[280-o,1400],k(t,c.la+.3,.35),RO);pill('Band',870,1400,k(t,c.la+.2,.25),{size:44,col:RO,fg:'#fff'});pfeil([320,690],[800+o,690],k(t,c.la+.3,.35),GR);pill('Räder',210,690,k(t,c.la+.2,.25),{size:44,col:GR});});}],
// Flugzeug: Räder ohne Antrieb
[c.be-.05,(t,u)=>{flieg(t,0,0,.1,lerp(.6,.8,eio(k(u,0,1.6))),1.95);F(()=>T(t,c.be,99,'FLUGZEUG? GANZ ANDERS! ✈️',430,200,YEL));}],
[c.s2-.05,(t,u)=>{const s=Math.max(0,t-c.ro+.2);flieg(t,0,s<.6?1.2*s*s:.43+1.44*(s-.6),.1);zo=1;dy=60;look([4.3,TOP+.55,3.5],[2.45,TOP+.34,0],32);F(()=>{T(t,c.s2,c.ro-.05,'RÄDER OHNE ANTRIEB! ❌',430,210,RO);T(t,c.ro-.05,99,'SIE ROLLEN NUR MIT',430,220,YEL);const g=p2(V(2.62,TOP+.085,.1));if(s>0){x.strokeStyle=GR;x.lineWidth=11;x.lineCap='round';x.beginPath();x.arc(g[0],g[1],150,t*7,t*7+4.4);x.stroke();}});}],
// Triebwerke
[c.de-.05,(t,u)=>{const q=k(t,c.tr-.2,.5);flieg(t,0,0,.3+.7*q,.75);const z=eio(k(u,0,1.5));dy=90;zo=1.25;look([lerp(7.5,5.2,z),3.3,lerp(8.5,6.4,z)],[.35,1.55,.75],32);F(()=>{T(t,c.de,c.tr-.15,'WER SCHIEBT DANN?',430,220);T(t,c.tr-.15,99,'DIE TRIEBWERKE! 💨',430,220,YEL);const g=p2(V(ENG[0],A.plane.position.y+ENG[1],ENG[2]));glow(g[0],g[1],330,'rgba(255,200,90,1)',.5*q*(.8+.2*Math.sin(t*9)));kar(t,q);});}],
[c.dr-.05,(t,u)=>{const q=k(t,c.sb-.1,2.2);flieg(t,2.0*q*q,0,1,1.2,2.05);F(()=>{kar(t,1);T(t,c.dr,c.sb-.1,'LUFT NACH HINTEN …',430,220,CY);T(t,c.sb-.1,99,'… FLUGZEUG NACH VORNE!',430,210,GR);const o=12*Math.sin(t*7);pfeil([520,1400],[130-o,1400],k(t,c.lu,.3),CY);pill('Luft',250,1290,k(t,c.lu-.1,.25),{size:44,col:CY});pfeil([580,1400],[950+o,1400],k(t,c.sb-.1,.3),GR);pill('Flugzeug',810,1290,k(t,c.sb-.1,.25),{size:44,col:GR});});}],
// Rollschuhe
[c.st-.05,(t,u)=>{const q=Math.max(0,t-c.zi);skater(t,-2.2+.55*q,q*.0,t>c.zi-.1?1:0);F(()=>{T(t,c.st,c.rs-.1,'STELL DIR VOR …',430,220);T(t,c.rs-.1,c.zi-.1,'DU HAST ROLLSCHUHE AN 🛼',430,200);T(t,c.zi-.1,99,'UND ZIEHST AM SEIL 💪',430,210,YEL);});}],
[c.d1-.05,(t,u)=>{const b=Math.max(0,t-c.au+.2);skater(t,-2.2+.55*(c.d1-c.zi)+.55*u,b<.5?2*b*b:.5+2*(b-.5),1);F(()=>{T(t,c.d1,c.au-.1,'DAS KLAPPT! ✅',430,240,GR);T(t,c.au-.1,99,'TROTZ LAUFBAND! 😮',430,220,YEL);const o=12*Math.sin(t*7);pfeil([800,1400],[280-o,1400],k(t,c.au,.35),RO);pill('Band',870,1400,k(t,c.au-.1,.25),{size:44,col:RO,fg:'#fff'});const g=p2(V(man.position.x,TOP+2.1,0));pfeil([g[0]-60,g[1]-25],[g[0]+270+o,g[1]-25],k(t,c.d1+.2,.3),GR);});}],
[c.ra-.05,(t,u)=>{flieg(t,0,3.2*u,1);zo=1;dy=60;look([4.3,TOP+.55,3.5],[2.45,TOP+.34,0],32);F(()=>{T(t,c.ra,c.do-.1,'DIE RÄDER?',430,230);T(t,c.do-.1,99,'DOPPELT SO SCHNELL! 🌀',430,210,YEL);const g=p2(V(2.62,TOP+.085,.1));x.strokeStyle=YEL;x.lineWidth=11;x.lineCap='round';for(let i=0;i<2;i++){x.beginPath();x.arc(g[0],g[1],150,t*13+i*Math.PI,t*13+i*Math.PI+2);x.stroke();}pill('z. B. Flugzeug: 100 km/h',W/2,690,k(t,c.do-.1,.25),{size:50,col:GR});pill('→ Räder: 200 km/h',W/2,800,k(t,c.do+.15,.25),{size:50});});}],
// Abheben
[c.al-.05,(t,u)=>{start(t,(t-c.al)*.38,9,.8);F(()=>{kar(t,1);T(t,c.al,99,'IMMER SCHNELLER! 💨',430,220,YEL);});}],
[c.l2-.05,(t,u)=>{const a=(c.l2-c.al)*.38+(t-c.l2)*.8,R=(c.l2-c.al)*.38+(c.hb-c.l2)*.8;start(t,a,R,lerp(.8,1.05,eio(k(u,0,1))));F(()=>{const P0=A.plane.position,q=k(t,c.l2,.3);for(const z of[1.3,2.1,2.9])for(let j=0;j<3;j++){const f=h=>{const X=1.9-3.6*h,b=.20*Math.exp(-((X-.25)**2)*2.2);return p2(A.plane.localToWorld(V(X,-.12+.10*j+b*(1+.4*j)+.09*(z-1),z)));};const h0=(t*1.5+j*.33+z)%1.3-.3;x.strokeStyle=`rgba(120,210,255,${.9*q})`;x.lineWidth=6;x.lineCap='round';x.beginPath();let on=false;for(let i=0;i<=12;i++){const h=h0+.3*i/12;if(h<0||h>1)continue;const g=f(h);on?x.lineTo(...g):x.moveTo(...g);on=true;}x.stroke();}
 T(t,c.l2,c.hb-.1,'LUFT STRÖMT ÜBER DIE FLÜGEL',430,190,CY);T(t,c.hb-.1,99,'ES HEBT AB! 🛫',430,260,GR);if(t>c.hb-.1){const g=p2(P0.clone().add(V(0,.9,0)));pfeil([g[0],g[1]-20],[g[0],g[1]-230],k(t,c.hb,.3),GR);}});}],
// Versuch 2008
[c.d2-.05,(t,u)=>{test(t,0,0,0,0,[7,4.5,11]);F(()=>T(t,c.d2,99,'ECHT GETESTET! 🔬',430,230,YEL));}],
[c.jz-.05,(t,u)=>{const q=Math.max(0,t-c.pl+.2);test(t,1.0*q*q*.6,0,0,0,[lerp(5,2,eio(k(u,0,3))),4.6,12]);F(()=>{T(t,c.jz,c.pl-.3,'2008: EIN TV-TEAM 🎬',430,210);T(t,c.pl-.3,99,'RIESIGE PLANE ALS LAUFBAND',430,190,YEL);const o=12*Math.sin(t*7);pfeil([800,1400],[280-o,1400],k(t,c.pl,.35),RO);pill('Plane',870,1400,k(t,c.pl-.1,.25),{size:44,col:RO,fg:'#fff'});});}],
[c.se-.05,(t,u)=>{test(t,2+1.5*u,0,0,0,[5.6,2.6,7.2]);zo=1.55;look([5.0,2.5,6.4],[.1,.95,0],32);F(()=>{T(t,c.se,c.pi-.05,'SELBST DER PILOT …',430,220);T(t,c.pi-.05,99,'GLAUBTE NICHT DARAN! 🤨',430,200,RO);const g=p2(V(.3,1.5,0));emo('🤨',g[0]+30,g[1]-190+10*Math.sin(t*4),190,k(t,c.pi,.25));});}],
[c.u2-.05,(t,u)=>{const E=c.es-.05,a=u,X=.9*a*a+.3*a,h=Math.max(0,t-E),y=.75*h*h+.35*h*k(h,0,.4);test(t,1.6*a,X,y,.20*eio(k(t,E-.15,.6)),[6.5,3.4,11]);F(()=>{T(t,c.u2,E,'UND WAS PASSIERTE?',430,210);T(t,E,99,'ES FLOG EINFACH LOS! 🎉',430,210,GR);konfetti(t,c.es+.1);});}],
// Frage
[c.ha-.05,(t,u)=>{flieg(t,0,2.4*t,.6,.72+.03*u);F(()=>{big('HATTEST DU RECHT?',W/2,430,220,k(t,c.ha,.2),YEL);pill('✅ Ja!',290,1400,k(t,c.ha+.3,.25),{size:58,col:GR});pill('🤯 Nein',790,1400,k(t,c.ha+.5,.25),{size:58,col:WHITE});pill('💬 Schreib’s in die Kommentare',W/2,1660,k(t,c.sr+.1,.3),{size:46});pill('+ Folgen',W/2,1765,k(t,c.sr+.8,.3),{size:42,col:WHITE});});}],
];}
function scene(t){OBJ.forEach(o=>o.visible=false);clouds.visible=false;A.reset();A.plane.visible=false;C1.reset();C1.car.visible=false;[man,klein,lang,band].forEach(o=>{o.position.set(0,0,0);o.rotation.set(0,0,0);});field.position.set(0,0,0);
 S.background=HALLBG;S.environment=ENVH;S.environmentIntensity=.95;S.fog=fog;hall.visible=floor.visible=true;sun.color.set(0xfff4e2);sun.intensity=1.75;sun.castShadow=true;hemi.intensity=.55;hemi.groundColor.set(0x1a2230);lampI.intensity=0;shadowBox(4);dy=60;zo=1;fx=[];
 let i=0;while(i<SC.length-1&&t>=SC[i+1][0])i++;SC[i][1](t,t-SC[i][0]);hall.children.forEach(c=>{c.visible=c.position.distanceTo(cam.position)>9;});}
const bl=document.createElement('canvas');bl.width=135;bl.height=240;const bx=bl.getContext('2d');
window.render=t=>{scene(t);S.updateMatrixWorld(true);R.render(S,cam);x.globalAlpha=1;x.drawImage(gl,0,0);
 bx.filter='brightness(.62) contrast(3.2)';bx.drawImage(gl,0,0,135,240);x.save();x.globalCompositeOperation='lighter';x.globalAlpha=.12;x.filter='blur(16px)';x.drawImage(bl,0,0,W,H);x.restore();
 const v=x.createRadialGradient(W/2,H*.45,500,W/2,H*.45,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(2,6,16,.62)');x.fillStyle=v;x.fillRect(0,0,W,H);
 header(t);x.save();fx.forEach(f=>{x.save();f();x.restore();});x.restore();x.globalAlpha=1;caption(t);
 for(const [c] of SC){if(!c)continue;const a=Math.abs(t-c);if(a<.10){x.fillStyle=`rgba(255,240,214,${.5*(1-a/.10)})`;x.fillRect(0,0,W,H);}}};
window.ready=Promise.all([document.fonts.load('400 80px Anton'),document.fonts.load('900 80px Inter')]).then(()=>{return true;});window.ok=1;
