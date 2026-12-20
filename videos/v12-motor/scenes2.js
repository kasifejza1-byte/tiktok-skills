// Kapitel 5–8 + Szenenliste
const I6OFF=[0,0,0,2*PI,2*PI,2*PI];
// ===== K5 Zwölf Zylinder im V =====
function k5Inline(t){bgBP();const c0=q('sechs zylinder'),c1=q('reihensechszylinder');const cr=(t-S0)*2.0;
  const k=eio(p(t,c0-0.2,c0+1.6));x.save();x.beginPath();x.rect(0,0,lerp(380,1600,k),H);x.clip();inline6(W/2,800,0.9,cr,{phOff:I6OFF,nums:true});x.restore();
  bigTxt('REIHENSECHSZYLINDER',W/2,250,t,c1,YEL,80);pp('6 IN EINER REIHE',W/2,370,t,c0+0.4,WHITE,32);}
function k5V(t){bgBP();const c0=q('zweite reihe'),c1=q('schräg'),c2=q('daher der name'),c3=q('sechzig grad');const cr=(t-S0)*2.0,s=1.0,Y=900;
  const ap=eio(p(t,c0-0.2,c0+0.8)),k=eio(p(t,c1,c1+1.6)),A=PI/6*k;
  const XL=W/2-280*(1-k)*ap,XR=W/2+280*(1-k);
  if(ap>0){x.save();x.globalAlpha=ap;x.translate((1-ap)*400,0);cylinder(XR,Y,s,A,cr,cr-A,{headCol:'#5a2430'});x.restore();}
  cylinder(XL,Y,s,-A,cr,cr+A,{headCol:'#24405a'});
  pp('REIHE 1',XL-(ap>0?0:0)-260*(1-k)-120,250,t,S0+0.3,INT,30);if(ap>0)pp('REIHE 2',XR+260*(1-k)+120,250,t,c0,EXH,30);
  if(t>c1+1.2){const kk=p(t,c1+1.2,c1+1.8);for(const sd of [-1,1]){const L=560*kk;line(W/2,Y,W/2+Math.sin(sd*A)*L,Y-Math.cos(sd*A)*L,YEL,8);}}
  bigTxt('V12',300,330,t,c2,YEL,150);pp('12 ZYLINDER IN V-FORM',300,470,t,c2+0.8,WHITE,30);
  if(t>c3){const kk=p(t,c3,c3+0.6);x.strokeStyle=YEL;x.lineWidth=8;x.beginPath();x.arc(W/2,Y,330,-PI/2-PI/6*kk,-PI/2+PI/6*kk);x.stroke();bigTxt('60°',1500,330,t,c3,YEL,130);}}
function v12Shaft(X,Y,s,cr,t,a=1){x.save();x.globalAlpha*=a;x.translate(X,Y);x.scale(s,s);const th=[0,120,240,240,120,0].map(d=>d*PI/180),gap=110,x0=-2.5*gap;
  line(x0-90,0,-x0+90,0,METAL,20);
  for(let i=0;i<6;i++){const cx=x0+i*gap,py=-Math.cos(cr+th[i])*45;rr(cx-22,Math.min(0,py)-10,44,Math.abs(py)+20,8);x.fillStyle=METAL2;x.fill();
    for(const [o,col] of [[-12,INT],[12,EXH]]){const top=py-190;line(cx+o,py,cx+o*2.2,top,col,9);rr(cx+o*2.2-17,top-30,34,30,6);x.fillStyle=col;x.fill();}circ(cx,py,11,'#14224a',WHITE,3);}
  x.restore();}
function k5Shared(t){bgBP();const c0=q('einzige kurbelwelle'),c1=q('sechs zapfen'),c2=q('zwei pleuelstangen'),c3=q('eine von links');const cr=(t-S0)*2.0;
  vPair(560,880,0.95,cr);label('1 KURBELWELLE FÜR BEIDE',600,880,560,180,t,c0,YEL,32);
  const a=p(t,c1-0.3,c1+0.2);if(a>0)v12Shaft(1400,700,1.0,cr,t,a);
  pp('6 ZAPFEN',1400,260,t,c1,WHITE,32);pp('JE 2 PLEUEL PRO ZAPFEN',1400,850,t,c2,YEL,30);
  if(t>c3){pp('LINKS',1220,380,t,c3,INT,26);pp('RECHTS',1580,380,t,c3+0.5,EXH,26);}}
