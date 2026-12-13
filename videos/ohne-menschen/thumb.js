function headerBar(){} function chapterBanner(){} function caption(){}
function outlined(s,X,Y,size,fill,rot=0){x.save();x.translate(X,Y);x.rotate(rot);x.font=`900 ${size}px Inter`;x.textAlign='center';x.textBaseline='middle';x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=30;x.shadowOffsetY=10;x.lineJoin='round';x.lineWidth=size*0.16;x.strokeStyle='#060a18';x.strokeText(s,0,0);x.shadowColor='transparent';x.fillStyle=fill;x.fillText(s,0,0);x.restore();}
function thumb(t){TT=0.3;bg(0,{top:'#e07a3a',mid:'#c25a4a',bot:'#4a2a4a',stars:false});
  const g=x.createRadialGradient(1500,700,50,1500,700,900);g.addColorStop(0,'rgba(255,200,120,0.5)');g.addColorStop(1,'rgba(255,200,120,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
  for(let i=0;i<6;i++)tower2(120+i*300,1000,230,420+((i*97)%300),{lit:0,green:0.9,broken:0.45,rust:0.4,seed:i+90,col:'#3a2f4a'});
  x.fillStyle='#2E6B48';x.fillRect(0,960,W,200);for(let i=0;i<12;i++)tree(60+i*170,1000,0.7+0.3*rnd(i),i%3?'round':'birch',1);
  deer(1500,1040,1.3,{t:0});wolf(420,1060,1.1,{t:0});
  outlined('ALLE MENSCHEN',W/2,250,170,WHITE,-0.03);outlined('WEG.',W/2,450,230,RED,-0.03);
  x.save();x.translate(W/2,640);x.rotate(-0.03);rr(-430,-80,860,160,40);x.fillStyle=YEL;x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=30;x.fill();x.shadowColor='transparent';x.lineWidth=10;x.strokeStyle='#060a18';x.stroke();x.font='900 84px Inter';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#14224a';x.fillText('WAS BLEIBT?',0,6);x.restore();}
const SCENELIST=[[0,thumb]];
{const sw=window.setWords;window.setWords=w=>{WORDS=w;CUE.clear();SC=[{s:0,f:thumb}];CHUNKS=[];};}
