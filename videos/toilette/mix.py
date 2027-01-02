# Stimme vorne, Musik leise mit Ducking, Geräusche selbst berechnet (Zeiten aus words.json) -> mix.m4a
import json,sys,numpy as np,subprocess
SR=44100;D=65.3;N=int(D*SR);rng=np.random.default_rng(5);fx=np.zeros(N);W=json.load(open("words.json"))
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
for w,n in(("Wo",0),("Zu",0),("Im",0),("Darum",0),("Draußen",0),("Drückst",0),("Durch",0),("Und",0),("Also",0),("bis",0),("Kannst",0),("Ausgekippt",0),("Erst",0),("Nur",0),("Gehst",0)):put(whoosh(),at(w,n)-.28,.14)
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
k0=at("knallt!")
jet(0,k0,.02);put(tick(1500),at("Spülen,")-.1,.30);put(clank(900,.12),at("Spülen,")-.1,.10);sog(k0-.05,.95,.085,.26)
jet(at("Wo"),at("Zu"),.055)
for i in range(4): put(ding(1400-170*i,.16),at("Fällt")+.15+i*.2,.06)
put(thud(52,.6),at("Nein!"),.28);put(ding(311,.5),at("Nein!"),.08)
wasser(at("Zu"),at("Im"),.075)
jet(at("Im"),at("Darum"),.05);put(thud(70,.4),at("So"),.25);d=.9;put(np.sin(2*np.pi*np.cumsum(np.linspace(420,110,int(d*SR)))/SR)*env(d,5,4),at("schwer.")-.3,.07);put(thud(45,.6),at("schwer.")+.45,.35)
wind(at("Darum"),at("Draußen"),.05,400,2200);jingle(at("Arbeit."),.045)
wind(at("Draußen"),at("In"),.045,900,3500);jet(at("In"),at("Drückst"),.045);put(ding(1046,.4),at("Kabine"),.06)
for i in range(5): put(tick(500+120*i),at("viel",2)+i*.1,.09)
put(tick(1500),at("Knopf,")-.1,.28);klack(at("Klappe")-.1,.20);sog(at("Klappe"),at("Die")-at("Klappe"),.05,.2)
sog(at("Die"),at("Deshalb")-at("Die"),.065,.25)
for i in range(3): put(noise(.16,1500,7000)*env(.16,20,9),at("reißt")+i*.55,.06)
for i in range(2): sog(at("Deshalb")+i*.95,.9,.05,.22)
for q in np.arange(at("Durch")+.1,at("Tank.")-.1,.17): put(thud(190+60*rng.random(),.10),q,.10)
wind(at("Durch"),at("Tank."),.05,500,2600);put(thud(62,.5),at("Tank.")-.1,.40);put(clank(210,.5),at("Tank.")-.1,.10)
wind(at("Und"),at("Also"),.03,200,900);put(ding(523,.4),at("Boden?"),.06);put(ding(392,.5),at("Da"),.06)
motor(at("Also"),at("bis"),.07,70,150);surr(at("Also"),at("bis"),.025,240,520)
jet(at("bis"),at("Kannst"),.055);motor(at("bis"),at("5.000")+.5,.03,140,150);ticks(at("bis"),at("5.000")+.4,16,.06);jingle(at("Metern"),.06)
for f in(311,294):put(ding(f,.6),at("festgesaugt"),.06)
put(ding(880,.4),at("Ein"),.05);put(ding(880,.4),at("Puppe"),.05);put(noise(.12,900,4000)*env(.12,30,12),at("Sie")+.25,.12);jingle(at("kleben!"),.06)
jet(at("Ausgekippt"),at("Erst"),.045);klack(at("Flug",0),.12)
motor(at("Erst"),at("Lastwagen")+.3,.06,60,42)
for i in range(4): put(ding(1000,.14),at("Landung")+i*.28,.045)
oel(at("pumpt"),at("Nur")-.1,.07);motor(at("pumpt"),at("Nur")-.1,.03,95,95)
jet(at("Nur"),at("Gehst"),.05)
for i in range(9): put(ding(1900+900*rng.random(),.22),at("gefriert")+i*.15,.04)
put(ding(1568,.7),at("Eis!"),.07)
for i in range(8): put(tick(420+(i%2)*120),at("Gehst")+.1+i*.31,.10)
put(ding(1175,.5),at("oder"),.06);jingle(at("Schreib")+.2,.05)
fx=np.clip(fx,-1,1);R=f"aresample={SR}"
subprocess.run(["ffmpeg","-y","-loglevel","error","-f","f32le","-ac","1","-ar",str(SR),"-i","-","fx.wav"],input=fx.astype(np.float32).tobytes(),check=True)
subprocess.run(["ffmpeg","-y","-loglevel","error","-i","voice.mp3","-i","music.mp3","-i","fx.wav","-filter_complex",f"[0]loudnorm=I=-15:TP=-1.5:LRA=11,{R},apad=whole_dur={D},asplit=2[v][sc];[1]atrim=0:{D},loudnorm=I=-20:TP=-2,{R},volume=0.36,afade=t=in:d=0.3,afade=t=out:st={D-2}:d=2[m];[m][sc]sidechaincompress=threshold=0.06:ratio=2:attack=40:release=500[md];[v][md][2]amix=inputs=3:duration=first:normalize=0,alimiter=limit=0.78:level=0,{R}[o]","-map","[o]","-c:a","aac","-b:a","192k","-t",str(D),"mix.m4a"],check=True)
v=np.frombuffer(subprocess.run(["ffmpeg","-loglevel","error","-i","voice.mp3","-af","loudnorm=I=-15:TP=-1.5:LRA=11","-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout,np.float32)
db=lambda a:20*np.log10(np.sqrt(np.mean(a**2))+1e-9)
for i in range(0,N-SR,SR//2):
    a,b=db(v[i:i+SR//2]),db(fx[i:i+SR//2])
    if a>-28 and b>a-6: print(f"{i/SR:.1f}s Stimme {a:.1f} Effekt {b:.1f}")
