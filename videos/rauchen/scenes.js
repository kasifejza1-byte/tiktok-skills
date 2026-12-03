// Strichmännchen-Stil: „Wenn Rauchen so tödlich ist – warum rauchen trotzdem so viele?“ Zeiten nach atempo 1.1
const SRC='DKFZ Tabakatlas · CDC · West et al. · Aufklärung, keine Werbung';
const ORANGE='#F2913D',PINK='#F08BB4',LBLUE='#9CC8F0';
function head(a){if(a<=0)return;x.save();x.globalAlpha*=a;txt('KÖRPER-GEHEIMNISSE',W/2,150,34,'#9AA5BF',800);txt(SRC,W/2,196,21,'#6D7894',600);x.restore();}
// ---------- Bausteine ----------
function puff(X,Y,t,n=6,spd=0.45,a=1,big=1){for(let i=0;i<n;i++){const ph=((t*spd)+i/n)%1;const px=X+Math.sin(ph*5+i)*30*ph+ph*40,py=Y-ph*260*big;x.save();x.globalAlpha*=a*(1-ph)*0.55;circ(px,py,(14+ph*44)*big,'#C9D0DE');x.restore();}}
function cig(X,Y,len,rot,t,glow=1){x.save();x.translate(X,Y);x.rotate(rot);rr(0,-10,len,20,6);x.fillStyle=WHITE;x.fill();rr(0,-10,len*0.28,20,6);x.fillStyle='#D99A4E';x.fill();
  circ(len,0,11,`rgba(255,${90+80*Math.sin(t*9)*glow},40,1)`);x.restore();return [X+Math.cos(rot)*len,Y+Math.sin(rot)*len];}
function brain(X,Y,s,col=PINK,lw=6){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle='#3a2448';x.strokeStyle=col;x.lineWidth=lw/s;
  x.beginPath();x.ellipse(0,0,110,80,0,0,7);x.fill();x.stroke();x.beginPath();x.moveTo(0,-78);x.quadraticCurveTo(-14,0,0,78);x.stroke();
  for(const [a,b,c,d] of [[-80,-30,-40,-10],[-70,30,-25,15],[30,-40,75,-20],[25,25,70,40],[-50,-55,-20,-40],[40,55,15,40]]){x.beginPath();x.moveTo(a,b);x.quadraticCurveTo((a+c)/2,b-25,c,d);x.stroke();}x.restore();}
function box(X,Y,w,h,big,small,col,a=1,sc=1){if(a<=0)return;x.save();x.globalAlpha*=a;x.translate(X,Y);x.scale(sc,sc);rr(-w/2,-h/2,w,h,24);x.fillStyle=DARK;x.fill();x.strokeStyle=col;x.lineWidth=8;x.stroke();
  txt(big,0,small?-18:4,small?78:70,col,900);if(small)txt(small,0,48,30,WHITE,700);x.restore();}
function pp(s,X,Y,t,at,col=WHITE,size=36,o={}){const a=popA(t,at);pill(s,X,Y,Object.assign({a:a.a,sc:a.sc,col,size},o));}
function hookTxt(lines,t,at,col=YEL,size=84,Y=330){const a=popA(t,at);x.save();x.globalAlpha=a.a;x.font=`900 ${size}px Inter`;x.textAlign='center';x.textBaseline='middle';x.fillStyle=col;x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=12;
  lines.forEach((l,i)=>x.fillText(l,W/2,Y+i*(size+16)));x.restore();}
function strikeWord(s,Y,t,at,cut,col=YEL,size=150){const a=popA(t,at);x.save();x.globalAlpha=a.a;x.translate(W/2,Y);x.scale(a.sc,a.sc);txt(s,0,0,size,col,900);x.restore();
  if(t>cut){x.font=`900 ${size}px Inter`;const w=x.measureText(s).width/2+30;line(W/2-w,Y+30,W/2-w+2*w*eo(p(t,cut,cut+0.3)),Y-30,RED,22);}}
function clockPill(t){let lab='SEKUNDE 0',col=ORANGE;if(t>=18.44){lab='SEKUNDE 10';col=YEL;}if(t>=22.87){lab='NACH 2 STUNDEN';col=LBLUE;}
  const k=[11.5,18.44,22.87].reduce((m,v)=>t>=v?v:m,0);const sc=1+0.1*Math.sin(p(t,k,k+0.6)*Math.PI);pill('⏱ '+lab,W/2,280,{col,size:42,sc});}
