# Stimme vorne, Musik leise mit Ducking, Geräusche selbst berechnet (Zeiten aus words.json) -> mix.m4a
import json,sys,numpy as np,subprocess
SR=44100;D=66.4;N=int(D*SR);rng=np.random.default_rng(5);fx=np.zeros(N);W=json.load(open("words.json"))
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
for w,n in(("In",0),("Die",0),("Und",0),("Draußen",0),("Deshalb",0),("Das",0),("Und",1),("So",0),("Aber",0),("Der",0),("Wie",0),("Je",0),("Zum",0),("Gegen",0),("Nur",0),("Da",0),("In",1),("Das",1),("Ganz",0),("Hättest",0)):put(whoosh(),at(w,n)-.28,.16)
def rumble(d): y=noise(d,60,420);e=np.minimum(1,np.minimum(ax(d)*4,(d-ax(d))*4));return y*e
def air(d,lo=900,hi=5000): y=noise(d,lo,hi);return y*np.sin(np.linspace(0,np.pi,len(y)))
def rattle(a,b,g):
    for t in np.arange(a,b,.42): put(clank(310+60*rng.random(),.16),t,g);put(clank(270,.14),t+.11,g*.7)
put(clank(240,.4),.05,.16);rattle(.5,at("In")-.15,.08);rattle(at("Die")+.1,at("gar")-.1,.08);put(thud(55,.4),at("gar")-.05,.4)
for a,b in(("In","Die"),("Draußen","Deshalb")):put(rumble(at(b)-at(a)),at(a),.07)
put(clank(520,.3),at("Schloss.")-.2,.13)
put(air(at("gepumpt.")-at("Deshalb")+.6),at("Deshalb")+.1,.07)
q=ax(.7);put(np.sin(2*np.pi*(260+420*q)*q)*np.sin(np.pi*q/.7),at("praller")-.1,.07)
put(air(1.4,300,1800),at("Und",1)+.4,.09);ticks(at("Mit"),at("zehn",1)+.2,20,.08);put(thud(45,.6),at("zehn",1)+.2,.5)
for i in range(3):put(thud(42,.35),at("So")+.1+i*.42,.35)
for i in range(6):put(thud(80,.12),at("Aber")+.3+i*.28,.16)
for i in range(3):put(ding(700+160*i,.3),at("raus?")-.45+i*.12,.07)
put(air(.8,300,1500),at("Der")+.1,.07);put(ding(1320,.5),at("genial:"),.09);put(ding(990,.4),at("größer"),.08);put(thud(60,.4),at("Loch.")+.58,.34);put(clank(210,.5),at("Loch.")+.58,.18)
for i in range(7):q=ax(.10);put(np.sin(2*np.pi*(420+90*i+1800*q)*q)*np.exp(-q*30),at("Stöpsel")+i*.19,.10)
q=ax(1.5);put(np.sin(2*np.pi*(60+14*q)*q)*np.sin(np.pi*q/1.5),at("stärker"),.10);put(thud(50,.4),at("fester"),.4)
put(air(.8,250,1300),at("Stück")-.1,.10)
for i in range(3):put(thud(42,.35),at("Gegen")+.1+i*.45,.3)
q=ax(1.3);put(.5*np.sign(np.sin(2*np.pi*(70+10*np.sin(9*q))*q))*noise(1.3,400,1800)*np.sin(np.pi*q/1.3),at("Gegen")+.2,.08)
put(rumble(at("Da")-at("Nur")),at("Nur"),.08);put(ding(880,.5),at("gleich."),.10);put(ding(1320,.6),at("gleich.")+.14,.09)
o=at("wirklich");put(clank(230,.5),o-.3,.2);put(thud(50,.5),o+.05,.5);w=noise(at("Das",1)-o,250,3000);e=np.minimum(1,np.minimum(ax(at("Das",1)-o)*3,(at("Das",1)-o-ax(at("Das",1)-o))*5));put(w*e[:len(w)],o,.10)
td=at("trotzdem")+.1;put(noise(.5,700,3200)*np.exp(-ax(.5)*8),td,.16);put(thud(48,.5),td,.4);put(rumble(1.9),td-.8,.08);put(ding(1046,.5),at("gelandet."),.09);put(ding(1568,.7),at("gelandet.")+.14,.08)
put(air(1.5,300,1800),at("zu:"),.08);put(thud(45,.6),at("selbst.")-.3,.35);put(ding(1175,.6),at("gewusst?"),.08);put(rumble(4),at("Hättest"),.05)
fx=np.clip(fx,-1,1);R=f"aresample={SR}"
subprocess.run(["ffmpeg","-y","-loglevel","error","-f","f32le","-ac","1","-ar",str(SR),"-i","-","fx.wav"],input=fx.astype(np.float32).tobytes(),check=True)
subprocess.run(["ffmpeg","-y","-loglevel","error","-i","voice.mp3","-i","music.mp3","-i","fx.wav","-filter_complex",f"[0]loudnorm=I=-15:TP=-1.5:LRA=11,{R},apad=whole_dur={D},asplit=2[v][sc];[1]atrim=0:{D},loudnorm=I=-20:TP=-2,{R},volume=0.36,afade=t=in:d=0.3,afade=t=out:st={D-2}:d=2[m];[m][sc]sidechaincompress=threshold=0.06:ratio=2:attack=40:release=500[md];[v][md][2]amix=inputs=3:duration=first:normalize=0,alimiter=limit=0.87:level=0,{R}[o]","-map","[o]","-c:a","aac","-b:a","192k","-t",str(D),"mix.m4a"],check=True)
v=np.frombuffer(subprocess.run(["ffmpeg","-loglevel","error","-i","voice.mp3","-af","loudnorm=I=-15:TP=-1.5:LRA=11","-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout,np.float32)
db=lambda a:20*np.log10(np.sqrt(np.mean(a**2))+1e-9)
for i in range(0,N-SR,SR//2):
    a,b=db(v[i:i+SR//2]),db(fx[i:i+SR//2])
    if a>-28 and b>a-6: print(f"{i/SR:.1f}s Stimme {a:.1f} Effekt {b:.1f}")
