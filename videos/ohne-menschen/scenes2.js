// Kapitel 6–10 + Szenenliste
// ===== K6 10–50 Jahre =====
function k6House(t){const c0=q('zehn bis fünfzig'),c1=q('ein kaputter dachziegel'),c2=q('regen läuft'),c3=q('schimmel und pilze'),c4=q('irgendwann bricht'),c5=q('jedes zimmer');
  bg(0,{top:'#2a3550',mid:'#3a4868',bot:'#4a5878',stars:false});ground();
  for(let i=0;i<40;i++){const ph=(t*1.3+i/40)%1;line((i*53)%W,ph*900,(i*53)%W-6,ph*900+26,'rgba(156,200,240,0.5)',3);}
  house(W/2,GROUND,1.5,{hole:p(t,c1,c1+0.5),rain:t>c2,mold:p(t,c3,c3+2),collapse:eio(p(t,c4,c4+1.5))},t);
  pp('WASSER = FEIND NR. 1',W/2,170,t,q('es ist wasser'),LBLUE,34);pp('1 KAPUTTER ZIEGEL',1550,330,t,c1+0.3,YEL,30);pp('SCHIMMEL & PILZE',360,330,t,c3,'#8BC34A',30);if(t>c4)pp('DACH BRICHT EIN',1550,420,t,c4+0.6,RED,30);}
function k6Pripyat(t){const c0=q('wie schnell'),c1=q('vor rund vierzig'),c2=q('bäume aus den dächern'),c3=q('birken stehen'),c4=q('straßen sind'),c5=q('obwohl die häuser');
  bg(0,{top:'#3a5a7a',mid:'#5a7a9a',bot:'#7a9aba',stars:false});x.fillStyle='#3a5a3a';x.fillRect(0,840,W,300);
  const inside=t>c3&&t<c4;
  if(!inside){for(let i=0;i<4;i++)tower2(260+i*460,860,320,500-i%2*80,{lit:0,broken:0.4,green:0.3+0.7*p(t,c2,c2+3),seed:i+40,col:'#6a7088'});
    if(t>c4)for(let i=0;i<9;i++)tree(60+i*230,930,0.55+0.2*rnd(i),i%3?'round':'birch',p(t,c4+i*0.1,c4+i*0.1+1.2));}
  else{x.fillStyle='#4a5068';x.fillRect(0,0,W,H);x.fillStyle='#5a3a2a';x.fillRect(0,820,W,300);rr(1200,260,420,300,10);x.fillStyle='#9CC8F0';x.fill();x.strokeStyle='#2a2f3e';x.lineWidth=10;x.stroke();
    x.fillStyle='#6b4a3a';x.fillRect(300,640,420,180);tree(W/2,840,1.3,'birch',p(t,c3,c3+1.5));}
  const a=popA(t,c1);if(a.a>0&&t<c3)box(W/2,250,620,150,'1986 → HEUTE','≈ 40 JAHRE VERLASSEN',YEL,a.a,a.sc);
  if(inside)pp('BIRKE IM WOHNZIMMER',W/2,200,t,c3+0.3,GREENC,34);if(t>c5)pp('TROTZ BETON',W/2,200,t,c5,YEL,34);}
function k6City(t){const c0=q('in unseren städten'),c1=q('rehe laufen'),c2=q('falken nisten'),c3=q('kletterpflanzen');bg(0,DAY);
  const g=p(t,c0,c3+2);for(let i=0;i<6;i++)tower2(180+i*310,GROUND,220,380+((i*97)%240),{lit:0,green:Math.max(0.2,p(t,c3,c3+2.5)),broken:0.2,seed:i+60});
  x.fillStyle='#2E6B48';x.fillRect(0,GROUND,W,200);for(let i=0;i<14;i++)bush(60+i*140,GROUND+20,0.8+0.4*rnd(i)*g,i%2?GREENC:DLEAF);
  if(t>c1-0.3){const k=p(t,c1-0.3,c1+4);deer(lerp(-150,900,k),GROUND+40,0.8,{t,walk:1});deer(lerp(-350,700,k),GROUND+60,0.6,{t:t+0.4,walk:1});}
  if(t>c2-0.2){const k=eo(p(t,c2-0.2,c2+1));x.save();x.translate(lerp(1900,1430,k),lerp(150,330,k));x.scale(1.4,1.4);bird2(0,0,1.6,t*0.6,'#C9B48A');x.restore();pp('FALKE',1430,250,t,c2+0.6,YEL,28);}
  pp('GÄRTEN → WILDNIS',480,190,t,q('aus gärten'),GREENC,30);pp('PARKS → WÄLDER',1440,190,t,q('aus parks'),GREENC,30);}
