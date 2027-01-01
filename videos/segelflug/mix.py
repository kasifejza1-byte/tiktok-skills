# Stimme vorne, Musik leise mit Ducking, Geräusche selbst berechnet (Zeiten aus words.json) -> mix.m4a
import json,sys,numpy as np,subprocess
SR=44100;D=70.0;N=int(D*SR);rng=np.random.default_rng(5);fx=np.zeros(N);W=json.load(open("words.json"))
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
for w,n in(("Auf",0),("Fällst",0),("Nein!",0),("Denn",0),("Die",0),("Und",0),("Die",2),("Wie",0),("So",0),("Für",0),("Von",0),("Aber",0),("Aus",0),("Klingt",0),("Im",0),("Tank",0),("Die",3),("Alle",0),("Die",4),("Aber",1),("Würdest",0)):put(whoosh(),at(w,n)-.28,.16)
def env(d,a=4,z=4): q=ax(d);return np.minimum(1,np.minimum(q*a,(d-q)*z))
def hum(a,b,g,stop=0): # Triebwerk-Brummen, bei stop sinkt Tonhöhe und Lautstärke
    d=b-a;q=ax(d);s=np.clip((q-(d-stop))/max(stop,.01),0,1) if stop else 0*q;f=1-.8*s;ph=2*np.pi*np.cumsum(f)/SR;y=.5*np.sin(ph*92)+.35*np.sin(ph*184)+.25*np.sin(ph*1150)*.4+.5*noise(d,80,700);put(y*(1-s)**1.3*env(d,20 if a<.1 else 4),a,g)
def wind(a,b,g,lo=300,hi=1500): d=b-a;put(noise(d,lo,hi)*env(d,3,3)*(.8+.2*np.sin(ax(d)*3)),a,g)
def jingle(t,g=.08):
    for i,f in enumerate((1046,1318,1568)):put(ding(f,.5),t+i*.11,g)
hum(0,at("aus.")+1.1,.095,1.5)
for i in range(2):put(thud(62,.4),at("aus.")-.05+i*.14,.22)
put(noise(.5,300,2500)*np.exp(-ax(.5)*9),at("aus.")-.05,.10)
wind(at("Auf"),at("Fällst"),.05)
d=at("Nein!")-at("Fällst");q=ax(d);put(np.sin(2*np.pi*(900*q-190*q*q/2))*env(d),at("Fällst"),.05);wind(at("Fällst"),at("Nein!"),.08,400,2600)
put(thud(50,.5),at("Nein!"),.4);put(ding(1046,.5),at("Nein!")+.05,.09);wind(at("Das"),at("Denn"),.045);put(ding(1318,.5),at("Segelflieger."),.07)
for i in range(6):put(ding(700+90*i,.22),at("sondern")+i*.10,.055)
hum(at("Die"),at("Und"),.06);put(thud(46,.6),at("Die",1),.45)
wind(at("Die",2),at("Wie"),.05);ticks(at("Wie")+.1,at("So")-.1,13,.07);put(ding(2093,.3),at("Fahrrad,"),.09);put(ding(2093,.3),at("Fahrrad,")+.16,.09);wind(at("Berg"),at("So"),.05)
wind(at("So"),at("Für"),.07,500,3000);put(ding(880,.5),at("Flügel.",1),.09)
ticks(at("Höhe")+.3,at("weit."),16,.07);put(ding(1175,.5),at("weit."),.08);ticks(at("mehr"),at("hundert")+.3,22,.08);put(thud(48,.5),at("hundert")+.3,.35)
for t in(.05,.35,.5,.85):put(clank(900,.08),at("Aber")+t,.06)
q=ax(.7);put(np.sin(2*np.pi*(320-180*q)*q)*np.exp(-q*4),at("Strom?")-.1,.10)
put(clank(260,.5),at("klappt"),.16);put(thud(70,.3),at("klappt")+.5,.35);put(clank(180,.4),at("klappt")+.5,.16)
d=at("Klingt")-at("Der");q=ax(d);put((np.sin(2*np.pi*(90*q+32*q*q))*.6+.5*noise(d,400,2000)*(.5+.5*np.sin(2*np.pi*(8*q+4*q*q))))*env(d,1.5,6),at("Der"),.06)
for i in range(3):put(noise(.10,1800,8000)*np.exp(-ax(.10)*30),at("Notstrom.")+i*.13,.11)
put(thud(44,.7),at("wirklich"),.45);put(ding(784,.6),at("2001,"),.08)
hum(at("Tank")-.1,at("aus.",1)+.9,.10,1.2);ticks(at("Tank"),at("leer,"),10,.07)
for i in range(3):put(ding(660,.22),at("leer,")+.05+i*.25,.07)
wind(at("Die",3),at("Alle"),.06);ticks(at("rund"),at("neunzehn")+.3,14,.07)
put(thud(50,.4),at("306"),.35);jingle(at("überlebten.")-.1,.09);d=1.7;put(noise(d,500,3200)*env(d,2,1)*(.7+.3*np.abs(np.sin(ax(d)*22))),at("überlebten.")-.1,.05)
hum(at("Die",4),at("Aber",1),.09);wind(at("Aber",1),at("Würdest"),.05)
for i in range(6):put(ding(700+90*i,.22),at("Flügel")+i*.10,.055)
put(ding(1175,.6),at("ruhiger"),.08);hum(at("Würdest"),69.8,.05)
fx=np.clip(fx,-1,1);R=f"aresample={SR}"
subprocess.run(["ffmpeg","-y","-loglevel","error","-f","f32le","-ac","1","-ar",str(SR),"-i","-","fx.wav"],input=fx.astype(np.float32).tobytes(),check=True)
subprocess.run(["ffmpeg","-y","-loglevel","error","-i","voice.mp3","-i","music.mp3","-i","fx.wav","-filter_complex",f"[0]loudnorm=I=-15:TP=-1.5:LRA=11,{R},apad=whole_dur={D},asplit=2[v][sc];[1]atrim=0:{D},loudnorm=I=-20:TP=-2,{R},volume=0.36,afade=t=in:d=0.3,afade=t=out:st={D-2}:d=2[m];[m][sc]sidechaincompress=threshold=0.06:ratio=2:attack=40:release=500[md];[v][md][2]amix=inputs=3:duration=first:normalize=0,alimiter=limit=0.87:level=0,{R}[o]","-map","[o]","-c:a","aac","-b:a","192k","-t",str(D),"mix.m4a"],check=True)
v=np.frombuffer(subprocess.run(["ffmpeg","-loglevel","error","-i","voice.mp3","-af","loudnorm=I=-15:TP=-1.5:LRA=11","-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout,np.float32)
db=lambda a:20*np.log10(np.sqrt(np.mean(a**2))+1e-9)
for i in range(0,N-SR,SR//2):
    a,b=db(v[i:i+SR//2]),db(fx[i:i+SR//2])
    if a>-28 and b>a-6: print(f"{i/SR:.1f}s Stimme {a:.1f} Effekt {b:.1f}")
