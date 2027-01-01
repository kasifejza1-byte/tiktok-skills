# Stimme vorne, Musik leise mit Ducking, Geräusche selbst berechnet (Zeiten aus words.json) -> mix.m4a
import json,sys,numpy as np,subprocess
SR=44100;D=69.5;N=int(D*SR);rng=np.random.default_rng(5);fx=np.zeros(N);W=json.load(open("words.json"))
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
for w,n in(("Das",0),("Aber",0),("Aus",0),("Ein",0),("Mehr",0),("Und",0),("Darin",0),("Das",1),("Und",1),("Es",1),("Wie",0),("Dein",0),("Aber",1),("Deshalb",0),("Danach",0),("Und",2),("Weil",0),("So",0),("Mit",0)):put(whoosh(),at(w,n)-.28,.14)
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
motor(0,at("plötzlich"),.10,48,62);motor(at("plötzlich")-.02,at("Das"),.11,62,165,.8);pfeif(at("plötzlich"),at("Das")-.1,.035);abblasen(at("Das")-.08,.09)
put(clank(260,.5),at("Das")+.05,.12);put(ding(1318,.5),at("Turbo."),.08)
for i,f in enumerate((523,622,740)):put(ding(f,.4),at("Kraft?")+i*.14,.06)
motor(at("Aus"),at("Ein"),.06,60,60);wind(at("Aus"),at("Ein"),.05,200,1200)
for i in range(3):bumm(at("Ein")+.25+i*.60,.13)
for i in range(6):put(ding(700+90*i,.2),at("Mehr")+.1+i*.10,.05)
bumm(at("mehr")-.06,.40)
wind(at("Und"),at("Darin"),.06,500,3200);pfeif(at("Und"),at("Darin"),.02,1200,2400,1)
put(clank(180,.6),at("Darin")+.1,.13);put(ding(880,.4),at("zwei")+.15,.08);put(ding(1175,.4),at("zwei")+.35,.08);put(ding(1568,.5),at("Welle.")-.2,.07)
wind(at("Das",1),at("Und",1),.06,200,1500);pfeif(at("erste"),at("Und",1),.03,300,2600)
pfeif(at("Und",1),at("Wie"),.022,2600,3400,1);wind(at("Es",1),at("Wie"),.05,600,3500);put(thud(70,.4),at("presst"),.25)
pfeif(at("Wie"),at("Bis"),.02,1500,3000);pfeif(at("Bis")-.1,at("Dein"),.03,2500,6500,.7);ticks(at("Bis"),at("150.000")+.9,24,.07);put(thud(48,.5),at("Umdrehungen"),.30)
motor(at("Dein"),at("Aber",1),.07,70,70);put(thud(60,.4),at("6.000."),.3)
for f in(311,294):put(ding(f,.6),at("Problem:"),.07)
wind(at("Gepresste"),at("Deshalb"),.05,300,1800);d=.9;put(noise(d,3000,9000)*env(d,6,2),at("heiß"),.045)
d=1.2;put(noise(d,2000,8000)*env(d,2,2),at("Deshalb")+.3,.05);jingle(at("Kühler."),.06,(1568,1976,2349))
wind(at("Danach"),at("Mehr",1),.05)
for i in range(5):put(ding(600+100*i,.2),at("Mehr",1)+i*.09,.05);put(ding(900+120*i,.2),at("Benzin,")+i*.09,.05)
bumm(at("Wumms!")-.04,.34);motor(at("Wumms!")+.3,at("Und",2),.07,60,120)
motor(at("Und",2),at("Weil"),.06,50,52);ticks(at("Und",2)+.5,at("Weil"),4,.13)
pfeif(at("Weil"),at("So")-.1,.035,200,4800,2);wind(at("Weil"),at("So"),.045,200,1500);abblasen(at("So")-.1,.08)
put(clank(200,.6),at("richtig")-.5,.14);jingle(at("richtig"),.07)
motor(at("Mit"),69.2,.06,85,95);pfeif(at("Mit"),at("oder"),.02,1500,3600);put(ding(1175,.5),at("Was"),.06);jingle(at("Schreib")+.2,.05)
fx=np.clip(fx,-1,1);R=f"aresample={SR}"
subprocess.run(["ffmpeg","-y","-loglevel","error","-f","f32le","-ac","1","-ar",str(SR),"-i","-","fx.wav"],input=fx.astype(np.float32).tobytes(),check=True)
subprocess.run(["ffmpeg","-y","-loglevel","error","-i","voice.mp3","-i","music.mp3","-i","fx.wav","-filter_complex",f"[0]loudnorm=I=-15:TP=-1.5:LRA=11,{R},apad=whole_dur={D},asplit=2[v][sc];[1]atrim=0:{D},loudnorm=I=-20:TP=-2,{R},volume=0.36,afade=t=in:d=0.3,afade=t=out:st={D-2}:d=2[m];[m][sc]sidechaincompress=threshold=0.06:ratio=2:attack=40:release=500[md];[v][md][2]amix=inputs=3:duration=first:normalize=0,alimiter=limit=0.78:level=0,{R}[o]","-map","[o]","-c:a","aac","-b:a","192k","-t",str(D),"mix.m4a"],check=True)
v=np.frombuffer(subprocess.run(["ffmpeg","-loglevel","error","-i","voice.mp3","-af","loudnorm=I=-15:TP=-1.5:LRA=11","-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout,np.float32)
db=lambda a:20*np.log10(np.sqrt(np.mean(a**2))+1e-9)
for i in range(0,N-SR,SR//2):
    a,b=db(v[i:i+SR//2]),db(fx[i:i+SR//2])
    if a>-28 and b>a-6: print(f"{i/SR:.1f}s Stimme {a:.1f} Effekt {b:.1f}")
