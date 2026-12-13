// Kapitel 1–5
const NIGHT={top:'#04060f',mid:'#0c1532',bot:'#0a1230'};
const DAY={top:'#1d3d7a',mid:'#3a68b0',bot:'#5a86c4',stars:false};
// ===== K1 Einstieg =====
function k1Blink(t){const b=q('blinzelst'),v=q('verschwunden');bg(0,DAY);CLOUDCOL='#5a7fc0';cloudLayer(t,30,200,1.2,0.7,1,5);CLOUDCOL='#22346a';
  skyline(GROUND,1);street();
  const P=[[300,0],[520,1],[760,2],[1050,3],[1290,4],[1550,5]];
  for(const [X,i] of P){const gone=t>v+i*0.12;const k=p(t,v+i*0.12,v+i*0.12+0.6);if(!gone)stick(X+Math.sin(t*1.5+i)*30,GROUND,0.75,{walk:t*5+i,mood:i%2?'happy':'neutral'});poof(X+Math.sin(t*1.5+i)*30,GROUND,k,0.75);}
  // Blinzeln: Augenlider von oben und unten
  const e=Math.max(p(t,b,b+0.18)*(1-p(t,b+0.22,b+0.4)),p(t,v-0.25,v-0.08)*(1-p(t,v-0.02,v+0.2)));if(e>0){x.fillStyle='#000';x.fillRect(0,0,W,H*0.5*e);x.fillRect(0,H-H*0.5*e,W,H*0.5*e);}
  bigTxt('ALLE MENSCHEN – WEG.',W/2,250,t,v+0.6,WHITE,84);}
function k1Count(t){const c=q('alle acht milliarden');bg(0,NIGHT);earthDay(W/2,560,300);
  const k=eio(p(t,c,c+2.4));const n=Math.round(8e9*(1-k));for(let i=0;i<120;i++){const a=rnd(i)*6.28,r=rnd(i+1)*280;if(rnd(i+2)<k)continue;circ(W/2+Math.cos(a)*r,560+Math.sin(a)*r*0.95,4,'rgba(255,255,255,0.9)');}
  box(W/2,190,820,150,fmt(n),'MENSCHEN AUF DER ERDE',n>0?YEL:RED,1,1);
  pp('KEINE PANIK',420,820,t,q('keine panik'),WHITE,34);pp('KEIN CHAOS',W/2,880,t,q('kein chaos'),WHITE,34);pp('EINFACH WEG',1500,820,t,q('einfach weg'),YEL,38);}
function k1Still(t){const a=q('die autos'),k2=q('der kaffee'),f=q('im fernsehen'),n=q('aber niemand');bg(0,DAY);skyline(GROUND,0.6);street();
  const s1=popA(t,a);if(s1.a>0){x.save();x.globalAlpha=s1.a;car(430,GROUND+40,1.1,RED,0);x.restore();}
  // Fenster mit Kaffee
  const s2=popA(t,k2);if(s2.a>0){x.save();x.globalAlpha=s2.a;rr(800,300,340,280,16);x.fillStyle='#E9D9C4';x.fill();x.strokeStyle=WHITE;x.lineWidth=6;x.stroke();rr(830,330,280,220,10);x.fillStyle='#14224a';x.fill();cup(970,520,1.2,0);
    for(let i=0;i<3;i++){const ph=(t*0.8+i/3)%1;x.save();x.globalAlpha=(1-ph)*0.8;x.strokeStyle=WHITE;x.lineWidth=5;x.beginPath();for(let k=0;k<12;k++)x.lineTo(950+i*20+Math.sin(k*0.7+t*3)*8,450-ph*60-k*6);x.stroke();x.restore();}x.restore();}
  const s3=popA(t,f);if(s3.a>0){x.save();x.globalAlpha=s3.a;tv(1530,470,300,t,{on:1});x.restore();}
  if(t>n){x.save();x.globalAlpha=p(t,n,n+0.6)*0.5;x.fillStyle='#0b1328';x.fillRect(0,0,W,H);x.restore();title('NIEMAND IST MEHR DA',200,t,n+0.2,YEL,80);}}
function k1Questions(t){bg(0,NIGHT);const c0=q('was passiert dann'),c1=q('wie lange'),c2=q('wer übernimmt'),c3=q('und was bleibt');
  bigTxt('?',W/2,330,t,c0,YEL,300);
  const Q=[[c1,'WIE LANGE BRENNT LICHT?',380],[c2,'WER ÜBERNIMMT DIE STÄDTE?',W/2],[c3,'WAS BLEIBT IN 10.000 JAHREN?',1540]];
  for(const [c,s,X] of Q){const a=popA(t,c);if(a.a<=0)continue;x.save();x.globalAlpha=a.a;x.translate(X,700);x.scale(a.sc,a.sc);rr(-260,-160,520,300,30);x.fillStyle='#101a36';x.fill();x.strokeStyle=YEL;x.lineWidth=6;x.stroke();
    if(X<500){circ(0,-60,50,'rgba(245,184,61,0.9)');rr(-22,-14,44,30,6);x.fillStyle='#C9D0DE';x.fill();}else if(X<1200){wolf(-30,0,0.55,{t,walk:1});}else{pyramid(0,0,200,130,0);}
    txt(s,0,90,26,WHITE,900);x.restore();}}
