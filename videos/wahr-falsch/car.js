// 3D-Auto aus EINER Karosseriefläche: Panels = Ausschnitte (x, s) per Shader, passen dadurch exakt zusammen.
import * as THREE from 'three';
import {RoundedBoxGeometry} from './jsm/RoundedBoxGeometry.js';
const L=2.2,W=.92,WX=1.36,WR=.345,AR=.41;
const lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
function pchip(P){const n=P.length,h=[],d=[],m=[];for(let i=0;i<n-1;i++){h[i]=P[i+1][0]-P[i][0];d[i]=(P[i+1][1]-P[i][1])/h[i];}
 m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:2/(1/d[i-1]+1/d[i]);
 return x=>{x=cl(x,P[0][0],P[n-1][0]);let i=0;while(i<n-2&&x>P[i+1][0])i++;const t=(x-P[i][0])/h[i],a=t*t*(3-2*t);
  return P[i][1]*(1-a)+P[i+1][1]*a+h[i]*(t*(1-t)*(1-t)*m[i]-t*t*(1-t)*m[i+1]);};}
const T=pchip([[-2.2,.80],[-2.08,.95],[-1.55,1.03],[-1.1,1.23],[-.55,1.40],[-.1,1.435],[.3,1.375],[.7,1.16],[1.03,.945],[1.6,.86],[2.0,.74],[2.2,.60]]);
const B=pchip([[-2.2,.77],[-2.05,.90],[-1.3,.95],[0,.90],[1.03,.875],[1.6,.80],[2.0,.695],[2.2,.57]]);
const Y0=pchip([[-2.2,.36],[-1.8,.25],[-1,.20],[1,.20],[1.8,.22],[2.2,.30]]);
const plan=x=>W*Math.pow(Math.max(0,1-Math.pow(Math.abs(x)/L,6)),1/6);
function sec(x,s){ // Punkt (y,z) auf halbem Querschnitt, s 0..3
 const w=plan(x)*(1+.035*Math.exp(-(((Math.abs(x)-WX)/.42)**2))),b=B(x),tp=T(x),c=cl((tp-b-.05)/.42),y0=Y0(x);
 const zr=w*lerp(.80,.665,c),yr=lerp(b+(tp-b)*.55,tp-.055,c);
 const low=t=>[lerp(y0,b,t),w*(1-.10*(1-t)**4-.055*t**3+.016*Math.exp(-(((t-.74)/.05)**2)))];
 const P3=low(1),P4=[yr,zr];
 const mid=t=>[lerp(P3[0],P4[0],t),lerp(P3[1],P4[1],t)+.02*c*Math.sin(Math.PI*t)];
 const top=t=>[P4[0]+(tp-P4[0])*(1-(1-t)**2),P4[1]*(1-t)];
 const raw=s=>s<=1?low(s):s<=2?mid(s-1):top(s-2);
 for(const [k,r] of [[1,.10],[2,.16]])if(Math.abs(s-k)<r){const a=raw(k-r),m=raw(k),e=raw(k+r),t=(s-k+r)/(2*r);
  return [0,1].map(i=>(1-t)**2*a[i]+2*t*(1-t)*m[i]+t*t*e[i]);}
 return raw(s);}
const xs=[];{const nW=26;for(let i=0;i<nW;i++){const w=.9*i/nW;xs.push(L*Math.pow(1-w**6,1/6));}
 const xe=L*Math.pow(1-.9**6,1/6);for(let i=0;i<=130;i++)xs.push(lerp(xe,-xe,i/130));for(let i=nW-1;i>=0;i--)xs.push(-xs[i]);}
