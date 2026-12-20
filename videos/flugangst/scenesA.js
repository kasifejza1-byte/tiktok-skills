// Kapitel 1–5
// ===== K1 Einstieg =====
function k1Globe(t){bg();const rot=t*0.12;const X=1180,Y=520,R=330;globe(X,Y,R,rot);
  const k=p(t,q('jetzt gerade'),q('jetzt gerade')+3);globeRoutes(X,Y,R,rot,t,Math.round(lerp(14,60,k)));
  // viele Flugzeug-Punkte
  if(k>0)for(let i=0;i<Math.round(160*k);i++){const v=rotY(GP[(i*53)%700],rot+i);if(v[2]<0)continue;const px=X+v[0]*R*1.06,py=Y-v[1]*R*1.06;circ(px,py,3.5,`rgba(245,184,61,${0.5+0.5*v[2]})`);}
  const c0=0.1,c1=q('so viele flüge');const n=lerp(0,100000,eo(p(t,c0,c1+0.6)));
  bigTxt(fmt(n),480,420,t,0.05,YEL,150);pp('FLÜGE – JEDEN TAG',480,560,t,c1,WHITE,40);
  if(t>q('jetzt gerade')){const a=popA(t,q('über zehntausend'));box(480,760,620,200,'> 10.000','gleichzeitig in der Luft',ORANGE,a.a,a.sc);}}
function k1Row(t){cabinWall(t,{});const t0=q('mehr als jeder');const hi=[1,4];
  for(let i=0;i<6;i++){const X=200+i*300,a=popA(t,S0+0.05+i*0.07);if(a.a<=0)continue;x.save();x.globalAlpha=a.a;const nerv=hi.includes(i)&&t>t0;
    const st=sitter(X,860,0.85,{mood:nerv?'shock':'neutral',shake:nerv?0.4:0,seatCol:nerv?'#7a2f45':'#2E5AA8'});if(nerv){sweat(st.head[0]+40,st.head[1]-30,t);circ(st.head[0],st.head[1],st.R*1.6,null,`rgba(229,72,77,${0.4+0.3*Math.sin(t*6)})`,5);}x.restore();}
  if(t>t0){const a=popA(t,t0+0.2);pill('MEHR ALS 1 VON 3 FÜHLT SICH UNWOHL',W/2,180,{a:a.a,sc:a.sc,col:RED,size:44});}}
function k1Close(t){const shake=t>q('jedes ruckeln')?1:0.3;cabinWall(t,{shake});const st=sitter(820,900,1.55,{mood:'shock',shake:shake*0.6,handL:[820+140,900-100],handR:[820+175,900-120]});
  // Armlehne
  rr(900,780,280,30,12);x.fillStyle='#3a4668';x.fill();sweat(st.head[0]+70,st.head[1]-60,t);sweat(st.head[0]-90,st.head[1]-40,t+0.4);
  pp('SCHWITZIGE HÄNDE',1450,300,t,q('schwitzige hände'),LBLUE,44);
  const hb=q('herzklopfen');if(t>hb){const s=1+0.18*Math.max(0,Math.sin(t*11));heartIcon(1450,520,2.2*s);pp('HERZKLOPFEN',1450,660,t,hb,RED,44);}
  if(t>q('jedes ruckeln')){const a=popA(t,q('anfang vom ende'));x.save();x.globalAlpha=a.a;x.translate(1450,820);x.scale(a.sc,a.sc);txt('„DAS WAR\'S …“',0,0,56,WHITE,900);x.restore();}}
function k1Calm(t){bg(0,{green:p(t,S0,S0+1)*0.5});ground();const n=p(t,q('du bist nicht allein'),q('du bist nicht allein')+1.5);
  for(let i=0;i<9;i++){const X=180+i*195;const a=i===4?1:n;if(a<=0)continue;x.save();x.globalAlpha=a;stick(X,GROUND,i===4?1.05:0.75,{mood:i===4?'happy':'neutral'});x.restore();}
  bigTxt('DU BIST NICHT ALLEIN.',W/2,200,t,q('du bist nicht allein'),YEL,84);if(t>q('und du bist nicht'))bigTxt('UND NICHT VERRÜCKT.',W/2,310,t,q('und du bist nicht'),WHITE,64);}