function k1Experts(t){bg();ground();const c0=q('gedankenexperiment'),c1=q('ingenieure'),c2=q('biologen'),c3=q('architekten'),c4=q('überraschend');
  const a=popA(t,c0);if(a.a>0){x.save();x.globalAlpha=a.a;x.translate(W/2,230);x.rotate(-0.05);x.scale(a.sc,a.sc);rr(-470,-70,940,140,20);x.strokeStyle=YEL;x.lineWidth=8;x.stroke();txt('GEDANKENEXPERIMENT',0,4,72,YEL,900);x.restore();}
  const F=[[c1,500,'INGENIEURE'],[c2,W/2,'BIOLOGEN'],[c3,1420,'ARCHITEKTEN']];
  for(const [c,X,lab] of F){const k=popA(t,c);if(k.a<=0)continue;x.save();x.globalAlpha=k.a;const st=stick(X,GROUND,0.85,{mood:'think'});
    if(lab==='INGENIEURE'){x.fillStyle=YEL;x.beginPath();x.arc(st.head[0],st.head[1]-st.R*0.3,st.R*1.05,Math.PI,0);x.fill();x.fillRect(st.head[0]-st.R*1.3,st.head[1]-st.R*0.35,st.R*2.6,12);}
    if(lab==='BIOLOGEN'){circ(st.hr[0]+20,st.hr[1]-30,30,null,WHITE,6);line(st.hr[0],st.hr[1],st.hr[0]+8,st.hr[1]-10,WHITE,8);leaf(st.hr[0]+20,st.hr[1]-30,14,0.5);}
    if(lab==='ARCHITEKTEN'){rr(st.hr[0]-10,st.hr[1]-60,90,70,6);x.fillStyle='#2E5AA8';x.fill();x.strokeStyle=WHITE;x.lineWidth=3;x.stroke();line(st.hr[0],st.hr[1]-40,st.hr[0]+70,st.hr[1]-40,WHITE,2);}
    pill(lab,X,GROUND+40,{col:TEAL,size:28,a:1});x.restore();}
  pp('ÜBERRASCHEND',360,420,t,c4,WHITE,32);pp('GRUSELIG',W/2,440,t,q('gruselig'),RED,32);pp('WUNDERSCHÖN',1560,420,t,q('wunderschön'),GREENC,32);}
function k1Timeline(t){bg(0,NIGHT);const c0=q('wir reisen');const M=[['eine stunde','1 STUNDE'],['ein tag','1 TAG'],['ein jahr','1 JAHR'],['hundert jahre','100 JAHRE'],['zehntausend jahre','10.000 JAHRE']];
  const X0=200,X1=1720,Y=560;const k=eo(p(t,c0,c0+1.2));line(X0,Y,lerp(X0,X1,k),Y,'rgba(244,246,250,0.6)',8);
  let last=-1;M.forEach(([ph,lab],i)=>{const c=q(ph);const X=lerp(X0,X1,i/(M.length-1));const a=popA(t,c);if(a.a<=0)return;last=i;x.save();x.globalAlpha=a.a;circ(X,Y,22*a.sc,YEL,WHITE,5);txt(lab,X,Y+70,34,WHITE,900);x.restore();
    // Symbol
    x.save();x.globalAlpha=a.a;x.translate(X,Y-170);x.scale(a.sc*0.8,a.sc*0.8);if(i===0)clockIcon(0,0,60,t);else if(i===1){circ(0,0,50,YEL);}else if(i===2){leaf(0,0,50,0.5,LEAF);}else if(i===3){tower2(0,80,90,200,{lit:0,green:0.8,seed:3});}else{pyramid(0,70,220,150,0.3);}x.restore();});
  const g=q("los geht's");if(t>g){const z=eio(p(t,g,g+1.0));x.save();x.globalAlpha=z;x.fillStyle='#04060f';x.fillRect(0,0,W,H);x.restore();}}
// ===== K2 Die ersten Stunden =====
function k2Street(t){bg(0,NIGHT);skyline(GROUND,1);street();const r=q('von rot'),g=q('grün');
  lamp(250,GROUND,1);lamp(1300,GROUND,1);trafficLight(860,GROUND,t<g?0:2,1);
  pp('FÜR NIEMANDEN',860,420,t,q('für niemanden'),YEL,40);
  const z=q('der zerfall');if(t>z){x.save();x.globalAlpha=0.35*p(t,z,z+1);x.fillStyle='#000';x.fillRect(0,0,W,H);x.restore();pp('DER ZERFALL BEGINNT',860,260,t,z,RED,40);}}
