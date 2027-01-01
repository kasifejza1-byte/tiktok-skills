// 3D-Verkehrsflugzeug (frei erfunden, ohne Logo) + Frachter „Beluga“. 1 Einheit ≈ 5 m, Nase = +x.
import * as THREE from 'three';
import {RoundedBoxGeometry} from './jsm/RoundedBoxGeometry.js';
export const lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
function pchip(P){P=P.slice().sort((a,b)=>a[0]-b[0]);const n=P.length,h=[],d=[],m=[];for(let i=0;i<n-1;i++){h[i]=P[i+1][0]-P[i][0];d[i]=(P[i+1][1]-P[i][1])/h[i];}
 m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:2/(1/d[i-1]+1/d[i]);
 return x=>{x=cl(x,P[0][0],P[n-1][0]);let i=0;while(i<n-2&&x>P[i+1][0])i++;const t=(x-P[i][0])/h[i],a=t*t*(3-2*t);return P[i][1]*(1-a)+P[i+1][1]*a+h[i]*(t*(1-t)*(1-t)*m[i]-t*t*(1-t)*m[i+1]);};}
export const std=(color,o={})=>new THREE.MeshStandardMaterial({color,roughness:.5,metalness:.2,...o});
export const M={steel:std(0x9aa7b4,{metalness:.9,roughness:.32}),alu:std(0xc9d2da,{metalness:.85,roughness:.38}),dark:std(0x20262e,{roughness:.6}),iron:std(0x4a545f,{metalness:.8,roughness:.45}),
 rubber:std(0x14161a,{roughness:.85,metalness:0}),gold:std(0xf2b33d,{metalness:.5,roughness:.35}),copper:std(0xd97f3c,{metalness:.8,roughness:.35}),yel:std(0xf2b33d,{roughness:.45}),blue:std(0x2c6fd1,{roughness:.45,metalness:.3}),floor:std(0x8b98a5,{roughness:.6}),
 frame:std(0xc3cc62,{roughness:.5,metalness:.35}),fan:std(0x3b4552,{metalness:.8,roughness:.3,side:THREE.DoubleSide}),white:std(0xf4f6f8,{roughness:.4})};
const sh=m=>{m.castShadow=m.receiveShadow=true;return m;};
export const box=(w,h,d,mat,x=0,y=0,z=0,r=.02)=>{const m=sh(new THREE.Mesh(r?new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/2.1,h/2.1,d/2.1)):new THREE.BoxGeometry(w,h,d),mat));m.position.set(x,y,z);return m;};
export const cyl=(r,h,mat,x=0,y=0,z=0,ax='y',r2=r,n=28)=>{const m=sh(new THREE.Mesh(new THREE.CylinderGeometry(r2,r,h,n),mat));if(ax==='x')m.rotation.z=Math.PI/2;if(ax==='z')m.rotation.x=Math.PI/2;m.position.set(x,y,z);return m;};
export const grp=(...c)=>{const g=new THREE.Group();c.forEach(o=>g.add(o));return g;};
/* ---------- Rumpfform ---------- */
export const X0=3.76,FR=pchip([[3.76,.006],[3.72,.075],[3.62,.145],[3.45,.222],[3.2,.302],[2.85,.372],[2.5,.398],[2.2,.40],[-1.5,.40],[-2.1,.368],[-2.7,.285],[-3.3,.165],[-3.7,.075],[-3.76,.03]]),
 FY=pchip([[3.76,-.115],[3.45,-.092],[3.0,-.035],[2.5,0],[-1.5,0],[-2.1,.032],[-2.7,.115],[-3.3,.22],[-3.76,.295]]);
