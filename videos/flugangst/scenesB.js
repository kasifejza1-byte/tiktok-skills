// Kapitel 6–10 + Szenenliste
// ===== K6 Redundanz =====
function k6Secret(t){bg();const a=popA(t,q('nichts wichtiges'));for(let i=0;i<3;i++){const b=popA(t,q('nichts wichtiges')+0.3+i*0.2);x.save();x.globalAlpha=b.a*0.9;x.translate(W/2-420+i*420,560);x.scale(b.sc,b.sc);iconCircle(0,0,110,[GREEN,LBLUE,YEL][i],IC.check);x.restore();}
  bigTxt('NICHTS WICHTIGES GIBT ES NUR EINMAL.',W/2,250,t,q('nichts wichtiges'),YEL,72);}
function k6Hydraulic(t){bg();const c0=q('drei getrennte');planeTop(W/2,560,14,-Math.PI/2,'#2a3f7a');x.save();x.strokeStyle='rgba(244,246,250,0.6)';x.lineWidth=5;x.restore();
  const cols=[GREEN,LBLUE,YEL];const fail=q('mehrere computer')-0.6;
  for(let i=0;i<3;i++){const dx=(i-1)*60;const P=[[W/2+dx,330],[W/2+dx,720],[W/2+dx*3,860]];const P2=[[W/2+dx,560],[W/2-200-i*70,650+i*25]];const P3=[[W/2+dx,560],[W/2+200+i*70,650+i*25]];
    const k=p(t,c0+i*0.3,c0+i*0.3+1.2);const dead=i===0&&t>fail;const col=dead?RED:cols[i];
    polyDraw(P,k,col,10);polyDraw(P2,k,col,8);polyDraw(P3,k,col,8);if(dead)bigX(W/2+dx,300,30,p(t,fail,fail+0.4));
    if(k>=1&&!dead)for(let j=0;j<3;j++){const u=((t*0.8)+j/3)%1;const [px,py]=polyAt(P,u);circ(px,py,8,WHITE);}}
  pp('3 HYDRAULIKSYSTEME',300,180,t,c0,WHITE,38);if(t>fail)pp('EINES AUS? 2 ARBEITEN WEITER',1560,180,t,fail,GREEN,34);}
function k6Comp(t){bg();const c1=q('mehrere computer'),c2=q('mehrere stromquellen');
  for(let i=0;i<3;i++){const a=popA(t,c1+i*0.15);if(a.a<=0)continue;x.save();x.globalAlpha=a.a;chip(560+i*400,420,150,[GREEN,LBLUE,YEL][i],6);x.restore();}
  if(t>c1+0.6){for(let i=0;i<2;i++){const X=560+i*400;line(X+100,420,X+300,420,'rgba(244,246,250,0.5)',5);const u=(t*1.2+i*0.5)%1;circ(lerp(X+100,X+300,u),420,9,YEL);}txt('überwachen sich gegenseitig',W/2,640,36,WHITE,800);}
  if(t>c2){for(let i=0;i<3;i++){bolt(660+i*300,820,0.8,YEL,popA(t,c2+i*0.15).a);}pp('MEHRERE STROMQUELLEN',W/2,740-0,t,c2,YEL,34);}}
function k6Rat(t){bg();cloudLayer(t,120,850,1,0.45,2,5);const c0=q('klappt unten');const k=eo(p(t,c0,c0+1.2));planeSide(W/2,420,1.15,{eng:1,rat:k,win:0.4});
  pp('ALLE GENERATOREN AUS?',W/2,150,t,S0,RED,36);if(t>c0)pp('NOT-PROPELLER KLAPPT AUS',W/2-260,830,t,c0+0.3,YEL,36);if(t>q('erzeugt notstrom'))pp('= NOTSTROM ⚡',W/2+330,830,t,q('erzeugt notstrom'),GREEN,40);}
function k6Cockpit(t){bg();rr(260,260,1400,520,40);x.fillStyle='#101a36';x.fill();x.strokeStyle=WHITE;x.lineWidth=6;x.stroke();
  const scr=(X,lab,col,at)=>{const a=popA(t,at);if(a.a<=0)return;x.save();x.globalAlpha=a.a;x.translate(X,480);x.scale(a.sc,a.sc);rr(-170,-140,340,280,18);x.fillStyle='#06122e';x.fill();x.strokeStyle=col;x.lineWidth=6;x.stroke();
    // künstlicher Horizont
    x.save();rr(-150,-120,300,200,10);x.clip();x.rotate(Math.sin(t*0.8)*0.08);x.fillStyle='#4f86d0';x.fillRect(-300,-300,600,300);x.fillStyle='#8a5a2e';x.fillRect(-300,0,600,300);line(-300,0,300,0,WHITE,4);x.restore();line(-50,-20,50,-20,YEL,6);
    txt(lab,0,110,28,col,900);x.restore();};
  scr(560,'KAPITÄN',WHITE,q('einmal für den kapitän'));scr(1360,'COPILOT',WHITE,q('einmal für den copiloten'));
  const a=popA(t,q('noch eine reserve'));if(a.a>0){x.save();x.globalAlpha=a.a;x.translate(W/2,480);x.scale(a.sc*0.6,a.sc*0.6);rr(-170,-140,340,280,18);x.fillStyle='#06122e';x.fill();x.strokeStyle=YEL;x.lineWidth=8;x.stroke();txt('RESERVE',0,0,48,YEL,900);x.restore();}}
