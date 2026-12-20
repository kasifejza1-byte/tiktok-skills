// Monte Christo – Figuren, Orte, Requisiten (alles selbst gezeichnet)
const NIGHT={top:'#04060f',mid:'#0c1532',bot:'#0a1230'};
const DAY={top:'#1d3d7a',mid:'#3a68b0',bot:'#5a86c4',stars:false};
const DUSK={top:'#2a1840',mid:'#7a3a4a',bot:'#d9824a',stars:false};
const CELL={top:'#14121a',mid:'#1c1a24',bot:'#121018',stars:false};
const GOLD='#F2C14E',BROWN='#8a5a2b',WOOD='#6b4423',STONE='#4a4f5e',STONE2='#5d6273',SEA='#1f4f8a',SEA2='#0f2f5e',PAPER='#EFE2C4',WINE='#7a1f3d',PURP='#7d4bb3';
const rnd=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v);};

// ---------- Figuren ----------
// who: edmond, kapitaen, graf, mercedes, fernand, danglars, caderousse, villefort, faria, vater, reeder, soldat, picaud, haydee, madame, verbrecher, mann
function person(who,X,Y,s,o={}){
  const R=50*s,hy=Y-335*s,neck=Y-282*s,hip=Y-140*s;
  x.save();if(o.a!==undefined)x.globalAlpha*=o.a;
  // hinter dem Körper
  if(who==='mercedes'||who==='haydee'||who==='madame'){x.fillStyle=who==='mercedes'?'#3a1a14':(who==='haydee'?'#1a1010':'#c9a24a');x.beginPath();x.ellipse(X,hy+R*0.5,R*1.15,R*1.6,0,0,7);x.fill();}
  if(who==='graf'){x.fillStyle='#0a0d18';x.strokeStyle='rgba(244,246,250,0.6)';x.lineWidth=4;x.beginPath();x.moveTo(X-40*s,neck+10*s);x.lineTo(X-115*s,Y-20*s);x.lineTo(X+115*s,Y-20*s);x.lineTo(X+40*s,neck+10*s);x.closePath();x.fill();x.stroke();
    x.fillStyle=WINE;x.beginPath();x.moveTo(X-34*s,neck+14*s);x.lineTo(X-90*s,Y-30*s);x.lineTo(X-60*s,Y-30*s);x.closePath();x.fill();}
  const st=stick(X,Y,s,o);const [hx,hY]=st.head;
  // vor dem Körper
  const torso=(col,len=150,wd=38)=>{x.fillStyle=col;x.beginPath();x.moveTo(X-wd*s*0.7,neck+8*s);x.lineTo(X+wd*s*0.7,neck+8*s);x.lineTo(X+wd*s,neck+len*s);x.lineTo(X-wd*s,neck+len*s);x.closePath();x.fill();x.strokeStyle='rgba(244,246,250,0.8)';x.lineWidth=4;x.stroke();};
  const dress=(col)=>{x.fillStyle=col;x.beginPath();x.moveTo(X-26*s,neck+10*s);x.lineTo(X+26*s,neck+10*s);x.lineTo(X+95*s,Y-10*s);x.lineTo(X-95*s,Y-10*s);x.closePath();x.fill();x.strokeStyle=WHITE;x.lineWidth=5;x.stroke();};
  const topHat=(col='#0a0d18',band=WINE)=>{x.fillStyle=col;rr(hx-R*1.05,hY-R*0.95,R*2.1,R*0.22,6);x.fill();rr(hx-R*0.68,hY-R*2.1,R*1.36,R*1.25,8);x.fill();x.strokeStyle='rgba(244,246,250,0.75)';x.lineWidth=4;x.stroke();x.fillStyle=band;x.fillRect(hx-R*0.68,hY-R*1.15,R*1.36,R*0.2);};
  const beard=(col,len=1)=>{x.fillStyle=col;x.beginPath();x.moveTo(hx-R*0.75,hY+R*0.15);x.quadraticCurveTo(hx-R*0.6,hY+R*(1.2+len),hx,hY+R*(1.5+len*1.4));x.quadraticCurveTo(hx+R*0.6,hY+R*(1.2+len),hx+R*0.75,hY+R*0.15);x.quadraticCurveTo(hx,hY+R*0.75,hx-R*0.75,hY+R*0.15);x.fill();};
  const stache=(col)=>{x.fillStyle=col;x.beginPath();x.ellipse(hx-R*0.2,hY+R*0.32,R*0.24,R*0.09,0.2,0,7);x.ellipse(hx+R*0.2,hY+R*0.32,R*0.24,R*0.09,-0.2,0,7);x.fill();};
  if(who==='edmond'||who==='kapitaen'){torso('#2E5AA8',125,34);for(let i=0;i<3;i++)line(X-30*s,neck+(40+i*28)*s,X+30*s,neck+(40+i*28)*s,WHITE,5*s+1);
    x.fillStyle=who==='kapitaen'?'#14224a':WHITE;x.beginPath();x.ellipse(hx,hY-R*0.62,R*1.0,R*0.34,0,Math.PI,0);x.fill();rr(hx-R*1.0,hY-R*0.7,R*2.0,R*0.2,6);x.fillStyle=who==='kapitaen'?GOLD:'#2E5AA8';x.fill();
    if(who==='kapitaen'){circ(hx,hY-R*0.8,R*0.13,GOLD);}else{x.fillStyle=RED;x.beginPath();x.moveTo(X-18*s,neck+4*s);x.lineTo(X+18*s,neck+4*s);x.lineTo(X,neck+34*s);x.closePath();x.fill();}}
  if(who==='graf'){torso('#141a2e',150,36);line(X,neck+14*s,X,neck+60*s,WHITE,6*s);topHat();if(o.beard!==false)beard('#2a2a36',0.15);}
  if(who==='mercedes'){dress('#B3243A');circ(hx+R*0.75,hY-R*0.55,R*0.22,'#F2C14E');circ(hx+R*0.75,hY-R*0.55,R*0.1,RED);}
  if(who==='haydee'){dress('#2F8F7A');x.fillStyle=GOLD;x.fillRect(hx-R*0.9,hY-R*0.85,R*1.8,R*0.18);}
  if(who==='madame'){dress(PURP);}
  if(who==='fernand'){torso('#A3242E',150,36);rr(X-48*s,neck+4*s,30*s,12*s,4);x.fillStyle=GOLD;x.fill();rr(X+18*s,neck+4*s,30*s,12*s,4);x.fill();for(let i=0;i<3;i++)circ(X,neck+(40+i*30)*s,5*s,GOLD);
    x.fillStyle='#0a0d18';x.beginPath();x.moveTo(hx-R*1.3,hY-R*0.62);x.quadraticCurveTo(hx,hY-R*1.9,hx+R*1.3,hY-R*0.62);x.closePath();x.fill();x.strokeStyle=GOLD;x.lineWidth=4;x.stroke();stache('#1a1010');}
  if(who==='danglars'){torso('#2F6B48',150,38);for(let i=0;i<3;i++)circ(X,neck+(40+i*30)*s,5*s,GOLD);x.strokeStyle=GOLD;x.lineWidth=4;x.beginPath();x.moveTo(X-20*s,neck+60*s);x.quadraticCurveTo(X,neck+80*s,X+20*s,neck+60*s);x.stroke();topHat('#3a4434','#14224a');stache('#3a2a1a');}
  if(who==='caderousse'){torso('#7a5a3a',140,36);circ(hx,hY+R*0.12,R*0.16,'#D9555A');x.fillStyle='#5a3a1a';x.beginPath();x.ellipse(hx,hY-R*0.6,R*1.05,R*0.38,0,Math.PI,0);x.fill();
    for(let i=0;i<9;i++)circ(hx-R*0.45+i*R*0.11,hY+R*0.62+((i%2)*R*0.06),2.5*s+1,'rgba(244,246,250,0.5)');if(o.bottle!==false)bottleW(st.hr[0],st.hr[1]-20*s,s*0.9,0.3);}
  if(who==='villefort'){x.fillStyle='#0a0d18';x.beginPath();x.moveTo(X-30*s,neck+8*s);x.lineTo(X+30*s,neck+8*s);x.lineTo(X+70*s,Y-30*s);x.lineTo(X-70*s,Y-30*s);x.closePath();x.fill();x.strokeStyle='rgba(244,246,250,0.8)';x.lineWidth=4;x.stroke();
    x.fillStyle=WHITE;x.beginPath();x.moveTo(X-16*s,neck+6*s);x.lineTo(X+16*s,neck+6*s);x.lineTo(X+6*s,neck+46*s);x.lineTo(X-6*s,neck+46*s);x.closePath();x.fill();rr(hx-R*0.8,hY-R*1.25,R*1.6,R*0.5,4);x.fillStyle='#0a0d18';x.fill();x.strokeStyle='rgba(244,246,250,0.75)';x.stroke();}
  if(who==='faria'){x.fillStyle='#5a4030';x.beginPath();x.moveTo(X-28*s,neck+8*s);x.lineTo(X+28*s,neck+8*s);x.lineTo(X+70*s,Y-20*s);x.lineTo(X-70*s,Y-20*s);x.closePath();x.fill();x.strokeStyle='rgba(244,246,250,0.7)';x.lineWidth=4;x.stroke();
    x.fillStyle='#d8dce6';x.beginPath();x.ellipse(hx-R*0.95,hY-R*0.15,R*0.25,R*0.4,0,0,7);x.ellipse(hx+R*0.95,hY-R*0.15,R*0.25,R*0.4,0,0,7);x.fill();beard('#e6e9f0',0.9);}
  if(who==='vater'){x.fillStyle='#c8ccd6';x.beginPath();x.ellipse(hx,hY-R*0.65,R*0.85,R*0.35,0,Math.PI,0);x.fill();stache('#c8ccd6');line(st.hr[0],st.hr[1],st.hr[0]+10*s,Y,'#a07a4a',8*s);}
  if(who==='reeder'){torso('#4a3a5a',145,38);x.fillStyle='#2a2030';x.beginPath();x.arc(hx,hY-R*0.75,R*0.75,Math.PI,0);x.fill();rr(hx-R*1.05,hY-R*0.8,R*2.1,R*0.18,6);x.fill();stache('#8a8a8a');}
  if(who==='soldat'){torso('#2a3f8a',150,36);line(X-34*s,neck+30*s,X+34*s,neck+110*s,WHITE,8*s);line(X+34*s,neck+30*s,X-34*s,neck+110*s,WHITE,8*s);
    rr(hx-R*0.7,hY-R*2.0,R*1.4,R*1.25,6);x.fillStyle='#0a0d18';x.fill();rr(hx-R*0.8,hY-R*0.85,R*1.6,R*0.15,4);x.fill();x.fillStyle=RED;x.beginPath();x.ellipse(hx,hY-R*2.15,R*0.16,R*0.35,0,0,7);x.fill();
    if(o.gun!==false)line(st.hr[0],st.hr[1]+30*s,st.hr[0]+20*s,st.hr[1]-250*s,'#8a6a4a',9*s);}
  if(who==='picaud'){torso('#5a4a3a',140,36);x.fillStyle='#8a6a4a';rr(X-34*s,neck+60*s,68*s,110*s,8);x.fill();x.fillStyle='#3a2a1a';x.beginPath();x.ellipse(hx,hY-R*0.6,R*0.95,R*0.36,0,Math.PI,0);x.fill();}
  if(who==='verbrecher'){torso('#3a3a3a',140,36);x.fillStyle='#14141c';x.beginPath();x.ellipse(hx,hY-R*0.62,R*1.0,R*0.34,0,Math.PI,0);x.fill();line(hx-R*0.5,hY-R*0.05,hx+R*0.5,hY+R*0.15,'rgba(229,72,77,0.8)',3);}
  if(o.tag){pill(o.tag,X,Y+50*s+30,{size:o.tagSize||28,col:o.tagCol||WHITE,a:1});}
  x.restore();return st;}
