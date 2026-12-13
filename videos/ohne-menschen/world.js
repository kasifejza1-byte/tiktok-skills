// Ohne Menschen – Bausteine: Stadt, Natur, Tiere, Technik, Zerfall
const GREENC='#3FAE6A',LEAF='#4CC07A',DLEAF='#2E8A57',RUST='#B5622E',CONC='#8C93A8',BROWN='#8A5A34',GLAS='#9CC8F0';
const rnd=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v);};
// Hochhaus mit Fenstern. o.lit 0..1 Anteil Licht, o.green Bewuchs 0..1, o.broken Fenster kaputt 0..1, o.rust 0..1, o.seed
function tower2(X,Y,w,h,o={}){const sd=o.seed||0;x.save();x.fillStyle=o.col||'#1a2a5a';x.fillRect(X-w/2,Y-h,w,h);x.strokeStyle='rgba(244,246,250,0.55)';x.lineWidth=4;x.strokeRect(X-w/2,Y-h,w,h);
  const cols=Math.max(2,Math.floor(w/34)),rows=Math.floor(h/44);const cw=w/cols;
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const i=sd*97+r*13+c*7;const wx=X-w/2+c*cw+cw*0.22,wy=Y-h+14+r*44,ww=cw*0.56,wh=24;
    if(o.broken&&rnd(i+5)<o.broken){x.fillStyle='#070b18';x.fillRect(wx,wy,ww,wh);continue;}
    const lit=o.lit!==undefined&&rnd(i)<o.lit;x.fillStyle=lit?'rgba(245,184,61,0.92)':'rgba(120,150,200,0.22)';x.fillRect(wx,wy,ww,wh);}
  if(o.rust)for(let i=0;i<14;i++){if(rnd(sd+i*3)>o.rust)continue;x.fillStyle='rgba(181,98,46,0.55)';const rx=X-w/2+rnd(i+sd)*w,ry=Y-h+rnd(i*2+sd)*h;x.beginPath();x.ellipse(rx,ry,10+rnd(i)*22,6+rnd(i+1)*30,0,0,7);x.fill();}
  if(o.green)vines(X-w/2,Y,h*o.green,sd),vines(X+w/2-6,Y,h*o.green*0.8,sd+3),roofTree(X,Y-h,Math.max(0,o.green*1.6-0.6)*0.8,sd);
  x.restore();}
function vines(X,Y,h,sd=0){if(h<=4)return;x.strokeStyle=DLEAF;x.lineWidth=6;x.beginPath();x.moveTo(X,Y);for(let yy=0;yy<h;yy+=12)x.lineTo(X+Math.sin(yy*0.05+sd)*10,Y-yy);x.stroke();
  for(let yy=10;yy<h;yy+=26){const lx=X+Math.sin(yy*0.05+sd)*10;leaf(lx+(yy%52?12:-12),Y-yy,9,(yy%52?0.6:-0.6)+Math.PI/2);}}
function leaf(X,Y,s,rot=0,col=LEAF){x.save();x.translate(X,Y);x.rotate(rot);x.fillStyle=col;x.beginPath();x.ellipse(0,0,s,s*0.5,0,0,7);x.fill();x.restore();}
function roofTree(X,Y,k,sd=0){if(k<=0)return;tree(X+((sd*37)%40)-20,Y,0.35+0.5*k,'birch',k);}
// Baum. kind: 'round' | 'pine' | 'birch'; grow 0..1
function tree(X,Y,s,kind='round',grow=1){if(grow<=0)return;const g=eo(cl(grow));x.save();x.translate(X,Y);x.scale(s*g,s*g);
  if(kind==='pine'){x.fillStyle=BROWN;x.fillRect(-10,-60,20,60);x.fillStyle=DLEAF;for(let i=0;i<3;i++){x.beginPath();x.moveTo(-90+i*18,-50-i*70);x.lineTo(0,-170-i*70);x.lineTo(90-i*18,-50-i*70);x.closePath();x.fill();}}
  else{x.fillStyle=kind==='birch'?'#E9EEF7':BROWN;x.fillRect(-12,-150,24,150);if(kind==='birch'){x.fillStyle='#2a2f3e';for(let i=0;i<5;i++)x.fillRect(-12,-140+i*28,12,5);}
    x.fillStyle=kind==='birch'?LEAF:GREENC;for(const [dx,dy,r] of [[-50,-170,70],[50,-175,66],[0,-230,80],[-10,-160,60]]){x.beginPath();x.arc(dx,dy,r,0,7);x.fill();}
    x.fillStyle='rgba(255,255,255,0.08)';x.beginPath();x.arc(-20,-250,40,0,7);x.fill();}
  x.restore();}
