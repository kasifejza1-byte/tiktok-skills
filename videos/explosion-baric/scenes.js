// Strichmännchen-Stil: „Explosion in Barič – wie war das möglich?“ (News, 12.12.2026). Zeiten nach atempo 1.1
const SRC='Stand 14.12.2026 · Innenministerium Serbien · Reuters · ABC · Werksdirektor';
const ORANGE='#F2913D',LBLUE='#9CC8F0',BROWN='#C9A27A';
function head(a=1){if(a<=0)return;x.save();x.globalAlpha*=a;txt('NEWS · SERBIEN',W/2,150,34,'#9AA5BF',800);txt(SRC,W/2,196,21,'#6D7894',600);x.restore();}
// ---------- Bausteine ----------
// Wackeln nach jedem Knall
function shake(t,times,amp=26){let dx=0,dy=0;for(const b of times){const d=t-b;if(d>=0&&d<0.7){const k=Math.pow(1-d/0.7,2)*amp;dx+=Math.sin(d*90)*k;dy+=Math.cos(d*73)*k;}}x.translate(dx,dy);}
function flash(t,times){for(const b of times){const d=t-b;if(d>=0&&d<0.35){x.save();x.globalAlpha=(1-d/0.35)*0.85;x.fillStyle='#FFF4D6';x.fillRect(-100,-100,W+200,H+200);x.restore();}}}
// Feuerball + Druckwellen-Ring + Rauch
function boom(X,Y,t,t0,s=1){const d=t-t0;if(d<0)return;
  if(d<1.2){const r=(60+d*700)*s;x.save();x.globalAlpha=Math.max(0,1-d/1.2);circ(X,Y,r,null,'rgba(255,240,210,0.9)',10*s);x.restore();}
  const fb=d<0.25?eo(d/0.25):1;const fade=Math.max(0,1-Math.max(0,d-0.6)/1.6);
  if(fade>0){const cols=['#E5484D','#F2913D','#F5C542','#FFF1C4'];for(let i=0;i<4;i++){const k=1-i*0.22;x.save();x.globalAlpha=fade;
    for(let j=0;j<7;j++){const an=j/7*Math.PI*2+i;const rr2=(70*k+16*Math.sin(t*14+j+i))*s*fb;circ(X+Math.cos(an)*rr2*0.7,Y-d*60*s+Math.sin(an)*rr2*0.6,rr2*0.75,cols[i]);}x.restore();}}
  for(let i=0;i<7;i++){const ph=cl((d-0.2-i*0.08)/2.4);if(ph<=0||ph>=1)continue;x.save();x.globalAlpha=(1-ph)*0.6;circ(X+Math.sin(i*2.1)*70*s*ph+(i-3)*18*s,Y-ph*420*s,(40+ph*90)*s,'#5b6378');x.restore();}}
// Fabrikgebäude (X = Mitte, Fuß auf GROUND)
function bld(X,w,h,label,o={}){const Y=o.Y||GROUND;const gone=o.gone||0;
  if(gone<1){x.save();x.globalAlpha*=1-gone;rr(X-w/2,Y-h,w,h,8);x.fillStyle=o.fill||'#1b2b5a';x.fill();x.strokeStyle=o.col||WHITE;x.lineWidth=7;x.stroke();
    x.beginPath();x.moveTo(X-w/2-10,Y-h);x.lineTo(X,Y-h-h*0.28);x.lineTo(X+w/2+10,Y-h);x.closePath();x.fillStyle='#2b3350';x.fill();x.stroke();
    if(label)txt(label,X,Y-h*0.55,Math.min(40,w*0.2),o.col||WHITE,900);if(o.chimney){rr(X+w*0.22,Y-h-h*0.5,w*0.12,h*0.45,4);x.fillStyle='#2b3350';x.fill();x.stroke();}x.restore();}
  if(gone>0){x.save();x.globalAlpha*=gone;for(let i=0;i<6;i++){const bx=X-w/2+w*(i+0.5)/6;x.fillStyle=i%2?'#3a4668':'#2b3350';x.beginPath();x.moveTo(bx-w/7,Y);x.lineTo(bx+((i*37)%20-10),Y-30-(i*53)%45);x.lineTo(bx+w/7,Y);x.closePath();x.fill();}x.restore();}}