function nameTag(s,X,Y,t,at,col=WHITE,size=30){pp(s,X,Y,t,at,col,size);}

// ---------- Meer, Schiffe, Hafen ----------
function sea(y,t,a=1,col=SEA){water(y,t,col,10,a);x.save();x.globalAlpha*=a*0.35;for(let i=0;i<14;i++){const X=(i*173+t*30)%(W+200)-100,Y=y+40+(i*53)%(H-y);line(X,Y,X+60,Y,'rgba(255,255,255,0.6)',3);}x.restore();}
function shipSide(X,Y,s,rot=0,o={}){x.save();x.translate(X,Y);x.rotate(rot);x.scale(s,s);
  // Rumpf
  x.fillStyle=o.hull||WOOD;x.strokeStyle=WHITE;x.lineWidth=7;x.beginPath();x.moveTo(-300,-40);x.lineTo(320,-40);x.quadraticCurveTo(300,40,230,70);x.lineTo(-240,70);x.quadraticCurveTo(-290,40,-300,-40);x.closePath();x.fill();x.stroke();
  line(-280,-5,300,-5,GOLD,6);for(let i=0;i<7;i++)circ(-200+i*70,20,9,'#14224a');
  // Masten + Segel
  for(const [mx,h,w] of [[-150,330,150],[40,400,180],[210,280,120]]){line(mx,-40,mx,-40-h,WHITE,8);
    for(let j=0;j<2;j++){const sy=-40-h+30+j*h*0.45,sh=h*0.38;x.fillStyle=o.sail||'#F1EAD8';x.beginPath();x.moveTo(mx-w/2,sy);x.lineTo(mx+w/2,sy);x.quadraticCurveTo(mx+w/2+20,sy+sh/2,mx+w/2*0.9,sy+sh);x.lineTo(mx-w/2*0.9,sy+sh);x.quadraticCurveTo(mx-w/2+20,sy+sh/2,mx-w/2,sy);x.closePath();x.fill();x.strokeStyle='rgba(20,34,74,0.5)';x.lineWidth=4;x.stroke();}}
  x.fillStyle=o.flag||RED;x.beginPath();x.moveTo(40,-440);x.lineTo(110,-425);x.lineTo(40,-410);x.closePath();x.fill();
  line(320,-40,420,-110,WHITE,6);x.restore();}