function fire(X,Y,s,t){for(let i=0;i<3;i++){const f=1+0.12*Math.sin(t*12+i*2);x.save();x.translate(X,Y);x.scale(s*f,s*(1+0.1*Math.sin(t*9+i)));x.fillStyle=['#E5484D','#F2913D','#F5C542'][i];const k=1-i*0.28;
  x.beginPath();x.moveTo(-40*k,0);x.quadraticCurveTo(-50*k,-60*k,0,-130*k);x.quadraticCurveTo(50*k,-60*k,40*k,0);x.closePath();x.fill();x.restore();}}
function smoker(X,t,mood='neutral',s=1.1){const hx=X,hy=GROUND-335*s,R=50*s;const hand=[hx+R*1.4,hy+R*0.9];const st=stick(X,GROUND,s,{mood,handR:hand});
  const tip=cig(hx+R*0.55,hy+R*0.45,70*s,-0.25,t);puff(tip[0],tip[1]-10,t,6,0.45,1,s*0.9);return st;}
// ---------- Szenen ----------
function s1(t){bg();ground();hookTxt(['RAUCHEN TÖTET.'],t,0.05,YEL,96,330);smoker(W/2-60,t,'neutral',1.25);
  // Totenkopf im Rauch
  const a=p(t,0.6,1.4);x.save();x.globalAlpha=a*0.85;const sx=W/2+190,sy=560;circ(sx,sy,90,'rgba(201,208,222,0.35)',WHITE,6);circ(sx-32,sy-5,20,DARK);circ(sx+32,sy-5,20,DARK);x.fillStyle=DARK;x.beginPath();x.moveTo(sx,sy+18);x.lineTo(sx-12,sy+40);x.lineTo(sx+12,sy+40);x.closePath();x.fill();
  for(let i=-2;i<=2;i++)line(sx+i*16,sy+60,sx+i*16,sy+88,WHITE,5);x.restore();
  const b=popA(t,2.28);box(W/2,1420-60,560,190,'127.000','Tote pro Jahr – nur in Deutschland',RED,b.a*(1-p(t,4.1,4.36)),b.sc);}
function s2(t){bg();ground();head(1);hookTxt(['TROTZDEM RAUCHEN'],t,4.4,WHITE,64,330);
  for(let i=0;i<7;i++){const X=110+i*143,sm=[0,2,3,5,6].includes(i);const a=popA(t,4.45+i*0.08);if(a.a<=0)continue;x.save();x.globalAlpha=a.a;
    const s=0.62,hy=GROUND-335*s,R=50*s;stick(X,GROUND,s,{mood:'neutral',handR:sm?[X+R*1.4,hy+R*0.9]:undefined});if(sm){const tip=cig(X+R*0.55,hy+R*0.45,44,-0.25,t+i);puff(tip[0],tip[1],t+i*0.3,4,0.5,1,0.6);}x.restore();}
  pp('MILLIONEN',W/2,470,t,5.77,ORANGE,64);}
function s3(t){bg(0.6*p(t,8.82,9.0)*(1-p(t,9.5,9.8)));ground();head(1);hookTxt(['SIND DIE ALLE …'],t,7.2,WHITE,70,420);strikeWord('DUMM?',720,t,7.72,8.82);
  const st=stick(W/2,GROUND,1.0,{mood:t>8.82?'shock':'think'});if(t>8.82)pp('NEIN.',W/2+260,880,t,8.82,RED,64);}
function s4(t){bg();ground();head(1);brain(W/2,700,1.8+0.05*Math.sin(t*3));
  // Fäden wie bei einer Marionette, oben eine Zigarette als „Puppenspieler“
  const k=p(t,9.9,10.4);for(const dx of [-120,0,120]){line(W/2+dx,330,W/2+dx*1.1,330+250*k,'rgba(244,246,250,0.6)',3);}
  if(k>0){const tip=cig(W/2-170,320,340,0,t);puff(tip[0],tip[1],t,5,0.4,0.8,0.8);}pp('AUSGETRICKST',W/2,1000,t,10.55,LBLUE,56);}
