// Kapitel 1–5
// ===== K1 Einstieg =====
function k1Arrest(t){const c0=q('verhaftet'),c1=q('er hat nichts');bg(0,{top:'#3a2a40',mid:'#6a4a50',bot:'#2a2030',stars:false});
  // Hochzeitstafel
  for(let i=0;i<7;i++){x.strokeStyle=['#F5B83D','#E5484D','#5B9BE6','#3FBF7F'][i%4];x.lineWidth=4;x.beginPath();x.moveTo(i*300,140);x.quadraticCurveTo(i*300+150,200,i*300+300,140);x.stroke();}
  table(W/2+250,GROUND,700);for(const X of [1270,1420,1560])mug(X,GROUND-180,1);bottleW(1650,GROUND-210,1.2);
  const k=eio(p(t,c0-0.4,c0+0.6));
  person('mercedes',1260,GROUND,0.95,{mood:t>c0?'shock':'happy'});
  person('edmond',lerp(760,560,k),GROUND,1,{mood:t>c0?'shock':'happy',handL:t>c0?[lerp(760,560,k)-80,GROUND-330]:undefined,handR:t>c0?[lerp(760,560,k)+80,GROUND-330]:undefined});
  if(t>c0-0.5){const a=p(t,c0-0.6,c0);x.save();x.globalAlpha=a;person('soldat',lerp(-100,330,k),GROUND,1,{mood:'angry'});person('soldat',lerp(-250,150,k),GROUND,1,{mood:'angry'});x.restore();}
  if(t>c0)redT0(p(t,c0,c0+0.3)*0.6);
  bigTxt('VERHAFTET – AM HOCHZEITSTAG',W/2,230,t,c0+0.2,WHITE,72);pp('UNSCHULDIG',560,330,t,c1,YEL,40);}
function redT0(a){x.save();x.globalAlpha=a*0.45;x.fillStyle='#7a1018';x.fillRect(-200,-200,W+400,H+400);x.restore();}
function k1Fortress(t){const c0=q('vierzehn jahre'),c1=q('festung'),c2=q('ohne prozess'),c3=q('ohne urteil'),c4=q('ohne dass draußen');bg(0,NIGHT);circ(1600,230,70,'#E9EEF7');
  sea(720,t,1,SEA2);x.save();x.translate(0,Math.sin(t)*4);fortress(760,760,0.95,{lit:0.4});x.restore();
  const n=Math.round(14*eio(p(t,c0-0.2,c0+1.8)));box(1500,480,430,190,String(n),'JAHRE',YEL,popA(t,c0-0.2).a,popA(t,c0-0.2).sc);
  pp('OHNE PROZESS',330,240,t,c2,WHITE,36);pp('OHNE URTEIL',330,350,t,c3,WHITE,36);pp('NIEMAND WEISS, WO ER IST',420,460,t,c4,RED,36);vign(0.5);}
function k1Return(t){const c0=q('und als er'),c1=q('reichsten'),c2=q('neuen namen'),c3=q('rache'),c4=q('die ihm alles');bg(0,NIGHT);parisSky(GROUND,0.7);ground();
  coinRain(t,c1-0.2,40,0.9*(1-p(t,c3-0.5,c3)));const s=popA(t,c0);x.save();x.globalAlpha=s.a;person('graf',W/2,GROUND,1.05,{mood:t>c3?'angry':'neutral'});x.restore();
  pp('EINER DER REICHSTEN MÄNNER FRANKREICHS',W/2,200,t,c1,GOLD,34);pp('NEUER NAME',560,420,t,c2,WHITE,36);
  if(t>c3){redT0(p(t,c3,c3+0.4)*0.7);bigTxt('RACHE',W/2,340,t,c3,RED,170);}
  for(let i=0;i<3;i++){const a=p(t,c4+i*0.25,c4+i*0.25+0.4);silh(1250+i*190,GROUND,0.8,a,a);}}
