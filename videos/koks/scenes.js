// Neon-Stil: „Was passiert in deinem Gehirn in der ersten Stunde nach Koks?“ – Aufklärung, kein Pulver im Bild. Zeiten nach atempo 1.1
const SRC='Quellen: Mittleman et al., Circulation 1999 (Herzinfarkt-Risiko 1. Stunde) · Volkow et al. (Dopamin-Rezeptoren)';
const CY='#5BE0FF',PINK='#FF5FD2',ORANGE='#FF9A3C',GOLD='#FFC94A';
const KEYS=['01','02','03','04','05','06','07','08','gehirn'];
const IM={};window.ready=Promise.all(KEYS.map(k=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[k]=i;r();};i.onerror=()=>r();i.src='img/'+k+'.png';})));
const HOT={'Stunde':YEL,'Koks.':RED,'Koks':RED,'Gehirn.':CY,'Dopamin':GOLD,'Glückshormon.':GOLD,'zurück.':CY,'blockiert':RED,'Rückweg.':RED,'staut':ORANGE,
  'unbesiegbar.':GOLD,'Herz':RED,'rast,':RED,'eng.':RED,'Herzinfarkt-Risiko':RED,'24×':RED,'höher.':RED,'tiefer':CY,'mehr.':RED,'Sucht.':RED,
  'Andockstellen':ORANGE,'grau.':GREY,'Glück.':GOLD,'leiht':ORANGE,'Zinsen.':RED,'Kredit':YEL,'nehmen?':YEL,'Musik,':PINK,'Essen,':PINK,'Freunde.':PINK};
// [Start, Bild/Szene, Zoom-Richtung]
const CUTS=[[0,'01',1],[3.07,'gehirn',1],[5.96,'02',-1],[9.1,'SYN',1],[15.65,'03',1],[18.54,'04',-1],[21.38,'04',1],[25.73,'05',-1],[29.7,'06',1],[33.32,'REZ',1],[36.74,'07',-1],[40.1,'08',1],[43.76,'01',-1],[99,'',1]];
const BOXES=[[23.25,25.7,'24 × HÖHER','Herzinfarkt-Risiko in der 1. Stunde',RED,420]];
// Uhr oben: [Zeit, Minute]
const CLOCK=[[0,0],[3.07,3],[15.65,10],[25.73,40]];
function bgNeon(t){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05081a');g.addColorStop(1,'#0b1438');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.save();x.strokeStyle='rgba(91,224,255,0.07)';x.lineWidth=2;const o=(t*20)%80;for(let X=-80+o;X<W+80;X+=80){x.beginPath();x.moveTo(X,0);x.lineTo(X,H);x.stroke();}for(let Y=-80+o;Y<H+80;Y+=80){x.beginPath();x.moveTo(0,Y);x.lineTo(W,Y);x.stroke();}x.restore();
  for(let i=0;i<40;i++){const sx=(i*197)%W,sy=(i*331+t*15*(1+i%3))%H;circ(sx,sy,1.5+(i%3),`rgba(255,255,255,${0.25+0.25*Math.sin(t*2+i)})`);}}