function k6Car(t){const c0=q('die autos auf'),c1=q('die reifen platt'),c2=q('von mäusen'),c3=q('nach fünfzig jahren');bg(0,{top:'#3a5a7a',mid:'#5a7a9a',bot:'#7a9aba',stars:false});ground();
  const r=p(t,c0,c0+2);const col=`rgb(${Math.round(lerp(229,150,r))},${Math.round(lerp(72,80,r))},${Math.round(lerp(77,40,r))})`;
  const flat=p(t,c1,c1+0.6)*24;x.save();x.translate(0,flat);car(W/2,GROUND+40,1.6,col,0);x.restore();
  for(let i=0;i<10;i++){if(rnd(i)>r)continue;x.fillStyle='rgba(120,60,20,0.6)';x.beginPath();x.arc(W/2-250+rnd(i+2)*500,GROUND-130+rnd(i+4)*90+flat,10+rnd(i)*16,0,7);x.fill();}
  for(let i=0;i<6;i++)grassTuft(W/2-320+i*130,GROUND+4,1.4*r+0.2);
  if(t>c2-0.2){const k=p(t,c2-0.2,c2+0.6);x.save();x.globalAlpha=k;rat(W/2+40,GROUND-120+flat,0.5,t);x.restore();}
  pp('VERROSTET',460,260,t,q('verrostet'),RUST,32);pp('PLATT',W/2,260,t,c1,WHITE,32);pp('ZERFRESSEN',1460,260,t,c2,WHITE,32);
  if(t>c3){x.save();x.globalAlpha=p(t,c3,c3+0.5);x.fillStyle='rgba(6,10,25,0.75)';x.fillRect(0,0,W,H);x.restore();title('DEINE STRASSE?',480,t,c3+0.2,YEL,96);}}
// ===== K7 100 Jahre =====
function k7Skeleton(t){const c0=q('hundert jahre jetzt'),c1=q('skelett aus stahl'),c2=q('rost');bg(0,NIGHT);ground();
  const xr=p(t,c1-0.3,c1+0.5);const rr0=p(t,c2,c2+3);
  x.save();x.globalAlpha=1-xr*0.7;tower2(W/2,GROUND,420,680,{lit:0,seed:70});x.restore();
  if(xr>0){x.save();x.globalAlpha=xr;const col=rr0>0.3?RUST:LBLUE;for(let i=0;i<=5;i++)line(W/2-210+i*84,GROUND,W/2-210+i*84,GROUND-680,col,6);for(let j=0;j<=10;j++)line(W/2-210,GROUND-j*68,W/2+210,GROUND-j*68,col,6);
    for(let j=0;j<10;j++)line(W/2-210,GROUND-j*68,W/2-126,GROUND-(j+1)*68,col,3);x.restore();}
  pp('STAHL-SKELETT',360,300,t,c1,LBLUE,32);if(t>c2)pp('FEIND: ROST',1560,300,t,c2,RUST,36);}
function k7Paint(t){const c0=q('solange menschen'),c1=q('ohne uns frisst');bg();ground();
  const k=p(t,c1,c1+4);const yrs=Math.round(100*k);
  line(560,240,560,GROUND,RUST,40);x.save();x.globalAlpha=1-p(t,c1-0.5,c1);stick(720,GROUND,0.8,{handL:[600,560+Math.sin(t*6)*40],mood:'happy'});rr(560,540+Math.sin(t*6)*40,40,30,4);x.fillStyle=RED;x.fill();x.restore();
  pp('STREICHEN',720,250,t,q('gestrichen'),WHITE,28);pp('PRÜFEN',720,320,t,q('geprüft'),WHITE,28);pp('REPARIEREN',720,390,t,q('repariert'),WHITE,28);
  if(t>c1-0.3){x.save();x.globalAlpha=p(t,c1-0.3,c1);rr(1150,260,300,600,20);x.fillStyle='#8C96AD';x.fill();x.strokeStyle=WHITE;x.lineWidth=5;x.stroke();x.fillStyle=RUST;x.fillRect(1150,260,300*k*0.7,600);
    for(let i=0;i<10;i++){if(rnd(i)>k)continue;x.fillStyle='#7a3a1a';x.beginPath();x.arc(1150+rnd(i+1)*300*k*0.7,300+rnd(i+2)*540,8+rnd(i)*12,0,7);x.fill();}
    txt(`${yrs} JAHRE`,1300,200,48,YEL,900);arrow(1150,900,1150+300*k*0.7,900,1,RUST,6);x.restore();}}
