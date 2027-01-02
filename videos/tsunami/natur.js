// Realistische Naturwelt: Himmel, Meer (Wellen, Schaum, Spiegelung), Küste, Querschnitt. Einheit Meter, +x = Richtung Land
import * as THREE from './three.module.min.js';
import {weld} from './jsm/mv.js';export {THREE};
const cl=(t,a=0,b=1)=>Math.min(b,Math.max(a,t)),lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x);};
const rnd=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s);};
export const R=new THREE.WebGLRenderer({antialias:!!window.AA,preserveDrawingBuffer:true,logarithmicDepthBuffer:false});
R.shadowMap.enabled=true;R.shadowMap.autoUpdate=false;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1;
export const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,1080/1920,.5,16000);
/* ---------- Texturen (kachelbar) ---------- */
const TN=512;
function pnoise(P,seed){const g=new Float32Array(P*P);for(let i=0;i<P*P;i++)g[i]=rnd(i*1.37+seed);return(u,v)=>{const X=u*P,Y=v*P,i=Math.floor(X),j=Math.floor(Y);let f=X-i,h=Y-j;f=f*f*f*(f*(f*6-15)+10);h=h*h*h*(h*(h*6-15)+10);const q=(a,b)=>g[((b%P+P)%P)*P+((a%P+P)%P)];return lerp(lerp(q(i,j),q(i+1,j),f),lerp(q(i,j+1),q(i+1,j+1),f),h);};}
const fb=(s,p0,o)=>{const L=[...Array(o)].map((_,i)=>pnoise(p0<<i,s+i*17.3));return(u,v)=>{let a=.5,r=0,n=0;for(const f of L){r+=a*f(u,v);n+=a;a*=.52;}return r/n;};};
function tex(data,enc=THREE.HalfFloatType){const h=new Uint16Array(data.length);for(let i=0;i<data.length;i++)h[i]=THREE.DataUtils.toHalfFloat(data[i]);const t=new THREE.DataTexture(h,TN,TN,THREE.RGBAFormat,enc);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t;}
// tW: Wellen-Neigung (rg), Höhe (b) aus vielen Wellenzügen
const tW=(()=>{const h=new Float32Array(TN*TN),WV=[];for(let i=0;i<46;i++){const K=3+38*rnd(i*3.1)**1.7,a=(rnd(i*5.3)-.5)*2.5,kx=Math.round(K*Math.cos(a)),kz=Math.round(K*Math.sin(a)),m=Math.hypot(kx,kz)||1;WV.push([kx,kz,rnd(i*9.7)*6.283,1/Math.pow(m,1.25)]);}
 const C=new Float32Array(TN);for(let i=0;i<TN;i++)C[i]=Math.sin(i/TN*6.28318);const sn=a=>C[((a%TN)+TN)%TN|0];
 for(const [a,b,p,A] of WV){const P=Math.round(p/6.28318*TN);for(let j=0;j<TN;j++){let n=b*j+P;for(let i=0;i<TN;i++,n+=a){const s=sn(n);h[j*TN+i]+=A*(s+.28*s*s*Math.sign(s)+.25*Math.abs(s));}}}
 const d=new Float32Array(TN*TN*4),g=(i,j)=>h[((j+TN)%TN)*TN+((i+TN)%TN)];let q=0;for(let j=0;j<TN;j++)for(let i=0;i<TN;i++){const o=(j*TN+i)*4;d[o]=(g(i+1,j)-g(i-1,j));d[o+1]=(g(i,j+1)-g(i,j-1));d[o+2]=h[j*TN+i];q+=d[o]**2+d[o+1]**2;}q=Math.sqrt(q/(TN*TN));for(let o=0;o<d.length;o+=4){d[o]/=q;d[o+1]/=q;}return tex(d);})();
// tN: r=Wolken-Rauschen, g=feines Rauschen, b=Schaum-Netz, a=Neigung für Boden
const tN=(()=>{const A=fb(3,4,6),B=fb(41,16,5),d=new Float32Array(TN*TN*4),P=26,px=[],py=[];for(let i=0;i<P*P;i++){px.push(rnd(i*2.17+5));py.push(rnd(i*3.91+8));}
 for(let j=0;j<TN;j++)for(let i=0;i<TN;i++){const u=i/TN,v=j/TN,o=(j*TN+i)*4,a=A(u,v);d[o]=a;d[o+1]=B(u,v);const X=u*P+(a-.5)*5,Y=v*P+(d[o+1]-.5)*3,I=Math.floor(X),J=Math.floor(Y);let m=9,m2=9;for(let b=-1;b<2;b++)for(let c=-1;c<2;c++){const n=((J+b+P)%P)*P+((I+c+P)%P),D=Math.hypot(I+c+px[n]-X,J+b+py[n]-Y);if(D<m){m2=m;m=D;}else if(D<m2)m2=D;}d[o+2]=cl(1-(m2-m)*2.1);}
 for(let j=0;j<TN;j++)for(let i=0;i<TN;i++)d[(j*TN+i)*4+3]=(d[(j*TN+(i+1)%TN)*4+1]-d[(j*TN+(i+TN-1)%TN)*4+1])*8;return tex(d);})();
/* ---------- Gelände ---------- */
const nA=fb(77,4,5);const coast=z=>28*Math.sin(z*.0075+.6)+11*Math.sin(z*.021+1.9);
export function TT(x,z){const s=x+coast(z),n=nA(x/900+.31,z/900+.17),n2=nA(x/140+.7,z/140+.2);let y;
 if(s<0){const a=-s;y=-42*(1-Math.exp(-a*.032/42))-(n2-.5)*2.4*ss(25,120,a)+(n2-.5)*.5;}else y=.055*Math.min(s,55)+.018*Math.max(0,s-55)+(n2-.5)*.5*ss(0,40,s);
 y+=ss(190,760,s)*170*(.35+1.15*n)*(.75+.25*n2);
 for(const [z0,w,h] of[[-560,150,95],[690,190,120]]){const g=Math.exp(-(((z-z0)/w)**2));y=Math.max(y,-42+(h+42)*g*ss(-330,-40,s)*(.62+.75*n)+(n2-.5)*14*g);}
 return y;}