function bush(X,Y,s,col=GREENC){x.fillStyle=col;for(const [dx,dy,r] of [[-30,-20,34],[20,-24,38],[0,-44,34]]){x.beginPath();x.arc(X+dx*s,Y+dy*s,r*s,0,7);x.fill();}}
function grassTuft(X,Y,s,col=LEAF){x.strokeStyle=col;x.lineWidth=5*s;x.lineCap='round';for(let i=-2;i<=2;i++){x.beginPath();x.moveTo(X+i*5*s,Y);x.quadraticCurveTo(X+i*9*s,Y-25*s,X+i*16*s,Y-(38-Math.abs(i)*6)*s);x.stroke();}}
function dandelion(X,Y,s,k=1){if(k<=0)return;const h=90*s*eo(k);line(X,Y,X,Y-h,DLEAF,5*s);if(k>0.6){circ(X,Y-h,16*s*eo(p(k,0.6,1)),YEL);}leaf(X-14*s,Y-10*s,14*s,-0.4,DLEAF);leaf(X+14*s,Y-14*s,14*s,0.4,DLEAF);}
// Straße / Laterne / Ampel
function lamp(X,Y,on,s=1){line(X,Y,X,Y-300*s,'#6D7894',10*s);line(X,Y-300*s,X+60*s,Y-300*s,'#6D7894',10*s);rr(X+40*s,Y-300*s,50*s,20*s,6);x.fillStyle=on?YEL:'#3a4058';x.fill();
  if(on>0){const g=x.createRadialGradient(X+65*s,Y-280*s,10,X+65*s,Y-150*s,260*s);g.addColorStop(0,`rgba(245,184,61,${0.35*on})`);g.addColorStop(1,'rgba(245,184,61,0)');x.fillStyle=g;x.beginPath();x.moveTo(X+45*s,Y-285*s);x.lineTo(X+85*s,Y-285*s);x.lineTo(X+220*s,Y);x.lineTo(X-90*s,Y);x.closePath();x.fill();}}
function trafficLight(X,Y,st,s=1){line(X,Y,X,Y-220*s,'#6D7894',10*s);rr(X-30*s,Y-380*s,60*s,160*s,14*s);x.fillStyle='#10162c';x.fill();x.strokeStyle=WHITE;x.lineWidth=4;x.stroke();
  const C=[[RED,0],[YEL,1],[GREENC,2]];for(const [col,i] of C)circ(X,Y-350*s+i*50*s,18*s,st===i?col:'#2a3150');}
function street(y=GROUND){x.fillStyle='#1a2140';x.fillRect(-200,y,W+400,H-y+200);for(let i=0;i<12;i++){x.fillStyle='rgba(244,246,250,0.5)';x.fillRect(i*190-40,y+80,100,12);}line(-200,y,W+200,y,WHITE,6);}
// Tiere (Seitenansicht, schauen nach rechts; dir=-1 spiegelt)
function quad(X,Y,s,o={}){const dir=o.dir||1,t=o.t||0,run=o.run||0;x.save();x.translate(X,Y);x.scale(s*dir,s);const L=o.len||1,hgt=o.h||1,col=o.col||WHITE,fill=o.fill||'#14224a';
  const ph=t*8*(run?1.6:1);const legs=[[-70*L,0],[-45*L,Math.PI],[50*L,Math.PI],[75*L,0]];x.lineCap='round';
  for(const [lx,o2] of legs){const sw=Math.sin(ph+o2)*(o.walk?18:0);line(lx,-60*hgt,lx+sw,0,col,9);}
  x.fillStyle=fill;x.strokeStyle=col;x.lineWidth=7;x.beginPath();x.ellipse(0,-80*hgt,95*L,38*hgt,0,0,7);x.fill();x.stroke();
  // Kopf
  const hx=105*L,hy=-120*hgt;x.beginPath();x.ellipse(hx,hy,o.headW||34,o.headH||26,o.headRot||0.3,0,7);x.fill();x.stroke();
  if(o.snout){x.beginPath();x.ellipse(hx+30,hy+10,22,13,0.2,0,7);x.fill();x.stroke();}
  circ(hx+10,hy-6,5,o.eye||col);
  if(o.ears==='pointy'){x.beginPath();x.moveTo(hx-14,hy-18);x.lineTo(hx-6,hy-48);x.lineTo(hx+6,hy-20);x.fill();x.stroke();}
  if(o.ears==='floppy'){x.beginPath();x.ellipse(hx-16,hy-4,10,22,0.3,0,7);x.fill();x.stroke();}
  if(o.horns){line(hx-6,hy-20,hx-20,hy-46,col,6);line(hx+6,hy-20,hx+14,hy-46,col,6);}
  if(o.antlers){for(const d of [-1,1]){line(hx,hy-20,hx+d*30,hy-70,col,6);line(hx+d*16,hy-46,hx+d*42,hy-50,col,5);line(hx+d*24,hy-60,hx+d*8,hy-84,col,5);}}
  if(o.tusk){line(hx+40,hy+14,hx+52,hy-2,WHITE,5);}
  if(o.mane){x.strokeStyle=col;x.lineWidth=6;for(let i=0;i<5;i++){line(hx-30-i*14,hy-8+i*10,hx-40-i*14,hy-26+i*10,o.maneCol||col,6);}}
  if(o.spots){x.fillStyle=o.spots;for(const [sx,sy,r] of [[-40,-90,16],[20,-70,12],[50,-95,14]]){x.beginPath();x.ellipse(sx*L,sy*hgt,r,r*0.7,0,0,7);x.fill();}}
  if(o.tail!==false){x.beginPath();x.moveTo(-95*L,-90*hgt);x.quadraticCurveTo(-130*L,-110*hgt+Math.sin(ph)*6,-140*L,-60*hgt);x.stroke();}
  x.restore();}