function k1Brain(t){bg();const fa=q('aber beim fliegen');const wrong=t>fa;brain(W/2,470,2.1+0.04*Math.sin(t*3));
  // Schutzschild bzw. Alarm
  if(!wrong){const a=popA(t,q('es passt auf'));x.save();x.globalAlpha=a.a;circ(W/2,470,320+10*Math.sin(t*3),null,GREEN,8);x.restore();pp('PASST AUF DICH AUF',W/2,830,t,q('es passt auf'),GREEN,48);}
  else{const k=Math.sin(t*14)>0;circ(W/2,470,320,null,k?RED:'rgba(229,72,77,0.3)',10);pp('FALSCHER ALARM',W/2,830,t,fa+0.6,RED,52);bigX(W/2+330,250,80,p(t,q('liegt es falsch'),q('liegt es falsch')+0.5));}}
function k1Menu(t){bg();for(let L=0;L<2;L++)cloudLayer(t,30+L*40,800-L*500,0.7+L*0.2,0.35,L,4);
  planeSide(lerp(-500,W+500,p(t,S0,S0+22)),760,0.55,{eng:1,win:0.5});
  title('IN DIESEM VIDEO',150,t,S0+0.2,WHITE,54);
  const items=[['turb','TURBULENZEN','turbulenzen'],['eng','TRIEBWERKE','triebwerke'],['bolt','BLITZE','blitze'],['pilot','PILOTEN','piloten'],['sound','GERÄUSCHE','geräusche'],['tip','TRICKS','tricks']];
  items.forEach(([ic,lab,w],i)=>{const at=q(w);const a=popA(t,at);const X=260+i*280,Y=400;iconCircle(X,Y,95,YEL,IC[ic],a.a,a.sc);if(a.a>0){x.save();x.globalAlpha=a.a;txt(lab,X,Y+140,32,WHITE,900);x.restore();}});}
function k1Belt(t){bg();const c0=q('schnall dich an');beltClick(W/2,520,p(t,c0,c0+0.5),1.3);seatbeltSign(W/2,230,t>c0+0.5,1.1);
  if(t>c0+0.5){const a=popA(t,c0+0.5);x.save();x.globalAlpha=a.a;x.translate(W/2,760);x.scale(a.sc,a.sc);x.rotate(-0.06);txt('KLICK!',0,0,120,YEL,900);x.restore();}}
// ===== K2 Zahlen =====
function k2Count(t){bg();const n=lerp(0,38000000,eo(p(t,q('rund achtunddreißig'),q('rund achtunddreißig')+1.6)));
  for(let lane=0;lane<6;lane++)for(let i=0;i<5;i++){const sp=180+lane*30;const X=((i*420+lane*130+t*sp)%(W+400))-200;planeTop(X,180+lane*120,1.1,0,`rgba(244,246,250,${0.25+0.1*lane})`);}
  x.fillStyle='rgba(12,21,48,0.6)';x.fillRect(0,330,W,330);
  bigTxt('2025',W/2,250,t,q('im jahr'),GREY,70);bigTxt(fmt(n),W/2,450,t,q('rund achtunddreißig'),YEL,150);pp('FLÜGE WELTWEIT',W/2,590,t,q('flüge von'),WHITE,44);}
function k2Dots(t){bg({},{});const t0=S0;const z=eio(p(t,t0,q('von achtunddreißig millionen')+1.2));const sp=lerp(70,9,z);const cx=W/2,cy=470;
  const nx=Math.ceil(W/sp/2)+1,ny=Math.ceil(420/sp)+1;x.fillStyle='rgba(156,200,240,0.55)';for(let i=-nx;i<=nx;i++)for(let j=-ny;j<=ny;j++){const px=cx+i*sp,py=cy+j*sp;if(py<110||py>860)continue;x.fillRect(px-sp*0.18,py-sp*0.18,sp*0.36,sp*0.36);}
  const R=[[0,0],[-37,12],[51,-20],[-80,-31],[95,25],[23,40],[-15,-44],[70,44]];const a8=q('bei acht');
  R.forEach(([i,j],k)=>{const at=a8+0.1+k*0.08;if(t<at)return;const px=cx+i*sp,py=cy+j*sp;if(py<110||py>860)return;circ(px,py,Math.max(6,sp*0.3),RED);circ(px,py,22+6*Math.sin(t*5+k),null,'rgba(229,72,77,0.7)',4);});
  if(t>q('acht von')-0.1){const a=popA(t,q('acht von')-0.1);x.save();x.globalAlpha=a.a;rr(W/2-500,860-70,1000,140,30);x.fillStyle='rgba(16,26,54,0.92)';x.fill();x.translate(W/2,860);x.scale(a.sc,a.sc);txt('8  VON  38.000.000',0,0,80,YEL,900);x.restore();}}
