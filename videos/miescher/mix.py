# Geräusche selbst berechnet (0 Credits), an Wörter gekoppelt -> fx.wav; dann Stimme + Musik + Geräusche -> mix.m4a
import json,sys,subprocess,numpy as np,wave
D=float(sys.argv[1]);SR=44100;W=json.load(open("words.json"));fx=np.zeros(int(D*SR)+SR);rng=np.random.default_rng(1)
def at(w,n=1,k="s"): return [q for q in W if q["w"]==w][n-1][k]
def add(t,s,g): i=int(max(0,t)*SR);s=s[:len(fx)-i];fx[i:i+len(s)]+=s*g
T=lambda d:np.arange(int(d*SR))/SR
def pop(f=520): t=T(.12);return np.sin(2*np.pi*(f*t+900*t*t))*np.exp(-t*38)
def lp(x,a): # gleitender Mittelwert als Tiefpass
    return np.convolve(x,np.ones(a)/a,"same")
def whoosh(d=.45): t=T(d);n=rng.standard_normal(len(t));return (lp(n,9)-lp(n,60))*np.sin(np.pi*t/d)**2*1.6
def thud(): t=T(.4);return np.sin(2*np.pi*(95*t-60*t*t))*np.exp(-t*11)
def splat(): t=T(.5);return lp(rng.standard_normal(len(t)),14)*np.exp(-t*10)*2.5+np.sin(2*np.pi*(260*t-230*t*t))*np.exp(-t*12)*.7
def tick(): t=T(.03);return np.sin(2*np.pi*2100*t)*np.exp(-t*190)
def bell(f): t=T(1.3);return sum(np.sin(2*np.pi*f*m*t)*np.exp(-t*(3.2+m))/m for m in(1,2,3))
add(at("stimmt"),thud(),.38);add(at("Das"),whoosh(.35),.25)
for w,n in[("1869",1)]:
    a,b=at("Aber")+.1,at(w)+.9
    for i in range(22): add(a+(b-a)*(i/22)**1.0,tick(),.10)
a,b=at("Erst")+.1,at("später")+.1
for i in range(18): add(a+(b-a)*i/18,tick(),.10)
add(at("In"),whoosh(.25),.15);add(at("Eiter!"),splat(),.4)
for w,n in[("Miescher",1),("gebrauchte",1),("Tübingen.",1),("weiße",1),("Kernen",1),("unbekannten",1),("75",1),("Experiment:",1),("trägt",1),("unser",1),("Crick?",1),("Aufbau.",1),("Bauplan",1),("alten",1)]: add(at(w,n),pop(),.16)
for w,n in[("Du",1),("Friedrich",1),("Sein",1),("Schlossküche",1),("Im",1),("findet",1),("Was",1),("Und",1),("Der",1),("Gefunden",1)]: add(at(w,n)-.2,whoosh(),.16)
for w,f in[("Nuklein.",880),("Erbgut.",1046),("Verbänden.",784)]: add(at(w),bell(f),.10)
add(at("Verbänden.",1,"e")+.1,bell(1046),.09)
fx=np.clip(fx[:int(D*SR)],-1,1);o=wave.open("fx.wav","wb");o.setnchannels(1);o.setsampwidth(2);o.setframerate(SR);o.writeframes((fx*32767).astype(np.int16).tobytes());o.close()
subprocess.run(["ffmpeg","-y","-loglevel","error","-i","voice.mp3","-i","music.mp3","-i","fx.wav","-filter_complex",
f"[0]loudnorm=I=-15:TP=-1.5:LRA=11,aresample=44100,apad=whole_dur={D},asplit=2[v][sc];[1]atrim=0:{D},loudnorm=I=-20:TP=-2,aresample=44100,volume=0.30,afade=t=in:d=0.5,afade=t=out:st={D-1.8}:d=1.8[m];[m][sc]sidechaincompress=threshold=0.06:ratio=2:attack=40:release=500[md];[2]volume=0.8[f];[v][md][f]amix=inputs=3:duration=first:normalize=0,alimiter=limit=0.95[o]","-map","[o]","-ar","44100","-c:a","aac","-b:a","192k","mix.m4a"],check=True)
