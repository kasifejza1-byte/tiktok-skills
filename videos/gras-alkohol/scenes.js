// Strichmännchen-Stil: „Warum knallt Gras mit Alkohol so viel stärker?“ Zeiten nach atempo 1.1
// Drogen nur andeuten: Rauchwolke, kein Joint im Bild. Aufklärung, keine Verharmlosung.
const SRC='Lukas & Orozco 2001 · Hartman et al. 2015 (Clinical Chemistry)';
const ORANGE='#F2913D',LBLUE='#9CC8F0',BROWN='#C9A27A',WEED='#5FD38A',SICK='#7BD36B';
function head(a=1,title='AUFKLÄRUNG · KEINE VERHARMLOSUNG'){if(a<=0)return;x.save();x.globalAlpha*=a;txt(title,W/2,150,32,'#9AA5BF',800);txt(SRC,W/2,196,21,'#6D7894',600);x.restore();}
// ---------- Bausteine ----------
function shake(t,times,amp=26){let dx=0,dy=0;for(const b of times){const d=t-b;if(d>=0&&d<0.7){const k=Math.pow(1-d/0.7,2)*amp;dx+=Math.sin(d*90)*k;dy+=Math.cos(d*73)*k;}}x.translate(dx,dy);}
function flash(t,at,col='#FFF4D6'){const d=t-at;if(d>=0&&d<0.35){x.save();x.globalAlpha=(1-d/0.35)*0.8;x.fillStyle=col;x.fillRect(-100,-100,W+200,H+200);x.restore();}}
function pp(s,X,Y,t,at,col=WHITE,size=36,o={}){const a=popA(t,at);pill(s,X,Y,Object.assign({a:a.a,sc:a.sc,col,size},o));}
function bigT(s,Y,t,at,col=YEL,size=110){const a=popA(t,at);if(a.a<=0)return;x.save();x.globalAlpha=a.a;x.translate(W/2,Y);x.scale(a.sc,a.sc);x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=12;
  x.font=`900 ${size}px Inter`;while(x.measureText(s).width>W-90){size-=4;x.font=`900 ${size}px Inter`;}txt(s,0,0,size,col,900);x.restore();}
function box(X,Y,w,h,big,small,col,a=1,sc=1){if(a<=0)return;x.save();x.globalAlpha*=a;x.translate(X,Y);x.scale(sc,sc);rr(-w/2,-h/2,w,h,24);x.fillStyle=DARK;x.fill();x.strokeStyle=col;x.lineWidth=8;x.stroke();
  txt(big,0,small?-20:4,small?84:70,col,900);if(small)txt(small,0,50,30,WHITE,700);x.restore();}
function tint(col,a){if(a<=0)return;x.save();x.globalAlpha=a;x.fillStyle=col;x.fillRect(-200,-200,W+400,H+400);x.restore();}
// Bierflasche (X,Y = Mitte unten)
function bottle(X,Y,s=1,rot=0){x.save();x.translate(X,Y);x.rotate(rot);x.scale(s,s);x.fillStyle='#8B5A2B';x.strokeStyle=WHITE;x.lineWidth=5;
  x.beginPath();x.moveTo(-22,0);x.lineTo(-22,-70);x.quadraticCurveTo(-22,-95,-9,-110);x.lineTo(-9,-140);x.lineTo(9,-140);x.lineTo(9,-110);x.quadraticCurveTo(22,-95,22,-70);x.lineTo(22,0);x.closePath();x.fill();x.stroke();
  rr(-18,-62,36,34,4);x.fillStyle='#F2E2B8';x.fill();txt('BIER',0,-45,13,'#5a3a1a',900);x.restore();}
// Rauchwolken (angedeutet), steigen von (X,Y) auf
function smoke(X,Y,t,t0,a=1){const d=t-t0;if(d<0)return;for(let i=0;i<7;i++){const ph=((d*0.32)+i/7)%1;const k=cl(d/0.6);x.save();x.globalAlpha=a*k*(1-ph)*0.55;
  circ(X+Math.sin(ph*5+i)*40+ph*60,Y-ph*520,24+ph*90,'#AEB7CC');x.restore();}}