function drawImg(k,t,t0,t1,dir){const im=IM[k];if(!im)return;const u=p(t,t0,t1);const z=dir>0?lerp(1.04,1.16,u):lerp(1.16,1.04,u);
  const s=Math.max(W/im.width,H/im.height)*z,dw=im.width*s,dh=im.height*s;
  // Farben verschwinden bei „alles wird grau“
  if(k==='07'){x.filter=`grayscale(${p(t,37.5,39.6)}) brightness(${1-0.3*p(t,37.5,39.6)})`;}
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
function clock(t){if(t>33.2)return;let i=0;while(i<CLOCK.length-1&&t>=CLOCK[i+1][0])i++;const [a,m]=CLOCK[i],m0=i?CLOCK[i-1][1]:0;
  const u=eo(p(t,a,a+0.7));const v=Math.round(lerp(m0,m,u));const hot=t-a<0.8&&i>0;const al=p(t,0.05,0.3)*(1-p(t,33.0,33.2));
  const col=t>=25.73?RED:(t>=15.65?GOLD:CY);x.save();x.globalAlpha=al;const sc=hot?1+0.08*Math.sin(p(t,a,a+0.8)*Math.PI):1;x.translate(W/2,215);x.scale(sc,sc);
  rr(-250,-70,500,140,70);x.fillStyle='rgba(6,10,26,0.85)';x.fill();x.strokeStyle=col;x.lineWidth=5;x.shadowColor=col;x.shadowBlur=25;x.stroke();x.shadowBlur=0;
  // Zeiger-Ring
  const ang=-Math.PI/2+Math.PI*2*(v/60);x.beginPath();x.arc(-175,0,42,-Math.PI/2,ang);x.strokeStyle=col;x.lineWidth=9;x.stroke();circ(-175,0,8,col);x.restore();
  neonTxt('MINUTE '+String(v).padStart(2,'0'),W/2+50*sc,218,78,col,al,sc);}
// Synapse: Dopamin-Kugeln fallen, werden zurückgesaugt – ab 11.83 s blockiert, Stau
function synapse(t){bgNeon(t);const T=530,B=1150;const blk=t>=11.83;
  // oberes Nervenende
  x.save();x.shadowColor=CY;x.shadowBlur=30;x.strokeStyle=CY;x.lineWidth=8;x.beginPath();x.moveTo(170,330);x.lineTo(170,T-60);x.quadraticCurveTo(170,T+40,W/2,T+40);x.quadraticCurveTo(W-170,T+40,W-170,T-60);x.lineTo(W-170,330);x.stroke();
  // untere Seite
  x.beginPath();x.moveTo(130,B+260);x.lineTo(130,B+40);x.quadraticCurveTo(130,B-20,W/2,B-20);x.quadraticCurveTo(W-130,B-20,W-130,B+40);x.lineTo(W-130,B+260);x.stroke();x.restore();
  // Andockstellen (Becher) unten
  for(let i=0;i<7;i++){const X=230+i*103;x.save();x.strokeStyle=PINK;x.shadowColor=PINK;x.shadowBlur=18;x.lineWidth=7;x.beginPath();x.arc(X,B-38,24,0,Math.PI);x.stroke();x.restore();}
  // Pumpen (Rückweg) seitlich oben
  for(const X of [230,W-230]){const Y=T+10;x.save();x.shadowColor=blk?RED:CY;x.shadowBlur=20;rr(X-38,Y-34,76,68,16);x.fillStyle='rgba(8,12,30,0.9)';x.fill();x.strokeStyle=blk?RED:CY;x.lineWidth=6;x.stroke();x.restore();
    if(!blk){const sp=t*6;for(let k=0;k<3;k++){const yy=Y+30-((sp+k)%3)*25;x.save();x.globalAlpha=0.8;line(X,yy,X-12,yy+12,CY,5);line(X,yy,X+12,yy+12,CY,5);x.restore();}}
    else{const r=popA(t,11.83+(X>W/2?0.12:0));x.save();x.globalAlpha=r.a;x.translate(X,Y);x.scale(r.sc,r.sc);line(-34,-34,34,34,RED,11);line(34,-34,-34,34,RED,11);x.restore();}}
  // Kugeln
  const N=blk?Math.min(70,14+Math.floor((t-11.83)*16)):14;
  for(let i=0;i<N;i++){const seed=i*12.9898,ph=((t*0.55+i/14)%1);let X,Y;
    if(!blk||i<14&&false){const lane=230+((i*103)%720);// fallen und zurück
      if(ph<0.5){const u=ph/0.5;X=lerp(W/2+((i%5)-2)*40,lane,u);Y=lerp(T+70,B-60,eo(u));}else{const u=(ph-0.5)/0.5;const px=lane<W/2?230:W-230;X=lerp(lane,px,u);Y=lerp(B-60,T+60,eo(u));}}
    else{X=200+((Math.sin(seed)*43758.5453)%1+1)%1*680+Math.sin(t*3+i)*14;Y=T+110+(((Math.sin(seed*1.7)*24634.6345)%1+1)%1)*(B-T-210)+Math.cos(t*2.6+i)*14;}
    circ(X,Y,15,GOLD);x.save();x.globalAlpha=0.35;circ(X,Y,26,GOLD);x.restore();}
  neonTxt('DOPAMIN',W/2,T-130,84,GOLD,popA(t,9.15).a,popA(t,9.15).sc);
  if(!blk){neonTxt('↺ RÜCKWEG',W/2,B+150,70,CY,popA(t,10.2).a,popA(t,10.2).sc);}
  else{neonTxt('BLOCKIERT',W/2,B+150,88,RED,popA(t,12.25).a,popA(t,12.25).sc*(1+0.04*Math.sin(t*9)));if(t>14.6)neonTxt('STAU',W/2,(T+B)/2,150,ORANGE,popA(t,14.85).a,popA(t,14.85).sc);}}
// Andockstellen verschwinden
function receptors(t){bgNeon(t);const B=980;x.save();x.shadowColor=CY;x.shadowBlur=30;x.strokeStyle=CY;x.lineWidth=8;x.beginPath();x.moveTo(110,B+300);x.lineTo(110,B+40);x.quadraticCurveTo(110,B-20,W/2,B-20);x.quadraticCurveTo(W-110,B-20,W-110,B+40);x.lineTo(W-110,B+300);x.stroke();x.restore();
  const n=8;let left=n;for(let i=0;i<n;i++){const X=180+i*103;const gone=[1,4,6,2].indexOf(i);const at=gone>=0?34.4+gone*0.5:99;const f=1-p(t,at,at+0.35);if(t>=at+0.35)left--;
    x.save();x.globalAlpha=Math.max(0.12,f);x.strokeStyle=PINK;x.shadowColor=PINK;x.shadowBlur=18;x.lineWidth=8;x.beginPath();x.arc(X,B-42,30,0,Math.PI);x.stroke();x.restore();
    if(t>=at){const r=popA(t,at);x.save();x.globalAlpha=r.a;x.translate(X,B-60);x.scale(r.sc,r.sc);line(-24,-24,24,24,RED,8);line(24,-24,-24,24,RED,8);x.restore();}
    const by=lerp(380,B-90,eo(((t*0.6+i*0.13)%1)));if(f>0.5)circ(X,by,14,GOLD);}
  neonTxt('ANDOCKSTELLEN',W/2,330,96,PINK,popA(t,33.4).a,popA(t,33.4).sc);
  neonTxt(left+' / '+n,W/2,560,140,left<n?RED:WHITE,popA(t,33.6).a);
  neonTxt('MIT JEDEM MAL WENIGER',W/2,B+170,58,ORANGE,popA(t,34.2).a);}
function outro(t){if(t<45.65)return;const f=popA(t,45.7);const pul=1+0.05*Math.sin(t*7);x.save();x.globalAlpha=f.a;x.translate(W/2,1350);x.scale(f.sc*pul,f.sc*pul);rr(-220,-62,440,124,62);x.fillStyle=RED;x.fill();txt('+ Folgen',0,4,56,WHITE,900);x.restore();
  neonTxt('SCHREIB\'S IN DIE KOMMENTARE',W/2,960,70,YEL,popA(t,45.67).a);
  x.save();x.globalAlpha=popA(t,45.9).a;rr(60,1520,960,80,40);x.fillStyle='rgba(5,8,20,0.85)';x.fill();txt('Hilfe & Infos: drugcom.de · Sucht & Drogen Hotline 01806 313031',W/2,1560,27,WHITE,700);x.restore();}
window.render=function(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.fillStyle='#05070f';x.fillRect(0,0,W,H);
  let i=0;while(i<CUTS.length-2&&t>=CUTS[i+1][0])i++;const [a,k,dir]=CUTS[i],b=CUTS[i+1][0];
  if(k==='SYN')synapse(t);else if(k==='REZ')receptors(t);else drawImg(k,t,a,Math.min(b,a+4),dir);
  // roter Puls bei Herz/Risiko
  if(t>21.38&&t<25.7){x.fillStyle=`rgba(170,0,20,${0.18*(0.5+0.5*Math.sin(t*14))})`;x.fillRect(0,0,W,H);}
  // goldener Rausch-Schimmer im Hook
  if(t<3.07){x.save();x.globalCompositeOperation='lighter';x.fillStyle=`rgba(255,190,60,${0.06+0.05*Math.sin(t*6)})`;x.fillRect(0,0,W,H);x.restore();}
  glitch(t,a);crt(t);clock(t);boxes(t);
  if(t<3.07)neonTxt('DIE ERSTE STUNDE',W/2,420,96,WHITE,popA(t,0.1).a,popA(t,0.1).sc);
  if(t<45.65)bigWord(t);outro(t);
  x.save();x.globalAlpha=0.6;txt(SRC,W/2,1845,19,'rgba(255,255,255,0.7)',600);txt('Aufklärung · keine Verharmlosung',W/2,1875,19,'rgba(255,255,255,0.7)',600);x.restore();};