function tnt(X,Y,s=1,a=1){x.save();x.globalAlpha*=a;x.translate(X,Y);x.scale(s,s);rr(-70,-40,140,80,10);x.fillStyle='#F5C542';x.fill();x.strokeStyle=WHITE;x.lineWidth=5;x.stroke();txt('TNT',0,3,40,DARK,900);x.restore();}
function shell(X,Y,s=1,rot=0){x.save();x.translate(X,Y);x.rotate(rot);x.scale(s,s);x.fillStyle='#7d8a6a';x.strokeStyle=WHITE;x.lineWidth=5;x.beginPath();x.moveTo(-26,60);x.lineTo(-26,-20);x.quadraticCurveTo(0,-90,26,-20);x.lineTo(26,60);x.closePath();x.fill();x.stroke();
  rr(-28,40,56,22,4);x.fillStyle=BROWN;x.fill();x.restore();}
function mine(X,Y,s=1){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle='#5f6b52';x.strokeStyle=WHITE;x.lineWidth=5;x.beginPath();x.ellipse(0,0,70,30,0,0,7);x.fill();x.stroke();rr(-16,-44,32,18,6);x.fill();x.stroke();x.restore();}
function heat(X,Y,t,n=4,a=1){x.save();x.globalAlpha*=a;x.strokeStyle=ORANGE;x.lineWidth=6;x.lineCap='round';for(let i=0;i<n;i++){const ox=X+(i-(n-1)/2)*50,ph=(t*1.2+i*0.3)%1;x.globalAlpha=a*(1-ph);x.beginPath();for(let k=0;k<=12;k++){const yy=Y-ph*60-k*7;const xx=ox+Math.sin(k*0.9+t*6+i)*8;k?x.lineTo(xx,yy):x.moveTo(xx,yy);}x.stroke();}x.restore();}
function fire(X,Y,s,t){for(let i=0;i<3;i++){const f=1+0.12*Math.sin(t*12+i*2);x.save();x.translate(X,Y);x.scale(s*f,s*(1+0.1*Math.sin(t*9+i)));x.fillStyle=['#E5484D','#F2913D','#F5C542'][i];const k=1-i*0.28;
  x.beginPath();x.moveTo(-40*k,0);x.quadraticCurveTo(-50*k,-60*k,0,-130*k);x.quadraticCurveTo(50*k,-60*k,40*k,0);x.closePath();x.fill();x.restore();}}
function box(X,Y,w,h,big,small,col,a=1,sc=1){if(a<=0)return;x.save();x.globalAlpha*=a;x.translate(X,Y);x.scale(sc,sc);rr(-w/2,-h/2,w,h,24);x.fillStyle=DARK;x.fill();x.strokeStyle=col;x.lineWidth=8;x.stroke();
  txt(big,0,small?-20:4,small?84:70,col,900);if(small)txt(small,0,50,30,WHITE,700);x.restore();}