// Sofa: Rückenlehne hinter der Figur, Vorderteil darüber
function sofaBack(X,Y){rr(X-330,Y-300,660,240,40);x.fillStyle='#5a3550';x.fill();x.strokeStyle=WHITE;x.lineWidth=7;x.stroke();}
function sofaFront(X,Y){rr(X-360,Y-150,720,150,30);x.fillStyle='#6e4263';x.fill();x.strokeStyle=WHITE;x.lineWidth=7;x.stroke();
  rr(X-400,Y-230,90,230,30);x.fill();x.stroke();rr(X+310,Y-230,90,230,30);x.fill();x.stroke();line(X-300,Y,X-300,Y+30,WHITE,8);line(X+300,Y,X+300,Y+30,WHITE,8);}
// halb geschlossene, entspannte Augen über das Gesicht legen
function chillFace(st,col=WHITE){const [hx,hy]=st.head,R=st.R;circ(hx,hy,R-5,'#14224a');x.strokeStyle=col;x.lineWidth=6;x.lineCap='round';
  for(const s of[-1,1]){line(hx+s*R*.36-R*.15,hy-R*.1,hx+s*R*.36+R*.15,hy-R*.1,col,6);x.beginPath();x.arc(hx+s*R*.36,hy-R*.1,R*.15,0,Math.PI);x.stroke();}
  x.beginPath();x.arc(hx,hy+R*.2,R*.28,0.2*Math.PI,0.8*Math.PI);x.stroke();}
function sickFace(st,k){const [hx,hy]=st.head,R=st.R;x.save();x.globalAlpha*=k;circ(hx,hy,R-5,'#2f5a2a');x.strokeStyle=WHITE;x.lineWidth=6;x.lineCap='round';
  for(const s of[-1,1]){const ex=hx+s*R*.36,ey=hy-R*.1;line(ex-R*.12,ey-R*.12,ex+R*.12,ey+R*.12,WHITE,6);line(ex+R*.12,ey-R*.12,ex-R*.12,ey+R*.12,WHITE,6);}
  x.beginPath();for(let i=0;i<=8;i++){const xx=hx-R*.3+i*R*.075,yy=hy+R*.45+(i%2?-1:1)*R*.06;i?x.lineTo(xx,yy):x.moveTo(xx,yy);}x.stroke();x.restore();}
function note(X,Y,s,col){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle=col;x.strokeStyle=col;x.lineWidth=7;x.beginPath();x.ellipse(0,0,22,16,-0.4,0,7);x.fill();line(19,-6,19,-90,col,7);x.beginPath();x.moveTo(19,-90);x.quadraticCurveTo(50,-70,44,-40);x.stroke();x.restore();}
function speaker(X,Y,s,t){x.save();x.translate(X,Y);x.scale(s,s);rr(-90,-150,180,300,20);x.fillStyle=DARK;x.fill();x.strokeStyle=WHITE;x.lineWidth=7;x.stroke();
  const pu=1+0.06*Math.sin(t*14);circ(0,40,60*pu,'#1c2a52',WHITE,6);circ(0,40,20,WHITE);circ(0,-90,26,'#1c2a52',WHITE,5);x.restore();}
function arrow(a,b,c,d,k,col=WHITE,lw=8){if(k<=0)return;const X=lerp(a,c,k),Y=lerp(b,d,k);line(a,b,X,Y,col,lw);if(k>0.85){const an=Math.atan2(d-b,c-a);x.fillStyle=col;x.beginPath();x.moveTo(X+Math.cos(an)*14,Y+Math.sin(an)*14);x.lineTo(X+Math.cos(an+2.5)*26,Y+Math.sin(an+2.5)*26);x.lineTo(X+Math.cos(an-2.5)*26,Y+Math.sin(an-2.5)*26);x.closePath();x.fill();}}
// Gehirn (seitlich), Mitte X,Y
function brain(X,Y,s,col=WHITE,fill='#2a1f45'){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle=fill;x.strokeStyle=col;x.lineWidth=8;x.beginPath();
  x.moveTo(-200,40);x.bezierCurveTo(-240,-90,-140,-190,-20,-180);x.bezierCurveTo(90,-200,220,-140,220,-20);x.bezierCurveTo(240,70,170,120,90,110);x.bezierCurveTo(40,150,-60,140,-100,110);x.bezierCurveTo(-170,120,-210,90,-200,40);x.closePath();x.fill();x.stroke();
  x.lineWidth=5;x.globalAlpha*=0.7;x.beginPath();x.moveTo(-120,-110);x.quadraticCurveTo(-60,-60,-110,0);x.moveTo(-20,-160);x.quadraticCurveTo(30,-90,-30,-30);x.quadraticCurveTo(-60,20,0,70);x.moveTo(90,-140);x.quadraticCurveTo(60,-70,120,-30);x.moveTo(140,30);x.quadraticCurveTo(90,60,60,20);x.stroke();
  line(60,110,80,200,col,8);x.restore();}
