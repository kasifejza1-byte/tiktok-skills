// Kapitel 6–10 + Szenenliste
// ===== K6 Die Flucht =====
function k6Secret(t){const c0=q('faria ist krank'),c1=q('geheimnis'),c2=q('monte christo'),c3=q('riesiger schatz'),c4=q('gold'),c5=q('edelsteine'),c6=q('jahrhunderten');
  if(t<c2-0.3){cellBg(t);bed(800,GROUND,420);
    // Faria liegend
    circ(650,GROUND-130,46,'#14224a',WHITE,8);face(650,GROUND-130,46,'sleep');x.fillStyle='#e6e9f0';x.beginPath();x.ellipse(690,GROUND-120,40,20,0,0,7);x.fill();rr(690,GROUND-150,280,50,20);x.fillStyle='#5a4030';x.fill();
    person('edmond',1250,GROUND,1,{mood:'think'});pp('KRANK',650,400,t,c0,GREY,34);const b=popA(t,c1);if(b.a>0){x.save();x.globalAlpha=b.a;bubble(560,300,460,100,'MEIN GEHEIMNIS …',{fill:'#5a4030',size:34});x.restore();}vign(0.6);return;}
  medMap(t);placeDot('marseille','MARSEILLE',t,-10);placeDot('mc','MONTE CHRISTO',t,c2-0.3,GOLD);
  const a=popA(t,c3);if(card(1640,830,480,240,GOLD,a.a,a.sc)){chest(-130,40,0.45,1,t);txt('SCHATZ',70,-60,44,GOLD,900);pp('GOLD',70,10,t,c4,GOLD,26);pp('EDELSTEINE',70,80,t,c5,'#3FBFB0',26);x.restore();}
  pp('SEIT JAHRHUNDERTEN UNENTDECKT',560,820,t,c6,WHITE,32);}
function k6Death(t){const c0=q('stirbt faria'),c1=q('nähen');cellBg(t);bed(800,GROUND,420);
  if(t<c1){circ(650,GROUND-130,46,'#14224a',WHITE,8);face(650,GROUND-130,46,'sleep');rr(690,GROUND-150,280,50,20);x.fillStyle='#5a4030';x.fill();}
  else{x.save();x.translate(820,GROUND-125);x.rotate(-Math.PI/2);sack(0,0,0.9*eo(p(t,c1,c1+0.6))+0.01,0);x.restore();}
  person('edmond',1350,GROUND,1,{mood:'sleep'});pp('FARIA STIRBT',800,300,t,c0,GREY,40);pp('DIE WÄRTER NÄHEN IHN IN EINEN SACK',W/2,190,t,c1,WHITE,32);vign(0.6);}
function k6Swap(t){const c0=q('verrückte idee'),c1=q('zieht den toten'),c2=q('kriecht selbst');cellBg(t);bulb(W/2,260,1.1,p(t,c0,c0+0.3)*(1-p(t,c1,c1+0.4)));
  const S=[[c1,'1','TOTER INS EIGENE BETT',480],[c2,'2','SELBST IN DEN SACK',1440]];
  for(const [c,n,s,X] of S){const a=popA(t,c);if(!card(X,560,640,560,YEL,a.a,a.sc))continue;txt(n,-250,-220,60,YEL,900);txt(s,0,-220,30,WHITE,900);
    if(n==='1'){bed(0,200,380);circ(-140,70,40,'#14224a',WHITE,6);face(-140,70,40,'sleep');rr(-100,50,240,44,16);x.fillStyle='#5a4030';x.fill();}
    else{sack(0,200,1.1,0,1);txt('!',90,-40,80,YEL,900);}x.restore();}
  if(t<c1)title('EINE VERRÜCKTE IDEE',600,t,c0,YEL,70);vign(0.5);}
