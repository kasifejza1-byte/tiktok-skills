// Neon-Dilemma: Geld in der gekauften Kommode – behalten oder zurückgeben? Zeiten nach atempo 1.1
const SRC='Fiktive Geschichte · Rechtliches vereinfacht (§ 246 StGB Unterschlagung) · keine Rechtsberatung';
const CY='#5BE0FF',PINK='#FF5FD2',ORANGE='#FF9A3C',GOLD='#FFC94A';
const KEYS=['01','02','03','04','05','06','07','08','09'];
const IM={};window.ready=Promise.all(KEYS.map(k=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[k]=i;r();};i.onerror=()=>r();i.src='img/'+k+'.png';})));
const HOT={'40 €':GOLD,'Kommode':ORANGE,'verstorbenen':CY,'Oma':CY,'klemmt':ORANGE,'Schublade.':ORANGE,'dahinter':GOLD,'Umschlag.':GOLD,'3.500 €':GOLD,'bar.':GOLD,'Ehering.':GOLD,
 'schlecht.':RED,'Probleme':RED,'lösen.':GOLD,'mir.':GOLD,'nicht.':RED,'gekauft.':CY,'versteckt':GOLD,'Erben.':CY,'strafbar.':RED,'Unterschlagung.':RED,'Ring?':GOLD,'50':GOLD,'Niemand':RED,'du.':YEL,'tun?':YEL,'Behalten':GOLD,'zurückgeben?':GREEN,'Kommentare.':YEL};
const CUTS=[[0,'01',1],[3.33,'02',-1],[6.87,'03',1],[12.7,'04',1],[17.07,'05',-1],[21.33,'06',1],[25.05,'SPLIT',1],[30.7,'07',1],[36.6,'08',-1],[40.25,'09',1],[42.1,'VOTE',1],[99,'',1]];
const BOXES=[[2.3,3.3,'40 €','für eine alte Kommode',GOLD,360],[33.9,36.5,'§ 246 StGB','Unterschlagung',RED,380]];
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

// Geldbetrag zählt hoch
function money(t){if(t<13.45||t>17.0)return;const v=Math.round(lerp(0,3500,eo(p(t,13.5,14.9))));const s=v.toLocaleString('de-DE')+' €';const r=popA(t,13.45);
  x.save();x.globalAlpha=r.a*(1-p(t,16.8,17.0));x.translate(W/2,380);x.scale(r.sc,r.sc);rr(-330,-95,660,190,30);x.fillStyle='rgba(8,12,30,0.82)';x.fill();x.strokeStyle=GOLD;x.lineWidth=6;x.stroke();x.restore();
  neonTxt(s,W/2,372,110,GOLD,r.a*(1-p(t,16.8,17.0)),r.sc);x.save();x.globalAlpha=r.a*(1-p(t,16.8,17.0));txt('in bar',W/2,505,38,WHITE,800);x.restore();}
// Gekauft vs. nicht gekauft
function split(t){bgNeon(t);const card=(X,Y,big,small,col,ok,at)=>{const r=popA(t,at);if(r.a<=0)return;x.save();x.globalAlpha=r.a;x.translate(X,Y);x.scale(r.sc,r.sc);
    rr(-430,-150,860,300,40);x.fillStyle='rgba(8,12,30,0.85)';x.fill();x.strokeStyle=col;x.lineWidth=7;x.shadowColor=col;x.shadowBlur=25;x.stroke();x.shadowBlur=0;
    circ(-320,0,62,col);if(ok){line(-350,0,-328,26,'#05081a',14);line(-328,26,-285,-28,'#05081a',14);}else{line(-345,-25,-295,25,'#05081a',14);line(-295,-25,-345,25,'#05081a',14);}
    x.restore();neonTxt(big,X+70,Y-35,80,col,r.a,r.sc);x.save();x.globalAlpha=r.a;txt(small,X+70,Y+60,38,WHITE,800);x.restore();};
  // Bruch: „GEHÖRT MIR?“ durchgestrichen
  const q=eo(p(t,25.3,25.7));neonTxt('„GEHÖRT MIR“',W/2,330,110,GOLD,1-p(t,26.1,26.4));x.save();x.globalAlpha=1-p(t,26.1,26.4);line(W/2-360,380,W/2-360+720*q,280,RED,20);x.restore();
  card(W/2,620,'KOMMODE','gekauft für 40 €',GREEN,true,26.4);card(W/2,1000,'UMSCHLAG','nicht gekauft → gehört den Erben',RED,false,28.0);}