function k6Cheese(t){bg();const c1=q('schweizer käse');const holes=[[[-40,-30,28],[50,40,22]],[[30,-50,26],[-50,30,24]],[[-10,40,27],[40,-40,20]],[[-60,-10,22],[30,20,26]]];
  for(let i=0;i<4;i++){const a=popA(t,Math.min(c1,S0+0.4)+i*0.15);if(a.a<=0)continue;const sh=t>q('genau hintereinander')?0:Math.sin(t*0.9+i)*0;cheese(560+i*270,500,200,300,holes[i],a.a);}
  // Gefahr-Pfeil wird gestoppt
  const k=p(t,c1+1,c1+2.5);if(k>0){const X=lerp(220,560-80,k);arrow(200,500,X,500,1,RED,10);if(k>=1){bigX(470,430,26,p(t,c1+2.5,c1+2.9));}}
  pp('VIELE FEHLER GLEICHZEITIG – SONST PASSIERT NICHTS',W/2,170,t,q('damit ein flugzeug'),WHITE,34);
  if(t>q('genau hintereinander'))pp('NUR WENN ALLE LÖCHER IN EINER LINIE LIEGEN',W/2,860,t,q('genau hintereinander'),ORANGE,36);}
function k6Lightning(t){bg({},{top:'#070b1e',mid:'#11183a'});const c0=q('vom blitz getroffen');const fl=t>c0&&t<c0+0.25||t>c0+0.4&&t<c0+0.55;
  cloudLayer(t,40,260,1.4,0.8,4,5);if(fl){x.fillStyle='rgba(255,255,255,0.35)';x.fillRect(0,0,W,H);}
  const st=c0;if(t>st&&t<st+0.6){x.strokeStyle=YEL;x.lineWidth=9;x.beginPath();x.moveTo(1100,80);x.lineTo(1050,200);x.lineTo(1110,260);x.lineTo(1020,400);x.stroke();}
  const glow=p(t,st,st+0.3)*(1-p(t,st+1.6,st+2.6));planeSide(W/2,480,1.0,{eng:1,outline:glow>0.05?`rgba(245,220,120,${0.4+0.6*glow})`:WHITE,win:0.4});
  if(glow>0){x.save();x.globalAlpha=glow*0.6;x.shadowColor=YEL;x.shadowBlur=40;planeSide(W/2,480,1.0,{outline:YEL});x.restore();}
  pp('CA. 1× PRO JAHR',360,170,t,q('etwa einmal im jahr'),YEL,40);if(t>q('leitet den strom'))pp('STROM LÄUFT AUSSEN HERUM',1500,170,t,q('leitet den strom'),LBLUE,36);
  if(t>q('ganz normal weiter'))pp('FLIEGT NORMAL WEITER ✓',W/2,830,t,q('ganz normal weiter'),GREEN,44);}
// ===== K7 Menschen =====
function k7Cockpit(t){bg();// Cockpitfenster
  x.fillStyle='#4f86d0';x.beginPath();x.moveTo(300,140);x.lineTo(1620,140);x.lineTo(1500,520);x.lineTo(420,520);x.closePath();x.fill();cloudLayer(t,50,420,0.8,0.8,1,5);
  x.fillStyle='#101a36';x.fillRect(0,520,W,H);line(960,140,960,520,'#101a36',24);x.strokeStyle='#101a36';x.lineWidth=40;x.beginPath();x.moveTo(300,140);x.lineTo(1620,140);x.lineTo(1500,520);x.lineTo(420,520);x.closePath();x.stroke();
  const a=popA(t,q('mindestens zwei'));x.save();x.globalAlpha=Math.max(a.a,0.0001);const p1=sitter(640,940,1.1,{mood:'happy',seatCol:'#3a4668'});pilotCap(p1);const p2=sitter(1260,940,1.1,{mood:'happy',seatCol:'#3a4668'});pilotCap(p2);x.restore();
  pp('2 PILOTEN',W/2,600,t,q('mindestens zwei'),YEL,40);if(t>q('mit checklisten')){const c0=q('mit checklisten');rr(W/2-170,640,340,250,16);x.fillStyle='#E9EEF7';x.fill();txt('CHECKLISTE',W/2,675,26,DARK,900);
    for(let i=0;i<4;i++){line(W/2-110,725+i*42,W/2+60,725+i*42,'#9AA5BF',6);checkM(W/2+110,725+i*42,30,p(t,c0+0.3+i*0.35,c0+0.6+i*0.35));}}}