// Bremspedal
function pedal(X,Y,press,col,label){x.save();x.translate(X,Y);line(0,-120,0,-20+press*30,GREY,10);x.save();x.translate(0,press*30);x.rotate(-0.25+press*0.25);rr(-70,-30,140,60,14);x.fillStyle=DARK;x.fill();x.strokeStyle=col;x.lineWidth=7;x.stroke();
  for(let i=-2;i<=2;i++)line(i*22,-16,i*22,16,col,4);x.restore();txt(label,0,95,34,col,900);x.restore();}
// Verstärker-Regler (Halbkreis-Skala mit Nadel), v 0..1
function dial(X,Y,R,v,t){x.save();x.translate(X,Y);const segs=[[GREEN,0,0.45],[YEL,0.45,0.7],[RED,0.7,1]];for(const [c,a,b] of segs){x.strokeStyle=c;x.lineWidth=34;x.lineCap='butt';x.beginPath();x.arc(0,0,R,Math.PI+a*Math.PI,Math.PI+b*Math.PI);x.stroke();}
  const an=Math.PI+cl(v)*Math.PI;line(0,0,Math.cos(an)*(R-30),Math.sin(an)*(R-30),WHITE,12);circ(0,0,26,WHITE);x.restore();}
function heart(X,Y,s,col=RED){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle=col;x.beginPath();x.moveTo(0,40);x.bezierCurveTo(-70,-10,-50,-70,0,-35);x.bezierCurveTo(50,-70,70,-10,0,40);x.fill();x.restore();}
function ecg(X,Y,w,t,speed,col=RED){x.save();x.strokeStyle=col;x.lineWidth=6;x.lineJoin='round';x.beginPath();for(let i=0;i<=w;i+=4){const ph=((i/w)*speed*3-t*speed)%1;const q=ph<0?ph+1:ph;let y=0;if(q>0.4&&q<0.45)y=-20;else if(q>0.45&&q<0.5)y=90;else if(q>0.5&&q<0.56)y=-130;else if(q>0.56&&q<0.6)y=40;
  i?x.lineTo(X+i,Y-y*0.6):x.moveTo(X+i,Y-y*0.6);}x.stroke();x.restore();}
function stars(t){for(let i=0;i<16;i++){const sx=(i*137)%W,sy=260+(i*91)%380;circ(sx,sy,2+(i%3),`rgba(255,255,255,${0.35+0.35*Math.sin(t*2+i)})`);}}
// ---------- Szenen ----------
// 1) Das Gefühl: Sofa, Bier, Rauchwolke, warm – schwer – dicht
function s1(t){bg();stars(t);
  const warm=eo(p(t,2.5,3.2));tint('#F2913D',0.13*warm);
  head(p(t,0.2,0.7));ground();
  const sink=eio(p(t,3.1,3.9))*45,X=W/2;
  sofaBack(X,GROUND);
  const st=stick(X,GROUND-60+sink,1.15,{mood:'neutral',handR:[X+150,GROUND-260+sink],handL:[X-150,GROUND-250+sink]});
  if(t>1.6)chillFace(st);
  bottle(X+150,GROUND-215+sink,1.1,0.15);
  smoke(X-150,GROUND-290+sink,t,1.0);
  sofaFront(X,GROUND);
  const lab=[['WARM',2.58,ORANGE,X-260],['SCHWER',3.16,LBLUE,X],['DICHT',4.05,WEED,X+260]];for(const [s,at,c,px] of lab)pp(s,px,430,t,at,c,44);
  // „dicht“: weicher Nebel legt sich übers Bild
  const fog=eo(p(t,4.05,4.7));if(fog>0){for(let i=0;i<6;i++){x.save();x.globalAlpha=fog*0.12;circ((i*230+t*30)%(W+300)-150,700+(i%3)*160,260,'#C9B6E8');x.restore();}}}
