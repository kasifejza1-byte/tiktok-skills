// node render.js stills 1,5,9 | node render.js part <vonFrame> <bisFrame> <datei> | node render.js full  (4 Teile parallel)
const {chromium}=require('playwright');const fs=require('fs');const {spawn}=require('child_process');
const D=68.3,FPS=30,N=Math.round(D*FPS),dir=__dirname;const run=(c,a)=>new Promise((r,j)=>spawn(c,a,{stdio:'inherit'}).on('close',q=>q?j(new Error(c+' '+q)):r()));
async function page(){const b=await chromium.launch({args:['--allow-file-access-from-files','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
 p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,600));});await p.goto('file://'+dir+'/anim.html');await p.waitForFunction('window.ok',{timeout:60000});
 await p.evaluate(async w=>{await window.ready;setWords(w);},JSON.parse(fs.readFileSync(dir+'/words.json','utf8')));
 return {b,grab:async t=>Buffer.from((await p.evaluate(t=>{render(t);return document.getElementById('c').toDataURL('image/jpeg',.94);},t)).split(',')[1],'base64')};}
(async()=>{const [m,a,z,f]=process.argv.slice(2);
 if(m==='stills'){fs.mkdirSync(dir+'/prev',{recursive:true});const {b,grab}=await page();for(const t of a.split(',')){const q=Date.now();fs.writeFileSync(`${dir}/prev/f_${(+t).toFixed(2).padStart(6,'0')}.jpg`,await grab(+t));console.log(t,Date.now()-q,'ms');}await b.close();}
 else if(m==='part'){const {b,grab}=await page();const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','fast','-crf','19','-threads','1','-pix_fmt','yuv420p',f],{stdio:['pipe','inherit','inherit']});
  for(let i=+a;i<+z;i++){const buf=await grab(i/FPS);if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));if((i-a)%60===0)console.log(f.split('/').pop(),i-a,'/',z-a);}ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();}
 else{const P=16,J=4;fs.mkdirSync(dir+'/parts',{recursive:true});const L=[...Array(P)].map((_,i)=>[Math.round(N*i/P),Math.round(N*(i+1)/P),`${dir}/parts/p${String(i).padStart(2,'0')}.mp4`]);const q=[...L];
  await Promise.all([...Array(J)].map(async()=>{while(q.length){const l=q.shift();if(!fs.existsSync(l[2]+'.ok')){await run('node',[__filename,'part',...l.map(String)]);fs.writeFileSync(l[2]+'.ok','');}}}));
  fs.writeFileSync(dir+'/parts/list.txt',L.map(l=>`file '${l[2]}'`).join('\n'));await run('ffmpeg',['-y','-loglevel','error','-f','concat','-safe','0','-i',dir+'/parts/list.txt','-i',dir+'/mix.m4a','-map','0:v','-map','1:a','-c','copy','-t',String(D),'-movflags','+faststart',dir+'/autoteile-quiz.mp4']);console.log('fertig');}
})();
