# Daniel ohne Beschleunigung + kurze Pausen -> voice.mp3, words.json
import json,re,subprocess,numpy as np
SR=44100;X={"Wolkenkratzer!":.2,"um?":.3,"nicht!":.25,"wackeln!":.3,"Risse.":.25,"Wind.":.25,"Streben.":.1,"Dreiecke.":.3,"Gummilagern.":.2,"an!":.25,"Kugel.":.3,"Elefanten!":.3,"ihn.":.3,"Beben.":.25,"minutenlang.":.15,"stehen!":.3,"dir?":.15,"Aufzug!":.15,"fest.":.3,"wohnen?":.2};TAIL=2.2
d=json.load(open("words_raw.json"));d=d.get("words",d) if isinstance(d,dict) else d
ws=[(w["text"],w["start"],w["end"]) for w in d if w.get("type","word")=="word"]
pcm=np.frombuffer(subprocess.run(["ffmpeg","-loglevel","error","-i","voice_raw.mp3","-f","s16le","-ac","1","-ar",str(SR),"-"],capture_output=True,check=True).stdout,np.int16)
out=[];parts=[];last=0;cum=0
for i,(w,s,e) in enumerate(ws):
    out.append({"w":w,"s":round(s+cum,3),"e":round(e+cum,3)})
    if i<len(ws)-1 and re.search(r"[.?!]$",w):
        a=int((e-.06)*SR);b=int((ws[i+1][1]+.02)*SR);k=int(.012*SR);en=np.convolve(np.abs(pcm[a:b].astype(float)),np.ones(k)/k,"same");cut=a+int(en.argmin());x=X.get(w,.05)
        parts+=[pcm[last:cut],np.zeros(int(x*SR),np.int16)];last=cut;cum+=x
parts+=[pcm[last:],np.zeros(int(TAIL*SR),np.int16)];y=np.concatenate(parts)
for a,b in zip(out,out[1:]): a["e"]=max(a["e"],min(b["s"],a["e"]+.35))
out[-1]["e"]+=.4
subprocess.run(["ffmpeg","-y","-loglevel","error","-f","s16le","-ac","1","-ar",str(SR),"-i","-","-b:a","192k","voice.mp3"],input=y.tobytes(),check=True)
for o in out: o["w"]={"Zweitausendelf":"2011","sechshundertsechzig":"660"}.get(o["w"],o["w"])
json.dump(out,open("words.json","w"),ensure_ascii=False);print(round(len(y)/SR,2)," ".join(f"{o['w']}@{o['s']:.1f}" for o in out))
