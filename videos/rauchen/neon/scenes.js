// Neon: „Wenn Rauchen so tödlich ist – warum rauchen trotzdem so viele?“ Zeiten nach atempo 1.1
const SRC='Quellen: DKFZ Tabakatlas (ca. 127.000 Tote/Jahr) · CDC (Einstieg vor 18) · West et al. (ohne Hilfe ca. 3–5 %) · Aufklärung, keine Werbung';
const CY='#5BE0FF',PINK='#FF5FD2',ORANGE='#FF9A3C',GOLD='#FFC94A',LIME='#9BFF5B';
const KEYS=['01','02','03','04','05','06','A','C','D'];
const IM={};window.ready=Promise.all(KEYS.map(k=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[k]=i;r();};i.onerror=()=>r();i.src='img/'+k+'.png';})));
const HOT={'Rauchen':RED,'tötet.':RED,'127.000':RED,'Millionen.':ORANGE,'dumm?':YEL,'Nein.':RED,'ausgetrickst.':CY,'Zigarette.':ORANGE,'Nikotin':ORANGE,'Lunge,':ORANGE,'Blut,':RED,'Herz.':RED,
  '10':GOLD,'Gehirn.':CY,'Dopamin':GOLD,'Belohnung.':GOLD,'2':CY,'Hälfte':CY,'weg.':RED,'neue':PINK,'Andockstellen':PINK,'mehr.':RED,'unruhig,':RED,'gereizt,':RED,'nervös.':RED,
  'normal.':LIME,'Trick:':YEL,'Stress,':RED,'selbst':RED,'Schaden?':RED,'20':RED,'30':RED,'Jahren.':RED,'Belohnung':GOLD,'Sekunden.':GOLD,'9':ORANGE,'18':ORANGE,'Hilfe':CY,'5':LIME,'100':LIME,
  'dumm.':YEL,'gefangen.':RED,'Feuerwehrmann,':CY,'Feuer':ORANGE,'legt.':ORANGE,'geschafft?':LIME,'Kommentare.':YEL};
const CUTS=[[0,'01',1],[4.36,'02',-1],[7.15,'DUMM',1],[9.8,'C',1],[11.46,'SMOKE',1],[13.29,'03',1],[15.9,'PATH',1],[19.9,'D',1],[22.4,'HALF',1],[24.9,'REC',1],[29.6,'04',1],
  [31.7,'MOOD',1],[38.4,'05',1],[41.6,'SCALE',1],[46.1,'NINE',1],[49.2,'FIVE',1],[53.1,'TRAP',1],[55.9,'06',1],[58.9,'01',-1],[99,'',1]];
const BOXES=[[2.28,4.3,'127.000','Tote pro Jahr – nur in Deutschland',RED,1150],[5.3,7.1,'MILLIONEN','rauchen trotzdem weiter',ORANGE,1150]];
const CLOCK=[[11.46,'SEKUNDE 00',0],[18.44,'SEKUNDE 10',0.17],[22.87,'STUNDE 2',1]];
function bgNeon(t){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05081a');g.addColorStop(1,'#0b1438');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.save();x.strokeStyle='rgba(91,224,255,0.07)';x.lineWidth=2;const o=(t*20)%80;for(let X=-80+o;X<W+80;X+=80){x.beginPath();x.moveTo(X,0);x.lineTo(X,H);x.stroke();}for(let Y=-80+o;Y<H+80;Y+=80){x.beginPath();x.moveTo(0,Y);x.lineTo(W,Y);x.stroke();}x.restore();
  for(let i=0;i<40;i++){const sx=(i*197)%W,sy=(i*331+t*15*(1+i%3))%H;circ(sx,sy,1.5+(i%3),`rgba(255,255,255,${0.25+0.25*Math.sin(t*2+i)})`);}}
