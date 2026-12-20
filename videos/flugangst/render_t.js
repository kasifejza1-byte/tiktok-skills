// node render.js stills 1,5,9   |  node render.js part <von_s> <bis_s> <datei>  |  node render.js full <dauer>
const {chromium}=require('playwright');const fs=require('fs');const {spawn}=require('child_process');
(async()=>{
  const [mode,a1,a2,a3]=process.argv.slice(2);
  const b=await chromium.launch({args:['--allow-file-access-from-files']});const pg=await b.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:1});
  const errs=[];pg.on('console',m=>{if(m.type()==='warning'||m.type()==='error')errs.push(m.text());});pg.on('pageerror',e=>errs.push(String(e)));
  await pg.goto('file://'+__dirname+'/'+(process.env.PAGE||'anim.html'));
  await pg.evaluate(async w=>{await document.fonts.load('900 80px Inter');await document.fonts.load('800 40px Inter');await document.fonts.load('700 20px Inter');setWords(w);},JSON.parse(fs.readFileSync(__dirname+'/'+(process.env.WJ||'words.json'),'utf8')));
  const grab=async t=>{const d=await pg.evaluate(t=>{render(t);return document.getElementById('c').toDataURL('image/jpeg',0.92);},t);return Buffer.from(d.split(',')[1],'base64');};
  if(mode==='stills'){fs.mkdirSync(__dirname+'/prev',{recursive:true});for(const t of a1.split(',').map(Number)){fs.writeFileSync(`${__dirname}/prev/f_${String(t.toFixed(1)).padStart(6,'0')}.jpg`,await grab(t));}}
  else if(mode==='part'){const fps=30,s=Number(a1),e=Number(a2),N=Math.round(fps*(e-s));
    const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p',a3],{stdio:['pipe','inherit','inherit']});
    for(let i=0;i<N;i++){const buf=await grab(s+i/fps);if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));if(i%900==0)console.log(a3,'frame',i,'/',N);}
    ff.stdin.end();await new Promise(r=>ff.on('close',r));}
  if(errs.length)console.log('KONSOLE:',[...new Set(errs)].slice(0,30).join('\n'));
  await b.close();})();