const ss=[];for(let i=0;i<=22;i++)ss.push(i/22);for(let i=1;i<=18;i++)ss.push(1+i/18);for(let i=1;i<=16;i++)ss.push(2+i/16);
const S=[...ss.map(s=>-s),...ss.slice().reverse()];
const POS=[],SV=[],nv=S.length,nu=xs.length;
for(const x of xs)S.forEach((s,j)=>{const [y,z]=sec(x,Math.abs(s));POS.push(x,y,j<ss.length?-z:z);SV.push(j<ss.length?Math.min(s,-.0002):Math.max(s,.0002));}); // Seite über den Index, nicht über das Vorzeichen (−0!)
const idxAll=[];for(let i=0;i<nu-1;i++)for(let j=0;j<nv-1;j++){if(j===ss.length-1)continue;const a=i*nv+j,b=a+1,c=a+nv,d=c+1;idxAll.push(a,b,c,b,d,c);}
const base=new THREE.BufferGeometry();base.setAttribute('position',new THREE.Float32BufferAttribute(POS,3));base.setIndex(idxAll);base.computeVertexNormals();
{ // Orientierung prüfen (Normale am Dach muss nach oben zeigen)
 const m=Math.floor(nu/2)*nv+ss.length-1;if(base.attributes.normal.getY(m)<0){for(let i=0;i<idxAll.length;i+=3){const q=idxAll[i];idxAll[i]=idxAll[i+1];idxAll[i+1]=q;}base.setIndex(idxAll);base.computeVertexNormals();}}
{const N=base.attributes.normal;for(let i=0;i<nu;i++){const a=i*nv+ss.length-1,b=a+1;for(const q of[a,b]){const x=(N.getX(a)+N.getX(b))/2,y=(N.getY(a)+N.getY(b))/2,l=Math.hypot(x,y)||1;if(q===b){N.setXYZ(a,x/l,y/l,0);N.setXYZ(b,x/l,y/l,0);}}}}
const NOR=base.attributes.normal,PA=base.attributes.position,SA=new THREE.Float32BufferAttribute(SV,1);
// Panels: [x0,x1,s0,s1,seite(0=beide),radius]
export const PANELS={
 haube:[1.0,1.93,2.03,9,0,.06],dach:[-.66,.30,1.93,9,0,.07],front:[.35,.985,2.10,9,0,.05],heckscheibe:[-1.42,-.71,2.10,9,0,.06],
 heck:[-2.09,-1.47,2.02,9,0,.06],
 tuerVR:[-.13,.95,.13,1.05,1,.07],tuerVL:[-.13,.95,.13,1.05,-1,.07],tuerHR:[-1.10,-.16,.13,1.05,1,.07],tuerHL:[-1.10,-.16,.13,1.05,-1,.07],
 fensVR:[-.10,.70,1.13,1.86,1,.07],fensVL:[-.10,.70,1.13,1.86,-1,.07],fensHR:[-1.10,-.18,1.13,1.86,1,.09],fensHL:[-1.10,-.18,1.13,1.86,-1,.09],
 lichtV:[1.80,2.150,.74,.96,0,.03],lichtH:[-2.9,-1.90,.76,.93,0,.03],grill:[2.10,2.9,.12,.52,0,.05],
 stossV:[1.80,2.9,-9,.737,0,.04],stossH:[-2.9,-1.86,-9,.757,0,.04]};
const GLASS=['front','heckscheibe','fensVR','fensVL','fensHR','fensHL'];
const f=v=>Number(v).toFixed(4);
const GL_RB=`varying float vS;varying vec3 vP;
float rb(vec4 b,float sd,float r){if(sd*vS<-.0001)return 1.;vec2 p=vec2(vP.x,abs(vS));vec2 c=.5*(b.xz+b.yw),h=.5*(b.yw-b.xz)-r;vec2 q=abs(p-c)-h;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}`;
const call=b=>`rb(vec4(${b.slice(0,4).map(f).join(',')}),${f(b[4])},${f(b[5])})`;
function maskCode(name){
 let s=`if(length(vec2(abs(vP.x)-${f(WX)},vP.y-${f(WR)}))<${f(AR)})discard;`;
 if(name==='rohbau')s+='if((vP.x>1.80&&abs(vS)<.737)||(vP.x<-1.86&&abs(vS)<.757))discard;'+Object.values(PANELS).map(b=>`if(${call(b)}<.003)discard;`).join('');
 else{s+=`if(${call(PANELS[name])}>-.003)discard;`;if(name==='stossV')s+=`if(${call(PANELS.grill)}<.003)discard;`;}
 return s;}
