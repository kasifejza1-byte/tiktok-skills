# Stimme vorne, Musik leise mit Ducking, Geräusche selbst berechnet (Zeiten aus words.json) -> mix.m4a
import json,sys,numpy as np,subprocess
SR=44100;D=69.4;N=int(D*SR);rng=np.random.default_rng(5);fx=np.zeros(N);W=json.load(open("words.json"))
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
for w,n in(("Wie",0),("Ein",0),("Ein",1),("Schau",0),("Gibst",0),("Und",0),("Die",1),("Dein",0),("Du",1),("Genau",0),("Und",1),("Wie",1),("Aber",0),("Wohnst",0),("Und",2),("E-Auto",1)):put(whoosh(),at(w,n)-.28,.14)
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
def klack(t,g=.2): put(clank(190,.35),t,g);put(thud(85,.22),t,g*1.3)
def rad(a,b,r,g=.05): # kämmende Zahnräder
    for q in np.arange(a,b,1/r): put(tick(900+250*rng.random()),q,g*(.8+.4*rng.random()))
def oel(a,b,g=.05): d=b-a;q=ax(d);put(noise(d,120,700)*env(d,3,3)*(.7+.3*np.sin(q*23)*np.sin(q*7)),a,g)
def surr(a,b,g,f0,f1,p=1): # E-Motor-Surren
    d=b-a;q=ax(d);f=f0+(f1-f0)*(q/d)**p;ph=2*np.pi*np.cumsum(f)/SR;put((np.sin(ph)+.45*np.sin(ph*2.01)+.25*np.sin(ph*3.02)+.10*noise(d,800,4000))*env(d,5,5)*(.9+.1*np.sin(q*40)),a,g)
def blitz(t,g=.10): d=.35;put(noise(d,1800,9000)*np.exp(-ax(d)*11)*(np.sin(ax(d)*380)>-.2),t,g)
def quietsch(a,b,g): # Scheibenbremse
    d=b-a;q=ax(d);put((.6*noise(d,1800,5200)+.35*np.sin(2*np.pi*(2350-250*q/d)*q))*env(d,6,3),a,g)
def laden(a,b,n,g=.05):
    for i in range(n): put(ding(520*2**(i*2/12),.22),a+(b-a)*i/n,g)
surr(0,at("Wie"),.05,620,210);laden(.5,at("Wie")-.1,6,.05);put(ding(1568,.5),at("voller!"),.06)
surr(at("Wie"),at("Ein"),.03,260,180);put(ding(523,.4),at("laden?"),.06);put(ding(622,.4),at("laden?")+.15,.06)
motor(at("Ein"),at("Beläge"),.06,80,80);quietsch(at("Beläge")-.05,at("ganze"),.045);d=1.3;put(noise(d,2500,9000)*env(d,3,2),at("heiß,")-.1,.045);put(thud(55,.5),at("ganze"),.28)
blitz(at("E-Auto")+.2,.09);jingle(at("schlauer."),.05)
put(clank(260,.5),at("Schau")+.2,.10);put(ding(880,.4),at("Außen"),.07);put(ding(1046,.4),at("innen"),.07);surr(at("innen"),at("Gibst"),.025,140,170)
blitz(at("Strom,")-.1,.11);surr(at("zieht")-.1,at("Und"),.05,110,520);put(ding(1318,.5),at("Das"),.06)
surr(at("Und"),at("alles"),.035,420,440);put(thud(60,.5),at("andersherum!")-.25,.30);surr(at("andersherum!")-.2,at("Die",1),.045,440,240)
surr(at("Die",1),at("Dein"),.04,300,230)
for i in range(6): blitz(at("Spulen",1)-.2+i*.32,.05)
surr(at("Dein"),at("Du",1),.045,230,300);blitz(at("Kraftwerk!"),.10);jingle(at("Kraftwerk!")+.1,.06)
for q in np.arange(at("Du",1),at("Dynamo"),.11): put(tick(2600),q,.05)
surr(at("Dynamo"),at("Genau"),.035,520,380);put(clank(700,.2),at("Dynamo"),.08)
surr(at("Genau"),at("Und",1),.05,520,170);put(thud(60,.4),at("bremst"),.22)
surr(at("Und",1),at("Wie",1),.03,300,200);laden(at("fließt"),at("Wie",1)-.3,7,.05)
ticks(at("rund"),at("30")+.5,20,.07);put(thud(48,.5),at("30")+.45,.28);jingle(at("ADAC!"),.05)
for f in(311,294):put(ding(f,.6),at("Achtung:"),.06)
for i in range(6): put(tick(700+rng.random()*300),at("passt")+i*.16,.10)
wind(at("Wohnst"),at("Und",2),.05,200,1400);surr(at("lade"),at("Und",2),.03,200,420);laden(at("lade"),at("Und",2)-.2,5,.045)
quietsch(at("helfen"),at("E-Auto",1)-.2,.045);put(thud(60,.4),at("helfen"),.22)
surr(at("E-Auto",1),at("oder"),.035,420,480);motor(at("oder"),D-.3,.05,85,95);put(ding(1175,.5),at("Was"),.06);jingle(at("Schreib")+.2,.05)
fx=np.clip(fx,-1,1);R=f"aresample={SR}"
subprocess.run(["ffmpeg","-y","-loglevel","error","-f","f32le","-ac","1","-ar",str(SR),"-i","-","fx.wav"],input=fx.astype(np.float32).tobytes(),check=True)
subprocess.run(["ffmpeg","-y","-loglevel","error","-i","voice.mp3","-i","music.mp3","-i","fx.wav","-filter_complex",f"[0]loudnorm=I=-15:TP=-1.5:LRA=11,{R},apad=whole_dur={D},asplit=2[v][sc];[1]atrim=0:{D},loudnorm=I=-20:TP=-2,{R},volume=0.36,afade=t=in:d=0.3,afade=t=out:st={D-2}:d=2[m];[m][sc]sidechaincompress=threshold=0.06:ratio=2:attack=40:release=500[md];[v][md][2]amix=inputs=3:duration=first:normalize=0,alimiter=limit=0.78:level=0,{R}[o]","-map","[o]","-c:a","aac","-b:a","192k","-t",str(D),"mix.m4a"],check=True)
v=np.frombuffer(subprocess.run(["ffmpeg","-loglevel","error","-i","voice.mp3","-af","loudnorm=I=-15:TP=-1.5:LRA=11","-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout,np.float32)
db=lambda a:20*np.log10(np.sqrt(np.mean(a**2))+1e-9)
for i in range(0,N-SR,SR//2):
    a,b=db(v[i:i+SR//2]),db(fx[i:i+SR//2])
    if a>-28 and b>a-6: print(f"{i/SR:.1f}s Stimme {a:.1f} Effekt {b:.1f}")
