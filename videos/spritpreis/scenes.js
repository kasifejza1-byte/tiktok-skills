// News: Spritpreisbremse Österreich abgeschwächt (Dez. 2026). Neon. Zeiten nach atempo 1.1
const SRC='Quellen: dpa, ÖAMTC, BMWET, heute.at (1.12.2026) · Entlastung inkl. USt, gerundet · Klagenfurt: 1,904 → 2,099 €';
const CY='#5BE0FF',PINK='#FF5FD2',ORANGE='#FF9A3C',GOLD='#FFC94A',GRN='#4ADE80';
const KEYS=['01','02','03','04','05'];
const IM={};window.ready=Promise.all(KEYS.map(k=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[k]=i;r();};i.onerror=()=>r();i.src='img/'+k+'.png';})));
const HOT={'Dienstag':YEL,'Österreich':CY,'teurer.':RED,'Spritpreisbremse.':CY,'12':GRN,'Cent':YEL,'gespart.':GRN,'Mineralölsteuer,':GRN,'Ölfirmen':ORANGE,'Gewinnspanne':ORANGE,
 '1,5':RED,'Cent.':RED,'Klagenfurt':CY,'Diesel':YEL,'einzigen':RED,'Tag':RED,'zwei':RED,'10':RED,'50':YEL,'mehr.':RED,'Tankfüllung.':RED,
 'Erhöhen':RED,'einmal':YEL,'Uhr.':YEL,'Senken':GRN,'immer.':GRN,'Vormittag,':GRN,'kurz':GRN,'vor':GRN,'vergleich':CY,'Handy.':CY,
 'Bremse':CY,'Rabatt-Gutschein.':GOLD,'abgelaufen.':RED,'Liter?':YEL,'Kommentare.':YEL};
// [Start, Szene, Zoomrichtung]
const CUTS=[[0,'01',1],[2.99,'03',1],[4.94,'BREMSE',1],[14.65,'SCHILD',1],[19.82,'02',1],[23.77,'04',1],[33.08,'HANDY',1],[35.19,'05',1],[38.89,'END',1],[99,'',1]];
const BOXES=[[21.35,23.7,'+10 €','pro Tankfüllung (50 Liter)',RED,420]];
function bgNeon(t){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05081a');g.addColorStop(1,'#0b1438');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.save();x.strokeStyle='rgba(91,224,255,0.06)';x.lineWidth=2;const o=(t*20)%80;for(let X=-80+o;X<W+80;X+=80){x.beginPath();x.moveTo(X,0);x.lineTo(X,H);x.stroke();}for(let Y=-80+o;Y<H+80;Y+=80){x.beginPath();x.moveTo(0,Y);x.lineTo(W,Y);x.stroke();}x.restore();
  for(let i=0;i<40;i++){const sx=(i*197)%W,sy=(i*331+t*15*(1+i%3))%H;circ(sx,sy,1.5+(i%3),`rgba(255,255,255,${0.25+0.25*Math.sin(t*2+i)})`);}}
// 16:9-Bild: unscharfer Hintergrund + scharfes Bild in der Mitte (oben/unten weich)
function drawImg(k,t,t0,t1,dir,flt=''){const im=IM[k];if(!im)return;const u=p(t,t0,t1);const z=dir>0?lerp(1.0,1.12,u):lerp(1.12,1.0,u);
  x.save();x.filter='blur(28px) brightness(0.45) saturate(1.3)'+flt;const s0=H/im.height*1.1;x.drawImage(im,W/2-im.width*s0/2,H/2-im.height*s0/2,im.width*s0,im.height*s0);x.restore();
  const s=W*1.42*z/im.width,dw=im.width*s,dh=im.height*s,cy=900;
  const o=document.createElement('canvas');o.width=W;o.height=dh;const ox=o.getContext('2d');if(flt)ox.filter=flt.trim();ox.drawImage(im,W/2-dw/2+Math.sin(t*0.7)*10,0,dw,dh);
  ox.globalCompositeOperation='destination-in';const g=ox.createLinearGradient(0,0,0,dh);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(0.12,'#000');g.addColorStop(0.88,'#000');g.addColorStop(1,'rgba(0,0,0,0)');ox.fillStyle=g;ox.fillRect(0,0,W,dh);
  x.drawImage(o,0,cy-dh/2);}