function k7Bridge(t){const c0=q('bei vielen stahlbrücken'),c1=q('bolzen und seile'),c2=q('stürzt in den fluss');bg(0,NIGHT);water(820,t,'#2C6FB8',10);
  const snap=p(t,c1-0.2,c1+1.2),fall=p(t,c2-0.4,c2+1.2);bridge(160,1760,640,t,{rust:1,snap,fall});
  if(fall>0.7){const s=p(fall,0.7,1);for(let i=0;i<10;i++){x.save();x.globalAlpha=1-s;circ(600+i*80,820-s*120*rnd(i),20+30*s,WHITE);x.restore();}}
  pp('EINE NACH DER ANDEREN',W/2,200,t,q('eine nach der anderen'),RED,34);}
function k7Tower(t){const c0=q('bei hochhäusern'),c1=q('wind und regen'),c2=q('platzt ab'),c3=q('fachleute schätzen'),c4=q('stehen die meisten');bg(0,NIGHT);ground();
  const br=p(t,c0+0.5,c0+2),fall=eio(p(t,c4,c4+1.5));
  x.save();x.translate(W/2,GROUND);x.rotate(fall*0.35);x.translate(-W/2,-GROUND);x.globalAlpha=1-fall*0.8;tower2(W/2,GROUND,380,700-fall*200,{lit:0,broken:br,rust:p(t,c1,c2+1),seed:80});x.restore();
  for(let i=0;i<8;i++){const st=c0+0.4+i*0.25;const ph=p(t,st,st+1);if(ph<=0||ph>=1)continue;x.save();x.translate(W/2-150+rnd(i)*300,lerp(300,GROUND,ph*ph));x.rotate(ph*6);rr(-16,-12,32,24,3);x.fillStyle=GLAS;x.fill();x.restore();}
  if(t>c1)for(let i=0;i<16;i++){const ph=(t*1.4+i/16)%1;line(W/2-400+i*50,ph*800,W/2-410+i*50,ph*800+30,'rgba(156,200,240,0.6)',3);}
  if(t>c4)rubble(W/2,GROUND,1.8,4);
  pp('FENSTER FALLEN RAUS',360,300,t,c0+0.5,GLAS,30);pp('BETON PLATZT AB',1560,300,t,c2,CONC,30);const a=popA(t,c3);if(a.a>0)box(W/2,200,700,140,'≈ 300 JAHRE','SCHÄTZUNG',YEL,a.a,a.sc);}
function k7Crops(t){const c0=q('unsere pflanzen'),c1=q('so gezüchtet'),c2=q('ohne bauern');bg(0,DAY);x.fillStyle='#6b5a2a';x.fillRect(0,700,W,400);
  const k=p(t,c2,c2+3);
  for(let i=0;i<20;i++){const X=60+i*95;x.save();x.globalAlpha=1-k;line(X,820,X,620,'#D9B36A',6);for(let j=0;j<5;j++){leaf(X-8,640+j*16,10,-0.6,'#E0B84A');leaf(X+8,640+j*16,10,0.6,'#E0B84A');}x.restore();
    if(k>0){grassTuft(X+40,830,1.5*k+0.2,DLEAF);if(i%3==0)bush(X,840,0.8*k,GREENC);}}
  pp('WEIZEN',400,250,t,q('weizen'),YEL,32);pp('MAIS',W/2,250,t,q('mais'),YEL,32);pp('OBST',1520,250,t,q('obst'),YEL,32);pp('BRAUCHEN UNS',W/2,350,t,c1+0.5,WHITE,30);if(t>c2)pp('WILDE PFLANZEN GEWINNEN',W/2,450,t,q('verdrängt'),GREENC,34);}