function k2Ratio(t){bg();const a=popA(t,q('auf einen tödlichen'));box(W/2,420,980,300,'1 : 5.500.000','ein tödlicher Unfall auf so viele Flüge',YEL,a.a,a.sc);
  pp('DURCHSCHNITT 2021–2025',W/2,180,t,S0+0.2,GREY,36);}
function k2Time(t){bg({},{stars:true});const t0=q('stell dir vor');const yrs=lerp(0,7000,eio(p(t,q('dann müsstest du'),q('dann müsstest du')+4)));
  // Zeitstrahl: Pixel pro Jahr, Kamera fährt nach links
  const ppy=0.9;const camX=-yrs*ppy;const Y=560;x.save();x.translate(1600+yrs*ppy,0);
  line(-7600,Y,200,Y,'rgba(244,246,250,0.6)',6);
  const M=[[0,'HEUTE',GREEN],[57,'Mondlandung',WHITE],[534,'Kolumbus',WHITE],[2000,'Römer',WHITE],[4500,'Pyramiden',ORANGE],[7000,'7.000 JAHRE',YEL]];
  for(const [yy,lab,col] of M){const X=-yy*ppy;line(X,Y-30,X,Y+30,col,6);txt(lab,X,Y-70,34,col,900);if(yy)txt('vor '+fmt(yy)+' J.',X,Y+70,26,GREY,700);}
  x.restore();
  // Flugzeug hin und her
  const ph=(t*1.2)%2,u=ph<1?ph:2-ph;planeTop(lerp(560,1360,eio(u)),250,2.2,ph<1?0:Math.PI,WHITE);airport(540,250,'',GREY);airport(1380,250,'',GREY);
  pp('JEDEN TAG · HIN UND ZURÜCK',W/2,150,t,q('hin und zurück'),LBLUE,36);
  box(W/2,800,560,150,fmt(yrs)+' J.','',YEL,p(t,q('dann müsstest du'),q('dann müsstest du')+0.3),1);
  if(t>q('und selbst dann'))pp('UND SELBST DANN ÜBERLEBEN OFT VIELE',W/2,920,t,q('und selbst dann'),GREEN,34);}
function k2Compare(t){bg();title('TOTE PRO JAHR',150,t,S0,WHITE,60);const L=520,Rm=1760;
  const c1=q('allein in deutschland'),c2=q('auf der ganzen welt');
  const bar=(Y,v,col,lab,sub,at,ic)=>{const k=eo(p(t,at,at+1.2));if(t<at)return;x.save();x.globalAlpha=p(t,at,at+0.3);ic();txt(lab,L,Y-78,36,WHITE,900,'left');txt(sub,L,Y+82,26,GREY,700,'left');
    rr(L,Y-40,(Rm-L),80,40);x.fillStyle='#22305a';x.fill();rr(L,Y-40,Math.max(10,(Rm-L)*v*k),80,40);x.fillStyle=col;x.fill();txt(fmt((v*2800)*k),L+Math.max(10,(Rm-L)*v*k)+20,Y,44,WHITE,900,'left');x.restore();};
  bar(400,0.93,RED,'STRASSE – NUR DEUTSCHLAND','rund 2.800 Tote',c1,()=>car(300,440,0.75,RED,t));
  bar(700,0.133,LBLUE,'FLUGZEUG – GANZE WELT','knapp 400 Tote · rund 5 Milliarden Fluggäste (2025)',c2,()=>planeTop(300,700,3,0,WHITE));
  if(t>c2)pp('5 MRD. FLUGGÄSTE',1500,850,t,q('fünf milliarden'),YEL,40);}
function k2Trend(t){bg();const c0=q('vor zehn jahren'),c1=q('heute sind es');pp('2025 WAR SOGAR EIN EHER SCHLECHTES JAHR',W/2,160,t,S0+0.1,ORANGE,36);
  const col=(X,h,lab,big,at,cl)=>{const k=eo(p(t,at,at+1));if(t<at)return;rr(X-120,820-h*k,240,h*k,20);x.fillStyle=cl;x.fill();txt(big,X,820-h*k-50,52,WHITE,900);txt(lab,X,870,32,GREY,800);};
  col(700,330,'VOR 10 JAHREN','3,5 Mio.',c0,'#5B6B95');col(1220,520,'HEUTE','5,5 Mio.',c1,GREEN);if(t>c0)txt('Flüge pro tödlichem Unfall',W/2,250,30,GREY,700);
  if(t>q('fliegen wird also')){arrow(780,640,1120,360,eo(p(t,q('fliegen wird also'),q('fliegen wird also')+0.5)),GREEN,10);pp('IMMER SICHERER',960,420,t,q('immer sicherer'),GREEN,44);}}