function pp(s,X,Y,t,at,col=WHITE,size=36,o={}){const a=popA(t,at);pill(s,X,Y,Object.assign({a:a.a,sc:a.sc,col,size},o));}
function bigT(s,Y,t,at,col=YEL,size=110){const a=popA(t,at);if(a.a<=0)return;x.save();x.globalAlpha=a.a;x.translate(W/2,Y);x.scale(a.sc,a.sc);x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=12;txt(s,0,0,size,col,900);x.restore();}
function arrow(a,b,c,d,k,col=WHITE,lw=8){if(k<=0)return;const X=lerp(a,c,k),Y=lerp(b,d,k);line(a,b,X,Y,col,lw);if(k>0.85){const an=Math.atan2(d-b,c-a);x.fillStyle=col;x.beginPath();x.moveTo(X+Math.cos(an)*14,Y+Math.sin(an)*14);x.lineTo(X+Math.cos(an+2.5)*26,Y+Math.sin(an+2.5)*26);x.lineTo(X+Math.cos(an-2.5)*26,Y+Math.sin(an-2.5)*26);x.closePath();x.fill();}}
function helmet(st,col=RED){const [hx,hy]=st.head,R=st.R;x.fillStyle=col;x.beginPath();x.ellipse(hx,hy-R*.55,R*1.15,R*.5,0,Math.PI,0);x.fill();rr(hx-R*1.3,hy-R*.62,R*2.6,R*.22,6);x.fill();}
function stars(t){for(let i=0;i<16;i++){const sx=(i*137)%W,sy=260+(i*91)%380;circ(sx,sy,2+(i%3),`rgba(255,255,255,${0.35+0.35*Math.sin(t*2+i)})`);}}
// ---------- Szenen ----------
function s1(t){bg();stars(t);head(p(t,0.3,0.8));
  // Kalenderblatt
  const a=popA(t,0.02);x.save();x.globalAlpha=a.a;x.translate(W/2,520);x.scale(a.sc,a.sc);rr(-210,-200,420,400,30);x.fillStyle=WHITE;x.fill();rr(-210,-200,420,100,30);x.fillStyle=RED;x.fill();x.fillRect(-210,-130,420,30);
  txt('SAMSTAG',0,-150,46,WHITE,900);txt('12',0,20,190,DARK,900);txt('DEZEMBER 2026',0,140,38,DARK,900);x.restore();
  // Karte mit Pin
  if(t>2.4){const m=popA(t,2.45);x.save();x.globalAlpha=m.a;x.translate(0,(1-m.sc)*60);
    mapCard(W/2,1020,760,360,{label:'SERBIEN',pin:[0.08,0.08],pulse:(t*0.8)%1,pinS:1.2});x.restore();
    circ(W/2-120,1060,16,DARK);txt('BELGRAD',W/2-120,1110,34,DARK,900);if(t>2.6){circ(W/2+40,1020,12,RED);}}
  pp('BARIČ',W/2+250,960,t,2.47,RED,46);}
function s2(t){const B=[6.19,6.85,7.62];bg(0.5*p(t,6.19,6.3)*(1-p(t,7.9,8.4)));x.save();shake(t,B);stars(t);ground();head(1);
  bld(230,240,260,'',{chimney:1,gone:p(t,6.3,6.6)});bld(540,300,320,'FABRIK',{gone:p(t,7.0,7.3)});bld(860,220,240,'',{gone:p(t,7.75,8.0)});
  boom(540,GROUND-180,t,6.19,1.3);boom(230,GROUND-140,t,6.85,1.0);boom(860,GROUND-130,t,7.62,1.1);x.restore();flash(t,B);
  pp('VOLLER SPRENGSTOFF',W/2,330,t,5.2,YEL,44);if(t>6.9)pp('NICHT 1×',W/2-210,460,t,6.9,WHITE,44);if(t>7.65)pp('IMMER WIEDER',W/2+200,460,t,7.65,RED,44);}
function s3(t){bg();ground();head(1);const st=stick(W/2,GROUND,1.15,{mood:'shock',handL:[W/2-120,GROUND-480],handR:[W/2+120,GROUND-480]});
  bigT('WIE IST DAS',380,t,8.42,WHITE,90);bigT('MÖGLICH?',500,t,9.15,YEL,120);}
function s4(t){bg();head(1);txt('IN DIESER FABRIK:',W/2,330,54,WHITE,900);
  const a=popA(t,12.4);if(a.a>0){x.save();x.globalAlpha=a.a;shell(200,620,1.3,-0.2);shell(320,640,1.1,0.25);x.restore();}pp('ALTE MUNITION',260,800,t,12.68,WHITE,34);
  const b=popA(t,13.43);if(b.a>0){x.save();x.globalAlpha=b.a;mine(270,960,1.2);x.restore();}pp('MINEN',270,1060,t,13.45,WHITE,34);
  arrow(440,800,640,800,eo(p(t,13.7,14.1)),YEL,10);
  const k=popA(t,11.17);tnt(840,640,1.4*k.sc,k.a);tnt(800,760,1.2*k.sc,k.a);tnt(900,860,1.2*k.sc,k.a);
  // Recycling-Kreis
  if(t>14.3){const q=eo(p(t,14.3,15.0));x.save();x.translate(840,760);x.rotate(t*1.5);x.strokeStyle=GREEN;x.lineWidth=10;x.beginPath();x.arc(0,0,210,0,Math.PI*2*q*0.85);x.stroke();x.restore();}
  pp('WIEDERVERWERTET',W/2,1140,t,14.32,GREEN,44);}
