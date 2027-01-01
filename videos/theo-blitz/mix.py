# Stimme vorne, Musik leise mit Ducking, Geräusche selbst berechnet (Zeiten aus words.json) -> mix.m4a
import json,sys,numpy as np,subprocess
SR=44100;D=68.1;N=int(D*SR);rng=np.random.default_rng(5);fx=np.zeros(N);W=json.load(open("words.json"))
at=lambda w,n=0:[o["s"] for o in W if o["w"]==w][n]
def put(a,t,g=1.):
    i=int(t*SR);n=min(len(a),N-i);fx[i:i+n]+=a[:n]*g
def ax(d): return np.arange(int(d*SR))/SR
def noise(d,lo,hi):
    n=len(ax(d));F=np.fft.rfft(rng.standard_normal(n));f=np.fft.rfftfreq(n,1/SR);F[(f<lo)|(f>hi)]=0;y=np.fft.irfft(F,n);return y/np.abs(y).max()
def whoosh(d=.45): y=noise(d,300,2600);return y*np.sin(np.linspace(0,np.pi,len(y)))**2
def thud(f=70,d=.3): q=ax(d);return np.sin(2*np.pi*f*q*(1-.8*q))*np.exp(-q*18)+.25*noise(d,1500,5000)*np.exp(-q*70)
def clank(f=420,d=.4): q=ax(d);return sum(np.sin(2*np.pi*f*m*q)*a for m,a in((1,1),(2.76,.6),(5.4,.35)))*np.exp(-q*13)*.5
def tick(f=2600): q=ax(.03);return np.sin(2*np.pi*f*q)*np.exp(-q*190)+.5*noise(.03,3000,9000)*np.exp(-q*260)
def ding(f=1320,d=.6): q=ax(d);return (np.sin(2*np.pi*f*q)+.5*np.sin(2*np.pi*f*1.5*q))*np.exp(-q*7)*.6
def ticks(a,b,r,g=.12):
    for t in np.arange(a,b,1/r): put(tick(2300+400*rng.random()),t,g)