function k5Cams(t){bgBP();const c0=q('einlassventile'),c1=q('auslassventile'),c2=q('vier nockenwellen'),c3=q('achtundvierzig ventile'),c4=q('bruchteil');
  const X=620,Y=800,s=1.05,a=(t-S0)*1.5;blockFront(X,Y,s,0,{label:'V12'});
  for(const sd of [-1,1]){const cx=X+sd*270*s,cy=Y-295*s,ang=sd*0.52;for(const [o,col,at] of [[-45,INT,c0],[45,EXH,c1]]){const px=cx+Math.cos(ang)*o*s,py=cy+Math.sin(ang)*o*s;const v=p(t,at-0.2,at+0.2);if(v<=0)continue;
      x.save();x.globalAlpha=v;x.translate(px,py);x.rotate(a);x.fillStyle=col;x.beginPath();x.ellipse(0,-6,24,32,0,0,TAU);x.fill();circ(0,0,10,'#14224a',WHITE,3);x.restore();}}
  pp('EINLASS-NOCKENWELLE',360,200,t,c0,INT,28);pp('AUSLASS-NOCKENWELLE',880,200,t,c1,EXH,28);
  const b1=popA(t,c2);box(1480,380,420,200,'4','NOCKENWELLEN',YEL,b1.a,b1.sc);const b2=popA(t,c3);box(1480,640,420,200,'48','VENTILE',YEL,b2.a,b2.sc);
  pp('BIS AUF DIE MILLISEKUNDE GENAU',1480,850,t,c4,WHITE,28);}
function k5Sum(t){bgBP();const c0=q('zwei sechszylinder'),c1=q('eine kurbelwelle');const cr=(t-S0)*2.0;
  const a1=popA(t,c0),a2=popA(t,c0+0.4);x.save();x.globalAlpha=a1.a;inline6(480,420,0.42,cr,{phOff:I6OFF});x.restore();x.save();x.globalAlpha=a2.a;inline6(480,780,0.42,cr,{phOff:I6OFF});x.restore();
  bigTxt('+',480,600,t,c0+0.3,WHITE,90);txt('6',140,350,60,a1.a>0?YEL:'rgba(0,0,0,0)',900);txt('6',140,710,60,a2.a>0?YEL:'rgba(0,0,0,0)',900);
  if(t>c0+0.8){arrow(820,600,1000,600,p(t,c0+0.8,c0+1.2),YEL,10);const b=popA(t,c0+1.0);x.save();x.globalAlpha=b.a;blockFront(1420,760,0.85,0,{label:'V12'});x.restore();}
  pp('1 GEMEINSAME KURBELWELLE',1420,880,t,c1,GREEN,32);}
// ===== K6 Warum so ruhig =====
function k6Intro(t){bgBP();const c0=q('erinnerst du');bigTxt('WARUM SO RUHIG?',W/2,230,t,S0+0.3,YEL,96);blockFront(W/2,840,0.9,0);coinEdge(W/2,840-150*0.9-2,1.1);
  pp('JEDER ZYLINDER: 1 ZÜNDUNG PRO 2 UMDREHUNGEN',W/2,400,t,q('zündet nur'),WHITE,32);if(t<c0)return;}
function k6Dial(t){bgBP();const c0=q('siebenhundertzwanzig'),c1=q('bei zwölf'),c2=q('alle sechzig');const ang=(t-S0)*1.6;crankDial(480,500,250,ang,{lab:'KURBELWELLE'});
  const X0=880,X1=1800,Y=420;const u=((ang%(4*PI))+4*PI)%(4*PI)/(4*PI);line(X0,Y,X1,Y,'rgba(244,246,250,0.4)',6);
  txt('0°',X0,Y+50,26,GREY,800);txt('360°',(X0+X1)/2,Y+50,26,GREY,800);txt('720°',X1,Y+50,26,GREY,800);
  const sh=p(t,c1-0.2,c1+0.3);for(let i=0;i<12;i++){const X=lerp(X0,X1,i/12);line(X,Y-18,X,Y+18,WHITE,4);if(sh>0){const d=((u*12-i)%12+12)%12;const f=d<1?1-d:0;x.save();x.globalAlpha=sh;circ(X,Y-60,14+f*16,f>0.05?FIRE:'#3a4670');x.restore();}}
  const CX=lerp(X0,X1,u);line(CX,Y-100,CX,Y+30,YEL,6);
  const a=popA(t,c0);box(1340,220,460,150,'720°','= 2 UMDREHUNGEN',WHITE,a.a,a.sc);
  const b=popA(t,c2);if(b.a>0){x.save();x.globalAlpha=b.a;txt('720° ÷ 12 = 60°',1340,640,84,YEL,900);x.restore();}pp('ALLE 60° EINE ZÜNDUNG',1340,780,t,c2+0.5,FIRE,32);}
