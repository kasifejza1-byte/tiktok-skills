// V12 – Motor-Bausteine (alles selbst gezeichnet, Kinematik echt berechnet)
const METAL='#B9C4DD',METAL2='#7d89a6',BLOCK='#26324f',BLOCK2='#1c2640',INT='#5B9BE6',EXH='#E5484D',FIRE='#F5B83D',GAS='rgba(91,155,230,',HOT='rgba(242,145,61,';
const TAU=Math.PI*2;
const rnd=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v);};
function bgBP(o={}){bg(0,{top:'#0b1430',mid:'#11204a',bot:'#0c1838',stars:false});x.save();x.strokeStyle='rgba(120,160,230,0.07)';x.lineWidth=2;for(let i=0;i<W;i+=60){x.beginPath();x.moveTo(i,0);x.lineTo(i,H);x.stroke();}for(let j=0;j<H;j+=60){x.beginPath();x.moveTo(0,j);x.lineTo(W,j);x.stroke();}x.restore();}
function gearIcon(X,Y,R,rot,col=YEL){x.save();x.translate(X,Y);x.rotate(rot);x.fillStyle=col;x.beginPath();for(let i=0;i<20;i++){const a=i/20*TAU,r=i%2?R:R*0.78;x.lineTo(Math.cos(a)*r,Math.sin(a)*r);}x.closePath();x.fill();circ(0,0,R*0.35,'#14224a');x.restore();}
// Phase 0..4π: 0 Ansaugen, π Verdichten, 2π Arbeiten, 3π Ausstoßen (θ=0: oberer Totpunkt, Beginn Ansaugen)
const STROKES=['ANSAUGEN','VERDICHTEN','ARBEITEN','AUSSTOSSEN'],SCOL=[INT,'#9CC8F0',FIRE,GREY];
function strokeOf(ph){ph=((ph%(2*TAU))+2*TAU)%(2*TAU);return Math.floor(ph/Math.PI);}
// Ein Zylinder im Schnitt. X,Y = Kurbelwellenmitte. ang = Neigung der Zylinderachse (0 = senkrecht). crank = Kurbelwinkel (absolut, 0 = Zapfen oben). ph = Taktphase dieses Zylinders.
const CR=60,CL=175,PH=74,BORE=150;
function pistonY(th){const s=CR*Math.sin(th);return CR*Math.cos(th)+Math.sqrt(CL*CL-s*s);}
function cylinder(X,Y,s,ang,crank,ph,o={}){x.save();x.translate(X,Y);x.rotate(ang);x.scale(s,s);const lw=6/Math.max(s,0.4);
  const th=crank-ang,yp=pistonY(th),px=CR*Math.sin(th),py=-CR*Math.cos(th),deck=CL+CR+PH*0.5+26,head=deck+70;
  const st=strokeOf(ph),u=(((ph%Math.PI)+Math.PI)%Math.PI)/Math.PI;
  // Zylinderwand + Kopf
  if(o.block!==false){x.fillStyle=o.blockCol||BLOCK;x.fillRect(-BORE/2-34,-head-10,BORE+68,head-CL+CR*0.2+10);}
  x.fillStyle='#0b1124';x.fillRect(-BORE/2,-deck,BORE,deck-(CL-CR-20));
  // Gas im Brennraum
  const top=-yp-PH*0.5,gh=top+deck;let gc=null;
  if(st===0)gc=`rgba(91,155,230,${0.25+0.3*u})`;else if(st===1)gc=`rgba(120,175,240,${0.55+0.35*u})`;else if(st===2)gc=`rgba(242,${Math.round(145+80*(1-u))},61,${0.95-0.55*u})`;else gc=`rgba(140,150,170,${0.6-0.45*u})`;
  if(o.gas!==false&&gh>0){x.fillStyle=gc;x.fillRect(-BORE/2,-deck,BORE,gh);}
  if(st===2&&u<0.12&&o.spark!==false){const k=1-u/0.12;x.save();x.globalAlpha=k;const g=x.createRadialGradient(0,-deck+10,5,0,-deck+10,150);g.addColorStop(0,'rgba(255,255,220,1)');g.addColorStop(1,'rgba(255,200,80,0)');x.fillStyle=g;x.fillRect(-BORE/2,-deck,BORE,Math.max(gh,20));x.restore();}
  x.strokeStyle=WHITE;x.lineWidth=lw;line(-BORE/2,-deck,-BORE/2,-(CL-CR-20),WHITE,lw);line(BORE/2,-deck,BORE/2,-(CL-CR-20),WHITE,lw);
  rr(-BORE/2-34,-head,BORE+68,head-deck,10);x.fillStyle=o.headCol||'#33405f';x.fill();x.strokeStyle=WHITE;x.lineWidth=lw*0.8;x.stroke();
  // Kanäle + Ventile
  const li=st===0?Math.sin(u*Math.PI):0,le=st===3?Math.sin(u*Math.PI):0;
  for(const [sx,lift,col] of [[-1,li,INT],[1,le,EXH]]){const vx=sx*BORE*0.28;x.fillStyle='#0b1124';x.beginPath();x.moveTo(vx-22,-deck-4);x.lineTo(vx+sx*80,-head+6);x.lineTo(vx+sx*80+sx*30,-head+30);x.lineTo(vx+22,-deck-4);x.closePath();x.fill();
    if(lift>0.05&&o.flow!==false){for(let i=0;i<4;i++){const f=((TT*2+i/4)%1);const t0=sx<0?f:1-f;x.save();x.globalAlpha=lift*(sx<0?1-f:f);circ(lerp(vx+sx*90,vx,t0),lerp(-head+18,-deck-2,t0),7,col);x.restore();}}
    const vy=-deck+lift*24;line(vx,vy-6,vx,-head-28,METAL,lw*0.9);x.fillStyle=col;x.beginPath();x.moveTo(vx-26,vy);x.lineTo(vx+26,vy);x.lineTo(vx+8,vy-12);x.lineTo(vx-8,vy-12);x.closePath();x.fill();x.strokeStyle=WHITE;x.lineWidth=2;x.stroke();
    if(o.springs!==false){x.strokeStyle=METAL2;x.lineWidth=3;x.beginPath();for(let i=0;i<=8;i++){x.lineTo(vx+(i%2?10:-10),-head-6-i*(18-lift*4)/8*1.2);}x.stroke();}}
  // Zündkerze
  rr(-9,-head-34,18,50,4);x.fillStyle='#E9EEF7';x.fill();rr(-12,-head-50,24,18,4);x.fillStyle=METAL2;x.fill();line(0,-deck-6,0,-deck+4,WHITE,4);
  if(st===2&&u<0.08&&o.spark!==false){for(let i=0;i<6;i++){const a=i/6*TAU+TT*20;line(0,-deck+6,Math.cos(a)*24,-deck+6+Math.sin(a)*24,'#FFF3B0',4);}}
  // Kurbel
  x.save();x.rotate(th);x.fillStyle=METAL2;x.beginPath();x.moveTo(-26,10);x.lineTo(26,10);x.lineTo(16,-CR);x.lineTo(-16,-CR);x.closePath();x.fill();x.beginPath();x.arc(0,0,CR*1.05,Math.PI*0.2,Math.PI*0.8);x.closePath();x.fill();x.restore();
  circ(0,0,20,METAL,WHITE,3);
  // Pleuel
  line(px,py,0,-yp,o.rodCol||METAL,22);circ(px,py,15,'#14224a',WHITE,4);
  // Kolben
  rr(-BORE/2+5,-yp-PH*0.5,BORE-10,PH,8);x.fillStyle=o.pistonCol||METAL;x.fill();x.strokeStyle=WHITE;x.lineWidth=lw*0.7;x.stroke();for(let i=0;i<3;i++)line(-BORE/2+6,-yp-PH*0.5+12+i*9,BORE/2-6,-yp-PH*0.5+12+i*9,METAL2,3);circ(0,-yp,12,'#14224a',WHITE,3);
  if(o.push&&st===2){const k=1-u;x.save();x.globalAlpha=k;arrowD(0,-yp-PH*0.5-70,0,-yp-PH*0.5-8,FIRE,12);x.restore();}
  x.restore();return {st,u,yp};}