function rowboat(X,Y,s,rot=0){x.save();x.translate(X,Y);x.rotate(rot);x.scale(s,s);x.fillStyle=WOOD;x.strokeStyle=WHITE;x.lineWidth=6;x.beginPath();x.moveTo(-200,-20);x.lineTo(200,-20);x.lineTo(150,30);x.lineTo(-150,30);x.closePath();x.fill();x.stroke();x.restore();}
function quay(y=GROUND){x.fillStyle='#3d4352';x.fillRect(-100,y,W+200,H-y+100);for(let i=0;i<14;i++)for(let j=0;j<3;j++){x.strokeStyle='rgba(0,0,0,0.35)';x.lineWidth=3;x.strokeRect(-60+i*150+(j%2)*75,y+j*60,150,60);}line(-100,y,W+100,y,WHITE,6);}
function bollard(X,Y){rr(X-18,Y-50,36,50,8);x.fillStyle='#2a2f3a';x.fill();x.strokeStyle=WHITE;x.lineWidth=4;x.stroke();}
function houses(y,a=1,warm=1){x.save();x.globalAlpha*=a;const B=[[40,230,'#c9925a'],[170,300,'#d9a86a'],[300,200,'#b97a4a'],[420,270,'#e0b47a'],[1480,250,'#d9a86a'],[1600,320,'#c9925a'],[1730,210,'#e0b47a']];
  for(const [bx,h,c] of B){x.fillStyle=c;x.fillRect(bx,y-h,120,h);x.fillStyle='#8a3a2a';x.beginPath();x.moveTo(bx-10,y-h);x.lineTo(bx+60,y-h-50);x.lineTo(bx+130,y-h);x.closePath();x.fill();
    for(let r=0;r<h/70-1;r++)for(let c2=0;c2<2;c2++){x.fillStyle=warm?'rgba(30,40,70,0.75)':'rgba(245,184,61,0.8)';x.fillRect(bx+20+c2*50,y-h+30+r*70,28,36);}}x.restore();}
