// Strichmännchen-Stil: „Viele Unternehmer haben eine Firma, die nichts tut“ (Holding-GmbH). Zeiten nach atempo 1.1
const SRC='Steuersätze grob gerundet (GmbH ≈ 30 %, Abgeltungsteuer ≈ 26 %, § 8b KStG) · keine Steuerberatung';
const GOLD='#F5C542';
function headerH(a){if(a<=0)return;x.save();x.globalAlpha*=a;txt('GELD-WISSEN',W/2,150,34,'#9AA5BF',800);txt(SRC,W/2,196,19,'#6D7894',600);x.restore();}
const fmt=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.')+' €';
// ---------- Bausteine ----------
function office(X,Y,w,h,label,col=WHITE){rr(X-w/2,Y-h,w,h,10);x.fillStyle='#1b2b5a';x.fill();x.strokeStyle=col;x.lineWidth=7;x.stroke();
  rr(X-w/2-10,Y-h-62,w+20,58,12);x.fillStyle=col===WHITE?'#2E5AA8':col;x.fill();txt(label,X,Y-h-33,32,col===WHITE?WHITE:DARK,900);
  for(let r=0;r<2;r++)for(let c=0;c<3;c++){rr(X-w/2+28+c*((w-56)/3),Y-h+30+r*70,(w-56)/3-18,44,6);x.fillStyle='rgba(255,255,255,0.12)';x.fill();}}
function coin(X,Y,s=1){circ(X,Y,26*s,GOLD,'#B8860B',5*s);txt('€',X,Y+2,28*s,'#7a5a00',900);}
function coinRain(t,t0,n=14,x0=120,x1=960,y1=GROUND){for(let i=0;i<n;i++){const st=t0+i*0.08;if(t<st)continue;const k=Math.min(1,(t-st)/0.7);const X=x0+((i*197)%(x1-x0));const Y=lerp(260,y1-30-(i%4)*30,eo(k));coin(X,Y,0.9);}}
function bag(X,Y,s,lbl){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle='#C98A2A';x.beginPath();x.moveTo(-60,-110);x.quadraticCurveTo(-110,0,-70,40);x.lineTo(70,40);x.quadraticCurveTo(110,0,60,-110);x.closePath();x.fill();x.strokeStyle=WHITE;x.lineWidth=6;x.stroke();
  rr(-40,-140,80,34,10);x.fill();x.stroke();txt(lbl||'€',0,-20,70,'#3a2a14',900);x.restore();}
function box(X,Y,w,h,label,col,a=1,sc=1,sub){if(a<=0)return;x.save();x.globalAlpha*=a;x.translate(X,Y);x.scale(sc,sc);rr(-w/2,-h/2,w,h,22);x.fillStyle=DARK;x.fill();x.strokeStyle=col;x.lineWidth=7;x.stroke();
  txt(label,0,sub?-14:3,40,col,900);if(sub)txt(sub,0,30,26,WHITE,700);x.restore();}
function arrowDown(X,Y0,Y1,col,k=1){if(k<=0)return;const Y=lerp(Y0,Y1,k);line(X,Y0,X,Y,col,7);if(k>0.95){x.fillStyle=col;x.beginPath();x.moveTo(X-18,Y-20);x.lineTo(X+18,Y-20);x.lineTo(X,Y+6);x.closePath();x.fill();}}
function finanzamt(X,Y,s=1){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle='#4a5470';x.beginPath();x.moveTo(-130,-170);x.lineTo(0,-240);x.lineTo(130,-170);x.closePath();x.fill();x.strokeStyle=WHITE;x.lineWidth=6;x.stroke();
  rr(-120,-170,240,170,6);x.fillStyle='#2b3350';x.fill();x.stroke();for(let i=0;i<4;i++){rr(-100+i*55,-150,26,130,4);x.fillStyle='#8C96AD';x.fill();}
  rr(-120,-215,240,40,8);x.fillStyle=RED;x.fill();txt('FINANZAMT',0,-195,26,WHITE,900);x.restore();}
function moneyBar(X,top,w,hmax,val,maxv,col,label,k=1){const h=hmax*val/maxv*k;rr(X-w/2,top+hmax-h,w,Math.max(2,h),14);x.fillStyle=col;x.fill();
  if(k>0.02)txt(fmt(val*k),X,top+hmax-h-36,40,col,900);txt(label,X,top+hmax+40,34,WHITE,800);}
