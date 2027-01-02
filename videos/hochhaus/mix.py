# Stimme vorne, Musik leise mit Ducking, Geräusche selbst berechnet (Zeiten aus words.json) -> mix.m4a
import json,sys,numpy as np,subprocess
SR=44100;D=67.9;N=int(D*SR);rng=np.random.default_rng(5);fx=np.zeros(N);W=json.load(open("words.json"))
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
for w,n in(("und",0),("Fällt",0),("Denn",0),("Ein",0),("Ein",1),("Dazu",0),("Manche",0),("Und",0),("Sie",0),("Schwingt",0),("Vor",0),("2011",0),("Bebt",0),("Geh",0),("Würdest",0)):put(whoosh(),at(w,n)-.28,.14)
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
def grollen(a,b,g): # Erdbeben: tiefes Grollen + Klappern
    d=b-a;q=ax(d);put((noise(d,28,160)*(.7+.3*np.sin(q*19))+.25*noise(d,160,700)*(.5+.5*np.sin(q*31)))*env(d,6,4),a,g)
    for z in np.arange(a+.1,b-.1,.11): put(tick(500+900*rng.random()),z+.04*rng.random(),.05)
def knarz(t,g,f=180,d=.5): q=ax(d);put(np.sign(np.sin(2*np.pi*(f*q+18*np.sin(q*9))))*.25*env(d,8,8)*(.6+.4*np.sin(q*70)),t,g)
grollen(.15,at("und"),.16);put(thud(45,.7),.2,.40)
grollen(at("und"),at("Fällt")-.1,.10)
for i in range(4): put(ding(1900+300*rng.random(),.14),at("und")+.2+i*.5,.035)
grollen(at("Fällt"),at("Meistens"),.10);knarz(at("Fällt")+.1,.16,110,.8);jingle(at("nicht!"),.05)
put(ding(784,.4),at("Trick:"),.06)
for i in range(3): knarz(at("darf")+i*.5,.08,150+20*i,.35)
grollen(at("Ein"),at("Ein",1)-.15,.08)
for i in range(5): put(noise(.10,900,7000)*env(.10,60,14),at("schnell")+i*.16,.11);put(thud(90+20*i,.15),at("schnell")+i*.16,.14)
put(thud(55,.5),at("Risse."),.32)
knarz(at("biegt"),.09,130,.7);wind(at("wie"),at("Dazu")-.1,.06,300,1800)
for i in range(4): put(clank(260,.2),at("wackeligen")+i*.3,.06)
for i in range(6): klack(at("stabile")-.25+i*.15,.09)
jingle(at("Dreiecke."),.05)
for i in range(2): put(np.sin(2*np.pi*(150*ax(.4)+60*ax(.4)**2))*env(.4,15,6),at("Gummilagern.")+i*.3,.07)
grollen(at("Unten"),at("oben",1),.11);grollen(at("oben",1),at("an!"),.03);put(ding(880,.5),at("weniger"),.05)
put(ding(1046,.5),at("Verrückteste:"),.06);wind(at("In"),at("Kugel."),.03,300,1200);jingle(at("Kugel."),.07,(784,988,1318))
ticks(at("660"),at("Tonnen,"),16,.07);put(thud(42,.8),at("Tonnen,"),.42)
ticks(at("so")+.1,at("so")+1.2,22,.06);put(ding(1175,.5),at("Elefanten!"),.05)
for i in range(3): knarz(at("Schwingt")+i*1.3,.07,90,.7)
put(ding(523,.5),at("zurück"),.06);put(ding(392,.6),at("bremst"),.07);put(thud(60,.4),at("bremst"),.22)
wind(at("Vor"),at("aber"),.09,350,2400);grollen(at("aber"),at("2011")-.1,.10)
grollen(at("2011"),at("Und",1),.08);[knarz(at("schwankten")+i*.6,.06,120+30*i,.5) for i in range(4)];jingle(at("stehen!"),.06)
grollen(at("Bebt"),at("Nicht"),.09)
for w in("Nicht","nicht"):
    for j,f in enumerate((311,247)): put(ding(f,.35),at(w)+.2+j*.16,.07)
klack(at("Tisch"),.14);put(thud(95,.25),at("halt"),.22);jingle(at("fest."),.05)
put(ding(880,.4),at("Würdest"),.05);put(ding(1175,.5),at("wohnen?"),.05);jingle(at("Schreib")+.2,.05)
fx=np.clip(fx,-1,1);R=f"aresample={SR}"
subprocess.run(["ffmpeg","-y","-loglevel","error","-f","f32le","-ac","1","-ar",str(SR),"-i","-","fx.wav"],input=fx.astype(np.float32).tobytes(),check=True)
subprocess.run(["ffmpeg","-y","-loglevel","error","-i","voice.mp3","-i","music.mp3","-i","fx.wav","-filter_complex",f"[0]loudnorm=I=-15:TP=-1.5:LRA=11,{R},apad=whole_dur={D},asplit=2[v][sc];[1]atrim=0:{D},loudnorm=I=-20:TP=-2,{R},volume=0.36,afade=t=in:d=0.3,afade=t=out:st={D-2}:d=2[m];[m][sc]sidechaincompress=threshold=0.06:ratio=2:attack=40:release=500[md];[v][md][2]amix=inputs=3:duration=first:normalize=0,alimiter=limit=0.78:level=0,{R}[o]","-map","[o]","-c:a","aac","-b:a","192k","-t",str(D),"mix.m4a"],check=True)
v=np.frombuffer(subprocess.run(["ffmpeg","-loglevel","error","-i","voice.mp3","-af","loudnorm=I=-15:TP=-1.5:LRA=11","-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout,np.float32)
db=lambda a:20*np.log10(np.sqrt(np.mean(a**2))+1e-9)
for i in range(0,N-SR,SR//2):
    a,b=db(v[i:i+SR//2]),db(fx[i:i+SR//2])
    if a>-28 and b>a-6: print(f"{i/SR:.1f}s Stimme {a:.1f} Effekt {b:.1f}")