// ---------- Festung Château d'If ----------
function fortress(X,Y,s,o={}){x.save();x.translate(X,Y);x.scale(s,s);
  x.fillStyle='#3a3f4c';x.strokeStyle='rgba(244,246,250,0.7)';x.lineWidth=5;x.beginPath();x.moveTo(-420,40);x.lineTo(-330,-40);x.lineTo(-200,-70);x.lineTo(220,-75);x.lineTo(350,-30);x.lineTo(430,40);x.closePath();x.fill();x.stroke();
  const wall=o.col||'#9a8f7a';x.fillStyle=wall;x.fillRect(-260,-260,520,195);x.strokeStyle='rgba(20,20,30,0.6)';x.lineWidth=4;x.strokeRect(-260,-260,520,195);
  for(let i=0;i<9;i++){x.fillStyle=wall;x.fillRect(-260+i*62,-290,36,32);}
  for(const tx of [-260,260]){x.fillStyle='#8a806b';x.beginPath();x.rect(tx-70,-330,140,265);x.fill();x.strokeStyle='rgba(20,20,30,0.6)';x.stroke();for(let i=0;i<3;i++){x.fillStyle='#8a806b';x.fillRect(tx-70+i*52,-360,34,32);}}
  x.fillStyle='#857a66';x.fillRect(-90,-400,180,140);for(let i=0;i<4;i++)x.fillRect(-90+i*48,-428,30,30);
  const lit=o.lit||0;for(const [wx,wy] of [[-260,-250],[260,-250],[-120,-180],[0,-180],[120,-180],[-40,-360],[40,-360]]){rr(wx-10,wy-22,20,36,8);x.fillStyle=lit?`rgba(245,184,61,${0.5+0.4*lit})`:'#14182a';x.fill();}
  x.restore();}
// ---------- Zelle ----------
function cellBg(t,o={}){bg(0,CELL);x.save();for(let r=0;r<12;r++)for(let c=0;c<14;c++){const bx=c*150-((r%2)*75),by=110+r*72;x.fillStyle=`rgb(${48+((r*7+c*13)%14)},${50+((r*5+c*11)%12)},${62+((r*3+c*7)%12)})`;rr(bx+3,by+3,144,66,8);x.fill();}
  x.fillStyle='rgba(0,0,0,0.35)';x.fillRect(0,0,W,H);
  const wx=o.winX||1400,wy=180;if(o.win!==false){rr(wx-90,wy,180,150,10);x.fillStyle='#0c1532';x.fill();for(let i=1;i<4;i++)line(wx-90+i*45,wy,wx-90+i*45,wy+150,'#9aa0ae',9);
    const g=x.createLinearGradient(wx,wy,wx-300,GROUND);g.addColorStop(0,'rgba(180,200,255,0.22)');g.addColorStop(1,'rgba(180,200,255,0)');x.fillStyle=g;x.beginPath();x.moveTo(wx-90,wy+150);x.lineTo(wx+90,wy+150);x.lineTo(wx-150,GROUND);x.lineTo(wx-560,GROUND);x.closePath();x.fill();}
  x.fillStyle='#1a1820';x.fillRect(0,GROUND,W,H-GROUND);line(0,GROUND,W,GROUND,'rgba(244,246,250,0.6)',5);x.restore();}
function tally(X,Y,n,col='rgba(244,246,250,0.8)'){for(let i=0;i<n;i++){const g=Math.floor(i/5),j=i%5,gx=X+(g%8)*70,gy=Y+Math.floor(g/8)*80;if(j<4)line(gx+j*12,gy,gx+j*12,gy+50,col,4);else line(gx-6,gy+40,gx+46,gy+10,col,4);}}
function hole(X,Y,r,k=1){if(k<=0)return;x.save();x.translate(X,Y);x.scale(k,k);x.fillStyle='#050408';x.beginPath();for(let i=0;i<14;i++){const a=i/14*Math.PI*2,rr2=r*(0.85+0.25*rnd(i));x.lineTo(Math.cos(a)*rr2,Math.sin(a)*rr2*0.8);}x.closePath();x.fill();x.strokeStyle='rgba(244,246,250,0.4)';x.lineWidth=4;x.stroke();x.restore();}
function bed(X,Y,w=360){rr(X-w/2,Y-70,w,50,10);x.fillStyle='#5a4a3a';x.fill();rr(X-w/2+10,Y-95,w-20,30,10);x.fillStyle='#b8ad94';x.fill();line(X-w/2+10,Y-20,X-w/2+10,Y,'#5a4a3a',10);line(X+w/2-10,Y-20,X+w/2-10,Y,'#5a4a3a',10);}
function sack(X,Y,s,rot=0,wig=0){x.save();x.translate(X,Y);x.rotate(rot+Math.sin(TT*14)*0.03*wig);x.scale(s,s);x.fillStyle='#a8875a';x.strokeStyle='#5a4020';x.lineWidth=5;x.beginPath();x.moveTo(-60,-180);x.quadraticCurveTo(-90,-60,-70,20);x.quadraticCurveTo(0,45,70,20);x.quadraticCurveTo(90,-60,60,-180);x.quadraticCurveTo(0,-200,-60,-180);x.closePath();x.fill();x.stroke();
  line(-55,-160,55,-160,'#5a4020',6);for(let i=0;i<6;i++)line(-4,-150+i*28,4,-138+i*28,'#5a4020',3);x.restore();}
function ball(X,Y,r=34){circ(X,Y,r,'#1a1c24','rgba(244,246,250,0.7)',4);circ(X-r*0.35,Y-r*0.35,r*0.2,'rgba(255,255,255,0.25)');}
function chain(a,b,c2,d){const n=8;for(let i=0;i<n;i++){const X=lerp(a,c2,i/n),Y=lerp(b,d,i/n);x.strokeStyle='#9aa0ae';x.lineWidth=4;x.beginPath();x.ellipse(X,Y,9,6,Math.atan2(d-b,c2-a),0,7);x.stroke();}}
// ---------- Briefe, Kerzen, Feuer ----------
function letter(X,Y,w,o={}){const h=w*1.25;x.save();x.translate(X,Y);x.rotate(o.rot||0);rr(-w/2,-h/2,w,h,8);x.fillStyle=PAPER;x.fill();x.strokeStyle='#b8a47a';x.lineWidth=4;x.stroke();
  const L=o.lines||[];if(L.length)L.forEach((l,i)=>txt(l,0,-h*0.32+i*w*0.13,w*0.075,'#3a2a14',900));else for(let i=0;i<6;i++)line(-w*0.34,-h*0.3+i*h*0.11,w*(0.34-0.12*(i%2)),-h*0.3+i*h*0.11,'#8a7a5a',4);
  if(o.seal!==false){circ(w*0.25,h*0.36,w*0.1,'#a3242e');circ(w*0.25,h*0.36,w*0.06,'#c23a44');}x.restore();}