function k7Animals(t){const c0=q('und die tiere'),c1=q('elefanten'),c2=q('wale'),c3=q('aus vielen städten');bg(0,DAY);
  if(t<c3){x.fillStyle='#8a7a4a';x.fillRect(0,640,W/2,500);x.fillStyle='#2C6FB8';x.fillRect(W/2,560,W/2,600);
    const a=popA(t,c1);if(a.a>0){x.save();x.globalAlpha=a.a;elephant(480,880,1.1,t);x.restore();}const b=popA(t,c2);if(b.a>0){x.save();x.globalAlpha=b.a;whale(1440,800,1.1,t);x.restore();}
    pp('NICHT MEHR GEJAGT',W/2,200,t,q('nicht mehr gejagt'),GREENC,34);if(t>q('ihre zahl')){const k=p(t,q('ihre zahl'),q('ihre zahl')+0.6);arrow(820,560,820,560-200*k,1,GREENC,10);arrow(1780,500,1780,500-200*k,1,GREENC,10);}}
  else{const k=eio(p(t,c3,c3+2));x.fillStyle='#2E6B48';for(let i=0;i<5;i++){mound(200+i*400,900,520,180+(i%2)*80,i%2?'#2E6B48':'#357a52');}
    x.strokeStyle=LBLUE;x.lineWidth=12;x.beginPath();for(let X=0;X<=W;X+=20)x.lineTo(X,960+Math.sin(X*0.006+t*0.5)*30);x.stroke();
    for(let i=0;i<10;i++)tree(80+i*200,760+((i*31)%60),0.45,i%2?'pine':'round',p(t,c3+i*0.1,c3+i*0.1+1));pp('GRÜNE HÜGEL',W/2,200,t,c3+0.4,GREENC,36);}}
// ===== K8 1.000 Jahre =====
function k8Rubble(t){const c0=q('tausend jahre von'),c1=q('überwuchert');bg(0,DAY);x.fillStyle='#2E6B48';x.fillRect(0,780,W,400);
  for(let i=0;i<6;i++){rubble(200+i*300,840,1.2,i*5);mound(200+i*300,860,300,60,'#357a52');}
  for(let i=0;i<12;i++)tree(60+i*165,860+((i*37)%40),0.6+0.3*rnd(i),i%3?'round':'pine',p(t,c1-1+i*0.08,c1+i*0.08+0.5));pp('SCHUTT',W/2,220,t,q('schutthaufen'),CONC,34);pp('WALD',W/2,300,t,c1,GREENC,34);}
function k8Stone(t){const c0=q('was bleibt länger'),c1=q('alles aus stein'),c2=q('eine plastikflasche'),c3=q('mikroplastik'),c4=q('glasflaschen');bg();ground();
  const a=popA(t,c1);if(a.a>0){x.save();x.globalAlpha=a.a;rr(200,600,300,300,10);x.fillStyle=CONC;x.fill();x.strokeStyle=WHITE;x.lineWidth=5;x.stroke();txt('STEIN',350,750,40,'#14224a',900);x.restore();}
  const br=p(t,c3-0.3,c3+1);if(t>c2-0.2){bottle(900,GROUND,1.6,{a:1-br});const yrs=Math.round(450*eo(p(t,c2,c3)));txt(`≈ ${yrs} JAHRE`,900,300,56,YEL,900);pill('SCHÄTZUNG',900,360,{col:WHITE,size:24});
    if(br>0)for(let i=0;i<40;i++){const a2=rnd(i)*6.28,r=br*260*rnd(i+1);x.fillStyle=['#5B9BE6','#9CC8F0','#F4F6FA'][i%3];x.fillRect(900+Math.cos(a2)*r,GROUND-200+Math.sin(a2)*r*0.6+br*120,6,6);}}
  pp('MIKROPLASTIK',900,420,t,c3,LBLUE,32);if(t>c4-0.2){const k=popA(t,c4);x.save();x.globalAlpha=k.a;bottle(1450,GROUND,1.6,{glass:1});x.restore();pp('NOCH LÄNGER',1450,420,t,c4+0.5,GREENC,32);}}