function k1Book(t){const c0=q('das ist die')+0.3,c1=q('fast zweihundert'),c2=q('millionen menschen');bg();ground();
  const a=popA(t,c0-0.3);x.save();x.globalAlpha=a.a;x.translate(560,520);x.scale(a.sc,a.sc);x.rotate(-0.06+Math.sin(t)*0.02);bookC(0,0,1);x.restore();
  const b=popA(t,c1);box(1330,360,560,200,'≈ 180 JAHRE','ERSCHIENEN 1844',YEL,b.a,b.sc);
  if(t>c2){const k=p(t,c2,c2+1.2);for(let i=0;i<14;i++){if(i/14>k)break;stick(1030+(i%7)*90,GROUND-((i>6)?0:60),0.42,{mood:'happy'});}pp('MILLIONEN LESER',1330,560,t,c2+0.3,WHITE,34);}}
function k1Plan(t){const c0=q('ich erzähle'),c1=q('vom verrat'),c2=q('und am ende'),c3=q('wirklich gegeben');bg();
  const S=[['VERRAT',RED],['GEFÄNGNIS',GREY],['SCHATZ',GOLD],['RACHE',RED]];
  for(let i=0;i<4;i++){const at=Math.min(c1,c0+0.6)+i*0.45,a=popA(t,at);if(!card(300+i*440,430,330,300,S[i][1],a.a,a.sc))continue;
    if(i===0)letter(0,-30,110,{rot:-0.1});if(i===1){for(let j=0;j<4;j++)line(-70+j*46,-110,-70+j*46,40,'#9aa0ae',10);rr(-90,-120,180,170,10);x.strokeStyle='#9aa0ae';x.lineWidth=6;x.stroke();}
    if(i===2)chest(0,10,0.5,1,t);if(i===3){x.save();x.translate(0,-30);x.rotate(0.6);line(-90,0,70,0,'#d8dce6',14);line(-60,-30,-60,30,GOLD,10);x.restore();}
    txt(S[i][0],0,105,36,S[i][1],900);x.restore();if(i<3)arrow(470+i*440,430,510+i*440,430,p(t,at+0.2,at+0.5),WHITE,6);}
  title('DIE GANZE GESCHICHTE',200,t,c0,WHITE,64);pp('+ DER ECHTE FALL DAHINTER?',W/2,760,t,c2,YEL,40);if(t>c3)bigTxt('?',1650,760,t,c3,YEL,140);}
// ===== K2 Der glücklichste Tag =====
function harborBg(t,o={}){bg(0,o.sky||DAY);if(!o.sky){CLOUDCOL='#5a7fc0';cloudLayer(t,20,220,1.1,0.6,2,4);CLOUDCOL='#22346a';}houses(700,1,1);sea(700,t,1,SEA);quay(860);for(const X of [300,700,1100])bollard(X,860);}
function k2Harbor(t){const c0=q('marseille'),c1=q('edmond dantès'),c2=q('neunzehn'),c3=q('seemann'),c4=q('langen reise');harborBg(t);
  const k=eo(p(t,c0-0.5,c4+1.2));x.save();shipSide(lerp(2300,1420,k),720,0.62,Math.sin(t*1.2)*0.02);x.restore();
  bigTxt('MARSEILLE, 1815',W/2,220,t,c0,WHITE,84);
  const a=popA(t,c1);x.save();x.globalAlpha=a.a;person('edmond',560,860,0.95,{mood:'happy',walk:t>c4?t*5:undefined});x.restore();
  pp('EDMOND DANTÈS',560,330,t,c1+0.1,YEL,40);pp('19 JAHRE',380,430,t,c2,WHITE,32);pp('SEEMANN',720,430,t,c3,WHITE,32);}
function k2Captain(t){const c0=q('kapitän seines'),c1=q('gestorben'),c2=q('und edmond hat'),c3=q('sicher nach hause');bg(0,DAY);sea(620,t,1,SEA);
  const k=eio(p(t,c2,c3+1.5));x.save();shipSide(lerp(700,1250,k),640,0.75,Math.sin(t*1.4)*0.03);x.restore();
  const a=popA(t,c1);if(card(380,300,420,200,GREY,a.a,a.sc)){crossG(-110,60,0.6);txt('KAPITÄN',50,-20,40,WHITE,900);txt('UNTERWEGS †',50,40,30,GREY,800);x.restore();}
  pp('EDMOND STEUERT DAS SCHIFF',W/2,220,t,c2,YEL,38);pp('SICHER NACH HAUSE ✓',1500,880,t,c3,GREEN,36);}