function flame(X,Y,s,t,a=1){x.save();x.globalAlpha*=a;for(let i=0;i<3;i++){const k=1-i*0.28,f=Math.sin(t*18+i*2)*6*s;x.fillStyle=['#E5484D','#F2913D','#F5D76E'][i];x.beginPath();x.moveTo(X-30*s*k,Y);x.quadraticCurveTo(X-34*s*k+f,Y-50*s*k,X+f*1.5,Y-95*s*k);x.quadraticCurveTo(X+34*s*k+f,Y-50*s*k,X+30*s*k,Y);x.closePath();x.fill();}x.restore();}
function candle(X,Y,s,t){rr(X-14*s,Y-80*s,28*s,80*s,4);x.fillStyle='#EFE2C4';x.fill();line(X,Y-80*s,X,Y-92*s,'#333',3);flame(X,Y-88*s,0.35*s,t);const g=x.createRadialGradient(X,Y-100*s,5,X,Y-100*s,220*s);g.addColorStop(0,'rgba(245,184,61,0.28)');g.addColorStop(1,'rgba(245,184,61,0)');x.fillStyle=g;x.fillRect(X-230*s,Y-330*s,460*s,460*s);}
function bottleW(X,Y,s,rot=0){x.save();x.translate(X,Y);x.rotate(rot);x.scale(s,s);rr(-14,-30,28,60,8);x.fillStyle='#2F6B48';x.fill();rr(-6,-52,12,24,4);x.fill();rr(-10,-8,20,16,3);x.fillStyle=PAPER;x.fill();x.restore();}
function mug(X,Y,s){rr(X-20*s,Y-45*s,40*s,45*s,6);x.fillStyle='#b8ad94';x.fill();x.strokeStyle='#6b5a44';x.lineWidth=4;x.beginPath();x.arc(X+22*s,Y-22*s,12*s,-1.4,1.4);x.stroke();}
function table(X,Y,w){rr(X-w/2,Y-180,w,24,6);x.fillStyle=WOOD;x.fill();x.strokeStyle=WHITE;x.lineWidth=4;x.stroke();line(X-w/2+30,Y-156,X-w/2+30,Y,WOOD,12);line(X+w/2-30,Y-156,X+w/2-30,Y,WOOD,12);}
function bicorne(X,Y,s,col='#0a0d18'){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle=col;x.beginPath();x.moveTo(-110,20);x.quadraticCurveTo(-60,-70,0,-75);x.quadraticCurveTo(60,-70,110,20);x.quadraticCurveTo(0,0,-110,20);x.closePath();x.fill();x.strokeStyle=GOLD;x.lineWidth=6;x.stroke();
  circ(30,-30,14,'#2E5AA8');circ(30,-30,9,WHITE);circ(30,-30,5,RED);x.restore();}
// ---------- Schatz ----------
function chest(X,Y,s,open=0,t=0){x.save();x.translate(X,Y);x.scale(s,s);
  if(open>0){const g=x.createRadialGradient(0,-80,10,0,-80,330);g.addColorStop(0,`rgba(245,200,80,${0.6*open})`);g.addColorStop(1,'rgba(245,200,80,0)');x.fillStyle=g;x.fillRect(-340,-410,680,560);
    for(let i=0;i<9;i++){const a=t*1.5+i*0.7;circ(-90+i*22,-62-Math.abs(Math.sin(i*1.7))*24,14,GOLD,'#B8862A',3);}
    for(let i=0;i<5;i++){const rx=-140+i*70+Math.sin(t*2+i)*4,ry=-180-((i*37)%60);x.save();x.globalAlpha*=open*(0.5+0.5*Math.sin(t*6+i));x.fillStyle=WHITE;x.beginPath();x.moveTo(rx,ry-14);x.lineTo(rx+4,ry);x.lineTo(rx,ry+14);x.lineTo(rx-4,ry);x.closePath();x.fill();x.beginPath();x.moveTo(rx-14,ry);x.lineTo(rx,ry+4);x.lineTo(rx+14,ry);x.lineTo(rx,ry-4);x.closePath();x.fill();x.restore();}
    gem(-60,-80,14,'#3FBFB0');gem(70,-75,16,RED);gem(5,-95,12,'#5B9BE6');}
  rr(-150,-70,300,140,14);x.fillStyle=WOOD;x.fill();x.strokeStyle=WHITE;x.lineWidth=6;x.stroke();line(-150,-20,150,-20,GOLD,8);line(-100,-70,-100,70,GOLD,8);line(100,-70,100,70,GOLD,8);rr(-20,-40,40,44,6);x.fillStyle=GOLD;x.fill();
  x.save();x.translate(0,-70);x.rotate(-open*1.1);x.translate(0,70);x.beginPath();x.moveTo(-150,-70);x.quadraticCurveTo(0,-160,150,-70);x.closePath();x.fillStyle='#7d5030';x.fill();x.strokeStyle=WHITE;x.lineWidth=6;x.stroke();x.restore();x.restore();}