function k7Sim(t){bg();const c0=q('zweimal im jahr');const tilt=Math.sin(t*1.3)*0.08;x.save();x.translate(W/2,520);x.rotate(tilt);rr(-260,-170,520,300,60);x.fillStyle='#E9EEF7';x.fill();x.strokeStyle=WHITE;x.lineWidth=6;x.stroke();txt('SIMULATOR',0,-20,44,DARK,900);x.restore();
  for(const d of [-180,0,180]){line(W/2+d,650+Math.sin(t*1.3+d)*10,W/2+d*1.3,860,'#9AA5BF',14);}ground(1,860);
  pp('2× PRO JAHR',W/2,200,t,c0,YEL,44);[['FEUER',RED,'feuer'],['TRIEBWERKSAUSFALL',ORANGE,'triebwerksausfall'],['STURM',LBLUE,'sturm']].forEach(([lab,col,w],i)=>pp(lab,i===1?W/2:(i?1580:340),i===1?320:420,t,q(w),col,38));
  if(t>q('nachtrainiert'))pp('ERST NACHTRAINIEREN, DANN FLIEGEN',W/2,930-20,t,q('wer das nicht'),WHITE,34);}
function k7Food(t){bg();const plate=(X,lab,col,food,at)=>{const a=popA(t,at);if(a.a<=0)return;x.save();x.globalAlpha=a.a;x.translate(X,500);x.scale(a.sc,a.sc);circ(0,0,170,'#E9EEF7',WHITE,6);circ(0,0,120,null,'#C9D0DE',4);food();x.restore();txt(lab,X,740,40,col,900);};
  plate(640,'PILOT 1','#F5C542',()=>{for(let i=0;i<6;i++){x.strokeStyle='#F5C542';x.lineWidth=10;x.beginPath();x.arc(0,0,30+i*12,i,i+2.5);x.stroke();}},q('unterschiedliches essen'));
  plate(1280,'PILOT 2',ORANGE,()=>{x.fillStyle=ORANGE;x.beginPath();x.ellipse(0,0,90,46,0.2,0,7);x.fill();for(let i=0;i<5;i++)line(-60+i*30,-30,-50+i*30,30,'#C96A2A',5);},q('unterschiedliches essen')+0.3);
  if(t>q('bleibt einer fit'))pp('EINER BLEIBT IMMER FIT',W/2,880,t,q('bleibt einer fit'),GREEN,42);}
function k7Walk(t){bg();ground();planeSide(W/2,620,1.15,{gear:1});const c0=S0;const u=((t-c0)*0.12)%1;const X=lerp(200,1720,u<0.5?u*2:2-u*2);
  const st=stick(X,GROUND,0.75,{mood:'think',walk:t*5,handR:[X+(u<0.5?60:-60),GROUND-200]});const lx=X+(u<0.5?60:-60),ly=GROUND-200;x.save();x.globalAlpha=0.4;x.fillStyle=YEL;x.beginPath();x.moveTo(lx,ly);x.lineTo(lx+(u<0.5?260:-260),ly-160);x.lineTo(lx+(u<0.5?260:-260),ly-40);x.closePath();x.fill();x.restore();
  pp('VOR JEDEM FLUG: RUNDGANG',W/2,170,t,S0,YEL,40);}
function k7Hangar(t){bg({},{top:'#0d1330'});for(let i=0;i<9;i++)line(60+i*230,110,60+i*230,880,'rgba(244,246,250,0.12)',6);ground(1,880);
  const k=eio(p(t,q('fast komplett'),q('fast komplett')+2));// Explosionsansicht
  const S=1.1,PX=W/2,PY=520;const R=[[-420,-230,-200,-90,-0.12],[-230,60,-60,-60,0.04],[60,230,60,-80,-0.05],[230,420,220,-40,0.1],[-130,130,0,190,0.0]];
  R.slice(0,4).forEach(([a,b,ox,oy,ro],i)=>{x.save();x.translate(PX+ox*k,PY+oy*k);x.rotate(ro*k);x.beginPath();if(i<4)x.rect(a*S,-300,(b-a)*S,i===4?0:600);else x.rect(-200*S,50*S,400*S,200);x.clip();planeSide(0,0,S,{gear:0});x.restore();});
  // Lupe
  if(t>q('jede schraube')){const u=(t-q('jede schraube'))*0.6;const lx=W/2+Math.cos(u)*420,ly=520+Math.sin(u*1.3)*180;circ(lx,ly,80,'rgba(156,200,240,0.18)',WHITE,8);line(lx+56,ly+56,lx+120,ly+120,WHITE,14);}
  pp('ALLE PAAR JAHRE: GROSSER CHECK',W/2,170,t,S0,YEL,40);pp('SCHRAUBE ✓',360,820,t,q('jede schraube'),GREEN,32);pp('KABEL ✓',W/2,820,t,q('jedes kabel'),GREEN,32);pp('RISS? ✓',1560,820,t,q('noch so kleine'),GREEN,32);}