function arrowD(a,b,c2,d,col,lw){line(a,b,c2,d,col,lw);const an=Math.atan2(d-b,c2-a);x.fillStyle=col;x.beginPath();x.moveTo(c2+Math.cos(an)*lw*1.5,d+Math.sin(an)*lw*1.5);x.lineTo(c2+Math.cos(an+2.4)*lw*2,d+Math.sin(an+2.4)*lw*2);x.lineTo(c2+Math.cos(an-2.4)*lw*2,d+Math.sin(an-2.4)*lw*2);x.closePath();x.fill();}
// Punkte eines unrotierten Zylinders (für Beschriftungen), Weltkoordinaten
function cylPts(X,Y,s){const deck=CL+CR+PH*0.5+26,head=deck+70;return {plug:[X,Y-(head+40)*s],inV:[X-BORE*0.28*s,Y-(deck+10)*s],exV:[X+BORE*0.28*s,Y-(deck+10)*s],piston:[X,Y-(CL+10)*s],rod:[X,Y-(CL*0.45)*s],crank:[X,Y],chamber:[X,Y-(deck-20)*s],wall:[X-BORE/2*s,Y-(CL+40)*s]};}
function label(s,X,Y,tx,ty,t,at,col=WHITE,size=30){const a=popA(t,at);if(a.a<=0)return;x.save();x.globalAlpha=a.a;line(X,Y,tx,ty,col,3);circ(X,Y,7,col);x.restore();pp(s,tx,ty,t,at,col,size);}
// Taktanzeige
function strokeBar(X,Y,ph,t,a=1){if(a<=0)return;const st=strokeOf(ph);x.save();x.globalAlpha*=a;for(let i=0;i<4;i++){const on=i===st;const bx=X-450+i*300;rr(bx-135,Y-36,270,72,36);x.fillStyle=on?SCOL[i]:'#101a36';x.fill();x.strokeStyle=SCOL[i];x.lineWidth=4;x.stroke();txt((i+1)+'. '+STROKES[i],bx,Y+2,26,on?'#0b1124':SCOL[i],900);}x.restore();}
// Kurbelwellen-Zifferblatt
function crankDial(X,Y,R,crank,o={}){circ(X,Y,R,'#101a36',WHITE,5);for(let i=0;i<12;i++){const a=i/12*TAU-Math.PI/2;line(X+Math.cos(a)*R*0.85,Y+Math.sin(a)*R*0.85,X+Math.cos(a)*R*0.97,Y+Math.sin(a)*R*0.97,GREY,4);}
  const a=crank-Math.PI/2;line(X,Y,X+Math.cos(a)*R*0.8,Y+Math.sin(a)*R*0.8,YEL,8);circ(X,Y,10,YEL);if(o.lab)txt(o.lab,X,Y+R+36,26,GREY,800);}