export const fp=(x,th)=>[x,FY(x)-FR(x)*Math.cos(th),FR(x)*Math.sin(th)];          // th: 0 unten, PI oben
export const CUTX=[3.76,2.75,1.7,.6,-.5,-1.55,-2.6,-3.76];
const BLUE='#1550c8',GOLD='#f2b33d';
function fusTex(prim){const W=6144,H=1024,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),X=x=>(x+X0)/(2*X0)*W,T=t=>t/(2*Math.PI)*H;
 if(prim){g.fillStyle='#a9b552';g.fillRect(0,0,W,H);for(let i=0;i<72;i++){g.fillStyle=`rgba(${i%2?'255,255,220':'60,80,20'},.09)`;g.fillRect(i*W/72,0,W/72,H);}
  g.fillStyle='rgba(50,62,18,.55)';for(let i=0;i<=72;i+=2)for(let j=0;j<H;j+=13){g.fillRect(i*W/72-2,j,4,4);}for(let j=0;j<32;j++)for(let i=0;i<W;i+=15)g.fillRect(i,j*32,3,3);}
 else{g.fillStyle='#f3f6fa';g.fillRect(0,0,W,H);
  // blauer Bauch + Goldlinie, hinten hochgezogen
  for(const [col,off] of[[GOLD,.10],[BLUE,0]]){g.fillStyle=col;for(const s of[0,1]){g.beginPath();const y=t=>s?H-T(t):T(t);g.moveTo(X(-3.76),y(0));for(let i=0;i<=80;i++){const x=lerp(-3.76,3.76,i/80);const th=.80+off+2.5*Math.pow(cl((-.9-x)/2.6),1.7);g.lineTo(X(x),y(Math.min(th,Math.PI+.02)));}g.lineTo(X(3.76),y(0));g.fill();}}
  g.fillStyle='rgba(60,75,95,.16)';for(let i=2;i<36;i+=3)g.fillRect(i*W/36,0,2,H);}
 for(const s of[0,1]){const y=t=>s?H-T(t):T(t);
  for(let x=2.42;x>-2.45;x-=.112){if(Math.abs(x-.02)<.03)continue;g.fillStyle=prim?'#2b3110':'#16202e';g.beginPath();g.roundRect(X(x)-13,Math.min(y(1.70),y(1.90)),26,Math.abs(y(1.9)-y(1.7)),11);g.fill();if(!prim){g.strokeStyle='#c3ccd8';g.lineWidth=3;g.stroke();}}
  for(const x of[2.62,-2.58]){g.strokeStyle=prim?'rgba(45,55,15,.8)':'rgba(70,85,110,.8)';g.lineWidth=5;g.beginPath();g.roundRect(X(x)-42,Math.min(y(1.32),y(2.12)),84,Math.abs(y(2.12)-y(1.32)),16);g.stroke();}
  g.fillStyle=prim?'#2b3110':'#0e1622';const q=(a)=>{g.beginPath();a.forEach(([x,t],i)=>i?g.lineTo(X(x),y(t)):g.moveTo(X(x),y(t)));g.closePath();g.fill();};
  q([[3.50,3.10],[3.27,3.10],[3.24,2.62],[3.46,2.52]]);q([[3.452,2.47],[3.232,2.57],[3.18,2.20],[3.37,2.02]]);q([[3.355,1.98],[3.165,2.15],[3.05,2.10],[3.10,1.92]]);}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