// Hochformat-Bild füllt alles; Querformat-Bild breit in der Mitte, unscharfe Kopie dahinter
function drawImg(k,t,t0,t1,dir,flt=''){const im=IM[k];if(!im)return;const u=p(t,t0,t1);const z=dir>0?lerp(1.04,1.16,u):lerp(1.16,1.04,u);
  if(im.height>im.width){const s=Math.max(W/im.width,H/im.height)*z,dw=im.width*s,dh=im.height*s;x.save();if(flt)x.filter=flt;x.translate(W/2,H/2);x.drawImage(im,-dw/2+Math.sin(t*0.7)*8,-dh/2,dw,dh);x.restore();return;}
  x.save();x.filter='blur(28px) brightness(0.45) saturate(1.3) '+flt;const s0=H/im.height*1.1;x.drawImage(im,W/2-im.width*s0/2,H/2-im.height*s0/2,im.width*s0,im.height*s0);x.restore();
  const s=W*(k==='02'?1.9:1.42)*z/im.width,dw=im.width*s,dh=im.height*s,cy=880;
  const o=document.createElement('canvas');o.width=W;o.height=Math.ceil(dh);const ox=o.getContext('2d');if(flt)ox.filter=flt;ox.drawImage(im,W/2-dw/2+Math.sin(t*0.7)*10,0,dw,dh);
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
  const k=p(t,cur.s-0.02,cur.s+0.1),sc=0.78+0.22*back(k);let s=cur.w.replace(/[„“"]/g,'').toUpperCase().replace(/[,.:]$/,'');const col=HOT[cur.w]||HOT[cur.w.replace(/[.,:?]$/,'')]||null;
  let size=150;x.font=`${size}px Anton`;while(x.measureText(s).width>W-90){size-=6;x.font=`${size}px Anton`;}
  x.save();x.translate(W/2,1530);x.scale(sc,sc);x.textAlign='center';x.textBaseline='middle';for(let d=10;d>0;d-=2){x.fillStyle='rgba(10,12,30,0.9)';x.fillText(s,d,d);}
  x.lineWidth=12;x.strokeStyle='rgba(5,6,15,0.95)';x.lineJoin='round';x.strokeText(s,0,0);const g=x.createLinearGradient(0,-size/2,0,size/2);
  if(col){g.addColorStop(0,'#fff');g.addColorStop(0.35,col);g.addColorStop(1,col);}else{g.addColorStop(0,'#fff');g.addColorStop(0.55,'#e8ecf5');g.addColorStop(1,'#9aa5bf');}
  x.shadowColor=col||'rgba(120,200,255,0.8)';x.shadowBlur=30;x.fillStyle=g;x.fillText(s,0,0);x.restore();}
function boxes(t){for(const [a,b,big,small,col,Y] of BOXES){if(t<a||t>b)continue;const r=popA(t,a);const al=r.a*(1-p(t,b-0.15,b));x.save();x.globalAlpha=al;x.translate(W/2,Y);x.scale(r.sc,r.sc);
  x.font='100px Anton';const w=Math.max(560,x.measureText(big).width+100);rr(-w/2,-95,w,190,30);x.fillStyle='rgba(8,12,30,0.82)';x.fill();x.strokeStyle=col;x.lineWidth=6;x.stroke();x.restore();
  neonTxt(big,W/2,Y-8,100,col,al,r.sc);x.save();x.globalAlpha=al;txt(small,W/2,Y+124,34,WHITE,800);x.restore();}}
function clock(t){if(t<11.46||t>24.9)return;let i=0;while(i<CLOCK.length-1&&t>=CLOCK[i+1][0])i++;const [a,lab,ring]=CLOCK[i];const r0=i?CLOCK[i-1][2]:0;
  const u=eo(p(t,a,a+0.7)),rv=lerp(r0,ring,u);const hot=t-a<0.8&&i>0;const al=p(t,11.46,11.7)*(1-p(t,24.7,24.9));
  const col=t>=22.87?CY:(t>=18.44?GOLD:ORANGE);x.save();x.globalAlpha=al;const sc=hot?1+0.08*Math.sin(p(t,a,a+0.8)*Math.PI):1;x.translate(W/2,215);x.scale(sc,sc);
  rr(-280,-70,560,140,70);x.fillStyle='rgba(6,10,26,0.85)';x.fill();x.strokeStyle=col;x.lineWidth=5;x.shadowColor=col;x.shadowBlur=25;x.stroke();x.shadowBlur=0;
  x.beginPath();x.arc(-205,0,42,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(0.001,rv));x.strokeStyle=col;x.lineWidth=9;x.stroke();circ(-205,0,8,col);x.restore();
  neonTxt(lab,W/2+45*sc,218,72,col,al,sc);}
function glowDot(X,Y,r,col,a=1){if(a<=0)return;x.save();x.globalAlpha*=Math.min(1,a);x.globalCompositeOperation='lighter';const g=x.createRadialGradient(X,Y,0,X,Y,r*3);g.addColorStop(0,'#fff');g.addColorStop(0.25,col);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(X,Y,r*3,0,7);x.fill();x.restore();}
function tag(s,X,Y,col,at,t,size=34){const r=popA(t,at);if(r.a<=0)return;x.save();x.globalAlpha=r.a;x.translate(X,Y);x.scale(r.sc,r.sc);x.font=`900 ${size}px Inter`;const w=x.measureText(s).width+40;
  rr(-w/2,-size*0.9,w,size*1.8,size*0.9);x.fillStyle='rgba(6,10,26,0.85)';x.fill();x.strokeStyle=col;x.lineWidth=4;x.stroke();txt(s,0,2,size,col,900);x.restore();}
function strike(s,t,at,Y,col,cut){const a=popA(t,at);neonTxt(s,W/2,Y,190,col,a.a,a.sc);if(t>cut){const q=eo(p(t,cut,cut+0.3));line(W/2-300,Y+60,W/2-300+600*q,Y-70,RED,24);}}
// „Sind die alle dumm?“ → Nein (rot durchgestrichen)
function dumm(t){drawImg('02',t,4.36,9.8,-1,'brightness(0.5)');strike('DUMM?',t,7.7,780,YEL,8.82);
  if(t>8.82){x.fillStyle=`rgba(170,0,20,${0.28*p(t,8.82,9.0)*(1-p(t,9.5,9.8))})`;x.fillRect(0,0,W,H);}}
// Glut + Rauch (gezeichnet, ohne Marke)
function smoke(t){bgNeon(t);const cx=W/2-220,cy=900;x.save();x.translate(cx,cy);x.rotate(-0.18);
  rr(-40,-30,480,60,14);x.fillStyle='#e9ecf2';x.fill();rr(-40,-30,140,60,14);x.fillStyle='#c98a4a';x.fill();
  const gl=0.6+0.4*Math.sin(t*9);const burn=p(t,12.5,13.3);x.beginPath();x.ellipse(440,0,22,30,0,0,7);x.fillStyle=`rgba(255,${80+80*gl*burn},20,1)`;x.shadowColor=ORANGE;x.shadowBlur=40*(0.4+burn);x.fill();x.restore();
  const tx=cx+430*Math.cos(-0.18),ty=cy+430*Math.sin(-0.18);
  for(let i=0;i<26;i++){const ph=((t*0.35+i/26)%1);const X=tx+Math.sin(ph*6+i)*60*ph+ph*80,Y=ty-ph*650;x.save();x.globalAlpha=0.35*(1-ph);circ(X,Y,20+ph*70,'#9aa5bf');x.restore();}
  for(let i=0;i<10;i++){const ph=((t*0.5+i/10)%1);glowDot(tx+Math.sin(i*3+t)*30,ty-ph*500,5,ORANGE,0.8*(1-ph));}
  neonTxt('SEKUNDE 0',W/2,560,0,CY,0);tag('NIKOTIN',W/2+160,1220,ORANGE,12.6,t,48);}
// Weg: Lunge → Blut → Herz → Halsschlagader → Gehirn (Bild A, 720x1280)
const ROUTE=[[260,640,15.9],[300,720,16.14],[400,670,16.96],[392,430,17.8],[380,300,18.6],[360,110,19.41],[360,110,19.9]];
const STOPS=[[0,'LUNGE',ORANGE,-1],[1,'BLUT',RED,-1],[2,'HERZ',RED,1],[5,'GEHIRN',CY,1]];
function shot(k,t,t0,t1,z0,z1,fx,fy){const im=IM[k];const u=eio(p(t,t0,t1));const z=lerp(z0,z1,u);x.save();x.translate(W/2,H/2);x.scale(z,z);x.translate(-fx*1.5,-fy*1.5);x.scale(1.5,1.5);if(im)x.drawImage(im,0,0,720,1280);}
function pathShot(t){let i=0;while(i<ROUTE.length-2&&t>=ROUTE[i+1][2])i++;
  const [a0,b0,t0]=ROUTE[i],[a1,b1,t1]=ROUTE[i+1];const f=eio(p(t,t0,t1));const hx=lerp(a0,a1,f),hy=lerp(b0,b1,f);
  const fy=lerp(620,hy,0.35),z=lerp(1.0,1.06,eio(p(t,15.9,19.9)));shot('A',t,15.9,19.9,1.0,1.06,360,fy);
  x.save();x.globalCompositeOperation='lighter';x.lineCap='round';x.lineJoin='round';x.strokeStyle='rgba(255,154,60,0.9)';x.shadowColor=ORANGE;x.shadowBlur=18;x.lineWidth=6;
  x.beginPath();x.moveTo(ROUTE[0][0],ROUTE[0][1]);for(let k=1;k<=i;k++)x.lineTo(ROUTE[k][0],ROUTE[k][1]);x.lineTo(hx,hy);x.stroke();x.restore();
  glowDot(hx,hy,11+3*Math.sin(t*12),ORANGE);
  if(t>16.96){const k=(t*2.2)%1;x.save();x.globalAlpha=0.6*(1-k);x.strokeStyle=RED;x.lineWidth=4;x.beginPath();x.arc(400,670,40+k*70,0,7);x.stroke();x.restore();}
  if(t>19.41)glowDot(360,110,60,GOLD,0.5+0.3*Math.sin(t*10));
  x.restore();for(const [ri,s,col,side] of STOPS){const [X,Y,at]=ROUTE[ri];const sx=W/2+(X-360)*1.5*z,sy=H/2+(Y-fy)*1.5*z;tag(s,Math.max(200,Math.min(W-200,sx+side*250)),sy,col,at,t,40);}}
// Nikotin im Blut halbiert sich nach ~2 h
function half(t){bgNeon(t);neonTxt('NIKOTIN IM BLUT',W/2,430,84,ORANGE,popA(t,22.45).a);const L=200,R=880;
  const bar=(lab,v,Y,col,at)=>{const q=p(t,at,at+0.6);txt(lab,L,Y-70,40,WHITE,800,'left');rr(L,Y-35,R-L,70,35);x.fillStyle='rgba(255,255,255,0.08)';x.fill();
    rr(L,Y-35,Math.max(1,(R-L)*v*eo(q)),70,35);x.fillStyle=col;x.shadowColor=col;x.shadowBlur=25;x.fill();x.shadowBlur=0;txt(Math.round(100*v*eo(q))+' %',R-70,Y,40,'#05081a',900);};
  bar('nach der Zigarette',1,760,ORANGE,22.5);bar('2 Stunden später',0.5,1010,ORANGE,23.6);if(t>24.3)tag('HÄLFTE WEG',W/2,1200,RED,24.38,t,46);}
// Andockstellen: 4 → 8, leere schreien „MEHR!“
function receptors(t){bgNeon(t);const B=1080;
  x.save();x.shadowColor=CY;x.shadowBlur=30;x.strokeStyle=CY;x.lineWidth=8;x.beginPath();x.moveTo(110,B+260);x.lineTo(110,B+40);x.quadraticCurveTo(110,B-20,W/2,B-20);x.quadraticCurveTo(W-110,B-20,W-110,B+40);x.lineTo(W-110,B+260);x.stroke();x.restore();
  neonTxt('DEIN GEHIRN BAUT UM',W/2,420,78,CY,popA(t,25.0).a,popA(t,25.0).sc);
  const n=t<26.6?4:Math.min(8,4+Math.floor(p(t,26.6,27.6)*4.999));const empty=t>28.2;
  for(let i=0;i<8;i++){const X=W/2+(i-3.5)*104;const at=i<4?25.0+i*0.08:26.6+(i-4)*0.25;if(i>=n&&t<at)continue;const q=popA(t,at);
    const col=empty?(Math.sin(t*14+i)>0?RED:PINK):PINK;x.save();x.globalAlpha=q.a;x.translate(X,B-38);x.scale(q.sc,q.sc);x.strokeStyle=col;x.shadowColor=col;x.shadowBlur=18;x.lineWidth=7;x.beginPath();x.arc(0,0,28,0,Math.PI);x.stroke();x.restore();
    if(!empty&&i<4)glowDot(X,B-60,10,ORANGE,0.8);}
  const cnt=t<26.6?4:n;neonTxt(cnt+' → ',W/2-60,760,0,PINK,0);
  tag('ANDOCKSTELLEN: '+cnt,W/2,B+130,PINK,25.3,t,44);if(t>27.0)tag('NEU GEBAUT',W/2,640,PINK,27.0,t,40);
  if(t>28.7)neonTxt('MEHR!',W/2,820,170,RED,popA(t,28.7).a,1+0.05*Math.sin(t*12));}
// Stimmung: sinkt (Entzug), Zigarette bringt nur zurück auf NORMAL – nie darüber
function mood(t){bgNeon(t);const L=130,R=950,T=560,B=1100,Yn=680;neonTxt('DEINE STIMMUNG',W/2,380,84,LIME,popA(t,31.75).a);
  line(L,B,R,B,'rgba(255,255,255,0.4)',4);x.save();x.setLineDash([18,14]);line(L,Yn,R,Yn,'rgba(155,255,91,0.6)',4);x.restore();txt('NORMAL',R-80,Yn-34,30,LIME,900);
  const fn=u=>{const ph=(u*3)%1;return Yn+ph*360;};// Sägezahn: sinkt, springt zurück
  const u1=lerp(0.05,1,p(t,31.8,37.6));x.save();x.strokeStyle=CY;x.shadowColor=CY;x.shadowBlur=20;x.lineWidth=9;x.lineJoin='round';x.beginPath();
  for(let k=0;k<=300;k++){const u=u1*k/300;const X=L+(R-L)*u,Y=fn(u);k&&Math.abs(Y-fn(u1*(k-1)/300))<100?x.lineTo(X,Y):x.moveTo(X,Y);}x.stroke();x.restore();
  for(let j=1;j<=3;j++){const u=j/3-0.001;if(u1>u){const X=L+(R-L)*j/3;glowDot(X,Yn,12,ORANGE,1);tag('RAUCHT',X,Yn-70,ORANGE,lerp(31.8,37.6,(j/3-0.05)/0.95),t,34);}}
  if(t>31.9)tag('ENTZUG ↓',L+150,B-40,RED,31.95,t,38);
  if(t>34.6)tag('NUR ZURÜCK AUF NORMAL',W/2,B+100,LIME,34.65,t,42);
  if(t>36.4)neonTxt('STRESS VON IHR SELBST',W/2,B+210,64,RED,popA(t,36.45).a);}
// Waage: 10 Sekunden Belohnung vs. 20–30 Jahre Schaden
function scale(t){bgNeon(t);const Yb=760;
  const card=(X,big,small,col,at,dim)=>{const r=popA(t,at);x.save();x.globalAlpha=r.a*(dim?0.45:1);x.translate(X,Yb);x.scale(r.sc,r.sc);rr(-220,-170,440,340,40);x.fillStyle='rgba(8,12,30,0.85)';x.fill();x.strokeStyle=col;x.lineWidth=6;x.shadowColor=col;x.shadowBlur=dim?0:30;x.stroke();x.restore();
    neonTxt(big,X,Yb-30,96,col,r.a*(dim?0.45:1),r.sc);x.save();x.globalAlpha=r.a*(dim?0.45:1);txt(small,X,Yb+90,34,WHITE,800);x.restore();};
  const pick=t>43.7;card(290,'10 SEK','Belohnung',GOLD,41.7,false);card(790,'20–30 J.','Schaden',RED,41.62,pick);
  if(pick){const q=popA(t,44.3);x.save();x.globalAlpha=q.a;x.translate(290,Yb-250);x.scale(q.sc,q.sc);x.beginPath();x.moveTo(-40,0);x.lineTo(-10,30);x.lineTo(45,-35);x.strokeStyle=LIME;x.lineWidth=16;x.lineCap='round';x.shadowColor=LIME;x.shadowBlur=25;x.stroke();x.restore();
    neonTxt('GEHIRN WÄHLT:',W/2,1110,80,CY,popA(t,43.75).a);neonTxt('JETZT',W/2,1240,140,GOLD,popA(t,44.98).a,1+0.04*Math.sin(t*8));}
  neonTxt('JETZT  VS.  SPÄTER',W/2,420,84,WHITE,popA(t,41.65).a);}
// 9 von 10 fangen vor 18 an
function figure(X,Y,col,s=1){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle=col;x.shadowColor=col;x.shadowBlur=18;x.beginPath();x.arc(0,-70,26,0,7);x.fill();rr(-30,-38,60,110,26);x.fill();x.restore();}
function nine(t){bgNeon(t);neonTxt('ERSTE ZIGARETTE',W/2,420,84,ORANGE,popA(t,46.15).a);
  for(let i=0;i<10;i++){const X=W/2+((i%5)-2)*170,Y=760+Math.floor(i/5)*260;const on=i<9&&t>46.45+i*0.1;const q=popA(t,46.15+i*0.04);x.save();x.globalAlpha=q.a;figure(X,Y,on?ORANGE:'#4a5470');x.restore();}
  if(t>47.9)neonTxt('VOR 18',W/2,1240,150,ORANGE,popA(t,48.0).a,popA(t,48.0).sc);}
// 5 von 100 ohne Hilfe
function five(t){bgNeon(t);neonTxt('AUFHÖREN OHNE HILFE',W/2,420,80,CY,popA(t,49.25).a);
  for(let i=0;i<100;i++){const X=W/2+((i%10)-4.5)*78,Y=600+Math.floor(i/10)*62;const lit=[12,37,55,71,88].includes(i)&&t>51.1;const q=p(t,49.3+i*0.008,49.5+i*0.008);
    if(lit)glowDot(X,Y,12,LIME,1);else{x.save();x.globalAlpha=q;circ(X,Y,13,'#3a4460');x.restore();}}
  if(t>51.2)neonTxt('5 VON 100',W/2,1300,130,LIME,popA(t,51.25).a,popA(t,51.25).sc);if(t>52.2)tag('MIT HILFE DEUTLICH MEHR',W/2,1180,CY,52.25,t,40);}
// nicht dumm – gefangen (Gitter)
function trap(t){drawImg('04',t,53.1,55.9,-1,'brightness(0.45)');strike('DUMM',t,53.15,700,YEL,54.27);
  if(t>55.2){const q=eo(p(t,55.25,55.75));x.save();x.strokeStyle=RED;x.shadowColor=RED;x.shadowBlur=25;x.lineWidth=14;for(let i=0;i<7;i++){const X=170+i*123;x.beginPath();x.moveTo(X,280);x.lineTo(X,280+1000*q);x.stroke();}x.restore();
    neonTxt('GEFANGEN',W/2,1100,170,RED,popA(t,55.3).a,popA(t,55.3).sc);}}
function outro(t){if(t<58.85)return;x.fillStyle=`rgba(5,8,26,${0.55*p(t,58.85,59.3)})`;x.fillRect(0,0,W,H);
  const b=(s,X,col,at)=>{const f=popA(t,at);const pul=1+0.05*Math.sin(t*7+X);x.save();x.globalAlpha=f.a;x.translate(X,900);x.scale(f.sc*pul,f.sc*pul);rr(-230,-80,460,160,40);x.fillStyle='rgba(8,12,30,0.9)';x.fill();x.strokeStyle=col;x.lineWidth=7;x.shadowColor=col;x.shadowBlur=30;x.stroke();x.shadowBlur=0;txt(s,0,4,50,col,900);x.restore();};
  b('ICH RAUCHE',W/2-245,ORANGE,59.0);b('💪 GESCHAFFT',W/2+245,LIME,60.0);
  neonTxt('SCHREIB\'S IN DIE KOMMENTARE',W/2,620,70,YEL,popA(t,60.9).a);
  if(t>62.9){const f=popA(t,62.95);x.save();x.globalAlpha=f.a;x.translate(W/2,1350);x.scale(f.sc,f.sc);rr(-220,-62,440,124,62);x.fillStyle=RED;x.fill();txt('+ Folgen',0,4,56,WHITE,900);x.restore();}
  x.save();x.globalAlpha=p(t,59.5,60);txt('Aufhören? Rauchfrei-Telefon 0800 8 31 31 31 (kostenlos)',W/2,1110,32,WHITE,800);x.restore();}
window.render=function(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.fillStyle='#05070f';x.fillRect(0,0,W,H);
  let i=0;while(i<CUTS.length-2&&t>=CUTS[i+1][0])i++;const [a,k,dir]=CUTS[i],b=CUTS[i+1][0];
  const F={DUMM:dumm,SMOKE:smoke,PATH:pathShot,HALF:half,REC:receptors,MOOD:mood,SCALE:scale,NINE:nine,FIVE:five,TRAP:trap};
  if(F[k])F[k](t);else drawImg(k,t,a,Math.min(b,a+4),dir,k==='01'&&t>58?'brightness(0.6)':'');
  // Bildüberlagerungen
  if(k==='01'&&t<4.36){tag('RAUCHEN TÖTET',W/2,420,RED,0.45,t,52);}
  if(k==='C'){tag('AUSGETRICKST',W/2,420,CY,10.55,t,52);}
  if(k==='03'){tag('NIKOTIN → LUNGE',W/2,420,ORANGE,14.4,t,48);}
  if(k==='D'){tag('DOPAMIN ↑',W/2-170,420,GOLD,20.76,t,50);tag('BELOHNUNG',W/2+150,540,GOLD,21.6,t,50);}
  if(k==='04'&&t<53){tag('UNRUHIG',W/2-230,360,RED,30.17,t,44);tag('GEREIZT',W/2+200,450,RED,30.7,t,44);tag('NERVÖS',W/2,1260,RED,31.27,t,44);}
  if(k==='05'){tag('SCHADEN KOMMT SPÄTER',W/2,380,RED,38.7,t,46);tag('20–30 JAHRE',W/2,1250,RED,40.05,t,50);}
  if(k==='06'){tag('LEGT DAS FEUER',W/2-170,380,ORANGE,57.6,t,44);tag('UND LÖSCHT ES',W/2+170,490,CY,58.1,t,44);}
  glitch(t,a);crt(t);clock(t);boxes(t);
  if(t<58.85)bigWord(t);outro(t);
  x.save();x.globalAlpha=0.6;txt(SRC,W/2,1860,17,'rgba(255,255,255,0.7)',600);x.restore();};
