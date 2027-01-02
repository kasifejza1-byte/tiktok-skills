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
for w,n in(("Aber",0),("Wir",0),("Ganz",0),("Stell",0),("Nur",0),("Deshalb",0),("Und",0),("Dahinter",0),("Zahnräder,",0),("Und",1),("Perfekt",0),("Verbindest",0),("Perfekt",1),("Und",2),("Das",0),("Festhalten",0),("Ein",0),("Das",2),("Und",3),("Automatik",0)):put(whoosh(),at(w,n)-.28,.14)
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
s0=at("schaltet");G=[0,s0-.95,s0-.15,s0+.5,s0+1.1,at("Aber")]
for a,b in zip(G,G[1:]): motor(a,b,.085,70,120)
for g in G[1:5]: klack(g,.13)
put(ding(523,.4),at("eigentlich?"),.06);put(ding(622,.4),at("eigentlich?")+.15,.06)
d=.9;put(noise(d,2500,9000)*env(d,4,4)*(1+.5*np.sin(ax(d)*240)),at("Wir")+.5,.06);put(clank(300,.5),at("auf."),.13)
rad(at("Ganz"),at("Stell"),14,.05);put(ding(1175,.5),at("Wandler."),.07)
wind(at("Pustet")-.2,at("Nur"),.07,250,1800);motor(at("Pustet")-.2,at("Nur"),.02,90,110)
oel(at("Nur"),at("Deshalb"),.10);put(ding(880,.5),at("Öl"),.07)
motor(at("Deshalb"),at("Und")+.5,.07,45,45);put(ding(1046,.4),at("Und")+.45,.06);motor(at("Und")+.5,at("Dahinter"),.07,48,62)
rad(at("Dahinter"),at("Zahnräder,"),14,.05);jingle(at("Trick:"),.06)
rad(at("Zahnräder,"),at("Hältst"),11,.06);put(ding(1568,.5),at("Sonne"),.06)
klack(at("Hältst")+.45,.30);rad(at("Hältst")+.5,at("Perfekt"),11,.05);put(ding(392,.5),at("langsam,"),.06);put(thud(50,.5),at("viel"),.30)
motor(at("Perfekt"),at("Verbindest"),.09,50,110);jingle(at("Anfahren!"),.05)
rad(at("Verbindest"),at("dreht",2)-.1,11,.05);klack(at("dreht",2)-.1,.30);motor(at("dreht",2),at("Perfekt",1),.03,140,160);put(ding(1318,.5),at("genauso"),.07)
motor(at("Perfekt",1),at("Und",2),.05,120,165);wind(at("Perfekt",1),at("Und",2),.06,400,3000)
rad(at("Und",2),at("Das"),11,.05);klack(at("Planeten",1)+.1,.28);put(ding(494,.4),at("rückwärts."),.06);put(ding(370,.5),at("rückwärts.")+.15,.06)
motor(at("Das"),at("Festhalten"),.06,60,75)
for i in range(3): put(ding(1000,.22),at("Das")+.1+i*.5,.05)
klack(at("Festhalten")+.4,.28);put(noise(.3,800,5000)*env(.3,20,5),at("loslassen:"),.06);klack(at("Kupplungen")+.4,.30);oel(at("Kupplungen"),at("Ein"),.10)
for i in range(3): put(ding(1400+200*i,.2),at("Ein")+.25+i*.35,.06)
for i in range(7): put(tick(1800+rng.random()*900),at("Ein")+.1+i*.12,.10)
jingle(at("wann."),.05);rad(at("Das",2),at("Und",3),18,.05);klack(at("Zehntelsekunden.")+.05,.34)
n0=at("Und",3)+.2;n1=at("acht")+.3
for i in range(8): put(ding(587*2**(i*1.5/12),.25),n0+i*(at("acht")-at("Und",3))/8,.05)
motor(at("Und",3),at("Automatik"),.06,90,140)
klack(at("Automatik")+.9,.16);klack(at("oder")+.2,.18);put(ding(1175,.5),at("Was"),.06);jingle(at("Schreib")+.2,.05)
fx=np.clip(fx,-1,1);R=f"aresample={SR}"
subprocess.run(["ffmpeg","-y","-loglevel","error","-f","f32le","-ac","1","-ar",str(SR),"-i","-","fx.wav"],input=fx.astype(np.float32).tobytes(),check=True)
subprocess.run(["ffmpeg","-y","-loglevel","error","-i","voice.mp3","-i","music.mp3","-i","fx.wav","-filter_complex",f"[0]loudnorm=I=-15:TP=-1.5:LRA=11,{R},apad=whole_dur={D},asplit=2[v][sc];[1]atrim=0:{D},loudnorm=I=-20:TP=-2,{R},volume=0.36,afade=t=in:d=0.3,afade=t=out:st={D-2}:d=2[m];[m][sc]sidechaincompress=threshold=0.06:ratio=2:attack=40:release=500[md];[v][md][2]amix=inputs=3:duration=first:normalize=0,alimiter=limit=0.78:level=0,{R}[o]","-map","[o]","-c:a","aac","-b:a","192k","-t",str(D),"mix.m4a"],check=True)
v=np.frombuffer(subprocess.run(["ffmpeg","-loglevel","error","-i","voice.mp3","-af","loudnorm=I=-15:TP=-1.5:LRA=11","-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout,np.float32)
db=lambda a:20*np.log10(np.sqrt(np.mean(a**2))+1e-9)
for i in range(0,N-SR,SR//2):
    a,b=db(v[i:i+SR//2]),db(fx[i:i+SR//2])
    if a>-28 and b>a-6: print(f"{i/SR:.1f}s Stimme {a:.1f} Effekt {b:.1f}")
