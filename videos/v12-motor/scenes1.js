// Kapitel 1–4
const PI=Math.PI;
function sparks12(X,Y,s,t){for(let i=0;i<12;i++){const sd=i<6?-1:1,j=i%6;const ph=((t*2.2+i*0.0833*2)%1);const a=ph<0.18?1-ph/0.18:0;if(a<=0)continue;
  const hx=X+sd*(200+j*30)*s*0.62+sd*60*s,hy=Y-(250+j*18)*s;x.save();x.globalAlpha=a;const g=x.createRadialGradient(hx,hy,2,hx,hy,46*s);g.addColorStop(0,'rgba(255,245,200,1)');g.addColorStop(1,'rgba(255,190,70,0)');x.fillStyle=g;x.fillRect(hx-50*s,hy-50*s,100*s,100*s);x.restore();}}
function wheel(X,Y,R,rot){circ(X,Y,R,'#0b1124',WHITE,8);circ(X,Y,R*0.62,'#22304f',METAL,6);for(let i=0;i<5;i++){const a=rot+i/5*TAU;line(X,Y,X+Math.cos(a)*R*0.6,Y+Math.sin(a)*R*0.6,METAL,10);}circ(X,Y,R*0.14,METAL2,WHITE,4);}
// ===== K1 Einstieg =====
function k1Hero(t){bgBP();const c1=q('achthundert');blockFront(W/2,780,1.15,0.04);sparks12(W/2,780,1.15,t);
  bigTxt('12 ZYLINDER',W/2,230,t,0.4,WHITE,110);
  const a=popA(t,c1-0.1);const n=Math.round(800*eio(p(t,c1,c1+1.6)));box(1560,520,420,220,String(n),'ZÜNDUNGEN / SEK.',YEL,a.a,a.sc);vign(0.4);}
function k1Coin(t){bgBP();const c0=q('münze'),c1=q('fällt nicht');const X=W/2,Y=800,s=1.1;blockFront(X,Y,s,0.03);sparks12(X,Y,s,t);
  const k=popA(t,c0-0.1);if(k.a>0){x.save();x.globalAlpha=k.a;coinEdge(X,Y-150*s-2,1.3);x.restore();}
  pp('MÜNZE HOCHKANT',X,300,t,c0,GOLD,40);if(t>c1){checkM(X+330,300,90,p(t,c1,c1+0.4));pp('FÄLLT NICHT UM',1500,520,t,c1+0.1,GREEN,38);}vign(0.4);}
function k1Name(t){bgBP();const c0=q('v-zwölf'),c1=q('ferrari'),c2=q('lamborghini'),c3=q('rolls-royce');
  bigTxt('V12',W/2,290,t,c0,YEL,220);supercar(W/2,840,1.25,RED);
  pp('FERRARI',560,540,t,c1,WHITE,36);pp('LAMBORGHINI',W/2,540,t,c2,WHITE,36);pp('ROLLS-ROYCE',1360,540,t,c3,WHITE,36);}
function k1Ask(t){bgBP();const c0=q('tausende');cylinder(640,860,1.1,0,t*2.4,t*2.4);
  const a=popA(t,S0+0.2);if(a.a>0){x.save();x.globalAlpha=a.a;x.translate(1350,430);x.scale(a.sc,a.sc);txt('?',0,0,300,YEL,900);x.restore();}
  pp('WAS PASSIERT DA DRIN?',1350,700,t,S0+0.6,WHITE,38);pp('TAUSENDE MAL PRO MINUTE',1350,810,t,c0,YEL,36);}