function k2Promise(t){const c0=q('der reeder'),c1=q('verspricht'),c2=q('der neue kapitän'),c3=q('mit neunzehn');harborBg(t);
  person('reeder',1150,860,1,{mood:'happy',handL:[1020,620]});const capt=t>c2+0.3;person(capt?'kapitaen':'edmond',820,860,1,{mood:'happy',handR:[960,620]});
  nameTag('DER REEDER',1150,350,t,c0,WHITE,30);
  const b=popA(t,c1);if(b.a>0){x.save();x.globalAlpha=b.a;bubble(1420,300,520,120,'DU WIRST KAPITÄN!',{fill:'#2E5AA8',size:42});x.restore();}
  if(capt)for(let i=0;i<12;i++){const a=i/12*6.28+t;circ(820+Math.cos(a)*(120+30*p(t,c2+0.3,c2+1)),440+Math.sin(a)*60,5,GOLD);}
  const d=popA(t,c3);box(420,330,340,190,'19','JAHRE ALT!',YEL,d.a,d.sc);}
function k2Mercedes(t){const c0=q('mercédès'),c1=q('die liebe'),c2=q('heiraten');harborBg(t);
  person('edmond',780,860,1,{mood:'happy',handR:[900,620]});person('mercedes',1050,860,1,{mood:'happy',handL:[930,620]});
  nameTag('MERCÉDÈS',1050,340,t,c0,PINK,34);if(t>c1){const k=popA(t,c1);x.save();x.globalAlpha=k.a;heartIcon(915,380+Math.sin(t*3)*8,1.2*k.sc*(1+0.06*Math.sin(t*6)));x.restore();}
  const r=popA(t,c2);if(card(1520,420,420,220,GOLD,r.a,r.sc)){rings(0,-30,1.1);txt('HOCHZEIT',0,60,40,GOLD,900);x.restore();}pp('IN WENIGEN TAGEN',1520,580,t,c2+0.3,WHITE,30);}
function k2Life(t){const c0=q('alten vater'),c1=q('eine frau'),c2=q('eine zukunft'),c3=q('ehrlich'),c4=q('fleißig'),c5=q('freundlich');bg();ground();
  const I=[[c0,'VATER',380,'vater'],[c1,'LIEBE',W/2,'mercedes'],[c2,'ZUKUNFT',1540,null]];
  for(const [c,s,X,w] of I){const a=popA(t,c);if(a.a<=0)continue;x.save();x.globalAlpha=a.a;if(w)person(w,X,700,0.75,{mood:'happy'});else{shipSide(X,600,0.35,0);circ(X+150,300,50,GOLD);}
    checkM(X-120,780,1,p(t,c+0.2,c+0.6));txt(s,X+20,780,44,WHITE,900,'center');x.restore();}
  pp('EHRLICH',560,200,t,c3,GREEN,34);pp('FLEISSIG',W/2,200,t,c4,GREEN,34);pp('FREUNDLICH',1360,200,t,c5,GREEN,34);}
function k2Problem(t){const c0=q('genau das'),c1=q('sein problem'),c2=q('nicht jeder');bg(0,NIGHT);ground();
  person('edmond',W/2,GROUND,1.05,{mood:t>c2+0.8?'think':'happy'});
  for(let i=0;i<3;i++){const a=p(t,c1+i*0.35,c1+i*0.35+0.6);silh(420+i*260+(i===2?660:0),GROUND,0.9,a,a);}
  title('NICHT JEDER FREUT SICH',230,t,c2,RED,74);vign(0.6);}
// ===== K3 Der Verrat =====
function introCard(t,who,name,role,motive,c0,c1,c2,col){bg();ground();const a=popA(t,c0);x.save();x.globalAlpha=a.a;person(who,620,GROUND,1.15,{mood:t>c2?'angry':'neutral'});x.restore();
  pp(name,1300,330,t,c0+0.1,col,56);pp(role,1300,460,t,c1,WHITE,36);pp(motive,1300,600,t,c2,RED,36);}
function k3Danglars(t){const c0=q('danglars'),c1=q('zahlmeister'),c2=q('selbst kapitän');introCard(t,'danglars','DANGLARS','ZAHLMEISTER AUF DEM SCHIFF','WOLLTE SELBST KAPITÄN WERDEN',c0,c1,c2,'#3FBF7F');
  const m=popA(t,q('hasst edmond'));if(m.a>0){x.save();x.globalAlpha=m.a;txt('NEID',1300,740,60,RED,900);x.restore();}}