export const CR={value:0};   // 0 = heil, 1 = Front gestaucht
export const crush=(x,c)=>x<=.95?x:.95+(x-.95)*(1-.42*c);
function inject(mat,name,uni){const code=maskCode(name),paint=!!uni;
 mat.onBeforeCompile=sh=>{sh.uniforms.uCr=CR;if(uni)Object.assign(sh.uniforms,uni);
  sh.vertexShader='uniform float uCr;attribute float sv;varying float vS;varying vec3 vP;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvS=sv;vP=position;{float d=max(0.,position.x-.95);transformed.x-=d*.42*uCr;float h=smoothstep(.0,.35,d)*uCr;transformed.y+=h*(.055*sin(position.x*17.+position.z*3.)+.05*sin(position.x*31.)*step(.7,position.y)+.10*smoothstep(.25,.6,d)*(1.-smoothstep(.6,1.1,d))*step(.68,position.y));transformed.z+=h*.035*sin(position.x*23.+position.y*9.);}');
  sh.fragmentShader=(paint?'uniform float uP1,uP2;uniform vec3 uCol;':'')+GL_RB+'\n'+sh.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n'+code);
  if(paint)sh.fragmentShader=sh.fragmentShader
   .replace('#include <color_fragment>',`#include <color_fragment>
    float wv=.03*sin(vP.y*23.)+.02*sin(vP.z*31.);float k1=smoothstep(-.05,.05,vP.x+wv-uP1),k2=smoothstep(-.05,.05,vP.x+wv-uP2);
    diffuseColor.rgb=mix(mix(vec3(.42,.47,.52),vec3(.80,.81,.80),k1),uCol,k2);if(!gl_FrontFacing)diffuseColor.rgb*=.35;`)
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(mix(.42,.75,k1),.30,k2);')
   .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=mix(mix(.85,.0,k1),.35,k2);')
   .replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.clearcoat=k2;');};
 mat.customProgramCacheKey=()=>name+paint;}
const geoCache={};
function panelGeo(name){if(geoCache[name])return geoCache[name];
 const g=new THREE.BufferGeometry();g.setAttribute('position',PA);g.setAttribute('normal',NOR);g.setAttribute('sv',SA);
 const p=PANELS[name];let id=idxAll;
 if(p){id=[];const m=.09;for(let i=0;i<idxAll.length;i+=3){let ok=false;for(let k=0;k<3;k++){const q=idxAll[i+k],x=POS[q*3],s=SA.getX(q),a=Math.abs(s);
   if(x>p[0]-m&&x<p[1]+m&&a>p[2]-m&&a<p[3]+m&&(p[4]===0||s*p[4]>0||a>2.9))ok=true;}if(ok)id.push(idxAll[i],idxAll[i+1],idxAll[i+2]);}}
 g.setIndex(id);
 // Mittelpunkt des Panels für schöne Drehungen
 const c=new THREE.Vector3();if(p){const x0=Math.max(p[0],-L),x1=Math.min(p[1],L),s0=Math.max(p[2],0),s1=Math.min(p[3],3),bb=new THREE.Box3();
  for(let i=0;i<=6;i++)for(let j=0;j<=6;j++){const x=lerp(x0,x1,i/6),[y,z]=sec(x,lerp(s0,s1,j/6));if(p[4]>=0)bb.expandByPoint(new THREE.Vector3(x,y,z));if(p[4]<=0)bb.expandByPoint(new THREE.Vector3(x,y,-z));}bb.getCenter(c);}
 return geoCache[name]={g,c};}