function k1Road(t){bgBP();const C=[q('einzigen zylinder'),q('dann kommt die'),q('dann das v'),q('am ende')],L=['1 ZYLINDER','KURBELWELLE','DAS V','RUHE + SOUND'];
  for(let i=0;i<4;i++){const X=330+i*420,a=popA(t,C[i]-0.1);if(card(X,480,350,420,i===3?GREEN:YEL,a.a,a.sc)){
      if(i===0)cylinder(0,90,0.42,0,t*2.4,t*2.4,{flow:false,springs:false});
      if(i===1){x.save();x.translate(0,-30);crankDial(0,0,100,t*2.4);x.restore();}
      if(i===2)vPair(0,80,0.36,t*2.4,{flow:false,springs:false});
      if(i===3){popWave(0,-30,280,160,14,1,GREEN,t);}
      txt(L[i],0,165,34,WHITE,900);x.restore();}
    if(i<3&&t>C[i+1]-0.1)arrow(X+180,480,X+240,480,p(t,C[i+1]-0.2,C[i+1]+0.1),YEL,8);}
  pp('KEIN VORWISSEN NÖTIG',W/2,800,t,q('kein vorwissen'),GREEN,36);if(t<q('los'))bigTxt('SCHRITT FÜR SCHRITT',W/2,180,t,S0+0.2,WHITE,72);else bigTxt("LOS GEHT'S",W/2,180,t,q('los'),YEL,80);}
// ===== K2 Ein Zylinder =====
function can(X,Y,w,h,a=1){x.save();x.globalAlpha*=a;x.fillStyle='#8f9bb8';x.fillRect(X-w/2,Y-h,w,h);const g=x.createLinearGradient(X-w/2,0,X+w/2,0);g.addColorStop(0,'rgba(0,0,0,0.35)');g.addColorStop(0.4,'rgba(255,255,255,0.25)');g.addColorStop(1,'rgba(0,0,0,0.4)');x.fillStyle=g;x.fillRect(X-w/2,Y-h,w,h);
  x.fillStyle='#c4cde0';x.beginPath();x.ellipse(X,Y-h,w/2,w*0.16,0,0,TAU);x.fill();x.strokeStyle=WHITE;x.lineWidth=5;x.stroke();x.beginPath();x.ellipse(X,Y,w/2,w*0.16,0,0,PI);x.stroke();line(X-w/2,Y-h,X-w/2,Y,WHITE,5);line(X+w/2,Y-h,X+w/2,Y,WHITE,5);x.restore();}
function k2Can(t){bgBP();const c0=q('das ist ein');const a=popA(t,S0+0.1);can(560,800,260,420,a.a);pp('DOSE AUS METALL',560,290,t,S0+0.3,WHITE,36);pp('OBEN ZU',560,370,t,q('oben geschlossen'),GREY,30);
  if(t>c0-0.2){arrow(780,600,980,600,p(t,c0-0.2,c0+0.3),YEL,10);const b=popA(t,c0);x.save();x.globalAlpha=b.a;cylinder(1350,860,1.05,0,PI,PI,{gas:false});x.restore();bigTxt('ZYLINDER',1350,180,t,c0+0.1,YEL,80);}}
const C2X=700,C2Y=840,C2S=1.2;
function k2Parts(t){bgBP();const cr=(t-S0)*1.3;cylinder(C2X,C2Y,C2S,0,cr,cr);const s=C2S;
  const yp=C2Y-pistonY(cr)*s,px=C2X+Math.sin(cr)*CR*s,py=C2Y-Math.cos(cr)*CR*s;
  label('KOLBEN',C2X+70*s,yp,1250,560,t,q('kolben'),WHITE,32);
  if(t>q('auf und ab')){const k=p(t,q('auf und ab'),q('auf und ab')+0.4);x.save();x.globalAlpha=k;arrowD(C2X-150,yp-60,C2X-150,yp-120,YEL,10);arrowD(C2X-150,yp+60,C2X-150,yp+120,YEL,10);x.restore();}
  pp('2 VENTILE = TÜREN',330,280,t,q('die ventile'),WHITE,30);
  label('EINLASSVENTIL',C2X-42*s,C2Y-306*s,330,420,t,q('einlassventil'),INT,30);pp('LUFT + BENZIN',330,540,t,q('frische luft'),INT,28);
  label('AUSLASSVENTIL',C2X+42*s,C2Y-306*s,1250,420,t,q('auslassventil'),EXH,30);pp('ABGAS RAUS',1640,420,t,q('das abgas'),GREY,28);
  label('ZÜNDKERZE',C2X+12,C2Y-408*s,1250,250,t,q('zündkerze'),YEL,30);pp('FUNKE',330,170,t,q('funken'),YEL,30);
  label('PLEUELSTANGE',(px+C2X)/2+14,(py+yp)/2,1250,700,t,q('pleuelstange'),METAL,30);
  label('KURBELWELLE',C2X+24,C2Y,1250,840,t,q('kurbelwelle'),METAL,30);}
