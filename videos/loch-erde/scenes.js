// Was wäre, wenn du durch ein Loch quer durch die Erde springst? Neon. Zeiten nach atempo 1.1
const SRC='Gedankenexperiment · Fallzeit ≈ 38 min (Klotz 2015, Am. J. Phys.) · Kola-Bohrung 12,3 km, ca. 180 °C · Erdkern ca. 5.000–6.000 °C';
const CY='#5BE0FF',PINK='#FF5FD2',ORANGE='#FF9A3C',GOLD='#FFC94A',SILVER='#DDE6F5';
const KEYS=['01','02','03','04','05'];
const IM={};window.ready=Promise.all(KEYS.map(k=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[k]=i;r();};i.onerror=()=>r();i.src='img/'+k+'.png';})));
const HOT={'Loch':CY,'Erde?':CY,'nicht.':RED,'12':YEL,'tief.':YEL,'180':ORANGE,'heiß.':RED,'trotzdem':CY,'Luft,':CY,'12.700':YEL,'springst.':CY,'schneller.':CY,
 '19':YEL,'Mitte.':GOLD,'30.000':YEL,'5.000':ORANGE,'Grad.':ORANGE,'Sonne.':RED,'Verrückte:':YEL,'schwerelos.':CY,'gleich':CY,'stark.':CY,'langsamer.':CY,
 '38':YEL,'raus.':CY,'Deutschland':GOLD,'Neuseeland.':GOLD,'zurück.':PINK,'immer.':PINK,'Jojo':YEL,'springen?':YEL};
const CUTS=[[0,'01',1],[4.72,'02',1],[10.33,'XA',1],[15.99,'03',1],[18.0,'XB',1],[23.03,'04',1],[30.95,'XC',1],[33.39,'XD',1],[39.26,'05',1],[43.21,'XE',1],[47.91,'01',-1],[99,'',1]];
const BOXES=[[6.26,7.5,'12 KM','tiefstes Loch der Welt',YEL,400],[8.46,10.2,'180 °C','schon ganz unten',ORANGE,400],
 [20.4,22.95,'30.000 KM/H','in der Mitte',YEL,330],[24.37,26.9,'5.000 °C','um dich herum',ORANGE,400]];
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
function glowDot(X,Y,r,col,a=1){if(a<=0)return;x.save();x.globalAlpha*=Math.min(1,a);x.globalCompositeOperation='lighter';const g=x.createRadialGradient(X,Y,0,X,Y,r*3);g.addColorStop(0,'#fff');g.addColorStop(0.25,col);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(X,Y,r*3,0,7);x.fill();x.restore();}
function tag(s,X,Y,col,at,t,size=34){const r=popA(t,at);if(r.a<=0)return;x.save();x.globalAlpha=r.a;x.translate(X,Y);x.scale(r.sc,r.sc);x.font=`900 ${size}px Inter`;const w=x.measureText(s).width+40;
  rr(-w/2,-size*0.9,w,size*1.8,size*0.9);x.fillStyle='rgba(6,10,26,0.85)';x.fill();x.strokeStyle=col;x.lineWidth=4;x.stroke();txt(s,0,2,size,col,900);x.restore();}


// ---- Erde im Querschnitt mit Tunnel ----
const CX=W/2,CYY=900,R=430;
function xsec(t){bgNeon(t);
  // Schichten
  const L=[[1,'#3a2a22'],[0.985,'#b8431f'],[0.55,'#ff8a2a'],[0.19,'#fff0a8']];
  for(const [f,col] of L){const g=x.createRadialGradient(CX,CYY,0,CX,CYY,R*f);g.addColorStop(0,col);g.addColorStop(1,f===1?'#2a1d18':shade(col));x.fillStyle=g;x.beginPath();x.arc(CX,CYY,R*f,0,7);x.fill();}
  // Kern-Glühen
  x.save();x.globalCompositeOperation='lighter';const gg=x.createRadialGradient(CX,CYY,0,CX,CYY,R*0.6);gg.addColorStop(0,`rgba(255,220,120,${0.35+0.1*Math.sin(t*3)})`);gg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gg;x.beginPath();x.arc(CX,CYY,R*0.6,0,7);x.fill();x.restore();
  // Rand
  x.save();x.strokeStyle='rgba(91,224,255,0.7)';x.lineWidth=6;x.shadowColor=CY;x.shadowBlur=30;x.beginPath();x.arc(CX,CYY,R,0,7);x.stroke();x.restore();
  // Tunnel
  x.fillStyle='rgba(5,8,20,0.92)';x.fillRect(CX-16,CYY-R-30,32,2*R+60);
  x.save();x.strokeStyle=CY;x.lineWidth=3;x.shadowColor=CY;x.shadowBlur=14;line(CX-16,CYY-R-30,CX-16,CYY+R+30,CY,3);line(CX+16,CYY-R-30,CX+16,CYY+R+30,CY,3);x.restore();}