let TX=null,TP=null;
/* Lack-Material: uP = Lackierfront (x). Dahinter Grundierung, davor (Nase) lackiert. uCut = Schnitthöhe, uStress = Belastungsfarbe */
function paintMat(uni,{map=null,prim='vec3(.40,.46,.10)',paint=null,stress=false,cut=false}={}){
 const mat=new THREE.MeshPhysicalMaterial({color:0xffffff,map,clearcoat:1,clearcoatRoughness:.08,side:THREE.DoubleSide,roughness:.35});
 mat.onBeforeCompile=s=>{Object.assign(s.uniforms,uni,{tPrim:{value:TP}});
  s.vertexShader='varying vec3 vP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;');
  s.fragmentShader='uniform float uP,uCut,uStress;uniform sampler2D tPrim;varying vec3 vP;\n'+s.fragmentShader
   .replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n'+(cut?'if(vP.y>uCut&&vP.x<2.72&&vP.x>-2.6)discard;':''))
   .replace('#include <color_fragment>',`#include <color_fragment>
    float wv=.03*sin(vP.y*23.)+.02*sin(vP.z*31.);float k2=smoothstep(-.05,.05,vP.x+wv-uP);
    vec3 pr=${map&&cut?'texture2D(tPrim,vMapUv).rgb':prim};${paint?`diffuseColor.rgb=${paint};`:''}
    diffuseColor.rgb=mix(pr,diffuseColor.rgb,k2);if(!gl_FrontFacing)diffuseColor.rgb*=${cut?'.55':'1.'};
    ${stress?`float q=uStress*(1.-smoothstep(.3,3.4,abs(vP.z)));vec3 hc=mix(vec3(.10,.75,.25),vec3(.95,.62,.05),smoothstep(.05,.45,q));hc=mix(hc,vec3(.95,.07,.03),smoothstep(.45,.95,q));diffuseColor.rgb=mix(diffuseColor.rgb,hc,.85*smoothstep(0.,.12,uStress));`:''}`)
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(.6,.30,k2);')
   .replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.clearcoat=k2;');};
 mat.customProgramCacheKey=()=>[!!map,prim,paint,stress,cut].join();return mat;}
function gridGeo(nu,nv,f,uv){const p=[],t=[],id=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){p.push(...f(i/nu,j/nv));t.push(...(uv?uv(i/nu,j/nv):[i/nu,j/nv]));if(i<nu&&j<nv){const a=i*(nv+1)+j,b=a+1,c=a+nv+1,d=c+1;id.push(a,b,c,b,d,c);}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(t,2));g.setIndex(id);g.computeVertexNormals();return g;}
const seam=(g,nu,nv)=>{const N=g.attributes.normal;for(let i=0;i<=nu;i++){const a=i*(nv+1),b=a+nv;const v=[0,1,2].map(k=>N.getComponent(a,k)+N.getComponent(b,k)),l=Math.hypot(...v)||1;for(const q of[a,b])N.setXYZ(q,v[0]/l,v[1]/l,v[2]/l);}};
function fusGeo(x0,x1){const nu=Math.ceil((x0-x1)/.045),nv=64;const ux=u=>x0===X0?x0-(x0-x1)*Math.pow(u,1.8):lerp(x0,x1,u);
 const g=gridGeo(nu,nv,(u,v)=>fp(ux(u),v*2*Math.PI),(u,v)=>[(ux(u)+X0)/(2*X0),v]);
 // exakte Normalen aus der Formfunktion, damit die Stöße unsichtbar sind
 const N=g.attributes.normal,e=.004;for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const x=ux(i/nu),th=j/nv*2*Math.PI,a=fp(Math.min(X0,x+e),th),b=fp(Math.max(-X0,x-e),th),r=FR(x);const dx=[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dt=[0,r*Math.sin(th),r*Math.cos(th)];
  let n=[dx[1]*dt[2]-dx[2]*dt[1],dx[2]*dt[0]-dx[0]*dt[2],dx[0]*dt[1]-dx[1]*dt[0]];const l=Math.hypot(...n)||1,s=(n[1]*-Math.cos(th)+n[2]*Math.sin(th))<0?-1:1;N.setXYZ(i*(nv+1)+j,s*n[0]/l,s*n[1]/l,s*n[2]/l);}
 fixWinding(g);return g;}
function fixWinding(g){const I=g.index.array,P=g.attributes.position,N=g.attributes.normal,A=new THREE.Vector3(),B=new THREE.Vector3(),C=new THREE.Vector3(),n=new THREE.Vector3();let s=0;
 for(let i=0;i<I.length;i+=3){A.fromBufferAttribute(P,I[i]);B.fromBufferAttribute(P,I[i+1]);C.fromBufferAttribute(P,I[i+2]);B.sub(A);C.sub(A);B.cross(C);n.fromBufferAttribute(N,I[i]);s+=B.dot(n);}
 if(s<0){for(let i=0;i<I.length;i+=3){const q=I[i];I[i]=I[i+1];I[i+1]=q;}g.index.needsUpdate=true;}}