// Körper mit Organen; Punkt läuft Mund → Lunge → Blut → Herz → Gehirn
const BX=W/2,ROUTE=[[BX+20,560,13.3],[BX,700,14.9],[BX-90,830,15.4],[BX-30,960,16.2],[BX+45,870,17.0],[BX+10,700,17.8],[BX,560,18.6],[BX,430,19.41],[BX,430,22]];
function body(t,k0=11.46){head(1);clockPill(t);
  // Umriss
  x.save();x.strokeStyle=WHITE;x.lineWidth=8;circ(BX,440,120,'#14224a',WHITE,8);rr(BX-190,620,380,520,90);x.fillStyle='#14224a';x.fill();x.stroke();line(BX-45,555,BX-45,620,WHITE,8);line(BX+45,555,BX+45,620,WHITE,8);x.restore();
  for(const s of [-1,1]){x.beginPath();x.ellipse(BX+s*80,860,66,130,s*0.1,0,7);const hot=t>15.2&&t<22.4;x.fillStyle=hot?'rgba(242,145,61,0.35)':'rgba(156,200,240,0.25)';x.fill();x.strokeStyle=LBLUE;x.lineWidth=6;x.stroke();}
  line(BX,600,BX,760,LBLUE,10);line(BX,760,BX-60,800,LBLUE,7);line(BX,760,BX+60,800,LBLUE,7);
  const hb=1+0.1*Math.max(0,Math.sin(t*(t>16.9?14:7)));x.save();x.translate(BX+40,880);x.scale(hb,hb);x.fillStyle=RED;x.beginPath();x.moveTo(0,40);x.bezierCurveTo(-60,0,-40,-45,0,-15);x.bezierCurveTo(40,-45,60,0,0,40);x.fill();x.restore();
  brain(BX,410,0.62,PINK,5);face(BX,470,90,t>21.6&&t<22.4?'happy':'neutral');
  const tip=cig(BX+40,520,90,-0.2,t);if(t<19.9)puff(tip[0],tip[1],t,5,0.45,0.9,0.8);
  // Spur
  let i=0;while(i<ROUTE.length-2&&t>=ROUTE[i+1][2])i++;if(t>=ROUTE[0][2]){const [a0,b0,t0]=ROUTE[i],[a1,b1,t1]=ROUTE[i+1];const f=eio(p(t,t0,t1));const hx=lerp(a0,a1,f),hy=lerp(b0,b1,f);
    x.save();x.strokeStyle=ORANGE;x.lineWidth=8;x.setLineDash([16,12]);x.lineCap='round';x.beginPath();x.moveTo(ROUTE[0][0],ROUTE[0][1]);for(let k=1;k<=i;k++)x.lineTo(ROUTE[k][0],ROUTE[k][1]);x.lineTo(hx,hy);x.stroke();x.restore();
    circ(hx,hy,18,ORANGE,WHITE,4);}
  pp('NIKOTIN',BX+300,560,t,14.4,ORANGE,38);pp('LUNGE',BX-330,820,t,15.34,LBLUE,38);pp('BLUT',BX-310,960,t,16.14,RED,38);pp('HERZ',BX+320,880,t,16.96,RED,38);pp('GEHIRN',BX-320,410,t,19.41,PINK,38);}
function s5(t){bg();body(t);}
function s6(t){bg();body(t);for(let i=0;i<14;i++){const at=20.8+i*0.06;if(t<at)continue;const ph=p(t,at,at+0.9);const an=i/14*Math.PI*2;circ(BX+Math.cos(an)*(40+ph*190),410+Math.sin(an)*(30+ph*150),12*(1-ph*0.4),YEL);}
  pp('DOPAMIN',BX+300,300+60,t,20.76,YEL,44);if(t>21.6)pp('= BELOHNUNG',W/2,1220,t,21.6,YEL,52);}
function s7(t){bg();head(1);clockPill(t);txt('NIKOTIN IM BLUT',W/2,470,60,WHITE,900);const L=180,R=900;
  const bar=(lab,v,Y,at)=>{const q=eo(p(t,at,at+0.6));txt(lab,L,Y-70,40,WHITE,800,'left');rr(L,Y-40,R-L,80,40);x.fillStyle='#22305a';x.fill();rr(L,Y-40,Math.max(2,(R-L)*v*q),80,40);x.fillStyle=ORANGE;x.fill();txt(Math.round(100*v*q)+' %',R-80,Y,42,WHITE,900);};
  bar('direkt danach',1,720,22.5);bar('2 Stunden später',0.5,980,23.6);if(t>24.3)pp('HÄLFTE WEG',W/2,1180,t,24.38,RED,52);}
