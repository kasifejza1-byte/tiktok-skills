// Was wäre, wenn du eine Woche nicht schläfst? Anatomie-Neon. Zeiten nach atempo 1.1
const SRC='Quellen: Dawson & Reid 1997 (Nature) · Xie et al. 2013 (Science) · Fall Randy Gardner 1964 · Bitte nicht nachmachen';
const CY='#5BE0FF',PINK='#FF5FD2',ORANGE='#FF9A3C',GOLD='#FFC94A',LIME='#9BFF5B';
const KEYS=['01','02','03','04','05','06','07','08'];
const IM={};window.ready=Promise.all(KEYS.map(k=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[k]=i;r();};i.onerror=()=>r();i.src='img/'+k+'.png';})));
const HOT={'Woche':YEL,'schläfst?':CY,'wirklich':YEL,'11':YEL,'17':GOLD,'schlecht,':RED,'5':RED,'Promille.':RED,'24':GOLD,'räumt':CY,'Abfall':ORANGE,'Müll':ORANGE,'liegen.':RED,
 '2':RED,'Sekundenschlaf.':RED,'ab.':RED,'Steuer.':RED,'3':RED,'Dinge,':PINK,'da':PINK,'4':RED,'misstrauisch':RED,'vergisst,':RED,'1964':GOLD,'Randy':GOLD,'Gardner':GOLD,
 'rechnen':RED,'Straßenschild':PINK,'Menschen.':PINK,'14':CY,'Stunden':CY,'Schlaf':CY,'Pause-Knopf.':GREY,'Müllabfuhr':CY,'wach?':YEL};
const CUTS=[[0,'01',1],[6.57,'02',1],[16.7,'03',1],[23.23,'04',1],[30.13,'05',-1],[32.82,'06',1],[37.7,'07',1],[45.67,'08',-1],[51.7,'01',-1],[99,'',1]];
const BOXES=[[4.0,5.9,'11 TAGE','ohne Schlaf – ein echter Fall',YEL,420],[11.0,12.7,'0,5 ‰','so schlecht arbeitet dein Gehirn',RED,420],[15.8,16.65,'1,0 ‰','nach 24 Stunden wach',RED,420],
 [40.2,42.2,'264 STUNDEN','11 Tage wach (1964)',GOLD,420],[46.65,48.0,'14 STUNDEN','Schlaf am Stück danach',CY,420]];
const CLOCK=[[0,'STUNDE 00',0],[6.57,'STUNDE 17',17/24],[12.78,'STUNDE 24',1],[23.23,'TAG 2',2/11],[30.13,'TAG 3',3/11],[32.82,'TAG 4',4/11],[37.7,'TAG 11',1]];
function bgNeon(t){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05081a');g.addColorStop(1,'#0b1438');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.save();x.strokeStyle='rgba(91,224,255,0.07)';x.lineWidth=2;const o=(t*20)%80;for(let X=-80+o;X<W+80;X+=80){x.beginPath();x.moveTo(X,0);x.lineTo(X,H);x.stroke();}for(let Y=-80+o;Y<H+80;Y+=80){x.beginPath();x.moveTo(0,Y);x.lineTo(W,Y);x.stroke();}x.restore();
  for(let i=0;i<40;i++){const sx=(i*197)%W,sy=(i*331+t*15*(1+i%3))%H;circ(sx,sy,1.5+(i%3),`rgba(255,255,255,${0.25+0.25*Math.sin(t*2+i)})`);}}
function drawImg(k,t,t0,t1,dir){const im=IM[k];if(!im)return;const u=p(t,t0,t1);const z=dir>0?lerp(1.04,1.16,u):lerp(1.16,1.04,u);
  const s=Math.max(W/im.width,H/im.height)*z,dw=im.width*s,dh=im.height*s;let ps=1,jx=0,jy=0;
  if(k==='05'){jx=Math.sin(t*31)*5*(Math.sin(t*3)>0.6?1:0);}
  if(k==='02')x.filter=`brightness(${1-0.35*p(t,12.8,16.6)}) saturate(${1-0.5*p(t,12.8,16.6)})`;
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
  neonTxt(big,W/2,Y-8,100,col,al,r.sc);x.save();x.globalAlpha=al;txt(small,W/2,Y+124,34,WHITE,800);x.restore();}}
function clock(t){if(t>45.6)return;let i=0;while(i<CLOCK.length-1&&t>=CLOCK[i+1][0])i++;const [a,lab,ring]=CLOCK[i];const r0=i?CLOCK[i-1][2]:0;
  const u=eo(p(t,a,a+0.7)),rv=lerp(r0,ring,u);const hot=t-a<0.8&&i>0;const al=p(t,0.05,0.3)*(1-p(t,45.4,45.6));
  const col=t>=23.23?RED:(t>=6.57?GOLD:CY);x.save();x.globalAlpha=al;const sc=hot?1+0.08*Math.sin(p(t,a,a+0.8)*Math.PI):1;x.translate(W/2,215);x.scale(sc,sc);
  rr(-260,-70,520,140,70);x.fillStyle='rgba(6,10,26,0.85)';x.fill();x.strokeStyle=col;x.lineWidth=5;x.shadowColor=col;x.shadowBlur=25;x.stroke();x.shadowBlur=0;
  x.beginPath();x.arc(-185,0,42,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(0.001,rv));x.strokeStyle=col;x.lineWidth=9;x.stroke();circ(-185,0,8,col);x.restore();
  neonTxt(lab,W/2+50*sc,218,76,col,al,sc);}