function dryHouse(t,label){bld(W/2,520,420,'',{});const Y=GROUND-200;for(let i=0;i<3;i++)tnt(W/2+(i-1)*150,Y,0.9);heat(W/2,Y-70,t,5);
  rr(W/2-130,GROUND-490,260,60,30);x.fillStyle=DARK;x.fill();x.strokeStyle=ORANGE;x.lineWidth=5;x.stroke();txt(label,W/2,GROUND-458,32,ORANGE,900);}
function s5(t){bg();ground();head(1);dryHouse(t,'TROCKNEN');
  // Wassertropfen fliegen weg
  for(let i=0;i<6;i++){const ph=((t*0.7)+i/6)%1;x.save();x.globalAlpha=1-ph;circ(W/2-200+i*80,GROUND-260-ph*260,10,LBLUE);x.restore();}
  pp('TNT IST FEUCHT',W/2,420,t,15.4,LBLUE,44);pp('→ TROCKNEN',W/2,530,t,17.1,ORANGE,44);pp('EIGENES GEBÄUDE',W/2,1120+60,t,18.65,WHITE,40);}
function s6(t){const B=[22.5];x.save();shake(t,B,34);bg(0.5*p(t,22.5,22.6)*(1-p(t,23.0,23.4)));ground();head(1);
  const g=p(t,22.6,22.9);if(g<1){x.save();x.globalAlpha=1-g;dryHouse(t,'TROCKENRAUM');x.restore();}else bld(W/2,520,420,'',{gone:1});
  boom(W/2,GROUND-200,t,22.5,1.8);x.restore();flash(t,B);
  if(t<22.5){const blink=Math.sin(t*10)>0;if(blink)circ(W/2,GROUND-560,22,RED);}
  pp('HIER KAM LAUT DIREKTOR',W/2,380,t,19.45,WHITE,36);if(t>22.0)pp('DIE 1. EXPLOSION',W/2,480,t,22.0,RED,50);}
// Reihe von Gebäuden: Kettenreaktion
const ROW=[150,390,640,900];
function s7(t){const B=[23.6,30.9];x.save();shake(t,B,20);bg();ground();head(1);
  const done=[t>23.75,t>31.05,false,false];ROW.forEach((X,i)=>bld(X,200,210,i===0?'1':String(i+1),{gone:done[i]?1:0,col:i===1&&t>28.6&&t<31?ORANGE:WHITE}));
  boom(ROW[0],GROUND-120,t,23.6,1.0);
  // Druckwelle und Hitze wandern zum Nachbarn
  if(t>26.8&&t<30.9){const ph=((t-26.8)*0.9)%1;x.save();x.globalAlpha=1-ph;x.strokeStyle='rgba(255,240,210,0.9)';x.lineWidth=10;x.beginPath();x.arc(ROW[0],GROUND-120,60+ph*260,-0.9,0.9);x.stroke();x.restore();
    if(t>27.6)heat(ROW[1],GROUND-240,t,3);}
  boom(ROW[1],GROUND-120,t,30.9,1.0);x.restore();flash(t,B);
  bigT('KETTENREAKTION',420,t,25.56,RED,96);pp('DRUCKWELLE',ROW[0]+120,600,t,26.82,WHITE,38);pp('+ HITZE',ROW[0]+380,600,t,27.59,ORANGE,38);
  pp('ZÜNDET SPRENGSTOFF NEBENAN',W/2,1180+20,t,29.53,YEL,38);}