function shade(c){return c==='#b8431f'?'#7a2614':c==='#ff8a2a'?'#d0561a':'#ffc94a';}
function person(u,t,trail=true){// u: Zeitanteil 0..1 (halbe Schwingung = 38 min); Position wie Pendel
  const y=CYY-R*Math.cos(Math.PI*u);const col=Math.abs(y-CYY)<R*0.3?GOLD:CY;
  if(trail)for(let i=1;i<10;i++){const uu=u-i*0.012;const yy=CYY-R*Math.cos(Math.PI*uu);glowDot(CX,yy,6,col,0.5*(1-i/10));}
  glowDot(CX,y,17,col,1);return y;}
function clockPill(t,u,at){const r=popA(t,at);if(r.a<=0)return;const m=Math.round(38*Math.min(1,Math.max(0,u)));x.save();x.globalAlpha=r.a;x.translate(W/2,180);x.scale(r.sc,r.sc);
  const col=m<15?CY:m<24?GOLD:CY;rr(-210,-52,420,104,52);x.fillStyle='rgba(6,10,26,0.88)';x.fill();x.strokeStyle=col;x.lineWidth=5;x.stroke();
  x.font='64px Anton';x.textAlign='center';x.textBaseline='middle';x.fillStyle=col;x.shadowColor=col;x.shadowBlur=20;x.fillText('MINUTE '+String(m).padStart(2,'0'),0,4);x.restore();}
function arrowsIn(t){for(let i=0;i<8;i++){const a=i*Math.PI/4,k=(t*1.2+i*0.0)%1,r1=lerp(R*0.95,R*0.25,k),r2=r1-60;
  x.save();x.globalAlpha=Math.sin(k*Math.PI);line(CX+Math.cos(a)*r1,CYY+Math.sin(a)*r1,CX+Math.cos(a)*r2,CYY+Math.sin(a)*r2,WHITE,8);x.restore();}}
function XA(t){xsec(t);glowDot(CX,CYY-R-8,10,CY,1);
  tag('GEDANKENEXPERIMENT',W/2,180,CY,10.6,t,44);
  tag('KRUSTE',CX+300,CYY-R+20,SILVER,11.2,t,30);tag('MANTEL',CX+260,CYY-160,ORANGE,11.5,t,30);tag('KERN',CX+150,CYY+40,GOLD,11.8,t,30);
  tag('OHNE LUFT',CX-250,CYY-R+40,CY,12.63,t,34);
  if(t>13.44){const q=eo(p(t,13.44,14.6));x.save();x.globalAlpha=p(t,13.44,13.6);const X=CX-R-30;line(X,CYY-R,X,CYY-R+2*R*q,YEL,6);line(X-20,CYY-R,X+20,CYY-R,YEL,6);if(q>0.98)line(X-20,CYY+R,X+20,CYY+R,YEL,6);x.restore();
    tag('12.700 KM',CX-R+120,CYY,YEL,14.4,t,38);}}
function XB(t){xsec(t);const u=0.5*eio(p(t,18.0,19.7))*1;const uu=0.5*p(t,18.0,19.7);person(uu,t);clockPill(t,uu,18.0);
  if(t>19.6)tag('MITTE',CX+150,CYY,GOLD,19.6,t,40);}