function k2Only(t){bgBP();const cr=(t-S0)*2.2;cylinder(620,860,1.15,0,cr,cr,{gas:false,spark:false,flow:false});const yp=860-pistonY(cr)*1.15;
  arrowD(860,yp,860,yp-120,YEL,12);arrowD(860,yp+20,860,yp+140,YEL,12);
  bigTxt('NUR HOCH',1380,360,t,S0+0.6,WHITE,90);bigTxt('UND RUNTER',1380,480,t,S0+0.9,WHITE,90);pp('MEHR NICHT',1380,640,t,q('mehr nicht'),YEL,40);}
function k2Power(t){bgBP();const c0=q('verbrennt');const cr=crankPath(t,[[S0,PI*1.15],[c0-0.1,2*PI],[c0+1.6,3*PI]],1.6);cylinder(560,860,1.1,0,cr,cr,{push:true});
  const CX=1360,CY=480,R=300;x.save();x.beginPath();x.arc(CX,CY,R,0,TAU);x.clip();x.fillStyle='#0d1836';x.fillRect(CX-R,CY-R,2*R,2*R);cylinder(CX,CY+250*2.4,2.4,0,cr,cr,{push:true,springs:false});x.restore();
  circ(CX,CY,R,null,YEL,8);line(700,500,CX-R+10,CY,'rgba(245,184,61,0.6)',4);
  pp('BRENNRAUM',CX,CY-R-10,t,S0+0.4,YEL,32);pp('LUFT + BENZIN',CX,CY+R+10,t,q('gemisch'),INT,30);
  if(t>c0)pp('VERBRENNT BLITZSCHNELL',CX,CY+R+10,t,c0,FIRE,30);pp('ENORME KRAFT',300,300,t,q('enormer kraft'),FIRE,36);}
// ===== K3 Die vier Takte =====
function k3Intro(t){bgBP();const c0=q('vier takte');bigTxt('DIE 4 TAKTE',W/2,230,t,c0,YEL,100);
  for(let i=0;i<4;i++){const a=popA(t,c0+0.3+i*0.35);if(a.a<=0)continue;const X=420+i*360;x.save();x.globalAlpha=a.a;const cr=PI*(i+0.5);cylinder(X,800,0.62,0,cr,cr,{springs:false,spark:false});x.restore();pp((i+1)+'. '+STROKES[i],X,400,t,c0+0.3+i*0.35,SCOL[i],28);}}