function s8(t){bg();ground();head(1);
  // Dominosteine kippen
  const n=7,t0=31.6;for(let i=0;i<n;i++){const X=150+i*130;const fall=eio(p(t,t0+i*0.22,t0+i*0.22+0.3));x.save();x.translate(X+30,GROUND);x.rotate(fall*1.15);rr(-30,-230,60,230,10);x.fillStyle=WHITE;x.fill();
    for(const dy of[-170,-60])circ(0,dy,10,DARK);line(-24,-115,24,-115,DARK,4);x.restore();}
  bigT('WIE DOMINOSTEINE',420,t,31.6,YEL,84);
  // kleine Gebäudereihe darunter blitzt nacheinander
  if(t>32.5){for(let i=0;i<4;i++){const at=32.6+i*0.4;const X=210+i*220;const on=t>at;x.save();x.globalAlpha=0.9;bld(X,150,120,'',{Y:760,gone:on?1:0});x.restore();if(on)boom(X,700,t,at,0.5);}}
  pp('GEBÄUDE FÜR GEBÄUDE',W/2,900,t,32.5,RED,44);}
function s9(t){const B=[38.28];x.save();shake(t,B,34);bg();ground();head(1);
  // links brennt es, rechts Lager 2
  fire(170,GROUND,1.3,t);fire(270,GROUND,1.0,t+1);const g=p(t,38.4,38.7);bld(840,300,300,'LAGER 2',{gone:g,col:t>36.8?ORANGE:WHITE});
  const X=520,st=stick(X,GROUND,1.1,{mood:t>38.3?'shock':'angry',handL:[X-110,GROUND-240],handR:[X-40,GROUND-260]});helmet(st);
  line(X-110,GROUND-240,X-200,GROUND-280,'#3a4668',18);
  if(t<38.3){for(let i=0;i<14;i++){const ph=((t*2)+i/14)%1;circ(lerp(X-210,230,ph),GROUND-280-Math.sin(ph*Math.PI)*120+ph*120,9,LBLUE);}}
  boom(840,GROUND-150,t,38.28,1.6);x.restore();flash(t,B);
  pp('FEUERWEHR',X,420,t,34.3,RED,44);pp('FEUER WEG VOM LAGER',W/2,530,t,35.9,WHITE,40);if(t>38.2)bigT('DANN KRACHTE ES WIEDER',700,t,38.28,YEL,66);}
function s10(t){bg();ground();head(1);
  // Wohnhaus, Fenster und Türe fliegen weg (Druckwelle von links)
  const HX=640;rr(HX-220,GROUND-520,440,520,8);x.fillStyle='#1b2b5a';x.fill();x.strokeStyle=WHITE;x.lineWidth=7;x.stroke();
  const k=p(t,40.2,41.2);const wins=[[-110,-420],[110,-420],[-110,-260],[110,-260]];
  wins.forEach(([dx,dy],i)=>{const fly=eo(cl(k*1.4-i*0.1));rr(HX+dx-60,GROUND+dy-50,120,100,6);x.fillStyle='#0a1024';x.fill();
    x.save();x.translate(HX+dx+fly*380,GROUND+dy-fly*120+fly*fly*300);x.rotate(fly*3+i);rr(-60,-50,120,100,6);x.fillStyle='rgba(156,200,240,0.6)';x.fill();x.strokeStyle=WHITE;x.lineWidth=5;x.stroke();line(0,-50,0,50,WHITE,4);x.restore();});
  const df=eo(cl(p(t,40.8,41.6)));rr(HX-50,GROUND-150,100,150,6);x.fillStyle='#0a1024';x.fill();x.save();x.translate(HX+df*420,GROUND-75-df*80+df*df*150);x.rotate(df*2.5);rr(-50,-75,100,150,6);x.fillStyle=BROWN;x.fill();x.restore();
  for(let i=0;i<5;i++){const ph=((t-39.4)*1.3+i/5)%1;if(t>39.4){x.save();x.globalAlpha=0.7*(1-ph);arrow(-40+ph*300,GROUND-560+i*110,60+ph*300,GROUND-560+i*110,1,'rgba(255,240,210,1)',6);x.restore();}}
  pp('IN BARIČ',W/2,380,t,39.4,WHITE,40);pp('FENSTER & TÜREN RAUS',W/2,480,t,40.2,RED,44);}