function k2Why(t){bg();ground();const st=stick(W/2,GROUND,1.25,{mood:'think',handR:[W/2+60,GROUND-420]});const a=popA(t,q('warum fühlt'));
  x.save();x.globalAlpha=a.a;x.translate(W/2+260,330);x.scale(a.sc*(1+0.05*Math.sin(t*4)),a.sc*(1+0.05*Math.sin(t*4)));txt('?',0,0,260,YEL,900);x.restore();}
// ===== K3 Gefühl =====
function k3Control(t){bg();const c1=q('im auto'),c2=q('im flugzeug sitzt');line(W/2,130,W/2,880,'rgba(244,246,250,0.3)',4);
  if(t>c1){x.save();x.globalAlpha=p(t,c1,c1+0.4);for(let i=0;i<6;i++){const X=((i*180-t*400)%1080+1080)%1080-60;rr(X,800,90,12,4);x.fillStyle='rgba(244,246,250,0.5)';x.fill();}
    car(480,780,1.3,'#2E5AA8',t);// Fahrer
    circ(520,620,36,'#14224a',WHITE,7);face(520,620,36,'happy');line(480,690,560,660,WHITE,8);circ(590,650,30,null,WHITE,7);
    pp('ICH HAB\'S IM GRIFF',480,330,t,q('ich hab\'s im griff'),GREEN,40);x.restore();}
  if(t>c2){x.save();x.translate(W/2,0);x.globalAlpha=p(t,c2,c2+0.4);x.save();x.beginPath();x.rect(0,100,W/2,800);x.clip();x.translate(-W/2,0);cabinWall(t,{});x.restore();
    sitter(450,860,1.0,{mood:t>q('ausgeliefert')?'shock':'think',handL:[530,800],handR:[550,800]});pp('AUSGELIEFERT',480,330,t,q('ausgeliefert'),RED,40);x.restore();}
  const ta=popA(t,q('erstens'));if(ta.a>0){x.save();x.globalAlpha=ta.a;rr(W/2-230,110,460,84,24);x.fillStyle=DARK;x.fill();x.strokeStyle=YEL;x.lineWidth=5;x.stroke();txt('1. KONTROLLE',W/2,153,50,YEL,900);x.restore();}}
function k3News(t){bg();title('2. DIE NACHRICHTEN',150,t,q('zweitens'),YEL,56);const c1=q('ein autounfall'),c2=q('ein flugzeugabsturz');
  if(t>c1){const a=popA(t,c1);x.save();x.globalAlpha=a.a*(t>c2?0.5:1);x.translate(330,520);x.scale(a.sc,a.sc);rr(-170,-220,340,440,10);x.fillStyle='#E9EEF7';x.fill();txt('ZEITUNG',0,-180,34,DARK,900);for(let i=0;i<9;i++)line(-130,-120+i*36,130,-120+i*36,'#9AA5BF',5);
    txt('S. 23: Unfall',60,200,20,'#6D7894',700);x.restore();}
  if(t>c2){const n=Math.min(12,1+Math.floor(p(t,c2,q('auf der ganzen welt')+0.8)*12));for(let i=0;i<n;i++){const X=820+(i%4)*270,Y=330+Math.floor(i/4)*200;const a=popA(t,c2+i*0.15);x.save();x.globalAlpha=a.a;x.translate(X,Y);x.scale(a.sc,a.sc);tv(0,0,240,t+i);x.restore();}}}
function k3Brain(t){bg();brain(W/2,250,1.1);const c1=q('die gefahr fühlt');const k=eo(p(t,c1,c1+1));
  const bar=(X,h,col,lab)=>{rr(X-110,880-h,220,h,20);x.fillStyle=col;x.fill();txt(lab,X,920-0,30,WHITE,900);};
  if(t>c1){bar(W/2-260,520*k,RED,'GEFÜHL');bar(W/2+260,Math.max(12,30*k),GREEN,'WIRKLICHKEIT');}
  pp('DRAMATISCHE BILDER BLEIBEN HÄNGEN',W/2,450,t,q('dein gehirn merkt'),PINK,38);}
