# Daniel ohne Beschleunigung + kurze Pausen -> voice.mp3, words.json
import json,re,subprocess,numpy as np
SR=44100;X={"alle?":.2,"fies!":.25,"mit.":.3,"das?":3.1,"Bremsscheibe!":.3,"heiß.":.45,"schwerer.":3.1,"Zündkerze!":.3,"Funken.":.1,"Sekunde!":.4,"Propeller.":3.1,"Turbolader!":.3,"Minute.":.4,"ernst.":3.0,"Nockenwelle!":.3,"auf.":.15,"atmen.":.5,"Kanäle.":.25,"Edelmetall.":.25,"Diebe.":3.1,"es?":.3,"nicht!":.3,"Kommentare.":.25};TAIL=2.4
d=json.load(open("words_raw.json"));d=d.get("words",d) if isinstance(d,dict) else d
ws=[(w["text"],w["start"],w["end"]) for w in d if w.get("type","word")=="word"]
pcm=np.frombuffer(subprocess.run(["ffmpeg","-loglevel","error","-i","voice_raw.mp3","-f","s16le","-ac","1","-ar",str(SR),"-"],capture_output=True,check=True).stdout,np.int16)
out=[];parts=[];last=0;cum=0
for i,(w,s,e) in enumerate(ws):
    out.append({"w":w,"s":round(s+cum,3),"e":round(e+cum,3)})
    if i<len(ws)-1 and re.search(r"[.?!]$",w):
        a=int((e-.06)*SR);b=int((ws[i+1][1]+.02)*SR);k=int(.012*SR);en=np.convolve(np.abs(pcm[a:b].astype(float)),np.ones(k)/k,"same");cut=a+int(en.argmin());x=X.get(w,.10)
        parts+=[pcm[last:cut],np.zeros(int(x*SR),np.int16)];last=cut;cum+=x
parts+=[pcm[last:],np.zeros(int(TAIL*SR),np.int16)];y=np.concatenate(parts)
for a,b in zip(out,out[1:]): a["e"]=max(a["e"],min(b["s"],a["e"]+.35))
out[-1]["e"]+=.4
subprocess.run(["ffmpeg","-y","-loglevel","error","-f","s16le","-ac","1","-ar",str(SR),"-i","-","-b:a","192k","voice.mp3"],input=y.tobytes(),check=True)
for o in out: o["w"]={"hundertfünfzigtausend":"150.000","fünfzig":"50"}.get(o["w"],o["w"])
json.dump(out,open("words.json","w"),ensure_ascii=False);print(round(len(y)/SR,2)," ".join(f"{o['w']}@{o['s']:.1f}" for o in out))
