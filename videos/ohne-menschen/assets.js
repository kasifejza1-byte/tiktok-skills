// Zusätzliche Bausteine: Globus, Icons, Auto, Kabine, Karte, Vögel, Käse …
// Punkte-Globus (Fibonacci-Kugel), dreht sich
const GP=[...Array(700)].map((_,i)=>{const y=1-(i+0.5)/700*2,r=Math.sqrt(1-y*y),th=i*2.399963;return [Math.cos(th)*r,y,Math.sin(th)*r];});
const rotY=(v,a)=>[v[0]*Math.cos(a)+v[2]*Math.sin(a),v[1],-v[0]*Math.sin(a)+v[2]*Math.cos(a)];
function globe(X,Y,R,rot,o={}){const g=x.createRadialGradient(X-R*0.3,Y-R*0.3,R*0.1,X,Y,R);g.addColorStop(0,'#1f3a78');g.addColorStop(1,'#0b1532');circ(X,Y,R,null,null);x.fillStyle=g;x.beginPath();x.arc(X,Y,R,0,7);x.fill();
  for(const v of GP){const w=rotY(v,rot);if(w[2]<0)continue;x.fillStyle=`rgba(156,200,240,${0.15+0.55*w[2]})`;x.fillRect(X+w[0]*R-2,Y-w[1]*R-2,4,4);}
  x.strokeStyle='rgba(156,200,240,0.5)';x.lineWidth=4;x.beginPath();x.arc(X,Y,R,0,7);x.stroke();
  const glow=x.createRadialGradient(X,Y,R*0.95,X,Y,R*1.25);glow.addColorStop(0,'rgba(91,155,230,0.25)');glow.addColorStop(1,'rgba(91,155,230,0)');x.fillStyle=glow;x.fillRect(X-R*1.3,Y-R*1.3,R*2.6,R*2.6);}
function slerp(a,b,u){const d=Math.acos(Math.max(-1,Math.min(1,a[0]*b[0]+a[1]*b[1]+a[2]*b[2])));if(d<1e-4)return a;const s1=Math.sin((1-u)*d)/Math.sin(d),s2=Math.sin(u*d)/Math.sin(d);return [a[0]*s1+b[0]*s2,a[1]*s1+b[1]*s2,a[2]*s1+b[2]*s2];}
const ROUTES=[...Array(60)].map((_,i)=>[GP[(i*137)%700],GP[(i*311+90)%700],(i*0.37)%4]);
function globeRoutes(X,Y,R,rot,t,n,col='245,184,61'){for(let i=0;i<n;i++){const [a,b,off]=ROUTES[i];const ph=((t*0.25+off/4)%1);const head=Math.min(1,ph*1.6),tail=Math.max(0,ph*1.6-0.5);
    x.strokeStyle=`rgba(${col},0.85)`;x.lineWidth=3;x.beginPath();let started=false,last=null;
    for(let k=0;k<=20;k++){const u=lerp(tail,head,k/20);const v=slerp(a,b,u);const lift=1+0.18*Math.sin(Math.PI*u);const w=rotY(v,rot);if(w[2]<-0.05){started=false;continue;}const px=X+w[0]*R*lift,py=Y-w[1]*R*lift;started?x.lineTo(px,py):x.moveTo(px,py);started=true;last=[px,py];}
    x.stroke();if(last&&head<1)circ(last[0],last[1],6,`rgb(${col})`);}}