function k3Tease(t){bg();cloudLayer(t,60,700,0.9,0.4,2,5);const w=p(t,q('wenn das flugzeug'),q('wenn das flugzeug')+0.5);
  planeSide(W/2,480+Math.sin(t*9)*18*w,0.9,{eng:1,rot:Math.sin(t*7)*0.05*w,win:0.4});cloudLayer(t,140,900,1.2,0.7,5,4);}
// ===== K4 Turbulenzen =====
function k4Cabin(t){cabinWall(t,{shake:1});rr(500,690,820,40,10);x.fillStyle='#3a4668';x.fill();const tilt=Math.sin(t*5)*0.35;cup(900,640+Math.sin(t*9)*6,1.3,tilt);
  sitter(380,900,1.3,{mood:'shock',shake:0.7,handL:[520,700],handR:[560,690],seat:true});
  pp('ABSACKEN',1400,250,t,q('sackt ab'),RED,44);pp('KAFFEE SCHWAPPT',1400,370,t,q('der kaffee'),ORANGE,44);pp('MAGEN KRIBBELT',1400,490,t,q('der magen'),PINK,44);}
function k4Air(t){bg({},{});mountains(t,GROUND+40,1);
  // Strömungslinien
  for(let r=0;r<7;r++){const y0=220+r*85;x.strokeStyle=`rgba(156,200,240,${0.25+0.08*r})`;x.lineWidth=4;x.beginPath();for(let X=-50;X<=W+50;X+=20){const bump=Math.exp(-Math.pow((X-1250)/260,2))*(110-r*12);const Y=y0+Math.sin(X*0.006-t*1.2+r)*18-bump;X===-50?x.moveTo(X,Y):x.lineTo(X,Y);}x.stroke();
    for(let k=0;k<3;k++){const X=((k*700+t*260+r*90)%(W+200))-100;const bump=Math.exp(-Math.pow((X-1250)/260,2))*(110-r*12);circ(X,y0+Math.sin(X*0.006-t*1.2+r)*18-bump,5,LBLUE);}}
  pp('STEIGT AUF',360,200,t,q('sie steigt auf'),ORANGE,36);arrow(360,520,360,300,p(t,q('sie steigt auf'),q('sie steigt auf')+0.5),ORANGE,10);
  pp('FÄLLT AB',760,200,t,q('sie fällt ab'),LBLUE,36);arrow(760,300,760,520,p(t,q('sie fällt ab'),q('sie fällt ab')+0.5),LBLUE,10);
  pp('ÜBER BERGE',1250,180,t,q('über berge'),WHITE,36);
  const X=lerp(-300,W+300,p(t,S0,S0+16));const bump=Math.exp(-Math.pow((X-1250)/260,2))*80;planeSide(X,440+Math.sin(t*2.2)*22-bump,0.45,{eng:1,rot:Math.cos(t*2.2)*0.03});}
function k4Boat(t){bg();line(0,540,W,540,'rgba(244,246,250,0.3)',4);x.save();x.beginPath();x.rect(0,100,W,440);x.clip();
  for(let r=0;r<4;r++){x.strokeStyle='rgba(156,200,240,0.35)';x.lineWidth=4;x.beginPath();for(let X=0;X<=W;X+=20){const Y=200+r*80+Math.sin(X*0.008-t*2+r)*25;X?x.lineTo(X,Y):x.moveTo(X,Y);}x.stroke();}
  planeSide(W/2,330+Math.sin(-W/2*0.008+t*2)*-20,0.5,{eng:1,rot:Math.cos(t*2)*0.04});x.restore();
  x.save();x.beginPath();x.rect(0,540,W,420);x.clip();water(780,t,'#2C6FB8',26);boat(W/2,760+Math.sin(t*2)*18,1.1,Math.cos(t*2)*0.1);x.restore();
  pp('LUFT',140,200,t,S0,LBLUE,32);pp('WASSER',140,620,t,q('ein boot auf'),LBLUE,32);if(t>q('es schaukelt nur'))pp('SCHAUKELN  ≠  GEFAHR',W/2,600-460+30,t,q('es schaukelt nur'),GREEN,44);}