// Reihen-6 in Seitenansicht. throws in Grad (Zündfolge der Kröpfungen)
const I6=[0,240,120,120,240,0].map(d=>d*Math.PI/180);
function inline6(X,Y,s,crank,o={}){x.save();x.translate(X,Y);x.scale(s,s);const n=6,gap=170;const x0=-(n-1)*gap/2;
  x.fillStyle=o.blockCol||BLOCK;rr(x0-110,-(CL+CR+PH*0.5+26)-80,(n-1)*gap+220,CL+CR+PH*0.5+26+80-(CL-CR-30),16);x.fill();x.strokeStyle=WHITE;x.lineWidth=5;x.stroke();
  // Welle
  line(x0-160,0,-x0+160,0,METAL,22);
  for(let i=0;i<n;i++){const cx=x0+i*gap,th=crank+(o.throws||I6)[i],yp=pistonY(th),py=-CR*Math.cos(th);const deck=CL+CR+PH*0.5+26;
    x.fillStyle='#0b1124';x.fillRect(cx-60,-deck,120,deck-(CL-CR-30));
    const ph=th+(o.phOff?o.phOff[i]:0);const st=strokeOf(ph),u=(((ph%Math.PI)+Math.PI)%Math.PI)/Math.PI;if(st===2&&o.fire!==false){x.fillStyle=`rgba(242,160,61,${0.9-0.6*u})`;x.fillRect(cx-60,-deck,120,deck-yp-PH*0.5);if(u<0.15){const g=x.createRadialGradient(cx,-deck+10,4,cx,-deck+10,90);g.addColorStop(0,'rgba(255,250,210,0.95)');g.addColorStop(1,'rgba(255,200,80,0)');x.fillStyle=g;x.fillRect(cx-60,-deck,120,80);}}
    x.fillStyle=METAL2;rr(cx-34,Math.min(0,py)-12,68,Math.abs(py)+24,10);x.fill();circ(cx,py,16,'#14224a',WHITE,4);
    line(cx,py,cx,-yp,METAL,18);rr(cx-54,-yp-PH*0.5,108,PH,8);x.fillStyle=METAL;x.fill();x.strokeStyle=WHITE;x.lineWidth=3;x.stroke();
    if(o.nums)txt(String(i+1),cx,-deck-40,34,YEL,900);}
  x.restore();}
