// Tier-Experiment: Universe 25 (Mäuse-Paradies). Neon. Zeiten nach atempo 1.1
const SRC='Experiment: J. B. Calhoun, „Universe 25“ (NIMH, 1968–1973; Calhoun 1973) · Mäuse ≠ Menschen, Übertragbarkeit umstritten';
const CY='#5BE0FF',PINK='#FF5FD2',ORANGE='#FF9A3C',GOLD='#FFC94A',GRN='#4ADE80';
const KEYS=['01','02','03','04','05','06','07','08','09','10','falsch'];
const IM={};window.ready=Promise.all(KEYS.map(k=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[k]=i;r();};i.onerror=()=>r();i.src='img/'+k+'.png';})));
const HOT={'1968':YEL,'perfekte':GOLD,'Paradies.':GOLD,'starben':RED,'aus.':RED,'glücklich?':GOLD,'nicht.':RED,'Universum':CY,'25.':CY,
 'Unendlich':CY,'Futter,':GRN,'Wasser,':GRN,'Nester.':GRN,'Feinde.':GRN,'Calhoun':CY,'4':YEL,'Mäusepärchen':YEL,'verrückt:':ORANGE,'55':YEL,'doppelt':YEL,
 '2.200':RED,'kippte':RED,'alles.':RED,'4.000.':CY,'Babys':RED,'Stich.':RED,'Männchen':RED,'Grund':RED,'zurück:':CY,'Schönen.':GOLD,
 'keine':RED,'Kolonie':RED,'Futter.':GRN,'Aufgaben.':RED,'Kontakte,':RED,'Rolle,':RED,'Sinn.':RED,'Menschen.':CY,'Herausforderung':GOLD,'Paradies?':GOLD,'Kommentare.':YEL};
// [Start, Bild, Zoomrichtung]
const CUTS=[[0,'01',1],[4.38,'09',1],[6.04,'02',1],[8.3,'falsch',1],[9.56,'01',-1],[12.5,'02',-1],[16.88,'03',1],[20.08,'GRAPH',1],[29.1,'06',1],[30.95,'07',1],[32.7,'08',1],[36.45,'08b',1],
 [39.05,'09',-1],[42.64,'05',1],[48.2,'10',1],[51.8,'01',-1],[54.05,'END',1],[99,'',1]];