function k2Balance(t){bg();ground();const c0=q('gleichgewicht'),c1=q('normalerweise sitzen'),c2=q('jetzt sitzt da');
  const wob=t>c2?Math.sin((t-c2)*3)*0.12*p(t,c2,c2+2):0;const X=W/2,Y=360;
  line(X,Y,X,GROUND-200,WHITE,10);x.save();x.translate(X,Y);x.rotate(wob);line(-420,0,420,0,WHITE,10);
  for(const d of [-1,1]){line(d*420,0,d*420-80,140,WHITE,4);line(d*420,0,d*420+80,140,WHITE,4);x.beginPath();x.moveTo(d*420-120,140);x.quadraticCurveTo(d*420,200,d*420+120,140);x.fillStyle='#2a3566';x.fill();x.strokeStyle=WHITE;x.lineWidth=5;x.stroke();}
  x.restore();const yl=Y+130-Math.sin(wob)*420,yr=Y+130+Math.sin(wob)*420;
  plant(X-420,yl,0.32,1,t);txt('ERZEUGT',X-420,yl+60,30,YEL,900);
  for(let i=0;i<3;i++){x.save();x.translate(X+360+i*60,yr);x.scale(0.6,0.6);rr(-40,-80,80,80,6);x.fillStyle='#E9D9C4';x.fill();x.fillStyle='#B5482E';x.beginPath();x.moveTo(-50,-80);x.lineTo(0,-130);x.lineTo(50,-80);x.fill();x.restore();}txt('VERBRAUCHT',X+420,yr+60,30,LBLUE,900);
  pp('JEDE SEKUNDE GLEICH',X,170,t,q('in jeder sekunde'),WHITE,32);
  // Leitwarte
  if(t>c1-0.3){const a=p(t,c1-0.3,c1);x.save();x.globalAlpha=a;rr(1440,640,360,200,16);x.fillStyle='#101a36';x.fill();x.strokeStyle=TEAL;x.lineWidth=5;x.stroke();for(let i=0;i<3;i++){rr(1465+i*110,665,95,60,6);x.fillStyle=t>c2?'#2a3150':'#2E8A57';x.fill();}
    seat(1620,GROUND,0.55,'#2E5AA8');if(t<c2)sitter(1640,GROUND,0.55,{seat:false,mood:'think'});txt('LEITWARTE',1620,610,26,TEAL,900);x.restore();
    if(t>c2){pp('LEER',1620,520,t,c2+0.2,RED,32);}}}
function k2Plants(t){bg(0,NIGHT);ground();const c0=q('kohlekraftwerke'),c1=q('kleine störungen'),c2=q('sicherungssysteme'),c3=q('eins nach dem');
  const X=[300,720,1140,1560];for(let i=0;i<4;i++){const off=c2+0.8+i*0.55;const on=1-p(t,off,off+0.4);plant(X[i],GROUND,0.85,on,t+i);if(t>off+0.2){const a=popA(t,off+0.2);x.save();x.globalAlpha=a.a;circ(X[i],GROUND-400,38,RED);txt('AUS',X[i],GROUND-398,24,WHITE,900);x.restore();}}
  pp('KEIN NACHSCHUB',W/2,190,t,q('keinen nachschub'),RED,34);
  // Netz-Welle
  if(t>c1){const a=p(t,c1,c1+0.4);x.save();x.globalAlpha=a;x.strokeStyle=YEL;x.lineWidth=5;x.beginPath();for(let X2=200;X2<=1720;X2+=6){const jit=p(t,c1,c1+2)*Math.sin(X2*0.11+t*20)*30;x.lineTo(X2,300+Math.sin(X2*0.02+t*4)*20+jit);}x.stroke();x.restore();}}
function k2Blackout(t){bg(0,NIGHT);const c0=q('nach wenigen'),c1=q('erst in einem'),c2=q('dann in der ganzen'),c3=q('dann im ganzen');
  const lit=i=>{const th=i<3?c1:i<8?c2:c3;return 1-p(t,th,th+0.8);};
  const B=[[160,120,420],[300,150,560],[460,110,360],[610,170,640],[790,130,480],[940,150,700],[1110,120,420],[1260,160,560],[1430,130,460],[1580,150,620],[1740,120,400]];
  B.forEach(([bx,w,h],i)=>tower2(bx,GROUND,w,h,{lit:0.6*lit(i),seed:i}));street();
  pp('VIERTEL',300,190,t,c1,YEL,30);pp('STADT',W/2,190,t,c2,YEL,30);pp('LAND',1600,190,t,c3,YEL,30);}
function k2Wind(t){bg(0,NIGHT);ground();const c0=q('nur ein paar'),c1=q('mangels wartung'),c2=q('stehen bleiben');
  const spd=1-p(t,c1,c2+0.8);for(let i=0;i<4;i++)windmill(300+i*260,GROUND,0.9,t*2.2*spd+i,{rust:t>c2?1:0});for(let i=0;i<3;i++)solar(1350+i*200,GROUND,1.1,t>c2?1:0);
  pp('NOCH EIN BISSCHEN STROM',W/2,180,t,q('liefern noch'),GREENC,34);if(t>c1)pp('KEINE WARTUNG',W/2,260,t,c1,RED,34);}
function k2Earth(t){bg(0,NIGHT);const c0=q('und von oben'),c1=q('fast komplett dunkel');const L=1-0.92*eio(p(t,c0+1,c1+0.6));earthNight(W/2,560,340,L);
  pp('SEIT ÜBER 100 JAHREN NICHT MEHR',W/2,940-100,t,q('seit über hundert'),YEL,32);}
// ===== K3 Die ersten Tage =====
function k3Nature(t){bg(0,DAY);ground();const c0=q('gegen die natur');
  // Mensch-Silhouette drückt gegen eine Wand, hinter der Natur wächst
  const k=p(t,c0,c0+2.5);rr(860,380,60,520,8);x.fillStyle=CONC;x.fill();x.strokeStyle=WHITE;x.lineWidth=5;x.stroke();
  for(let i=0;i<6;i++)tree(1100+i*140,GROUND,0.7+0.2*(i%2),i%2?'pine':'round',1);
  x.save();x.globalAlpha=0.35;stick(760,GROUND,0.9,{handR:[860,620],handL:[860,700],mood:'angry'});x.restore();
  for(let i=0;i<5;i++)grassTuft(400+i*80,GROUND,1.2*k+0.3,LEAF);pp('MENSCH GEGEN NATUR',W/2,200,t,c0,YEL,36);pp('JEDEN TAG',W/2,280,t,c0+0.6,WHITE,30);}
