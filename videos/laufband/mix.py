# Stimme vorne, Musik leise mit Ducking, Geräusche selbst berechnet (Zeiten aus words.json) -> mix.m4a
import json,sys,numpy as np,subprocess
SR=44100;D=63.6;N=int(D*SR);rng=np.random.default_rng(5);fx=np.zeros(N);W=json.load(open("words.json"))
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
end=lambda w,n=0:[o["e"] for o in W if o["w"]==w][n]
def count(a,b): # Countdown 3-2-1 mit Uhrticken, letzter Schlag höher
    d=(b-a)/3
    for i in range(3):
        put(ding((659,659,880)[i],.45),a+i*d,.16);put(thud(58,.3),a+i*d,.30)
        for j in range(1,4):put(tick(1700+200*i),a+i*d+j*d/4,.13)
    n=noise(.7,300,5000)*(ax(.7)/.7)**2;put(n,b-.7,.10)
def loesung(t): jingle(t,.15,(784,988,1318,1568));put(thud(64,.4),t,.35)
def falsch(t): put(thud(64,.4),t,.35);[put(ding(f,.5),t+i*.12,.13) for i,f in enumerate((392,311))];jingle(t+.25,.07,(784,988,1318))
def wind2(a,b,g): wind(a,b,g,80,700);wind(a,b,g*.5,700,3000)
H=at("Hebt");J=at("Ja!")
put(whoosh(),H,.14);put(thud(55,.5),.02,.3);wind2(H,J,.05)
loesung(J);motor(J,at("Und")+.2,.05,70,130);wind(J,at("Nimm"),.025,300,1500)
for w,n in(("Und",0),("Nimm",0),("Seine",0),("Läuft",0),("Beim",0),("Seine",1),("Den",0),("Sie",1),("Stell",0),("Das",0),("Die",0),("Also",0),("Luft",1),("Das",1),("2008",0),("Selbst",0),("Und",1),("Hattest",0)):put(whoosh(),at(w,n)-.25,.14)
motor(at("Seine"),at("Läuft"),.05,45,80);motor(at("Läuft"),at("Beim")-.1,.05,80,95)
for f in(311,233):put(ding(f,.6),at("stehen!")+(.1 if f>300 else .3),.08)
put(thud(58,.4),at("bleibt"),.25)
put(ding(300,.5),at("keinen"),.10);ticks(at("Sie"),at("Den"),11,.05)
wind2(at("Triebwerke.")-.2,at("Stell")-.1,.045);pfeif(at("Triebwerke.")-.2,at("Stell")-.1,.012,600,1900)
jingle(at("schiebt"),.06,(784,988))
put(ding(988,.4),at("Rollschuhen"),.08);ticks(at("ziehst"),at("Die"),8,.045);jingle(at("klappt,"),.09,(784,988,1318));motor(at("auch"),at("Die")-.1,.03,60,70)
ticks(at("Die"),at("Also")-.1,20,.06);put(ding(1175,.4),at("doppelt"),.09)
motor(at("Also"),at("Das",1)-.1,.045,80,180);wind2(at("Also"),at("Das",1)-.1,.05);jingle(at("hebt"),.12,(784,988,1318,1568))
put(ding(880,.5),at("getestet:"),.08);motor(at("2008"),at("Und",1),.022,70,80);put(noise(1.2,500,4000)*env(1.2),at("Plane"),.05)
put(thud(50,.7),at("glaubte"),.28)
motor(at("Und",1),at("Hattest")-.1,.05,90,170);jingle(at("Es"),.13,(988,1318,1568,2093));wind(at("Es"),at("Hattest")-.1,.03,300,1500)
for i,f in enumerate((784,988)):put(ding(f,.5),at("Hattest")+.3+.2*i,.08)
jingle(at("Schreib"),.07)
fx=np.clip(fx,-1,1);R=f"aresample={SR}"
subprocess.run(["ffmpeg","-y","-loglevel","error","-f","f32le","-ac","1","-ar",str(SR),"-i","-","fx.wav"],input=fx.astype(np.float32).tobytes(),check=True)
subprocess.run(["ffmpeg","-y","-loglevel","error","-i","voice.mp3","-i","music.mp3","-i","fx.wav","-filter_complex",f"[0]loudnorm=I=-15:TP=-1.5:LRA=11,{R},apad=whole_dur={D},asplit=2[v][sc];[1]atrim=0:{D},loudnorm=I=-20:TP=-2,{R},volume=0.36,afade=t=in:d=0.3,afade=t=out:st={D-2}:d=2[m];[m][sc]sidechaincompress=threshold=0.06:ratio=2:attack=40:release=500[md];[v][md][2]amix=inputs=3:duration=first:normalize=0,alimiter=limit=0.78:level=0,{R}[o]","-map","[o]","-c:a","aac","-b:a","192k","-t",str(D),"mix.m4a"],check=True)
v=np.frombuffer(subprocess.run(["ffmpeg","-loglevel","error","-i","voice.mp3","-af","loudnorm=I=-15:TP=-1.5:LRA=11","-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout,np.float32)
db=lambda a:20*np.log10(np.sqrt(np.mean(a**2))+1e-9)
for i in range(0,N-SR,SR//2):
    a,b=db(v[i:i+SR//2]),db(fx[i:i+SR//2])
    if a>-28 and b>a-6: print(f"{i/SR:.1f}s Stimme {a:.1f} Effekt {b:.1f}")