function k6Carry(t){const c0=q('in der nacht'),c1=q('an die klippen'),c2=q('begraben'),c3=q('schwere kugel'),c4=q('ins meer');bg(0,NIGHT);circ(1650,200,60,'#E9EEF7');
  sea(780,t,1,SEA2);x.fillStyle='#3a3f4c';x.beginPath();x.moveTo(-50,560);x.lineTo(900,560);x.lineTo(1020,H+50);x.lineTo(-50,H+50);x.closePath();x.fill();line(-50,560,900,560,'rgba(244,246,250,0.6)',5);line(900,560,1020,H,'rgba(244,246,250,0.6)',5);
  fortress(260,560,0.5,{lit:0.5});const w=p(t,c0,c1+0.5);const gx=lerp(300,720,w);
  const thrown=t>c4;if(!thrown){person('soldat',gx-120,560,0.7,{walk:w<1?t*5:undefined,gun:false,handR:[gx-50,330]});person('soldat',gx+150,560,0.7,{walk:w<1?t*5:undefined,gun:false,handL:[gx+80,330]});x.save();x.translate(gx+15,345);x.rotate(Math.PI/2);sack(0,0,0.55,0,1);x.restore();}
  if(t>c3&&!thrown){ball(gx+70,380,22);line(gx+70,370,gx+100,345,'#9aa0ae',4);}
  if(thrown){const u=p(t,c4,c4+1.1);const X=lerp(735,1250,u),Y=345+(-300*u+780*u*u);if(u<1){x.save();x.translate(X,Y);x.rotate(u*4);sack(0,0,0.55,0,1);x.restore();ball(X+30,Y+60,22);}else{for(let i=0;i<14;i++){const ph=p(t,c4+1.1,c4+1.8);x.save();x.globalAlpha=1-ph;circ(1250+Math.cos(i)*ph*140,800-Math.abs(Math.sin(i*2))*ph*160,10,WHITE);x.restore();}}
    person('soldat',600,560,0.7,{gun:false,mood:'neutral'});person('soldat',870,560,0.7,{gun:false,mood:'neutral'});}
  const b=popA(t,c2);if(b.a>0&&t<c3+0.5){x.save();x.globalAlpha=b.a;bubble(1200,280,520,100,'GLEICH WERDE ICH BEGRABEN …',{fill:'#2E5AA8',size:30});x.restore();}
  pp('KANONENKUGEL AN DEN FÜSSEN',1350,420,t,c3,RED,32);vign(0.5);}
function k6Sea(t){const c0=q('keinen friedhof'),c1=q('das meer ist'),c2=q('stürzt in'),c3=q('mit einem messer'),c4=q('befreit sich'),c5=q('schwimmt um');
  bg(0,{top:'#0a2a4a',mid:'#061a33',bot:'#020a18',stars:false});for(let i=0;i<8;i++){x.save();x.globalAlpha=0.08;x.fillStyle='#9cc8f0';x.beginPath();x.moveTo(200+i*230,0);x.lineTo(260+i*230,0);x.lineTo(160+i*230+Math.sin(t+i)*40,H);x.lineTo(60+i*230,H);x.closePath();x.fill();x.restore();}
  const sink=eo(p(t,c2-0.5,c3));const SY=lerp(300,620,sink);const SXX=1350;const cut=t>c3+0.6,free=t>c4;
  if(!free){x.save();x.translate(SXX,SY);sack(0,0,0.9,0,cut?1:0.3);x.restore();chain(SXX+20,SY+20,SXX+40,SY+150);ball(SXX+40,SY+170,40);if(t>c3)knife(SXX-40+Math.sin(t*20)*8,SY-120+p(t,c3,c3+0.6)*120,1.2,-1.4);}
  else{const u=p(t,c4,c5+1.5);ball(SXX+40,lerp(SY+170,H+60,u),40);x.save();x.globalAlpha=1-u;sack(SXX+150,SY+u*200,0.9,0.6,0);x.restore();person('edmond',SXX-60,lerp(SY+180,400,eo(u)),0.8,{mood:'angry',handL:[SXX-200,lerp(SY,240,eo(u))+Math.sin(t*8)*30],handR:[SXX+80,lerp(SY,240,eo(u))-Math.sin(t*8)*30],walk:t*8});}
  bubbles(SXX,SY+40,t,14,0.8);
  if(t<c2){bigTxt('DAS MEER IST DER FRIEDHOF',650,450,t,c1,WHITE,64);pp("CHÂTEAU D'IF",650,330,t,c0,GREY,34);}
  pp('MESSER',1720,420,t,c3,YEL,36);pp('LOS VOM GEWICHT',800,500,t,c4,GREEN,34);}
function k6Free(t){const c0=q('nach vierzehn jahren'),c1=q('frei');bg(0,NIGHT);circ(1500,230,70,'#E9EEF7');sea(620,t,1,SEA2);fortress(300,640,0.35,{lit:0.4});
  person('edmond',W/2,780+Math.sin(t*2)*8,0.8,{mood:'happy',handL:[W/2-150,460],handR:[W/2+150,460]});sea(720,t+1,0.85,SEA2);
  bigTxt('FREI.',W/2,230,t,c1,YEL,150);pp('NACH 14 JAHREN',W/2,370,t,c0,WHITE,40);vign(0.5);}
