// Was wäre, wenn alle Menschen gleichzeitig springen? Neon. Zeiten nach atempo 1.1
const SRC='Rechnung: 8,2 Mrd. × ca. 62 kg ≈ 5·10¹¹ kg · Erde 6·10²⁴ kg · Sprung 0,5 m → Erde ≈ 4·10⁻¹⁴ m · 4 Menschen/m²';
const CY='#5BE0FF',PINK='#FF5FD2',ORANGE='#FF9A3C',GOLD='#FFC94A',SILVER='#DDE6F5';
const KEYS=['01','02','03','04','05','06','erde'];
const IM={};window.ready=Promise.all(KEYS.map(k=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[k]=i;r();};i.onerror=()=>r();i.src='img/'+k+'.png';})));
const HOT={'8':YEL,'Milliarden':YEL,'gleichzeitig':CY,'springen?':CY,'bebt':RED,'Erde.':RED,'nicht.':RED,'dicht':CY,'Berlin.':YEL,'500':GOLD,'Millionen':GOLD,'Tonnen.':GOLD,
 'Erde':CY,'12':YEL,'Billionen':YEL,'schwerer.':YEL,'3':YEL,'2':YEL,'1':YEL,'Sprung!':PINK,'weg.':CY,'Tausendstel':YEL,'Atoms.':YEL,'landen':CY,'zurück.':CY,
 'Erdbeben.':RED,'Tsunami.':RED,'dumm':PINK,'Verrückte:':YEL,'Schritt':GOLD,'winziges':GOLD,'mitspringen?':YEL};
const CUTS=[[0,'01',1],[7.17,'02',1],[12.59,'SCALE',1],[18.6,'COUNT',1],[20.0,'03',1],[20.69,'ATOM',1],[26.05,'04',-1],[32.14,'05',1],[35.1,'06',1],[40.5,'01',-1],[99,'',1]];
const BOXES=[[10.9,12.5,'2 × BERLIN','≈ 2.000 km² – dicht an dicht',YEL,420],[13.6,15.4,'500 MIO. T','alle Menschen zusammen',GOLD,380],[16.9,18.55,'12 BILLIONEN ×','so schwer ist die Erde',YEL,380]];
function clock(){}
function bgNeon(t){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05081a');g.addColorStop(1,'#0b1438');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.save();x.strokeStyle='rgba(91,224,255,0.07)';x.lineWidth=2;const o=(t*20)%80;for(let X=-80+o;X<W+80;X+=80){x.beginPath();x.moveTo(X,0);x.lineTo(X,H);x.stroke();}for(let Y=-80+o;Y<H+80;Y+=80){x.beginPath();x.moveTo(0,Y);x.lineTo(W,Y);x.stroke();}x.restore();
  for(let i=0;i<40;i++){const sx=(i*197)%W,sy=(i*331+t*15*(1+i%3))%H;circ(sx,sy,1.5+(i%3),`rgba(255,255,255,${0.25+0.25*Math.sin(t*2+i)})`);}}
