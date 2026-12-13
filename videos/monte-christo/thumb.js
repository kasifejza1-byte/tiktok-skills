function headerBar(){} function chapterBanner(){} function caption(){}
function outlined(s,X,Y,size,fill,rot=0,al='center'){x.save();x.translate(X,Y);x.rotate(rot);x.font=`900 ${size}px Inter`;x.textAlign=al;x.textBaseline='middle';x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=30;x.shadowOffsetY=10;x.lineJoin='round';x.lineWidth=size*0.16;x.strokeStyle='#060a18';x.strokeText(s,0,0);x.shadowColor='transparent';x.fillStyle=fill;x.fillText(s,0,0);x.restore();}
function thumb(t){TT=0.3;bg(0,NIGHT);circ(1700,170,80,'#E9EEF7');
  const g=x.createRadialGradient(1450,620,50,1450,620,800);g.addColorStop(0,'rgba(229,72,77,0.45)');g.addColorStop(1,'rgba(229,72,77,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
  sea(880,0.5,1,SEA2);fortress(520,1010,0.62,{lit:0.6});
  x.save();x.translate(1440,1180);x.scale(2.1,2.1);x.translate(-1440,-1180);person('graf',1440,1180,1,{mood:'angry'});x.restore();
  for(let i=0;i<14;i++)coin(1000+rnd(i)*900,300+rnd(i+5)*650,22);
  outlined('14 JAHRE',60,190,170,WHITE,-0.03,'left');outlined('UNSCHULDIG',60,380,170,RED,-0.03,'left');
  x.save();x.translate(470,580);x.rotate(-0.03);rr(-410,-80,820,160,40);x.fillStyle=GREEN;x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=30;x.fill();x.shadowColor='transparent';x.lineWidth=10;x.strokeStyle='#060a18';x.stroke();x.font='900 92px Inter';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#08130c';x.fillText('DANN: RACHE',0,6);x.restore();vign(0.5);}
const SCENELIST=[[0,thumb]];
{const sw=window.setWords;window.setWords=w=>{WORDS=w;CUE.clear();SC=[{s:0,f:thumb}];CHUNKS=[];};}