// ===== K7 Der Graf =====
function k7Treasure(t){const c0=q('schafft es'),c1=q('er sucht'),c2=q('gräbt'),c3=q('findet den schatz'),c4=q('mehr gold');bg(0,DAY);sea(760,t,1,SEA);islandBig(W/2,780,1.4);
  const open=p(t,c3,c3+0.8);const dig=t>c2&&t<c3;person('edmond',760,780,0.9,{mood:open>0?'happy':'think',handR:dig?[860,640+Math.abs(Math.sin(t*6))*80]:undefined,handL:t>c4?[640,480]:undefined});
  if(dig)line(860,640+Math.abs(Math.sin(t*6))*80,900,770,'#9aa0ae',8);if(t>c2)chest(1180,740,0.75,open,t);
  bigTxt('INSEL MONTE CHRISTO',W/2,200,t,c0,WHITE,72);coinRain(t,c4,30,0.9);pp('MEHR GOLD, ALS ER JE AUSGEBEN KÖNNTE',W/2,330,t,c4,GOLD,34);}
function k7Home(t){const c0=q('nach marseille'),c1=q('vater ist tot'),c2=q('verhungert'),c3=q('hat fernand geheiratet'),c4=q('gibt es nicht');harborBg(t,{sky:{top:'#2a2a40',mid:'#4a4a60',bot:'#3a3a50',stars:false}});
  const a=popA(t,c1);if(card(420,560,480,420,GREY,a.a,a.sc)){crossG(0,60,0.8);txt('VATER',0,110,40,WHITE,900);pp('VERHUNGERT',0,170,t,c2,GREY,26);x.restore();}
  const b=popA(t,c3);if(card(1500,560,520,420,PINK,b.a,b.sc)){person('fernand',-100,150,0.55,{mood:'happy'});person('mercedes',100,150,0.55,{mood:'neutral'});rings(0,-150,0.7);x.restore();}
  const f=1-p(t,c4,c4+1.2);person('edmond',W/2,860,1,{mood:'sleep',a:0.2+0.8*f});if(t>c4){silh(W/2,860,1,1-f,0);}pp('EDMOND DANTÈS GIBT ES NICHT MEHR',W/2,230,t,c4,WHITE,36);}
function k7Reward(t){const c0=q('bevor er sich'),c1=q('belohnt'),c2=q('vor dem ruin'),c3=q('schuldschein'),c4=q('neues schiff'),c5=q('unbekannten');harborBg(t);
  person('reeder',420,860,1,{mood:t>c3?'happy':'sleep'});pp('RUIN',420,330,t,c2,RED,40);bigTxt('ERST BELOHNEN',W/2,200,t,c1,GOLD,70);
  const a=popA(t,c3);x.save();x.globalAlpha=a.a;x.translate(800,520);x.scale(a.sc,a.sc);doc(0,0,200,{title:'SCHULDEN',stamp:p(t,c3+0.4,c3+0.8),stext:'BEZAHLT',scol:GREEN});x.restore();
  const k=eo(p(t,c4,c4+1.5));if(t>c4)shipSide(lerp(2300,1450,k),720,0.55,Math.sin(t*1.2)*0.02,{flag:GREEN});
  if(t>c5)bigTxt('?',1180,420,t,c5,YEL,160);pp('VON EINEM UNBEKANNTEN',1180,560,t,c5,WHITE,32);}
function k7Paris(t){const c0=q('verschwindet edmond'),c1=q('in paris'),c2=q('als der graf'),c3=q('geheimnisvoller'),c4=q('der alles weiß'),c5=q('jeden kennt'),c6=q('mittelpunkt');
  bg(0,NIGHT);parisSky(GROUND,1);ground();chandelier(W/2,200,0.9,t);
  if(t<c2)pp('JAHRE SPÄTER: PARIS',W/2,420,t,c1,WHITE,40);
  const a=popA(t,c2);x.save();x.globalAlpha=a.a;person('graf',W/2,GROUND,1.1,{mood:'neutral'});x.restore();
  if(t>c2&&t<c3+0.8)bigTxt('DER GRAF VON MONTE CHRISTO',W/2,345,t,c2,GOLD,62);
  pp('GEHEIMNISVOLL',420,420,t,c3,PURP,34);pp('UNFASSBAR REICH',420,540,t,q('reicher'),GOLD,34);pp('WEISS ALLES',1500,420,t,c4,WHITE,34);pp('KENNT JEDEN',1500,540,t,c5,WHITE,34);
  if(t>c6)crowd(GROUND,9,0.7,t,0.55*p(t,c6,c6+0.6),'#2a3060');}
function k7Top(t){const c0=q('und die drei'),c1=q('ganz oben'),c2=q('reicher graf'),c3=q('bankier'),c4=q('mächtigsten staatsanwälte');bg();ground();
  const P=[['fernand',420,c2,'GRAF','#E5484D'],['danglars',W/2,c3,'BANKIER & BARON','#3FBF7F'],['villefort',1500,c4,'TOP-STAATSANWALT',WHITE]];
  for(const [w,X,c,s,col] of P){const h=200*eio(p(t,c,c+0.8));rr(X-170,GROUND-h,340,h+5,10);x.fillStyle='#22305a';x.fill();x.strokeStyle=col;x.lineWidth=5;x.stroke();
    const a=p(t,c0+0.2,c0+0.8);person(w,X,GROUND-h,0.85,{mood:'happy',a});if(t>c)pp(s,X,GROUND-h-370,t,c,col,30);if(h>20){for(let i=0;i<3;i++)coin(X-60+i*60,GROUND-h/2,16);}}
  title('DIE VERRÄTER SIND GANZ OBEN',200,t,c1,YEL,62);}