function house(X,Y,s){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle='#2E5AA8';x.beginPath();x.moveTo(-70,-60);x.lineTo(0,-120);x.lineTo(70,-60);x.closePath();x.fill();x.strokeStyle=WHITE;x.lineWidth=6;x.stroke();rr(-60,-60,120,90,6);x.fillStyle='#1b2b5a';x.fill();x.stroke();rr(-15,-5,30,35,4);x.fillStyle=GOLD;x.fill();x.restore();}
function chart(X,Y,s){x.save();x.translate(X,Y);x.scale(s,s);rr(-80,-80,160,130,12);x.fillStyle=DARK;x.fill();x.strokeStyle=WHITE;x.lineWidth=6;x.stroke();x.strokeStyle=GREEN;x.lineWidth=8;x.beginPath();x.moveTo(-60,30);x.lineTo(-25,0);x.lineTo(5,15);x.lineTo(55,-50);x.stroke();x.restore();}
function factory(X,Y,s){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle='#4a5470';x.beginPath();x.moveTo(-80,40);x.lineTo(-80,-30);x.lineTo(-30,-60);x.lineTo(-30,-30);x.lineTo(20,-60);x.lineTo(20,-30);x.lineTo(80,-60);x.lineTo(80,40);x.closePath();x.fill();x.strokeStyle=WHITE;x.lineWidth=6;x.stroke();rr(50,-110,20,60,4);x.fillStyle='#8C96AD';x.fill();x.restore();}
function piggy(X,Y,s,t){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle='#F29BC0';x.beginPath();x.ellipse(0,0,150,110,0,0,7);x.fill();x.strokeStyle=WHITE;x.lineWidth=7;x.stroke();
  x.beginPath();x.ellipse(150,-10,38,32,0,0,7);x.fillStyle='#F7B5D2';x.fill();x.stroke();circ(140,-14,6,'#7a2a4a');circ(160,-14,6,'#7a2a4a');circ(70,-50,10,'#1b2b5a');
  x.fillStyle='#F29BC0';x.beginPath();x.moveTo(40,-95);x.lineTo(80,-150);x.lineTo(95,-90);x.closePath();x.fill();x.stroke();rr(-40,-112,80,14,6);x.fillStyle='#7a2a4a';x.fill();
  for(const lx of[-90,-30,40,100]){rr(lx-16,90,32,50,10);x.fillStyle='#F29BC0';x.fill();x.stroke();}x.restore();}
// ---------- Szenen ----------
// 1 Hook 0–4.9: Firma, die nichts tut
function s1(t){bg();ground();
  const zz=t>0.3;office(W/2,GROUND,560,330,'HOLDING GMBH');
  // leerer Schreibtisch + Spinnweben-Gefühl
  rr(W/2-120,GROUND-110,240,20,6);x.fillStyle='#8a5a34';x.fill();line(W/2-100,GROUND-90,W/2-100,GROUND,'#8a5a34',8);line(W/2+100,GROUND-90,W/2+100,GROUND,'#8a5a34',8);
  if(zz)zzz(W/2,GROUND-180,t,1);
  // Steppenläufer
  const tx=lerp(-80,W+80,(t%4.5)/4.5);x.save();x.translate(tx,GROUND-40);x.rotate(t*4);x.strokeStyle='#C9A36B';x.lineWidth=5;for(let i=0;i<6;i++){x.beginPath();x.arc(0,0,22+i*3,i,i+2.5);x.stroke();}x.restore();
  txt('EINE FIRMA,',W/2,300,82,YEL,900);txt('DIE NICHTS TUT.',W/2,400,82,YEL,900);
  const it=[['Kunden',2.59],['Produkte',3.24],['Mitarbeiter',3.9]];it.forEach(([s,at],i)=>{const a=popA(t,at);pill(s,W/2,560+i*110,{...a,size:44,col:WHITE,strike:p(t,at+0.15,at+0.4)});});}
// 2 Trotzdem spart sie tausende Euro 4.9–7.8
function s2(t){bg();ground();headerH(p(t,4.9,5.2));const st=stick(W/2,GROUND,1.1,{mood:'happy',handL:[W/2-160,GROUND-430],handR:[W/2+160,GROUND-430]});
  coinRain(t,5.1,16);pill('tausende € gespart',W/2,420,{...popA(t,6.3),size:52,fill:GREEN,col:GREEN,tcol:'#0b2a1b'});}