function k8CO2(t){const c0=q('auch das klima'),c1=q('viele tausend jahre');bg(0,NIGHT);earthDay(W/2,1400,800);
  for(let i=0;i<22;i++){const X=(rnd(i)*W+t*20*(rnd(i+1)-0.5))%W,Y=180+rnd(i+2)*420+Math.sin(t+i)*10;co2(X,Y,0.9,t*0.5+i);}
  const a=popA(t,c1);if(a.a>0)box(W/2,300,640,150,'1.000E JAHRE','BLEIBT CO₂ IN DER LUFT',YEL,a.a,a.sc);pp('DAS KLIMA ERINNERT SICH',W/2,180,t,c0+0.4,WHITE,32);}
function k8Dam(t){const c0=q('aber es gibt auch'),c1=q('staudämme'),c2=q('tunnel'),c3=q('massivem stein');bg(0,DAY);x.fillStyle='#3a5a3a';x.fillRect(0,820,W,300);
  const a=popA(t,c1);if(a.a>0){x.save();x.globalAlpha=a.a;dam(780,820,560,420,t);x.restore();}
  const b=popA(t,c2);if(b.a>0){x.save();x.globalAlpha=b.a;x.fillStyle='#3a2c24';x.fillRect(1180,820,700,260);x.fillStyle='#0b0f1c';x.beginPath();x.arc(1530,1000,110,Math.PI,0);x.fill();x.strokeStyle=CONC;x.lineWidth=12;x.stroke();x.restore();}
  const c=popA(t,c3);if(c.a>0){x.save();x.globalAlpha=c.a;rr(1300,500,420,320,6);x.fillStyle='#C9B48A';x.fill();for(let i=0;i<5;i++)x.fillRect(1320+i*80,450,50,50);for(let i=0;i<4;i++){x.fillStyle='#2a2f3e';rr(1340+i*95,600,50,140,24);x.fill();}x.restore();}
  pp('BLEIBEN STEHEN',W/2,200,t,c0+0.5,GREENC,36);}
function k8Quiet(t){const c0=q('und dazwischen'),c1=q('keine motoren'),c2=q('nur wind');bg(0,DAY);x.fillStyle='#2E6B48';x.fillRect(0,780,W,400);for(let i=0;i<10;i++)tree(80+i*200,800,0.5,i%2?'pine':'round',1);
  title('RUHE.',260,t,c0+0.5,WHITE,110);
  const I=[[c1,500,'MOTOREN'],[q('keine flugzeuge'),W/2,'FLUGZEUGE'],[q('keine musik'),1420,'MUSIK']];for(const [c,X,lab] of I){const a=popA(t,c);if(a.a<=0)continue;pill(lab,X,440,{a:a.a,sc:a.sc,col:RED,size:32,strike:p(t,c+0.3,c+0.6)});}
  if(t>c2){for(let i=0;i<6;i++){const ph=(t*0.3+i/6)%1;x.strokeStyle='rgba(244,246,250,0.6)';x.lineWidth=4;x.beginPath();for(let k=0;k<20;k++)x.lineTo(ph*W+k*14-100,560+i*30+Math.sin(k*0.5+t*2+i)*8);x.stroke();}deer(1500,900,0.7,{t});bird2(500,580,1.2,t);}}
function k8Wanderer(t){const c0=q('ein wanderer'),c1=q('gerade hügel'),c2=q('wer hat hier');bg(0,DAY);x.fillStyle='#2E6B48';x.fillRect(0,840,W,300);
  if(t>c1-0.3){x.save();x.globalAlpha=p(t,c1-0.3,c1+0.5);mound(1300,860,520,200,'#357a52',1);mound(1700,860,300,140,'#357a52',1);x.restore();}
  for(let i=0;i<7;i++)tree(100+i*290,870,0.7,i%2?'pine':'round',1);
  const X=lerp(200,1000,p(t,c0,c1+0.5));const walk=t<c1+0.5;const st=stick(X,880,0.8,{walk:walk?t*5:undefined,mood:t>c2?'think':'neutral'});
  if(t>c2)bigTxt('?',X+60,st.head[1]-140,t,c2,YEL,140);pp('AUS DER ZUKUNFT',X,300,t,c0+0.5,TEAL,30);pp('MERKWÜRDIG GERADE',1400,560,t,c1,YEL,30);}
// ===== K9 10.000 Jahre =====
function k9Gone(t){const c0=q('zehntausend jahre fast'),c1=q('aber nicht alles');bg(0,DAY);x.fillStyle='#2E6B48';x.fillRect(0,780,W,400);for(let i=0;i<14;i++)tree(40+i*140,820+((i*29)%50),0.5+0.3*rnd(i),i%2?'pine':'round',1);
  title('FAST ALLES: VERSCHWUNDEN',220,t,c0+0.5,WHITE,64);title('ABER NICHT ALLES …',320,t,c1,YEL,56);}
