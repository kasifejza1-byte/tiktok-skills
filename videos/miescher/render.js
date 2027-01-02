// node render.js stills 1,2,3 | sheet <dauer> | full <dauer>  (4 Teile parallel, Ton: mix.m4a)
const {chromium}=require('playwright');const fs=require('fs');const {spawn,execFileSync}=require('child_process');const D=__dirname;
const open=async b=>{const g=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});g.on('pageerror',e=>{console.error('FEHLER',e.message);process.exitCode=1;});await g.goto('file://'+D+'/anim.html');await g.evaluate(async w=>{setWords(w);for(const f of['900 80px Inter','800 40px Inter','600 20px Inter'])await document.fonts.load(f);},JSON.parse(fs.readFileSync(D+'/words.json','utf8')));return g;};
const grab=async(g,t)=>Buffer.from((await g.evaluate(t=>{render(t);return document.getElementById('c').toDataURL('image/jpeg',.93);},t)).split(',')[1],'base64');
(async()=>{const[m,a]=process.argv.slice(2);fs.mkdirSync(D+'/prev',{recursive:true});const b=await chromium.launch({args:['--allow-file-access-from-files']});
 if(m==='stills'){const g=await open(b);for(const t of a.split(',').map(Number))fs.writeFileSync(`${D}/prev/f_${t.toFixed(2).padStart(5,'0')}.jpg`,await grab(g,t));}
 else{const fps=30,N=Math.round(fps*a),K=4;fs.mkdirSync(D+'/parts',{recursive:true});
  await Promise.all([...Array(K).keys()].map(async k=>{const g=await open(b),f=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-threads','1',`${D}/parts/${k}.mp4`],{stdio:['pipe','inherit','inherit']});
   for(let i=Math.floor(N*k/K);i<Math.floor(N*(k+1)/K);i++){if(!f.stdin.write(await grab(g,i/fps)))await new Promise(r=>f.stdin.once('drain',r));}f.stdin.end();await new Promise(r=>f.on('close',r));}));
  fs.writeFileSync(D+'/parts/l.txt',[...Array(K).keys()].map(k=>`file '${k}.mp4'`).join('\n'));execFileSync('ffmpeg',['-y','-loglevel','error','-f','concat','-i',D+'/parts/l.txt','-i',D+'/mix.m4a','-map','0:v','-map','1:a','-c','copy','-t',a,'-movflags','+faststart',D+'/miescher.mp4']);}
 await b.close();})();
