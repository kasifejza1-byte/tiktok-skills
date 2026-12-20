// Was wäre, wenn das Internet 1 Woche weltweit ausfällt? Neon. Zeiten nach atempo 1.1
const SRC='Beispiel: fehlerhaftes Update Juli 2024, ca. 8,5 Mio. Windows-Geräte betroffen (Microsoft) · Woche ohne Netz = Gedankenexperiment';
const CY='#5BE0FF',PINK='#FF5FD2',ORANGE='#FF9A3C',GOLD='#FFC94A',SILVER='#DDE6F5';
const KEYS=['01','02','03','04','05','06','07','08','09','10','erde'];
const IM={};window.ready=Promise.all(KEYS.map(k=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[k]=i;r();};i.onerror=()=>r();i.src='img/'+k+'.png';})));
const HOT={'Internet':CY,'weltweit':CY,'ausfällt?':RED,'TikTok,':PINK,'Netflix,':RED,'wild.':YEL,'nicht.':RED,'kaum,':CY,'unzählige':CY,'Wege.':CY,
 '2024':YEL,'einziges':RED,'Update':RED,'8,5':YEL,'Millionen':YEL,'lahmgelegt.':RED,'Flüge':RED,'Operationen.':RED,'Woche':YEL,'1':YEL,'3':YEL,'7':YEL,
 'Karte':CY,'zahlen?':CY,'Geldautomaten':RED,'streiken.':RED,'Navi,':RED,'Bahn-App,':RED,'Boden.':RED,'Supermärkte':CY,'Computer.':CY,'Netz':RED,'Lkw.':RED,'leer.':RED,
 'Nachbarn.':GOLD,'miteinander.':GOLD,'TikTok.':PINK,'Nervensystem':GOLD,'Welt.':GOLD,'vermissen?':YEL,'Kommentare.':YEL};
const CUTS=[[0,'01',1],[3.17,'02',1],[7.26,'NETZ',1],[11.37,'03',1],[21.49,'WOCHE',1],[23.22,'04',1],[27.26,'05',-1],[28.77,'06',1],[32.19,'08',1],[37.85,'07',1],[39.19,'09',1],[42.83,'10',1],[99,'',1]];
const BOXES=[[15.05,18.0,'8,5 MIO.','Computer lahmgelegt – 2024',RED,420],[37.95,39.15,'REGALE: LEER','nach wenigen Tagen',RED,560]];
const CLOCK=[[21.6,'JETZT',0],[23.22,'STUNDE 1',0.02],[28.77,'TAG 1',0.14],[32.19,'TAG 3',0.43],[39.19,'TAG 7',1]];
function bgNeon(t){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05081a');g.addColorStop(1,'#0b1438');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.save();x.strokeStyle='rgba(91,224,255,0.07)';x.lineWidth=2;const o=(t*20)%80;for(let X=-80+o;X<W+80;X+=80){x.beginPath();x.moveTo(X,0);x.lineTo(X,H);x.stroke();}for(let Y=-80+o;Y<H+80;Y+=80){x.beginPath();x.moveTo(0,Y);x.lineTo(W,Y);x.stroke();}x.restore();
  for(let i=0;i<40;i++){const sx=(i*197)%W,sy=(i*331+t*15*(1+i%3))%H;circ(sx,sy,1.5+(i%3),`rgba(255,255,255,${0.25+0.25*Math.sin(t*2+i)})`);}}
function drawImg(k,t,t0,t1,dir){const im=IM[k];if(!im)return;const u=p(t,t0,t1);const z=dir>0?lerp(1.04,1.16,u):lerp(1.16,1.04,u);
  const s=Math.max(W/im.width,H/im.height)*z,dw=im.width*s,dh=im.height*s;
  x.save();x.translate(W/2,H/2);x.drawImage(im,-dw/2+Math.sin(t*0.7)*8,-dh/2,dw,dh);x.restore();x.filter='none';}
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
function glowDot(X,Y,r,col,a=1){if(a<=0)return;x.save();x.globalAlpha*=Math.min(1,a);x.globalCompositeOperation='lighter';const g=x.createRadialGradient(X,Y,0,X,Y,r*3);g.addColorStop(0,'#fff');g.addColorStop(0.25,col);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(X,Y,r*3,0,7);x.fill();x.restore();}
function tag(s,X,Y,col,at,t,size=34){const r=popA(t,at);if(r.a<=0)return;x.save();x.globalAlpha=r.a;x.translate(X,Y);x.scale(r.sc,r.sc);x.font=`900 ${size}px Inter`;const w=x.measureText(s).width+40;
  rr(-w/2,-size*0.9,w,size*1.8,size*0.9);x.fillStyle='rgba(6,10,26,0.85)';x.fill();x.strokeStyle=col;x.lineWidth=4;x.stroke();txt(s,0,2,size,col,900);x.restore();}