function k3Strokes(t){bgBP();const C=[q('erster takt'),q('zweiter takt'),q('dritter takt'),q('vierter takt'),q('dann geht alles')],cf=q('zündkerze funkt')+0.6;
  const cr=crankPath(t,[[C[0]+0.7,0],[C[1]-0.2,PI],[cf,PI*2],[cf+1.4,PI*3],[C[3]+0.8,PI*3],[C[4]-0.2,PI*4]],2.4);
  cylinder(600,860,1.18,0,cr,cr,{push:true});strokeBar(W/2,170,cr,t,p(t,C[0],C[0]+0.3));
  let i=-1;for(let j=0;j<4;j++)if(t>=C[j])i=j;if(t>=C[4])i=strokeOf(cr);
  if(i>=0){const at=t>=C[4]?C[4]:C[i];const a=p(t,at,at+0.25);x.save();x.globalAlpha=a;txt((i+1)+'. TAKT',1380,320,40,GREY,900);txt(STROKES[i],1380,400,90,SCOL[i],900);x.restore();}
  const P=[[['KOLBEN RUNTER',q('nach unten')],['EINLASS OFFEN',q('einlassventil ist')],['WIE EINE SPRITZE',q('spritze')]],
    [['BEIDE VENTILE ZU',q('beide ventile')],['KOLBEN HOCH',q('fährt nach oben')],['AUF 1/10 GEPRESST',q('zehntel')]],
    [['FUNKE!',q('zündkerze funkt')],['EXTREM HEISS',q('extrem heiß')],['NUR HIER: KRAFT',q('einzige takt')]],
    [['AUSLASS OFFEN',q('auslassventil öffnet')],['KOLBEN HOCH',q('fährt wieder hoch')],['ABGAS RAUS',q('abgas hinaus')]]];
  if(i>=0&&t<C[4])P[i].forEach(([s,at],j)=>pp(s,1380,540+j*110,t,at,j===2&&i===2?GREEN:WHITE,34));
  if(t>=C[4])pp('UND WIEDER VON VORNE',1380,560,t,C[4],YEL,34);}
function k3One(t){bgBP();const c0=q('nur einer'),c1=q('die anderen drei'),c2=q('deshalb läuft'),c3=q('und genau hier');
  for(let i=0;i<4;i++){const X=330+i*420,a=popA(t,S0+0.2+i*0.12);if(card(X,300,370,190,i===2?GREEN:SCOL[i],a.a,a.sc)){txt(STROKES[i],0,-35,40,SCOL[i],900);
      if(i===2&&t>c0){x.globalAlpha*=p(t,c0,c0+0.3);txt('+ KRAFT',0,35,40,GREEN,900);}if(i!==2&&t>c1){x.globalAlpha*=p(t,c1+i*0.1,c1+i*0.1+0.3);txt('– KRAFT',0,35,40,RED,900);}x.restore();}}
  if(t>c2-0.2){const a=p(t,c2-0.2,c2+0.2);x.save();x.globalAlpha=a;const sh=t>c2+1?Math.sin(t*40)*4:0;x.translate(0,sh);torquePlot(W/2,700,1400,300,1,p(t,c2,c2+2.5),RED,'1 ZYLINDER: KRAFT KOMMT IN STÖSSEN');x.restore();}
  pp('RUCKELIG',1520,560,t,q('ruckelig'),RED,34);pp('HIER WIRD DER V12 GENIAL',W/2,880,t,c3,YEL,34);}
// ===== K4 Die Kurbelwelle =====
function k4Wheel(t){bgBP();const c0=q('drehen'),c1=q('kurbelwelle');const cr=(t-S0)*2.4;cylinder(480,860,1.0,0,cr,cr,{gas:false,spark:false,flow:false});
  const yp=860-pistonY(cr);arrowD(680,yp,680,yp-100,YEL,10);arrowD(680,yp+20,680,yp+120,YEL,10);pp('AUF UND AB',480,260,t,S0+0.3,WHITE,34);
  const a=popA(t,c0-0.2);if(a.a>0){x.save();x.globalAlpha=a.a;wheel(1440,560,200,t*2.4);x.restore();}pp('DREHEN',1440,260,t,c0,WHITE,34);
  if(t>c1){arrow(780,560,1180,560,p(t,c1,c1+0.4),YEL,10);pp('KURBELWELLE',980,480,t,c1,YEL,40);}}