/* ---------- Flügel & Leitwerk ---------- */
const naca=(x,t)=>5*t*(.2969*Math.sqrt(x)-.126*x-.3516*x*x+.2843*x**3-.1036*x**4);
function loft(st,nu,nv=30,uv){const g=gridGeo(nu,nv,(u,v)=>{const {p,c,t,n}=st(u),th=v*2*Math.PI,xc=.5*(1+Math.cos(th)),y=naca(xc,t)*c*(Math.sin(th)>=0?1:-1)+.02*c*Math.sin(Math.PI*xc);return [p[0]-xc*c,p[1]+n[0]*y,p[2]+n[1]*y];},uv);seam(g,nu,nv);return g;}
const chord=pchip([[0,1.28],[.33,.80],[1,.32]]),ZT=3.5;
const wingSt=s=>q=>{const a=q*1.10;if(a<=1)return{p:[1.0-1.82*a,-.21+.33*a,s*(.22+(ZT-.22)*a)],c:chord(a),t:lerp(.145,.105,a),n:[1,0]};
 const b=(a-1)/.10,an=Math.min(1,b*1.6)*1.25,R=.17,rest=Math.max(0,b-.62)*.62;return{p:[-.82-.30*b,.12+R*(1-Math.cos(an))+rest*Math.sin(an),s*(ZT+R*Math.sin(an)+rest*Math.cos(an))],c:lerp(.32,.13,b),t:.10,n:[Math.cos(an),-s*Math.sin(an)]};};
export const bendAt=(z,b)=>b*Math.pow(cl((Math.abs(z)-.4)/(ZT-.4),0,1.1),1.9);
export function makeWing(s,uni){const mat=paintMat(uni,{stress:true,prim:'vec3(.42,.48,.13)',paint:'(abs(vP.z)>3.53?vec3(.012,.08,.55):vec3(.70,.74,.79))'});const g=loft(wingSt(s),66),m=sh(new THREE.Mesh(g,mat)),P=g.attributes.position,base=P.array.slice();m.frustumCulled=false;fixWinding(g);
 const o=grp(m);for(const z of[1.0,1.75,2.4]){const a=(z-.22)/(ZT-.22);const f=sh(new THREE.Mesh(new THREE.SphereGeometry(1,16,12),mat));f.scale.set(.24,.045,.035);f.position.set(1.0-1.82*a-chord(a)*.93,-.21+.33*a-.055,s*z);f.userData.y=f.position.y;o.add(f);}
 let last=0;o.userData.bend=b=>{if(b===last)return;last=b;for(let i=0;i<P.count;i++){const z=base[i*3+2],y=bendAt(z,b);P.setY(i,base[i*3+1]+y);P.setZ(i,z-Math.sign(z)*y*y*.13);}P.needsUpdate=true;g.computeVertexNormals();seam(g,66,30);o.children.slice(1).forEach(f=>f.position.y=f.userData.y+bendAt(f.position.z,b));};return o;}
