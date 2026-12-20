// Monte Christo – 16:9 Kern: Hintergrund, Kamera, Untertitel, Stichwort-Cues, Bausteine
const SKY1='#0c1530',SKY2='#16285a',ORANGE='#F2913D',LBLUE='#9CC8F0',PINK='#F08BB4',TEAL='#3FBFB0';
const CH=['EINSTIEG','DER GLÜCKLICHSTE TAG','DER VERRAT','DER STAATSANWALT','VIERZEHN JAHRE','DIE FLUCHT','DER GRAF','DIE RACHE','ZU WEIT','DER ECHTE FALL'];
const YR=['','1815','1815','1815','1815 – 1829','1829','1829 – 1838','1838','1838','1807 · ECHT'];
const SRC=['Buch: Der Graf von Monte Christo (A. Dumas, 1844) · frei nacherzählt','Buch: Der Graf von Monte Christo (A. Dumas, 1844) · Kapitel 1–5','Buch: Der Graf von Monte Christo (A. Dumas, 1844) · Kapitel 3–5','Buch: Der Graf von Monte Christo (A. Dumas, 1844) · Kapitel 6–8','Buch: Der Graf von Monte Christo (A. Dumas, 1844) · Kapitel 8–18','Buch: Der Graf von Monte Christo (A. Dumas, 1844) · Kapitel 19–21','Buch: Der Graf von Monte Christo (A. Dumas, 1844) · Kapitel 24–40','Buch: Der Graf von Monte Christo (A. Dumas, 1844) · frei gekürzt','Buch: Der Graf von Monte Christo (A. Dumas, 1844) · frei gekürzt','J. Peuchet: Polizei-Erinnerungen (1838) · Details unsicher'];
// ---------- Cues: Szenen hängen an gesprochenen Wörtern ----------
const CUE=new Map();
const nrm=s=>s.toLowerCase().replace(/[„“"!?.,:;()]/g,'');
function cue(phrase,after=0){const key=phrase+'|'+after;if(CUE.has(key))return CUE.get(key);
  const P=phrase.split(/\s+/).map(nrm);let r=null;
  for(let i=0;i<WORDS.length&&r===null;i++){if(WORDS[i].s<after-0.01)continue;let ok=true;for(let j=0;j<P.length;j++){const w=WORDS[i+j];if(!w||w.n!==P[j]){ok=false;break;}}if(ok)r=WORDS[i].s;}
  if(r===null){console.warn('CUE FEHLT',phrase);r=after;}CUE.set(key,r);return r;}
function cueEnd(phrase,after=0){const s=cue(phrase,after);const n=phrase.split(/\s+/).length;const i=WORDS.findIndex(w=>Math.abs(w.s-s)<1e-6);return WORDS[Math.min(WORDS.length-1,i+n-1)].e;}
let S0=0;const q=ph=>cue(ph,S0-0.5);const qe=ph=>cueEnd(ph,S0-0.5);
// ---------- Hintergrund ----------
const STARS=[...Array(90)].map((_,i)=>[(i*733)%W,(i*389)%700,1+(i%3),i]);
function bg(tint=0,o={}){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,o.top||SKY1);g.addColorStop(.65,o.mid||SKY2);g.addColorStop(1,o.bot||'#0e1a3b');x.fillStyle=g;x.fillRect(-200,-200,W+400,H+400);
  if(o.stars!==false)for(const [sx,sy,r,i] of STARS){x.fillStyle=`rgba(255,255,255,${0.25+0.25*Math.sin(TT*1.3+i)})`;x.fillRect(sx,sy,r,r);}
  const r=x.createRadialGradient(W/2,H*0.45,200,W/2,H*0.45,1250);r.addColorStop(0,'rgba(70,100,170,0.20)');r.addColorStop(1,'rgba(0,0,0,0.40)');x.fillStyle=r;x.fillRect(-200,-200,W+400,H+400);
  if(tint>0){x.fillStyle=`rgba(150,30,35,${0.5*tint})`;x.fillRect(-200,-200,W+400,H+400);}
  if(o.green>0){x.fillStyle=`rgba(30,140,90,${0.35*o.green})`;x.fillRect(-200,-200,W+400,H+400);}}
function ground(a=1,y=GROUND){x.save();x.globalAlpha*=a;line(-100,y,W+100,y,WHITE,6);line(80,y+26,W-80,y+26,'rgba(244,246,250,0.22)',4);x.restore();}
let TT=0;
// ---------- Wolken ----------
function puffy(X,Y,s,a=1,col='#22346a',edge='rgba(244,246,250,0.55)'){x.save();x.globalAlpha*=a;x.fillStyle=col;x.strokeStyle=edge;x.lineWidth=5;x.beginPath();
  x.moveTo(X-150*s,Y+40*s);x.arc(X-110*s,Y+5*s,50*s,Math.PI*0.6,Math.PI*1.55);x.arc(X-25*s,Y-35*s,72*s,Math.PI*1.1,Math.PI*1.9);x.arc(X+80*s,Y-5*s,58*s,Math.PI*1.3,Math.PI*0.2);x.lineTo(X+150*s,Y+40*s);x.closePath();x.fill();x.stroke();x.restore();}
let CLOUDCOL='#22346a';function cloudLayer(t,spd,y,s,a,seed=0,n=5){for(let i=0;i<n;i++){const span=W+700;const X=((i*span/n+seed*173-t*spd)%span+span)%span-350;puffy(X,y+((i*97+seed*31)%90)-45,s*(0.8+((i+seed)%3)*0.2),a,CLOUDCOL);}}
// ---------- Zahlen ----------
const fmt=v=>Math.round(v).toLocaleString('de-DE');
function box(X,Y,w,h,big,small,col,a=1,sc=1){if(a<=0)return;x.save();x.globalAlpha*=a;x.translate(X,Y);x.scale(sc,sc);rr(-w/2,-h/2,w,h,26);x.fillStyle=DARK;x.fill();x.strokeStyle=col;x.lineWidth=8;x.stroke();
  txt(big,0,small?-20:4,small?(o_big||80):76,col,900);if(small)txt(small,0,h/2-42,30,WHITE,700);x.restore();}
let o_big=0;
function pp(s,X,Y,t,at,col=WHITE,size=36,o={}){const a=popA(t,at);pill(s,X,Y,Object.assign({a:a.a,sc:a.sc,col,size},o));}
function title(s,Y,t,at,col=WHITE,size=64){const a=popA(t,at);if(a.a<=0)return;x.save();x.globalAlpha*=a.a;x.translate(W/2,Y);x.scale(a.sc,a.sc);txt(s,0,0,size,col,900);x.restore();}
function bigTxt(s,X,Y,t,at,col=YEL,size=110){const a=popA(t,at);if(a.a<=0)return;x.save();x.globalAlpha*=a.a;x.translate(X,Y);x.scale(a.sc,a.sc);x.font=`900 ${size}px Inter`;x.textAlign='center';x.textBaseline='middle';x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=16;x.fillStyle=col;x.fillText(s,0,0);x.restore();}
function strike(s,X,Y,size,t,at,cut,col=WHITE){bigTxt(s,X,Y,t,at,col,size);if(t>cut){x.font=`900 ${size}px Inter`;const w=x.measureText(s).width/2+24;line(X-w,Y+size*0.2,X-w+2*w*eo(p(t,cut,cut+0.3)),Y-size*0.2,RED,size*0.14);}}
function arrow(a,b,c2,d,k=1,col=WHITE,lw=8){if(k<=0)return;const X=lerp(a,c2,k),Y=lerp(b,d,k);line(a,b,X,Y,col,lw);const an=Math.atan2(d-b,c2-a);x.fillStyle=col;x.beginPath();x.moveTo(X+Math.cos(an)*lw*1.6,Y+Math.sin(an)*lw*1.6);x.lineTo(X+Math.cos(an+2.5)*lw*3,Y+Math.sin(an+2.5)*lw*3);x.lineTo(X+Math.cos(an-2.5)*lw*3,Y+Math.sin(an-2.5)*lw*3);x.closePath();x.fill();}
function sweat(X,Y,t,a=1){for(let i=0;i<3;i++){const ph=((t*0.9)+i/3)%1;x.save();x.globalAlpha*=a*(1-ph);x.fillStyle=LBLUE;x.beginPath();const sx=X+i*22-20,sy=Y+ph*60;x.moveTo(sx,sy-14);x.quadraticCurveTo(sx+10,sy,sx,sy+6);x.quadraticCurveTo(sx-10,sy,sx,sy-14);x.fill();x.restore();}}
function heartIcon(X,Y,s,col=RED){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle=col;x.beginPath();x.moveTo(0,40);x.bezierCurveTo(-60,0,-40,-45,0,-15);x.bezierCurveTo(40,-45,60,0,0,40);x.fill();x.restore();}
function brain(X,Y,s,col=PINK,lw=6){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle='#3a2448';x.strokeStyle=col;x.lineWidth=lw/s;
  x.beginPath();x.ellipse(0,0,110,80,0,0,7);x.fill();x.stroke();x.beginPath();x.moveTo(0,-78);x.quadraticCurveTo(-14,0,0,78);x.stroke();
  for(const [a,b,c2,d] of [[-80,-30,-40,-10],[-70,30,-25,15],[30,-40,75,-20],[25,25,70,40],[-50,-55,-20,-40],[40,55,15,40]]){x.beginPath();x.moveTo(a,b);x.quadraticCurveTo((a+c2)/2,b-25,c2,d);x.stroke();}x.restore();}
function bolt(X,Y,s,col=YEL,a=1){x.save();x.globalAlpha*=a;x.translate(X,Y);x.scale(s,s);x.fillStyle=col;x.beginPath();x.moveTo(10,-60);x.lineTo(-25,5);x.lineTo(2,5);x.lineTo(-10,60);x.lineTo(28,-8);x.lineTo(0,-8);x.closePath();x.fill();x.restore();}
// ---------- Flugzeuge ----------
// Seitenansicht, Blick nach rechts. X,Y = Rumpfmitte. o: eng (0..1 Flamme), engOff, gear, flap, rat, outline(Farbe), win (Fenster leuchten)
function planeSide(X,Y,s,o={}){x.save();x.translate(X,Y);x.rotate(o.rot||0);x.scale(s,s);const col=o.outline||WHITE,body=o.body||'#E9EEF7',lw=7/Math.max(s,0.35);
  // Leitwerk
  x.fillStyle=body;x.strokeStyle=col;x.lineWidth=lw;x.beginPath();x.moveTo(-300,-30);x.lineTo(-360,-175);x.lineTo(-300,-175);x.lineTo(-215,-35);x.closePath();x.fillStyle=o.tail||'#2E5AA8';x.fill();x.stroke();
  // Flügel hinten (Gegenseite)
  x.fillStyle='#B9C4DD';x.beginPath();x.moveTo(-10,10);x.lineTo(-120,-55);x.lineTo(-70,-55);x.lineTo(60,8);x.closePath();x.fill();
  // Rumpf
  x.beginPath();x.moveTo(-340,-36);x.lineTo(240,-40);x.quadraticCurveTo(350,-38,370,6);x.quadraticCurveTo(350,40,240,40);x.lineTo(-250,40);x.quadraticCurveTo(-320,30,-355,-10);x.closePath();x.fillStyle=body;x.fill();x.strokeStyle=col;x.lineWidth=lw;x.stroke();
  rr(-250,14,480,9,4);x.fillStyle=o.stripe||YEL;x.fill();
  // Cockpit + Fenster
  x.fillStyle='#14224a';x.beginPath();x.moveTo(300,-24);x.lineTo(338,-20);x.lineTo(348,-6);x.lineTo(306,-8);x.closePath();x.fill();
  for(let i=0;i<14;i++){const wx=-220+i*32;rr(wx,-18,14,18,6);x.fillStyle=o.win?`rgba(245,184,61,${0.5+0.5*o.win})`:'#14224a';x.fill();}
  rr(200,-28,26,58,6);x.strokeStyle='#9AA5BF';x.lineWidth=3;x.stroke();
  // Höhenleitwerk
  x.fillStyle=body;x.beginPath();x.moveTo(-270,-2);x.lineTo(-345,-20);x.lineTo(-330,4);x.closePath();x.fill();x.strokeStyle=col;x.lineWidth=lw*0.7;x.stroke();
  // Flügel vorne
  const fl=o.flap||0;x.beginPath();x.moveTo(40,20);x.lineTo(-80,95);x.lineTo(-30,95);x.lineTo(110,22);x.closePath();x.fillStyle='#D5DCEA';x.fill();x.strokeStyle=col;x.lineWidth=lw*0.7;x.stroke();
  if(fl>0){x.beginPath();x.moveTo(-80,95);x.lineTo(-80-26*fl,95+22*fl);x.lineTo(-30-10*fl,95+20*fl);x.lineTo(-30,95);x.closePath();x.fillStyle='#B9C4DD';x.fill();x.stroke();}
  // Triebwerk
  const ex=20,ey=78;rr(ex-60,ey-22,125,44,20);x.fillStyle=o.engOff?'#5a6684':'#9AA5BF';x.fill();x.strokeStyle=col;x.lineWidth=lw*0.7;x.stroke();x.beginPath();x.ellipse(ex+65,ey,8,22,0,0,7);x.fillStyle='#14224a';x.fill();
  if(o.eng>0&&!o.engOff){for(let i=0;i<3;i++){const L=(40+30*Math.sin(TT*30+i))*o.eng;x.save();x.globalAlpha*=0.5-i*0.12;x.fillStyle=i?'#F5C542':ORANGE;x.beginPath();x.moveTo(ex-60,ey-14+i*4);x.lineTo(ex-60-L-i*20,ey);x.lineTo(ex-60,ey+14-i*4);x.closePath();x.fill();x.restore();}}
  if(o.smoke>0){for(let i=0;i<7;i++){const ph=((TT*0.8)+i/7)%1;x.save();x.globalAlpha*=o.smoke*(1-ph)*0.6;circ(ex-70-ph*260,ey-ph*30,12+ph*40,'#6b7490');x.restore();}}
  // Fahrwerk
  const g=o.gear===undefined?0:o.gear;if(g>0){for(const gx of [-20,250]){line(gx,40,gx,40+50*g,col,lw*0.8);circ(gx,46+50*g,13,'#14224a',col,lw*0.6);}}
  // Notstrom-Propeller (RAT)
  if(o.rat>0){const k=o.rat;line(120,40,120+30*k,40+70*k,col,lw*0.7);x.save();x.translate(120+30*k,40+70*k);x.rotate(TT*25);for(let i=0;i<2;i++){x.rotate(Math.PI);x.fillStyle=YEL;rr(-5,-4,38*k,8,4);x.fill();}x.restore();}
  x.restore();}
// Draufsicht (klein, für Karten). Spitze zeigt nach rot
function planeTop(X,Y,s,rot=0,col=WHITE){x.save();x.translate(X,Y);x.rotate(rot);x.scale(s,s);x.fillStyle=col;x.beginPath();
  x.moveTo(30,0);x.quadraticCurveTo(26,-5,16,-5);x.lineTo(2,-5);x.lineTo(-8,-28);x.lineTo(-15,-28);x.lineTo(-10,-5);x.lineTo(-22,-5);x.lineTo(-28,-13);x.lineTo(-32,-13);x.lineTo(-29,0);
  x.lineTo(-32,13);x.lineTo(-28,13);x.lineTo(-22,5);x.lineTo(-10,5);x.lineTo(-15,28);x.lineTo(-8,28);x.lineTo(2,5);x.lineTo(16,5);x.quadraticCurveTo(26,5,30,0);x.closePath();x.fill();x.restore();}
// Frontansicht mit Flügelbiegung flex (0..1 = bis mehrere Meter nach oben)
function planeFront(X,Y,s,flex=0,o={}){x.save();x.translate(X,Y);x.scale(s,s);const col=WHITE;
  for(const sd of [-1,1]){x.strokeStyle=col;x.lineWidth=8;x.fillStyle='#D5DCEA';x.beginPath();x.moveTo(sd*40,10);
    const tipY=10-flex*260,midY=10-flex*70;x.quadraticCurveTo(sd*350,midY+20,sd*640,tipY);x.lineTo(sd*640,tipY+18);x.quadraticCurveTo(sd*350,midY+44,sd*40,36);x.closePath();x.fill();x.stroke();
    const ex=sd*190,ey=60-flex*12;rr(ex-34,ey-30,68,62,26);x.fillStyle='#9AA5BF';x.fill();x.stroke();circ(ex,ey+2,20,'#14224a');}
  x.fillStyle='#2E5AA8';x.beginPath();x.moveTo(-14,-40);x.lineTo(0,-210);x.lineTo(14,-40);x.closePath();x.fill();x.strokeStyle=col;x.lineWidth=6;x.stroke();
  circ(0,0,62,'#E9EEF7',col,8);rr(-30,-26,60,22,8);x.fillStyle='#14224a';x.fill();x.restore();}
// ---------- Menschen ----------
function seat(X,Y,s=1,col='#2E5AA8'){x.save();x.translate(X,Y);x.scale(s,s);rr(-70,-40,140,40,14);x.fillStyle=col;x.fill();rr(-80,-260,40,230,16);x.fill();x.strokeStyle='rgba(255,255,255,0.4)';x.lineWidth=4;rr(-80,-260,40,230,16);x.stroke();
  line(-60,0,-60,60,'#6D7894',10);line(50,0,50,60,'#6D7894',10);x.restore();}
// sitzende Figur. Y = Sitzfläche. o.mood, o.handL/handR, o.shake
function sitter(X,Y,s=1,o={}){const sh=(o.shake||0)*Math.sin(TT*45)*5;X+=sh;if(o.seat!==false)seat(X-20*s,Y,s,o.seatCol);
  const hip=[X,Y-30*s],neck=[X-8*s,Y-175*s],R=46*s,hy=neck[1]-R-6*s,lw=9*s+2;
  line(hip[0],hip[1],neck[0],neck[1],WHITE,lw);line(hip[0],hip[1],hip[0]+95*s,hip[1]+8*s,WHITE,lw);line(hip[0]+95*s,hip[1]+8*s,hip[0]+100*s,hip[1]+110*s,WHITE,lw);
  const sh0=[neck[0],neck[1]+25*s];const hl=o.handL||[X+70*s,Y-50*s],hr=o.handR||[X+90*s,Y-60*s];
  for(const h of [hl,hr]){const e=[(sh0[0]+h[0])/2+10*s,(sh0[1]+h[1])/2+20*s];x.strokeStyle=WHITE;x.lineWidth=lw;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(sh0[0],sh0[1]);x.lineTo(e[0],e[1]);x.lineTo(h[0],h[1]);x.stroke();}
  circ(neck[0],hy,R,'#14224a',WHITE,lw);face(neck[0],hy,R,o.mood||'neutral');
  if(o.belt){line(hip[0]-10*s,hip[1]-10*s,hip[0]+60*s,hip[1]-14*s,YEL,8*s);rr(hip[0]+18*s,hip[1]-22*s,24*s,18*s,4);x.fillStyle='#C9D0DE';x.fill();}
  return {head:[neck[0],hy],R};}
function pilotCap(st,col='#1b2b5a'){const [hx,hy]=st.head,R=st.R;x.fillStyle=col;x.beginPath();x.ellipse(hx,hy-R*.6,R*1.0,R*.42,0,Math.PI,0);x.fill();rr(hx-R*1.05,hy-R*.66,R*2.1,R*.2,6);x.fill();circ(hx,hy-R*.8,R*.13,YEL);}
// ---------- Kapitel-Kopf + Untertitel ----------
function chapterOf(t){let k=0;for(const w of WORDS){if(w.s>t)break;k=w.k;}return k;}
function headerBar(t){const k=chapterOf(t);x.save();const hg=x.createLinearGradient(0,0,0,110);hg.addColorStop(0,'rgba(8,13,30,0.85)');hg.addColorStop(1,'rgba(8,13,30,0)');x.fillStyle=hg;x.fillRect(0,0,W,110);x.globalAlpha=0.9;rr(40,30,24,24,6);x.fillStyle=YEL;x.fill();txt(`KAPITEL ${k+1}  ·  ${CH[k]}`,80,43,26,'#B9C4DD',800,'left');txt(SRC[k],80,76,19,'#6D7894',600,'left');
  txt('@alltagstechnik',W-50,43,24,'#6D7894',700,'right');x.restore();if(YR[k]){x.save();x.font='800 26px Inter';const w=x.measureText(YR[k]).width+50;rr(W/2-w/2,26,w,48,24);x.fillStyle='rgba(16,26,54,0.9)';x.fill();x.strokeStyle='rgba(245,184,61,0.7)';x.lineWidth=3;x.stroke();txt(YR[k],W/2,51,26,YEL,800);x.restore();}}
function timeline(t,k){const X0=760,X1=1560,Y=52,n=TL.length;x.save();line(X0,Y,X1,Y,'rgba(244,246,250,0.25)',4);
  let kk=k;const st=WORDS.find(w=>w.k===k);if(st&&k>0)kk=k-1+eio(p(t,st.s-1.1,st.s+0.4));
  for(let i=0;i<n;i++){const X=lerp(X0,X1,i/(n-1));const on=i<=kk+0.01;circ(X,Y,on?7:5,on?YEL:'#3a4670');txt(TL[i],X,Y+26,15,on?'#B9C4DD':'#4d5878',800);}
  const XD=lerp(X0,X1,kk/(n-1));line(X0,Y,XD,Y,YEL,4);const g=x.createRadialGradient(XD,Y,2,XD,Y,26);g.addColorStop(0,'rgba(245,184,61,0.8)');g.addColorStop(1,'rgba(245,184,61,0)');x.fillStyle=g;x.fillRect(XD-30,Y-30,60,60);circ(XD,Y,9,WHITE);x.restore();}
let CHUNKS=[];
function buildChunks(){CHUNKS=[];let cur=[];const flush=()=>{if(cur.length)CHUNKS.push({ws:cur,s:cur[0].s,e:cur[cur.length-1].e});cur=[];};
  WORDS.forEach((w,i)=>{const prev=WORDS[i-1];if(cur.length&&(w.k!==prev.k||w.s-prev.e>0.6))flush();cur.push(w);const len=cur.map(v=>v.w).join(' ').length;
    if(/[.?!]$/.test(w.w)||cur.length>=8||len>44)flush();});flush();}
function caption(t){let ch=null;for(const c2 of CHUNKS){if(t>=c2.s-0.05&&t<c2.e+0.35){ch=c2;}}if(!ch)return;
  const a=p(t,ch.s-0.05,ch.s+0.12)*(1-p(t,ch.e+0.2,ch.e+0.35));x.save();x.globalAlpha=a;x.font='900 54px Inter';x.textBaseline='middle';
  const parts=ch.ws.map(w=>w.w);const sp=x.measureText(' ').width*1.5;const widths=parts.map(s=>x.measureText(s).width);const tot=widths.reduce((m,v)=>m+v,0)+sp*(parts.length-1);
  let X=W/2-tot/2;const Y=1000;rr(W/2-tot/2-30,Y-44,tot+60,88,22);x.fillStyle='rgba(6,10,25,0.62)';x.fill();
  ch.ws.forEach((w,i)=>{const on=t>=w.s-0.03&&t<(ch.ws[i+1]?ch.ws[i+1].s:w.e+0.3);const done=t>=w.e;x.textAlign='left';
    const k=on?eo(p(t,w.s-0.03,w.s+0.1)):0;x.save();x.translate(X+widths[i]/2,Y-6*k);x.scale(1+0.04*k,1+0.04*k);x.fillStyle=on?YEL:(done?WHITE:'rgba(244,246,250,0.55)');x.textAlign='center';x.fillText(w.w,0,0);x.restore();X+=widths[i]+sp;});x.restore();}
// Kapitel-Banner am Kapitelanfang
function chapterBanner(t){const k=chapterOf(t+1.3);const st=WORDS.find(w=>w.k===k).s;if(k===0)return;const u=t-(st-1.1);if(u<0||u>3.2)return;
  const a=eo(p(u,0,0.4))*(1-p(u,2.8,3.2));x.save();x.globalAlpha=a;const X=W/2+(1-eo(p(u,0,0.5)))*-300;
  rr(X-430,430,860,170,30);x.fillStyle='rgba(16,26,54,0.92)';x.fill();x.strokeStyle=YEL;x.lineWidth=6;x.stroke();
  txt('KAPITEL '+(k+1),X,478,34,YEL,900);txt(CH[k],X,545,58,WHITE,900);x.restore();
  const f=p(u,-0.2,1.4);if(f>0&&f<1){const X2=lerp(-250,W+250,f);x.save();x.globalAlpha=0.9;shipSide(X2,380,0.32,Math.sin(f*20)*0.05);x.restore();}}
// ---------- Render ----------
function render(t){TT=t;x=mainX;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.clearRect(0,0,W,H);
  let i=SC.findIndex((s,j)=>t>=s.s&&(j===SC.length-1||t<SC[j+1].s));if(i<0)i=0;
  const draw=(j,tt,ctx)=>{x=ctx;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;const s=SC[j];S0=s.s;const e=j<SC.length-1?SC[j+1].s:s.s+8;const z=1+0.035*p(tt,s.s,e);
    x.save();x.translate(W/2,H/2);x.scale(z,z);x.translate(-W/2,-H/2);s.f(tt);x.restore();};
  draw(i,t,mainX);
  if(i>0&&t-SC[i].s<0.45){bufX.clearRect(0,0,W,H);draw(i-1,t,bufX);x=mainX;x.save();x.globalAlpha=1-eio((t-SC[i].s)/0.45);x.drawImage(buf,0,0);x.restore();}
  x=mainX;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;headerBar(t);chapterBanner(t);caption(t);}
let SC=[];
function build(list){SC=[];let prev=0;for(const [ph,f] of list){const s=ph===0?0:cue(ph,prev);SC.push({s,f,ph});prev=s;}buildChunks();}
window.render=render;window.setWords=w=>{WORDS=w;CUE.clear();build(SCENELIST);};