const BX=[-1000,800],BZ=[-900,900],BN=768;
const tH=(()=>{const h=new Uint16Array(BN*BN*4);for(let j=0;j<BN;j++)for(let i=0;i<BN;i++){const o=(j*BN+i)*4;h[o]=THREE.DataUtils.toHalfFloat(TT(lerp(...BX,(i+.5)/BN),lerp(...BZ,(j+.5)/BN)));}const t=new THREE.DataTexture(h,BN,BN,THREE.RGBAFormat,THREE.HalfFloatType);t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;return t;})();
/* ---------- gemeinsame Uniforms + GLSL ---------- */
export const U={uT:{value:0},uSun:{value:new THREE.Vector3(-.55,.36,.62).normalize()},uL:{value:0},uSw:{value:.35},uF1:{value:new THREE.Vector4(-9000,10,14,0)},uF2:{value:new THREE.Vector4(-9000,10,14,0)},uF3:{value:new THREE.Vector4(-9000,10,14,0)},uHump:{value:new THREE.Vector4(0,0,60,60)},uMud:{value:0},uCov:{value:.50},uFog:{value:.00022},uC:{value:new THREE.Vector2()},uDeep:{value:0},uWet:{value:.6},uClip:{value:0},uFlat:{value:0},
 tW:{value:tW},tN:{value:tN},tH:{value:tH},uMode:{value:0},uB:{value:0},uSlip:{value:0},uGlow:{value:0},uDust:{value:0}};
const SKY=`uniform vec3 uSun;uniform float uT,uCov;uniform sampler2D tN;
const vec3 HOR=vec3(.52,.65,.79),ZEN=vec3(.045,.145,.40);
vec3 skyBase(vec3 d){float h=max(d.y,0.);float s=max(dot(d,uSun),0.);vec3 c=mix(HOR,ZEN,1.-exp(-h*3.2));c+=vec3(1.,.72,.42)*(.30*pow(s,6.)*(1.-h*.6)+.5*pow(s,60.));return c;}
vec3 sky(vec3 d,float disk){vec3 c=skyBase(d);float h=max(d.y,0.);if(h>.004){vec2 p=d.xz/(h+.16);vec2 q=p*.19+vec2(uT*.0012,.0);float n=textureGrad(tN,q,dFdx(q)*.5,dFdy(q)*.5).r*.7+texture(tN,q*3.1+.3).g*.3;float n2=texture(tN,q+uSun.xz*.022).r*.7+.15;float m=smoothstep(uCov,uCov+.17,n)*smoothstep(.004,.12,h);float lit=clamp(.78+(n-n2)*4.2,.32,1.25);float s=max(dot(d,uSun),0.);vec3 cc=mix(vec3(.50,.56,.66),vec3(1.12,1.06,.98),lit)+vec3(1.,.8,.5)*pow(s,8.)*.5;c=mix(c,cc,m*.93);disk*=1.-m;}
 return c+vec3(1.,.9,.7)*disk*smoothstep(.9994,.9998,dot(d,uSun))*30.;}`;
const SURF=`uniform vec4 uF1,uF2,uF3,uHump;uniform float uL,uSw,uMode;
float frontX(vec4 f,float z){vec2 n=textureLod(tN,vec2(z*.0011+f.w,f.w*.37),0.).rg;return f.x+(n.r-.5)*f.z*5.+(textureLod(tN,vec2(z*.006,f.w+.5),0.).g-.5)*f.z*1.6;}
float prof(vec4 f,float q){float a=smoothstep(0.,f.z,q);return f.y*a*(1.+.22*exp(-pow((q-f.z)/(f.z*1.3),2.)));}
float swell(vec2 p){float t=uT;return uSw*(.55*sin(p.x*.105-t*.95+p.y*.021)+.33*sin(p.x*.19-t*1.35-p.y*.06+1.)+.22*sin(p.x*.33+p.y*.17-t*1.8)+.16*sin(p.y*.41-p.x*.22-t*2.1));}
float hump(float x){float d=x-uHump.x;return uHump.y*exp(-d*d/(d>0.?uHump.w*uHump.w:uHump.z*uHump.z));}
float W(vec2 p){float y=uL+swell(p)+hump(p.x);if(uMode>1.5)y+=uHump.y*.0;float hv=.80+.45*textureLod(tN,vec2(p.y*.0045+uF1.w,.77),0.).r;y+=hv*prof(uF1,frontX(uF1,p.y)-p.x)+prof(uF2,frontX(uF2,p.y)-p.x)+prof(uF3,frontX(uF3,p.y)-p.x);
 float q=frontX(uF1,p.y)-p.x,b=smoothstep(0.,uF1.z*.7,q);if(b>0.)y+=uF1.y*b*(.20*(textureLod(tN,p*.011-vec2(uT*.03,0.),0.).g-.5)+.10*(textureLod(tN,p*.035-vec2(uT*.07,0.),0.).g-.5))*exp(-q/260.);return y;}`;