// ===== K8 Die Rache =====
function k8Friend(t){const c0=q('wird ihr freund'),c1=q('lädt sie ein'),c2=q('vertrauen'),c3=q('zieht er an');bg(0,NIGHT);ground(0.6);
  const st=person('graf',W/2,520,0.85,{mood:t>c3?'angry':'happy',handL:[W/2-150,140],handR:[W/2+150,140]});
  const T=[[420,GROUND],[W/2+0,GROUND+5000],[1500,GROUND]];person('fernand',380,GROUND,0.8,{mood:'happy',handR:[440,GROUND-280+Math.sin(t*3)*20]});person('danglars',780,GROUND,0.8,{mood:'happy',handL:[720,GROUND-280+Math.sin(t*3+1)*20]});person('villefort',1480,GROUND,0.8,{mood:'happy',handL:[1420,GROUND-280+Math.sin(t*3+2)*20]});
  if(t>c3){const k=eo(p(t,c3,c3+0.8));puppetStrings(W/2-150,140,[[440,GROUND-280+Math.sin(t*3)*20],[380,GROUND-325]],k,t);puppetStrings(W/2-150,140,[[720,GROUND-280+Math.sin(t*3+1)*20],[780,GROUND-325]],k,t);puppetStrings(W/2+150,140,[[1420,GROUND-280+Math.sin(t*3+2)*20],[1480,GROUND-325]],k,t);}
  pp('ER WIRD IHR FREUND',1150,620,t,c0,GREEN,32);pp('VERTRAUEN ✓',1150,720,t,c2,GREEN,32);if(t>c3)pp('DANN ZIEHT ER DIE FÄDEN',1150,820,t,c3,RED,36);}
function k8FernandPast(t){const c0=q('zuerst fernand'),c1=q('als offizier'),c2=q('griechenland'),c3=q('verraten und'),c4=q('sklavinnen');bg();ground();sepia(p(t,c1,c1+0.5));
  person('fernand',420,GROUND,1.05,{mood:t>c1?'angry':'neutral'});pp('ZUERST: FERNAND',420,300,t,c0,RED,40);
  const a=popA(t,c2);if(card(1260,470,860,560,GOLD,a.a,a.sc)){txt('RÜCKBLICK · GRIECHENLAND',0,-230,32,GOLD,900);person('mann',-260,240,0.6,{mood:'shock'});x.fillStyle=GOLD;x.beginPath();x.moveTo(-310,-50);x.lineTo(-290,-90);x.lineTo(-260,-60);x.lineTo(-230,-90);x.lineTo(-210,-50);x.closePath();x.fill();
    txt('HERRSCHER',-260,-130,26,WHITE,800);if(t>c3){bigX(-260,50,0.9,p(t,c3,c3+0.4));txt('VERRATEN',-260,180,30,RED,900);}
    if(t>c4){const b=popA(t,c4);x.save();x.globalAlpha*=b.a;person('madame',80,240,0.5,{mood:'shock'});person('haydee',260,240,0.45,{mood:'shock'});chain(40,110,300,110);txt('ALS SKLAVINNEN VERKAUFT',170,-150,28,RED,900);x.restore();}x.restore();}}
function k8Testify(t){const c0=q('die tochter lebt'),c1=q('parlament'),c2=q('erledigt'),c3=q('verlassen ihn'),c4=q('nimmt sich');bg(0,{top:'#1a1824',mid:'#2a2638',bot:'#16141e',stars:false});crowd(GROUND-40,10,0.6,t,0.5);ground(0.6);
  person('haydee',600,GROUND,1,{mood:'angry',handR:[820,GROUND-360]});pp('DIE TOCHTER',600,300,t,c0,'#3FBF7F',36);pp('VOR DEM PARLAMENT',W/2,180,t,c1,WHITE,34);
  const leave=p(t,c3,c3+2.5);person('fernand',1250,GROUND,1,{mood:'shock'});if(t>c1)sweat(1300,500,t);
  if(t>c3){x.save();x.globalAlpha=1-leave;person('mercedes',lerp(1500,2000,leave),GROUND,0.9,{walk:t*5,mood:'sleep'});person('edmond',lerp(1680,2200,leave),GROUND,0.7,{walk:t*5,mood:'sleep'});x.restore();pp('FRAU UND SOHN GEHEN',1600,300,t,c3,GREY,30);}
  if(t>c2&&t<c4){x.save();const a=popA(t,c2);x.globalAlpha=a.a;x.translate(1250,420);x.rotate(-0.2);x.scale(a.sc,a.sc);rr(-210,-55,420,110,12);x.strokeStyle=RED;x.lineWidth=10;x.stroke();txt('ERLEDIGT',0,4,70,RED,900);x.restore();}
  if(t>c4){dark(p(t,c4,c4+1)*0.85);const a=p(t,c4+0.5,c4+1.2);x.save();x.globalAlpha=a;crossG(W/2,600,1);txt('FERNAND',W/2,690,40,GREY,900);x.restore();}}