function earth(X,Y,R,rot=0){const im=IM['erde'];x.save();x.translate(X,Y);x.rotate(rot);x.beginPath();x.arc(0,0,R,0,7);x.clip();if(im){const s=R*2/(im.width*0.86);x.drawImage(im,-im.width*s/2,-im.height*s/2,im.width*s,im.height*s);}x.restore();
  x.save();x.strokeStyle='rgba(91,224,255,0.6)';x.lineWidth=6;x.shadowColor=CY;x.shadowBlur=30;x.beginPath();x.arc(X,Y,R,0,7);x.stroke();x.restore();}
// Stoppuhr-Pill (JETZT → STUNDE 1 → TAG 7)
function clock(t){if(t<21.6||t>42.8)return;let i=0;while(i<CLOCK.length-1&&t>=CLOCK[i+1][0])i++;const [a,lab,ring]=CLOCK[i];const r0=i?CLOCK[i-1][2]:0;
  const u=eo(p(t,a,a+0.7)),rv=lerp(r0,ring,u);const hot=t-a<0.8&&i>0;const al=p(t,21.6,21.9)*(1-p(t,42.5,42.8));
  const col=t>=39.19?GOLD:(t>=32.19?RED:(t>=23.22?ORANGE:CY));x.save();x.globalAlpha=al;const sc=hot?1+0.08*Math.sin(p(t,a,a+0.8)*Math.PI):1;x.translate(W/2,215);x.scale(sc,sc);
  rr(-260,-70,520,140,70);x.fillStyle='rgba(6,10,26,0.85)';x.fill();x.strokeStyle=col;x.lineWidth=5;x.shadowColor=col;x.shadowBlur=25;x.stroke();x.shadowBlur=0;
  x.beginPath();x.arc(-185,0,42,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(0.001,rv));x.strokeStyle=col;x.lineWidth=9;x.stroke();circ(-185,0,8,col);x.restore();
  neonTxt(lab,W/2+50*sc,218,76,col,al,sc);}
// Netz mit unzähligen Wegen: Knoten um die Erde, eine Leitung fällt aus, Pulse nehmen Umweg
const NODES=[];for(let i=0;i<26;i++){const an=i*2.399,rr2=250+((i*97)%230);NODES.push([W/2+Math.cos(an)*rr2,980+Math.sin(an)*rr2*1.05]);}
const LINKS=[];for(let i=0;i<NODES.length;i++){const d=NODES.map((n,j)=>[Math.hypot(n[0]-NODES[i][0],n[1]-NODES[i][1]),j]).sort((a,b)=>a[0]-b[0]);for(let k=1;k<=3;k++){const j=d[k][1];if(i<j)LINKS.push([i,j]);}}
function netz(t){bgNeon(t);earth(W/2,980,300,t*0.03);const k=eo(p(t,7.3,8.6));const brk=t>9.0;
  LINKS.forEach(([i,j],n)=>{const A=NODES[i],B=NODES[j];const vis=p(t,7.3+n*0.02,7.6+n*0.02);if(vis<=0)return;const dead=brk&&n%9==0;
    x.save();x.globalAlpha=vis*(dead?0.9:0.55);x.strokeStyle=dead?RED:CY;x.lineWidth=dead?5:3;x.shadowColor=dead?RED:CY;x.shadowBlur=14;if(dead)x.setLineDash([14,12]);x.beginPath();x.moveTo(A[0],A[1]);x.lineTo(B[0],B[1]);x.stroke();x.restore();
    if(!dead&&k>=1){const u=((t*0.9+n*0.37)%1);glowDot(lerp(A[0],B[0],u),lerp(A[1],B[1],u),5,GOLD,0.9);}});
  NODES.forEach((N,i)=>glowDot(N[0],N[1],7,CY,p(t,7.3+i*0.03,7.5+i*0.03)));
  if(brk)tag('1 WEG KAPUTT → ANDERER WEG',W/2,470,RED,9.05,t,38);tag('UNZÄHLIGE WEGE',W/2,360,CY,10.2,t,46);}
// Eine ganze Woche: 7 Kacheln
function woche(t){bgNeon(t);drawImg('01',t,21.49,23.3,1);x.fillStyle='rgba(5,8,20,0.72)';x.fillRect(0,0,W,H);
  for(let i=0;i<7;i++){const row=i<4?0:1,col=row?i-4:i,n=row?3:4,X=W/2+(col-(n-1)/2)*230,Y=760+row*260;const r=popA(t,21.75+i*0.17);if(r.a<=0)continue;
    x.save();x.globalAlpha=r.a;x.translate(X,Y);x.scale(r.sc,r.sc);rr(-95,-105,190,210,26);x.fillStyle='rgba(8,12,30,0.88)';x.fill();x.strokeStyle=RED;x.lineWidth=5;x.shadowColor=RED;x.shadowBlur=20;x.stroke();x.shadowBlur=0;
    txt('TAG',0,-50,30,'#9AA5BF',800);x.restore();neonTxt(String(i+1),X,Y+25,110,RED,r.a,r.sc);
    // kleines "kein Netz"-Symbol
    x.save();x.globalAlpha=r.a*0.9;x.translate(X+62,Y-74);for(let b=0;b<3;b++){rr(-20+b*14,6-b*8,9,10+b*8,2);x.fillStyle='rgba(229,72,77,0.8)';x.fill();}x.restore();}}