function s8(t){bg();head(1);txt('IM GEHIRN:',W/2,330,56,WHITE,900);const B=880;
  x.strokeStyle=PINK;x.lineWidth=10;x.beginPath();x.moveTo(100,B+200);x.lineTo(100,B);x.quadraticCurveTo(W/2,B-80,W-100,B);x.lineTo(W-100,B+200);x.stroke();
  const n=t<26.7?4:Math.min(8,4+Math.floor(p(t,26.7,27.6)*4.999));const want=t>28.2;
  for(let i=0;i<8;i++){const X=W/2+(i-3.5)*100,Y=B-38+Math.abs(i-3.5)*4;const at=i<4?25.0+i*0.08:26.7+(i-4)*0.22;if(t<at)continue;const q=popA(t,at);
    x.save();x.translate(X,Y);x.scale(q.sc,q.sc);x.globalAlpha=q.a;const col=want&&Math.sin(t*12+i)>0?RED:WHITE;x.strokeStyle=col;x.lineWidth=8;x.beginPath();x.arc(0,0,30,Math.PI,0,true);x.stroke();x.restore();}
  pill('ANDOCKSTELLEN: '+n,W/2,B+130,{col:PINK,size:42});if(t>26.7)pp('NEU GEBAUT',W/2,560,t,26.7,PINK,44);
  if(t>28.7){const a=popA(t,28.7);bubble(W/2,700,420,130,'',{fill:RED});x.save();x.globalAlpha=a.a;txt('MEHR!',W/2,702,90,WHITE,900);x.restore();}}
function s9(t){bg();ground();head(1);const sh=Math.sin(t*40)*6;const st=stick(W/2+sh,GROUND,1.2,{mood:'angry',handL:[W/2-90,GROUND-470],handR:[W/2+90,GROUND-470]});
  for(let i=0;i<6;i++){const an=-Math.PI/2+(i-2.5)*0.45;const r0=110,r1=170+10*Math.sin(t*20+i);const [hx,hy]=st.head;line(hx+Math.cos(an)*r0,hy+Math.sin(an)*r0,hx+Math.cos(an)*r1,hy+Math.sin(an)*r1,RED,7);}
  pp('UNRUHIG',230,420,t,30.17,RED,44);pp('GEREIZT',W-230,520,t,30.7,RED,44);pp('NERVÖS',W/2,1130+60,t,31.27,RED,44);}
function s10(t){bg();head(1);txt('DEINE STIMMUNG',W/2,320,60,WHITE,900);const L=130,R=950,Yn=560,B=1060;
  line(L,B,R,B,'rgba(244,246,250,0.5)',5);line(L,Yn-120,L,B,'rgba(244,246,250,0.5)',5);x.save();x.setLineDash([18,14]);line(L,Yn,R,Yn,GREEN,5);x.restore();txt('NORMAL',R-90,Yn-36,32,GREEN,900);
  const fn=u=>Yn+((u*3)%1)*400;const u1=lerp(0.04,1,p(t,31.8,37.6));x.strokeStyle=YEL;x.lineWidth=10;x.lineJoin='round';x.lineCap='round';x.beginPath();
  let py=null;for(let k=0;k<=300;k++){const u=u1*k/300;const X=L+(R-L)*u,Y=fn(u);(py!==null&&Math.abs(Y-py)<100)?x.lineTo(X,Y):x.moveTo(X,Y);py=Y;}x.stroke();
  for(let j=1;j<=3;j++){if(u1>j/3-0.001){const X=L+(R-L)*j/3;line(X,Yn+400,X,Yn,'rgba(245,184,61,0.6)',4);const tip=cig(X-50,Yn-50,60,-0.2,t);}}
  pp('ENTZUG ↓',L+170,B-40,t,31.95,RED,38);if(t>34.6)pp('RAUCHEN = NUR ZURÜCK AUF NORMAL',W/2,B+110,t,34.65,GREEN,36);
  if(t>36.4)pp('DEN STRESS MACHT SIE SELBST',W/2,B+220,t,36.45,RED,36);}
