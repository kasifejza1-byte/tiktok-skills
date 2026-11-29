// Neon-Stil: „Was passiert in deinem Gehirn in der ersten Stunde nach Koks?“ – Aufklärung, kein Pulver im Bild. Zeiten nach atempo 1.1
const SRC='Quellen: Mittleman et al., Circulation 1999 (Herzinfarkt-Risiko 1. Stunde) · Volkow et al. (Dopamin-Rezeptoren)';
const CY='#5BE0FF',PINK='#FF5FD2',ORANGE='#FF9A3C',GOLD='#FFC94A';
const KEYS=['01','02','03','04','05','06','07','08','A','B','C','D','E'];
const IM={};window.ready=Promise.all(KEYS.map(k=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[k]=i;r();};i.onerror=()=>r();i.src='img/'+k+'.png';})));
const HOT={'Stunde':YEL,'Körper':CY,'Nasenschleimhaut':RED,'Blut.':RED,'Venen':CY,'Herz,':RED,'Lunge,':CY,'Gehirn.':GOLD,'Belohnungszentrum.':GOLD,'wach,':GOLD,'stark,':GOLD,'Koks.':RED,'Koks':RED,'Gehirn.':CY,'Dopamin':GOLD,'Glückshormon.':GOLD,'zurück.':CY,'blockiert':RED,'Rückweg.':RED,'staut':ORANGE,
  'unbesiegbar.':GOLD,'Herz':RED,'rast,':RED,'eng.':RED,'Herzinfarkt-Risiko':RED,'24×':RED,'höher.':RED,'tiefer':CY,'mehr.':RED,'Sucht.':RED,
  'Andockstellen':ORANGE,'grau.':GREY,'Glück.':GOLD,'leiht':ORANGE,'Zinsen.':RED,'Kredit':YEL,'nehmen?':YEL,'Musik,':PINK,'Essen,':PINK,'Freunde.':PINK};
// [Start, Bild/Szene, Zoom-Richtung]
const CUTS=[[0,'01',1],[2.9,'NOSE',1],[6.68,'PATH',1],[11.6,'REWARD',1],[14.26,'02',-1],[17.5,'SYN',1],[24.45,'D',1],[27.6,'03',1],[28.8,'E',-1],[31.87,'04',1],[34.89,'05',-1],[39.0,'06',1],[42.48,'REZ',1],[46.2,'07',-1],[49.18,'08',1],[52.56,'01',-1],[99,'',1]];
const BOXES=[[32.1,34.85,'24 × HÖHER','Herzinfarkt-Risiko in der 1. Stunde',RED,420]];
// Uhr oben: [Zeit, Minute]
const CLOCK=[[0,0],[2.9,1],[11.6,3],[24.45,10],[34.89,40]];
function bgNeon(t){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05081a');g.addColorStop(1,'#0b1438');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.save();x.strokeStyle='rgba(91,224,255,0.07)';x.lineWidth=2;const o=(t*20)%80;for(let X=-80+o;X<W+80;X+=80){x.beginPath();x.moveTo(X,0);x.lineTo(X,H);x.stroke();}for(let Y=-80+o;Y<H+80;Y+=80){x.beginPath();x.moveTo(0,Y);x.lineTo(W,Y);x.stroke();}x.restore();
  for(let i=0;i<40;i++){const sx=(i*197)%W,sy=(i*331+t*15*(1+i%3))%H;circ(sx,sy,1.5+(i%3),`rgba(255,255,255,${0.25+0.25*Math.sin(t*2+i)})`);}}