export function makeEngine(uni){const g=new THREE.Group(),lt=(p,mat,n=56)=>{const m=sh(new THREE.Mesh(new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(...q)),n),mat));m.rotation.z=-Math.PI/2;g.add(m);return m;};
 const nac=std(0x1550c8,{roughness:.28,metalness:.25,side:THREE.DoubleSide}),lip=std(0xe6ebf0,{metalness:.95,roughness:.16,side:THREE.DoubleSide}),inn=std(0x2a323d,{side:THREE.DoubleSide});
 lt([[.188,-.09],[.180,-.03],[.186,-.004],[.198,0],[.212,-.02],[.219,-.07]],lip);lt([[.219,-.07],[.228,-.2],[.226,-.42],[.205,-.62],[.178,-.74]],nac);lt([[.188,-.09],[.192,-.2],[.19,-.4],[.172,-.74]],inn);
 lt([[.02,-.5],[.125,-.55],[.12,-.72],[.092,-.9]],M.alu);lt([[.075,-.74],[.06,-.9],[.004,-1.06]],M.iron);
 const fan=new THREE.Group();for(let i=0;i<22;i++){const b=sh(new THREE.Mesh(new THREE.BoxGeometry(.012,.145,.050),M.fan));const h=new THREE.Group();b.position.y=.112;b.rotation.y=.75;h.add(b);h.rotation.x=i/22*2*Math.PI;fan.add(h);}
 const sp=sh(new THREE.Mesh(new THREE.ConeGeometry(.055,.11,28),M.dark));sp.rotation.z=-Math.PI/2;sp.position.x=.045;fan.add(sp);const w=box(.05,.012,.022,M.white,.035,.034,.012,0);w.rotation.z=-.45;fan.add(w);fan.position.x=-.2;g.add(fan);
 const back=new THREE.Mesh(new THREE.CircleGeometry(.185,40),std(0x0a0d12));back.rotation.y=Math.PI/2;back.position.x=-.26;g.add(back);g.userData.fan=fan;return g;}
const ENG=[1.42,-.485,1.18];
function gearLeg(x,y,z,R,w,two=.09,len){const g=new THREE.Group(),ay=-.74+R;g.add(cyl(.022,y-ay,M.alu,x,(y+ay)/2,z),cyl(.032,(y-ay)*.5,M.steel,x,y-(y-ay)*.27,z),cyl(.014,two*2,M.iron,x,ay,z,'z'));const d=cyl(.012,(y-ay)*.8,M.iron,x+.07,(y+ay)/2+.03,z);d.rotation.z=-.4;g.add(d);
 const wh=[];for(const q of[-1,1]){const t=new THREE.Group();t.add(cyl(R,w,M.rubber,0,0,0,'z',R,36),cyl(R*.55,w+.012,M.alu,0,0,0,'z',R*.55,24));for(let i=0;i<5;i++){const a=i*1.2566;t.add(cyl(.012,w+.02,M.dark,Math.cos(a)*R*.36,Math.sin(a)*R*.36,0,'z',.012,8));}t.position.set(x,ay,z+q*two*.62);g.add(t);wh.push(t);}g.userData.wheels=wh;return g;}

