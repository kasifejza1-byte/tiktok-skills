# Stimme vorne; Musik A (Bau) -> B (Start, ab 147,5 s) leise mit Ducking; alle Geräusche selbst berechnet -> mix.m4a
import numpy as np,subprocess
SR=44100;D=244.4;N=int(D*SR);rng=np.random.default_rng(3);fx=np.zeros(N)
def put(a,t,g=1.):
    i=int(t*SR);n=min(len(a),N-i);fx[i:i+n]+=a[:n]*g
def noise(d,lo,hi):
    n=int(d*SR);F=np.fft.rfft(rng.standard_normal(n));f=np.fft.rfftfreq(n,1/SR);F[(f<lo)|(f>hi)]=0;y=np.fft.irfft(F,n);return y/np.abs(y).max()
def ax(d): return np.arange(int(d*SR))/SR
def whoosh(d=.5): y=noise(d,300,2600);return y*np.sin(np.linspace(0,np.pi,len(y)))**2
def thud(f=85,d=.22): q=ax(d);return np.sin(2*np.pi*f*q*(1-.8*q))*np.exp(-q*22)+.25*noise(d,1500,5000)[:len(q)]*np.exp(-q*70)
def clank(f=420,d=.35): q=ax(d);return sum(np.sin(2*np.pi*f*m*q)*a for m,a in((1,1),(2.76,.6),(5.4,.35)))*np.exp(-q*14)*.5
def ding(f=1320,d=.7): q=ax(d);return (np.sin(2*np.pi*f*q)+.5*np.sin(2*np.pi*f*1.5*q))*np.exp(-q*7)*.6
def roar(d,lo,hi,env): y=noise(d,lo,hi);return y*np.interp(np.linspace(0,1,len(y)),*zip(*env))
def tone(d,f0,f1,env): q=ax(d);f=np.linspace(f0,f1,len(q));return np.sin(2*np.pi*np.cumsum(f)/SR)*np.interp(np.linspace(0,1,len(q)),*zip(*env))
def rocket(d,env): return .75*roar(d,35,320,env)+.35*roar(d,320,1600,env)
for c in(5.45,12.4,18.2,22.4,26.35,30.65,34,49.25,52.6,58.95,72.75,77.05,82.8,87,94.75,103.5,106.2,119.85,124.3,148,159.8,190.5,195.4,198.1,208.85,213.4,217.95,225.2,230.2,236.6):put(whoosh(.45),max(0,c-.25),.20)
put(tone(1.5,260,620,[(0,0),(.1,1),(.9,1),(1,0)]),.35,.05);put(ding(1320),1.9,.15)
for i in range(14):put(thud(70+rng.integers(20),.14),3.75+i*.075,.16)
for i in range(3):put(whoosh(.5),16.2+i*.15,.12)
put(whoosh(1.2),20.6,.26);put(thud(60,.4),29.0,.45)
for i in range(3):put(clank(300+40*i),31.0+i*.22,.13)
put(tone(1.1,120,180,[(0,0),(.2,1),(.8,1),(1,0)]),32.3,.10);put(clank(240,.5),33.85,.22)
put(tone(5.2,190,210,[(0,0),(.1,1),(.95,1),(1,0)]),36.4,.035);put(roar(5.2,300,1500,[(0,0),(.1,1),(.95,1),(1,0)]),36.4,.05)
for i in range(6):put(clank(260+18*i,.4),42.2+i*.26,.20)
put(ding(1320),48.1,.18);put(ding(1320),50.7,.18)
put(thud(70,.35),57.0,.7);y=noise(.4,900,7000);put(y*np.exp(-ax(.4)[:len(y)]*9),57.0,.30);put(ding(1568),57.3,.15)
for s in(62.6,66.3):put(roar(2.2,250,1200,[(0,0),(.1,1),(.8,.8),(1,0)]),s,.09)
put(roar(3.4,3000,9000,[(0,0),(.2,1),(1,0)]),69.2,.035);y=noise(.7,2000,8000);put(y*np.exp(-ax(.7)[:len(y)]*5),81.1,.10)
put(thud(55,.4),84.0,.5);put(tone(6.0,90,900,[(0,0),(.4,.8),(.9,1),(1,0)]),88.5,.035)
for i in range(20):put(thud(160,.06),92.0+i*.065,.08)
put(rocket(6.6,[(0,0),(.08,1),(.85,.7),(1,0)]),96.75,.16);put(rocket(2.7,[(0,0),(.1,1),(.8,1),(1,0)]),103.5,.12)
put(roar(4.0,300,1300,[(0,0),(.2,1),(.9,.8),(1,0)]),110.8,.07);put(rocket(3.9,[(0,0),(.12,1),(.85,.8),(1,0)]),115.9,.13)
for i in range(9):put(clank(330+14*i,.3),120.45+i*.28,.18)
put(clank(220,.5),128.85,.28)
for i in range(4):put(clank(300+20*i,.3),130.7+i*.12,.15);put(clank(380+20*i,.3),132.9+i*.12,.13)
put(clank(210,.5),136.2,.28);put(clank(340,.4),142.2,.18);put(clank(190,.6),144.6,.30);put(ding(1320),147.05,.18);put(ding(1760),147.2,.18)
put(tone(2.0,75,105,[(0,0),(.15,1),(.9,1),(1,0)]),149.75,.06);put(thud(50,.5),151.6,.5)
put(roar(8,2500,8000,[(0,0),(.3,1),(.9,.8),(1,0)]),154.2,.035)
for t in(161.3,162.3,163.2):put(thud(62,.4),t,.6);put(ding(880,.4),t,.12)
put(rocket(18.4,[(0,0),(.03,1),(.12,.80),(.15,.42),(.46,.42),(.50,.62),(.58,.70),(.62,.38),(.95,.30),(1,0)]),164.25,.42)
put(rocket(6.4,[(0,.8),(.8,.6),(1,0)]),182.6,.10);put(thud(48,.6),189.35,.75);put(whoosh(1.0),189.4,.25)
put(rocket(7.5,[(0,0),(.08,1),(.9,.8),(1,0)]),191.0,.07);put(clank(260,.5),196.35,.25)
put(ding(1320),200.3,.15);put(ding(1760),200.5,.15);put(whoosh(2.4),205.2,.12)
put(tone(3.4,520,150,[(0,0),(.4,.6),(1,1)]),209.0,.035);y=noise(1.6,120,5000);put(y*np.exp(-ax(1.6)[:len(y)]*3),212.45,.42)
put(rocket(1.1,[(0,0),(.2,1),(.7,.9),(1,0)]),214.9,.24);put(clank(420,.3),216.3,.15)
put(rocket(4.4,[(0,0),(.35,.45),(.8,.8),(.96,1),(1,0)]),217.95,.26);put(clank(230,.5),220.0,.22);put(thud(48,.6),222.1,.7);put(ding(1320),222.25,.18);put(ding(1760),222.4,.18)
for i in range(18):put(ding(700+30*i,.14),226.25+i*.11,.04)
put(rocket(5.3,[(0,0),(.1,1),(.6,.5),(.75,.7),(1,0)]),231.2,.13);put(thud(60,.4),236.4,.4)
fx=np.clip(fx,-1,1);R="aresample=44100"
subprocess.run(["ffmpeg","-y","-loglevel","error","-f","f32le","-ac","1","-ar",str(SR),"-i","-","fx.wav"],input=fx.astype(np.float32).tobytes(),check=True)
subprocess.run(["ffmpeg","-y","-loglevel","error","-i","voice.mp3","-i","music_a.mp3","-i","music_b.mp3","-i","fx.wav","-filter_complex",f"[0]loudnorm=I=-15:TP=-1.5:LRA=11,{R},apad=whole_dur={D},asplit=2[v][sc];[1]loudnorm=I=-20:TP=-2,{R},afade=t=in:d=0.4,afade=t=out:st=147.3:d=2.6,apad=whole_dur={D}[a];[2]loudnorm=I=-20:TP=-2,{R},afade=t=in:d=1.2,adelay=147500:all=1,atrim=0:{D},afade=t=out:st={D-2.4}:d=2.4[b];[a][b]amix=inputs=2:normalize=0,volume=0.34[m];[m][sc]sidechaincompress=threshold=0.06:ratio=2:attack=40:release=500[md];[v][md][3]amix=inputs=3:duration=first:normalize=0,alimiter=limit=0.94:level=0,{R}[o]","-map","[o]","-c:a","aac","-b:a","192k","-t",str(D),"mix.m4a"],check=True)
# Kontrolle: Effekte gegen Stimme je 2 s (Stimme auf -15 LUFS gerechnet)
v=np.frombuffer(subprocess.run(["ffmpeg","-loglevel","error","-i","voice.mp3","-af","loudnorm=I=-15:TP=-1.5:LRA=11","-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout,np.float32)
db=lambda a:20*np.log10(np.sqrt(np.mean(a**2))+1e-9)
for i in range(0,N-SR,SR): 
    a,b=db(v[i:i+SR]),db(fx[i:i+SR])
    if a>-30 and b>a-7: print(f"{i/SR:.0f}s Stimme {a:.1f} Effekt {b:.1f}")