function k3Subway(t){bg(0,NIGHT);const c0=q('ein beispiel'),c1=q('unter dem grundwasser'),c2=q('jeden tag pumpen'),c3=q('ohne strom'),c4=q('nach etwa zwei');
  const gy=380;skyline(gy,0.8);x.fillStyle='#3a2c24';x.fillRect(0,gy,W,H-gy);line(0,gy,W,gy,WHITE,5);
  // Grundwasser-Linie
  const gw=520;if(t>c1){x.save();x.globalAlpha=p(t,c1,c1+0.5);x.setLineDash([16,12]);line(0,gw,W,gw,LBLUE,4);x.setLineDash([]);txt('GRUNDWASSER',160,gw-24,24,LBLUE,900,'left');x.restore();}
  // Tunnel
  const TX=W/2,TY=820,TW=1100,TH=330;x.save();x.beginPath();x.moveTo(TX-TW/2,TY);x.lineTo(TX-TW/2,TY-TH*0.55);x.quadraticCurveTo(TX,TY-TH*1.4,TX+TW/2,TY-TH*0.55);x.lineTo(TX+TW/2,TY);x.closePath();x.fillStyle='#14224a';x.fill();x.strokeStyle=WHITE;x.lineWidth=6;x.stroke();x.clip();
  // Zug
  rr(TX-380,TY-210,760,170,24);x.fillStyle='#C9D0DE';x.fill();for(let i=0;i<6;i++){rr(TX-340+i*118,TY-180,80,60,8);x.fillStyle='#2a3566';x.fill();}line(TX-460,TY-20,TX+460,TY-20,'#6D7894',8);
  const lvl=t<c3?0.04:0.04+0.96*eio(p(t,c3+1,c4+0.8));x.fillStyle='rgba(44,111,184,0.8)';x.fillRect(TX-TW/2,TY-TH*1.1*lvl,TW,TH*1.2);x.restore();
  // Pumpe
  const on=t<c3;x.save();x.translate(1650,TY-60);rr(-70,-70,140,140,14);x.fillStyle=on?'#2E8A57':'#7a2a2a';x.fill();x.strokeStyle=WHITE;x.lineWidth=5;x.stroke();x.rotate(on?t*6:0);for(let i=0;i<4;i++){x.rotate(Math.PI/2);line(0,0,0,-45,WHITE,8);}x.restore();
  if(on&&t>c2)for(let i=0;i<5;i++){const ph=(t*0.9+i/5)%1;circ(1650,lerp(TY-140,gy+20,ph),10,LBLUE);}
  if(t>c2)box(400,260,600,150,'50 MIO. L','WASSER PRO TAG RAUS',LBLUE,popA(t,c2+0.8).a,popA(t,c2+0.8).sc);
  if(t>c3)pp('PUMPEN AUS',1650,TY-180,t,c3+0.2,RED,30);if(t>c4)box(W/2,250,520,140,'≈ 2 TAGE','TUNNEL GEFLUTET',RED,popA(t,c4+0.6).a,popA(t,c4+0.6).sc);}
function k3Dogs(t){bg(0,DAY);skyline(GROUND,0.5);street();const c0=q('und dann die tiere'),c1=q('neunhundert millionen'),c2=q('viele von ihnen'),c3=q('die anderen');
  const k=popA(t,c1);if(k.a>0)box(W/2,240,640,150,'900 MIO.','HUNDE WELTWEIT',YEL,k.a,k.sc);
  for(let i=0;i<5;i++){const st=c0+0.3+i*0.25;const a=p(t,st,st+0.3);if(a<=0)continue;x.save();x.globalAlpha=a;dog(260+i*340+(t-st)*40,GROUND+20,0.75+0.15*(i%2),{t:t+i,walk:1,fill:['#8A5A34','#C9A06A','#2a2f3e','#E9EEF7','#6b4a2a'][i]});x.restore();}
  pp('KOMMEN KLAR',500,420,t,q('kommen klar'),GREENC,32);pp('FUTTER SUCHEN',1400,420,t,c3+0.6,YEL,32);}
function k3Breeds(t){bg();ground();const c0=q('kleine rassen'),c1=q('nach ein paar generationen'),c2=q('mittelgroß');
  const k=eio(p(t,c1,c1+1.5));
  x.save();x.globalAlpha=1-k;dog(420,GROUND,0.45,{t,fill:'#E9EEF7'});dog(800,GROUND,1.15,{t,fill:'#2a2f3e'});dog(1300,GROUND,0.6,{t,fill:'#C9A06A',len:1.2,h:0.6});x.restore();
  if(t<c1)pp('SCHWER',420,560,t,c0+0.4,RED,30);
  if(k>0){x.save();x.globalAlpha=k;for(let i=0;i<3;i++)dog(560+i*400,GROUND,0.85,{t:t+i,walk:1,fill:'#9a6a3a',ears:'pointy',len:0.95});x.restore();}
  pp('MITTELGROSS',520,300,t,c2,YEL,32);pp('SCHLANK',W/2,240,t,q('schlank'),YEL,32);pp('ROBUST',1400,300,t,q('robust'),YEL,32);}