// 3 Das Geheimnis: Holding (Organigramm) 7.8–10.6
function s3(t){bg();headerH(1);
  const a1=popA(t,7.9),a2=popA(t,8.75),a3=popA(t,9.3);
  if(a1.a>0){x.save();x.globalAlpha=a1.a;stick(W/2,640,0.85,{mood:'happy'});txt('DU',W/2,690,40,WHITE,900);x.restore();}
  arrowDown(W/2,720,820,GOLD,p(t,8.6,8.85));box(W/2,900,520,140,'HOLDING GMBH',GOLD,a2.a,a2.sc,'gehört dir · tut nichts');
  arrowDown(W/2,975,1080,WHITE,p(t,9.2,9.45));box(W/2,1160,520,140,'DEINE FIRMA',WHITE,a3.a,a3.sc,'macht das Geschäft');
  if(t>8.75){x.save();x.globalAlpha=0.35+0.25*Math.sin(t*5);circ(W/2,900,300,null,GOLD,6);x.restore();}}
// 4 Gewinn 100.000, 30 % ans Finanzamt, bleiben 70.000  10.6–17.6
function s4(t){bg();ground();headerH(1);finanzamt(860,GROUND,0.9);
  const top=420,hmax=700;const k=eo(p(t,10.7,11.6));
  const cut=eo(p(t,13.3,14.6));// 30 % fliegen weg
  const val=100000-30000*cut;rr(300-110,top+hmax-(hmax*k-hmax*0.3*cut),220,Math.max(2,hmax*k-hmax*0.3*cut),16);x.fillStyle=GREEN;x.fill();
  if(k>0.05)txt(fmt(100000*k-30000*cut),300,top+hmax-hmax*k+hmax*0.3*cut-36,48,t>15.6?YEL:GREEN,900);
  // rotes Stück fliegt zum Finanzamt
  if(cut>0&&cut<1){const fx=lerp(300,860,cut),fy=lerp(top+40,GROUND-220,cut);rr(fx-110*(1-cut*0.6),fy,220*(1-cut*0.6),hmax*0.3*(1-cut*0.6),12);x.fillStyle=RED;x.fill();}
  txt('Gewinn',300,top+hmax+50,38,WHITE,800);pill('−30 % Steuern',860,520,{...popA(t,13.3),size:42,fill:RED,col:RED,tcol:WHITE});
  pill('bleiben 70.000 €',300,330,{...popA(t,15.6),size:46,col:YEL});}
// 5 Vergleich privat vs. Holding 17.6–31.1
function s5(t){bg();ground();headerH(1);const top=430,hmax=640,maxv=70000;
  // Platzhalter
  for(const X of[300,780]){rr(X-110,top,220,hmax,16);x.strokeStyle='rgba(255,255,255,0.3)';x.setLineDash([12,10]);x.lineWidth=4;x.stroke();x.setLineDash([]);}
  const ka=eo(p(t,20.2,22.6)),kb=eo(p(t,27.2,29.8));
  // Start beide bei 70.000, privat fällt auf 51.500
  const va=t<18.3?0:lerp(70000,51500,ka),vb=t<24.3?0:lerp(70000,68950,kb);
  if(va>0)moneyBar(300,top,220,hmax,va,maxv,t>22.6?RED:GREEN,'',1);else txt('?',300,top+hmax/2,110,GREY,900);
  if(vb>0)moneyBar(780,top,220,hmax,vb,maxv,GREEN,'',1);else txt('?',780,top+hmax/2,110,GREY,900);
  pill('PRIVAT',300,top+hmax+60,{...popA(t,17.7),size:40,col:WHITE});pill('HOLDING',780,top+hmax+60,{...popA(t,24.4),size:40,fill:GOLD,col:GOLD,tcol:DARK});
  pill('−26 %',300,top+hmax/2,{...popA(t,20.2),size:42,fill:RED,col:RED,tcol:WHITE,a:popA(t,20.2).a*(1-p(t,22.4,22.6))});
  pill('95 % steuerfrei',780,top+hmax/2,{...popA(t,26.4),size:38,fill:GREEN,col:GREEN,tcol:'#0b2a1b',a:popA(t,26.4).a*(1-p(t,29.5,29.7))});
  const d=popA(t,30.3);if(d.a>0){x.save();x.globalAlpha=d.a;x.translate(W/2,330);x.scale(d.sc,d.sc);rr(-300,-60,600,120,60);x.fillStyle=GOLD;x.fill();txt('+17.450 € mehr',0,4,52,DARK,900);x.restore();}}