function gem(X,Y,r,col){x.fillStyle=col;x.beginPath();x.moveTo(X,Y-r);x.lineTo(X+r,Y);x.lineTo(X,Y+r*1.2);x.lineTo(X-r,Y);x.closePath();x.fill();x.strokeStyle=WHITE;x.lineWidth=2;x.stroke();}
function coin(X,Y,r=22){circ(X,Y,r,GOLD,'#B8862A',4);txt('F',X,Y+1,r*0.9,'#8a5a1a',900);}
function coinRain(t,t0,n=30,a=1){if(t<t0)return;for(let i=0;i<n;i++){const sp=300+rnd(i)*300,y0=-60-rnd(i+3)*500;const Y=y0+(t-t0)*sp;if(Y>H+40)continue;x.save();x.globalAlpha*=a;coin(rnd(i+7)*W,Y,16+rnd(i+1)*10);x.restore();}}
function moneyBag(X,Y,s,lab,col=GOLD){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle='#b8925a';x.strokeStyle=WHITE;x.lineWidth=5;x.beginPath();x.moveTo(-30,-90);x.quadraticCurveTo(-100,-40,-90,20);x.quadraticCurveTo(0,60,90,20);x.quadraticCurveTo(100,-40,30,-90);x.closePath();x.fill();x.stroke();line(-34,-92,34,-92,'#5a4020',8);
  txt(lab||'₣',0,-5,lab?34:60,'#5a3a10',900);x.restore();}
function islandBig(X,Y,s,o={}){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle='#c9b27a';x.beginPath();x.ellipse(0,10,520,70,0,Math.PI,0);x.fill();x.fillStyle='#6b6255';x.beginPath();x.moveTo(-420,10);x.lineTo(-250,-170);x.lineTo(-120,-120);x.lineTo(30,-260);x.lineTo(200,-140);x.lineTo(330,-170);x.lineTo(450,10);x.closePath();x.fill();x.strokeStyle='rgba(244,246,250,0.7)';x.lineWidth=5;x.stroke();
  for(const [px,py] of [[-330,-20],[360,-30]]){line(px,py,px+10,py-120,'#7a5a3a',10);for(let i=0;i<5;i++){const a=-Math.PI/2+(i-2)*0.55;x.strokeStyle='#2E8B57';x.lineWidth=12;x.beginPath();x.moveTo(px+10,py-120);x.quadraticCurveTo(px+10+Math.cos(a)*50,py-150+Math.sin(a)*20,px+10+Math.cos(a)*90,py-110+Math.sin(a)*50);x.stroke();}}x.restore();}
// ---------- Karte Mittelmeer ----------
function medMap(t,o={}){x.save();x.fillStyle=SEA2;x.fillRect(0,0,W,H);for(let i=0;i<20;i++){x.strokeStyle='rgba(255,255,255,0.05)';x.lineWidth=2;x.beginPath();x.moveTo(0,120+i*50);x.lineTo(W,120+i*50);x.stroke();}
  x.fillStyle='#3a5a44';x.strokeStyle='rgba(244,246,250,0.75)';x.lineWidth=5;
  x.beginPath();x.moveTo(0,110);x.lineTo(1100,110);x.lineTo(1150,260);x.lineTo(1080,330);x.lineTo(960,360);x.lineTo(820,420);x.lineTo(640,430);x.lineTo(520,470);x.lineTo(360,520);x.lineTo(250,600);x.lineTo(120,640);x.lineTo(0,700);x.closePath();x.fill();x.stroke();
  x.beginPath();x.moveTo(1100,110);x.lineTo(W,110);x.lineTo(W,600);x.lineTo(1780,640);x.lineTo(1700,560);x.lineTo(1560,470);x.lineTo(1420,400);x.lineTo(1300,330);x.lineTo(1150,260);x.closePath();x.fill();x.stroke();
  x.beginPath();x.ellipse(1060,620,60,150,0.1,0,7);x.fill();x.stroke();x.beginPath();x.ellipse(1040,860,70,120,0.05,0,7);x.fill();x.stroke();
  txt('FRANKREICH',520,250,44,'rgba(244,246,250,0.55)',900);txt('ITALIEN',1500,280,44,'rgba(244,246,250,0.55)',900);txt('MITTELMEER',600,880,40,'rgba(156,200,240,0.4)',900);x.restore();}
const PLACES={marseille:[640,440],if:[650,500],elba:[1250,470],mc:[1270,610],paris:[620,140],rom:[1560,470]};
function placeDot(key,lab,t,at,col=YEL){const [X,Y]=PLACES[key];const a=popA(t,at);if(a.a<=0)return;x.save();x.globalAlpha*=a.a;circ(X,Y,14*a.sc,col);circ(X,Y,26+8*Math.sin(TT*4),null,col,3);
  if(key==='elba'||key==='mc'){x.fillStyle='#6b6255';x.beginPath();x.ellipse(X,Y,26,14,0.3,0,7);x.fill();circ(X,Y,10,col);}txt(lab,X+(key==='if'?-40:0),Y+(key==='marseille'?-46:52),32,WHITE,900,key==='if'?'right':'center');x.restore();}
function route(P,k,col=YEL){if(k<=0)return;x.save();x.setLineDash([18,14]);polyDraw(P,k,col,6);x.setLineDash([]);x.restore();}
// ---------- Paris, Ball, Gericht ----------
function parisSky(y,a=1){x.save();x.globalAlpha*=a;x.fillStyle='#1a2040';const B=[[0,200],[120,260],[260,180],[1500,230],[1640,280],[1780,200]];for(const [bx,h] of B){x.fillRect(bx,y-h,140,h);x.fillStyle='rgba(245,184,61,0.65)';for(let r=0;r<h/60-1;r++)for(let c=0;c<3;c++)if((r+c+bx/20)%3)x.fillRect(bx+18+c*40,y-h+24+r*60,16,26);x.fillStyle='#1a2040';}
  // Kathedrale mit zwei Türmen
  x.fillRect(560,y-300,90,300);x.fillRect(800,y-300,90,300);x.fillRect(560,y-200,330,200);circ(725,y-130,44,'rgba(245,184,61,0.5)');
  // Kuppelbau
  x.fillRect(1180,y-180,240,180);x.beginPath();x.arc(1300,y-180,90,Math.PI,0);x.fill();x.fillRect(1290,y-300,20,40);x.restore();}