const dog=(X,Y,s,o={})=>quad(X,Y,s,Object.assign({len:0.85,h:0.9,ears:'floppy',snout:true},o));
const wolf=(X,Y,s,o={})=>quad(X,Y,s,Object.assign({len:0.95,h:1,ears:'pointy',snout:true,fill:'#2b3550',col:'#C9D0DE',eye:YEL},o));
const cow=(X,Y,s,o={})=>quad(X,Y,s,Object.assign({len:1.2,h:1.15,horns:true,snout:true,spots:'#2a2f3e',fill:'#E9EEF7',col:WHITE,eye:'#14224a',headW:38,headH:30},o));
const deer=(X,Y,s,o={})=>quad(X,Y,s,Object.assign({len:0.9,h:1.35,ears:'pointy',fill:'#8A5A34',col:'#E9D2B0',eye:WHITE},o));
const elk=(X,Y,s,o={})=>quad(X,Y,s,Object.assign({len:1.15,h:1.45,antlers:true,snout:true,fill:'#5a3a22',col:'#E9D2B0',eye:WHITE},o));
const boar=(X,Y,s,o={})=>quad(X,Y,s,Object.assign({len:0.95,h:0.75,ears:'pointy',snout:true,tusk:true,fill:'#3a2c24',col:'#C9B49A',eye:WHITE},o));
const horse=(X,Y,s,o={})=>quad(X,Y,s,Object.assign({len:1.15,h:1.5,ears:'pointy',snout:true,mane:true,maneCol:'#2a1d12',fill:'#C9A06A',col:WHITE,eye:'#14224a',headRot:0.7},o));
function chicken(X,Y,s,t=0){x.save();x.translate(X,Y+Math.abs(Math.sin(t*6))*-4);x.scale(s,s);x.fillStyle=WHITE;x.beginPath();x.ellipse(0,-40,34,26,0,0,7);x.fill();x.beginPath();x.arc(26,-70,15,0,7);x.fill();
  x.fillStyle=RED;x.beginPath();x.arc(26,-86,7,0,7);x.arc(34,-84,6,0,7);x.fill();x.fillStyle=YEL;x.beginPath();x.moveTo(40,-72);x.lineTo(52,-68);x.lineTo(40,-64);x.fill();circ(30,-72,3,'#14224a');line(-6,-16,-8,0,YEL,4);line(8,-16,10,0,YEL,4);x.restore();}
function rat(X,Y,s,t=0,dir=1){x.save();x.translate(X,Y);x.scale(s*dir,s);x.fillStyle='#6D7894';x.beginPath();x.ellipse(0,-22,40,22,0,0,7);x.fill();x.beginPath();x.ellipse(40,-26,20,14,0.3,0,7);x.fill();circ(30,-40,9,'#8C96AD');circ(48,-30,3,'#0b1328');
  x.strokeStyle='#C9A0A0';x.lineWidth=4;x.beginPath();x.moveTo(-38,-18);x.quadraticCurveTo(-80,-10+Math.sin(t*6)*6,-100,-30);x.stroke();x.restore();}
function roach(X,Y,s,o={}){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle='#7a4a22';x.beginPath();x.ellipse(0,0,40,24,0,0,7);x.fill();x.strokeStyle='#4a2a12';x.lineWidth=3;line(0,-22,0,22,'#4a2a12',3);
  for(const d of [-1,1])for(let i=-1;i<=1;i++)line(i*18,d*20,i*26,d*42,'#4a2a12',4);line(38,-6,78,-34,'#4a2a12',3);line(38,6,78,30,'#4a2a12',3);
  if(o.mood){circ(24,-8,5,WHITE);circ(24,8,5,WHITE);}x.restore();}
function bird2(X,Y,s,t,col=WHITE){const f=Math.sin(t*12);x.strokeStyle=col;x.lineWidth=5*s;x.lineCap='round';x.beginPath();x.moveTo(X-26*s,Y-12*s*f);x.quadraticCurveTo(X-10*s,Y-8*s,X,Y);x.quadraticCurveTo(X+10*s,Y-8*s,X+26*s,Y-12*s*f);x.stroke();}
function elephant(X,Y,s,t=0){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle='#8C96AD';x.strokeStyle=WHITE;x.lineWidth=6;for(const lx of [-60,-25,35,65]){x.fillRect(lx-14,-70,28,70);}
  x.beginPath();x.ellipse(0,-110,110,65,0,0,7);x.fill();x.stroke();x.beginPath();x.arc(110,-140,48,0,7);x.fill();x.stroke();x.beginPath();x.ellipse(90,-130,34,48,0.2,0,7);x.fillStyle='#7a849c';x.fill();x.stroke();
  x.strokeStyle='#8C96AD';x.lineWidth=22;x.lineCap='round';x.beginPath();x.moveTo(145,-130);x.quadraticCurveTo(175,-70,160+Math.sin(t*2)*8,-30);x.stroke();circ(122,-150,5,'#14224a');line(140,-112,160,-104,WHITE,6);x.restore();}