// 6 Holding investiert 31.1–34.4
function s6(t){bg();ground();headerH(1);box(W/2,560,520,140,'HOLDING GMBH',GOLD,1,1,'69.000 € zum Investieren');
  const items=[[house,230,32.0,'Immobilien'],[chart,W/2,32.6,'Aktien'],[factory,850,33.4,'neue Firma']];
  items.forEach(([f,X,at,lb])=>{const a=popA(t,at);if(a.a<=0)return;arrowDown(X,640,GROUND-240,GOLD,p(t,at-0.3,at));x.save();x.globalAlpha=a.a;x.translate(X,GROUND-80);x.scale(a.sc,a.sc);f(0,0,1.3);x.restore();pill(lb,X,GROUND+70,{...a,size:34,col:WHITE});});}
// 7 Der Haken 34.4–38.7
function s7(t){bg();ground();headerH(1);finanzamt(870,GROUND,0.8);
  const st=stick(330,GROUND,1.05,{mood:t>36.9?'shock':'happy',handR:[430,GROUND-300]});bag(470,GROUND-250,0.6,'€');
  pill('DER HAKEN',W/2,330,{...popA(t,34.45),size:56,fill:RED,col:RED,tcol:WHITE});
  pill('privat ausgeben?',330,GROUND-520,{...popA(t,35.4),size:40,col:WHITE});
  if(t>36.9){const k=eo(p(t,36.9,37.6));const fx=lerp(470,800,k),fy=lerp(GROUND-280,GROUND-200,k);coin(fx,fy-20,1.2);coin(fx+30,fy+10,1.2);}
  pill('Steuer zahlst du trotzdem',W/2,1360,{...popA(t,37.0),size:40,fill:RED,col:RED,tcol:WHITE});}
// 8 Pointe: kein Zaubertrick, Sparschwein 38.7–43.7
function s8(t){bg();ground();headerH(1);
  if(t<40.6){// Zauberhut mit X
    const a=popA(t,38.75);x.save();x.globalAlpha=a.a;x.translate(W/2,GROUND-80);x.scale(a.sc,a.sc);rr(-120,-260,240,240,14);x.fillStyle='#111827';x.fill();x.strokeStyle=WHITE;x.lineWidth=7;x.stroke();rr(-180,-30,360,40,16);x.fill();x.stroke();rr(-120,-90,240,26,4);x.fillStyle=RED;x.fill();x.restore();
    bigX(W/2,GROUND-200,170,p(t,39.6,40.0));pill('kein Zaubertrick',W/2,420,{...popA(t,39.6),size:50,col:WHITE});}
  else{const g=1+0.6*eo(p(t,41.4,43.0));piggy(W/2-30,GROUND-170*g+40,g,t);
    for(let i=0;i<6;i++){const st=40.9+i*0.3;if(t<st)continue;const k=p(t,st,st+0.5);if(k<1)coin(W/2-30,lerp(220,GROUND-300*g,eo(k)),1);}
    pill('Sparschwein, das schneller wächst',W/2,330,{...popA(t,40.8),size:42,fill:GOLD,col:GOLD,tcol:DARK});}}
function s9(t){bg();ground();headerH(1);piggy(W/2-30,GROUND-170*1.6+40,1.6,t);
  const a=popA(t,43.75);x.save();x.globalAlpha=a.a;x.translate(W/2,380);x.scale(a.sc,a.sc);txt('WUSSTEST DU DAS?',0,0,80,YEL,900);x.restore();
  const f=popA(t,44.1);const pul=1+0.05*Math.sin(t*7);x.save();x.globalAlpha=f.a;x.translate(W/2,1380);x.scale(f.sc*pul,f.sc*pul);rr(-220,-62,440,124,62);x.fillStyle=RED;x.fill();txt('+ Folgen',0,4,56,WHITE,900);x.restore();}
SCENES=[[0,4.9,s1],[4.9,7.8,s2],[7.8,10.6,s3],[10.6,17.6,s4],[17.6,31.1,s5],[31.1,34.4,s6],[34.4,38.7,s7],[38.7,43.7,s8],[43.7,99,s9]];
const _r=render;window.render=t=>{_r(t);x.save();x.globalAlpha=0.7;txt('keine Steuerberatung',W/2,1880,22,'rgba(255,255,255,0.6)',700);x.restore();};