function k9Pyramid(t){const c0=q('die pyramiden'),c1=q('viereinhalbtausend'),c2=q('und sie werden'),c3=q('chinesischen mauer');
  bg(0,{top:'#e8a050',mid:'#f2c27a',bot:'#f6d8a0',stars:false});x.fillStyle='#D9B36A';x.fillRect(0,800,W,400);
  const ero=p(t,c2,c2+3);const age=Math.round(lerp(4500,14500,ero));
  if(t<c3){pyramid(700,820,760,470,ero);pyramid(1300,820,460,290,ero);
    const a=popA(t,c1);if(a.a>0)box(1550,260,520,150,fmt(age),'JAHRE ALT',ero>0.05?GREENC:YEL,a.a,a.sc);if(t>c2)pp('ABGESCHLIFFEN, ABER DA',700,250,t,q('abgeschliffen'),WHITE,30);}
  else{bg(0,DAY);for(let i=0;i<5;i++)mound(200+i*400,900,600,200+(i%2)*80,'#3a6a4a');wallGreat(-50,W+50,620,t,p(t,c3,c3+0.6));pp('CHINESISCHE MAUER',W/2,220,t,c3+0.3,YEL,34);}}
function k9Faces(t){const c0=q('in amerika'),c1=q('der granit'),c2=q('die gesichter würden');bg(0,DAY);
  x.fillStyle='#9a9aa8';x.beginPath();x.moveTo(-50,900);x.lineTo(300,420);x.lineTo(700,300);x.lineTo(1300,280);x.lineTo(1700,420);x.lineTo(1980,900);x.closePath();x.fill();x.strokeStyle=WHITE;x.lineWidth=5;x.stroke();
  for(let i=0;i<4;i++){const X=620+i*230,Y=520+(i%2)*20;x.fillStyle='#b4b4c0';x.beginPath();x.ellipse(X,Y,80,115,0,0,7);x.fill();x.strokeStyle='#6a6a78';x.lineWidth=4;x.stroke();line(X-34,Y-24,X-10,Y-24,'#5a5a68',6);line(X+10,Y-24,X+34,Y-24,'#5a5a68',6);line(X,Y-10,X-6,Y+24,'#5a5a68',5);line(X-24,Y+56,X+24,Y+56,'#5a5a68',6);}
  x.fillStyle='#3a6a4a';x.fillRect(0,880,W,300);for(let i=0;i<14;i++)tree(40+i*140,900,0.45,'pine',1);
  const a=popA(t,c1);if(a.a>0)box(1600,240,480,150,'2,5 CM','PRO 10.000 JAHRE',YEL,a.a,a.sc);pp('4 GESICHTER IM BERG',360,200,t,q('vier riesige'),WHITE,30);}
function k9Moon(t){const c0=q('einen ort'),c1=q('keinen wind'),c2=q('die fußabdrücke'),c3=q('millionen jahre'),c4=q('die flaggen');bg(0,{top:'#000',mid:'#05070f',bot:'#0a0c18',stars:true});
  earthDay(1650,230,110);moonGround(720);
  for(let i=0;i<9;i++)footprint(300+i*120,820+((i%2)*40)-i*8,1.1,p(t,c2+i*0.1,c2+i*0.1+0.3));
  flag(1300,820,1.2,p(t,c4,c4+2),t);
  if(t>c1){pill('WIND',360,300,{col:RED,size:30,strike:p(t,c1+0.3,c1+0.6)});}if(t>q('keinen regen'))pill('REGEN',600,300,{col:RED,size:30,strike:p(t,q('keinen regen')+0.3,q('keinen regen')+0.6)});
  const a=popA(t,c3);if(a.a>0)box(W/2,200,620,140,'MIO. JAHRE','BLEIBEN DIE SPUREN',YEL,a.a,a.sc);if(t>c4)pp('WEISS GEBLEICHT',1300,460,t,q('weiß gebleicht'),WHITE,30);}