function whale(X,Y,s,t=0){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle='#3c5a9a';x.strokeStyle=WHITE;x.lineWidth=6;x.beginPath();x.moveTo(-200,0);x.quadraticCurveTo(-60,-110,160,-40);x.quadraticCurveTo(200,-10,170,30);x.quadraticCurveTo(0,70,-200,0);x.fill();x.stroke();
  x.beginPath();x.moveTo(-200,0);x.lineTo(-260,-50+Math.sin(t*2)*10);x.lineTo(-240,0);x.lineTo(-260,40+Math.sin(t*2)*10);x.closePath();x.fill();x.stroke();circ(120,-20,6,WHITE);
  for(let i=0;i<3;i++){const ph=(t*1.2+i/3)%1;x.save();x.globalAlpha=1-ph;circ(60+i*10-10,-100-ph*80,8+ph*6,LBLUE);x.restore();}x.restore();}
// Kraftwerk mit Schornstein; on 0..1
function plant(X,Y,s,on,t=0,o={}){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle='#2a3566';x.strokeStyle=WHITE;x.lineWidth=5;x.fillRect(-120,-140,240,140);x.strokeRect(-120,-140,240,140);
  x.beginPath();x.moveTo(40,-140);x.lineTo(55,-330);x.lineTo(95,-330);x.lineTo(110,-140);x.closePath();x.fill();x.stroke();
  for(let i=0;i<3;i++){x.fillStyle=on>0.5?'rgba(245,184,61,0.9)':'#3a4058';x.fillRect(-100+i*45,-100,28,34);}
  if(on>0)for(let i=0;i<6;i++){const ph=(t*0.5+i/6)%1;x.save();x.globalAlpha=on*(1-ph)*0.8;circ(75+ph*60+Math.sin(ph*6)*10,-350-ph*200,20+ph*40,'#6D7894');x.restore();}
  if(o.lab)txt(o.lab,0,40,30,WHITE,800);x.restore();}
function windmill(X,Y,s,ang,o={}){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle=o.rust?'#b9a590':'#E9EEF7';x.beginPath();x.moveTo(-12,0);x.lineTo(-6,-300);x.lineTo(6,-300);x.lineTo(12,0);x.fill();
  x.translate(0,-300);for(let i=0;i<3;i++){x.save();x.rotate(ang+i*2.094);x.beginPath();x.moveTo(-6,0);x.quadraticCurveTo(-14,-80,0,-170);x.quadraticCurveTo(10,-80,6,0);x.fill();x.restore();}circ(0,0,12,'#C9D0DE');x.restore();}
function solar(X,Y,s,dim=0){x.save();x.translate(X,Y);x.scale(s,s);line(0,0,0,-60,'#6D7894',8);x.transform(1,0,-0.4,1,0,0);rr(-90,-130,180,80,6);x.fillStyle=dim?'#25335c':'#2E5AA8';x.fill();x.strokeStyle=WHITE;x.lineWidth=4;x.stroke();
  for(let i=1;i<4;i++)line(-90+i*45,-130,-90+i*45,-50,'rgba(255,255,255,0.4)',2);line(-90,-90,90,-90,'rgba(255,255,255,0.4)',2);x.restore();}
// Haus mit Dach; o.hole Dachloch 0..1, o.collapse 0..1, o.rain, o.mold 0..1, o.tree 0..1
function house(X,Y,s,o={},t=0){x.save();x.translate(X,Y);x.scale(s,s);const c=o.collapse||0;
  x.fillStyle='#E9D9C4';x.strokeStyle=WHITE;x.lineWidth=6;x.fillRect(-200,-260,400,260);x.strokeRect(-200,-260,400,260);
  x.fillStyle='#14224a';x.fillRect(-160,-210,100,90);x.fillRect(60,-210,100,90);x.fillStyle='#6b4a2a';x.fillRect(-40,-150,80,150);
  if(o.inside){x.fillStyle='#2a3566';x.fillRect(-190,-250,380,240);x.fillStyle='#6b4a2a';x.fillRect(-150,-60,120,60);x.fillRect(60,-90,90,90);}
  // Dach (fällt ein)
  x.save();x.translate(0,-260);const sag=c*120;x.fillStyle='#B5482E';x.beginPath();x.moveTo(-240,0);x.lineTo(0,-170+sag*1.3);x.lineTo(240,0);x.closePath();x.fill();x.stroke();
  if(o.mold){x.fillStyle=`rgba(60,90,40,${0.7*o.mold})`;for(let i=0;i<8;i++){x.beginPath();x.arc(-150+i*40,-40-((i*37)%60)+sag*0.5,10+((i*13)%18)*o.mold,0,7);x.fill();}}
  for(let r=1;r<5;r++){x.strokeStyle='rgba(120,30,20,0.6)';x.lineWidth=3;x.beginPath();x.moveTo(-240+r*48,-r*34+sag*r*0.25);x.lineTo(240-r*48,-r*34+sag*r*0.25);x.stroke();}
  if(o.hole){x.fillStyle='#0b1328';x.save();x.translate(60,-70+sag*0.5);x.rotate(-0.6);rr(-26*o.hole,-14*o.hole,52*o.hole,28*o.hole,4);x.fill();x.restore();}
  x.restore();
  if(o.rain&&o.hole)for(let i=0;i<8;i++){const ph=(t*1.6+i/8)%1;line(60+((i*23)%30)-15,-320+ph*300,60+((i*23)%30)-18,-300+ph*300,LBLUE,4);}
  if(o.tree)tree(-60,-260+c*100,0.55,'birch',o.tree);
  x.restore();}