// Icons (in Kreis), s ~ Radius
function iconCircle(X,Y,s,col,inner,a=1,sc=1){if(a<=0)return;x.save();x.globalAlpha*=a;x.translate(X,Y);x.scale(sc,sc);circ(0,0,s,DARK,col,7);inner(s);x.restore();}
const IC={
  turb:s=>{for(let i=-1;i<=1;i++){x.strokeStyle=WHITE;x.lineWidth=7;x.beginPath();for(let k=0;k<=20;k++){const u=k/20;const px=-s*0.6+u*s*1.2,py=i*s*0.32+Math.sin(u*Math.PI*3+TT*4+i)*s*0.1;k?x.lineTo(px,py):x.moveTo(px,py);}x.stroke();}},
  eng:s=>{circ(0,0,s*0.6,'#9AA5BF',WHITE,6);x.save();x.rotate(TT*6);for(let i=0;i<8;i++){x.rotate(Math.PI/4);x.fillStyle='#14224a';x.beginPath();x.moveTo(0,0);x.lineTo(s*0.5,-s*0.1);x.lineTo(s*0.5,s*0.1);x.closePath();x.fill();}x.restore();circ(0,0,s*0.12,WHITE);},
  bolt:s=>bolt(0,0,s/70,YEL),
  pilot:s=>{const st={head:[0,s*0.1],R:s*0.42};circ(0,s*0.1,s*0.42,'#14224a',WHITE,6);face(0,s*0.1,s*0.42,'happy');pilotCap(st);},
  sound:s=>{x.fillStyle=WHITE;x.beginPath();x.moveTo(-s*0.5,-s*0.2);x.lineTo(-s*0.25,-s*0.2);x.lineTo(0,-s*0.45);x.lineTo(0,s*0.45);x.lineTo(-s*0.25,s*0.2);x.lineTo(-s*0.5,s*0.2);x.closePath();x.fill();
    for(let i=1;i<=2;i++){x.strokeStyle=WHITE;x.lineWidth=6;x.beginPath();x.arc(0,0,s*0.25*i+s*0.05,-0.7,0.7);x.stroke();}},
  tip:s=>{circ(0,-s*0.12,s*0.38,YEL);rr(-s*0.18,s*0.22,s*0.36,s*0.26,6);x.fillStyle=WHITE;x.fill();},
  plane:s=>planeTop(0,0,s/34,-Math.PI/2,WHITE),
  check:s=>checkM(0,0,s*1.1,1,GREEN),
};
// Kabinenwand mit Fenstern (Hintergrund), sky = Fensterblick
function cabinWall(t,o={}){x.fillStyle='#1a2850';x.fillRect(-100,0,W+200,H);x.fillStyle='#22336a';x.fillRect(-100,120,W+200,520);
  const sh=(o.shake||0)*Math.sin(t*40)*6;for(let i=0;i<7;i++){const X=140+i*280,Y=300+sh;x.save();x.beginPath();x.ellipse(X,Y,62,90,0,0,7);x.clip();
    const g=x.createLinearGradient(0,Y-90,0,Y+90);g.addColorStop(0,o.night?'#0b1532':'#4f86d0');g.addColorStop(1,o.night?'#1d2f66':'#a9cdf2');x.fillStyle=g;x.fillRect(X-70,Y-100,140,200);
    for(let k=0;k<3;k++){const cx=X-90+((t*40+k*70+i*33)%180);circ(cx,Y+30+k*10,22,'rgba(255,255,255,0.85)');}x.restore();
    x.strokeStyle='#9AA5BF';x.lineWidth=10;x.beginPath();x.ellipse(X,Y,66,94,0,0,7);x.stroke();}
  x.fillStyle='#0f1a3a';x.fillRect(-100,640,W+200,H);}
// Auto (Seitenansicht), X = Mitte, Y = Straße
function car(X,Y,s=1,col=RED,t=0){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle=col;x.strokeStyle=WHITE;x.lineWidth=6;x.beginPath();x.moveTo(-190,-30);x.lineTo(-180,-80);x.lineTo(-90,-88);x.lineTo(-40,-150);x.lineTo(90,-150);x.lineTo(150,-88);x.lineTo(190,-75);x.lineTo(195,-30);x.closePath();x.fill();x.stroke();
  x.fillStyle='#9CC8F0';x.beginPath();x.moveTo(-28,-138);x.lineTo(30,-138);x.lineTo(30,-92);x.lineTo(-75,-92);x.closePath();x.fill();x.beginPath();x.moveTo(45,-138);x.lineTo(84,-138);x.lineTo(130,-92);x.lineTo(45,-92);x.closePath();x.fill();
  for(const wx of [-110,115]){x.save();x.translate(wx,-28);x.rotate(t*8);circ(0,0,38,'#14224a',WHITE,6);line(-20,0,20,0,'#6D7894',5);line(0,-20,0,20,'#6D7894',5);x.restore();}x.restore();}