function k6Overlap(t){bgBP();const c0=q('hundertachtzig'),c1=q('mehrere kolben'),c2=q('nie eine pause'),c3=q('gleichmäßiger strom');
  const X0=330,X1=1700,Y0=200,RH=40,cur=((t-S0)*90)%720;const xs=d=>lerp(X0,X1,d/720);const rev=p(t,S0,S0+1.5);
  for(let i=0;i<12;i++){const y=Y0+i*RH;txt(String(i+1),X0-40,y+RH/2,22,GREY,800);const st=i*60;const segs=st+180>720?[[st,720],[0,st+180-720]]:[[st,st+180]];
    for(const [a,b] of segs){const w=(xs(b)-xs(a))*rev;rr(xs(a),y+6,Math.max(1,w),RH-12,8);const on=(cur>=a&&cur<b);x.fillStyle=on?FIRE:'rgba(242,145,61,0.35)';x.fill();}}
  line(xs(cur),Y0-20,xs(cur),Y0+12*RH+10,YEL,5);
  let n=0;for(let i=0;i<12;i++){const st=i*60;const d=((cur-st)%720+720)%720;if(d<180)n++;}
  pp('ARBEITSTAKT ≈ 180°',560,800,t,c0,FIRE,30);pp('IMMER '+n+' GLEICHZEITIG',1060,800,t,c1,YEL,30);pp('NIE EINE PAUSE',1520,800,t,c2,GREEN,30);
  pp('KRAFT WIE EIN STROM',W/2,890,t,c3,GREEN,30);}
function k6Torque(t){bgBP();const c0=q('vierzylinder'),c1=q('lücken'),c2=q('vibration');
  torquePlot(W/2,330,1400,270,12,p(t,S0,S0+1.6),GREEN,'V12: KRAFT FAST GLEICHMÄSSIG',{});
  if(t>c0-0.2){x.save();x.globalAlpha=p(t,c0-0.2,c0+0.2);if(t>c2)x.translate(Math.sin(t*50)*6,Math.cos(t*43)*4);torquePlot(W/2,680,1400,270,4,p(t,c0,c0+1.6),RED,'VIERZYLINDER: ZÜNDET ALLE 180°',{});x.restore();}
  pp('LÜCKEN',1450,760,t,c1,RED,32);pp('= VIBRATION',1450,850,t,c2,RED,32);}
function k6Balance(t){bgBP();const c0=q('perfekt ausgewuchtet'),c1=q('heben sich'),c2=q('besteht aus zwei');const cr=(t-S0)*2.0,X=W/2,Y=780,s=0.85;inline6(X,Y,s,cr,{phOff:I6OFF});
  const th=[0,240,120,120,240,0].map(d=>d*PI/180);let sum=0;const ka=p(t,c1-0.5,c1);
  for(let i=0;i<6;i++){const cx=X+(-2.5+i)*170*s,f=Math.cos(2*(cr+th[i]))*0.3+Math.cos(cr+th[i]);sum+=f;if(ka>0){x.save();x.globalAlpha=ka;arrowD(cx,400,cx,400-f*50,f>0?INT:EXH,8);x.restore();}}
  bigTxt('PERFEKT AUSGEWUCHTET',W/2,190,t,c0,GREEN,80);pp('KRÄFTE HEBEN SICH AUF',W/2,880,t,c1,WHITE,32);if(t>c1)pp('SUMME ≈ 0',1650,400,t,c1+0.6,GREEN,32);
  pp('V12 = 2 × DIESER MOTOR',260,400,t,c2,YEL,28);}
function k6Coin(t){bgBP();const c0=q('münze');const cf=c0+1.0;const L=520,R=1400,Y=800,s=0.8;
  const sh=TT;blockFront(L,Y,s,1.0,{label:'4 ZYL.',headCol:'#555f7a'});const ox=Math.sin(sh*55)*8,oy=Math.cos(sh*47)*5;coinEdge(L+ox+(t>cf?60*eio(p(t,cf,cf+0.5)):0),Y-150*s+oy+(t>cf?5:0),1.1,eio(p(t,cf,cf+0.45)));
  blockFront(R,Y,s,0.02,{label:'V12'});coinEdge(R,Y-150*s-2,1.1);
  if(t>cf+0.4)bigX(L+300,360,60,p(t,cf+0.4,cf+0.8));if(t>cf+0.6)checkM(R+300,360,110,p(t,cf+0.6,cf+1.0));
  pp('VIERZYLINDER',L,250,t,S0+0.2,RED,32);pp('V12',R,250,t,S0+0.4,GREEN,32);pp('MÜNZE BLEIBT STEHEN',R,900,t,cf+0.8,GREEN,30);}