// Abstimmung am Ende
function vote(t){drawImg('09',t,40.25,48.5,1);x.fillStyle='rgba(5,8,20,0.55)';x.fillRect(0,0,W,H);
  const btn=(Y,s,col,at)=>{const r=popA(t,at);if(r.a<=0)return;const pul=1+0.035*Math.sin(t*6+Y);x.save();x.globalAlpha=r.a;x.translate(W/2,Y);x.scale(r.sc*pul,r.sc*pul);
    rr(-400,-100,800,200,100);x.fillStyle='rgba(8,12,30,0.9)';x.fill();x.strokeStyle=col;x.lineWidth=8;x.shadowColor=col;x.shadowBlur=35;x.stroke();x.restore();neonTxt(s,W/2,Y+4,96,col,r.a,r.sc*pul);};
  neonTxt('WAS WÜRDEST DU TUN?',W/2,330,92,YEL,popA(t,42.15).a,popA(t,42.15).sc);
  btn(640,'💰 BEHALTEN',GOLD,43.1);btn(900,'💍 ZURÜCKGEBEN',GREEN,43.95);
  if(t>44.8)neonTxt('SCHREIB\'S IN DIE KOMMENTARE 👇',W/2,1160,58,WHITE,popA(t,44.8).a);}
function outro(t){if(t<46.75)return;const f=popA(t,46.8);const pul=1+0.05*Math.sin(t*7);x.save();x.globalAlpha=f.a;x.translate(W/2,1350);x.scale(f.sc*pul,f.sc*pul);rr(-220,-62,440,124,62);x.fillStyle=RED;x.fill();txt('+ Folgen',0,4,56,WHITE,900);x.restore();}
window.render=function(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.fillStyle='#05070f';x.fillRect(0,0,W,H);
  let i=0;while(i<CUTS.length-2&&t>=CUTS[i+1][0])i++;const [a,k,dir]=CUTS[i],b=CUTS[i+1][0];
  if(k==='SPLIT')split(t);else if(k==='VOTE')vote(t);else drawImg(k,t,a,Math.min(b,a+4.5),dir);
  // goldenes Leuchten beim Fund
  if(t>10.1&&t<12.7){x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(W/2,H*0.55,0,W/2,H*0.55,700);g.addColorStop(0,`rgba(255,200,80,${0.35*p(t,10.2,11.2)*(0.8+0.2*Math.sin(t*8))})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,H);x.restore();}
  if(t>25.05&&t<25.9){x.fillStyle=`rgba(170,0,20,${0.3*(1-p(t,25.5,25.9))})`;x.fillRect(0,0,W,H);}
  if(t>3.33&&t<6.87)tag('WOHNUNGSAUFLÖSUNG',W/2,340,CY,4.0,t,44);
  if(t>16.2&&t<17.07)tag('+ EHERING 💍',W/2,1250,GOLD,16.25,t,46);
  if(t>17.07&&t<21.33)tag('PLEITE',W/2,340,RED,18.5,t,52);
  if(t>36.6&&t<40.25)tag('50 JAHRE GETRAGEN',W/2,340,GOLD,38.7,t,46);
  if(t>40.25&&t<42.1)neonTxt('NIEMAND WEISS ES.',W/2,360,92,RED,popA(t,40.3).a,popA(t,40.3).sc);
  glitch(t,a);crt(t);boxes(t);money(t);
  if(t<42.1)bigWord(t);outro(t);
  x.save();x.globalAlpha=0.6;txt(SRC,W/2,1860,19,'rgba(255,255,255,0.7)',600);x.restore();};
