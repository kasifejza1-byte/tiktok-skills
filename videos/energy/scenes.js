// Neon-Anatomie: „Energy-Drinks geben dir Energie?“ – Weg durch den Körper, Blutzucker-Kurve, Adenosin. Zeiten nach atempo 1.1
const SRC='Quellen: EFSA (Koffein, Halbwertszeit ca. 5 h) · WHO (Zucker) · Werte: typische 500-ml-Dose';
const CY='#5BE0FF',PINK='#FF5FD2',ORANGE='#FF9A3C',GOLD='#FFC94A',LIME='#9BFF5B';
const KEYS=['01','02','03','04','05','A','E'];
const IM={};window.ready=Promise.all(KEYS.map(k=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[k]=i;r();};i.onerror=()=>r();i.src='img/'+k+'.png';})));
const HOT={'Energie.':LIME,'nicht.':RED,'verstecken':RED,'Müdigkeit.':GREY,'160':CY,'Koffein':CY,'55':GOLD,'Zucker.':GOLD,'18':GOLD,'Würfelzucker.':GOLD,
  'Magen':ORANGE,'Darm':ORANGE,'Blut,':RED,'Leber,':ORANGE,'Herz':RED,'Gehirn.':CY,'Puls':RED,'Blutdruck':RED,'steigen.':RED,'Blutzucker':GOLD,'oben.':GOLD,
  'Bauchspeicheldrüse':GOLD,'Insulin.':GOLD,'Koffein':CY,'Andockstellen':PINK,'Adenosin,':GREY,'Müdigkeitsstoff.':GREY,'wach.':CY,'Müdigkeit':GREY,'weg.':RED,'wartet':RED,
  'fällt':RED,'schlapp':GREY,'nächsten':RED,'Dose.':RED,'5':CY,'Hälfte':CY,'Koffeins':CY,'nachts':CY,'Akku':LIME,'Akku-Anzeige':RED,'Tag?':YEL,'Dosen':YEL};
const CUTS=[[0,'01',1],[4.42,'CAN',1],[12.57,'PATH',1],[16.79,'E',-1],[20.0,'GRAPH',1],[23.1,'02',1],[25.6,'SYN',1],[31.6,'03',1],[35.8,'GRAPH',1],[38.8,'04',-1],[41.6,'HALF',1],[44.93,'05',1],[47.15,'BAT',1],[51.4,'01',-1],[99,'',1]];
const BOXES=[[6.4,8.8,'160 MG','Koffein in einer großen Dose',CY,400],[8.9,10.75,'55 G ZUCKER','mehr als die WHO für einen ganzen Tag empfiehlt',GOLD,400]];
// Uhr oben: [Zeit, Text, Ring 0..1]
const CLOCK=[[0,'MINUTE 00',0],[16.79,'MINUTE 10',10/60],[20.0,'MINUTE 20',20/60],[25.6,'MINUTE 40',40/60],[35.8,'STUNDE 1',1],[41.6,'STUNDE 5',1]];
function bgNeon(t){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05081a');g.addColorStop(1,'#0b1438');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.save();x.strokeStyle='rgba(91,224,255,0.07)';x.lineWidth=2;const o=(t*20)%80;for(let X=-80+o;X<W+80;X+=80){x.beginPath();x.moveTo(X,0);x.lineTo(X,H);x.stroke();}for(let Y=-80+o;Y<H+80;Y+=80){x.beginPath();x.moveTo(0,Y);x.lineTo(W,Y);x.stroke();}x.restore();
  for(let i=0;i<40;i++){const sx=(i*197)%W,sy=(i*331+t*15*(1+i%3))%H;circ(sx,sy,1.5+(i%3),`rgba(255,255,255,${0.25+0.25*Math.sin(t*2+i)})`);}}
