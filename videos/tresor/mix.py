# Stimme vorne, Musik leise mit Ducking, Geräusche selbst berechnet (Zeiten aus words.json) -> mix.m4a
import json,sys,numpy as np,subprocess
SR=44100;D=68.6;N=int(D*SR);rng=np.random.default_rng(5);fx=np.zeros(N);W=json.load(open("words.json"))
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
for w,n in(("Aber",0),("Hinter",0),("Drehst",0),("Deshalb",0),("Und",0),("Erst",0),("Kann",0),("Und",1),("In",0),("Dein",0),("Was",0)):put(whoosh(),at(w,n)-.28,.18)
ticks(.1,1.2,22);put(clank(240,.5),1.35,.16);put(thud(55,.4),2.1,.35)
q=ax(1.5);put(np.sin(2*np.pi*(95+25*q)*q)*np.sin(np.pi*q/1.5)*.8,at("geht")-.3,.07)
ticks(at("Aber")+.2,at("Wir"),7,.06)
for i in range(3):put(clank(300+50*i),at("drei")+i*.2,.14)
for i in range(3):put(ding(1200+200*i,.3),at("Jede")+.8+i*.13,.07)
ticks(at("Drehst")+.2,at("Deshalb")-.2,18,.09)
ticks(at("Deshalb")+.2,at("dann"),20,.09);ticks(at("dann"),at("dann",1),14,.09);ticks(at("dann",1),at("links.")+.4,10,.09)
for w,t in(("dann",0),("dann",1)):put(clank(500,.2),at(w,t),.10)
for i in range(3):put(ding(1100+220*i,.4),at("So")+.25+i*.4,.10)
kl=at("Klack!");put(clank(210,.7),kl-.02,.34);put(thud(60,.4),kl-.02,.45);put(ding(1760,.6),kl+.05,.12)
b=at("Bolzen");y=noise(1.0,200,1200);put(y*np.sin(np.linspace(0,np.pi,len(y))),b,.12);put(clank(180,.6),b+1.05,.38);put(thud(50,.4),b+1.05,.4)
ticks(at("Drei"),at("Bei")-.2,16,.07);put(ding(1320),at("Million"),.14)
for i in range(24):put(tick(1500+30*i),at("Bei")+.8+i*.085,.09)
put(ding(880),at("vier"),.14)
def drillS(d,g,t): q=ax(d);e=np.minimum(1,np.minimum(q*8,(d-q)*8));put((.5*np.sign(np.sin(2*np.pi*88*q+3*np.sin(2*np.pi*7*q)))*.5+.5*noise(d,900,5000))*e,t,g)
drillS(at("In")-at("Und",1)-.1,.055,at("Und",1)+.1);z=at("Zerbricht")+.12;drillS(z-at("Glasplatte.")-.3,.05,at("Glasplatte.")+.3)
g=noise(.9,2500,12000)*np.exp(-ax(.9)*7);put(g,z,.35)
for i in range(16):put(ding(2200+2600*rng.random(),.25),z+.03+rng.random()*.5,.05)
for i in range(2):put(clank(200+40*i,.5),at("schießen")+.02+i*.09,.32);put(thud(58),at("schießen")+.02+i*.09,.35)
put(thud(45,.5),at("richtige"),.45);put(clank(230,.6),at("fällt.")+.2,.36);put(thud(60),at("fällt.")+.2,.4)
for i in range(4):put(ding(900+130*i,.25),at("legen?")-.1+i*.16,.07)
fx=np.clip(fx,-1,1);R=f"aresample={SR}"
subprocess.run(["ffmpeg","-y","-loglevel","error","-f","f32le","-ac","1","-ar",str(SR),"-i","-","fx.wav"],input=fx.astype(np.float32).tobytes(),check=True)
subprocess.run(["ffmpeg","-y","-loglevel","error","-i","voice.mp3","-i","music.mp3","-i","fx.wav","-filter_complex",f"[0]loudnorm=I=-15:TP=-1.5:LRA=11,{R},apad=whole_dur={D},asplit=2[v][sc];[1]atrim=0:{D},loudnorm=I=-20:TP=-2,{R},volume=0.36,afade=t=in:d=0.3,afade=t=out:st={D-2}:d=2[m];[m][sc]sidechaincompress=threshold=0.06:ratio=2:attack=40:release=500[md];[v][md][2]amix=inputs=3:duration=first:normalize=0,alimiter=limit=0.87:level=0,{R}[o]","-map","[o]","-c:a","aac","-b:a","192k","-t",str(D),"mix.m4a"],check=True)
v=np.frombuffer(subprocess.run(["ffmpeg","-loglevel","error","-i","voice.mp3","-af","loudnorm=I=-15:TP=-1.5:LRA=11","-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout,np.float32)
db=lambda a:20*np.log10(np.sqrt(np.mean(a**2))+1e-9)
for i in range(0,N-SR,SR//2):
    a,b=db(v[i:i+SR//2]),db(fx[i:i+SR//2])
    if a>-28 and b>a-6: print(f"{i/SR:.1f}s Stimme {a:.1f} Effekt {b:.1f}")