function drawImg(k,t,t0,t1,dir){const im=IM[k];if(!im)return;const u=p(t,t0,t1);const z=dir>0?lerp(1.04,1.16,u):lerp(1.16,1.04,u);
  const s=Math.max(W/im.width,H/im.height)*z,dw=im.width*s,dh=im.height*s;
  // Farben verschwinden bei „alles wird grau“
  if(k==='07'){x.filter=`grayscale(${p(t,47.3,49.0)}) brightness(${1-0.3*p(t,47.3,49.0)})`;}
  // Herz zittert/pulsiert
  let jx=0,jy=0,ps=1;if(k==='04'){ps=1+0.025*Math.max(0,Math.sin(t*14));jx=Math.sin(t*53)*4;jy=Math.cos(t*47)*4;}
  x.save();x.translate(W/2+jx,H/2+jy);x.scale(ps,ps);x.drawImage(im,-dw/2+Math.sin(t*0.7)*8,-dh/2,dw,dh);x.restore();x.filter='none';}
function glitch(t,at){const k=t-at;if(k<0||k>0.22)return;const a=1-k/0.22;
  for(let i=0;i<7;i++){const y=((i*271+Math.floor(t*60)*97)%H),h=20+((i*53)%60),off=(((i*37)%2)?1:-1)*a*60;x.drawImage(c,0,y,W,h,off,y,W,h);}
  x.save();x.globalCompositeOperation='lighter';x.globalAlpha=0.35*a;x.drawImage(c,-10*a,0);x.restore();x.fillStyle=`rgba(255,255,255,${0.25*a})`;x.fillRect(0,0,W,H);}