const BOXES=[[39.6,42.5,'2.200 → 0','die Kolonie stirbt aus',RED,330]];
function bgNeon(t){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05081a');g.addColorStop(1,'#0b1438');x.fillStyle=g;x.fillRect(0,0,W,H);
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
function neonTxt(s,X,Y,size,col,a=1,sc=1){if(a<=0)return;x.save();x.globalAlpha*=a;x.translate(X,Y);x.scale(sc,sc);x.font=`${size}px Anton`;x.textAlign='center';x.textBaseline='middle';
  for(let d=8;d>0;d-=2){x.fillStyle='rgba(10,12,30,0.9)';x.fillText(s,d,d);}x.lineWidth=10;x.strokeStyle='rgba(5,6,15,0.95)';x.lineJoin='round';x.strokeText(s,0,0);
  x.shadowColor=col;x.shadowBlur=30;x.fillStyle=col;x.fillText(s,0,0);x.restore();}
function bigWord(t){let cur=null;for(const w of WORDS){if(t>=w.s-0.02&&t<w.e)cur=w;}if(!cur)return;
  const k=p(t,cur.s-0.02,cur.s+0.1),sc=0.78+0.22*back(k);let s=cur.w.replace(/[„“"]/g,'').toUpperCase().replace(/[,.:]$/,'');
  const col=HOT[cur.w]||HOT[cur.w.replace(/[.,:?]$/,'')]||null;
  let size=150;x.font=`${size}px Anton`;while(x.measureText(s).width>W-90){size-=6;x.font=`${size}px Anton`;}
  x.save();x.translate(W/2,1530);x.scale(sc,sc);x.textAlign='center';x.textBaseline='middle';for(let d=10;d>0;d-=2){x.fillStyle='rgba(10,12,30,0.9)';x.fillText(s,d,d);}
  x.lineWidth=12;x.strokeStyle='rgba(5,6,15,0.95)';x.lineJoin='round';x.strokeText(s,0,0);const g=x.createLinearGradient(0,-size/2,0,size/2);
  if(col){g.addColorStop(0,'#fff');g.addColorStop(0.35,col);g.addColorStop(1,col);}else{g.addColorStop(0,'#fff');g.addColorStop(0.55,'#e8ecf5');g.addColorStop(1,'#9aa5bf');}
  x.shadowColor=col||'rgba(120,200,255,0.8)';x.shadowBlur=30;x.fillStyle=g;x.fillText(s,0,0);x.restore();}
function boxes(t){for(const [a,b,big,small,col,Y] of BOXES){if(t<a||t>b)continue;const r=popA(t,a);const al=r.a*(1-p(t,b-0.15,b));x.save();x.globalAlpha=al;x.translate(W/2,Y);x.scale(r.sc,r.sc);
  x.font='100px Anton';const w=Math.max(560,x.measureText(big).width+100);rr(-w/2,-95,w,190,30);x.fillStyle='rgba(8,12,30,0.82)';x.fill();x.strokeStyle=col;x.lineWidth=6;x.stroke();x.restore();
  neonTxt(big,W/2,Y-8,100,col,al,r.sc);x.save();x.globalAlpha=al;txt(small,W/2,Y+124,34,WHITE,800);x.restore();}}
function glowDot(X,Y,r,col,a=1){if(a<=0)return;x.save();x.globalAlpha*=Math.min(1,a);x.globalCompositeOperation='lighter';const g=x.createRadialGradient(X,Y,0,X,Y,r*3);g.addColorStop(0,'#fff');g.addColorStop(0.25,col);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(X,Y,r*3,0,7);x.fill();x.restore();}
function tag(s,X,Y,col,at,t,size=34){const r=popA(t,at);if(r.a<=0)return;x.save();x.globalAlpha=r.a;x.translate(X,Y);x.scale(r.sc,r.sc);x.font=`900 ${size}px Inter`;const w=x.measureText(s).width+40;
  rr(-w/2,-size*0.9,w,size*1.8,size*0.9);x.fillStyle='rgba(6,10,26,0.85)';x.fill();x.strokeStyle=col;x.lineWidth=4;x.stroke();txt(s,0,2,size,col,900);x.restore();}
// Bevölkerungskurve (Tage 0–600): Start 104, alle 55 Tage ×2 bis ~Tag 315 (≈620), dann langsamer bis 2.200 (Tag 560); Platz für 3.840
function pop(d){return Math.max(8,2200/(1+Math.exp(-(d-400)/40)));}
function graph(t){drawImg('04',t,20.08,29.1,1,t>25.9?` hue-rotate(${-30*p(t,25.9,26.6)}deg)`:'');x.fillStyle='rgba(5,8,20,0.78)';x.fillRect(0,0,W,H);
  const X0=150,X1=960,Y0=1290,Y1=700,maxP=4200;const gx=d=>lerp(X0,X1,d/600),gy=v=>lerp(Y0,Y1,v/maxP);
  const ap=p(t,20.1,20.5);x.save();x.globalAlpha=ap;line(X0,Y0,X1,Y0,'rgba(255,255,255,0.6)',4);line(X0,Y0,X0,Y1-30,'rgba(255,255,255,0.6)',4);
  txt('TAGE',X1-40,Y0+40,28,'#9AA5BF',800);txt('ANZAHL',X0+20,Y1-60,28,'#9AA5BF',800);x.restore();
  // Tag-Fortschritt: 20.3–24.3 bis Tag 330 (Verdopplung), 24.3–26.0 bis Tag 560
  const d=t<24.3?lerp(0,330,eio(p(t,20.3,24.3))):lerp(330,600,eo(p(t,24.3,26.0)));
  const hot=t>25.9;const col=hot?RED:(d>300?ORANGE:CY);
  x.save();x.strokeStyle=col;x.lineWidth=8;x.shadowColor=col;x.shadowBlur=25;x.lineJoin='round';x.beginPath();for(let q=0;q<=d;q+=3){const X=gx(q),Y=gy(pop(q));q?x.lineTo(X,Y):x.moveTo(X,Y);}x.stroke();x.restore();
  glowDot(gx(d),gy(pop(d)),9,col,ap);
  const n=d>=590?2200:Math.round(pop(d));neonTxt(n.toLocaleString('de-DE'),W/2,430,150,col,ap);txt('MÄUSE',W/2,530,34,WHITE,800);
  tag('START: 4 PÄRCHEN',W/2,190,CY,20.2,t,36);
  if(t>21.7&&t<24.4)tag('ALLE 55 TAGE ×2',W/2,290,YEL,21.75,t,40);
  // Platz für 3.840
  if(t>27.0){const q=eo(p(t,27.0,27.8));x.save();x.setLineDash([18,14]);line(X0,gy(3840),lerp(X0,X1,q),gy(3840),CY,5);x.restore();tag('PLATZ FÜR 3.840',W/2+200,gy(3840)+55,CY,27.3,t,38);}
  if(hot){x.fillStyle=`rgba(170,0,20,${0.22*p(t,25.9,26.3)*(1-p(t,28.8,29.1))})`;x.fillRect(0,0,W,H);tag('HIER KIPPT ALLES',gx(560)-150,gy(2200)+90,RED,26.0,t,36);}}
function choices(t){if(t<54.1)return;const L=[['✅ JA',GRN,-1],['❌ NEIN',RED,1]];
  L.forEach(([s,col,sx],i)=>{const r=popA(t,54.2+i*0.3);if(r.a<=0)return;const pul=1+0.05*Math.sin(t*6+i*2);const X=W/2+sx*230,Y=700;
    x.save();x.globalAlpha=r.a;x.translate(X,Y);x.scale(r.sc*pul,r.sc*pul);rr(-200,-80,400,160,80);x.fillStyle='rgba(6,10,26,0.9)';x.fill();x.strokeStyle=col;x.lineWidth=7;x.shadowColor=col;x.shadowBlur=30;x.stroke();x.shadowBlur=0;
    txt(s,0,4,64,col,900);x.restore();});
  neonTxt('PARADIES OHNE AUFGABE?',W/2,470,84,GOLD,popA(t,54.1).a);}
function outro(t){if(t<55.0)return;const f=popA(t,55.05);const pul=1+0.05*Math.sin(t*7);x.save();x.globalAlpha=f.a;x.translate(W/2,1130);x.scale(f.sc*pul,f.sc*pul);rr(-220,-62,440,124,62);x.fillStyle=RED;x.fill();txt('+ Folgen',0,4,56,WHITE,900);x.restore();
  neonTxt('SCHREIB\'S IN DIE KOMMENTARE 👇',W/2,960,60,YEL,f.a);}
window.render=function(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.fillStyle='#05070f';x.fillRect(0,0,W,H);
  let i=0;while(i<CUTS.length-2&&t>=CUTS[i+1][0])i++;const [a,k,dir]=CUTS[i],b=CUTS[i+1][0];
  if(k==='GRAPH')graph(t);
  else if(k==='END'){drawImg('01',t,51.8,58,-1,' grayscale(0.6) brightness(0.6)');x.fillStyle='rgba(5,8,20,0.55)';x.fillRect(0,0,W,H);}
  else if(k==='08b')drawImg('08',t,32.7,39.05,1);
  else if(k==='09'&&t<6.04)drawImg('09',t,a,b,dir,' brightness(0.8)');
  else if(k==='01'&&t>51)drawImg('01',t,51.8,58,-1,` grayscale(${0.6*p(t,51.8,54)}) brightness(${1-0.4*p(t,51.8,54)})`);
  else drawImg(k,t,a,Math.min(b,a+6),dir);
  // Hook: Jahreszahl
  if(t<4.38)tag('1968 · LABOR IN DEN USA',W/2,300,CY,0.15,t,40);
  if(k==='09'&&t<6.04)tag('✗ KEINE EINZIGE ÜBRIG',W/2,300,RED,4.8,t,42);
  if(k==='02'&&t<8.3)tag('ALLES HABEN = GLÜCKLICH?',W/2,300,GOLD,6.3,t,42);
  // Bruch „Das stimmt nicht“
  if(k==='falsch'){x.fillStyle=`rgba(170,0,20,${0.3*(1-p(t,9.3,9.56))})`;x.fillRect(0,0,W,H);const q=eo(p(t,8.55,8.85));const al=1-p(t,9.3,9.56);
    neonTxt('ALLES = GLÜCK?',W/2,420,120,RED,al);x.save();x.globalAlpha=al;line(W/2-400,470,W/2-400+800*q,370,RED,20);x.restore();}
  if(k==='01'&&t>9.5&&t<12.5){tag('EXPERIMENT',W/2,250,CY,9.8,t,36);neonTxt('UNIVERSUM 25',W/2,360,110,CY,popA(t,10.7).a,popA(t,10.7).sc);}
  if(k==='02'&&t>12.5){const L=[['✓ UNENDLICH FUTTER',13.2],['✓ WASSER',13.76],['✓ WARME NESTER',14.4],['✓ KEINE FEINDE',15.6]];L.forEach(([s,at],j)=>tag(s,W/2,220+j*100,GRN,at,t,38));}
  if(k==='03'){tag('FORSCHER JOHN B. CALHOUN',W/2,260,CY,17.0,t,38);tag('4 PÄRCHEN = 8 MÄUSE',W/2,370,YEL,18.4,t,40);}
  if(k==='06')tag('✗ MÜTTER VERLASSEN BABYS',W/2,330,RED,29.2,t,40);
  if(k==='07')tag('✗ ANGRIFFE OHNE GRUND',W/2,330,RED,31.0,t,40);
  if(k==='08'){tag('ZIEHEN SICH ZURÜCK',W/2,250,CY,33.1,t,38);[['FRESSEN',34.3,-300],['SCHLAFEN',34.76,0],['FELL PUTZEN',35.35,310]].forEach(([s,at,dx])=>tag(s,W/2+dx,360,GOLD,at,t,34));}
  if(k==='08b'){tag('CALHOUN NANNTE SIE',W/2,250,CY,36.6,t,36);neonTxt('„DIE SCHÖNEN“',W/2,380,120,GOLD,popA(t,38.1).a,popA(t,38.1).sc);}
  if(k==='09'&&t>39)tag('✗ KEINE BABYS MEHR',W/2,520,RED,39.7,t,40);
  if(k==='05'){tag('FUTTER ✓',W/2-230,240,GRN,43.5,t,46);tag('AUFGABE ✗',W/2+220,240,RED,44.85,t,46);
    [['✗ ZU VIELE KONTAKTE',46.1],['✗ KEINE ROLLE',46.95],['✗ KEIN SINN',47.45]].forEach(([s,at],j)=>tag(s,W/2,370+j*95,RED,at,t,40));}
  if(k==='10'){tag('MÄUSE ≠ MENSCHEN',W/2,260,CY,48.3,t,42);if(t>49.7)tag('ABER DIE FRAGE BLEIBT …',W/2,370,GOLD,49.8,t,40);}
  if(k==='01'&&t>51.8)tag('LEBEN OHNE HERAUSFORDERUNG = PARADIES?',W/2,300,GOLD,52.0,t,34);
  glitch(t,a);crt(t);boxes(t);choices(t);
  bigWord(t);outro(t);
  x.save();x.globalAlpha=0.6;txt(SRC,W/2,1855,17,'rgba(255,255,255,0.7)',600);txt('Experiment von 1968–73 · Grafik vereinfacht',W/2,1880,15,'rgba(255,255,255,0.6)',600);x.restore();};