function drawImg(k,t,t0,t1,dir){const im=IM[k];if(!im)return;const u=p(t,t0,t1);const z=dir>0?lerp(1.04,1.16,u):lerp(1.16,1.04,u);
  const s=Math.max(W/im.width,H/im.height)*z,dw=im.width*s,dh=im.height*s;let ps=1,jx=0,jy=0;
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
// ---- Anatomie-Helfer (Bild 720x1280 → 1.5x) ----
function shot(k,t,t0,t1,z0,z1,fx,fy){const im=IM[k];const u=eio(p(t,t0,t1));const z=lerp(z0,z1,u);
  x.save();x.translate(W/2,H/2);x.scale(z,z);x.translate(-fx*1.5,-fy*1.5);x.scale(1.5,1.5);if(im)x.drawImage(im,0,0,720,1280);}
function glowDot(X,Y,r,col,a=1){if(a<=0)return;x.save();x.globalAlpha*=Math.min(1,a);x.globalCompositeOperation='lighter';const g=x.createRadialGradient(X,Y,0,X,Y,r*3);g.addColorStop(0,'#fff');g.addColorStop(0.25,col);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(X,Y,r*3,0,7);x.fill();x.restore();}
function tag(s,X,Y,col,at,t,size=34){const r=popA(t,at);if(r.a<=0)return;x.save();x.globalAlpha=r.a;x.translate(X,Y);x.scale(r.sc,r.sc);x.font=`900 ${size}px Inter`;const w=x.measureText(s).width+40;
  rr(-w/2,-size*0.9,w,size*1.8,size*0.9);x.fillStyle='rgba(6,10,26,0.85)';x.fill();x.strokeStyle=col;x.lineWidth=4;x.stroke();txt(s,0,2,size,col,900);x.restore();}


function earth(X,Y,R,rot=0){const im=IM['erde'];x.save();x.translate(X,Y);x.rotate(rot);x.beginPath();x.arc(0,0,R,0,7);x.clip();if(im){const s=R*2/(im.width*0.86);x.drawImage(im,-im.width*s/2,-im.height*s/2,im.width*s,im.height*s);}x.restore();
  x.save();x.strokeStyle='rgba(91,224,255,0.6)';x.lineWidth=6;x.shadowColor=CY;x.shadowBlur=30;x.beginPath();x.arc(X,Y,R,0,7);x.stroke();x.restore();}

// Menschheit (winziger Punkt) gegen Erde
function scale(t){bgNeon(t);const z=lerp(1,0.55,eo(p(t,15.6,17.0)));const R=420*z;earth(W/2,1020,R,t*0.02);
  const dx=W/2+R*0.25,dy=1020-R*0.55;glowDot(dx,dy,4,GOLD,1);
  x.save();x.strokeStyle=GOLD;x.lineWidth=4;x.beginPath();x.arc(dx,dy,40,0,7);x.stroke();line(dx+28,dy-28,dx+170,dy-150,GOLD,4);x.restore();
  tag('ALLE MENSCHEN',Math.min(W-200,dx+220),dy-190,GOLD,13.2,t,38);}
// Countdown 3-2-1
function count(t){drawImg('03',t,18.6,20.6,1);x.fillStyle='rgba(5,8,20,0.7)';x.fillRect(0,0,W,H);
  for(const [a,s] of [[18.66,'3'],[19.2,'2'],[19.63,'1']]){const k=t-a;if(k<0||k>0.5)continue;const sc=1.6-0.6*eo(Math.min(1,k/0.25));neonTxt(s,W/2,880,420,YEL,1-p(t,a+0.4,a+0.5),sc);}}
// Atom und die Bewegung der Erde
function atom(t){bgNeon(t);const cx=W/2,cy=900,R=300;const r=popA(t,20.75);x.save();x.globalAlpha=r.a;x.translate(cx,cy);x.scale(r.sc,r.sc);
  for(let i=0;i<3;i++){x.save();x.rotate(i*Math.PI/3+t*0.2);x.strokeStyle=CY;x.lineWidth=4;x.shadowColor=CY;x.shadowBlur=20;x.beginPath();x.ellipse(0,0,R,R*0.35,0,0,7);x.stroke();
    const an=t*2.5+i*2;glowDot(Math.cos(an)*R,Math.sin(an)*R*0.35,8,CY,1);x.restore();}
  glowDot(0,0,22,PINK,1);x.restore();
  tag('1 ATOM',W/2,520,CY,21.0,t,46);
  if(t>23.0){const a=p(t,23.0,23.4);x.save();x.globalAlpha=a;line(cx-R,1330,cx+R,1330,WHITE,4);line(cx-R,1310,cx-R,1350,WHITE,4);line(cx+R,1310,cx+R,1350,WHITE,4);
    txt('Atom-Breite',cx,1380,30,WHITE,800);glowDot(cx-R,1330,3,RED,1);x.restore();tag('ERDE BEWEGT SICH: < 1/1000',W/2,1250,RED,23.9,t,40);}
}
function outro(t){if(t<42.15)return;const f=popA(t,42.2);const pul=1+0.05*Math.sin(t*7);x.save();x.globalAlpha=f.a;x.translate(W/2,1350);x.scale(f.sc*pul,f.sc*pul);rr(-220,-62,440,124,62);x.fillStyle=RED;x.fill();txt('+ Folgen',0,4,56,WHITE,900);x.restore();
  neonTxt('SCHREIB\'S IN DIE KOMMENTARE',W/2,960,70,YEL,popA(t,42.17).a);}
window.render=function(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.fillStyle='#05070f';x.fillRect(0,0,W,H);
  let i=0;while(i<CUTS.length-2&&t>=CUTS[i+1][0])i++;const [a,k,dir]=CUTS[i],b=CUTS[i+1][0];
  // Sprung: Bild ruckt nach oben
  if(k==='03'){x.save();x.translate(0,-60*Math.sin(p(t,20.0,20.69)*Math.PI));drawImg(k,t,a,b,dir);x.restore();}
  else if(k==='SCALE')scale(t);else if(k==='COUNT')count(t);else if(k==='ATOM')atom(t);else drawImg(k,t,a,Math.min(b,a+6),dir);
  // Bruch „Das stimmt nicht“
  if(t>6.16&&t<7.17){x.fillStyle=`rgba(170,0,20,${0.28*(1-p(t,6.9,7.17))})`;x.fillRect(0,0,W,H);const q=eo(p(t,6.3,6.6));neonTxt('ERDBEBEN?',W/2,560,150,RED,1-p(t,6.9,7.17));x.save();x.globalAlpha=1-p(t,6.9,7.17);line(W/2-330,610,W/2-330+660*q,500,RED,20);x.restore();}
  if(k==='02')tag('DICHT AN DICHT',W/2,360,CY,8.8,t,46);
  if(k==='04'){if(t>27.9)tag('ERDE KOMMT ZURÜCK',W/2,360,CY,28.0,t,44);if(t>30.2)tag('✗ KEIN ERDBEBEN',W/2,500,RED,30.25,t,46);if(t>31.0)tag('✗ KEIN TSUNAMI',W/2,620,RED,31.07,t,46);}
  if(k==='06')tag('JEDER SCHRITT BEWEGT DIE ERDE',W/2,360,GOLD,36.8,t,40);
  if(t>20.0&&t<20.25){x.fillStyle=`rgba(255,255,255,${0.5*(1-p(t,20.0,20.25))})`;x.fillRect(0,0,W,H);}
  glitch(t,a);crt(t);boxes(t);
  if(t<42.15)bigWord(t);outro(t);
  x.save();x.globalAlpha=0.6;txt(SRC,W/2,1860,17,'rgba(255,255,255,0.7)',600);x.restore();};