// Erde von außen mit Stadtlichtern (lights 0..1)
const CITYP=[...Array(260)].map((_,i)=>{const a=rnd(i)*Math.PI*2,r=Math.sqrt(rnd(i+0.5));const cl2=Math.floor(rnd(i+0.25)*7);const C=[[-0.35,0.3],[0.2,0.35],[0.45,0.1],[-0.1,-0.25],[0.35,-0.35],[-0.5,-0.05],[0.05,0.0]][cl2];return [C[0]+Math.cos(a)*0.17*r,C[1]+Math.sin(a)*0.13*r,rnd(i+0.7)];});
function earthNight(X,Y,R,lights,o={}){const g=x.createRadialGradient(X-R*0.4,Y-R*0.4,R*0.1,X,Y,R);g.addColorStop(0,'#1a2b5c');g.addColorStop(1,'#070c20');x.fillStyle=g;x.beginPath();x.arc(X,Y,R,0,7);x.fill();
  x.fillStyle='rgba(40,70,60,0.45)';for(const [cx,cy,rx,ry] of [[-0.35,0.25,0.32,0.22],[0.25,0.25,0.3,0.25],[0.4,-0.3,0.25,0.2],[-0.15,-0.3,0.22,0.3]]){x.beginPath();x.ellipse(X+cx*R,Y-cy*R,rx*R,ry*R,0.3,0,7);x.fill();}
  for(const [cx,cy,th] of CITYP){if(th>lights)continue;const a=cl((lights-th)*6);x.fillStyle=`rgba(245,184,61,${0.95*a})`;x.fillRect(X+cx*R-3,Y-cy*R-3,6,6);}
  const gl=x.createRadialGradient(X,Y,R*0.98,X,Y,R*1.15);gl.addColorStop(0,'rgba(91,155,230,0.35)');gl.addColorStop(1,'rgba(91,155,230,0)');x.fillStyle=gl;x.fillRect(X-R*1.2,Y-R*1.2,R*2.4,R*2.4);
  x.strokeStyle='rgba(156,200,240,0.6)';x.lineWidth=4;x.beginPath();x.arc(X,Y,R,0,7);x.stroke();}
function earthDay(X,Y,R){const g=x.createRadialGradient(X-R*0.4,Y-R*0.4,R*0.1,X,Y,R);g.addColorStop(0,'#3d7fd6');g.addColorStop(1,'#163b7a');x.fillStyle=g;x.beginPath();x.arc(X,Y,R,0,7);x.fill();
  x.fillStyle='#3FAE6A';for(const [cx,cy,rx,ry] of [[-0.35,0.25,0.32,0.22],[0.25,0.25,0.3,0.25],[0.4,-0.3,0.25,0.2],[-0.15,-0.3,0.22,0.3]]){x.beginPath();x.ellipse(X+cx*R,Y-cy*R,rx*R,ry*R,0.3,0,7);x.fill();}
  x.fillStyle='rgba(255,255,255,0.5)';for(const [cx,cy] of [[-0.1,0.5],[0.3,-0.05],[-0.45,-0.4]]){x.beginPath();x.ellipse(X+cx*R,Y-cy*R,0.25*R,0.06*R,0.2,0,7);x.fill();}
  x.strokeStyle='rgba(156,200,240,0.7)';x.lineWidth=4;x.beginPath();x.arc(X,Y,R,0,7);x.stroke();}
// Atomkraftwerk: Kühlturm + Reaktorkuppel
function nuke(X,Y,s,t=0,o={}){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle='#C9D0DE';x.strokeStyle=WHITE;x.lineWidth=5;
  x.beginPath();x.moveTo(-260,0);x.quadraticCurveTo(-200,-150,-230,-300);x.lineTo(-70,-300);x.quadraticCurveTo(-100,-150,-40,0);x.closePath();x.fill();x.stroke();
  if(o.steam)for(let i=0;i<6;i++){const ph=(t*0.4+i/6)%1;x.save();x.globalAlpha=o.steam*(1-ph)*0.8;circ(-150+Math.sin(ph*5+i)*20,-320-ph*180,40+ph*50,'#E9EEF7');x.restore();}
  x.fillStyle='#8C96AD';x.fillRect(20,-150,220,150);x.strokeRect(20,-150,220,150);x.beginPath();x.arc(130,-150,90,Math.PI,0);x.fill();x.stroke();
  if(o.danger){x.save();x.globalAlpha=o.danger;circ(130,-170,40,YEL);radSym(130,-170,34,'#14224a');x.restore();}
  x.restore();}
