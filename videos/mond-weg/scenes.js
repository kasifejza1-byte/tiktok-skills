// Was wäre, wenn der Mond verschwindet? Neon-Weltraum. Zeiten nach atempo 1.1
const SRC='Gedankenexperiment · Gezeiten: Sonne ≈ 46 % der Mond-Kraft · Achsen-Stabilisierung: Laskar et al. 1993';
const CY='#5BE0FF',PINK='#FF5FD2',ORANGE='#FF9A3C',GOLD='#FFC94A',SILVER='#DDE6F5';
const KEYS=['01','02','03','04','05','06','07'];
const IM={};window.ready=Promise.all(KEYS.map(k=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[k]=i;r();};i.onerror=()=>r();i.src='img/'+k+'.png';})));
const HOT={'Mond':SILVER,'verschwindet?':RED,'1':CY,'Nichts':CY,'Knall,':RED,'Beben.':RED,'dunkel':GREY,'nie.':GREY,'Vollmond':SILVER,'100×':YEL,'heller':YEL,'Sternen.':SILVER,
 'Meer':CY,'ruhig.':CY,'Ebbe':CY,'Flut':CY,'Drittel.':YEL,'Sonne':GOLD,'Korallen':PINK,'laichen':PINK,'Mondkalender.':SILVER,'verpassen':RED,'Millionen':YEL,'Größte:':YEL,
 'Erdachse':CY,'stabil,':CY,'Kreisel.':CY,'kippen.':RED,'Sommer':ORANGE,'Winter':CY,'verrückt':RED,'Deko':GREY,'Stabilisator':SILVER,'vermissen?':YEL};
const CUTS=[[0,'01',1],[5.39,'SPACE',1],[8.95,'02',1],[15.17,'03',-1],[17.2,'TIDE',1],[21.85,'04',1],[27.6,'AXIS',1],[35.3,'06',1],[37.47,'07',-1],[41.9,'01',-1],[99,'',1]];
const BOXES=[[13.15,14.55,'100 × HELLER','Vollmond gegen nur Sternenlicht',YEL,420]];
const CLOCK=[[0,'JETZT',0],[5.39,'SEKUNDE 1',0.05],[8.95,'NACHT 1',0.2],[15.17,'TAG 1',0.35],[21.85,'WOCHEN',0.6],[27.6,'MIO. JAHRE',1]];
function bgNeon(t){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05081a');g.addColorStop(1,'#0b1438');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.save();x.strokeStyle='rgba(91,224,255,0.07)';x.lineWidth=2;const o=(t*20)%80;for(let X=-80+o;X<W+80;X+=80){x.beginPath();x.moveTo(X,0);x.lineTo(X,H);x.stroke();}for(let Y=-80+o;Y<H+80;Y+=80){x.beginPath();x.moveTo(0,Y);x.lineTo(W,Y);x.stroke();}x.restore();
  for(let i=0;i<40;i++){const sx=(i*197)%W,sy=(i*331+t*15*(1+i%3))%H;circ(sx,sy,1.5+(i%3),`rgba(255,255,255,${0.25+0.25*Math.sin(t*2+i)})`);}}
