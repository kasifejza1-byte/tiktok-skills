# Stimme vorne, Musik leise mit Ducking, Geräusche selbst berechnet (Zeiten aus words.json) -> mix.m4a
import json,sys,numpy as np,subprocess
SR=44100;D=68.2;N=int(D*SR);rng=np.random.default_rng(5);fx=np.zeros(N);W=json.load(open("words.json"))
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
for w,n in(("Und",0),("Wie",0),("Null",0),("Ein",1),("Und",1),("Nach",0),("Sie",0),("Der",0),("Nach",1),("Aber",0),("Deshalb",0),("und",0),("Aber",1),("Füße",0),("Und",3),("Vom",0),("Hättest",0)):put(whoosh(),at(w,n)-.28,.13)
def env(d,a=4,z=4): q=ax(d);return np.minimum(1,np.minimum(q*a,(d-q)*z))
def motor(a,b,g,f0=55,f1=55,p=1): # Motorbrummen, Tonhöhe f0 -> f1
    d=b-a;q=ax(d);f=f0+(f1-f0)*(q/d)**p;ph=2*np.pi*np.cumsum(f)/SR;y=sum(np.sin(ph*m+.3*m)*h for m,h in((1,.5),(2,.4),(3,.28),(4,.2),(6,.12)));y=np.tanh(y*1.6)*(.85+.15*np.sin(ph/2))+.12*noise(d,100,900);put(y*env(d,10,5),a,g)
def pfeif(a,b,g,f0=900,f1=5200,p=1.6): # Turbo-Pfeifen
    d=b-a;q=ax(d);f=f0+(f1-f0)*(q/d)**p;ph=2*np.pi*np.cumsum(f)/SR;put((np.sin(ph)+.3*np.sin(ph*1.5)+.35*noise(d,2500,8000))*env(d,3,6),a,g)
def wind(a,b,g,lo=300,hi=1500): d=b-a;put(noise(d,lo,hi)*env(d,3,3)*(.8+.2*np.sin(ax(d)*3)),a,g)
def abblasen(t,g=.1): d=.5;put(noise(d,1500,9000)*np.exp(-ax(d)*7)*(1+.5*np.sin(ax(d)*90)),t,g)
def jingle(t,g=.08,f0=(1046,1318,1568)):
    for i,f in enumerate(f0):put(ding(f,.5),t+i*.11,g)
def bumm(t,g=.5): d=.9;q=ax(d);put(np.sin(2*np.pi*(95*q-45*q*q))*np.exp(-q*5)+.5*noise(d,60,900)*np.exp(-q*8),t,g)
def crash(t,g): # Blech + Glas + Druckwelle
    d=1.5;q=ax(d);y=.9*np.sin(2*np.pi*(80*q-30*q*q))*np.exp(-q*5)+.8*noise(d,80,1800)*np.exp(-q*6)+.35*noise(d,2000,9000)*np.exp(-q*4)*(rng.random(len(q))>.3);put(y,t,g)
    for i in range(22):put(ding(2600+3800*rng.random(),.25),t+.12+1.1*rng.random()**1.6,g*.10)
    for i in range(4):put(clank(150+190*rng.random(),.6),t+.05+.22*i,g*.22)
def puls(a,b,step,g): # Herzschlag/Uhr der Superzeitlupe
    for t in np.arange(a,b,step):put(tick(1500),t,g);put(tick(1150),t+step/2,g*.7);put(thud(52,.3),t,g*.8)