function k8Danglars(t){const c0=q('dann danglars'),c1=q('liebt nur eines'),c2=q('geld'),c3=q('genau das');bg();ground();
  person('danglars',560,GROUND,1.1,{mood:'happy',handL:[430,600],handR:[700,600]});for(let i=0;i<5;i++)moneyBag(1150+(i%3)*190,GROUND-(i>2?220:0),0.9,'₣');
  pp('DANN: DANGLARS',560,250,t,c0,'#3FBF7F',40);if(t>c2)bigTxt('GELD',1340,300,t,c2,GOLD,130);pp('ALSO NIMMT ER IHM GENAU DAS',W/2,840,t,c3,RED,34);}
function k8Telegraph(t){const c0=q('besticht'),c1=q('falsche nachricht'),c2=q('danglars glaubt'),c3=q('falschen moment'),c4=q('verliert ein'),c5=q('dann noch eins');bg(0,DAY);ground();
  if(t<c2){telegraph(1200,GROUND,1,Math.sin(t*2)*0.6);person('graf',420,GROUND,0.95,{mood:'neutral',handR:[560,640]});person('mann',760,GROUND,0.9,{mood:'think',handL:[640,640]});
    for(let i=0;i<4;i++){const u=(t*1.2+i/4)%1;if(t>c0)coin(lerp(560,640,u),640-Math.sin(u*Math.PI)*60,16);}
    pp('BESTOCHEN',760,300,t,c0,GOLD,34);pp('TELEGRAF',1200,300,t,c0+0.5,WHITE,32);const b=popA(t,c1);if(b.a>0){x.save();x.globalAlpha=b.a;bubble(1560,220,460,100,'FALSCHE NACHRICHT',{fill:'#a3242e',size:34});x.restore();}return;}
  chartDown(1160,480,900,560,p(t,c3,c4+0.8));person('danglars',380,GROUND,1,{mood:t>c4?'shock':'think'});if(t>c4)sweat(420,420,t);
  pp('VERKAUFT IM FALSCHEN MOMENT',1160,140,t,c3,WHITE,32);pp('− EIN VERMÖGEN',1350,830,t,c4,RED,38);pp('− NOCH EINS',900,830,t,c5,RED,38);}
function k8Bandits(t){const c0=q('flieht er'),c1=q('banditen'),c2=q('stück brot'),c3=q('bis nichts');
  if(t<c1){medMap(t);placeDot('paris','PARIS',t,-10);placeDot('rom','ROM',t,c0+0.3,RED);route([[620,140],[1100,250],[1560,470]],p(t,c0,c0+1.6),YEL);pp('FLUCHT NACH ITALIEN',W/2,600,t,c0,WHITE,36);return;}
  bg(0,{top:'#1a120c',mid:'#241810',bot:'#120c08',stars:false});x.fillStyle='#2a2018';x.beginPath();x.moveTo(0,H);x.lineTo(0,300);x.quadraticCurveTo(W/2,0,W,300);x.lineTo(W,H);x.closePath();x.fill();ground(0.5);candle(W/2,GROUND,1.4,t);
  person('danglars',560,GROUND,1,{mood:'sleep'});person('mann',1360,GROUND,1,{mood:'angry'});x.save();x.fillStyle='#0a0a0a';x.fillRect(1310,GROUND-370,100,24);x.restore();pp('BANDITEN',1360,300,t,c1,RED,36);
  const a=popA(t,c2);if(card(W/2,450,420,260,GOLD,a.a,a.sc)){bread(0,-30,0.9);txt('= 1 VERMÖGEN',0,80,34,GOLD,900);x.restore();}
  if(t>c3){const k=p(t,c3,c3+1.5);moneyBag(820,820,0.8*(1-k)+0.01,'');pp('0 ₣',820,660,t,c3+1,RED,44);}}