// ===== K10 Für immer =====
function k10Voyager(t){const c0=q('spuren die bleiben'),c1=q('neunzehnhundertsiebenundsiebzig'),c2=q('weiter weg'),c3=q('goldene schallplatte');bg(0,{top:'#000',mid:'#03050c',bot:'#05081a',stars:true});
  for(let i=0;i<120;i++){const sp=(t*40*(0.5+rnd(i)))%W;x.fillStyle=`rgba(255,255,255,${0.3+0.5*rnd(i+1)})`;x.fillRect((rnd(i)*W-sp+W)%W,rnd(i+2)*H,2,2);}
  const k=p(t,c1,c3+4);earthDay(lerp(260,-100,k),lerp(820,900,k),lerp(90,40,k));
  if(t<c3+0.3)probe(lerp(500,1100,k)+Math.sin(t)*10,lerp(700,420,k),1.2,t);
  const a=popA(t,c1);if(a.a>0)pill('START 1977',1500,200,{a:a.a,sc:a.sc,col:YEL,size:34});
  if(t>c2)box(1500,330,600,140,`${Math.round(lerp(24,25,p(t,c2,c2+5)))} MRD. KM`,'WEITESTES OBJEKT',WHITE,popA(t,c2).a,popA(t,c2).sc);
  if(t>c3){const s=eo(p(t,c3,c3+1));record(W/2,560,260*s,t*0.6);pp('MUSIK · BILDER · GRÜSSE',W/2,900-40,t,q('mit musik'),YEL,30);}}
function k10Radio(t){const c0=q('gleichzeitig rasen'),c1=q('blase aus funkwellen');bg(0,{top:'#000',mid:'#03050c',bot:'#05081a',stars:true});earthDay(W/2,560,70);
  for(let i=0;i<6;i++){const ph=((t-c0)*0.18+i/6)%1;x.save();x.globalAlpha=(1-ph)*0.8;x.strokeStyle=YEL;x.lineWidth=4;x.beginPath();x.arc(W/2,560,80+ph*520,0,7);x.stroke();x.restore();}
  const k=eo(p(t,c1,c1+1.5));if(k>0){x.save();x.globalAlpha=0.18*k;circ(W/2,560,600*k,'#F5B83D');x.restore();x.save();x.globalAlpha=k;x.strokeStyle=YEL;x.lineWidth=6;x.beginPath();x.arc(W/2,560,600*k,0,7);x.stroke();x.restore();}
  pp('≈ 100 LICHTJAHRE GROSS',W/2,170,t,q('seit etwa hundert'),YEL,32);pp('MIT LICHTGESCHWINDIGKEIT',W/2,900-40,t,q('lichtgeschwindigkeit'),WHITE,30);}
function k10Layers(t){const c0=q('und die tiefste'),c1=q('gesteinsschichten'),c2=q('vorher nie gab'),cp=q('mit plastik'),cb=q('beton'),ca=q('atombomben'),ch=q('hühnerknochen');
  bg(0,DAY);x.fillStyle='#2E6B48';x.fillRect(0,300,W,40);for(let i=0;i<10;i++)tree(100+i*200,320,0.35,'round',1);strata(470,t);x.fillStyle='#6b5a44';x.fillRect(0,340,W,135);
  const k=p(t,c2-0.3,c2+0.5);x.fillStyle=`rgba(245,184,61,${0.9*k})`;x.fillRect(0,340,W,130);line(0,340,W,340,WHITE,3);line(0,470,W,470,WHITE,3);
  const I=[[cp,320,()=>bottle(320,450,0.45)],[cb,720,()=>{rr(680,370,80,70,6);x.fillStyle=CONC;x.fill();}],[ca,1120,()=>radSym(1120,405,34,'#14224a')],[ch,1520,()=>boneC(1520,405,0.9,0.2)]];
  for(const [c,X,f] of I){const a=popA(t,c);if(a.a<=0)continue;x.save();x.globalAlpha=a.a;x.translate(X,405);x.scale(a.sc,a.sc);x.translate(-X,-405);f();x.restore();}
  pp('NEUE SCHICHT',W/2,170,t,c2,YEL,36);pp('KEIN WITZ',1520,620,t,q('kein witz'),RED,34);if(t>ch){const a=popA(t,ch+0.3);x.save();x.globalAlpha=a.a;for(let i=0;i<9;i++)boneC(300+i*170,780+((i*37)%120),0.7,rnd(i)*3);x.restore();}}