export const SEATX=[];for(let x=2.42;x>-2.35;x-=.158)SEATX.push(x);
export function makePlane(){
 TX??=fusTex(false);TP??=fusTex(true);
 const plane=new THREE.Group(),P={},uni={uP:{value:-9},uCut:{value:9},uStress:{value:0}};const add=(n,g,x=0,y=0,z=0)=>{g.position.set(x,y,z);g.userData.home=g.position.clone();plane.add(g);P[n]=g;return g;};
 const fm=paintMat(uni,{map:TX,cut:true});
 for(let i=0;i<7;i++){const a=CUTX[i],b=CUTX[i+1],m=sh(new THREE.Mesh(fusGeo(a,b),fm)),g=grp(m),fr=new THREE.Group();
  for(let x=Math.floor((a-.02)/.175)*.175;x>b+.01;x-=.175){if(x>3.3||x<-3.2)continue;const t=new THREE.Mesh(new THREE.TorusGeometry(FR(x)-.014,.010,6,48),M.frame);t.rotation.y=Math.PI/2;t.position.set(x,FY(x),0);fr.add(t);}
  for(const x of[a,b]){if(Math.abs(x)>3.7)continue;const t=new THREE.Mesh(new THREE.TorusGeometry(FR(x)-.026,.013,8,64),M.frame);t.rotation.y=Math.PI/2;t.position.set(x-(x===a?.012:-.012),FY(x),0);fr.add(t);}
  const l=Math.min(a,3.0),r=Math.max(b,-2.6);if(l>r)g.add(box(l-r,.018,.70*(i===0?.86:i===6?.7:1),M.floor,(l+r)/2,-.10,0,0));g.add(fr);g.userData.frames=fr;add('f'+i,g);}
 for(const [n,s] of[['wR',1],['wL',-1]])add(n,makeWing(s,uni));
 // Flügelkasten-Verkleidung
 {const b=sh(new THREE.Mesh(new THREE.SphereGeometry(1,40,24),paintMat(uni,{prim:'vec3(.40,.46,.10)',paint:'vec3(.012,.08,.55)'})));b.scale.set(1.15,.17,.42);b.position.set(.2,-.33,0);const g=grp(b);add('bauch',g);b.geometry=b.geometry.clone();b.geometry.scale(1.15,.17,.42).translate(.2,-.33,0);b.scale.setScalar(1);b.position.set(0,0,0);}
 // Seitenleitwerk mit Goldstreifen, Höhenleitwerk
 const fin=loft(u=>({p:[lerp(-2.32,-3.22,u),lerp(.34,1.62,u),0],c:lerp(1.16,.48,u),t:.11,n:[0,1]}),30);fixWinding(fin);add('fin',grp(sh(new THREE.Mesh(fin,paintMat(uni,{paint:'(abs(vP.y-.98+.55*(vP.x+3.))<.085?vec3(.89,.44,.045):vec3(.012,.08,.55))'})))));
 for(const [n,s] of[['hR',1],['hL',-1]]){const h=loft(u=>({p:[lerp(-2.86,-3.45,u),lerp(.23,.33,u),s*lerp(.05,1.27,u)],c:lerp(.80,.32,u),t:.10,n:[1,0]}),24);fixWinding(h);add(n,grp(sh(new THREE.Mesh(h,paintMat(uni,{paint:'vec3(.70,.74,.79)'})))));}
 // Triebwerke
 for(const [n,s] of[['eR',1],['eL',-1]]){const e=makeEngine();const py=box(.62,.17,.045,M.alu,-.46,.255,0,.02);py.rotation.z=-.10;e.add(py);add(n,e,ENG[0],ENG[1],s*ENG[2]);}
 // Fahrwerk
 add('gN',gearLeg(2.62,-.30,0,.085,.045,.06));add('gR',gearLeg(-.10,-.20,.72,.125,.075));add('gL',gearLeg(-.10,-.20,-.72,.125,.075));
 // Sitze als Instanzen (6 pro Reihe)
 const sg=new THREE.Group(),sb=std(0x2f6fe0,{roughness:.6}),mk=(geo,mat)=>{const m=new THREE.InstancedMesh(geo,mat,SEATX.length*6);m.castShadow=true;m.frustumCulled=false;sg.add(m);return m;};
 const s1=mk(new RoundedBoxGeometry(.088,.036,.088,2,.012),sb),s2=mk(new RoundedBoxGeometry(.030,.150,.088,2,.012).translate(-.042,.075,0),sb),s3=mk(new RoundedBoxGeometry(.034,.036,.062,2,.010).translate(-.046,.140,0),M.yel);add('sitze',sg);
 const m4=new THREE.Matrix4();sg.userData.set=f=>{let i=0;SEATX.forEach((x,r)=>{const y=f?f(r):0;for(const z of[-.285,-.19,-.095,.095,.19,.285]){m4.makeTranslation(x,-.045+y,z*(y===null?0:1));if(y===null)m4.makeScale(0,0,0);for(const s of[s1,s2,s3])s.setMatrixAt(i,m4);i++;}});for(const s of[s1,s2,s3])s.instanceMatrix.needsUpdate=true;};sg.userData.set();
 const all=Object.keys(P);
 return {plane,P,uni,all,
  reset(){for(const k of all){const o=P[k];o.visible=true;o.position.copy(o.userData.home);o.rotation.set(0,0,0);o.scale.setScalar(1);}plane.position.set(0,0,0);plane.rotation.set(0,0,0);plane.scale.setScalar(1);plane.visible=true;uni.uP.value=-9;uni.uCut.value=9;uni.uStress.value=0;this.bend(0);sg.userData.set();},
  bend(b){for(const [w,e,s] of[['wR','eR',1],['wL','eL',-1]]){P[w].userData.bend(b);P[e].userData.home.y=ENG[1]+bendAt(ENG[2],b);P[e].position.y=P[e].userData.home.y;}},
  off(n,x,y,z){P[n].position.copy(P[n].userData.home).add(new THREE.Vector3(x,y,z));},
  spin(a){P.eR.userData.fan.rotation.x=a;P.eL.userData.fan.rotation.x=a;},
  only(l){for(const k of all)P[k].visible=l.includes(k);},hide(l){for(const k of l)P[k].visible=false;}};}