export const std=(color,o={})=>new THREE.MeshStandardMaterial({color,roughness:.5,metalness:.2,...o});
const M={steel:std(0x9aa7b4,{metalness:.9,roughness:.32}),alu:std(0xc9d2da,{metalness:.85,roughness:.38}),dark:std(0x20262e,{roughness:.6}),
 iron:std(0x4a545f,{metalness:.8,roughness:.45}),rubber:std(0x14161a,{roughness:.85,metalness:0}),black:std(0x0d0f13,{roughness:.35}),
 leather:std(0x2b2f3a,{roughness:.6,metalness:0}),cream:std(0xd8c7a8,{roughness:.65,metalness:0}),blue:std(0x2f86ff,{roughness:.4}),
 gold:std(0xf2b33d,{metalness:.6,roughness:.35}),brake:std(0xe03524,{roughness:.4}),copper:std(0xd97f3c,{metalness:.8,roughness:.35}),floor:std(0x6f7b87,{metalness:.7,roughness:.5})};
export {M};
const sh=m=>{m.castShadow=m.receiveShadow=true;return m;};
export const box=(w,h,d,mat,x=0,y=0,z=0,r=.02)=>{const m=sh(new THREE.Mesh(r?new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/2.1,h/2.1,d/2.1)):new THREE.BoxGeometry(w,h,d),mat));m.position.set(x,y,z);return m;};
export const cyl=(r,h,mat,x=0,y=0,z=0,ax='y',r2=r,n=28)=>{const m=sh(new THREE.Mesh(new THREE.CylinderGeometry(r2,r,h,n),mat));if(ax==='x')m.rotation.z=Math.PI/2;if(ax==='z')m.rotation.x=Math.PI/2;m.position.set(x,y,z);return m;};
const grp=(...c)=>{const g=new THREE.Group();c.forEach(o=>g.add(o));return g;};
const tube=(pts,r,mat)=>sh(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p))),60,r,12),mat));
const wheelG={};
function wheel(side){ // Achse = z, Außenseite = side
 const g=new THREE.Group();
 if(!wheelG.tyre){const p=[];const R=WR,h=.115;[[.225,-h*.86],[.25,-h],[R-.05,-h],[R-.012,-h*.86],[R,-h*.62],[R,-.052],[R-.012,-.045],[R-.012,-.035],[R,-.028],[R,.028],[R-.012,.035],[R-.012,.045],[R,.052],[R,h*.62],[R-.012,h*.86],[R-.05,h],[.25,h],[.225,h*.86]].forEach(q=>p.push(new THREE.Vector2(q[0],q[1])));
  wheelG.tyre=new THREE.LatheGeometry(p,56);wheelG.rim=new THREE.LatheGeometry([[.232,.105],[.238,.10],[.225,.085],[.205,.05],[.20,-.08],[.23,-.10]].map(q=>new THREE.Vector2(...q)),56);
  const s=new THREE.Shape();s.moveTo(-.034,.03);s.lineTo(.034,.03);s.lineTo(.05,.225);s.lineTo(.016,.225);s.lineTo(0,.10);s.lineTo(-.016,.225);s.lineTo(-.05,.225);s.closePath();
  wheelG.sp=new THREE.ExtrudeGeometry(s,{depth:.022,bevelEnabled:true,bevelSize:.005,bevelThickness:.006,bevelSegments:2});}
 const dbl=M.alu2||(M.alu2=std(0xc9d2da,{metalness:.85,roughness:.33,side:THREE.DoubleSide}));
 const t=sh(new THREE.Mesh(wheelG.tyre,M.rubber)),r=sh(new THREE.Mesh(wheelG.rim,dbl));t.rotation.x=r.rotation.x=Math.PI/2;g.add(t,r);
 for(let i=0;i<5;i++){const s=sh(new THREE.Mesh(wheelG.sp,dbl));s.rotation.z=i*Math.PI*2/5;s.position.z=.055;g.add(s);const a=i*Math.PI*2/5+.63;g.add(cyl(.011,.02,M.iron,Math.cos(a)*.048,Math.sin(a)*.048,.085,'z',.011,8));}
 g.add(cyl(.045,.03,M.dark,0,0,.075,'z'));
 if(side<0)g.scale.z=-1;const o=grp(g);o.userData.spin=g;return o;}