function chandelier(X,Y,s,t){x.save();x.translate(X,Y);x.scale(s,s);line(0,-200,0,-40,GOLD,5);x.strokeStyle=GOLD;x.lineWidth=6;x.beginPath();x.ellipse(0,0,150,40,0,0,Math.PI);x.stroke();
  for(let i=0;i<6;i++){const cx=-140+i*56,cy=Math.sin(i/5*Math.PI)*38;line(cx,cy,cx,cy-30,GOLD,4);flame(cx,cy-30,0.22,t+i);}const g=x.createRadialGradient(0,0,10,0,0,320);g.addColorStop(0,'rgba(245,200,100,0.25)');g.addColorStop(1,'rgba(245,200,100,0)');x.fillStyle=g;x.fillRect(-330,-330,660,660);x.restore();}
function crowd(Y,n,s,t,a=0.6,col='#0a0f1e'){x.save();x.globalAlpha*=a;for(let i=0;i<n;i++){const X=(i+0.5)*W/n+Math.sin(i*3)*20,h=(1+0.15*rnd(i))*s,bob=Math.sin(t*2+i)*3;x.fillStyle=col;circ(X,Y-200*h+bob,40*h,col);x.beginPath();x.ellipse(X,Y-60*h+bob,70*h,110*h,0,Math.PI,0);x.fill();x.fillRect(X-70*h,Y-62*h+bob,140*h,70*h);}x.restore();}
function bench(X,Y,w=700){rr(X-w/2,Y-260,w,260,14);x.fillStyle='#4a2f1c';x.fill();x.strokeStyle=WHITE;x.lineWidth=6;x.stroke();for(let i=0;i<4;i++){rr(X-w/2+30+i*(w-60)/4,Y-220,(w-60)/4-20,180,8);x.strokeStyle='rgba(244,246,250,0.25)';x.lineWidth=3;x.stroke();}}
function scales(X,Y,s,tilt=0){x.save();x.translate(X,Y);x.scale(s,s);x.strokeStyle=GOLD;x.fillStyle=GOLD;x.lineWidth=6;line(0,0,0,-160,GOLD,8);x.save();x.translate(0,-160);x.rotate(tilt);line(-110,0,110,0,GOLD,8);for(const sx of [-110,110]){line(sx,0,sx-30,70,GOLD,3);line(sx,0,sx+30,70,GOLD,3);x.beginPath();x.ellipse(sx,72,40,10,0,0,Math.PI);x.fill();}x.restore();rr(-50,-6,100,14,6);x.fill();x.restore();}
// ---------- Sonstiges ----------
function vial(X,Y,s,col='#3FBF7F'){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle='rgba(200,220,255,0.25)';x.strokeStyle=WHITE;x.lineWidth=5;x.beginPath();x.moveTo(-14,-80);x.lineTo(-14,-50);x.quadraticCurveTo(-55,-30,-50,15);x.quadraticCurveTo(-45,50,0,50);x.quadraticCurveTo(45,50,50,15);x.quadraticCurveTo(55,-30,14,-50);x.lineTo(14,-80);x.closePath();x.fill();x.stroke();
  x.fillStyle=col;x.beginPath();x.moveTo(-50,0);x.quadraticCurveTo(-45,48,0,48);x.quadraticCurveTo(45,48,50,0);x.closePath();x.fill();rr(-18,-98,36,20,6);x.fillStyle=WOOD;x.fill();skull(0,-15,0.45);x.restore();}
function skull(X,Y,s){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle=WHITE;x.beginPath();x.arc(0,-6,36,Math.PI,0);x.lineTo(30,22);x.lineTo(-30,22);x.closePath();x.fill();rr(-18,18,36,18,4);x.fill();circ(-13,0,9,'#14224a');circ(13,0,9,'#14224a');x.restore();}
function crossG(X,Y,s,col='rgba(244,246,250,0.85)'){x.save();x.translate(X,Y);x.scale(s,s);rr(-12,-150,24,150,4);x.fillStyle=col;x.fill();rr(-55,-120,110,22,4);x.fill();x.fillStyle='#3a3226';x.beginPath();x.ellipse(0,0,110,22,0,Math.PI,0);x.fill();x.restore();}
function bread(X,Y,s){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle='#c98a3a';x.beginPath();x.ellipse(0,0,110,50,0,0,7);x.fill();x.strokeStyle='#7a4a1a';x.lineWidth=5;x.stroke();for(let i=0;i<3;i++){x.beginPath();x.moveTo(-50+i*45,-30);x.lineTo(-30+i*45,20);x.stroke();}x.restore();}
function telegraph(X,Y,s,ang=0){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle='#6b5a44';x.beginPath();x.moveTo(-80,0);x.lineTo(-55,-300);x.lineTo(55,-300);x.lineTo(80,0);x.closePath();x.fill();x.strokeStyle=WHITE;x.lineWidth=5;x.stroke();rr(-25,-90,50,90,6);x.fillStyle='#2a2018';x.fill();
  line(0,-300,0,-470,WHITE,10);x.save();x.translate(0,-440);x.rotate(ang);rr(-150,-12,300,24,6);x.fillStyle='#1a1c24';x.fill();x.strokeStyle=WHITE;x.lineWidth=4;x.stroke();
  for(const sx of [-150,150]){x.save();x.translate(sx,0);x.rotate(Math.sin(ang*3+sx)*1.2);rr(-8,-80,16,80,4);x.fillStyle='#1a1c24';x.fill();x.stroke();x.restore();}x.restore();x.restore();}