function s11(t){bg();ground();head(1);const n=Math.round(lerp(0,6000,eo(p(t,42.3,43.3))));
  for(let i=0;i<9;i++){const X=((i*130+(t-42)*150)%1300)-110;stick(X,GROUND,0.5,{walk:t*8+i,mood:'neutral'});}
  // Ortsschild durchgestrichen
  rr(W/2-200,560,400,150,14);x.fillStyle='#F5C542';x.fill();x.strokeStyle=WHITE;x.lineWidth=6;x.stroke();txt('BARIČ',W/2,635,70,DARK,900);line(W/2-180,690,W/2+180,580,RED,14);
  box(W/2,880,620,190,n.toLocaleString('de-DE'),'Menschen evakuiert',YEL,popA(t,42.2).a,popA(t,42.2).sc);}
function candle(X,Y,t,s=1){rr(X-22*s,Y-120*s,44*s,120*s,8);x.fillStyle=WHITE;x.fill();const f=1+0.08*Math.sin(t*11);x.save();x.translate(X,Y-120*s);x.scale(s*f,s);x.fillStyle='#F5C542';x.beginPath();x.moveTo(0,-56);x.quadraticCurveTo(18,-20,0,0);x.quadraticCurveTo(-18,-20,0,-56);x.fill();x.restore();
  const g=x.createRadialGradient(X,Y-150*s,4,X,Y-150*s,180*s);g.addColorStop(0,'rgba(245,197,66,0.35)');g.addColorStop(1,'rgba(245,197,66,0)');x.fillStyle=g;x.fillRect(X-200*s,Y-340*s,400*s,400*s);}
function s12(t){bg();head(1);candle(W/2,1160,t,1.3);
  const a=popA(t,45.0);box(W/2,450,640,210,'MIND. 13','Menschen gestorben',WHITE,a.a,a.sc);
  pp('auch ein Feuerwehrmann',W/2,620,t,47.9,LBLUE,38);
  const b=popA(t,49.14);box(W/2,800,640,190,'1.700+','behandelt',YEL,b.a,b.sc);}
function s13(t){bg();ground();head(1);bigT('URSACHE?',380,t,51.6,YEL,120);if(t>52.6)pp('NOCH UNKLAR',W/2,510,t,52.89,WHITE,44);
  // Waage
  const tilt=0.12*Math.sin(t*1.6);const cx=W/2,cy=800;line(cx,cy,cx,GROUND,WHITE,10);x.save();x.translate(cx,cy);x.rotate(tilt);line(-330,0,330,0,WHITE,10);x.restore();
  for(const s of[-1,1]){const px=cx+s*330*Math.cos(tilt),py=cy+s*330*Math.sin(tilt);line(px,py,px,py+130,'rgba(244,246,250,.6)',4);
    const lab=s<0?'UNFALL':'SABOTAGE',at=s<0?53.77:54.45,col=s<0?ORANGE:RED;const q=popA(t,at);if(q.a>0){x.save();x.globalAlpha=q.a;x.translate(px,py+190);x.scale(q.sc,q.sc);rr(-170,-60,340,120,24);x.fillStyle=DARK;x.fill();x.strokeStyle=col;x.lineWidth=7;x.stroke();txt(lab+' ?',0,3,42,col,900);x.restore();}}
  pp('ERMITTLER PRÜFEN BEIDES',W/2,1180+20,t,55.5,LBLUE,38);}
