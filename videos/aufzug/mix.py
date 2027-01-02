# Stimme vorne, Musik leise mit Ducking, Geräusche selbst berechnet (Zeiten aus words.json) -> mix.m4a
import json,sys,numpy as np,subprocess
SR=44100;D=67.2;N=int(D*SR);rng=np.random.default_rng(5);fx=np.zeros(N);W=json.load(open("words.json"))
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
for w,n in(("Stürzt",0),("Denn",0),("Reißt",0),("Am",0),("Und",0),("Dann",0),("Wird",0),("Unter",0),("Je",0),("Der",0),("Ganz",0),("Springen",0),("Und",1),("Aufzug",1)):put(whoosh(),at(w,n)-.28,.14)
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
def sog(t,d,g,knall=.45): # Vakuum-Spülung: Knall, dann Rauschen mit fallender Tonhöhe
    q=ax(d);f=np.linspace(900,240,len(q));y=noise(d,250,6500)*(.55+.45*np.exp(-q*2.2))+.28*np.sin(2*np.pi*np.cumsum(f)/SR);put(y*env(d,40,4),t,g)
    if knall:bumm(t,knall)
def wasser(a,b,g): d=b-a;q=ax(d);put(noise(d,300,2600)*env(d,3,2)*(.7+.3*np.sin(q*17+2*np.sin(q*5))),a,g);[put(ding(500+500*rng.random(),.10),a+.3+rng.random()*(d-.6),g*.6) for _ in range(int(d*7))]
def jet(a,b,g): d=b-a;put(noise(d,90,900)*env(d,2,2),a,g)
def riss(t,g=.3): # Stahlseil reißt: Knall + singender Draht
    d=.9;q=ax(d);put(.7*noise(d,900,8000)*np.exp(-q*28)+.5*np.sin(2*np.pi*(1500*q-620*q*q))*np.exp(-q*6)+.35*np.sin(2*np.pi*(2270*q-900*q*q))*np.exp(-q*8),t,g);put(thud(60,.5),t,g)
motor(0,at("reißt")+.1,.03,80,80);put(ding(1046,.5),.05,.05);r=at("reißt")+.10;riss(r,.34);put(clank(170,.8),r+.05,.10)
for i in range(3): put(ding(311,.25),at("Stürzt")+i*.42,.05)
jingle(at("nicht!"),.05)
for i in range(5): put(ding(784*2**(i*2/12),.3),at("sondern")+i*.13,.05)
riss(at("Reißt")+.20,.22);put(thud(80,.4),at("halten"),.25);jingle(at("anderen.")+.1,.05)
put(thud(50,.6),at("Gegengewicht."),.30);motor(at("Es"),at("Und")-.1,.04,70,95);put(ding(1175,.4),at("weniger"),.05)
r=at("reißen?")-.05
for i in range(5): riss(r+i*.05,.13)
wind(r+.1,at("Dann")-.05,.10,300,2200)
jingle(at("Trick!"),.06);ticks(at("Oben"),at("Wird"),7,.08)
t=at("Wird");b=at("blockiert")-.05;q=t
while q<b: put(tick(1700),q,.10);q+=1/(7+14*(q-t)/(b-t))
surr(t,b,.03,200,760);klack(b,.30);put(clank(520,.5),b,.14);klack(at("Hebel.")-.2,.18)
wind(at("Unter"),at("Keile"),.05,300,1800);klack(at("Keile"),.26);quietsch(at("Keile")+.05,at("klemmen")+.1,.05);put(thud(48,.7),at("fest."),.42);put(clank(150,.6),at("fest."),.12)
for i in range(3): put(thud(70+i*6,.3),at("Je")+.1+i*.45,.22)
klack(at("fester!"),.22);put(ding(880,.5),at("fester!"),.06)
for q in np.arange(at("Der"),at("Er")-.2,.34): put(tick(700),q,.05)
t=at("durchschlagen.")+.05;wind(t-.3,t,.06,800,4000);put(thud(120,.25),t,.34);put(clank(260,.3),t,.14);klack(t+.14,.22);jingle(at("Zentimeter!")-.1,.05)
q=ax(.9);put(np.sin(2*np.pi*(120*q+50*np.sin(q*20)/20))*np.exp(-q*3.5),at("Puffer.")-.1,.16);put(thud(55,.5),at("Puffer.")-.1,.35)
wind(at("Springen"),at("Und",1)-.1,.045,300,1800)
d=.25;q=ax(d)
for w,n in(("Springen",0),("Du",1)): put(np.sin(2*np.pi*(300*q+700*q*q))*env(d,20,10),at(w,n)+.15,.06)
for f in(311,247): put(ding(f,.5),at("bringt")+(.16 if f==247 else 0),.07)
for i in range(3): put(thud(95,.15),at("selbst",1)+i*.3,.14)
put(ding(294,.5),at("Nie"),.08)
put(tick(1500),at("Drück")-.05,.28)
for i in range(3): put(ding(988 if i%2 else 1318,.35),at("Notruf")+i*.3,.05)
put(ding(880,.4),at("Aufzug",1),.05);put(ding(1175,.5),at("Treppe:"),.05)
jingle(at("Schreib")+.2,.05)
fx=np.clip(fx,-1,1);R=f"aresample={SR}"
subprocess.run(["ffmpeg","-y","-loglevel","error","-f","f32le","-ac","1","-ar",str(SR),"-i","-","fx.wav"],input=fx.astype(np.float32).tobytes(),check=True)
subprocess.run(["ffmpeg","-y","-loglevel","error","-i","voice.mp3","-i","music.mp3","-i","fx.wav","-filter_complex",f"[0]loudnorm=I=-15:TP=-1.5:LRA=11,{R},apad=whole_dur={D},asplit=2[v][sc];[1]atrim=0:{D},loudnorm=I=-20:TP=-2,{R},volume=0.36,afade=t=in:d=0.3,afade=t=out:st={D-2}:d=2[m];[m][sc]sidechaincompress=threshold=0.06:ratio=2:attack=40:release=500[md];[v][md][2]amix=inputs=3:duration=first:normalize=0,alimiter=limit=0.78:level=0,{R}[o]","-map","[o]","-c:a","aac","-b:a","192k","-t",str(D),"mix.m4a"],check=True)
v=np.frombuffer(subprocess.run(["ffmpeg","-loglevel","error","-i","voice.mp3","-af","loudnorm=I=-15:TP=-1.5:LRA=11","-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout,np.float32)
db=lambda a:20*np.log10(np.sqrt(np.mean(a**2))+1e-9)
for i in range(0,N-SR,SR//2):
    a,b=db(v[i:i+SR//2]),db(fx[i:i+SR//2])
    if a>-28 and b>a-6: print(f"{i/SR:.1f}s Stimme {a:.1f} Effekt {b:.1f}")