// 2) Musik klingt krasser
function s2(t){bg();tint('#F2913D',0.13);tint('#C9B6E8',0.06);head(1);ground();
  speaker(250,GROUND-160,1.2,t);speaker(W-250,GROUND-160,1.2,t);
  for(const [X0,at] of [[250,4.95],[W-250,5.1]])waves(X0,GROUND-120,t,{n:3,period:1.1,maxR:320,both:true,a:p(t,at,at+0.3)});
  for(let i=0;i<7;i++){const ph=((t*0.35)+i/7)%1;const k=p(t,4.95+i*0.08,5.3+i*0.08);x.save();x.globalAlpha=k*(1-ph*0.6);note(W/2+Math.sin(i*1.7+t)*260,1080-ph*620,0.9+0.5*((i*37)%10)/10,[YEL,ORANGE,WEED,LBLUE][i%4]);x.restore();}
  pp('KRASSER',W/2,430,t,5.47,YEL,56);}
// 3) Warum?
function s3(t){bg();ground();head(1);const st=stick(W/2,GROUND,1.2,{mood:'think',handR:[W/2+40,GROUND-370]});
  bigT('WAS PASSIERT DA',400,t,6.76,WHITE,92);bigT('EIGENTLICH?',520,t,7.5,YEL,110);
  for(let i=0;i<3;i++){const a=popA(t,7.6+i*0.12);if(a.a>0){x.save();x.globalAlpha=a.a;txt('?',W/2+160+i*60,GROUND-500-i*50,70+i*14,YEL,900);x.restore();}}}
// 4) Erstens: Alkohol öffnet die Tür → mehr THC im Blut, schneller
function s4(t){bg();head(1,'GRUND 1');pp('1  ERSTENS',W/2,300,t,8.1,YEL,44);
  // Blutgefäß
  const VY=1020;rr(40,VY-110,W-80,220,110);x.fillStyle='#4a1420';x.fill();x.strokeStyle='#E5484D';x.lineWidth=8;x.stroke();
  for(let i=0;i<9;i++){const bx=((i*140+t*(t>13.8?260:110))%(W-80))+40;circ(bx,VY+((i%3)-1)*50,22,'#C0303A');}
  txt('BLUT',120,VY-150,34,'#E58A8D',900,'left');
  // Tür in der Gefäßwand
  const open=eo(p(t,9.64,10.2));const DX=W/2-60,DY=VY-110;
  x.save();x.translate(DX,DY);rr(-10,-230,140,230,10);x.fillStyle='#0b1328';x.fill();x.strokeStyle=WHITE;x.lineWidth=6;x.stroke();
  x.save();x.transform(1-0.8*open,-0.15*open,0,1,0,0);rr(0,-226,130,222,8);x.fillStyle=BROWN;x.fill();x.stroke();circ(108,-110,8,WHITE);x.restore();x.restore();
  // Alkohol-Flasche öffnet
  const a=popA(t,9.0);if(a.a>0){x.save();x.globalAlpha=a.a;bottle(DX-210,DY,1.5*a.sc,0);pp('ALKOHOL',DX-210,DY-280,t,9.05,ORANGE,34);x.restore();}
  // THC-Teilchen strömen durch die Tür
  if(t>12.3){const n=Math.round(lerp(4,26,eo(p(t,12.3,13.6))));for(let i=0;i<n;i++){const ph=((t-12.3)*0.9+i*0.137)%1;const px=DX+60+Math.sin(i*2.3)*40,py=DY-420+ph*560;const inV=py>VY-80;
      const fx=inV?px+(py-(VY-80))*1.8+((t-12.3)*(t>13.8?240:90)+i*60)%500:px;if(fx>W-50)continue;circ(fx,Math.min(py,VY+((i%5)-2)*30),13,WEED,'#1b4d2e',4);}
    pp('THC',DX+60,DY-470,t,12.42,WEED,46);}
  // Balken: THC im Blut ohne / mit Alkohol
  const bk=p(t,12.9,13.8);if(bk>0){const BY=1360,bw=140;x.save();x.globalAlpha=p(t,12.9,13.1);
    rr(W/2-260,BY-40*eo(bk),bw,40*eo(bk)+4,8);x.fillStyle=GREY;x.fill();txt('OHNE',W/2-190,BY+40,30,GREY,800);
    rr(W/2+120,BY-120*eo(bk),bw,120*eo(bk)+4,8);x.fillStyle=WEED;x.fill();txt('MIT ALKOHOL',W/2+190,BY+40,30,WEED,800);
    txt('THC IM BLUT',W/2,BY-180,30,WHITE,800);x.restore();}
  if(t>14.0){pp('SCHNELLER',W/2,560,t,14.11,YEL,50);for(let i=0;i<4;i++)line(W/2-330,520+i*26,W/2-230+((t*900+i*70)%60),520+i*26,'rgba(245,184,61,.6)',6);}}
