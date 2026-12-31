# Stimme vorne, Musik leise mit sanftem Ducking, Geräusche auf die Animation gelegt -> mix.m4a
import numpy as np,subprocess
SR=44100;D=64.6;N=int(D*SR);rng=np.random.default_rng(1)
def load(f,af="anull"): return np.frombuffer(subprocess.run(["ffmpeg","-loglevel","error","-i",f,"-af",af,"-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True,check=True).stdout,np.float32).copy()
fx=np.zeros(N)
def put(a,t,g=1.):
    i=int(t*SR);
    if i<0:a=a[-i:];i=0
    n=min(len(a),N-i);fx[i:i+n]+=a[:n]*g
def noise(d,lo,hi):
    n=int(d*SR);F=np.fft.rfft(rng.standard_normal(n));f=np.fft.rfftfreq(n,1/SR);F[(f<lo)|(f>hi)]=0;y=np.fft.irfft(F,n);return y/np.abs(y).max()
def whoosh(d=.5): y=noise(d,300,2600);return y*np.sin(np.linspace(0,np.pi,len(y)))**2
def thud(f=85,d=.22): q=np.arange(int(d*SR))/SR;return np.sin(2*np.pi*f*q*(1-.8*q))*np.exp(-q*22)+.25*noise(d,1500,5000)*np.exp(-q*70)
def ding(f=1320,d=.7): q=np.arange(int(d*SR))/SR;return (np.sin(2*np.pi*f*q)+.5*np.sin(2*np.pi*f*1.5*q))*np.exp(-q*7)*.6
def slow(a,f): n=int(len(a)*f);return np.interp(np.linspace(0,len(a)-1,n),np.arange(len(a)),a)   # tiefer + länger = riesiges Metall
rivet,jet,creak=[load(f"sfx_{n}.mp3") for n in("rivet","jet","creak")]
rivet,jet,creak=[a/np.abs(a).max() for a in(rivet,jet,creak)]
def roar(d,lo,hi,env): y=noise(d,lo,hi);return y*np.interp(np.linspace(0,1,len(y)),*zip(*env))
def fade(a): n=int(.04*SR);a=a.copy();a[:n]*=np.linspace(0,1,n);a[-n:]*=np.linspace(1,0,n);return a
put(whoosh(1.4),4.2,.26);put(thud(60,.4),5.5,.5);put(roar(2.6,60,900,[(0,0),(.35,1),(.7,.8),(1,0)]),5.8,.22)
for c in(8.55,14.95,22.35,24.45,30.9,43.7,56,59.98):put(whoosh(.45),c-.25,.22)
for t in(9.1,9.6,10.1,10.6):put(thud(95),t,.28)
put(whoosh(.9),12.1,.22);put(thud(50,.5),13.0,.6)
for t in(13.42,14.15):put(fade(rivet[:int(.75*SR)]),t,.30)
put(roar(7.4,70,700,[(0,.5),(.1,1),(.9,1),(1,0)]),14.95,.10)
put(whoosh(.7),22.4,.20);put(whoosh(1.3),22.8,.18);put(thud(55,.4),24.15,.5)
put(roar(3.6,90,420,[(0,0),(.1,1),(.9,1),(1,0)]),24.7,.07);put(thud(48,.6),29.95,.75);put(ding(1320),30.0,.22)
put(fade(slow(creak,2.6)),35.3,.30);put(fade(slow(creak,3.4)),37.4,.18)
put(thud(80,.3),40.7,.45);put(ding(1320),42.5,.22);put(ding(1760),42.67,.22)
for t in(45.75,47.45,48.85):put(whoosh(.35),t-.35,.24);put(thud(85),t,.5)
put(fade(rivet[:int(.5*SR)]),49.0,.14)
for i in range(16):put(thud(150+6*i,.08),50.05+i*.035,.12)
h=noise(1.05,2500,9000)*np.minimum(1,np.minimum(np.linspace(0,8,int(1.05*SR)),np.linspace(8,0,int(1.05*SR))));put(h,51.2,.08)
put(roar(4.6,50,1600,[(0,.1),(.25,.7),(.42,1),(.62,.55),(1,0)]),52.6,.34);put(fade(slow(jet,2.0)),53.0,.38)
for i in range(12):put(ding(700+45*i,.16),56.35+i*.21,.045)
for i in range(5):put(ding(880+110*i,.3),60.9+i*.62,.07)
fx=np.clip(fx,-1,1)
subprocess.run(["ffmpeg","-y","-loglevel","error","-f","f32le","-ac","1","-ar",str(SR),"-i","-","fx.wav"],input=fx.astype(np.float32).tobytes(),check=True)
subprocess.run(["ffmpeg","-y","-loglevel","error","-i","voice.mp3","-i","music.mp3","-i","fx.wav","-filter_complex",f"[0]loudnorm=I=-15:TP=-1.5:LRA=11,aresample={SR},apad=whole_dur={D},asplit=2[v][sc];[1]atrim=0:{D},loudnorm=I=-20:TP=-2,aresample={SR},volume=0.34,afade=t=in:d=0.4,afade=t=out:st={D-1.8}:d=1.8[m];[m][sc]sidechaincompress=threshold=0.06:ratio=2:attack=40:release=500[md];[v][md][2]amix=inputs=3:duration=first:normalize=0,alimiter=limit=0.94:level=0[o]","-map","[o]","-c:a","aac","-b:a","192k","-t",str(D),"mix.m4a"],check=True)
