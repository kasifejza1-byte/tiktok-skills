function headerBar(){} function chapterBanner(){} function caption(){}
function outlined(s,X,Y,size,fill,rot=0,al='center'){x.save();x.translate(X,Y);x.rotate(rot);x.font=`900 ${size}px Inter`;x.textAlign=al;x.textBaseline='middle';x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=30;x.shadowOffsetY=10;x.lineJoin='round';x.lineWidth=size*0.16;x.strokeStyle='#060a18';x.strokeText(s,0,0);x.shadowColor='transparent';x.fillStyle=fill;x.fillText(s,0,0);x.restore();}
function thumb(t){TT=0.3;bgBP();
  const g=x.createRadialGradient(1330,560,50,1330,560,800);g.addColorStop(0,'rgba(242,145,61,0.45)');g.addColorStop(1,'rgba(242,145,61,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
  const cr=2*Math.PI+0.1-Math.PI/6;vPair(1350,1000,1.45,cr,{flow:false});
  outlined('V12',60,250,330,YEL,-0.03,'left');outlined('SO FUNKTIONIERT',60,500,96,WHITE,-0.03,'left');outlined("ER WIRKLICH",60,610,96,WHITE,-0.03,'left');
  x.save();x.translate(370,820);x.rotate(-0.03);rr(-320,-75,640,150,40);x.fillStyle=GREEN;x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=30;x.fill();x.shadowColor='transparent';x.lineWidth=10;x.strokeStyle='#060a18';x.stroke();x.font='900 76px Inter';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#08130c';x.fillText('12 ZYLINDER',0,6);x.restore();vign(0.45);}
{const sw=window.setWords;window.setWords=w=>{WORDS=w;CUE.clear();SC=[{s:0,f:thumb}];CHUNKS=[];};}