// 5) Zweitens: beide bremsen das Gehirn an verschiedenen Stellen → doppelt
function s5(t){bg();head(1,'GRUND 2');pp('2  ZWEITENS',W/2,300,t,14.8,YEL,44);
  const slow=p(t,16.1,16.6);brain(W/2,700,1.45,WHITE,`rgb(${42-10*slow},${31},${69-15*slow})`);
  // zwei Stellen im Gehirn leuchten
  const s1k=p(t,17.5,17.8),s2k=p(t,17.9,18.2);
  if(s1k>0){x.save();x.globalAlpha=s1k*(0.6+0.3*Math.sin(t*6));circ(W/2-120,650,60,'rgba(242,145,61,.5)',ORANGE,6);x.restore();}
  if(s2k>0){x.save();x.globalAlpha=s2k*(0.6+0.3*Math.sin(t*6+1));circ(W/2+140,720,60,'rgba(95,211,138,.5)',WEED,6);x.restore();}
  // Pedale
  const pr1=eio(p(t,16.1,16.5)),pr2=eio(p(t,16.3,16.7));
  pedal(W/2-230,1200,pr1,ORANGE,'ALKOHOL');pedal(W/2+230,1200,pr2,WEED,'THC');
  if(s1k>0)arrow(W/2-230,1060,W/2-130,730,s1k,ORANGE,6);if(s2k>0)arrow(W/2+230,1060,W/2+150,800,s2k,WEED,6);
  pp('BREMSE',W/2,1010,t,16.09,WHITE,34);
  // doppelt
  const d=popA(t,19.6);if(d.a>0){x.save();x.globalAlpha=d.a;x.translate(W-150,520);x.scale(d.sc,d.sc);txt('× 2',0,0,120,YEL,900);x.restore();}}
// 6) Der Haken: Verstärker nicht dosierbar, kippt ohne Vorwarnung
function s6(t){bg(0.5*eo(p(t,24.6,25.2)));head(1);shake(t,[24.6],18);
  bigT('DER HAKEN',380,t,20.5,RED,120);
  // Nadel: zittert erst, dann schießt sie in Rot
  let v=0.4+0.05*Math.sin(t*3);if(t>23.0)v+=0.1*Math.sin(t*19)*p(t,23,23.8);v=lerp(v,0.97+0.02*Math.sin(t*30),eio(p(t,24.6,25.1)));
  pp('VERSTÄRKER',W/2,560,t,22.43,WHITE,40);
  dial(W/2,1030,300,v,t);
  if(t>23.86){const k=eo(p(t,23.9,24.3));x.save();x.globalAlpha=k;txt('NICHT DOSIERBAR',W/2,1170,48,RED,900);x.restore();}
  pp('OHNE VORWARNUNG',W/2,1330,t,25.24,RED,40);}
// 7) Greening out: alles dreht sich, Herz rast, übel
function s7(t){bg();const g=eo(p(t,26.0,28.6));tint(SICK,0.18*g);head(1);
  x.save();const rot=Math.sin(t*2.2)*0.07*g;x.translate(W/2,GROUND);x.rotate(rot);x.translate(-W/2,-GROUND);
  ground();
  // Spirale = Schwindel
  if(t>26.1){x.save();x.globalAlpha=p(t,26.1,26.6)*0.5;x.translate(W/2,760);x.rotate(t*3);x.strokeStyle=SICK;x.lineWidth=8;x.beginPath();for(let i=0;i<200;i++){const an=i*0.12,r=i*1.6;i?x.lineTo(Math.cos(an)*r,Math.sin(an)*r):x.moveTo(0,0);}x.stroke();x.restore();}
  const st=stick(W/2-170,GROUND,1.1,{mood:'shock',handL:[W/2-260,GROUND-380],handR:[W/2-80,GROUND-380]});
  sickFace(st,p(t,28.5,28.9));
  pp('DREHT SICH',W/2-170,430,t,26.13,SICK,40);
  // Herz rast
  if(t>27.2){const beat=1+0.18*Math.max(0,Math.sin(t*16));const a=popA(t,27.26);x.save();x.globalAlpha=a.a;heart(W/2+250,820,1.6*beat*a.sc);x.restore();ecg(W/2+60,1000,380,t,3);pp('HERZRASEN',W/2+250,620,t,27.56,RED,38);}
  if(t>28.5)pp('ÜBEL',W/2-170,560,t,28.52,SICK,44);
  x.restore();
  bigT('„GREENING OUT“',1380,t,29.77,SICK,86);}