function k3Fernand(t){const c0=q('fernand'),c1=q('fischer'),c2=q('der mercédès'),c3=q('keine chance');introCard(t,'fernand','FERNAND','FISCHER','LIEBT MERCÉDÈS',c0,c1,c2,'#E5484D');
  const a=popA(t,c3);if(a.a>0){x.save();x.globalAlpha=a.a;x.translate(1300,760);x.scale(a.sc,a.sc);heartIcon(-40,0,0.9,PINK);line(-40,-40,-30,0,DARK,6);line(-30,0,-50,30,DARK,6);txt('KEINE CHANCE',150,0,40,WHITE,900);x.restore();}}
function k3Cad(t){const c0=q('caderousse'),c1=q('der nachbar'),c2=q('neidischer trinker'),c3=q('nichts tut');introCard(t,'caderousse','CADEROUSSE','DER NACHBAR','NEIDISCHER TRINKER',c0,c1,c2,ORANGE);
  pp('SIEHT ALLES – TUT NICHTS',1300,740,t,c3,GREY,34);}
function k3Tavern(t){const c0=q('kneipe'),c1=q('hat eine idee');bg(0,{top:'#1a120c',mid:'#2a1c12',bot:'#1a120c',stars:false});
  for(let i=0;i<13;i++){x.fillStyle=i%2?'#3a2618':'#33200f';x.fillRect(i*150,100,150,800);}ground(0.6);
  table(W/2,GROUND,820);candle(W/2,GROUND-180,1.2,t);mug(760,GROUND-180,1);mug(1180,GROUND-180,1);
  person('fernand',560,GROUND,0.95,{mood:'angry'});person('danglars',1360,GROUND,0.95,{mood:t>c1?'happy':'think'});person('caderousse',1640,GROUND,0.9,{mood:'neutral'});
  title('IN DER KNEIPE',220,t,c0,ORANGE,64);bulb(1360,340,1,p(t,c1,c1+0.3));vign(0.6);}
function k3Elba(t){const c0=q('der tote kapitän'),c1=q('insel elba'),c2=q('napoleon');medMap(t);
  placeDot('marseille','MARSEILLE',t,c0-0.3);placeDot('elba','ELBA',t,c1);route([[640,440],[900,520],[1250,470]],p(t,c1,c1+1.2));
  const a=popA(t,c0);if(card(420,750,520,200,WHITE,a.a,a.sc)){letter(-170,0,90,{rot:-0.15});txt('LETZTER AUFTRAG',60,-30,34,YEL,900);txt('BRIEF VON ELBA HOLEN',60,30,28,WHITE,800);x.restore();}
  const b=popA(t,c2);if(card(1500,780,520,220,GOLD,b.a,b.sc)){bicorne(-150,10,0.75);txt('NAPOLEON',70,-30,42,GOLD,900);txt('VERBANNT AUF ELBA',70,30,28,WHITE,800);x.restore();}}
function k3Write(t){const c0=q('linken hand'),c1=q('anonymen brief'),c2=q('staatsanwalt'),c3=q('darin steht'),c4=q('agent napoleons');bg(0,{top:'#1a120c',mid:'#2a1c12',bot:'#1a120c',stars:false});candle(330,880,1.5,t);
  const L=['AN DEN','STAATSANWALT','','EDMOND DANTÈS','IST EIN AGENT','NAPOLEONS!'];const n=t<c3?(t>c2?2:0):Math.min(6,2+Math.floor((t-c3)*3));
  letter(W/2,540,440,{lines:L.slice(0,n).concat(Array(6-n).fill('')),seal:false});
  // linke Hand mit Feder
  const hx=W/2-120+((t*80)%240),hy=560+Math.sin(t*9)*10;x.save();x.strokeStyle=WHITE;x.lineWidth=14;x.lineCap='round';x.beginPath();x.moveTo(hx-500,hy+300);x.lineTo(hx-60,hy+70);x.stroke();circ(hx-40,hy+60,28,'#14224a',WHITE,7);line(hx-30,hy+40,hx+40,hy-90,'#F4F6FA',5);x.fillStyle=WHITE;x.beginPath();x.moveTo(hx+40,hy-90);x.quadraticCurveTo(hx+90,hy-130,hx+70,hy-180);x.quadraticCurveTo(hx+30,hy-120,hx+40,hy-90);x.fill();x.restore();
  pp('MIT DER LINKEN HAND',W/2,170,t,c0,YEL,38);pp('= KEINE ERKENNBARE SCHRIFT',1500,330,t,c0+1.2,WHITE,30);pp('ANONYM',1500,430,t,c1,RED,36);}
