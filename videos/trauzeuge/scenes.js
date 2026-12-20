// Dilemma: Trauzeuge kennt die Affäre des Bräutigams – sagen, schweigen oder Frist? Zeiten nach atempo 1.1
const SRC='Fiktive Geschichte · alle Figuren erfunden';
const CY='#5BE0FF',PINK='#FF5FD2',ORANGE='#FF9A3C',GOLD='#FFC94A';
const KEYS=['01','02','03','04','05','06','07'];
const IM={};window.ready=Promise.all(KEYS.map(k=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[k]=i;r();};i.onerror=()=>r();i.src='img/'+k+'.png';})));
const HOT={'bester':GOLD,'Freund':GOLD,'heiratet':GOLD,'2':YEL,'Wochen.':YEL,'Trauzeuge.':GOLD,'Junggesellenabschied.':PINK,'betrunken.':PINK,'weint':CY,'3':RED,'Monaten':RED,'Kollegin.':RED,
 'einziges':RED,'Mal.':RED,'nichts':CY,'Vergiss,':CY,'gelabert':CY,'liebe':PINK,'alles.':PINK,'nie':CY,'wieder.':CY,'Problem:':RED,'Braut':GOLD,'sehr.':PINK,'Sagst':YEL,'platzt':RED,
 'Hochzeit.':RED,'älteste':RED,'Freundschaft.':RED,'Schweigst':YEL,'Altar.':GOLD,'lächelst.':GOLD,'weißt.':RED,'dritten':YEL,'Weg:':YEL,'Frist.':CY,'selbst.':CY,'tust':RED,
 'tun?':YEL,'Sagen,':YEL,'schweigen':YEL,'Frist?':CY,'Kommentare.':YEL};
const CUTS=[[0,'01',1],[5.59,'02',1],[14.06,'03',-1],[21.36,'04',1],[25.45,'05',1],[29.45,'06',-1],[35.49,'07',1],[41.97,'VOTE',1],[99,'',1]];
const BOXES=[[2.6,3.7,'IN 2 WOCHEN','heiratet dein bester Freund',GOLD,380],[10.45,12.1,'VOR 3 MONATEN','die Beichte',RED,380]];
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


// Zitat-Sprechblase
function quote(s,Y,at,t,col){const r=popA(t,at);if(r.a<=0)return;x.save();x.globalAlpha=r.a;x.translate(W/2,Y);x.scale(r.sc,r.sc);x.font='italic 800 46px Inter';const w=Math.min(980,x.measureText(s).width+80);
  rr(-w/2,-60,w,120,40);x.fillStyle='rgba(245,247,252,0.95)';x.fill();x.beginPath();x.moveTo(-60,58);x.lineTo(-20,58);x.lineTo(-70,110);x.closePath();x.fill();
  x.fillStyle='#10162e';x.textAlign='center';x.textBaseline='middle';x.fillText(s,0,4);x.restore();}
// Folgen-Karte
function card(Y,big,small,col,at,t){const r=popA(t,at);if(r.a<=0)return;x.save();x.globalAlpha=r.a;x.translate(W/2,Y);x.scale(r.sc,r.sc);rr(-440,-120,880,240,40);x.fillStyle='rgba(8,12,30,0.88)';x.fill();
  x.strokeStyle=col;x.lineWidth=7;x.shadowColor=col;x.shadowBlur=25;x.stroke();x.restore();neonTxt(big,W/2,Y-35,78,col,r.a,r.sc);x.save();x.globalAlpha=r.a;txt(small,W/2,Y+60,38,WHITE,800);x.restore();}
// Abstimmung mit 3 Buttons
function vote(t){drawImg('01',t,41.97,48.7,1);x.fillStyle='rgba(5,8,20,0.6)';x.fillRect(0,0,W,H);
  const btn=(Y,s,col,at)=>{const r=popA(t,at);if(r.a<=0)return;const pul=1+0.035*Math.sin(t*6+Y);x.save();x.globalAlpha=r.a;x.translate(W/2,Y);x.scale(r.sc*pul,r.sc*pul);
    rr(-400,-90,800,180,90);x.fillStyle='rgba(8,12,30,0.9)';x.fill();x.strokeStyle=col;x.lineWidth=8;x.shadowColor=col;x.shadowBlur=35;x.stroke();x.restore();neonTxt(s,W/2,Y+4,86,col,r.a,r.sc*pul);};
  neonTxt('WAS WÜRDEST DU TUN?',W/2,300,92,YEL,popA(t,42.0).a,popA(t,42.0).sc);
  btn(540,'🗣️ SAGEN',RED,42.98);btn(760,'🤐 SCHWEIGEN',GREY,43.42);btn(980,'⏳ FRIST',CY,44.34);
  if(t>44.9)neonTxt('SCHREIB\'S IN DIE KOMMENTARE 👇',W/2,1190,58,WHITE,popA(t,44.92).a);}
function outro(t){if(t<46.75)return;const f=popA(t,46.8);const pul=1+0.05*Math.sin(t*7);x.save();x.globalAlpha=f.a;x.translate(W/2,1350);x.scale(f.sc*pul,f.sc*pul);rr(-220,-62,440,124,62);x.fillStyle=RED;x.fill();txt('+ Folgen',0,4,56,WHITE,900);x.restore();}
window.render=function(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.fillStyle='#05070f';x.fillRect(0,0,W,H);
  let i=0;while(i<CUTS.length-2&&t>=CUTS[i+1][0])i++;const [a,k,dir]=CUTS[i],b=CUTS[i+1][0];
  if(k==='VOTE')vote(t);else drawImg(k,t,a,Math.min(b,a+6),dir);
  if(k==='01'&&t>4.6)tag('DU = TRAUZEUGE',W/2,560,GOLD,4.7,t,46);
  if(k==='02'){tag('JUNGGESELLENABSCHIED',W/2,340,PINK,5.7,t,42);if(t>12.1)tag('AFFÄRE MIT EINER KOLLEGIN',W/2,640,RED,12.15,t,42);if(t>13.1)tag('NUR 1 ×',W/2,760,RED,13.17,t,46);}
  if(k==='03'){tag('AM NÄCHSTEN MORGEN',W/2,340,CY,14.15,t,42);quote('„Vergiss, was ich gelabert habe.“',560,16.5,t);if(t>19.7)quote('„Es passiert nie wieder.“',720,19.75,t);}
  if(k==='04')tag('DU KENNST SIE SEIT JAHREN',W/2,340,GOLD,22.7,t,42);
  if(k==='05')card(430,'SAGEN?','Hochzeit platzt + Freundschaft weg',RED,25.5,t);
  if(k==='06')card(430,'SCHWEIGEN?','Du lächelst – und weißt es',GREY,29.5,t);
  if(k==='07'){card(430,'⏳ FRIST','Er sagt es ihr selbst …',CY,37.8,t);if(t>40.4)tag('… oder DU tust es',W/2,640,RED,40.5,t,46);}
  glitch(t,a);crt(t);boxes(t);
  if(t<41.97)bigWord(t);outro(t);
  x.save();x.globalAlpha=0.6;txt(SRC,W/2,1860,19,'rgba(255,255,255,0.7)',600);x.restore();};