function k7Radar(t){bg();radar(W/2,500,330,t,[[-0.5,-0.3,'LH 123'],[0.3,-0.55,'BA 22'],[0.45,0.3,'AF 9'],[-0.3,0.5,'EW 7']]);
  for(const [bx,by] of [[-0.5,-0.3],[0.3,-0.55],[0.45,0.3],[-0.3,0.5]])circ(W/2+bx*330,500+by*330,40,null,'rgba(124,242,176,0.45)',3);
  pp('FLUGLOTSEN: ABSTAND HALTEN',W/2,110+40,t,q('fluglotsen'),'#7CF2B0',40);}
function k7Tcas(t){bg();cloudLayer(t,60,800,1,0.4,3,4);const c0=q('kommen sich zwei');const k=p(t,c0-0.5,c0+1.5);const sep=eio(p(t,q('steigen'),q('steigen')+2.5));
  planeSide(lerp(200,760,k),480-sep*170,0.4,{eng:1,rot:-0.2*sep});x.save();x.translate(lerp(1720,1160,k),480+sep*170);x.scale(-1,1);planeSide(0,0,0.4,{eng:1,rot:-0.2*sep,tail:'#7A4FB0'});x.restore();
  if(t>q('steigen')){pp('STEIGEN!',lerp(200,760,k),300-sep*170,t,q('steigen'),GREEN,44);}if(t>q('sinken')){pp('SINKEN!',lerp(1720,1160,k),660+sep*170,t,q('sinken'),ORANGE,44);}
  pp('WARNSYSTEM AN BORD',W/2,150,t,q('ein warnsystem'),WHITE,38);if(t>q('automatisch'))pp('AUTOMATISCH ABGESTIMMT',W/2,880,t,q('automatisch'),YEL,38);}
// ===== K8 Lernen =====
function k8Invest(t){bg();bigTxt('JEDER UNFALL WIRD UNTERSUCHT.',W/2,200,t,q('jeder unfall'),YEL,70);const c0=q('zwei flugschreiber');
  if(t>c0){const a=popA(t,c0),b=popA(t,c0+0.25);x.save();x.globalAlpha=a.a;x.translate(620,540);x.scale(a.sc,a.sc);blackbox(0,0,1.3,'STIMMEN',t,1);x.restore();x.save();x.globalAlpha=b.a;x.translate(1300,540);x.scale(b.sc,b.sc);blackbox(0,0,1.3,'MESSWERTE',t,0);x.restore();}
  if(t>q('eigentlich orange'))pp('„BLACKBOX“ – EIGENTLICH ORANGE',W/2,820,t,q('eigentlich orange'),ORANGE,38);}
function k8World(t){bg();const rot=t*0.1;globe(W/2,540,300,rot);const c0=q('und dann wird');const k=p(t,c0,c0+3);
  if(k>0)for(let i=0;i<5;i++){const r=300+((t*0.5+i/5)%1)*400;x.save();x.globalAlpha=(1-((t*0.5+i/5)%1))*0.6;circ(W/2,540,r,null,GREEN,5);x.restore();}
  pp('URSACHE GEFUNDEN',W/2,160,t,q('bis sie die'),YEL,40);if(t>q('manchmal dauert'))pp('manchmal nach Jahren',W/2,240,t,q('manchmal dauert'),GREY,30);
  [['NEUE REGELN','neue regeln',300],['NEUE BAUTEILE','neue bauteile',540],['NEUES TRAINING','neues training',780]].forEach(([lab,w,Y])=>pp(lab,i0(w),Y,t,q(w),GREEN,36));}
function i0(w){return w==='neue bauteile'?1580:340;}
function k8Wind(t){bg();ground(1,860);const c0=q('fallwinde');for(let i=0;i<7;i++){const X=700+i*90;const ph=((t*0.9)+i*0.13)%1;arrow(X,200+ph*200,X,300+ph*200,1,`rgba(156,200,240,${1-ph})`,6);}
  planeSide(lerp(250,1500,p(t,S0,S0+12)),lerp(420,780,p(t,S0,S0+12)),0.38,{eng:1,gear:1,flap:1,rot:0.08});
  if(t>q('spezielle warnsysteme')){rr(1440,180,400,170,20);x.fillStyle='#06122e';x.fill();x.strokeStyle=Math.sin(t*8)>0?RED:ORANGE;x.lineWidth=7;x.stroke();txt('WINDSCHERUNG!',1640,265,36,RED,900);}
  pp('FALLWINDE BEI DER LANDUNG',420,180,t,c0,LBLUE,36);if(t>q('fast verschwunden'))pp('HEUTE: FAST VERSCHWUNDEN',W/2,930-20,t,q('fast verschwunden'),GREEN,40);}