function k3Post(t){const c0=q('fernand bringt'),c1=q('zur post');harborBg(t);
  const X=lerp(300,1300,p(t,c0,c1+1.2));person('fernand',X,860,0.95,{walk:t*6,mood:'angry',handR:[X+70,560]});letter(X+80,540,60,{rot:0.2});
  rr(1450,560,140,300,16);x.fillStyle='#2E5AA8';x.fill();x.strokeStyle=WHITE;x.lineWidth=6;x.stroke();rr(1470,620,100,20,6);x.fillStyle='#0a0d18';x.fill();txt('POST',1520,720,30,WHITE,900);
  pp('FERNAND BRINGT DEN BRIEF WEG',W/2,220,t,c0,RED,38);}
function k3Party(t){const c0=q('verlobungsfeier'),c1=q('alle lachen'),c2=q('da klopft'),c3=q('soldaten'),c4=q('sie sind verhaftet');
  x.save();shake(t,c2,0.5,14);shake(t,c2+0.45,0.4,12);bg(0,{top:'#3a2a40',mid:'#6a4a50',bot:'#2a2030',stars:false});
  for(let i=0;i<7;i++){x.strokeStyle=['#F5B83D','#E5484D','#5B9BE6','#3FBF7F'][i%4];x.lineWidth=4;x.beginPath();x.moveTo(i*300,140);x.quadraticCurveTo(i*300+150,200,i*300+300,140);x.stroke();}ground(0.6);
  rr(80,330,230,570,10);x.fillStyle=WOOD;x.fill();x.strokeStyle=WHITE;x.lineWidth=6;x.stroke();circ(270,620,10,GOLD);
  const sh=t>c2&&t<c3;const ok=t>c3;const m=ok?'shock':'happy';table(1150,GROUND,800);bottleW(1150,GROUND-210,1.2);
  person('vater',820,GROUND,0.9,{mood:m});person('edmond',1050,GROUND,1,{mood:m,handR:t<c2?[1150,520+Math.sin(t*8)*20]:undefined});person('mercedes',1280,GROUND,0.95,{mood:m});person('caderousse',1520,GROUND,0.9,{mood:m});
  if(sh)txt('KLOPF! KLOPF!',300,260,60,YEL,900);
  if(ok){const a=p(t,c3,c3+0.4);x.save();x.globalAlpha=a;person('soldat',260,GROUND,1,{mood:'angry'});person('soldat',480,GROUND,1,{mood:'angry'});x.restore();}
  x.restore();pp('VERLOBUNGSFEIER',W/2,230,t,c0,PINK,40);if(t>c4){redT0(p(t,c4,c4+0.3)*0.7);bigTxt('VERHAFTET!',W/2,330,t,c4,WHITE,120);}}
// ===== K4 Der Staatsanwalt =====
function office(t){bg(0,{top:'#1a1824',mid:'#262234',bot:'#16141e',stars:false});for(let i=0;i<4;i++){rr(140+i*440,170,300,420,8);x.fillStyle='#2e2a3e';x.fill();}ground(0.6);}
function k4Villefort(t){const c0=q('stellvertretenden'),c1=q('ehrgeizigen'),c2=q('villefort');office(t);
  person('soldat',260,GROUND,0.95,{mood:'neutral'});person('edmond',560,GROUND,1,{mood:'shock'});
  rr(1050,GROUND-200,620,40,8);x.fillStyle=WOOD;x.fill();x.strokeStyle=WHITE;x.lineWidth=5;x.stroke();person('villefort',1360,GROUND,1.05,{mood:'think'});candle(1580,GROUND-200,1,t);
  pp('VILLEFORT',1360,300,t,c2,WHITE,50);pp('STELLV. STAATSANWALT',1360,410,t,c0,GREY,32);pp('EHRGEIZIG',1360,500,t,c1,ORANGE,34);}