// ===== K7 Der Sound =====
function k7Sound(t){bgBP();const c0=q('formel-eins-wagen'),c1=q('so hell');const X=560,Y=780;blockFront(X,Y,0.9,0.02);sparks12(X,Y,0.9,t);
  for(let i=0;i<6;i++){const ph=((t*0.9)+i/6)%1;x.save();x.globalAlpha=(1-ph)*0.8;x.strokeStyle=YEL;x.lineWidth=8;x.beginPath();x.arc(X+250,Y-200,80+ph*700,-0.5,0.5);x.stroke();x.restore();}
  bigTxt('DIESER KLANG',1380,300,t,S0+0.3,YEL,96);pp('HELL WIE EIN SCHREI',1380,470,t,c1,WHITE,34);pp('WIE FORMEL 1 IN DEN 90ERN',1380,580,t,c0,WHITE,34);}
function k7Math(t){bgBP();const R=[['8.000 UMDREHUNGEN / MIN',q('achttausend'),WHITE,64],['× 6 ZÜNDUNGEN PRO UMDREHUNG',q('sechs zylinder'),WHITE,64],['= 48.000 ZÜNDUNGEN / MIN',q('achtundvierzigtausend'),FIRE,70],['= 800 PRO SEKUNDE',q('achthundert pro'),YEL,96]];
  R.forEach(([s,at,col,sz],i)=>bigTxt(s,W/2,230+i*165,t,at,col,sz));if(t>q('achthundert pro'))line(560,640,1360,640,'rgba(244,246,250,0.4)',4);}
function k7Pops(t){bgBP();const c0=q('kleiner knall'),c1=q('achthundert knalle'),c2=q('hohen ton');const rate=lerp(3,90,eio(p(t,c1,c2+0.3)));
  const a=p(t,S0,S0+0.4);x.save();x.globalAlpha=a;popWave(W/2,480,1500,400,rate,1,rate>40?YEL:FIRE,t);x.restore();
  pp('1 ZÜNDUNG = 1 KNALL',600,800,t,c0,FIRE,32);pp('800 PRO SEKUNDE = 1 HOHER TON',1300,800,t,c2,YEL,32);}
function k7Compare(t){bgBP();const c0=q('ein drittel'),c1=q('tiefer'),c2=q('musik');
  const a=p(t,S0,S0+0.4);x.save();x.globalAlpha=a;popWave(W/2,320,1500,260,22,1,RED,t);txt('VIERZYLINDER · ≈ 267 KNALLE / SEK.',W/2-720,220,28,RED,900,'left');x.restore();
  x.save();x.globalAlpha=a;popWave(W/2,680,1500,260,66,1,GREEN,t);txt('V12 · 800 KNALLE / SEK.',W/2-720,580,28,GREEN,900,'left');x.restore();
  pp('NUR 1/3',1560,220,t,c0,RED,30);pp('TIEFER + BRUMMIGER',1300,220,t,c1,RED,26);pp('FAST SCHON MUSIK',W/2,880,t,c2,YEL,36);}
// ===== K8 Wo er steckt =====
function k8Ferrari(t){bgBP();const c0=q('ferrari'),c1=q('sechseinhalb'),c2=q('achthundert ps');supercar(700,820,1.3,RED);pp('FERRARI',700,420,t,c0,WHITE,40);
  const a=popA(t,c1);box(1480,360,420,200,'6,5 L','HUBRAUM',YEL,a.a,a.sc);const b=popA(t,c2);box(1480,640,420,200,'800 PS','RUND',YEL,b.a,b.sc);}
function k8Brands(t){bgBP();const C=[[q('lamborghini'),'LAMBORGHINI','#E8B923'],[q('aston martin'),'ASTON MARTIN','#2F6B4F'],[q('rolls-royce'),'ROLLS-ROYCE','#3a3f52']];
  C.forEach(([at,s,col],i)=>{const X=380+i*580,a=popA(t,at-0.1);if(a.a<=0)return;x.save();x.globalAlpha=a.a;supercar(X,760,0.7,col);x.restore();pp(s,X,480,t,at,WHITE,32);});
  pp('FAST LAUTLOS',1540,860,t,q('fast lautlos'),GREEN,30);}