function k8History(t){bg();const k=p(t,S0,S0+6);const Y=600;line(160,Y,1760,Y,'rgba(244,246,250,0.5)',5);
  const yrs=[[1903,'1903'],[1950,'1950'],[1990,'1990'],[2026,'HEUTE']];yrs.forEach(([yy,lab],i)=>{const X=160+i*533;line(X,Y-20,X,Y+20,WHITE,5);txt(lab,X,Y+60,30,i===3?YEL:GREY,900);});
  const X=lerp(160,1760,eio(k));planeSide(X,Y-140,lerp(0.25,0.5,k),{eng:1,win:k});
  // Wissen sammelt sich
  for(let i=0;i<Math.floor(k*18);i++){const px=160+i*90,py=Y-30-((i*37)%60);circ(px,py,7,YEL);}
  bigTxt('100+ JAHRE WISSEN IN JEDEM FLUG',W/2,200,t,q('über hundert jahren'),YEL,62);if(t>q('jeder fehler wird'))pp('DAMIT ER MÖGLICHST NIE WIEDER PASSIERT',W/2,850,t,q('jeder fehler wird'),GREEN,38);}
// ===== K9 Geräusche =====
function k9Intro(t){bg();const a=popA(t,q('dein kleiner übersetzer'));iconCircle(W/2-300,480,150,YEL,IC.sound,1,1);for(let i=0;i<3;i++){const ph=((t*0.8)+i/3)%1;x.save();x.globalAlpha=1-ph;circ(W/2-300,480,150+ph*160,null,YEL,4);x.restore();}
  arrow(W/2-100,480,W/2+60,480,p(t,q('dein kleiner übersetzer'),q('dein kleiner übersetzer')+0.4),WHITE,10);if(a.a>0){x.save();x.globalAlpha=a.a;x.translate(W/2+320,480);x.scale(a.sc,a.sc);rr(-170,-200,340,400,20);x.fillStyle='#E9EEF7';x.fill();txt('GERÄUSCH',0,-120,34,DARK,900);txt('→',0,-40,60,DARK,900);txt('BEDEUTUNG',0,40,34,DARK,900);x.restore();}
  pp('VIELE ÄNGSTE BEGINNEN MIT EINEM GERÄUSCH',W/2,170,t,q('viele ängste'),WHITE,36);}
function soundTag(s,X,Y,t,at,col=RED){const a=popA(t,at);if(a.a<=0)return;x.save();x.globalAlpha=a.a;x.translate(X,Y);x.rotate(-0.08);x.scale(a.sc,a.sc);rr(-200,-60,400,120,20);x.fillStyle=col;x.fill();txt(s,0,4,52,WHITE,900);x.restore();}
function k9Gear(t){bg();cloudLayer(t,80,840,1,0.4,1,4);const c0=q('dann ein dumpfer');const g=1-eio(p(t,q('rumpelt'),c0+0.3));planeSide(W/2,420,1.15,{eng:1,gear:g,rot:-0.06});
  soundTag('RUMPEL …',420,250,t,q('rumpelt'),ORANGE);soundTag('KLONK!',1500,250,t,c0,RED);if(t>q('das ist das fahrwerk'))pp('= FAHRWERK FÄHRT EIN ✓',W/2,830,t,q('das ist das fahrwerk'),GREEN,44);}
function k9Thrust(t){bg();const c0=q('werden die triebwerke');const k=p(t,c0,c0+1.5);
  for(let i=0;i<14;i++){const h=(60+70*Math.abs(Math.sin(t*9+i)))*lerp(1.6,0.6,k);rr(240+i*44,560-h,30,h*2,10);x.fillStyle=k>0.5?GREEN:ORANGE;x.fill();}
  iconCircle(240,780,80,WHITE,IC.eng);if(t>q('oh nein'))soundTag('„GEHEN SIE AUS?!“',560,230,t,q('oh nein'),RED);
  if(t>q('nein. die piloten'))pp('NUR WENIGER SCHUB ✓',1400,330,t,q('die piloten nehmen'),GREEN,40);
  if(t>q('wie wenn du')){car(1400,700,0.9,'#2E5AA8',t);pp('WIE VOM GAS GEHEN',1400,820,t,q('vom gas'),YEL,36);}}
function k9Flaps(t){bg();const c0=q('ein surren');const k=0.5+0.5*Math.sin((t-c0)*0.9);// Flügel von oben
  x.save();x.translate(W/2,560);x.fillStyle='#D5DCEA';x.strokeStyle=WHITE;x.lineWidth=7;x.beginPath();x.moveTo(-700,-60);x.lineTo(700,-120);x.lineTo(700,-20);x.lineTo(-700,60);x.closePath();x.fill();x.stroke();
  x.fillStyle='#9AA5BF';x.beginPath();x.moveTo(-500,52+10);x.lineTo(500,0);x.lineTo(500,0+80*k);x.lineTo(-500,52+10+80*k);x.closePath();x.fill();x.stroke();x.restore();
  soundTag('SSSURRR …',W/2,230,t,c0,ORANGE);if(t>q('das sind die landeklappen'))pp('= LANDEKLAPPEN ✓',W/2,840,t,q('das sind die landeklappen'),GREEN,44);}