function s11(t){bg();ground();head(1);const k=p(t,39.4,41.0);
  // Kalender blättert 20 … 30 Jahre
  rr(W/2-170,330,340,300,26);x.fillStyle=WHITE;x.fill();rr(W/2-170,330,340,80,26);x.fillStyle=RED;x.fill();txt('JAHRE',W/2,372,38,WHITE,900);txt(String(Math.round(lerp(1,30,k))),W/2,530,140,DARK,900);
  const young=stick(W/2-240,GROUND,1.0,{mood:'happy'});const old=1-0.25*k;x.save();x.globalAlpha=p(t,39.3,39.8);stick(W/2+240,GROUND,0.95,{mood:'sleep',handR:[W/2+340,GROUND-120]});line(W/2+340,GROUND-120,W/2+360,GROUND,'#C9A27A',8);x.restore();
  arrowLine(W/2-120,GROUND-180,W/2+110,GROUND-180,k);pp('DER SCHADEN KOMMT SPÄT',W/2,760,t,38.7,RED,40);}
function arrowLine(a,b,c,d,k){if(k<=0)return;const X=lerp(a,c,k);line(a,b,X,d,WHITE,7);if(k>0.9){x.fillStyle=WHITE;x.beginPath();x.moveTo(X+10,d);x.lineTo(X-16,d-16);x.lineTo(X-16,d+16);x.closePath();x.fill();}}
function s12(t){bg();head(1);txt('JETZT  VS.  SPÄTER',W/2,330,64,WHITE,900);const pick=t>43.7;
  const a=popA(t,41.7),b=popA(t,41.62);box(290,640,420,300,'10 SEK','Belohnung',YEL,a.a,a.sc);x.save();x.globalAlpha=pick?0.4:1;box(790,640,420,300,'20–30 J.','Schaden',RED,b.a,b.sc);x.restore();
  if(pick){checkM(290,420,90,p(t,44.3,44.8));const g=popA(t,43.75);x.save();x.globalAlpha=g.a;txt('DEIN GEHIRN WÄHLT:',W/2,920,52,WHITE,900);x.restore();if(t>44.98){const j=popA(t,44.98);x.save();x.globalAlpha=j.a;x.translate(W/2,1060);x.scale(j.sc,j.sc);txt('JETZT.',0,0,120,YEL,900);x.restore();}}}
function s13(t){bg();head(1);txt('ERSTE ZIGARETTE',W/2,330,64,WHITE,900);
  for(let i=0;i<10;i++){const X=W/2+((i%5)-2)*180,Y=760+Math.floor(i/5)*330;const a=popA(t,46.15+i*0.04);if(a.a<=0)continue;const on=i<9&&t>46.45+i*0.1;
    x.save();x.globalAlpha=a.a*(on||t<46.45?1:0.35);stick(X,Y,0.55,{mood:on?'neutral':'happy'});if(on)circ(X,Y-335*0.55,36,null,YEL,6);x.restore();}
  if(t>47.9)pp('9 VON 10: VOR 18',W/2,1200+40,t,48.0,YEL,56);}
function s14(t){bg();head(1);txt('AUFHÖREN OHNE HILFE',W/2,330,60,WHITE,900);
  for(let i=0;i<100;i++){const X=W/2+((i%10)-4.5)*80,Y=470+Math.floor(i/10)*64;const lit=[12,37,55,71,88].includes(i)&&t>51.1;const q=p(t,49.3+i*0.008,49.5+i*0.008);if(q<=0)continue;
    x.save();x.globalAlpha=q;if(lit){circ(X,Y,20,GREEN,WHITE,4);}else circ(X,Y,14,'#3a4668');x.restore();}
  if(t>51.2)pp('NUR 5 VON 100',W/2,1170,t,51.25,GREEN,56);if(t>52.2)pp('mit Hilfe deutlich mehr',W/2,1290,t,52.25,LBLUE,34);}
function s15(t){bg();ground();head(1);strikeWord('DUMM',420,t,53.15,54.27);const st=stick(W/2,GROUND,1.1,{mood:'think',handL:[W/2-120,GROUND-260],handR:[W/2+120,GROUND-260]});
  if(t>55.2){const q=eo(p(t,55.25,55.7));rr(W/2-260,GROUND-560,520,560,12);x.strokeStyle=RED;x.lineWidth=10;x.save();x.globalAlpha=q;x.stroke();for(let i=1;i<6;i++){const X=W/2-260+i*87;line(X,GROUND-560,X,GROUND-560+560*q,RED,10);}x.restore();
    pp('GEFANGEN',W/2,580,t,55.3,RED,72);}}