function crt(t){x.save();x.globalAlpha=0.10;x.fillStyle='#000';for(let y=0;y<H;y+=4)x.fillRect(0,y,W,2);x.restore();
  const g=x.createRadialGradient(W/2,H/2,H*0.25,W/2,H/2,H*0.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,0.55)');x.fillStyle=g;x.fillRect(0,0,W,H);}
function neonTxt(s,X,Y,size,col,a=1,sc=1){if(a<=0)return;x.save();x.globalAlpha*=a;x.translate(X,Y);x.scale(sc,sc);x.font=`${size}px Anton`;x.textAlign='center';x.textBaseline='middle';
  for(let d=8;d>0;d-=2){x.fillStyle='rgba(10,12,30,0.9)';x.fillText(s,d,d);}x.lineWidth=10;x.strokeStyle='rgba(5,6,15,0.95)';x.lineJoin='round';x.strokeText(s,0,0);
  x.shadowColor=col;x.shadowBlur=30;x.fillStyle=col;x.fillText(s,0,0);x.restore();}
function bigWord(t){let cur=null;for(const w of WORDS){if(t>=w.s-0.02&&t<w.e)cur=w;}if(!cur)return;
  const k=p(t,cur.s-0.02,cur.s+0.1),sc=0.78+0.22*back(k);let s=cur.w.replace(/[„“"]/g,'').toUpperCase().replace(/[,.:]$/,'');const col=HOT[cur.w]||HOT[cur.w.replace(/[.,:?]$/,'')]||null;
  let size=150;x.font=`${size}px Anton`;while(x.measureText(s).width>W-90){size-=6;x.font=`${size}px Anton`;}
  x.save();x.translate(W/2,1530);x.scale(sc,sc);x.textAlign='center';x.textBaseline='middle';for(let d=10;d>0;d-=2){x.fillStyle='rgba(10,12,30,0.9)';x.fillText(s,d,d);}
  x.lineWidth=12;x.strokeStyle='rgba(5,6,15,0.95)';x.lineJoin='round';x.strokeText(s,0,0);const g=x.createLinearGradient(0,-size/2,0,size/2);
  if(col){g.addColorStop(0,'#fff');g.addColorStop(0.35,col);g.addColorStop(1,col);}else{g.addColorStop(0,'#fff');g.addColorStop(0.55,'#e8ecf5');g.addColorStop(1,'#9aa5bf');}
  x.shadowColor=col||'rgba(120,200,255,0.8)';x.shadowBlur=30;x.fillStyle=g;x.fillText(s,0,0);x.restore();}
function boxes(t){for(const [a,b,big,small,col,Y] of BOXES){if(t<a||t>b)continue;const r=popA(t,a);const al=r.a*(1-p(t,b-0.15,b));x.save();x.globalAlpha=al;x.translate(W/2,Y);x.scale(r.sc,r.sc);
  x.font='100px Anton';const w=Math.max(560,x.measureText(big).width+100);rr(-w/2,-95,w,190,30);x.fillStyle='rgba(8,12,30,0.82)';x.fill();x.strokeStyle=col;x.lineWidth=6;x.stroke();x.restore();
  neonTxt(big,W/2,Y-8,100,col,al,r.sc);x.save();x.globalAlpha=al;txt(small,W/2,Y+124,38,WHITE,800);x.restore();}}
// Stoppuhr oben: „MINUTE 03“ – zählt beim Wechsel schnell hoch
function clock(t){if(t>42.3)return;let i=0;while(i<CLOCK.length-1&&t>=CLOCK[i+1][0])i++;const [a,m]=CLOCK[i],m0=i?CLOCK[i-1][1]:0;
  const u=eo(p(t,a,a+0.7));const v=Math.round(lerp(m0,m,u));const hot=t-a<0.8&&i>0;const al=p(t,0.05,0.3)*(1-p(t,42.1,42.3));
  const col=t>=34.89?RED:(t>=24.45?GOLD:CY);x.save();x.globalAlpha=al;const sc=hot?1+0.08*Math.sin(p(t,a,a+0.8)*Math.PI):1;x.translate(W/2,215);x.scale(sc,sc);
  rr(-250,-70,500,140,70);x.fillStyle='rgba(6,10,26,0.85)';x.fill();x.strokeStyle=col;x.lineWidth=5;x.shadowColor=col;x.shadowBlur=25;x.stroke();x.shadowBlur=0;
  // Zeiger-Ring
  const ang=-Math.PI/2+Math.PI*2*(v/60);x.beginPath();x.arc(-175,0,42,-Math.PI/2,ang);x.strokeStyle=col;x.lineWidth=9;x.stroke();circ(-175,0,8,col);x.restore();
  neonTxt('MINUTE '+String(v).padStart(2,'0'),W/2+50*sc,218,78,col,al,sc);}
// Synapse: Dopamin-Kugeln fallen, werden zurückgesaugt – ab 11.83 s blockiert, Stau
function synapse(t){bgNeon(t);const T=530,B=1150;const blk=t>=20.27;
  // oberes Nervenende
  x.save();x.shadowColor=CY;x.shadowBlur=30;x.strokeStyle=CY;x.lineWidth=8;x.beginPath();x.moveTo(170,330);x.lineTo(170,T-60);x.quadraticCurveTo(170,T+40,W/2,T+40);x.quadraticCurveTo(W-170,T+40,W-170,T-60);x.lineTo(W-170,330);x.stroke();
  // untere Seite
  x.beginPath();x.moveTo(130,B+260);x.lineTo(130,B+40);x.quadraticCurveTo(130,B-20,W/2,B-20);x.quadraticCurveTo(W-130,B-20,W-130,B+40);x.lineTo(W-130,B+260);x.stroke();x.restore();
  // Andockstellen (Becher) unten
  for(let i=0;i<7;i++){const X=230+i*103;x.save();x.strokeStyle=PINK;x.shadowColor=PINK;x.shadowBlur=18;x.lineWidth=7;x.beginPath();x.arc(X,B-38,24,0,Math.PI);x.stroke();x.restore();}
  // Pumpen (Rückweg) seitlich oben
  for(const X of [230,W-230]){const Y=T+10;x.save();x.shadowColor=blk?RED:CY;x.shadowBlur=20;rr(X-38,Y-34,76,68,16);x.fillStyle='rgba(8,12,30,0.9)';x.fill();x.strokeStyle=blk?RED:CY;x.lineWidth=6;x.stroke();x.restore();
    if(!blk){const sp=t*6;for(let k=0;k<3;k++){const yy=Y+30-((sp+k)%3)*25;x.save();x.globalAlpha=0.8;line(X,yy,X-12,yy+12,CY,5);line(X,yy,X+12,yy+12,CY,5);x.restore();}}
    else{const r=popA(t,20.27+(X>W/2?0.12:0));x.save();x.globalAlpha=r.a;x.translate(X,Y);x.scale(r.sc,r.sc);line(-34,-34,34,34,RED,11);line(34,-34,-34,34,RED,11);x.restore();}}
  // Kugeln
  const N=blk?Math.min(70,14+Math.floor((t-20.27)*16)):14;
  for(let i=0;i<N;i++){const seed=i*12.9898,ph=((t*0.55+i/14)%1);let X,Y;
    if(!blk||i<14&&false){const lane=230+((i*103)%720);// fallen und zurück
      if(ph<0.5){const u=ph/0.5;X=lerp(W/2+((i%5)-2)*40,lane,u);Y=lerp(T+70,B-60,eo(u));}else{const u=(ph-0.5)/0.5;const px=lane<W/2?230:W-230;X=lerp(lane,px,u);Y=lerp(B-60,T+60,eo(u));}}
    else{X=200+((Math.sin(seed)*43758.5453)%1+1)%1*680+Math.sin(t*3+i)*14;Y=T+110+(((Math.sin(seed*1.7)*24634.6345)%1+1)%1)*(B-T-210)+Math.cos(t*2.6+i)*14;}
    circ(X,Y,15,GOLD);x.save();x.globalAlpha=0.35;circ(X,Y,26,GOLD);x.restore();}
  neonTxt('DOPAMIN',W/2,T-130,84,GOLD,popA(t,17.55).a,popA(t,17.55).sc);
  if(!blk){neonTxt('↺ RÜCKWEG',W/2,B+150,70,CY,popA(t,18.6).a,popA(t,18.6).sc);}
  else{neonTxt('BLOCKIERT',W/2,B+150,88,RED,popA(t,20.7).a,popA(t,20.7).sc*(1+0.04*Math.sin(t*9)));if(t>23.2)neonTxt('STAU',W/2,(T+B)/2,150,ORANGE,popA(t,23.39).a,popA(t,23.39).sc);}}
// Andockstellen verschwinden
function receptors(t){bgNeon(t);const B=980;x.save();x.shadowColor=CY;x.shadowBlur=30;x.strokeStyle=CY;x.lineWidth=8;x.beginPath();x.moveTo(110,B+300);x.lineTo(110,B+40);x.quadraticCurveTo(110,B-20,W/2,B-20);x.quadraticCurveTo(W-110,B-20,W-110,B+40);x.lineTo(W-110,B+300);x.stroke();x.restore();
  const n=8;let left=n;for(let i=0;i<n;i++){const X=180+i*103;const gone=[1,4,6,2].indexOf(i);const at=gone>=0?44.6+gone*0.5:99;const f=1-p(t,at,at+0.35);if(t>=at+0.35)left--;
    x.save();x.globalAlpha=Math.max(0.12,f);x.strokeStyle=PINK;x.shadowColor=PINK;x.shadowBlur=18;x.lineWidth=8;x.beginPath();x.arc(X,B-42,30,0,Math.PI);x.stroke();x.restore();
    if(t>=at){const r=popA(t,at);x.save();x.globalAlpha=r.a;x.translate(X,B-60);x.scale(r.sc,r.sc);line(-24,-24,24,24,RED,8);line(24,-24,-24,24,RED,8);x.restore();}
    const by=lerp(380,B-90,eo(((t*0.6+i*0.13)%1)));if(f>0.5)circ(X,by,14,GOLD);}
  neonTxt('ANDOCKSTELLEN',W/2,330,96,PINK,popA(t,42.55).a,popA(t,42.55).sc);
  neonTxt(left+' / '+n,W/2,560,140,left<n?RED:WHITE,popA(t,42.75).a);
  neonTxt('MIT JEDEM MAL WENIGER',W/2,B+170,58,ORANGE,popA(t,43.5).a);}

// ---- Anatomie: Bild 720x1280 wird 1.5x = 1080x1920 gezeigt, Overlays in Bild-Koordinaten ----
function shot(k,t,t0,t1,z0,z1,fx,fy){const im=IM[k];const u=eio(p(t,t0,t1));const z=lerp(z0,z1,u);
  x.save();x.translate(W/2,H/2);x.scale(z,z);x.translate(-fx*1.5,-fy*1.5);x.scale(1.5,1.5);if(im)x.drawImage(im,0,0,720,1280);}
function glowDot(X,Y,r,col,a=1){if(a<=0)return;x.save();x.globalAlpha*=Math.min(1,a);x.globalCompositeOperation='lighter';const g=x.createRadialGradient(X,Y,0,X,Y,r*3);g.addColorStop(0,'#fff');g.addColorStop(0.25,col);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(X,Y,r*3,0,7);x.fill();x.restore();}
function tag(s,X,Y,col,at,t,size=34){const r=popA(t,at);if(r.a<=0)return;x.save();x.globalAlpha=r.a;x.translate(X,Y);x.scale(r.sc,r.sc);x.font=`900 ${size}px Inter`;const w=x.measureText(s).width+40;
  rr(-w/2,-size*0.9,w,size*1.8,size*0.9);x.fillStyle='rgba(6,10,26,0.85)';x.fill();x.strokeStyle=col;x.lineWidth=4;x.stroke();txt(s,0,2,size,col,900);x.restore();}
function ptAlong(P,u){const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const d=u*L[L.length-1];
  let i=1;while(i<P.length-1&&L[i]<d)i++;const f=(d-L[i-1])/(L[i]-L[i-1]||1);return [lerp(P[i-1][0],P[i][0],f),lerp(P[i-1][1],P[i][1],f)];}
// Nase: Schleimhaut leuchtet, Teilchen gehen ins Blut und den Hals hinunter
function noseShot(t){shot('B',t,2.9,6.68,1.55,1.1,250,560);
  const pul=0.5+0.5*Math.sin(t*6);glowDot(230,500,40,RED,0.35+0.4*p(t,4.0,4.6)*pul);
  const P=[[150,500],[300,520],[420,580],[500,700],[520,900],[540,1150]];
  for(let i=0;i<26;i++){const st=4.2+i*0.09;if(t<st)continue;const u=Math.min(1,(t-st)/1.6);const [X,Y]=ptAlong(P,u);glowDot(X+Math.sin(i*7)*12,Y,7,GOLD,1-u*0.4);}
  x.restore();tag('NASENSCHLEIMHAUT',W/2,1180,RED,4.2,t,40);tag('→ INS BLUT',W/2,1290,GOLD,6.0,t,40);}
// Der Weg: Nase → Vene → Herz → Lunge → Herz → Halsschlagader → Gehirn
const ROUTE=[[360,215,6.68],[335,320,6.95],[335,470,7.25],[345,630,7.57],[250,600,8.0],[220,680,8.35],[290,720,8.7],[410,690,9.35],[400,560,9.75],[398,430,10.05],[392,300,10.35],[360,110,10.77]];
const STOPS=[[0,'NASE',GOLD,1],[2,'VENE',CY,-1],[3,'HERZ',RED,1],[5,'LUNGE',CY,-1],[7,'HERZ PUMPT',RED,1],[9,'HALSSCHLAGADER',RED,1],[11,'GEHIRN',GOLD,1]];
function pathShot(t){let i=0;while(i<ROUTE.length-2&&t>=ROUTE[i+1][2])i++;
  const [a0,b0,t0]=ROUTE[i],[a1,b1,t1]=ROUTE[i+1];const f=eio(p(t,t0,t1));const hx=lerp(a0,a1,f),hy=lerp(b0,b1,f);
  const fy=lerp(560,hy,0.35),z=lerp(1.05,1.12,eio(p(t,6.68,11.6)));shot('A',t,6.68,11.6,1.05,1.12,360,fy);
  x.save();x.globalCompositeOperation='lighter';x.lineCap='round';x.lineJoin='round';x.strokeStyle='rgba(255,200,80,0.85)';x.shadowColor=GOLD;x.shadowBlur=18;x.lineWidth=6;
  x.beginPath();x.moveTo(ROUTE[0][0],ROUTE[0][1]);for(let k=1;k<=i;k++)x.lineTo(ROUTE[k][0],ROUTE[k][1]);x.lineTo(hx,hy);x.stroke();x.restore();
  glowDot(hx,hy,11+3*Math.sin(t*12),GOLD);
  if(t>7.57){const k=(t*2.2)%1;x.save();x.globalAlpha=0.6*(1-k);x.strokeStyle=RED;x.lineWidth=4;x.beginPath();x.arc(380,660,40+k*70,0,7);x.stroke();x.restore();}
  if(t>10.77){glowDot(360,110,60,GOLD,0.4+0.3*Math.sin(t*10));}
  x.restore();
  for(const [ri,s,col,side] of STOPS){const [X,Y,at]=ROUTE[ri];const sx=W/2+(X-360)*1.5*z,sy=H/2+(Y-fy)*1.5*z;tag(s,Math.max(190,Math.min(W-190,sx+side*250)),sy,col,at,t,42);}}
// Belohnungszentrum pulsiert
function rewardShot(t){shot('C',t,11.6,14.26,1.15,1.55,330,600);const k=(t*1.8)%1;
  x.save();x.globalAlpha=(1-k)*p(t,12.8,13.1);x.strokeStyle=GOLD;x.lineWidth=5;x.beginPath();x.arc(410,620,20+k*90,0,7);x.stroke();x.restore();
  glowDot(410,620,20,GOLD,p(t,12.8,13.1));x.restore();tag('BELOHNUNGSZENTRUM',W/2,330,GOLD,13.0,t,44);}
function outro(t){if(t<54.45)return;const f=popA(t,54.5);const pul=1+0.05*Math.sin(t*7);x.save();x.globalAlpha=f.a;x.translate(W/2,1350);x.scale(f.sc*pul,f.sc*pul);rr(-220,-62,440,124,62);x.fillStyle=RED;x.fill();txt('+ Folgen',0,4,56,WHITE,900);x.restore();
  neonTxt('SCHREIB\'S IN DIE KOMMENTARE',W/2,960,70,YEL,popA(t,54.47).a);
  x.save();x.globalAlpha=popA(t,54.7).a;rr(60,1520,960,80,40);x.fillStyle='rgba(5,8,20,0.85)';x.fill();txt('Hilfe & Infos: drugcom.de · Sucht & Drogen Hotline 01806 313031',W/2,1560,27,WHITE,700);x.restore();}
window.render=function(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.fillStyle='#05070f';x.fillRect(0,0,W,H);
  let i=0;while(i<CUTS.length-2&&t>=CUTS[i+1][0])i++;const [a,k,dir]=CUTS[i],b=CUTS[i+1][0];
  if(k==='SYN')synapse(t);else if(k==='NOSE')noseShot(t);else if(k==='PATH')pathShot(t);else if(k==='REWARD')rewardShot(t);else if(k==='REZ')receptors(t);else drawImg(k,t,a,Math.min(b,a+4),dir);
  // roter Puls bei Herz/Risiko
  if(t>28.8&&t<34.85){x.fillStyle=`rgba(170,0,20,${0.18*(0.5+0.5*Math.sin(t*14))})`;x.fillRect(0,0,W,H);}
  // goldener Rausch-Schimmer im Hook
  if(t<2.9){x.save();x.globalCompositeOperation='lighter';x.fillStyle=`rgba(255,190,60,${0.06+0.05*Math.sin(t*6)})`;x.fillRect(0,0,W,H);x.restore();}
  glitch(t,a);crt(t);clock(t);boxes(t);
  if(t<2.9)neonTxt('DIE ERSTE STUNDE',W/2,420,96,WHITE,popA(t,0.1).a,popA(t,0.1).sc);
  if(t<54.45)bigWord(t);outro(t);
  x.save();x.globalAlpha=0.6;txt(SRC,W/2,1845,19,'rgba(255,255,255,0.7)',600);txt('Aufklärung · keine Verharmlosung',W/2,1875,19,'rgba(255,255,255,0.7)',600);x.restore();};