function k3Chickens(t){bg(0,NIGHT);ground();const c0=q('noch schlimmer'),c1=q('zwanzig milliarden'),c2=q('eingesperrt'),c3=q('weder futter');
  rr(260,300,1400,600,20);x.fillStyle='#2a2140';x.fill();x.strokeStyle=WHITE;x.lineWidth=6;x.stroke();x.fillStyle='#6b3a2a';x.beginPath();x.moveTo(220,320);x.lineTo(960,150);x.lineTo(1700,320);x.fill();
  for(let r=0;r<3;r++)for(let c=0;c<9;c++)chicken(360+c*150,520+r*130,0.9,t+r+c);
  for(let c=0;c<10;c++)line(300+c*150,450,300+c*150,880,'rgba(200,210,230,0.5)',3);
  const a=popA(t,c1);if(a.a>0)box(W/2,230,700,140,'20 MRD.','HÜHNER',YEL,a.a,a.sc);
  if(t>c3){const k=popA(t,c3+0.3);x.save();x.globalAlpha=k.a;for(const [X,lab] of [[740,'FUTTER'],[1180,'WASSER']]){rr(X-110,560,220,180,20);x.fillStyle='#101a36';x.fill();x.strokeStyle=RED;x.lineWidth=6;x.stroke();txt(lab,X,700,28,WHITE,900);bigX(X,620,0.5,1);}x.restore();}}
function k3Cows(t){bg(0,DAY);x.fillStyle='#2E6B48';x.fillRect(0,700,W,400);for(let i=0;i<30;i++)grassTuft((i*97)%W,720+((i*53)%160),1,LEAF);
  const c0=q('kühe auf der'),c1=q('beute für'),c2=q('bären');
  cow(700,860,0.9,{t});cow(1150,830,0.8,{t:t+1,dir:-1});
  if(t>c1-0.3){const k=eo(p(t,c1-0.3,c1+1.2));wolf(lerp(-200,250,k),880,0.8,{t,walk:1});wolf(lerp(-300,120,k),800,0.65,{t:t+0.5,walk:1});if(k>0.5)for(const X of [1350]){}}
  if(t>c2-0.2){const k=eo(p(t,c2-0.2,c2+1));x.save();x.translate(lerp(2100,1650,k),860);x.scale(1,1);quad(0,0,1.1,{dir:-1,len:1.05,h:1.15,ears:'pointy',snout:true,fill:'#4a3020',col:'#C9B49A',eye:WHITE,t,walk:1});x.restore();}
  pp('MEHR GLÜCK',W/2,240,t,q('mehr glück'),GREENC,34);pp('ABER: BEUTE',W/2,320,t,c1,RED,34);}
// ===== K4 Atomkraftwerke =====
function k4Map(t){bg(0,NIGHT);const c0=q('vierhundert atomreaktoren');earthNight(W/2,560,330,0.15);
  const n=Math.round(400*eio(p(t,c0,c0+2)));for(let i=0;i<Math.min(n,140);i++){const [cx,cy]=CITYP[(i*7)%CITYP.length];radSym(W/2+cx*330,560-cy*330,9,YEL);}
  const a=popA(t,c0);if(a.a>0)box(1600,300,420,150,fmt(n),'ATOMREAKTOREN',YEL,a.a,a.sc);pp('GEFÄHRLICH',320,240,t,q('gefährlich'),RED,36);}
function k4Shutdown(t){bg(0,NIGHT);ground();const c0=q('wenn niemand mehr'),c1=q('automatisch ab'),c2=q('die gute nachricht');nuke(860,GROUND,1.4,t,{steam:1-p(t,c1,c1+2)});
  // Steuerstäbe fallen
  x.save();rr(1380,320,300,500,20);x.fillStyle='#101a36';x.fill();x.strokeStyle=WHITE;x.lineWidth=5;x.stroke();txt('REAKTOR',1530,350,24,WHITE,900);
  for(let i=0;i<4;i++){x.fillStyle='#F2913D';x.fillRect(1420+i*70,520,24,260);}const k=eio(p(t,c1-0.6,c1+0.4));for(let i=0;i<4;i++){x.fillStyle='#8C96AD';x.fillRect(1440+i*70,380,14,140+260*k);}x.restore();
  pp('AUTOMATISCH AUS',1530,880-40,t,c1,GREENC,30);if(t>c2){const a=popA(t,c2);x.save();x.globalAlpha=a.a;checkM(400,330,1.4,1);x.restore();pp('GUTE NACHRICHT',400,470,t,c2,GREENC,34);}}
function k4Hot(t){bg(0,NIGHT);ground();const c0=q('die schlechte'),c1=q('gekühlt werden'),c2=q('becken mit alten');
  thermo(330,800,520,0.7+0.05*Math.sin(t*3),RED);pp('NOCH HEISS',330,200,t,q('noch heiß'),RED,34);
  // Kühlkreislauf
  if(t>c1-0.3){const a=p(t,c1-0.3,c1);x.save();x.globalAlpha=a;x.strokeStyle=LBLUE;x.lineWidth=10;rr(560,360,520,400,40);x.stroke();for(let i=0;i<8;i++){const u=((t*0.3+i/8)%1)*4;const P=u<1?[560+520*u,360]:u<2?[1080,360+400*(u-1)]:u<3?[1080-520*(u-2),760]:[560,760-400*(u-3)];circ(P[0],P[1],12,WHITE);}
    rr(720,480,200,160,20);x.fillStyle='#F2913D';x.fill();txt('KERN',820,560,28,'#14224a',900);x.restore();}
  if(t>c2-0.3){const a=popA(t,c2);x.save();x.globalAlpha=a.a;x.translate(1500,700);x.scale(a.sc,a.sc);rr(-230,-200,460,280,20);x.fillStyle='rgba(44,111,184,0.85)';x.fill();x.strokeStyle=WHITE;x.lineWidth=6;x.stroke();
    const gl=x.createRadialGradient(0,0,20,0,0,220);gl.addColorStop(0,'rgba(120,200,255,0.6)');gl.addColorStop(1,'rgba(120,200,255,0)');x.fillStyle=gl;x.fillRect(-230,-200,460,280);for(let i=0;i<7;i++){x.fillStyle='#C9D0DE';x.fillRect(-180+i*55,-120,22,180);}txt('BRENNSTÄBE',0,-240,30,WHITE,900);x.restore();}}
