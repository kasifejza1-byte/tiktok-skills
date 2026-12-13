// Teaser-Szenen (Cold Open): Hook + Titelkarte. Überschreibt Kopfzeile/Banner.
function headerBar(t){x.save();txt('@alltagstechnik',W-50,43,24,'#6D7894',700,'right');x.restore();}
function chapterBanner(t){}
function tHook(t){const sg=q('schiefgeht');const fl=t>sg?Math.max(0,1-(t-sg)*3):0;
  bg(0.35*p(t,sg-0.3,sg+0.2),{top:'#05081a',mid:'#0e1838',bot:'#0a1230',stars:false});
  CLOUDCOL='#1a2752';cloudLayer(t,520,260,1.6,0.9,1,5);
  const sh=p(t,0.8,sg)*6;planeSide(W/2+Math.sin(t*37)*sh,520+Math.sin(t*23)*sh*1.4+Math.sin(t*1.4)*12,1.05,{eng:1,win:0.4,rot:Math.sin(t*9)*0.02*p(t,0.8,sg)});
  cloudLayer(t,900,820,2.0,0.95,4,4);CLOUDCOL='#22346a';
  if(t>sg-0.1&&t<sg+0.25)bolt(1500,250,2.2,YEL,1);
  if(fl>0){x.fillStyle=`rgba(255,255,255,${0.55*fl})`;x.fillRect(0,0,W,H);}
  bigTxt('?',1600,560,t,sg,RED,260);}
function tTitle(t){const c0=q('warum ein absturz'),c1=q('unmöglich'),c2=q('zeige ich dir');
  bg(0,{stars:true});cloudLayer(t,120,780,1.3,0.7,2,5);
  const k=eio(p(t,c0-0.4,c0+2.2));planeSide(lerp(-300,W/2,k),780-40*k+Math.sin(t*1.5)*8,0.75,{eng:1,win:0.4,rot:-0.06*(1-k)});
  bigTxt('FLUGANGST?',W/2,250,t,c0,YEL,150);
  title('Warum ein Absturz fast unmöglich ist',400,t,c1-0.2,WHITE,64);
  pp('EINFACH ERKLÄRT',W/2,490,t,c2,TEAL,34);}
const SCENELIST=[[0,tHook],['warum ein absturz',tTitle]];
{const sw=window.setWords;window.setWords=w=>{sw(w);SC[1].s=3.5;};}