function s14(t){bg();ground();head(1);const X=260,st=stick(X,GROUND,1.1,{mood:'think',handR:[X+120,GROUND-300]});
  // Krawatte = Direktor
  const [hx,hy]=st.head;x.fillStyle=RED;x.beginPath();x.moveTo(hx-10,hy+st.R*1.1);x.lineTo(hx+10,hy+st.R*1.1);x.lineTo(hx+8,hy+st.R*2.6);x.lineTo(hx,hy+st.R*2.9);x.lineTo(hx-8,hy+st.R*2.6);x.closePath();x.fill();
  pp('WERKSDIREKTOR',X,GROUND+60,t,56.9,WHITE,32);
  const a=popA(t,57.5);if(a.a>0){x.save();x.globalAlpha=a.a;x.translate(650,620);x.scale(a.sc,a.sc);rr(-330,-200,660,400,36);x.fillStyle='#2C6FB8';x.fill();x.beginPath();x.moveTo(-300,170);x.lineTo(-360,260);x.lineTo(-220,190);x.closePath();x.fill();
    txt('„Der Raum hätte',0,-90,46,WHITE,900);txt('ABSOLUT SICHER',0,0,62,YEL,900);txt('sein müssen.“',0,90,46,WHITE,900);x.restore();}
}
function s14b(t){bg();ground();head(1);bld(W/2,520,420,'',{gone:1});for(let i=0;i<5;i++){const ph=((t*0.4)+i/5)%1;x.save();x.globalAlpha=(1-ph)*0.5;circ(W/2+(i-2)*90,GROUND-60-ph*500,40+ph*80,'#5b6378');x.restore();}
  bigT('ABSOLUT SICHER?',420,t,58.95,YEL,96);if(t>59.3){const q=eo(p(t,59.4,59.8));x.font='900 96px Inter';const w=x.measureText('ABSOLUT SICHER?').width/2+30;line(W/2-w,450,W/2-w+2*w*q,390,RED,18);}}
function s15(t){bg();ground();head(1);
  // ein einziger Stein stößt alles an
  const n=6,t0=61.1;for(let i=0;i<n;i++){const X=200+i*130;const fall=eio(p(t,t0+i*0.15,t0+i*0.15+0.25));x.save();x.translate(X+30,GROUND);x.rotate(fall*1.15);rr(-30,-230,60,230,10);x.fillStyle=i===0?RED:WHITE;x.fill();x.restore();}
  pp('1 FEHLER',200,GROUND-300,t,60.4,RED,38);
  bigT('SPRENGSTOFF',420,t,60.32,WHITE,96);bigT('VERZEIHT KEINEN',540,t,60.91,YEL,84);bigT('EINZIGEN FEHLER.',650,t,61.74,YEL,84);}
function s16(t){bg();stars(t);head(1);bigT('WAS DENKST DU?',380,t,63.19,YEL,90);
  const b=(s,X,col,at)=>{const f=popA(t,at);const pul=1+0.04*Math.sin(t*7+X);x.save();x.globalAlpha=f.a;x.translate(X,640);x.scale(f.sc*pul,f.sc*pul);rr(-230,-80,460,160,40);x.fillStyle=DARK;x.fill();x.strokeStyle=col;x.lineWidth=8;x.stroke();txt(s,0,4,52,col,900);x.restore();};
  b('UNFALL',W/2-245,ORANGE,64.09);b('SABOTAGE',W/2+245,RED,64.78);
  if(t>65.6){const a=popA(t,65.64);x.save();x.globalAlpha=a.a;txt('Schreib\'s in die Kommentare 👇',W/2,820,46,WHITE,900);x.restore();}
  x.save();x.globalAlpha=p(t,64,64.5);txt('In Gedenken an die Opfer.',W/2,1000,34,'#B9C4DD',700);x.restore();
  if(t>66.4){const f=popA(t,66.45);const pul=1+0.05*Math.sin(t*7);x.save();x.globalAlpha=f.a;x.translate(W/2,1300);x.scale(f.sc*pul,f.sc*pul);rr(-220,-62,440,124,62);x.fillStyle=RED;x.fill();txt('+ Folgen',0,4,56,WHITE,900);x.restore();}}
SCENES=[[0,4.39,s1],[4.39,8.4,s2],[8.4,10.0,s3],[10.0,15.37,s4],[15.37,19.42,s5],[19.42,23.45,s6],[23.45,31.4,s7],[31.4,34.1,s8],[34.1,39.3,s9],[39.3,42.1,s10],[42.1,44.95,s11],[44.95,51.3,s12],[51.3,56.85,s13],[56.85,58.9,s14],[58.9,60.3,s14b],[60.3,63.1,s15],[63.1,99,s16]];
