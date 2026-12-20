# Langsamer + Pausen (Feedback 2026-12-20): Stimme ohne atempo (1.0), nach jedem Satz +0,25 s Stille,
# zwischen Abschnitten +0,5 s. Schreibt voice.mp3 und tmap.js (neue Zeit -> alte Animationszeit, Knoten an jedem Wortanfang).
import json,subprocess,re,numpy as np
exec(open("words.py").read().split("rep=")[0])  # holt RAW und SPEED
ws=[(w,float(s),float(e)) for w,s,e in (it.split() for it in RAW.split("|"))]
SECTION={"zuvor.","so?","schneller.","an.","Vorwarnung.","out.","zwei."}
SR=44100
pcm=np.frombuffer(subprocess.run(["ffmpeg","-loglevel","error","-i","take1.mp3","-f","s16le","-ac","1","-ar",str(SR),"-"],capture_output=True).stdout,dtype=np.int16)
parts=[];cum=0.0;last=0;knots=[]
for i,(w,s,e) in enumerate(ws):
    knots.append([round(s+cum,3),round(s/SPEED,3)])
    if i<len(ws)-1 and re.search(r"[.?:]$",w):
        extra=0.5 if w in SECTION else 0.25
        cut=int((e+ws[i+1][1])/2*SR);parts+= [pcm[last:cut],np.zeros(int(extra*SR),np.int16)];last=cut;cum+=extra
parts.append(pcm[last:]);out=np.concatenate(parts)
subprocess.run(["ffmpeg","-y","-loglevel","error","-f","s16le","-ac","1","-ar",str(SR),"-i","-","-b:a","192k","voice.mp3"],input=out.tobytes())
open("tmap.js","w").write("const TMAP="+json.dumps(knots)+";\n")
print("Stimme neu:",round(len(out)/SR,2),"s, Pausen gesamt:",round(cum,2),"s, letzter Wortanfang neu:",knots[-1])
