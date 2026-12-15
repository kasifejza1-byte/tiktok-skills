// Overlay (transparent) auf das KI-Video legen: node render.js stills 1,5 | node render.js full
const {chromium}=require('playwright');const fs=require('fs');const {spawn}=require('child_process');
(async()=>{
 const [mode,arg]=process.argv.slice(2);const D=15;
 const b=await chromium.launch({args:['--allow-file-access-from-files']});
 const pg=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
 await pg.goto('file://'+__dirname+'/overlay.html');await pg.evaluate(async()=>{await window.ready;});
 const grab=async t=>{const d=await pg.evaluate(t=>{render(t);return document.getElementById('c').toDataURL('image/png');},t);return Buffer.from(d.split(',')[1],'base64');};
 const ts=mode==='stills'?arg.split(',').map(Number):null;
 const fps=30,N=ts?0:fps*D;
 const args=['-y','-loglevel','error','-i',__dirname+'/kling.mp4','-f','image2pipe','-framerate',String(fps),'-c:v','png','-i','-'];
 if(ts){fs.mkdirSync(__dirname+'/prev',{recursive:true});
  for(const t of ts){fs.writeFileSync(__dirname+'/prev/o.png',await grab(t));
   await new Promise(r=>spawn('ffmpeg',['-y','-loglevel','error','-ss',String(t),'-i',__dirname+'/kling.mp4','-i',__dirname+'/prev/o.png','-filter_complex','[0]scale=1080:1920[v];[v][1]overlay','-frames:v','1',`${__dirname}/prev/f_${t}.jpg`],{stdio:'inherit'}).on('close',r));}
 } else {
  const ff=spawn('ffmpeg',[...args,'-i',__dirname+'/mix.m4a','-filter_complex','[0]scale=1080:1920,fps=30[v];[v][1]overlay=shortest=1[o]','-map','[o]','-map','2:a','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-t',String(D),'-movflags','+faststart',__dirname+'/skela-werbung.mp4'],{stdio:['pipe','inherit','inherit']});
  for(let i=0;i<N;i++){const buf=await grab(i/fps);if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}
  ff.stdin.end();await new Promise(r=>ff.on('close',r));}
 await b.close();})();