crash(0,.46)
put(noise(.35,300,5000)*np.exp(-ax(.35)*8),at("Und")+.5,.22);put(thud(60,.4),at("Und")+.5,.25)
for i in range(2):put(ding(1568,.25),at("Wimpernschlag.")-.5+1.1*i,.05)
a,b=at("Wir")-.1,at("an.");d=b-a;q=ax(d);put(noise(d,300,5000)*(q/d)**2*(.6+.4*np.sin(2*np.pi*14*q)),a,.13);put(np.sin(2*np.pi*(180*q+260*q*q))*(q/d),a,.06);put(thud(45,.6),b,.45)
puls(at("Null"),at("Aber")-.3,1.,.11)
put(noise(1.2,80,700)*env(1.2,3,2),at("trifft"),.10);put(clank(140,.8),at("Wand."),.10)
for i in range(8):put(ding(1900,.1),at("Sensor")+.1+i*.16,.05)
ticks(at("sofort"),at("Ja!")-.1,14,.06);put(clank(200,.15),at("entscheiden:")+.5,.08);put(clank(200,.15),at("entscheiden:")+.95,.08);jingle(at("Ja!")-.03,.09)
for i in range(3):put(tick(900),at("Nach")+.25+i*.25,.14)
bumm(at("zündet")-.03,.34);put(noise(.8,1500,8000)*np.exp(-ax(.8)*4),at("zündet"),.08)
d=at("Der")-at("Sie");put(noise(d,500,7000)*env(d,2,3),at("Sie"),.08)
bumm(at("schießt")-.05,.34);d=2.6;put(noise(d,200,2600)*env(d,8,1),at("schießt")-.05,.08)
put(ding(880,.5),at("voll.")-.05,.09);put(ding(1318,.6),at("voll.")+.1,.08)
put(thud(62,.5),at("Kopf"),.24);put(noise(.5,150,1200)*env(.5,8,3),at("Kopf"),.07)
h=at("zurückprallen.")-.10;put(np.sin(2*np.pi*(190*ax(.45)-130*ax(.45)**2))*np.exp(-ax(.45)*9),h,.30)
for f in(311,233):put(ding(f,.5),h+.3,.07)
put(ding(1046,.4),at("Löcher.")-.4,.07);put(ding(1396,.4),at("Löcher.")-.25,.07)
d=at("und")-at("Das",1)+.5;put(noise(d,1200,8000)*env(d,3,2),at("Das",1)-.1,.07)
puls(at("und"),at("Aber",1)-.4,1.,.09);d=1.3;put(noise(d,200,1500)*np.exp(-ax(d)*2.5),at("Kurz"),.08)
for f in(659,659):put(ding(f,.3),at("Achtung:")+(.0 if f<0 else .0),.05)
put(clank(900,.15),at("Gurt.")-.05,.14);put(tick(700),at("Gurt."),.2)
for i,f in enumerate((294,247)):put(ding(f,.5),at("Füße")+.6+i*.18,.08)
for i in range(6):put(tick(1200+120*i),at("halte")+.35+i*.07,.10)
jingle(at("25"),.06);ticks(at("Vom")+.2,at("kannst."),9,.07);put(thud(60,.4),at("Airbag:"),.22);jingle(at("schneller,"),.07,(1318,1568,2093))
put(ding(1175,.5),at("gedacht?"),.06);jingle(at("Schreib")+.2,.05)
fx=np.clip(fx,-1,1);R=f"aresample={SR}"
subprocess.run(["ffmpeg","-y","-loglevel","error","-f","f32le","-ac","1","-ar",str(SR),"-i","-","fx.wav"],input=fx.astype(np.float32).tobytes(),check=True)
subprocess.run(["ffmpeg","-y","-loglevel","error","-i","voice.mp3","-i","music.mp3","-i","fx.wav","-filter_complex",f"[0]loudnorm=I=-15:TP=-1.5:LRA=11,{R},apad=whole_dur={D},asplit=2[v][sc];[1]atrim=0:{D},loudnorm=I=-20:TP=-2,{R},volume=0.36,afade=t=in:d=0.3,afade=t=out:st={D-2}:d=2[m];[m][sc]sidechaincompress=threshold=0.06:ratio=2:attack=40:release=500[md];[v][md][2]amix=inputs=3:duration=first:normalize=0,alimiter=limit=0.78:level=0,{R}[o]","-map","[o]","-c:a","aac","-b:a","192k","-t",str(D),"mix.m4a"],check=True)
v=np.frombuffer(subprocess.run(["ffmpeg","-loglevel","error","-i","voice.mp3","-af","loudnorm=I=-15:TP=-1.5:LRA=11","-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout,np.float32)
db=lambda a:20*np.log10(np.sqrt(np.mean(a**2))+1e-9)
for i in range(0,N-SR,SR//2):
    a,b=db(v[i:i+SR//2]),db(fx[i:i+SR//2])
    if a>-28 and b>a-6: print(f"{i/SR:.1f}s Stimme {a:.1f} Effekt {b:.1f}")
