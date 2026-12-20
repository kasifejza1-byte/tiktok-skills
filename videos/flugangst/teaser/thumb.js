function headerBar(){} function chapterBanner(){} function caption(){}
function outlined(s,X,Y,size,fill,rot=0){x.save();x.translate(X,Y);x.rotate(rot);x.font=`900 ${size}px Inter`;x.textAlign='center';x.textBaseline='middle';
  x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=30;x.shadowOffsetY=10;x.lineJoin='round';x.lineWidth=size*0.16;x.strokeStyle='#060a18';x.strokeText(s,0,0);x.shadowColor='transparent';x.fillStyle=fill;x.fillText(s,0,0);x.restore();}
function thumb(t){TT=0.3;bg(0,{top:'#04060f',mid:'#101a3e',bot:'#0a1230',stars:false});
  // roter Sturm links
  const rg=x.createRadialGradient(450,620,50,450,620,900);rg.addColorStop(0,'rgba(200,40,50,0.55)');rg.addColorStop(1,'rgba(200,40,50,0)');x.fillStyle=rg;x.fillRect(0,0,W,H);
  CLOUDCOL='#1b2550';cloudLayer(0,0,160,1.7,0.95,2,6);
  bolt(760,380,2.4,YEL,1);bolt(160,170,1.6,YEL,0.9);
  // Flugzeug groß, schräg
  planeSide(1380,330,1.25,{eng:1,win:0.4,rot:-0.12});
  // Passagier mit Panik
  const st=sitter(330,1010,2.3,{mood:'shock',handL:[560,800],handR:[600,760],seatCol:'#2E5AA8'});
  sweat(st.head[0]+130,st.head[1]-60,0.2,1);sweat(st.head[0]-150,st.head[1]-40,0.55,1);
  // Text
  outlined('ABSTURZ?',1300,680,200,RED,-0.04);
  x.save();x.translate(1330,900);x.rotate(-0.04);rr(-480,-80,960,160,40);x.fillStyle='#1E9E62';x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=30;x.fill();x.shadowColor='transparent';x.lineWidth=10;x.strokeStyle='#060a18';x.stroke();
  x.font='900 84px Inter';x.textAlign='center';x.textBaseline='middle';x.fillStyle=WHITE;x.fillText('FAST UNMÖGLICH',0,6);x.restore();}
const SCENELIST=[[0,thumb]];
{const sw=window.setWords;window.setWords=w=>{WORDS=w;CUE.clear();SC=[{s:0,f:thumb}];CHUNKS=[];};}