// Fernseher mit Eilmeldung
function tv(X,Y,w,t,o={}){const h=w*0.62;rr(X-w/2,Y-h/2,w,h,12);x.fillStyle='#070b16';x.fill();x.strokeStyle=WHITE;x.lineWidth=5;x.stroke();x.save();rr(X-w/2+8,Y-h/2+8,w-16,h-16,8);x.clip();
  x.fillStyle='#1b2b5a';x.fillRect(X-w/2,Y-h/2,w,h);planeTop(X,Y-h*0.1,w/200,-0.5+0.1*Math.sin(t*2+X),'#E9EEF7');x.fillStyle=RED;x.fillRect(X-w/2,Y+h*0.18,w,h*0.22);
  x.font=`900 ${Math.round(w*0.085)}px Inter`;x.fillStyle=WHITE;x.textAlign='left';x.textBaseline='middle';x.fillText('EILMELDUNG',X-w/2+((-t*80+X)%(w*1.6)+w*1.6)%(w*1.6)-w*0.3,Y+h*0.29);x.restore();}
// Berge-Silhouette
function mountains(t,y=GROUND,a=1){x.save();x.globalAlpha*=a;x.fillStyle='#1d2f66';x.beginPath();x.moveTo(-100,y);for(let i=0;i<=12;i++){x.lineTo(-100+i*180,y-(i%2?260:90)-((i*53)%80));}x.lineTo(W+100,y);x.closePath();x.fill();x.strokeStyle='rgba(244,246,250,0.5)';x.lineWidth=5;x.stroke();x.restore();}
// Wasser-Wellen
function water(y,t,col='#2C6FB8',amp=14,a=1){x.save();x.globalAlpha*=a;x.fillStyle=col;x.beginPath();x.moveTo(-100,H+50);for(let X=-100;X<=W+100;X+=20)x.lineTo(X,y+Math.sin(X*0.012+t*2)*amp);x.lineTo(W+100,H+50);x.closePath();x.fill();x.strokeStyle='rgba(255,255,255,0.6)';x.lineWidth=4;x.beginPath();for(let X=-100;X<=W+100;X+=20){const Y=y+Math.sin(X*0.012+t*2)*amp;X===-100?x.moveTo(X,Y):x.lineTo(X,Y);}x.stroke();x.restore();}
function boat(X,Y,s,rot){x.save();x.translate(X,Y);x.rotate(rot);x.scale(s,s);x.fillStyle='#C98A2A';x.strokeStyle=WHITE;x.lineWidth=6;x.beginPath();x.moveTo(-110,-20);x.lineTo(110,-20);x.lineTo(80,30);x.lineTo(-80,30);x.closePath();x.fill();x.stroke();line(0,-20,0,-170,WHITE,6);x.fillStyle='#E9EEF7';x.beginPath();x.moveTo(6,-165);x.lineTo(90,-40);x.lineTo(6,-40);x.closePath();x.fill();x.restore();}
function birds(X,Y,n,t,s=1){for(let i=0;i<n;i++){const bx=X+((i*61)%220)-110,by=Y+((i*37)%120)-60,f=Math.sin(t*14+i)*0.5;x.strokeStyle=WHITE;x.lineWidth=4;x.beginPath();x.moveTo(bx-16*s,by-8*s*f);x.lineTo(bx,by);x.lineTo(bx+16*s,by-8*s*f);x.stroke();}}
function skyline(y,a=1){x.save();x.globalAlpha*=a;x.fillStyle='#16224a';const B=[[60,220],[150,320],[250,180],[340,420],[440,260],[520,360],[620,200],[700,300],[1300,260],[1380,400],[1480,220],[1560,340],[1660,180],[1750,300],[1840,240]];
  for(const [bx,h] of B){x.fillRect(bx,y-h,80,h);for(let r=0;r<h/40-1;r++)for(let c2=0;c2<2;c2++){if((r+c2+bx)%3)continue;x.fillStyle='rgba(245,184,61,0.6)';x.fillRect(bx+14+c2*34,y-h+16+r*40,14,18);x.fillStyle='#16224a';}}x.restore();}