// Motorblock-Silhouette von vorne (V-Form) mit stehender Münze
function blockFront(X,Y,s,shake=0,o={}){x.save();x.translate(X+Math.sin(TT*55)*shake*8,Y+Math.cos(TT*47)*shake*5);x.scale(s,s);
  x.fillStyle=BLOCK;x.strokeStyle=WHITE;x.lineWidth=6;x.beginPath();x.moveTo(-200,0);x.lineTo(-330,-260);x.lineTo(-210,-330);x.lineTo(0,-120);x.lineTo(210,-330);x.lineTo(330,-260);x.lineTo(200,0);x.lineTo(160,90);x.lineTo(-160,90);x.closePath();x.fill();x.stroke();
  for(const sx of [-1,1]){x.save();x.translate(sx*270,-295);x.rotate(sx*0.52);rr(-95,-40,190,80,14);x.fillStyle=o.headCol||'#a3242e';x.fill();x.strokeStyle=WHITE;x.stroke();x.restore();}
  rr(-140,-150,280,60,10);x.fillStyle='#33405f';x.fill();x.stroke();circ(0,40,46,METAL2,WHITE,5);
  if(o.label)txt(o.label,0,-45,44,WHITE,900);x.restore();}
function coinEdge(X,Y,s,fall=0){x.save();x.translate(X,Y);x.rotate(fall*Math.PI/2);x.scale(s,s);rr(-9,-70,18,70,8);x.fillStyle=GOLD;x.fill();x.strokeStyle='#B8862A';x.lineWidth=3;x.stroke();x.restore();}
const GOLD='#F2C14E';
// Fahrrad-Kurbel mit Bein
function bikeCrank(X,Y,s,crank){x.save();x.translate(X,Y);x.scale(s,s);const R=110;circ(0,0,R+40,null,'rgba(244,246,250,0.2)',4);
  const p=[Math.sin(crank)*R,-Math.cos(crank)*R];line(0,0,p[0],p[1],METAL,18);circ(0,0,30,METAL2,WHITE,4);rr(p[0]-45,p[1]-10,90,20,6);x.fillStyle='#2a3556';x.fill();x.strokeStyle=WHITE;x.lineWidth=3;x.stroke();
  // Bein (Hüfte fest)
  const hip=[-60,-430],L1=240,L2=230;const dx=p[0]-hip[0],dy=p[1]-14-hip[1],d=Math.min(L1+L2-1,Math.hypot(dx,dy));const a=Math.atan2(dy,dx),b=Math.acos((L1*L1+d*d-L2*L2)/(2*L1*d));const knee=[hip[0]+Math.cos(a-b)*L1,hip[1]+Math.sin(a-b)*L1];
  line(hip[0],hip[1],knee[0],knee[1],WHITE,16);line(knee[0],knee[1],p[0],p[1]-14,WHITE,16);circ(hip[0],hip[1],12,WHITE);
  const down=Math.sin(crank)>0;if(down)arrowD(p[0]+90,p[1]-60,p[0]+90,p[1]+20,FIRE,10);x.restore();}