// 8) 1 + 1 ≠ 2, kein Upgrade
function s8(t){bg();head(1);
  const parts=[['1',30.65,W/2-300],['+',30.96,W/2-150],['1',31.23,W/2],['≠',31.84,W/2+150],['2',32.01,W/2+300]];
  for(const [s,at,X] of parts){const a=popA(t,at);if(a.a<=0)continue;x.save();x.globalAlpha=a.a;x.translate(X,620);x.scale(a.sc,a.sc);txt(s,0,0,190,s==='≠'?RED:WHITE,900);x.restore();}
  const u=popA(t,32.85);if(u.a>0){x.save();x.globalAlpha=u.a;x.translate(W/2,1000);x.scale(u.sc,u.sc);rr(-300,-80,600,160,40);x.fillStyle=DARK;x.fill();x.strokeStyle=GREEN;x.lineWidth=8;x.stroke();txt('UPGRADE',0,4,76,GREEN,900);x.restore();
    const k=eo(p(t,33.05,33.4));line(W/2-320,1040,W/2-320+640*k,960,RED,18);}}
// 9) Pointe + Abschluss
function s9(t){bg();stars(t);flash(t,34.15,'#E5484D');x.save();shake(t,[34.15],34);head(1);
  bigT('KEIN UPGRADE.',430,t,33.66,WHITE,80);
  const a=popA(t,34.11);if(a.a>0){x.save();x.globalAlpha=a.a;x.translate(W/2,640);x.scale(a.sc,a.sc);x.shadowColor='rgba(229,72,77,.7)';x.shadowBlur=40;txt('DOPPELKNALL.',0,0,124,RED,900);x.restore();}
  // zwei Kugeln prallen zusammen
  const k=eio(p(t,33.7,34.15));circ(lerp(120,W/2-70,k),900,60,ORANGE);circ(lerp(W-120,W/2+70,k),900,60,WEED);
  if(t>34.15){for(let i=0;i<10;i++){const an=i/10*Math.PI*2,d=(t-34.15)*600;x.save();x.globalAlpha=Math.max(0,1-(t-34.15)/0.8);line(W/2+Math.cos(an)*60,900+Math.sin(an)*60,W/2+Math.cos(an)*(60+d*0.4),900+Math.sin(an)*(60+d*0.4),YEL,8);x.restore();}}
  x.restore();
  x.save();x.globalAlpha=p(t,35.0,35.5);txt('Pass auf dich auf. Lieber eins von beidem.',W/2,1080,36,WHITE,800);
  txt('Hilfe: drugcom.de · Sucht & Drogen Hotline 01806 313031',W/2,1150,26,'#B9C4DD',600);x.restore();
  if(t>35.6){const f=popA(t,35.65);const pul=1+0.05*Math.sin(t*7);x.save();x.globalAlpha=f.a;x.translate(W/2,1320);x.scale(f.sc*pul,f.sc*pul);rr(-220,-62,440,124,62);x.fillStyle=RED;x.fill();txt('+ Folgen',0,4,56,WHITE,900);x.restore();}}
SCENES=[[0,4.75,s1],[4.75,6.7,s2],[6.7,8.05,s3],[8.05,14.72,s4],[14.72,20.42,s5],[20.42,25.88,s6],[25.88,30.55,s7],[30.55,33.6,s8],[33.6,99,s9]];
// Neue Zeit (langsamer, mit Pausen) -> alte Animationszeit. Knoten an jedem Wortanfang (tmap.js aus pauses.py).
function mapT(t){const K=TMAP;if(t<=K[0][0])return t*K[0][1]/(K[0][0]||1);for(let i=1;i<K.length;i++){if(t<K[i][0]){const [a,b]=K[i-1],[c,d]=K[i];return b+(t-a)*(d-b)/(c-a);}}const [a,b]=K[K.length-1];return b+(t-a);}
const _render=render;window.render=t=>_render(mapT(t));
// words.json ist in Endzeit -> für die Untertitel in Animationszeit umrechnen
const _setWords=window.setWords;window.setWords=w=>_setWords(w.map(o=>({w:o.w,s:mapT(o.s),e:mapT(o.e)})));