function outro(t){if(t<48.1)return;const f=popA(t,48.15);const pul=1+0.05*Math.sin(t*7);x.save();x.globalAlpha=f.a;x.translate(W/2,1250);x.scale(f.sc*pul,f.sc*pul);rr(-220,-62,440,124,62);x.fillStyle=RED;x.fill();txt('+ Folgen',0,4,56,WHITE,900);x.restore();
  neonTxt('SCHREIB\'S IN DIE KOMMENTARE 👇',W/2,1060,64,YEL,popA(t,48.15).a);}
// Was würdest du vermissen? 4 Antwort-Pills
function choices(t){if(t<46.3)return;const L=[['💳 KARTE',CY,-1,0],['🗺️ NAVI',CY,1,0],['💬 CHATS',GOLD,-1,1],['📱 TIKTOK',PINK,1,1]];
  L.forEach(([s,col,sx,row],i)=>{const r=popA(t,46.45+i*0.25);if(r.a<=0)return;const pul=1+0.04*Math.sin(t*6+i);const X=W/2+sx*235,Y=520+row*180;
    x.save();x.globalAlpha=r.a;x.translate(X,Y);x.scale(r.sc*pul,r.sc*pul);rr(-210,-65,420,130,65);x.fillStyle='rgba(6,10,26,0.9)';x.fill();x.strokeStyle=col;x.lineWidth=6;x.shadowColor=col;x.shadowBlur=25;x.stroke();x.shadowBlur=0;
    txt(s,0,4,50,col,900);x.restore();});}
window.render=function(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.fillStyle='#05070f';x.fillRect(0,0,W,H);
  let i=0;while(i<CUTS.length-2&&t>=CUTS[i+1][0])i++;const [a,k,dir]=CUTS[i],b=CUTS[i+1][0];
  if(k==='NETZ')netz(t);else if(k==='WOCHE')woche(t);
  else if(k==='01'&&t<3.17){drawImg(k,t,a,b,dir);const d=p(t,1.5,3.1);if(d>0){x.fillStyle=`rgba(0,0,0,${0.45*d*(0.7+0.3*Math.sin(t*40))})`;x.fillRect(0,0,W,H);}}
  else drawImg(k,t,a,Math.min(b,a+6),dir);
  // Hook-Flackern: Netz „bricht“
  if(t>2.4&&t<3.17&&Math.sin(t*55)>0.6){x.fillStyle='rgba(0,0,0,0.6)';x.fillRect(0,0,W,H);}
  // Bruch „Das stimmt nicht“
  if(t>6.24&&t<7.26){x.fillStyle=`rgba(170,0,20,${0.28*(1-p(t,7.0,7.26))})`;x.fillRect(0,0,W,H);const q=eo(p(t,6.4,6.7));neonTxt('HALB SO WILD?',W/2,560,130,RED,1-p(t,7.0,7.26));x.save();x.globalAlpha=1-p(t,7.0,7.26);line(W/2-420,610,W/2-420+840*q,500,RED,20);x.restore();}
  if(k==='02'&&t<6.24){tag('KEIN TIKTOK',W/2-200,420,PINK,4.3,t,40);tag('KEIN NETFLIX',W/2+190,540,RED,5.05,t,40);}
  if(k==='03'){tag('FEHLERHAFTES UPDATE',W/2,250,RED,13.4,t,42);if(t>17.96)tag('✗ FLÜGE FIELEN AUS',W/2,700,RED,17.96,t,42);if(t>19.08)tag('✗ OPs VERSCHOBEN',W/2,830,RED,19.08,t,42);}
  if(k==='04')tag('✗ KARTE ABGELEHNT',W/2,420,RED,25.45,t,44);
  if(k==='05')tag('GELDAUTOMAT: AUS',W/2,420,RED,27.4,t,44);
  if(k==='06'){tag('✗ NAVI',W/2-240,420,RED,29.9,t,42);tag('✗ BAHN-APP',W/2+170,420,RED,30.47,t,42);tag('✗ FLÜGE',W/2,560,RED,30.94,t,42);}
  if(k==='08'){tag('BESTELLUNG PER COMPUTER',W/2,420,CY,33.0,t,40);if(t>35.63)tag('✗ KEIN NETZ = KEIN LKW',W/2,560,RED,35.63,t,42);}
  if(k==='09')tag('NACHBARN STATT NACHRICHTEN',W/2,420,GOLD,40.1,t,40);
  if(k==='10'&&t<46.3)tag('DAS NERVENSYSTEM DER WELT',W/2,420,GOLD,44.8,t,42);
  if(k==='10'&&t>=46.2){x.fillStyle=`rgba(5,8,20,${0.55*p(t,46.2,46.6)})`;x.fillRect(0,0,W,H);}
  glitch(t,a);crt(t);boxes(t);clock(t);choices(t);
  bigWord(t);outro(t);
  x.save();x.globalAlpha=0.6;txt(SRC,W/2,1860,17,'rgba(255,255,255,0.7)',600);x.restore();};