// Nockenwelle drückt Ventil
function camValve(X,Y,s,cam){x.save();x.translate(X,Y);x.scale(s,s);const lobe=a=>{const k=Math.max(0,Math.cos(a));return 60+38*Math.pow(k,3);};
  // Nocken
  x.save();x.rotate(cam);x.beginPath();for(let i=0;i<=60;i++){const a=i/60*TAU;const r=lobe(a-0);x.lineTo(Math.cos(a-Math.PI/2)*r,Math.sin(a-Math.PI/2)*r);}x.closePath();x.fillStyle=METAL2;x.fill();x.strokeStyle=WHITE;x.lineWidth=4;x.stroke();x.restore();circ(0,0,14,'#14224a',WHITE,3);
  const lift=lobe(-cam+Math.PI)-60;const vy=60+lift+8;rr(-40,vy,80,22,6);x.fillStyle=METAL;x.fill();line(0,vy+22,0,vy+230,METAL,12);x.fillStyle=INT;x.beginPath();x.moveTo(-50,vy+240);x.lineTo(50,vy+240);x.lineTo(14,vy+222);x.lineTo(-14,vy+222);x.closePath();x.fill();
  x.strokeStyle=METAL2;x.lineWidth=5;x.beginPath();for(let i=0;i<=10;i++)x.lineTo(i%2?28:-28,vy+30+i*(150-lift*0.5)/10);x.stroke();x.restore();return lift;}
// Drehmoment-Kurve (Summe der Kraftstöße)
function pulse(th){th=((th%(4*Math.PI))+4*Math.PI)%(4*Math.PI);return th<Math.PI?Math.sin(th)*Math.exp(-th/1.3)*1.6:0;}
function torquePlot(X,Y,w,h,n,k,col,lab,o={}){rr(X-w/2,Y-h/2,w,h,20);x.fillStyle='#101a36';x.fill();x.strokeStyle=col;x.lineWidth=5;x.stroke();txt(lab,X-w/2+30,Y-h/2+38,30,col,900,'left');
  const P=[];const N=240;let mx=0;const vals=[];for(let i=0;i<=N;i++){const th=i/N*4*Math.PI;let v=0;for(let c=0;c<n;c++)v+=pulse(th-c*4*Math.PI/n);vals.push(v);mx=Math.max(mx,v);}
  const sc=o.scale||mx;for(let i=0;i<=N;i++)P.push([X-w/2+30+i/N*(w-60),Y+h/2-30-(vals[i]/sc)*(h-110)]);line(X-w/2+30,Y+h/2-30,X+w/2-30,Y+h/2-30,'rgba(244,246,250,0.3)',3);polyDraw(P,k,col,6);return mx;}
// Wellenform (Knalle)
function popWave(X,Y,w,h,rate,k,col,t){rr(X-w/2,Y-h/2,w,h,20);x.fillStyle='#101a36';x.fill();x.strokeStyle=col;x.lineWidth=5;x.stroke();x.save();x.beginPath();x.rect(X-w/2+20,Y-h/2,(w-40)*k,h);x.clip();x.strokeStyle=col;x.lineWidth=3;x.beginPath();
  for(let i=0;i<=3000;i++){const u=i/3000;const ph=(u*rate+t*0.5)%1;const v=Math.exp(-ph*6)*Math.sin(ph*60)*(h*0.38);x.lineTo(X-w/2+20+u*(w-40),Y+v);}x.stroke();x.restore();}