function radSym(X,Y,R,col=YEL){x.fillStyle=col;for(let i=0;i<3;i++){const a=i*2.094-Math.PI/2;x.beginPath();x.moveTo(X+Math.cos(a-0.5)*R*0.3,Y+Math.sin(a-0.5)*R*0.3);x.arc(X,Y,R,a-0.5,a+0.5);x.lineTo(X+Math.cos(a+0.5)*R*0.3,Y+Math.sin(a+0.5)*R*0.3);x.closePath();x.fill();}circ(X,Y,R*0.18,col);}
function thermo(X,Y,h,v,col=RED){rr(X-18,Y-h,36,h,18);x.fillStyle='#10162c';x.fill();x.strokeStyle=WHITE;x.lineWidth=5;x.stroke();rr(X-9,Y-14-(h-30)*v,18,(h-30)*v+10,9);x.fillStyle=col;x.fill();circ(X,Y,28,col,WHITE,5);}
function fuelGauge(X,Y,R,v,lab){x.save();x.lineWidth=14;x.lineCap='round';x.strokeStyle='#2a3150';x.beginPath();x.arc(X,Y,R,Math.PI,0);x.stroke();x.strokeStyle=v<0.25?RED:v<0.5?YEL:GREENC;x.beginPath();x.arc(X,Y,R,Math.PI,Math.PI+Math.PI*cl(v));x.stroke();
  const a=Math.PI+Math.PI*cl(v);line(X,Y,X+Math.cos(a)*(R-24),Y+Math.sin(a)*(R-24),WHITE,6);circ(X,Y,10,WHITE);if(lab)txt(lab,X,Y+40,28,WHITE,800);x.restore();}
// Gesteinsschichten
function strata(y0,t,o={}){const C=['#5a4a3a','#6b5640','#4e4236','#7a6448','#5e5042','#6e5a44'];let y=y0;for(let i=0;i<C.length;i++){const h=70+((i*29)%40);x.fillStyle=C[i];x.beginPath();x.moveTo(-50,y);for(let X=-50;X<=W+50;X+=60)x.lineTo(X,y+Math.sin(X*0.004+i)*10);x.lineTo(W+50,H+50);x.lineTo(-50,H+50);x.closePath();x.fill();y+=h;}}
// Steinmauer / Pyramide
function pyramid(X,Y,w,h,ero=0){x.save();x.fillStyle='#D9B36A';x.strokeStyle='#8a6a32';x.lineWidth=4;const tipY=Y-h*(1-0.12*ero),tw=w*0.04*ero;x.beginPath();x.moveTo(X-w/2,Y);x.lineTo(X-tw,tipY);x.lineTo(X+tw,tipY);x.lineTo(X+w/2,Y);x.closePath();x.fill();x.stroke();
  x.fillStyle='rgba(120,80,30,0.25)';x.beginPath();x.moveTo(X,tipY);x.lineTo(X+tw,tipY);x.lineTo(X+w/2,Y);x.lineTo(X+w*0.12,Y);x.closePath();x.fill();
  x.strokeStyle='rgba(138,106,50,0.5)';x.lineWidth=2;for(let i=1;i<10;i++){const yy=Y-(Y-tipY)*i/10;const hw=w/2*(1-i/10);line(X-hw,yy,X+hw,yy,'rgba(138,106,50,0.5)',2);}x.restore();}
function wallGreat(X0,X1,Y,t,a=1){x.save();x.globalAlpha*=a;x.strokeStyle='#C9B48A';x.lineWidth=22;x.lineJoin='round';x.beginPath();for(let X=X0;X<=X1;X+=20){const yy=Y+Math.sin(X*0.008)*60;X===X0?x.moveTo(X,yy):x.lineTo(X,yy);}x.stroke();
  for(let X=X0;X<=X1;X+=180){const yy=Y+Math.sin(X*0.008)*60;x.fillStyle='#C9B48A';x.fillRect(X-22,yy-60,44,50);x.strokeStyle='#8a7a5a';x.lineWidth=3;x.strokeRect(X-22,yy-60,44,50);}x.restore();}
// Mond-Oberfläche
function moonGround(y){x.fillStyle='#8C93A8';x.beginPath();x.moveTo(-50,y);for(let X=-50;X<=W+50;X+=40)x.lineTo(X,y+Math.sin(X*0.006)*14);x.lineTo(W+50,H+50);x.lineTo(-50,H+50);x.closePath();x.fill();
  for(const [cx,cy,r] of [[300,y+90,60],[900,y+150,40],[1500,y+80,70],[1200,y+60,26]]){x.fillStyle='#737a90';x.beginPath();x.ellipse(cx,cy,r,r*0.35,0,0,7);x.fill();}}