function glitch(t,at){const k=t-at;if(k<0||k>0.22)return;const a=1-k/0.22;
  for(let i=0;i<7;i++){const y=((i*271+Math.floor(t*60)*97)%H),h=20+((i*53)%60),off=(((i*37)%2)?1:-1)*a*60;x.drawImage(c,0,y,W,h,off,y,W,h);}
  x.save();x.globalCompositeOperation='lighter';x.globalAlpha=0.35*a;x.drawImage(c,-10*a,0);x.restore();x.fillStyle=`rgba(255,255,255,${0.25*a})`;x.fillRect(0,0,W,H);}
function crt(t){x.save();x.globalAlpha=0.10;x.fillStyle='#000';for(let y=0;y<H;y+=4)x.fillRect(0,y,W,2);x.restore();
  const g=x.createRadialGradient(W/2,H/2,H*0.25,W/2,H/2,H*0.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,0.55)');x.fillStyle=g;x.fillRect(0,0,W,H);}
function neonTxt(s,X,Y,size,col,a=1,sc=1,font='Anton'){if(a<=0)return;x.save();x.globalAlpha*=a;x.translate(X,Y);x.scale(sc,sc);x.font=`${size}px ${font}`;x.textAlign='center';x.textBaseline='middle';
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
function tag(s,X,Y,col,at,t,size=34){const r=popA(t,at);if(r.a<=0)return;x.save();x.globalAlpha=r.a;x.translate(X,Y);x.scale(r.sc,r.sc);x.font=`900 ${size}px Inter`;const w=x.measureText(s).width+40;
  rr(-w/2,-size*0.9,w,size*1.8,size*0.9);x.fillStyle='rgba(6,10,26,0.85)';x.fill();x.strokeStyle=col;x.lineWidth=4;x.stroke();txt(s,0,2,size,col,900);x.restore();}
// Preis-Anzeige wie an der Tankstelle (Ziffern-Look)
function priceBoard(X,Y,val,col,a=1,label='DIESEL',sc=1){if(a<=0)return;x.save();x.globalAlpha*=a;x.translate(X,Y);x.scale(sc,sc);
  rr(-400,-170,800,340,34);x.fillStyle='rgba(4,6,14,0.92)';x.fill();x.strokeStyle=col;x.lineWidth=8;x.shadowColor=col;x.shadowBlur=35;x.stroke();x.shadowBlur=0;
  rr(-370,-145,190,60,14);x.fillStyle=col;x.fill();txt(label,-275,-114,34,'#05070f',900);txt('€ / Liter',260,-114,30,'#9AA5BF',800);
  const s=val.toFixed(3).replace('.',',');const main=s.slice(0,-1),last=s.slice(-1);
  x.font='190px Anton';x.textAlign='center';x.textBaseline='middle';const mw=x.measureText(main).width;x.restore();
  neonTxt(main,X-30*sc,Y+40*sc,190*sc,col,a);neonTxt(last,X+(mw/2+15)*sc,Y+5*sc,100*sc,col,a);}
// Balken: Entlastung 12,2 Cent -> 1,5 Cent
function bremse(t){bgNeon(t);const a0=4.94;
  // Überschrift
  tag('SPRITPREISBREMSE',W/2,250,CY,a0+0.05,t,46);
  const BX=W/2-150,BW=300,BASE=1300,SC=48; // 1 Cent = 48 px
  const shrink=eo(p(t,13.5,14.3));
  const steuer=lerp(6.7,1.5,shrink)*1.2, marge=lerp(3.5,0,shrink)*1.2; // inkl. 20 % USt ≈ 12,2
  const gS=eo(p(t,8.05,8.8)),gM=eo(p(t,9.98,10.7));
  const hS=steuer*SC*gS,hM=marge*SC*gM;
  const crack=t>13.5&&t<14.4?Math.sin(t*90)*10:0;
  x.save();x.translate(crack,0);
  // Rahmen
  rr(BX-14,BASE-12.2*SC-24,BW+28,12.2*SC+38,20);x.strokeStyle='rgba(91,224,255,0.25)';x.lineWidth=4;x.setLineDash([12,10]);x.stroke();x.setLineDash([]);
  if(hS>0){rr(BX,BASE-hS,BW,hS,14);x.fillStyle=shrink>0.3?RED:GRN;x.shadowColor=x.fillStyle;x.shadowBlur=30;x.fill();x.shadowBlur=0;}
  if(hM>1){rr(BX,BASE-hS-hM-6,BW,hM,14);x.fillStyle=ORANGE;x.shadowColor=ORANGE;x.shadowBlur=30;x.fill();x.shadowBlur=0;}
  x.restore();
  if(t<13.5){tag('STEUER',BX+BW+150,BASE-hS/2,GRN,8.05,t,34);if(hM>1)tag('MARGE',BX+BW+150,BASE-hS-hM/2,ORANGE,9.98,t,34);}
  // Zahl oben
  const total=t<13.5?(6.7+3.5)*1.2*Math.min(1,p(t,5.9,7.3)):lerp(12.2,1.5,shrink);
  const col=shrink>0.3?RED:GRN;const v=total.toFixed(1).replace('.',',').replace(',0','');
  neonTxt('−'+v+' CENT',W/2,470,130,col,p(t,5.9,6.2));
  txt('weniger pro Liter',W/2,570,36,WHITE,800);
  if(t>=13.51){const r=popA(t,13.51);x.save();x.globalAlpha=r.a;tag('NUR NOCH 1,5 CENT',W/2,1385,RED,13.51,t,48);x.restore();
    const q=eo(p(t,14.0,14.3));if(q>0){x.save();x.globalAlpha=1;line(W/2-330,500,W/2-330+660*q,440,RED,16);x.restore();}}
  // 12 Cent nach "Bis Ende November"
  if(t<8.0)tag('BIS 30. NOVEMBER',W/2,650,GOLD,5.3,t,40);}
// Preisschild Klagenfurt: zählt 1,904 -> 2,099
function schild(t){bgNeon(t);drawImg('01',t,14.65,19.8,-1,' brightness(0.55)');x.fillStyle='rgba(5,8,20,0.45)';x.fillRect(0,0,W,H);
  tag('📍 KLAGENFURT',W/2,330,CY,14.75,t,46);
  const u=eio(p(t,17.1,19.3));const v=lerp(1.904,2.099,u);const col=u<0.5?CY:(u<0.95?ORANGE:RED);
  const shake=u>0&&u<1?Math.sin(t*70)*4:0;const r=popA(t,15.36);
  priceBoard(W/2+shake,860,v,col,r.a,'DIESEL',r.sc);
  if(t>16.3)tag('⏱ 1 TAG',W/2,1110,RED,16.35,t,42);
  if(t>19.15){const k=popA(t,19.15);neonTxt('+19,5 CENT',W/2,560,96,RED,k.a,k.sc);}}
// Handy mit Preisliste
function handy(t){bgNeon(t);const r=popA(t,33.1);x.save();x.globalAlpha=r.a;x.translate(W/2,900);x.scale(r.sc,r.sc);
  rr(-250,-470,500,940,60);x.fillStyle='#0a0f22';x.fill();x.strokeStyle=CY;x.lineWidth=8;x.shadowColor=CY;x.shadowBlur=30;x.stroke();x.shadowBlur=0;
  rr(-60,-440,120,22,11);x.fillStyle='#1c2648';x.fill();txt('SPRIT IN DER NÄHE',0,-350,32,'#9AA5BF',900);
  const rows=[['Tankstelle A','2,099',RED],['Tankstelle B','2,049',ORANGE],['Tankstelle C','1,989',GRN]];
  rows.forEach(([n,pr,col],i)=>{const k=popA(t,33.5+i*0.3);if(k.a<=0)return;x.save();x.globalAlpha*=k.a;const Y=-220+i*170;rr(-215,Y-65,430,130,24);x.fillStyle='rgba(20,28,58,0.95)';x.fill();
    if(i==2&&t>34.5){x.strokeStyle=GRN;x.lineWidth=6;x.shadowColor=GRN;x.shadowBlur=25;x.stroke();x.shadowBlur=0;}
    txt('⛽ '+n,-195,Y,30,WHITE,800,'left');txt(pr+' €',195,Y,40,col,900,'right');x.restore();});
  x.restore();if(t>34.5)tag('✓ GÜNSTIGSTE NEHMEN',W/2,1440-90,GRN,34.5,t,42);}
function choices(t){if(t<39.0)return;const L=[['UNTER 1,90 €',GRN],['1,90 – 2,00 €',ORANGE],['ÜBER 2 € 😤',RED]];
  L.forEach(([s,col],i)=>{const r=popA(t,39.2+i*0.3);if(r.a<=0)return;const pul=1+0.04*Math.sin(t*6+i);const Y=520+i*170;
    x.save();x.globalAlpha=r.a;x.translate(W/2,Y);x.scale(r.sc*pul,r.sc*pul);rr(-300,-65,600,130,65);x.fillStyle='rgba(6,10,26,0.9)';x.fill();x.strokeStyle=col;x.lineWidth=6;x.shadowColor=col;x.shadowBlur=25;x.stroke();x.shadowBlur=0;
    txt(s,0,4,54,col,900);x.restore();});
  tag('⛽ DEIN DIESEL-/BENZINPREIS?',W/2,330,YEL,39.0,t,40);}
function outro(t){if(t<41.2)return;const f=popA(t,41.25);const pul=1+0.05*Math.sin(t*7);x.save();x.globalAlpha=f.a;x.translate(W/2,1270);x.scale(f.sc*pul,f.sc*pul);rr(-220,-62,440,124,62);x.fillStyle=RED;x.fill();txt('+ Folgen',0,4,56,WHITE,900);x.restore();
  neonTxt('SCHREIB\'S IN DIE KOMMENTARE 👇',W/2,1080,64,YEL,f.a);}
window.render=function(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.fillStyle='#05070f';x.fillRect(0,0,W,H);
  let i=0;while(i<CUTS.length-2&&t>=CUTS[i+1][0])i++;const [a,k,dir]=CUTS[i],b=CUTS[i+1][0];
  if(k==='BREMSE')bremse(t);else if(k==='SCHILD')schild(t);else if(k==='HANDY')handy(t);
  else if(k==='END'){bgNeon(t);drawImg('01',t,a,a+6,-1,' brightness(0.5)');x.fillStyle='rgba(5,8,20,0.6)';x.fillRect(0,0,W,H);}
  else drawImg(k,t,a,Math.min(b,a+6),dir);
  // Hook: Preisschild springt auf über 2 €
  if(k==='01'){const r=popA(t,0.15);const u=eio(p(t,1.3,2.4));priceBoard(W/2,560,lerp(1.904,2.099,u),u<0.6?CY:RED,r.a,'DIESEL',0.8*r.sc);
    if(t>2.12){x.fillStyle=`rgba(170,0,20,${0.25*(1-p(t,2.6,2.99))})`;x.fillRect(0,0,W,H);}
    tag('🇦🇹 SEIT 1. DEZEMBER',W/2,230,GOLD,0.3,t,42);}
  if(k==='03')tag('NUR NOCH ABGESCHWÄCHT',W/2,330,RED,3.6,t,42);
  if(k==='02')tag('⛽ 50 LITER',W/2,250,YEL,20.0,t,46);
  if(k==='04'){tag('⬆ TEURER: NUR UM 12:00',W/2,240,RED,25.2,t,44);if(t>28.85)tag('⬇ BILLIGER: JEDERZEIT',W/2,370,GRN,28.85,t,44);
    if(t>30.4){x.fillStyle=`rgba(5,8,20,${0.4*p(t,30.4,30.7)})`;x.fillRect(0,0,W,H);tag('✓ VORMITTAG, KURZ VOR 12',W/2,1340,GRN,31.15,t,46);}}
  if(k==='05'){if(t>36.3)tag('🎟 RABATT-GUTSCHEIN',W/2,300,GOLD,36.3,t,46);if(t>38.0)tag('✗ ABGELAUFEN',W/2,430,RED,38.05,t,50);}
  glitch(t,a);crt(t);boxes(t);choices(t);
  bigWord(t);outro(t);
  x.save();x.globalAlpha=0.6;txt(SRC,W/2,1860,17,'rgba(255,255,255,0.7)',600);x.restore();};