// ---- Anatomie-Helfer (Bild 720x1280 → 1.5x) ----
function shot(k,t,t0,t1,z0,z1,fx,fy){const im=IM[k];const u=eio(p(t,t0,t1));const z=lerp(z0,z1,u);
  x.save();x.translate(W/2,H/2);x.scale(z,z);x.translate(-fx*1.5,-fy*1.5);x.scale(1.5,1.5);if(im)x.drawImage(im,0,0,720,1280);}
function glowDot(X,Y,r,col,a=1){if(a<=0)return;x.save();x.globalAlpha*=Math.min(1,a);x.globalCompositeOperation='lighter';const g=x.createRadialGradient(X,Y,0,X,Y,r*3);g.addColorStop(0,'#fff');g.addColorStop(0.25,col);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(X,Y,r*3,0,7);x.fill();x.restore();}
function tag(s,X,Y,col,at,t,size=34){const r=popA(t,at);if(r.a<=0)return;x.save();x.globalAlpha=r.a;x.translate(X,Y);x.scale(r.sc,r.sc);x.font=`900 ${size}px Inter`;const w=x.measureText(s).width+40;
  rr(-w/2,-size*0.9,w,size*1.8,size*0.9);x.fillStyle='rgba(6,10,26,0.85)';x.fill();x.strokeStyle=col;x.lineWidth=4;x.stroke();txt(s,0,2,size,col,900);x.restore();}

// Müll sammelt sich im Gehirn (Partikel häufen sich)
function waste(t){const n=Math.floor(lerp(10,90,p(t,16.9,22.6)));x.save();x.globalCompositeOperation='lighter';
  for(let i=0;i<n;i++){const s=i*12.9898;const fx=((Math.sin(s)*43758.5453)%1+1)%1,fy=((Math.sin(s*1.7)*24634.6345)%1+1)%1;const X=80+fx*920+Math.sin(t*1.5+i)*10,Y=500+fy*820+Math.cos(t*1.2+i)*10;
    glowDot(X,Y,5+(i%3),ORANGE,0.55);}x.restore();if(t>21.7)tag('MÜLL BLEIBT LIEGEN',W/2,1300,ORANGE,21.8,t,46);}
// Sekundenschlaf: Bild wird kurz schwarz
function blink(t){for(const a of [24.4,26.4,27.3,29.7]){const k=t-a;if(k>0&&k<0.45){const al=k<0.12?k/0.12:(k>0.3?1-(k-0.3)/0.15:1);x.fillStyle=`rgba(0,0,0,${0.97*al})`;x.fillRect(0,0,W,H);}}}
function outro(t){if(t<53.6)return;const f=popA(t,53.65);const pul=1+0.05*Math.sin(t*7);x.save();x.globalAlpha=f.a;x.translate(W/2,1350);x.scale(f.sc*pul,f.sc*pul);rr(-220,-62,440,124,62);x.fillStyle=RED;x.fill();txt('+ Folgen',0,4,56,WHITE,900);x.restore();
  neonTxt('SCHREIB\'S IN DIE KOMMENTARE',W/2,960,70,YEL,popA(t,53.62).a);}
window.render=function(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.fillStyle='#05070f';x.fillRect(0,0,W,H);
  let i=0;while(i<CUTS.length-2&&t>=CUTS[i+1][0])i++;const [a,k,dir]=CUTS[i],b=CUTS[i+1][0];
  drawImg(k,t,a,Math.min(b,a+6),dir);
  if(k==='03')waste(t);
  // Halluzination: Farbversatz + Flackern
  if(k==='05'){x.save();x.globalCompositeOperation='lighter';x.globalAlpha=0.25+0.15*Math.sin(t*9);x.drawImage(c,14*Math.sin(t*5),0);x.restore();tag('NICHT ECHT?',W/2,420,PINK,31.4,t,48);}
  if(k==='04')tag('SEKUNDENSCHLAF',W/2,420,RED,24.3,t,48);
  if(k==='06'){tag('MISSTRAUISCH',W/2,420,RED,34.1,t,46);tag('VERGESSLICH',W/2,540,RED,35.4,t,46);}
  if(k==='07'&&t>43.6)tag('STRASSENSCHILD = MENSCH?',W/2,620,PINK,43.7,t,42);
  if(k==='08'&&t>49.9)tag('DIE MÜLLABFUHR FÜRS GEHIRN',W/2,620,CY,50.1,t,42);
  blink(t);glitch(t,a);crt(t);clock(t);boxes(t);
  if(t<53.6)bigWord(t);outro(t);
  x.save();x.globalAlpha=0.6;txt(SRC,W/2,1860,18,'rgba(255,255,255,0.7)',600);x.restore();};