function footprint(X,Y,s,a=1){x.save();x.globalAlpha*=a;x.fillStyle='#5d6478';x.translate(X,Y);x.scale(s,s);rr(-16,-40,32,64,14);x.fill();for(let i=0;i<4;i++){x.fillStyle='#4e5468';x.fillRect(-14,-30+i*14,28,5);}x.restore();}
function flag(X,Y,s,fade,t){x.save();x.translate(X,Y);x.scale(s,s);line(0,0,0,-260,'#C9D0DE',6);line(0,-250,170,-250,'#C9D0DE',4);
  const mix=(c1,c2)=>{const a=parseInt(c1.slice(1),16),b=parseInt(c2.slice(1),16);const r=Math.round(lerp(a>>16,b>>16,fade)),g=Math.round(lerp((a>>8)&255,(b>>8)&255,fade)),bl=Math.round(lerp(a&255,b&255,fade));return `rgb(${r},${g},${bl})`;};
  for(let i=0;i<5;i++){x.fillStyle=i%2?mix('#E9EEF7','#F4F6FA'):mix('#C23B3B','#EDEDED');x.fillRect(0,-250+i*20,170,20);}x.fillStyle=mix('#2E5AA8','#F0F0F0');x.fillRect(0,-250,70,60);x.restore();}
// Raumsonde
function probe(X,Y,s,t){x.save();x.translate(X,Y);x.scale(s,s);x.rotate(-0.15);line(-160,0,160,0,'#C9D0DE',5);line(0,0,0,120,'#C9D0DE',5);x.fillStyle='#E9EEF7';x.beginPath();x.ellipse(0,-40,110,30,0,0,7);x.fill();x.strokeStyle='#8C96AD';x.lineWidth=4;x.stroke();
  line(0,-40,0,-90,'#C9D0DE',4);rr(-40,-10,80,50,6);x.fillStyle='#8C96AD';x.fill();circ(0,15,22,YEL,'#a8801f',4);x.restore();}
function record(X,Y,R,rot){x.save();x.translate(X,Y);x.rotate(rot);const g=x.createRadialGradient(-R*0.3,-R*0.3,R*0.1,0,0,R);g.addColorStop(0,'#FFE7A0');g.addColorStop(1,'#C8962E');x.fillStyle=g;x.beginPath();x.arc(0,0,R,0,7);x.fill();
  x.strokeStyle='rgba(120,80,20,0.35)';x.lineWidth=2;for(let r=R*0.3;r<R;r+=10){x.beginPath();x.arc(0,0,r,0,7);x.stroke();}circ(0,0,R*0.25,'#a8801f');line(0,-R*0.2,R*0.15,-R*0.05,'#FFE7A0',4);x.restore();}
// Flasche
function bottle(X,Y,s,o={}){x.save();x.translate(X,Y);x.scale(s,s);x.globalAlpha*=o.a===undefined?1:o.a;x.fillStyle=o.glass?'rgba(76,192,122,0.55)':'rgba(156,200,240,0.55)';x.strokeStyle=WHITE;x.lineWidth=5;
  x.beginPath();x.moveTo(-40,0);x.lineTo(-40,-150);x.quadraticCurveTo(-40,-190,-14,-210);x.lineTo(-14,-250);x.lineTo(14,-250);x.lineTo(14,-210);x.quadraticCurveTo(40,-190,40,-150);x.lineTo(40,0);x.closePath();x.fill();x.stroke();
  if(!o.glass){rr(-18,-268,36,22,5);x.fillStyle=BLUE;x.fill();x.fillStyle='rgba(255,255,255,0.7)';x.fillRect(-40,-120,80,40);}x.restore();}
// CO2-Molekül
function co2(X,Y,s,rot=0){x.save();x.translate(X,Y);x.rotate(rot);x.scale(s,s);line(-40,0,40,0,WHITE,6);circ(-44,0,18,'#E5484D');circ(44,0,18,'#E5484D');circ(0,0,24,'#6D7894');txt('C',0,2,22,WHITE,900);x.restore();}
// Ruinenhügel
function mound(X,Y,w,h,col='#2E6B48',square=0){x.fillStyle=col;x.beginPath();if(square){x.moveTo(X-w/2,Y);x.lineTo(X-w/2+20,Y-h);x.lineTo(X+w/2-20,Y-h);x.lineTo(X+w/2,Y);}else{x.moveTo(X-w/2,Y);x.quadraticCurveTo(X,Y-h*2,X+w/2,Y);}x.closePath();x.fill();}
function rubble(X,Y,s,seed=0){for(let i=0;i<9;i++){const bx=X+(rnd(seed+i)-0.5)*200*s,by=Y-rnd(seed+i+3)*50*s;x.save();x.translate(bx,by);x.rotate(rnd(seed+i*2)*1.5);x.fillStyle=i%3?CONC:'#6D7894';x.fillRect(-30*s,-18*s,60*s,36*s);x.restore();}}
// Kühlschrank
function fridge(X,Y,s,open,t){x.save();x.translate(X,Y);x.scale(s,s);rr(-130,-460,260,460,20);x.fillStyle='#E9EEF7';x.fill();x.strokeStyle=WHITE;x.lineWidth=6;x.stroke();
  rr(-112,-440,224,420,10);x.fillStyle='#2a3150';x.fill();for(const yy of [-330,-220,-110])line(-112,yy,112,yy,'#8C96AD',5);
  // verfaultes Essen
  x.fillStyle='#6b8a3a';x.beginPath();x.arc(-50,-350,30,0,7);x.fill();x.fillStyle='#7a6a3a';x.fillRect(20,-380,60,50);x.fillStyle='#5a7a3a';x.beginPath();x.ellipse(-20,-250,50,22,0,0,7);x.fill();x.fillStyle='#8a7a2a';x.fillRect(30,-160,40,50);
  for(let i=0;i<4;i++){const ph=(t*0.7+i/4)%1;x.save();x.globalAlpha=1-ph;x.strokeStyle='#8BC34A';x.lineWidth=4;x.beginPath();for(let k=0;k<20;k++){const yy=-300-ph*120-k*4;x.lineTo(-60+i*40+Math.sin(k*0.6+t*3)*8,yy);}x.stroke();x.restore();}
  x.save();x.translate(-130,-460);x.scale(1-open*0.85,1);rr(0,0,260,460,20);x.fillStyle='#DDE3EE';x.fill();x.stroke();x.restore();x.restore();}