function k4Diesel(t){bg(0,NIGHT);ground();const c0=q('notstromaggregate'),c1=q('ein paar tage'),c2=q('ein paar wochen'),c3=q('der tank leer');
  const run=t<c3+0.5;const sh=run?Math.sin(t*50)*3:0;x.save();x.translate(620+sh,GROUND);rr(-280,-300,560,300,24);x.fillStyle='#E0A030';x.fill();x.strokeStyle=WHITE;x.lineWidth=6;x.stroke();for(let i=0;i<5;i++)line(-200+i*60,-240,-200+i*60,-80,'rgba(0,0,0,0.3)',10);txt('DIESEL',0,-40,40,'#14224a',900);
  rr(160,-380,40,90,6);x.fillStyle='#6D7894';x.fill();if(run)for(let i=0;i<4;i++){const ph=(t*1.2+i/4)%1;x.save();x.globalAlpha=1-ph;circ(180+ph*40,-400-ph*140,14+ph*26,'#4a5068');x.restore();}x.restore();
  const v=1-eio(p(t,c0+0.5,c3+0.3));fuelGauge(1400,520,180,v,'TANK');
  pp('TAGE',1250,760,t,c1,WHITE,30);pp('WOCHEN',1550,760,t,c2,WHITE,30);if(t>c3)pp('LEER',1400,300,t,c3+0.2,RED,40);}
function k4Melt(t){bg(0,NIGHT);ground();const c0=q('das kühlwasser'),c1=q('immer heißer'),c2=q('bränden'),c3=q('radioaktive wolken');
  const lvl=1-0.8*eio(p(t,c0,c1+1));const heat=p(t,c0+1,c2);
  x.save();x.translate(560,820);rr(-330,-380,660,380,20);x.fillStyle='#10162c';x.fill();x.strokeStyle=WHITE;x.lineWidth=6;x.stroke();x.fillStyle='rgba(44,111,184,0.8)';x.fillRect(-325,-375*lvl,650,375*lvl);
  for(let i=0;i<7;i++){const col=heat<0.5?'#C9D0DE':`rgb(${Math.round(lerp(200,255,heat))},${Math.round(lerp(208,90,heat))},${Math.round(lerp(222,40,heat))})`;x.fillStyle=col;x.fillRect(-270+i*85,-300,30,280);}
  for(let i=0;i<6;i++){const ph=(t*0.6+i/6)%1;x.save();x.globalAlpha=(1-ph)*0.6*p(t,c0,c0+1);circ(-250+i*100,-375*lvl-ph*200,20+ph*30,'#E9EEF7');x.restore();}x.restore();
  thermo(1080,800,480,0.3+0.7*heat,RED);
  if(t>c2){const a=p(t,c2,c2+0.5);for(let i=0;i<8;i++){const ph=(t*1.5+i/8)%1;x.save();x.globalAlpha=a*(1-ph);circ(400+i*45,440-ph*160,24+ph*20,i%2?'#F2913D':RED);x.restore();}pp('KERNSCHMELZE',560,300,t,q('kernschmelzen'),RED,36);}
  if(t>c3){const k=p(t,c3,c3+4);x.save();x.globalAlpha=Math.min(1,k*3)*0.85;for(let i=0;i<6;i++){circ(1250+k*500+i*70,300+Math.sin(i)*40,90-i*6,'rgba(160,200,60,0.55)');}radSym(1450+k*500,300,50,YEL);x.restore();}
  pp('WIE IN FUKUSHIMA',1500,560,t,q('so wie in'),YEL,32);}
function k4Chernobyl(t){const c0=q('klingt wie'),c1=q('schau nach'),c2=q('die natur ist'),cw=q('wölfe'),ce=q('elche'),cb=q('wildschweine'),ch=q('wildpferde');
  const day=p(t,c1,c1+1.5);bg(0,day>0.5?{top:'#2a5a8a',mid:'#4a7fb0',bot:'#6a9cc8',stars:false}:NIGHT);
  if(t<c1){title('DAS ENDE VON ALLEM?',300,t,c0,RED,80);return;}
  // Riesenrad + Plattenbauten, überwuchert
  x.save();x.globalAlpha=day;x.fillStyle='#2E6B48';x.fillRect(0,780,W,400);
  for(let i=0;i<3;i++)tower2(300+i*260,800,200,420,{lit:0,green:0.7,seed:i+20,col:'#5a6278'});
  x.save();x.translate(1450,520);x.strokeStyle='#C9B48A';x.lineWidth=6;x.beginPath();x.arc(0,0,220,0,7);x.stroke();for(let i=0;i<12;i++){const a=i/12*6.28+t*0.02;line(0,0,Math.cos(a)*220,Math.sin(a)*220,'#C9B48A',3);rr(Math.cos(a)*220-18,Math.sin(a)*220,36,30,4);x.fillStyle=YEL;x.fill();}line(0,0,-120,280,'#C9B48A',8);line(0,0,120,280,'#C9B48A',8);x.restore();
  for(let i=0;i<8;i++)tree(80+i*250,820,0.6+0.3*rnd(i),i%2?'birch':'pine',p(t,c2,c2+2));x.restore();
  pp('SPERRZONE',W/2,180,t,c1+0.5,YEL,34);pp('DIE NATUR KOMMT ZURÜCK',W/2,260,t,c2,GREENC,36);
  const A=[[cw,wolf,300,{}],[ce,elk,760,{}],[cb,boar,1180,{}],[ch,horse,1620,{}]];for(const [c,f,X,o] of A){const k=eo(p(t,c-0.2,c+0.6));if(k<=0)continue;x.save();x.globalAlpha=k;f(X,960,0.8,Object.assign({t,walk:1},o));x.restore();}}