function s16(t){bg();ground();head(1);
  // brennendes Haus
  const hx=780;rr(hx-150,GROUND-300,300,300,8);x.fillStyle='#1b2b5a';x.fill();x.strokeStyle=WHITE;x.lineWidth=7;x.stroke();x.beginPath();x.moveTo(hx-180,GROUND-300);x.lineTo(hx,GROUND-450);x.lineTo(hx+180,GROUND-300);x.closePath();x.fillStyle='#2b3350';x.fill();x.stroke();
  const fk=p(t,56.2,57.6);if(fk>0){fire(hx-60,GROUND-300,1.1*fk,t);fire(hx+70,GROUND-320,1.3*fk,t+1);fire(hx,GROUND-150,0.9*fk,t+2);}
  const X=320,s=1.15,st=stick(X,GROUND,s,{mood:'happy',handL:[X-130,GROUND-420],handR:[X+120,GROUND-230]});
  const [hx0,hy0]=st.head,R=st.R;x.fillStyle=RED;x.beginPath();x.ellipse(hx0,hy0-R*.55,R*1.15,R*.5,0,Math.PI,0);x.fill();rr(hx0-R*1.3,hy0-R*.62,R*2.6,R*.22,6);x.fill();
  line(X-130,GROUND-420,X-130,GROUND-500,'#C9A27A',12);fire(X-130,GROUND-500,0.45,t);
  // Schlauch
  line(X+120,GROUND-230,X+200,GROUND-260,'#3a4668',18);if(t>58.0){for(let i=0;i<14;i++){const ph=((t*2)+i/14)%1;circ(lerp(X+210,hx-60,ph),GROUND-260-Math.sin(ph*Math.PI)*120,9,LBLUE);}}
  pp('LEGT DAS FEUER',300,420,t,57.6,ORANGE,40);if(t>58.0)pp('… UND LÖSCHT ES',W-300,520,t,58.0,LBLUE,40);}
function s17(t){bg();head(1);smoker(W/2,t,'think',0.8);x.fillStyle='rgba(12,21,48,0.55)';x.fillRect(0,0,W,H);
  hookTxt(['UND DU?'],t,58.95,YEL,90,340);
  const b=(s,X,col,at)=>{const f=popA(t,at);const pul=1+0.04*Math.sin(t*7+X);x.save();x.globalAlpha=f.a;x.translate(X,640);x.scale(f.sc*pul,f.sc*pul);rr(-230,-80,460,160,40);x.fillStyle=DARK;x.fill();x.strokeStyle=col;x.lineWidth=8;x.stroke();txt(s,0,4,48,col,900);x.restore();};
  b('ICH RAUCHE',W/2-245,ORANGE,59.0);b('💪 GESCHAFFT',W/2+245,GREEN,60.0);
  if(t>60.9){const a=popA(t,60.9);x.save();x.globalAlpha=a.a;txt('Schreib\'s in die Kommentare 👇',W/2,820,46,WHITE,900);x.restore();}
  x.save();x.globalAlpha=p(t,59.5,60);txt('Aufhören? Rauchfrei-Telefon 0800 8 31 31 31 (kostenlos)',W/2,1430,30,WHITE,800);x.restore();
  if(t>62.9){const f=popA(t,62.95);x.save();x.globalAlpha=f.a;x.translate(W/2,1300);x.scale(f.sc,f.sc);rr(-220,-62,440,124,62);x.fillStyle=RED;x.fill();txt('+ Folgen',0,4,56,WHITE,900);x.restore();}}
SCENES=[[0,4.36,s1],[4.36,7.15,s2],[7.15,9.8,s3],[9.8,11.46,s4],[11.46,19.9,s5],[19.9,22.4,s6],[22.4,24.9,s7],[24.9,29.6,s8],[29.6,31.7,s9],[31.7,38.4,s10],[38.4,41.6,s11],[41.6,46.1,s12],[46.1,49.2,s13],[49.2,53.1,s14],[53.1,55.9,s15],[55.9,58.9,s16],[58.9,99,s17]];