// Brücke (Hängebrücke). snap 0..1 Seile reißen, fall 0..1
function bridge(X0,X1,Y,t,o={}){const r=o.rust||0;const steel=r>0.5?RUST:'#C23B3B';const mid=(X0+X1)/2,span=X1-X0;
  const towerX=[X0+span*0.22,X0+span*0.78],top=Y-300;
  for(const tx of towerX){x.fillStyle=steel;x.fillRect(tx-20,top,40,520);x.fillRect(tx-40,top+40,80,16);}
  const fall=o.fall||0;
  // Seile
  if((o.snap||0)<1){x.strokeStyle=steel;x.lineWidth=7;x.beginPath();x.moveTo(X0,Y-60);x.quadraticCurveTo(X0+span*0.11,Y-150,towerX[0],top);x.quadraticCurveTo(mid,Y-40+ (o.snap||0)*200,towerX[1],top);x.quadraticCurveTo(X1-span*0.11,Y-150,X1,Y-60);x.stroke();
    for(let i=1;i<20;i++){const xx=lerp(towerX[0],towerX[1],i/20);const u=i/20;const cy=lerp(top,top,u)+(Y-40-top)*4*u*(1-u)*0.9;if(rnd(i)<(o.snap||0))continue;line(xx,cy,xx,Y,steel,3);}}
  // Fahrbahn
  x.save();if(fall>0){x.translate(mid,Y);x.rotate(Math.sin(fall*1.2)*0.08);x.translate(-mid,-Y+fall*fall*260);}
  x.fillStyle='#3a4670';x.fillRect(X0-40,Y,span+80,30);x.strokeStyle=WHITE;x.lineWidth=4;x.strokeRect(X0-40,Y,span+80,30);x.restore();}
// Staudamm
function dam(X,Y,w,h,t){x.fillStyle=CONC;x.beginPath();x.moveTo(X-w/2,Y);x.lineTo(X-w/2+60,Y-h);x.lineTo(X+w/2-60,Y-h);x.lineTo(X+w/2,Y);x.closePath();x.fill();x.strokeStyle=WHITE;x.lineWidth=5;x.stroke();
  for(let i=1;i<6;i++)line(X-w/2+i*w/6,Y-h+6,X-w/2+i*w/6+((i-3)*10),Y-4,'rgba(255,255,255,0.25)',3);
  x.fillStyle='#2C6FB8';x.fillRect(0,Y-h+30,X-w/2+40,h-30);for(let i=0;i<4;i++){const ph=(t*0.8+i/4)%1;x.save();x.globalAlpha=1-ph;line(X+w/2-40+ph*120,Y-h*0.4+ph*h*0.4,X+w/2+ph*160,Y-h*0.3+ph*h*0.5,LBLUE,6);x.restore();}}
// Hühnerknochen
function boneC(X,Y,s,rot=0){x.save();x.translate(X,Y);x.rotate(rot);x.scale(s,s);x.fillStyle='#F1E6C8';x.strokeStyle='#b8a67a';x.lineWidth=3;rr(-60,-9,120,18,9);x.fill();x.stroke();for(const d of [-1,1]){x.beginPath();x.arc(d*62,-10,14,0,7);x.arc(d*62,10,14,0,7);x.fill();}x.restore();}
// Gruppe Strichmännchen, die verschwinden (poof 0..1)
function poof(X,Y,k,s=1){if(k<=0||k>=1)return;for(let i=0;i<10;i++){const a=i/10*Math.PI*2,r=(30+60*k)*s;x.save();x.globalAlpha=(1-k)*0.8;circ(X+Math.cos(a)*r,Y-200*s+Math.sin(a)*r*0.8,(18-10*k)*s,'#C9D0DE');x.restore();}}
// Uhr-Symbol mit Zeiger
function clockIcon(X,Y,R,t,col=WHITE){circ(X,Y,R,'#14224a',col,6);line(X,Y,X+Math.cos(t*4)*R*0.7,Y+Math.sin(t*4)*R*0.7,YEL,6);line(X,Y,X+Math.cos(t*0.3)*R*0.45,Y+Math.sin(t*0.3)*R*0.45,col,7);circ(X,Y,6,col);}
function counter(v,X,Y,size,col=YEL,suffix=''){bigTxt(fmt(v)+suffix,X,Y,1,0,col,size);}