// Käsescheibe (Swiss-Cheese-Modell)
function cheese(X,Y,w,h,holes,a=1){x.save();x.globalAlpha*=a;x.translate(X,Y);x.transform(1,-0.25,0,1,0,0);rr(-w/2,-h/2,w,h,16);x.fillStyle='#F2C14E';x.fill();x.strokeStyle='#B8862A';x.lineWidth=5;x.stroke();
  for(const [hx,hy,r] of holes){circ(hx,hy,r,'#14224a','#B8862A',4);}x.restore();}
// Ozean-Karte (abstrakt)
function oceanMap(o={}){x.fillStyle='#163a6e';x.fillRect(-100,90,W+200,860);for(let i=0;i<14;i++){x.strokeStyle='rgba(156,200,240,0.12)';x.lineWidth=2;line(-100,140+i*60,W+100,140+i*60,'rgba(156,200,240,0.10)',2);}
  x.fillStyle='#2a4a3a';x.strokeStyle='rgba(244,246,250,0.6)';x.lineWidth=5;
  if(o.left!==false){x.beginPath();x.moveTo(-100,90);x.lineTo(230,90);x.bezierCurveTo(300,300,170,420,260,600);x.bezierCurveTo(330,760,180,860,230,950);x.lineTo(-100,950);x.closePath();x.fill();x.stroke();}
  if(o.right!==false){x.beginPath();x.moveTo(W+100,90);x.lineTo(1660,90);x.bezierCurveTo(1590,260,1720,380,1640,520);x.bezierCurveTo(1580,660,1720,800,1670,950);x.lineTo(W+100,950);x.closePath();x.fill();x.stroke();}}
function island(X,Y,s){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle='#2a4a3a';x.strokeStyle='rgba(244,246,250,0.8)';x.lineWidth=4;x.beginPath();x.ellipse(0,0,60,26,0.2,0,7);x.fill();x.stroke();x.restore();}
function airport(X,Y,lab,col=WHITE){circ(X,Y,14,col);circ(X,Y,26,null,col,4);if(lab)txt(lab,X,Y+50,28,col,800);}
// Messuhr
function gauge(X,Y,R,v,lab,col=YEL,max=1.5){x.save();x.lineCap='round';x.strokeStyle='#22305a';x.lineWidth=26;x.beginPath();x.arc(X,Y,R,Math.PI*0.8,Math.PI*2.2);x.stroke();
  const a=Math.PI*0.8+Math.PI*1.4*Math.min(1,v/max);x.strokeStyle=v>1?ORANGE:col;x.beginPath();x.arc(X,Y,R,Math.PI*0.8,a);x.stroke();
  const a1=Math.PI*0.8+Math.PI*1.4*(1/max);line(X+Math.cos(a1)*(R-30),Y+Math.sin(a1)*(R-30),X+Math.cos(a1)*(R+30),Y+Math.sin(a1)*(R+30),WHITE,5);
  txt(Math.round(v*100)+' %',X,Y+10,R*0.45,WHITE,900);if(lab)txt(lab,X,Y+R*0.55,28,GREY,800);x.restore();}
// Kaffeebecher mit schwappendem Inhalt
function cup(X,Y,s,tilt){x.save();x.translate(X,Y);x.scale(s,s);x.save();x.beginPath();x.moveTo(-45,-60);x.lineTo(45,-60);x.lineTo(35,40);x.lineTo(-35,40);x.closePath();x.clip();
  x.fillStyle='#6b4a2e';x.beginPath();x.moveTo(-80,-25+tilt*40);x.lineTo(80,-25-tilt*40);x.lineTo(80,60);x.lineTo(-80,60);x.closePath();x.fill();x.restore();
  x.strokeStyle=WHITE;x.lineWidth=6;x.beginPath();x.moveTo(-45,-60);x.lineTo(-35,40);x.lineTo(35,40);x.lineTo(45,-60);x.stroke();x.beginPath();x.arc(52,-10,20,-1.2,1.2);x.stroke();
  for(let i=0;i<2;i++){x.strokeStyle='rgba(244,246,250,0.5)';x.lineWidth=4;x.beginPath();x.moveTo(-12+i*24,-75);x.quadraticCurveTo(-24+i*24,-95+Math.sin(TT*3+i)*6,-8+i*24,-118);x.stroke();}x.restore();}