function k4Compare(t){bg();ground();const c0=q('für viele tiere'),c1=q('als wir menschen');const tilt=0.22*eio(p(t,c1,c1+1));const X=W/2,Y=340;
  line(X,Y,X,GROUND-150,WHITE,10);x.save();x.translate(X,Y);x.rotate(tilt);line(-440,0,440,0,WHITE,10);x.restore();
  const yl=Y+60-Math.sin(tilt)*440,yr=Y+60+Math.sin(tilt)*440;
  x.save();x.translate(X-440,yl+120);circ(0,-60,70,'#101a36',YEL,6);radSym(0,-60,56,YEL);txt('STRAHLUNG',0,60,30,YEL,900);x.restore();
  x.save();x.translate(X+440,yr+40);stick(0,200,0.55,{mood:'neutral'});stick(-70,200,0.5,{});stick(70,200,0.5,{});txt('MENSCHEN',0,250,30,WHITE,900);x.restore();
  pp('KLEINERES PROBLEM',X-440,180,t,q('ein kleineres problem'),GREENC,30);}
// ===== K5 Ein Jahr =====
function k5Fridge(t){bg(0,NIGHT);ground();const c0=q('ein jahr ohne'),c1=q('ratten'),c2=q('jetzt wird es knapp');fridge(560,GROUND,1.2,eio(p(t,c0+0.6,c0+1.6)),t);
  pp('VERFAULT',560,200,t,q('verfault'),'#8BC34A',34);
  const n=t<c2?6:Math.max(1,Math.round(6-5*p(t,c2,c2+1.5)));for(let i=0;i<n;i++){const st=c1+i*0.15;if(t<st)continue;rat(1000+i*130+Math.sin(t*3+i)*20,GROUND-((i*37)%30),0.9,t+i,i%2?-1:1);}
  pp('FESTMAHL',1300,560,t,q('festmahl'),YEL,32);if(t>c2)pp('KNAPP',1300,640,t,c2,RED,32);}
function k5Roach(t){const c0=q('und die kakerlaken'),c1=q('in warmen ländern'),c2=q('aber in ländern'),c3=q('ohne heizung');bg();
  // links warm, rechts Deutschland-Haus
  x.save();x.globalAlpha=p(t,c1-0.3,c1);x.fillStyle='rgba(242,145,61,0.18)';x.fillRect(0,0,W/2,H);circ(300,300,80,YEL);roach(500,700,1.4,{mood:1});txt('WARME LÄNDER',480,880,34,YEL,900);checkM(700,520,0.8,p(t,c1+0.5,c1+1));x.restore();
  if(t>c2-0.3){x.save();x.globalAlpha=p(t,c2-0.3,c2);house(1440,820,1.1,{inside:1},t);const cold=p(t,c3,c3+1.5);if(cold<1)roach(1400,780,1.0,{mood:1});
    if(cold>0){for(let i=0;i<20;i++){const ph=(t*0.3+i/20)%1;txt('*',1100+((i*97)%700),150+ph*700,40,WHITE,900);}x.save();x.globalAlpha=cold;rr(1330,720,150,110,14);x.fillStyle='rgba(180,220,255,0.6)';x.fill();x.strokeStyle=WHITE;x.lineWidth=4;x.stroke();roach(1400,780,0.8);x.restore();}
    txt('DEUTSCHLAND',1440,880,34,LBLUE,900);x.restore();}
  line(W/2,150,W/2,920,'rgba(244,246,250,0.25)',4);if(t>c3)pp('ERFROREN',1440,300,t,q('erfrieren'),LBLUE,36);}