function k4Drop(t){bg();const c1=q('fühlt sich an wie'),c2=q('in wahrheit');const Y0=200,Y1=860;
  const ruler=(X,lab)=>{line(X,Y0,X,Y1,'rgba(244,246,250,0.5)',5);for(let i=0;i<=10;i++){const Y=lerp(Y0,Y1,i/10);line(X-14,Y,X+14,Y,'rgba(244,246,250,0.5)',4);if(i%5===0)txt((i*10)+' m',X-70,Y,24,GREY,700);}txt(lab,X,Y0-50,34,WHITE,900);};
  ruler(560,'GEFÜHLT');ruler(1360,'ECHT');
  const k1=eio(p(t,c1,c1+1.4));planeSide(620,lerp(Y0,Y1-30,k1),0.28,{eng:1});if(t>c1)pp('100 m',760,lerp(Y0,Y1,k1),t,c1+1.3,RED,36);
  const k2=eio(p(t,c2,c2+0.6));planeSide(1420,lerp(Y0,Y0+45,k2),0.28,{eng:1});if(t>c2)pp('ein paar Meter',1620,Y0+60,t,c2+0.5,GREEN,34);
  if(t>q('dein innenohr'))pp('INNENOHR ÜBERTREIBT',W/2,920,t,q('dein innenohr'),PINK,40);}
function k4Wing(t){bg({},{top:'#0d1330',mid:'#1a2346'});// Halle
  for(let i=0;i<8;i++)line(120+i*240,110,120+i*240,170,'rgba(244,246,250,0.3)',6);line(0,140,W,140,'rgba(244,246,250,0.4)',10);
  const c0=q('riesige maschinen');const load=lerp(0,1.5,eio(p(t,c0,q('und halten')+0.2)));const flex=load/1.5;
  planeFront(W/2,720,1.15,flex);// Seile
  for(const sd of [-1,1])for(const u of [0.45,0.8]){const P0=[40,10],C=[350,10-flex*70+20],P2=[640,10-flex*260];const bx=(1-u)*(1-u)*P0[0]+2*(1-u)*u*C[0]+u*u*P2[0],by=(1-u)*(1-u)*P0[1]+2*(1-u)*u*C[1]+u*u*P2[1];const wx=W/2+sd*bx*1.15,wy=720+by*1.15;line(wx,wy,wx,140,'rgba(245,184,61,0.8)',4);circ(wx,wy,9,YEL);}
  ground(1,890);gauge(1660,330,120,load,'LAST');
  pp('BELASTUNGSTEST AM BODEN',W/2,220,t,q('bevor ein neues'),WHITE,38);if(t>q('das anderthalbfache'))pp('150 % DER STÄRKSTEN ERWARTETEN LAST',W/2,300,t,q('das anderthalbfache'),ORANGE,36);
  if(t>q('dabei biegen'))pp('MEHRERE METER ↑',260,330,t,q('mehrere meter'),YEL,40);if(t>q('und halten'))pp('HÄLT ✓',260,460,t,q('und halten'),GREEN,48);}
function k4Scale(t){bg();title('WIE STARK IST STARK?',170,t,S0,WHITE,56);const L=200,R=1720,Y=520;const xs=v=>L+(R-L)*v/1.5;
  rr(L,Y-30,R-L,60,30);x.fillStyle='#22305a';x.fill();const k=eo(p(t,S0+0.2,S0+1.4));
  rr(L,Y-30,(xs(0.35)-L)*k,60,30);x.fillStyle=GREEN;x.fill();txt('TURBULENZEN IM ALLTAG',xs(0.17),Y+80,28,GREEN,900);
  line(xs(1),Y-70,xs(1),Y+70,WHITE,6);txt('höchste erwartete Last',xs(1),Y-100,26,WHITE,800);line(xs(1.5),Y-70,xs(1.5),Y+70,ORANGE,6);txt('TEST: 150 %',xs(1.5)-20,Y-100,30,ORANGE,900);
  if(t>S0+1.5){arrow(xs(0.4),Y+170,xs(1.45),Y+170,eo(p(t,S0+1.5,S0+2.3)),YEL,8);pp('RIESIGER PUFFER',(xs(0.4)+xs(1.45))/2,Y+250,t,S0+2.3,YEL,40);}}
function k4Belt(t){bg();ground();const c1=q('es ist ein passagier');if(t<c1+0.2){x.save();x.globalAlpha=1-p(t,c1-0.2,c1+0.2);planeSide(W/2,480,0.8,{eng:1,win:0.4});pp('NICHT DAS FLUGZEUG …',W/2,200,t,q('nicht das flugzeug'),GREEN,44);x.restore();}const h1=Math.abs(Math.sin(t*5))*80*p(t,c1,c1+0.3);
  if(t>c1){x.save();x.translate(0,-h1);sitter(560,830,1.1,{mood:'shock',seat:false});x.restore();seat(540,830,1.1);bigX(560,300,60,p(t,c1+0.4,c1+0.9));pp('NICHT ANGESCHNALLT',560,180,t,c1+0.2,RED,36);}
  const c2=q('lass den gurt');if(t>c2){sitter(1360,830,1.1,{mood:'happy',belt:true});checkM(1360,300,90,p(t,c2+0.2,c2+0.8));pp('GURT LOCKER ZU',1360,180,t,c2,GREEN,40);}
  if(t>q('so gut wie nie'))pp('SO GUT WIE NIE ETWAS',W/2,930-20,t,q('so gut wie nie'),YEL,38);}