function k9Bark(t){bg();const c0=q('ein komisches bellen');soundTag('WUFF! WUFF!',W/2,230,t,c0,ORANGE);
  // Hund durchgestrichen → Pumpe
  const dog=popA(t,q('fast wie ein hund'));if(dog.a>0){x.save();x.globalAlpha=dog.a*(t>q('das ist eine')?0.35:1);x.translate(600,560);x.scale(dog.sc,dog.sc);x.fillStyle='#C98A2A';x.beginPath();x.ellipse(0,0,120,60,0,0,7);x.fill();circ(120,-50,50,'#C98A2A');x.beginPath();x.ellipse(150,-90,16,34,0.4,0,7);x.fill();circ(140,-60,7,DARK);for(const lx of [-70,-30,40,80])line(lx,40,lx,110,'#C98A2A',16);x.restore();}
  if(t>q('das ist eine')){bigX(600,560,130,p(t,q('das ist eine'),q('das ist eine')+0.4));const a=popA(t,q('hydraulikpumpe'));x.save();x.globalAlpha=a.a;x.translate(1320,560);x.scale(a.sc,a.sc);rr(-160,-100,320,200,30);x.fillStyle='#3a4668';x.fill();x.strokeStyle=WHITE;x.lineWidth=6;x.stroke();
    x.save();x.rotate(t*5);for(let i=0;i<4;i++){x.rotate(Math.PI/2);rr(-8,-70,16,60,6);x.fillStyle=GREEN;x.fill();}x.restore();x.restore();pp('= HYDRAULIKPUMPE ✓',1320,770,t,q('hydraulikpumpe'),GREEN,40);}}
function k9Ding(t){cabinWall(t,{});const c0=q('und das ding-dong');const ring=Math.max(0,1-(t-c0)*1.5);seatbeltSign(W/2-300,240,t>q('anschnallzeichen'),1);
  x.save();x.translate(W/2+300,240);x.rotate(Math.sin(t*20)*0.2*ring);x.fillStyle=YEL;x.beginPath();x.moveTo(-50,30);x.quadraticCurveTo(-50,-60,0,-60);x.quadraticCurveTo(50,-60,50,30);x.closePath();x.fill();circ(0,40,12,YEL);x.restore();
  soundTag('DING-DONG',W/2+300,420,t,c0,LBLUE);if(t>q('kein alarm'))pp('KEIN ALARM ✓',W/2,560,t,q('kein alarm'),GREEN,44);}
function k9Crew(t){bg();ground();attendant(lerp(300,900,p(t,S0,S0+10)),t,1.1);pp('SCHAU DIR DIE CREW AN',W/2,170,t,q('ein guter trick'),YEL,44);if(t>q('die fliegen jeden'))pp('FLIEGEN JEDEN TAG',1450,360,t,q('die fliegen jeden'),WHITE,36);
  if(t>q('solange sie')){pp('ENTSPANNT = ALLES GUT ✓',1450,470,t,q('ist alles gut'),GREEN,40);}}
// ===== K10 Tipps =====
function k10Seats(t){bg();title('TRICK 1: ÜBER DEN FLÜGELN SITZEN',160,t,q('erstens'),YEL,52);const k=p(t,q('setz dich'),q('setz dich')+1);
  x.save();x.translate(W/2,610);x.rotate(-Math.PI/2);planeTop(0,0,13.5,0,'#2a3f7a');x.restore();
  for(let r=0;r<16;r++)for(let c2=0;c2<6;c2++){const X=W/2-138+c2*48+(c2>2?16:0),Y=350+r*32;const wing=r>=7&&r<=11;rr(X-18,Y-14,36,28,6);x.fillStyle=wing&&k>0?`rgba(63,191,127,${0.4+0.6*k})`:'#3a4668';x.fill();}
  if(t>q('schwerpunkt'))pp('SCHWERPUNKT = WENIGER WACKELN',1450,560,t,q('schwerpunkt'),GREEN,34);}
function k10Breath(t){bg(0,{green:0.3});title('TRICK 2: LANGSAM ATMEN',160,t,q('zweitens'),YEL,52);const c0=q('vier sekunden');const u=((t-c0)%10+10)%10;const inh=u<4;const r=inh?lerp(120,300,eio(u/4)):lerp(300,120,eio((u-4)/6));
  if(t>c0){circ(W/2,540,r,'rgba(63,191,127,0.25)',GREEN,8);txt(inh?'EIN':'AUS',W/2,520,64,WHITE,900);txt(inh?Math.ceil(4-u)+'':Math.ceil(10-u)+'',W/2,600,52,YEL,900);}
  pp('4 SEK. EIN · 6 SEK. AUS',W/2,900-0,t,c0,WHITE,40);if(t>q('auf ruhe'))pp('KÖRPER SCHALTET AUF RUHE',W/2,260,t,q('auf ruhe'),GREEN,36);}