function k8Plane(t){bgBP();const c0=q('berühmte'),c1=q('zweiten weltkrieg'),c2=q('mit einem');for(let i=0;i<4;i++)puffy(((i*560-t*90)%2400+2400)%2400-240,300+i*90,0.8,0.5);
  propPlane(lerp(500,1300,p(t,S0,S0+12)),560+Math.sin(t*1.2)*20,1.3,t);
  pp('FLUGZEUGE',W/2,180,t,S0+0.3,WHITE,34);pp('SPITFIRE',420,820,t,c0,WHITE,34);pp('2. WELTKRIEG',W/2,820,t,c1,GREY,34);pp('MIT V12-MOTOR',1500,820,t,c2,YEL,34);}
function k8Cons(t){bgBP();const C=[['SCHWER',q('schwer')],['GROSS',q('groß')],['TEUER',q('teuer')],['VIEL BENZIN',q('viel benzin')]];
  bigTxt('NACHTEILE',W/2,200,t,S0+0.3,RED,90);C.forEach(([s,at],i)=>pp(s,330+i*420,380,t,at,RED,40));
  pp('TURBO',700,600,t,q('turbo'),WHITE,40);pp('ELEKTRO',1220,600,t,q('elektro'),GREEN,40);bigTxt('DIE LETZTEN JAHRE?',W/2,800,t,q('letzten jahre'),YEL,70);}
function k8Sum(t){bgBP();const C=[['12 ZYLINDER',q('zwölf zylinder')],['2 REIHEN IM V',q('zwei reihen')],['1 KURBELWELLE',q('eine kurbelwelle')],['ALLE 60° EINE ZÜNDUNG',q('alle sechzig')]];
  C.forEach(([s,at],i)=>{const y=230+i*120;checkM(180,y,70,p(t,at,at+0.4));const a=popA(t,at);if(a.a>0){x.save();x.globalAlpha=a.a;txt(s,250,y,52,WHITE,900,'left');x.restore();}});
  vPair(1450,880,0.95,(t-S0)*2.2);pp('SEIDENWEICH',420,780,t,q('seidenweich'),GREEN,36);pp('KLINGT WIE KEIN ANDERER',520,880,t,q('wie kein'),YEL,32);}
function k8Ask(t){bgBP();const c0=q("schreib's");bigTxt('WELCHEN MOTOR ALS NÄCHSTES?',W/2,230,t,S0+0.2,YEL,76);
  ['BOXER?','WANKEL?','ELEKTRO?','DIESEL?'].forEach((s,i)=>pp(s,420+i*360,470,t,S0+0.6+i*0.25,WHITE,40));
  const a=popA(t,c0);if(a.a>0){x.save();x.globalAlpha=a.a;x.translate(W/2,700);x.scale(a.sc,a.sc);bubble(0,0,900,130,"SCHREIB'S IN DIE KOMMENTARE",{size:44});x.restore();}}
const SCENELIST=[[0,k1Hero],['und trotzdem läuft',k1Coin],['das ist ein',k1Name],['aber wie funktioniert',k1Ask],['in diesem video',k1Road],
 ['stell dir eine',k2Can],['in ihm steckt',k2Parts],['wichtig ist nur',k2Only],['die ganze kraft',k2Power],
 ['damit das funktioniert',k3Intro],['erster takt',k3Strokes],['merk dir eine',k3One],
 ['aber ein auto',k4Wheel],['sie funktioniert wie',k4Bike],['eine volle umdrehung',k4Rev],['und jetzt stell',k4Speed],['gleichzeitig müssen',k4Cam],
 ['jetzt bauen wir',k5Inline],['dann nehmen wir',k5V],['das geniale',k5Shared],['oben auf jeder',k5Cams],['ein v-zwölf ist also',k5Sum],
 ['und jetzt kommt',k6Intro],['zwei umdrehungen sind',k6Dial],['und weil ein',k6Overlap],['zum vergleich',k6Torque],['dazu kommt noch',k6Balance],['genau darum kann',k6Coin],
 ['und dann ist',k7Sound],['das liegt an',k7Math],['jede zündung ist',k7Pops],['ein vierzylinder schafft',k7Compare],
 ['wo findest du',k8Ferrari],['bei lamborghini',k8Brands],['früher steckte er',k8Plane],['aber der v-zwölf',k8Cons],['also kurz zusammengefasst',k8Sum],['welchen motor soll',k8Ask]];