// Flugzeug (Propeller, generisch)
function propPlane(X,Y,s,t){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle='#6b7a5a';x.strokeStyle=WHITE;x.lineWidth=5;x.beginPath();x.moveTo(-260,-10);x.quadraticCurveTo(-100,-40,170,-30);x.quadraticCurveTo(220,-10,170,20);x.quadraticCurveTo(-100,25,-260,10);x.closePath();x.fill();x.stroke();
  x.beginPath();x.ellipse(0,10,140,26,0,0,TAU);x.fill();x.stroke();x.beginPath();x.moveTo(-250,-10);x.lineTo(-290,-80);x.lineTo(-230,-70);x.lineTo(-200,-12);x.closePath();x.fill();x.stroke();rr(40,-58,70,30,12);x.fillStyle='#9CC8F0';x.fill();
  circ(195,-5,14,METAL2);x.save();x.translate(205,-5);x.globalAlpha=0.5;x.fillStyle=METAL;x.beginPath();x.ellipse(0,0,8,90,0,0,TAU);x.fill();x.restore();x.restore();}
function supercar(X,Y,s,col=RED){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle=col;x.strokeStyle=WHITE;x.lineWidth=6;x.beginPath();x.moveTo(-300,-20);x.lineTo(-290,-70);x.lineTo(-120,-95);x.lineTo(-30,-150);x.lineTo(110,-150);x.lineTo(240,-80);x.lineTo(310,-60);x.lineTo(320,-20);x.closePath();x.fill();x.stroke();
  x.fillStyle='#14224a';x.beginPath();x.moveTo(-15,-138);x.lineTo(100,-138);x.lineTo(190,-88);x.lineTo(-90,-90);x.closePath();x.fill();for(const wx of [-190,200]){circ(wx,-20,52,'#0b1124',WHITE,6);circ(wx,-20,24,METAL2);}x.restore();}
function card(X,Y,w,h,col=YEL,a=1,sc=1){if(a<=0)return false;x.save();x.globalAlpha*=a;x.translate(X,Y);x.scale(sc,sc);rr(-w/2,-h/2,w,h,28);x.fillStyle='#101a36';x.fill();x.strokeStyle=col;x.lineWidth=6;x.stroke();return true;}
function vign(a=0.6){const r=x.createRadialGradient(W/2,H/2,300,W/2,H/2,1100);r.addColorStop(0,'rgba(0,0,0,0)');r.addColorStop(1,`rgba(0,0,0,${a})`);x.fillStyle=r;x.fillRect(0,0,W,H);}
// stückweise Kurbelwinkel aus Stützpunkten [[t,winkel],...] (danach konstante Drehzahl spd)
function crankPath(t,K,spd=0){if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++){if(t<=K[i][0]){const u=eio(p(t,K[i-1][0],K[i][0]));return lerp(K[i-1][1],K[i][1],u);}}return K[K.length-1][1]+(t-K[K.length-1][0])*spd;}
// V-Paar von vorne: zwei Zylinder auf einem Kurbelzapfen
function vPair(X,Y,s,crank,o={}){const a=o.ang===undefined?Math.PI/6:o.ang;cylinder(X,Y,s,-a,crank,crank+a,Object.assign({},o,{headCol:o.lCol||'#33405f'}));cylinder(X,Y,s,a,crank,crank-a+(o.rOff||0),Object.assign({},o,{headCol:o.rCol||'#33405f'}));
  // Zapfen + beide Pleuel obenauf
  const px=X+Math.sin(crank)*CR*s,py=Y-Math.cos(crank)*CR*s;circ(px,py,16*s,'#14224a',WHITE,4);circ(X,Y,20*s,METAL,WHITE,3);}