function k5Crack(t){const c0=q('draußen auf den'),c1=q('wasser dringt'),c2=q('im winter gefriert'),c3=q('sprengt'),c4=q('im frühling'),c5=q('und keiner');
  const winter=p(t,c2,c2+0.6)*(1-p(t,c4,c4+0.6));bg(0,{top:winter>0.5?'#2a3a5a':'#1d3d7a',mid:'#3a5a8a',bot:'#4a6a9a',stars:false});
  x.fillStyle='#2a2f3e';x.fillRect(0,520,W,600);for(let i=0;i<40;i++){x.fillStyle='rgba(255,255,255,0.05)';x.fillRect((i*137)%W,540+((i*71)%500),8,8);}
  // Riss
  const open=0.2+0.8*eio(p(t,c3-0.2,c3+0.6));x.fillStyle='#0b0f1c';x.beginPath();const P=[[700,520],[760,620],[730,700],[820,800],[780,900],[850,1080]];x.moveTo(P[0][0]-8*open,P[0][1]);for(const [px,py] of P)x.lineTo(px-14*open,py);for(let i=P.length-1;i>=0;i--)x.lineTo(P[i][0]+14*open,P[i][1]);x.fill();
  if(t>c1&&t<c2+0.6){for(let i=0;i<6;i++){const ph=(t*0.8+i/6)%1;circ(740+((i*23)%60),300+ph*400,10,LBLUE);}}
  if(winter>0){x.save();x.globalAlpha=winter;for(let i=0;i<10;i++){const [px,py]=P[i%P.length];txt('✱',px+((i*13)%20)-10,py+10,36,'#CFE8FF',900);}for(let i=0;i<30;i++){const ph=(t*0.25+rnd(i+7))%1;txt('*',rnd(i)*W,ph*520,36,WHITE,900);}x.restore();
    const a=p(t,c2,c2+0.3);x.save();x.globalAlpha=a;arrow(600,800,450,800,1,WHITE,6);arrow(1000,800,1150,800,1,WHITE,6);x.restore();pp('EIS DEHNT SICH AUS',W/2,200,t,q('dehnt sich'),LBLUE,34);}
  const g=p(t,c4,c4+2.5);if(g>0){grassTuft(730,640,1.6*g);grassTuft(800,820,1.3*g);dandelion(770,720,1.5,g);dandelion(820,900,1.2,p(t,c4+0.8,c4+3));pp('GRAS & LÖWENZAHN',W/2,200,t,c4+0.6,GREENC,34);}
  if(t>c5)pp('NIEMAND REISST SIE RAUS',W/2,300,t,c5,YEL,34);}
function k5Sky(t){bg(0,{top:'#02030a',mid:'#060b1e',bot:'#0a1230',stars:true});const c0=q('gleichzeitig wird'),c1=q('milchstraße');
  const k=eio(p(t,c1-0.5,c1+2));if(k>0){x.save();x.globalAlpha=k;x.translate(W/2,350);x.rotate(-0.35);const g=x.createLinearGradient(0,-160,0,160);g.addColorStop(0,'rgba(180,170,255,0)');g.addColorStop(0.5,'rgba(220,210,255,0.35)');g.addColorStop(1,'rgba(180,170,255,0)');x.fillStyle=g;x.fillRect(-1300,-160,2600,320);
    for(let i=0;i<400;i++){const px=(rnd(i)-0.5)*2600,py=(rnd(i+9)-0.5)*260*(0.4+rnd(i+3));x.fillStyle=`rgba(255,255,255,${0.3+0.6*rnd(i+5)})`;x.fillRect(px,py,2,2);}x.restore();}
  for(let i=0;i<11;i++)tower2(120+i*170,GROUND,130,200+((i*67)%260),{lit:0,seed:i});street();pp('MILCHSTRASSE ÜBER DER STADT',W/2,880-60,t,c1,WHITE,32);}
function k5Birds(t){const c0=q('und die vögel'),c1=q('hunderte millionen'),c2=q('das ist jetzt vorbei');const off=t>c2;bg(0,NIGHT);
  tower2(W/2,GROUND,420,720,{lit:off?0:0.85,seed:9,col:'#1f3a6a'});street();
  if(!off){for(let i=0;i<5;i++){const ph=((t-c0)*0.5+i/5)%1;const X=lerp(i%2?1700:200,W/2+(i%2?210:-210),eio(Math.min(ph*1.4,1)));const Y=300+i*110;if(ph<0.72)bird2(X,Y,1.2,t+i);else{x.save();x.globalAlpha=1-p(ph,0.72,1);txt('✕',X,Y+(ph-0.72)*400,30,RED,900);x.restore();}}}
  else{for(let i=0;i<8;i++)bird2(200+((t-c2)*220+i*230)%1600,200+((i*67)%300),1.1,t+i);}
  const a=popA(t,c1);if(a.a>0&&!off)box(1560,280,500,150,'100 MIO.+','VÖGEL/JAHR (USA)',RED,a.a,a.sc);
  if(off)pp('VORBEI',1560,280,t,c2,GREENC,40);}
function k5ISS(t){bg(0,NIGHT);const c0=q('und hoch über'),c1=q('sinkt langsam'),c2=q('verglüht');
  // Erdkrümmung
  x.fillStyle='#163b7a';x.beginPath();x.arc(W/2,2600,1900,0,7);x.fill();const gl=x.createRadialGradient(W/2,2600,1880,W/2,2600,2000);gl.addColorStop(0,'rgba(91,155,230,0.6)');gl.addColorStop(1,'rgba(91,155,230,0)');x.fillStyle=gl;x.fillRect(0,500,W,600);
  const k=eio(p(t,c1-0.5,c2+1.2));const X=lerp(300,1500,p(t,c0,c2+1.5)),Y=lerp(300,690,k);
  const burn=p(t,c2-0.3,c2+0.8);x.save();x.translate(X,Y);x.rotate(0.15*k);if(burn<1){x.globalAlpha=1-burn*0.7;line(-140,0,140,0,'#C9D0DE',8);for(const d of [-1,1]){rr(d*140-30,-50,60,100,4);x.fillStyle='#2E5AA8';x.fill();}rr(-50,-18,100,36,8);x.fillStyle='#E9EEF7';x.fill();}x.restore();
  if(burn>0){for(let i=0;i<12;i++){const ph=(t*2+i/12)%1;x.save();x.globalAlpha=burn*(1-ph);circ(X-ph*260,Y-ph*120,30-ph*20,i%2?'#F2913D':YEL);x.restore();}}
  pp('RAUMSTATION',X,Y-110,t,c0+0.5,WHITE,28);pp('NICHT MEHR ANGEHOBEN',W/2,200,t,q('nicht mehr angehoben'),RED,32);}