// ===== K9 Zu weit =====
function k9Secret(t){const c0=q('dann villefort'),c1=q('schreckliches geheimnis'),c2=q('lebendig begraben'),c3=q('uneheliches'),c4=q('gerettet'),c5=q('junger verbrecher');bg(0,NIGHT);circ(1600,200,50,'#E9EEF7');ground();sepia(p(t,c2-0.5,c2));
  if(t<c2-0.5){person('villefort',W/2,GROUND,1.1,{mood:'think'});pp('DANN: VILLEFORT',W/2,250,t,c0,WHITE,40);pp('EIN SCHRECKLICHES GEHEIMNIS',W/2,360,t,c1,RED,34);return;}
  for(let i=0;i<5;i++){line(1250+i*120,GROUND,1250+i*120+10,GROUND-200,'#2E6B48',14);circ(1255+i*120,GROUND-240,70,'#1f4a34');}
  const dig=t<c4;person('villefort',600,GROUND,1,{mood:'angry',handR:dig?[700,700+Math.abs(Math.sin(t*5))*60]:undefined});
  rr(760,GROUND-60,160,60,8);x.fillStyle=WOOD;x.fill();x.strokeStyle=WHITE;x.lineWidth=4;x.stroke();
  pp('RÜCKBLICK',W/2,170,t,c2-0.5,GOLD,32);pp('SEIN NEUGEBORENES KIND',W/2,280,t,c2,RED,36);pp('UNEHELICH',W/2,380,t,c3,WHITE,30);
  if(t>c4){const k=p(t,c4,c4+1);person('mann',lerp(1300,980,k),GROUND,0.95,{mood:'happy',walk:k<1?t*5:undefined});pp('GERETTET',1100,480,t,c4,GREEN,36);}
  if(t>c5)pp('HEUTE: EIN JUNGER VERBRECHER',W/2,760,t,c5,ORANGE,34);}
function k9Court(t){const c0=q('vor gericht'),c1=q('enthüllt'),c2=q('wer sein vater'),c3=q('der staatsanwalt');bg(0,{top:'#1a1824',mid:'#2a2638',bot:'#16141e',stars:false});
  bench(W/2,GROUND-60,700);scales(W/2,GROUND-330,0.6,Math.sin(t)*0.1);crowd(GROUND+40,10,0.55,t,0.6);ground(0.6);
  person('villefort',1450,GROUND,1,{mood:t>c3?'shock':'neutral'});if(t>c3)sweat(1500,500,t);person('verbrecher',480,GROUND,1,{mood:'angry',handR:t>c2?[700,GROUND-340]:undefined});
  title('VOR GERICHT – VOR GANZ PARIS',190,t,c0,WHITE,58);const b=popA(t,c2);if(b.a>0){x.save();x.globalAlpha=b.a;bubble(560,330,560,110,t>c3?'… DER STAATSANWALT!':'MEIN VATER IST …',{fill:'#a3242e',size:38});x.restore();}
  if(t>c3){shake(t,c3,0.5,10);for(let i=0;i<6;i++)txt('!',200+i*300,640+Math.sin(t*6+i)*10,60,YEL,900);}}
function k9Poison(t){const c0=q('zerbricht'),c1=q('mit gift'),c2=q('erbe'),c3=q('vergiftet sie'),c4=q('verliert den verstand');bg(0,NIGHT);ground();
  person('madame',600,GROUND,1,{mood:t>c3?'sleep':'angry',handR:[760,620]});vial(790,560,0.9);pp('SEINE FRAU',600,280,t,c0+0.5,PURP,36);
  if(t>c1){for(let i=0;i<4;i++){const a=popA(t,c1+i*0.25);if(a.a>0){x.save();x.globalAlpha=a.a;crossG(1150+i*160,GROUND-160,0.6);x.restore();}}pp('MEHRERE TOTE',1390,330,t,c1+0.2,RED,34);}
  pp('FÜR DAS ERBE IHRES SOHNES',1390,440,t,c2,GOLD,30);
  dark(p(t,c3,c3+1.2)*0.85);
  if(t>c4){const a=p(t,c4,c4+0.5);x.save();x.globalAlpha=a;const X=W/2,Y=600;person('villefort',X,GROUND,1,{mood:'shock'});x.strokeStyle=WHITE;x.lineWidth=4;for(const sx of [-1,1]){x.beginPath();for(let i=0;i<40;i++){const an=i*0.5+t*6,r=i*0.6;x.lineTo(X+sx*18+Math.cos(an)*r,GROUND-340+Math.sin(an)*r);}x.stroke();}x.restore();pp('VILLEFORT VERLIERT DEN VERSTAND',W/2,200,t,c4,WHITE,34);}}
