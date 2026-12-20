# Langsamer + Pausen (Feedback 2026-12-20): Stimme take2 ohne atempo, nach jedem Satz +0,25 s Stille,
# zwischen Abschnitten +0,5 s. Schreibt voice.mp3, words.json (Endzeit) und tmap.js
# (Endzeit -> Animationszeit der Szenen, die nach Take 1 mit atempo 1.1 gebaut sind; Knoten an Wortanfängen).
import json,subprocess,re,numpy as np
exec(open("words.py").read().split("rep=")[0])  # RAW (Take 1) und SPEED
old=[float(it.split()[1])/SPEED for it in RAW.split("|")]
ws=[(w,float(s),float(e)) for w,s,e in (it.split() for it in open("take2_words.txt").read().strip().split("|"))]
# Take 2: Satz 4 hat 5 statt 4 Wörter ("Aber was passiert da eigentlich?" statt "Warum knallt das so?")
def old_idx(i): return i if i<20 else (20 if i==20 else (None if i<25 else i-1))
SECTION={"zuvor.","eigentlich?","schneller.","an.","Vorwarnung.","out.","zwei."}
SR=44100
pcm=np.frombuffer(subprocess.run(["ffmpeg","-loglevel","error","-i","take2.mp3","-f","s16le","-ac","1","-ar",str(SR),"-"],capture_output=True).stdout,dtype=np.int16)
parts=[];cum=0.0;last=0;knots=[];words=[]
rep={"Eins":"1","eins":"1","zwei.":"2.","plus":"+"}
for i,(w,s,e) in enumerate(ws):
    oi=old_idx(i)
    if oi is not None: knots.append([round(s+cum,3),round(old[oi],3)])
    words.append({"w":rep.get(w,w),"s":round(s+cum,3),"e":round(e+cum,3)})
    if i<len(ws)-1 and re.search(r"[.?:]$",w):
        extra=0.5 if w in SECTION else 0.25
        cut=int((e+ws[i+1][1])/2*SR);parts+=[pcm[last:cut],np.zeros(int(extra*SR),np.int16)];last=cut;cum+=extra
parts.append(pcm[last:]);out=np.concatenate(parts)
for i in range(len(words)-1): words[i]["e"]=max(words[i]["e"],min(words[i+1]["s"],words[i]["e"]+0.35))
words[-1]["e"]+=0.5
subprocess.run(["ffmpeg","-y","-loglevel","error","-f","s16le","-ac","1","-ar",str(SR),"-i","-","-b:a","192k","voice.mp3"],input=out.tobytes())
json.dump(words,open("words.json","w"),ensure_ascii=False)
open("tmap.js","w").write("const TMAP="+json.dumps(knots)+";\n")
print("Stimme neu:",round(len(out)/SR,2),"s, Pausen:",round(cum,2),"s, letzter Knoten:",knots[-1])