function k10Crew(t){cabinWall(t,{});title('TRICK 3: SAG ES DER CREW',160,t,q('drittens'),YEL,52);sitter(560,900,1.1,{mood:'think'});
  const a=popA(t,q('ich hab ein bisschen'));if(a.a>0){x.save();x.globalAlpha=a.a;bubble(700,380,560,110,'„Ich hab ein bisschen Flugangst.“',{size:30});x.restore();}
  if(t>q('flugbegleiter kennen')){const st=stick(1400,900,1.0,{mood:'happy'});heartIcon(1400,320,1.2+0.1*Math.sin(t*5));}}
function k10Seminar(t){bg();ground();for(let i=0;i<5;i++)sitter(300+i*260,860,0.7,{mood:'happy',seatCol:'#2F8F7A'});rr(W/2-300,150,600,320,16);x.fillStyle='#E9EEF7';x.fill();planeSide(W/2,300,0.35,{});txt('SEMINAR GEGEN FLUGANGST',W/2,430,30,DARK,900);
  if(t>q('die helfen'))pp('HILFT SEHR VIELEN ✓',W/2,560,t,q('die helfen'),GREEN,40);}
function k10Sum(t){bg();title('ZUSAMMENGEFASST',140,t,q('lass uns'),YEL,56);
  const L=[['turbulenzen','Turbulenzen: locker gebaut dafür','turb'],['einem triebwerk','1 Triebwerk reicht – sogar Gleiten','eng'],['doppelt und dreifach','Alles doppelt und dreifach','check'],['zwei profis','2 Profis, Fluglotsen, Warnsysteme','pilot'],['aus jedem fehler','Lernt aus jedem Fehler','tip']];
  L.forEach(([w,lab,ic],i)=>{const at=q(w);const Y=270+i*130;const a=popA(t,at);if(a.a<=0)return;x.save();x.globalAlpha=a.a;iconCircle(520,Y,50,GREEN,IC[ic]);txt(lab,600,Y,42,WHITE,800,'left');x.restore();checkM(1500,Y,60,p(t,at+0.2,at+0.6));});}
function k10Scale(t){bg();const c1=q('dein gefühl sagt'),c2=q('die zahlen sagen');const tilt=lerp(0,-0.18,eio(p(t,c2,c2+1)))+lerp(0,0.18,eio(p(t,c1,c1+0.6)))*(1-eio(p(t,c2,c2+1)));
  x.save();x.translate(W/2,420);line(0,0,0,420,WHITE,10);x.rotate(tilt);line(-460,0,460,0,WHITE,10);
  for(const [sd,lab,col] of [[-1,'GEFÜHL',RED],[1,'ZAHLEN',GREEN]]){x.save();x.translate(sd*460,0);x.rotate(-tilt);line(0,0,-80,140,WHITE,4);line(0,0,80,140,WHITE,4);rr(-130,140,260,30,12);x.fillStyle=col;x.fill();txt(lab,0,210,36,col,900);x.restore();}x.restore();
  if(t>c1)pp('„GEFÄHRLICH!“',W/2-460,200,t,c1,RED,40);if(t>c2)pp('EINES DER SICHERSTEN VERKEHRSMITTEL',W/2+300,180,t,c2+0.3,GREEN,34);}
function k10Safe(t){bg();for(let L=0;L<2;L++)cloudLayer(t,40+L*60,760+L*80,1+L*0.3,0.5+L*0.3,L+2,5);const c1=q('es ist eher');const k=eio(p(t,c1,c1+1.2));
  x.save();x.translate(W/2,420);// Käfig → Tresor
  rr(-220,-200,440,400,30);x.fillStyle=`rgba(46,90,168,${k})`;x.fill();x.strokeStyle=k>0.5?YEL:WHITE;x.lineWidth=10;x.stroke();
  if(k<1)for(let i=1;i<6;i++){x.save();x.globalAlpha=1-k;line(-220+i*73,-200,-220+i*73,200,WHITE,8);x.restore();}
  if(k>0){x.save();x.globalAlpha=k;circ(0,0,90,null,WHITE,10);x.rotate(t);for(let i=0;i<3;i++){x.rotate(Math.PI*2/3);line(0,0,0,-80,WHITE,8);}x.restore();
    for(const sd of [-1,1]){x.save();x.globalAlpha=k;x.fillStyle='#E9EEF7';x.beginPath();x.moveTo(sd*220,-20);x.quadraticCurveTo(sd*420,-160-20*Math.sin(t*6),sd*520,-120);x.quadraticCurveTo(sd*420,-40,sd*220,60);x.closePath();x.fill();x.restore();}}
  x.restore();if(t<c1+0.3)strike('KÄFIG',W/2,800,90,t,q('kein käfig'),q('in dem du')+0.2,WHITE);else bigTxt('TRESOR ÜBER DEN WOLKEN',W/2,820,t,c1+0.4,YEL,70);}
