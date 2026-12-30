# Stimme vorne, Musik leise mit sanftem Ducking, Werkstatt-Geräusche auf die Animation gelegt -> mix.m4a
import numpy as np,subprocess
SR=44100;D=62.6;N=int(D*SR);rng=np.random.default_rng(1)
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
press,weld,wr,start=[load(f"sfx_{n}.mp3") for n in("press","weld","wrench","start")]
pk=lambda a:int(np.abs(a).argmax())/SR
put(press,11.42-pk(press),.62);put(thud(48,.6),11.42,.6)
put(whoosh(.8),4.4,.28);put(thud(),5.35,.5)
for c in(7.7,14.15,20.7,27.35,43.05,52.95,57.65):put(whoosh(.45),c-.25,.22)
for t in(12.72,13.1,14.85,15.25,15.45,15.75,15.95):put(thud(110),t,.32)
for t in(16.35,18.35):put(weld,t,.20)
for a,d in((21.2,1.7),(23.1,1.9)):
    h=noise(d,2500,9000)*np.minimum(1,np.minimum(np.linspace(0,8,int(d*SR)),np.linspace(8,0,int(d*SR))));put(h,a,.075)
put(whoosh(1.2),33.45,.22);put(whoosh(2.0),37.8,.18);put(thud(60,.4),39.85,.6)
for t in(40.35,40.85):put(wr,t,.30)
for f,t in((1320,41.55),(1760,41.72)):put(ding(f),t,.22)
for t in(43.95,45.1,46.2,47.2):put(whoosh(.3),t-.25,.22);put(thud(95),t+.05,.45)
put(wr,48.35,.32);put(thud(60,.4),49.15,.5);put(ding(990,.35),49.72,.15)
put(start,51.2,.55);put(whoosh(.7),52.25,.4)
for i in range(7):put(ding(700+90*i,.18),58.35+i*.5,.05)
fx=np.clip(fx,-1,1)
subprocess.run(["ffmpeg","-y","-loglevel","error","-f","f32le","-ac","1","-ar",str(SR),"-i","-","fx.wav"],input=fx.astype(np.float32).tobytes(),check=True)
subprocess.run(["ffmpeg","-y","-loglevel","error","-i","voice.mp3","-i","music.mp3","-i","fx.wav","-filter_complex",f"[0]loudnorm=I=-15:TP=-1.5:LRA=11,aresample={SR},apad=whole_dur={D},asplit=2[v][sc];[1]atrim=0:{D},loudnorm=I=-20:TP=-2,aresample={SR},volume=0.34,afade=t=in:d=0.4,afade=t=out:st={D-1.8}:d=1.8[m];[m][sc]sidechaincompress=threshold=0.06:ratio=2:attack=40:release=500[md];[v][md][2]amix=inputs=3:duration=first:normalize=0,alimiter=limit=0.94:level=0[o]","-map","[o]","-c:a","aac","-b:a","192k","-t",str(D),"mix.m4a"],check=True)