function k9Doubt(t){const c0=q('vor dem toten kind'),c1=q('angst vor sich'),c2=q('unschuldiger'),c3=q('gerechtigkeit'),c4=q('gott gespielt');bg(0,{top:'#101018',mid:'#1a1a28',bot:'#0c0c14',stars:false});ground();
  crossG(1300,GROUND,0.7);person('graf',800,GROUND,1.05,{mood:t>c1?'shock':'sleep',beard:true});pp('EIN UNSCHULDIGER',1300,520,t,c2,GREY,32);
  if(t>c1&&t<c3)title('ANGST VOR SICH SELBST',220,t,c1,WHITE,64);
  if(t>c3){const k=p(t,c3,c3+0.6);card(W/2,250,980,150,GOLD,1,1);txt('GERECHTIGKEIT',-220,0,44,GOLD,900);if(t>c4){txt('→',40,0,50,WHITE,900);txt('GOTT GESPIELT',260,0,44,RED,900);}x.restore();}vign(0.7);}
function k9Forgive(t){const c0=q('bei danglars'),c1=q('verzeiht'),c2=q('segelt edmond'),c3=q('letzte botschaft'),c4=q('warten und hoffen');
  if(t<c2){bg(0,{top:'#1a120c',mid:'#241810',bot:'#120c08',stars:false});ground(0.5);person('danglars',600,GROUND,1,{mood:t>c1?'happy':'shock'});person('graf',1300,GROUND,1.05,{mood:'neutral',handL:[1150,620]});
    pp('ER HÖRT AUF',W/2,250,t,c0+0.4,WHITE,40);pp('VERZEIHT IHM',W/2,370,t,c1,GREEN,40);return;}
  bg(0,DUSK);circ(W/2,700,160,'#F2B04E');sea(700,t,1,'#3a2a5a');const k=p(t,c2,c4+3);shipSide(lerp(900,1500,k),700,lerp(0.5,0.25,k),Math.sin(t)*0.02);
  if(t>c3&&t<c4)title('DIE GANZE WEISHEIT IN ZWEI WORTEN:',230,t,c3,WHITE,52);if(t>c4)bigTxt('WARTEN UND HOFFEN',W/2,250,t,c4,GOLD,100);}
// ===== K10 Der echte Fall =====
function k10Real(t){const c0=q('das verrückte'),c1=q('nicht komplett'),c2=q('polizei-archivars'),c3=q('paris'),c4=q('achtzehnhundertsieben');bg();ground();
  bigTxt('ES GAB IHN WIRKLICH?',W/2,220,t,c0,YEL,90);person('mann',420,GROUND,1,{mood:'think'});pp('A. DUMAS',420,380,t,c1,WHITE,32);
  const a=popA(t,c2);x.save();x.globalAlpha=a.a;x.translate(1100,560);x.scale(a.sc,a.sc);rr(-200,-160,400,320,12);x.fillStyle='#5a4a3a';x.fill();x.strokeStyle=GOLD;x.lineWidth=5;x.stroke();txt('POLIZEI-',0,-40,40,GOLD,900);txt('ARCHIV',0,20,40,GOLD,900);txt('J. PEUCHET · 1838',0,100,22,PAPER,800);x.restore();
  const b=popA(t,c4);box(1600,500,340,180,'1807','PARIS',RED,b.a,b.sc);}
function k10Picaud(t){const c0=q('pierre picaud'),c1=q('verlobt'),c2=q('drei neidische'),c3=q('spion'),c4=q('sieben jahre');bg();ground();
  person('picaud',520,GROUND,1,{mood:t>c3?'shock':'happy'});pp('PIERRE PICAUD · SCHUHMACHER',520,250,t,c0,YEL,34);if(t>c1&&t<c2+1){person('mercedes',760,GROUND,0.9,{mood:'happy'});heartIcon(640,420,0.6);}
  for(let i=0;i<3;i++){const a=p(t,c2+i*0.25,c2+i*0.25+0.5);person('mann',1150+i*200,GROUND,0.85,{mood:'angry',a,handL:[1150+i*200-140,GROUND-330]});}pp('3 NEIDISCHE FREUNDE',1350,250,t,c2,RED,34);
  pp('ANGEBLICH SPION',520,370,t,c3,RED,32);
  const b=popA(t,c4);if(card(W/2,560,560,200,WHITE,b.a,b.sc)){txt('PICAUD: 7 JAHRE',0,-30,40,YEL,900);txt('EDMOND IM BUCH: 14 JAHRE',0,40,28,GREY,800);x.restore();}}
function k10Prison(t){const c0=q('dort pflegt'),c1=q('vererbt'),c2=q('rächt sich'),c3=q('einen nach dem');cellBg(t);
  if(t<c2){person('picaud',600,GROUND,1,{mood:'think',handR:[760,700]});circ(900,GROUND-110,44,'#14224a',WHITE,8);face(900,GROUND-110,44,'sleep');rr(940,GROUND-130,260,46,18);x.fillStyle='#5a4030';x.fill();bed(1050,GROUND+20,420);
    pp('REICHER, KRANKER MITGEFANGENER',1050,330,t,c0,WHITE,30);if(t>c1){chest(1500,760,0.6,1,t);pp('ERBT DEN SCHATZ',1500,520,t,c1,GOLD,32);}vign(0.6);return;}
  bg(0,NIGHT);ground();person('picaud',420,GROUND,1,{mood:'angry'});bigTxt('RACHE',420,240,t,c2,RED,90);
  for(let i=0;i<3;i++){const c=c3+i*0.45;person('mann',1000+i*280,GROUND,0.85,{mood:t>c?'sleep':'shock'});if(t>c)bigX(1000+i*280,GROUND-200,1,p(t,c,c+0.3));}}