for w,n in(("Und",0),("Fünfmal",0),("Ist",0),("Er",0),("Aber",0),("Theo",2),("Er",1),("Strom",0),("Und",1),("Denn",0),("Genau",0),("Aber",1),("Stimmt.",0),("Und",2),("Das",1),("Danach",0),("fliegt",1),("Theo",3),("Was",0)):put(whoosh(),at(w,n)-.28,.15)
def env(d,a=4,z=4): q=ax(d);return np.minimum(1,np.minimum(q*a,(d-q)*z))
def wind(a,b,g,lo=300,hi=1500): d=b-a;put(noise(d,lo,hi)*env(d,3,3)*(.8+.2*np.sin(ax(d)*3)),a,g)
def regen(a,b,g): d=b-a;put(noise(d,1200,7000)*env(d,3,3),a,g);put(noise(d,70,380)*env(d,3,3),a,g*1.2)
def donner(t,g=.3,d=1.8): q=ax(d);put(noise(d,35,220)*np.exp(-q*2.2)*(1+.5*np.sin(q*23)),t,g);put(noise(.35,700,7000)*np.exp(-ax(.35)*16),t,g*.55)
def zapp(a,b,g): # elektrisches Knistern
    d=b-a;q=ax(d);n=noise(d,1500,9000);ga=np.repeat(rng.random(int(d*40)+2)>.45,SR//40)[:len(q)];put((n*ga+.35*np.sign(np.sin(2*np.pi*100*q))*(.4+.6*ga))*env(d,20,8),a,g)
def jingle(t,g=.08,f0=(1046,1318,1568)):
    for i,f in enumerate(f0):put(ding(f,.5),t+i*.11,g)
def boing(t,g=.1): d=.5;q=ax(d);put(np.sin(2*np.pi*(260*q+30*np.sin(q*38)/38*3))*np.exp(-q*6),t,g)
jingle(.95,.07,(784,988,1318))
regen(at("Und")-.05,at("Fünfmal"),.05);donner(at("mitten"),.20);donner(at("Gewitter.")+.1,.11)
donner(at("Zack!")-.04,.50);zapp(at("Zack!"),at("Zack!")+.75,.09);zapp(at("Blitz"),at("Flugzeug!")+.4,.035)
for i in range(5):put(ding(600+110*i,.22),at("Fünfmal")+.1+i*.11,.05)
zapp(at("heißer"),at("Sonne.")+.5,.03)
d=.8;put(noise(d,2500,9000)*env(d,8,2),at("gegrillt?")-.15,.07)
put(thud(50,.5),at("Nein."),.35);put(ding(1046,.5),at("Nein.")+.05,.09)
put(ding(1760,.9),at("helles"),.07);donner(at("Knall.")-.02,.38,1.2)
for i,f in enumerate((523,622,740)):put(ding(f,.4),at("warum?")+i*.14,.07)
for i in range(3):put(clank(500+80*i,.12),at("Theo",2)+.1+i*.2,.06)
zapp(at("Theo",2)+.2,at("Test.")+.5,.02)
put(clank(210,.7),at("Käfig"),.14);put(clank(320,.5),at("Metall.")+.35,.12)
put(clank(160,.3),at("an!")-.05,.16);donner(at("an!"),.25,1.1);zapp(at("an!"),at("Und",1)-.05,.11)
zapp(at("Und",1),at("Denn"),.022)
for i in range(7):put(noise(.20,500,1700)*np.sin(np.linspace(0,np.pi,len(ax(.20))))*(1+.8*np.sin(ax(.20)*190)),at("Trinkt")+.25+i*.27,.055)
zapp(at("Denn"),at("Genau")-.05,.035);put(ding(1318,.5),at("außen"),.08)
regen(at("Genau"),at("Aber",1),.04);zapp(at("Der"),at("Aber",1)-.1,.035);put(ding(880,.3),at("vorne"),.08);put(ding(1175,.3),at("hinten"),.08)
boing(at("Aber",1),.11);put(ding(1046,.5),at("Stimmt."),.08);put(ding(1568,.5),at("Stimmt.")+.1,.08)
for i in range(4):put(clank(600+130*i,.15),at("Deshalb")+.15+i*.16,.06)
zapp(at("Netz"),at("Metall.",2)+.5,.03)
wind(at("Und",2),at("Das",1),.045);put(clank(420,.7),at("extra"),.13)
for i in range(4):put(tick(3500),at("Funken")+i*.12,.10)
regen(at("Das",1),at("Danach"),.04);ticks(at("Im")+.2,at("Im")+2.1,6.3,.10);donner(at("einmal")-.03,.24,1.2)
ticks(at("Danach")+.1,at("überprüft")+.3,9,.06);jingle(at("überprüft")+.4,.07);wind(at("fliegt",1)-.1,at("Theo",3),.06)
put(clank(1500,.35),at("Nur")+.65,.10);put(noise(.4,400,2600)*np.exp(-ax(.4)*9),at("Nur")+.78,.14)
for i,f in enumerate((392,370,349,311)):put(ding(f,.55 if i<3 else 1.0),at("geschafft.")+.45+i*.2,.10)
for i in range(4):put(ding(700+120*i,.25),at("Was")+.35+i*.22,.06)
jingle(at("Schreib")+.2,.06)
fx=np.clip(fx,-1,1);R=f"aresample={SR}"
subprocess.run(["ffmpeg","-y","-loglevel","error","-f","f32le","-ac","1","-ar",str(SR),"-i","-","fx.wav"],input=fx.astype(np.float32).tobytes(),check=True)
subprocess.run(["ffmpeg","-y","-loglevel","error","-i","voice.mp3","-i","music.mp3","-i","fx.wav","-filter_complex",f"[0]loudnorm=I=-15:TP=-1.5:LRA=11,{R},apad=whole_dur={D},asplit=2[v][sc];[1]atrim=0:{D},loudnorm=I=-20:TP=-2,{R},volume=0.36,afade=t=in:d=0.3,afade=t=out:st={D-2}:d=2[m];[m][sc]sidechaincompress=threshold=0.06:ratio=2:attack=40:release=500[md];[v][md][2]amix=inputs=3:duration=first:normalize=0,alimiter=limit=0.87:level=0,{R}[o]","-map","[o]","-c:a","aac","-b:a","192k","-t",str(D),"mix.m4a"],check=True)
v=np.frombuffer(subprocess.run(["ffmpeg","-loglevel","error","-i","voice.mp3","-af","loudnorm=I=-15:TP=-1.5:LRA=11","-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout,np.float32)
db=lambda a:20*np.log10(np.sqrt(np.mean(a**2))+1e-9)
for i in range(0,N-SR,SR//2):
    a,b=db(v[i:i+SR//2]),db(fx[i:i+SR//2])
    if a>-28 and b>a-6: print(f"{i/SR:.1f}s Stimme {a:.1f} Effekt {b:.1f}")