function k4Innocent(t){const c0=q('zuerst sieht'),c1=q('unschuldig'),c2=q('einfacher seemann');office(t);
  person('edmond',620,GROUND,1,{mood:'happy'});person('villefort',1300,GROUND,1.05,{mood:'happy'});
  const a=popA(t,c1);if(a.a>0){x.save();x.globalAlpha=a.a;checkM(960,420,1.6,p(t,c1,c1+0.5));x.restore();}pp('UNSCHULDIG',960,600,t,c1+0.2,GREEN,42);pp('NUR EIN SEEMANN MIT EINEM AUFTRAG',W/2,230,t,c2,WHITE,34);}
function k4Letter(t){const c0=q('doch dann'),c1=q('und erstarrt'),c2=q('adressiert'),c3=q('eigenen vater'),c4=q('anhänger napoleons'),c5=q('karriere vorbei');office(t);
  const m=t>c1?'shock':'think';person('villefort',420,GROUND,1.1,{mood:m,handR:[560,560]});if(t>c1)sweat(470,420,t);
  const a=popA(t,c0);x.save();x.globalAlpha=a.a;x.translate(1150,520);x.scale(a.sc,a.sc);letter(0,0,420,{lines:t>c2?['AN HERRN','NOIRTIER','IN PARIS','','',''] :[],seal:true});x.restore();
  if(t>c3){bigTxt('= SEIN VATER!',1150,150,t,c3,RED,70);}
  const b=popA(t,c4);if(b.a>0){x.save();x.globalAlpha=b.a;bicorne(1620,560,0.6*b.sc);txt('NAPOLEON-FAN',1620,660,28,GOLD,900);x.restore();}
  if(t>c5){const k=eio(p(t,c5,c5+1));card(1620,820,360,140,RED,1,1);txt('KARRIERE',0,-30,30,WHITE,900);rr(-140,10,280,30,10);x.fillStyle='#22305a';x.fill();rr(-140,10,280*(1-k*0.95),30,10);x.fillStyle=RED;x.fill();x.restore();}}
function k4Burn(t){const c0=q('verbrennt'),c1=q('er lächelt'),c2=q('bald frei');office(t);person('edmond',420,GROUND,1,{mood:t>c1?'happy':'shock'});
  person('villefort',1450,GROUND,1.05,{mood:t>c1?'happy':'angry'});candle(W/2,GROUND-60,2,t);
  const k=p(t,c0,c0+2.5);if(k<1){x.save();x.globalAlpha=1-p(k,0.75,1);letter(W/2,GROUND-420+k*80,200*(1-k*0.6),{rot:Math.sin(t*3)*0.1});x.restore();if(k>0)flame(W/2,GROUND-300+k*60,1.3*(1-k*0.5),t);}
  for(let i=0;i<8;i++){const ph=(t*0.5+i/8)%1;if(t<c0)break;x.save();x.globalAlpha=(1-ph)*0.5;circ(W/2+Math.sin(i*2+t)*40,GROUND-380-ph*300,8+ph*20,'#555a66');x.restore();}
  const b=popA(t,c2);if(b.a>0){x.save();x.globalAlpha=b.a;bubble(1450,330,480,110,'SIE SIND BALD FREI.',{fill:'#2E5AA8',size:38});x.restore();}pp('LÜGE',1450,480,t,c2+0.8,RED,36);}
function k4Ifboat(t){const c0=q('heimlich wegbringen'),c1=q('château'),c2=q('felsen vor'),c3=q('kein prozess'),c4=q('keine akte'),c5=q('niemand wird');bg(0,NIGHT);circ(300,220,60,'#E9EEF7');
  sea(650,t,1,SEA2);fortress(1380,690,0.75,{lit:0.3});const k=p(t,c0,c5);x.save();x.translate(lerp(200,980,k),700+Math.sin(t*2)*6);rowboat(0,0,1,Math.sin(t*2)*0.04);
  person('soldat',-90,-20,0.45,{mood:'neutral',gun:false});person('edmond',20,-20,0.45,{mood:'shock'});person('soldat',120,-20,0.45,{mood:'neutral',gun:false});x.restore();
  bigTxt("CHÂTEAU D'IF",1380,230,t,c1,WHITE,84);pp('GEFÄNGNIS AUF EINEM FELSEN',1380,330,t,c2,GREY,32);
  pp('KEIN PROZESS',360,820,t,c3,RED,34);pp('KEINE AKTE',800,880,t,c4,RED,34);pp('NIEMAND FRAGT NACH IHM',1500,880,t,c5,RED,34);vign(0.5);}