function drawImg(k,t,t0,t1,dir){const im=IM[k];if(!im)return;const u=p(t,t0,t1);const z=dir>0?lerp(1.04,1.16,u):lerp(1.16,1.04,u);
  const s=Math.max(W/im.width,H/im.height)*z,dw=im.width*s,dh=im.height*s;let ps=1,jx=0,jy=0;
    if(k==='02'){const d=t<11.3?p(t,9.9,10.7):(t<14.6?0:p(t,14.6,15.0));x.filter=`brightness(${1-0.88*d}) saturate(${1-0.6*d})`;}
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
function clock(t){if(t>41.8)return;let i=0;while(i<CLOCK.length-1&&t>=CLOCK[i+1][0])i++;const [a,lab,ring]=CLOCK[i];const r0=i?CLOCK[i-1][2]:0;
  const u=eo(p(t,a,a+0.7)),rv=lerp(r0,ring,u);const hot=t-a<0.8&&i>0;const al=p(t,0.05,0.3)*(1-p(t,41.6,41.8));
  const col=t>=27.6?RED:(t>=15.17?GOLD:CY);x.save();x.globalAlpha=al;const sc=hot?1+0.08*Math.sin(p(t,a,a+0.8)*Math.PI):1;x.translate(W/2,215);x.scale(sc,sc);
  rr(-260,-70,520,140,70);x.fillStyle='rgba(6,10,26,0.85)';x.fill();x.strokeStyle=col;x.lineWidth=5;x.shadowColor=col;x.shadowBlur=25;x.stroke();x.shadowBlur=0;
  x.beginPath();x.arc(-185,0,42,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(0.001,rv));x.strokeStyle=col;x.lineWidth=9;x.stroke();circ(-185,0,8,col);x.restore();
  neonTxt(lab,W/2+50*sc,218,76,col,al,sc);}
// ---- Anatomie-Helfer (Bild 720x1280 → 1.5x) ----
function shot(k,t,t0,t1,z0,z1,fx,fy){const im=IM[k];const u=eio(p(t,t0,t1));const z=lerp(z0,z1,u);
  x.save();x.translate(W/2,H/2);x.scale(z,z);x.translate(-fx*1.5,-fy*1.5);x.scale(1.5,1.5);if(im)x.drawImage(im,0,0,720,1280);}
function glowDot(X,Y,r,col,a=1){if(a<=0)return;x.save();x.globalAlpha*=Math.min(1,a);x.globalCompositeOperation='lighter';const g=x.createRadialGradient(X,Y,0,X,Y,r*3);g.addColorStop(0,'#fff');g.addColorStop(0.25,col);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(X,Y,r*3,0,7);x.fill();x.restore();}
function tag(s,X,Y,col,at,t,size=34){const r=popA(t,at);if(r.a<=0)return;x.save();x.globalAlpha=r.a;x.translate(X,Y);x.scale(r.sc,r.sc);x.font=`900 ${size}px Inter`;const w=x.measureText(s).width+40;
  rr(-w/2,-size*0.9,w,size*1.8,size*0.9);x.fillStyle='rgba(6,10,26,0.85)';x.fill();x.strokeStyle=col;x.lineWidth=4;x.stroke();txt(s,0,2,size,col,900);x.restore();}


function earth(X,Y,R,rot=0){const im=IM['05'];x.save();x.translate(X,Y);x.rotate(rot);x.beginPath();x.arc(0,0,R,0,7);x.clip();if(im){const s=R*2/(im.width*0.86);x.drawImage(im,-im.width*s/2,-im.height*s/2,im.width*s,im.height*s);}x.restore();
  x.save();x.strokeStyle='rgba(91,224,255,0.6)';x.lineWidth=6;x.shadowColor=CY;x.shadowBlur=30;x.beginPath();x.arc(X,Y,R,0,7);x.stroke();x.restore();}
function moon(X,Y,R,a){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createRadialGradient(X-R*0.3,Y-R*0.3,R*0.1,X,Y,R);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#8f9bb3');x.fillStyle=g;x.shadowColor=SILVER;x.shadowBlur=40;x.beginPath();x.arc(X,Y,R,0,7);x.fill();
  x.shadowBlur=0;x.fillStyle='rgba(90,100,125,0.5)';[[0.3,-0.2,0.2],[-0.35,0.25,0.15],[0.1,0.4,0.12]].forEach(([u,v,r])=>{x.beginPath();x.arc(X+u*R,Y+v*R,r*R,0,7);x.fill();});x.restore();}
function dust(X,Y,t,t0){const k=t-t0;if(k<0||k>3)return;for(let i=0;i<60;i++){const an=i*2.39,sp=60+(i%7)*25;const r=k*sp;glowDot(X+Math.cos(an)*r,Y+Math.sin(an)*r,3,SILVER,1-k/3);}}
// Mond löst sich auf
function space(t){bgNeon(t);earth(W/2,1150,300,t*0.02);const a=1-p(t,5.6,6.3);moon(W/2+220,520,110,a);dust(W/2+220,520,t,5.6);
  if(t>7.5)tag('KEIN KNALL',W/2-200,860,CY,7.6,t,44);if(t>8.0)tag('KEIN BEBEN',W/2+200,960,CY,8.1,t,44);}
// Gezeiten: Wasserberg schrumpft auf 1/3
function tide(t){bgNeon(t);const ex=W/2,ey=950,R=230;const m=1-p(t,17.4,17.9);const bulge=lerp(1,0.33,eo(p(t,17.9,19.4)));
  x.save();x.translate(ex,ey);x.fillStyle='rgba(91,224,255,0.35)';x.strokeStyle=CY;x.lineWidth=5;x.shadowColor=CY;x.shadowBlur=25;x.beginPath();x.ellipse(0,0,R+140*bulge,R+20,0,0,7);x.fill();x.stroke();x.restore();
  earth(ex,ey,R,t*0.05);moon(W-110,ey,70,m);dust(W-110,ey,t,17.4);
  // Sonne links
  if(t>20.2){const a=p(t,20.2,20.6);glowDot(40,ey,60,GOLD,a);x.save();x.globalAlpha=a;x.setLineDash([16,14]);line(120,ey,ex-R-150,ey,GOLD,5);x.restore();tag('NUR NOCH DIE SONNE',W/2,560,GOLD,20.4,t,42);}
  // Balken Flut
  const v=bulge;txt('FLUT',150,1330,40,WHITE,900,'left');rr(150,1360,780,60,30);x.fillStyle='rgba(255,255,255,0.08)';x.fill();rr(150,1360,780*v,60,30);x.fillStyle=CY;x.shadowColor=CY;x.shadowBlur=20;x.fill();x.shadowBlur=0;
  txt(Math.round(100*v)+' %',890,1335,40,v<0.5?YEL:CY,900);}
// Erdachse: mit Mond stabil 23,4°, ohne Mond kippt sie wild
function axis(t){bgNeon(t);const ex=W/2,ey=960,R=280;const has=t<33.1;let tilt=23.4+Math.sin(t*3)*1.2;
  if(!has){const k=t-33.1;tilt=23.4+Math.min(1,k/0.8)*(32*Math.sin(k*1.9)+14*Math.sin(k*4.3));}
  const r=tilt*Math.PI/180;earth(ex,ey,R,r+t*0.0);x.save();x.translate(ex,ey);x.rotate(r);x.setLineDash([18,14]);line(0,-R-160,0,R+160,has?CY:RED,6);x.restore();
  moon(ex+360,ey-430,60,has?1:1-p(t,33.1,33.5));if(!has)dust(ex+360,ey-430,t,33.1);
  neonTxt(tilt.toFixed(1).replace('.',',')+'°',W/2,420,120,has?CY:RED,1);tag(has?'STABIL WIE EIN KREISEL':'KIPPT!',W/2,1370,has?CY:RED,has?31.7:33.4,t,46);}
function outro(t){if(t<44.15)return;const f=popA(t,44.2);const pul=1+0.05*Math.sin(t*7);x.save();x.globalAlpha=f.a;x.translate(W/2,1350);x.scale(f.sc*pul,f.sc*pul);rr(-220,-62,440,124,62);x.fillStyle=RED;x.fill();txt('+ Folgen',0,4,56,WHITE,900);x.restore();
  neonTxt('SCHREIB\'S IN DIE KOMMENTARE',W/2,960,70,YEL,popA(t,44.17).a);}
window.render=function(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.fillStyle='#05070f';x.fillRect(0,0,W,H);
  let i=0;while(i<CUTS.length-2&&t>=CUTS[i+1][0])i++;const [a,k,dir]=CUTS[i],b=CUTS[i+1][0];
  if(k==='SPACE')space(t);else if(k==='TIDE')tide(t);else if(k==='AXIS')axis(t);else drawImg(k,t,a,Math.min(b,a+6),dir);
  if(k==='02'){if(t>11.3&&t<14.6)tag('MIT MOND',W/2,1250,SILVER,11.35,t,48);if(t>14.6)tag('OHNE MOND',W/2,1250,GREY,14.65,t,48);}
  if(k==='04'){tag('MONDKALENDER',W/2,420,PINK,24.6,t,46);if(t>26.3)tag('VERPASSEN SICH',W/2,540,RED,26.4,t,46);}
  if(k==='06')tag('JAHRESZEITEN SPIELEN VERRÜCKT',W/2,420,ORANGE,35.4,t,40);
  if(k==='07'&&t>40.0)tag('UNSER STABILISATOR',W/2,420,SILVER,40.2,t,46);
  glitch(t,a);crt(t);clock(t);boxes(t);
  if(t<44.15)bigWord(t);outro(t);
  x.save();x.globalAlpha=0.6;txt(SRC,W/2,1860,18,'rgba(255,255,255,0.7)',600);x.restore();};