function k10Earth(t){const c0=q('die erde braucht'),c1=q('fast alles wieder natur'),c2=q('ein paar fußabdrücke'),c3=q('eine goldene platte'),c4=q('und eine dünne'),c5=q('wir waren hier');bg(0,NIGHT);
  earthDay(560,560,280);
  const L=[[c2,'FUSSABDRÜCKE AUF DEM MOND'],[c3,'GOLDENE PLATTE IM ALL'],[c4,'EINE DÜNNE SCHICHT IN DER ERDE']];L.forEach(([c,s],i)=>{const a=popA(t,c);if(a.a<=0)return;x.save();x.globalAlpha=a.a;checkM(990,380+i*130,1,p(t,c,c+0.4));txt(s,1060,380+i*130,36,WHITE,900,'left');x.restore();});
  pp('DIE ERDE BRAUCHT UNS NICHT',560,170,t,c0+0.3,GREENC,32);
  if(t>c5){x.save();x.globalAlpha=p(t,c5,c5+0.5)*0.7;x.fillStyle='#04060f';x.fillRect(0,0,W,H);x.restore();title('WIR WAREN HIER.',500,t,c5+0.1,YEL,120);}}
function k10Ask(t){const c0=q('was glaubst du'),c1=q("schreib's");bg(0,NIGHT);title('WAS BLEIBT AM LÄNGSTEN?',220,t,c0,YEL,76);
  const O=[['PYRAMIDEN',0],['MOND-SPUREN',1],['PLASTIK',2],['VOYAGER',3]];for(const [s,i] of O){const a=popA(t,c0+0.6+i*0.25);if(a.a<=0)continue;x.save();x.globalAlpha=a.a;x.translate(330+i*420,560);x.scale(a.sc,a.sc);rr(-185,-90,370,180,30);x.fillStyle='#101a36';x.fill();x.strokeStyle=[YEL,WHITE,LBLUE,GREENC][i];x.lineWidth=6;x.stroke();txt(s,0,4,38,WHITE,900);x.restore();}
  pp("SCHREIB'S IN DIE KOMMENTARE",W/2,800,t,c1,WHITE,38);}
const SCENELIST=[
 [0,k1Blink],['alle acht milliarden',k1Count],['die autos stehen',k1Still],['was passiert dann',k1Questions],['das ist natürlich',k1Experts],['wir reisen jetzt',k1Timeline],
 ['die ersten stunden',k2Street],['unser stromnetz',k2Balance],['kohlekraftwerke und',k2Plants],['nach wenigen stunden',k2Blackout],['nur ein paar windräder',k2Wind],['und von oben',k2Earth],
 ['die ersten tage',k3Nature],['ein beispiel',k3Subway],['und dann die tiere',k3Dogs],['kleine rassen',k3Breeds],['noch schlimmer',k3Chickens],['kühe auf der',k3Cows],
 ['und dann wird es',k4Map],['wenn niemand mehr',k4Shutdown],['die schlechte',k4Hot],['notstromaggregate',k4Diesel],['das kühlwasser',k4Melt],['klingt wie',k4Chernobyl],['für viele tiere',k4Compare],
 ['ein jahr ohne',k5Fridge],['und die kakerlaken',k5Roach],['draußen auf den',k5Crack],['gleichzeitig wird',k5Sky],['und die vögel',k5Birds],['und hoch über',k5ISS],
 ['zehn bis fünfzig',k6House],['wie schnell',k6Pripyat],['in unseren städten',k6City],['die autos auf',k6Car],
 ['hundert jahre jetzt',k7Skeleton],['solange menschen',k7Paint],['bei vielen stahlbrücken',k7Bridge],['bei hochhäusern',k7Tower],['unsere pflanzen',k7Crops],['und die tiere elefanten',k7Animals],
 ['tausend jahre von',k8Rubble],['was bleibt länger',k8Stone],['auch das klima',k8CO2],['aber es gibt auch',k8Dam],['und dazwischen',k8Quiet],['ein wanderer',k8Wanderer],
 ['zehntausend jahre fast',k9Gone],['die pyramiden',k9Pyramid],['in amerika',k9Faces],['und dann gibt es einen',k9Moon],
 ['und dann gibt es spuren',k10Voyager],['gleichzeitig rasen',k10Radio],['und die tiefste',k10Layers],['die erde braucht',k10Earth],['was glaubst du',k10Ask]];