/* ---------- Himmel ---------- */
const dome=new THREE.Mesh(new THREE.SphereGeometry(9000,48,32),new THREE.ShaderMaterial({uniforms:U,side:THREE.BackSide,depthWrite:false,vertexShader:`varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:SKY+`varying vec3 vD;void main(){vec3 d=normalize(vD);gl_FragColor=vec4(d.y<0.?HOR*.92:sky(d,1.),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));dome.frustumCulled=false;dome.renderOrder=-10;S.add(dome);
{const e=new THREE.Scene(),d=dome.clone();d.material=dome.material.clone();d.material.uniforms=U;d.material.toneMapped=false;e.add(d);R.toneMapping=THREE.NoToneMapping;const pm=new THREE.PMREMGenerator(R);S.environment=pm.fromScene(e,0,1,20000).texture;R.toneMapping=THREE.ACESFilmicToneMapping;S.environmentIntensity=.55;}
export const sun=new THREE.DirectionalLight(0xfff0d8,3.4);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0008;sun.shadow.normalBias=.15;S.add(sun,sun.target);
let shK='';export function shadow(x,y,z,r){const key=[x,y,z,r].map(a=>a.toFixed(1)).join()+(coastG.visible?1:0)+(ship.visible?1:0);if(key===shK)return;shK=key;R.shadowMap.needsUpdate=true;const c=sun.shadow.camera;c.left=c.bottom=-r;c.right=c.top=r;c.near=1;c.far=900+r*2;c.updateProjectionMatrix();sun.target.position.set(x,y,z);sun.position.set(x,y,z).addScaledVector(U.uSun.value,600);}
S.fog=new THREE.FogExp2(new THREE.Color().setRGB(.52,.65,.79,THREE.LinearSRGBColorSpace),.00022);
// Nebel aller Standard-Materialien mit Himmelsfarbe
/* ---------- Meer ---------- */
const GN=[330,190];const wg=(()=>{const g=new THREE.BufferGeometry(),[a,b]=GN,p=new Float32Array((a+1)*(b+1)*3),id=[];let o=0;for(let j=0;j<=b;j++)for(let i=0;i<=a;i++){p[o++]=i/a*2-1;p[o++]=0;p[o++]=j/b*2-1;}for(let j=0;j<b;j++)for(let i=0;i<a;i++){const n=j*(a+1)+i;id.push(n,n+a+1,n+1,n+1,n+a+1,n+a+2);}g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setIndex(id);return g;})();
export const water=new THREE.Mesh(wg,new THREE.ShaderMaterial({uniforms:U,transparent:true,side:THREE.DoubleSide,vertexShader:`uniform vec3 uSun;uniform float uT,uClip;uniform sampler2D tN;uniform vec2 uC;`+SURF+`varying vec3 vP,vN;varying vec4 vF;
void main(){vec2 u=position.xz;vec2 p=uC+sign(u)*(vec2(70.,110.)*abs(u)+vec2(7900.)*pow(abs(u),vec2(5.)));if(uClip>.5)p.y=-(pow(u.y*.5+.5,3.)*6000.);
 float y=W(p),e=.8;vN=normalize(vec3(y-W(p+vec2(e,0.)),e,y-W(p+vec2(0.,e))));
 float q=frontX(uF1,p.y)-p.x,q2=frontX(uF2,p.y)-p.x,q3=frontX(uF3,p.y)-p.x;vF=vec4(q/uF1.z,q2/uF2.z,q3/uF3.z,y-uL);
 vP=vec3(p.x+uF1.y*.45*smoothstep(.45,.95,vF.x)*(1.-smoothstep(1.,1.7,vF.x)),y,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
 fragmentShader:SKY+`uniform sampler2D tW,tH;uniform float uMud,uFog,uDeep,uL,uFlat;uniform vec4 uF1;varying vec3 vP,vN;varying vec4 vF;
float fr(float q,float w){return smoothstep(-.35,.05,q)*(.95*exp(-pow(max(q-.02,0.)/.20,2.))+.34*smoothstep(.0,.3,q)*(1.-smoothstep(.7,.9,q))+.62*exp(-pow((q-1.02)/.20,2.))+.42*exp(-max(q-1.,0.)*.12)*step(.9,q));}
void main(){float dist=distance(cameraPosition,vP);vec3 V=(cameraPosition-vP)/dist;vec2 p=vP.xz;
 float bed=texture(tH,(p-vec2(-1000.,-900.))/vec2(1800.)).r;float dep=uDeep>.5?60.:max(vP.y-bed,0.);if(uDeep<.5&&vP.y<bed-.02)discard;
 vec2 s=texture(tW,p/170.+vec2(-uT*.010,.002*uT)).rg*.075+texture(tW,p.yx/61.+vec2(uT*.006,-uT*.021)).gr*.085+texture(tW,p/19.+vec2(-uT*.065,uT*.01)).rg*.085+texture(tW,p.yx/5.7+vec2(uT*.07,-uT*.11)).gr*.07;
 s*=mix(.45,1.,smoothstep(.0,2.5,dep))*(1.-uFlat);float turb=smoothstep(0.,.3,vF.x)*exp(-max(vF.x,0.)*.05);
 vec3 N=normalize(normalize(vN)+vec3(-s.x,0.,-s.y)*(1.+.8*turb));if(dot(N,V)<0.)N=normalize(N-1.1*dot(N,V)*V);
 float nv=max(dot(N,V),0.02),F=.02+.98*pow(1.-nv,5.)*(1.-.35*smoothstep(200.,3000.,dist));vec3 Rf=reflect(-V,N);Rf.y=abs(Rf.y)+.02;Rf=normalize(Rf);
 vec3 refl=sky(Rf,0.);float gl=max(dot(Rf,uSun),0.);refl+=vec3(1.,.86,.62)*(pow(gl,900.)*40.+pow(gl,110.)*2.2)*smoothstep(-.02,.1,uSun.y);
 float light=.55+.6*max(dot(normalize(vN+vec3(-s.x,0.,-s.y)*.6),uSun),0.);
 vec3 deep=vec3(.006,.050,.078),shal=vec3(.030,.20,.205);vec3 body=mix(shal,deep,1.-exp(-dep*.11));
 float up=clamp(vF.w/max(uF1.y,1.),0.,1.)*step(0.,vF.x)*(1.-smoothstep(1.,2.2,vF.x));body=mix(body,vec3(.022,.135,.125)*(1.+1.6*pow(max(dot(-V,uSun),0.),2.)),up*.75);
 float mud=uMud*smoothstep(-.2,.6,vF.x);body=mix(body,vec3(.205,.152,.092),mud*.85);body*=light*1.25;
 body+=vec3(.01,.06,.055)*max(vF.w,0.)*.10*pow(max(dot(-V,uSun),0.),3.)*(1.-mud);
 vec3 col=mix(body,refl,F*(1.-.35*mud));
 // Schaum
 vec2 fl=p-vec2(uT*1.2,0.);float net=texture(tN,fl/24.).b*.55+texture(tN,fl/8.3+.4).b*.45,fine=texture(tN,p/6.1).g,big=texture(tN,p/130.).r;
 float a=max(fr(vF.x,1.),max(fr(vF.y,1.),fr(vF.z,1.)));
 a=max(a,mud*1.05*smoothstep(-.05,.1,vF.x)*(1.-smoothstep(1.1,2.2,vF.x)));
 if(vF.x>.0&&vF.x<1.1){float st=texture(tN,vec2(p.y/9.,vP.y/42.-uT*.10)).b;a*=mix(1.,.45+.85*st,.8);}
 float sh=0.;if(uDeep<.5){float ph=dep*3.4+uT*.75+big*9.;sh=smoothstep(2.2,.0,dep)*(.34+.62*smoothstep(.55,1.,sin(ph)*.5+.5));sh=max(sh,smoothstep(.16,.02,dep)*.95);}
 float cap=smoothstep(.56,.74,big)*.30*(1.-uFlat)+mud*.34*smoothstep(.42,.60,texture(tN,p/47.).r);a=clamp(max(max(a,sh*.95),cap),0.,1.);
 float tx=net*.62+fine*.38;float foam=smoothstep(1.02-a,1.30-a,tx+.10*a)*smoothstep(0.,.10,a);foam=mix(foam,a*.55,smoothstep(400.,2500.,dist));
 vec3 fc=mix(vec3(.80,.85,.88),vec3(.62,.56,.47),mud*.75)*(.50+.62*max(dot(normalize(N+vec3((fine-.5)*.9,0.,(net-.5)*.7)),uSun),0.))*(.78+.3*fine);
 col=mix(col,fc,foam*.94);
 float al=uDeep>.5?1.:max(1.-exp(-dep*mix(.75,3.,mud)),max(foam,F*.9*smoothstep(0.,.12,dep)));
 float fg=1.-exp(-dist*uFog);col=mix(col,skyBase(normalize(vec3(-V.x,.02,-V.z)))*.97,fg);
 gl_FragColor=vec4(col,al);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));water.frustumCulled=false;water.renderOrder=5;S.add(water);
/* ---------- Gischt ---------- */
const NS=5200;export const spray=new THREE.Points((()=>{const g=new THREE.BufferGeometry(),p=new Float32Array(NS*3),r=new Float32Array(NS*3);for(let i=0;i<NS;i++){p[i*3]=rnd(i*1.3);p[i*3+1]=rnd(i*2.9+4);p[i*3+2]=rnd(i*4.1+9);r[i*3]=rnd(i*5.7);r[i*3+1]=rnd(i*7.3);r[i*3+2]=rnd(i*8.9);}g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('r',new THREE.BufferAttribute(r,3));return g;})(),new THREE.ShaderMaterial({uniforms:{...U,uSpr:{value:1},uPx:{value:1}},transparent:true,depthWrite:false,vertexShader:`uniform vec3 uSun;uniform float uT,uSpr,uPx;uniform sampler2D tN;uniform vec2 uC;attribute vec3 r;varying float vA,vS;`+SURF+`void main(){float z=uC.y+(position.x-.5)*(position.y<.5?140.:620.);float life=fract(uT*(.22+.25*r.x)+position.y);vec4 f=uF1;float base=position.z<.45?1.:.1;
 float x=frontX(f,z)-f.z*base+(f.y*.45*base)+life*(4.+f.y*.45*r.y)*(base>.5?1.:.9);float y=W(vec2(frontX(f,z)-f.z*base,z))+(1.1*life-1.5*life*life)*f.y*(.14+.40*r.z)+f.y*.03;
 vec4 mv=viewMatrix*vec4(x,y,z+(r.y-.5)*6.*life,1.);gl_Position=projectionMatrix*mv;float sz=(.5+f.y*.13*(.35+r.x*r.x*1.3))*(.55+1.6*life);gl_PointSize=clamp(sz*uPx/-mv.z,1.,240.);vA=uSpr*smoothstep(0.,.12,life)*(1.-life)*(1.-life)*exp(mv.z*.0009);vS=r.y;}`,
 fragmentShader:`uniform sampler2D tN;uniform float uMud;varying float vA,vS;void main(){vec2 c=gl_PointCoord-.5;float d=length(c);float n=texture(tN,c*.22+vS*7.).r;float a=smoothstep(.5,.05,d+(n-.5)*.55)*vA*.42;if(a<.01)discard;gl_FragColor=vec4(mix(vec3(.90,.94,.97),vec3(.66,.60,.52),uMud*.6),a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));spray.frustumCulled=false;spray.renderOrder=7;S.add(spray);
/* ---------- Geländeoberfläche ---------- */
const landMat=new THREE.MeshStandardMaterial({color:0xffffff,roughness:1});landMat.onBeforeCompile=s=>{Object.assign(s.uniforms,{tN:U.tN,uWet:U.uWet,uL:U.uL,uT:U.uT});
 s.vertexShader='varying vec3 vWp;varying vec3 vWn;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvWp=(modelMatrix*vec4(position,1.)).xyz;vWn=normalize(mat3(modelMatrix)*normal);');
 s.fragmentShader='varying vec3 vWp;varying vec3 vWn;uniform sampler2D tN;uniform float uWet,uL,uT;float gWet,gPud;\n'+s.fragmentShader.replace('#include <color_fragment>',`
 vec2 wp=vWp.xz;vec4 n1=texture2D(tN,wp/210.),n2=texture2D(tN,wp/23.),n3=texture2D(tN,wp/3.1),n4=texture2D(tN,wp/61.);float sl=1.-normalize(vWn).y;
 vec3 sand=mix(vec3(.56,.44,.28),vec3(.68,.56,.39),n2.g)*(.92+.16*n3.g);float yy=vWp.y;
 vec3 grass=mix(vec3(.060,.105,.028),vec3(.135,.165,.050),n2.r*.6+n3.g*.4);vec3 forest=mix(vec3(.018,.045,.014),vec3(.060,.105,.030),smoothstep(.35,.65,texture2D(tN,wp/14.).b*.6+n2.g*.4));
 vec3 rock=mix(vec3(.13,.115,.10),vec3(.34,.30,.26),n2.g*.5+n3.g*.5)*(.7+.5*texture2D(tN,vec2(yy*.06+n4.r*.5,wp.x*.004+wp.y*.004)).g);
 float g=smoothstep(2.4,3.6,yy+(n4.r-.5)*3.);vec3 c=mix(sand,grass,g);c=mix(c,forest,smoothstep(8.,22.,yy+(n4.r-.5)*12.));c=mix(c,rock,smoothstep(.26,.44,sl+(n2.g-.5)*.18));
 vec3 mudc=mix(vec3(.19,.150,.100),vec3(.27,.215,.145),n2.r);mudc=mix(mudc,vec3(.075,.085,.045),smoothstep(.56,.70,n4.r)*smoothstep(-.8,-2.5,yy)*.8);c=mix(c,mudc,smoothstep(.3,-1.6,yy)*.8);
 gWet=smoothstep(uWet+.25,uWet-.25,yy+(n4.r-.5)*.6);gPud=gWet*smoothstep(.475,.425,texture2D(tN,wp/74.,2.5).r+(n2.r-.5)*.05)*smoothstep(.10,.03,sl);
 c*=mix(1.,.56,gWet);c=mix(c,c*.42+vec3(.012,.028,.034),gPud*.85);diffuseColor.rgb=c;`).replace('#include <roughnessmap_fragment>',`float roughnessFactor=mix(mix(.95,.42,gWet),.04,gPud);`).replace('#include <normal_fragment_maps>',`
 {vec2 q=vWp.xz;float e=.35;float h0=texture2D(tN,q/3.1).g,hx=texture2D(tN,(q+vec2(e*.2,0.))/3.1).g,hz=texture2D(tN,(q+vec2(0.,e*.2))/3.1).g;float H0=texture2D(tN,q/23.).g,Hx=texture2D(tN,(q+vec2(e,0.))/23.).g,Hz=texture2D(tN,(q+vec2(0.,e))/23.).g;
  float rp=cos((q.x+2.5*texture2D(tN,q/31.).r*6.)*5.2)*.16*smoothstep(.8,-.3,vWp.y)*exp(-length(vViewPosition)*.02);float am=mix(1.,.12,gPud);
  vec3 wn=normalize(vWn);wn=normalize(wn-vec3((hx-h0)*1.5+(Hx-H0)*2.6+rp,0.,(hz-h0)*1.5+(Hz-H0)*2.6)*am*(vWp.y>3.?.45:.8));normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}`);};
const gridLand=(X,Z)=>{const g=new THREE.BufferGeometry(),p=[],id=[],a=X.length,b=Z.length;for(const z of Z)for(const x of X)p.push(x,TT(x,z),z);for(let j=0;j<b-1;j++)for(let i=0;i<a-1;i++){const n=j*a+i;id.push(n,n+a,n+1,n+1,n+a,n+a+1);}g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(id);g.computeVertexNormals();return g;};
const nonu=(a,b,n,c,pw)=>[...Array(n+1)].map((_,i)=>{const u=i/n*2-1;return c+(u<0?-(c-a):(b-c))*Math.abs(u)**pw;});
export const land=new THREE.Mesh(gridLand(nonu(-1000,1500,340,20,1.9),nonu(-1500,1500,300,0,1.7)),landMat);land.receiveShadow=true;land.castShadow=true;S.add(land);
/* ---------- Bewuchs, Häuser, Boote ---------- */
const coastG=new THREE.Group();S.add(coastG);export {coastG};
function merge(L){const p=[],n=[],c=[];for(const [g0,col,m] of L){const g=(g0.index?g0.toNonIndexed():g0.clone());if(m)g.applyMatrix4(m);g.computeVertexNormals();const P=g.attributes.position,N=g.attributes.normal,C=new THREE.Color(col);for(let i=0;i<P.count;i++){p.push(P.getX(i),P.getY(i),P.getZ(i));n.push(N.getX(i),N.getY(i),N.getZ(i));c.push(C.r,C.g,C.b);}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));return g;}
const MX=(x,y,z,rx=0,ry=0,rz=0,s=1)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),new THREE.Vector3(s,s,s));
const frei=(X,z)=>[[34,18,15],[98,58,13],[78,40,16],[30,26,18],[60,30,14],[62,92,18],[-15,24,6]].every(([a,b,r])=>Math.hypot(X-a,z-b)>r);
const inst=(g,L,mat)=>{const m=new THREE.InstancedMesh(g,mat,L.length);L.forEach((a,i)=>{m.setMatrixAt(i,a[0]);if(a[1])m.setColorAt(i,new THREE.Color(a[1]));});m.castShadow=m.receiveShadow=true;m.frustumCulled=false;coastG.add(m);return m;};
const vm=(o={})=>new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85,side:THREE.DoubleSide,...o});
const palm=(()=>{const L=[],cv=new THREE.CatmullRomCurve3([[0,-.6,0],[.25,2.6,0],[.9,5.6,0],[2,8.6,0]].map(a=>new THREE.Vector3(...a)));L.push([new THREE.TubeGeometry(cv,10,.17,7),0x6b5a45]);const T=[];
 for(let f=0;f<17;f++){const a=f*2.399,el=.75-.085*f+.2*rnd(f),len=3.3+.9*rnd(f*3),pt=u=>{const r=len*u*(1-.10*u),y=Math.sin(el)*len*u-2.6*u*u*(1+.05*f);return new THREE.Vector3(2+Math.cos(a)*r,8.55+y,Math.sin(a)*r);};const sd=new THREE.Vector3(-Math.sin(a),0,Math.cos(a));
  for(let i=1;i<15;i++){const u=i/15,A=pt(u),B=pt(u+.05),w=.95*Math.sin(Math.PI*(.12+.85*u));for(const s of[-1,1]){const C=pt(u+.10).addScaledVector(sd,s*w).add(new THREE.Vector3(0,-.42*w,0));T.push(A.x,A.y,A.z,B.x,B.y,B.z,C.x,C.y,C.z);}}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(T,3));L.push([g,0x3c5a20]);return merge(L);})();
{const L=[];for(let i=0;L.length<210&&i<4000;i++){const z=(rnd(i*3.7)-.5)*760,s=50+rnd(i*1.9)**1.6*120,X=s-coast(z),y=TT(X,z);if(y>14||y<2.3||!frei(X,z))continue;L.push([MX(X,y-.1,z,(rnd(i)-.5)*.12,rnd(i*5)*6.28,(rnd(i*7)-.5)*.16,.85+.55*rnd(i*9)),new THREE.Color().setHSL(.25+.05*rnd(i*2),.12,.72+.25*rnd(i*4))]);}inst(palm,L,vm());}
{const g=new THREE.IcosahedronGeometry(1,2),P=g.attributes.position,v=new THREE.Vector3();for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);const k=1+.26*Math.sin(v.x*5.1+v.y*3)*Math.sin(v.z*4.7+1)+.16*Math.sin(v.x*11+v.z*9);P.setXYZ(i,v.x*k,v.y*k*.85+.35,v.z*k);}const T=weld(THREE,g);{const q=T.attributes.position,n=T.attributes.normal;for(let i=0;i<q.count;i++){v.fromBufferAttribute(q,i);v.y-=.2;v.normalize();n.setXYZ(i,v.x*.6+.4*n.getX(i),v.y*.6+.4*n.getY(i)+.1,v.z*.6+.4*n.getZ(i));}}const L=[];
 for(let i=0;L.length<4200&&i<26000;i++){const z=(rnd(i*3.13+2)-.5)*1500,X=60+rnd(i*1.71)**1.25*560-coast(z),y=TT(X,z);if(y<3.2||y>130||!frei(X,z))continue;const s=X+coast(z);if(s<200&&rnd(i*6.1)>.22)continue;const r=2.2+3.4*rnd(i*4.4)*Math.min(1,y/12);L.push([new THREE.Matrix4().compose(new THREE.Vector3(X,y+r*.25,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,rnd(i)*6.28,0)),new THREE.Vector3(r,r*(.8+.5*rnd(i*8)),r)),new THREE.Color().setHSL(.24+.07*rnd(i*2.2),.46,.055+.055*rnd(i*9.1))]);}{const mt=new THREE.MeshStandardMaterial({roughness:1,envMapIntensity:.6});mt.onBeforeCompile=q=>{q.uniforms.tN=U.tN;q.vertexShader='varying vec3 vWp;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvWp=(instanceMatrix*vec4(position,1.)).xyz;');q.fragmentShader='varying vec3 vWp;uniform sampler2D tN;\n'+q.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nvec3 Q=vWp/7.;float lf=texture2D(tN,Q.xy+Q.z*.7).g*.5+texture2D(tN,Q.zy*1.7+Q.x*.3).g*.5;float nv=abs(dot(normalize(vNormal),normalize(vViewPosition)));if(lf>.44+nv*.5)discard;diffuseColor.rgb*=.10+2.5*pow(lf,1.9);');};const w=inst(T,L,mt);}}
const house=(roof)=>{const L=[];const w=9,d=7,h=3.1,B=(a,b,c,x,y,z,col)=>L.push([new THREE.BoxGeometry(a,b,c),col,MX(x,y,z)]);B(w,h+2,d,0,h/2-1,0,0xffffff);const r=new THREE.BufferGeometry(),W2=w/2+.7,D2=d/2+.7,t=2.3;const q=[[-W2,h,-D2],[W2,h,-D2],[W2,h,D2],[-W2,h,D2],[-W2*.45,h+t,0],[W2*.45,h+t,0]],F=[[3,2,5],[3,5,4],[1,0,4],[1,4,5],[0,3,4],[2,1,5],[0,1,2],[0,2,3]];r.setAttribute('position',new THREE.Float32BufferAttribute(F.flatMap(f=>f.flatMap(i=>q[i])),3));L.push([r,roof]);for(const s of[-1,1]){for(const x of[-2.9,2.9])B(1.3,1.25,.1,x,1.7,s*d/2,0x1c2a33),B(1.55,.12,.16,x,1.02,s*d/2,0xd8d2c4);B(1.05,2.1,.1,0,1.05,s*d/2,0x4a3526);for(const z of[-1.7,1.7])B(.1,1.25,1.3,s*w/2,1.7,z,0x1c2a33);}B(w+.1,.35,d+.1,0,.1,0,0x77716a);return merge(L);};
{const col=[0xf1e9da,0xe9dcc3,0xdfe6e6,0xf4efe6,0xe6cfae];[0x8a3f28,0x6b6f73,0x9a5233].forEach((rf,k)=>{const L=[];for(let i=0;L.length<19&&i<600;i++){const z=(rnd(i*2.3+k*50)-.5)*560,s=78+rnd(i*4.9+k*20)*130,X=s-coast(z),y=TT(X,z);if((Math.abs(z)<14&&s<100)||!frei(X,z))continue;L.push([MX(X,y+.1,z,0,1.57+(rnd(i+k)-.5)*.5,0,.95+.35*rnd(i*3)),col[(i+k)%5]]);}inst(house(rf),L,vm({roughness:.8}));});}
export const boat=(()=>{const mk=(c1,c2)=>{const N=26,M=10,p=[],id=[],wd=u=>1.25*Math.pow(Math.sin(Math.PI*cl(.06+.80*u)),.6),sh=u=>.95+.75*(u-.45)**2*2.2;for(let i=0;i<=N;i++){const u=i/N;for(let j=0;j<=M;j++){const a=(j/M-.5)*Math.PI,w=wd(u)*Math.pow(Math.abs(Math.sin(a)),.75)*Math.sign(a);p.push(-3.9+7.8*u+.45*(1-Math.cos(a))*(u>.5?1:0),sh(u)*(1-Math.cos(a)**1.6),w);}}for(let i=0;i<N;i++)for(let j=0;j<M;j++){const n=i*(M+1)+j;id.push(n,n+1,n+M+1,n+1,n+M+2,n+M+1);}for(const i of[0,N])for(let j=1;j<M;j++){const n=i*(M+1);id.push(n,n+j,n+j+1);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(id);const L=[[g,c1]];for(const x of[-2.2,-.4,1.4])L.push([new THREE.BoxGeometry(.3,.07,2.05),0x8d7355,MX(x,.80,0)]);for(const s of[-1,1])L.push([new THREE.TubeGeometry(new THREE.CatmullRomCurve3([...Array(14)].map((_,i)=>{const u=i/13;return new THREE.Vector3(-3.9+7.8*u+.45*(u>.5?1:0),sh(u)+.02,s*wd(u));})),26,.055,6),c2]);L.push([new THREE.BoxGeometry(1.1,.9,1.2),0xd9d4c8,MX(-2.4,1.25,0)]);L.push([new THREE.BoxGeometry(1.35,.08,1.5),c2,MX(-2.4,1.74,0)]);return merge(L);};
 const G=[mk(0x27567a,0xd9d2c2),mk(0x8d2f24,0xe2dccb),mk(0xd7d2c4,0x2d6a62)];return[[-34,6,.5],[-52,-9,1.9],[-27,-17,-.7],[-78,14,2.6],[-96,-26,.3],[-62,34,-1.2],[-120,8,1.1]].map(([x,z,a],i)=>{const m=new THREE.Mesh(G[i%3],vm({roughness:.55}));const X=x;m.position.set(X,0,z);m.userData={a,tilt:(i%2?1:-1)*.30};m.castShadow=m.receiveShadow=true;coastG.add(m);return m;});})();
// Felsen am Strand
{const g=new THREE.IcosahedronGeometry(1,3),P=g.attributes.position,v=new THREE.Vector3();for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);const n=nA(v.x*.21+.5,v.y*.21+v.z*.17+.5),k=.62+.85*n;P.setXYZ(i,v.x*k,v.y*k*.72,v.z*k);}g.computeVertexNormals();const L=[];for(let i=0;i<150;i++){const z=(rnd(i*3.3+9)-.5)*520,s=-4-rnd(i*2.7)*190,X=s-coast(z);if(Math.abs(z)<30&&s>-46)continue;const r=.5+2.4*rnd(i*5.1)**3;L.push([MX(X,TT(X,z)+r*.15,z,rnd(i),rnd(i*2)*6,rnd(i*3),r),new THREE.Color().setHSL(.08,.12,.16+.12*rnd(i*7))]);}inst(g,L,new THREE.MeshStandardMaterial({roughness:.6}));}
/* ---------- Frachtschiff (200 m, Bug +x) ---------- */
export const ship=(()=>{const L=[],N=40,M=8,p=[],id=[],wd=u=>15*Math.min(1,Math.pow(cl((1-u)/.20),.62))*Math.min(1,.72+u*2.2);for(let i=0;i<=N;i++){const u=i/N;for(let j=0;j<=M;j++){const h=j/M;const fl=1-.30*(1-h)*ss(.72,1,u);p.push(-100+200*u+(u>.8?(h*9-4)*(u-.8)*5:0),-9+h*20,wd(u)*fl);}}const o=p.length/3;for(let i=0;i<o;i++)p.push(p[i*3],p[i*3+1],-p[i*3+2]);for(let i=0;i<N;i++)for(let j=0;j<M;j++){const n=i*(M+1)+j;id.push(n,n+M+1,n+1,n+1,n+M+1,n+M+2);const q=n+o;id.push(q,q+1,q+M+1,q+1,q+M+2,q+M+1);}for(let i=0;i<N;i++){const a=i*(M+1)+M,b=a+M+1;id.push(a,b,a+o,b,b+o,a+o);}for(let j=0;j<M;j++)id.push(j,j+1,j+o,j+1,j+1+o,j+o);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(id);const low=g.clone();L.push([g,0x1f3a52]);const B=(a,b,c,x,y,z,col)=>L.push([new THREE.BoxGeometry(a,b,c),col,MX(x,y,z)]);
 B(14,26,27,-72,24,0,0xe6e6e1);B(15,2.4,31,-72,36,0,0xdedfda);B(.4,1.6,26,-64.8,33,0,0x17242d);for(let f=0;f<5;f++)B(.4,.9,24,-64.9,14+f*3.4,0,0x2b3a44);B(7,14,8,-86,30,0,0x274a66);B(7.2,2.4,8.2,-86,35,0,0xb9482f);B(.8,12,.8,-72,43,0,0xdddddd);B(.5,7,.5,90,15,0,0xc8c8c4);
 const c=[0x6e3a30,0x3b5568,0x9a978e,0x47594d,0x85603c,0x553036,0x465059,0x8f8258];for(let b=0;b<10;b++){const X=-54+b*13.2;for(let r=0;r<10;r++){const H=4+Math.floor(3.2*rnd(b*7+r*3.1));for(let h=0;h<H;h++){const z=(r-4.5)*2.75;if(b>8&&Math.abs(z)>9)continue;B(12.2,2.55,2.45,X,12.3+h*2.62,z,c[Math.floor(rnd(b*31+r*7+h*13)*8)]);}}}
 const m=new THREE.Mesh(merge(L),vm({roughness:.6}));m.castShadow=m.receiveShadow=true;S.add(m);return m;})();
/* ---------- Querschnitt-Wand (z=0) ---------- */
export const cut=new THREE.Mesh(new THREE.PlaneGeometry(900,420),new THREE.ShaderMaterial({uniforms:U,vertexShader:`varying vec3 vP;void main(){vP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,fragmentShader:`uniform vec3 uSun;uniform float uT,uB,uSlip,uGlow,uDust;uniform sampler2D tN,tW;`+SURF+`varying vec3 vP;
float fault(float x){float s=x+14.;return -45.-max(s,0.)*.34-s*s*.0016*step(0.,s);}
float nz(vec2 p){return texture(tN,p).g;}
float bedY(float x,out float side){vec2 n=texture(tN,vec2(x/190.,.37)).rg;float f=fault(x);float under=-45.-(x+14.)*.02*step(x,-14.)+(n.g-.5)*3.;float bend=exp(-pow((x+2.)/20.,2.));float over=-39.+(n.g-.5)*7.+5.*smoothstep(-14.,45.,x)-uB*bend*9.;float e=smoothstep(-15.,-8.,x);side=e;return x<-14.?under:mix(-45.,over,e);}
float shore(float x){float n=texture(tN,vec2(x/150.,.61)).g-.5;float s=x-52.;return s<0.?-62.*(1.-exp(s*.017))+n*3.*smoothstep(0.,-40.,s):min(s*.11,6.)+n*.6;}
void main(){float x=vP.x,y=vP.y,sd;float w=W(vec2(x,0.));float b=uMode<1.5?bedY(x,sd):shore(x);if(y>max(w,b))discard;vec3 col;
 if(y>b){float d=max(w-y,0.);float ray=pow(texture(tN,vec2((x-y*.35)/80.+uT*.004,uT*.01)).r,2.)*.9*exp(-d*.045);float sp=texture(tN,vec2(x+y*.37,y-x*.21)/41.-vec2(uT*.004,0.)).g;col=mix(vec3(.10,.42,.50),vec3(.006,.050,.095),1.-exp(-d*.050))*(.86+.9*ray)+vec3(.012,.02,.02)*smoothstep(.5,.8,sp);col+=vec3(.5,.62,.66)*smoothstep(.55,0.,d)*.8;
  float du=exp(-(y-b)/(5.+22.*uDust))*uDust*(.45+.8*texture(tN,vec2(x,y)/48.-vec2(0.,uT*.05)).r);if(uMode<1.5)du*=exp(-pow((x+6.)/42.,2.));else du=0.;col=mix(col,vec3(.24,.20,.15),clamp(du,0.,.9));
  col=mix(col,vec3(.05,.10,.11),.35*exp(-(y-b)*.5));}
 else{vec2 p=vec2(x,y);float u=0.,f=-1e3;if(uMode<1.5){f=fault(x);u=(x<-14.||y<f)?1.:0.;}vec2 q=p;
  if(u>.5)q+=vec2(-uSlip,uSlip*.28*smoothstep(-14.,30.,x));else if(uMode<1.5)q.y+=uB*9.*exp(-pow((x+2.)/20.,2.));
  float dip=u>.5?(.34*smoothstep(-14.,10.,x)*(x+14.)+.0016*pow(max(x+14.,0.),2.)):0.;float ys=q.y+dip+5.*(texture(tN,q/170.).r-.5)*2.;
  float band=texture(tN,vec2(ys*.021,.13+u*.4)).g;vec2 e=vec2(.22,0.);float h=nz(q/33.)*1.1+nz(q/11.)*.55+texture(tN,vec2(ys*.06,q.x*.004)).g*.9,hx=nz((q+e)/33.)*1.1+nz((q+e)/11.)*.55+texture(tN,vec2(ys*.06,(q.x+.22)*.004)).g*.9,hy=nz((q+e.yx)/33.)*1.1+nz((q+e.yx)/11.)*.55+texture(tN,vec2((ys+.22)*.06,q.x*.004)).g*.9;
  vec3 n=normalize(vec3((h-hx)*5.5,(h-hy)*5.5,1.));float li=.30+.95*max(dot(n,normalize(vec3(-.5,.75,.55))),0.);
  vec3 A=u>.5?mix(vec3(.085,.085,.095),vec3(.20,.195,.20),band):mix(vec3(.20,.135,.085),vec3(.46,.345,.225),band);float cr=smoothstep(.90,.985,texture(tN,q/46.).b);col=A*li*(1.-.55*cr)*(.8+.4*nz(q/5.));
  float top=b-y;vec3 sed=mix(vec3(.34,.28,.19),vec3(.46,.38,.26),nz(p/7.));col=mix(sed*(.55+.5*li),col,smoothstep(1.,3.2,top+(nz(p/21.)-.5)*3.));
  float dp=smoothstep(0.,150.,-y-40.);col=mix(col,col*vec3(1.1,.62,.42)+vec3(.10,.022,.0)*dp,dp*.8);
  if(uMode<1.5){float df=abs(y-f)/sqrt(1.34);if(x>-14.){col*=mix(.28,1.,smoothstep(.1,1.5,df));float jag=texture(tN,vec2(x/19.,uT*.15)).g;col+=vec3(1.,.34,.08)*uGlow*exp(-df*(.95-.5*jag))*(.35+1.5*jag)*smoothstep(-14.,0.,x);}}
 }
 gl_FragColor=vec4(col,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));cut.position.set(0,-120,0);cut.frustumCulled=false;S.add(cut);
/* ---------- Zustand ---------- */
const OFF=[-90000,.001,1,0];
export function reset(t){U.uT.value=t;U.uL.value=0;U.uSw.value=.35;[U.uF1,U.uF2,U.uF3].forEach(f=>f.value.set(...OFF));U.uHump.value.set(0,0,60,60);U.uMud.value=0;U.uFog.value=.00022;S.fog.density=.00022;U.uDeep.value=0;U.uWet.value=.5;U.uClip.value=0;U.uMode.value=0;U.uB.value=U.uSlip.value=U.uGlow.value=U.uDust.value=0;U.uFlat.value=0;U.uC.value.set(0,0);spray.visible=false;spray.material.uniforms.uSpr.value=1;cut.visible=false;ship.visible=false;land.visible=coastG.visible=true;water.visible=true;sun.castShadow=true;
 boat.forEach((b,i)=>{const X=b.position.x,z=b.position.z,g=TT(X,z);b.visible=true;b.userData.g=g;});}
export function boats(L,t){boat.forEach((b,i)=>{const g=b.userData.g,f=L-.32,a=ss(-.1,.6,f-g);b.position.y=Math.max(g-.02,f)+a*.06*Math.sin(t*1.3+i);b.rotation.set(lerp(b.userData.tilt,.05*Math.sin(t*1.1+i*2),a),b.userData.a+.1*a*Math.sin(t*.3+i),a*.04*Math.sin(t*.9+i),'YXZ');});}
export function front(i,x,h,w,seed=.2){[U.uF1,U.uF2,U.uF3][i].value.set(x,h,w,seed);if(i===0){spray.visible=true;}}
export function look(p,q,fov=40,roll=0){cam.fov=fov;cam.position.set(...p);cam.up.set(Math.sin(roll),Math.cos(roll),0);cam.lookAt(...q);cam.updateProjectionMatrix();dome.position.copy(cam.position);spray.material.uniforms.uPx.value=R.domElement.height/(2*Math.tan(fov*Math.PI/360));}
export const nat={TT,coast,ss,lerp,cl,rnd};