function k4Bike(t){bgBP();const c0=q('genauso drückt'),c1=q('zapfen'),c2=q('die welle dreht');const cr=(t-S0)*2.2;const X=560,Y=780,s=0.85;
  bikeCrank(X,Y,s,cr);const hx=X-60*s,hy=Y-430*s;line(hx,hy,hx-30,hy-210,WHITE,16);circ(hx-34,hy-250,40,'#14224a',WHITE,8);face(hx-34,hy-250,40,'happy');
  pp('BEIN DRÜCKT RUNTER',X,170,t,q('deine beine'),FIRE,32);pp('KURBEL DREHT',X,890,t,q('eine drehung'),YEL,32);
  if(t>c0-0.2){const a=popA(t,c0-0.2);x.save();x.globalAlpha=a.a;cylinder(1420,850,1.0,0,cr,cr,{push:true});x.restore();txt('=',990,560,120,YEL,900);
    const px=1420+Math.sin(cr)*CR,py=850-Math.cos(cr)*CR;label('VERSETZTER ZAPFEN',px,py,1680,700,t,c1,YEL,28);pp('WELLE DREHT SICH',1420,170,t,c2,GREEN,32);}}
function k4Rev(t){bgBP();const c0=q('volle umdrehung'),c1=q('zwei umdrehungen');const cr=(t-S0)*1.5;cylinder(600,860,1.18,0,cr,cr);
  crankDial(1380,400,170,cr,{lab:'KURBELWELLE'});
  pp('1 UMDREHUNG = 1× RUNTER + 1× HOCH',1380,700,t,c0+0.3,WHITE,30);pp('4 TAKTE = 2 UMDREHUNGEN',1380,820,t,c1,YEL,36);
  strokeBar(W/2,170,cr,t,p(t,c1,c1+0.3)*0.9);}
function k4Speed(t){bgBP();const c0=q('achttausend'),c1=q('hundertdreißig');const u=t-S0,r=t<c0?0:(t<c0+3?(t-c0)*(t-c0)/6:1.5+(t-c0-3));const cr=1.4*u+30*r;const fast=t>c0+1.5;
  for(let g=0;g<(fast?3:1);g++){x.save();x.globalAlpha=fast?0.42:1;cylinder(600,860,1.18,0,cr-g*0.45,cr-g*0.45,{flow:false});x.restore();}
  const a=popA(t,c0);box(1380,330,460,220,fmt(8000*eio(p(t,c0,c0+1.2))),'UMDREHUNGEN / MIN',WHITE,a.a,a.sc);
  const b=popA(t,c1);box(1380,640,460,220,'130×','PRO SEKUNDE',YEL,b.a,b.sc);}
function k4Cam(t){bgBP();const c0=q('nockenwellen'),c1=q('kette'),c2=q('halb so schnell');const a=(t-S0)*2.6;
  const GX=470,G1=820,G2=380,r1=70,r2=140;
  x.save();x.setLineDash([22,14]);x.lineDashOffset=-a*r1;x.strokeStyle=METAL;x.lineWidth=10;x.beginPath();x.moveTo(GX-r1,G1);x.lineTo(GX-r2,G2);x.arc(GX,G2,r2,PI,0);x.lineTo(GX+r1,G1);x.arc(GX,G1,r1,0,PI);x.stroke();x.restore();
  gearIcon(GX,G1,r1,a,METAL2);gearIcon(GX,G2,r2,a/2,METAL2);line(GX,G1,GX+Math.cos(a)*r1*0.6,G1+Math.sin(a)*r1*0.6,YEL,6);line(GX,G2,GX+Math.cos(a/2)*r2*0.6,G2+Math.sin(a/2)*r2*0.6,YEL,6);
  txt('KURBELWELLE',GX+200,G1,28,GREY,800,'left');pp('NOCKENWELLE',GX,G2-r2-50,t,c0,YEL,30);pp('KETTE',GX-260,600,t,c1,METAL,30);
  const ap=popA(t,c0+0.2);if(ap.a>0){x.save();x.globalAlpha=ap.a;camValve(1250,250,1.0,a/2);x.restore();}
  if(t>c0+0.4)pp('NOCKE DRÜCKT VENTIL AUF',1250,880,t,c0+0.6,INT,30);
  const b=popA(t,c2);box(1680,520,330,200,'1/2','SO SCHNELL',YEL,b.a,b.sc);}