// Gurt
function beltClick(X,Y,k,s=1){x.save();x.translate(X,Y);x.scale(s,s);const d=lerp(260,0,eo(k));rr(-520-d,-30,420,60,10);x.fillStyle='#3a4668';x.fill();rr(100+d,-30,420,60,10);x.fill();
  rr(-130-d,-55,150,110,16);x.fillStyle='#C9D0DE';x.fill();x.strokeStyle=WHITE;x.lineWidth=5;x.stroke();x.beginPath();x.moveTo(30+d,-28);x.lineTo(110+d,-28);x.lineTo(110+d,28);x.lineTo(30+d,28);x.closePath();x.fillStyle='#9AA5BF';x.fill();x.stroke();x.restore();}
function seatbeltSign(X,Y,on,s=1){x.save();x.translate(X,Y);x.scale(s,s);rr(-90,-55,180,110,18);x.fillStyle='#070b16';x.fill();x.strokeStyle=WHITE;x.lineWidth=5;x.stroke();const col=on?YEL:'#3a4668';
  circ(0,-22,12,col);line(0,-8,0,25,col,8);line(-26,4,26,4,col,7);line(-10,25,-18,42,col,7);line(10,25,18,42,col,7);if(on){x.save();x.globalAlpha=0.3;circ(0,0,80,YEL);x.restore();}x.restore();}
// Radarschirm
function radar(X,Y,R,t,blips){circ(X,Y,R,'#06261f','#3FBF7F',6);for(let i=1;i<4;i++)circ(X,Y,R*i/4,null,'rgba(63,191,127,0.35)',3);line(X-R,Y,X+R,Y,'rgba(63,191,127,0.35)',3);line(X,Y-R,X,Y+R,'rgba(63,191,127,0.35)',3);
  const a=t*1.6;x.save();x.beginPath();x.moveTo(X,Y);x.arc(X,Y,R,a-0.6,a);x.closePath();x.fillStyle='rgba(63,191,127,0.25)';x.fill();x.restore();line(X,Y,X+Math.cos(a)*R,Y+Math.sin(a)*R,'#3FBF7F',4);
  for(const [bx,by,lab] of blips){circ(X+bx*R,Y+by*R,9,'#7CF2B0');if(lab)txt(lab,X+bx*R+16,Y+by*R-16,20,'#7CF2B0',700,'left');}}
// Flugschreiber
function blackbox(X,Y,s,lab,t,kind){x.save();x.translate(X,Y);x.scale(s,s);rr(-130,-90,260,180,20);x.fillStyle=ORANGE;x.fill();x.strokeStyle=WHITE;x.lineWidth=6;x.stroke();for(let i=0;i<6;i++)line(-100,-60+i*10,100,-60+i*10,'rgba(0,0,0,0.25)',3);
  txt(lab,0,10,28,DARK,900);x.strokeStyle=DARK;x.lineWidth=4;x.beginPath();for(let k=0;k<=40;k++){const u=k/40;const px=-100+u*200,py=55+(kind?Math.sin(u*30+t*8)*10:((k%5)-2)*6*Math.sin(t*5+k));k?x.lineTo(px,py):x.moveTo(px,py);}x.stroke();x.restore();}
// Flugbegleiterin mit Wagen
function attendant(X,t,s=1){const st=stick(X,GROUND,s,{mood:'happy',handR:[X+90*s,GROUND-200*s],walk:t*3});const [hx,hy]=st.head,R=st.R;x.fillStyle='#E5484D';x.beginPath();x.ellipse(hx,hy-R*.7,R*.8,R*.3,0,Math.PI,0);x.fill();
  rr(X+90*s,GROUND-230*s,160*s,200*s,10);x.fillStyle='#C9D0DE';x.fill();x.strokeStyle=WHITE;x.lineWidth=5;x.stroke();for(let i=0;i<3;i++)line(X+100*s,GROUND-190*s+i*55*s,X+240*s,GROUND-190*s+i*55*s,'#6D7894',4);
  circ(X+115*s,GROUND-15*s,12*s,'#14224a');circ(X+225*s,GROUND-15*s,12*s,'#14224a');return st;}