function seat(w=.5){const m=M.cream,d=M.leather;const g=grp(box(.52,.15,w,m,0,.08,0,.06),box(.50,.17,w*.62,d,.01,.085,0,.06));
 const b=grp(box(.14,.62,w,m,0,.31,0,.06),box(.15,.52,w*.6,d,.012,.30,0,.06),box(.10,.17,w*.5,m,-.01,.73,0,.045));b.position.set(-.24,.12,0);b.rotation.z=.24;g.add(b);
 g.add(box(.46,.04,.05,M.iron,0,-.03,w*.3,.01),box(.46,.04,.05,M.iron,0,-.03,-w*.3,.01));return g;}
export function makeCar(color=0xe8261c){
 const car=new THREE.Group(),P={},uni={uP1:{value:-9},uP2:{value:-9},uCol:{value:new THREE.Color(color)}};
 const lit={v:0};
 const mats={};
 const add=(name)=>{const {g,c}=panelGeo(name);let mat;
  if(GLASS.includes(name)){mat=new THREE.MeshPhysicalMaterial({color:0x0c1a26,roughness:.05,metalness:.1,transparent:true,opacity:.62,side:THREE.DoubleSide,envMapIntensity:1.6});inject(mat,name);}
  else if(name==='grill'){mat=std(0x07090c,{roughness:.4,side:THREE.DoubleSide});inject(mat,name);}
  else if(name==='lichtV'||name==='lichtH'){mat=std(name==='lichtV'?0xbfd4e6:0x5a0808,{roughness:.12,metalness:.3,emissive:name==='lichtV'?0xe9f4ff:0xff1a10,emissiveIntensity:0,side:THREE.DoubleSide});inject(mat,name);}
  else{mat=new THREE.MeshPhysicalMaterial({color:0xffffff,clearcoat:1,clearcoatRoughness:.06,side:THREE.DoubleSide});inject(mat,name,uni);}
  mats[name]=mat;const m=new THREE.Mesh(g,mat);m.frustumCulled=false;m.position.copy(c).negate();
  if(!GLASS.includes(name)){m.castShadow=true;m.receiveShadow=true;const dm=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,side:THREE.DoubleSide});inject(dm,name);dm.customProgramCacheKey=()=>'d'+name;m.customDepthMaterial=dm;}
  const o=grp(m);o.position.copy(c);o.userData.home=c.clone();car.add(o);P[name]=o;return o;};
 add('rohbau');for(const n of Object.keys(PANELS))add(n);
 const part=(name,g,x=0,y=0,z=0)=>{g.position.set(x,y,z);g.userData.home=g.position.clone();car.add(g);P[name]=g;return g;};
 // Boden + Träger (gehört zum Rohbau)
 const boden=grp(box(1.78,.035,1.5,M.floor,-.02,.235,0,.01),box(3.7,.09,.10,M.steel,0,.33,.44,.02),box(3.7,.09,.10,M.steel,0,.33,-.44,.02),box(.05,.42,1.3,M.floor,.93,.52,0,.01),box(.05,.42,1.25,M.floor,-.96,.50,0,.01),box(.62,.03,.86,M.floor,-1.72,.40,0,.01));
 for(let i=-2;i<=2;i++)boden.add(box(1.7,.03,.05,M.steel,-.02,.262,i*.28,.01));part('boden',boden);
 // Radhäuser
 const rh=new THREE.Group();const rm=M.rh||(M.rh=std(0x0c0e12,{side:THREE.DoubleSide,roughness:.9}));rm.onBeforeCompile=sh=>{sh.uniforms.uCr=CR;sh.vertexShader='uniform float uCr;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.x-=max(0.,position.x-.95)*.42*uCr;');};
 // Außenkante folgt exakt der Karosserie, innen eine geschlossene Wand
 for(const x of[-WX,WX])for(const d of[-1,1]){const n=28,p=[],id=[];for(let i=0;i<=n;i++){const a=-.12+(Math.PI+.24)*i/n,X=x+Math.cos(a)*(AR+.004),Y=WR+Math.sin(a)*(AR+.004);let lo=0,hi=1;for(let q=0;q<18;q++){const m=(lo+hi)/2;sec(X,m)[0]<Y?lo=m:hi=m;}
   const zo=sec(X,lo)[1]-.004;p.push(X,Y,d*zo,X,Y,d*.50);if(i<n)id.push(2*i,2*i+1,2*i+2,2*i+1,2*i+3,2*i+2);}
  const c0=p.length/3;p.push(x,WR,d*.50);for(let i=0;i<n;i++)id.push(c0,2*i+1,2*i+3);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(id);g.computeVertexNormals();rh.add(new THREE.Mesh(g,rm));}
 part('radhaus',rh);
 // Motor
 const mo=grp(box(.50,.30,.40,M.iron,0,.0,0,.04),box(.46,.14,.34,M.alu,0,.21,0,.03),box(.42,.07,.24,M.brake,0,.31,0,.03),box(.40,.10,.32,M.dark,0,-.19,0,.03));
 for(let i=0;i<4;i++){mo.add(cyl(.02,.07,M.black,-.15+i*.1,.37,0));mo.add(tube([[-.15+i*.1,.2,.17],[-.15+i*.1,.2,.27],[-.15+i*.08,.05,.31]],.02,M.copper));mo.add(tube([[-.15+i*.1,.2,-.17],[-.15+i*.1,.24,-.27],[-.13+i*.08,.16,-.31]],.022,M.alu));}
 mo.add(cyl(.05,.36,M.alu,.0,.14,-.32,'x'),cyl(.035,.34,M.copper,0,.03,.32,'x'),cyl(.10,.03,M.steel,.28,-.06,0,'x'),cyl(.055,.03,M.steel,.28,.14,.10,'x'),cyl(.045,.03,M.steel,.28,.12,-.12,'x'),cyl(.07,.13,M.alu,.2,.02,.27,'x'));
 mo.scale.setScalar(.80);part('motor',grp(mo),1.42,.50,0);
 const ge=grp(cyl(.18,.16,M.alu,.20,0,0,'x',.15),cyl(.14,.34,M.alu,-.04,0,0,'x',.11),cyl(.08,.18,M.iron,-.28,0,0,'x',.06));for(let i=0;i<3;i++)ge.add(cyl(.148-.012*i,.02,M.steel,.06-i*.1,0,0,'x'));
 part('getriebe',ge,.86,.44,0);
 // Achsen, Bremsen, Federn, Welle, Auspuff, Tank
 const ac=new THREE.Group();ac.add(cyl(.032,1.55,M.steel,.40,.40,0,'x'),cyl(.03,.0+1.9,M.steel,-.9,.36,0,'x'));ac.children[1].scale.y=.0001;
 for(const x of[WX,-WX]){ac.add(cyl(.035,1.44,M.steel,x,WR,0,'z'),box(.34,.07,.95,M.iron,x-.02,.24,0,.02));if(x<0)ac.add(new THREE.Mesh(new THREE.SphereGeometry(.13,24,16),M.iron)),ac.children.at(-1).position.set(x,WR,0);
  for(const z of[1,-1]){ac.add(cyl(.165,.022,M.steel,x,WR,z*.70,'z'),cyl(.07,.07,M.iron,x,WR,z*.71,'z'),box(.09,.15,.08,M.brake,x-.13,WR+.05,z*.70,.02));
   const pts=[];for(let i=0;i<=90;i++){const a=i/90*Math.PI*2*5;pts.push(new THREE.Vector3(Math.cos(a)*.062,i/90*.32,Math.sin(a)*.062));}
   const sp=sh(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),120,.011,8),M.gold));sp.position.set(x,.42,z*.56);ac.add(sp,cyl(.026,.42,M.dark,x,.55,z*.56),box(.10,.04,.34,M.iron,x,.33,z*.50,.01));}}
 part('achsen',ac);
 const au=grp(tube([[1.1,.40,.28],[.8,.22,.26],[.2,.19,.22],[-.7,.19,.22],[-1.1,.22,.40],[-1.6,.30,.44],[-2.12,.29,.46]],.03,M.alu),cyl(.085,.42,M.alu,-.25,.19,.22,'x'),cyl(.045,.12,M.steel,-2.12,.29,.46,'x'),box(.5,.17,.7,M.dark,-.88,.30,-.05,.05));part('auspuff',au);
 // Innenraum
 const co=grp(box(.30,.24,1.36,M.leather,0,0,0,.08),box(.34,.05,1.38,M.cream,-.02,.10,0,.02),box(.02,.13,.34,M.screen||(M.screen=std(0x0a1c30,{emissive:0x2aa8ff,emissiveIntensity:.9})),-.17,.19,.02,.01),box(.02,.10,.28,M.screen,-.17,.16,-.36,.01),box(.62,.14,.20,M.leather,-.38,-.17,0,.04),cyl(.018,.13,M.alu,-.45,-.06,0));
 const lr=grp(sh(new THREE.Mesh(new THREE.TorusGeometry(.165,.018,12,36),M.black)),box(.30,.035,.02,M.dark),cyl(.05,.03,M.dark,0,0,0,'z'),box(.03,.16,.02,M.dark,0,-.08,0));lr.rotation.y=-Math.PI/2;lr.rotation.order='YXZ';lr.rotation.x=-.35;lr.position.set(-.30,.06,-.36);co.add(lr);
 part('cockpit',co,.74,.80,0);
 part('sitzVL',seat(),.12,.36,-.36);part('sitzVR',seat(),.12,.36,.36);const sh2=seat(1.16);sh2.scale.setScalar(.84);part('sitzH',grp(sh2),-.56,.36,0);
 // Räder
 for(const [n,x,z] of[['radVR',WX,1],['radVL',WX,-1],['radHR',-WX,1],['radHL',-WX,-1]])part(n,wheel(z),x,WR,z*.80);
 // Kennzeichen + Spiegel
 const sp=grp();for(const z of[-1,1])sp.add(box(.10,.11,.19,M.black,.72,.98,z*.955,.045),box(.05,.03,.12,M.black,.74,.93,z*.87,.01));part('spiegel',sp);
 return {car,P,uni,mats,glass:GLASS,
  reset(){for(const k in P){const o=P[k];o.visible=true;o.position.copy(o.userData.home);o.rotation.set(0,0,0);o.scale.setScalar(1);if(o.userData.spin)o.userData.spin.rotation.z=0;}car.position.set(0,0,0);car.rotation.set(0,0,0);car.scale.setScalar(1);uni.uP1.value=uni.uP2.value=-9;this.light(0);},
  light(v){mats.lichtV.emissiveIntensity=v*2.6;mats.lichtH.emissiveIntensity=v*1.8;},
  off(n,x,y,z){P[n].position.copy(P[n].userData.home).add(new THREE.Vector3(x,y,z));},
  only(list){for(const k in P)P[k].visible=list.includes(k);},hide(list){for(const k of list)P[k].visible=false;}};}
export {THREE,WX,WR,sec};
