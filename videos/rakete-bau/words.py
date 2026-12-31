# 8 Kapitel (Daniel, ohne Beschleunigung) + kurze Pausen -> voice.mp3, words.json, timing.json
import json,re,subprocess,numpy as np
SR=44100;LEAD=.05;GAP=1.15;TAIL=4.2
X={"Stück.":.2,"Verrückte:":.45,"auseinanderfliegt?":.45,"mit?":.5,"nicht?":.5,"Fertig!":.5,"dran.":.4,"Seite.":.4,"oben.":.4,"Tonnen.":.3,"dampfen.":.4,"los:":.45,"Drei.":.45,"Zwei.":.45,"Eins.":.45,"Zündung!":1.6,"Triebwerke.":.3,"gut?":.7,"ab.":.6,"Tank?":.4,"Stufe?":.35,"aus.":.7,"landet.":.7,"Aufrecht.":.7,"fliegt.":.4,"zurückkommt.":.7,"mitfliegen?":.4,"wiegt.":.4}
REP={"siebzig":"70","hundert":"100","hundertdreiundachtzig":"183","sechsunddreißigtausend":"36.000","dreitausend":"3.000","neunzig":"90","fünfhundert":"500","achtundzwanzigtausend":"28.000","fünfunddreißig":"35"}
tr=json.load(open("voice/words_raw.json"));T=LEAD;parts=[np.zeros(int(LEAD*SR),np.int16)];out=[];ch=[]
for ci,ws in enumerate(tr):
    pcm=np.frombuffer(subprocess.run(["ffmpeg","-loglevel","error","-i",f"voice/k{ci+1}.mp3","-f","s16le","-ac","1","-ar",str(SR),"-"],capture_output=True,check=True).stdout,np.int16)
    ch.append(round(T,2));last=0;base=T;cum=0
    for i,(w,s,e) in enumerate(ws):
        out.append({"w":REP.get(w,w),"s":round(base+s+cum,3),"e":round(base+e+cum,3),"k":ci+1})
        if i<len(ws)-1 and re.search(r"[.?:!]$",w):
            a=int((e-.08)*SR);b=int((ws[i+1][1]+.03)*SR);k=int(.012*SR)
            en=np.convolve(np.abs(pcm[a:b].astype(float)),np.ones(k)/k,"same");cut=a+int(en.argmin());x=X.get(w,.25)
            parts+=[pcm[last:cut],np.zeros(int(x*SR),np.int16)];last=cut;cum+=x
    parts.append(pcm[last:]);T=base+len(pcm)/SR+cum
    g=GAP if ci<7 else TAIL;parts.append(np.zeros(int(g*SR),np.int16));T+=g
for a,b in zip(out,out[1:]): a["e"]=max(a["e"],min(b["s"],a["e"]+.35))
out[-1]["e"]+=.5
y=np.concatenate(parts)
subprocess.run(["ffmpeg","-y","-loglevel","error","-f","s16le","-ac","1","-ar",str(SR),"-i","-","-b:a","192k","voice.mp3"],input=y.tobytes(),check=True)
json.dump(out,open("words.json","w"),ensure_ascii=False);json.dump({"total":round(T,1),"chapters":ch},open("timing.json","w"))
print("Gesamt",round(T,1),"Kapitel",ch)
for c in range(1,9): print(c," ".join(f"{o['w']}@{o['s']:.1f}" for o in out if o["k"]==c))