// ===== K5 Vierzehn Jahre =====
function k5Cell(t){const c0=q('dunklen zelle'),c1=q('tage werden'),c2=q('monate zu jahren');cellBg(t);
  person('edmond',1150,GROUND,1,{mood:'sleep'});const n=Math.floor(40*eio(p(t,c1-0.3,c2+1.6)));tally(200,250,n);
  const lab=t<c1+1.0?'TAGE':(t<c2?'MONATE':'JAHRE');pp(lab,1500,620,t,c1,YEL,44);vign(0.7);}
function k5Despair(t){const c0=q('schreit er'),c1=q('dann betet'),c2=q('auf zu essen'),c3=q('will sterben');cellBg(t);tally(200,250,40);
  const st=t<c1?0:t<c2?1:2;const m=['angry','think','sleep'][st];
  if(st===0)person('edmond',W/2,GROUND,1,{mood:'angry',handL:[W/2-120,GROUND-460],handR:[W/2+120,GROUND-460]});
  else if(st===1)person('edmond',W/2,GROUND,1,{mood:'think',handL:[W/2-14,GROUND-300],handR:[W/2+14,GROUND-300]});
  else{person('edmond',W/2,GROUND,1,{mood:'sleep'});x.save();x.globalAlpha=popA(t,c2).a;rr(1150,GROUND-40,140,40,20);x.fillStyle='#8a8a8a';x.fill();bread(1220,GROUND-60,0.4);bigX(1220,GROUND-80,0.6,p(t,c2,c2+0.4));x.restore();}
  if(st===0)txt('ICH BIN UNSCHULDIG!',W/2,300,56,WHITE,900);
  pp('SCHREIT',420,500,t,c0,RED,34);pp('BETET',420,610,t,c1,WHITE,34);pp('ISST NICHTS MEHR',420,720,t,c2,GREY,34);dark(p(t,c3,c3+1.2)*0.6);if(t>c3)title('ER WILL STERBEN',260,t,c3+0.2,WHITE,70);vign(0.7);}
function k5Scratch(t){const c0=q('eines nachts'),c1=q('ein kratzen'),c2=q('jemand gräbt');cellBg(t,{win:false});
  person('edmond',1000,GROUND,1,{mood:'shock',handL:[700,520]});const k=p(t,c2,c2+1.5);
  x.save();if(t>c1)x.translate(Math.sin(t*50)*3,0);hole(500,GROUND-110,110,k);x.restore();
  for(let i=0;i<10;i++){const u=(t-c2-i*0.1);if(u<0||u>1.2)continue;circ(500+(rnd(i)-0.5)*200,GROUND-110+u*u*300,6+rnd(i+1)*8,'#6a6e7a');}
  if(t>c1&&t<c2+2){x.save();x.globalAlpha=0.5+0.5*Math.sin(t*20);txt('KRATZ …',520,400,60,YEL,900);txt('KRATZ …',700,320,44,YEL,900);x.restore();}pp('IN DER WAND',W/2,200,t,c0+0.5,WHITE,34);vign(0.7);}