function k10End(t){bg();const c0=q('hast du flugangst');title('HAST DU FLUGANGST?',170,t,c0,YEL,64);
  const b=(s,X,col,at)=>{const f=popA(t,at);if(f.a<=0)return;const pul=1+0.04*Math.sin(t*7+X);x.save();x.globalAlpha=f.a;x.translate(X,400);x.scale(f.sc*pul,f.sc*pul);rr(-320,-80,640,160,40);x.fillStyle=DARK;x.fill();x.strokeStyle=col;x.lineWidth=8;x.stroke();txt(s,0,4,40,col,900);x.restore();};
  b('JA, ICH',W/2-340,ORANGE,c0+0.3);b('JEMAND, DEN ICH KENNE',W/2+340,LBLUE,q('kennst du jemanden'));
  if(t>q('schreib es'))title('Schreib\'s in die Kommentare 👇',560,t,q('schreib es'),WHITE,44);
  if(t>q('und schick das')){sitter(760,900,0.8,{mood:'happy',seat:true});sitter(1160,900,0.8,{mood:'shock',shake:0.5,handL:[1240,800],handR:[1060,800]});pp('ARMLEHNEN-ZERQUETSCHER',1160,650,t,q('die armlehne'),RED,32);}}
function k10Bye(t){bg({},{top:'#2a1a40',mid:'#7a3a4a',bot:'#F2913D',stars:false});circ(W/2,700,200,'#F5C542');CLOUDCOL='#8a4a5e';for(let L=0;L<2;L++)cloudLayer(t,30+L*50,820+L*100,1+L*0.3,0.85,L+4,5);CLOUDCOL='#22346a';
  planeSide(lerp(-300,W+300,p(t,S0,S0+9)),lerp(420,260,p(t,S0,S0+9)),0.5,{eng:1,rot:-0.12,win:0.6});bigTxt('GUTE REISE ✈',W/2,200,t,q('gute reise'),WHITE,100);
  if(t>S0+2.2){const f=popA(t,S0+2.2);const pul=1+0.05*Math.sin(t*7);x.save();x.globalAlpha=f.a;x.translate(W/2,380);x.scale(f.sc*pul,f.sc*pul);rr(-260,-62,520,124,62);x.fillStyle=RED;x.fill();txt('ABONNIEREN',0,4,52,WHITE,900);x.restore();}}
// ===== Szenenliste: [Start-Stichwort, Szene] =====
const SCENELIST=[
 [0,k1Globe],['und trotzdem fühlt',k1Row],['schwitzige hände',k1Close],['wenn du das kennst',k1Calm],['dein gehirn macht',k1Brain],['in diesem video',k1Menu],['also schnall',k1Belt],
 ['fangen wir mit',k2Count],['bei acht davon',k2Dots],['über die letzten',k2Ratio],['stell dir vor',k2Time],['zum vergleich',k2Compare],['und zweitausendfünfundzwanzig war',k2Trend],['aber warum fühlt',k2Why],
 ['das liegt an',k3Control],['zweitens die nachrichten',k3News],['dein gehirn merkt',k3Brain],['und dann ist da',k3Tease],
 ['turbulenzen für viele',k4Cabin],['aber was passiert',k4Air],['ein flugzeug fliegt da',k4Boat],['und das absacken',k4Drop],['und jetzt das wichtigste',k4Wing],['keine turbulenz die',k4Scale],['das größte risiko',k4Belt],
 ['nächste große angst',k5Engine],['jedes verkehrsflugzeug mit',k5Check],['zweistrahlige jets',k5Ocean],['okay und was',k5Glide],['zweitausendeins passierte',k5Azores],['oder new york',k5Hudson],['flugzeuge sind so',k5Plans],
 ['und das ist das große',k6Secret],['ein verkehrsflugzeug hat',k6Hydraulic],['mehrere computer',k6Comp],['fallen trotzdem alle',k6Rat],['selbst die anzeigen',k6Cockpit],['damit ein flugzeug',k6Cheese],['und was ist mit blitzen',k6Lightning],
 ['aber technik ist',k7Cockpit],['zweimal im jahr',k7Sim],['viele fluggesellschaften lassen',k7Food],['vor jedem flug',k7Walk],['und alle paar jahre',k7Hangar],['am boden passen',k7Radar],['und falls doch',k7Tcas],
 ['und hier kommt vielleicht',k8Invest],['nach einem unfall',k8World],['ein beispiel früher',k8Wind],['jedes flugzeug in das',k8History],
 ['jetzt mal ganz',k9Intro],['kurz nach dem start',k9Gear],['ein zwei minuten',k9Thrust],['ein surren',k9Flaps],['ein komisches bellen',k9Bark],['und das ding-dong',k9Ding],['ein guter trick',k9Crew],
 ['und hier noch drei',k10Seats],['zweitens atme',k10Breath],['drittens sag',k10Crew],['und wenn die angst',k10Seminar],['lass uns zusammenfassen',k10Sum],['dein gefühl sagt',k10Scale],['das flugzeug ist kein',k10Safe],['hast du flugangst',k10End],['gute reise',k10Bye],
];