// ===== K5 Triebwerke =====
function k5Engine(t){bg();cloudLayer(t,90,820,1.0,0.5,1,5);const off=q('ausfällt');const o=t>off;
  planeSide(W/2,430+Math.sin(t*1.5)*10,1.0,{eng:1,engOff:o,smoke:o?1-p(t,off+3,off+5):0,win:0.4});cloudLayer(t,200,950,1.4,0.8,3,4);
  if(o)pp('TRIEBWERK AUS',W/2-300,170,t,off,RED,40);if(t>q('dann fliegt das'))pp('FLIEGT EINFACH WEITER ✓',W/2+300,170,t,q('dann fliegt das'),GREEN,40);}
function k5Check(t){bg();title('MIT NUR EINEM TRIEBWERK',160,t,S0,WHITE,56);
  [['starten','STARTEN'],['steigen','STEIGEN'],['landen','LANDEN']].forEach(([w,lab],i)=>{const at=q(w);const Y=320+i*150;const a=popA(t,at);if(a.a<=0)return;x.save();x.globalAlpha=a.a;rr(560,Y-55,800,110,30);x.fillStyle=DARK;x.fill();x.strokeStyle=GREEN;x.lineWidth=6;x.stroke();txt(lab,700,Y,48,WHITE,900,'left');x.restore();checkM(1260,Y,70,p(t,at+0.1,at+0.6));});
  if(t>q('zulassung')){x.save();x.translate(1560,330);x.rotate(-0.2);const a=popA(t,q('zulassung'));x.scale(a.sc,a.sc);x.globalAlpha=a.a;rr(-150,-50,300,100,14);x.strokeStyle=RED;x.lineWidth=7;x.stroke();txt('GETESTET',0,4,46,RED,900);x.restore();}
  if(t>q('im simulator'))pp('IMMER WIEDER IM SIMULATOR',W/2,820,t,q('im simulator'),LBLUE,40);}
function k5Ocean(t){oceanMap();airport(200,480,'',WHITE);airport(1720,420,'',WHITE);
  for(const [X,Y] of [[200,480],[1720,420]]){x.save();x.globalAlpha=0.6*p(t,q('viele stunden'),q('viele stunden')+1);circ(X,Y,760,null,'rgba(63,191,127,0.8)',5);x.restore();}
  const u=p(t,S0+0.5,S0+9);const P=[[200,480],[960,330],[1720,420]];const pos=u<0.5?[lerp(200,960,u*2),lerp(480,330,u*2)]:[lerp(960,1720,u*2-1),lerp(330,420,u*2-1)];
  x.save();x.setLineDash([16,14]);polyDraw(P,1,'rgba(244,246,250,0.6)',5);x.restore();planeTop(pos[0],pos[1],2.4,u<0.5?-0.2:0.12,YEL);
  pp('ÜBER DEN OZEAN – MIT 2 TRIEBWERKEN',W/2,170,t,q('zweistrahlige jets'),WHITE,36);if(t>q('ein triebwerk reicht'))pp('1 TRIEBWERK REICHT',W/2,860,t,q('ein triebwerk reicht'),GREEN,48);}
function k5Glide(t){bg();ground(1,860);const c0=q('es wird zum');const k=eio(p(t,c0,c0+7));const X0=220,Y0=220,X1=1720,Y1=840;
  x.save();x.setLineDash([14,14]);line(X0,Y0,X1,Y1,'rgba(244,246,250,0.35)',4);x.restore();line(X0,Y0,X0,Y1,'rgba(244,246,250,0.35)',4);txt('11 km',X0-80,Y0,30,YEL,900);
  planeSide(lerp(X0,X1,k),lerp(Y0,Y1-40,k),0.32,{engOff:true,rot:0.39});txt(fmt(lerp(0,120,k))+' km',lerp(X0,X1,k),Y1+50,36,WHITE,900);
  if(t>q('beide ausfallen'))pp('BEIDE AUS?',W/2,150,t,q('beide ausfallen'),RED,40);if(t>q('nicht wie ein stein'))pp('KEIN STEIN …',1400,250,t,q('nicht wie ein stein'),WHITE,40);
  if(t>c0)pp('… SONDERN SEGELFLUGZEUG',1400,350,t,q('segelflugzeug'),GREEN,40);if(t>q('weit über hundert'))pp('WEIT ÜBER 100 KM',1400,450,t,q('weit über hundert'),YEL,44);}