function k5Faria(t){const c0=q('alter gefangener'),c1=q('abbé faria'),c2=q('priester'),c3=q('tunnel gegraben'),c4=q('falschen zelle');
  if(t<c3){cellBg(t,{win:false});hole(500,GROUND-110,110,1);const k=eo(p(t,c0-0.3,c0+1));person('faria',lerp(430,640,k),GROUND,0.95,{mood:'happy',a:k});person('edmond',1150,GROUND,1,{mood:'shock'});
    pp('ABBÉ FARIA',640,300,t,c1,YEL,46);pp('PRIESTER & GELEHRTER',640,400,t,c2,WHITE,32);vign(0.6);return;}
  bg(0,CELL);x.fillStyle='#2a2832';x.fillRect(0,200,W,700);title('JAHRELANG GEGRABEN …',170,t,c3,WHITE,56);
  const C=[[350,560,'FARIA'],[1500,560,'AUSGANG?'],[1050,560,'EDMOND']];for(const [X,Y,s] of C){rr(X-150,Y-150,300,300,16);x.fillStyle='#14121a';x.fill();x.strokeStyle='#9aa0ae';x.lineWidth=6;x.stroke();txt(s,X,Y+190,30,s==='AUSGANG?'?GREEN:WHITE,900);}
  const P=[[500,620],[640,700],[800,680],[900,600],[1000,600]];x.save();x.setLineDash([16,12]);polyDraw(P,p(t,c3,c4),YEL,10);x.restore();
  if(t>c4){bigX(1050,560,1.4,p(t,c4,c4+0.4));pp('FALSCHE ZELLE',1050,330,t,c4+0.2,RED,36);}}
function k5Lessons(t){const c0=q('werden freunde'),c1=q('sein lehrer'),S=[['SPRACHEN','sprachen'],['GESCHICHTE','geschichte'],['MATHEMATIK','mathematik'],['WISSENSCHAFT','wissenschaft'],['BENEHMEN','benehmen']],c2=q('gebildeter mann');cellBg(t,{win:false});
  rr(620,220,760,420,14);x.fillStyle='#1d2a24';x.fill();x.strokeStyle=WOOD;x.lineWidth=14;x.stroke();
  S.forEach(([s,k],i)=>{const a=popA(t,q(k));if(a.a<=0)return;x.save();x.globalAlpha=a.a;txt(s,1000,280+i*74,44,i%2?YEL:WHITE,900);x.restore();});
  person('faria',400,GROUND,0.9,{mood:'happy',handR:[620,500]});person('edmond',1600,GROUND,0.9,{mood:t>c2?'happy':'think'});
  pp('FREUNDE',400,820,t,c0,GREEN,30);
  if(t>c2){const k=eio(p(t,c2,c2+0.8));card(W/2,780,640,120,GOLD,1,1);txt('SEEMANN',-180,0,34,GREY,900);arrow(-60,0,60*k,0,k,WHITE,6);txt('GELEHRTER',190,0,34,GOLD,900);x.restore();}vign(0.6);}
function k5Questions(t){const c0=q('kluge fragen'),QQ=[['WER WUSSTE VOM BRIEF?','wer hat von'],['WER WOLLTE DEINEN PLATZ?','wer wollte'],['WER LIEBT DEINE VERLOBTE?','wer liebt']],NM=[['danglars','DANGLARS'],['fernand','FERNAND'],['villefort','VILLEFORT']];bg(0,CELL);
  title('FARIAS FRAGEN',180,t,c0,YEL,60);
  QQ.forEach(([s,k],i)=>{const a=popA(t,q(k));if(a.a<=0)return;x.save();x.globalAlpha=a.a;rr(120,290+i*130,760,96,24);x.fillStyle='#101a36';x.fill();x.strokeStyle=WHITE;x.lineWidth=4;x.stroke();txt(s,500,340+i*130,36,WHITE,900);x.restore();});
  NM.forEach(([w,s],i)=>{const c=q(w);const a=popA(t,c);if(a.a<=0)return;x.save();x.globalAlpha=a.a;person(w,1100+i*280,860,0.7,{mood:'angry'});x.restore();pp(s,1100+i*280,330,t,c,RED,30);});
  pp('PLÖTZLICH ERGIBT ALLES SINN',500,740,t,q('plötzlich'),YEL,34);}
function k5Hate(t){const c0=q('begreift edmond'),c1=q('verraten hat'),c2=q('aus verzweiflung'),c3=q('hass');cellBg(t);
  person('edmond',W/2,GROUND,1.1,{mood:t>c2?'angry':'shock'});if(t>c3){redT0(p(t,c3,c3+0.5));bigTxt('HASS',W/2,300,t,c3,RED,200);}else pp('ER WURDE VERRATEN',W/2,250,t,c1,WHITE,40);
  pp('VERZWEIFLUNG',420,500,t,c2,GREY,34);if(t>c3)arrow(420,560,820,560,p(t,c3,c3+0.4),RED,8);vign(0.7);}