function k10End(t){const c0=q('doch seine'),c1=q('selbst getötet'),c2=q('ob jedes'),c3=q('niemand sicher');bg();
  const a=popA(t,c0);if(card(500,470,640,460,GOLD,a.a,a.sc)){txt('IM BUCH',0,-170,38,GOLD,900);shipSide(0,40,0.3,0);txt('WARTEN UND HOFFEN',0,150,34,WHITE,900);x.restore();}
  const b=popA(t,c1);if(card(1420,470,640,460,RED,b.a,b.sc)){txt('IN ECHT',0,-170,38,RED,900);crossG(0,90,0.9);txt('PICAUD WIRD GETÖTET',0,150,34,WHITE,900);x.restore();}
  txt('VS',W/2,470,60,WHITE,900);pp('DETAILS UNSICHER',W/2,820,t,c2,GREY,34);}
function k10Ask(t){const c0=q('die frage'),c1=q('alles nimmt'),c2=q('verzeihen oder'),c3=q('rache'),c4=q("schreib's");bg(0,NIGHT);
  title('WAS WÜRDEST DU TUN?',220,t,c0,WHITE,74);
  const a=popA(t,c0+0.3);if(card(560,560,620,380,GREEN,a.a,a.sc)){heartIcon(0,-40,1.3,GREEN);txt('VERZEIHEN',0,110,56,GREEN,900);x.restore();}
  const b=popA(t,c0+0.7);if(card(1360,560,620,380,RED,b.a,b.sc)){x.save();x.translate(0,-50);x.rotate(0.6);line(-110,0,90,0,'#d8dce6',16);line(-75,-36,-75,36,GOLD,12);x.restore();txt('RACHE',0,110,56,RED,900);x.restore();}
  txt('ODER',W/2,560,44,WHITE,900);pp("SCHREIB'S IN DIE KOMMENTARE",W/2,850,t,c4,YEL,40);}
const SCENELIST=[
 [0,k1Arrest],['trotzdem verschwindet',k1Fortress],['und als er zurückkommt',k1Return],['das ist die geschichte',k1Book],['ich erzähle dir',k1Plan],
 ['marseille im jahr',k2Harbor],['der kapitän seines',k2Captain],['der reeder ist',k2Promise],['und an land',k2Mercedes],['edmond hat einen alten',k2Life],['und genau das',k2Problem],
 ['da ist danglars',k3Danglars],['da ist fernand',k3Fernand],['und da ist caderousse',k3Cad],['in einer kneipe',k3Tavern],['er weiß etwas',k3Elba],['danglars schreibt',k3Write],['fernand bringt',k3Post],['ein paar tage später',k3Party],
 ['edmond wird zum',k4Villefort],['zuerst sieht es',k4Innocent],['doch dann sieht',k4Letter],['also verbrennt',k4Burn],['und dann lässt er',k4Ifboat],
 ['edmond sitzt in',k5Cell],['am anfang schreit',k5Despair],['doch eines nachts',k5Scratch],['es ist ein alter',k5Faria],['die beiden werden',k5Lessons],['und dann stellt',k5Questions],['zum ersten mal begreift',k5Hate],
 ['faria ist krank',k6Secret],['kurz darauf stirbt',k6Death],['und edmond hat eine',k6Swap],['in der nacht kommen',k6Carry],['das château',k6Sea],['nach vierzehn jahren ist',k6Free],
 ['edmond schafft es',k7Treasure],['dann fährt er',k7Home],['aber bevor er',k7Reward],['dann verschwindet edmond',k7Paris],['und die drei männer',k7Top],
 ['der graf wird ihr',k8Friend],['zuerst fernand',k8FernandPast],['die tochter lebt',k8Testify],['dann danglars',k8Danglars],['er besticht',k8Telegraph],['am ende flieht',k8Bandits],
 ['und dann villefort',k9Secret],['es ist heute',k9Court],['gleichzeitig zerbricht',k9Poison],['und edmond steht',k9Doubt],['bei danglars hört',k9Forgive],
 ['und jetzt das',k10Real],['ein schuhmacher',k10Picaud],['dort pflegt',k10Prison],['doch seine geschichte',k10End],['aber die frage',k10Ask]];