function k5Azores(t){oceanMap({right:false});const c0=q('beide triebwerke aus');const k=p(t,q('die piloten glitten'),q('und landeten'));
  island(1500,560,1.2);island(1600,520,0.8);island(1420,620,0.7);airport(1500,560,'AZOREN',YEL);
  const P=[[260,300],[800,380],[1200,470],[1500,560]];x.save();x.setLineDash([14,12]);polyDraw(P,1,'rgba(244,246,250,0.45)',4);x.restore();const pos=polyAt(P,k);planeTop(pos[0],pos[1],2.2,0.25,t>c0?ORANGE:WHITE);
  pp('2001 · ÜBER DEM ATLANTIK',W/2,150,t,S0,WHITE,38);if(t>q('treibstoff aus'))pp('LECK → KEIN TREIBSTOFF',520,230,t,q('treibstoff aus'),RED,32);
  const mins=lerp(0,19,k);box(1500,260,380,150,'0:'+String(Math.floor(mins)).padStart(2,'0')+' min','ohne Antrieb',ORANGE,p(t,q('die piloten glitten'),q('die piloten glitten')+0.3));
  if(t>q('alle dreihundertsechs')){const a=popA(t,q('alle dreihundertsechs'));box(W/2,800,640,170,'306 / 306','überlebt',GREEN,a.a,a.sc);}}
function k5Hudson(t){bg();skyline(700,1);water(700,t,'#24508f',10);const c1=q('ein vogelschwarm'),c2=q('der pilot setzte');
  pp('2009 · NEW YORK',W/2,150,t,S0,WHITE,38);
  if(t<c2+0.2){const k=p(t,c1-1,c1+2.4);const X=lerp(300,900,k),Y=lerp(560,330,k);planeSide(X,Y,0.45,{eng:t<c1+1.2?1:0,engOff:t>c1+1.2,smoke:t>c1+1.2?1:0,rot:-0.25});birds(lerp(1300,950,p(t,c1-0.5,c1+1.2)),300,14,t,1.3);
    if(t>c1+1.2)pp('BEIDE TRIEBWERKE KAPUTT',X,Y-150,t,c1+1.2,RED,34);}
  else{const k=eio(p(t,c2,c2+2.2));const X=lerp(900,1250,k),Y=lerp(380,690,k);planeSide(X,Y,0.45,{engOff:true,rot:lerp(0.2,0,k)});if(k>0.95){for(let i=0;i<8;i++){const ph=((t*1.5)+i/8)%1;x.save();x.globalAlpha=1-ph;circ(X-120+i*30,700-ph*30,8,'#E9EEF7');x.restore();}}
    pp('NOTWASSERUNG AUF DEM HUDSON RIVER',W/2,250,t,q('hudson river'),LBLUE,36);}
  if(t>q('alle hundertfünfundfünfzig')){const a=popA(t,q('alle hundertfünfundfünfzig'));box(W/2,500,640,170,'155 / 155','überlebt',GREEN,a.a,a.sc);}}
function k5Plans(t){bg();title('SO SIND FLUGZEUGE GEBAUT:',170,t,S0,WHITE,54);
  [['PLAN A',RED,0],['PLAN B',ORANGE,0.6],['PLAN C',GREEN,1.2]].forEach(([lab,col,d],i)=>{const at=S0+0.6+d;const a=popA(t,at);if(a.a<=0)return;const X=420+i*540;x.save();x.globalAlpha=a.a;x.translate(X,500);x.scale(a.sc,a.sc);rr(-200,-110,400,220,30);x.fillStyle=DARK;x.fill();x.strokeStyle=col;x.lineWidth=8;x.stroke();txt(lab,0,0,64,col,900);x.restore();
    if(i<2)arrow(X+210,500,X+330,500,p(t,at+0.3,at+0.6),WHITE,8);});
  if(t>q('noch ein ausweg'))pp('ES BLEIBT IMMER EIN AUSWEG',W/2,760,t,q('noch ein ausweg'),YEL,46);}