function drawImg(k,t,t0,t1,dir){const im=IM[k];if(!im)return;const u=p(t,t0,t1);const z=dir>0?lerp(1.04,1.16,u):lerp(1.16,1.04,u);
  const s=Math.max(W/im.width,H/im.height)*z,dw=im.width*s,dh=im.height*s;let ps=1,jx=0,jy=0;
  if(k==='E'){ps=1+0.03*Math.max(0,Math.sin(t*13));jx=Math.sin(t*53)*3;jy=Math.cos(t*47)*3;}
  if(k==='04')x.filter=`saturate(${1-0.6*p(t,38.8,40.5)})`;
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
function clock(t){if(t>47.0)return;let i=0;while(i<CLOCK.length-1&&t>=CLOCK[i+1][0])i++;const [a,lab,ring]=CLOCK[i];const r0=i?CLOCK[i-1][2]:0;
  const u=eo(p(t,a,a+0.7)),rv=lerp(r0,ring,u);const hot=t-a<0.8&&i>0;const al=p(t,0.05,0.3)*(1-p(t,46.8,47.0));
  const col=t>=35.8?RED:(t>=16.79?GOLD:CY);x.save();x.globalAlpha=al;const sc=hot?1+0.08*Math.sin(p(t,a,a+0.8)*Math.PI):1;x.translate(W/2,215);x.scale(sc,sc);
  rr(-260,-70,520,140,70);x.fillStyle='rgba(6,10,26,0.85)';x.fill();x.strokeStyle=col;x.lineWidth=5;x.shadowColor=col;x.shadowBlur=25;x.stroke();x.shadowBlur=0;
  x.beginPath();x.arc(-185,0,42,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(0.001,rv));x.strokeStyle=col;x.lineWidth=9;x.stroke();circ(-185,0,8,col);x.restore();
  neonTxt(lab,W/2+50*sc,218,76,col,al,sc);}
// ---- Anatomie-Helfer (Bild 720x1280 → 1.5x) ----
function shot(k,t,t0,t1,z0,z1,fx,fy){const im=IM[k];const u=eio(p(t,t0,t1));const z=lerp(z0,z1,u);
  x.save();x.translate(W/2,H/2);x.scale(z,z);x.translate(-fx*1.5,-fy*1.5);x.scale(1.5,1.5);if(im)x.drawImage(im,0,0,720,1280);}
function glowDot(X,Y,r,col,a=1){if(a<=0)return;x.save();x.globalAlpha*=Math.min(1,a);x.globalCompositeOperation='lighter';const g=x.createRadialGradient(X,Y,0,X,Y,r*3);g.addColorStop(0,'#fff');g.addColorStop(0.25,col);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(X,Y,r*3,0,7);x.fill();x.restore();}
function tag(s,X,Y,col,at,t,size=34){const r=popA(t,at);if(r.a<=0)return;x.save();x.globalAlpha=r.a;x.translate(X,Y);x.scale(r.sc,r.sc);x.font=`900 ${size}px Inter`;const w=x.measureText(s).width+40;
  rr(-w/2,-size*0.9,w,size*1.8,size*0.9);x.fillStyle='rgba(6,10,26,0.85)';x.fill();x.strokeStyle=col;x.lineWidth=4;x.stroke();txt(s,0,2,size,col,900);x.restore();}
// Dose mit Zuckerwürfeln (gezeichnet, ohne Marke)
function canScene(t){bgNeon(t);const cx=W/2,cy=800,r=popA(t,4.5);x.save();x.globalAlpha=r.a;x.translate(cx,cy+Math.sin(t*2)*8);x.scale(r.sc,r.sc);x.rotate(Math.sin(t*1.3)*0.03);
  const w=230,h=520;const g=x.createLinearGradient(-w/2,0,w/2,0);g.addColorStop(0,'#1a2a4a');g.addColorStop(0.35,'#3a6a9a');g.addColorStop(0.5,'#9fdcff');g.addColorStop(0.65,'#3a6a9a');g.addColorStop(1,'#14203a');
  rr(-w/2,-h/2,w,h,40);x.fillStyle=g;x.fill();x.strokeStyle=LIME;x.lineWidth=6;x.shadowColor=LIME;x.shadowBlur=30;x.stroke();x.shadowBlur=0;
  x.beginPath();x.ellipse(0,-h/2+6,w/2-10,22,0,0,7);x.fillStyle='#c8d6e8';x.fill();
  // Blitz-Symbol
  x.beginPath();x.moveTo(20,-120);x.lineTo(-50,20);x.lineTo(0,20);x.lineTo(-20,130);x.lineTo(55,-20);x.lineTo(5,-20);x.closePath();x.fillStyle=LIME;x.shadowColor=LIME;x.shadowBlur=25;x.fill();x.restore();
  // 18 Zuckerwürfel ploppen
  const n=Math.floor(lerp(0,18,p(t,10.8,12.4)));for(let i=0;i<18;i++){if(i>=n)break;const col=i%6,row=Math.floor(i/6);const X=W/2-250+col*100,Y=1240+row*95;const q=popA(t,10.8+i*0.09);
    x.save();x.globalAlpha=q.a;x.translate(X,Y);x.scale(q.sc,q.sc);x.rotate(((i*37)%10-5)*0.03);rr(-38,-38,76,76,10);x.fillStyle='#f4f6fa';x.shadowColor=GOLD;x.shadowBlur=22;x.fill();x.shadowBlur=0;x.strokeStyle='#cfd6e4';x.lineWidth=3;x.stroke();x.restore();}
  if(t>10.8)neonTxt(String(n)+' ×',W/2,1145,80,GOLD,1);}
// Weg: Mund → Speiseröhre → Magen → Darm → Leber → Herz → Gehirn
const ROUTE=[[360,285,12.57],[362,420,12.85],[365,560,13.05],[440,860,13.35],[330,1040,13.75],[250,840,14.42],[335,700,14.95],[350,640,15.2],[400,560,15.6],[398,430,15.85],[392,300,16.0],[360,110,16.23]];
const STOPS=[[0,'MUND',LIME,1],[3,'MAGEN',ORANGE,1],[4,'DARM → BLUT',RED,1],[5,'LEBER',ORANGE,-1],[7,'HERZ',RED,-1],[11,'GEHIRN',CY,1]];
function pathShot(t){let i=0;while(i<ROUTE.length-2&&t>=ROUTE[i+1][2])i++;
  const [a0,b0,t0]=ROUTE[i],[a1,b1,t1]=ROUTE[i+1];const f=eio(p(t,t0,t1));const hx=lerp(a0,a1,f),hy=lerp(b0,b1,f);
  const fy=lerp(620,hy,0.35),z=lerp(1.0,1.06,eio(p(t,12.57,16.79)));shot('A',t,12.57,16.79,1.0,1.06,360,fy);
  x.save();x.globalCompositeOperation='lighter';x.lineCap='round';x.lineJoin='round';x.strokeStyle='rgba(155,255,91,0.85)';x.shadowColor=LIME;x.shadowBlur=18;x.lineWidth=6;
  x.beginPath();x.moveTo(ROUTE[0][0],ROUTE[0][1]);for(let k=1;k<=i;k++)x.lineTo(ROUTE[k][0],ROUTE[k][1]);x.lineTo(hx,hy);x.stroke();x.restore();
  glowDot(hx,hy,11+3*Math.sin(t*12),LIME);
  if(t>15.2){const k=(t*2.2)%1;x.save();x.globalAlpha=0.6*(1-k);x.strokeStyle=RED;x.lineWidth=4;x.beginPath();x.arc(380,660,40+k*70,0,7);x.stroke();x.restore();}
  if(t>16.23)glowDot(360,110,60,CY,0.4+0.3*Math.sin(t*10));
  x.restore();for(const [ri,s,col,side] of STOPS){const [X,Y,at]=ROUTE[ri];const sx=W/2+(X-360)*1.5*z,sy=H/2+(Y-fy)*1.5*z;tag(s,Math.max(200,Math.min(W-200,sx+side*250)),sy,col,at,t,40);}}
// Blutzucker-Kurve: steigt (20–23), fällt (35.8–38.8)
function graph(t){bgNeon(t);const L=140,R=960,B=1200,T=560;neonTxt('BLUTZUCKER',W/2,350,84,GOLD,popA(t,20.05).a);
  line(L,B,R,B,'rgba(255,255,255,0.5)',4);line(L,B,L,T-40,'rgba(255,255,255,0.5)',4);
  const fn=u=>{const rise=Math.exp(-(((u-0.33)/0.13)**2));const dip=-0.28*Math.exp(-(((u-0.66)/0.09)**2));return 0.25+0.7*rise+dip;};
  const u1=t<35.8?lerp(0,0.4,p(t,20.2,22.8)):lerp(0.4,1,p(t,35.9,38.4));
  const Yof=v=>B-(B-T)*v;x.save();x.strokeStyle=GOLD;x.shadowColor=GOLD;x.shadowBlur=22;x.lineWidth=9;x.lineJoin='round';x.beginPath();
  for(let k=0;k<=200;k++){const u=u1*k/200;const X=L+(R-L)*u,Y=Yof(fn(u));k?x.lineTo(X,Y):x.moveTo(X,Y);}x.stroke();x.restore();
  const X=L+(R-L)*u1,Y=Yof(fn(u1));glowDot(X,Y,14,t<35.8?GOLD:RED);
  line(L,Yof(0.25),R,Yof(0.25),'rgba(91,224,255,0.35)',3);txt('normal',R-60,Yof(0.25)-26,28,CY,700);
  [['0',0],['20 min',0.33],['1 h',0.66]].forEach(([s,u])=>txt(s,L+(R-L)*u,B+44,30,WHITE,800));
  if(t<35.8){tag('↑ SCHIESST HOCH',W/2,T-60,GOLD,21.9,t,42);}else{tag('↓ FÄLLT WIEDER',W/2,T-60,RED,37.0,t,42);if(t>38.0)tag('SCHLAPP',L+(R-L)*0.66,Yof(fn(0.66))+90,GREY,38.0,t,36);}}
// Adenosin (grau = Müdigkeit) will andocken – Koffein (cyan) blockiert die Plätze
function synapse(t){bgNeon(t);const T=520,B=1150;const blk=t>=27.6;
  x.save();x.shadowColor=CY;x.shadowBlur=30;x.strokeStyle=CY;x.lineWidth=8;x.beginPath();x.moveTo(130,B+260);x.lineTo(130,B+40);x.quadraticCurveTo(130,B-20,W/2,B-20);x.quadraticCurveTo(W-130,B-20,W-130,B+40);x.lineTo(W-130,B+260);x.stroke();x.restore();
  for(let i=0;i<7;i++){const X=230+i*103;x.save();x.strokeStyle=PINK;x.shadowColor=PINK;x.shadowBlur=18;x.lineWidth=7;x.beginPath();x.arc(X,B-38,26,0,Math.PI);x.stroke();x.restore();
    const at=27.6+i*0.12;if(t>=at){const q=eo(p(t,at,at+0.4));const Y=lerp(T,B-46,q);circ(X,Y,20,CY);glowDot(X,Y,8,CY,0.8);}}
  for(let i=0;i<16;i++){const seed=i*12.9898;const fx=((Math.sin(seed)*43758.5453)%1+1)%1,fy=((Math.sin(seed*1.7)*24634.6345)%1+1)%1;let X=200+fx*680,Y;
    if(!blk){const ph=(t*0.5+fy)%1;Y=lerp(T+40,B-80,ph);}else{Y=T+80+fy*250+Math.sin(t*3+i)*16;X+=Math.cos(t*2.4+i)*16;}
    circ(X,Y,17,'#8c96ad');x.save();x.globalAlpha=0.3;circ(X,Y,28,'#8c96ad');x.restore();}
  neonTxt('ADENOSIN = MÜDIGKEIT',W/2,T-130,72,GREY,popA(t,25.7).a,popA(t,25.7).sc);
  tag('ANDOCKSTELLEN',W/2,B+120,PINK,26.0,t,40);
  if(blk){neonTxt('KOFFEIN BLOCKIERT',W/2,B+240,80,CY,popA(t,27.7).a,popA(t,27.7).sc);}
  if(t>30.4)neonTxt('WARTET…',W/2,T+330,110,RED,popA(t,30.5).a,1+0.04*Math.sin(t*6));}
// Koffein halbiert sich nach 5 Stunden
function half(t){bgNeon(t);neonTxt('KOFFEIN IM BLUT',W/2,430,84,CY,popA(t,41.65).a);const L=200,R=880,Y0=1150;
  const bar=(lab,v,Y,col,at)=>{const q=p(t,at,at+0.6);txt(lab,L,Y-70,40,WHITE,800,'left');rr(L,Y-35,R-L,70,35);x.fillStyle='rgba(255,255,255,0.08)';x.fill();
    rr(L,Y-35,(R-L)*v*eo(q),70,35);x.fillStyle=col;x.shadowColor=col;x.shadowBlur=25;x.fill();x.shadowBlur=0;txt(Math.round(100*v*eo(q))+' %',R-70,Y,40,'#05081a',900);};
  bar('nach der Dose',1,750,CY,41.7);bar('5 Stunden später',0.5,1000,CY,42.7);if(t>44.0)tag('NACHTS NOCH WACH',W/2,Y0+20,RED,44.2,t,44);}
// Akku mit Klebeband: zeigt 100 %, darunter 12 %
function battery(t){bgNeon(t);const cx=W/2,cy=950,w=480,h=820;const r=popA(t,47.2);x.save();x.globalAlpha=r.a;x.translate(cx,cy);x.scale(r.sc,r.sc);
  rr(-w/2,-h/2,w,h,50);x.strokeStyle=WHITE;x.lineWidth=14;x.stroke();rr(-70,-h/2-50,140,50,14);x.fillStyle=WHITE;x.fill();
  rr(-w/2+30,h/2-30-(h-60)*0.12,w-60,(h-60)*0.12,24);x.fillStyle=RED;x.shadowColor=RED;x.shadowBlur=30;x.fill();x.shadowBlur=0;
  txt('12 %',0,h/2-160,90,RED,900);
  // Klebeband mit "100 %"
  const peel=eo(p(t,50.2,50.9));x.save();x.translate(0,-80);x.rotate(-0.12-peel*0.6);x.translate(peel*520,-peel*300);x.globalAlpha*=1-peel*0.6;
  rr(-w/2-40,-120,w+80,240,10);x.fillStyle='rgba(155,255,91,0.92)';x.fill();txt('100 %',0,4,120,'#05230a',900);x.restore();x.restore();
  neonTxt('AKKU',W/2,300,90,LIME,popA(t,47.3).a);}
function outro(t){if(t<53.8)return;const f=popA(t,53.85);const pul=1+0.05*Math.sin(t*7);x.save();x.globalAlpha=f.a;x.translate(W/2,1350);x.scale(f.sc*pul,f.sc*pul);rr(-220,-62,440,124,62);x.fillStyle=RED;x.fill();txt('+ Folgen',0,4,56,WHITE,900);x.restore();
  neonTxt('SCHREIB\'S IN DIE KOMMENTARE',W/2,960,70,YEL,popA(t,53.82).a);}
window.render=function(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.fillStyle='#05070f';x.fillRect(0,0,W,H);
  let i=0;while(i<CUTS.length-2&&t>=CUTS[i+1][0])i++;const [a,k,dir]=CUTS[i],b=CUTS[i+1][0];
  if(k==='CAN')canScene(t);else if(k==='PATH')pathShot(t);else if(k==='GRAPH')graph(t);else if(k==='SYN')synapse(t);else if(k==='HALF')half(t);else if(k==='BAT')battery(t);else drawImg(k,t,a,Math.min(b,a+4),dir);
  // Bruch „Das stimmt nicht“: roter Tint + durchgestrichen
  if(t>1.72&&t<3.6){x.fillStyle=`rgba(170,0,20,${0.25*p(t,1.72,1.9)*(1-p(t,3.3,3.6))})`;x.fillRect(0,0,W,H);
    const q=eo(p(t,1.8,2.2));neonTxt('ENERGIE',W/2,700,170,LIME,1-p(t,3.3,3.6));x.save();x.globalAlpha=1-p(t,3.3,3.6);line(W/2-330,760,W/2-330+660*q,640,RED,22);x.restore();}
  if(t>16.79&&t<20.0){tag('PULS ↑',W/2-200,420,RED,17.9,t,46);tag('BLUTDRUCK ↑',W/2+170,520,RED,18.8,t,46);}
  if(t>23.1&&t<25.6){tag('BAUCHSPEICHELDRÜSE',W/2,420,GOLD,23.3,t,44);tag('→ INSULIN',W/2,530,GOLD,24.7,t,44);}
  if(t>31.6&&t<35.8){tag('WACH?',W/2,420,CY,32.3,t,48);tag('MÜDIGKEIT WARTET',W/2,1260,GREY,34.9,t,44);}
  glitch(t,a);crt(t);clock(t);boxes(t);
  if(t<53.8)bigWord(t);outro(t);
  x.save();x.globalAlpha=0.6;txt(SRC,W/2,1860,19,'rgba(255,255,255,0.7)',600);x.restore();};