function XC(t){xsec(t);arrowsIn(t);glowDot(CX,CYY,14+2*Math.sin(t*6),GOLD,1);clockPill(t,0.5,30.95);
  tag('SCHWERKRAFT = 0',W/2,380,CY,31.0,t,46);}
function XD(t){xsec(t);const uu=0.5+0.5*p(t,33.6,36.2);person(uu,t);clockPill(t,uu,33.39);
  tag('LANGSAMER',CX+190,CYY+230,CY,34.64,t,36);if(t>36.3)tag('ANDERE SEITE',CX,CYY+R+55,CY,36.4,t,44);}
function XE(t){xsec(t);const uu=1+(t-43.21)*0.55;const y=person(uu,t);
  tag('HIN UND HER',W/2,180,PINK,44.35,t,46);tag('FÜR IMMER',W/2,CYY+R+55,PINK,44.6,t,42);
  if(t>46.3){const r=popA(t,46.33);neonTxt('JOJO',W/2,CYY,190,YEL,r.a*0.95,r.sc);}}
function outro(t){if(t<49.24)return;const f=popA(t,49.3);const pul=1+0.05*Math.sin(t*7);x.save();x.globalAlpha=f.a;x.translate(W/2,1350);x.scale(f.sc*pul,f.sc*pul);rr(-220,-62,440,124,62);x.fillStyle=RED;x.fill();txt('+ Folgen',0,4,56,WHITE,900);x.restore();
  neonTxt('WOHIN SPRINGST DU?',W/2,800,96,YEL,popA(t,49.24).a);neonTxt('SCHREIB\'S IN DIE KOMMENTARE',W/2,960,64,CY,popA(t,49.5).a);}
window.render=function(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.fillStyle='#05070f';x.fillRect(0,0,W,H);
  let i=0;while(i<CUTS.length-2&&t>=CUTS[i+1][0])i++;const [a,k,dir]=CUTS[i],b=CUTS[i+1][0];
  if(k==='XA')XA(t);else if(k==='XB')XB(t);else if(k==='XC')XC(t);else if(k==='XD')XD(t);else if(k==='XE')XE(t);
  else if(k==='03'){x.save();const s=1+0.02*Math.sin(t*40);x.translate(W/2,H/2);x.scale(s,s);x.translate(-W/2,-H/2);drawImg(k,t,a,b,dir);x.restore();}
  else drawImg(k,t,a,Math.min(b,a+8),dir);
  // Hitze-Flackern im Kern-Bild
  if(k==='04'&&t<29){x.fillStyle=`rgba(255,120,30,${0.08+0.05*Math.sin(t*9)})`;x.fillRect(0,0,W,H);}
  // Bruch „Das geht nicht“
  if(t>3.44&&t<4.72){x.fillStyle=`rgba(170,0,20,${0.3*(1-p(t,4.45,4.72))})`;x.fillRect(0,0,W,H);const q=eo(p(t,3.95,4.3));const al=1-p(t,4.45,4.72);neonTxt('MÖGLICH?',W/2,560,170,RED,al);x.save();x.globalAlpha=al;line(W/2-330,620,W/2-330+660*q,500,RED,20);x.restore();}
  if(k==='01'&&t<3.44)tag('QUER DURCH DIE ERDE',W/2,300,CY,1.79,t,46);
  if(k==='02')tag('< 0,1 % DES WEGES',W/2,620,RED,7.05,t,44);
  if(k==='03')tag('DU SPRINGST',W/2,300,CY,16.15,t,46);
  if(k==='04'){if(t>27.0)tag('≈ SO HEISS WIE DIE SONNE',W/2,300,RED,27.06,t,40);if(t>29.5)tag('SCHWERELOS',W/2,300+(t>29.5?130:0),CY,30.12,t,52);}
  if(k==='05'){tag('DEUTSCHLAND → NEUSEELAND',W/2,300,GOLD,39.45,t,42);if(t>41.8)tag('KURZ RAUSSCHAUEN …',W/2,430,CY,42.24,t,38);}
  glitch(t,a);crt(t);boxes(t);
  if(t<49.24)bigWord(t);outro(t);
  x.save();x.globalAlpha=0.6;txt(SRC,W/2,1860,17,'rgba(255,255,255,0.7)',600);x.restore();};