/* ---------- Beluga ---------- */
const BT=pchip([[4,-.10],[3.9,.02],[3.6,.17],[3.25,.36],[3.0,.58],[2.7,.98],[2.3,1.34],[1.7,1.58],[1,1.66],[-1.4,1.66],[-2.6,1.36],[-3.8,.92],[-5,.62]]),BB=pchip([[4,-.20],[3.9,-.30],[3.6,-.43],[3.1,-.53],[2.5,-.56],[-1.3,-.56],[-2.6,-.36],[-3.8,.05],[-5,.46]]),BW=pchip([[4,.004],[3.9,.14],[3.6,.30],[3.2,.45],[2.7,.62],[2.2,.80],[1.6,.91],[1,.94],[-1.4,.94],[-2.6,.72],[-3.8,.36],[-5,.05]]);
const bp=(x,f)=>{const s=Math.sin(f);return [x,lerp(BB(x),BT(x),(1+s)/2),BW(x)*Math.cos(f)*(1+.10*s)];};
export function makeBeluga(){
 const c=document.createElement('canvas');c.width=2304;c.height=640;const g=c.getContext('2d'),X=x=>(x+5)/9*2304,Y=y=>640-(y+.7)/2.5*640;
 g.fillStyle='#f6f8fb';g.fillRect(0,0,2304,640);{const q=g.createLinearGradient(X(-5),0,X(-1.2),0);q.addColorStop(0,'#1f7ad6');q.addColorStop(1,'rgba(31,122,214,0)');g.fillStyle=q;g.fillRect(0,0,X(-1.2),640);}
 {const q=g.createLinearGradient(0,Y(-.1),0,Y(-.55));q.addColorStop(0,'rgba(120,170,220,0)');q.addColorStop(1,'rgba(120,170,220,.65)');g.fillStyle=q;g.fillRect(0,0,2304,640);}
 g.fillStyle='#101a28';const poly=a=>{g.beginPath();a.forEach(([x,y],i)=>i?g.lineTo(X(x),Y(y)):g.moveTo(X(x),Y(y)));g.closePath();g.fill();};poly([[3.63,.10],[3.35,.10],[3.32,.27],[3.44,.24]]);poly([[3.31,.10],[3.10,.10],[3.10,.29],[3.28,.28]]);poly([[3.80,.03],[3.67,.09],[3.52,.19],[3.62,.21],[3.9,.12]]);
 // Lächeln + Auge
 g.strokeStyle='#17365f';g.lineWidth=15;g.lineCap='round';g.beginPath();g.moveTo(X(3.86),Y(-.17));g.quadraticCurveTo(X(3.3),Y(-.42),X(2.62),Y(-.06));g.stroke();g.beginPath();g.moveTo(X(2.68),Y(-.13));g.lineTo(X(2.55),Y(.02));g.stroke();
 g.fillStyle='#17365f';g.beginPath();g.ellipse(X(2.62),Y(.46),24,28,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(X(2.62)+8,Y(.46)-10,8,0,7);g.fill();g.strokeStyle='#17365f';g.lineWidth=9;g.beginPath();g.arc(X(2.62),Y(.46)-6,46,3.9,5.6);g.stroke();
 const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;
 const nu=150,nv=64,ux=u=>4-9*Math.pow(u,1.25);const geo=gridGeo(nu,nv,(u,v)=>bp(ux(u),v*2*Math.PI),(u,v)=>{const p=bp(ux(u),v*2*Math.PI);return [(p[0]+5)/9,(p[1]+.7)/2.5];});seam(geo,nu,nv);
 {const N=geo.attributes.normal;if(N.getY(60*(nv+1)+16)<0){for(let i=0;i<N.count;i++)N.setXYZ(i,-N.getX(i),-N.getY(i),-N.getZ(i));}fixWinding(geo);}
 const HX=1.55,DY=.50,mk=door=>{const mat=new THREE.MeshPhysicalMaterial({map:tx,clearcoat:1,clearcoatRoughness:.1,roughness:.35,side:THREE.DoubleSide});mat.onBeforeCompile=s=>{s.vertexShader='varying vec3 vP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;');
   s.fragmentShader='varying vec3 vP;\n'+s.fragmentShader.replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>\nbool d=vP.x>${HX}&&vP.y>${DY.toFixed(2)};if(${door?'!d':'d'})discard;`).replace('#include <color_fragment>','#include <color_fragment>\nif(!gl_FrontFacing)diffuseColor.rgb=vec3(.10,.13,.17);');};mat.customProgramCacheKey=()=>'bel'+door;return sh(new THREE.Mesh(geo,mat));};
 const b=new THREE.Group();b.add(mk(false));const door=new THREE.Group();const dm=mk(true);dm.position.set(-HX,-BT(HX),0);door.add(dm);door.position.set(HX,BT(HX),0);b.add(door);
 b.add(box(6.0,.04,1.5,M.floor,-1.4,DY-.05,0,.01));const lamp=new THREE.Mesh(new THREE.BoxGeometry(4,.03,.12),new THREE.MeshBasicMaterial({color:0xfff2d0}));lamp.position.set(-.8,1.5,0);b.add(lamp);
 const wm=std(0xdfe6ee,{roughness:.35,side:THREE.DoubleSide}),bl=std(0x1f7ad6,{roughness:.35,side:THREE.DoubleSide});
 const L=(f,mat,n=30)=>{const q=loft(f,n);fixWinding(q);const m=sh(new THREE.Mesh(q,mat));b.add(m);};const fans=[];
 for(const s of[1,-1]){L(u=>({p:[lerp(.9,-1.75,u),lerp(-.30,.18,u),s*lerp(.3,4.7,u)],c:lerp(1.75,.45,u),t:.12,n:[1,0]}),wm,40);L(u=>({p:[lerp(-3.75,-4.5,u),lerp(.42,.55,u),s*lerp(.05,1.7,u)],c:lerp(.95,.45,u),t:.10,n:[1,0]}),wm);L(u=>({p:[lerp(-4.35,-4.7,u),lerp(.15,1.10,u),s*1.68],c:lerp(.65,.40,u),t:.10,n:[0,1]}),bl);
  const e=makeEngine();e.scale.setScalar(1.55);e.position.set(1.05,-.72,s*1.65);const py=box(.7,.22,.05,wm,-.4,.29,0,.02);e.add(py);b.add(e);fans.push(e.userData.fan);}
 L(u=>({p:[lerp(-3.1,-4.35,u),lerp(.95,2.55,u),0],c:lerp(1.6,.70,u),t:.10,n:[0,1]}),bl);
 const gear=new THREE.Group();for(const [x,z] of[[3.0,0],[-.3,.75],[-.3,-.75]])for(const q of[-1,1])gear.add(cyl(.17,.10,M.rubber,x,-1.05,z+q*.12,'z'),cyl(.09,.12,M.alu,x,-1.05,z+q*.12,'z'),cyl(.04,.6,M.alu,x,-.78,z));b.add(gear);
 return {b,door,gear,fans};}
export {THREE,ENG,ZT};