function chartDown(X,Y,w,h,k,col=RED){rr(X-w/2,Y-h/2,w,h,20);x.fillStyle=DARK;x.fill();x.strokeStyle=WHITE;x.lineWidth=5;x.stroke();
  const P=[];for(let i=0;i<=20;i++){const u=i/20;P.push([X-w/2+40+u*(w-80),Y-h/2+50+(h-100)*(u<0.35?0.1*Math.sin(u*30):Math.pow((u-0.35)/0.65,0.7))*(i%3===1?0.96:1)]);}polyDraw(P,k,col,8);}
function puppetStrings(hx,hy,targets,k,t){if(k<=0)return;for(const [X,Y] of targets){const ex=lerp(hx,X,k),ey=lerp(hy,Y,k);x.strokeStyle='rgba(244,246,250,0.75)';x.lineWidth=3;x.beginPath();x.moveTo(hx,hy);x.quadraticCurveTo((hx+ex)/2,Math.min(hy,ey)-60+Math.sin(t*2+X)*10,ex,ey);x.stroke();}}
function knife(X,Y,s,rot=0){x.save();x.translate(X,Y);x.rotate(rot);x.scale(s,s);rr(-60,-8,40,16,4);x.fillStyle=WOOD;x.fill();x.fillStyle='#d8dce6';x.beginPath();x.moveTo(-20,-10);x.lineTo(60,-4);x.lineTo(70,0);x.lineTo(-20,10);x.closePath();x.fill();x.restore();}
function bubbles(X,Y,t,n=10,a=1){for(let i=0;i<n;i++){const ph=(t*0.6+rnd(i))%1;x.save();x.globalAlpha*=a*(1-ph);circ(X+Math.sin(t*3+i)*30+(rnd(i+2)-0.5)*80,Y-ph*500,6+rnd(i)*10,null,'rgba(200,230,255,0.8)',3);x.restore();}}
function bookC(X,Y,s,open=0){x.save();x.translate(X,Y);x.scale(s,s);rr(-170,-230,340,460,14);x.fillStyle='#5a1a24';x.fill();x.strokeStyle=GOLD;x.lineWidth=6;x.stroke();rr(-140,-200,280,400,10);x.strokeStyle='rgba(242,193,78,0.6)';x.lineWidth=3;x.stroke();
  txt('DER GRAF',0,-110,40,GOLD,900);txt('VON',0,-60,28,GOLD,800);txt('MONTE',0,-10,52,GOLD,900);txt('CHRISTO',0,45,52,GOLD,900);line(-80,100,80,100,GOLD,3);txt('A. DUMAS',0,140,26,GOLD,800);x.restore();}
function rings(X,Y,s){x.save();x.strokeStyle=GOLD;x.lineWidth=10*s;x.beginPath();x.arc(X-25*s,Y,40*s,0,7);x.stroke();x.beginPath();x.arc(X+25*s,Y,40*s,0,7);x.stroke();x.restore();}
function bulb(X,Y,s,a=1){if(a<=0)return;x.save();x.globalAlpha*=a;const g=x.createRadialGradient(X,Y,5,X,Y,120*s);g.addColorStop(0,'rgba(245,214,110,0.6)');g.addColorStop(1,'rgba(245,214,110,0)');x.fillStyle=g;x.fillRect(X-130*s,Y-130*s,260*s,260*s);circ(X,Y,40*s,'#F5D76E',WHITE,4);rr(X-18*s,Y+34*s,36*s,26*s,4);x.fillStyle='#9aa0ae';x.fill();x.restore();}
function silh(X,Y,s,a=1,eyes=0){x.save();x.globalAlpha*=a;x.fillStyle='#05070f';circ(X,Y-335*s,52*s,'#05070f');x.beginPath();x.moveTo(X-70*s,Y);x.lineTo(X-60*s,Y-250*s);x.quadraticCurveTo(X,Y-300*s,X+60*s,Y-250*s);x.lineTo(X+70*s,Y);x.closePath();x.fill();
  if(eyes>0){circ(X-18*s,Y-340*s,7*s,`rgba(229,72,77,${eyes})`);circ(X+18*s,Y-340*s,7*s,`rgba(229,72,77,${eyes})`);}x.restore();}
function dark(a){if(a<=0)return;x.save();x.globalAlpha=a;x.fillStyle='#03040a';x.fillRect(-200,-200,W+400,H+400);x.restore();}
function card(X,Y,w,h,col=YEL,a=1,sc=1){if(a<=0)return false;x.save();x.globalAlpha*=a;x.translate(X,Y);x.scale(sc,sc);rr(-w/2,-h/2,w,h,28);x.fillStyle='#101a36';x.fill();x.strokeStyle=col;x.lineWidth=6;x.stroke();return true;}
function sepia(a){if(a<=0)return;x.save();x.globalAlpha=a*0.35;x.fillStyle='#8a5a2a';x.fillRect(-200,-200,W+400,H+400);x.restore();}
function vign(a=0.6){const r=x.createRadialGradient(W/2,H/2,300,W/2,H/2,1100);r.addColorStop(0,'rgba(0,0,0,0)');r.addColorStop(1,`rgba(0,0,0,${a})`);x.fillStyle=r;x.fillRect(0,0,W,H);}
function shake(t,at,dur=0.5,amp=12){if(t<at||t>at+dur)return;const k=1-(t-at)/dur;x.translate(Math.sin(t*90)*amp*k,Math.cos(t*70)*amp*k);}
